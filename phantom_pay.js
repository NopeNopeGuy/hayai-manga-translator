(function () {
  const SOLANA_WEB3_CDN =
    "https://unpkg.com/@solana/web3.js@1.95.8/lib/index.iife.min.js";
  const TOKEN_PROGRAM_ID = "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA";
  const ATA_PROGRAM_ID = "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL";

  function getSolanaWalletProvider() {
    const candidates = [
      window.phantom && window.phantom.solana,
      window.solflare,
      window.backpack && (window.backpack.solana || window.backpack),
      window.coinbaseSolana,
      window.solana,
    ];
    for (const provider of candidates) {
      if (
        provider &&
        typeof provider.connect === "function" &&
        typeof provider.signAndSendTransaction === "function"
      ) {
        return provider;
      }
    }
    return null;
  }

  window.hayaiIsPhantomAvailable = function () {
    return getSolanaWalletProvider() !== null;
  };

  let web3LoadPromise = null;
  function ensureSolanaWeb3() {
    if (window.solanaWeb3) {
      return Promise.resolve(window.solanaWeb3);
    }
    if (web3LoadPromise) {
      return web3LoadPromise;
    }
    web3LoadPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = SOLANA_WEB3_CDN;
      script.async = true;
      script.onload = () => {
        if (window.solanaWeb3) {
          resolve(window.solanaWeb3);
        } else {
          web3LoadPromise = null;
          reject(new Error("Solana Web3 SDK failed to initialize."));
        }
      };
      script.onerror = () => {
        web3LoadPromise = null;
        reject(
          new Error(
            "Could not load Solana Web3 SDK. Scan the QR code with a mobile wallet instead."
          )
        );
      };
      document.head.appendChild(script);
    });
    return web3LoadPromise;
  }

  function rpcCandidatesForCluster(cluster) {
    if (cluster === "devnet") {
      return ["https://api.devnet.solana.com"];
    }
    return [
      "https://solana-rpc.publicnode.com",
      "https://api.mainnet-beta.solana.com",
    ];
  }

  function deriveAta(solanaWeb3, owner, mint) {
    const tokenProgramId = new solanaWeb3.PublicKey(TOKEN_PROGRAM_ID);
    const ataProgramId = new solanaWeb3.PublicKey(ATA_PROGRAM_ID);
    const [ata] = solanaWeb3.PublicKey.findProgramAddressSync(
      [owner.toBytes(), tokenProgramId.toBytes(), mint.toBytes()],
      ataProgramId
    );
    return ata;
  }

  function buildCreateAtaIdempotentInstruction(
    solanaWeb3,
    payer,
    ata,
    owner,
    mint
  ) {
    const tokenProgramId = new solanaWeb3.PublicKey(TOKEN_PROGRAM_ID);
    const ataProgramId = new solanaWeb3.PublicKey(ATA_PROGRAM_ID);
    return new solanaWeb3.TransactionInstruction({
      programId: ataProgramId,
      keys: [
        { pubkey: payer, isSigner: true, isWritable: true },
        { pubkey: ata, isSigner: false, isWritable: true },
        { pubkey: owner, isSigner: false, isWritable: false },
        { pubkey: mint, isSigner: false, isWritable: false },
        {
          pubkey: solanaWeb3.SystemProgram.programId,
          isSigner: false,
          isWritable: false,
        },
        { pubkey: tokenProgramId, isSigner: false, isWritable: false },
      ],
      data: new Uint8Array([1]), // CreateIdempotent
    });
  }

  function buildTransferCheckedInstruction(
    solanaWeb3,
    senderAta,
    mint,
    treasuryAta,
    sender,
    reference,
    expectedAtomic
  ) {
    const tokenProgramId = new solanaWeb3.PublicKey(TOKEN_PROGRAM_ID);
    const data = new Uint8Array(10);
    data[0] = 12; // SPL Token TransferChecked instruction discriminator
    new DataView(data.buffer).setBigUint64(1, BigInt(expectedAtomic), true);
    data[9] = 6; // USDC decimals

    return new solanaWeb3.TransactionInstruction({
      programId: tokenProgramId,
      keys: [
        { pubkey: senderAta, isSigner: false, isWritable: true },
        { pubkey: mint, isSigner: false, isWritable: false },
        { pubkey: treasuryAta, isSigner: false, isWritable: true },
        { pubkey: sender, isSigner: true, isWritable: false },
        { pubkey: reference, isSigner: false, isWritable: false },
      ],
      data: data,
    });
  }

  async function getLatestBlockhashWithFallback(solanaWeb3, cluster) {
    const rpcs = rpcCandidatesForCluster(cluster);
    let lastError = null;
    for (const rpcUrl of rpcs) {
      try {
        const connection = new solanaWeb3.Connection(rpcUrl, "confirmed");
        const latest = await connection.getLatestBlockhash("confirmed");
        return { connection, blockhash: latest.blockhash };
      } catch (err) {
        lastError = err;
      }
    }
    throw lastError || new Error("Unable to reach Solana RPC.");
  }

  window.hayaiPayWithPhantom = async function (
    cluster,
    usdcMint,
    treasuryAddress,
    treasuryAtaOverride,
    referenceStr,
    expectedAtomicStr
  ) {
    const provider = getSolanaWalletProvider();
    if (!provider) {
      throw new Error(
        "No Solana browser wallet was detected. Install a Solana wallet extension or scan the QR code with a mobile wallet."
      );
    }

    const solanaWeb3 = await ensureSolanaWeb3();

    let connectResp;
    try {
      connectResp = await provider.connect();
    } catch (err) {
      if (err && err.code === 4001) {
        throw new Error("Wallet connection was cancelled.");
      }
      throw new Error((err && err.message) || "Failed to connect wallet.");
    }

    const sender = (connectResp && connectResp.publicKey) || provider.publicKey;
    if (!sender) {
      throw new Error("Wallet did not return a public key.");
    }

    const mint = new solanaWeb3.PublicKey(usdcMint);
    const treasuryOwner = new solanaWeb3.PublicKey(treasuryAddress);
    const reference = new solanaWeb3.PublicKey(referenceStr);

    const senderAta = deriveAta(solanaWeb3, sender, mint);
    const treasuryAta = treasuryAtaOverride
      ? new solanaWeb3.PublicKey(treasuryAtaOverride)
      : deriveAta(solanaWeb3, treasuryOwner, mint);

    const { connection, blockhash } = await getLatestBlockhashWithFallback(
      solanaWeb3,
      cluster
    );

    try {
      const senderAtaInfo = await connection.getAccountInfo(senderAta);
      if (!senderAtaInfo) {
        throw new Error(
          "Your wallet does not have a USDC token account yet (0 USDC)."
        );
      }
    } catch (err) {
      if (err && err.message && err.message.includes("USDC token account")) {
        throw err;
      }
      // Ignore transient RPC lookup errors and let the wallet simulate/submit.
    }

    const initAtaIx = buildCreateAtaIdempotentInstruction(
      solanaWeb3,
      sender,
      treasuryAta,
      treasuryOwner,
      mint
    );

    const transferIx = buildTransferCheckedInstruction(
      solanaWeb3,
      senderAta,
      mint,
      treasuryAta,
      sender,
      reference,
      expectedAtomicStr
    );

    const tx = new solanaWeb3.Transaction({
      recentBlockhash: blockhash,
      feePayer: sender,
    }).add(initAtaIx, transferIx);

    try {
      const result = await provider.signAndSendTransaction(tx);
      if (!result || !result.signature) {
        throw new Error("Wallet did not return a transaction signature.");
      }
      return result.signature;
    } catch (err) {
      if (err && err.code === 4001) {
        throw new Error("Transaction approval was cancelled in your wallet.");
      }
      throw new Error(
        (err && err.message) || "Wallet failed to sign or send transaction."
      );
    }
  };
})();

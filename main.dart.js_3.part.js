((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,D,F,B={a9e:function a9e(d){this.a=d
this.b=0
this.c=8},OM:function OM(d,e,f,g){var _=this
_.z=$
_.Q=d
_.as=!1
_.a=e
_.b=f
_.c=g
_.e=_.d=0
_.f=!1
_.r=null
_.w=0},
aOk(){return new B.a8a()},
a8a:function a8a(){var _=this
_.b=-1
_.d=_.c=$
_.e=0
_.k1=_.id=_.go=_.fy=_.fx=_.fr=_.dy=_.dx=_.db=_.cy=_.cx=_.CW=_.ch=_.ay=_.ax=_.at=_.as=_.Q=_.z=_.y=_.x=_.w=_.r=_.f=$},
a8x:function a8x(d,e,f){this.a=d
this.b=e
this.c=f},
a8y:function a8y(d,e,f){this.a=d
this.b=e
this.c=f},
a8w:function a8w(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a8n:function a8n(d,e){this.a=d
this.b=e},
a8l:function a8l(d,e,f){this.a=d
this.b=e
this.c=f},
a8o:function a8o(){},
a8k:function a8k(){},
a8m:function a8m(){},
a8j:function a8j(d,e,f){this.a=d
this.b=e
this.c=f},
a8g:function a8g(d){this.a=d},
a8e:function a8e(d){this.a=d},
a8f:function a8f(d){this.a=d},
a8i:function a8i(d){this.a=d},
a8h:function a8h(){},
a8c:function a8c(d,e,f){this.a=d
this.b=e
this.c=f},
a8b:function a8b(){},
a8d:function a8d(d){this.a=d},
a8v:function a8v(d){this.a=d},
a8t:function a8t(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a8p:function a8p(){},
a8u:function a8u(d){this.a=d},
a8q:function a8q(){},
a8r:function a8r(d,e){this.a=d
this.b=e},
a8s:function a8s(d,e,f){this.a=d
this.b=e
this.c=f},
aSg(d){var x,w=A.b([],y.r)
for(x=d;x>=128;){w.push(x&127|128)
x=C.d.aX(x,128)}w.push(x)
return new Uint8Array(A.cz(w))},
X7:function X7(d,e,f,g,h,i){var _=this
_.z=$
_.as=_.Q=!1
_.ch=_.ay=_.ax=_.at=0
_.CW=d
_.cx=e
_.cy=f
_.a=g
_.b=h
_.c=i
_.e=_.d=0
_.f=!1
_.r=null
_.w=0},
a1O:function a1O(d,e){this.a=d
this.b=e},
b17(d){var x,w,v,u="Invalid dictionary size "
if(d===0)throw A.f(D.cb(u+d))
if(d===4294967295)return 40
x=d
w=0
for(;;){v=x&1
if(!(v===0&&x>3))break
x=x>>>1;++w}if(x!==2&&x!==3||w<11||w>30)throw A.f(D.cb(u+d))
return(w-11<<1|v)>>>0},
awg:function awg(d,e){this.a=d
this.b=e},
X6:function X6(){},
a5i:function a5i(d,e){this.a=d
this.b=e},
aZU(d){var x
if(A.lz(d)<1980)x=A.CP(1980,1,1,0,0,0,0)
else x=A.lz(d)>2107?A.CP(2107,12,31,23,59,58,0):d
return x},
b_4(d){var x
if(d==null)return null
x=B.aZU(d)
return((A.ly(x)<<3|A.FS(x)>>>3)&255)<<8|((A.FS(x)&7)<<5|A.TI(x)/2|0)&255},
b_1(d){var x
if(d==null)return null
x=B.aZU(d)
return(((A.lz(x)-1980&127)<<1|A.hu(x)>>>3)&255)<<8|((A.hu(x)&7)<<5|A.FR(x))&255},
bcA(){return new B.awv()},
aQv(d){return D.ey(d>=0&&d<32768?d+64:null)},
aYj(d,e,f,g){var x=e.b,w=f.y==null?0:18,v=d.gaE(),u=f.y
if(u==null)u=null
else u=new B.Xu(e,u,new Uint8Array(16384),F.N)
return new B.awy(d,e,f,g,x-w,v,u)},
azj:function azj(){this.a=0},
a5k:function a5k(d){var _=this
_.a=$
_.r=_.f=_.e=_.d=_.c=_.b=0
_.y=_.x=_.w=null
_.z=6
_.as=_.Q=!1
_.at=d
_.ax=null
_.ay=1
_.ch=!1
_.CW=0
_.cx=""
_.dx=_.db=_.cy=0
_.dy=!0
_.fr=!1},
aKX:function aKX(d,e){var _=this
_.a=d
_.d=_.c=_.b=$
_.e=e},
awv:function awv(){var _=this
_.a=$
_.c=_.b=null
_.e=$
_.x=_.w=null},
awx:function awx(d,e,f){this.a=d
this.b=e
this.c=f},
aww:function aww(){},
awy:function awy(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=$
_.x=0
_.y=$
_.z=null
_.Q=!1
_.as=null},
azi:function azi(d,e,f){var _=this
_.b=d
_.d=_.c=0
_.e=e
_.a=f},
Xu:function Xu(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.f=_.e=0
_.a=g},
awq:function awq(){},
IN:function IN(d){this.a=d
this.c=this.b=0},
aKW:function aKW(){},
aUz(d,e,f,g,h){var x=B.aQL(),w=B.aQL(),v=B.aQL(),u=new Uint16Array(16),t=new Uint32Array(573),s=new Uint8Array(573)
x=new B.aaY(d,g,x,w,v,u,t,s)
x.arF(f,e,h)
x.ala(E.hP)
return x},
aUA(d,e,f,g){var x=d[e*2],w=d[f*2]
if(x>=w)x=x===w&&g[e]<=g[f]
else x=!0
return x},
aQL(){return new B.aD3()},
bdj(d,e,f){var x,w,v,u,t,s,r,q=new Uint16Array(16)
for(x=0,w=1;w<=15;++w){x=x+f[w-1]<<1>>>0
q[w]=x}for(v=d.$flags|0,u=0;u<=e;++u){t=u*2
s=d[t+1]
if(s===0)continue
r=q[s]
q[s]=r+1
r=B.bdk(r,s)
v&2&&A.h(d)
d[t]=r}},
bdk(d,e){var x,w=0
do{x=B.ij(d,1)
w=(w|d&1)<<1>>>0
if(--e,e>0){d=x
continue}else break}while(!0)
return B.ij(w,1)},
aYM(d){return d<256?$.aSP()[d]:$.aSP()[256+B.ij(d,7)]},
aQZ(d,e,f,g,h){return new B.aIB(d,e,f,g,h)},
ij(d,e){if(d>=0)return C.d.n6(d,e)
else return C.d.n6(d,e)+C.d.bc(2,(~e>>>0)+65536&65535)},
zO:function zO(d,e){this.a=d
this.b=e},
aaY:function aaY(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=null
_.e=_.d=0
_.x=_.w=_.r=_.f=$
_.y=2
_.id=_.go=_.fy=_.fx=_.fr=_.dy=_.dx=_.db=_.cy=_.cx=_.CW=_.ch=_.ay=_.ax=_.at=_.as=_.Q=$
_.k1=0
_.p3=_.p2=_.p1=_.ok=_.k4=_.k3=_.k2=$
_.p4=f
_.R8=g
_.RG=h
_.rx=i
_.ry=j
_.x1=_.to=$
_.x2=k
_.N=_.S=_.R=_.M=_.p=_.aY=_.aU=_.y2=_.y1=_.xr=$},
jI:function jI(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aD3:function aD3(){this.c=this.b=this.a=$},
aIB:function aIB(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
IR:function IR(d,e){var _=this
_.a=d
_.d=_.c=_.b=0
_.e=e},
aYl(c8,c9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=c9.b,c4=B.bcI(c9.x,c3),c5=B.aYp(),c6=B.aYp(),c7=new Uint32Array(256)
c7=new B.axb(c5,c6,c7,new Uint32Array(1024))
x=new Uint32Array(198)
w=new Uint32Array(3)
v=new Uint32Array(3)
u=new Uint32Array(3)
if(c4==null)t=null
else{t=C.d.ef(c8,c4.a)+1
s=new Uint32Array(t)
r=new Uint32Array(t)
t=new B.ax8(s,r,new Uint32Array(t))}s=B.aYt(c9)?C.d.bc(1,c9.c):8
s=new Uint8Array(s)
r=$.eq()===C.b3?0:7
q=new Uint32Array(4096)
p=new Uint32Array(4096)
o=new Uint32Array(3)
n=new Uint32Array(3)
m=new Int32Array(4099)
l=new Uint32Array(4099)
k=new Uint32Array(4099)
j=new Uint32Array(4099)
i=new Uint32Array(12297)
h=new Uint32Array(256)
g=new Uint32Array(36)
f=new Uint32Array(53)
e=new Uint32Array(32)
d=new Uint32Array(256)
a0=new Uint32Array(36)
a1=new Uint32Array(53)
a2=new Uint32Array(32)
a3=J.od(C.n.gbP(s))
a4=c9.a
a5=a4<2||a4>=4||B.axe(c9)?C.d.bc(1,c9.c):1
a5=new Uint32Array(a5)
a6=a4===1||a4>=4||B.axe(c9)?C.d.b1(1,c9.d):1
a6=new Uint32Array(a6)
a7=a4>=4
a8=a7?C.d.b1(1,c9.d-1)-1:0
if(a7)a7=2
else a7=B.axe(c9)?1:0
a9=c3<17
b0=a9?c3:17
b1=c9.w
b2=b1===3
if(b2){b3=C.d.bc(1,a9?c3:17)
a9=b3}else a9=1
a9=new Uint32Array(a9)
b3=b2?3:4
b4=B.bcK(c9)
b5=c9.c
if(b1<4)b1=4
b6=B.zt(c9)
b7=C.d.bc(1,B.zt(c9))
b8=C.d.bc(1,B.zt(c9))
b9=C.d.bc(1,C.d.bc(1,B.zt(c9)))
c0=C.d.b1(1,B.zt(c9)-3)
c1=B.zt(c9)
c2=B.aYt(c9)?C.d.bc(1,b5):1
s=new B.axc(c9,a5,a6,b4,64-b5,b1,b6,b7,b8-1,b9-1,c0,56-b5+c1,a8,a7,b3,b0,a9,new Uint32Array(c2),s,a3,r,q,p,o,n,m,l,k,j,i,new B.axg(h,g,f,e,d,a0,a1,a2),new B.axf())
r=b2?3:4
q=new Uint8Array(c8+32)
r=r===3?3:4
A.f0(q)
r=C.d.ef(c8,r)
r=new Uint32Array((r+2)*4)
p=new Uint32Array(64)
o=new Uint32Array(32)
n=new Uint32Array(64)
m=new Int16Array(53)
l=new Uint8Array(512)
k=new Uint16Array(53)
j=new Uint32Array(54)
p=new B.axk(p,o,n,m,l,k,j,new Uint8Array(512),new B.Mg(B.zr(9,36),B.zr(9,36)),new B.Mg(B.zr(8,32),B.zr(8,32)),new B.Mg(B.zr(9,53),B.zr(9,53)))
o=C.d.af(c8,1)
o=new Uint8Array(c8+o+1024)
n=a4===5
c3=n&&c3>=17
m=B.b19(c9)
p.Q=a4
c7.w=B.bkJ(c9)
c7.x=a4===0&&c9.f>0
c7.Q=B.b19(c9)
c7.as=a4<3
c6.c=c5.c=n&&c9.r>=2
s.cW()
return new B.awU(c7,s,new B.axi(q,r),p,new B.axh(x),o,c4,t,c3,w,v,u,m,null)},
IS(d,e,f,g){var x=e?1:0,w=x|f<<1|g<<3
d.ac(w&255)
d.ac(w>>>8&255)
d.ac(w>>>16&255)},
bcC(d,e,f){var x,w=d[e]
for(x=e+1;x<f;++x)if(d[x]!==w)return!1
return!0},
awU:function awU(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n
_.Q=o
_.as=p
_.at=!0
_.ax=q},
aYm(){var x=new Uint32Array(1024),w=new Uint32Array(1024)
return new B.awV(x,w,new Uint32Array(1024))},
awV:function awV(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=0},
Xb:function Xb(d,e,f,g,h,i,j,k){var _=this
_.y=d
_.as=e
_.cx=_.CW=_.ch=_.ay=_.ax=_.at=$
_.cy=f
_.db=g
_.dx=h
_.dy=$
_.go=_.fy=_.fx=_.fr=0
_.id=!1
_.k1=0
_.k2=$
_.k3=!1
_.a=i
_.b=j
_.c=k
_.e=_.d=0
_.f=!1
_.r=null
_.w=0},
aYo(d,e,f,g,h,i){var x,w,v,u,t,s,r,q
if(f&&e<256)x=0
else if(e>=256&&e<65792)x=1
else x=e<4294967295?2:3
if(i===0)w=0
else if(i<256)w=1
else{v=i<65536?2:3
w=v}d.ac(40)
d.ac(181)
d.ac(47)
d.ac(253)
v=f?32:0
u=g?4:0
d.ac((x<<6|v|u|w)>>>0)
if(!f)d.ac(h-10<<3>>>0)
t=F.n9[w]
for(s=0;s<t;++s)d.ac(C.d.jD(i,s<<3>>>0)&255)
r=x===1?e-256:e
q=x===0?1:C.d.bc(1,x)
for(s=0;s<q;++s){d.ac(C.d.au(r,256))
r=C.d.aX(r,256)}},
ax_:function ax_(d,e,f){this.a=d
this.b=e
this.c=f},
aQy(d){return new B.Xe(d,null,null)},
aSk(d,e,f){var x,w,v,u
if(e<=1)return 5
x=C.d.ge2(e-1)-1-2
w=x>=0&&x<d?x:d
x=C.d.ge2(e)-1+1
v=C.d.ge2(f)-1+2
u=x<v?x:v
if(u>w)w=u
if(w<5)w=5
return w>d?d:w},
aSj(d,e,a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=a3?-1:1,f=C.d.n6(a0,a2)
C.d.ef(0,a0)
C.d.b1(1,62-a2-20)
x=C.d.b1(1,20-a2)
w=new B.Xg(a2,x)
w.Xc(1048576,0,0,a0)
v=C.d.b1(1,a2)
for(u=d.$flags|0,t=21-a2,s=v,r=0,q=0,p=0;p<=a1;++p){o=e[p]
if(o===a0)return!1
if(o===0){u&2&&A.h(d)
d[p]=0
continue}if(o<=f){u&2&&A.h(d)
d[p]=g;--s
continue}w.ZZ(o)
n=w.f
m=C.d.ef(n,x)
if(m<8){l=n-m*x
k=E.Qt[m]
j=C.d.lp(k,a2)
i=C.d.b1(k&v-1,t)
n=!0
if(l<=j)if(l===j){h=w.r
if(h<=i)n=h===i&&w.w!==0}else n=!1
if(n)++m}if(m>q){q=m
r=p}u&2&&A.h(d)
d[p]=m
s-=m}x=d[r]
if(-s>=C.d.af(x,1))B.bh1(d,e,a0,a1,a2,g)
else{u&2&&A.h(d)
d[r]=x+s}return!0},
bh1(d,e,a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=2097152,g=C.d.n6(a0,a2),f=C.d.n6(a0*3,a2+1)
for(x=d.$flags|0,w=a0,v=0,u=0;u<=a1;++u){t=e[u]
if(t===0){x&2&&A.h(d)
d[u]=0}else if(t<=g){x&2&&A.h(d)
d[u]=a3;++v
w-=t}else if(t<=f){x&2&&A.h(d)
d[u]=1;++v
w-=t}else{x&2&&A.h(d)
d[u]=-2}}s=C.d.b1(1,a2)
r=s-v
if(r===0)return
if(C.d.ef(w,r)>f){f=C.d.ef(w*3,r*2)
for(u=0;u<=a1;++u)if(d[u]===-2&&e[u]<=f){x&2&&A.h(d)
d[u]=1;++v
w-=e[u]}r=s-v}s=a1+1
if(v===s){for(q=0,p=0,u=0;u<=a1;++u){o=e[u]
if(o>p){p=o
q=u}}s=d[q]
x&2&&A.h(d)
d[q]=s+r
return}if(w===0){for(u=0;r>0;){n=d[u]
if(n>0){--r
x&2&&A.h(d)
d[u]=n+1}u=C.d.au(u+1,s)}return}s=C.d.b1(1,20-a2)
m=new B.Xg(a2,s)
n=(s>>>1)-1
m.x=n
m.z=m.y=2097151
m.Xc(r*s+n,2097151,2097151,w)
for(u=0;u<=a1;++u)if(d[u]===-2){n=e[u]
l=C.d.ef(m.x,s)
m.ZZ(n)
k=m.z+m.w
j=m.y+m.r+C.d.aX(k,h)
m.z=C.d.au(k,h)
m.y=C.d.au(j,h)
n=m.x+(m.f+C.d.aX(j,h))
m.x=n
i=C.d.ef(n,s)-l
if(i<1)throw A.f(B.aQy("Accuracy of "+a2+" is too small for "+a1+" symbols"))
x&2&&A.h(d)
d[u]=i}return},
aNG(d,e,f,g,h){var x,w,v,u,t,s,r=C.d.b1(1,h),q=h-5,p=r+1,o=h+1,n=d.$flags|0,m=e,l=r,k=4,j=0,i=!1
for(;;){if(!(j<=g&&p>1))break
if(i){x=j
for(;;){if(!(x<=g&&f[x]===0))break;++x}if(x>g)break
for(w=j;v=w+24,x>=v;w=v){q|=C.d.b1(65535,k)
u=m+1
n&2&&A.h(d)
d[m]=q&255
m=u+1
d[u]=q>>>8&255
q=q>>>16}for(;v=w+3,x>=v;w=v){q|=C.d.b1(3,k)
k+=2}q|=C.d.b1(x-w,k)
k+=2
if(k>16){u=m+1
n&2&&A.h(d)
d[m]=q&255
m=u+1
d[u]=q>>>8&255
q=q>>>16
k-=16}j=x}x=j+1
t=f[j]
s=(l<<1>>>0)-1-p
p-=t<0?-t:t;++t
if(t>=l)t+=s
q=(q|C.d.b1(t,k))>>>0
k+=o
if(t<s)--k
i=t===1
if(p<1)throw A.f(B.aQy("Probabilities overshoot the table size"))
while(p<l){--o
l=l>>>1}if(k>16){u=m+1
n&2&&A.h(d)
d[m]=q&255
m=u+1
d[u]=q>>>8&255
q=q>>>16
k-=16}j=x}if(p!==1)throw A.f(B.aQy("Probabilities do not add up to the table"))
n&2&&A.h(d)
d[m]=q&255
d[m+1]=C.d.af(q,8)&255
return m+C.d.af(k+7,3)-e},
zr(d,e){var x=C.d.b1(1,d)
x=new Uint16Array(x)
return new B.ax1(x,new Int32Array(e*2))},
Xe:function Xe(d,e,f){this.a=d
this.b=e
this.c=f},
ax1:function ax1(d,e){var _=this
_.a=d
_.b=e
_.c=0
_.d=-1},
aYp(){var x=new Uint16Array(256),w=new Uint8Array(256),v=new Uint8Array(1024),u=new Uint32Array(256),t=new Uint32Array(514),s=new Uint16Array(514),r=new Uint8Array(514),q=new Uint16Array(514),p=new Uint32Array(192),o=new Uint32Array(192),n=new Uint32Array(14),m=new Uint16Array(12)
return new B.ax4(x,w,v,u,t,s,r,q,p,o,n,m,new Uint16Array(12))},
Xh:function Xh(d,e,f){this.a=d
this.b=e
this.c=f},
ax4:function ax4(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
_.a=d
_.b=e
_.c=!1
_.d=f
_.e=g
_.r=_.f=0
_.w=h
_.x=i
_.y=j
_.z=k
_.Q=l
_.as=m
_.at=n
_.ax=o
_.ay=p
_.ch=!1},
bcI(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k
if(d<7||e<27)return null
x=7-(d/3|0)
w=e-x
if(w<6)w=6
else if(w>30)w=30
v=d>=8?32:64
if(d<4)u=4
else u=d>8?8:d
if(u>w)u=w
t=w-u
s=B.bcH(v,x)
r=D.awm()
q=new Int32Array(64)
p=new Int32Array(64)
o=new Uint32Array(64)
n=C.d.b1(1,t+u)
m=new Uint32Array(n)
n=new Uint32Array(n)
l=C.d.b1(1,t)
k=new B.ax7(v,u,t,e,m,n,new Uint8Array(l),r,q,p,o,s)
k.ax=B.aYq(v,x,32)
return k},
bcH(d,e){return B.aYq(d,e,0)},
aYq(d,e,f){var x,w,v,u,t=d<64?d:64,s=e>0&&e<=t?t-e:0
for(x=s+e,w=f+32,v=s,u=0;v<x;++v)if(v>=f&&v<w)u=(u|C.d.b1(1,v-f))>>>0
return u},
bcF(d,e,f,g,h){return B.aSn(d,e,f,g,h)},
bcG(d,e,f,g,h){var x,w,v=0
for(;;){x=e-v
if(x>f){w=g-v
x=w>h&&d[x-1]===d[w-1]}else x=!1
if(!x)break;++v}return v},
ax8:function ax8(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.f=_.e=_.d=0},
axf:function axf(){var _=this
_.a=null
_.f=_.e=_.d=_.c=_.b=0},
ax7:function ax7(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.x=k
_.y=l
_.z=m
_.Q=n
_.as=0
_.at=o
_.ch=_.ay=_.ax=0
_.CW=1},
b18(d){if(d<-131072)return-131072
if(d===0)return 3
return d>22?22:d},
b19(d){return d.a===5&&d.r>=2?d.r+5:6},
bkJ(d){var x
if(d.a!==5)return 64
x=d.r
if(x===0)x=32
else x=x===2?16:8
return x},
aSl(d,e){var x,w,v,u,t,s,r,q,p=B.b18(d),o=e<=262144?1:0,n=e<=131072?1:0,m=e<=16384?1:0,l=E.TN[o+n+m]
o=p<0
x=(o?0:p)*7
w=l[x+6]
v=l[x]
u=l[x+1]
t=l[x+2]
s=6
for(;;){if(!(s<31&&C.d.bc(1,s)<e))break;++s}if(v>s)v=s
r=v+1
if(t>r)t=r
q=u-(w>=5?1:0)
if(q>v)u-=q-v
if(v<10)v=10
n=E.RM[w]
m=l[x+3]
o=o?-p:l[x+5]
return new B.ax9(n,v,t,u,m,o,E.Sp[w],l[x+4],w+1)},
ax9:function ax9(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
aYr(d,e){var x=e<256?0:6,w=e>=1024?1:0,v=e>=16384?1:0
return d+x+3+w+v},
nL(d,e,f,g,h,i){var x,w,v=h>31?1:0,u=h>4095?1:0,t=1+v+u
if(t===1){d.$flags&2&&A.h(d)
d[e]=(i|h<<3)>>>0}else{x=i|(t===2?1:3)<<2|h<<4
for(v=d.$flags|0,w=0;w<t;++w){v&2&&A.h(d)
d[e+w]=x&255
x=x>>>8}}if(i===1){v=f[g]
d.$flags&2&&A.h(d)
d[e+t]=v
return t+1}if(h>0){v=e+t
C.n.bb(d,v,v+h,f,g)}return t+h},
aYs(d,e,f,g,h,i,j){var x,w,v,u,t,s,r
if(h===3){x=f<256||j?0:1
w=10}else if(h===4){x=2
w=14}else{x=3
w=18}for(v=4+w,u=1,t=0;t<v;++t)u*=2
s=i+(x<<2>>>0)+f*16+g*u
for(v=d.$flags|0,t=0;t<h;++t){r=C.d.au(s,256)
v&2&&A.h(d)
d[e+t]=r
s=C.d.aX(s,256)}},
axb:function axb(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.r=_.f=_.e=!1
_.w=64
_.z=_.y=_.x=!1
_.Q=6
_.as=!1},
axe(d){var x=d.a
return(x===2||x===3)&&d.b<=14},
aYt(d){var x=d.a
return(x===2||x===3)&&d.b>14},
zt(d){var x=d.e
if(x<4)return 4
return x>6?6:x},
bcK(d){var x,w=C.d.bc(1,d.e)
if(d.a>=4)return w
x=C.d.bc(1,B.zt(d))
return w<x?w:x},
v5(d,e){var x,w,v,u,t
for(x=d.length,w=d.$flags|0,v=0;v<x;++v){u=d[v]
t=u<=e?0:u-e
w&2&&A.h(d)
d[v]=t}},
axd(d,e){var x,w,v,u,t,s
for(x=d.length,w=d.$flags|0,v=e+2,u=0;u<x;++u){t=d[u]
if(t===1)continue
s=t<v?0:t-e
w&2&&A.h(d)
d[u]=s}},
bcJ(d,e,f,g,h){var x,w,v=0
for(;;){x=e-v
if(x>g){w=f-v
x=w>h&&d[x-1]===d[w-1]}else x=!1
if(!x)break;++v}return v},
axc:function axc(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n
_.Q=o
_.as=p
_.at=q
_.ax=r
_.ay=s
_.ch=t
_.CW=0
_.cx=u
_.cy=v
_.db=w
_.dx=x
_.dy=a0
_.fr=a1
_.fx=a2
_.fy=a3
_.go=a4
_.id=a5
_.k1=a6
_.k2=a7
_.k3=a8
_.k4=a9
_.ok=b0
_.p1=null
_.R8=_.p4=_.p3=_.p2=0
_.rx=_.RG=!1},
aQz(d,e,f){var x,w,v,u,t,s
for(x=d.$flags|0,w=e==null,v=0,u=0;u<f;++u){t=w?0:C.d.af(e.b[u*2]+65536-1,16)
s=t!==0?C.d.b1(1,10-t):1
x&2&&A.h(d)
d[u]=s
v+=s}return v},
aQA(d){var x,w,v
for(x=d.length,w=0,v=0;v<x;++v)w+=d[v]
return w},
axg:function axg(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.w=_.r=_.f=_.e=0
_.x=h
_.y=i
_.z=j
_.Q=k
_.ch=_.ay=_.ax=_.at=_.as=0
_.CW=!1
_.dx=_.db=_.cy=_.cx=null},
b1b(d,e,f){var x,w,v
if(e>3){x=d[1]
d.$flags&2&&A.h(d)
d[2]=x
d[1]=d[0]
d[0]=e-3
return}x=f?1:0
w=e-1+x
if(w===0)return
v=w===3?d[0]-1:d[w]
if(w>=2){x=d[1]
d.$flags&2&&A.h(d)
d[2]=x}x=d[0]
d.$flags&2&&A.h(d)
d[1]=x
d[0]=v},
bkK(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o=f.f
for(x=o.$flags|0,w=g;w<h;++w){v=w<<2>>>0
u=v+2
t=o[u]
s=o[v]===0
if(t<=3){r=t-1
q=r+(s?1:0)
p=q===3?e[0]-1:e[q]
q=r+(s?1:0)
if((q===3?d[0]-1:d[q])!==p){x&2&&A.h(o)
o[u]=p+3}}B.b1b(d,o[u],s)
B.b1b(e,t,s)}},
axh:function axh(d){var _=this
_.a=d
_.b=0
_.f=_.e=_.d=_.c=$},
b1a(d){return d<64?$.aTr()[d]:B.Bp(d)+19},
aSi(d){return d<128?$.aTs()[d]:B.Bp(d)+36},
aQB(d,e,f,g,h,i,j,k){var x,w,v,u,t,s
for(x=0,w=0;w<=f;++w)if(e[w]!==0)x=w
if(d===1)v=0
else if(d===0)v=B.aYv(h,i,e,x)
else{u=B.aYu(g.r?g.b:g.a,e,x)
if(u<0)return k*10
v=C.d.af(u,8)}for(t=j==null,w=0;w<=x;++w){s=e[w]
if(s!==0)v+=s*(t?w:j[w])}return v>>>3},
aYv(d,e,f,g){var x,w,v,u,t,s=8-e
for(x=0,w=0;w<=g;++w){v=d[w]
u=f[w]
t=$.aT_()
x+=u*t[C.d.b1(v!==-1?v:1,s)]}return x>>>8},
bcL(d,e,f){var x,w,v,u
for(x=0,w=0;w<=e;++w){v=d[w]
u=C.d.ef(256*v,f)
if(v!==0&&u===0)u=1
x+=v*$.aT_()[u]}return x>>>8},
aYu(d,e,f){var x,w,v,u,t,s,r,q,p
if(d.d<f)return-1
x=d.c
w=x+1<<8>>>0
for(v=d.b,u=0,t=0;t<=f;++t){s=e[t]
if(s===0)continue
r=v[t*2]
q=C.d.af(r,16)+1
p=(q<<8>>>0)-C.d.lp((q<<16>>>0)-(r+C.d.b1(1,x))<<8>>>0,x)
if(p>=w)return-1
u+=s*p}return u},
Xl:function Xl(d,e,f){this.a=d
this.b=e
this.c=f},
axi:function axi(d,e){var _=this
_.a=d
_.e=0
_.f=e
_.r=0},
Mg:function Mg(d,e){var _=this
_.a=d
_.b=e
_.r=_.f=_.e=_.d=_.c=!1},
axk:function axk(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n
_.Q=3
_.ax=_.at=_.as=0},
aSo(d,e){return e===0?d:((d&E.nc[32-e]-1)>>>0)*E.nc[e]},
c2(d,e,f,g){var x=d.getUint32(e,!0),w=d.getUint32(e+4,!0),v=f===4?2654435761:3474701532,u=E.ST[f],t=x&65535,s=x>>>16,r=w&65535,q=u&65535,p=u>>>16,o=v&65535,n=t*q,m=C.d.aX(n,65536)+t*p+s*q,l=C.d.aX(m,65536)+t*o+s*p+r*q,k=(l&65535)+(C.d.aX(l,65536)+t*(v>>>16)+s*o+r*p+(w>>>16)*q&65535)*65536
if(g>=32)return C.d.j4(k,g-32)
return k*E.nc[32-g]+C.d.j4((n&65535)+(m&65535)*65536,g)},
bkL(d,e){var x=d&65535,w=e&65535
return x*w+((d>>>16)*w+x*(e>>>16)&65535)*65536>>>0},
aSn(d,e,f,g,h){var x,w=0
for(;;){x=f+w
if(!(x+4<=h&&e.getUint32(x,!0)===e.getUint32(g+w,!0)))break
w+=4}for(;;){x=f+w
if(!(x<h&&d[x]===d[g+w]))break;++w}return w},
Xg:function Xg(d,e){var _=this
_.a=d
_.b=e
_.z=_.y=_.x=_.w=_.r=_.f=_.e=_.d=_.c=0},
Xc:function Xc(d,e){this.a=d
this.b=e},
a9G:function a9G(){},
b5g(d,e,f){var x=new D.ml(d,420,C.d.aX(Date.now(),1000),e,!0)
x.ax=new D.rP(f)
x.at=new D.rP(f)
x.Q=F.bm
return x},
Bp(d){return C.d.ge2(d)-1},
bkE(d,e,f,g,h){var x,w,v,u=B.aSl(f,1099511627776)
if(g===0)x=0
else if(g<256)x=1
else{w=g<65536?2:3
x=w}d.ac(40)
d.ac(181)
d.ac(47)
d.ac(253)
w=h?32:0
d.ac(w|x|4)
if(!h)d.ac(u.b-10<<3>>>0)
for(v=0;v<F.n9[x];++v)d.ac(C.d.jD(g,v<<3>>>0)&255)
if(h)d.ac(0)},
bhw(d,e){d.ac(e&255)
d.ac(e>>>8&255)
d.ac(e>>>16&255)
d.ac(e>>>24&255)},
biT(d){var x,w,v,u
if(d instanceof D.fF)return D.biS(d.d3(d.gv(0)).bY(),1)
x=d.gv(d)
for(w=1,v=0;x>0;){u=3800>x?x:3800
x-=u
while(--u,u>=0){w+=d.cq()
v+=w}w=C.d.au(w,65521)
v=C.d.au(v,65521)}return(v<<16|w)>>>0}},E
J=c[1]
A=c[0]
C=c[2]
D=c[9]
F=c[11]
B=a.updateHolder(c[10],B)
E=c[12]
B.a9e.prototype={
bA(d){var x,w
for(x=d.length,w=0;w<x;++w)this.fH(8,d[w])},
fH(d,e){var x,w=this,v=w.c,u=v===8
if(u&&d===8){w.a.ac(e&255)
return}if(u&&d===16){v=w.a
v.ac(C.d.af(e,8)&255)
v.ac(e&255)
return}if(u&&d===24){v=w.a
v.ac(C.d.af(e,16)&255)
v.ac(C.d.af(e,8)&255)
v.ac(e&255)
return}if(u&&d===32){v=w.a
v.ac(C.d.af(e,24)&255)
v.ac(C.d.af(e,16)&255)
v.ac(C.d.af(e,8)&255)
v.ac(e&255)
return}for(u=w.a;d>0;){--d
x=C.d.n6(e,d)
x=(w.b<<1|x&1)>>>0
w.b=x
v=w.c=v-1
if(v===0){u.ac(x)
w.c=8
w.b=0
v=8}}}}
B.OM.prototype={
gVB(){var x=this.z
if(x===$)x=this.z=new D.uC(this.a,new Uint8Array(65536),F.N)
return x},
lb(){var x,w,v,u,t,s,r,q=this
q.Vk()
for(x=q.Q;w=q.e,v=q.d,w-=v,w>0;){u=A.da(q.b,v,v+w)
w=u.length
t=0
s=!1
for(;;){if(!(t<w&&!s))break
x.UH(u[t])
v=x.w
v===$&&A.a()
r=x.d
r===$&&A.a()
s=v>=r;++t}q.d+=t
q.w+=t
if(s)if(!x.Ft())A.P(D.cb("bzip2: a block could not be coded"))}},
rI(){this.Vk()
var x=this.Q
if(!x.Ft())A.P(D.cb("bzip2: a block could not be coded"))
x.a5U()
this.gVB().oL()},
Vk(){var x=this
if(x.as)return
x.as=!0
x.Q.a42(x.gVB(),9)}}
B.a8a.prototype={
z6(d,e){var x,w,v,u,t,s,r,q,p,o=this
o.b=d instanceof D.fF?d.gv(0):-1
o.a42(e,9)
for(x=null;!d.gdI();){w=d.gv(d)
v=w>0&&w<65536?w:65536
u=d.Ay(v)
if(u==null){if(x==null)x=new Uint8Array(65536)
t=d.l0(x,0,v)
if(t<=0)break
u=A.da(x,0,t)}for(s=u.length,r=0;r<s;++r){o.UH(u[r])
q=o.w
q===$&&A.a()
p=o.d
p===$&&A.a()
if(q>=p&&!o.Ft())return!1}}o.a5U()
return!0},
a42(d,e){var x,w,v,u,t,s,r=this
if(e<1||e>9)throw A.f(A.dU(e,"blockSize100k","Must be 1 to 9"))
x=new B.a9e(d)
r.c=x
x.bA(F.tl)
r.c.fH(8,48+e)
w=1e5*e
r.d=w-19
r.z=30
r.e=0
v=r.b
r.b=-1
if(v>=0&&v+C.d.af(v,2)+64<w)w=v+C.d.af(v,2)+64
r.at=new Uint32Array(w)
x=new Uint32Array(w+34)
r.ax=x
r.ay=new Uint32Array(65537)
r.ch=J.er(C.Y.gbP(x),0,null)
r.cx=J.aTz(C.Y.gbP(r.at),0,null)
r.dy=new Uint8Array(256)
r.as=r.y=0
r.id=new Uint8Array(18002)
r.k1=new Uint8Array(18002)
r.fr=A.b7(6,$.aSq(),!1,y.o)
x=$.aSp()
u=y.v
r.fx=A.b7(6,x,!1,u)
u=A.b7(6,x,!1,u)
r.fy=u
for(x=r.fx,t=r.fr,s=0;s<6;++s){t[s]=new Uint8Array(258)
x[s]=new Int32Array(258)
u[s]=new Int32Array(258)}x=A.b7(258,$.b1f(),!1,y.C)
r.go=x
for(s=0;s<258;++s)x[s]=new Uint32Array(4)
r.a1q()},
Ft(){var x=this,w=x.w
w===$&&A.a()
if(w===0){w=x.f
w===$&&A.a()
w=w===256}else w=!1
if(w)return!0
w=x.f
w===$&&A.a()
if(w<256)x.UP()
x.f=256
x.r=0
w=x.x
w===$&&A.a()
x.x=(w^4294967295)>>>0
if(!x.ajh())return!1
w=x.e
w=(w<<1|w>>>31)>>>0
x.e=w
x.e=(w^x.x)>>>0
w=x.y
w===$&&A.a()
x.y=w+1
x.a1q()
return!0},
a5U(){var x,w,v=this
if(!v.Ft())throw A.f(D.cb("bzip2: a block could not be coded"))
x=v.c
x===$&&A.a()
x.bA(F.tu)
v.c.fH(32,v.e)
x=v.c
w=x.c
if(w!==8)x.fH(w,0)},
a1q(){var x=this
x.CW=new Uint8Array(256)
x.w=0
x.x=4294967295
x.f=256
x.r=0},
ajh(){var x,w=this,v=w.w
v===$&&A.a()
if(v>0)if(!w.aiv())return!1
if(w.w>0){v=w.c
v===$&&A.a()
v.bA(F.tI)
v=w.c
x=w.x
x===$&&A.a()
v.fH(32,x)
w.c.fH(1,0)
x=w.c
v=w.as
v===$&&A.a()
x.fH(24,v)
if(!w.an2())return!1
if(!w.axw())return!1}return!0},
an2(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=new Uint8Array(256)
d.cy=0
for(x=0;x<256;++x){w=d.CW
w===$&&A.a()
if(w[x]!==0){w=d.dy
w===$&&A.a()
v=d.cy
w.$flags&2&&A.h(w)
w[x]=v
d.cy=v+1}}w=d.cy
u=w+1
d.dx=new Int32Array(258)
for(x=0;x<w;++x)a0[x]=x
v=d.w
v===$&&A.a()
t=d.cx
s=d.dx
r=d.dy
q=d.ch
p=d.at
o=s.$flags|0
n=0
m=0
x=0
for(;x<v;++x){if(n>x)return!1
p===$&&A.a()
l=p[x]-1
if(l<0)l+=v
r===$&&A.a()
q===$&&A.a()
k=r[q[l]]
if(k>=w)return!1
if(a0[0]===k)++m
else{if(m>0){--m
for(;;n=j){j=n+1
if((m&1)!==0){t===$&&A.a()
t.$flags&2&&A.h(t)
t[n]=1
i=s[1]
o&2&&A.h(s)
s[1]=i+1}else{t===$&&A.a()
t.$flags&2&&A.h(t)
t[n]=0
i=s[0]
o&2&&A.h(s)
s[0]=i+1}if(m<2){n=j
break}m=C.d.aX(m-2,2)}m=0}h=a0[1]
a0[1]=a0[0]
for(g=1;k!==h;h=f){++g
f=a0[g]
a0[g]=h}a0[0]=h
t===$&&A.a()
i=g+1
t.$flags&2&&A.h(t)
t[n]=i;++n
e=s[i]
o&2&&A.h(s)
s[i]=e+1}}if(m>0){--m
for(;;n=j){j=n+1
if((m&1)!==0){t===$&&A.a()
t.$flags&2&&A.h(t)
t[n]=1
w=s[1]
o&2&&A.h(s)
s[1]=w+1}else{t===$&&A.a()
t.$flags&2&&A.h(t)
t[n]=0
w=s[0]
o&2&&A.h(s)
s[0]=w+1}if(m<2){n=j
break}m=C.d.aX(m-2,2)}}t===$&&A.a()
t.$flags&2&&A.h(t)
t[n]=u
w=s[u]
o&2&&A.h(s)
s[u]=w+1
d.db=n+1
return!0},
axw(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=this,b6={},b7=new Uint16Array(6),b8=new Int32Array(6),b9=b5.cy
b9===$&&A.a()
x=b9+2
for(b9=b5.fr,w=0;w<6;++w)for(v=0;v<x;++v){b9===$&&A.a()
u=b9[w]
u.$flags&2&&A.h(u)
u[v]=15}b9=b5.db
b9===$&&A.a()
if(b9<=0)return!1
if(b9<200)t=2
else if(b9<600)t=3
else if(b9<1200)t=4
else t=b9<2400?5:6
b6.a=0
for(u=x-1,s=b9,r=t,b9=0;r>0;b9=l){q=C.d.ef(s,r)
p=b9-1
o=b5.dx
n=0
for(;;){if(!(n<q&&p<u))break;++p
o===$&&A.a()
n+=o[p]}if(p>b9&&r!==t&&r!==1&&C.d.au(t-r,2)===1){o===$&&A.a()
n-=o[p];--p}for(o=b5.fr,--r,v=0;v<x;++v)if(v>=b9&&v<=p){o===$&&A.a()
m=o[r]
m.$flags&2&&A.h(m)
m[v]=0}else{o===$&&A.a()
m=o[r]
m.$flags&2&&A.h(m)
m[v]=15}l=p+1
b6.a=l
s-=n}for(b9=t===6,k=0,j=0;j<4;++j){for(w=0;w<t;++w)b8[w]=0
for(u=b5.fy,w=0;w<t;++w)for(v=0;v<x;++v){u===$&&A.a()
o=u[w]
o.$flags&2&&A.h(o)
o[v]=0}if(b9)for(u=b5.go,o=b5.fr,v=0;v<x;++v){u===$&&A.a()
m=u[v]
o===$&&A.a()
i=o[1][v]
h=o[0][v]
m.$flags&2&&A.h(m)
m[0]=(i<<16|h)>>>0
m[1]=(o[3][v]<<16|o[2][v])>>>0
m[2]=(o[5][v]<<16|o[4][v])>>>0}b6.a=0
for(k=0,g=0,f=0;;f=l){e={}
u=b5.db
if(f>=u)break
p=f+50-1
if(p>=u)p=u-1
for(w=0;w<t;++w)b7[w]=0
if(b9&&50===p-f+1){u={}
u.a=u.b=u.c=0
o=new B.a8x(b6,u,b5)
o.$1(0)
o.$1(1)
o.$1(2)
o.$1(3)
o.$1(4)
o.$1(5)
o.$1(6)
o.$1(7)
o.$1(8)
o.$1(9)
o.$1(10)
o.$1(11)
o.$1(12)
o.$1(13)
o.$1(14)
o.$1(15)
o.$1(16)
o.$1(17)
o.$1(18)
o.$1(19)
o.$1(20)
o.$1(21)
o.$1(22)
o.$1(23)
o.$1(24)
o.$1(25)
o.$1(26)
o.$1(27)
o.$1(28)
o.$1(29)
o.$1(30)
o.$1(31)
o.$1(32)
o.$1(33)
o.$1(34)
o.$1(35)
o.$1(36)
o.$1(37)
o.$1(38)
o.$1(39)
o.$1(40)
o.$1(41)
o.$1(42)
o.$1(43)
o.$1(44)
o.$1(45)
o.$1(46)
o.$1(47)
o.$1(48)
o.$1(49)
o=u.c
b7[0]=o&65535
b7[1]=o>>>16
o=u.b
b7[2]=o&65535
b7[3]=o>>>16
u=u.a
b7[4]=u&65535
b7[5]=u>>>16}else for(u=b5.fr,o=b5.cx;f<=p;++f){o===$&&A.a()
d=o[f]
for(w=0;w<t;++w){m=b7[w]
u===$&&A.a()
b7[w]=m+u[w][d]}}e.a=-1
for(a0=999999999,w=0;w<t;++w){a1=b7[w]
if(a1<a0){e.a=w
a0=a1}}g+=a0
u=e.a
b8[u]=b8[u]+1
o=b5.id
o===$&&A.a()
o.$flags&2&&A.h(o)
o[k]=u;++k
if(b9&&50===p-b6.a+1){u=new B.a8y(e,b6,b5)
u.$1(0)
u.$1(1)
u.$1(2)
u.$1(3)
u.$1(4)
u.$1(5)
u.$1(6)
u.$1(7)
u.$1(8)
u.$1(9)
u.$1(10)
u.$1(11)
u.$1(12)
u.$1(13)
u.$1(14)
u.$1(15)
u.$1(16)
u.$1(17)
u.$1(18)
u.$1(19)
u.$1(20)
u.$1(21)
u.$1(22)
u.$1(23)
u.$1(24)
u.$1(25)
u.$1(26)
u.$1(27)
u.$1(28)
u.$1(29)
u.$1(30)
u.$1(31)
u.$1(32)
u.$1(33)
u.$1(34)
u.$1(35)
u.$1(36)
u.$1(37)
u.$1(38)
u.$1(39)
u.$1(40)
u.$1(41)
u.$1(42)
u.$1(43)
u.$1(44)
u.$1(45)
u.$1(46)
u.$1(47)
u.$1(48)
u.$1(49)}else for(f=b6.a,o=b5.fy,m=b5.cx;f<=p;++f){o===$&&A.a()
i=o[u]
m===$&&A.a()
h=m[f]
a2=i[h]
i.$flags&2&&A.h(i)
i[h]=a2+1}l=p+1
b6.a=l}for(w=0;w<t;++w){u=b5.fr
u===$&&A.a()
u=u[w]
o=b5.fy
o===$&&A.a()
if(!b5.arq(u,o[w],x,17))return!1}}if(!(k<32768&&k<=18002))return!1
a3=new Uint8Array(6)
for(f=0;f<t;++f)a3[f]=f
for(u=b5.k1,o=b5.id,f=0;f<k;++f){o===$&&A.a()
a4=o[f]
a5=a3[0]
for(a6=0;a4!==a5;a5=a7){++a6
a7=a3[a6]
a3[a6]=a5}a3[0]=a5
u===$&&A.a()
u.$flags&2&&A.h(u)
u[f]=a6}for(w=0;w<t;++w){for(u=b5.fr,a8=32,a9=0,f=0;f<x;++f){u===$&&A.a()
b0=u[w][f]
if(b0>a9)a9=b0
if(b0<a8)a8=b0}if(a9>17)return!1
if(a8<1)return!1
o=b5.fx
o===$&&A.a()
o=o[w]
u===$&&A.a()
b5.aro(o,u[w],a8,a9,x)}b1=new Uint8Array(16)
for(u=b5.CW,f=0;f<16;++f){b1[f]=0
for(o=f*16,a6=0;a6<16;++a6){u===$&&A.a()
if(u[o+a6]!==0)b1[f]=1}}for(f=0;f<16;++f){u=b1[f]
o=b5.c
if(u!==0){o===$&&A.a()
o.fH(1,1)}else{o===$&&A.a()
o.fH(1,0)}}for(f=0;f<16;++f)if(b1[f]!==0)for(u=f*16,a6=0;a6<16;++a6){o=b5.CW
o===$&&A.a()
o=o[u+a6]
m=b5.c
if(o!==0){m===$&&A.a()
m.fH(1,1)}else{m===$&&A.a()
m.fH(1,0)}}u=b5.c
u===$&&A.a()
u.fH(3,t)
b5.c.fH(15,k)
for(f=0;f<k;++f){a6=0
for(;;){u=b5.k1
u===$&&A.a()
if(!(a6<u[f]))break
b5.c.fH(1,1);++a6}b5.c.fH(1,0)}for(w=0;w<t;++w){u=b5.fr
u===$&&A.a()
b2=u[w][0]
b5.c.fH(5,b2)
for(f=0;f<x;++f){while(b2<b5.fr[w][f]){b5.c.fH(2,2);++b2}while(b2>b5.fr[w][f]){b5.c.fH(2,3);--b2}b5.c.fH(1,0)}}b6.a=0
for(b3=0,f=0;;f=l){u=b5.db
if(f>=u)break
p=f+50-1
if(p>=u)p=u-1
u=b5.id
u===$&&A.a()
u=u[b3]
if(u>=t)return!1
if(b9&&50===p-f+1){o={}
o.a=null
m=b5.fr
m===$&&A.a()
b4=m[u]
m=b5.fx
m===$&&A.a()
u=new B.a8w(o,b6,b5,b4,m[u])
u.$1(0)
u.$1(1)
u.$1(2)
u.$1(3)
u.$1(4)
u.$1(5)
u.$1(6)
u.$1(7)
u.$1(8)
u.$1(9)
u.$1(10)
u.$1(11)
u.$1(12)
u.$1(13)
u.$1(14)
u.$1(15)
u.$1(16)
u.$1(17)
u.$1(18)
u.$1(19)
u.$1(20)
u.$1(21)
u.$1(22)
u.$1(23)
u.$1(24)
u.$1(25)
u.$1(26)
u.$1(27)
u.$1(28)
u.$1(29)
u.$1(30)
u.$1(31)
u.$1(32)
u.$1(33)
u.$1(34)
u.$1(35)
u.$1(36)
u.$1(37)
u.$1(38)
u.$1(39)
u.$1(40)
u.$1(41)
u.$1(42)
u.$1(43)
u.$1(44)
u.$1(45)
u.$1(46)
u.$1(47)
u.$1(48)
u.$1(49)}else for(;f<=p;++f){u=b5.c
o=b5.fr
o===$&&A.a()
m=b5.id[b3]
o=o[m]
i=b5.cx
i===$&&A.a()
i=i[f]
o=o[i]
h=b5.fx
h===$&&A.a()
u.fH(o,h[m][i])}l=p+1
b6.a=l;++b3}return b3===k},
arq(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l,k={},j=new Int32Array(260),i=new Int32Array(516),h=new Int32Array(516)
k.a=0
for(x=0;x<f;x=w){w=x+1
v=e[x]
i[w]=(v===0?1:v)<<8>>>0}u=new B.a8n(j,i)
t=new B.a8l(k,j,i)
s=new B.a8j(new B.a8o(),new B.a8m(),new B.a8k())
for(v=d.$flags|0;;){k.a=0
j[0]=0
i[0]=0
h[0]=-2
for(x=1;x<=f;++x){h[x]=-1
r=++k.a
j[r]=x
u.$1(r)}if(k.a>=260)return!1
for(q=f;r=k.a,r>1;){p=j[1]
j[1]=j[r]
k.a=r-1
t.$1(1)
o=j[1]
r=k.a
j[1]=j[r]
k.a=r-1
t.$1(1);++q
h[o]=q
h[p]=q
i[q]=s.$2(i[p],i[o])
h[q]=-1
r=++k.a
j[r]=q
u.$1(r)}if(q>=516)return!1
for(n=!1,x=1;x<=f;++x){for(m=x,l=0;m=h[m],m>=0;)++l
v&2&&A.h(d)
d[x-1]=l
if(l>g)n=!0}if(!n)break
for(x=1;x<=f;++x)i[x]=1+(C.d.af(i[x],8)/2|0)<<8>>>0}return!0},
aro(d,e,f,g,h){var x,w,v,u
for(x=d.$flags|0,w=f,v=0;w<=g;++w){for(u=0;u<h;++u)if(e[u]===w){x&2&&A.h(d)
d[u]=v;++v}v=v<<1>>>0}},
aiv(){var x,w,v,u,t,s,r=this,q=r.w
q===$&&A.a()
if(q<1e4){x=r.at
x===$&&A.a()
w=r.ax
w===$&&A.a()
v=r.ay
v===$&&A.a()
r.Xx(x,w,v,q)}else{u=q+34
if((u&1)!==0)++u
q=r.ch
q===$&&A.a()
t=J.aTz(C.n.gbP(q),u,null)
q=r.z
q===$&&A.a()
if(q<1)s=1
else s=q
if(s>100)s=100
q=r.w
r.Q=q*C.d.aX(s-1,3)
x=r.at
x===$&&A.a()
w=r.ch
v=r.ay
v===$&&A.a()
if(!r.asO(x,w,t,v,q))return!1
if(r.Q<0){q=r.at
x=r.ax
x===$&&A.a()
r.Xx(q,x,r.ay,r.w)}}r.as=-1
for(q=r.w,x=r.at,u=0;u<q;++u){x===$&&A.a()
if(x[u]===0){r.as=u
break}}return r.as!==-1},
Xx(d,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l=new Int32Array(257),k=new Int32Array(256),j=J.er(C.Y.gbP(a0),0,null),i=new B.a8g(a1),h=new B.a8e(a1),g=new B.a8f(a1),f=new B.a8i(a1),e=new B.a8h()
for(x=0;x<257;++x)l[x]=0
for(x=0;x<a2;++x){w=j[x]
l[w]=l[w]+1}for(x=0;x<256;++x)k[x]=l[x]
for(x=1;x<257;++x)l[x]=l[x]+l[x-1]
for(w=d.$flags|0,x=0;x<a2;++x){v=j[x]
u=l[v]-1
l[v]=u
w&2&&A.h(d)
d[u]=x}t=2+C.d.aX(a2,32)
for(w=a1.$flags|0,x=0;x<t;++x){w&2&&A.h(a1)
a1[x]=0}for(x=0;x<256;++x)i.$1(l[x])
for(x=0;x<32;++x){w=a2+2*x
i.$1(w)
h.$1(w+1)}for(w=a0.$flags|0,s=1;;){for(v=0,x=0;x<a2;++x){if(g.$1(x))v=x
u=d[x]-s
if(u<0)u+=a2
w&2&&A.h(a0)
a0[u]=v}for(r=0,q=-1;;){u=q+1
for(;;){if(!(g.$1(u)&&e.$1(u)))break;++u}if(g.$1(u)){while(J.d(f.$1(u),4294967295))u+=32
while(g.$1(u))++u}p=u-1
if(p>=a2)break
for(;;){if(!(!g.$1(u)&&e.$1(u)))break;++u}if(!g.$1(u)){while(J.d(f.$1(u),0))u+=32
while(!g.$1(u))++u}q=u-1
if(q>=a2)break
if(q>p){r+=q-p+1
if(!this.amq(d,a0,p,q))return!1
for(x=p,o=-1;x<=q;++x){n=a0[d[x]]
if(o!==n){i.$1(x)
o=n}}}}s*=2
if(s>a2||r===0)break}for(w=j.$flags|0,v=0,x=0;x<a2;++x){while(m=k[v],m===0)++v
k[v]=m-1
m=d[x]
w&2&&A.h(j)
j[m]=v}return v<256},
amq(a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=new Int32Array(100),a0=new Int32Array(100)
e.a=0
x=new B.a8c(e,d,a0)
w=new B.a8b()
v=new B.a8d(a1)
x.$2(a3,a4)
for(u=a1.$flags|0,t=0;s=e.a,s>0;){if(s>=99)return!1
r=e.a=s-1
q=d[r]
p=a0[r]
if(p-q<10){this.amr(a1,a2,q,p)
continue}t=(t*7621+1)%32768
o=C.d.au(t,3)
if(o===0)n=a2[a1[q]]
else n=o===1?a2[a1[C.d.af(q+p,1)]]:a2[a1[p]]
for(m=p,l=m,k=q,j=k;;){for(;;){if(j>l)break
s=a1[j]
i=a2[s]-n
if(i===0){h=a1[k]
u&2&&A.h(a1)
a1[j]=h
a1[k]=s;++k;++j
continue}if(i>0)break;++j}for(;;){if(j>l)break
s=a1[l]
i=a2[s]-n
if(i===0){h=a1[m]
u&2&&A.h(a1)
a1[l]=h
a1[m]=s;--m;--l
continue}if(i<0)break;--l}if(j>l)break
g=a1[j]
s=a1[l]
u&2&&A.h(a1)
a1[j]=s
a1[l]=g;++j;--l}if(l!==j-1)return!1
if(m<k)continue
i=w.$2(k-q,j-k)
v.$3(q,j-i,i)
s=m-l
f=w.$2(p-m,s)
v.$3(j,p-f+1,f)
i=q+j-k-1
f=p-s+1
if(i-q>p-f){x.$2(q,i)
x.$2(f,p)}else{x.$2(f,p)
x.$2(q,i)}}return!0},
amr(d,e,f,g){var x,w,v,u,t,s
if(f===g)return
if(g-f>3)for(x=g-4,w=d.$flags|0;x>=f;--x){v=d[x]
u=e[v]
t=x+4
for(;;){if(!(t<=g&&u>e[d[t]]))break
s=d[t]
w&2&&A.h(d)
d[t-4]=s
t+=4}w&2&&A.h(d)
d[t-4]=v}for(x=g-1,w=d.$flags|0;x>=f;--x){v=d[x]
u=e[v]
t=x+1
for(;;){if(!(t<=g&&u>e[d[t]]))break
s=d[t]
w&2&&A.h(d)
d[t-1]=s;++t}w&2&&A.h(d)
d[t-1]=v}},
asO(b1,b2,b3,b4,b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this,a6=new Int32Array(256),a7=new Uint8Array(256),a8=new Int32Array(256),a9=new Int32Array(256),b0=new B.a8v(a5)
for(x=b4.$flags|0,w=65536;w>=0;--w){x&2&&A.h(b4)
b4[w]=0}v=b2[0]<<8
w=b5-1
for(u=b3.$flags|0,t=w;t>=3;t-=4){u&2&&A.h(b3)
b3[t]=0
v=(v>>>8|b2[t]<<8)>>>0
s=b4[v]
x&2&&A.h(b4)
b4[v]=s+1
s=t-1
b3[s]=0
v=(v>>>8|b2[s]<<8)>>>0
b4[v]=b4[v]+1
s=t-2
b3[s]=0
v=(v>>>8|b2[s]<<8)>>>0
b4[v]=b4[v]+1
s=t-3
b3[s]=0
v=(v>>>8|b2[s]<<8)>>>0
b4[v]=b4[v]+1}for(;t>=0;--t){u&2&&A.h(b3)
b3[t]=0
v=(v>>>8|b2[t]<<8)>>>0
s=b4[v]
x&2&&A.h(b4)
b4[v]=s+1}for(s=b2.$flags|0,t=0;t<34;++t){r=b5+t
q=b2[t]
s&2&&A.h(b2)
b2[r]=q
u&2&&A.h(b3)
b3[r]=0}for(t=1;t<=65536;++t){s=b4[t]
r=b4[t-1]
x&2&&A.h(b4)
b4[t]=s+r}p=b2[0]<<8
for(s=b1.$flags|0,t=w;t>=3;t-=4){p=(p>>>8|b2[t]<<8)>>>0
v=b4[p]-1
x&2&&A.h(b4)
b4[p]=v
s&2&&A.h(b1)
b1[v]=t
r=t-1
p=(p>>>8|b2[r]<<8)>>>0
v=b4[p]-1
b4[p]=v
b1[v]=r
r=t-2
p=(p>>>8|b2[r]<<8)>>>0
v=b4[p]-1
b4[p]=v
b1[v]=r
r=t-3
p=(p>>>8|b2[r]<<8)>>>0
v=b4[p]-1
b4[p]=v
b1[v]=r}for(;t>=0;--t){p=(p>>>8|b2[t]<<8)>>>0
v=b4[p]-1
x&2&&A.h(b4)
b4[p]=v
s&2&&A.h(b1)
b1[v]=t}for(t=0;t<=255;++t){a7[t]=0
a6[t]=t}o=1
do o=3*o+1
while(o<=256)
do{o=C.d.aX(o,3)
for(x=o-1,t=o;t<=255;++t){n=a6[t]
for(v=t;m=v-o,b0.$1(a6[m])>b0.$1(n);v=m){a6[v]=a6[m]
if(m<=x){v=m
break}}a6[v]=n}}while(o!==1)
for(t=0,l=0;t<=255;++t){k=a6[t]
for(x=k<<8>>>0,v=0;v<=255;++v)if(v!==k){j=x+v
r=a5.ay
r===$&&A.a()
q=r[j]
if((q&2097152)===0){i=(q&4292870143)>>>0
h=((r[j+1]&4292870143)>>>0)-1
if(h>i){if(!a5.asM(b1,b2,b3,b5,i,h,2))return!1
l+=h-i+1
r=a5.Q
r===$&&A.a()
if(r<0)return!0}}r=a5.ay
q=r[j]
r.$flags&2&&A.h(r)
r[j]=(q|2097152)>>>0}if(a7[k]!==0)return!1
for(r=a5.ay,v=0;v<=255;++v){r===$&&A.a()
q=(v<<8>>>0)+k
a8[v]=(r[q]&4292870143)>>>0
a9[v]=((r[q+1]&4292870143)>>>0)-1}r===$&&A.a()
v=(r[x]&4292870143)>>>0
for(;v<a8[k];++v){g=b1[v]-1
if(g<0)g+=b5
f=b2[g]
if(a7[f]===0){q=a8[f]
a8[f]=q+1
s&2&&A.h(b1)
b1[q]=g}}for(q=k+1<<8>>>0,v=((r[q]&4292870143)>>>0)-1;e=a9[k],v>e;--v){g=b1[v]-1
if(g<0)g+=b5
f=b2[g]
if(a7[f]===0){e=a9[f]
a9[f]=e-1
s&2&&A.h(b1)
b1[e]=g}}d=a8[k]
if(d-1!==e)e=d===0&&e===w
else e=!0
if(!e)return!1
for(v=0;v<=255;++v){e=(v<<8>>>0)+k
d=r[e]
r.$flags&2&&A.h(r)
r[e]=(d|2097152)>>>0}a7[k]=1
if(t<255){a0=(r[x]&4292870143)>>>0
a1=((r[q]&4292870143)>>>0)-a0
if(a1>0){for(a2=0;C.d.af(a1,a2)>65534;)++a2
for(v=a1-1,m=v;m>=0;--m){a3=b1[a0+m]
a4=C.d.af(m,a2)&65535
u&2&&A.h(b3)
b3[a3]=a4
if(a3<34)b3[a3+b5]=a4
if(C.d.af(v,a2)>65535)return!1}}}}return!0},
asM(a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0={},a1=new Int32Array(100),a2=new Int32Array(100),a3=new Int32Array(100),a4=new Int32Array(3),a5=new Int32Array(3),a6=new Int32Array(3)
a0.a=0
x=new B.a8t(a0,a1,a2,a3)
w=new B.a8p()
v=new B.a8u(a7)
u=new B.a8q()
t=new B.a8r(a5,a4)
s=new B.a8s(a4,a5,a6)
x.$3(b1,b2,b3)
for(r=a7.$flags|0;q=a0.a,q>0;){if(q>=98)return!1
p=a0.a=q-1
o=a1[p]
n=a2[p]
m=a3[p]
if(n-o<20||m>14){this.asN(a7,a8,a9,b0,o,n,m)
q=this.Q
q===$&&A.a()
if(q<0)return!0
continue}l=w.$3(a8[a7[o]+m],a8[a7[n]+m],a8[a7[C.d.af(o+n,1)]+m])
for(k=n,j=k,i=o,h=i;;){for(;;){if(h>j)break
q=a7[h]
g=a8[q+m]-l
if(g===0){f=a7[i]
r&2&&A.h(a7)
a7[h]=f
a7[i]=q;++i;++h
continue}if(g>0)break;++h}for(;;){if(h>j)break
q=a7[j]
g=a8[q+m]-l
if(g===0){f=a7[k]
r&2&&A.h(a7)
a7[j]=f
a7[k]=q;--k;--j
continue}if(g<0)break;--j}if(h>j)break
e=a7[h]
q=a7[j]
r&2&&A.h(a7)
a7[h]=q
a7[j]=e;++h;--j}if(j!==h-1)return!1
if(k<i){x.$3(o,n,m+1)
continue}g=u.$2(i-o,h-i)
v.$3(o,h-g,g)
q=k-j
d=u.$2(n-k,q)
v.$3(h,n-d+1,d)
g=o+h-i-1
d=n-q+1
a4[0]=o
a5[0]=g
a6[0]=m
a4[1]=d
a5[1]=n
a6[1]=m
a4[2]=g+1
a5[2]=d-1
a6[2]=m+1
if(t.$1(0)<t.$1(1))s.$2(0,1)
if(t.$1(1)<t.$1(2))s.$2(1,2)
if(t.$1(0)<t.$1(1))s.$2(0,1)
if(t.$1(0)<t.$1(1))return!1
if(t.$1(1)<t.$1(2))return!1
x.$3(a4[0],a5[0],a6[0])
x.$3(a4[1],a5[1],a6[1])
x.$3(a4[2],a5[2],a6[2])}return!0},
asN(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p,o,n=this,m=i-h+1
if(m<2)return
for(x=0;E.tw[x]<m;)++x;--x
for(w=d.$flags|0;x>=0;--x){v=E.tw[x]
u=h+v
for(t=u-1;;){if(u>i)break
s=d[u]
for(r=s+j,q=u;p=q-v,n.LX(d[p]+j,r,e,f,g);q=p){o=d[p]
w&2&&A.h(d)
d[q]=o
if(p<=t){q=p
break}}w&2&&A.h(d)
d[q]=s;++u
if(u>i)break
s=d[u]
for(r=s+j,q=u;p=q-v,n.LX(d[p]+j,r,e,f,g);q=p){d[q]=d[p]
if(p<=t){q=p
break}}d[q]=s;++u
if(u>i)break
s=d[u]
for(r=s+j,q=u;p=q-v,n.LX(d[p]+j,r,e,f,g);q=p){d[q]=d[p]
if(p<=t){q=p
break}}d[q]=s;++u
r=n.Q
r===$&&A.a()
if(r<0)return}}},
LX(d,e,f,g,h){var x,w,v,u,t,s
if(d===e)return!1
x=f[d]
w=f[e]
if(x!==w)return x>w;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w;++d;++e
v=h+8
do{x=f[d]
w=f[e]
if(x!==w)return x>w
u=g[d]
t=g[e]
if(u!==t)return u>t;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w
u=g[d]
t=g[e]
if(u!==t)return u>t;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w
u=g[d]
t=g[e]
if(u!==t)return u>t;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w
u=g[d]
t=g[e]
if(u!==t)return u>t;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w
u=g[d]
t=g[e]
if(u!==t)return u>t;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w
u=g[d]
t=g[e]
if(u!==t)return u>t;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w
u=g[d]
t=g[e]
if(u!==t)return u>t;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w
u=g[d]
t=g[e]
if(u!==t)return u>t;++d;++e
if(d>=h)d-=h
if(e>=h)e-=h
v-=8
s=this.Q
s===$&&A.a()
this.Q=s-1}while(v>=0)
return!1},
UH(d){var x,w,v=this,u=v.f
u===$&&A.a()
x=d===u
if(!x){w=v.r
w===$&&A.a()
w=w===1}else w=!1
if(w){x=v.x
x===$&&A.a()
v.x=D.b5j(u,x)
x=v.CW
x===$&&A.a()
u=v.f
x.$flags&2&&A.h(x)
x[u]=1
x=v.ch
x===$&&A.a()
w=v.w
w===$&&A.a()
x.$flags&2&&A.h(x)
x[w]=u
v.w=w+1
v.f=d}else{if(x){x=v.r
x===$&&A.a()
x=x===255}else x=!0
if(x){if(u<256)v.UP()
v.f=d
v.r=1}else{u=v.r
u===$&&A.a()
v.r=u+1}}},
UP(){var x,w,v,u,t,s=this,r=0
for(;;){x=s.r
x===$&&A.a()
if(!(r<x))break
x=s.f
x===$&&A.a()
w=s.x
w===$&&A.a()
s.x=(w<<8^F.e0[w>>>24&255^x&255])>>>0;++r}w=s.CW
w===$&&A.a()
v=s.f
v===$&&A.a()
w.$flags&2&&A.h(w)
w[v]=1
u=s.ch
t=s.w
switch(x){case 1:u===$&&A.a()
t===$&&A.a()
u.$flags&2&&A.h(u)
u[t]=v
s.w=t+1
break
case 2:u===$&&A.a()
t===$&&A.a()
u.$flags&2&&A.h(u)
u[t]=v
x=s.w=t+1
u[x]=v
s.w=x+1
break
case 3:u===$&&A.a()
t===$&&A.a()
u.$flags&2&&A.h(u)
u[t]=v
x=s.w=t+1
u[x]=v
x=s.w=x+1
u[x]=v
s.w=x+1
break
default:x-=4
w[x]=1
u===$&&A.a()
t===$&&A.a()
u.$flags&2&&A.h(u)
u[t]=v
t=s.w=t+1
u[t]=v
t=s.w=t+1
u[t]=v
t=s.w=t+1
u[t]=v
t=s.w=t+1
u[t]=x
s.w=t+1
break}}}
B.X7.prototype={
gpd(){var x=this.z
if(x===$)x=this.z=new D.uC(this.a,new Uint8Array(65536),F.N)
return x},
gXH(){switch(2){case 2:break}return 4},
lb(){while(this.e-this.d>=65536)this.a3i(65536)},
rI(){var x=this,w=x.e-x.d
if(w>0)x.a3i(w)
x.a3o()
if(x.as){x.gpd().ac(0);++x.ax
x.aAt()}x.aAy()
x.gpd().oL()},
a3i(d){var x,w,v,u=this
u.a3o()
u.aAu()
x=u.b
w=u.d
v=A.da(x,w,w+d)
u.amQ(v)
w=u.gpd()
w.ac(u.ay===0?1:2)
x=d-1
w.ac(C.d.af(x,8)&255)
w.ac(x&255)
w.bA(v)
u.ax=u.ax+(d+3)
u.ay+=d
u.dz(0,d)},
amQ(d){switch(2){case 2:this.CW.a.cR(d)
break}},
a3o(){var x,w,v,u=this
if(u.Q)return
u.Q=!0
x=u.gpd()
w=y.r
x.bA(A.b([253,55,122,88,90,0],w))
v=new Uint8Array(A.cz(A.b([0,u.gXH()],w)))
x.bA(v)
x.dd(D.dy(v,0))},
aAu(){var x,w,v,u,t,s=this
if(s.as)return
s.as=!0
x=D.ey(32768)
x.ac(33)
x.ac(1)
x.ac(B.b17(8388608))
w=6+x.b
while(C.d.au(w,4)!==0)++w
v=D.ey(32768)
v.ac(C.d.aX(w,4)-1)
v.ac(0)
v.bA(x.ea())
for(u=w-4;v.b<u;)v.ac(0)
t=v.ea()
s.at=w
u=s.gpd()
u.bA(t)
u.dd(D.dy(t,0))},
aAt(){var x,w=this
for(x=0;C.d.au(w.at+w.ax+x,4)!==0;){w.gpd().ac(0);++x}switch(2){case 2:w.gpd().bA(w.CW.gOr())
break}w.cy.push(new B.a1O(w.at+w.ax+8,w.ay))},
aAy(){var x,w,v,u,t,s,r,q=D.ey(32768)
q.ac(0)
x=this.cy
q.bA(B.aSg(x.length))
for(w=x.length,v=0;v<x.length;x.length===w||(0,A.F)(x),++v){u=x[v]
q.bA(B.aSg(u.a))
q.bA(B.aSg(u.b))}while(C.d.au(q.b,4)!==0)q.ac(0)
t=q.ea()
x=this.gpd()
x.bA(t)
x.dd(D.dy(t,0))
s=D.ey(32768)
s.dd(C.d.aX(t.length+4,4)-1)
s.ac(0)
s.ac(this.gXH())
r=s.ea()
x.dd(D.dy(r,0))
x.bA(r)
x.bA(A.b([89,90],y.r))}}
B.a1O.prototype={}
B.awg.prototype={
H(){return"XZCheck."+this.b}}
B.X6.prototype={
z6(d,e){var x=E.a9y,w=e.a
e.a=F.N
try{this.am8(d,e,x)}finally{e.a=w}},
am8(d,e,f){var x,w,v,u,t,s,r,q,p,o=0
switch(f.a){case 0:break
case 1:o=1
break
case 2:o=4
break
case 3:o=10
break}x=y.r
e.bA(A.b([253,55,122,88,90,0],x))
w=D.ey(64)
w.ac(0)
w.ac(o)
v=w.ea()
e.bA(v)
e.dd(D.dy(v,0))
u=A.b([],y.j)
t=d.gv(d)
if(t>0)u.push(new B.a5i(this.aAs(e,d,o),t))
s=e.gv(e)
this.aAF(e,u)
r=e.gv(e)
q=D.ey(16)
q.dd(C.d.aX(r-s,4)-1)
q.ac(0)
q.ac(o)
p=q.ea()
e.dd(D.dy(p,0))
e.bA(p)
e.bA(A.b([89,90],x))
e.dY()},
aAs(a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=a3.gv(a3)
C.f.aX(a1+65536-1,65536)
a1
o=D.ey(24)
n=A.b([],y.p)
m=D.ey(16)
a0.yf(m,33)
a0.yf(m,1)
m.ac(B.b17(8388608))
n.push(m)
l=6+o.b
for(k=n.length,j=0;j<k;++j)l+=n[j].b
while(C.d.au(l,4)!==0)++l
i=D.ey(64)
i.ac(C.d.aX(l,4)-1)
i.ac((k-1|0)>>>0)
i.bA(o.ea())
for(k=n.length,j=0;j<n.length;n.length===k||(0,A.F)(n),++j)i.bA(n[j].ea())
a0.a3m(i)
h=i.ea()
g=a2.gv(a2)
a2.bA(h)
a2.dd(D.dy(h,0))
x=0
w=new D.PQ(new D.PR())
v=D.aXj()
u=a3.gaE()
t=null
try{for(s=0,k=a4&15;s<a1;s+=65536){r=a1-s<65536?a1-s:65536
q=a3.Ay(r)
if(q==null){if(t==null)t=new Uint8Array(65536)
p=a3.l0(t,0,r)
if(p<=0)break
q=A.da(t,0,p)}switch(k){case 1:x=D.dy(q,x)
break
case 4:f=q
w.a.cR(f)
break
case 10:v.hW(q,0,q.length)
break}a0.aAA(a2,q,J.d(s,0))}}finally{a3.dU(u)}a2.ac(0)
e=a0.a3n(a2,g)
d=a4&15
switch(d){case 0:break
case 1:a2.dd(x)
break
case 4:a2.bA(w.gOr())
break
case 10:a2.bA(v.a5x())
break
default:throw A.f("Unknown check type "+d)}return a2.gv(a2)-g-e},
aAA(d,e,f){var x,w,v,u=e.length,t=f,s=0
do{x=u-s
x=x<65536?x:65536
d.ac(t?1:2)
w=x-1
d.ac(C.d.af(w,8)&255)
d.ac(w&255)
v=s+x
d.bA(A.da(e,s,v))
if(v<u){s=v
t=!1
continue}else break}while(!0)},
aAF(d,e){var x,w,v,u,t=this,s=D.ey(64)
s.ac(0)
t.yf(s,e.length)
for(x=e.length,w=0;w<e.length;e.length===x||(0,A.F)(e),++w){v=e[w]
t.yf(s,v.a)
t.yf(s,v.b)}t.a3m(s)
u=s.ea()
d.bA(u)
d.dd(D.dy(u,0))},
yf(d,e){var x
for(x=e;x>=128;){d.ac(x&127|128)
x=C.d.af(x,7)}d.ac(x)},
a3n(d,e){var x
for(x=0;C.d.au(d.gv(d)-e,4)!==0;){d.ac(0);++x}return x},
a3m(d){return this.a3n(d,0)}}
B.a5i.prototype={}
B.azj.prototype={
D(d,e){return this.a=D.dy(e,this.a)}}
B.a5k.prototype={}
B.aKX.prototype={}
B.awv.prototype={
aF8(d,e,f,g,h,i){var x,w,v,u=this,t=null,s=new B.aKX(h,A.b([],y.E))
s.b=B.b_4(t)
s.c=B.b_1(t)
s.d=null
u.a=s
u.b=e
u.c=e.a
e.a=F.N
try{for(s=d.a,w=A.a1(s),s=new J.cG(s,s.length,w.i("cG<1>")),w=w.c;s.t();){v=s.d
x=v==null?w.a(v):v
v=u.aAZ(x,!1,g,t)
if(v!=null)v.rI()}s=u.a
w=u.b
w.toString
u.aAv(s.e,t,w)
u.a0p()}finally{u.a0p()}},
aF6(d,e,f,g,h,i){var x,w,v,u,t,s
for(x=d.a,w=A.a1(x),x=new J.cG(x,x.length,w.i("cG<1>")),w=w.c,v=22,u=0;x.t();){t=x.d
if(t==null)t=w.a(t)
v+=128+3*t.a.length
s=t.at
if(t.Q===F.bm&&s instanceof D.rP){t=s.a
t=t==null?null:t.length
u+=t==null?0:t}}i=u>0?D.ey(v+u):D.ey(32768)
this.aF8(d,i,!1,f,g,h)
return i.ea()},
pA(d){return this.aF6(d,!1,null,1,null,null)},
ajr(d,e){var x
if(d instanceof D.rP)return!0
x=!1
if(e===F.bm)x=y.i.b(d)
return x},
Sz(d){var x,w,v,u,t,s,r,q,p,o=d.at
if(o==null)return 0
if(o.gQx()){x=new B.azj()
w=new D.uC(x,new Uint8Array(65536),F.N)
o.a5h(w)
w.oL()
return x.a}v=o.j2(!1)
v.cW()
if(!(v instanceof D.fF)){u=Math.min(v.gv(v),1048576)
t=new Uint8Array(u)
for(s=0;;){r=v.l0(t,0,u)
if(r<=0)break
s=D.dy(A.da(t,0,r),s)}v.cW()
return s}q=v.gv(0)
for(s=0;q>1048576;){p=v.ft(1048576,v.gaE())
v.dU(v.gaE()+p.gv(0))
s=D.dy(p.bY(),s)
q-=1048576}if(q>0)s=D.dy(v.d3(q).bY(),s)
v.c=0
return s},
aAZ(c0,c1,c2,c3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=this,b8=null,b9=new B.a5k(F.ch)
b7.x=b7.w=null
k=new A.el(A.wK(c0.ga7V()*1000,0),0,!1)
j=c0.a
i=b9.a=A.fy(j,"\\","/")
h=c0.ch
g=!h
if(g&&!C.e.fB(i,"/"))i=b9.a=i+"/"
if(i.length>16383&&C.bk.ct(i).length>65535)throw A.f(D.cb("zip: name is longer than 65535 bytes"))
i=b7.a
i===$&&A.a()
i=i.b
i===$&&A.a()
if(i==null){i=B.b_4(k)
i.toString}b9.b=i
i=b7.a.c
i===$&&A.a()
if(i==null){i=B.b_1(k)
i.toString}b9.c=i
b7.a.d===$&&A.a()
i=c0.ga7V()
b9.d=i
b9.dx=c0.b
b9.dy=h
f=c0.Q
x=f==null?F.ch:f
if(g)x=F.bm
i=c0.w
g=i==null
e=g?b8:i.length!==0
if(e===!0){d=C.bk.ct(g?"":i)
x=F.bm
a0=D.e8(d,F.N,b8,b8)
a1=D.dy(d,0)
a2=d.length
b9.dx=c0.b&4095|40960
b9.fr=!0}else{a0=b8
if(h){i=c0.at
i=y.i.b(i)&&i.at!=null}else i=!1
if(i){a3=y.i.a(c0.at)
if(!a3.gaH_()){j=D.cb("zip: CRC32 of "+j+" is unknown without AES")
throw A.f(j)}x=F.bm
a0=a3.j2(!1)
a1=a3.f
b9.ax=a3.at
b9.CW=a3.b&6}else if(h){j=c0.at
if(j!=null&&j.gQx()){j=c0.Q
i=c0.at
if(j===F.bm)a0=i==null?b8:i.j2(!0)
else{a0=i==null?b8:i.j2(!1)
j=c0.at
if(y.i.b(j)){x=j.c
b9.ch=(j.b&2)!==0}}a1=c0.y
a1=a1!=null?a1:b7.Sz(c0)}else{if(x===F.dP)x=F.ch
j=!1
if(x===F.dQ)if(c0.ay===0){j=c0.at
j=j==null?b8:j.gv(j)
j=(j==null?0:j)===0}if(j)x=F.bm
a4=c0.at
j=a4!=null
a5=j&&!b7.ajr(a4,x)
a6=a5&&x===F.ch
a7=!1
if(x===F.cR||x===F.dQ||x===F.eH)if(j)a7=a5
a8=a5&&x===F.bm
a1=!a6&&!a7&&!a8?b7.Sz(c0):0
a9=b7.a.a
w=a9
b0=x===F.cR
b1=b0?-131072:-1
b2=b0?22:9
if(w<b1||w>b2)throw A.f(A.dU(w,"level","Must be "+b1+" to "+b2))
j=c0.at
if(j==null){x=F.bm
a0=D.e8(new Uint8Array(0),F.N,b8,b8)}else if(a7){b9.z=a9===0?3:a9
j=j.j2(!1)
b9.x=j
if(j!==null)j.cW()
b3=c0.ay
b9.as=b3+(b3>>>6)+4096>4294967295}else if(a6){b9.z=w
j=j.j2(!1)
b9.x=j
if(j!==null)j.cW()
b3=c0.ay
b9.as=b3+(b3>>>12)+(b3>>>14)+(b3>>>25)+13>4294967295}else if(a8){j=j.j2(!1)
b9.x=j
if(j!==null)j.cW()
b9.as=c0.ay+4096>4294967295}else if(x===F.ch){v=j.j2(!1)
u=B.aQv(J.bg(v))
t=v.gaE()
try{E.q2.a5S(v,u,w,!0)}finally{v.dU(t)}a0=D.e8(u.ea(),F.N,b8,b8)}else if(x===F.eH){s=B.aOk()
r=j.j2(!1)
q=B.aQv(J.bg(r))
p=r.gaE()
try{s.z6(r,q)}finally{r.dU(p)}a0=D.e8(q.ea(),F.N,b8,b8)}else if(x===F.cR||x===F.dQ){o=a9
n=j.j2(!1)
m=B.aQv(J.bg(n))
l=n.gaE()
try{if(x===F.cR){j=J.d(o,0)?b8:o
new B.Xc(3,b8).a5R(n,m,j)}else new B.X6().z6(n,m)}finally{n.dU(l)}a0=D.e8(m.ea(),F.N,b8,b8)}else a0=j.j2(!1)}}else a1=0
a2=-1}j=a0==null?b8:a0.gv(a0)
if(j==null)j=0
i=null==null?0:b8
h=b7.w
h=h==null?b8:h.length
if(h==null)h=0
g=b7.x
g=g==null?b8:g.length
if(g==null)g=0
b4=j+i+h+g
b5=b9.x!=null
b9.Q=b5
b9.e=a1
b9.f=b5?0:b4
b9.w=a0
b9.r=c0.ay
if(a2>=0)b9.r=a2
b9.at=x
b9.cx=null
b9.cy=b7.b.b
j=new B.awx(b9,!1,c0)
b7.a.e.push(b9)
i=b7.b
i.toString
b6=b7.aAw(b9,i,j,b8)
if(b6==null)j.$0()
return b6},
a0p(){var x,w=this.c
if(w!=null){x=this.b
if(x!=null)x.a=w
this.c=null}},
JW(d){var x=d.ax
if(x==null){x=d.at
if(x===F.ch)x=8
else if(x===F.eH)x=12
else if(x===F.dP)x=14
else if(x===F.cR)x=93
else x=x===F.dQ?95:0}return x},
XT(d){var x=D.ey(11),w=this.JW(d)
x.dZ(39169)
x.dZ(7)
x.dZ(d.ay)
x.bA(C.po.ct("AE"))
x.ac(3)
x.dZ(w)
return x.ea()},
aAw(d,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=4294967295,e=d.a
e===$&&A.a()
a0.dd(67324752)
v=d.f
u=v>4294967295||d.r>4294967295
t=d.Q
s=(t?8:0)|2048
r=d.at===F.dP
if(r&&d.ch)s|=2
s=d.db=s|d.CW
q=(s&1)!==0
p=q?99:this.JW(d)
o=d.b
n=d.c
m=t?0:d.e
if(t)l=0
else l=u?f:v
if(t)k=0
else k=u?f:d.r
j=A.b([],y.r)
if(u&&!d.as){i=D.ey(20)
i.ac(1)
i.ac(0)
i.ac(16)
i.ac(0)
i.k6(d.r)
i.k6(d.f)
C.c.K(j,i.ea())}if(d.as){C.c.K(j,E.UE)
C.c.K(j,E.R_)}if(q)C.c.K(j,this.XT(d))
x=d.w
h=C.bk.ct(e)
if(r)e=63
else e=u||d.as?45:20
a0.dZ(e)
a0.dZ(s)
a0.dZ(p)
a0.dZ(o)
a0.dZ(n)
a0.dd(m)
a0.dd(d.as?f:l)
a0.dd(d.as?f:k)
a0.dZ(h.length)
a0.dZ(j.length)
a0.bA(h)
a0.bA(j)
g=d.x
if(g!=null)return B.aYj(g,a0,d,a1)
else{if(x!=null){e=x
e=e.gv(e)>1048576}else e=!1
if(e)return B.aYj(x,a0,d,a1)
else if(x!=null){w=x.gaE()
try{a0.qh(x)}finally{x.dU(w)}}}return null},
aAv(b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=4294967295,a8=C.bk.ct(""),a9=b2.b
for(x=b0.length,w=y.r,v=!1,u=0;t=b0.length,u<t;b0.length===x||(0,A.F)(b0),++u){s=b0[u]
r=s.f>4294967295||s.r>4294967295||s.cy>4294967295
v=C.jh.Ij(v,r)
t=s.a
t===$&&A.a()
t=new A.fY(t)
t=t.f3(t,new B.aww())
q=t?40:20
t=s.fr?3:0
p=s.at===F.dP
if(p)o=63
else o=s.as||r?45:20
n=s.Q?2056:2048
m=(s.db&1)!==0
if(m)n|=1
if(p&&s.ch)n|=2
l=s.CW
k=m?99:this.JW(s)
j=s.b
i=s.c
h=s.e
g=r?a7:s.f
f=r?a7:s.r
e=s.dx<<16>>>0
if(!s.dy)e=(e|16)>>>0
d=r?a7:s.cy
a0=A.b([],w)
if(r){a1=new D.lp(new Uint8Array(28),F.N)
a1.ac(1)
a1.ac(0)
a1.ac(24)
a1.ac(0)
a1.k6(s.r)
a1.k6(s.f)
a1.k6(s.cy)
C.c.K(a0,J.er(C.n.gbP(a1.c),a1.c.byteOffset,a1.b))}if((s.db&1)!==0)C.c.K(a0,this.XT(s))
a2=C.d.au(s.d,4294967296)
C.c.K(a0,A.b([85,84,5,0,1,C.d.au(a2,256),C.d.au(C.d.aX(a2,256),256),C.d.au(C.d.aX(a2,65536),256),C.d.aX(a2,16777216)],w))
a3=s.cx
if(a3==null)a3=""
a4=C.bk.ct(s.a)
a5=C.bk.ct(a3)
b2.dd(33639248)
b2.dZ((t<<8|q)>>>0)
b2.dZ(o)
b2.dZ(n|l)
b2.dZ(k)
b2.dZ(j)
b2.dZ(i)
b2.dd(h)
b2.dd(g)
b2.dd(f)
b2.dZ(a4.length)
b2.dZ(a0.length)
b2.dZ(a5.length)
b2.dZ(0)
b2.dZ(0)
b2.dd(e)
b2.dd(d)
b2.bA(a4)
b2.bA(a0)
b2.bA(a5)}x=b2.b
a6=x-a9
r=v||t>65535||a6>4294967295||a9>4294967295
if(r){b2.dd(101075792)
b2.k6(44)
b2.dZ(45)
b2.dZ(45)
b2.dd(0)
b2.dd(0)
b2.k6(t)
b2.k6(t)
b2.k6(a6)
b2.k6(a9)
b2.dd(117853008)
b2.dd(0)
b2.k6(x)
b2.dd(1)}b2.dd(101010256)
b2.dZ(0)
b2.dZ(r?65535:0)
b2.dZ(r?65535:t)
b2.dZ(r?65535:t)
b2.dd(r?a7:a6)
b2.dd(r?a7:a9)
b2.dZ(a8.length)
b2.bA(a8)}}
B.awy.prototype={
gno(){var x,w=this,v=w.w
if(v===$){x=w.r
v=w.w=x==null?w.b:x}return v},
gay3(){var x,w=this,v=w.y
if(v===$){x=w.c
if(x.Q&&x.at===F.ch)w.gno()
w.y!==$&&A.ac()
v=w.y=null}return v},
ayr(){var x,w=this,v=w.a,u=v.gv(v)<65536?v.gv(v):65536
if(w.Q||u<=0)return!1
x=v.d3(u).bY()
v=w.c
v.e=D.dy(x,v.e)
w.x=w.x+x.length
w.gno().bA(x)
return!0},
am7(){var x,w,v=this,u=v.a,t=u.gv(u)<65536?u.gv(u):65536
if(v.Q||t<=0)return!1
x=v.ayi()
w=u.d3(t).bY()
u=v.c
u.e=D.dy(w,u.e)
u=w.length
v.x=v.x+u
x.ey(w,0,u,!1)
return!0},
ayi(){var x,w,v,u,t,s,r=this,q=r.z
if(q==null){q=r.c
switch(q.at.a){case 3:x=r.gno()
q=q.z
w=r.a
w=w.gv(w)
v=B.aYm()
u=new Uint32Array(3)
C.Y.h8(u,0,$.aO4())
t=D.awm()
q=B.b18(q)
s=new Uint8Array(0)
q=new B.Xb(q,w,v,u,t,new B.IN(x),s,new Uint8Array(0))
if(w<0)A.P(A.dU(w,"contentSize","Must not be negative"))
break
case 5:q=r.gno()
x=D.aXj()
w=A.b([],y.n)
v=new Uint8Array(0)
q=new B.X7(new D.PQ(new D.PR()),x,w,new B.IN(q),v,new Uint8Array(0))
break
default:q=r.gno()
x=B.aOk()
w=new Uint8Array(0)
q=new B.OM(x,new B.IN(q),w,new Uint8Array(0))
break}q=r.z=q}return q},
rI(){var x,w,v,u,t,s=this
if(s.Q)return
x=s.c
if(!x.Q){x=s.a
s.b.qh(x)
s.Q=!0
x.dU(s.f)
s.d.$0()
return}s.gay3()
w=x.at
if(w===F.bm)while(s.ayr());else if(w!==F.ch)s.amI()
else{v=s.a.bY()
x.e=D.dy(v,0)
s.x=v.length
E.q2.a5S(D.e8(v,F.N,null,null),s.gno(),x.z,!0)}w=s.r
if(w!=null){w.Kx()
u=w.c
u.a68()
w=w.b
u=u.f
u===$&&A.a()
w.bA(u)}s.Q=!0
s.a.cW()
w=s.b
x.f=w.b-s.e
x.r=s.x
w.dd(134695760)
w.dd(x.e)
u=x.as
t=x.f
if(u){w.k6(t)
w.k6(x.r)}else{w.dd(t)
w.dd(x.r)}s.d.$0()},
amI(){var x,w,v=this,u=v.z
if(u!=null){while(v.am7());u.ap()
return}x=v.a
w=new B.azi(x,new Uint8Array(1),x.a)
x=v.c
switch(x.at.a){case 3:new B.Xc(3,null).a5R(w,v.gno(),x.z)
break
case 5:new B.X6().z6(w,v.gno())
break
default:B.aOk().z6(w,v.gno())}x.e=w.c
v.x=w.d}}
B.azi.prototype={
gaE(){return this.b.gaE()},
gv(d){var x=this.b
return x.gv(x)},
gdI(){return this.b.gdI()},
dU(d){return this.b.dU(d)},
n8(d,e,f){return this.b.n8(d,e,f)},
ft(d,e){return this.n8(null,d,e)},
cq(){var x=this,w=x.b.cq(),v=x.e
v.$flags&2&&A.h(v)
v[0]=w
x.c=D.dy(v,x.c);++x.d
return w},
d3(d){var x=this,w=x.b.d3(d).bY()
x.c=D.dy(w,x.c)
x.d=x.d+w.length
return D.e8(w,F.N,null,null)},
l0(d,e,f){var x=this,w=x.b.l0(d,e,f)
x.c=D.dy(A.da(d,e,e+w),x.c)
x.d+=w
return w}}
B.Xu.prototype={
gv(d){return this.f},
ac(d){var x,w,v=this
if(v.e===16384)v.Kx()
x=v.d
w=v.e++
x.$flags&2&&A.h(x)
x[w]=d;++v.f},
hY(d,e){var x,w,v,u,t=this,s=e==null?d.length:e
for(x=t.d,w=0;w<s;){if(t.e===16384)t.Kx()
v=t.e
u=Math.min(s-w,16384-v)
C.n.bb(x,v,v+u,d,w)
t.e+=u
w+=u}t.f+=s},
bA(d){return this.hY(d,null)},
Kx(){var x,w=this,v=w.e
if(v>0){x=w.d
w.c.a8U(x,0,v)
w.b.hY(x,w.e)
w.e=0}},
dY(){},
i2(d,e){return A.P(A.bt("An encrypting stream keeps no bytes"))},
n7(d){return this.i2(d,null)}}
B.awq.prototype={}
B.IN.prototype={
D(d,e){this.a.bA(e)
this.b=this.b+e.length}}
B.aKW.prototype={
a5S(d,e,f,g){var x,w,v,u=null
if(g){w=f==null?6:f
v=u
if(v==null)v=15
B.aUz(d,d instanceof D.fF?d.gv(0):null,w,e,v)
return}x=e.a
e.a=F.cL
try{this.aAJ(d,e,f,u)}finally{e.a=x}},
aAJ(d,e,f,g){var x,w,v,u
e.ac(120)
for(x=0;w=(x|0)>>>0,(30720+w)%31!==0;)++x
e.ac(w)
v=d.gaE()
u=B.biT(d)
d.dU(v)
w=f==null?6:f
B.aUz(d,d instanceof D.fF?d.gv(0):null,w,e,15)
e.dd(u)
e.dY()}}
B.zO.prototype={
H(){return"_DeflateFlushMode."+this.b}}
B.aaY.prototype={
arF(d,e,f){var x,w,v,u,t,s,r=this
if(f===8)f=9
x=!0
if(f>=9)if(f<=15)x=d>9
if(x)throw A.f(A.b9("Invalid Deflate parameters",null))
w=r.anb(d)
if(w==null)return!1
$.l3.b=w
r.p1=new Uint16Array(1146)
r.p2=new Uint16Array(122)
r.p3=new Uint16Array(78)
if(e!=null&&e>=0){x=e+262
v=9
for(;;){if(!(v<f&&C.d.bc(1,v)<=x))break;++v}x=e+2
u=10
for(;;){if(!(u<14&&C.d.bc(1,u)<x))break;++u}t=u
f=v}else t=14
r.as=f
x=r.Q=C.d.bc(1,f)
r.at=x-1
r.db=15
r.cy=32768
r.dx=32767
r.dy=5
r.ax=new Uint8Array(x*2)
r.ch=new Uint16Array(x)
r.CW=new Uint16Array(32768)
x=r.y1=C.d.bc(1,t)
s=x*4
r.f=new Uint8Array(s)
r.r=s
r.aU=x
r.xr=3*x
r.k4=d
r.w=r.x=r.ok=0
r.c=113
r.d=0
x=r.p4
x.a=r.p1
x.c=$.b3c()
x=r.R8
x.a=r.p2
x.c=$.b3b()
x=r.RG
x.a=r.p3
x.c=$.b3a()
r.N=r.S=0
r.R=8
r.Zf()
r.ay=2*r.Q
r.k2=r.fr=r.id=0
r.fx=r.k3=2
r.cx=r.go=0
return!0},
ala(d){var x,w,v,u,t=this,s=t.x
s===$&&A.a()
if(s!==0)t.KP()
s=!0
if(t.a.gdI()){x=t.k2
x===$&&A.a()
if(x===0)s=d!==E.kG&&t.c!==666}if(s){switch($.l3.by().e){case 0:w=t.ald(d)
break
case 1:w=t.alb(d)
break
case 2:w=t.alc(d)
break
default:w=-1
break}s=w===2
if(s||w===3)t.c=666
if(w===0||s)return 0
if(w===1){if(d===E.a9K){t.fL(2,3)
s=$.aNU()
t.uo(256,s)
t.a43()
x=t.R
x===$&&A.a()
v=t.N
v===$&&A.a()
if(1+x+10-v<9){t.fL(2,3)
t.uo(256,s)
t.a43()}t.R=7}else{t.a26(0,0,!1)
if(d===E.a9L){s=t.cy
s===$&&A.a()
x=t.CW
u=0
for(;u<s;++u){x===$&&A.a()
x.$flags&2&&A.h(x)
x[u]=0}}}t.KP()}}if(d!==E.hP)return 0
return 1},
Zf(){var x=this,w=x.p1
w===$&&A.a()
C.b_.cp(w,0,572,0)
w=x.p2
w===$&&A.a()
C.b_.cp(w,0,60,0)
w=x.p3
w===$&&A.a()
C.b_.cp(w,0,38,0)
w=x.p1
w.$flags&2&&A.h(w)
w[512]=1
x.y2=x.M=x.aY=x.p=0},
Mn(d,e){var x,w,v=this.ry,u=v[e],t=e<<1>>>0,s=v.$flags|0,r=this.x2
for(;;){x=this.to
x===$&&A.a()
if(!(t<=x))break
if(t<x&&B.aUA(d,v[t+1],v[t],r))++t
if(B.aUA(d,u,v[t],r))break
x=v[t]
s&2&&A.h(v)
v[e]=x
w=t<<1>>>0
e=t
t=w}s&2&&A.h(v)
v[e]=u},
a0x(d,e){var x,w,v,u,t,s,r,q,p,o,n=d[1]
if(n===0){x=138
w=3}else{x=7
w=4}d.$flags&2&&A.h(d)
d[(e+1)*2+1]=65535
for(v=this.p3,u=0,t=-1,s=0;u<=e;n=r){++u
r=d[u*2+1];++s
if(s<x&&n===r)continue
else{q=3
if(s<w){v===$&&A.a()
p=n*2
o=v[p]
v.$flags&2&&A.h(v)
v[p]=o+s}else if(n!==0){if(n!==t){v===$&&A.a()
p=n*2
o=v[p]
v.$flags&2&&A.h(v)
v[p]=o+1}v===$&&A.a()
p=v[32]
v.$flags&2&&A.h(v)
v[32]=p+1}else if(s<=10){v===$&&A.a()
p=v[34]
v.$flags&2&&A.h(v)
v[34]=p+1}else{v===$&&A.a()
p=v[36]
v.$flags&2&&A.h(v)
v[36]=p+1}}if(r===0){w=q
x=138}else if(n===r){w=q
x=6}else{x=7
w=4}t=n
s=0}},
aiC(){var x,w,v=this,u=v.p1
u===$&&A.a()
x=v.p4.b
x===$&&A.a()
v.a0x(u,x)
x=v.p2
x===$&&A.a()
u=v.R8.b
u===$&&A.a()
v.a0x(x,u)
v.RG.Jz(v)
for(w=18;w>=3;--w){u=v.p3
u===$&&A.a()
if(u[$.aSQ()[w]*2+1]!==0)break}u=v.aY
u===$&&A.a()
v.aY=u+(3*(w+1)+5+5+4)
return w},
axu(d,e,f){var x,w,v,u=this
u.fL(d-257,5)
x=e-1
u.fL(x,5)
u.fL(f-4,4)
for(w=0;w<f;++w){v=u.p3
v===$&&A.a()
u.fL(v[$.aSQ()[w]*2+1],3)}v=u.p1
v===$&&A.a()
u.a0Y(v,d-1)
v=u.p2
v===$&&A.a()
u.a0Y(v,x)},
a0Y(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=d[1]
if(m===0){x=138
w=3}else{x=7
w=4}for(v=0,u=-1,t=0;v<=e;m=s){++v
s=d[v*2+1];++t
if(t<x&&m===s)continue
else{r=3
if(t<w){q=m*2
p=q+1
do{o=n.p3
o===$&&A.a()
n.fL(o[q]&65535,o[p]&65535)}while(--t,t!==0)}else if(m!==0){if(m!==u){q=n.p3
q===$&&A.a()
p=m*2
n.fL(q[p]&65535,q[p+1]&65535);--t}q=n.p3
q===$&&A.a()
n.fL(q[32]&65535,q[33]&65535)
n.fL(t-3,2)}else{q=n.p3
if(t<=10){q===$&&A.a()
n.fL(q[34]&65535,q[35]&65535)
n.fL(t-3,3)}else{q===$&&A.a()
n.fL(q[36]&65535,q[37]&65535)
n.fL(t-11,7)}}}if(s===0){w=r
x=138}else if(m===s){w=r
x=6}else{x=7
w=4}u=m
t=0}},
avD(d,e,f){var x,w,v=this
if(f===0)return
x=v.f
x===$&&A.a()
w=v.x
w===$&&A.a()
C.n.bb(x,w,w+f,d,e)
v.x=v.x+f},
kl(d){var x,w=this.f
w===$&&A.a()
x=this.x
x===$&&A.a()
this.x=x+1
w.$flags&2&&A.h(w)
w[x]=d},
uo(d,e){var x=d*2
this.fL(e[x]&65535,e[x+1]&65535)},
fL(d,e){var x,w=this,v=w.N
v===$&&A.a()
x=w.S
if(v>16-e){x===$&&A.a()
v=w.S=(x|C.d.b1(d,v)&65535)>>>0
w.kl(v)
w.kl(B.ij(v,8))
w.S=B.ij(d,16-w.N)
w.N=w.N+(e-16)}else{x===$&&A.a()
w.S=(x|C.d.b1(d,v)&65535)>>>0
w.N=v+e}},
y7(d,e){var x,w,v,u,t,s=this,r=s.f
r===$&&A.a()
x=s.aU
x===$&&A.a()
w=s.y2
w===$&&A.a()
v=B.ij(d,8)
r.$flags&2&&A.h(r)
r[x+w*2]=v
v=s.f
w=s.aU
x=s.y2
v.$flags&2&&A.h(v)
v[w+x*2+1]=d
w=s.xr
w===$&&A.a()
v[w+x]=e
s.y2=x+1
if(d===0){r=s.p1
r===$&&A.a()
x=e*2
w=r[x]
r.$flags&2&&A.h(r)
r[x]=w+1}else{r=s.M
r===$&&A.a()
s.M=r+1
r=s.p1
r===$&&A.a()
x=($.aSS()[e]+256+1)*2
w=r[x]
r.$flags&2&&A.h(r)
r[x]=w+1
w=s.p2
w===$&&A.a()
x=B.aYM(d-1)*2
r=w[x]
w.$flags&2&&A.h(w)
w[x]=r+1}r=s.y2
if((r&8191)===0){x=s.k4
x===$&&A.a()
x=x>2}else x=!1
if(x){u=r*8
r=s.id
r===$&&A.a()
x=s.fr
x===$&&A.a()
for(t=0;t<30;++t){w=s.p2
w===$&&A.a()
u+=w[t*2]*(5+$.aNS()[t])}u=B.ij(u,3)
w=s.M
w===$&&A.a()
v=s.y2
if(w<v/2&&u<(r-x)/2)return!0
r=v}x=s.y1
x===$&&A.a()
return r===x-1},
WS(d,e){var x,w,v,u,t,s,r=this,q=r.y2
q===$&&A.a()
if(q!==0){x=0
do{q=r.f
q===$&&A.a()
w=r.aU
w===$&&A.a()
w+=x*2
v=q[w]<<8&65280|q[w+1]&255
w=r.xr
w===$&&A.a()
u=q[w+x]&255;++x
if(v===0)r.uo(u,d)
else{t=$.aSS()[u]
r.uo(t+256+1,d)
s=$.aSR()[t]
if(s!==0)r.fL(u-$.b34()[t],s);--v
t=B.aYM(v)
r.uo(t,e)
s=$.aNS()[t]
if(s!==0)r.fL(v-$.b33()[t],s)}}while(x<r.y2)}r.uo(256,d)
r.R=d[513]},
abx(){var x,w,v,u
for(x=this.p1,w=0,v=0;w<7;){x===$&&A.a()
v+=x[w*2];++w}for(u=0;w<128;){x===$&&A.a()
u+=x[w*2];++w}while(w<256){x===$&&A.a()
v+=x[w*2];++w}this.y=v>B.ij(u,2)?0:1},
a43(){var x=this,w=x.N
w===$&&A.a()
if(w===16){w=x.S
w===$&&A.a()
x.kl(w)
x.kl(B.ij(w,8))
x.N=x.S=0}else if(w>=8){w=x.S
w===$&&A.a()
x.kl(w)
x.S=B.ij(x.S,8)
x.N=x.N-8}},
Vl(){var x=this,w=x.N
w===$&&A.a()
if(w>8){w=x.S
w===$&&A.a()
x.kl(w)
x.kl(B.ij(w,8))}else if(w>0){w=x.S
w===$&&A.a()
x.kl(w)}x.N=x.S=0},
oQ(d){var x,w,v,u,t,s=this,r=s.fr
r===$&&A.a()
if(r>=0)x=r
else x=-1
w=s.id
w===$&&A.a()
r=w-r
w=s.k4
w===$&&A.a()
if(w>0){if(s.y===2)s.abx()
s.p4.Jz(s)
s.R8.Jz(s)
v=s.aiC()
w=s.aY
w===$&&A.a()
u=B.ij(w+3+7,3)
w=s.p
w===$&&A.a()
t=B.ij(w+3+7,3)
if(t<=u)u=t}else{t=r+5
u=t
v=0}if(r+4<=u&&x!==-1)s.a26(x,r,d)
else if(t===u){s.fL(2+(d?1:0),3)
s.WS($.aNU(),$.aSU())}else{s.fL(4+(d?1:0),3)
r=s.p4.b
r===$&&A.a()
x=s.R8.b
x===$&&A.a()
s.axu(r+1,x+1,v+1)
x=s.p1
x===$&&A.a()
r=s.p2
r===$&&A.a()
s.WS(x,r)}s.Zf()
if(d)s.Vl()
s.fr=s.id
s.KP()},
ald(d){var x,w,v,u,t,s=this,r=s.r
r===$&&A.a()
x=r-5
x=65535>x?x:65535
for(r=d===E.kG;;){w=s.k2
w===$&&A.a()
if(w<=1){s.KH()
w=s.k2
v=w===0
if(v&&r)return 0
if(v)break}v=s.id
v===$&&A.a()
w=s.id=v+w
s.k2=0
v=s.fr
v===$&&A.a()
u=v+x
if(w>=u){s.k2=w-u
s.id=u
s.oQ(!1)}w=s.id
v=s.fr
t=s.Q
t===$&&A.a()
if(w-v>=t-262)s.oQ(!1)}r=d===E.hP
s.oQ(r)
return r?3:1},
a26(d,e,f){var x,w=this
w.fL(f?1:0,3)
w.Vl()
w.R=8
w.kl(e)
w.kl(B.ij(e,8))
x=(~e>>>0)+65536&65535
w.kl(x)
w.kl(B.ij(x,8))
x=w.ax
x===$&&A.a()
w.avD(x,d,e)},
KH(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.a
do{x=n.ay
x===$&&A.a()
w=n.k2
w===$&&A.a()
v=n.id
v===$&&A.a()
u=x-w-v
if(u===0&&v===0&&w===0){x=n.Q
x===$&&A.a()
u=x}else{x=n.Q
x===$&&A.a()
if(v>=x+x-262){w=n.ax
w===$&&A.a()
C.n.bb(w,0,x,w,x)
x=n.k1
t=n.Q
n.k1=x-t
n.id=n.id-t
x=n.fr
x===$&&A.a()
n.fr=x-t
x=n.cy
x===$&&A.a()
w=n.CW
w===$&&A.a()
v=w.$flags|0
s=x
r=s
do{--s
q=w[s]&65535
x=q>=t?q-t:0
v&2&&A.h(w)
w[s]=x}while(--r,r!==0)
x=n.ch
x===$&&A.a()
w=x.$flags|0
s=t
r=s
do{--s
q=x[s]&65535
v=q>=t?q-t:0
w&2&&A.h(x)
x[s]=v}while(--r,r!==0)
u+=t}}if(m.gdI())return
x=n.ax
x===$&&A.a()
r=n.avH(x,n.id+n.k2,u)
x=n.k2=n.k2+r
if(x>=3){w=n.ax
v=n.id
p=w[v]&255
n.cx=p
o=n.dy
o===$&&A.a()
o=C.d.b1(p,o)
v=w[v+1]
w=n.dx
w===$&&A.a()
n.cx=((o^v&255)&w)>>>0}}while(x<262&&!m.gdI())},
alb(d){var x,w,v,u,t,s,r,q,p,o,n,m=this
for(x=d===E.kG,w=$.l3.a,v=0;;){u=m.k2
u===$&&A.a()
if(u<262){m.KH()
u=m.k2
if(u<262&&x)return 0
if(u===0)break}if(u>=3){u=m.cx
u===$&&A.a()
t=m.dy
t===$&&A.a()
t=C.d.b1(u,t)
u=m.ax
u===$&&A.a()
s=m.id
s===$&&A.a()
u=u[s+2]
r=m.dx
r===$&&A.a()
r=m.cx=((t^u&255)&r)>>>0
u=m.CW
u===$&&A.a()
t=u[r]
v=t&65535
q=m.ch
q===$&&A.a()
p=m.at
p===$&&A.a()
q.$flags&2&&A.h(q)
q[(s&p)>>>0]=t
u.$flags&2&&A.h(u)
u[r]=s}if(v!==0){u=m.id
u===$&&A.a()
t=m.Q
t===$&&A.a()
t=(u-v&65535)<=t-262
u=t}else u=!1
if(u){u=m.ok
u===$&&A.a()
if(u!==2)m.fx=m.ZN(v)}u=m.fx
u===$&&A.a()
t=m.id
if(u>=3){t===$&&A.a()
o=m.y7(t-m.k1,u-3)
u=m.k2
t=m.fx
u-=t
m.k2=u
s=$.l3.b
if(s===$.l3)A.P(A.tn(w))
if(t<=s.b&&u>=3){u=m.fx=t-1
do{t=m.id=m.id+1
s=m.cx
s===$&&A.a()
r=m.dy
r===$&&A.a()
r=C.d.b1(s,r)
s=m.ax
s===$&&A.a()
s=s[t+2]
q=m.dx
q===$&&A.a()
q=m.cx=((r^s&255)&q)>>>0
s=m.CW
s===$&&A.a()
r=s[q]
v=r&65535
p=m.ch
p===$&&A.a()
n=m.at
n===$&&A.a()
p.$flags&2&&A.h(p)
p[(t&n)>>>0]=r
s.$flags&2&&A.h(s)
s[q]=t}while(u=m.fx=u-1,u!==0)
m.id=t+1}else{u=m.id=m.id+t
m.fx=0
t=m.ax
t===$&&A.a()
s=t[u]&255
m.cx=s
r=m.dy
r===$&&A.a()
r=C.d.b1(s,r)
u=t[u+1]
t=m.dx
t===$&&A.a()
m.cx=((r^u&255)&t)>>>0}}else{u=m.ax
u===$&&A.a()
t===$&&A.a()
o=m.y7(0,u[t]&255)
m.k2=m.k2-1
m.id=m.id+1}if(o)m.oQ(!1)}x=d===E.hP
m.oQ(x)
return x?3:1},
alc(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
for(x=d===E.kG,w=$.l3.a,v=0;;){u=l.k2
u===$&&A.a()
if(u<262){l.KH()
u=l.k2
if(u<262&&x)return 0
if(u===0)break}if(u>=3){u=l.cx
u===$&&A.a()
t=l.dy
t===$&&A.a()
t=C.d.b1(u,t)
u=l.ax
u===$&&A.a()
s=l.id
s===$&&A.a()
u=u[s+2]
r=l.dx
r===$&&A.a()
r=l.cx=((t^u&255)&r)>>>0
u=l.CW
u===$&&A.a()
t=u[r]
v=t&65535
q=l.ch
q===$&&A.a()
p=l.at
p===$&&A.a()
q.$flags&2&&A.h(q)
q[(s&p)>>>0]=t
u.$flags&2&&A.h(u)
u[r]=s}u=l.fx
u===$&&A.a()
l.k3=u
l.fy=l.k1
l.fx=2
t=!1
if(v!==0){s=$.l3.b
if(s===$.l3)A.P(A.tn(w))
if(u<s.b){u=l.id
u===$&&A.a()
t=l.Q
t===$&&A.a()
t=(u-v&65535)<=t-262
u=t}else u=t}else u=t
t=2
if(u){u=l.ok
u===$&&A.a()
if(u!==2){u=l.ZN(v)
l.fx=u}else u=t
s=!1
if(u<=5)if(l.ok!==1){if(u===3){s=l.id
s===$&&A.a()
s=s-l.k1>4096}}else s=!0
if(s){l.fx=2
u=t}}else u=t
t=l.k3
if(t>=3&&u<=t){u=l.id
u===$&&A.a()
o=u+l.k2-3
n=l.y7(u-1-l.fy,t-3)
t=l.k2
u=l.k3
l.k2=t-(u-1)
u=l.k3=u-2
do{t=l.id=l.id+1
if(t<=o){s=l.cx
s===$&&A.a()
r=l.dy
r===$&&A.a()
r=C.d.b1(s,r)
s=l.ax
s===$&&A.a()
s=s[t+2]
q=l.dx
q===$&&A.a()
q=l.cx=((r^s&255)&q)>>>0
s=l.CW
s===$&&A.a()
r=s[q]
v=r&65535
p=l.ch
p===$&&A.a()
m=l.at
m===$&&A.a()
p.$flags&2&&A.h(p)
p[(t&m)>>>0]=r
s.$flags&2&&A.h(s)
s[q]=t}}while(u=l.k3=u-1,u!==0)
l.go=0
l.fx=2
l.id=t+1
if(n)l.oQ(!1)}else{u=l.go
u===$&&A.a()
if(u!==0){u=l.ax
u===$&&A.a()
t=l.id
t===$&&A.a()
if(l.y7(0,u[t-1]&255))l.oQ(!1)
l.id=l.id+1
l.k2=l.k2-1}else{l.go=1
u=l.id
u===$&&A.a()
l.id=u+1
l.k2=l.k2-1}}}x=l.go
x===$&&A.a()
if(x!==0){x=l.ax
x===$&&A.a()
w=l.id
w===$&&A.a()
l.y7(0,x[w-1]&255)
l.go=0}x=d===E.hP
l.oQ(x)
return x?3:1},
ZN(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=$.l3.by().d,g=i.id
g===$&&A.a()
x=i.k3
x===$&&A.a()
w=i.Q
w===$&&A.a()
w-=262
v=g>w?g-w:0
u=$.l3.by().c
w=i.at
w===$&&A.a()
t=i.ax
t===$&&A.a()
s=i.ch
s===$&&A.a()
r=i.id+258
q=g+x
p=t[q-1]
o=t[q]
if(i.k3>=$.l3.by().a)h=h>>>2
q=i.k2
q===$&&A.a()
if(u>q)u=q
n=r-258
m=x
l=g
do{A:{g=d+m
x=!0
if(t[g]===o)if(t[g-1]===p)if(t[d]===t[l]){k=d+1
g=t[k]!==t[l+1]}else{g=x
k=d}else{g=x
k=d}else{g=x
k=d}if(g)break A
l+=2;++k
do{++l;++k
g=!1
if(t[l]===t[k]){++l;++k
if(t[l]===t[k]){++l;++k
if(t[l]===t[k]){++l;++k
if(t[l]===t[k]){++l;++k
if(t[l]===t[k]){++l;++k
if(t[l]===t[k]){++l;++k
if(t[l]===t[k]){++l;++k
g=t[l]===t[k]&&l<r}}}}}}}}while(g)
j=258-(r-l)
if(j>m){i.k1=d
if(j>=u){m=j
break}g=n+j
p=t[g-1]
o=t[g]
m=j}l=n}d=s[d&w]&65535
if(d>v){--h
g=h!==0}else g=!1}while(g)
g=i.k2
if(m<=g)return m
return g},
avH(d,e,f){var x,w,v,u,t=this
if(f===0||t.a.gdI())return 0
x=t.a.d3(f)
w=x.gv(x)
if(w===0)return 0
v=x.bY()
u=v.length
if(w>u)w=u
C.n.cz(d,e,e+w,v)
t.e+=w
t.d=D.dy(v,t.d)
return w},
KP(){var x,w=this,v=w.x
v===$&&A.a()
x=w.f
x===$&&A.a()
w.b.hY(x,v)
x=w.w
x===$&&A.a()
w.w=x+v
v=w.x-v
w.x=v
if(v===0)w.w=0},
anb(d){switch(d){case 0:return new B.jI(0,0,0,0,0)
case 1:return new B.jI(4,4,8,4,1)
case 2:return new B.jI(4,5,16,8,1)
case 3:return new B.jI(4,6,32,32,1)
case 4:return new B.jI(4,4,16,16,2)
case 5:return new B.jI(8,16,32,32,2)
case 6:return new B.jI(8,16,128,128,2)
case 7:return new B.jI(8,32,128,256,2)
case 8:return new B.jI(32,128,258,1024,2)
case 9:return new B.jI(32,258,258,4096,2)}return null}}
B.jI.prototype={}
B.aD3.prototype={
an0(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.a
d===$&&A.a()
x=e.c
x===$&&A.a()
w=x.a
v=x.b
u=x.c
t=x.e
for(x=a0.rx,s=x.$flags|0,r=0;r<=15;++r){s&2&&A.h(x)
x[r]=0}q=a0.ry
p=a0.x1
p===$&&A.a()
o=q[p]
d.$flags&2&&A.h(d)
d[o*2+1]=0
for(n=p+1,p=w!=null,m=0;n<573;++n){l=q[n]
o=l*2
k=o+1
r=d[d[k]*2+1]+1
if(r>t){++m
r=t}d[k]=r
j=e.b
j===$&&A.a()
if(l>j)continue
j=x[r]
s&2&&A.h(x)
x[r]=j+1
i=l>=u?v[l-u]:0
h=d[o]
o=a0.aY
o===$&&A.a()
a0.aY=o+h*(r+i)
if(p){o=a0.p
o===$&&A.a()
a0.p=o+h*(w[k]+i)}}if(m===0)return
r=t-1
do{for(g=r;p=x[g],p===0;)--g
s&2&&A.h(x)
x[g]=p-1
p=g+1
x[p]=x[p]+2
x[t]=x[t]-1
m-=2}while(m>0)
for(r=t;r!==0;--r){l=x[r]
while(l!==0){--n
f=q[n]
s=e.b
s===$&&A.a()
if(f>s)continue
s=f*2
p=s+1
o=d[p]
if(o!==r){k=a0.aY
k===$&&A.a()
a0.aY=k+(r-o)*d[s]
d[p]=r}--l}}},
Jz(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a
g===$&&A.a()
x=h.c
x===$&&A.a()
w=x.a
v=x.d
d.to=0
d.x1=573
for(x=g.$flags|0,u=d.ry,t=u.$flags|0,s=d.x2,r=s.$flags|0,q=0,p=-1;q<v;++q){o=q*2
if(g[o]!==0){o=++d.to
t&2&&A.h(u)
u[o]=q
r&2&&A.h(s)
s[q]=0
p=q}else{x&2&&A.h(g)
g[o+1]=0}}for(o=w!=null;n=d.to,n<2;){++n
d.to=n
if(p<2){++p
m=p}else m=0
t&2&&A.h(u)
u[n]=m
n=m*2
x&2&&A.h(g)
g[n]=1
r&2&&A.h(s)
s[m]=0
l=d.aY
l===$&&A.a()
d.aY=l-1
if(o){l=d.p
l===$&&A.a()
d.p=l-w[n+1]}}h.b=p
for(q=C.d.aX(n,2);q>=1;--q)d.Mn(g,q)
m=v
do{q=u[1]
o=u[d.to--]
t&2&&A.h(u)
u[1]=o
d.Mn(g,1)
k=u[1]
o=--d.x1
u[o]=q;--o
d.x1=o
u[o]=k
o=q*2
n=g[o]
l=k*2
j=g[l]
x&2&&A.h(g)
g[m*2]=n+j
j=s[q]
n=s[k]
if(j>n)n=j
r&2&&A.h(s)
s[m]=n+1
g[l+1]=m
g[o+1]=m
i=m+1
u[1]=m
d.Mn(g,1)
if(d.to>=2){m=i
continue}else break}while(!0)
u[--d.x1]=u[1]
h.an0(d)
B.bdj(g,p,d.rx)}}
B.aIB.prototype={}
B.IR.prototype={
d6(d,e,f){this.NY(f>=32?e:(e&C.d.b1(1,f)-1)>>>0,f)
return},
NY(d,e){var x=this,w=x.d&63
if(w>=32)x.c=(x.c|B.aSo(d,w-32))>>>0
else{x.b=(x.b|B.aSo(d,w))>>>0
if(w>0)x.c=(x.c|C.d.j4(d,32-w))>>>0}x.d+=e
return},
dY(){var x,w=this,v=C.d.af(w.d,3),u=w.a,t=w.e,s=w.b
u.$flags&2&&A.h(u,11)
u.setUint32(t,s,!0)
u.setUint32(w.e+4,w.c,!0)
w.e+=v
w.d&=7
x=v<<3&63
if(x>=32){w.b=C.d.j4(w.c,x-32)
w.c=0}else if(x>0){w.b=(C.d.jD(w.b,x)|B.aSo(w.c,32-x))>>>0
w.c=C.d.jD(w.c,x)}return},
ap(){var x,w=this
w.NY(1,1)
w.dY()
x=w.e
return x+(w.d>0?1:0)}}
B.awU.prototype={
aKy(d,e,f,g){var x,w,v,u=this,t=null,s=u.b
s.p4=f
s.aKx(d,e,f)
x=u.r
if(x!=null)x.aFC(d,e,f)
x=u.d
x.QM(g)
if(g.e){w=u.a
w.aIp(g.r,g.f.b)
v=s.k4
v.cx=w.e?w.a:t
s=x.x
v.cy=s.e?s.a:t
s=x.y
v.db=s.e?s.a:t
s=x.z
v.dx=s.e?s.a:t}},
tM(d){var x=this.b,w=x.b,v=x.c
if(x.a.a>=4){B.axd(w,d)
B.axd(v,d)}else{B.v5(w,d)
B.v5(v,d)}B.v5(x.cx,d)
B.v5(x.ch,d)
w=x.p2
x.p2=w>d?w-d:0
w=x.CW
x.CW=w>d?w-d:0
w=x.p4
x.p4=w>d?w-d:0
w=x.R8
x.R8=w>d?w-d:0
x=this.r
if(x!=null)x.tM(d)},
Fs(a0,a1,a2,a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.at
e.at=!1
if(!d)e.d.y.e=!1
x=a2-a1
w=x>0
if(w){v=a6[0]
u=a6[1]
t=a6[2]
s=e.r
r=e.w
q=e.ax
if(s!=null&&r!=null){s.aaq(a0,A.f0(a0),a1,a2,r)
e.b.p1=r}else if(q!=null)e.b.p1=q
p=e.b
o=e.c
o.r=o.e=0
p.rx=!1
n=p.p2
if(n<a3)n=p.p2=a3
if(a1>n+384){m=a1-n-384
p.p2=a1-(m<192?m:192)}l=A.f0(a0)
n=p.p4
k=n>a3
p.RG=k
j=p.a
i=j.a
if(i===5){if(j.r>=3&&p.k4.f===0&&!k&&a1===n){n=p.fx
k=a6[0]
n.$flags&2&&A.h(n)
n[0]=k
n[1]=a6[1]
n[2]=a6[2]
p.a_l(a0,l,a1,a2,a3,o,n)
o.r=o.e=0
p.cW()}p.a_l(a0,l,a1,a2,a3,o,a6)}else if(i===0)if(p.a_P(a2,a3))p.auR(a0,l,a1,a2,a3,o,a6)
else p.auQ(a0,l,a1,a2,a3,o,a6)
else if(i===1)if(p.a_P(a2,a3))p.auO(a0,l,a1,a2,a3,o,a6)
else p.auN(a0,l,a1,a2,a3,o,a6)
else p.auM(a0,l,a1,a2,a3,o,a6,i===4)
if(q!=null)q.acg(x)
if(e.x){h=e.e.aEx(e.f,o,e.a,e.d)
if(h>0){e.aAE(a0,a1,x,a4,a5,a6,d,h,v,u,t)
return}}g=o.e
f=e.Wc(a0,a1,x,0,o.r,0,g,d)
if(f===1){a6.$flags&2&&A.h(a6)
a6[0]=v
a6[1]=u
a6[2]=t
B.IS(a4,a5,1,x)
a4.ac(a0[a1])
return}if(f>0){B.IS(a4,a5,2,f)
a4.jt(e.f,0,f)
e.d.lA()
e.a.lA()
return}a6.$flags&2&&A.h(a6)
a6[0]=v
a6[1]=u
a6[2]=t}B.IS(a4,a5,0,x)
if(w)a4.jt(a0,a1,a2)},
aAE(a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=a0.y
a1.$flags&2&&A.h(a1)
a1[0]=b0
a1[1]=b1
a1[2]=b2
x=a0.z
C.Y.h8(x,0,a1)
for(w=a0.Q,v=a0.c,u=a0.e.a,t=a0.f,s=a0.d,r=s.x,q=s.y,s=s.z,p=a0.a,o=a3,n=0,m=0,l=0;l<=a9;++l,m=k){k=u[l]
j=v.Gr(0,m)
i=v.Gr(m,k)
h=k===v.r?v.e:j+i
g=i+v.aIQ(m,k)
n+=g
f=l===a9
if(f)g+=a4-n
C.Y.h8(w,0,a1)
B.bkK(a1,x,v,m,k)
e=a0.Wc(a2,o,g,m,k,j,h,a8)
d=f&&a6
if(e>1){B.IS(a5,d,2,e)
a5.jt(t,0,e)
r.lA()
q.lA()
s.lA()
p.lA()}else{if(e===1){B.IS(a5,d,1,g)
a5.ac(a2[o])}else{B.IS(a5,d,0,g)
a5.jt(a2,o,o+g)}C.Y.h8(a1,0,w)}o+=g}x=a1[0]
a7.$flags&2&&A.h(a7)
a7[0]=x
a7[1]=a1[1]
a7[2]=a1[2]},
Wc(d,e,f,g,h,i,j,k){var x=this,w=h-g,v=w===0||C.d.ef(j-i,w)>=20,u=x.f,t=x.c,s=x.a.aF5(u,0,t.a,i,j,v),r=s+x.d.aF4(u,s,t,g,h)
if(r>=f-(C.d.af(f,x.as)+2))r=0
if(!k&&r<25&&f>1&&B.bcC(d,e,e+f))return 1
return r}}
B.awV.prototype={
TA(d,e,f,g,h,i){var x,w,v=f<g?f:g
if(v<131072||i<3)return v
x=h.a
w=E.Ro[x]
if(x===3&&h.r>1)w=3
return w===0?this.an_(d,e,v):this.ajf(d,e,v,w-1)},
an_(d,e,f){var x,w,v,u,t,s,r=this,q=r.a
r.yg(d,e,512,q,1,8)
r.d=512
x=r.b
r.yg(d,e+f-512,512,x,1,8)
r.e=512
if(!r.X1(0,8))return f
w=C.d.af(f,1)
v=r.c
r.yg(d,e+w-256,512,v,1,8)
u=r.Kq(q,r.d,v,512,8)
t=r.Kq(x,r.e,v,512,8)
s=u-t
if((s<0?-s:s)<87381)return w
return u>t?C.d.af(f,2):f-C.d.af(f,2)},
ajf(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n=this,m=E.P8[g],l=E.Qf[g],k=n.a
n.yg(d,e,8191,k,m,l)
x=C.d.ef(8191,m)
n.d=x
for(w=f-8192,v=n.b,u=k.$flags|0,t=3,s=8192;s<=w;s+=8192){n.yg(d,e+s,8191,v,m,l)
n.e=x
if(n.X1(t,l))return s
for(r=C.d.bc(1,l),q=0;q<r;++q){p=k[q]
o=v[q]
u&2&&A.h(k)
k[q]=p+o}n.d=n.d+n.e
if(t>0)--t}return f},
yg(d,e,f,g,h,i){var x,w,v,u,t
C.Y.cp(g,0,C.d.bc(1,i),0)
if(i===8){for(x=g.$flags|0,w=0;w<f;w+=h){v=d[e+w]
u=g[v]
x&2&&A.h(g)
g[v]=u+1}return}t=32-i
for(x=g.$flags|0,w=0;w<f;w+=h){v=e+w
v=C.d.j4(((d[v]|d[v+1]<<8)>>>0)*2654435769>>>0,t)
u=g[v]
x&2&&A.h(g)
g[v]=u+1}},
X1(d,e){var x=this
return x.Kq(x.a,x.d,x.b,x.e,e)>=C.d.aX(x.d*x.e*(14+d),16)},
Kq(d,e,f,g,h){var x,w,v,u
for(x=C.d.bc(1,h),w=0,v=0;v<x;++v){u=d[v]*g-f[v]*e
w+=u<0?-u:u}return w}}
B.Xb.prototype={
gyh(){var x=this.at
if(x===$)x=this.at=new D.uC(this.a,new Uint8Array(65536),F.N)
return x},
gD8(){var x,w=this,v=w.ax
if(v===$){w.gC6()
x=B.aSl(w.y,w.as)
w.ax!==$&&A.ac()
v=w.ax=x}return v},
gxD(){var x,w=this,v=w.ay
if(v===$){x=C.d.bc(1,w.gD8().b)
w.ay!==$&&A.ac()
w.ay=x
v=x}return v},
ga3f(){var x,w,v,u=this,t=u.ch
if(t===$){x=u.as
if(x<1)w=1
else{v=u.gxD()
x=x<v?x:v
w=x}u.ch!==$&&A.ac()
t=u.ch=w}return t},
gwP(){var x,w=this,v=w.CW
if(v===$){x=w.ga3f()
x=x<131072?x:131072
w.CW!==$&&A.ac()
v=w.CW=x}return v},
gwQ(){var x,w=this,v=w.cx
if(v===$){x=B.aYl(w.gwP(),w.gD8())
w.cx!==$&&A.ac()
w.cx=x
v=x}return v},
gJv(){var x,w,v,u,t,s=this,r=s.dy
if(r===$){x=s.gwQ().b
w=x.gTD()
v=s.gxD()
if(w<v)w=v
s.gC6()
u=s.gwP()
x=x.gIK()
t=new Uint8Array(v+w+u+x)
s.dy!==$&&A.ac()
s.dy=t
r=t}return r},
gC6(){return null},
avy(){return},
lb(){var x=this,w=x.as,v=x.k1,u=x.e,t=x.d
if(v+(u-t)>w)throw A.f(D.cb("Input is longer than contentSize "+w))
v=x.gwP()
if(w===v)return
while(x.e-x.d>=v){x.XQ(v)
x.Xq(!1)}},
rI(){var x=this,w=x.as,v=x.k1,u=x.e-x.d
if(v+u!==w)throw A.f(D.cb("Input is "+(v+x.gaBv())+" bytes, contentSize is "+w))
if(!x.id&&v===0&&u===0){x.id=!0
v=x.gyh()
x.gC6()
B.bkE(v,!0,x.y,0,!0)}else x.a3k()
v=x.e-x.d
if(v>0)x.XQ(v)
x.Xq(!0)
v=x.gyh()
B.bhw(v,x.dx.x6().b)
v.oL()},
XQ(d){var x,w,v,u,t,s,r,q=this
q.avy()
x=q.fx
w=q.gJv()
if(x+d>w.length){x=q.fr
v=q.gxD()
u=x>v?q.fr-v:0
x=q.gwQ()
u-=C.d.au(u,x.b.gIK())
if(u>0){C.n.bb(w,0,q.fx-u,w,u)
q.fr-=u
q.fx-=u
v=q.fy
q.fy=v>u?v-u:0
x.tM(u)}}x=q.k1
if(x>0){t=q.k2
if(t===$){v=q.ga3f()
s=q.gwP()
q.k2!==$&&A.ac()
t=q.k2=v+s}x=C.d.au(x,t)===0}else x=!1
if(x){x=q.gwQ().b
x.p2=x.p4=q.fx}x=q.b
v=q.d
r=A.da(x,v,v+d)
v=q.fx
C.n.cz(w,v,v+d,r)
q.dx.hW(w,q.fx,d)
q.fx+=d
q.k1+=d
q.dz(0,d)},
Xq(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a3k()
x=l.fx-l.fr
if(x===0){if(d){w=l.gwQ()
v=l.gJv()
u=l.fr
w.Fs(v,u,u,l.fy,l.gyh(),!0,l.db)}return}for(w=l.db,v=l.cy;x>0;){u=l.gJv()
t=v.TA(u,l.fr,x,l.gwP(),l.gD8(),l.go)
s=l.gwQ()
r=s.b
q=r.R8
if(q!==0&&l.fr+t-q>l.gxD())r.R8=0
p=r.R8!==0?l.fy:l.fr-l.gxD()
r=l.gyh()
o=r.c
q=l.fr
n=l.fy
if(p>n)n=p
m=d&&t===x
s.Fs(u,q,q+t,n,r,m,w)
l.go=l.go+(t-(r.c-o))
l.fr+=t
x-=t}},
a3k(){var x,w,v,u=this
if(u.id)return
u.id=!0
x=u.as
w=u.gyh()
v=u.gD8().b
u.gC6()
B.aYo(w,x,x<=C.d.bc(1,v),!0,v,0)
return}}
B.ax_.prototype={
aF9(d,e,f,g,h,i){var x=d.Ay(e)
if(x!=null){this.a3g(null,x,0,e,f,!1,h,i)
return}this.a3g(d,null,0,e,f,!1,h,i)},
a3g(b7,b8,b9,c0,c1,c2,c3,c4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3=c3==null,b4=!b3&&c3.c>=8&&!C.n.ga6(c3.b)?c3:b2,b5=b4==null,b6=b5?b2:b4.b.length
if(b6==null)b6=0
b3=b3?b2:c3.c
x=B.aSl(c4,c0+(b3==null?0:b3))
b3=x.b
w=C.d.bc(1,b3)
v=c0<=w
u=v?c0:w
t=c1.gv(c1)
s=b5?b2:b4.a
B.aYo(c1,c0,v,!1,b3,s==null?0:s)
r=u<131072?u:131072
q=B.aYl(r,x)
b3=q.b
p=b3.gIK()
o=b3.gTD()
if(o<w)o=w
s=b8==null
n=!s
if(!n||!b5){m=s&&w+o+r+p<c0?w+o+r+p:c0
l=new Uint8Array(b6+m)
if(!b5)C.n.cz(l,0,b6,b4.b)
if(n)C.n.bb(l,b6,b6+c0,b8,b9)
k=b6
j=l}else{k=b9
j=b8}i=k-b6
n=this.b
h=b5?b2:b4.d
C.Y.h8(n,0,h==null?$.aO4():h)
if(!b5)q.aKy(j,i,k,b4)
if(c0===0)q.Fs(j,k,k,i,c1,!0,n)
g=s?k:k+c0
f=s?0:c0
for(b5=this.c,s=j.length,h=q.r,e=0,d=0;d<c0;k=a9){if(g-k<r&&f<c0){if(g===s){a0=k>w?k-w:0
a0-=C.d.au(a0,p)
g-=a0
C.n.bb(j,0,g,j,a0)
k-=a0
i=i>a0?i-a0:0
b3.tM(a0)
if(h!=null)h.tM(a0)}a1=s-g
a2=c0-f
if(a1>a2)a1=a2
for(a3=0;a3<a1;){a4=b7.l0(j,g+a3,a1-a3)
if(a4<=0)throw A.f(D.cb("zstd: the input ended "+a1+" bytes early"))
a3+=a4}g+=a1
f+=a1}a5=b5.TA(j,k,c0-d,r,x,e)
a6=b3.R8
a7=(a6!==0&&k+a5-a6>w?b3.R8=0:a6)!==0?i:k-w
a8=c1.gv(c1)
a9=k+a5
a6=a7>i?a7:i
d+=a5
q.Fs(j,k,a9,a6,c1,d===c0,n)
e+=a5-(c1.gv(c1)-a8)
if(d===a5&&d<c0){b0=c0+C.d.af(c0,7)+64
b1=c1.gv(c1)-t
a1=b1+C.d.ef(b1*(c0-d),d)
a1+=C.d.af(a1,3)
c1.ob(t+(a1<b0?a1:b0))}}}}
B.Xe.prototype={
k(d){return"ZstdFseEncoderException: "+this.a}}
B.ax1.prototype={
uO(d,e,f,g,h,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=C.d.b1(1,f)
j.c=f
j.d=e
a0.$flags&2&&A.h(a0)
a0[0]=0
for(x=e+1,w=1;w<=x;++w){v=w-1
u=d[v]
v=a0[v]
a0[w]=v+(u===-1?1:u)}D.aSm(d,e,i,g,h)
for(x=j.a,v=x.$flags|0,t=0;t<i;++t){s=g[t]
r=a0[s]
a0[s]=r+1
v&2&&A.h(x)
x[r]=i+t}for(q=j.b,x=q.$flags|0,p=(f<<16>>>0)-i,o=(f+1<<16>>>0)-i,n=0,w=0;w<=e;++w){u=d[w]
if(u===0){m=o
l=0}else if(u===-1||u===1){l=n-1;++n
m=p}else{k=f-(C.d.ge2(u-1)-1)
m=(k<<16>>>0)-C.d.b1(u,k)
l=n-u
n+=u}v=w*2
x&2&&A.h(q)
q[v]=m
q[v+1]=l}},
rQ(d){var x=this.b,w=d*2,v=x[w],u=C.d.af(v+32768,16)
return this.a[C.d.af((u<<16>>>0)-v,u)+x[w+1]]},
mB(d,e,f){var x=this.b,w=f*2,v=C.d.af(e+x[w],16)&63
d.d6(0,e,v)
return this.a[C.d.ko(e,v)+x[w+1]]}}
B.Xh.prototype={
k(d){return"ZstdHuffmanEncoderException: "+this.a}}
B.ax4.prototype={
uN(d,e){var x,w,v,u,t,s,r,q,p=this
p.r=0
for(x=0,w=0;w<256;++w)if(d[w]!==0){++x
p.r=w}if(x<2)return!1
if(p.c)v=p.axe(d,x)
else{u=C.d.ge2(e-1)-1-1
v=u>=0&&u<11?u:11
t=C.d.ge2(e)-1+1
s=C.d.ge2(p.r)-1+2
r=t<s?t:s
if(r>v)v=r
if(v<5)v=5}p.a1m(d)
q=x-1
p.f=p.ZF(q,v,p.a3s(q))
p.Vd(q)
return!0},
axe(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=C.d.ge2(e)-1+1
for(x=l.b,w=e-1,v=l.d,u=k,t=4611686018427388e3,s=11;u<=11;++u){l.a1m(d)
r=l.ZF(w,u,l.a3s(w))
if(r<u&&u>k)break
l.f=r
l.Vd(w)
q=l.St(v,0)
if(q<0)continue
for(p=l.r,o=0,n=0;n<=p;++n)o+=x[n]*d[n]
m=C.d.af(o,3)+q
if(m>t+1)break
if(m<t){s=u
t=m}}return s},
a1m(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.Q
C.Y.cp(j,0,192,0)
for(x=0;x<=k.r;++x){w=d[x]
if(w!==0){v=w<165?w:B.Bp(w)+158
u=j[v]
j.$flags&2&&A.h(j)
j[v]=u+1}}for(v=j.$flags|0,u=k.as,t=u.$flags|0,s=191;s>0;s=q){r=j[s]
q=s-1
p=j[q]
v&2&&A.h(j)
j[q]=p+r
t&2&&A.h(u)
u[s]=r}for(v=k.w,p=v.$flags|0,o=k.z,n=o.$flags|0,x=0;x<=k.r;++x){w=d[x]
if(w!==0){m=(w<165?w:B.Bp(w)+158)+1
l=u[m]
t&2&&A.h(u)
u[m]=l+1
p&2&&A.h(v)
v[l]=w
n&2&&A.h(o)
o[l]=x}}for(s=165;s<191;++s){v=u[s]
t=j[s]
if(v-t>1)k.Mr(t,v-1)}},
Mr(d,e){var x,w,v,u,t,s=this
if(e-d<8){s.as0(d,e)
return}for(x=e,w=d;w<x;){v=s.auT(w,x)
u=v-1
t=v+1
if(v-w<x-v){s.Mr(w,u)
w=t}else{s.Mr(t,x)
x=u}}},
as0(d,e){var x,w,v,u,t,s,r,q,p,o
for(x=d+1,w=this.w,v=w.$flags|0,u=this.z,t=u.$flags|0;x<=e;++x){s=w[x]
r=u[x]
q=x
for(;;){if(!(q>d&&w[q-1]<s))break
p=q-1
o=w[p]
v&2&&A.h(w)
w[q]=o
o=u[p]
t&2&&A.h(u)
u[q]=o
q=p}v&2&&A.h(w)
w[q]=s
t&2&&A.h(u)
u[q]=r}},
auT(d,e){var x,w=this.w,v=w[e],u=d-1
for(x=d;x<e;++x)if(w[x]>v){++u
this.a1A(u,x)}w=u+1
this.a1A(w,e)
return w},
a1A(d,e){var x=this.w,w=x[d],v=this.z,u=v[d],t=x[e]
x.$flags&2&&A.h(x)
x[d]=t
t=v[e]
v.$flags&2&&A.h(v)
v[d]=t
x[e]=w
v[e]=u},
a3s(d){var x,w,v,u,t,s,r=257+d-1,q=this.w,p=q[d],o=d-1,n=q[o]
q.$flags&2&&A.h(q)
q[257]=p+n
n=this.x
n.$flags&2&&A.h(n)
n[d]=257
n[o]=257
x=d-2
for(w=258;w<=r;++w)q[w]=1073741824
for(v=258,u=257;v<=r;){t=x>=0&&q[x]<q[u]?x:u
if(t===x)--x
else ++u
s=x>=0&&q[x]<q[u]?x:u
if(s===x)--x
else ++u
q[v]=q[t]+q[s]
n[t]=v
n[s]=v;++v}q=this.y
q.$flags&2&&A.h(q)
q[r]=0
for(w=r-1;w>=257;--w)q[w]=q[n[w]]+1
for(w=0;w<=d;++w)q[w]=q[n[w]]+1
return r},
ZF(d,e,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this.y,f=g[d]
if(f<=e)return f
x=f-e
w=C.d.b1(1,x)
for(v=g.$flags|0,u=d,t=0;s=g[u],s>e;){t+=w-C.d.b1(1,f-s)
v&2&&A.h(g)
g[u]=e;--u}for(;;){if(!(u>=0&&g[u]===e))break;--u}t=C.d.n6(t,x)
for(x=this.at,s=x.$flags|0,r=0;r<14;++r){s&2&&A.h(x)
x[r]=4294967295}for(q=u,p=e;q>=0;--q){o=g[q]
if(o>=p)continue
s&2&&A.h(x)
x[e-o]=q
p=o}for(n=this.w;t>0;){m=C.d.ge2(t)-1+1
for(;m>1;m=k){l=x[m]
k=m-1
j=x[k]
if(l===4294967295)continue
if(j===4294967295)break
if(n[l]<=2*n[j])break}for(;;){if(!(m<14&&x[m]===4294967295))break;++m}if(m>=14)throw A.f(new B.Xh("No rank left to widen",null,null))
i=m-1
t-=C.d.b1(1,i)
q=x[m]
h=g[q]
v&2&&A.h(g)
g[q]=h+1
if(x[i]===4294967295){s&2&&A.h(x)
x[i]=q}if(q===0){s&2&&A.h(x)
x[m]=4294967295}else{i=q-1
s&2&&A.h(x)
x[m]=i
if(g[i]!==e-m)x[m]=4294967295}}while(t<0){n=x[1]
if(n===4294967295){while(g[u]===e)--u
n=u+1
i=g[n]
v&2&&A.h(g)
g[n]=i-1
s&2&&A.h(x)
x[1]=n;++t
continue}++n
i=g[n]
v&2&&A.h(g)
g[n]=i-1
i=x[1]
s&2&&A.h(x)
x[1]=i+1;++t}return e},
Vd(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
for(x=e.f,w=e.ax,v=w.$flags|0,u=0;u<=x;++u){v&2&&A.h(w)
w[u]=0}for(t=e.y,s=0;s<=d;++s){r=t[s]
q=w[r]
v&2&&A.h(w)
w[r]=q+1}for(v=e.ay,r=v.$flags|0,p=0;x>0;--x){r&2&&A.h(v)
v[x]=p
p=p+w[x]>>>1}for(w=e.b,q=w.$flags|0,o=e.a,n=o.$flags|0,m=e.e,l=m.$flags|0,k=0;k<256;++k){q&2&&A.h(w)
w[k]=0
n&2&&A.h(o)
o[k]=0
l&2&&A.h(m)
m[k]=0}for(j=e.z,x=0;x<=d;++x){i=j[x]
h=t[x]
q&2&&A.h(w)
w[i]=h}for(t=e.r,k=0;k<=t;++k){g=w[k]
if(g!==0){f=v[g]
r&2&&A.h(v)
v[g]=f+1
n&2&&A.h(o)
o[k]=f
l&2&&A.h(m)
m[k]=(f|g<<16)>>>0}}},
aIw(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
g.f=e
x=d.length
g.r=x-1
for(w=g.b,v=w.$flags|0,u=g.a,t=u.$flags|0,s=g.e,r=s.$flags|0,q=0;q<256;++q){v&2&&A.h(w)
w[q]=0
t&2&&A.h(u)
u[q]=0
r&2&&A.h(s)
s[q]=0}p=g.ax
C.b_.cp(p,0,12,0)
for(o=e+1,n=p.$flags|0,q=0;q<x;++q){m=d[q]
if(m!==0){l=o-m
v&2&&A.h(w)
w[q]=l
k=p[l]
n&2&&A.h(p)
p[l]=k+1}}for(v=g.ay,o=v.$flags|0,j=e,i=0;j>0;--j){o&2&&A.h(v)
v[j]=i
i=i+p[j]>>>1}for(q=0;q<x;++q){l=w[q]
if(l!==0){h=v[l]
o&2&&A.h(v)
v[l]=h+1
t&2&&A.h(u)
u[q]=h
r&2&&A.h(s)
s[q]=(h|l<<16)>>>0}}},
St(d,e){var x,w,v,u,t,s,r=this,q=r.r,p=new Uint8Array(q)
for(x=r.f+1,w=r.b,v=0;v<q;++v){u=w[v]
p[v]=u===0?0:x-u}q=e+1
t=r.akd(d,q,p)
if(t>1&&t<C.d.aX(r.r,2)){d.$flags&2&&A.h(d)
d[e]=t
return t+1}x=r.r
if(x>128)return-1
d.$flags&2&&A.h(d)
d[e]=128+x-1
for(v=0;v<x;v+=2){w=v+1
s=w<x?p[w]:0
d[q+(v>>>1)]=(p[v]<<4|s)>>>0}return C.d.af(x+1,1)+1},
akd(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=f.length
if(g<=2)return 0
x=new Uint32Array(13)
for(w=0,v=0;v<g;++v){u=f[v]
x[u]=x[u]+1
if(u>w)w=u}for(t=0,u=0;u<=w;++u){s=x[u]
if(s>t)t=s}if(t===g||t===1)return 0
r=B.aSk(6,g,w)
q=w+1
p=new Int16Array(q)
if(!B.aSj(p,x,g,w,r,!1))return 0
o=B.aNG(d,e,p,w,r)
n=B.zr(r,q)
m=C.d.b1(1,r)
m=new Uint8Array(m)
q=new Uint16Array(q)
n.uO(p,w,r,m,q,new Uint32Array(w+2))
l=new B.IR(A.f0(d),e+o)
k=g-1
j=k-1
if((g&1)!==0){i=n.rQ(f[k])
h=n.rQ(f[j])
k=j-1
i=n.mB(l,i,f[k])
l.dY()}else{h=n.rQ(f[k])
i=n.rQ(f[j])
k=j}if((g-2&2)!==0){--k
h=n.mB(l,h,f[k]);--k
i=n.mB(l,i,f[k])
l.dY()}while(k>0){--k
h=n.mB(l,h,f[k]);--k
i=n.mB(l,i,f[k]);--k
h=n.mB(l,h,f[k]);--k
i=n.mB(l,i,f[k])
l.dY()}l.d6(0,h,r)
l.dY()
l.d6(0,i,r)
l.dY()
return l.ap()-e},
a5Q(d,e,f,g,h){var x,w,v,u,t,s,r,q=h-g
if(q<256||this.ch)return this.Xr(d,e,f,g,h)
x=C.d.af(q+3,2)
w=e+6
for(v=d.$flags|0,u=0;u<4;++u){t=g+u*x
s=this.Xr(d,w,f,t,u===3?h:t+x)
if(s>0)r=u<3&&s>65535
else r=!0
if(r)return-1
if(u<3){r=e+u*2
v&2&&A.h(d)
d[r]=s&255
d[r+1]=C.d.af(s,8)&255}w+=s}return w-e},
Xr(d,e,f,g,h){var x,w,v,u,t=new B.IR(A.f0(d),e)
for(x=this.e,w=h;w>g;){v=0
for(;;){if(!(v<4&&w>g))break;--w
u=x[f[w]]
t.NY(u&65535,u>>>16);++v}t.dY()}return t.ap()-e}}
B.ax8.prototype={
acg(d){var x,w,v=this,u=v.f+d,t=v.a,s=v.b
for(;;){if(!(u!==0&&v.e<v.d))break
x=v.e
w=t[x]+s[x]
if(u>=w){u-=w
v.e=x+1}else{v.f=u
return}}v.f=0}}
B.axf.prototype={
a8T(d,e,f,g,h,i){var x,w,v=this,u=v.a
if(u!=null){x=u.d
x=x===0||v.b>=x}else x=!0
if(x)return f
x=v.e
if(g>=x){if(g>x)v.DB(u,g-x)
v.a1F(u,g,h)}if(g<v.d||g>=v.e)return f
w=v.e-g
if(w<i)return f
if(f!==0)x=w>d[f-1]&&f<4096
else x=!0
if(x){d.$flags&2&&A.h(d)
d[f]=w
x=v.f
e.$flags&2&&A.h(e)
e[f]=x+3;++f}return f},
a1F(d,e,f){var x,w,v,u,t,s,r=this,q=r.b
if(q>=d.d){r.e=r.d=4294967295
return}x=d.a[q]
w=d.b[q]
v=e+f
u=r.c
t=u<x?x-u:0
s=t===0?w-(u-x):w
if(t>=f){r.e=r.d=4294967295
r.DB(d,f)
return}u=e+t
r.d=u
u+=s
r.e=u
r.f=d.c[q]
if(u>v){r.e=v
r.DB(d,v-e)}else r.DB(d,t+s)},
DB(d,e){var x,w,v,u=this,t=u.c+e,s=d.a,r=d.b
for(;;){x=t!==0
if(!(x&&u.b<d.d))break
w=u.b
v=s[w]+r[w]
if(t>=v){t-=v
u.b=w+1}else{u.c=t
break}}if(!x||u.b===d.d)u.c=0}}
B.ax7.prototype={
tM(d){var x,w,v,u,t
for(x=this.e,w=x.length,v=0;v<w;++v){u=x[v]
t=u<=d?0:u-d
x.$flags&2&&A.h(x)
x[v]=t}x=this.CW
this.CW=x>d+1?x-d:1},
aFC(d,e,f){var x,w,v,u,t,s,r,q,p,o,n=this,m=C.d.b1(1,n.c)-1
n.ay=4294967295
x=n.ch=0
for(w=n.y,v=n.a,u=n.x,t=e+v,s=e;s<f;){r=n.Xy(d,s,f-s)
for(q=x;q<n.as;++q){p=s+w[q]
if(p<t)continue
o=p-v
u.cW()
u.hW(d,o,v)
n.Ec((u.x6().b&m)>>>0,u.x6().a,o)}s+=r}},
aaq(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
h.f=h.e=h.d=0
x=h.a
w=x.length
v=j.a
u=j.d
t=x.$flags|0
s=f
r=0
q=0
for(;;){if(!(s<g&&q<w))break
p=g-s<1048576?g:s+1048576
o=p+1-C.d.bc(1,u)
if(o>j.CW)j.CW=o
n=p-s
m=n<v?n:j.an1(d,e,s,p,h)
l=h.d
if(q<l){k=x[q]
t&2&&A.h(x)
x[q]=k+r
r=m}else r+=n
q=l
s=p}},
an1(c4,c5,c6,c7,c8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=c8.a,b6=b5.length,b7=c7-8,b8=b4.CW-1,b9=b4.b,c0=C.d.b1(1,b9),c1=C.d.b1(1,b4.c)-1,c2=b4.a,c3=c6+c2
b4.ay=4294967295
b4.ch=0
for(x=b5.$flags|0,w=c8.b,v=w.$flags|0,u=c8.c,t=u.$flags|0,s=b4.f,r=b4.e,q=b4.y,p=b4.z,o=b4.Q,n=b4.x,m=q.$flags|0,l=p.$flags|0,k=o.$flags|0,j=c6;c3<b7;){i=b4.Xy(c4,c3,b7-c3)
h=b4.as
for(g=0;g<h;++g){f=c3+q[g]-c2
n.cW()
n.hW(c4,f,c2)
m&2&&A.h(q)
q[g]=f
e=n.x6().b
l&2&&A.h(p)
p[g]=(e&c1)>>>0
e=n.x6().a
k&2&&A.h(o)
o[g]=e}for(e=c3+i,g=0;g<h;++g){f=q[g]
d=p[g]
a0=o[g]
if(f<j){b4.Ec(d,a0,f)
continue}a1=C.d.b1(d,b9)
for(a2=0,a3=0,a4=0,a5=-1,a6=0;a6<c0;++a6){a7=a1+a6
a8=r[a7]
if(s[a7]!==a0||a8<=b4.CW)continue
a9=a8-1
b0=B.bcF(c4,c5,f,a9,c7)
if(b0<c2)continue
b1=B.bcG(c4,f,j,a9,b8)
b2=b0+b1
if(b2>a2){a5=a9
a4=b1
a3=b0
a2=b2}}if(a5<0){b4.Ec(d,a0,f)
continue}b3=c8.d
if(b3===b6){b5=c7-j
return b5<0?0:b5}x&2&&A.h(b5)
b5[b3]=f-a4-j
v&2&&A.h(w)
w[b3]=a3+a4
t&2&&A.h(u)
u[b3]=f-a5
c8.d=b3+1
b4.Ec(d,a0,f)
j=f+a3
if(j>e){c3=j-i
break}}c3+=i}b5=c7-j
return b5<0?0:b5},
ams(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.ch,j=l.ay
for(x=l.ax,w=l.at,v=l.y,u=v.$flags|0,t=0,s=0;s<f;j=o){r=d[e+s]
q=r*2
p=(j&2147483647)*2+E.ty[q+1]
o=p>>>0
q=E.ty[q]
n=p>=4294967296?1:0
k=(((k&2147483647)*2|j>>>31)>>>0)+q+n>>>0;++s
if((k&x)>>>0===0&&(o&w)>>>0===0){m=t+1
u&2&&A.h(v)
v[t]=s
if(m===64){t=m
j=o
break}t=m}}l.ch=k
l.ay=j
l.as=t
return s},
Xy(d,e,f){return this.ams(d,e,f)},
Ec(d,e,f){var x=this,w=x.b,v=x.r,u=C.d.b1(d,w)+v[d],t=x.e
t.$flags&2&&A.h(t)
t[u]=f+1
t=x.f
t.$flags&2&&A.h(t)
t[u]=e
t=v[d]
w=C.d.b1(1,w)
v.$flags&2&&A.h(v)
v[d]=(t+1&w-1)>>>0}}
B.ax9.prototype={}
B.axb.prototype={
aIp(d,e){var x,w,v
this.a.aIw(d,e)
this.e=!0
x=d.length
w=x===256
v=0
for(;;){if(!(w&&v<x))break
w=d[v]!==0;++v}this.y=w},
lA(){var x,w=this
if(w.r){x=w.a
w.a=w.b
w.b=x}w.e=w.f
w.y=w.z},
aF5(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.r=!1
l.f=l.e
x=l.y
l.z=x
w=h-g
if(!l.x){v=w<(x?6:l.w)
x=v}else x=!0
if(x)return B.nL(d,e,f,g,w,0)
if(i&&w>=40960)if(l.a_M(f,g)+l.a_M(f,h-4096)<=68)return B.nL(d,e,f,g,w,0)
x=w>=1024
v=x?1:0
u=w>=16384
t=u?1:0
if(l.as&&w<=1024&&l.y)return l.NT(d,e,f,g,h,3+v+t,w)
s=l.a3t(f,g,h)
if(s===w)return B.nL(d,e,f,g,w,1)
if(s<=C.d.af(w,7)+4)return B.nL(d,e,f,g,w,0)
x=x?1:0
v=u?1:0
r=3+x+v
q=l.e?l.BF(l.a):-1
if(l.as&&w<=1024&&q>=0)return l.NT(d,e,f,g,h,r,w)
if(!l.b.uN(l.c,w))return B.nL(d,e,f,g,w,0)
x=e+r
p=l.b.St(d,x)
if(p<0)return B.nL(d,e,f,g,w,0)
o=p+12>=w
if(q>=0)v=o||C.d.af(q,3)<=p+C.d.af(l.BF(l.b),3)
else v=!1
if(v)return l.NT(d,e,f,g,h,r,w)
if(o)return B.nL(d,e,f,g,w,0)
v=l.b
v.ch=l.y&&r===3
n=v.a5Q(d,x+p,f,g,h)
if(n<0)return B.nL(d,e,f,g,w,0)
m=p+n
if(m>=w-(C.d.af(w,l.Q)+2))return B.nL(d,e,f,g,w,0)
l.f=l.r=!0
l.z=!1
B.aYs(d,e,w,m,r,2,l.b.ch)
return r+m},
PH(d,e,f,g){var x,w,v,u,t,s,r=this,q=g-f
if(q<=(r.y?6:63))return q
x=r.a3t(e,f,g)
if(x===q)return 1
if(x<=C.d.af(q,7)+4)return q
w=r.e?r.BF(r.a):-1
if(!r.b.uN(r.c,q))return q
v=r.b.St(d,0)
if(v<0)return q
u=C.d.af(r.BF(r.b),3)
if(w>=0){t=C.d.af(w,3)
if(t<q)s=t<=v+u||v+12>=q
else s=!1
if(s)return B.aYr(t,q)}s=u+v
if(s>=q)return q
return B.aYr(s,q)},
NT(d,e,f,g,h,i,j){var x,w=this,v=w.a
v.ch=w.y&&i===3
x=v.a5Q(d,e+i,f,g,h)
if(x<0||x>=j-(C.d.af(j,w.Q)+2))return B.nL(d,e,f,g,j,0)
B.aYs(d,e,j,x,i,3,w.a.ch)
return i+x},
a_M(d,e){var x,w,v,u,t,s=this.c
C.Y.cp(s,0,256,0)
for(x=s.$flags|0,w=0,v=0;v<4096;++v){u=d[e+v]
t=s[u]+1
x&2&&A.h(s)
s[u]=t
if(t>w)w=t}return w},
a3t(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this.d
C.Y.cp(l,0,1024,0)
x=A.f0(d)
w=f-8
for(v=l.$flags|0,u=e;u<=w;){t=x.getUint32(u,!0)
s=x.getUint32(u+4,!0)
r=t&255
q=l[r]
v&2&&A.h(l)
l[r]=q+1
q=256+(t>>>8&255)
l[q]=l[q]+1
q=512+(t>>>16&255)
l[q]=l[q]+1
q=768+(t>>>24)
l[q]=l[q]+1
q=s&255
l[q]=l[q]+1
q=256+(s>>>8&255)
l[q]=l[q]+1
q=512+(s>>>16&255)
l[q]=l[q]+1
q=768+(s>>>24)
l[q]=l[q]+1
u+=8
continue}for(;u<f;u=p){p=u+1
r=d[u]
q=l[r]
v&2&&A.h(l)
l[r]=q+1}for(v=this.c,r=v.$flags|0,o=0,n=0;n<256;++n){m=l[n]+l[256+n]+l[512+n]+l[768+n]
r&2&&A.h(v)
v[n]=m
if(m>o)o=m}return o},
BF(d){var x,w,v,u,t,s
for(x=d.b,w=this.c,v=0,u=0;u<256;++u){t=w[u]
if(t===0)continue
s=x[u]
if(s===0)return-1
v+=t*s}return v}}
B.axc.prototype={
i6(d,e,f){if(this.R8!==0)return e
return d-e>f?d-f:e},
a_P(d,e){return this.p4>this.i6(d,e,C.d.bc(1,this.a.b))},
cW(){var x=this,w=x.b
C.Y.cp(w,0,w.length,0)
w=x.c
C.Y.cp(w,0,w.length,0)
w=x.cx
C.Y.cp(w,0,w.length,0)
w=x.db
C.n.cp(w,0,w.length,0)
x.CW=x.p2=0
w=x.ch
C.Y.cp(w,0,w.length,0)
x.R8=0},
gIK(){var x=this.a
if(x.a>=4)return this.as+1
return B.axe(x)?C.d.b1(1,x.d):1},
gTD(){var x=this
return x.b.length+x.c.length+x.cx.length+x.ch.length},
tM(d){var x=this,w=x.b,v=x.c
if(x.a.a>=4){B.axd(w,d)
B.axd(v,d)}else{B.v5(w,d)
B.v5(v,d)}B.v5(x.cx,d)
B.v5(x.ch,d)
w=x.p2
x.p2=w>d?w-d:0
w=x.CW
x.CW=w>d?w-d:0
w=x.p4
x.p4=w>d?w-d:0
w=x.R8
x.R8=w>d?w-d:0},
aKx(d,e,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.a,i=j.c,h=i+3,g=j.d,f=g+1
if(f>h)h=f
x=h<31&&a0-e>C.d.b1(1,h)?a0-C.d.b1(1,h):e
k.R8=a0
w=a0-8
if(w<=x){k.CW=k.p2=a0
return}v=A.f0(d)
j=j.a
if(j===0)for(j=w+2,i=k.b,g=k.f,u=k.e,t=i.$flags|0,s=x;r=s+3,r<j;s=r){q=B.c2(v,s,g,u)
t&2&&A.h(i)
i[q]=s+1}else if(j===1){p=64-i
o=64-g
for(j=k.b,i=j.$flags|0,g=k.c,u=k.f,t=g.$flags|0,s=x;r=s+3,r-1<=w;s=r){q=B.c2(v,s,8,p)
n=s+1
i&2&&A.h(j)
j[q]=n
q=B.c2(v,s,u,o)
t&2&&A.h(g)
g[q]=n
continue}}else{j=k.at
if(j===0)k.KG(v,x,w)
else if(j===1){m=C.d.b1(1,g)-1
for(j=k.f,i=k.e,g=k.c,u=k.b,t=g.$flags|0,q=u.$flags|0,s=x;s<w;){l=B.c2(v,s,j,i)
n=u[l]
t&2&&A.h(g)
g[(s&m)>>>0]=n;++s
q&2&&A.h(u)
u[l]=s}}else for(s=x;s<w;)s+=k.Zn(d,v,s,w,x,a0)}k.CW=k.p2=a0},
auQ(b8,b9,c0,c1,c2,c3,c4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=this,b4=c1-8,b5=b3.a,b6=C.d.bc(1,b5.b),b7=b3.i6(c1,c2,b6)
b5=b5.f
x=b5+(b5===0?1:0)+1
b5=b3.p4
w=c0===(b7>b5?b7:b5)&&b7>=b5?c0+1:c0
v=c4[0]
u=c4[1]
t=b3.i6(w,c2,b6)
s=w-(t>b5?t:b5)
r=b3.b
q=b3.f
p=b3.e
if(u>s){o=u
u=0}else o=0
if(v>s){n=v
v=0}else n=0
for(b5=r.$flags|0,m=c0;;){l=w+128
k=w+1
j=w+x
i=j+1
if(i>=b4)break
h=B.c2(b9,w,q,p)
g=B.c2(b9,k,q,p)
f=r[h]
t=v>0
e=x
do{b5&2&&A.h(r)
r[h]=w+1
a1=j-v
a2=0
a3=0
if(b9.getUint32(j,!0)===b9.getUint32(a1,!0)&&t){a2=a1>c2&&b8[j-1]===b8[a1-1]?1:0
a4=j-a2
a5=a1-a2
a2+=4
r[g]=k+1
d=w
w=a4
a0=a5
a3=1
break}a0=f-1
if(a0>=b7&&b9.getUint32(w,!0)===b9.getUint32(a0,!0)){r[g]=k+1
d=w
break}f=r[g]
a6=B.c2(b9,j,q,p)
r[g]=k+1
a0=f-1
if(a0>=b7&&b9.getUint32(k,!0)===b9.getUint32(a0,!0)){if(e<=4)r[a6]=j+1
d=k
w=d
break}f=r[a6]
g=B.c2(b9,i,q,p)
a7=j+e
a8=i+e
if(a7>=l){++e
l+=128}if(a8<b4){h=a6
k=i
i=a8
w=j
j=a7
continue}else{d=k
w=j
a0=-1
break}}while(!0)
if(a0<0)break
a9=d+2
if(a3===0){b0=w-a0
a3=b0+3
a2=4
for(;;){if(!(w>m&&a0>b7&&b8[w-1]===b8[a0-1]))break;--w;--a0;++a2}u=v
v=b0}a2+=b3.h0(b8,b9,w+a2,a0+a2,c1)
c3.je(0,b8,m,w-m,a3,a2-3)
w+=a2
if(w<=b4){r[B.c2(b9,a9,q,p)]=a9+1
r[B.c2(b9,w-2,q,p)]=w-1
m=w
for(;;){if(!(u>0&&w<=b4&&b9.getUint32(w,!0)===b9.getUint32(w-u,!0)))break
b1=4+b3.h0(b8,b9,w+4,w-u+4,c1)
r[B.c2(b9,w,q,p)]=w+1
w+=b1
c3.je(0,b8,m,0,1,b1-3)
m=w
b2=u
u=v
v=b2}}else m=w}c3.vp(b8,m,c1)
b5=v!==0
t=b5?v:n
c4.$flags&2&&A.h(c4)
c4[0]=t
if(u!==0)b5=u
else b5=n!==0&&b5?n:o
c4[1]=b5
c4[2]=c4[2]},
auR(c2,c3,c4,c5,c6,c7,c8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=this,b8=c5-8,b9=b7.a,c0=b7.i6(c5,c6,C.d.bc(1,b9.b)),c1=b7.p4
if(c0>c1)c1=c0
b9=b9.f
x=b9+(b9===0?1:0)+1
w=b7.b
v=b7.f
u=b7.e
t=c8[0]
s=c8[1]
r=c4-c0
if(s>=r){q=s
s=0}else q=0
if(t>=r){p=t
t=0}else p=0
for(b9=w.$flags|0,o=c1-4,n=c4,m=n;;){l=n+128
k=n+1
j=n+x
i=j+1
if(i>=b8)break
h=B.c2(c3,n,v,u)
g=B.c2(c3,k,v,u)
f=w[h]-1
e=t>0
d=x
do{a2=j-t
b9&2&&A.h(w)
w[h]=n+1
if(e)a3=(a2<=o||a2>c1)&&c3.getUint32(j,!0)===c3.getUint32(a2,!0)
else a3=!1
a4=0
a5=0
if(a3){a4=c2[j-1]===c2[a2-1]?1:0
a6=j-a4
a7=a2-a4
a4+=4
a0=n
n=a6
a1=a7
a5=1
break}if(f>=c0&&c3.getUint32(n,!0)===c3.getUint32(f,!0)){a0=n
a1=f
break}f=w[g]-1
a8=B.c2(c3,j,v,u)
w[g]=k+1
if(f>=c0&&c3.getUint32(k,!0)===c3.getUint32(f,!0)){a0=k
k=j
a1=f
g=a8
n=a0
break}f=w[a8]-1
g=B.c2(c3,i,v,u)
a9=j+d
b0=i+d
if(a9>=l){++d
l+=128}if(b0<b8){h=a8
k=i
i=b0
n=j
j=a9
continue}else{a0=k
k=i
n=j
a1=-1
break}}while(!0)
if(a1<0)break
b1=a0+2
if(a5===0){b2=a0-a1
a5=b2+3
b3=a1<c1?c0:c1
a4=4
for(;;){if(!(n>m&&a1>b3&&c2[n-1]===c2[a1-1]))break;--n;--a1;++a4}s=t
t=b2}a4+=b7.h0(c2,c3,n+a4,a1+a4,c5)
c7.je(0,c2,m,n-m,a5,a4-3)
n+=a4
if(k<n)w[g]=k+1
if(n<=b8){w[B.c2(c3,b1,v,u)]=b1+1
w[B.c2(c3,n-2,v,u)]=n-1
for(m=n;n<=b8;m=n,b4=s,s=t,t=b4){b5=n-s
if(s!==0){e=b7.p4
e=b5<e&&b5>e-4||c3.getUint32(b5,!0)!==c3.getUint32(n,!0)}else e=!0
if(e)break
b6=4+b7.h0(c2,c3,n+4,b5+4,c5)
w[B.c2(c3,n,v,u)]=n+1
n+=b6
c7.je(0,c2,m,0,1,b6-3)}}else m=n}c7.vp(c2,m,c5)
if(p!==0&&t!==0)q=p
b9=t!==0?t:p
c8.$flags&2&&A.h(c8)
c8[0]=b9
c8[1]=s!==0?s:q},
auO(b2,b3,b4,b5,b6,b7,b8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=b5-8,a9=a7.a,b0=a7.i6(b5,b6,C.d.bc(1,a9.b)),b1=a7.p4
if(b0>b1)b1=b0
x=64-a9.c
w=64-a9.d
v=b8[0]
u=b8[1]
for(a9=a7.b,t=a9.$flags|0,s=a7.f,r=a7.c,q=r.$flags|0,p=b4,o=p;p<a8;){n=B.c2(b3,p,s,w)
m=B.c2(b3,p,8,x)
l=r[n]-1
k=a9[m]-1
j=p+1
q&2&&A.h(r)
r[n]=j
t&2&&A.h(a9)
a9[m]=j
i=j-v
h=a7.p4
if(!(i<h&&i>h-4)&&v<=j-b0&&b3.getUint32(i,!0)===b3.getUint32(j,!0)){g=4+a7.h0(b2,b3,p+5,i+4,b5)
b7.je(0,b2,o,j-o,1,g-3)}else{if(k>b0&&b3.getUint32(k,!0)===b3.getUint32(p,!0)&&b3.getUint32(k+4,!0)===b3.getUint32(p+4,!0)){g=8+a7.h0(b2,b3,p+8,k+8,b5)
f=k<b1?b0:b1
e=k
j=p
for(;;){if(!(j>o&&e>f&&b2[j-1]===b2[e-1]))break;--j;--e;++g}d=j-e
b7.je(0,b2,o,j-o,d+3,g-3)}else if(l>b0&&b3.getUint32(l,!0)===b3.getUint32(p,!0)){a0=B.c2(b3,j,8,x)
a1=a9[a0]-1
a9[a0]=p+2
if(a1>b0&&b3.getUint32(a1,!0)===b3.getUint32(j,!0)&&b3.getUint32(a1+4,!0)===b3.getUint32(j+4,!0)){g=8+a7.h0(b2,b3,p+9,a1+8,b5)
e=a1}else{g=4+a7.h0(b2,b3,p+4,l+4,b5)
e=l
j=p}f=e<b1?b0:b1
for(;;){if(!(j>o&&e>f&&b2[j-1]===b2[e-1]))break;--j;--e;++g}d=j-e
b7.je(0,b2,o,j-o,d+3,g-3)}else{p+=C.d.af(p-o,8)+1
continue}u=v
v=d}j+=g
if(j<=a8){a2=p+2
h=a2+1
a9[B.c2(b3,a2,8,x)]=h
a3=j-1
a9[B.c2(b3,j-2,8,x)]=a3
r[B.c2(b3,a2,s,w)]=h
r[B.c2(b3,a3,s,w)]=j
for(p=j,o=p;p<=a8;o=p,a4=u,u=v,v=a4){a5=p-u
h=a7.p4
if(a5<h&&a5>h-4||u>p-b0||b3.getUint32(a5,!0)!==b3.getUint32(p,!0))break
a6=4+a7.h0(b2,b3,p+4,a5+4,b5)
b7.je(0,b2,o,0,1,a6-3)
h=p+1
r[B.c2(b3,p,s,w)]=h
a9[B.c2(b3,p,8,x)]=h
p+=a6}}else{p=j
o=p}}b8.$flags&2&&A.h(b8)
b8[0]=v
b8[1]=u
b7.vp(b2,o,b5)},
auN(b9,c0,c1,c2,c3,c4,c5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this,b3=c2-8,b4=b2.a,b5=C.d.bc(1,b4.b),b6=b2.i6(c2,c3,b5),b7=64-b4.c,b8=64-b4.d
b4=b2.p4
x=c1===(b6>b4?b6:b4)&&b6>=b4?c1+1:c1
w=c5[0]
v=c5[1]
u=b2.i6(x,c3,b5)
t=x-(u>b4?u:b4)
if(v>t){s=v
v=0}else s=0
if(w>t){r=w
w=0}else r=0
for(b4=b2.b,u=b2.f,q=b2.c,p=b4.$flags|0,o=q.$flags|0,n=c1;;){m=x+256
l=x+1
if(l>b3)break
k=B.c2(c0,x,8,b7)
j=b4[k]
i=w>0
h=1
g=0
do{d=B.c2(c0,x,u,b8)
a0=q[d]
f=x+1
p&2&&A.h(b4)
b4[k]=f
o&2&&A.h(q)
q[d]=f
a1=-1
a2=!1
if(i&&c0.getUint32(f-w,!0)===c0.getUint32(f,!0)){e=4+b2.oO(b9,c0,f+4,f-w+4,c2)
c4.je(0,b9,n,f-n,1,e-3)
a2=!0
break}g=B.c2(c0,l,8,b7)
if(j!==0){a3=j-1
a3=a3>=b6&&c0.getUint32(a3,!0)===c0.getUint32(x,!0)&&c0.getUint32(a3+4,!0)===c0.getUint32(x+4,!0)}else a3=!1
if(a3){a1=j-1
e=8+b2.oO(b9,c0,x+8,a1+8,c2)
f=x
for(;;){if(!(f>n&&a1>b6&&b9[f-1]===b9[a1-1]))break;--f;--a1;++e}break}a4=b4[g]
if(a0!==0){a3=a0-1
a3=a3>=b6&&c0.getUint32(a3,!0)===c0.getUint32(x,!0)}else a3=!1
if(a3){a1=a0-1
e=4+b2.oO(b9,c0,x+4,a1+4,c2)
a5=a4-1
if(a5>b6&&c0.getUint32(a5,!0)===c0.getUint32(l,!0)&&c0.getUint32(a5+4,!0)===c0.getUint32(l+4,!0)){a6=8+b2.oO(b9,c0,l+8,a5+8,c2)
if(a6>e){e=a6
a1=a5
f=l}else f=x}else f=x
for(;;){if(!(f>n&&a1>b6&&b9[f-1]===b9[a1-1]))break;--f;--a1;++e}break}if(l>=m){++h
m+=256}a7=l+h
if(a7<=b3){j=a4
k=g
x=l
l=a7
continue}else{f=l
l=a7
e=0
break}}while(!0)
if(!a2){if(a1<0)break
a8=f-a1
if(h<4)b4[g]=l+1
c4.je(0,b9,n,f-n,a8+3,e-3)
v=w
w=a8}f+=e
if(f<=b3){a9=x+2
i=a9+1
b4[B.c2(c0,a9,8,b7)]=i
a3=f-1
b4[B.c2(c0,f-2,8,b7)]=a3
q[B.c2(c0,a9,u,b8)]=i
q[B.c2(c0,a3,u,b8)]=f
x=f
n=x
for(;;){if(!(x<=b3&&v>0&&c0.getUint32(x,!0)===c0.getUint32(x-v,!0)))break
b0=4+b2.oO(b9,c0,x+4,x-v+4,c2)
i=x+1
q[B.c2(c0,x,u,b8)]=i
b4[B.c2(c0,x,8,b7)]=i
c4.je(0,b9,n,0,1,b0-3)
x+=b0
n=x
b1=v
v=w
w=b1}}else{x=f
n=x}}c4.vp(b9,n,c2)
b4=w!==0
u=b4?w:r
c5.$flags&2&&A.h(c5)
c5[0]=u
if(v!==0)b4=v
else b4=r!==0&&b4?r:s
c5[1]=b4},
auM(b1,b2,b3,b4,b5,b6,b7,b8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=a8.at===0?8:0,b0=b4-4-4-a9
a9=a8.a
x=a9.r
w=a8.p4
v=b3===(b5>w?b5:w)?b3+1:b3
if(a8.p2<b5)a8.p2=b5
u=b7[0]
t=b7[1]
s=C.d.bc(1,a9.b)
r=v<s?v:s
q=0
p=0
if(!a8.RG){if(t>r){p=t
t=0}if(u>r){q=u
u=0}}for(a9=b7.$flags|0,w=x>0,o=x===2,n=b3;v<b0;){m=v+1
l=m-u
k=u>0
j=!1
if(k)if(l>=(a8.RG?a8.i6(m,b5,s):b5)){i=a8.p4
i=!(l<i&&l>i-4)&&b2.getUint32(l,!0)===b2.getUint32(m,!0)
j=i}h=j?4+a8.h0(b1,b2,m+4,l+4,b4):0
g=1
if(!j||w){f=a8.MZ(b1,b2,v,b5,b4)
if(f>h){e=a8.p3+3
m=v
h=f}else e=g
if(h<4){d=C.d.af(v-n,8)
a8.rx=(a8.RG?d:d+1)>8
v+=d+1
continue}for(;;){if(!(w&&v<b0)){g=e
break}A:{++v
a0=v-u
i=!1
if(k)if(a0>=(a8.RG?a8.i6(v,b5,s):b5)){i=a8.p4
i=!(a0<i&&a0>i-4)&&b2.getUint32(a0,!0)===b2.getUint32(v,!0)}if(i){a1=4+a8.h0(b1,b2,v+4,a0+4,b4)
if(a1*3>h*3-(C.d.ge2(e)-1)+1){m=v
e=g
h=a1}}a2=a8.MZ(b1,b2,v,b5,b4)
if(a2>=4&&a2*4-(C.d.ge2(a8.p3+3)-1)>h*4-(C.d.ge2(e)-1)+4){e=a8.p3+3
m=v
h=a2
break A}if(o&&v<b0){++v
a3=v-u
i=!1
if(k)if(a3>=(a8.RG?a8.i6(v,b5,s):b5)){i=a8.p4
i=!(a3<i&&a3>i-4)&&b2.getUint32(a3,!0)===b2.getUint32(v,!0)}if(i){a1=4+a8.h0(b1,b2,v+4,a3+4,b4)
if(a1*4>h*4-(C.d.ge2(e)-1)+1){m=v
e=g
h=a1}}a4=a8.MZ(b1,b2,v,b5,b4)
if(a4>=4&&a4*4-(C.d.ge2(a8.p3+3)-1)>h*4-(C.d.ge2(e)-1)+7){e=a8.p3+3
m=v
h=a4
break A}g=e}else g=e
break}}if(g>3){a5=g-3
a6=m-a5
k=a8.p4
if(a6<k)k=b5
else if(b5>k)k=b5
a7=B.bcJ(b1,m,a6,n,k)
m-=a7
h+=a7
t=u
u=a5}}a8.rx=!1
b6.je(0,b1,n,m-n,g,h-3)
a9&2&&A.h(b7)
b7[0]=u
b7[1]=t
v=a8.arA(b1,b2,m+h,b0,b5,b4,b6,b7)
u=b7[0]
t=b7[1]
n=v}b6.vp(b1,n,b4)
w=u!==0
o=w?u:q
a9&2&&A.h(b7)
b7[0]=o
if(t!==0)a9=t
else a9=q!==0&&w?q:p
b7[1]=a9},
arA(d,e,f,g,h,i,j,k){var x,w,v,u,t,s,r=this
for(x=k.$flags|0,w=r.a.b;f<=g;){v=k[1]
u=f-v
t=!0
if(v!==0)if(u>=(r.RG?r.i6(f,h,C.d.bc(1,w)):h)){t=r.p4
t=u<t&&u>t-4||e.getUint32(u,!0)!==e.getUint32(f,!0)}if(t)break
s=4+r.h0(d,e,f+4,u+4,i)
t=k[0]
x&2&&A.h(k)
k[1]=t
k[0]=v
j.je(0,d,f,0,1,s-3)
f+=s}return f},
MZ(d,e,f,g,h){var x=this,w=x.at
if(w===2)return x.aiq(d,e,f,g,h)
return w===1?x.aip(d,e,f,g,h):x.aio(d,e,f,g,h)},
aip(d,e,f,g,h){var x,w,v,u,t=this,s=t.a,r=t.i6(f,g,C.d.bc(1,s.b)),q=C.d.b1(1,s.d),p=q-1,o=f>q?f-q:0,n=C.d.bc(1,s.e),m=t.arZ(e,f)-1
s=t.c
x=f+4
w=3
v=0
for(;;){if(!(m>=r&&n>0))break;--n
if(m<t.p4)u=e.getUint32(m,!0)===e.getUint32(f,!0)?4+t.oO(d,e,x,m+4,h):0
else u=e.getUint32(m+w-3,!0)===e.getUint32(f+w-3,!0)?t.oO(d,e,f,m,h):0
if(u>w){v=f-m
if(f+u>=h){w=u
break}w=u}if(m<=o)break
m=s[(m&p)>>>0]-1}t.p3=v
return w},
arZ(d,e){var x,w,v,u,t,s,r,q,p=this,o=C.d.b1(1,p.a.d)-1,n=p.p2
for(x=p.f,w=p.e,v=p.c,u=p.b,t=v.$flags|0,s=u.$flags|0;n<e;){r=B.c2(d,n,x,w)
q=u[r]
t&2&&A.h(v)
v[(n&o)>>>0]=q;++n
s&2&&A.h(u)
u[r]=n
if(p.rx)break}p.p2=e
return u[B.c2(d,e,x,w)]},
air(d,a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.i6(a1,a2,C.d.bc(1,f.a.b))
f.arY(a0,a1)
x=B.c2(a0,a1,f.f,f.Q)
w=x>>>8
v=x&255
u=f.db
t=C.d.bc(w,f.r)
s=u[(t^f.dx)>>>0]
r=f.d
q=a0.getUint32(a1,!0)
p=f.cx
o=f.x
n=f.w
m=3
l=0
k=0
for(;;){if(!(k<n&&r>0))break
A:{j=(s+k&o)>>>0
if(j===0||u[t+j]!==v)break A
i=p[t+j]-1
if(i<e)break;--r
if(a0.getUint32(i+m-3,!0)!==q)break A
h=f.oO(d,a0,a1,i,a3)
if(h>m){l=a1-i
g=a1+h
if(g>=a3){m=h
break}q=a0.getUint32(g-3,!0)
m=h}}++k}f.Zm(w,v,a1)
f.p2=a1+1
f.p3=l
return m},
aio(d,e,f,g,h){return this.air(d,e,f,g,h)},
aiq(d,e,f,g,h){var x=this
x.p3=0
if(f<x.p2)return 0
x.azk(e,f)
return x.axd(d,e,f,g,h)},
azk(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=m.p2
for(x=m.f,w=m.e,v=m.as,u=m.c,t=m.b,s=u.$flags|0,r=t.$flags|0;l<e;){q=B.c2(d,l,x,w)
p=l+2
o=(p&v)<<1>>>0
n=t[q]
s&2&&A.h(u)
u[o]=n
u[o+1]=1
r&2&&A.h(t)
t[q]=p;++l}m.p2=e},
axd(b0,b1,b2,b3,b4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=B.c2(b1,b2,g.f,g.e),e=b2+2,d=g.i6(b2,b3,C.d.bc(1,g.a.b))+2,a0=g.as,a1=a0>=e?0:e-a0,a2=a1>d?a1:d,a3=g.d,a4=g.b,a5=a4[f],a6=g.c,a7=a6.$flags|0,a8=a3,a9=0
for(;;){x=a5>a2
if(!(x&&a6[((a5&a0)<<1>>>0)+1]===1&&a8>1))break
x=(a5&a0)<<1>>>0
a7&2&&A.h(a6)
a6[x+1]=a9
w=a6[x];--a8
a9=a5
a5=w}if(x&&a6[((a5&a0)<<1>>>0)+1]===1){v=(a5&a0)<<1>>>0
a7&2&&A.h(a6)
a6[v]=0
a6[v+1]=0}for(a5=a9;a5!==0;a5=u){u=a6[((a5&a0)<<1>>>0)+1]
g.aye(b0,b1,a5,b3,b4,a8,a2);++a8}t=(e&a0)<<1>>>0
s=t+1
r=e+9
a5=a4[f]
a4.$flags&2&&A.h(a4)
a4[f]=e
q=a3
p=t
o=0
n=0
m=0
l=0
k=999999999
for(;;){if(!(q>0&&a5>d))break;--q
j=a5-2
i=(a5&a0)<<1>>>0
h=o<n?o:n
h+=g.h0(b0,b1,b2+h,j+h,b4)
if(h>m){if(h>r-a5)r=a5+h
if(4*(h-m)>C.d.ge2(e-a5+1)-1-(C.d.ge2(k)-1)){l=b2-j
k=l+3
m=h}if(b2+h===b4)break}if(b0[j+h]<b0[b2+h]){a7&2&&A.h(a6)
a6[p]=a5
if(a5<=a1){p=-1
break}p=i+1
a5=a6[p]
o=h}else{a7&2&&A.h(a6)
a6[s]=a5
if(a5<=a1){s=-1
break}a5=a6[i]
n=h
s=i}}if(p>=0){a7&2&&A.h(a6)
a6[p]=0}if(s>=0){a7&2&&A.h(a6)
a6[s]=0}g.p2=r-8-2
g.p3=l
return m},
aye(d,e,a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=a0-2,f=h.p4
f=g<f?f:a2
x=C.d.bc(1,h.a.b)
w=a1+2
v=a0-w>x?a0-x:w
u=h.as
t=(a0&u)<<1>>>0
s=t+1
r=h.c
q=r[t]
p=r.$flags|0
o=t
n=0
m=0
for(;;){if(!(a3>0&&q>v))break;--a3
l=q-2
k=(q&u)<<1>>>0
j=n<m?n:m
j+=h.h0(d,e,g+j,l+j,f)
i=g+j
if(i===f)break
if(d[l+j]<d[i]){p&2&&A.h(r)
r[o]=q
if(q<=a4){o=-1
break}o=k+1
q=r[o]
n=j}else{p&2&&A.h(r)
r[s]=q
if(q<=a4){s=-1
break}q=r[k]
m=j
s=k}}if(o>=0){p&2&&A.h(r)
r[o]=0}if(s>=0){p&2&&A.h(r)
r[s]=0}},
amu(d,e,f,g,h){var x=this.p2
if(x<g)x=g
while(x<f)x+=this.Zn(d,e,x,f,g,h)
this.p2=f},
Zn(a3,a4,a5,a6,a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=B.c2(a4,a5,e.f,e.e),a0=e.b,a1=a0[d],a2=a5+2
a0.$flags&2&&A.h(a0)
a0[d]=a2
a0=e.as
x=(a2&a0)<<1>>>0
w=x+1
v=e.i6(a6,a7,C.d.bc(1,e.a.b))
u=a5>a0?a5-a0:0
t=u>a7?u:a7
s=a5+9
r=e.d
a2=e.c
q=a2.$flags|0
p=x
o=0
n=0
m=8
for(;;){if(!(r>0&&a1!==0))break
l=a1-2
if(l<v)break;--r
k=(a1&a0)<<1>>>0
j=o<n?o:n
j+=e.h0(a3,a4,a5+j,l+j,a8)
if(j>m){i=l+j
if(i>s)s=i
m=j}h=a5+j
if(h===a8)break
if(a3[l+j]<a3[h]){q&2&&A.h(a2)
a2[p]=a1
if(l<=t){p=-1
break}p=k+1
a1=a2[p]
o=j}else{q&2&&A.h(a2)
a2[w]=a1
if(l<=t){w=-1
break}a1=a2[k]
n=j
w=k}}if(p>=0){q&2&&A.h(a2)
a2[p]=0}if(w>=0){q&2&&A.h(a2)
a2[w]=0}g=s-(a5+8)
if(m>384){f=m-384
f=f<192?f:192
if(f>g)g=f}return g},
V_(b4,b5,b6,b7,b8,b9,c0,c1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=this
if(b6<b3.p2)return 0
b3.amu(b4,b5,b6,b7,b8)
x=b3.ax
w=x-1
v=b3.i6(b6,b7,C.d.bc(1,b3.a.b))
u=c0?4:3
t=c0?1:0
s=b6+x
r=x===3
q=b3.dy
p=q.$flags|0
o=b3.fr
n=o.$flags|0
m=0
for(;t<u;++t){l=t===3?b9[0]-1:b9[t]
k=b6-l
j=!0
if(l>0)if(k>=v){j=b3.p4
if(k<j)j=k>j-4
else j=!1}if(j)continue
i=r?16777215:4294967295
if((b5.getUint32(k,!0)&i)>>>0!==(b5.getUint32(b6,!0)&i)>>>0)continue
h=x+b3.h0(b4,b5,s,k+x,b8)
if(h>w){j=c0?1:0
n&2&&A.h(o)
o[m]=t-j+1
p&2&&A.h(q)
q[m]=h;++m
if(h>c1||b6+h>=b8)return m
w=h}}if(r&&w<3){k=b3.CW
if(k<b7)k=b7
for(s=b3.ch,r=32-b3.ay,j=s.$flags|0;k<b6;){g=C.d.j4(B.bkL(b5.getUint32(k,!0)<<8>>>0,506832829),r);++k
j&2&&A.h(s)
s[g]=k}b3.CW=b6
f=s[b3.axR(b5,b6)]
e=f-1
if(f!==0&&e>=v&&b6-e<262144){h=b3.h0(b4,b5,b6,e,b8)
if(h>=3){n&2&&A.h(o)
o[0]=b6-e+3
p&2&&A.h(q)
q[0]=h
if(h>c1||b6+h>=b8){b3.p2=b6+1
return 1}w=h
m=1}}}d=B.c2(b5,b6,b3.f,b3.e)
s=b3.b
f=s[d]
r=b6+2
s.$flags&2&&A.h(s)
s[d]=r
s=b3.as
a0=(r&s)<<1>>>0
a1=a0+1
a2=b6+9
a3=b6>s?b6-s:0
a4=a3>b7?a3:b7
a5=b3.d
r=b3.c
j=r.$flags|0
a6=a0
a7=0
a8=0
for(;;){a9=a5-1
if(!(a5>0&&f!==0))break
e=f-2
if(e<v)break
b0=(f&s)<<1>>>0
h=a7<a8?a7:a8
h+=b3.h0(b4,b5,b6+h,e+h,b8)
if(h>w){b1=e+h
if(b1>a2)a2=b1
n&2&&A.h(o)
o[m]=b6-e+3
p&2&&A.h(q)
q[m]=h;++m
if(h>4096||b6+h>=b8)break
w=h}if(b4[e+h]<b4[b6+h]){j&2&&A.h(r)
r[a6]=f
if(e<=a4){a6=-1
break}a6=b0+1
f=r[a6]
a7=h}else{j&2&&A.h(r)
r[a1]=f
if(e<=a4){a1=-1
break}f=r[b0]
a8=h
a1=b0}a5=a9}if(a6>=0){j&2&&A.h(r)
r[a6]=0}if(a1>=0){j&2&&A.h(r)
r[a1]=0}b2=a2-8
s=b6+1
b3.p2=b2>s?b2:s
return m},
M9(d,e,f,g){var x,w,v,u,t=d*3,s=e*3
if(f>3){x=this.k3
w=x[t+1]
x.$flags&2&&A.h(x)
x[s+2]=w
x[s+1]=x[t]
x[s]=f-3
return}x=g?1:0
v=f-1+x
if(v===0){x=this.k3
w=x[t]
x.$flags&2&&A.h(x)
x[s]=w
x[s+1]=x[t+1]
x[s+2]=x[t+2]
return}x=this.k3
u=v===3?x[t]-1:x[t+v]
w=v>=2?x[t+1]:x[t+2]
x.$flags&2&&A.h(x)
x[s+2]=w
x[s+1]=x[t]
x[s]=u},
a_l(e2,e3,e4,e5,e6,e7,e8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7=this,d8=e5-8,d9=d7.k4,e0=d7.a,e1=e0.r
d9.ch=e1>2?2:e1
d9.aLz(e2,e4,e5)
e1=d7.ok
x=d7.p1
e1.a=x
w=x==null
v=w?null:x.e
e1.b=v==null?0:v
v=w?null:x.f
e1.c=v==null?0:v
e1.f=e1.e=e1.d=0
if(!w)e1.a1F(x,0,e5-e4)
u=e0.f
u=u<4095?u:4095
e0=d7.p4
t=e4===(e6>e0?e6:e0)?e4+1:e4
e0=d7.p2
d7.CW=e0<e6?d7.p2=e6:e0
for(e0=d7.k1,x=d7.id,w=d7.k2,v=x.$flags|0,s=w.$flags|0,r=e0.$flags|0,q=d7.k3,p=e8.$flags|0,o=d7.go,n=o.$flags|0,m=q.$flags|0,l=d7.dy,k=d7.fr,j=d7.ax,i=d7.fy,h=i.$flags|0,g=e4;t<d8;){f=t-g
e=e1.a8T(l,k,d7.V_(e2,e3,t,e6,e5,e8,f===0,u),t-e4,e5-t,j)
if(e===0){++t
continue}v&2&&A.h(x)
x[0]=0
r&2&&A.h(e0)
e0[0]=f
d=d9.lP(f)
n&2&&A.h(o)
o[0]=d
d=e8[0]
m&2&&A.h(q)
q[0]=d
q[1]=e8[1]
q[2]=e8[2]
d=e-1
a0=l[d]
a1=a0>u
if(a1){a2=k[d]
a3=a0
a4=a3}else{a4=0
a3=0
a2=0}a5=0
if(!a1){for(a6=1;a6<j;++a6){o[a6]=1073741824
x[a6]=0
e0[a6]=f+a6}for(a7=0;a7<e;++a7){a8=k[a7]
a9=l[a7]
if(d9.ch===0)for(;a6<=a9;++a6){x[a6]=a6
s&2&&A.h(w)
w[a6]=a8
e0[a6]=0
o[a6]=o[0]+d9.a8a(a8,a6)+d9.lP(0)}else{b0=d9.a89(a8)
for(;a6<=a9;++a6){x[a6]=a6
s&2&&A.h(w)
w[a6]=a8
e0[a6]=0
o[a6]=o[0]+b0+d9.a88(a6)+d9.lP(0)}}}a4=a6-1
o[a6]=1073741824
for(b1=1;a1=!1,b1<=a4;++b1){b2=t+b1
d=b1-1
b3=e0[d]+1
b4=o[d]+d9.QL(e2,b2-1,1)+d9.lP(b3)-d9.lP(b3-1)
b5=o[b1]
if(b4<=b5){b6=x[b1]
b7=w[b1]
b8=e0[b1]
o[b1]=b4
x[b1]=x[d]
b9=w[d]
s&2&&A.h(w)
w[b1]=b9
e0[b1]=b3
c0=d*3
c1=b1*3
q[c1]=q[c0]
q[c1+1]=q[c0+1]
q[c1+2]=q[c0+2]
c2=d9.lP(1)-d9.lP(0)
if(d9.ch>=1&&b8===0&&c2<0&&b2<e5){c3=b5+d9.QL(e2,b2,1)+c2
if(c3<b4+d9.QL(e2,b2,1)+d9.lP(b3+1)-d9.lP(b3)&&c3<o[b1+1]){c4=b1-b6
c5=b1+1
x[c5]=b6
w[c5]=b7
d7.M9(c4,c5,b7,e0[c4]===0)
e0[c5]=1
o[c5]=c3
if(a4<c5)a4=c5}}}if(e0[b1]===0){d=b1-x[b1]
d7.M9(d,b1,w[b1],e0[d]===0)}if(b2>d8)continue
if(b1===a4)break
if(d9.ch===0&&o[b1+1]<=o[b1]+128)continue
c6=o[b1]+d9.lP(0)
c7=b1*3
d=q[c7]
h&2&&A.h(i)
i[0]=d
i[1]=q[c7+1]
i[2]=q[c7+2]
e=e1.a8T(l,k,d7.V_(e2,e3,b2,e6,e5,i,e0[b1]===0,u),b2-e4,e5-b2,j)
if(e===0)continue
d=e-1
c8=l[d]
if(c8>u||b1+c8>=4096||b2+c8>=e5){a2=k[d]
a4=b1+c8
a3=c8
a1=!0
break}for(a7=0;a7<e;++a7){a8=k[a7]
a9=l[a7]
c9=a7>0?l[a7-1]+1:j
if(d9.ch===0)for(d0=a9;d0>=c9;--d0){a6=b1+d0
d1=c6+d9.a8a(a8,d0)
if(a6>a4||d1<o[a6]){while(a4<a6){++a4
o[a4]=1073741824
e0[a4]=1}x[a6]=d0
s&2&&A.h(w)
w[a6]=a8
e0[a6]=0
o[a6]=d1}else break}else for(d=c6+d9.a89(a8),d0=a9;d0>=c9;--d0){a6=b1+d0
d1=d+d9.a88(d0)
if(a6>a4||d1<o[a6]){while(a4<a6){++a4
o[a4]=1073741824
e0[a4]=1}x[a6]=d0
s&2&&A.h(w)
w[a6]=a8
e0[a6]=0
o[a6]=d1}}}o[a4+1]=1073741824}if(!a1){a3=x[a4]
a5=e0[a4]
a2=w[a4]
b1=a4-a3}}else b1=0
if(a3===0){t+=a4
continue}if(a5===0){d7.M9(b1,4098,a2,e0[b1]===0)
d=q[12294]
p&2&&A.h(e8)
e8[0]=d
e8[1]=q[12295]
e8[2]=q[12296]}else{d=a4*3
b5=q[d]
p&2&&A.h(e8)
e8[0]=b5
e8[1]=q[d+1]
e8[2]=q[d+2]
b1-=a5}d2=b1+2
x[d2]=a3
s&2&&A.h(w)
w[d2]=a2
e0[d2]=a5
for(d3=b1,d4=d2;;){d0=x[d3]
d5=e0[d3]
d6=w[d3]
e0[d4]=d5
if(d0===0)break;--d4
x[d4]=d0
w[d4]=d6
e0[d4]=d5
d3-=d5+d0}for(c7=d4;c7<=d2;++c7){d5=e0[c7]
d0=x[c7]
a8=w[c7]
if(d0===0){t=g+d5
continue}d9.aL_(e2,g,d5,a8,d0)
e7.je(0,e2,g,d5,a8,d0-3)
g+=d5+d0
t=g}d9.It()}e7.vp(e2,g,e5)},
arY(d,e){var x=this,w=x.p2
if(x.rx||w===e){x.p2=e
return}if(e-w>384){x.KG(d,w,w+96)
w=e-32}x.KG(d,w,e)
x.p2=e},
Zm(d,e,f){var x,w=this,v=C.d.bc(d,w.r),u=w.db,t=w.dx,s=(v^t)>>>0,r=w.x,q=(u[s]-1&r)>>>0
r=q===0?r:q
u.$flags&2&&A.h(u)
u[s]=r
s=w.cx
x=(v|r)>>>0
s.$flags&2&&A.h(s)
s[x]=f+1
u[(x^t)>>>0]=e},
KG(d,e,f){var x,w,v,u
for(x=this.Q,w=this.f,v=e;v<f;){u=B.c2(d,v,w,x)
this.Zm(u>>>8,u&255,v);++v}},
oO(d,e,f,g,h){return B.aSn(d,e,f,g,h)},
h0(d,e,f,g,h){return B.aSn(d,e,f,g,h)},
axR(d,e){var x=d.getUint32(e,!0)<<8,w=x&65535
return C.d.j4(w*42941+((x>>>16)*42941+w*7733&65535)*65536>>>0,32-this.ay)}}
B.axg.prototype={
iC(d){var x=d+1,w=C.d.ge2(x)-1
if(this.ch===0)return w<<8>>>0
return(w<<8>>>0)+C.d.lp(x<<8>>>0,w)},
aLz(d,e,f){var x,w,v,u,t,s,r=this
r.CW=!1
if(r.f===0){if(f-e<=8)r.CW=!0
x=r.cx
if(x!=null){r.axf(x)
r.a_S()
r.It()
return}w=r.a
C.Y.cp(w,0,256,0)
for(v=w.$flags|0,u=e;u<f;++u){t=d[u]
s=w[t]
v&2&&A.h(w)
w[t]=s+1}r.e=r.Xg(w,8,!1)
w=r.b
C.Y.cp(w,0,36,1)
w.$flags&2&&A.h(w)
w[0]=4
w[1]=2
r.f=B.aQA(w)
C.Y.cp(r.c,0,53,1)
r.r=53
w=r.d
C.Y.cp(w,0,32,1)
for(v=w.$flags|0,u=0;u<11;++u){t=E.Up[u]
v&2&&A.h(w)
w[u]=t}r.w=B.aQA(w)}else{r.e=r.Dq(r.a,12)
r.f=r.Dq(r.b,11)
r.r=r.Dq(r.c,11)
r.w=r.Dq(r.d,11)}r.a_S()
r.It()},
axf(d){var x,w,v,u,t,s,r,q=this
q.CW=!1
q.e=0
for(x=q.a,w=x.$flags|0,v=d.b,u=0,t=0;u<256;++u){s=u>d.r?0:v[u]
r=s!==0?C.d.b1(1,11-s):1
w&2&&A.h(x)
x[u]=r
t+=r
q.e=t}q.f=B.aQz(q.b,q.cy,36)
q.r=B.aQz(q.c,q.dx,53)
q.w=B.aQz(q.d,q.db,32)},
a_S(){var x,w,v,u,t,s=this
for(x=s.x,w=s.a,v=x.$flags|0,u=0;u<256;++u){t=s.iC(w[u])
v&2&&A.h(x)
x[u]=t}for(x=s.y,w=s.b,v=x.$flags|0,u=0;u<36;++u){t=s.iC(w[u])
v&2&&A.h(x)
x[u]=t}for(x=s.z,w=s.c,v=x.$flags|0,u=0;u<53;++u){t=s.iC(w[u])
v&2&&A.h(x)
x[u]=t}for(x=s.Q,w=s.d,v=x.$flags|0,u=0;u<32;++u){t=s.iC(w[u])
v&2&&A.h(x)
x[u]=t}},
It(){var x=this
x.as=x.iC(x.e)
x.at=x.iC(x.f)
x.ax=x.iC(x.r)
x.ay=x.iC(x.w)},
Xg(d,e,f){var x,w,v,u,t,s
for(x=d.length,w=d.$flags|0,v=0,u=0;u<x;++u){if(f)t=1
else t=d[u]>0?1:0
s=t+C.d.lp(d[u],e)
w&2&&A.h(d)
d[u]=s
v+=s}return v},
Dq(d,e){var x=B.aQA(d),w=C.d.ko(x,e)
if(w<=1)return x
return this.Xg(d,C.d.ge2(w)-1,!0)},
QL(d,e,f){var x,w,v,u,t
if(f===0)return 0
if(this.CW)return f*6*256
x=this.as
w=x*f
v=x-256
for(x=this.x,u=0;u<f;++u){t=x[d[e+u]]
w-=t>v?v:t}return w},
lP(d){var x,w=this
if(w.CW)return w.iC(d)
if(d===131072)return 256+w.lP(131071)
x=B.b1a(d)
return($.a7c()[x]<<8>>>0)+w.at-w.y[x]},
a8a(d,e){var x,w,v=this,u=C.d.ge2(d)-1,t=e-3
if(v.CW)return v.iC(t)+(16+u<<8>>>0)
x=(u<<8>>>0)+(v.ay-v.Q[u])
if(v.ch<2&&u>=20)x+=(u-19)*2*256
w=B.aSi(t)
return x+(($.Oj()[w]<<8>>>0)+(v.ax-v.z[w]))+51},
a89(d){var x,w=this,v=C.d.ge2(d)-1
if(w.CW)return 16+v<<8>>>0
x=(v<<8>>>0)+(w.ay-w.Q[v])
return(w.ch<2&&v>=20?x+(v-19)*2*256:x)+51},
a88(d){var x,w=this,v=d-3
if(w.CW)return w.iC(v)
x=B.aSi(v)
return($.Oj()[x]<<8>>>0)+(w.ax-w.z[x])},
aL_(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o,n,m=this
for(x=m.a,w=x.$flags|0,v=m.x,u=v.$flags|0,t=0;t<f;++t){s=d[e+t]
r=x[s]+2
w&2&&A.h(x)
x[s]=r
q=m.iC(r)
u&2&&A.h(v)
v[s]=q}m.e=m.e+f*2
p=B.b1a(f)
x=m.y
w=m.b
v=w[p]+1
w.$flags&2&&A.h(w)
w[p]=v
v=m.iC(v)
x.$flags&2&&A.h(x)
x[p]=v;++m.f
o=C.d.ge2(g)-1
v=m.Q
x=m.d
w=x[o]+1
x.$flags&2&&A.h(x)
x[o]=w
w=m.iC(w)
v.$flags&2&&A.h(v)
v[o]=w;++m.w
n=B.aSi(h-3)
w=m.z
v=m.c
x=v[n]+1
v.$flags&2&&A.h(v)
v[n]=x
x=m.iC(x)
w.$flags&2&&A.h(w)
w[n]=x;++m.r}}
B.axh.prototype={
aEx(d,e,f,g){var x,w,v,u=this
u.b=0
x=e.r
if(x<=4)return 0
u.c=d
u.d=e
u.e=f
u.f=g
u.MY(0,x)
w=u.a
v=u.b
w.$flags&2&&A.h(w)
w[v]=x
return v},
MY(d,e){var x,w,v,u,t=this
if(e-d<300||t.b>=196)return
x=C.d.aX(d+e,2)
w=t.KD(d,e)
if(t.KD(d,x)+t.KD(x,e)<w){t.MY(d,x)
v=t.a
u=t.b++
v.$flags&2&&A.h(v)
v[u]=x
t.MY(x,e)}},
KD(d,e){var x,w,v,u=this,t=u.d
t===$&&A.a()
x=t.Gr(0,d)
t=u.d
w=e===t.r?t.e:x+t.Gr(d,e)
t=u.e
t===$&&A.a()
v=u.c
v===$&&A.a()
v=t.PH(v,u.d.a,x,w)
t=u.f
t===$&&A.a()
return v+t.PH(u.c,u.d,d,e)+3}}
B.Xl.prototype={
k(d){return"ZstdSequencesEncoderException: "+this.a}}
B.axi.prototype={
je(d,e,f,g,h,i){var x,w,v,u=this
if(g>0){x=u.e
C.n.bb(u.a,x,x+g,e,f)
u.e+=g}x=u.r
w=x<<2>>>0
v=u.f
v.$flags&2&&A.h(v)
v[w]=g
v[w+1]=i
v[w+2]=h
u.r=x+1},
Gr(d,e){var x,w,v,u
for(x=d*4,w=e*4,v=this.f,u=0;x<w;x+=4)u+=v[x]
return u},
aIQ(d,e){var x,w,v,u
for(x=d*4,w=e*4,v=this.f,u=0;x<w;x+=4)u+=v[x+1]+3
return u},
vp(d,e,f){var x,w=f-e
if(w>0){x=this.e
C.n.bb(this.a,x,x+w,d,e)
this.e+=w}}}
B.Mg.prototype={
lA(){var x,w=this
if(w.r){x=w.a
w.a=w.b
w.b=x}w.c=w.d
w.e=w.f}}
B.axk.prototype={
aF4(d,e,f,g,h){var x,w,v,u,t,s,r=this,q=h-g
r.Z8()
if(q<128){x=e+1
d.$flags&2&&A.h(d)
d[e]=q}else{x=e+1
w=d.$flags|0
v=x+1
if(q<32512){u=C.d.af(q,8)
w&2&&A.h(d)
d[e]=u+128
d[x]=q&255
x=v}else{w&2&&A.h(d)
d[e]=255
w=q-32512
d[x]=w&255
x=v+1
d[v]=C.d.af(w,8)}}if(q===0)return x-e
r.WA(f,g,h)
v=x+1
w=r.WU(d,v,f,q,h)
u=r.as
t=r.at
s=r.ax
d.$flags&2&&A.h(d)
d[x]=(u<<6|t<<4|s<<2)>>>0
return r.aAr(d,v+w,f,g,h)-e},
PH(d,e,f,g){var x=this,w=g-f,v=w>=128?1:0,u=w>=32512?1:0,t=2+v+u
if(w===0)return t
x.Z8()
x.WA(e,f,g)
return t+x.WU(d,0,e,w,g)+B.aQB(x.as,x.a,35,x.x,$.aO5(),6,$.a7c(),w)+B.aQB(x.at,x.b,31,x.y,$.aO7(),5,null,w)+B.aQB(x.ax,x.c,52,x.z,$.aO6(),6,$.Oj(),w)},
Z8(){var x,w,v,u
for(x=[this.x,this.y,this.z],w=x.length,v=0;v<w;++v){u=x[v]
u.r=!1
u.d=u.c
u.f=u.e}},
WA(a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this.a
C.Y.cp(d,0,64,0)
x=this.b
C.Y.cp(x,0,32,0)
w=this.c
C.Y.cp(w,0,64,0)
v=$.aTr()
u=$.aTs()
t=$.a7c()
s=$.Oj()
r=a0.f
q=a2*4
for(p=a1*4,o=r.$flags|0,n=d.$flags|0,m=x.$flags|0,l=w.$flags|0;p<q;p+=4){k=r[p]
j=k<64?v[k]:B.Bp(k)+19
i=r[p+1]
h=i<128?u[i]:B.Bp(i)+36
g=B.Bp(r[p+2])
f=t[j]
e=s[h]
o&2&&A.h(r)
r[p+3]=(j|h<<6|g<<12|f<<18|e<<23)>>>0
e=j&63
f=d[e]
n&2&&A.h(d)
d[e]=f+1
f=g&31
e=x[f]
m&2&&A.h(x)
x[f]=e+1
e=h&63
f=w[e]
l&2&&A.h(w)
w[e]=f+1}},
WU(d,e,f,g,h){var x,w=this,v=f.f[(h-1<<2>>>0)+3],u=w.NS(d,e,w.a,g,35,9,$.aO5(),6,w.x,v&63),t=e+u.b,s=w.NS(d,t,w.b,g,31,8,$.aO7(),5,w.y,C.d.af(v,12)&63)
t+=s.b
x=w.NS(d,t,w.c,g,52,9,$.aO6(),6,w.z,C.d.af(v,6)&63)
w.as=u.a
w.at=s.a
w.ax=x.a
return t+x.b-e},
NS(d,e,f,g,a0,a1,a2,a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=1099511627776
a4.f=a4.d=a4.r=!1
for(x=0,w=0,v=0,u=0;u<=a0;++u){t=f[u]
if(t===0)continue
if(t>w){w=t
x=u}v=u}s=a2.length-1
r=v<=s
if(w===g){if(r&&g<=2)return i.Nb(a2,s,a3,a4)
d.$flags&2&&A.h(d)
d[e]=x
i.aiX(a4.b,x)
a4.r=!0
return E.ZL}q=i.Q
if(q<3){if(r&&a4.e&&g<1000){a4.f=a4.d=!0
return E.CK}p=C.d.af(C.d.bc(1,a3)*(9-q),3)
if(r)q=g<p||w<C.d.n6(g,a3-1)
else q=!1
if(q)return i.Nb(a2,s,a3,a4)
o=B.aSk(a1,g,v)
i.WT(f,g,v,o,a5)
q=i.d
n=B.aNG(d,e,q,v,o)
a4.b.uO(q,v,o,i.e,i.f,i.r)
a4.d=a4.r=!0
return new A.qw(2,n)}o=B.aSk(a1,g,v)
m=r?B.aYv(a2,a3,f,v):h
l=a4.c?B.aYu(a4.a,f,v):-1
k=l<0?h:C.d.af(l,8)
q=i.d
B.aSj(q,f,g,v,o,g>=2048)
j=(B.aNG(i.w,0,q,v,o)<<3>>>0)+B.bcL(f,v,g)
if(r&&m<=k&&m<=j)return i.Nb(a2,s,a3,a4)
if(k<=j){a4.d=!0
a4.f=a4.e
return E.CK}i.WT(f,g,v,o,a5)
n=B.aNG(d,e,q,v,o)
a4.b.uO(q,v,o,i.e,i.f,i.r)
a4.d=a4.r=!0
return new A.qw(2,n)},
WT(d,e,f,g,h){var x,w,v=d[h]
if(v>1){d.$flags&2&&A.h(d)
d[h]=v-1
x=e-1}else x=e
w=B.aSj(this.d,d,x,f,g,x>=2048)
d.$flags&2&&A.h(d)
d[h]=v
if(!w)throw A.f(new B.Xl("One code takes every sequence",null,null))},
Nb(d,e,f,g){g.b.uO(d,e,f,this.e,this.f,this.r)
g.r=!0
return E.ZK},
QM(d){var x,w=this
if(!d.e)return
x=d.x
w.LP(w.x,d,0,x[0])
w.LP(w.y,d,1,31)
w.LP(w.z,d,2,x[2])},
LP(d,e,f,g){d.a.uO(e.w[f],g,e.y[f],this.e,this.f,this.r)
d.e=d.c=!0},
lA(){this.x.lA()
this.y.lA()
this.z.lA()},
aiX(d,e){var x,w,v,u=this
for(x=u.d,w=x.$flags|0,v=0;v<=e;++v){w&2&&A.h(x)
x[v]=0}w&2&&A.h(x)
x[e]=1
d.uO(x,e,0,u.e,u.f,u.r)},
aAr(d,e,f,g,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=new B.IR(A.f0(d),e),i=this.x,h=i.r?i.b:i.a
i=this.y
x=i.r?i.b:i.a
i=this.z
w=i.r?i.b:i.a
v=f.f
u=(a0-1)*4
t=v[u+3]
s=w.rQ(C.d.af(t,6)&63)
i=C.d.af(t,12)&63
r=x.rQ(i)
q=h.rQ(t&63)
j.d6(0,v[u],C.d.af(t,18)&31)
j.d6(0,v[u+1],C.d.af(t,23)&31)
j.dY()
j.d6(0,v[u+2],i)
j.dY()
p=g*4
for(e=u-4;e>=p;e-=4){o=v[e+3]
n=C.d.af(o,12)&63
m=C.d.af(o,18)&31
l=C.d.af(o,23)&31
k=n+l+m
r=x.mB(j,r,n)
s=w.mB(j,s,C.d.af(o,6)&63)
q=h.mB(j,q,o&63)
if(k>=31)j.dY()
j.d6(0,v[e],m)
j.d6(0,v[e+1],l)
if(k>56)j.dY()
j.d6(0,v[e+2],n)
j.dY()}j.d6(0,s,w.c)
j.dY()
j.d6(0,r,x.c)
j.dY()
j.d6(0,q,h.c)
j.dY()
return j.ap()}}
B.Xg.prototype={
Xc(d,e,f,g){var x
this.c=C.d.ef(d,g)
x=C.d.au(d,g)*2097152+e
this.d=C.d.ef(x,g)
this.e=C.d.ef(C.d.au(x,g)*2097152+f,g)},
ZZ(d){var x=this,w=2097152,v=d*x.e,u=d*x.d+C.d.aX(v,w)
x.w=C.d.au(v,w)
x.r=C.d.au(u,w)
x.f=d*x.c+C.d.aX(u,w)}}
B.Xc.prototype={
aF7(d,e,f,g){var x,w,v,u,t,s,r,q
try{v=D.awm()
u=new Uint32Array(3)
t=B.aYm()
s=d.gv(d)
r=g==null?this.a:g
new B.ax_(v,u,t).aF9(d,s,e,!1,this.b,r)}catch(q){x=A.V(q)
w=A.aj(q)
v=x
if(D.a6Q(v)&&!(v instanceof D.hh))v=new D.hh("zstd: "+A.k(v),null,null)
A.mI(v,w)}},
a5R(d,e,f){return this.aF7(d,e,!1,f)}}
B.a9G.prototype={
gaBv(){return this.e-this.d},
dz(d,e){this.d+=e
this.w+=e},
D(d,e){var x=e.length
A.dR(0,x,x,null,null)
x=A.da(e,0,x)
this.W0(x)
return null},
ey(d,e,f,g){var x
A.dR(e,f,d.length,null,null)
x=A.da(d,e,f)
this.W0(x)},
W0(d){var x,w,v=this
if(v.f)throw A.f(A.aA("Cannot add to a closed sink"))
x=v.r
if(x!=null)throw A.f(x)
w=d.length
if(w===0)return
if(v.d===v.e){v.b=d
v.d=0
v.e=w
try{v.Cp(v.gwx())}finally{v.asl()}return}v.ajZ(d)
v.Cp(v.gwx())},
ap(){var x,w=this
if(w.f)return
w.f=!0
x=w.r
if(x!=null)throw A.f(x)
w.Cp(w.gwx())
w.Cp(w.gPR())
w.a.a.dY()},
Cp(d){var x,w,v,u=this
try{d.$0()}catch(w){x=A.V(w)
v=u.r
if(v==null){v=x
v=u.r=D.a6Q(v)&&!(v instanceof D.hh)?new D.hh(A.k(v),null,null):v}u.b=u.c=new Uint8Array(0)
u.e=u.d=0
throw A.f(v)}},
ajZ(d){var x,w,v,u,t,s=this,r=s.e,q=s.d,p=r-q
if(q<p){x=s.b
w=s.c
x=x===w&&r+d.length<=w.length}else x=!1
if(x){q=d.length
C.n.cz(s.c,r,r+q,d)
s.e+=q
return}r=d.length
v=p+r
x=s.c
u=x.length
if(v>u||p>u>>>1){if(u===0)u=65536
if(p>u>>>1)u=u<<1>>>0
while(u<v)u=u<<1>>>0
t=new Uint8Array(u)
C.n.bb(t,0,p,s.b,q)
s.c=t}else C.n.bb(x,0,p,s.b,q)
q=s.c
s.b=q
s.d=0
s.e=p
C.n.cz(q,p,v,d)
s.e+=r},
asl(){var x=this,w=x.e-x.d,v=x.c,u=v.length
if(w>u){if(u===0)u=65536
while(u<w)u=u<<1>>>0
v=x.c=new Uint8Array(u)}if(w>0)C.n.bb(v,0,w,x.b,x.d)
x.b=x.c
x.d=0
x.e=w}}
var z=a.updateTypes(["~()"])
B.a8x.prototype={
$1(d){var x,w,v=this.c,u=v.cx
u===$&&A.a()
x=u[this.a.a+d]
u=this.b
w=u.c
v=v.go
v===$&&A.a()
v=v[x]
u.c=w+v[0]
u.b=u.b+v[1]
u.a=u.a+v[2]},
$S:19}
B.a8y.prototype={
$1(d){var x,w=this.c,v=w.fy
v===$&&A.a()
v=v[this.a.a]
w=w.cx
w===$&&A.a()
w=w[this.b.a+d]
x=v[w]
v.$flags&2&&A.h(v)
v[w]=x+1},
$S:19}
B.a8w.prototype={
$1(d){var x,w=this,v=w.c,u=v.cx
u===$&&A.a()
x=u[w.b.a+d]
w.a.a=x
v=v.c
v===$&&A.a()
v.fH(w.d[x],w.e[x])},
$S:19}
B.a8n.prototype={
$1(d){var x,w,v,u,t,s,r=this.a,q=r[d]
for(x=this.b,w=r.$flags|0,v=d;u=x[q],t=C.d.af(v,1),s=r[t],u<x[s];v=t){w&2&&A.h(r)
r[v]=s}w&2&&A.h(r)
r[v]=q},
$S:19}
B.a8l.prototype={
$1(d){var x,w,v,u,t,s,r,q=this.b,p=q[d]
for(x=q.$flags|0,w=this.c,v=this.a.a,u=d;;u=t){t=u<<1>>>0
if(t>v)break
if(t<v&&w[q[t+1]]<w[q[t]])++t
s=w[p]
r=q[t]
if(s<w[r])break
x&2&&A.h(q)
q[u]=r}x&2&&A.h(q)
q[u]=p},
$S:19}
B.a8o.prototype={
$1(d){return(d&4294967040)>>>0},
$S:31}
B.a8k.prototype={
$1(d){return d&255},
$S:31}
B.a8m.prototype={
$2(d,e){return d>e?d:e},
$S:90}
B.a8j.prototype={
$2(d,e){var x=this.a,w=this.c
return(x.$1(d)+x.$1(e)|1+this.b.$2(w.$1(d),w.$1(e)))>>>0},
$S:90}
B.a8g.prototype={
$1(d){var x=this.a,w=C.d.af(d,5),v=(x[w]|1<<(d&31))>>>0
x.$flags&2&&A.h(x)
x[w]=v
return v},
$S:31}
B.a8e.prototype={
$1(d){var x=this.a,w=d>>>5,v=(x[w]&~(1<<(d&31)))>>>0
x.$flags&2&&A.h(x)
x[w]=v
return v},
$S:31}
B.a8f.prototype={
$1(d){return(this.a[C.d.af(d,5)]&1<<(d&31))>>>0!==0},
$S:43}
B.a8i.prototype={
$1(d){return this.a[C.d.af(d,5)]},
$S:31}
B.a8h.prototype={
$1(d){return(d&31)!==0},
$S:43}
B.a8c.prototype={
$2(d,e){var x=this.b,w=this.a,v=w.a
x.$flags&2&&A.h(x)
x[v]=d
x=this.c
x.$flags&2&&A.h(x)
x[v]=e
w.a=v+1},
$S:186}
B.a8b.prototype={
$2(d,e){return d<e?d:e},
$S:90}
B.a8d.prototype={
$3(d,e,f){var x,w,v,u
for(x=this.a,w=x.$flags|0;f>0;){v=x[d]
u=x[e]
w&2&&A.h(x)
x[d]=u
x[e]=v;++d;++e;--f}},
$S:80}
B.a8v.prototype={
$1(d){var x=this.a.ay
x===$&&A.a()
return x[d+1<<8>>>0]-x[d<<8>>>0]},
$S:31}
B.a8t.prototype={
$3(d,e,f){var x=this,w=x.b,v=x.a,u=v.a
w.$flags&2&&A.h(w)
w[u]=d
w=x.c
w.$flags&2&&A.h(w)
w[u]=e
w=x.d
w.$flags&2&&A.h(w)
w[u]=f
v.a=u+1},
$S:80}
B.a8p.prototype={
$3(d,e,f){var x
if(d>e){x=e
e=d
d=x}if(e>f)e=d>f?d:f
return e},
$S:678}
B.a8u.prototype={
$3(d,e,f){var x,w,v,u
for(x=this.a,w=x.$flags|0;f>0;){v=x[d]
u=x[e]
w&2&&A.h(x)
x[d]=u
x[e]=v;++d;++e;--f}},
$S:80}
B.a8q.prototype={
$2(d,e){return d<e?d:e},
$S:90}
B.a8r.prototype={
$1(d){return this.a[d]-this.b[d]},
$S:31}
B.a8s.prototype={
$2(d,e){var x=this.a,w=x[d],v=x[e]
x.$flags&2&&A.h(x)
x[d]=v
x[e]=w
x=this.b
w=x[d]
v=x[e]
x.$flags&2&&A.h(x)
x[d]=v
x[e]=w
x=this.c
w=x[d]
v=x[e]
x.$flags&2&&A.h(x)
x[d]=v
x[e]=w},
$S:186}
B.awx.prototype={
$0(){var x=this.a
x.x=x.w=null},
$S:0}
B.aww.prototype={
$1(d){return d>127},
$S:43};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.OM.prototype,"gwx","lb",0)
x(w,"gPR","rI",0)
x(w=B.X7.prototype,"gwx","lb",0)
x(w,"gPR","rI",0)
x(w=B.Xb.prototype,"gwx","lb",0)
x(w,"gPR","rI",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.L,[B.a9e,B.a8a,B.a1O,B.X6,B.a5i,B.azj,B.a5k,B.aKX,B.awv,B.awy,B.awq,B.IN,B.aaY,B.jI,B.aD3,B.aIB,B.IR,B.awU,B.awV,B.ax_,B.ax1,B.ax4,B.ax8,B.axf,B.ax7,B.ax9,B.axb,B.axc,B.axg,B.axh,B.axi,B.Mg,B.axk,B.Xg,B.Xc])
w(B.a9G,A.Pa)
x(B.a9G,[B.OM,B.X7,B.Xb])
x(A.fX,[B.a8x,B.a8y,B.a8w,B.a8n,B.a8l,B.a8o,B.a8k,B.a8g,B.a8e,B.a8f,B.a8i,B.a8h,B.a8d,B.a8v,B.a8t,B.a8p,B.a8u,B.a8r,B.aww])
x(A.ov,[B.a8m,B.a8j,B.a8c,B.a8b,B.a8q,B.a8s])
x(A.qe,[B.awg,B.zO])
w(B.awx,A.k_)
w(B.azi,D.Ea)
w(B.Xu,D.hs)
w(B.aKW,B.awq)
x(D.hh,[B.Xe,B.Xh,B.Xl])})()
A.qE(b.typeUniverse,JSON.parse('{"Xu":{"hs":[]},"Xe":{"cm":[],"aW":[]},"Xh":{"cm":[],"aW":[]},"Xl":{"cm":[],"aW":[]}}'))
var y={v:A.a2("Ed"),p:A.a2("x<hs>"),n:A.a2("x<a1O>"),j:A.a2("x<a5i>"),E:A.a2("x<a5k>"),r:A.a2("x<l>"),C:A.a2("q0"),o:A.a2("cv"),i:A.a2("X8")};(function constants(){var x=a.makeConstList
E.q2=new B.aKW()
E.Ow=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],y.r)
E.Ox=x([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,16,17,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24],y.r)
E.OD=x([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],y.r)
E.OO=x([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],y.r)
E.P8=x([43,11,5,1],y.r)
E.Qf=x([8,9,10,10],y.r)
E.Qj=x([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],y.r)
E.Qt=x([0,473195,504333,520860,55e4,7e5,75e4,83e4],y.r)
E.Qz=x([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],y.r)
E.R_=x([0,0,0,0,0,0,0,0],y.r)
E.R0=x([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],y.r)
E.nc=x([1,2,4,8,16,32,64,128,256,512,1024,2048,4096,8192,16384,32768,65536,131072,262144,524288,1048576,2097152,4194304,8388608,16777216,33554432,67108864,134217728,268435456,536870912,1073741824,2147483648,4294967296],y.r)
E.Rm=x([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],y.r)
E.Rn=x([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],y.r)
E.Ro=x([0,1,2,2,3,4],y.r)
E.Ry=x([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,32,33,33,34,34,35,35,36,36,36,36,37,37,37,37,38,38,38,38,38,38,38,38,39,39,39,39,39,39,39,39,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42],y.r)
E.RM=x([0,1,2,3,3,4,5,5,5],y.r)
E.Sp=x([0,0,0,1,2,2,0,2,3],y.r)
E.tw=x([1,4,13,40,121,364,1093,3280,9841,29524,88573,265720,797161,2391484],y.r)
E.SI=x([0,2048,1792,1642,1536,1453,1386,1329,1280,1236,1197,1162,1130,1100,1073,1047,1024,1001,980,960,941,923,906,889,874,859,844,830,817,804,791,779,768,756,745,734,724,714,704,694,685,676,667,658,650,642,633,626,618,610,603,595,588,581,574,567,561,554,548,542,535,529,523,517,512,506,500,495,489,484,478,473,468,463,458,453,448,443,438,434,429,424,420,415,411,407,402,398,394,390,386,382,377,373,370,366,362,358,354,350,347,343,339,336,332,329,325,322,318,315,311,308,305,302,298,295,292,289,286,282,279,276,273,270,267,264,261,258,256,253,250,247,244,241,239,236,233,230,228,225,222,220,217,215,212,209,207,204,202,199,197,194,192,190,187,185,182,180,178,175,173,171,168,166,164,162,159,157,155,153,151,149,146,144,142,140,138,136,134,132,130,128,126,123,121,119,117,115,114,112,110,108,106,104,102,100,98,96,94,93,91,89,87,85,83,82,80,78,76,74,73,71,69,67,66,64,62,61,59,57,55,54,52,50,49,47,46,44,42,41,39,37,36,34,33,31,30,28,26,25,23,22,20,19,17,16,14,13,11,10,8,7,5,4,2,1],y.r)
E.ST=x([0,0,0,0,0,3137339392,3214606336,3215287040,3081069667],y.r)
E.ty=x([4122539820,1601664860,2224250662,1803207698,3058150825,3396537548,2959457099,290435550,878202494,2352652240,1318576508,1793223429,973330243,3164186116,3469542436,583271503,1994290885,2233738654,2625972470,1538124490,2253797126,3792270633,688015199,2742409353,2947754647,967175142,3458667738,948168249,35565442,388163230,228194,2250290728,77237573,1569245941,2237060881,3868557632,83340916,4234173471,2191461428,1757231648,1342032005,3324319646,2222185988,2319298331,1358989346,2958444210,1775721746,3000093791,2359118361,361845948,3284930804,2881306627,3496860700,3971576721,3192448743,3984601134,880925489,3470800199,2898523772,3668038160,1707833117,2357171916,2394059127,89596893,3347682573,1154323646,2471488220,922792235,1581801233,3988648322,506341958,4251219578,694798961,3626957436,2638670227,1589361198,3763779198,98992683,2497134421,1939669920,3446673597,3063634435,1163852284,3617293044,2258416970,2269757793,953263354,1636160037,3027572335,2495343035,2752787784,1913215473,2062370688,3127584442,3503171140,970990354,2218159476,1618531592,2832111420,1928140734,566436770,2588084993,2573391383,3819929838,2869750045,2626484059,1393463014,3516550588,787909644,4114570610,3225053206,1084773638,1231965855,2620459367,2019034226,3046839456,657990850,993559927,1723830842,3562845523,1202592346,613595782,904070230,2653066841,1197807658,1183255407,1824175653,3909719058,3719076398,1501897409,1903298670,1717970162,3746563018,1346074679,2294333915,2018917641,1490360421,2902206621,393638318,3327272177,4219066530,1105815511,736223489,3403261082,1713727535,1848186987,966087493,2059431504,56491956,3258628980,1117631065,525642462,3307733672,58527753,1791698744,520824307,4099810641,3998188091,2332992217,2508243703,1005408668,3165970913,267670146,1035665674,2638409057,1329451623,1536365504,1649919355,2702489600,2338198594,3254661404,297876811,1726510654,2739688808,2342005489,3261263965,4001920762,2859858871,2321720528,3513957162,3242038435,3074726551,1841019549,3244098428,3347451935,496165105,3615916457,127973275,4128943913,1657383865,754783996,3553327833,2257345383,1147292961,635850889,2624904663,3120835316,2814604387,1320265017,1180319434,3188317168,990238154,2001623606,726954682,1201742354,701596621,1347095713,2398462687,3757825981,3796201145,1187851055,3202565684,4071553278,2174589123,897536630,3562642785,614811704,2042909667,142616200,2442310841,685413991,394451948,1324579904,1485740714,2285353222,1371316147,3244619585,3555780054,3155384842,1883992250,110942312,4150405850,3157768841,3770269867,1203849729,842355446,1325431115,2901317819,1896341117,1668966869,2293201211,3069322590,4089857643,2274997656,3263743510,2860464985,2177524687,1123853309,2295880398,916612939,218459091,2032372199,3848026476,1318966061,3204141125,1910948006,2527801873,1586620620,3213544216,3733928145,1725621640,23537158,2201706519,2267224059,3095140082,3519621220,3681970804,3851118236,2305138565,3323205566,3369774469,1611786764,1990505829,3070131886,2758398085,4129518354,2867869270,2208557420,1304130671,2217015224,104363354,4108627137,1031276533,3185984646,398355855,1539012153,151253197,1155282396,1740010218,4260436332,2792816531,3981214449,1377636356,3305455005,934976208,2630652418,2229620009,2058156881,168512375,1779708997,136369265,3792385166,410269756,3091023580,2548952775,2716852508,3006326027,467419818,500767061,3463503922,2769604024,2401843669,663823167,3641555411,2070350412,3306125979,2009103658,96919461,3816262502,1188079354,3013381850,1203070793,2470368328,2916871976,2944690934,2877098996,240841224,3949358665,1583751927,892652906,696102602,1122982766,2251140851,3545577894,3867615817,2408455849,2551993097,1036047730,4194939071,3213294581,816965985,1713479445,1894241382,3183803267,1516663662,905095401,3453704658,3082926831,3603419719,3530394006,3930995178,3369999267,1402768305,2678304754,167317068,1607796952,2739820886,4222563205,774868501,490664821,389452265,3091181249,3092942166,3204539257,2206349330,1732283107,3104804891,3183479149,2087375657,868019301,1991990831,747296149,957318426,1827958056,3286632013,2713901682,3307867152,486167433,3616452484,2751186224,931248610,680237438,1942157022,2822571460,69373494,1281056471,2642034399,228866321,2396847834,610821974,1584818087,3081352097,1280260255,2705553693,2961948930,1034407388,2058665530,3844714956,1968070962,3689369593,1902335042,2822364997,795849060,1069437662,2518551106,3480912247,4088683907,3634295530,3997033679,1248738971,3446163540,741512679,3838763366,1282958895,2571588747,1196189892,634861431,2783808267,13178289,3593910268,566409845,3652244186,1600871887,1619682465,3706925861,1610176268,1664848420,416208110,3241598432,2953098058,1489798064,1565208410,1588864221,2727232210,1658799926,2537147800,3034625060,2246364695,383905985,4188590567,2395181415,123080383,1656385069,4073495987,3422156031,2010659350,2027542480,2100018372,4015344865,3760996852,2373288210,2127362381,2847224630,3409742341,952380427,4099690385,1678283725,4098394211,2162963644,1465820520,972236021,3029248576,3923373343,2399097471,2451897349,2361762324,3132752048,1291745089,815439634,265245359,2774070252,1700946450,1112272011,2061155887,1096951059,2796463155,3096290005,843884440,3532092219,609560740,2588174718,1835577027,2064683966,793361192,1354493027,775785133,1826162467,3790242435,2306580084,833629171,564067787,864710727,990056944,2726037078,3675766673,3235616487,2362768747,1317381554,4205867269,1269186717,1087831683,531226585,2939522539,2910681374,3951889957,2791194200,3150697439,350258560,217534962,2127407915,726507855,638834932],y.r)
E.O7=x([19,12,13,1,6,1,0,19,13,14,1,7,0,0,20,15,16,1,6,0,0,21,16,17,1,5,0,1,21,18,18,1,5,0,1,21,18,19,3,5,64,2,21,18,19,3,5,64,3,21,19,20,4,5,96,3,21,19,20,4,5,128,4,22,20,21,4,5,128,4,22,21,22,5,5,192,4,22,21,22,6,5,256,4,22,22,23,6,5,512,4,22,22,22,4,5,32,5,22,22,23,5,5,32,5,22,23,23,6,5,32,5,22,22,22,5,5,48,6,23,23,22,5,4,64,6,23,23,22,6,3,64,7,23,24,22,7,3,256,8,25,25,23,7,3,256,8,26,26,24,7,3,512,8,27,27,25,9,3,999,8],y.r)
E.SA=x([18,12,13,1,5,1,0,18,13,14,1,6,0,0,18,14,14,1,5,0,1,18,16,16,1,4,0,1,18,16,17,3,5,64,2,18,17,18,5,5,64,2,18,18,19,3,5,64,3,18,18,19,4,4,96,3,18,18,19,4,4,128,4,18,18,19,5,4,128,4,18,18,19,6,4,192,4,18,18,19,5,4,12,5,18,19,19,7,4,12,5,18,18,19,4,4,16,6,18,18,19,4,3,32,6,18,18,19,6,3,128,6,18,19,19,6,3,128,7,18,19,19,8,3,256,7,18,19,19,6,3,128,8,18,19,19,8,3,256,8,18,19,19,10,3,512,8,18,19,19,12,3,512,8,18,19,19,13,3,999,8],y.r)
E.T3=x([17,12,12,1,5,1,0,17,12,13,1,6,0,0,17,13,15,1,5,0,0,17,15,16,2,5,0,1,17,17,17,2,4,0,1,17,16,17,3,4,64,2,17,16,17,3,4,64,3,17,16,17,3,4,96,4,17,16,17,4,4,128,4,17,16,17,5,4,128,4,17,16,17,6,4,192,4,17,17,17,5,4,8,5,17,18,17,7,4,12,5,17,18,17,3,4,12,6,17,18,17,4,3,32,6,17,18,17,6,3,256,6,17,18,17,6,3,128,7,17,18,17,8,3,256,7,17,18,17,10,3,512,7,17,18,17,5,3,256,8,17,18,17,7,3,512,8,17,18,17,9,3,512,8,17,18,17,11,3,999,8],y.r)
E.Uu=x([14,12,13,1,5,1,0,14,14,15,1,5,0,0,14,14,15,1,4,0,0,14,14,15,2,4,0,1,14,14,14,4,4,64,2,14,14,14,3,4,64,3,14,14,14,4,4,64,4,14,14,14,6,4,96,4,14,14,14,8,4,128,4,14,15,14,5,4,8,5,14,15,14,9,4,8,5,14,15,14,3,4,12,6,14,15,14,4,3,24,6,14,15,14,5,3,32,7,14,15,15,6,3,64,7,14,15,15,7,3,256,7,14,15,15,5,3,48,8,14,15,15,6,3,128,8,14,15,15,7,3,256,8,14,15,15,8,3,256,8,14,15,15,8,3,512,8,14,15,15,9,3,512,8,14,15,15,10,3,999,8],y.r)
E.TN=x([E.O7,E.SA,E.T3,E.Uu],A.a2("x<U<l>>"))
E.Up=x([6,2,1,1,2,3,4,4,4,3,2],y.r)
E.UE=x([1,0,16,0,0,0,0,0,0,0,0,0],y.r)
E.ZK=new A.qw(0,0)
E.ZL=new A.qw(1,1)
E.CK=new A.qw(3,0)
E.a9y=new B.awg(2,"crc64")
E.kG=new B.zO(0,"none")
E.a9K=new B.zO(1,"partial")
E.a9L=new B.zO(2,"full")
E.hP=new B.zO(3,"finish")})();(function staticFields(){$.l3=A.bV()})();(function lazyInitializers(){var x=a.lazyFinal
x($,"bkR","b1f",()=>A.b9t(0))
x($,"bod","aSR",()=>A.ln(E.Ow))
x($,"boc","aNS",()=>A.ln(F.tq))
x($,"bob","b35",()=>A.ln(E.OO))
x($,"boa","aSQ",()=>A.ln(F.tG))
x($,"bo7","aSP",()=>A.ln(E.Qz))
x($,"boe","aSS",()=>A.ln(E.R0))
x($,"bo9","b34",()=>A.Fg(E.OD))
x($,"bo8","b33",()=>A.Fg(E.Qj))
x($,"bor","aNU",()=>A.Fg(E.Rm))
x($,"bop","aSU",()=>A.Fg(E.Rn))
x($,"boq","b3c",()=>B.aQZ($.aNU(),$.aSR(),257,286,15))
x($,"boo","b3b",()=>B.aQZ($.aSU(),$.aNS(),0,30,15))
x($,"bon","b3a",()=>B.aQZ(null,$.b35(),0,19,7))
x($,"br3","aTr",()=>A.ln(E.Ox))
x($,"br6","aTs",()=>A.ln(E.Ry))
x($,"bpb","aT_",()=>A.Fg(E.SI))})()};
(a=>{a["QXSfRf2B2F5dx55mSg3FI7uQq1k="]=a.current})($__dart_deferred_initializers__);
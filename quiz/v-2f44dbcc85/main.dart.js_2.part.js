((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,D,E,A={aM_:function aM_(d){this.a=0
this.b=d},a7Y:function a7Y(d){this.a=0
this.b=d},
b5y(d,e){var x=new A.ass()
x.aq1(d,e)
return x},
ass:function ass(){this.a=$
this.b=0
this.c=2147483647},
Hr:function Hr(d,e){this.a=d
this.b=e},
asT:function asT(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=!1
_.f=null
_.x=_.w=_.r=0
_.y=h
_.z=null
_.Q=0},
DT:function DT(d,e){this.a=d
this.b=e},
aIG:function aIG(){},
b0L:function b0L(d){this.a=d},
bbD(d,e,f,g,h,i){var x=A.b7B(),w=A.b7B(),v=A.b7B(),u=new Uint16Array(16),t=new Uint32Array(573),s=new Uint8Array(573)
x=new A.an1(d,h,x,w,v,u,t,s)
x.aDm(g,e,f,i)
x.avo(C.mr)
return x},
bbE(d,e,f,g){var x=d[e*2],w=d[f*2]
if(x>=w)x=x===w&&g[e]<=g[f]
else x=!0
return x},
b7B(){return new A.aQc()},
bxd(d,e,f){var x,w,v,u,t,s,r,q=new Uint16Array(16)
for(x=0,w=1;w<=15;++w){x=x+f[w-1]<<1>>>0
q[w]=x}for(v=d.$flags|0,u=0;u<=e;++u){t=u*2
s=d[t+1]
if(s===0)continue
r=q[s]
q[s]=r+1
r=A.bxe(r,s)
v&2&&B.c(d)
d[t]=r}},
bxe(d,e){var x,w=0
do{x=A.jO(d,1)
w=(w|d&1)<<1>>>0
if(--e,e>0){d=x
continue}else break}while(!0)
return A.jO(w,1)},
bgv(d){return d<256?$.b9D()[d]:$.b9D()[256+A.jO(d,7)]},
b7O(d,e,f,g,h){return new A.aYU(d,e,f,g,h)},
jO(d,e){if(d>=0)return D.e.iu(d,e)
else return D.e.iu(d,e)+D.e.bi(2,(~e>>>0)+65536&65535)},
D0:function D0(d,e){this.a=d
this.b=e},
an1:function an1(d,e,f,g,h,i,j,k){var _=this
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
_.a5=_.ak=_.ab=_.a_=_.u=_.aS=_.bk=_.y2=_.y1=_.xr=$},
lo:function lo(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aQc:function aQc(){this.c=this.b=this.a=$},
aYU:function aYU(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
asS:function asS(d,e){var _=this
_.a=d
_.b=null
_.c=e
_.f=!1
_.r=null
_.y=_.x=_.w=0},
aIF:function aIF(){},
a70:function a70(){},
eS(d){return new A.kC(d,null,null)},
b4s(d){return new A.EZ(d,null,null)},
kC:function kC(d,e,f){this.a=d
this.b=e
this.c=f},
EZ:function EZ(d,e,f){this.a=d
this.b=e
this.c=f},
TF:function TF(d,e){this.a=d
this.b=e},
bcM(d,e,f){return new A.Ab(d.b,d.c+e,f,d.a)},
Ab:function Ab(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.e=0
_.a=g},
a91:function a91(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.r=_.f=_.e=0
_.w=!1
_.a=g},
vr(d,e,f,g){var x=new A.Ad(e)
x.a_S(d,e,f,g)
return x},
Ad:function Ad(d){var _=this
_.b=null
_.c=0
_.d=$
_.a=d},
HA:function HA(){},
js(d,e){var x=e==null?32768:e
return new A.IS(new Uint8Array(x),d)},
IS:function IS(d,e){this.b=0
this.c=d
this.a=e},
p_:function p_(){},
bA6(d){var x,w,v,u,t="0123456789abcdef",s=d.length,r=new Uint8Array(s*2)
for(x=0,w=0;x<s;++x){v=d[x]
u=w+1
r[w]=t.charCodeAt(v>>>4&15)
w=u+1
r[u]=t.charCodeAt(v&15)}return B.fs(r,0,null)},
WI:function WI(d){this.a=d},
anb:function anb(){this.a=null},
art:function art(){},
aru:function aru(){},
bxM(d){var x=new Uint32Array(B.b0(B.b([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],y.t))),w=new Uint32Array(64),v=new Uint8Array(64),u=new Uint32Array(16)
return new A.aep(x,w,d,D.kr,J.eR(D.D.gY(v)),v,u,8)},
aYw:function aYw(){},
aYx:function aYx(){},
aep:function aep(d,e,f,g,h,i,j,k){var _=this
_.y=d
_.z=e
_.a=f
_.b=g
_.c=h
_.d=i
_.e=0
_.f=j
_.r=0
_.w=!1
_.x=k},
al3:function al3(d,e){this.a=d
this.b=e},
e2:function e2(d){this.a=-1
this.b=d},
yZ:function yZ(d){this.a=d},
bot(d,e,f,g){var x=new Float32Array(4)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
return new A.z_(x)},
z_:function z_(d){this.a=d},
z0:function z0(d){this.a=d},
z1:function z1(d){this.a=d},
z2:function z2(d){this.a=d},
z3:function z3(d){this.a=d},
z5:function z5(d,e){this.a=d
this.b=e},
z6:function z6(d){this.a=d},
z7:function z7(d,e){this.a=d
this.b=e},
z8:function z8(d){this.a=d},
z9:function z9(d,e){this.a=d
this.b=e},
bbh(d,e,f,g){var x=new A.ut(new Uint8Array(4))
x.apS(d,e,f,g)
return x},
kF:function kF(d){this.a=d},
U5:function U5(d){this.a=d},
ut:function ut(d){this.a=d},
Eh(d,e,f){var x
if(e===f)return d
switch(e.a){case 0:if(d===0)x=0
else{x=C.St.h(0,f)
x.toString}return x
case 1:switch(f.a){case 0:return d===0?0:1
case 1:return d
case 2:return d*5
case 3:return d*85
case 4:return d*21845
case 5:return d*1431655765
case 6:return d*42+D.e.D(B.aS(d),1)
case 7:return d*10922+D.e.D(B.aS(d),1)
case 8:return d*715827882+D.e.D(B.aS(d),1)
case 9:case 10:case 11:return d/3}break
case 2:switch(f.a){case 0:return d===0?0:1
case 1:return D.e.D(B.aS(d),2)
case 2:return d
case 3:return d*17
case 4:return d*4369
case 5:return d*286331153
case 6:return d*8+D.e.D(B.aS(d),1)
case 7:return d*2184+D.e.D(B.aS(d),1)
case 8:return d*143165576+D.e.D(B.aS(d),1)
case 9:case 10:case 11:return d/15}break
case 3:switch(f.a){case 0:return d===0?0:1
case 1:return D.e.D(B.aS(d),6)
case 2:return D.e.D(B.aS(d),4)
case 3:return d
case 4:return d*257
case 5:return d*16843009
case 6:return D.e.D(B.aS(d),1)
case 7:return d*128+D.e.D(B.aS(d),1)
case 8:return d*8421504+D.e.D(B.aS(d),1)
case 9:case 10:case 11:return d/255}break
case 4:switch(f.a){case 0:return d===0?0:1
case 1:return D.e.D(B.aS(d),14)
case 2:return D.e.D(B.aS(d),12)
case 3:return D.e.D(B.aS(d),8)
case 4:return d
case 5:return d*65537
case 6:return D.e.D(B.aS(d),9)
case 7:return D.e.D(B.aS(d),1)
case 8:return d*32768+D.e.D(B.aS(d),1)
case 9:case 10:case 11:return d/65535}break
case 5:switch(f.a){case 0:return d===0?0:1
case 1:return D.e.D(B.aS(d),30)
case 2:return D.e.D(B.aS(d),28)
case 3:return D.e.D(B.aS(d),24)
case 4:return D.e.D(B.aS(d),16)
case 5:return d
case 6:return D.e.D(B.aS(d),25)
case 7:return D.e.D(B.aS(d),17)
case 8:return D.e.D(B.aS(d),1)
case 9:case 10:case 11:return d/4294967295}break
case 6:switch(f.a){case 0:return d<=0?0:1
case 1:return d<=0?0:D.e.D(B.aS(d),5)
case 2:return d<=0?0:D.e.D(B.aS(d),3)
case 3:return d<=0?0:d*2+D.e.D(B.aS(d),6)
case 4:return d<=0?0:d*516+D.e.D(B.aS(d),5)
case 5:return d<=0?0:d*33818640+D.e.D(B.aS(d),3)
case 6:return d
case 7:return d<0?d*256:d*258+D.e.D(B.aS(d),6)
case 8:return d<0?d*16777216:d*16909320+D.e.D(B.aS(d),4)
case 9:case 10:case 11:return d<0?d/128:d/127}break
case 7:switch(f.a){case 0:return d<=0?0:1
case 1:return d<=0?0:D.e.D(B.aS(d),13)
case 2:return d<=0?0:D.e.D(B.aS(d),11)
case 3:return d<=0?0:D.e.D(B.aS(d),7)
case 4:return d<=0?0:d*2+D.e.D(B.aS(d),14)
case 5:return d<=0?0:d*131076+D.e.D(B.aS(d),13)
case 6:return D.e.D(B.aS(d),8)
case 7:return d
case 8:return d<0?d*65536:d*65538+D.e.D(B.aS(d),14)
case 9:case 10:case 11:return d<0?d/32768:d/32767}break
case 8:switch(f.a){case 0:return d<=0?0:1
case 1:return d<=0?0:D.e.D(B.aS(d),29)
case 2:return d<=0?0:D.e.D(B.aS(d),27)
case 3:return d<=0?0:D.e.D(B.aS(d),23)
case 4:return d<=0?0:D.e.D(B.aS(d),15)
case 5:return d<=0?0:d*2+D.e.D(B.aS(d),30)
case 6:return D.e.D(B.aS(d),24)
case 7:return D.e.D(B.aS(d),16)
case 8:return d
case 9:case 10:case 11:return d<0?d/2147483648:d/2147483647}break
case 9:case 10:case 11:switch(f.a){case 0:return d<=0?0:1
case 1:return D.n.A(D.n.aM(d,0,1)*3)
case 2:return D.n.A(D.n.aM(d,0,1)*15)
case 3:return D.n.A(D.n.aM(d,0,1)*255)
case 4:return D.n.A(D.n.aM(d,0,1)*65535)
case 5:return D.n.A(D.n.aM(d,0,1)*4294967295)
case 6:return D.n.A(d<0?D.n.aM(d,-1,1)*128:D.n.aM(d,-1,1)*127)
case 7:return D.n.A(d<0?D.n.aM(d,-1,1)*32768:D.n.aM(d,-1,1)*32767)
case 8:return D.n.A(d<0?D.n.aM(d,-1,1)*2147483648:D.n.aM(d,-1,1)*2147483647)
case 9:case 10:case 11:return d}break}},
ii:function ii(d,e){this.a=d
this.b=e},
H0:function H0(d,e){this.a=d
this.b=e},
Tn:function Tn(d,e){this.a=d
this.b=e},
zF(d){var x,w=new A.n0(B.u(y.N,y.P))
w.aq3(d)
x=d==null?null:d.b
if(x!=null)w.b=new Uint8Array(B.b0(x))
return w},
apn(d){var x=new A.n0(B.u(y.N,y.P))
x.iJ(d)
return x},
n0:function n0(d){this.b=null
this.c=0
this.a=d},
a9L:function a9L(d,e){this.a=d
this.b=e},
a8(d,e,f){return new A.X1(d,e)},
X1:function X1(d,e){this.a=d
this.b=e},
kM:function kM(d){this.a=d},
asH:function asH(d){this.a=d},
bcv(d){var x=new A.iJ(B.u(y.p,y.r),new A.kM(B.u(y.N,y.P)))
x.aRc(d)
return x},
iJ:function iJ(d,e){this.a=d
this.b=e},
asI:function asI(d){this.a=d},
asJ:function asJ(d){this.a=d},
bcC(d,e){var x=new A.vm(new Uint16Array(e))
x.aq8(d,e)
return x},
b5B(d){var x=new Uint32Array(1)
x[0]=d
return new A.lQ(x)},
bcx(d,e){var x=new A.lQ(new Uint32Array(e))
x.aq5(d,e)
return x},
bcy(d,e){var x,w=J.hu(e,y.i)
for(x=0;x<e;++x)w[x]=new A.Bg(d.U(),d.U())
return new A.vi(w)},
bcB(d,e){var x=new A.vl(new Int16Array(e))
x.aq7(d,e)
return x},
bcz(d,e){var x=new A.vj(new Int32Array(e))
x.aq6(d,e)
return x},
bcA(d,e){var x,w,v,u,t=J.hu(e,y.i)
for(x=0;x<e;++x){w=d.U()
v=$.dR()
v.$flags&2&&B.c(v)
v[0]=w
w=$.fS()
u=w[0]
v[0]=d.U()
t[x]=new A.Bg(u,w[0])}return new A.vk(t)},
bcD(d,e){var x=new A.A1(new Float32Array(e))
x.aq9(d,e)
return x},
bcw(d,e){var x=new A.A_(new Float64Array(e))
x.aq4(d,e)
return x},
hT:function hT(d,e){this.a=d
this.b=e},
f8:function f8(){},
oI:function oI(d){this.a=d},
vh:function vh(d){this.a=d},
vm:function vm(d){this.a=d},
lQ:function lQ(d){this.a=d},
vi:function vi(d){this.a=d},
qR:function qR(d){this.a=d},
vl:function vl(d){this.a=d},
vj:function vj(d){this.a=d},
vk:function vk(d){this.a=d},
A1:function A1(d){this.a=d},
A_:function A_(d){this.a=d},
A2:function A2(d){this.a=d},
A0:function A0(d){this.a=d},
hK(d,e,f,g){var x
if(g)x=d<0||e<0
else x=d<1||e<1
if(x)throw B.f(A.ah("Invalid image dimensions "+d+"x"+e))
if(f>0&&e!==0&&d>D.e.bx(f,e))throw B.f(A.ah("Image dimensions "+d+"x"+e+" exceed the maximum of "+f+" pixels"))},
bDB(d){return d<=4?1:D.e.au(d+3,4)},
b8n(d,e,f,g){var x=A.bDB(f),w=!1
if(g>0)if(x>1)if(d>0)if(e>0)if(!(e!==0&&d>D.e.bx(g,e)))w=x!==0&&d*e>D.e.bx(g,x)
else w=!0
if(w)throw B.f(A.ah("Image of "+d+"x"+e+" with "+f+" samples a pixel exceeds the maximum of "+g+" pixels"))},
ny:function ny(d,e){this.a=d
this.b=e
this.c=0},
baU(d){var x,w,v=new A.akb()
if(!A.baV(d))B.U(A.ah("Not a bitmap file."))
d.d+=2
x=d.U()
w=$.dR()
w.$flags&2&&B.c(w)
w[0]=x
x=$.fS()
d.d+=4
w[0]=d.U()
v.b=x[0]
return v},
baV(d){if(d.c-d.d<2)return!1
return A.bI(d,null,0).Z()===19778},
bnP(d,e){var x,w,v,u,t=e==null?A.baU(d):e,s=d.d,r=d.U(),q=d.U(),p=$.dR()
p.$flags&2&&B.c(p)
p[0]=q
q=$.fS()
x=q[0]
p[0]=d.U()
q=q[0]
w=d.Z()
v=d.Z()
u=d.U()
if(u>=14)B.U(A.ah("Unsupported BMP compression type: "+u))
u=C.M7[u]
d.U()
p[0]=d.U()
p[0]=d.U()
p=d.U()
d.U()
s=new A.oi(t,x,q,r,w,v,u,p,s)
s.a_O(d,e)
return s},
hM:function hM(d,e){this.a=d
this.b=e},
akb:function akb(){this.b=$},
oi:function oi(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.z=k
_.ay=_.ax=_.at=_.as=$
_.ch=null
_.fx=_.fr=_.dy=_.dx=_.db=_.cy=_.cx=_.CW=$
_.fy=l},
bnO(d,e){return new A.Tq(d,e==null?268435456:e)},
Tq:function Tq(d,e){var _=this
_.a=$
_.b=null
_.c=d
_.d=e},
aka:function aka(d,e){this.a=d
this.b=e},
ak8:function ak8(d,e){this.a=d
this.b=e},
ak7:function ak7(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ak9:function ak9(d,e,f){this.a=d
this.b=e
this.c=f},
ana:function ana(d,e){var _=this
_.a=$
_.b=null
_.c=d
_.d=e},
Gb:function Gb(){},
amR:function amR(){},
X3:function X3(d){this.c=d},
Yp:function Yp(d,e,f,g){var _=this
_.r=d
_.w=e
_.x=f
_.b=_.a=0
_.c=g},
uP:function uP(d,e){this.a=d
this.b=e},
uO:function uO(d,e){this.a=d
this.b=e},
X4:function X4(){var _=this
_.w=_.r=_.f=_.d=_.c=_.b=_.a=$},
bc4(d,e,f,g){var x,w
switch(d.a){case 1:return new A.at1(f,e)
case 2:return new A.Yr(f,g==null?1:g,e)
case 3:return new A.Yr(f,g==null?16:g,e)
case 4:x=g==null?32:g
w=new A.at_(f,x,e)
w.aqd(e,f,x)
return w
case 5:return new A.at0(f,g==null?16:g,e)
case 6:return new A.Yp(f,g==null?32:g,!1,e)
case 7:return new A.Yp(f,g==null?32:g,!0,e)
default:throw B.f(A.ah("Invalid compression type: "+d.k(0)))}},
lI:function lI(d,e){this.a=d
this.b=e},
apo:function apo(){},
asZ:function asZ(){},
bqj(d,e,f,g){var x,w,v,u,t,s,r,q,p
if(e===0){if(g!==0)throw B.f(A.ah("Incomplete huffman data"))
return}x=d.d
w=d.U()
v=d.U()
d.d+=4
u=d.U()
t=!0
if(w<65537)t=v>=65537
if(t)throw B.f(A.ah("Invalid huffman table size"))
d.d+=4
s=B.b6(65537,0,!1,y.p)
t=B.b([],y.ao)
r=new Uint8Array(16384)
q=new Int32Array(16384)
p=new A.apt(r,q,new Uint8Array(16384),t)
A.bqk(d,e-20,w,v,s)
if(u>8*(e-(d.d-x)))throw B.f(A.ah("Error in header for Huffman-encoded data (invalid number of bits)."))
A.bqg(s,w,v,p)
A.bqi(p,d,u,v,g,f)},
bqi(d,e,a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h="Error in Huffman-encoded data (invalid code).",g=B.b([0,0],y.t),f=e.d+D.e.au(a0+7,8)
for(x=d.d,w=d.a,v=d.b,u=0;e.d<f;){A.b5e(g,e)
while(t=g[1],t>=14){s=D.e.iu(g[0],t-14)&16383
r=w[s]
if(r!==0){g[1]=t-r
u=A.b5f(v[s],a1,g,e,a3,u,a2)}else{for(t=x.length,q=0;p=!1,q<x.length;x.length===t||(0,B.o)(x),++q){o=x[q]
n=o.a
for(;;){m=g[1]
l=m<n
if(!(l&&e.d<f))break
A.b5e(g,e)}if(l)break
m-=n
k=((D.e.iu(g[0],m)&D.e.bi(1,n)-1)>>>0)-o.b
if(k>=0&&k<o.c.length){g[1]=m
j=A.b5f(o.c[k],a1,g,e,a3,u,a2)
u=j
p=!0
break}}if(!p)throw B.f(A.ah(h))}}}i=8-a0&7
g[0]=D.e.D(g[0],i)
g[1]=g[1]-i
while(x=g[1],x>0){s=D.e.bo(g[0],14-x)&16383
r=w[s]
if(r!==0){g[1]=x-r
u=A.b5f(v[s],a1,g,e,a3,u,a2)}else throw B.f(A.ah(h))}if(u!==a2)throw B.f(A.ah("Error in Huffman-encoded data (decoded data are shorter than expected)."))},
b5f(d,e,f,g,h,i,j){var x,w,v,u,t,s="Error in Huffman-encoded data (decoded data are longer than expected)."
if(d===e){if(f[1]<8)A.b5e(f,g)
x=f[1]-8
f[1]=x
w=D.e.iu(f[0],x)&255
if(i+w>j)throw B.f(A.ah(s))
v=h[i-1]
for(x=h.$flags|0;u=w-1,w>0;w=u,i=t){t=i+1
x&2&&B.c(h)
h[i]=v}}else{if(i<j){h.toString
t=i+1
h.$flags&2&&B.c(h)
h[i]=d}else throw B.f(A.ah(s))
i=t}return i},
bqg(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l,k="Error in Huffman-encoded data (invalid code table entry).",j=B.b6(59,null,!1,y.eK)
for(x=g.a,w=x.$flags|0,v=g.b,u=v.$flags|0,t=g.c,s=t.$flags|0,r=y.t;e<=f;++e){q=d[e]
p=q>>>6
o=q&63
if(D.e.fH(p,o)!==0)throw B.f(A.ah(k))
if(o>14){n=D.e.dm(p,o-14)
if(x[n]!==0)throw B.f(A.ah(k))
s&2&&B.c(t)
t[n]=1
q=j[o]
if(q==null){q=new A.zH(o,p,B.b([],r))
j[o]=q}q.c.push(e)}else if(o!==0){q=14-o
m=D.e.bo(p,q)
for(l=D.e.bo(1,q);l>0;--l,++m){if(x[m]!==0||t[m]!==0)throw B.f(A.ah(k))
w&2&&B.c(x)
x[m]=o
u&2&&B.c(v)
v[m]=e}}}D.l.I(g.d,new B.dj(j,y.da))},
bqk(d,e,f,g,h){var x,w,v,u,t,s,r="Error in Huffman-encoded data (unexpected end of code table data).",q="Error in Huffman-encoded data (code table is longer than expected).",p=d.d,o=B.b([0,0],y.t)
for(x=g+1,w=f;w<=g;++w){if(d.d-p>e)throw B.f(A.ah(r))
v=A.bc5(6,o,d)
h[w]=v
if(v===63){if(d.d-p>e)throw B.f(A.ah(r))
u=A.bc5(8,o,d)+6
if(w+u>x)throw B.f(A.ah(q))
for(;t=u-1,u!==0;u=t,w=s){s=w+1
h[w]=0}--w}else if(v>=59){u=v-59+2
if(w+u>x)throw B.f(A.ah(q))
for(;t=u-1,u!==0;u=t,w=s){s=w+1
h[w]=0}--w}}A.bqh(h,f,g)},
bqh(d,e,f){var x,w,v,u,t,s=B.b6(59,0,!1,y.p)
for(x=e;x<=f;++x){w=d[x]
s[w]=s[w]+1}for(v=0,x=58;x>0;--x,v=u){u=v+s[x]>>>1
s[x]=v}for(x=e;x<=f;++x){t=d[x]
if(t>0){w=s[t]
s[t]=w+1
d[x]=(t|w<<6)>>>0}}},
b5e(d,e){d[0]=(d[0]<<8|e.bh())>>>0
d[1]=d[1]+8>>>0},
bc5(d,e,f){var x
while(x=e[1],x<d){e[0]=(e[0]<<8|J.q(f.a,f.d++))>>>0
e[1]=e[1]+8>>>0}x-=d
e[1]=x
return(D.e.iu(e[0],x)&D.e.bi(1,d)-1)>>>0},
apt:function apt(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
zH:function zH(d,e,f){this.a=d
this.b=e
this.c=f},
bql(d){var x
if(d.length<8)return!1
x=A.bF(d,!1,null,0)
if(x.U()!==20000630)return!1
if(x.bh()!==2)return!1
if((x.nw()&4294967289)>>>0!==0)return!1
return!0},
apu:function apu(d){var _=this
_.b=_.a=0
_.c=d
_.d=null
_.e=$},
bcO(d,e,f,g){var x=new A.Yq(d,B.b([],y.g9),B.u(y.N,y._),C.AA,e)
x.apZ(d,e,f,g)
return x},
GH:function GH(){},
apv:function apv(d,e){this.a=d
this.b=e},
Yq:function Yq(d,e,f,g,h){var _=this
_.a=d
_.b=null
_.c=e
_.d=0
_.e=f
_.r=$
_.x=_.w=0
_.at=$
_.ax=g
_.ay=null
_.ch=$
_.CW=null
_.cx=0
_.cy=null
_.db=h
_.k1=_.id=_.go=_.fy=_.fx=_.fr=_.dy=_.dx=null
_.k2=$
_.k3=null},
at_:function at_(d,e,f){var _=this
_.r=null
_.w=d
_.x=e
_.y=$
_.z=null
_.b=_.a=0
_.c=f},
abU:function abU(){var _=this
_.f=_.e=_.d=_.c=_.b=_.a=$},
at0:function at0(d,e,f){var _=this
_.r=d
_.w=e
_.x=null
_.b=_.a=0
_.c=f},
at1:function at1(d,e){var _=this
_.r=null
_.w=d
_.b=_.a=0
_.c=e},
Yr:function Yr(d,e,f){var _=this
_.w=d
_.x=e
_.y=null
_.b=_.a=0
_.c=f},
app:function app(d){this.a=null
this.b=d},
aps:function aps(d,e){this.a=d
this.b=e},
apq:function apq(d,e){this.a=d
this.b=e},
apr:function apr(d,e,f){this.a=d
this.b=e
this.c=f},
apO:function apO(){this.b=this.a=0},
X6:function X6(d){this.b=this.a=null
this.c=d},
apN:function apN(d,e){this.a=d
this.b=e},
b5r(d){var x=new Uint8Array(d*3)
return new A.zS(A.bqQ(d),d,null,new A.nv(x,d,3))},
bqP(d){return new A.zS(d.a,d.b,d.c,A.bdW(d.d))},
bqQ(d){var x
for(x=1;x<=8;++x)if(D.e.bi(1,x)>=d)return x
return 0},
zS:function zS(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.f=_.e=null},
H4:function H4(){},
Ys:function Ys(){var _=this
_.e=_.d=_.c=_.b=_.a=$
_.f=null
_.r=80
_.w=0
_.x=-1
_.y=$},
zT:function zT(d){var _=this
_.b=_.a=0
_.e=_.c=null
_.r=d},
ar4:function ar4(d){var _=this
_.a=null
_.b=d
_.f=_.e=_.d=_.c=0
_.r=null
_.w=0
_.x=null
_.z=_.y=$
_.Q=null
_.as=0
_.at=null
_.ch=_.ay=_.ax=0
_.CW=null
_.fr=_.dy=_.dx=_.db=_.cy=_.cx=0},
ar7:function ar7(d,e){this.a=d
this.b=e},
ar5:function ar5(d,e){this.a=d
this.b=e},
ar6:function ar6(d,e,f){this.a=d
this.b=e
this.c=f},
bct(d){var x,w,v,u,t
if(d.Z()!==0)return null
x=d.Z()
if(x>=3)return null
if(C.aav[x]===C.B0)return null
w=d.Z()
v=J.hu(w,y.gx)
for(u=0;u<w;++u){J.q(d.a,d.d++)
t=J.q(d.a,d.d++)
if(t===0)t=256
J.q(d.a,d.d++);++d.d
d.Z()
d.Z()
v[u]=new A.Yd(t,d.U(),d.U())}return new A.asD(w,v)},
zX:function zX(d,e){this.a=d
this.b=e},
asD:function asD(d,e){this.d=d
this.e=e},
Yd:function Yd(d,e,f){this.b=d
this.d=e
this.e=f},
asy:function asy(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.z=k
_.ay=_.ax=_.at=_.as=$
_.ch=null
_.fx=_.fr=_.dy=_.dx=_.db=_.cy=_.cx=_.CW=$
_.fy=l},
asz:function asz(d){this.b=this.a=null
this.c=d},
asC:function asC(d,e){this.a=d
this.b=e},
asB:function asB(d,e,f){this.a=d
this.b=e
this.c=f},
asA:function asA(d,e){this.a=d
this.b=e},
bbm(d,e,f,g,h){var x,w
if(d===e)x=0
else x=d===1&&e===4?2:1
if(f===g)w=0
else w=f===1&&g===4?2:1
return new A.U9(h,x,w)},
U9:function U9(d,e,f){this.e=d
this.f=e
this.r=f},
bja(d){var x,w=$.bmz()
B.qH(d)
x=w.a.get(d)
if(x==null){x=A.byF(d)
w.l(0,d,x)
w=x}else w=x
return w},
byF(d){var x,w,v,u,t=new Uint16Array(512)
for(x=0;x<512;++x)for(w=d,v=1;v<=9;++v){u=w[D.e.dm(x,9-v)&1]
if(u instanceof A.zW){t[x]=(v<<8|u.a)>>>0
break}if(!(u instanceof A.vc))break
w=u.a}return t},
vb:function vb(){},
vc:function vc(d){this.a=d},
zW:function zW(d){this.a=d},
ath:function ath(d){this.a=d
this.b=0
this.c=!0},
bcZ(d){var x,w,v,u=null,t=d.x.e
t.toString
x=d.b
w=d.CW
v=y.C
v=new A.ati(d,D.e.bx(t+x-1,x),d.gNV(),B.b6(w.length,u,!1,v),B.b6(w.length,u,!1,v),B.b6(w.length,u,!1,v),B.b6(w.length,u,!1,v))
v.aqe(d)
return v},
bj4(d){var x,w=A.bcZ(d)
w.aiz(0,d.gNV())
x=w.d
x===$&&B.a()
return x},
ati:function ati(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.y=_.x=_.w=_.r=_.f=_.e=_.d=$
_.z=g
_.Q=h
_.as=i
_.at=j
_.ax=-1},
atb:function atb(){this.d=null},
bAP(d){switch(d.a){case 0:return 1
case 1:return 2
case 2:case 3:return 3
case 4:case 5:case 6:case 7:return 4}},
bCU(d,e,f,g){var x,w=null
if(d==null)return w
if(f!=null&&A.bAP(f)===d.length)switch(f.a){case 2:if(!g)x=(e==null?w:e.d)===1
else x=!0
return x?C.nG:C.nF
case 5:return e!=null&&e.d===2?C.Br:C.ux
default:return f}x=d.length
switch(x){case 1:return C.uv
case 2:return C.uw
case 3:if(e!=null)return e.d===1?C.nG:C.nF
return x===3&&d[0]===82&&d[1]===71&&d[2]===66?C.nF:C.nG
case 4:if(e!=null)return e.d!==0?C.Br:C.aa0
if(x===4&&d[0]===67&&d[1]===77&&d[2]===89&&d[3]===75)return C.ux
return w
default:return w}},
nf:function nf(d,e){this.a=d
this.b=e},
vx:function vx(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.x=_.w=_.r=_.f=_.e=$
_.y=!1
_.z=0
_.ay=_.ax=_.at=_.as=_.Q=$},
YA(){var x,w,v,u,t=B.b6(4,null,!1,y.bC),s=B.b([],y.f8),r=y.aU,q=J.vw(0,r)
r=J.vw(0,r)
x=B.b([],y.eB)
w=B.b([],y.cJ)
v=new Uint8Array(64)
u=new Int32Array(64)
return new A.Yz(new A.n0(B.u(y.N,y.P)),t,s,q,r,x,new A.ath(B.u(y.p,y.D)),w,v,u,new Int16Array(0))},
bro(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o,n,m=D.e.bx(8,e),l=m*m
for(x=l>>>1,w=0;w<e;++w){v=f[g+w]
v.toString
for(u=v.$flags|0,t=w*m,s=0;s<e;++s){for(r=s*m,q=0,p=0;p<m;++p){o=(t+p)*8+r
for(n=0;n<m;++n)q+=d[o+n]}r=D.e.bx(q+x,l)
u&2&&B.c(v)
v[h+s]=r}}},
Yz:function Yz(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=0
_.b=1
_.c=!0
_.d=null
_.f=_.e=$
_.r=!1
_.Q=_.y=_.x=_.w=null
_.as=d
_.at=e
_.ax=f
_.ay=g
_.ch=h
_.CW=i
_.cx=!1
_.cy=0
_.dx=_.db=!1
_.dy=null
_.fr=j
_.fx=k
_.fy=l
_.go=m
_.id=n},
Df:function Df(d){this.a=d
this.b=0},
PM:function PM(){},
YC:function YC(d,e){var _=this
_.e=_.d=_.c=_.b=null
_.r=_.f=0
_.x=_.w=$
_.y=d
_.z=e},
atj:function atj(){this.b=this.a=0},
atk:function atk(){this.r=this.f=$},
YD:function YD(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.f=$
_.r=null
_.y=f
_.z=g
_.Q=h
_.as=i
_.at=j
_.ax=k
_.ay=null
_.cx=_.CW=_.ch=0
_.cy=!1
_.dx=_.db=0
_.dy=$
_.fr=l},
atd(d,e){var x=e==null?268435456:e
return new A.YB(x,d)},
YB:function YB(d,e){this.a=d
this.c=e},
atf:function atf(d,e){this.a=d
this.b=e},
ate:function ate(d,e,f){this.a=d
this.b=e
this.c=f},
AZ:function AZ(d,e){this.a=d
this.b=e},
Jq:function Jq(d,e){this.a=d
this.b=e},
Jr:function Jr(){},
Yt:function Yt(d,e,f,g,h,i,j,k,l){var _=this
_.y=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
rm:function rm(d,e){this.a=d
this.b=e},
azA:function azA(){},
at2:function at2(d,e,f){var _=this
_.c=_.b=_.a=0
_.d=-1
_.r=_.f=0
_.z=_.x=_.w=null
_.Q=""
_.at=null
_.ax=d
_.CW=null
_.cx=1
_.cy=0
_.db=e
_.dx=f},
b6l(d){var x=y.N,w=B.b([],y.dm),v=B.b([],y.t),u=d==null?268435456:d
return new A.azw(new A.at2(B.u(x,x),w,v),u)},
azw:function azw(d,e){var _=this
_.a=d
_.b=null
_.c=e
_.e=_.d=0
_.f=$
_.r=0},
azz:function azz(d,e){this.a=d
this.b=e},
azx:function azx(d,e){this.a=d
this.b=e},
azy:function azy(d,e,f){this.a=d
this.b=e
this.c=f},
Of:function Of(){},
bee(d){switch(d){case"P1":return C.WJ
case"P2":return C.WK
case"P3":return C.biH
case"P4":return C.wt
case"P5":return C.WL
case"P6":return C.WM
default:return C.qr}},
p6:function p6(d,e){this.a=d
this.b=e},
azG:function azG(d){this.b=this.a=0
this.e=d},
azB:function azB(d){this.b=this.a=null
this.c=d},
azE:function azE(d,e,f){this.a=d
this.b=e
this.c=f},
azF:function azF(d,e){this.a=d
this.b=e},
azD:function azD(d,e){this.a=d
this.b=e},
azC:function azC(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a1q:function a1q(){this.b=this.a=null},
a1r:function a1r(){this.b=this.a=null},
nB:function nB(){},
a1t:function a1t(){this.b=this.a=null},
a1u:function a1u(){this.b=this.a=null},
a1x:function a1x(){this.b=this.a=null},
a1y:function a1y(){this.b=this.a=null},
Jz:function Jz(d){this.b=d},
a1w:function a1w(){this.c=null},
aA2:function aA2(){var _=this
_.w=_.r=_.f=_.e=$},
Bb:function Bb(d){this.a=d
this.c=null},
ber(d,e){var x=B.b([],y.l),w=e==null?268435456:e
w=new A.aA7(x,B.u(y.p,y.fh),d.length,w)
w.aqq(d,e)
return w},
b6u(d,e,f,g){var x=d/255,w=e/255,v=f/255,u=g/255,t=w*(1-v),s=x*(1-u)
return D.n.A(D.n.aM((2*x<v?2*w*x+t+s:u*v-2*(v-x)*(u-w)+t+s)*255,0,255))},
aA8(d,e){if(e===0)return 0
return D.e.A(D.e.aM(D.n.A(255*(1-(1-d/255)/(e/255))),0,255))},
aAa(d,e){return D.e.A(D.e.aM(d+e-255,0,255))},
b6w(d,e){return D.e.A(D.e.aM(255-(255-e)*(255-d),0,255))},
aA9(d,e){if(e===255)return 255
return D.n.A(D.n.aM(d/255/(1-e/255)*255,0,255))},
b6x(d,e){var x=d/255,w=e/255,v=1-w
return D.n.ao(255*(v*w*x+w*(1-v*(1-x))))},
b6s(d,e){var x=e/255,w=d/255
if(w<0.5)return D.n.ao(510*x*w)
else return D.n.ao(255*(1-2*(1-x)*(1-w)))},
b6y(d,e){if(e<128)return A.aA8(d,2*e)
else return A.aA9(d,2*(e-128))},
b6t(d,e){var x
if(e<128)return A.aAa(d,2*e)
else{x=2*(e-128)
return x+d>255?255:d+x}},
b6v(d,e){return e<128?Math.min(d,2*e):Math.max(d,2*(e-128))},
b6r(d,e){return D.n.ao(e+d-2*e*d/255)},
jx(d,e,f){var x
if(d==null)x=0
else x=f===1?d[e]:(d[e]<<8|d[e+1])>>>8
return x},
bes(b5,b6,b7,b8,b9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=null,b4=B.u(y.p,y.e)
for(x=b9.length,w=0;v=b9.length,w<v;b9.length===x||(0,B.o)(b9),++w){u=b9[w]
b4.l(0,u.a,u)}if(b6===8)t=1
else t=b6===16?2:-1
s=A.dX(b3,b3,C.a5,0,C.bl,b8,b3,0,v,b3,C.a5,b7,!1)
if(t===-1)throw B.f(A.ah("PSD: unsupported bit depth: "+B.l(b6)))
r=b4.h(0,0)
q=b4.h(0,1)
p=b4.h(0,2)
o=b4.h(0,-1)
n=B.b([0,0,0],y.t)
m=-t
for(x=s.a,x=x.gV(x),l=v>=5,k=v===4,j=v>=2,v=v>=4;x.q();){i=x.gM()
m+=t
switch(b5){case C.WP:i.sa0(A.jx(r.c,m,t))
i.sah(A.jx(q.c,m,t))
i.saj(A.jx(p.c,m,t))
i.sa8(v?A.jx(o.c,m,t):255)
if(i.ga8()!==0){i.sa0((i.ga0()+i.ga8()-255)*255/i.ga8())
i.sah((i.gah()+i.ga8()-255)*255/i.ga8())
i.saj((i.gaj()+i.ga8()-255)*255/i.ga8())}break
case C.WR:h=A.jx(r.c,m,t)
g=A.jx(q.c,m,t)
f=A.jx(p.c,m,t)
e=v?A.jx(o.c,m,t):255
d=((h*100>>>8)+16)/116
a0=(g-128)/500+d
a1=d-(f-128)/200
a2=Math.pow(d,3)
d=a2>0.008856?a2:(d-0.13793103448275862)/7.787
a3=Math.pow(a0,3)
a0=a3>0.008856?a3:(a0-0.13793103448275862)/7.787
a4=Math.pow(a1,3)
a1=a4>0.008856?a4:(a1-0.13793103448275862)/7.787
a0=a0*95.047/100
d=d*100/100
a1=a1*108.883/100
a5=a0*3.240454836+d*-1.53713885+a1*-0.498531547
a6=a0*-0.96926639+d*1.87601093+a1*0.041556082
a7=a0*0.05564342+d*-0.20402585+a1*1.05722516
a5=a5>0.0031308?1.055*Math.pow(a5,0.4166666666666667)-0.055:12.92*a5
a6=a6>0.0031308?1.055*Math.pow(a6,0.4166666666666667)-0.055:12.92*a6
a7=a7>0.0031308?1.055*Math.pow(a7,0.4166666666666667)-0.055:12.92*a7
a8=[D.n.ao(D.n.aM(a5*255,0,255)),D.n.ao(D.n.aM(a6*255,0,255)),D.n.ao(D.n.aM(a7*255,0,255))]
i.sa0(a8[0])
i.sah(a8[1])
i.saj(a8[2])
i.sa8(e)
break
case C.WO:a9=A.jx(r.c,m,t)
e=j?A.jx(o.c,m,t):255
i.sa0(a9)
i.sah(a9)
i.saj(a9)
i.sa8(e)
break
case C.WQ:b0=A.jx(r.c,m,t)
b1=A.jx(q.c,m,t)
d=A.jx(p.c,m,t)
b2=A.jx(b4.h(0,k?-1:3).c,m,t)
e=l?A.jx(o.c,m,t):255
A.b8p(255-b0,255-b1,255-d,255-b2,n)
i.sa0(n[0])
i.sah(n[1])
i.saj(n[2])
i.sa8(e)
break
default:throw B.f(A.ah("Unhandled color mode: "+B.l(b5)))}}return s},
m9:function m9(d,e){this.a=d
this.b=e},
aA7:function aA7(d,e,f,g){var _=this
_.b=_.a=0
_.d=_.c=null
_.e=$
_.r=_.f=null
_.w=d
_.x=$
_.y=null
_.z=e
_.as=$
_.at=f
_.ch=_.ay=_.ax=null
_.CW=g},
a1s:function a1s(){},
a1v:function a1v(d,e,f){var _=this
_.b=_.a=null
_.f=_.e=_.d=_.c=$
_.r=null
_.as=_.y=_.w=$
_.ay=d
_.ch=e
_.cx=null
_.cy=f},
bto(d,e){var x,w
switch(d){case"lsct":x=new A.a1w()
w=e.c-e.d
e.U()
if(w>=12){if(e.fZ(4)!=="8BIM")B.U(A.ah("Invalid key in layer additional data"))
x.c=e.fZ(4)}if(w>=16)e.U()
return x
default:return new A.Jz(e)}},
Bc:function Bc(){},
aA3:function aA3(d){this.a=null
this.b=d},
aA5:function aA5(d,e,f){this.a=d
this.b=e
this.c=f},
aA6:function aA6(d,e){this.a=d
this.b=e},
aA4:function aA4(d,e){this.a=d
this.b=e},
a1A:function a1A(){},
pd:function pd(d,e,f){this.a=d
this.b=e
this.c=f},
i_:function i_(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
JA:function JA(){var _=this
_.Q=_.z=_.y=_.f=_.d=_.b=_.a=0},
Bd:function Bd(d){var _=this
_.b=0
_.c=d
_.Q=_.r=_.f=0},
a1z:function a1z(){this.y=this.b=this.a=0},
pe(d,e){return(C.pF[d>>>8]<<17|C.pF[e>>>8]<<16|C.pF[d&255]<<1|C.pF[e&255])>>>0},
l4:function l4(d){var _=this
_.a=d
_.b=0
_.c=!1
_.d=0
_.e=!1
_.f=0
_.r=!1},
aAb:function aAb(d){this.b=this.a=null
this.c=d},
aAe:function aAe(d,e){this.a=d
this.b=e},
aAc:function aAc(d,e){this.a=d
this.b=e},
aAd:function aAd(d,e,f){this.a=d
this.b=e
this.c=f},
a4v:function a4v(d){var _=this
_.b=_.a=0
_.c=d
_.Q=_.z=_.y=_.x=_.f=_.e=0
_.as=null
_.ax=_.at=0},
iW:function iW(d,e){this.a=d
this.b=e},
aGM:function aGM(d){this.a=null
this.b=$
this.c=d},
aGO:function aGO(d,e,f){this.a=d
this.b=e
this.c=f},
aGP:function aGP(d,e){this.a=d
this.b=e},
aGN:function aGN(d,e){this.a=d
this.b=e},
ml:function ml(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=null
_.f=h},
b74(d,e,f){var x=new A.aH0(e,f,d),w=e+2,v=y.u
x.e=B.b6(w,null,!1,v)
x.f=B.b6(w,null,!1,v)
return x},
aH0:function aH0(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.d=0
_.f=_.e=null
_.r=$
_.x=_.w=null
_.y=0
_.z=2
_.as=0
_.at=null},
bvq(d){var x,w,v,u,t,s,r=d.length
if(r<4||d[0]!==255||d[1]!==216)return null
for(x=2;w=x+1,w<r;){if(d[x]!==255)break
for(;;){if(!(w<r&&d[w]===255))break;++w}if(w>=r)break
v=d[w]
if(v===217)break
if(v!==1)u=v>=208&&v<=215
else u=!0
if(u){x=w+1
continue}u=w+2
if(u>=r)break
t=w+1
s=(d[t]<<8|d[u])>>>0
if(s<2||t+s>r)break
x=t+s}return x>2?B.f3(d,2,x):null},
bhh(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=d[1],l=d[0],k=m-l
m=d[3]
x=d[2]
w=m-x
m=d[5]
v=d[4]
u=m-v
m=e[0]
t=2-2*m
s=e[2]
r=2-2*s
q=k!==0?k:1
p=w!==0?w:1
o=u!==0?u:1
n=e[1]
return new A.b0A(l,x,v,255/q,127/p,127/o,t,r,s*r/n,m*t/n)},
a4x:function a4x(d,e,f,g,h,i){var _=this
_.a=d
_.c=_.b=0
_.d=e
_.w=_.r=_.f=_.e=1
_.x=f
_.y=g
_.z=!1
_.Q=1
_.at=_.as=$
_.ax=h
_.ay=i
_.ch=null
_.cx=_.CW=!1
_.db=_.cy=0
_.dy=_.dx=null
_.fx=_.fr=$
_.go=1
_.k1=_.id=0
_.k3=1
_.ok=null
_.p3=_.p2=_.p1=$
_.p4=0},
aH4:function aH4(){},
aH2:function aH2(d){this.a=d},
aH3:function aH3(){},
aH1:function aH1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
xp:function xp(d,e){this.a=d
this.b=e},
b0A:function b0A(d,e,f,g,h,i,j,k,l,m){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m},
h3:function h3(d,e){this.a=d
this.b=e},
li:function li(d,e){this.a=d
this.b=e},
LT:function LT(d){var _=this
_.b=_.a=0
_.d=null
_.f=d},
b5V(){var x=new Uint8Array(4096),w=new Uint8Array(4096),v=new Uint32Array(4096)
D.aw.d1(v,0,4096,4098)
v=new A.auk(x,w,v)
v.aqg()
return v},
auk:function auk(d,e,f){var _=this
_.a=9
_.b=!1
_.e=_.d=_.c=0
_.x=_.w=_.r=_.f=$
_.y=d
_.z=e
_.Q=f
_.as=258
_.at=$},
aGX:function aGX(d){var _=this
_.b=_.a=null
_.c=$
_.d=d},
aH_:function aH_(d,e){this.a=d
this.b=e},
aGY:function aGY(d,e){this.a=d
this.b=e},
aGZ:function aGZ(d,e,f){this.a=d
this.b=e
this.c=f},
aHH(d,e){var x=new Int32Array(4),w=new Int32Array(4),v=new Int8Array(4),u=new Int8Array(4),t=B.b6(8,null,!1,y.eW),s=B.b6(4,null,!1,y.dP)
return new A.aHG(d,e,new A.aHP(),new A.aHT(),new A.aHJ(x,w),new A.aHV(v,u),t,s,new Uint8Array(4))},
iX(d,e,f,g,h){var x,w,v
for(x=d.$flags|0,w=0;w<h;++w){v=f[g+w]
x&2&&B.c(d)
d[e+w]=v}},
bfN(d,e,f){if(f===0)if(d===0)return e===0?6:5
else return e===0?4:0
return f},
aHG:function aHG(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=$
_.d=null
_.e=$
_.f=f
_.r=g
_.w=h
_.x=i
_.as=_.Q=_.z=_.y=0
_.ax=_.at=null
_.ch=_.ay=$
_.cx=_.CW=null
_.cy=$
_.db=j
_.dy=k
_.fr=null
_.fy=_.fx=$
_.go=null
_.id=l
_.p3=_.p2=_.p1=_.ok=_.k4=_.k3=_.k2=_.k1=$
_.R8=_.p4=null
_.x2=_.x1=_.to=_.ry=_.rx=_.RG=$
_.xr=null
_.y2=_.y1=0
_.bk=$
_.aS=null
_.u=$
_.ab=_.a_=null
_.ak=$},
bfL(d){var x=new A.Mb(d)
x.b=254
x.c=0
x.d=-8
return x},
Mb:function Mb(d){var _=this
_.a=d
_.d=_.c=_.b=$
_.e=!1},
cQ(d,e,f){return D.e.kC(D.e.D(d+2*e+f+2,2),32)},
bvR(d){var x,w=B.b([A.cQ(J.q(d.a,d.d+-33),J.q(d.a,d.d+-32),J.q(d.a,d.d+-31)),A.cQ(J.q(d.a,d.d+-32),J.q(d.a,d.d+-31),J.q(d.a,d.d+-30)),A.cQ(J.q(d.a,d.d+-31),J.q(d.a,d.d+-30),J.q(d.a,d.d+-29)),A.cQ(J.q(d.a,d.d+-30),J.q(d.a,d.d+-29),J.q(d.a,d.d+-28))],y.t)
for(x=0;x<4;++x)d.M1(x*32,4,w)},
bvJ(d){var x=J.q(d.a,d.d+-33),w=J.q(d.a,d.d+-1),v=J.q(d.a,d.d+31),u=J.q(d.a,d.d+63),t=J.q(d.a,d.d+95),s=A.bI(d,null,0),r=s.Ne(),q=A.cQ(x,w,v)
r.$flags&2&&B.c(r)
r[0]=16843009*q
s.d+=32
q=s.Ne()
r=A.cQ(w,v,u)
q.$flags&2&&B.c(q)
q[0]=16843009*r
s.d+=32
r=s.Ne()
q=A.cQ(v,u,t)
r.$flags&2&&B.c(r)
r[0]=16843009*q
s.d+=32
q=s.Ne()
r=A.cQ(u,t,t)
q.$flags&2&&B.c(q)
q[0]=16843009*r},
bvH(d){var x,w,v,u
for(x=4,w=0;w<4;++w)x+=J.q(d.a,d.d+(w-32))+J.q(d.a,d.d+(-1+w*32))
x=D.e.D(x,3)
for(w=0;w<4;++w){v=d.a
u=d.d+w*32
J.ED(v,u,u+4,x)}},
b79(d,e){var x,w,v,u,t,s=255-J.q(d.a,d.d+-33)
for(x=0,w=0;w<e;++w){v=s+J.q(d.a,d.d+(x-1))
for(u=0;u<e;++u){t=$.b3Y()[v+J.q(d.a,d.d+(-32+u))]
J.dc(d.a,d.d+(x+u),t)}x+=32}},
bvP(d){A.b79(d,4)},
bvQ(d){A.b79(d,8)},
bvO(d){A.b79(d,16)},
bvN(d){var x,w=J.q(d.a,d.d+-1),v=J.q(d.a,d.d+31),u=J.q(d.a,d.d+63),t=J.q(d.a,d.d+95),s=J.q(d.a,d.d+-33),r=J.q(d.a,d.d+-32),q=J.q(d.a,d.d+-31),p=J.q(d.a,d.d+-30),o=J.q(d.a,d.d+-29)
d.l(0,96,A.cQ(v,u,t))
x=A.cQ(w,v,u)
d.l(0,97,x)
d.l(0,64,x)
x=A.cQ(s,w,v)
d.l(0,98,x)
d.l(0,65,x)
d.l(0,32,x)
x=A.cQ(r,s,w)
d.l(0,99,x)
d.l(0,66,x)
d.l(0,33,x)
d.l(0,0,x)
x=A.cQ(q,r,s)
d.l(0,67,x)
d.l(0,34,x)
d.l(0,1,x)
x=A.cQ(p,q,r)
d.l(0,35,x)
d.l(0,2,x)
d.l(0,3,A.cQ(o,p,q))},
bvM(d){var x,w=J.q(d.a,d.d+-32),v=J.q(d.a,d.d+-31),u=J.q(d.a,d.d+-30),t=J.q(d.a,d.d+-29),s=J.q(d.a,d.d+-28),r=J.q(d.a,d.d+-27),q=J.q(d.a,d.d+-26),p=J.q(d.a,d.d+-25)
d.l(0,0,A.cQ(w,v,u))
x=A.cQ(v,u,t)
d.l(0,32,x)
d.l(0,1,x)
x=A.cQ(u,t,s)
d.l(0,64,x)
d.l(0,33,x)
d.l(0,2,x)
x=A.cQ(t,s,r)
d.l(0,96,x)
d.l(0,65,x)
d.l(0,34,x)
d.l(0,3,x)
x=A.cQ(s,r,q)
d.l(0,97,x)
d.l(0,66,x)
d.l(0,35,x)
x=A.cQ(r,q,p)
d.l(0,98,x)
d.l(0,67,x)
d.l(0,99,A.cQ(q,p,p))},
bvT(d){var x=J.q(d.a,d.d+-1),w=J.q(d.a,d.d+31),v=J.q(d.a,d.d+63),u=J.q(d.a,d.d+-33),t=J.q(d.a,d.d+-32),s=J.q(d.a,d.d+-31),r=J.q(d.a,d.d+-30),q=J.q(d.a,d.d+-29),p=D.e.kC(D.e.D(u+t+1,1),32)
d.l(0,65,p)
d.l(0,0,p)
p=D.e.kC(D.e.D(t+s+1,1),32)
d.l(0,66,p)
d.l(0,1,p)
p=D.e.kC(D.e.D(s+r+1,1),32)
d.l(0,67,p)
d.l(0,2,p)
d.l(0,3,D.e.kC(D.e.D(r+q+1,1),32))
d.l(0,96,A.cQ(v,w,x))
d.l(0,64,A.cQ(w,x,u))
p=A.cQ(x,u,t)
d.l(0,97,p)
d.l(0,32,p)
p=A.cQ(u,t,s)
d.l(0,98,p)
d.l(0,33,p)
p=A.cQ(t,s,r)
d.l(0,99,p)
d.l(0,34,p)
d.l(0,35,A.cQ(s,r,q))},
bvS(d){var x,w=J.q(d.a,d.d+-32),v=J.q(d.a,d.d+-31),u=J.q(d.a,d.d+-30),t=J.q(d.a,d.d+-29),s=J.q(d.a,d.d+-28),r=J.q(d.a,d.d+-27),q=J.q(d.a,d.d+-26),p=J.q(d.a,d.d+-25)
d.l(0,0,D.e.kC(D.e.D(w+v+1,1),32))
x=D.e.kC(D.e.D(v+u+1,1),32)
d.l(0,64,x)
d.l(0,1,x)
x=D.e.kC(D.e.D(u+t+1,1),32)
d.l(0,65,x)
d.l(0,2,x)
x=D.e.kC(D.e.D(t+s+1,1),32)
d.l(0,66,x)
d.l(0,3,x)
d.l(0,32,A.cQ(w,v,u))
x=A.cQ(v,u,t)
d.l(0,96,x)
d.l(0,33,x)
x=A.cQ(u,t,s)
d.l(0,97,x)
d.l(0,34,x)
x=A.cQ(t,s,r)
d.l(0,98,x)
d.l(0,35,x)
d.l(0,67,A.cQ(s,r,q))
d.l(0,99,A.cQ(r,q,p))},
bvK(d){var x,w=J.q(d.a,d.d+-1),v=J.q(d.a,d.d+31),u=J.q(d.a,d.d+63),t=J.q(d.a,d.d+95)
d.l(0,0,D.e.kC(D.e.D(w+v+1,1),32))
x=D.e.kC(D.e.D(v+u+1,1),32)
d.l(0,32,x)
d.l(0,2,x)
x=D.e.kC(D.e.D(u+t+1,1),32)
d.l(0,64,x)
d.l(0,34,x)
d.l(0,1,A.cQ(w,v,u))
x=A.cQ(v,u,t)
d.l(0,33,x)
d.l(0,3,x)
x=A.cQ(u,t,t)
d.l(0,65,x)
d.l(0,35,x)
d.l(0,99,t)
d.l(0,98,t)
d.l(0,97,t)
d.l(0,96,t)
d.l(0,66,t)
d.l(0,67,t)},
bvI(d){var x=J.q(d.a,d.d+-1),w=J.q(d.a,d.d+31),v=J.q(d.a,d.d+63),u=J.q(d.a,d.d+95),t=J.q(d.a,d.d+-33),s=J.q(d.a,d.d+-32),r=J.q(d.a,d.d+-31),q=J.q(d.a,d.d+-30),p=D.e.kC(D.e.D(x+t+1,1),32)
d.l(0,34,p)
d.l(0,0,p)
p=D.e.kC(D.e.D(w+x+1,1),32)
d.l(0,66,p)
d.l(0,32,p)
p=D.e.kC(D.e.D(v+w+1,1),32)
d.l(0,98,p)
d.l(0,64,p)
d.l(0,96,D.e.kC(D.e.D(u+v+1,1),32))
d.l(0,3,A.cQ(s,r,q))
d.l(0,2,A.cQ(t,s,r))
p=A.cQ(x,t,s)
d.l(0,35,p)
d.l(0,1,p)
p=A.cQ(w,x,t)
d.l(0,67,p)
d.l(0,33,p)
p=A.cQ(v,w,x)
d.l(0,99,p)
d.l(0,65,p)
d.l(0,97,A.cQ(u,v,w))},
bw3(d){var x
for(x=0;x<16;++x)d.zP(x*32,16,d,-32)},
bw1(d){var x,w,v,u,t
for(x=0,w=16;w>0;--w){v=J.q(d.a,d.d+(x-1))
u=d.a
t=d.d+x
J.ED(u,t,t+16,v)
x+=32}},
aHN(d,e){var x,w,v
for(x=0;x<16;++x){w=e.a
v=e.d+x*32
J.ED(w,v,v+16,d)}},
bvU(d){var x,w
for(x=16,w=0;w<16;++w)x+=J.q(d.a,d.d+(-1+w*32))+J.q(d.a,d.d+(w-32))
A.aHN(D.e.D(x,5),d)},
bvW(d){var x,w
for(x=8,w=0;w<16;++w)x+=J.q(d.a,d.d+(-1+w*32))
A.aHN(D.e.D(x,4),d)},
bvV(d){var x,w
for(x=8,w=0;w<16;++w)x+=J.q(d.a,d.d+(w-32))
A.aHN(D.e.D(x,4),d)},
bvX(d){A.aHN(128,d)},
bw4(d){var x
for(x=0;x<8;++x)d.zP(x*32,8,d,-32)},
bw2(d){var x,w,v,u,t
for(x=0,w=0;w<8;++w){v=J.q(d.a,d.d+(x-1))
u=d.a
t=d.d+x
J.ED(u,t,t+8,v)
x+=32}},
aHO(d,e){var x,w,v
for(x=0;x<8;++x){w=e.a
v=e.d+x*32
J.ED(w,v,v+8,d)}},
bvY(d){var x,w
for(x=8,w=0;w<8;++w)x+=J.q(d.a,d.d+(w-32))+J.q(d.a,d.d+(-1+w*32))
A.aHO(D.e.D(x,4),d)},
bvZ(d){var x,w
for(x=4,w=0;w<8;++w)x+=J.q(d.a,d.d+(w-32))
A.aHO(D.e.D(x,3),d)},
bw_(d){var x,w
for(x=4,w=0;w<8;++w)x+=J.q(d.a,d.d+(-1+w*32))
A.aHO(D.e.D(x,3),d)},
bw0(d){A.aHO(128,d)},
aHK(d,e){return D.e.D(d*e+1073741824,16)-16384},
aHL(d,e,f,g,h){var x=e+f+g*32
d.l(0,x,A.bvG(J.q(d.a,d.d+x)+(D.e.D(h+65536,3)-8192)))},
aHM(d,e,f,g,h){A.aHL(d,0,0,e,f+g)
A.aHL(d,0,1,e,f+h)
A.aHL(d,0,2,e,f-h)
A.aHL(d,0,3,e,f-g)},
bvL(){var x,w,v,u
if(!$.bfM){for(x=-255;x<=255;++x){w=$.b9x()
v=255+x
u=x<0?-x:x
w.$flags&2&&B.c(w)
w[v]=u
u=$.b9y()
w=D.e.D(w[v],1)
u.$flags&2&&B.c(u)
u[v]=w}for(x=-1020;x<=1020;++x){w=$.b9z()
if(x<-128)v=-128
else v=x>127?127:x
w.$flags&2&&B.c(w)
w[1020+x]=v}for(x=-112;x<=112;++x){w=$.b9A()
if(x<-16)v=-16
else v=x>15?15:x
w.$flags&2&&B.c(w)
w[112+x]=v}for(x=-255;x<=510;++x){w=$.b3Y()
if(x<0)v=0
else v=x>255?255:x
w.$flags&2&&B.c(w)
w[255+x]=v}$.bfM=!0}},
bvG(d){var x
if((d&-256)>>>0===0)x=d
else x=d<0?0:255
return x},
aHI:function aHI(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bvF(){var x,w=J.hV(3,y.D)
for(x=0;x<3;++x)w[x]=new Uint8Array(11)
return new A.Ma(w)},
bwk(){var x,w,v,u,t=new Uint8Array(3),s=J.hV(4,y.c7)
for(x=y.dd,w=0;w<4;++w){v=J.hV(8,x)
for(u=0;u<8;++u)v[u]=A.bvF()
s[w]=v}D.D.d1(t,0,3,255)
return new A.aHU(t,s)},
aHP:function aHP(){this.d=$},
aHT:function aHT(){this.b=null},
aHV:function aHV(d,e){var _=this
_.b=_.a=!1
_.c=!0
_.d=d
_.e=e},
Ma:function Ma(d){this.a=d},
aHU:function aHU(d,e){this.a=d
this.b=e},
aHJ:function aHJ(d,e){var _=this
_.a=$
_.b=null
_.d=_.c=$
_.e=d
_.f=e},
ti:function ti(){var _=this
_.b=_.a=0
_.c=!1
_.d=0},
a4Q:function a4Q(){this.b=this.a=0},
a4S:function a4S(d,e,f){this.a=d
this.b=e
this.c=f},
a4R:function a4R(d,e){var _=this
_.a=d
_.b=$
_.c=e
_.e=_.d=null
_.f=$},
a4T:function a4T(d,e,f){this.a=d
this.b=e
this.c=f},
aHQ(d,e){var x,w=B.b([],y.F),v=B.b([],y.H),u=new Uint32Array(2),t=new A.a4O(d,u)
u=t.e=J.cH(D.aw.gY(u),0,null)
x=d.bh()
u.$flags&2&&B.c(u)
u[0]=x
x=d.bh()
u.$flags&2&&B.c(u)
u[1]=x
x=d.bh()
u.$flags&2&&B.c(u)
u[2]=x
x=d.bh()
u.$flags&2&&B.c(u)
u[3]=x
x=d.bh()
u.$flags&2&&B.c(u)
u[4]=x
x=d.bh()
u.$flags&2&&B.c(u)
u[5]=x
x=d.bh()
u.$flags&2&&B.c(u)
u[6]=x
x=d.bh()
u.$flags&2&&B.c(u)
u[7]=x
t.b=!1
return new A.Mc(t,e,w,v)},
tj(d,e){return D.e.D(d+D.e.bi(1,e)-1,e)},
Mc:function Mc(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=null
_.w=_.r=_.f=0
_.x=null
_.Q=_.z=_.y=0
_.as=null
_.at=0
_.ax=f
_.ay=null
_.ch=g
_.CW=0
_.cx=null
_.cy=$
_.db=0
_.dx=null
_.fr=_.dy=0},
Yu:function Yu(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=null
_.w=_.r=_.f=0
_.x=null
_.Q=_.z=_.y=0
_.as=null
_.at=0
_.ax=f
_.ay=null
_.ch=g
_.CW=0
_.cx=null
_.cy=$
_.db=0
_.dx=null
_.fr=_.dy=0},
a4O:function a4O(d,e){var _=this
_.a=0
_.b=!0
_.c=d
_.d=e
_.e=$},
aHR:function aHR(d,e){this.a=d
this.b=e},
pI(d,e){return((d^e)>>>1&2139062143)+((d&e)>>>0)},
xy(d){if(d<0)return 0
if(d>255)return 255
return d},
aHS(d,e,f){return Math.abs(e-f)-Math.abs(d-f)},
bw5(d,e,f){return 4278190080},
bw6(d,e,f){return d},
bwb(d,e,f){return e[f]},
bwc(d,e,f){return e[f+1]},
bwd(d,e,f){return e[f-1]},
bwe(d,e,f){var x=e[f]
return A.pI(A.pI(d,e[f+1]),x)},
bwf(d,e,f){return A.pI(d,e[f-1])},
bwg(d,e,f){return A.pI(d,e[f])},
bwh(d,e,f){return A.pI(e[f-1],e[f])},
bwi(d,e,f){return A.pI(e[f],e[f+1])},
bw7(d,e,f){var x=e[f-1],w=e[f],v=e[f+1]
return A.pI(A.pI(d,x),A.pI(w,v))},
bw8(d,e,f){var x=e[f],w=e[f-1]
return A.aHS(x>>>24,d>>>24,w>>>24)+A.aHS(x>>>16&255,d>>>16&255,w>>>16&255)+A.aHS(x>>>8&255,d>>>8&255,w>>>8&255)+A.aHS(x&255,d&255,w&255)<=0?x:d},
bw9(d,e,f){var x=e[f],w=e[f-1]
return(A.xy((d>>>24)+(x>>>24)-(w>>>24))<<24|A.xy((d>>>16&255)+(x>>>16&255)-(w>>>16&255))<<16|A.xy((d>>>8&255)+(x>>>8&255)-(w>>>8&255))<<8|A.xy((d&255)+(x&255)-(w&255)))>>>0},
bwa(d,e,f){var x,w,v,u=e[f],t=e[f-1],s=A.pI(d,u)
u=s>>>24
x=s>>>16&255
w=s>>>8&255
v=s>>>0&255
return(A.xy(u+D.e.au(u-(t>>>24),2))<<24|A.xy(x+D.e.au(x-(t>>>16&255),2))<<16|A.xy(w+D.e.au(w-(t>>>8&255),2))<<8|A.xy(v+D.e.au(v-(t&255),2)))>>>0},
xx:function xx(d,e){this.a=d
this.b=e},
a4P:function a4P(d){var _=this
_.a=d
_.c=_.b=0
_.d=null
_.e=0},
aIa:function aIa(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.f=_.e=_.d=0
_.r=1
_.w=!1
_.x=$
_.y=!1},
Mg:function Mg(){},
Yv:function Yv(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.r=_.f=$
_.w=1
_.y=_.x=$},
bqW(){var x,w=J.hV(5,y.fa)
for(x=0;x<5;++x)w[x]=new A.va(new Int32Array(0),0)
return new A.H9(w)},
XU:function XU(){this.b=this.a=0},
va:function va(d,e){this.a=d
this.b=e},
H9:function H9(d){var _=this
_.a=d
_.b=!1
_.c=0
_.e=_.d=!1
_.f=$},
He:function He(){var _=this
_.b=_.a=null
_.e=_.d=0},
XV:function XV(d){this.a=d
this.b=null},
CC:function CC(d,e){this.a=d
this.b=e},
CD:function CD(d,e){var _=this
_.b=_.a=0
_.c=null
_.e=_.d=!1
_.f=d
_.r=null
_.w=""
_.y=0
_.z=e
_.as=0
_.at=null
_.ch=_.ay=0},
Yw:function Yw(d,e){var _=this
_.b=_.a=0
_.c=null
_.e=_.d=!1
_.f=d
_.r=null
_.w=""
_.y=0
_.z=e
_.as=0
_.at=null
_.ch=_.ay=0},
aIb:function aIb(d){this.a=null
this.b=d
this.c=null},
aIf:function aIf(d,e){this.a=d
this.b=e},
aId:function aId(d,e){this.a=d
this.b=e},
aIe:function aIe(d,e,f){this.a=d
this.b=e
this.c=f},
aIc:function aIc(d,e){this.a=d
this.b=e},
Sq(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=e.gcA()
if(m==null||m===d)return e.gcr()
x=D.n.A(e.gcr())
w=m.gaR()
v=m.ei(x)/w
u=m.b>=3
t=u?m.iN(x)/w:v
s=u?m.iL(x)/w:v
u=m.hV(x)
r=new A.b30(d,d.gaR(),v,d.b,t,s,u/w)
u=d.a
if(x<u&&J.d(r.$1(x),0))return x
for(q=0,p=1/0,o=0;o<u;++o){n=r.$1(o)
if(n<p){if(n===0){q=o
break}p=n
q=o}}return q},
b30:function b30(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bcs(d){return new A.oG(d.a,d.b,D.D.k6(d.c,0))},
Yc:function Yc(d,e){this.a=d
this.b=e},
oG:function oG(d,e,f){this.a=d
this.b=e
this.c=f},
dX(d,e,f,g,h,i,j,k,l,m,n,o,p){var x,w=null,v=new A.fl(w,w,w,w,d,k,h,g,0)
v.ghb().push(v)
if(o<0||i<0)B.U(B.bC("Invalid image dimensions "+o+"x"+i,w))
v.c=j
if(e!=null)v.e=A.zF(e)
x=!1
if(m==null)if(p)x=v.gc3()===C.eT||v.gc3()===C.fk||v.gc3()===C.fl||v.gc3()===C.a5||v.gc3()===C.cu
v.a2a(o,i,f,l,x?v.auo(f,n,l):m)
return v},
k5(d,e,f){var x,w,v,u,t,s=null,r=d.a
r=r==null?s:r.hz(f)
x=d.e
x=x==null?s:A.zF(x)
w=d.c
w=w==null?s:A.bcs(w)
v=d.w
u=d.r
t=d.f
t=t==null?s:new A.kF(new Uint8Array(B.b0(t.a)))
v=new A.fl(r,w,s,x,t,u,v,d.y,d.z)
v.aqa(d,e,f)
return v},
bcE(d){var x,w,v,u,t,s,r=d.a
r=r==null?null:r.c7()
x=d.e
w=d.c
v=d.d
u=d.w
t=d.r
s=d.f
s=s==null?null:new A.kF(new Uint8Array(B.b0(s.a)))
u=new A.fl(r,w,v,x,s,t,u,d.y,d.z)
u.ghb().push(u)
return u},
b5D(d,e,f){var x,w,v,u,t
for(x=1/0,w=-1/0,v=0;v<16;++v)if((f&D.e.bi(1,v))>>>0!==0){u=e[v]
if(u<x)x=u
if(u>w)w=u}if(d<x)t=x
else t=d>w?w:d
return t},
bcI(d,e,f){var x,w=d.j4(0,0)
for(x=e.a,x=x.gV(x);x.q();){A.j3(w,f,null,null,x.gM())
w.q()}},
brc(a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=a0.a,e=a1.a,d=f==null?g:f.gcA()
if(!(f instanceof A.nb)||!(e instanceof A.nb)||d==null||d.a===0)return!1
x=d.a
x=x<256?x:256
w=A.dX(g,g,C.a5,0,C.bl,1,g,0,3,d,C.a5,x,!1)
v=w.a
v.toString
u=y.bt
t=u.a(v).d
for(v=t.$flags|0,s=0;s<x;++s){v&2&&B.c(t)
t[s]=s}r=e.c
q=A.dX(g,g,C.a5,0,C.bl,1,g,0,r,g,C.a5,x,!1)
A.bcI(w,q,a2)
v=q.a
v.toString
p=u.a(v).d
o=f.d
n=e.d
m=f.a*f.b
if(r===4){for(v=n.$flags|0,s=0,l=0;s<m;++s,l+=4){k=o[s]
if(k>=x)return!1
j=k*4
u=p[j]
v&2&&B.c(n)
n[l]=u
n[l+1]=p[j+1]
n[l+2]=p[j+2]
n[l+3]=p[j+3]}return!0}for(v=n.$flags|0,s=0,l=0;s<m;++s){k=o[s]
if(k>=x)return!1
j=k*r
for(i=0;i<r;++i,l=h){h=l+1
u=p[j+i]
v&2&&B.c(n)
n[l]=u}}return!0},
Xt:function Xt(d,e){this.a=d
this.b=e},
fl:function fl(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=null
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=$
_.y=k
_.z=l},
asO:function asO(d,e){this.a=d
this.b=e},
asN:function asN(){},
hU:function hU(){},
br9(d,e,f){return new A.A4(new Uint16Array(d*e*f),d,e,f)},
A4:function A4(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
bra(d,e,f){return new A.qT(new Float32Array(d*e*f),d,e,f)},
qT:function qT(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Hj:function Hj(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Hk:function Hk(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Hl:function Hl(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Hm:function Hm(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
A5:function A5(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
oJ:function oJ(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
A6:function A6(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
brb(d,e,f){return new A.A7(new Uint32Array(d*e*f),d,e,f)},
A7:function A7(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
A8:function A8(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
nb:function nb(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
vv:function vv(d,e){this.a=d
this.b=e},
ays:function ays(){},
a0C:function a0C(d,e,f){this.c=d
this.a=e
this.b=f},
a0D:function a0D(d,e,f){this.c=d
this.a=e
this.b=f},
a0E:function a0E(d,e,f){this.c=d
this.a=e
this.b=f},
a0F:function a0F(d,e,f){this.c=d
this.a=e
this.b=f},
a0G:function a0G(d,e,f){this.c=d
this.a=e
this.b=f},
a0H:function a0H(d,e,f){this.c=d
this.a=e
this.b=f},
a0I:function a0I(d,e,f){this.c=d
this.a=e
this.b=f},
a0J:function a0J(d,e,f){this.c=d
this.a=e
this.b=f},
bdW(d){return new A.nv(new Uint8Array(B.b0(d.c)),d.a,d.b)},
nv:function nv(d,e,f){this.c=d
this.a=e
this.b=f},
b6c(d){return new A.wg(-1,0,-d.c,d)},
wg:function wg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b6d(d){return new A.wh(-1,0,-d.c,d)},
wh:function wh(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b6e(d){return new A.wi(-1,0,-d.c,d)},
wi:function wi(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b6f(d){return new A.wj(-1,0,-d.c,d)},
wj:function wj(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b6g(d){return new A.wk(-1,0,-d.c,d)},
wk:function wk(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b6h(d){return new A.wl(-1,0,-d.c,d)},
wl:function wl(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
m5(d,e,f,g,h){d.ev(e-1,f)
return new A.az5(d,e,e+g-1,f+h-1)},
az5:function az5(d,e,f,g){var _=this
_.a=d
_.b=e
_.d=f
_.e=g},
Jg(d){return new A.wm(-1,0,0,-1,0,d)},
wm:function wm(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
b6i(d){return new A.wn(-1,0,-d.c,d)},
wn:function wn(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Jh(d){return new A.wo(-1,0,0,-2,0,d)},
wo:function wo(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
b6j(d){return new A.wp(-1,0,-d.c,d)},
wp:function wp(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Ji(d){return new A.wq(-1,0,0,-(d.c<<2>>>0),d)},
wq:function wq(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
az6(d){return new A.wr(-1,0,-d.c,d)},
wr:function wr(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dp:function dp(){},
Sk(d,e){var x,w,v,u,t=C.yV.adf(A.bgS(d,D.e.aM(e,64,8192)),!0)
try{x=t.e_(e).cE()
if(J.bE(x)===e)t.e_(1).cE()
return x}catch(v){u=B.ak(v)
if(y.Y.b(u)){w=u
u=A.ah("Invalid compressed data: "+w.gzQ())
throw B.f(u)}else throw v}finally{t.Kh()}},
bgS(d,e){var x=new A.aYV(e,C.bd)
x.a_S(d,C.bd,null,null)
return x},
aYV:function aYV(d,e){var _=this
_.f=d
_.b=null
_.c=0
_.d=$
_.a=e},
ah(d){return new A.Hn(d)},
Hn:function Hn(d){this.a=d},
bF(d,e,f,g){var x=J.bb(d),w=x.gt(d)
x=f==null?x.gt(d):g+f
return new A.fG(d,g,Math.min(w,x),g,e)},
bI(d,e,f){var x=d.a,w=d.d,v=J.bE(x),u=e==null?d.c:d.d+f+e
return new A.fG(x,d.b,Math.min(v,u),w+f,d.e)},
fG:function fG(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
IR(d,e){return new A.ay9(d,new Uint8Array(e))},
ay9:function ay9(d,e){this.a=0
this.b=d
this.c=e},
Bg:function Bg(d,e){this.a=d
this.b=e},
J5(d){return new A.a0Q(d)},
a0Q:function a0Q(d){this.a=d},
l1:function l1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bsH(d,e,f,g,h,i){var x=new A.ayD(B.av(y.U),B.av(y.v))
x.aql(!0,e,f,!1,!1,i)
return x},
ayJ:function ayJ(d,e){this.a=d
this.b=e},
ayD:function ayD(d,e){var _=this
_.b=1
_.c=d
_.e=_.d=$
_.y=null
_.Q=e
_.as=null},
ayF:function ayF(d){this.a=d},
ayE:function ayE(){},
ayG:function ayG(d,e){this.a=d
this.b=e},
be7(d){var x,w,v,u,t,s,r,q=null,p=J.qe(D.D.gY(d),d.byteOffset,d.byteLength)
for(x=q,w=0;v=q,u=q,t=q,w<p.byteLength;){while(p.getUint8(w)===255)++w
s=p.getUint8(w);++w
if(s===216)continue
if(s===217)break
if(208<=s&&s<=215)continue
if(s===1)continue
r=p.getUint16(w,!1)
w+=2
if(s>=192&&s<=194){u=p.getUint16(w+1,!1)
v=p.getUint16(w+3,!1)
t=p.getUint8(w+5)
break}if(s===238&&r>=14)if(p.getUint8(w)===65&&p.getUint8(w+1)===100&&p.getUint8(w+2)===111&&p.getUint8(w+3)===98&&p.getUint8(w+4)===101)x=p.getUint8(w+11)
w+=r-2}if(u==null)throw B.f("Unable to find a Jpeg image in the file")
return new A.ayI(v,u,t,x,A.bsK(p))},
bsK(d){var x,w
if(d.getUint8(0)!==255||d.getUint8(1)!==216)return B.u(y.z,y.A)
x=d.byteLength
for(w=2;w<x;){if(d.getUint8(w)!==255)return B.u(y.z,y.A)
if(d.getUint8(w+1)===225)return A.bsL(d,w+4)
else w+=2+d.getUint16(w+2,!1)}return B.u(y.z,y.A)},
be9(d,e,f,g){var x,w,v,u=D.bO===g,t=d.getUint16(f,u),s=B.u(y.z,y.A)
for(x=0;x<t;++x){w=f+x*12+2
v=C.bc_.h(0,d.getUint16(w,u))
if(v!=null)s.l(0,v,A.bsM(d,w,e,f,g))}return s},
bsM(d,e,f,g,h){var x,w,v,u,t=D.bO===h,s=d.getUint16(e+2,t),r=d.getUint32(e+4,t),q=e+8,p=d.getUint32(q,t)+f
switch(s){case 1:case 7:if(r===1)return d.getUint8(q)
if(r>4)q=p
x=new Uint8Array(r)
for(w=0;w<r;++w)x[w]=d.getUint8(q+w)
return x
case 2:if(r>4)q=p
return A.be8(d,q,r-1)
case 3:if(r===1)return d.getUint16(q,t)
if(r>2)q=p
x=new Uint16Array(r)
for(w=0;w<r;++w)x[w]=d.getUint16(q+w*2,t)
return x
case 4:if(r===1)return d.getUint32(q,t)
x=new Uint32Array(r)
for(w=0;w<r;++w)x[w]=d.getUint32(p+w*4,t)
return x
case 5:if(r===1)return B.b([d.getUint32(p,t),d.getUint32(p+4,t)],y.t)
x=B.b([],y.S)
for(v=y.t,w=0;w<r;++w){u=p+w*8
x.push(B.b([d.getUint32(u,t),d.getUint32(u+4,t)],v))}return x
case 9:if(r===1)return d.getInt32(q,t)
x=new Int32Array(r)
for(w=0;w<r;++w)x[w]=d.getInt32(p+w*4,t)
return x
case 10:if(r===1)return B.b([d.getInt32(p,t),d.getInt32(p+4,t)],y.t)
x=B.b([],y.S)
for(v=y.t,w=0;w<r;++w){u=p+w*8
x.push(B.b([d.getInt32(u,t),d.getInt32(u+4,t)],v))}return x
case 11:if(r===1)return d.getFloat32(q,t)
x=new Float32Array(r)
for(w=0;w<r;++w)x[w]=d.getFloat32(p+w*4,t)
return x
case 12:if(r===1)return d.getFloat64(q,t)
x=new Float64Array(r)
for(w=0;w<r;++w)x[w]=d.getFloat64(p+w*8,t)
return x}},
be8(d,e,f){var x,w=J.hu(f,y.p)
for(x=0;x<f;++x)w[x]=d.getUint8(e+x)
return D.bi.V3(w,!0)},
bsL(d,e){var x,w,v,u,t,s=null
if(A.be8(d,e,4)!=="Exif")return s
x=e+6
if(d.getUint16(x,!1)===18761)w=D.bO
else{if(d.getUint16(x,!1)!==19789)return s
w=D.kr}v=D.bO===w
if(d.getUint16(x+2,v)!==42)return s
u=d.getUint32(x+4,v)
if(u<8)return s
t=A.be9(d,x,x+u,w)
if(t.am(C.wl))t.I(0,A.be9(d,x,B.aS(x+t.h(0,C.wl)),w))
return t},
ayI:function ayI(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b1:function b1(d,e){this.a=d
this.b=e},
J6(d,e,f,g,h,i,j,k){var x=e==null?f:e,w=g==null?k:g,v=d==null?j-h:d
return new A.nw(h,k,f,j,x,w,v,i==null?h:i)},
be1(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
if(d.ga9(d))return C.lM
x=B.cp()
w=B.cp()
for(v=d.gV(d),u=k,t=u,s=t,r=s,q=r,p=q,o=0;v.q();){n=v.gM()
if(u==null)u=n.w
if(p==null)p=n.a
m=n.r
l=m>0?e:0
w.b=l
o+=m+l
x.b=m-n.d
m=q==null?n.b:q
q=Math.min(m,n.b)
m=r==null?n.c:r
r=Math.max(m,n.c)
m=t==null?n.f:t
t=Math.min(m,n.f)
m=s==null?n.e:s
s=Math.max(m,n.e)}p.toString
q.toString
v=x.c5()
n=w.c5()
r.toString
return A.J6(o-w.c5(),s,r,t,p,u,o-v-n,q)},
nw:function nw(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
b78(d){var x=y.N,w=y.p,v=y.t
w=new A.aHl(d,B.u(x,w),B.u(x,w),B.u(w,w),B.b([],v),B.b([],v),B.u(w,y.R),B.u(w,y.bS))
w.aqA(d)
return w},
aHm:function aHm(d,e){this.a=d
this.b=e},
lj:function lj(d,e,f){this.a=d
this.b=e
this.c=f},
a4D:function a4D(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.y=j
_.z=k},
aHl:function aHl(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
aHn:function aHn(d){this.a=d},
aHo:function aHo(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aHp:function aHp(d){this.a=d},
aHq:function aHq(d){this.a=d},
wc(d,e){var x=B.b([],e.i("r<0>"))
if(d!=null)D.l.I(x,d)
return new A.kf(x,e.i("kf<0>"))},
be_(d){var x=B.a_(d).i("aj<1,dB>")
x=B.P(new B.aj(d,new A.ayy(),x),x.i("aM.E"))
return A.wc(x,y.T)},
wd(d){var x=y.eq,w=J.u2(d,new A.ayx(),x)
w=B.P(w,w.$ti.i("aM.E"))
return A.wc(w,x)},
kf:function kf(d,e){this.a=d
this.$ti=e},
ayy:function ayy(){},
ayx:function ayx(){},
aje:function aje(){},
bN:function bN(){},
we:function we(d){this.a=d},
a0P:function a0P(){},
AS(d,e){var x=B.u(y.N,e)
if(d!=null)x.I(0,d)
return new A.cf(x,e.i("cf<0>"))},
iO(d,e){return new A.cf(d,e.i("cf<0>"))},
ayz(d){var x=y.T
return A.iO(d.tX(0,new A.ayA(),y.N,x),x)},
cf:function cf(d,e){this.a=d
this.$ti=e},
ayA:function ayA(){},
ayB:function ayB(){},
ayC:function ayC(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
be0(d,e,f,g,h){var x,w
if(e==null)x=new Uint8Array(0)
else x=e
w=h==null?B.u(y.N,y.K):h
return new A.J4(x,g,f,d,w)},
J4:function J4(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
dB:function dB(d,e){this.a=d
this.b=e},
cz:function cz(d){this.a=d},
bsN(d){var x,w,v=D.n.aI(d,5)
if(D.p.n(v,".")){x=v.length-1
while(w=v[x],w==="0")--x
v=D.p.av(v,0,(w==="."?x-1:x)+1)}return v},
Ja(d,e){var x,w,v,u
if(B.lx(e)){if(e>=0){$.b9o()
x=e<4096}else x=!1
if(x){x=$.b9o()
w=x[e]
if(w==null){w=D.e.k(e)
x[e]=w
x=w}else x=w
d.cp(new B.b2(x))}else d.cp(new B.b2(D.e.k(e)))
return}if(e===0){d.cp(new B.b2(D.n.gnk(e)?"-0":"0"))
return}v=$.b6a.h(0,e)
if(v!=null){d.cp(new B.b2(v))
return}u=A.bsN(e)
if($.b6a.a<65536)$.b6a.l(0,e,u)
d.cp(new B.b2(u))},
cP:function cP(d){this.a=d},
fJ:function fJ(d){this.a=d},
ayQ:function ayQ(d,e){this.a=d
this.b=e},
a0W:function a0W(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dU:function dU(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.md$=h
_.me$=i
_.mf$=j
_.mg$=k
_.$ti=l},
abR:function abR(){},
wf:function wf(d){this.a=d
this.b=0},
a0Y(d){var x,w
try{x=D.nL.eo(d)
return x}catch(w){x=new Uint8Array(B.b0(D.l.a3(B.b([254,255],y.t),A.bsR(d))))
return x}},
bsR(d){var x,w,v,u,t,s=B.b([],y.t),r=new A.ayM(s)
for(x=new B.b2(d),w=y.V,x=new B.bf(x,x.gt(0),w.i("bf<b5.E>")),w=w.i("b5.E");x.q();){v=x.d
if(v==null)v=w.a(v)
if(!(v>=0&&v<55296))u=v>57343&&v<=65535
else u=!0
if(u)r.$1(v)
else if(v>65535&&v<=1114111){t=v-65536
r.$1(55296+(t>>>10&1023))
r.$1(56320+(t&1023))}else r.$1(65533)}return s},
a0X:function a0X(d,e){this.a=d
this.b=e},
jt:function jt(d,e,f){this.a=d
this.b=e
this.c=f},
ayM:function ayM(d){this.a=d},
a0O:function a0O(d,e){this.a=d
this.b=e},
l2:function l2(d,e,f,g){var _=this
_.c=d
_.e=e
_.a=f
_.b=g},
ayU:function ayU(d,e){this.a=d
this.b=e},
a1_:function a1_(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.md$=g
_.me$=h
_.mf$=i
_.mg$=j},
ayT:function ayT(){},
ayR:function ayR(){},
ayS:function ayS(){},
abS:function abS(){},
a0S:function a0S(d,e,f,g,h,i,j,k,l,m){var _=this
_.cx=d
_.x=e
_.y=!0
_.a=f
_.b=g
_.c=h
_.d=i
_.md$=j
_.me$=k
_.mf$=l
_.mg$=m},
ayN:function ayN(d,e){this.a=d
this.b=e},
Dy:function Dy(d){this.a=d},
a0T:function a0T(d,e,f){var _=this
_.b=$
_.c=d
_.d=e
_.e=f},
a0N:function a0N(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.cx=d
_.db=null
_.fr=e
_.x=f
_.y=!0
_.a=g
_.b=h
_.c=i
_.d=j
_.md$=k
_.me$=l
_.mf$=m
_.mg$=n},
kg:function kg(){},
a0R:function a0R(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.cx=d
_.cy=e
_.x=f
_.y=!0
_.a=g
_.b=h
_.c=i
_.d=j
_.md$=k
_.me$=l
_.mf$=m
_.mg$=n},
ayH:function ayH(){},
bsI(d,e,f,g,h,i){var x,w,v,u,t=A.b69(d,i,f,h),s=t.c.a
s.l(0,"/BitsPerComponent",C.wp)
s.l(0,"/Name",new A.cz("/I"+t.a))
s.l(0,"/ColorSpace",C.wn)
s.l(0,"/SMask",new A.dB(A.bsJ(d,g,i,f,h).a,0))
x=i*f
w=new Uint8Array(x*3)
for(v=0;v<x;++v){s=v*3
u=v*4
w[s]=g[u]
w[s+1]=g[u+1]
w[s+2]=g[u+2]}t.cx.cp(w)
return t},
be6(d,e){var x,w,v="/ColorSpace",u=A.be7(e),t=u.a
t.toString
x=u.geK()
w=A.b69(d,t,u.b,x)
t=w.c.a
t.l(0,"/BitsPerComponent",C.wp)
t.l(0,"/Name",new A.cz("/I"+w.a))
t.l(0,"/Intent",C.bhA)
t.l(0,"/Filter",C.bhD)
x=u.c
if(x===4){t.l(0,v,C.bhF)
if(u.d!==0)t.l(0,"/Decode",A.wd(B.b([1,0,1,0,1,0,1,0],y.t)))}else if(x===3)t.l(0,v,C.wn)
else t.l(0,v,C.T3)
w.cx.cp(e)
return w},
be5(d,e,f){var x=e.UH(C.a5,!0,4).cE(),w=e.gbD()
return A.bsI(d,!0,e.gaz(),x,f,w)},
be4(d,e){var x
if(A.atd(!0,null).i1(e))return A.be6(d,e)
x=A.biU(e)
if(x==null)throw B.f("Unable to decode image")
return A.be5(d,x,C.i6)},
bsJ(d,e,f,g,h){var x,w,v,u=A.b69(d,f,g,h),t=u.c.a
t.l(0,"/BitsPerComponent",C.wp)
t.l(0,"/Name",new A.cz("/I"+u.a))
t.l(0,"/ColorSpace",C.T3)
x=f*g
w=new Uint8Array(x)
for(v=0;v<x;++v)w[v]=e[v*4+3]
u.cx.cp(w)
return u},
b69(d,e,f,g){var x,w=new Uint8Array(4096),v=y.K,u=B.u(y.N,v)
u.l(0,"/Type",new A.cz("/XObject"))
v=A.iO(u,v)
u=d.b++
x=d.e
x===$&&B.a()
x=new A.J8(e,f,g,new A.wf(w),!0,d,u,0,v,x,B.b([],y.s),null,null,0)
d.c.H(0,x)
x.aqn(d,"/Image",!0)
v=v.a
v.l(0,"/Width",new A.cP(e))
v.l(0,"/Height",new A.cP(f))
return x},
m4:function m4(d,e){this.a=d
this.b=e},
J8:function J8(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
_.x1=d
_.y1=e
_.y2=f
_.cx=g
_.cy=h
_.x=i
_.y=!0
_.a=j
_.b=k
_.c=l
_.d=m
_.md$=n
_.me$=o
_.mf$=p
_.mg$=q},
bea(d,e,f,g,h){var x=d.b++,w=d.e
w===$&&B.a()
w=new A.ed(d,x,e,g,w,B.b([],y.s),null,null,0,h.i("ed<0>"))
d.c.H(0,w)
return w},
ed:function ed(d,e,f,g,h,i,j,k,l,m){var _=this
_.x=d
_.y=!0
_.a=e
_.b=f
_.c=g
_.d=h
_.md$=i
_.me$=j
_.mf$=k
_.mg$=l
_.$ti=m},
beb(d,e,f){var x,w=new Uint8Array(4096),v=y.K,u=B.u(y.N,v)
if(f!=null)u.l(0,"/Type",new A.cz(f))
v=A.iO(u,v)
u=d.b++
x=d.e
x===$&&B.a()
x=new A.AT(new A.wf(w),e,d,u,0,v,x,B.b([],y.s),null,null,0)
d.c.H(0,x)
return x},
AT:function AT(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.cx=d
_.cy=e
_.x=f
_.y=!0
_.a=g
_.b=h
_.c=i
_.d=j
_.md$=k
_.me$=l
_.mf$=m
_.mg$=n},
bsO(d,e,f){var x,w,v=B.b([],y.eG),u=B.b([],y.fX),t=y.N,s=y.K
s=A.iO(B.af(["/Type",C.bhx],t,s),s)
x=d.b++
w=d.e
w===$&&B.a()
w=new A.Jb(f,v,u,B.u(y.U,y.d5),!1,!1,B.u(t,y.v),B.u(t,y.ew),B.u(t,y.aY),B.u(t,y.bE),!1,d,x,0,s,w,B.b([],y.s),null,null,0)
d.c.H(0,w)
v=d.d
v===$&&B.a()
v.cx.cx.push(w)
return w},
ayK:function ayK(d,e){this.a=d
this.b=e},
Jb:function Jb(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w){var _=this
_.cx=d
_.db=e
_.dx=f
_.dy=g
_.b1C$=h
_.b1D$=i
_.aee$=j
_.aU5$=k
_.aU6$=l
_.aef$=m
_.zu$=n
_.x=o
_.y=!0
_.a=p
_.b=q
_.c=r
_.d=s
_.md$=t
_.me$=u
_.mf$=v
_.mg$=w},
ayL:function ayL(){},
OX:function OX(){},
a0V:function a0V(d,e,f,g,h,i,j,k,l,m){var _=this
_.cx=d
_.x=e
_.y=!0
_.a=f
_.b=g
_.c=h
_.d=i
_.md$=j
_.me$=k
_.mf$=l
_.mg$=m},
bsS(d,e,f){var x,w,v,u=null,t=y.p,s=A.b78(e),r=y.N,q=y.K,p=A.iO(B.af(["/Type",C.wo],r,q),q),o=d.b++,n=d.e
n===$&&B.a()
x=y.s
p=new A.AU(s,B.u(t,t),"/TrueType",d,o,0,p,n,B.b([],x),u,u,0)
o=d.c
o.H(0,p)
d.Q.H(0,p)
p.k4=A.beb(d,!0,u)
t=B.b([0],y.t)
s=new Uint8Array(4096)
w=A.iO(B.u(r,q),q)
v=d.b++
t=new A.a0Z(t,!1,new A.wf(s),!1,d,v,0,w,n,B.b([],x),u,u,0)
o.H(0,t)
p.k2=t
t=p.k4
r=A.iO(B.af(["/Type",C.T2],r,q),q)
s=d.b++
t=new A.a0R(t,p,d,s,0,r,n,B.b([],x),u,u,0)
o.H(0,t)
p.k3=t
p.ok=A.bea(d,0,u,A.wc(u,q),y.B)
return p},
AU:function AU(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.ok=_.k4=_.k3=_.k2=$
_.p1=d
_.p2=e
_.p3=0
_.cx=f
_.x=g
_.y=!0
_.a=h
_.b=i
_.c=j
_.d=k
_.md$=l
_.me$=m
_.mf$=n
_.mg$=o},
ayO:function ayO(d){this.a=d},
a0Z:function a0Z(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
_.k3=d
_.k4=e
_.cx=f
_.cy=g
_.x=h
_.y=!0
_.a=i
_.b=j
_.c=k
_.d=l
_.md$=m
_.me$=n
_.mf$=o
_.mg$=p},
AV:function AV(){},
a0U:function a0U(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dJ:function dJ(d,e){this.a=d
this.b=e},
b6b:function b6b(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b61(d){return new Int16Array(B.b0(d))},
bdC(d){return new Int8Array(d)},
bvA(d){throw B.f(B.bO("Uint64List not supported on the web."))},
bfD(d){return J.j9(d,0,null)},
bqt(d){return J.b4e(d,0,null)},
bqu(d){return d.U5(0,0,null)},
bC6(d){var x,w=d.c
try{if(A.bA5(d,w)){x=A.b4s("Invalid gzip header checksum")
throw B.f(x)}}finally{d.c=w}},
bA5(d,e){var x,w,v,u,t,s,r,q,p,o
if(d.gt(0)<10)return!1
if(d.bh()!==31||d.bh()!==139||d.bh()!==8)return!1
x=d.bh()
if((x&2)===0)return!1
d.i9(0,6)
if((x&4)!==0){if(d.gt(0)<2)return!1
w=(d.bh()|d.bh()<<8)>>>0
if(d.gt(0)<w)return!1
d.i9(0,w)}for(v=0;v<2;++v)if((x&C.aRs[v])!==0)for(;;){u=d.c
t=d.d
t===$&&B.a()
if(u<t){t=d.b
t.toString
d.c=u+1
u=t[u]!==0}else u=!1
if(!u)break}if(d.gt(0)<2)return!1
s=d.c
u=d.bh()
t=d.bh()
d.c=e
for(r=s-e,q=d.f,p=0;r>0;){o=Math.min(r,8192)
p=A.eF(d.a_8(o<q?o:q).cE(),p)
r-=o}return(p&65535)!==(u|t<<8)>>>0},
biJ(d,e){var x,w,v,u,t=d.gcK()
try{x=d.gt(d)
if(x<=0)return
u=x<65536?x:65536
w=new Uint8Array(u)
while(!d.gEo()){v=d.wy(w,0,J.bE(w))
if(v<=0)break
e.q2(w,v)}}finally{d.x9(t)}},
bCQ(d){var x=A.b8F(d.e_(d.gt(0)).cE(),1)
return x},
b8F(d,e){var x=A.byo(d,e)
return x},
byo(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=e&65535,l=e>>>16,k=d.length
for(x=0;k>0;){w=k<3800?k:3800
k-=w
v=x+w
u=v-8
for(;x<=u;m=n){m+=d[x]
t=m+d[x+1]
s=t+d[x+2]
r=s+d[x+3]
q=r+d[x+4]
p=q+d[x+5]
o=p+d[x+6]
n=o+d[x+7]
l=l+m+t+s+r+q+p+o+n
x+=8}for(;x<v;++x){m+=d[x]
l+=m}m=D.e.R(m,65521)
l=D.e.R(l,65521)}return(l<<16|m)>>>0},
eF(d,e){var x,w,v,u
if(y.D.b(d)&&d.length>=32)return A.bz8(d,e)
x=J.bb(d)
w=x.gt(d)
e^=4294967295
for(v=0;w>=8;){u=v+1
e=C.f1[(e^x.h(d,v))&255]^e>>>8
v=u+1
e=C.f1[(e^x.h(d,u))&255]^e>>>8
u=v+1
e=C.f1[(e^x.h(d,v))&255]^e>>>8
v=u+1
e=C.f1[(e^x.h(d,u))&255]^e>>>8
u=v+1
e=C.f1[(e^x.h(d,v))&255]^e>>>8
v=u+1
e=C.f1[(e^x.h(d,u))&255]^e>>>8
u=v+1
e=C.f1[(e^x.h(d,v))&255]^e>>>8
v=u+1
e=C.f1[(e^x.h(d,u))&255]^e>>>8
w-=8}if(w>0)do{u=v+1
e=C.f1[(e^x.h(d,v))&255]^e>>>8
if(--w,w>0){v=u
continue}else break}while(!0)
return(e^4294967295)>>>0},
byJ(d){var x,w,v,u,t,s=new Uint32Array(8192)
for(x=0;x<256;++x)s[x]=d[x]
for(w=1;w<32;++w)for(v=(w-1)*256,u=w*256,x=0;x<256;++x){t=s[v+x]
s[u+x]=(t>>>8^s[t&255])>>>0}return s},
bz8(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=$.bis
if(j==null)j=$.bis=A.byJ(C.f1)
x=d.length
w=J.qe(D.D.gY(d),d.byteOffset,x)
v=e^4294967295
u=x-32
for(t=0;t<=u;){s=v^w.getUint32(t,!0)
r=w.getUint32(t+4,!0)
q=w.getUint32(t+8,!0)
p=w.getUint32(t+12,!0)
o=w.getUint32(t+16,!0)
n=w.getUint32(t+20,!0)
m=w.getUint32(t+24,!0)
l=w.getUint32(t+28,!0)
v=j[7936+(s&255)]^j[7680+(s>>>8&255)]^j[7424+(s>>>16&255)]^j[7168+(s>>>24)]^j[6912+(r&255)]^j[6656+(r>>>8&255)]^j[6400+(r>>>16&255)]^j[6144+(r>>>24)]^j[5888+(q&255)]^j[5632+(q>>>8&255)]^j[5376+(q>>>16&255)]^j[5120+(q>>>24)]^j[4864+(p&255)]^j[4608+(p>>>8&255)]^j[4352+(p>>>16&255)]^j[4096+(p>>>24)]^j[3840+(o&255)]^j[3584+(o>>>8&255)]^j[3328+(o>>>16&255)]^j[3072+(o>>>24)]^j[2816+(n&255)]^j[2560+(n>>>8&255)]^j[2304+(n>>>16&255)]^j[2048+(n>>>24)]^j[1792+(m&255)]^j[1536+(m>>>8&255)]^j[1280+(m>>>16&255)]^j[1024+(m>>>24)]^j[768+(l&255)]^j[512+(l>>>8&255)]^j[256+(l>>>16&255)]^j[l>>>24]
t+=32}for(;t<x;t=k){k=t+1
v=j[(v^d[t])&255]^v>>>8}return(v^4294967295)>>>0},
b8u(d,e,f,g,h,i,j,k,l,m,n){var x,w,v,u,t,s,r,q
if(m==null)m=0
if(n==null)n=0
if(l==null)l=e.gbD()
if(k==null)k=e.gaz()
if(h==null)h=d.gbD()<e.gbD()?d.gbD():e.gbD()
if(g==null)g=d.gaz()<e.gaz()?d.gaz():e.gaz()
x=f===C.mG
if(!x&&d.gom())d=A.bjY(d)
w=k/g
v=l/h
u=y.p
t=J.hV(g,u)
for(s=0;s<g;++s)t[s]=n+D.n.A(s*w)
r=J.hV(h,u)
for(q=0;q<h;++q)r[q]=m+D.n.A(q*v)
if(x)A.bzn(e,d,i,j,h,g,r,t,null,C.z0)
else A.bz_(e,d,i,j,h,g,r,t,f,!1,null,C.z0)
return d},
bzn(a1,a2,a3,a4,a5,a6,a7,a8,a9,b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=a2.gbD(),d=a2.gaz(),a0=A.ly(a1)
if(a0>0&&A.ly(a2)===a0&&a1.gc3()===a2.gc3()&&a1.gom()===a2.gom()&&a3>=0&&a4>=0){x=a1.cE()
w=a2.cE()
v=a1.a.ghE()
u=a2.a.ghE()
t=Math.min(a5,e-a3)
s=w.$flags|0
r=a3*a0
q=0
for(;;){if(!(q<a6&&a4+q<d))break
p=a8[q]*v
o=(a4+q)*u+r
for(n=0;n<t;++n){m=p+a7[n]*a0
for(l=0;l<a0;++l,o=k){k=o+1
j=x[m+l]
s&2&&B.c(w)
w[o]=j}}++q}return}for(i=null,q=0;q<a6;++q)for(h=a4+q,s=h>=d,n=0;n<a5;++n){g=a3+n
if(g>=e||s)continue
r=a7[n]
j=a8[q]
f=a1.a
i=f==null?null:f.cu(r,j,i)
if(i==null)i=new A.dp()
a2.x8(g,h,i)}},
bz_(d,e,f,g,h,i,j,k,l,m,n,o){var x,w,v,u,t,s,r
for(x=null,w=0;w<i;++w)for(v=g+w,u=0;u<h;++u){t=j[u]
s=k[w]
r=d.a
x=r==null?null:r.cu(t,s,x)
if(x==null)x=new A.dp()
A.bCA(e,f+u,v,x,null,l,!1,n,o)}},
bCA(a6,a7,a8,a9,b0,b1,b2,b3,b4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
if(!a6.afN(a7,a8))return a6
if(b1===C.mG||a6.gom())if(a6.afN(a7,a8)){a6.j4(a7,a8).k0(a9)
return a6}x=a9.geS()
w=a9.geT()
v=a9.geX()
u=a9.gt(a9)<4?1:a9.gdw()
t=b0==null?u:b0
if(t===0)return a6
s=a6.j4(a7,a8)
r=s.geS()
q=s.geT()
p=s.geX()
o=s.gdw()
switch(b1.a){case 0:return a6
case 1:break
case 2:x=Math.max(r,x)
w=Math.max(q,w)
v=Math.max(p,v)
break
case 3:x=1-(1-x)*(1-r)
w=1-(1-w)*(1-q)
v=1-(1-v)*(1-p)
break
case 4:n=t*o
m=1-o
l=1-t
k=x*m+r*l
j=w*m+q*l
i=v*m+p*l
l=D.n.aM(t,0.01,1)
m=t<0
h=m?0:1
g=D.n.aM(x/l*h,0,0.99)
h=D.n.aM(t,0.01,1)
l=m?0:1
f=D.n.aM(w/h*l,0,0.99)
l=D.n.aM(t,0.01,1)
m=m?0:1
e=D.n.aM(v/l*m,0,0.99)
m=r*t
l=q*t
h=p*t
d=n<x*o+m?0:1
a0=n<w*o+l?0:1
a1=n<v*o+h?0:1
x=(n+k)*(1-d)+(m/(1-g)+k)*d
w=(n+j)*(1-a0)+(l/(1-f)+j)*a0
v=(n+i)*(1-a1)+(h/(1-e)+i)*a1
break
case 5:x=r+x
w=q+w
v=p+v
break
case 6:x=Math.min(r,x)
w=Math.min(q,w)
v=Math.min(p,v)
break
case 7:x=r*x
w=q*w
v=p*v
break
case 8:x=x!==0?1-(1-r)/x:0
w=w!==0?1-(1-q)/w:0
v=v!==0?1-(1-p)/v:0
break
case 9:m=1-o
l=1-t
h=x*m
a2=r*l
x=2*r<o?2*x*r+h+a2:t*o-2*(o-r)*(t-x)+h+a2
h=w*m
a2=q*l
w=2*q<o?2*w*q+h+a2:t*o-2*(o-q)*(t-w)+h+a2
m=v*m
l=p*l
v=2*p<o?2*v*p+m+l:t*o-2*(o-p)*(t-v)+m+l
break
case 10:m=o===0
if(m)x=0
else{l=r/o
x=r*(t*l+2*x*(1-l))+x*(1-o)+r*(1-t)}if(m)w=0
else{l=q/o
w=q*(t*l+2*w*(1-l))+w*(1-o)+q*(1-t)}if(m)v=0
else{m=p/o
v=p*(t*m+2*v*(1-m))+v*(1-o)+p*(1-t)}break
case 11:m=2*x
l=1-o
h=1-t
a2=x*l
a3=r*h
x=m<t?m*r+a2+a3:t*o-2*(o-r)*(t-x)+a2+a3
m=2*w
a2=w*l
a3=q*h
w=m<t?m*q+a2+a3:t*o-2*(o-q)*(t-w)+a2+a3
m=2*v
l=v*l
h=p*h
v=m<t?m*p+l+h:t*o-2*(o-p)*(t-v)+l+h
break
case 12:x=Math.abs(x-r)
w=Math.abs(w-q)
v=Math.abs(v-p)
break
case 13:x=r-x
w=q-w
v=p-v
break
case 14:x=x!==0?r/x:0
w=w!==0?q/w:0
v=v!==0?p/v:0
break}a4=1-t
u=t+o*a4
a5=u>0?1/u:0
s.seS((x*t+r*o*a4)*a5)
s.seT((w*t+q*o*a4)*a5)
s.seX((v*t+p*o*a4)*a5)
s.sdw(u)
return a6},
biY(d,e,f,a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
if(e&&f.ga8()===0)return d
x=Math.min(a0,a1)
w=Math.min(a2,a3)
v=Math.max(a0,a1)
u=Math.max(a2,a3)
if(v<0||u<0||x>=d.gbD()||w>=d.gaz())return d
t=Math.max(x,0)
s=Math.max(w,0)
r=Math.min(v,d.gbD()-1)-t+1
q=Math.min(u,d.gaz()-1)-s+1
if(e)p=f.ga8()===255
else p=!0
if(p){o=d.a.lF(0,t,s,r,q)
for(p=o.a;o.q();)p.k0(f)}else{n=f.ga8()/255
o=d.a.lF(0,t,s,r,q)
for(p=f.a,m=p.length,l=m>2,k=m===2,m=m>1,j=o.a;o.q();){i=j.ga0()
h=!D.D.ga9(p)?p[0]:0
g=1-n
j.sa0(i*g+h*n)
h=j.gah()
if(k)i=p[0]
else i=m?p[1]:0
j.sah(h*g+i*n)
i=j.gaj()
if(k)h=p[0]
else h=l?p[2]:0
j.saj(i*g+h*n)
j.sa8(j.ga8()+(j.gaR()-j.ga8())*n)}}return d},
dk(d){var x,w,v
try{w=d.$0()
return w}catch(v){x=B.ak(v)
if(x instanceof A.Hn)throw v
throw B.f(A.ah("Invalid image data: "+B.l(x)))}},
bqm(a4,a5,a6,a7,a8,a9,b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=b0<16384,a3=a6>a8?a8:a6
for(x=1;x<=a3;)x=x<<1>>>0
x=x>>>1
w=x>>>1
v=B.b([0,0],y.t)
for(u=a4.$flags|0,t=x,x=w;x>=1;t=x,x=w){s=a5+a9*(a8-t)
r=a9*x
q=a9*t
p=a7*x
o=a7*t
for(n=(a6&x)>>>0!==0,m=a7*(a6-t),l=a5;l<=s;l+=q){k=l+m
for(j=l;j<=k;j+=o){i=j+p
h=j+r
g=h+p
if(a2){A.GI(a4[j],a4[h],v)
f=v[0]
e=v[1]
A.GI(a4[i],a4[g],v)
d=v[0]
a0=v[1]
A.GI(f,d,v)
a1=v[0]
u&2&&B.c(a4)
a4[j]=a1
a4[i]=v[1]
A.GI(e,a0,v)
a4[h]=v[0]
a4[g]=v[1]}else{A.GJ(a4[j],a4[h],v)
f=v[0]
e=v[1]
A.GJ(a4[i],a4[g],v)
d=v[0]
a0=v[1]
A.GJ(f,d,v)
a1=v[0]
u&2&&B.c(a4)
a4[j]=a1
a4[i]=v[1]
A.GJ(e,a0,v)
a4[h]=v[0]
a4[g]=v[1]}}if(n){h=j+r
if(a2){A.GI(a4[j],a4[h],v)
f=v[0]
a1=v[1]
u&2&&B.c(a4)
a4[h]=a1}else{A.GJ(a4[j],a4[h],v)
f=v[0]
a1=v[1]
u&2&&B.c(a4)
a4[h]=a1}u&2&&B.c(a4)
a4[j]=f}}if((a8&x)>>>0!==0){k=l+m
for(j=l;j<=k;j+=o){i=j+p
if(a2){A.GI(a4[j],a4[i],v)
f=v[0]
n=v[1]
u&2&&B.c(a4)
a4[i]=n}else{A.GJ(a4[j],a4[i],v)
f=v[0]
n=v[1]
u&2&&B.c(a4)
a4[i]=n}u&2&&B.c(a4)
a4[j]=f}}w=x>>>1}},
GI(d,e,f){var x,w,v,u,t=$.iz()
t.$flags&2&&B.c(t)
t[0]=d
x=$.j7()
w=x[0]
t[0]=e
v=x[0]
u=w+(v&1)+D.e.D(v,1)
f[0]=u
f[1]=u-v},
GJ(d,e,f){var x=d-D.e.D(e,1)&65535
f[1]=x
f[0]=e+x-32768&65535},
biZ(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=268435456,i=A.atd(!0,k)
if(i.i1(d))return i
x=A.b6l(k)
if(x.i1(d))return x
w=new A.ar4(j)
if(w.i1(d))return w
v=new A.aIb(j)
if(v.i1(d))return v
u=new A.aGX(j)
if(u.a7d(A.bF(d,!1,k,0),!0)!=null)return u
t=new A.aA3(j)
if(t.i1(d))return t
if(A.bql(d))return new A.app(j)
s=A.bnO(!1,k)
if(s.i1(d))return s
r=new A.X6(j)
if(r.i1(d))return r
q=new A.azB(j)
q.b=A.bF(d,!1,k,0)
if(A.bee(q.QA())!==C.qr)return q
p=new A.aGM(j)
o=A.bF(d,!1,k,0)
n=p.a=new A.a4v(C.qZ)
n.iJ(o)
if(n.ag9())return p
m=new A.asz(j)
if(m.i1(d))return m
l=new A.aAb(j)
if(l.i1(d))return l
return k},
biU(d){var x=A.biZ(d)
return x==null?null:x.kR(d,null)},
bDX(b1,b2,b3,b4,b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
if($.b81==null){x=new Uint8Array(768)
for(w=0;w<256;++w)x[256+w]=w
for(w=256;w<512;++w)x[256+w]=255
$.b81=x}for(v=b5.$flags|0,w=0;w<64;++w){u=b2[b3+w]
t=b1[w]
v&2&&B.c(b5)
b5[w]=u*t}for(s=0,w=0;w<8;++w,s+=8){u=1+s
t=b5[u]
if(t===0&&b5[2+s]===0&&b5[3+s]===0&&b5[4+s]===0&&b5[5+s]===0&&b5[6+s]===0&&b5[7+s]===0){u=D.e.D(5793*b5[s]+512,10)
r=(u&2147483647)-((u&2147483648)>>>0)
v&2&&B.c(b5)
b5[s]=r
b5[s+1]=r
b5[s+2]=r
b5[s+3]=r
b5[s+4]=r
b5[s+5]=r
b5[s+6]=r
b5[s+7]=r
continue}q=D.e.D(5793*b5[s]+128,8)
p=(q&2147483647)-((q&2147483648)>>>0)
q=4+s
o=D.e.D(5793*b5[q]+128,8)
n=(o&2147483647)-((o&2147483648)>>>0)
o=2+s
m=b5[o]
l=6+s
k=b5[l]
j=7+s
i=b5[j]
h=D.e.D(2896*(t-i)+128,8)
g=(h&2147483647)-((h&2147483648)>>>0)
i=D.e.D(2896*(t+i)+128,8)
f=(i&2147483647)-((i&2147483648)>>>0)
i=3+s
t=b5[i]<<4
e=(t&2147483647)-((t&2147483648)>>>0)
t=5+s
h=b5[t]<<4
d=(h&2147483647)-((h&2147483648)>>>0)
h=D.e.D(p-n+1,1)
r=(h&2147483647)-((h&2147483648)>>>0)
h=D.e.D(p+n+1,1)
p=(h&2147483647)-((h&2147483648)>>>0)
h=D.e.D(m*3784+k*1567+128,8)
h=(h&2147483647)-((h&2147483648)>>>0)
a0=D.e.D(m*1567-k*3784+128,8)
m=(a0&2147483647)-((a0&2147483648)>>>0)
a0=D.e.D(g-d+1,1)
a0=(a0&2147483647)-((a0&2147483648)>>>0)
a1=D.e.D(g+d+1,1)
g=(a1&2147483647)-((a1&2147483648)>>>0)
a1=D.e.D(f+e+1,1)
a1=(a1&2147483647)-((a1&2147483648)>>>0)
a2=D.e.D(f-e+1,1)
e=(a2&2147483647)-((a2&2147483648)>>>0)
a2=D.e.D(p-h+1,1)
a2=(a2&2147483647)-((a2&2147483648)>>>0)
h=D.e.D(p+h+1,1)
p=(h&2147483647)-((h&2147483648)>>>0)
h=D.e.D(r-m+1,1)
h=(h&2147483647)-((h&2147483648)>>>0)
a3=D.e.D(r+m+1,1)
n=(a3&2147483647)-((a3&2147483648)>>>0)
a3=D.e.D(g*2276+a1*3406+2048,12)
r=(a3&2147483647)-((a3&2147483648)>>>0)
a1=D.e.D(g*3406-a1*2276+2048,12)
g=(a1&2147483647)-((a1&2147483648)>>>0)
a1=D.e.D(e*799+a0*4017+2048,12)
a1=(a1&2147483647)-((a1&2147483648)>>>0)
a0=D.e.D(e*4017-a0*799+2048,12)
e=(a0&2147483647)-((a0&2147483648)>>>0)
v&2&&B.c(b5)
b5[s]=p+r
b5[j]=p-r
b5[u]=n+a1
b5[l]=n-a1
b5[o]=h+e
b5[t]=h-e
b5[i]=a2+g
b5[q]=a2-g}for(w=0;w<8;++w){a4=8+w
a5=16+w
a6=24+w
a7=32+w
a8=40+w
a9=48+w
b0=56+w
u=b5[a4]
if(u===0&&b5[a5]===0&&b5[a6]===0&&b5[a7]===0&&b5[a8]===0&&b5[a9]===0&&b5[b0]===0){u=D.e.D(5793*b5[w]+8192,14)
r=(u&2147483647)-((u&2147483648)>>>0)
v&2&&B.c(b5)
b5[w]=r
b5[a4]=r
b5[a5]=r
b5[a6]=r
b5[a7]=r
b5[a8]=r
b5[a9]=r
b5[b0]=r
continue}t=D.e.D(5793*b5[w]+2048,12)
p=(t&2147483647)-((t&2147483648)>>>0)
t=D.e.D(5793*b5[a7]+2048,12)
n=(t&2147483647)-((t&2147483648)>>>0)
m=b5[a5]
k=b5[a9]
t=b5[b0]
q=D.e.D(2896*(u-t)+2048,12)
g=(q&2147483647)-((q&2147483648)>>>0)
t=D.e.D(2896*(u+t)+2048,12)
f=(t&2147483647)-((t&2147483648)>>>0)
e=b5[a6]
d=b5[a8]
t=D.e.D(p-n+1,1)
r=(t&2147483647)-((t&2147483648)>>>0)
t=D.e.D(p+n+1,1)
p=(t&2147483647)-((t&2147483648)>>>0)
t=D.e.D(m*3784+k*1567+2048,12)
u=(t&2147483647)-((t&2147483648)>>>0)
t=D.e.D(m*1567-k*3784+2048,12)
m=(t&2147483647)-((t&2147483648)>>>0)
t=D.e.D(g-d+1,1)
t=(t&2147483647)-((t&2147483648)>>>0)
q=D.e.D(g+d+1,1)
g=(q&2147483647)-((q&2147483648)>>>0)
q=D.e.D(f+e+1,1)
q=(q&2147483647)-((q&2147483648)>>>0)
o=D.e.D(f-e+1,1)
e=(o&2147483647)-((o&2147483648)>>>0)
o=D.e.D(p-u+1,1)
o=(o&2147483647)-((o&2147483648)>>>0)
u=D.e.D(p+u+1,1)
p=(u&2147483647)-((u&2147483648)>>>0)
u=D.e.D(r-m+1,1)
u=(u&2147483647)-((u&2147483648)>>>0)
l=D.e.D(r+m+1,1)
n=(l&2147483647)-((l&2147483648)>>>0)
l=D.e.D(g*2276+q*3406+2048,12)
r=(l&2147483647)-((l&2147483648)>>>0)
q=D.e.D(g*3406-q*2276+2048,12)
g=(q&2147483647)-((q&2147483648)>>>0)
q=D.e.D(e*799+t*4017+2048,12)
q=(q&2147483647)-((q&2147483648)>>>0)
t=D.e.D(e*4017-t*799+2048,12)
e=(t&2147483647)-((t&2147483648)>>>0)
v&2&&B.c(b5)
b5[w]=p+r
b5[b0]=p-r
b5[a4]=n+q
b5[a9]=n-q
b5[a5]=u+e
b5[a8]=u-e
b5[a6]=o+g
b5[a7]=o-g}for(v=$.b81,u=b4.$flags|0,w=0;w<64;++w){v.toString
t=D.e.D(b5[w]+8,4)
t=v[384+((t&2147483647)-((t&2147483648)>>>0))]
u&2&&B.c(b4)
b4[w]=t}},
Sm(d,e){return(d&65535)*e+((d>>>16)*e&65535)*65536>>>0},
bwt(d,e,f,g,h,i){A.bwq(i,d,e,f,g,h,!0,i)},
bwu(d,e,f,g,h,i){A.bwr(i,d,e,f,g,h,!0,i)},
bws(d,e,f,g,h,i){A.bwp(i,d,e,f,g,h,!0,i)},
CB(d,e,f,g,h){var x,w,v
for(x=0;x<g;++x){w=J.q(d.a,d.d+x)
v=J.q(e.a,e.d+x)
J.dc(f.a,f.d+x,w+v)}},
bwq(d,e,f,g,h,i,j,k){var x,w,v=null,u=h*g,t=h+i,s=A.bF(d,!1,v,u),r=A.bF(k,!1,v,u),q=A.bI(r,v,0)
if(h===0){r.l(0,0,J.q(s.a,s.d))
A.CB(A.bI(s,v,1),q,A.bI(r,v,1),e-1,!0)
q.d+=g
s.d+=g
r.d+=g
h=1}for(x=-g,w=e-1;h<t;){A.CB(s,A.bI(q,v,x),r,1,!0)
A.CB(A.bI(s,v,1),q,A.bI(r,v,1),w,!0);++h
q.d+=g
s.d+=g
r.d+=g}},
bwr(d,e,f,g,h,i,j,k){var x=null,w=h*g,v=h+i,u=A.bF(d,!1,x,w),t=A.bF(k,!1,x,w),s=A.bI(t,x,0)
if(h===0){t.l(0,0,J.q(u.a,u.d))
A.CB(A.bI(u,x,1),s,A.bI(t,x,1),e-1,!0)
u.d+=g
t.d+=g
h=1}else s.d-=g
while(h<v){A.CB(u,s,t,e,!0);++h
s.d+=g
u.d+=g
t.d+=g}},
bwp(d,e,f,g,h,i,j,k){var x,w,v,u,t,s=null,r=h*g,q=h+i,p=A.bF(d,!1,s,r),o=A.bF(k,!1,s,r),n=A.bI(o,s,0)
if(h===0){o.l(0,0,J.q(p.a,p.d))
A.CB(A.bI(p,s,1),n,A.bI(o,s,1),e-1,!0)
n.d+=g
p.d+=g
o.d+=g
h=1}for(x=-g;h<q;){A.CB(p,A.bI(n,s,x),o,1,!0)
for(w=1;w<e;++w){v=w-g
u=J.q(n.a,n.d+(w-1))+J.q(n.a,n.d+v)-J.q(n.a,n.d+(v-1))
if((u&4294967040)>>>0===0)t=u
else t=u<0?0:255
v=J.q(p.a,p.d+w)
J.dc(o.a,o.d+w,v+t)}++h
n.d+=g
p.d+=g
o.d+=g}},
ly(d){var x,w,v,u=d.a
if(u==null)return 0
x=u.gmY()
if(x==null)x=0
w=x*u.c
if((w&7)!==0)return 0
v=D.e.D(w,3)
return u.ghE()===d.gbD()*v?v:0},
bEh(d,e,f,g){var x,w,v,u,t,s
for(x=d.$flags|0,w=0;w<g;++w){v=e+w
u=d[v]
t=f+w
s=d[t]
x&2&&B.c(d)
d[v]=s
d[t]=u}},
bjH(d,e,f,g){var x,w
for(x=e+(f-1)*g,w=e;w<x;w+=g,x-=g)A.bEh(d,w,x,g)},
b8D(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0=a1.ghb().length
for(x=y.g,w=0;w<a0;++w){v=a1.x
u=(v===$?a1.x=B.b([],x):v)[w]
t=u.a
s=t==null
r=s?d:t.a
if(r==null)r=0
q=s?d:t.b
if(q==null)q=0
p=D.e.au(q,2)
if(!s){o=J.c9(t.gY(t))
if(o==null){t=u.a
t=t==null?d:t.gY(t)
if(t==null)t=D.D.gY(new Uint8Array(0))
o=J.c9(t)}n=u.a.ghE()
m=new Uint8Array(n)
for(l=q-1,k=0;k<p;++k,--l){j=k*n
i=l*n
D.D.ce(m,0,n,o,j)
D.D.ce(o,j,j+n,o,i)
D.D.dG(o,i,i+n,m)}continue}t=a1.a
if((t==null?d:t.gcA())!=null)for(l=q-1,k=0;k<p;++k,--l)for(h=0;h<r;++h){t=u.a
g=t==null?d:t.cu(h,k,d)
if(g==null)g=new A.dp()
t=u.a
f=t==null?d:t.cu(h,l,d)
if(f==null)f=new A.dp()
e=g.gcr()
g.scr(f.gcr())
f.scr(e)}else for(l=q-1,k=0;k<p;++k,--l)for(h=0;h<r;++h){t=u.a
g=t==null?d:t.cu(h,k,d)
if(g==null)g=new A.dp()
t=u.a
f=t==null?d:t.cu(h,l,d)
if(f==null)f=new A.dp()
e=g.ga0()
g.sa0(f.ga0())
f.sa0(e)
e=g.gah()
g.sah(f.gah())
f.sah(e)
e=g.gaj()
g.saj(f.gaj())
f.saj(e)
e=g.ga8()
g.sa8(f.ga8())
f.sa8(e)}}return a1},
ai1(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a0.ghb().length
for(x=y.g,w=0;w<d;++w){v=a0.x
u=(v===$?a0.x=B.b([],x):v)[w]
t=u.a
s=t==null
r=s?e:t.a
if(r==null)r=0
q=s?e:t.b
if(q==null)q=0
p=D.e.au(r,2)
o=A.ly(u)
if(o>0){t=u.a
n=t==null?e:J.c9(t.gY(t))
if(n==null){t=u.a
t=t==null?e:t.gY(t)
if(t==null)t=D.D.gY(new Uint8Array(0))
n=J.c9(t)}m=u.a.ghE()
for(l=0;l<q;++l)A.bjH(n,l*m,r,o)
continue}t=a0.a
if((t==null?e:t.gcA())!=null)for(k=r-1,l=0;l<q;++l)for(j=k,i=0;i<p;++i,--j){t=u.a
h=t==null?e:t.cu(i,l,e)
if(h==null)h=new A.dp()
t=u.a
g=t==null?e:t.cu(j,l,e)
if(g==null)g=new A.dp()
f=h.gcr()
h.scr(g.gcr())
g.scr(f)}else for(k=r-1,l=0;l<q;++l)for(j=k,i=0;i<p;++i,--j){t=u.a
h=t==null?e:t.cu(i,l,e)
if(h==null)h=new A.dp()
t=u.a
g=t==null?e:t.cu(j,l,e)
if(g==null)g=new A.dp()
f=h.ga0()
h.sa0(g.ga0())
g.sa0(f)
f=h.gah()
h.sah(g.gah())
g.sah(f)
f=h.gaj()
h.saj(g.gaj())
g.saj(f)
f=h.ga8()
h.sa8(g.ga8())
g.sa8(f)}}return a0},
bj_(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=d.ghb().length
for(x=y.g,w=0;w<e;++w){v=d.x
u=(v===$?d.x=B.b([],x):v)[w]
t=u.a
s=t==null
r=s?f:t.a
if(r==null)r=0
q=s?f:t.b
if(q==null)q=0
p=A.ly(u)
if(p>0){t=u.a
t=t==null?f:J.c9(t.gY(t))
if(t==null){t=u.a
t=t==null?f:t.gY(t)
if(t==null)t=D.D.gY(new Uint8Array(0))
t=J.c9(t)}A.bjH(t,0,r*q,p)
continue}t=u.a
if((t==null?f:t.gcA())!=null)for(o=q-1,n=r-1,m=0;m<=o;++m,--o){l=m===o?D.e.au(r,2):r
for(k=n,j=0;j<l;++j,--k){t=u.a
i=t==null?f:t.cu(j,m,f)
if(i==null)i=new A.dp()
t=u.a
h=t==null?f:t.cu(k,o,f)
if(h==null)h=new A.dp()
g=i.gcr()
i.scr(h.gcr())
h.scr(g)}}else for(o=q-1,n=r-1,m=0;m<=o;++m,--o){l=m===o?D.e.au(r,2):r
for(k=n,j=0;j<l;++j,--k){t=u.a
i=t==null?f:t.cu(j,m,f)
if(i==null)i=new A.dp()
t=u.a
h=t==null?f:t.cu(k,o,f)
if(h==null)h=new A.dp()
g=i.ga0()
i.sa0(h.ga0())
h.sa0(g)
g=i.gah()
i.sah(h.gah())
h.sah(g)
g=i.gaj()
i.saj(h.gaj())
h.saj(g)
g=i.ga8()
i.sa8(h.ga8())
h.sa8(g)}}}return d},
Sh(d,e,f,g,h,i,j,k,l,m,n){var x,w,v=l*m,u=(1-l-m+v)*h,t=(l-v)*i,s=(m-v)*j,r=v*k
if(t>u){x=t
w=e}else{x=u
w=d}if(s>x){x=s
w=f}if(r>x)w=g
return w+(u*(d-w)+t*(e-w)+s*(f-w)+r*(g-w))/n},
biQ(d,e,a0){var x,w,v,u,t,s,r,q,p,o,n=e*e,m=n*e,l=a0*a0,k=l*a0,j=0.5*(-e+2*n-m),i=3*m,h=1+0.5*(-5*n+i),g=0.5*(e+4*n-i),f=0.5*(-n+m)
for(i=d.$flags|0,x=0.5*(-l+k),w=3*k,v=0.5*(a0+4*l-w),w=1+0.5*(-5*l+w),u=0.5*(-a0+2*l-k),t=0;t<4;++t){if(t===0)s=u
else if(t===1)s=w
else{r=t===2?v:x
s=r}q=t*4
r=d[q]
i&2&&B.c(d)
d[q]=r*(s*j)
r=q+1
d[r]=d[r]*(s*h)
r=q+2
d[r]=d[r]*(s*g)
r=q+3
d[r]=d[r]*(s*f)}for(p=0,o=1;o<16;++o)if(d[o]>d[p])p=o
return p},
b8l(d,e,f,g){var x,w,v=d[f]
for(x=0,w=0;w<16;++w)x+=e[w]*(d[w]-v)
return v+x/g},
bjY(d){var x,w,v,u,t,s,r
for(x=d.ghb(),w=x.length,v=null,u=0;u<x.length;x.length===w||(0,B.o)(x),++u){t=x[u]
s=t.a
if((s==null?null:s.gcA())!=null){s=t.a
r=t.UH((s==null?null:s.gcA()).gc3(),!0,t.gi3())}else r=A.k5(t,!0,!1)
s=v==null
if(!s)v.jG(r)
if(s)v=r}v.toString
return v},
b29(d){var x
d=(d&-d)>>>0
x=d!==0?31:32
if((d&65535)!==0)x-=16
if((d&16711935)!==0)x-=8
if((d&252645135)!==0)x-=4
if((d&858993459)!==0)x-=2
return(d&1431655765)!==0?x-1:x},
bEu(d){$.b9L().l(0,0,d)
return $.bm4()[0]},
bjI(d,e,f,g){return(D.e.aM(d,0,255)|D.e.aM(e,0,255)<<8|D.e.aM(f,0,255)<<16|D.e.aM(g,0,255)<<24)>>>0},
mE(d,e,f){var x,w,v,u,t,s=e.gt(e),r=e.gc3(),q=d.gcA(),p=q==null?null:q.gc3()
if(p==null)p=d.gc3()
x=d.gt(d)
if(s===1){w=d.gt(d)>2?d.gfX():d.h(0,0)
e.l(0,0,A.Eh(!C.XB.n(0,p)?D.n.fh(w):w,p,r))}else if(s===2){w=x>2?d.gfX():d.h(0,0)
e.l(0,0,A.Eh(!C.XB.n(0,p)?D.n.fh(w):w,p,r))
e.l(0,1,A.Eh(x===2?d.h(0,1):d.ga8(),p,r))}else if(s<=x)for(v=0;v<s;++v)e.l(0,v,A.Eh(d.h(0,v),p,r))
else if(x===2){u=A.Eh(d.h(0,0),p,r)
if(s===3){e.l(0,0,u)
e.l(0,1,u)
e.l(0,2,u)}else{f=A.Eh(d.h(0,1),p,r)
e.l(0,0,u)
e.l(0,1,u)
e.l(0,2,u)
e.l(0,3,f)}}else{for(v=0;v<x;++v)e.l(0,v,A.Eh(d.h(0,v),p,r))
t=x===1?e.h(0,0):0
for(v=x;v<s;++v)e.l(0,v,v===3?f:t)}return e},
j3(d,e,f,g,h){var x,w,v=d.gcA(),u=v==null?null:v.gc3()
if(u==null)u=d.gc3()
v=h==null
x=v?null:h.gc3()
f=x==null?f:x
if(f==null)f=d.gc3()
x=v?null:h.gt(h)
g=x==null?g:x
if(g==null)g=d.gt(d)
if(e==null)e=0
if(f===u&&g===d.gt(d)){if(v)return d.c7()
h.k0(d)
return h}switch(f.a){case 3:if(v)w=new A.kF(new Uint8Array(g))
else w=h
return A.mE(d,w,e)
case 0:return A.mE(d,v?new A.z5(g,0):h,e)
case 1:return A.mE(d,v?new A.z7(g,0):h,e)
case 2:if(v){v=g<3?1:2
w=new A.z9(g,new Uint8Array(v))}else w=h
return A.mE(d,w,e)
case 4:if(v)w=new A.z6(new Uint16Array(g))
else w=h
return A.mE(d,w,e)
case 5:if(v)w=new A.z8(new Uint32Array(g))
else w=h
return A.mE(d,w,e)
case 6:if(v)w=new A.z3(new Int8Array(g))
else w=h
return A.mE(d,w,e)
case 7:if(v)w=new A.z1(new Int16Array(g))
else w=h
return A.mE(d,w,e)
case 8:if(v)w=new A.z2(new Int32Array(g))
else w=h
return A.mE(d,w,e)
case 9:if(v)w=new A.yZ(new Uint16Array(g))
else w=h
return A.mE(d,w,e)
case 10:if(v)w=new A.z_(new Float32Array(g))
else w=h
return A.mE(d,w,e)
case 11:if(v)w=new A.z0(new Float64Array(g))
else w=h
return A.mE(d,w,e)}},
f6(d){return d.gt(d)<3?d.ga0():0.299*d.ga0()+0.587*d.gah()+0.114*d.gaj()},
b8p(d,e,f,g,h){var x=1-g/255
h[0]=D.n.ao(255*(1-d/255)*x)
h[1]=D.n.ao(255*(1-e/255)*x)
h[2]=D.n.ao(255*(1-f/255)*x)},
dm(d){var x,w,v,u=$.b9K()
u.$flags&2&&B.c(u)
u[0]=d
x=$.bm3()[0]
if(d===0)return x>>>16
if($.dy==null)A.dM()
w=$.bc7.cJ()[x>>>23&511]
if(w!==0){v=x&8388607
return w+(v+4095+(v>>>13&1)>>>13)}return A.bqr(x)},
bqr(d){var x,w,v=d>>>16&32768,u=(d>>>23&255)-112,t=d&8388607
if(u<=0){if(u<-10)return v
t|=8388608
x=14-u
return(v|D.e.iu(t+(D.e.bo(1,x-1)-1)+(D.e.dm(t,x)&1),x))>>>0}else if(u===143)if(t===0)return v|31744
else{t=t>>>13
w=t===0?1:0
return v|t|w|31744}else{t=t+4095+(t>>>13&1)
if((t&8388608)!==0){++u
t=0}if(u>30)return v|31744
return(v|u<<10|t>>>13)>>>0}},
dM(){var x,w,v,u,t=$.dy
if(t!=null)return t
x=new Uint32Array(65536)
$.dy=J.b4e(D.aw.gY(x),0,null)
t=new Uint16Array(512)
$.bc7.b=t
for(w=0;w<256;++w){v=(w&255)-112
if(v<=0||v>=30){t[w]=0
t[(w|256)>>>0]=0}else{u=v<<10>>>0
t[w]=u
t[(w|256)>>>0]=(u|32768)>>>0}}for(w=0;w<65536;++w)x[w]=A.bqs(w)
t=$.dy
t.toString
return t},
bqs(d){var x,w=d>>>15&1,v=d>>>10&31,u=d&1023
if(v===0)if(u===0)return w<<31>>>0
else{while((u&1024)===0){u=u<<1;--v}++v
u&=4294966271}else if(v===31){x=w<<31
if(u===0)return(x|2139095040)>>>0
else return(x|u<<13|2139095040)>>>0}return(w<<31|v+112<<23|u<<13)>>>0},
b33(d,e){return A.bDA(d,e,e)},
bDA(d,e,f){var x=0,w=B.D(f),v,u
var $async$b33=B.E(function(g,h){if(g===1)return B.A(h,w)
for(;;)switch(x){case 0:u=B.j_(null,y.fL)
x=3
return B.t(u,$async$b33)
case 3:v=d.$0()
x=1
break
case 1:return B.B(v,w)}})
return B.C($async$b33,w)}},C
J=c[1]
B=c[0]
D=c[2]
E=c[3]
A=a.updateHolder(c[4],A)
C=c[5]
A.aM_.prototype={
H(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=e.length
if(n===0)return
x=o.a+n
w=o.b
v=w.length
if(v<x){u=x*2
if(u<1024)u=1024
else{t=u-1
t|=D.e.D(t,1)
t|=t>>>2
t|=t>>>4
t|=t>>>8
u=((t|t>>>16)>>>0)+1}s=new Uint8Array(u)
D.D.dG(s,0,v,w)
o.b=s
w=s}if(y.D.b(e))D.D.dG(w,o.a,x,e)
else for(v=o.a,r=w.$flags|0,q=0;q<n;++q){p=e[q]
r&2&&B.c(w)
w[v+q]=p}o.a=x},
N9(){var x=this
if(x.a===0)return $.b3Z()
return new Uint8Array(B.b0(J.cH(D.D.gY(x.b),x.b.byteOffset,x.a)))},
gt(d){return this.a}}
A.a7Y.prototype={
H(d,e){var x=y.D.b(e)?e:new Uint8Array(B.b0(e))
this.b.push(x)
this.a=this.a+x.length},
ahX(){var x,w,v,u,t,s,r,q=this,p=q.a
if(p===0)return $.b3Z()
x=q.b
w=x.length
if(w===1){v=x[0]
q.a=0
D.l.a2(x)
return v}v=new Uint8Array(p)
for(u=0,t=0;t<x.length;x.length===w||(0,B.o)(x),++t,u=r){s=x[t]
r=u+s.length
D.D.dG(v,u,r,s)}q.a=0
D.l.a2(x)
return v},
gt(d){return this.a}}
A.ass.prototype={
aq1(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=d.length
for(x=0;x<f;++x){w=d[x]
if(w>g.b)g.b=w
if(w<g.c)g.c=w}w=g.b
if(w>15)throw B.f(C.a83)
v=new Uint16Array(w+1)
for(u=d.length,t=0;t<u;++t){s=d[t]
if(s!==0)v[s]=v[s]+1}for(r=1,q=1;q<=w;++q){r=(r<<1>>>0)-v[q]
if(r<0)throw B.f(C.a86)}if(r>0)u=w>(e?0:1)
else u=!1
if(u)throw B.f(C.a85)
p=D.e.bo(1,w)
w=new Uint32Array(p)
g.a=w
for(u=g.b,o=1,n=0,m=2;o<=u;){for(l=o<<16,x=0;x<f;++x)if(d[x]===o){for(k=n,j=0,i=0;i<o;++i){j=(j<<1|k&1)>>>0
k=k>>>1}for(h=(l|x)>>>0,i=j;i<p;i+=m)w[i]=h;++n}++o
n=n<<1>>>0
m=m<<1>>>0}}}
A.Hr.prototype={
J(){return"InflateFormat."+this.b}}
A.asT.prototype={
gaVY(){var x,w=this.z
if(w==null)return 32768
x=w.e+w.f-this.Q
return x>32768?x:32768},
aSJ(d){var x,w,v,u,t,s,r,q,p,o=this
switch(o.y.a){case 0:x=o.a
w=x.c
v=x.d
v===$&&B.a()
if(w>=v){if(o.r===0&&o.b!==C.Bj)throw B.f(A.eS("Empty input is not a "+o.b.b+" stream"))
o.y=C.a_K
return!1}if(o.b===C.nD){A.bC6(x)
if(!o.aIX()){if(o.r!==0)throw B.f(A.eS("Data after the last gzip member"))
x.c=w
o.b=C.j2}}if(o.b===C.j2)o.aJd()
o.w=d.e+d.f
w=o.b
o.x=w===C.j2?1:0
w=o.e||w===C.Bj?o.d:null
x=new A.asS(x,d)
x.aLg(w)
o.f=x
o.y=C.bCD
return!0
case 1:x=d.e
w=d.f
o.z=d
u=o.Q=x+w
if(!o.f.aWh())o.y=C.bCE
o.z=null
x=d.e
w=d.f
if(x+w>u){t=d.hu(u)
x=o.b
if(x===C.nD)o.x=A.eF(t,o.x)
else if(x===C.j2)o.x=A.b8F(t,o.x)}return!0
case 2:x=o.b
if(x===C.nD){x=o.a
if(x.gt(0)<8)throw B.f(A.eS("Truncated gzip stream"))
s=x.U()
r=x.U()
if(D.e.R(d.e+d.f-o.w,4294967296)!==r)throw B.f(A.eS("gzip member length does not match"))
x=o.x
if(s!==x)throw B.f(A.b4s("Invalid gzip checksum"))}else if(x===C.j2){x=o.a
if(x.gt(0)<4)throw B.f(A.eS("Truncated zlib stream"))
for(q=0,p=0;p<4;++p){w=x.b
w.toString
q=(q<<8|w[x.c++])>>>0}x=o.x
if(q!==x)throw B.f(A.b4s("Invalid zlib checksum"))}++o.r
x=o.b===C.nD
o.y=x?C.a_J:C.a_K
return x
case 3:return!1}},
aIX(){var x,w,v=this.a
if(v.gt(0)<10)return!1
if(v.Z()!==35615)return!1
if(v.bh()!==8)return!1
x=v.bh()
v.U()
v.bh()
v.bh()
if((x&4)!==0){if(v.gt(0)<2)return!1
w=v.Z()
if(v.gt(0)<w)return!1
v.i9(0,w)}if((x&8)!==0&&!this.a8T())return!1
if((x&16)!==0&&!this.a8T())return!1
if((x&2)!==0){if(v.gt(0)<2)return!1
v.Z()}return!0},
a8T(){var x,w,v=this.a
for(;;){x=v.c
w=v.d
w===$&&B.a()
if(!(x<w))break
w=v.b
w.toString
v.c=x+1
if(w[x]===0)return!0}return!1},
aJd(){var x,w,v,u,t,s="Truncated zlib stream",r=this.a
if(r.gt(0)<2)throw B.f(A.eS(s))
x=r.bh()
w=r.bh()
if((x&15)!==8)throw B.f(A.eS("Only deflate compression is supported"))
if(D.e.R(x*256+w,31)!==0)throw B.f(A.eS("Invalid zlib header"))
if((w&32)!==0){if(r.gt(0)<4)throw B.f(A.eS(s))
for(v=0,u=0;u<4;++u){t=r.b
t.toString
v=v*256+t[r.c++]}B.U(A.eS("zlib stream needs a preset dictionary"))
if(A.b8F(this.d,1)!==v)B.U(A.eS("zlib stream needs another preset dictionary"))
this.e=!0}}}
A.DT.prototype={
J(){return"_State."+this.b}}
A.aIG.prototype={}
A.b0L.prototype={
ae0(d,e,f,g,h){var x,w,v,u
if(g){w=f==null?6:f
v=h==null?15:h
u=d.gt(0)
A.bbD(d,this.a,u,w,e,v)
return}x=e.a
e.a=C.hw
try{this.aPb(d,e,f,h)}finally{e.a=x}},
ae_(d,e,f,g){return this.ae0(d,e,f,g,null)},
aPb(d,e,f,g){var x,w,v,u,t,s,r,q,p
if(g===8)x=9
else x=g==null?15:g
w=(x-8<<4|8)>>>0
e.X(w)
v=w*256
for(u=0;t=(u|0)>>>0,D.e.R(v+t,31)!==0;)++u
e.X(t)
s=d.c
r=A.bCQ(d)
d.c=s
t=f==null?6:f
q=g==null?15:g
p=d.gt(0)
A.bbD(d,this.a,p,t,e,q)
e.cX(r)
e.iB()}}
A.D0.prototype={
J(){return"_DeflateFlushMode."+this.b}}
A.an1.prototype={
aDm(d,e,f,g){var x,w,v,u,t,s,r=this
if(g===8)g=9
x=!0
if(g>=9)if(g<=15)x=d>9
if(x)throw B.f(B.bC("Invalid Deflate parameters",null))
w=r.axM(d)
if(w==null)return!1
$.mV.b=w
r.p1=new Uint16Array(1146)
r.p2=new Uint16Array(122)
r.p3=new Uint16Array(78)
if(f!=null&&f>=0){x=f+262
v=9
for(;;){if(!(v<g&&D.e.bi(1,v)<=x))break;++v}x=f+2
u=10
for(;;){if(!(u<14&&D.e.bi(1,u)<x))break;++u}t=u
g=v}else t=14
r.as=g
x=r.Q=D.e.bi(1,g)
r.at=x-1
r.db=15
r.cy=32768
r.dx=32767
r.dy=5
r.ax=new Uint8Array(x*2)
r.ch=new Uint16Array(x)
r.CW=new Uint16Array(32768)
x=r.y1=D.e.bi(1,t)
s=x*4
r.f=new Uint8Array(s)
r.r=s
r.bk=x
r.xr=3*x
r.k4=d
r.w=r.x=r.ok=0
r.c=113
r.d=0
x=r.p4
x.a=r.p1
x.c=$.blN()
x=r.R8
x.a=r.p2
x.c=$.blM()
x=r.RG
x.a=r.p3
x.c=$.blL()
r.a5=r.ak=0
r.ab=8
r.a5o()
r.ay=2*r.Q
r.k2=r.fr=r.id=0
r.fx=r.k3=2
r.cx=r.go=0
return!0},
avo(d){var x,w,v,u,t=this,s=t.x
s===$&&B.a()
if(s!==0)t.Qh()
s=t.a
x=s.c
s=s.d
s===$&&B.a()
w=!0
if(x>=s){s=t.k2
s===$&&B.a()
if(s===0)s=d!==C.ri&&t.c!==666
else s=w}else s=w
if(s){switch($.mV.cJ().e){case 0:v=t.avr(d)
break
case 1:v=t.avp(d)
break
case 2:v=t.avq(d)
break
default:v=-1
break}s=v===2
if(s||v===3)t.c=666
if(v===0||s)return 0
if(v===1){if(d===C.bBn){t.ix(2,3)
s=$.b41()
t.yl(256,s)
t.acg()
x=t.ab
x===$&&B.a()
w=t.a5
w===$&&B.a()
if(1+x+10-w<9){t.ix(2,3)
t.yl(256,s)
t.acg()}t.ab=7}else{t.a9O(0,0,!1)
if(d===C.bBo){s=t.cy
s===$&&B.a()
x=t.CW
u=0
for(;u<s;++u){x===$&&B.a()
x.$flags&2&&B.c(x)
x[u]=0}}}t.Qh()}}if(d!==C.mr)return 0
return 1},
a5o(){var x=this,w=x.p1
w===$&&B.a()
D.di.d1(w,0,572,0)
w=x.p2
w===$&&B.a()
D.di.d1(w,0,60,0)
w=x.p3
w===$&&B.a()
D.di.d1(w,0,38,0)
w=x.p1
w.$flags&2&&B.c(w)
w[512]=1
x.y2=x.a_=x.aS=x.u=0},
S3(d,e){var x,w,v=this.ry,u=v[e],t=e<<1>>>0,s=v.$flags|0,r=this.x2
for(;;){x=this.to
x===$&&B.a()
if(!(t<=x))break
if(t<x&&A.bbE(d,v[t+1],v[t],r))++t
if(A.bbE(d,u,v[t],r))break
x=v[t]
s&2&&B.c(v)
v[e]=x
w=t<<1>>>0
e=t
t=w}s&2&&B.c(v)
v[e]=u},
a7X(d,e){var x,w,v,u,t,s,r,q,p,o,n=d[1]
if(n===0){x=138
w=3}else{x=7
w=4}d.$flags&2&&B.c(d)
d[(e+1)*2+1]=65535
for(v=this.p3,u=0,t=-1,s=0;u<=e;n=r){++u
r=d[u*2+1];++s
if(s<x&&n===r)continue
else{q=3
if(s<w){v===$&&B.a()
p=n*2
o=v[p]
v.$flags&2&&B.c(v)
v[p]=o+s}else if(n!==0){if(n!==t){v===$&&B.a()
p=n*2
o=v[p]
v.$flags&2&&B.c(v)
v[p]=o+1}v===$&&B.a()
p=v[32]
v.$flags&2&&B.c(v)
v[32]=p+1}else if(s<=10){v===$&&B.a()
p=v[34]
v.$flags&2&&B.c(v)
v[34]=p+1}else{v===$&&B.a()
p=v[36]
v.$flags&2&&B.c(v)
v[36]=p+1}}if(r===0){w=q
x=138}else if(n===r){w=q
x=6}else{x=7
w=4}t=n
s=0}},
ase(){var x,w,v=this,u=v.p1
u===$&&B.a()
x=v.p4.b
x===$&&B.a()
v.a7X(u,x)
x=v.p2
x===$&&B.a()
u=v.R8.b
u===$&&B.a()
v.a7X(x,u)
v.RG.OY(v)
for(w=18;w>=3;--w){u=v.p3
u===$&&B.a()
if(u[$.b9E()[w]*2+1]!==0)break}u=v.aS
u===$&&B.a()
v.aS=u+(3*(w+1)+5+5+4)
return w},
aL7(d,e,f){var x,w,v,u=this
u.ix(d-257,5)
x=e-1
u.ix(x,5)
u.ix(f-4,4)
for(w=0;w<f;++w){v=u.p3
v===$&&B.a()
u.ix(v[$.b9E()[w]*2+1],3)}v=u.p1
v===$&&B.a()
u.a8s(v,d-1)
v=u.p2
v===$&&B.a()
u.a8s(v,x)},
a8s(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=d[1]
if(m===0){x=138
w=3}else{x=7
w=4}for(v=0,u=-1,t=0;v<=e;m=s){++v
s=d[v*2+1];++t
if(t<x&&m===s)continue
else{r=3
if(t<w){q=m*2
p=q+1
do{o=n.p3
o===$&&B.a()
n.ix(o[q]&65535,o[p]&65535)}while(--t,t!==0)}else if(m!==0){if(m!==u){q=n.p3
q===$&&B.a()
p=m*2
n.ix(q[p]&65535,q[p+1]&65535);--t}q=n.p3
q===$&&B.a()
n.ix(q[32]&65535,q[33]&65535)
n.ix(t-3,2)}else{q=n.p3
if(t<=10){q===$&&B.a()
n.ix(q[34]&65535,q[35]&65535)
n.ix(t-3,3)}else{q===$&&B.a()
n.ix(q[36]&65535,q[37]&65535)
n.ix(t-11,7)}}}if(s===0){w=r
x=138}else if(m===s){w=r
x=6}else{x=7
w=4}u=m
t=0}},
aIE(d,e,f){var x,w,v=this
if(f===0)return
x=v.f
x===$&&B.a()
w=v.x
w===$&&B.a()
D.D.ce(x,w,w+f,d,e)
v.x=v.x+f},
mN(d){var x,w=this.f
w===$&&B.a()
x=this.x
x===$&&B.a()
this.x=x+1
w.$flags&2&&B.c(w)
w[x]=d},
yl(d,e){var x=d*2
this.ix(e[x]&65535,e[x+1]&65535)},
ix(d,e){var x,w=this,v=w.a5
v===$&&B.a()
x=w.ak
if(v>16-e){x===$&&B.a()
v=w.ak=(x|D.e.bo(d,v)&65535)>>>0
w.mN(v)
w.mN(A.jO(v,8))
w.ak=A.jO(d,16-w.a5)
w.a5=w.a5+(e-16)}else{x===$&&B.a()
w.ak=(x|D.e.bo(d,v)&65535)>>>0
w.a5=v+e}},
CC(d,e){var x,w,v,u,t,s=this,r=s.f
r===$&&B.a()
x=s.bk
x===$&&B.a()
w=s.y2
w===$&&B.a()
v=A.jO(d,8)
r.$flags&2&&B.c(r)
r[x+w*2]=v
v=s.f
w=s.bk
x=s.y2
v.$flags&2&&B.c(v)
v[w+x*2+1]=d
w=s.xr
w===$&&B.a()
v[w+x]=e
s.y2=x+1
if(d===0){r=s.p1
r===$&&B.a()
x=e*2
w=r[x]
r.$flags&2&&B.c(r)
r[x]=w+1}else{r=s.a_
r===$&&B.a()
s.a_=r+1
r=s.p1
r===$&&B.a()
x=($.b9G()[e]+256+1)*2
w=r[x]
r.$flags&2&&B.c(r)
r[x]=w+1
w=s.p2
w===$&&B.a()
x=A.bgv(d-1)*2
r=w[x]
w.$flags&2&&B.c(w)
w[x]=r+1}r=s.y2
if((r&8191)===0){x=s.k4
x===$&&B.a()
x=x>2}else x=!1
if(x){u=r*8
r=s.id
r===$&&B.a()
x=s.fr
x===$&&B.a()
for(t=0;t<30;++t){w=s.p2
w===$&&B.a()
u+=w[t*2]*(5+$.b4_()[t])}u=A.jO(u,3)
w=s.a_
w===$&&B.a()
v=s.y2
if(w<v/2&&u<(r-x)/2)return!0
r=v}x=s.y1
x===$&&B.a()
return r===x-1},
a1V(d,e){var x,w,v,u,t,s,r=this,q=r.y2
q===$&&B.a()
if(q!==0){x=0
do{q=r.f
q===$&&B.a()
w=r.bk
w===$&&B.a()
w+=x*2
v=q[w]<<8&65280|q[w+1]&255
w=r.xr
w===$&&B.a()
u=q[w+x]&255;++x
if(v===0)r.yl(u,d)
else{t=$.b9G()[u]
r.yl(t+256+1,d)
s=$.b9F()[t]
if(s!==0)r.ix(u-$.blF()[t],s);--v
t=A.bgv(v)
r.yl(t,e)
s=$.b4_()[t]
if(s!==0)r.ix(v-$.blE()[t],s)}}while(x<r.y2)}r.yl(256,d)
r.ab=d[513]},
ak6(){var x,w,v,u
for(x=this.p1,w=0,v=0;w<7;){x===$&&B.a()
v+=x[w*2];++w}for(u=0;w<128;){x===$&&B.a()
u+=x[w*2];++w}while(w<256){x===$&&B.a()
v+=x[w*2];++w}this.y=v>A.jO(u,2)?0:1},
acg(){var x=this,w=x.a5
w===$&&B.a()
if(w===16){w=x.ak
w===$&&B.a()
x.mN(w)
x.mN(A.jO(w,8))
x.a5=x.ak=0}else if(w>=8){w=x.ak
w===$&&B.a()
x.mN(w)
x.ak=A.jO(x.ak,8)
x.a5=x.a5-8}},
a0J(){var x=this,w=x.a5
w===$&&B.a()
if(w>8){w=x.ak
w===$&&B.a()
x.mN(w)
x.mN(A.jO(w,8))}else if(w>0){w=x.ak
w===$&&B.a()
x.mN(w)}x.a5=x.ak=0},
rS(d){var x,w,v,u,t,s=this,r=s.fr
r===$&&B.a()
if(r>=0)x=r
else x=-1
w=s.id
w===$&&B.a()
r=w-r
w=s.k4
w===$&&B.a()
if(w>0){if(s.y===2)s.ak6()
s.p4.OY(s)
s.R8.OY(s)
v=s.ase()
w=s.aS
w===$&&B.a()
u=A.jO(w+3+7,3)
w=s.u
w===$&&B.a()
t=A.jO(w+3+7,3)
if(t<=u)u=t}else{t=r+5
u=t
v=0}if(r+4<=u&&x!==-1)s.a9O(x,r,d)
else if(t===u){s.ix(2+(d?1:0),3)
s.a1V($.b41(),$.b9I())}else{s.ix(4+(d?1:0),3)
r=s.p4.b
r===$&&B.a()
x=s.R8.b
x===$&&B.a()
s.aL7(r+1,x+1,v+1)
x=s.p1
x===$&&B.a()
r=s.p2
r===$&&B.a()
s.a1V(x,r)}s.a5o()
if(d)s.a0J()
s.fr=s.id
s.Qh()},
avr(d){var x,w,v,u,t,s=this,r=s.r
r===$&&B.a()
x=r-5
x=65535>x?x:65535
for(r=d===C.ri;;){w=s.k2
w===$&&B.a()
if(w<=1){s.Q8()
w=s.k2
v=w===0
if(v&&r)return 0
if(v)break}v=s.id
v===$&&B.a()
w=s.id=v+w
s.k2=0
v=s.fr
v===$&&B.a()
u=v+x
if(w>=u){s.k2=w-u
s.id=u
s.rS(!1)}w=s.id
v=s.fr
t=s.Q
t===$&&B.a()
if(w-v>=t-262)s.rS(!1)}r=d===C.mr
s.rS(r)
return r?3:1},
a9O(d,e,f){var x,w=this
w.ix(f?1:0,3)
w.a0J()
w.ab=8
w.mN(e)
w.mN(A.jO(e,8))
x=(~e>>>0)+65536&65535
w.mN(x)
w.mN(A.jO(x,8))
x=w.ax
x===$&&B.a()
w.aIE(x,d,e)},
Q8(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.a
do{x=n.ay
x===$&&B.a()
w=n.k2
w===$&&B.a()
v=n.id
v===$&&B.a()
u=x-w-v
if(u===0&&v===0&&w===0){x=n.Q
x===$&&B.a()
u=x}else{x=n.Q
x===$&&B.a()
if(v>=x+x-262){w=n.ax
w===$&&B.a()
D.D.ce(w,0,x,w,x)
x=n.k1
t=n.Q
n.k1=x-t
n.id=n.id-t
x=n.fr
x===$&&B.a()
n.fr=x-t
x=n.cy
x===$&&B.a()
w=n.CW
w===$&&B.a()
v=w.$flags|0
s=x
r=s
do{--s
q=w[s]&65535
x=q>=t?q-t:0
v&2&&B.c(w)
w[s]=x}while(--r,r!==0)
x=n.ch
x===$&&B.a()
w=x.$flags|0
s=t
r=s
do{--s
q=x[s]&65535
v=q>=t?q-t:0
w&2&&B.c(x)
x[s]=v}while(--r,r!==0)
u+=t}}x=m.c
w=m.d
w===$&&B.a()
if(x>=w)return
x=n.ax
x===$&&B.a()
r=n.aIR(x,n.id+n.k2,u)
x=n.k2=n.k2+r
if(x>=3){w=n.ax
v=n.id
p=w[v]&255
n.cx=p
o=n.dy
o===$&&B.a()
o=D.e.bo(p,o)
v=w[v+1]
w=n.dx
w===$&&B.a()
n.cx=((o^v&255)&w)>>>0}}while(x<262&&!(m.c>=m.d))},
avp(d){var x,w,v,u,t,s,r,q,p,o,n,m=this
for(x=d===C.ri,w=$.mV.a,v=0;;){u=m.k2
u===$&&B.a()
if(u<262){m.Q8()
u=m.k2
if(u<262&&x)return 0
if(u===0)break}if(u>=3){u=m.cx
u===$&&B.a()
t=m.dy
t===$&&B.a()
t=D.e.bo(u,t)
u=m.ax
u===$&&B.a()
s=m.id
s===$&&B.a()
u=u[s+2]
r=m.dx
r===$&&B.a()
r=m.cx=((t^u&255)&r)>>>0
u=m.CW
u===$&&B.a()
t=u[r]
v=t&65535
q=m.ch
q===$&&B.a()
p=m.at
p===$&&B.a()
q.$flags&2&&B.c(q)
q[(s&p)>>>0]=t
u.$flags&2&&B.c(u)
u[r]=s}if(v!==0){u=m.id
u===$&&B.a()
t=m.Q
t===$&&B.a()
t=(u-v&65535)<=t-262
u=t}else u=!1
if(u){u=m.ok
u===$&&B.a()
if(u!==2)m.fx=m.a5T(v)}u=m.fx
u===$&&B.a()
t=m.id
if(u>=3){t===$&&B.a()
o=m.CC(t-m.k1,u-3)
u=m.k2
t=m.fx
u-=t
m.k2=u
s=$.mV.b
if(s===$.mV)B.U(B.vA(w))
if(t<=s.b&&u>=3){u=m.fx=t-1
do{t=m.id=m.id+1
s=m.cx
s===$&&B.a()
r=m.dy
r===$&&B.a()
r=D.e.bo(s,r)
s=m.ax
s===$&&B.a()
s=s[t+2]
q=m.dx
q===$&&B.a()
q=m.cx=((r^s&255)&q)>>>0
s=m.CW
s===$&&B.a()
r=s[q]
v=r&65535
p=m.ch
p===$&&B.a()
n=m.at
n===$&&B.a()
p.$flags&2&&B.c(p)
p[(t&n)>>>0]=r
s.$flags&2&&B.c(s)
s[q]=t}while(u=m.fx=u-1,u!==0)
m.id=t+1}else{u=m.id=m.id+t
m.fx=0
t=m.ax
t===$&&B.a()
s=t[u]&255
m.cx=s
r=m.dy
r===$&&B.a()
r=D.e.bo(s,r)
u=t[u+1]
t=m.dx
t===$&&B.a()
m.cx=((r^u&255)&t)>>>0}}else{u=m.ax
u===$&&B.a()
t===$&&B.a()
o=m.CC(0,u[t]&255)
m.k2=m.k2-1
m.id=m.id+1}if(o)m.rS(!1)}x=d===C.mr
m.rS(x)
return x?3:1},
avq(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
for(x=d===C.ri,w=$.mV.a,v=0;;){u=l.k2
u===$&&B.a()
if(u<262){l.Q8()
u=l.k2
if(u<262&&x)return 0
if(u===0)break}if(u>=3){u=l.cx
u===$&&B.a()
t=l.dy
t===$&&B.a()
t=D.e.bo(u,t)
u=l.ax
u===$&&B.a()
s=l.id
s===$&&B.a()
u=u[s+2]
r=l.dx
r===$&&B.a()
r=l.cx=((t^u&255)&r)>>>0
u=l.CW
u===$&&B.a()
t=u[r]
v=t&65535
q=l.ch
q===$&&B.a()
p=l.at
p===$&&B.a()
q.$flags&2&&B.c(q)
q[(s&p)>>>0]=t
u.$flags&2&&B.c(u)
u[r]=s}u=l.fx
u===$&&B.a()
l.k3=u
l.fy=l.k1
l.fx=2
t=!1
if(v!==0){s=$.mV.b
if(s===$.mV)B.U(B.vA(w))
if(u<s.b){u=l.id
u===$&&B.a()
t=l.Q
t===$&&B.a()
t=(u-v&65535)<=t-262
u=t}else u=t}else u=t
t=2
if(u){u=l.ok
u===$&&B.a()
if(u!==2){u=l.a5T(v)
l.fx=u}else u=t
s=!1
if(u<=5)if(l.ok!==1){if(u===3){s=l.id
s===$&&B.a()
s=s-l.k1>4096}}else s=!0
if(s){l.fx=2
u=t}}else u=t
t=l.k3
if(t>=3&&u<=t){u=l.id
u===$&&B.a()
o=u+l.k2-3
n=l.CC(u-1-l.fy,t-3)
t=l.k2
u=l.k3
l.k2=t-(u-1)
u=l.k3=u-2
do{t=l.id=l.id+1
if(t<=o){s=l.cx
s===$&&B.a()
r=l.dy
r===$&&B.a()
r=D.e.bo(s,r)
s=l.ax
s===$&&B.a()
s=s[t+2]
q=l.dx
q===$&&B.a()
q=l.cx=((r^s&255)&q)>>>0
s=l.CW
s===$&&B.a()
r=s[q]
v=r&65535
p=l.ch
p===$&&B.a()
m=l.at
m===$&&B.a()
p.$flags&2&&B.c(p)
p[(t&m)>>>0]=r
s.$flags&2&&B.c(s)
s[q]=t}}while(u=l.k3=u-1,u!==0)
l.go=0
l.fx=2
l.id=t+1
if(n)l.rS(!1)}else{u=l.go
u===$&&B.a()
if(u!==0){u=l.ax
u===$&&B.a()
t=l.id
t===$&&B.a()
if(l.CC(0,u[t-1]&255))l.rS(!1)
l.id=l.id+1
l.k2=l.k2-1}else{l.go=1
u=l.id
u===$&&B.a()
l.id=u+1
l.k2=l.k2-1}}}x=l.go
x===$&&B.a()
if(x!==0){x=l.ax
x===$&&B.a()
w=l.id
w===$&&B.a()
l.CC(0,x[w-1]&255)
l.go=0}x=d===C.mr
l.rS(x)
return x?3:1},
a5T(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=$.mV.cJ().d,g=i.id
g===$&&B.a()
x=i.k3
x===$&&B.a()
w=i.Q
w===$&&B.a()
w-=262
v=g>w?g-w:0
u=$.mV.cJ().c
w=i.at
w===$&&B.a()
t=i.ax
t===$&&B.a()
s=i.ch
s===$&&B.a()
r=i.id+258
q=g+x
p=t[q-1]
o=t[q]
if(i.k3>=$.mV.cJ().a)h=h>>>2
q=i.k2
q===$&&B.a()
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
aIR(d,e,f){var x,w,v,u,t,s,r=this
if(f!==0){x=r.a
w=x.c
x=x.d
x===$&&B.a()
x=w>=x}else x=!0
if(x)return 0
v=r.a.e_(f)
u=v.gt(v)
if(u===0)return 0
t=v.cE()
s=t.length
if(u>s)u=s
D.D.dG(d,e,e+u,t)
r.e+=u
r.d=A.eF(t,r.d)
return u},
Qh(){var x,w=this,v=w.x
v===$&&B.a()
x=w.f
x===$&&B.a()
w.b.q2(x,v)
x=w.w
x===$&&B.a()
w.w=x+v
v=w.x-v
w.x=v
if(v===0)w.w=0},
axM(d){switch(d){case 0:return new A.lo(0,0,0,0,0)
case 1:return new A.lo(4,4,8,4,1)
case 2:return new A.lo(4,5,16,8,1)
case 3:return new A.lo(4,6,32,32,1)
case 4:return new A.lo(4,4,16,16,2)
case 5:return new A.lo(8,16,32,32,2)
case 6:return new A.lo(8,16,128,128,2)
case 7:return new A.lo(8,32,128,256,2)
case 8:return new A.lo(32,128,258,1024,2)
case 9:return new A.lo(32,258,258,4096,2)}return null}}
A.lo.prototype={}
A.aQc.prototype={
axC(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.a
d===$&&B.a()
x=e.c
x===$&&B.a()
w=x.a
v=x.b
u=x.c
t=x.e
for(x=a0.rx,s=x.$flags|0,r=0;r<=15;++r){s&2&&B.c(x)
x[r]=0}q=a0.ry
p=a0.x1
p===$&&B.a()
o=q[p]
d.$flags&2&&B.c(d)
d[o*2+1]=0
for(n=p+1,p=w!=null,m=0;n<573;++n){l=q[n]
o=l*2
k=o+1
r=d[d[k]*2+1]+1
if(r>t){++m
r=t}d[k]=r
j=e.b
j===$&&B.a()
if(l>j)continue
j=x[r]
s&2&&B.c(x)
x[r]=j+1
i=l>=u?v[l-u]:0
h=d[o]
o=a0.aS
o===$&&B.a()
a0.aS=o+h*(r+i)
if(p){o=a0.u
o===$&&B.a()
a0.u=o+h*(w[k]+i)}}if(m===0)return
r=t-1
do{for(g=r;p=x[g],p===0;)--g
s&2&&B.c(x)
x[g]=p-1
p=g+1
x[p]=x[p]+2
x[t]=x[t]-1
m-=2}while(m>0)
for(r=t;r!==0;--r){l=x[r]
while(l!==0){--n
f=q[n]
s=e.b
s===$&&B.a()
if(f>s)continue
s=f*2
p=s+1
o=d[p]
if(o!==r){k=a0.aS
k===$&&B.a()
a0.aS=k+(r-o)*d[s]
d[p]=r}--l}}},
OY(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a
g===$&&B.a()
x=h.c
x===$&&B.a()
w=x.a
v=x.d
d.to=0
d.x1=573
for(x=g.$flags|0,u=d.ry,t=u.$flags|0,s=d.x2,r=s.$flags|0,q=0,p=-1;q<v;++q){o=q*2
if(g[o]!==0){o=++d.to
t&2&&B.c(u)
u[o]=q
r&2&&B.c(s)
s[q]=0
p=q}else{x&2&&B.c(g)
g[o+1]=0}}for(o=w!=null;n=d.to,n<2;){++n
d.to=n
if(p<2){++p
m=p}else m=0
t&2&&B.c(u)
u[n]=m
n=m*2
x&2&&B.c(g)
g[n]=1
r&2&&B.c(s)
s[m]=0
l=d.aS
l===$&&B.a()
d.aS=l-1
if(o){l=d.u
l===$&&B.a()
d.u=l-w[n+1]}}h.b=p
for(q=D.e.au(n,2);q>=1;--q)d.S3(g,q)
m=v
do{q=u[1]
o=u[d.to--]
t&2&&B.c(u)
u[1]=o
d.S3(g,1)
k=u[1]
o=--d.x1
u[o]=q;--o
d.x1=o
u[o]=k
o=q*2
n=g[o]
l=k*2
j=g[l]
x&2&&B.c(g)
g[m*2]=n+j
j=s[q]
n=s[k]
if(j>n)n=j
r&2&&B.c(s)
s[m]=n+1
g[l+1]=m
g[o+1]=m
i=m+1
u[1]=m
d.S3(g,1)
if(d.to>=2){m=i
continue}else break}while(!0)
u[--d.x1]=u[1]
h.axC(d)
A.bxd(g,p,d.rx)}}
A.aYU.prototype={}
A.asS.prototype={
aLg(d){return},
aud(d,e){var x,w,v=this.r,u=this.c,t=d-(u.gt(u)-this.w)
if(v==null||d<1||t>v.length)return!1
x=v.length-t
w=e<t?e:t
u.d2(B.f3(v,x,x+w))
if(e>w)u.Yw(d,e-w)
return!0},
aWh(){var x,w="Invalid deflate data",v=null
try{v=this.aH3()}catch(x){if(y.j.b(B.ak(x)))throw B.f(A.eS(w))
else throw x}if(!v&&!this.f)throw B.f(A.eS(w))
return v},
grW(){var x=this.a
if(x==null)return x
x.d===$&&B.a()
return x},
aH3(){var x,w,v,u=this,t=u.grW()
if(t!=null){x=t.c
w=t.d
w===$&&B.a()
w=x>=w
x=w}else x=!0
if(x)return!1
v=u.mO(3)
x=(v&1)===0
switch(D.e.D(v,1)){case 0:if(u.aHq()===-1)return!1
break
case 1:if(u.a2k($.bko(),$.bkn())===-1)return!1
break
case 2:if(u.aHc()===-1)return!1
break
default:return!1}if(!x)u.f=!0
return x},
mO(d){var x,w,v,u,t=this
if(d===0)return 0
while(x=t.y,x<d){x=t.grW()
w=x.c
x=x.d
x===$&&B.a()
if(w>=x)return-1
x=t.grW()
w=x.b
w.toString
v=w[x.c++]
x=t.x
w=t.y
t.x=(x|D.e.bo(v,w))>>>0
t.y=w+8}w=t.x
u=D.e.bi(1,d)
t.x=D.e.fH(w,d)
t.y=x-d
return(w&u-1)>>>0},
S9(d){var x,w,v,u,t,s,r=this,q=d.a
q===$&&B.a()
x=d.b
while(r.y<x){w=r.grW()
v=w.c
w=w.d
w===$&&B.a()
if(v>=w)break
w=r.grW()
v=w.b
v.toString
u=v[w.c++]
w=r.x
v=r.y
r.x=(w|D.e.bo(u,v))>>>0
r.y=v+8}w=r.x
t=q[(w&D.e.bo(1,x)-1)>>>0]
s=t>>>16
if(s===0||s>r.y)return-1
r.x=D.e.fH(w,s)
r.y-=s
return t&65535},
aHq(){var x,w=this
w.y=w.x=0
x=w.mO(16)
if(x!==(w.mO(16)^65535)>>>0)return-1
if(x>w.grW().gt(0))return-1
w.c.NA(w.grW().e_(x))
return 0},
aHc(){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.mO(5)
if(k===-1)return-1
k+=257
if(k>286)return-1
x=l.mO(5)
if(x===-1)return-1;++x
if(x>32)return-1
w=l.mO(4)
if(w===-1)return-1
w+=4
if(w>19)return-1
v=new Uint8Array(19)
for(u=0;u<w;++u){t=l.mO(3)
if(t===-1)return-1
v[C.M2[u]]=t}s=l.a9i(v,!0)
if(s==null)return-1
r=k+x
q=new Uint8Array(r)
p=J.cH(D.D.gY(q),0,k)
o=J.cH(D.D.gY(q),k,x)
if(l.auI(r,s,q)===-1)return-1
n=l.a9h(p)
r=n==null
m=r?null:l.a9h(o)
if(r||m==null)return-1
return l.a2k(n,m)},
a9i(d,e){var x,w
try{x=A.b5y(d,e)
return x}catch(w){if(y.Y.b(B.ak(w)))return null
else throw w}},
a9h(d){return this.a9i(d,!1)},
a2k(d,e){var x,w,v,u,t,s,r,q,p=this
for(x=p.c;;){w=p.S9(d)
if(w<0||w>285)return-1
if(w===256)break
if(w<256){x.X(w&255)
continue}v=w-257
u=p.mO(C.b9G[v])
if(u<0)return-1
t=C.b7c[v]+u
s=p.S9(e)
if(s<0||s>29)return-1
r=p.mO(C.IA[s])
if(r<0)return-1
q=C.b7p[s]+r
if(q<1||q>x.gt(x)-p.w){if(!p.aud(q,t))return-1
continue}x.Yw(q,t)}while(x=p.y,x>=8){p.y=x-8
p.grW().b_X()}return 0},
auI(d,e,f){var x,w,v,u,t,s,r,q,p=this
for(x=f.$flags|0,w=0,v=0;v<d;){u=p.S9(e)
if(u===-1)return-1
t=0
switch(u){case 16:if(v===0)return-1
s=p.mO(2)
if(s===-1)return-1
s+=3
if(v+s>d)return-1
for(;r=s-1,s>0;s=r,v=q){q=v+1
x&2&&B.c(f)
f[v]=w}break
case 17:s=p.mO(3)
if(s===-1)return-1
s+=3
if(v+s>d)return-1
for(;r=s-1,s>0;s=r,v=q){q=v+1
x&2&&B.c(f)
f[v]=0}w=t
break
case 18:s=p.mO(7)
if(s===-1)return-1
s+=11
if(v+s>d)return-1
for(;r=s-1,s>0;s=r,v=q){q=v+1
x&2&&B.c(f)
f[v]=0}w=t
break
default:if(u<0||u>15)return-1
q=v+1
x&2&&B.c(f)
f[v]=u
v=q
w=u
break}}return 0}}
A.aIF.prototype={
adf(d,e){return new A.Ab(new A.a91(new A.asT(d,C.j2,!0,null,C.a_J),0,new Uint8Array(65536),C.bd),0,null,C.bd)}}
A.a70.prototype={
adW(d,e,f){var x=d.length,w=A.js(C.hw,x<32768?x+64:null)
C.yf.ae0(A.vr(d,C.bd,null,null),w,e,!1,f)
return w.jv()},
oc(d){return this.adW(d,null,15)}}
A.kC.prototype={}
A.EZ.prototype={}
A.TF.prototype={
J(){return"ByteOrder."+this.b}}
A.Ab.prototype={
gcK(){return this.e},
x9(d){return this.e=d},
gt(d){var x=this,w=x.d
if(w!=null)return Math.max(0,w-x.e)
return x.b.ahx(x.c+x.e)},
gEo(){var x,w,v=this,u=v.d
if(u!=null&&v.e>=u)return!0
x=v.b
w=v.c+v.e
x.Hk(w,1)
return w>=x.e+x.f},
Kh(){if(this.c===0&&this.d==null){var x=this.b
x.d=new Uint8Array(0)
x.e=x.e+x.f
x.f=0
x.w=!0}},
xn(d,e,f){var x=this.d
if(x!=null)e=Math.min(e,Math.max(0,x-f))
return A.bcM(this,f,e)},
Gp(d,e){return this.xn(null,d,e)},
bh(){var x,w=this
if(w.gEo())return 0
x=w.b.aQq(w.c+w.e);++w.e
return x},
e_(d){var x,w,v=this,u=v.d
if(u!=null)d=Math.max(0,Math.min(d,u-v.e))
x=v.e
w=A.bcM(v,x,d)
v.e=x+d
return w},
wy(d,e,f){var x,w,v,u=this
if(f<=0)return 0
x=u.d
if(x!=null)f=Math.max(0,Math.min(f,x-u.e))
w=u.b.Xy(u.c+u.e,f)
v=w.length
D.D.dG(d,e,e+v,w)
u.e+=v
return v},
cE(){var x,w,v=this,u=v.d
if(u!=null){x=v.e
return v.b.Xy(v.c+x,Math.max(0,u-x))}x=v.b
w=v.c+v.e
return x.Xy(w,x.ahx(w))}}
A.a91.prototype={
gt(d){return this.e+this.f},
Hk(d,e){var x,w=this,v=w.e
if(d<v)throw B.f(A.eS("Position "+d+" of the decoded data has already been read past, only the last "+w.f+" bytes from "+v+" are still held"))
w.r=d
v=w.b
x=d+e
for(;;){if(!(!w.w&&w.e+w.f<x))break
if(!v.aSJ(w))w.w=!0}},
aQq(d){var x,w=this
w.Hk(d,1)
x=w.e
if(d>=x+w.f)return 0
return w.d[d-x]},
Xy(d,e){var x,w,v=this
v.Hk(d,e)
x=v.e
w=Math.max(0,Math.min(e,x+v.f-d))
if(w===0)return new Uint8Array(0)
x=d-x
return D.D.dv(v.d,x,x+w)},
ahx(d){this.Hk(d,1125899906842624)
return Math.max(0,this.e+this.f-d)},
Sm(d){var x,w,v,u,t=this,s=t.f,r=t.d
if(s+d<=r.length)return
x=t.e
w=Math.max(x,Math.min(t.r-t.c,x+s-t.b.gaVY()))-x
if(w>0){D.D.ce(r,0,s-w,r,w)
s=t.f-=w
t.e+=w}r=s+d
x=t.d
v=x.length
if(r>v){r=Math.max(v*2,r)
u=new Uint8Array(r)
D.D.dG(u,0,s,x)
t.d=u}},
X(d){var x,w,v=this
if(v.f===v.d.length)v.Sm(1)
x=v.d
w=v.f++
x.$flags&2&&B.c(x)
x[w]=d},
q2(d,e){var x,w,v=this
if(e==null)e=d.length
v.Sm(e)
x=v.d
w=v.f
D.D.dG(x,w,w+e,d)
v.f+=e},
d2(d){return this.q2(d,null)},
NA(d){if(d instanceof A.Ab){this.d2(d.cE())
return}A.biJ(d,this)},
Yw(d,e){var x,w,v,u,t,s,r,q,p,o=this
o.Sm(e)
x=o.f
w=x-d
if(w<0)throw B.f(A.eS("Back reference before the start of the data"))
v=x+e
if(d>=e){u=o.d
D.D.ce(u,x,v,u,w)}else for(u=o.d,t=u.$flags|0,s=w;x<v;x=r,s=q){r=x+1
q=s+1
p=u[s]
t&2&&B.c(u)
u[x]=p}o.f+=e},
al9(d,e){var x,w=this
if(d<0)d=w.e+w.f+d
if(e==null)e=w.e+w.f
else if(e<0)e=w.e+w.f+e
x=w.e
if(d<x)throw B.f(A.eS("Position "+d+" of the decoded data is no longer held"))
return D.D.dv(w.d,d-x,e-x)},
hu(d){return this.al9(d,null)}}
A.Ad.prototype={
a_S(d,e,f,g){var x,w,v,u
if(g==null)g=0
B.eZ(g,"offset")
if(g<0)g=0
else{x=d.length
if(g>x)g=x}w=d.length-g
if(f==null)f=w
if(f<0||f>w)f=w
v=y.D.b(d)?d:new Uint8Array(B.b0(d))
u=J.cH(D.D.gY(v),v.byteOffset+g,f)
this.b=u
this.d=u.length},
gcK(){return this.c},
gt(d){var x=this.b
return x==null?0:x.length-this.c},
gEo(){var x=this.c,w=this.d
w===$&&B.a()
return x>=w},
x9(d){this.c=d},
b_Y(d){var x,w=this,v=w.c
if(d>=v)w.c=0
else{x=w.d
x===$&&B.a()
if(d<=v-x)w.c=x
else w.c=v-d}},
b_X(){return this.b_Y(1)},
i9(d,e){var x,w=this,v=w.d
v===$&&B.a()
x=w.c
if(e>=v-x)w.c=v
else if(e<=-x)w.c=0
else w.c=x+e},
h(d,e){return this.b[this.c+e]},
xn(d,e,f){var x=this.b
if(x==null)return A.vr(B.b([],y.t),C.bd,null,null)
return A.vr(x,this.a,e,f)},
Gp(d,e){return this.xn(null,d,e)},
bh(){var x=this.b
x.toString
return x[this.c++]},
Nw(d){var x,w,v=this,u=v.b
if(u==null||d>u.length-v.c)return null
x=v.c
w=B.f3(u,x,x+d)
v.c+=d
return w},
wy(d,e,f){var x,w,v,u=this.b
if(u==null)return 0
x=u.length
w=this.c
v=x-w
v=f>v?v:f
if(v<=0)return 0
D.D.ce(d,e,e+v,u,w)
this.c+=v
return v},
cE(){var x,w,v,u,t=this,s=t.b
if(s==null)return new Uint8Array(0)
x=t.gt(0)
w=s.length
v=t.c
u=w-v
if(x<0||x>u)x=u
if(v<0)throw B.f(B.dC(v,0,w,"position",null))
return J.cH(D.D.gY(s),t.b.byteOffset+t.c,x)}}
A.HA.prototype={
Nw(d){return null},
Z(){var x=this.bh(),w=this.bh()
if(this.a===C.hw)return(x<<8|w)>>>0
return(w<<8|x)>>>0},
U(){var x=this,w=x.bh(),v=x.bh(),u=x.bh(),t=x.bh()
if(x.a===C.hw)return(w<<24|v<<16|u<<8|t)>>>0
return(t<<24|u<<16|v<<8|w)>>>0},
e_(d){var x=this,w=x.Gp(d,x.gcK())
x.x9(x.gcK()+w.gt(w))
return w}}
A.IS.prototype={
iB(){},
jv(){return J.cH(D.D.gY(this.c),this.c.byteOffset,this.b)},
XO(d){var x,w=this.c
if(d>w.length){x=new Uint8Array(d)
D.D.dG(x,0,this.b,w)
this.c=x}},
X(d){var x,w,v=this
if(v.b===v.c.length)v.aGx()
x=v.c
w=v.b++
x.$flags&2&&B.c(x)
x[w]=d},
q2(d,e){var x,w,v,u,t=this
if(e==null)e=d.length
while(x=t.b,w=x+e,v=t.c,u=v.length,w>u)t.Iq(w-u)
D.D.dG(v,x,w,d)
t.b+=e},
d2(d){return this.q2(d,null)},
NA(d){var x,w,v,u,t,s=this
if(d instanceof A.Ad){x=d.gt(0)
while(w=s.b,v=w+x,u=s.c,t=u.length,v>t)s.Iq(v-t)
t=d.b
if(t!=null)D.D.ce(u,w,v,t,d.c)
s.b+=x
return}if(d instanceof A.Ab){s.d2(d.cE())
return}s.XO(s.b+d.gt(d))
A.biJ(d,s)},
Yw(d,e){var x,w,v,u,t,s,r,q,p,o=this
while(x=o.b,w=x+e,v=o.c,u=v.length,w>u)o.Iq(w-u)
t=x-d
if(d>=e)D.D.ce(v,x,w,v,t)
else for(u=v.$flags|0,s=t;x<w;x=r,s=q){r=x+1
q=s+1
p=v[s]
u&2&&B.c(v)
v[x]=p}o.b+=e},
Iq(d){var x,w=this.c,v=w.length,u=v+(d==null?1:d),t=v===0?32768:v*2
if(t<u)t=u
x=new Uint8Array(t)
D.D.dG(x,0,this.b,w)
this.c=x},
aGx(){return this.Iq(null)},
gt(d){return this.b}}
A.p_.prototype={
FB(d,e,f){this.d2(B.f3(d,e,f))},
XO(d){},
d8(d){var x=this,w=d&255,v=d>>>8&255
if(x.a===C.hw){x.X(v)
x.X(w)}else{x.X(w)
x.X(v)}},
cX(d){var x=this,w=d&255
if(x.a===C.hw){x.X(D.e.D(d,24)&255)
x.X(D.e.D(d,16)&255)
x.X(D.e.D(d,8)&255)
x.X(w)}else{x.X(w)
x.X(D.e.D(d,8)&255)
x.X(D.e.D(d,16)&255)
x.X(D.e.D(d,24)&255)}},
mA(d){var x,w=this
if((d&9223372036854776e3)>>>0!==0){d=(d^9223372036854776e3)>>>0
x=128}else x=0
if(w.a===C.hw){w.X(x|D.e.D(d,56)&255)
w.X(D.e.D(d,48)&255)
w.X(D.e.D(d,40)&255)
w.X(D.e.D(d,32)&255)
w.X(D.e.D(d,24)&255)
w.X(D.e.D(d,16)&255)
w.X(D.e.D(d,8)&255)
w.X(d&255)
return}w.X(d&255)
w.X(D.e.D(d,8)&255)
w.X(D.e.D(d,16)&255)
w.X(D.e.D(d,24)&255)
w.X(D.e.D(d,32)&255)
w.X(D.e.D(d,40)&255)
w.X(D.e.D(d,48)&255)
w.X(x|D.e.D(d,56)&255)}}
A.WI.prototype={
j(d,e){var x,w,v,u,t
if(e==null)return!1
if(e instanceof A.WI){x=this.a
w=e.a
v=x.length
if(v!==w.length)return!1
for(u=0,t=0;t<v;++t)u|=x[t]^w[t]
return u===0}return!1},
gC(d){return B.ad(this.a)},
k(d){return A.bA6(this.a)}}
A.anb.prototype={
H(d,e){if(this.a!=null)throw B.f(B.bg("add may only be called once."))
this.a=e},
cM(){if(this.a==null)throw B.f(B.bg("add must be called once."))}}
A.art.prototype={
eo(d){var x,w=new A.anb(),v=A.bxM(w)
v.H(0,d)
v.cM()
x=w.a
x.toString
return x}}
A.aru.prototype={
H(d,e){var x,w,v=this
if(v.w)throw B.f(B.bg("Hash.add() called after close()."))
x=v.r
w=e.length
v.r=x+w
v.ar4(e,0,w)},
ar4(d,e,f){var x,w,v=this,u=v.e,t=v.d,s=t.length
for(x=e;;u=0){w=u+f-x
if(w<s){D.D.ce(t,u,w,d,x)
v.e=w
return}D.D.ce(t,u,s,d,x)
x+=s-u
v.S4()}},
S4(){var x,w=this,v=w.f,u=w.c,t=D.bO===w.b,s=v.$flags|0,r=v.length,q=0
do{x=u.getUint32(q*4,t)
s&2&&B.c(v)
v[q]=x;++q}while(q<r)
w.b0J(v)},
cM(){var x,w,v,u,t,s,r,q,p,o=this
if(o.w)return
o.w=!0
if(o.r>1125899906842623)B.U(B.bO("Hashing is unsupported for messages with more than 2^53 bits."))
x=o.d
w=o.e
v=o.e=w+1
x.$flags&2&&B.c(x)
x[w]=128
w=x.length
if(v>w-o.x){D.D.d1(x,v,w,0)
o.S4()
v=o.e=0}u=o.r*8
t=w-8
D.D.d1(x,v,t,0)
s=D.e.au(u,4294967296)
r=u>>>0
x=o.b
w=o.c
v=D.bO===x
q=t+4
p=w.$flags|0
if(x===D.kr){p&2&&B.c(w,11)
w.setUint32(t,s,v)
w.setUint32(q,r,v)}else{p&2&&B.c(w,11)
w.setUint32(t,r,v)
w.setUint32(q,s,v)}o.S4()
o.e=0
x=o.a
x.H(0,new A.WI(o.asM()))
x.cM()},
asM(){var x,w,v,u,t,s,r
if(this.b===$.fe())return J.c9(D.aw.gY(this.y))
x=this.y
w=x.byteLength
v=new Uint8Array(w)
u=J.eR(D.D.gY(v))
for(w=x.length,t=u.$flags|0,s=0;s<w;++s){r=x[s]
t&2&&B.c(u,11)
u.setUint32(s*4,r,!1)}return v}}
A.aYw.prototype={
mE(d){var x=new Uint32Array(B.b0(B.b([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],y.t))),w=new Uint32Array(64),v=new Uint8Array(64),u=new Uint32Array(16)
return new A.aep(x,w,d,D.kr,J.eR(D.D.gY(v)),v,u,8)}}
A.aYx.prototype={
b0J(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h
for(x=this.z,w=x.$flags|0,v=0;v<16;++v){u=d[v]
w&2&&B.c(x)
x[v]=u}for(v=16;v<64;++v){u=x[v-2]
t=x[v-7]
s=x[v-15]
r=x[v-16]
w&2&&B.c(x)
x[v]=((((u>>>17|u<<15)^(u>>>19|u<<13)^u>>>10)>>>0)+t>>>0)+((((s>>>7|s<<25)^(s>>>18|s<<14)^s>>>3)>>>0)+r>>>0)>>>0}w=this.y
q=w[0]
p=w[1]
o=w[2]
n=w[3]
m=w[4]
l=w[5]
k=w[6]
j=w[7]
for(i=q,v=0;v<64;v+=8){h=(j+(((m>>>6|m<<26)^(m>>>11|m<<21)^(m>>>25|m<<7))>>>0)>>>0)+(((m&l^~m&k)>>>0)+(C.fq[v]+x[v]>>>0)>>>0)>>>0
n=n+h>>>0
u=i&p
j=h+((((i>>>2|i<<30)^(i>>>13|i<<19)^(i>>>22|i<<10))>>>0)+((u^i&o^p&o)>>>0)>>>0)>>>0
t=v+1
h=(k+(((n>>>6|n<<26)^(n>>>11|n<<21)^(n>>>25|n<<7))>>>0)>>>0)+(((n&m^~n&l)>>>0)+(C.fq[t]+x[t]>>>0)>>>0)>>>0
o=o+h>>>0
t=j&i
k=h+((((j>>>2|j<<30)^(j>>>13|j<<19)^(j>>>22|j<<10))>>>0)+((t^j&p^u)>>>0)>>>0)>>>0
u=v+2
h=(l+(((o>>>6|o<<26)^(o>>>11|o<<21)^(o>>>25|o<<7))>>>0)>>>0)+(((o&n^~o&m)>>>0)+(C.fq[u]+x[u]>>>0)>>>0)>>>0
p=p+h>>>0
u=k&j
l=h+((((k>>>2|k<<30)^(k>>>13|k<<19)^(k>>>22|k<<10))>>>0)+((u^k&i^t)>>>0)>>>0)>>>0
t=v+3
h=(m+(((p>>>6|p<<26)^(p>>>11|p<<21)^(p>>>25|p<<7))>>>0)>>>0)+(((p&o^~p&n)>>>0)+(C.fq[t]+x[t]>>>0)>>>0)>>>0
i=i+h>>>0
t=l&k
m=h+((((l>>>2|l<<30)^(l>>>13|l<<19)^(l>>>22|l<<10))>>>0)+((t^l&j^u)>>>0)>>>0)>>>0
u=v+4
h=(n+(((i>>>6|i<<26)^(i>>>11|i<<21)^(i>>>25|i<<7))>>>0)>>>0)+(((i&p^~i&o)>>>0)+(C.fq[u]+x[u]>>>0)>>>0)>>>0
j=j+h>>>0
u=m&l
n=h+((((m>>>2|m<<30)^(m>>>13|m<<19)^(m>>>22|m<<10))>>>0)+((u^m&k^t)>>>0)>>>0)>>>0
t=v+5
h=(o+(((j>>>6|j<<26)^(j>>>11|j<<21)^(j>>>25|j<<7))>>>0)>>>0)+(((j&i^~j&p)>>>0)+(C.fq[t]+x[t]>>>0)>>>0)>>>0
k=k+h>>>0
t=n&m
o=h+((((n>>>2|n<<30)^(n>>>13|n<<19)^(n>>>22|n<<10))>>>0)+((t^n&l^u)>>>0)>>>0)>>>0
u=v+6
h=(p+(((k>>>6|k<<26)^(k>>>11|k<<21)^(k>>>25|k<<7))>>>0)>>>0)+(((k&j^~k&i)>>>0)+(C.fq[u]+x[u]>>>0)>>>0)>>>0
l=l+h>>>0
u=o&n
p=h+((((o>>>2|o<<30)^(o>>>13|o<<19)^(o>>>22|o<<10))>>>0)+((u^o&m^t)>>>0)>>>0)>>>0
t=v+7
h=(i+(((l>>>6|l<<26)^(l>>>11|l<<21)^(l>>>25|l<<7))>>>0)>>>0)+(((l&k^~l&j)>>>0)+(C.fq[t]+x[t]>>>0)>>>0)>>>0
m=m+h>>>0
i=h+((((p>>>2|p<<30)^(p>>>13|p<<19)^(p>>>22|p<<10))>>>0)+((p&o^p&n^u)>>>0)>>>0)>>>0}w.$flags&2&&B.c(w)
w[0]=i+q>>>0
w[1]=p+w[1]>>>0
w[2]=o+w[2]>>>0
w[3]=n+w[3]>>>0
w[4]=m+w[4]>>>0
w[5]=l+w[5]>>>0
w[6]=k+w[6]>>>0
w[7]=j+w[7]>>>0}}
A.aep.prototype={}
A.al3.prototype={
J(){return"Channel."+this.b}}
A.e2.prototype={
q(){var x=this.b
return++this.a<x.gt(x)},
gM(){return this.b.h(0,this.a)}}
A.yZ.prototype={
c7(){return new A.yZ(new Uint16Array(B.b0(this.a)))},
gc3(){return C.fm},
gt(d){return this.a.length},
gaR(){return 1},
gcA(){return null},
h(d,e){var x,w=this.a
if(e<w.length){w=w[e]
x=$.dy
w=(x!=null?x:A.dM())[w]}else w=0
return w},
l(d,e,f){var x,w=this.a
if(e<w.length){x=A.dm(f)
w.$flags&2&&B.c(w)
w[e]=x}},
gcr(){return this.ga0()},
ga0(){var x,w=this.a
if(!D.di.ga9(w)){w=w[0]
x=$.dy
w=(x!=null?x:A.dM())[w]}else w=0
return w},
gah(){var x=this.a,w=x.length
if(w===2){x=x[0]
w=$.dy
x=(w!=null?w:A.dM())[x]}else if(w>1){x=x[1]
w=$.dy
x=(w!=null?w:A.dM())[x]}else x=0
return x},
gaj(){var x=this.a,w=x.length
if(w===2){x=x[0]
w=$.dy
x=(w!=null?w:A.dM())[x]}else if(w>2){x=x[2]
w=$.dy
x=(w!=null?w:A.dM())[x]}else x=0
return x},
ga8(){var x=this.a,w=x.length
if(w===2){x=x[1]
w=$.dy
x=(w!=null?w:A.dM())[x]}else if(w>3){x=x[3]
w=$.dy
x=(w!=null?w:A.dM())[x]}else x=0
return x},
gdw(){return this.ga8()/1},
gfX(){return this.a.length===2?this.ga0():A.f6(this)},
gV(d){return new A.e2(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gt(e)===this.a.length){x=e.gC(e)
w=B.P(this,B.m(this).i("n.E"))
x=x===B.ad(w)}return x},
gC(d){var x=B.P(this,B.m(this).i("n.E"))
return B.ad(x)},
$ic7:1}
A.z_.prototype={
c7(){return new A.z_(new Float32Array(B.b0(this.a)))},
gc3(){return C.fX},
gt(d){return this.a.length},
gaR(){return 1},
gcA(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
l(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&B.c(x)
x[e]=f}},
gcr(){var x=this.a
return!D.f5.ga9(x)?x[0]:0},
ga0(){var x=this.a
return!D.f5.ga9(x)?x[0]:0},
gah(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gaj(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
ga8(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:1
return x},
geS(){var x=this.a
return(!D.f5.ga9(x)?x[0]:0)/1},
geT(){return this.gah()/1},
geX(){return this.gaj()/1},
gdw(){return this.ga8()/1},
gfX(){var x=this.a
if(x.length===2)x=!D.f5.ga9(x)?x[0]:0
else x=A.f6(this)
return x},
gV(d){return new A.e2(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gt(e)===this.a.length){x=e.gC(e)
w=B.P(this,B.m(this).i("n.E"))
x=x===B.ad(w)}return x},
gC(d){var x=B.P(this,B.m(this).i("n.E"))
return B.ad(x)},
fc(d,e,f){return A.j3(this,d,e,f,null)},
kl(d){return this.fc(null,d,null)},
$ic7:1}
A.z0.prototype={
c7(){return new A.z0(new Float64Array(B.b0(this.a)))},
gc3(){return C.hP},
gt(d){return this.a.length},
gaR(){return 1},
gcA(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
l(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&B.c(x)
x[e]=f}},
gcr(){var x=this.a
return!D.fu.ga9(x)?x[0]:0},
ga0(){var x=this.a
return!D.fu.ga9(x)?x[0]:0},
gah(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gaj(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
ga8(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:1
return x},
gdw(){return this.ga8()/1},
gfX(){var x=this.a
if(x.length===2)x=!D.fu.ga9(x)?x[0]:0
else x=A.f6(this)
return x},
gV(d){return new A.e2(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gt(e)===this.a.length){x=e.gC(e)
w=B.P(this,B.m(this).i("n.E"))
x=x===B.ad(w)}return x},
gC(d){var x=B.P(this,B.m(this).i("n.E"))
return B.ad(x)},
$ic7:1}
A.z1.prototype={
c7(){return new A.z1(new Int16Array(B.b0(this.a)))},
gc3(){return C.iY},
gt(d){return this.a.length},
gaR(){return 32767},
gcA(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
l(d,e,f){var x,w=this.a
if(e<w.length){x=D.n.A(f)
w.$flags&2&&B.c(w)
w[e]=x}},
gcr(){var x=this.a
return!D.i5.ga9(x)?x[0]:0},
ga0(){var x=this.a
return!D.i5.ga9(x)?x[0]:0},
gah(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gaj(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
ga8(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:0
return x},
gdw(){return this.ga8()/32767},
gfX(){var x=this.a
if(x.length===2)x=!D.i5.ga9(x)?x[0]:0
else x=A.f6(this)
return x},
gV(d){return new A.e2(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gt(e)===this.a.length){x=e.gC(e)
w=B.P(this,B.m(this).i("n.E"))
x=x===B.ad(w)}return x},
gC(d){var x=B.P(this,B.m(this).i("n.E"))
return B.ad(x)},
$ic7:1}
A.z2.prototype={
c7(){return new A.z2(new Int32Array(B.b0(this.a)))},
gc3(){return C.iZ},
gt(d){return this.a.length},
gaR(){return 2147483647},
gcA(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
l(d,e,f){var x,w=this.a
if(e<w.length){x=D.n.A(f)
w.$flags&2&&B.c(w)
w[e]=x}},
gcr(){var x=this.a
return!D.cw.ga9(x)?x[0]:0},
ga0(){var x=this.a
return!D.cw.ga9(x)?x[0]:0},
gah(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gaj(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
ga8(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:0
return x},
gdw(){return this.ga8()/2147483647},
gfX(){var x=this.a
if(x.length===2)x=!D.cw.ga9(x)?x[0]:0
else x=A.f6(this)
return x},
gV(d){return new A.e2(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gt(e)===this.a.length){x=e.gC(e)
w=B.P(this,B.m(this).i("n.E"))
x=x===B.ad(w)}return x},
gC(d){var x=B.P(this,B.m(this).i("n.E"))
return B.ad(x)},
$ic7:1}
A.z3.prototype={
c7(){return new A.z3(new Int8Array(B.b0(this.a)))},
gc3(){return C.iX},
gt(d){return this.a.length},
gaR(){return 127},
gcA(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
l(d,e,f){var x,w=this.a
if(e<w.length){x=D.n.A(f)
w.$flags&2&&B.c(w)
w[e]=x}},
gcr(){var x=this.a
return!D.jz.ga9(x)?x[0]:0},
ga0(){var x=this.a
return!D.jz.ga9(x)?x[0]:0},
gah(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gaj(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
ga8(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:0
return x},
gdw(){return this.ga8()/127},
gfX(){var x=this.a
if(x.length===2)x=!D.jz.ga9(x)?x[0]:0
else x=A.f6(this)
return x},
gV(d){return new A.e2(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gt(e)===this.a.length){x=e.gC(e)
w=B.P(this,B.m(this).i("n.E"))
x=x===B.ad(w)}return x},
gC(d){var x=B.P(this,B.m(this).i("n.E"))
return B.ad(x)},
$ic7:1}
A.z5.prototype={
c7(){var x=this.b
x===$&&B.a()
return new A.z5(this.a,x)},
gc3(){return C.eT},
gaR(){return 1},
gcA(){return null},
rH(d){var x
if(d<this.a){x=this.b
x===$&&B.a()
x=D.e.dm(x,7-d)&1}else x=0
return x},
xB(d,e){var x
if(d>=this.a)return
d=7-d
x=this.b
x===$&&B.a()
this.b=e!==0?(x|D.e.bo(1,d))>>>0:(x&~(D.e.bo(1,d)&255))>>>0},
h(d,e){return this.rH(e)},
l(d,e,f){return this.xB(e,f)},
gcr(){return this.rH(0)},
ga0(){return this.rH(0)},
gah(){return this.rH(this.a===2?0:1)},
gaj(){return this.rH(this.a===2?0:2)},
ga8(){return this.rH(this.a===2?1:3)},
gdw(){return this.rH(this.a===2?1:3)/1},
gfX(){return this.a===2?this.rH(0):A.f6(this)},
fq(d,e,f,g){var x,w=this
w.xB(0,d)
x=w.a
if(x===2)w.xB(1,g)
else if(x>2){w.xB(1,e)
w.xB(2,f)
w.xB(3,g)}},
gV(d){return new A.e2(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gt(e)===this.a){x=e.gC(e)
w=B.P(this,B.m(this).i("n.E"))
x=x===B.ad(w)}return x},
gC(d){var x=B.P(this,B.m(this).i("n.E"))
return B.ad(x)},
$ic7:1,
gt(d){return this.a}}
A.z6.prototype={
c7(){return new A.z6(new Uint16Array(B.b0(this.a)))},
gc3(){return C.cu},
gt(d){return this.a.length},
gaR(){return 65535},
gcA(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
l(d,e,f){var x,w=this.a
if(e<w.length){x=D.n.A(f)
w.$flags&2&&B.c(w)
w[e]=x}},
gcr(){var x=this.a
return!D.di.ga9(x)?x[0]:0},
ga0(){var x=this.a
return!D.di.ga9(x)?x[0]:0},
gah(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gaj(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
ga8(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:0
return x},
gdw(){return this.ga8()/65535},
gfX(){var x=this.a
if(x.length===2)x=!D.di.ga9(x)?x[0]:0
else x=A.f6(this)
return x},
gV(d){return new A.e2(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gt(e)===this.a.length){x=e.gC(e)
w=B.P(this,B.m(this).i("n.E"))
x=x===B.ad(w)}return x},
gC(d){var x=B.P(this,B.m(this).i("n.E"))
return B.ad(x)},
$ic7:1}
A.z7.prototype={
c7(){var x=this.b
x===$&&B.a()
return new A.z7(this.a,x)},
gc3(){return C.fk},
gaR(){return 3},
gcA(){return null},
rI(d){var x
if(d<this.a){x=this.b
x===$&&B.a()
x=D.e.dm(x,6-(d<<1>>>0))&3}else x=0
return x},
xC(d,e){var x,w,v
if(d>=this.a)return
x=C.aIx[d]
w=D.n.A(e)
v=this.b
v===$&&B.a()
this.b=(v&x|D.e.bo(w&3,6-(d<<1>>>0)))>>>0},
h(d,e){return this.rI(e)},
l(d,e,f){return this.xC(e,f)},
gcr(){return this.rI(0)},
ga0(){return this.rI(0)},
gah(){return this.rI(this.a===2?0:1)},
gaj(){return this.rI(this.a===2?0:2)},
ga8(){return this.rI(this.a===2?1:3)},
gdw(){return this.rI(this.a===2?1:3)/3},
gfX(){return this.a===2?this.rI(0):A.f6(this)},
fq(d,e,f,g){var x,w=this
w.xC(0,d)
x=w.a
if(x===2)w.xC(1,g)
else if(x>2){w.xC(1,e)
w.xC(2,f)
w.xC(3,g)}},
gV(d){return new A.e2(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gt(e)===this.a){x=e.gC(e)
w=B.P(this,B.m(this).i("n.E"))
x=x===B.ad(w)}return x},
gC(d){var x=B.P(this,B.m(this).i("n.E"))
return B.ad(x)},
$ic7:1,
gt(d){return this.a}}
A.z8.prototype={
c7(){return new A.z8(new Uint32Array(B.b0(this.a)))},
gc3(){return C.hQ},
gt(d){return this.a.length},
gaR(){return 4294967295},
gcA(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
l(d,e,f){var x,w=this.a
if(e<w.length){x=D.n.A(f)
w.$flags&2&&B.c(w)
w[e]=x}},
gcr(){var x=this.a
return!D.aw.ga9(x)?x[0]:0},
ga0(){var x=this.a
return!D.aw.ga9(x)?x[0]:0},
gah(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gaj(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
ga8(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:0
return x},
gdw(){return this.ga8()/4294967295},
gfX(){var x=this.a
if(x.length===2)x=!D.aw.ga9(x)?x[0]:0
else x=A.f6(this)
return x},
gV(d){return new A.e2(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gt(e)===this.a.length){x=e.gC(e)
w=B.P(this,B.m(this).i("n.E"))
x=x===B.ad(w)}return x},
gC(d){var x=B.P(this,B.m(this).i("n.E"))
return B.ad(x)},
$ic7:1}
A.z9.prototype={
c7(){return new A.z9(this.a,new Uint8Array(B.b0(this.b)))},
gc3(){return C.fl},
gaR(){return 15},
gcA(){return null},
rT(d){var x
if(d<0||d>=this.a)x=0
else{x=this.b
x=d<2?D.e.dm(x[0],4-(d<<2>>>0))&15:D.e.dm(x[1],4-((d&1)<<2))&15}return x},
yn(d,e){var x,w,v,u
if(d>=this.a)return
x=D.e.aM(D.n.A(e),0,15)
if(d>1){d&=1
w=1}else w=0
if(d===0){v=this.b
u=v[w]
v.$flags&2&&B.c(v)
v[w]=(u&15|x<<4)>>>0}else if(d===1){v=this.b
u=v[w]
v.$flags&2&&B.c(v)
v[w]=(u&240|x)>>>0}},
h(d,e){return this.rT(e)},
l(d,e,f){return this.yn(e,f)},
gcr(){return this.rT(0)},
ga0(){return this.rT(0)},
gah(){return this.rT(this.a===2?0:1)},
gaj(){return this.rT(this.a===2?0:2)},
ga8(){return this.rT(this.a===2?1:3)},
gdw(){return this.rT(this.a===2?1:3)/15},
gfX(){return this.a===2?this.rT(0):A.f6(this)},
fq(d,e,f,g){var x,w=this
w.yn(0,d)
x=w.a
if(x===2)w.yn(1,g)
else if(x>2){w.yn(1,e)
w.yn(2,f)
w.yn(3,g)}},
gV(d){return new A.e2(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gt(e)===this.a){x=e.gC(e)
w=B.P(this,B.m(this).i("n.E"))
x=x===B.ad(w)}return x},
gC(d){var x=B.P(this,B.m(this).i("n.E"))
return B.ad(x)},
$ic7:1,
gt(d){return this.a}}
A.kF.prototype={
apS(d,e,f,g){var x=this.a
x.$flags&2&&B.c(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g},
c7(){return new A.kF(new Uint8Array(B.b0(this.a)))},
gc3(){return C.a5},
gt(d){return this.a.length},
gaR(){return 255},
gcA(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
l(d,e,f){var x,w=this.a
if(e<w.length){x=D.n.A(f)
w.$flags&2&&B.c(w)
w[e]=x}},
gcr(){var x=this.a
return!D.D.ga9(x)?x[0]:0},
ga0(){var x=this.a
return!D.D.ga9(x)?x[0]:0},
gah(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gaj(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
ga8(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:255
return x},
geS(){var x=this.a
return(!D.D.ga9(x)?x[0]:0)/255},
geT(){return this.gah()/255},
geX(){return this.gaj()/255},
gdw(){return this.ga8()/255},
gfX(){var x=this.a
if(x.length===2)x=!D.D.ga9(x)?x[0]:0
else x=A.f6(this)
return x},
gV(d){return new A.e2(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gt(e)===this.a.length){x=e.gC(e)
w=B.P(this,B.m(this).i("n.E"))
x=x===B.ad(w)}return x},
gC(d){var x=B.P(this,B.m(this).i("n.E"))
return B.ad(x)},
fc(d,e,f){return A.j3(this,d,e,f,null)},
kl(d){return this.fc(null,d,null)},
$ic7:1}
A.U5.prototype={}
A.ut.prototype={}
A.ii.prototype={
J(){return"Format."+this.b}}
A.H0.prototype={
J(){return"FormatType."+this.b}}
A.Tn.prototype={
J(){return"BlendMode."+this.b}}
A.n0.prototype={
FV(d){var x=$.b4b()
if(!x.am(d))return"<unknown>"
return x.h(0,d).a},
k(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
for(x=j.a,w=new B.dA(x,x.r,x.e),v=y.p,u=y.r,t=y.N,s=y.P,r="";w.q();){q=w.d
r+=q+"\n"
p=x.h(0,q)
for(q=p.a,q=new B.dA(q,q.r,q.e);q.q();){o=q.d
n=p.h(0,o)
r=n==null?r+("\t"+j.FV(o)+"\n"):r+("\t"+j.FV(o)+": "+n.k(0)+"\n")}for(q=p.b.a,o=new B.dA(q,q.r,q.e);o.q();){m=o.d
r+=m+"\n"
if(!q.am(m))q.l(0,m,new A.iJ(B.u(v,u),new A.kM(B.u(t,s))))
l=q.h(0,m)
for(m=l.a,m=new B.dA(m,m.r,m.e);m.q();){k=m.d
n=l.h(0,k)
r=n==null?r+("\t"+j.FV(k)+"\n"):r+("\t"+j.FV(k)+": "+n.k(0)+"\n")}}}return r.charCodeAt(0)==0?r:r},
hs(a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=this,a4=a5.b
a5.b=!0
a5.d8(19789)
a5.d8(42)
a5.cX(8)
x=a3.a
if(x.h(0,"ifd0")==null)x.l(0,"ifd0",new A.iJ(B.u(y.p,y.r),new A.kM(B.u(y.N,y.P))))
w=x.h(0,"ifd1")
v=a3.b
u=v!=null&&!D.D.ga9(v)&&w!=null
if(u){w.l(0,513,A.b5B(0))
w.l(0,514,A.b5B(v.length))}else if(w!=null){t=w.a
t.L(0,513)
t.L(0,514)}s=B.b(["ifd0"],y.s)
for(t=new B.dA(x,x.r,x.e);t.q();){r=t.d
if(r!=="ifd0")s.push(r)}t=y.N
r=y.p
q=B.u(t,r)
for(p=s.length,o=y.r,n=y.P,m=8,l=0;l<s.length;s.length===p||(0,B.o)(s),++l){k=s[l]
j=x.h(0,k)
j.toString
q.l(0,k,m)
i=j.b.a
if(i.am("exif")){h=new Uint32Array(1)
h[0]=0
j.l(0,34665,new A.lQ(h))}else j.a.L(0,34665)
if(i.am("interop")){h=new Uint32Array(1)
h[0]=0
j.l(0,40965,new A.lQ(h))}else j.a.L(0,40965)
if(i.am("gps")){h=new Uint32Array(1)
h[0]=0
j.l(0,34853,new A.lQ(h))}else j.a.L(0,34853)
j=j.a
m+=2+12*j.a+4
for(j=new B.dn(j,j.r,j.e);j.q();){h=j.d
g=C.ep[h.gh_().a]*h.gt(h)
if(g>4)m+=g}for(j=new B.dA(i,i.r,i.e),h=k+".";j.q();){f=j.d
if(!i.am(f))i.l(0,f,new A.iJ(B.u(r,o),new A.kM(B.u(t,n))))
e=i.h(0,f)
e.toString
q.l(0,h+f,m)
e=e.a
d=2+12*e.a+4
for(f=new B.dn(e,e.r,e.e);f.q();){e=f.d
g=C.ep[e.gh_().a]*e.gt(e)
if(g>4)d+=g}m+=d}}if(u)w.h(0,513).nG(m)
a0=s.length
for(p=a0-1,a1=0;a1<a0;++a1){k=s[a1]
a2=x.h(0,k)
j=a2.b.a
if(j.am("exif")){i=a2.h(0,34665)
i.toString
h=q.h(0,k+".exif")
h.toString
i.nG(h)}if(j.am("interop")){i=a2.h(0,40965)
i.toString
h=q.h(0,k+".interop")
h.toString
i.nG(h)}if(j.am("gps")){i=a2.h(0,34853)
i.toString
h=q.h(0,k+".gps")
h.toString
i.nG(h)}i=q.h(0,k)
i.toString
a3.abi(a5,a2,i+2+12*a2.a.a+4)
if(a1===p)a5.cX(0)
else{i=q.h(0,s[a1+1])
i.toString
a5.cX(i)}a3.abj(a5,a2)
for(i=new B.dA(j,j.r,j.e),h=k+".";i.q();){f=i.d
if(!j.am(f))j.l(0,f,new A.iJ(B.u(r,o),new A.kM(B.u(t,n))))
e=j.h(0,f)
e.toString
f=q.h(0,h+f)
f.toString
a3.abi(a5,e,f+2+12*e.a.a+4)
a5.cX(0)
a3.abj(a5,e)}}if(u)a5.d2(v)
a5.b=a4},
abi(d,e,f){var x,w,v,u,t,s,r=e.a
d.d8(r.a)
for(r=new B.dA(r,r.r,r.e);r.q();){x=r.d
w=e.h(0,x)
w.toString
v=x===273
u=v&&w.gh_()===C.fY?C.cE:w.gh_()
t=v&&w.gh_()===C.fY?1:w.gt(w)
d.d8(x)
d.d8(u.a)
d.cX(t)
s=C.ep[w.gh_().a]*w.gt(w)
if(s<=4){w.hs(d)
while(s<4){d.X(0);++s}}else{d.cX(f)
f+=s}}return f},
abj(d,e){var x,w
for(x=e.a,x=new B.dn(x,x.r,x.e);x.q();){w=x.d
if(C.ep[w.gh_().a]*w.gt(w)>4)w.hs(d)}},
iJ(c4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1=this,c2="Length must be a non-negative integer: ",c3=c4.e
c4.e=!0
x=c4.d
d=c4.Z()
if(d===18761){c4.e=!1
if(c4.Z()!==42){c4.e=c3
return!1}}else if(d===19789){c4.e=!0
if(c4.Z()!==42){c4.e=c3
return!1}}else return!1
w=c4.U()
a0=c4.c
c1.c=Math.min(16777216,2*(a0-x)+1024)
v=0
a1=y.p
a2=B.av(a1)
a3=c1.a
a4=y.gn
a5=y.r
a6=y.N
a7=y.P
for(;;){if(!(w>0&&v<64&&a2.H(0,w)))break
try{a8=x+w
c4.d=a8
if(a0-a8<2)break
u=new A.iJ(B.u(a1,a5),new A.kM(B.u(a6,a7)))
t=c4.Z()
if(t*12>a0-c4.d)break
s=t
a8=s
if(a8<0)B.U(B.bC(c2+B.l(a8),null))
r=B.b(new Array(a8),a4)
for(q=0;q<s;++q)J.dc(r,q,c1.a7a(c4,x))
p=r
for(a8=p,a9=a8.length,b0=0;b0<a8.length;a8.length===a9||(0,B.o)(a8),++b0){o=a8[b0]
if(o.b!=null){b1=o.a
b2=o.b
b2.toString
J.dc(u,b1,b2)}}a3.l(0,"ifd"+B.l(v),u);++v
w=c4.U()}catch(b3){break}}for(a8=new B.dn(a3,a3.r,a3.e);a8.q();){n=a8.d
for(a9=C.Se.gdR(),a9=a9.gV(a9);a9.q();){m=a9.gM()
if(n.a.am(m))try{l=J.q(n,m).A(0)
c4.d=x+l
k=new A.iJ(B.u(a1,a5),new A.kM(B.u(a6,a7)))
j=c4.Z()
if(j*12>a0-c4.d)continue
i=j
b1=i
if(b1<0)B.U(B.bC(c2+B.l(b1),null))
h=B.b(new Array(b1),a4)
for(g=0;g<i;++g)J.dc(h,g,c1.a7a(c4,x))
f=h
for(b1=f,b2=b1.length,b0=0;b0<b1.length;b1.length===b2||(0,B.o)(b1),++b0){e=b1[b0]
if(e.b!=null){b4=e.a
b5=e.b
b5.toString
J.dc(k,b4,b5)}}b1=n.b
b2=C.Se.h(0,m)
b2.toString
b1.a.l(0,b2,k)}catch(b3){continue}}}c1.b=null
b6=a3.h(0,"ifd1")
if(b6!=null){a1=b6.a
a1=a1.am(513)&&a1.am(514)}else a1=!1
if(a1){b7=b6.h(0,513).A(0)
b8=b6.h(0,514).A(0)
b9=x+b7
if(b8>0&&b9>=x&&b9+b8<=a0){c0=c4.d
c4.d=b9
c1.b=c4.e_(b8).cE()
c4.d=c0}}c4.e=c3
return!1},
a7a(d,e){var x,w,v,u,t,s,r,q,p,o,n
if((this.c-=12)<0)throw B.f(A.ah("EXIF entries share too much data"))
x=d.Z()
w=d.Z()
v=d.U()
u=new A.a9L(x,null)
if(w>=14)return u
t=C.JF[w]
s=v*C.ep[w]
r=d.d
q=r+4
if(s>this.c){d.d=q
return u}if((s>4?d.d=d.U()+e:r)+s>d.c)return u
p=d.e_(s)
this.c-=s
switch(t.a){case 0:break
case 6:u.b=new A.qR(new Int8Array(B.b0(p.Ah(0,v))))
break
case 1:u.b=new A.oI(new Uint8Array(B.b0(p.e_(v).cE())))
break
case 7:u.b=new A.A2(new Uint8Array(B.b0(p.e_(v).cE())))
break
case 2:u.b=new A.vh(v===0?"":p.fZ(v-1))
break
case 3:u.b=A.bcC(p,v)
break
case 4:u.b=A.bcx(p,v)
break
case 5:u.b=A.bcy(p,v)
break
case 10:u.b=A.bcA(p,v)
break
case 8:u.b=A.bcB(p,v)
break
case 9:u.b=A.bcz(p,v)
break
case 11:u.b=A.bcD(p,v)
break
case 12:u.b=A.bcw(p,v)
break
case 13:if(v===1){r=new A.A0(0)
o=p.U()
n=$.dR()
n.$flags&2&&B.c(n)
n[0]=o
r.a=$.fS()[0]
u.b=r}break}d.d=q
return u}}
A.a9L.prototype={}
A.X1.prototype={}
A.kM.prototype={
aq3(d){if(d!=null)d.a.b1(0,new A.asH(this))},
ga9(d){var x,w=this.a
if(w.a===0)return!0
for(w=new B.dn(w,w.r,w.e);w.q();){x=w.d
if(!(x.a.a===0&&x.b.ga9(0)))return!1}return!0},
am(d){return this.a.am(d)},
h(d,e){var x=this.a
if(!x.am(e))x.l(0,e,new A.iJ(B.u(y.p,y.r),new A.kM(B.u(y.N,y.P))))
x=x.h(0,e)
x.toString
return x},
l(d,e,f){this.a.l(0,e,f)}}
A.iJ.prototype={
aRc(d){d.a.b1(0,new A.asI(this))
d.b.a.b1(0,new A.asJ(this))},
am(d){return this.a.am(d)},
h(d,e){if(typeof e=="string")e=C.vZ.h(0,e)
if(typeof e=="number")return this.a.h(0,e)
return null},
l(d,e,f){var x
if(typeof e=="string")e=C.vZ.h(0,e)
if(!B.lx(e))return
if(f instanceof A.f8)this.a.l(0,e,f)
else{x=$.b4b().h(0,e)
if(x!=null)switch(x.b.a){case 1:break
case 2:break
case 3:break
case 4:break
case 5:break
case 6:break
case 7:break
case 8:break
case 9:break
case 10:break
case 11:break
case 12:break
case 13:break
case 0:break}}},
geK(){var x=this.a.h(0,274)
return x==null?null:x.A(0)},
seK(d){this.a.L(0,274)}}
A.hT.prototype={
J(){return"IfdValueType."+this.b}}
A.f8.prototype={
fn(d,e){return 0},
A(d){return this.fn(0,0)},
oF(d,e){return 0},
oE(d){return this.oF(0,0)},
my(){return new Uint8Array(0)},
k(d){return""},
j(d,e){var x=this
if(e==null)return!1
return e instanceof A.f8&&x.gh_()===e.gh_()&&x.gt(x)===e.gt(e)&&x.gC(x)===e.gC(e)},
gC(d){return 0},
nG(d){}}
A.oI.prototype={
c7(){return new A.oI(new Uint8Array(B.b0(this.a)))},
gh_(){return C.Ba},
gt(d){return this.a.length},
j(d,e){var x,w
if(e==null)return!1
if(e instanceof A.oI){x=this.a
w=e.a
x=x.length===w.length&&B.ad(x)===B.ad(w)}else x=!1
return x},
gC(d){return B.ad(this.a)},
fn(d,e){return this.a[e]},
A(d){return this.fn(0,0)},
nG(d){var x=this.a
x.$flags&2&&B.c(x)
x[0]=d},
my(){return this.a},
hs(d){d.d2(this.a)},
k(d){var x=this.a
return x.length===1?""+x[0]:B.l(x)}}
A.vh.prototype={
c7(){return new A.vh(this.a)},
gh_(){return C.bE},
gt(d){return this.a.length+1},
j(d,e){var x,w
if(e==null)return!1
if(e instanceof A.vh){x=this.a
w=e.a
x=x.length+1===w.length+1&&D.p.gC(x)===D.p.gC(w)}else x=!1
return x},
gC(d){return D.p.gC(this.a)},
my(){return new Uint8Array(B.b0(new B.b2(this.a)))},
hs(d){d.d2(new B.b2(this.a))
d.X(0)},
k(d){return this.a}}
A.vm.prototype={
aq8(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.Z()
w&2&&B.c(x)
x[v]=u}},
c7(){return new A.vm(new Uint16Array(B.b0(this.a)))},
gh_(){return C.bf},
gt(d){return this.a.length},
j(d,e){var x,w
if(e==null)return!1
if(e instanceof A.vm){x=this.a
w=e.a
x=x.length===w.length&&B.ad(x)===B.ad(w)}else x=!1
return x},
gC(d){return B.ad(this.a)},
fn(d,e){return this.a[e]},
A(d){return this.fn(0,0)},
nG(d){var x=this.a
x.$flags&2&&B.c(x)
x[0]=d},
my(){return J.c9(D.di.gY(this.a))},
hs(d){var x,w=this.a,v=w.length
for(x=0;x<v;++x)d.d8(w[x])},
k(d){var x=this.a
return x.length===1?""+x[0]:B.l(x)}}
A.lQ.prototype={
aq5(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.U()
w&2&&B.c(x)
x[v]=u}},
c7(){return new A.lQ(new Uint32Array(B.b0(this.a)))},
gh_(){return C.cE},
gt(d){return this.a.length},
j(d,e){var x,w
if(e==null)return!1
if(e instanceof A.lQ){x=this.a
w=e.a
x=x.length===w.length&&B.ad(x)===B.ad(w)}else x=!1
return x},
gC(d){return B.ad(this.a)},
fn(d,e){return this.a[e]},
A(d){return this.fn(0,0)},
nG(d){var x=this.a
x.$flags&2&&B.c(x)
x[0]=d},
my(){return J.c9(D.aw.gY(this.a))},
hs(d){var x,w=this.a,v=w.length
for(x=0;x<v;++x)d.cX(w[x])},
k(d){var x=this.a
return x.length===1?""+x[0]:B.l(x)}}
A.vi.prototype={
c7(){return new A.vi(B.iL(this.a,!0,y.i))},
gh_(){return C.dO},
gt(d){return this.a.length},
fn(d,e){return this.a[e].A(0)},
A(d){return this.fn(0,0)},
oF(d,e){return this.a[e].oE(0)},
oE(d){return this.oF(0,0)},
j(d,e){var x,w,v
if(e==null)return!1
if(e instanceof A.vi){x=this.a
w=x.length
v=e.a
x=w===v.length&&B.ad(x)===B.ad(v)}else x=!1
return x},
gC(d){return B.ad(this.a)},
hs(d){var x,w,v,u
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,B.o)(x),++v){u=x[v]
d.cX(u.a)
d.cX(u.b)}},
k(d){var x=this.a
return x.length===1?x[0].k(0):B.l(x)}}
A.qR.prototype={
c7(){return new A.qR(new Int8Array(B.b0(this.a)))},
gh_(){return C.Bf},
gt(d){return this.a.length},
j(d,e){var x,w
if(e==null)return!1
if(e instanceof A.qR){x=this.a
w=e.a
x=x.length===w.length&&B.ad(x)===B.ad(w)}else x=!1
return x},
gC(d){return B.ad(this.a)},
fn(d,e){return this.a[e]},
A(d){return this.fn(0,0)},
nG(d){var x=this.a
x.$flags&2&&B.c(x)
x[0]=d},
my(){return J.c9(D.jz.gY(this.a))},
hs(d){d.d2(J.cH(D.jz.gY(this.a),0,null))},
k(d){var x=this.a
return x.length===1?""+x[0]:B.l(x)}}
A.vl.prototype={
aq7(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.Z()
t=$.iz()
t.$flags&2&&B.c(t)
t[0]=u
u=$.j7()[0]
w&2&&B.c(x)
x[v]=u}},
c7(){return new A.vl(new Int16Array(B.b0(this.a)))},
gh_(){return C.Bg},
gt(d){return this.a.length},
j(d,e){var x,w
if(e==null)return!1
if(e instanceof A.vl){x=this.a
w=e.a
x=x.length===w.length&&B.ad(x)===B.ad(w)}else x=!1
return x},
gC(d){return B.ad(this.a)},
fn(d,e){return this.a[e]},
A(d){return this.fn(0,0)},
nG(d){var x=this.a
x.$flags&2&&B.c(x)
x[0]=d},
my(){return J.c9(D.i5.gY(this.a))},
hs(d){var x,w=new Int16Array(1),v=J.aiB(D.i5.gY(w),0,null),u=this.a,t=u.length
for(x=0;x<t;++x){w[0]=u[x]
d.d8(v[0])}},
k(d){var x=this.a
return x.length===1?""+x[0]:B.l(x)}}
A.vj.prototype={
aq6(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.U()
t=$.dR()
t.$flags&2&&B.c(t)
t[0]=u
u=$.fS()[0]
w&2&&B.c(x)
x[v]=u}},
c7(){return new A.vj(new Int32Array(B.b0(this.a)))},
gh_(){return C.Bh},
gt(d){return this.a.length},
j(d,e){var x,w
if(e==null)return!1
if(e instanceof A.vj){x=this.a
w=e.a
x=x.length===w.length&&B.ad(x)===B.ad(w)}else x=!1
return x},
gC(d){return B.ad(this.a)},
fn(d,e){return this.a[e]},
A(d){return this.fn(0,0)},
nG(d){var x=this.a
x.$flags&2&&B.c(x)
x[0]=d},
my(){return J.c9(D.cw.gY(this.a))},
hs(d){var x,w,v,u=this.a,t=u.length
for(x=0;x<t;++x){w=u[x]
v=$.air()
v.$flags&2&&B.c(v)
v[0]=w
d.cX($.b42()[0])}},
k(d){var x=this.a
return x.length===1?""+x[0]:B.l(x)}}
A.vk.prototype={
c7(){return new A.vk(B.iL(this.a,!0,y.i))},
gh_(){return C.Bb},
gt(d){return this.a.length},
j(d,e){var x,w,v
if(e==null)return!1
if(e instanceof A.vk){x=this.a
w=x.length
v=e.a
x=w===v.length&&B.ad(x)===B.ad(v)}else x=!1
return x},
gC(d){return B.ad(this.a)},
fn(d,e){return this.a[e].A(0)},
A(d){return this.fn(0,0)},
oF(d,e){return this.a[e].oE(0)},
oE(d){return this.oF(0,0)},
hs(d){var x,w,v,u,t,s
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,B.o)(x),++v){u=x[v]
t=$.air()
t.$flags&2&&B.c(t)
t[0]=u.a
s=$.b42()
d.cX(s[0])
t[0]=u.b
d.cX(s[0])}},
k(d){var x=this.a
return x.length===1?x[0].k(0):B.l(x)}}
A.A1.prototype={
aq9(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.U()
t=$.dR()
t.$flags&2&&B.c(t)
t[0]=u
u=$.u_()[0]
w&2&&B.c(x)
x[v]=u}},
c7(){return new A.A1(new Float32Array(B.b0(this.a)))},
gh_(){return C.Bc},
gt(d){return this.a.length},
j(d,e){var x,w
if(e==null)return!1
if(e instanceof A.A1){x=this.a
w=e.a
x=x.length===w.length&&B.ad(x)===B.ad(w)}else x=!1
return x},
gC(d){return B.ad(this.a)},
my(){return J.c9(D.f5.gY(this.a))},
oF(d,e){return this.a[e]},
oE(d){return this.oF(0,0)},
hs(d){var x,w=this.a,v=w.length
for(x=0;x<v;++x)d.b12(w[x])},
k(d){var x=this.a
return x.length===1?B.l(x[0]):B.l(x)}}
A.A_.prototype={
aq4(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.MR()
w&2&&B.c(x)
x[v]=u}},
c7(){return new A.A_(new Float64Array(B.b0(this.a)))},
gh_(){return C.Bd},
gt(d){return this.a.length},
j(d,e){var x,w
if(e==null)return!1
if(e instanceof A.A_){x=this.a
w=e.a
x=x.length===w.length&&B.ad(x)===B.ad(w)}else x=!1
return x},
gC(d){return B.ad(this.a)},
oF(d,e){return this.a[e]},
oE(d){return this.oF(0,0)},
my(){return J.c9(D.fu.gY(this.a))},
hs(d){var x,w=this.a,v=w.length
for(x=0;x<v;++x)d.b13(w[x])},
k(d){var x=this.a
return x.length===1?B.l(x[0]):B.l(x)}}
A.A2.prototype={
c7(){return new A.A2(new Uint8Array(B.b0(this.a)))},
gh_(){return C.fY},
gt(d){return this.a.length},
my(){return this.a},
j(d,e){var x,w
if(e==null)return!1
if(e instanceof A.A2){x=this.a
w=e.a
x=x.length===w.length&&B.ad(x)===B.ad(w)}else x=!1
return x},
gC(d){return B.ad(this.a)},
hs(d){d.d2(this.a)},
k(d){return"<data>"}}
A.A0.prototype={
c7(){return A.b5B(this.a)},
gh_(){return C.Be},
gt(d){return 1},
j(d,e){var x
if(e==null)return!1
x=!1
if(e instanceof A.A0)x=this.a===e.a
return x},
gC(d){return this.a},
fn(d,e){if(e!==0)throw B.f(B.fK("Ifd tags must have exactly one entry (the offset)"))
return this.a},
A(d){return this.fn(0,0)},
nG(d){this.a=d},
my(){var x=this.a
return new Uint8Array(B.b0(B.b([D.e.D(x,24),D.e.D(x,16),D.e.D(x,8),x],y.t)))},
hs(d){d.cX(this.a)},
k(d){return"Ifd@"+this.a}}
A.ny.prototype={
yC(d,e,f,g){var x,w,v,u,t=this
if(e<=0||f<=0||g<=0)return
x=t.a
if(x<=0)return
w=t.c
v=x-w
if(!(f!==0&&e>D.e.bx(v,f)))u=g!==0&&e*f>D.e.bx(v,g)
else u=!0
if(u)throw B.f(A.ah(t.b+" exceed the maximum of "+x+" pixels"))
t.c=w+e*f*g},
dZ(d,e,f){return this.yC(0,e,f,1)}}
A.hM.prototype={
J(){return"BmpCompression."+this.b}}
A.akb.prototype={}
A.oi.prototype={
a_O(d,e){var x,w,v,u,t,s,r,q=this,p=q.d,o=p<=40
if(o){x=q.r
x=x===C.rP||x===C.rQ}else x=!0
if(x){x=q.as=d.U()
w=A.b29(x)
q.CW=w
v=D.e.dm(x,w)
x=v>0
q.cx=x?255/v:0
w=q.at=d.U()
u=A.b29(w)
q.cy=u
t=D.e.dm(w,u)
q.db=x?255/t:0
w=q.ax=d.U()
u=A.b29(w)
q.dx=u
s=D.e.dm(w,u)
q.dy=x?255/s:0
if(!o||q.r===C.rQ){o=q.ay=d.U()
x=A.b29(o)
q.fr=x
r=D.e.dm(o,x)
q.fx=r>0?255/r:0}else if(q.f===16){q.ay=4278190080
q.fr=24
q.fx=1}else{q.ay=4278190080
q.fr=24
q.fx=1}}else if(q.f===16){q.as=31744
q.CW=10
q.cx=8.225806451612904
q.at=992
q.cy=5
q.db=8.225806451612904
q.ax=31
q.dx=0
q.dy=8.225806451612904
q.fx=q.fr=q.ay=0}else{q.as=16711680
q.CW=16
q.cx=1
q.at=65280
q.cy=8
q.db=1
q.ax=255
q.dx=0
q.dy=1
q.ay=4278190080
q.fr=24
q.fx=1}o=d.d
d.d=o+(p-(o-q.fy))
if(q.f<=8)q.b_7(d)},
gEf(){var x=this.d
if(x!==40)if(x===124){x=this.ay
x===$&&B.a()
x=x===0}else x=!1
else x=!0
return x},
gaz(){return Math.abs(this.c)},
b_7(d){var x,w,v,u,t,s=this,r=s.z
if(r===0)r=D.e.bi(1,s.f)
if(r>D.e.au(d.c-d.d,4))throw B.f(A.ah("BMP palette of "+r+" colors is larger than the file"))
s.ch=new A.nv(new Uint8Array(r*3),r,3)
for(x=0;x<r;++x){w=J.q(d.a,d.d++)
v=J.q(d.a,d.d++)
u=J.q(d.a,d.d++)
t=J.q(d.a,d.d++)
s.ch.lJ(x,u,v,w,t)}},
aSM(d,e){var x,w,v,u,t,s,r,q,p,o=this
if(o.ch!=null){x=o.f
if(x===1){w=d.bh()
for(v=7;v>=0;--v)e.$4(D.e.iu(w,v)&1,0,0,0)
return}else if(x===2){w=d.bh()
for(v=6;v>=0;v-=2)e.$4(D.e.iu(w,v)&2,0,0,0)}else if(x===4){w=d.bh()
e.$4(D.e.D(w,4)&15,0,0,0)
e.$4(w&15,0,0,0)
return}else if(x===8){e.$4(d.bh(),0,0,0)
return}}x=o.r
if(x===C.rP&&o.f===32){u=d.U()
x=o.as
x===$&&B.a()
t=o.CW
t===$&&B.a()
t=D.e.dm((u&x)>>>0,t)
x=o.cx
x===$&&B.a()
s=D.n.A(t*x)
x=o.at
x===$&&B.a()
t=o.cy
t===$&&B.a()
t=D.e.dm((u&x)>>>0,t)
x=o.db
x===$&&B.a()
r=D.n.A(t*x)
x=o.ax
x===$&&B.a()
t=o.dx
t===$&&B.a()
t=D.e.dm((u&x)>>>0,t)
x=o.dy
x===$&&B.a()
q=D.n.A(t*x)
if(o.gEf())p=255
else{x=o.ay
x===$&&B.a()
t=o.fr
t===$&&B.a()
t=D.e.dm((u&x)>>>0,t)
x=o.fx
x===$&&B.a()
p=D.n.A(t*x)}return e.$4(s,r,q,p)}else{t=o.f
if(t===32&&x===C.yr){q=d.bh()
r=d.bh()
s=d.bh()
p=d.bh()
return e.$4(s,r,q,o.gEf()?255:p)}else if(t===24){q=d.bh()
r=d.bh()
return e.$4(d.bh(),r,q,255)}else if(t===16){u=d.Z()
x=o.as
x===$&&B.a()
t=o.CW
t===$&&B.a()
t=D.e.dm((u&x)>>>0,t)
x=o.cx
x===$&&B.a()
s=D.n.A(t*x)
x=o.at
x===$&&B.a()
t=o.cy
t===$&&B.a()
t=D.e.dm((u&x)>>>0,t)
x=o.db
x===$&&B.a()
r=D.n.A(t*x)
x=o.ax
x===$&&B.a()
t=o.dx
t===$&&B.a()
t=D.e.dm((u&x)>>>0,t)
x=o.dy
x===$&&B.a()
q=D.n.A(t*x)
if(o.gEf())p=255
else{x=o.ay
x===$&&B.a()
t=o.fr
t===$&&B.a()
t=D.e.dm((u&x)>>>0,t)
x=o.fx
x===$&&B.a()
p=D.n.A(t*x)}return e.$4(s,r,q,p)}else throw B.f(A.ah("Unsupported bitsPerPixel ("+t+") or compression ("+x.k(0)+")."))}},
gbD(){return this.b}}
A.Tq.prototype={
i1(d){var x,w
if(!A.baV(A.bF(d,!1,null,0))||d.length<18)return!1
x=A.bF(d,!1,null,0)
x.d+=14
w=x.U()
return w>=12&&w<=124},
h3(d){return A.dk(new A.aka(this,d))},
as1(d){var x
if(!this.i1(d))return null
x=A.bF(d,!1,null,0)
this.a=x
return this.b=A.bnP(x,null)},
h8(d){return A.dk(new A.ak8(this,d))},
as0(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.b
if(d==null)return new A.fl(e,e,e,e,e,0,C.bl,0,0)
x=f.a
x===$&&B.a()
w=d.a.b
w===$&&B.a()
x.d=w
w=d.b
A.hK(w,d.gaz(),f.d,!1)
v=d.f
x=d.r
u=x===C.rN||x===C.rO
if(!u){x=D.e.au(w*v+31,32)
t=d.gaz()
s=f.a
if(x*4*t>s.c-s.d)throw B.f(A.ah("Truncated BMP data"))}x=f.c
if(x)r=4
else if(v===1||v===4||v===8)r=1
else{t=v===32?4:3
r=t}if(x)q=C.a5
else if(v===1)q=C.eT
else{if(v===2)t=C.fk
else if(v===4)t=C.fl
else t=C.a5
q=t}p=x?e:d.ch
o=A.dX(e,e,q,0,C.bl,d.gaz(),e,0,r,p,C.a5,w,!1)
if(u){f.ava(d,o)
return o}n=D.e.au(w*v+31,32)*4
for(m=o.gaz()-1,x=d.c,w=1/x<0,t=x<0,x=x===0;m>=0;--m){l={}
if(!(x?w:t))k=m
else{s=o.a
s=s==null?e:s.b
k=(s==null?0:s)-1-m}s=f.a
j=s.hu(n)
s.d=s.d+(j.c-j.d)
s=o.a
i=s==null
h=i?e:s.a
if(h==null)h=0
l.a=0
g=i?e:s.cu(0,k,e)
if(g==null)g=new A.dp()
while(l.a<h)d.aSM(j,new A.ak7(l,f,h,d,g))}return o},
Cv(d,e,f,g,h){var x
if(f<0||g<0||f>=e.gbD()||g>=e.gaz())return
x=e.j4(f,!D.e.gnk(d.c)?e.gaz()-1-g:g)
if(this.c&&d.ch!=null)x.fq(d.ch.ei(h),d.ch.iN(h),d.ch.iL(h),d.ch.hV(h))
else x.fq(h,0,0,0)},
ava(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k="Unsupported bitsPerPixel (",j="Truncated BMP data",i=") or compression ("
if(d.ch==null)throw B.f(A.ah("BMP RLE data requires a palette"))
x=d.r
if(x===C.rN&&d.f!==8)throw B.f(A.ah(k+d.f+i+x.k(0)+")."))
w=x===C.rO
if(w&&d.f!==4)throw B.f(A.ah(k+d.f+i+x.k(0)+")."))
v=0
u=0
for(;;){x=l.a
x===$&&B.a()
t=x.d
s=t>=x.c
if(!!s)break
A:{if(s)B.U(A.ah(j))
s=x.a
x.d=t+1
r=J.q(s,t)
if(r!==0){x=l.a
t=x.d
if(t>=x.c)B.U(A.ah(j))
s=x.a
x.d=t+1
q=J.q(s,t)
if(w){p=D.e.D(q,4)&15
o=q&15
for(n=0;n<r;++n){l.Cv(d,e,v,u,(n&1)===0?p:o);++v}}else for(n=0;n<r;++n){l.Cv(d,e,v,u,q);++v}break A}x=l.a
t=x.d
if(t>=x.c)B.U(A.ah(j))
s=x.a
x.d=t+1
m=J.q(s,t)
if(m===0){++u
v=0}else if(m===1)break
else if(m===2){x=l.a
t=x.d
if(t>=x.c)B.U(A.ah(j))
s=x.a
x.d=t+1
v+=J.q(s,t)
x=l.a
t=x.d
if(t>=x.c)B.U(A.ah(j))
s=x.a
x.d=t+1
u+=J.q(s,t)}else if(w){for(n=0;n<m;){x=l.a
t=x.d
if(t>=x.c)B.U(A.ah(j))
s=x.a
x.d=t+1
q=J.q(s,t)
l.Cv(d,e,v,u,D.e.D(q,4)&15);++v;++n
if(n<m){l.Cv(d,e,v,u,q&15);++v;++n}}if((D.e.D(m+1,1)&1)!==0){x=l.a
t=x.d
if(t>=x.c)B.U(A.ah(j))
s=x.a
x.d=t+1
J.q(s,t)}}else{for(n=0;n<m;++n){x=l.a
t=x.d
if(t>=x.c)B.U(A.ah(j))
s=x.a
x.d=t+1
l.Cv(d,e,v,u,J.q(s,t));++v}if((m&1)!==0){x=l.a
t=x.d
if(t>=x.c)B.U(A.ah(j))
s=x.a
x.d=t+1
J.q(s,t)}}}}},
kR(d,e){return A.dk(new A.ak9(this,d,e))},
as_(d,e){var x=this.h3(d)
if(x==null||x.b<1||x.gaz()<1)return null
return this.h8(0)}}
A.ana.prototype={}
A.Gb.prototype={}
A.amR.prototype={}
A.X3.prototype={}
A.Yp.prototype={
EJ(){return this.w},
nC(d,e,f,g,h){throw B.f(A.ah("B44 compression not yet supported."))},
Ap(d,e,f){return this.nC(d,e,f,null,null)},
k(d){return B.l(this.r)+" "+this.x}}
A.uP.prototype={
J(){return"ExrChannelType."+this.b}}
A.uO.prototype={
J(){return"ExrChannelName."+this.b}}
A.X4.prototype={
apX(d){var x=this,w=d.F7()
x.a=w
if(w.length===0)return
x.c=C.aXe[d.U()]
d.bh()
d.d+=3
x.f=d.U()
x.r=d.U()
w=x.a
if(w==="R"){x.w=!0
x.b=C.a7C}else if(w==="G"){x.w=!0
x.b=C.a7D}else if(w==="B"){x.w=!0
x.b=C.a7E}else if(w==="A"){x.w=!0
x.b=C.a7F}else{x.w=!1
x.b=C.a7G}switch(x.c.a){case 0:x.d=4
break
case 1:x.d=2
break
case 2:x.d=4
break}}}
A.lI.prototype={
J(){return"ExrCompressorType."+this.b}}
A.apo.prototype={
nC(d,e,f,g,h){throw B.f(A.ah("Unsupported compression type"))},
Ap(d,e,f){return this.nC(d,e,f,null,null)}}
A.asZ.prototype={}
A.apt.prototype={}
A.zH.prototype={
gt(d){return this.a}}
A.apu.prototype={
apY(d,e){var x,w,v,u,t,s=this,r=A.bF(d,!1,null,0)
if(r.U()!==20000630)throw B.f(A.ah("File is not an OpenEXR image file."))
x=s.d=r.bh()
if(x!==2)throw B.f(A.ah("Cannot read version "+x+" image files."))
x=s.e=r.nw()
if((x&4294967289)>>>0!==0)throw B.f(A.ah("The file format version number's flag field contains unrecognized flags."))
w=new A.ny(e,"Animation frames")
if((x&16)===0){v=s.c
u=A.bcO(v.length,(x&2)!==0,r,e)
if(u.w>0)v.push(u)}else for(x=s.c;;){u=A.bcO(x.length,(s.e&2)!==0,r,e)
v=u.w
if(v<=0)break
w.dZ(0,v,u.x)
x.push(u)}x=s.c
v=x.length
if(v===0)throw B.f(A.ah("Error reading image header"))
for(t=0;t<x.length;x.length===v||(0,B.o)(x),++t)x[t].b_6(r)
s.aJ1(r)},
aJ1(d){var x,w,v,u,t=this
for(x=t.c,w=x.length,v=0;v<x.length;x.length===w||(0,B.o)(x),++v){u=x[v]
t.a=Math.max(t.a,u.w)
t.b=Math.max(t.b,u.x)
if(u.db)t.aJb(u,d)
else t.aJ9(u,d)}},
aJb(b5,b6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=null,b4=this.e
b4===$&&B.a()
x=(b4&16)!==0
b4=b5.b
b4.toString
w=b5.CW
v=b5.ay
u=A.bI(b6,b3,0)
t=b5.c
s=b5.a
r=0
q=0
p=0
for(;;){o=b5.k1
o.toString
if(!(q<o))break
n=0
for(;;){o=b5.id
o.toString
if(!(n<o))break
for(o=p!==0,m=0,l=0;m<b5.go[q];++m)for(k=0;k<b5.fy[n];++k,++l){if(o)break
u.d=v[p][l]
if(x)if(u.U()!==s)throw B.f(A.ah("Invalid Image Data"))
j=u.U()
i=u.U()
u.U()
u.U()
h=u.hu(u.U())
g=h.c
u.d=u.d+(g-h.d)
r+=g-h.d
if(r>J.bE(b6.a))B.U(A.ah("EXR chunks share their data"))
g=b5.dy
g.toString
f=i*g
e=b5.dx
e.toString
g=w.nC(h,j*e,f,e,g)
e=g.length
e=Math.min(e,e)
d=new A.fG(g,0,e,0,!1)
a0=w.a
a1=w.b
a2=t.length
a3=0
a4=0
for(;;){if(!(a4<a1&&f<this.b))break
for(a5=0;a5<a2;++a5){if(a3>=e)break
a6=t[a5]
g=b5.dx
g.toString
a7=j*g
for(a8=0;a8<a0;++a8,++a7){g=a6.c
g===$&&B.a()
switch(g.a){case 1:g=d.Z()
a9=$.dy
b0=(a9!=null?a9:A.dM())[g]
break
case 2:b0=d.Z()
break
case 0:b0=d.U()
break
default:b0=b3}g=a6.d
g===$&&B.a()
a3+=g
g=a6.w
g===$&&B.a()
if(g){g=b4.a
b1=g==null?b3:g.cu(a7,f,b3)
if(b1==null)b1=new A.dp()
g=a6.b
g===$&&B.a()
b1.l(0,g.a,b0)}else{g=a6.a
g===$&&B.a()
a9=b4.b
b2=a9!=null?a9.h(0,g):b3
if(b2!=null)b2.it(a7,f,b0,0,0)}}}++a4;++f}}++n;++p}++q}},
aJ9(a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=null,a6=this.e
a6===$&&B.a()
x=(a6&16)!==0
a6=a7.b
a6.toString
w=a7.CW
v=a7.ay[0]
u=a7.cx
t=A.bI(a8,a5,0)
for(s=v.length,r=a7.c,q=w!=null,p=0,o=0,n=0;n<s;++n){t.d=v[n]
if(x)if(t.U()!==3.141592653589793)throw B.f(A.ah("Invalid Image Data"))
m=t.U()
l=$.dR()
l.$flags&2&&B.c(l)
l[0]=m
m=$.fS()
l[0]=t.U()
k=t.hu(m[0])
m=k.c
t.d=t.d+(m-k.d)
o+=m-k.d
if(o>J.bE(a8.a))B.U(A.ah("EXR chunks share their data"))
if(q){m=w.Ap(k,0,p)
l=m.length
j=new A.fG(m,0,Math.min(l,l),0,!1)}else j=k
i=j.c-j.d
h=r.length
g=0
for(;;){if(!(g<u&&p<this.b))break
f=a7.cy[p]
if(f>=i)break
for(e=0;e<h;++e){if(f>=i)break
d=r[e]
a0=a7.w
for(a1=0;a1<a0;++a1){m=d.c
m===$&&B.a()
switch(m.a){case 1:m=j.Z()
l=$.dy
a2=(l!=null?l:A.dM())[m]
break
case 2:a2=j.Z()
break
case 0:a2=j.U()
break
default:a2=a5}m=d.d
m===$&&B.a()
f+=m
m=d.w
m===$&&B.a()
if(m){m=a6.a
a3=m==null?a5:m.cu(a1,p,a5)
if(a3==null)a3=new A.dp()
m=d.b
m===$&&B.a()
a3.l(0,m.a,a2)}else{m=d.a
m===$&&B.a()
l=a6.b
a4=l!=null?l.h(0,m):a5
if(a4!=null)a4.it(a1,p,a2,0,0)}}}++g;++p}}},
gbD(){return this.a},
gaz(){return this.b}}
A.GH.prototype={
apZ(b3,b4,b5,b6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=this,b1=null,b2=B.u(y.N,y.k)
for(x=b0.e,w=y.t,v=b0.c,u=C.fm;;){t=b5.F7()
if(t.length===0)break
b5.F7()
s=b5.U()
r=b5.hu(s)
b5.d=b5.d+(r.c-r.d)
x.l(0,t,new A.X3(s))
switch(t){case"channels":for(;;){q=new A.X4()
q.apX(r)
p=q.a
p===$&&B.a()
if(p.length===0)break
o=q.w
o===$&&B.a()
if(o){++b0.d
p=q.c
p===$&&B.a()
if(p===C.Ay)u=C.fm
else u=p===C.Az?C.fX:C.hQ}else{o=q.c
o===$&&B.a()
b2.l(0,p,o)}v.push(q)}break
case"chromaticities":p=new Float32Array(8)
b0.at=p
o=r.U()
n=$.dR()
n.$flags&2&&B.c(n)
n[0]=o
o=$.u_()
p[0]=o[0]
p=b0.at
n[0]=r.U()
m=o[0]
p.$flags&2&&B.c(p)
p[1]=m
m=b0.at
n[0]=r.U()
p=o[0]
m.$flags&2&&B.c(m)
m[2]=p
p=b0.at
n[0]=r.U()
m=o[0]
p.$flags&2&&B.c(p)
p[3]=m
m=b0.at
n[0]=r.U()
p=o[0]
m.$flags&2&&B.c(m)
m[4]=p
p=b0.at
n[0]=r.U()
m=o[0]
p.$flags&2&&B.c(p)
p[5]=m
m=b0.at
n[0]=r.U()
p=o[0]
m.$flags&2&&B.c(m)
m[6]=p
p=b0.at
n[0]=r.U()
o=o[0]
p.$flags&2&&B.c(p)
p[7]=o
break
case"compression":b0.ax=C.b0h[J.q(r.a,r.d++)]
break
case"dataWindow":p=r.U()
o=$.dR()
o.$flags&2&&B.c(o)
o[0]=p
p=$.fS()
n=p[0]
o[0]=r.U()
m=p[0]
o[0]=r.U()
l=p[0]
o[0]=r.U()
p=b0.r=B.b([n,m,l,p[0]],w)
b0.w=p[2]-p[0]+1
b0.x=p[3]-p[1]+1
break
case"displayWindow":p=r.U()
o=$.dR()
o.$flags&2&&B.c(o)
o[0]=p
$.fS()
o[0]=r.U()
o[0]=r.U()
o[0]=r.U()
break
case"lineOrder":break
case"pixelAspectRatio":p=r.U()
o=$.dR()
o.$flags&2&&B.c(o)
o[0]=p
$.u_()
break
case"screenWindowCenter":p=r.U()
o=$.dR()
o.$flags&2&&B.c(o)
o[0]=p
$.u_()
o[0]=r.U()
break
case"screenWindowWidth":p=r.U()
o=$.dR()
o.$flags&2&&B.c(o)
o[0]=p
$.u_()
break
case"tiles":b0.dx=r.U()
b0.dy=r.U()
k=J.q(r.a,r.d++)
b0.fr=k&15
b0.fx=D.e.D(k,4)&15
break
case"type":j=r.F7()
if(j!=="deepscanline")if(j!=="deeptile")throw B.f(A.ah("EXR Invalid type: "+j))
break
default:break}}x=b0.w
if(x===0&&b0.x===0)return
A.hK(x,b0.x,b6,!1)
A.b8n(b0.w,b0.x,v.length,b6)
x=b0.w
b0.b=A.dX(b1,b1,u,0,C.bl,b0.x,b1,0,b0.d,b1,C.a5,x,!1)
for(x=new B.dS(b2,b2.$ti.i("dS<1,2>")).gV(0);x.q();){i=x.d
switch(i.b.a){case 1:w=b0.w
p=b0.x
w=new A.A4(new Uint16Array(w*p),w,p,1)
break
case 2:w=b0.w
p=b0.x
w=new A.qT(new Float32Array(w*p),w,p,1)
break
case 0:w=b0.w
p=b0.x
w=new A.A7(new Uint32Array(w*p),w,p,1)
break
default:w=b1}p=b0.b
p.toString
p.akc(i.a,w)}if(b0.db){h={}
g=b0.dx
if(g==null)g=0
f=b0.dy
if(f==null)f=0
if(g<1||f<1)throw B.f(A.ah("Invalid EXR tile size"))
A.hK(g,f,b6,!1)
x=b0.r
x===$&&B.a()
b0.id=b0.asR(x[0],x[2],x[1],x[3])
x=b0.r
b0.k1=b0.asS(x[0],x[2],x[1],x[3])
if(b0.fr!==2)b0.k1=1
x=b0.id
x.toString
w=b0.r
b0.fy=b0.a19(x,w[0],w[2],b0.dx,b0.fx)
w=b0.k1
w.toString
x=b0.r
b0.go=b0.a19(w,x[1],x[3],b0.dy,b0.fx)
x=b0.asO()
b0.k2=x
x*=Math.min(g,b0.w)
b0.k3=x
b0.CW=A.bc4(b0.ax,b0,x,Math.min(f,b0.x))
x=b0.k1
x.toString
w=b0.id
v=b0.fy
p=b0.go
e=0
d=0
for(;d<x;++d){w.toString
a0=0
for(;a0<w;++a0)e+=v[a0]*p[d]}if(e*8>b5.c-b5.d)throw B.f(A.ah("Truncated EXR data"))
h.a=h.b=0
x=b0.id
x.toString
w=b0.k1
w.toString
b0.ay=B.YY(x*w,new A.apv(h,b0),!0,y.aj)}else{x=b0.x
b0.ch=new Uint32Array(x+1)
x=y.p
a1=B.u(x,x)
for(x=v.length,a2=0;a2<v.length;v.length===x||(0,B.o)(v),++a2){a3=v[a2]
w=a3.d
w===$&&B.a()
p=b0.w
o=a3.f
o===$&&B.a()
a4=D.e.bx(w*p,o)
o=a3.r
o===$&&B.a()
p=a1.h(0,o)
a1.l(0,o,(p==null?0:p)+a4)}for(x=new B.dS(a1,a1.$ti.i("dS<1,2>")).gV(0);x.q();){w=x.d
a5=w.a
a4=w.b
w=b0.r
w===$&&B.a()
a6=D.e.R(-w[1],a5)
w=b0.x
v=b0.ch
p=v.$flags|0
for(;a6<w;a6+=a5){o=v[a6]
p&2&&B.c(v)
v[a6]=o+a4}}for(x=b0.x,w=b0.ch,a7=0,a6=0;a6<x;++a6)a7=Math.max(a7,w[a6])
x=A.bc4(b0.ax,b0,a7,b1)
b0.CW=x
x=b0.cx=x.EJ()
w=b0.ch
v=w.length
p=new Uint32Array(v)
b0.cy=p
for(--v,a8=0,a9=0;a9<=v;++a9){if(D.e.R(a9,x)===0)a8=0
p[a9]=a8
a8+=w[a9]}x=D.e.bx(b0.x+x,x)
b0.ay=B.b([new Uint32Array(x-1)],y.hh)}},
asR(d,e,f,g){var x,w,v,u=this
switch(u.fr){case 0:x=1
break
case 1:w=Math.max(e-d+1,g-f+1)
x=(u.fx===0?u.Hq(w):u.GW(w))+1
break
case 2:v=e-d+1
x=(u.fx===0?u.Hq(v):u.GW(v))+1
break
default:throw B.f(A.ah("Unknown LevelMode format."))}return x},
asS(d,e,f,g){var x,w,v,u=this
switch(u.fr){case 0:x=1
break
case 1:w=Math.max(e-d+1,g-f+1)
x=(u.fx===0?u.Hq(w):u.GW(w))+1
break
case 2:v=g-f+1
x=(u.fx===0?u.Hq(v):u.GW(v))+1
break
default:throw B.f(A.ah("Unknown LevelMode format."))}return x},
Hq(d){var x
for(x=0;d>1;){++x
d=D.e.D(d,1)}return x},
GW(d){var x,w
for(x=0,w=0;d>1;){if((d&1)!==0)w=1;++x
d=D.e.D(d,1)}return x+w},
asO(){var x,w,v,u,t
for(x=this.c,w=x.length,v=0,u=0;u<w;++u){t=x[u].d
t===$&&B.a()
v+=t}return v},
a19(d,e,f,g,h){var x,w,v,u,t,s,r=J.hV(d,y.p)
for(x=h===1,w=f-e+1,v=0;v<d;++v){u=D.e.bi(1,v)
t=D.e.bx(w,u)
if(x&&t*u<w)++t
s=Math.max(t,1)
g.toString
r[v]=D.e.bx(s+g-1,g)}return r}}
A.Yq.prototype={
b_6(d){var x,w,v,u,t,s=this
if(s.db)for(x=0;x<s.ay.length;++x)for(w=0;v=s.ay[x],w<v.length;++w){u=d.XA()
v.$flags&2&&B.c(v)
v[w]=u}else{t=s.ay[0].length
for(x=0;x<t;++x){v=s.ay[0]
u=d.XA()
v.$flags&2&&B.c(v)
v[x]=u}}}}
A.at_.prototype={
aqd(d,e,f){var x,w,v,u=this,t=d.c.length,s=J.hV(t,y.aX)
for(x=0;x<t;++x)s[x]=new A.abU()
u.y=s
w=u.w
w.toString
v=D.e.au(w*u.x,2)
u.z=new Uint16Array(v)},
EJ(){return this.x},
nC(a4,a5,a6,a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=this
if(a7==null)a7=a3.c.w
if(a8==null)a8=a3.c.cx
x=a5+a7-1
w=a6+a8-1
v=a3.c
u=v.w
if(x>=u)x=u-1
u=v.x
if(w>=u)w=u-1
a3.a=x-a5+1
a3.b=w-a6+1
t=v.c
s=t.length
for(r=0,q=0;q<s;++q){p=t[q]
v=a3.y
v===$&&B.a()
o=v[q]
o.b=o.a=r
v=p.f
v===$&&B.a()
n=D.e.bx(a5,v)
m=D.e.bx(x,v)
v=n*v<a5?0:1
v=m-n+v
o.c=v
u=p.r
u===$&&B.a()
n=D.e.bx(a6,u)
m=D.e.bx(w,u)
l=n*u<a6?0:1
l=m-n+l
o.d=l
o.e=u
u=p.d
u===$&&B.a()
u=u/2|0
o.f=u
r+=v*l*u}k=a4.Z()
j=a4.Z()
if(j>=8192)throw B.f(A.ah("Error in header for PIZ-compressed data (invalid bitmap size)."))
i=new Uint8Array(8192)
if(k<=j){h=a4.e_(j-k+1)
g=h.c-h.d
for(f=k,q=0;q<g;++q,f=e){e=f+1
i[f]=J.q(h.a,h.d+q)}}d=new Uint16Array(65536)
a0=a3.aJY(i,d)
A.bqj(a4,a4.U(),a3.z,r)
for(q=0;q<s;++q){v=a3.y
v===$&&B.a()
o=v[q]
f=0
for(;;){v=o.f
v===$&&B.a()
if(!(f<v))break
u=a3.z
u.toString
l=o.a
l===$&&B.a()
a1=o.c
a1===$&&B.a()
a2=o.d
a2===$&&B.a()
A.bqm(u,l+f,a1,v,a2,a1*v,a0);++f}}v=a3.z
v.toString
a3.arz(d,v,r)
v=a3.r
if(v==null){v=a3.w
v.toString
v=a3.r=A.IR(!1,v*a3.x+73728)}v.a=0
for(;a6<=w;++a6)for(q=0;q<s;++q){v=a3.y
v===$&&B.a()
o=v[q]
v=o.e
v===$&&B.a()
if(D.e.R(a6,v)!==0)continue
v=o.c
v===$&&B.a()
u=o.f
u===$&&B.a()
a5=v*u
for(;a5>0;--a5){v=a3.r
v.toString
u=a3.z
u.toString
l=o.b
l===$&&B.a()
o.b=l+1
v.d8(u[l])}}v=a3.r
return J.cH(D.D.gY(v.c),0,v.a)},
Ap(d,e,f){return this.nC(d,e,f,null,null)},
arz(d,e,f){var x,w,v
for(x=e.$flags|0,w=0;w<f;++w){v=d[e[w]]
x&2&&B.c(e)
e[w]=v}},
aJY(d,e){var x,w,v,u,t
for(x=e.$flags|0,w=0,v=0;v<65536;++v)if(v===0||(d[v>>>3]&1<<(v&7))>>>0!==0){u=w+1
x&2&&B.c(e)
e[w]=v
w=u}for(u=w;u<65536;u=t){t=u+1
x&2&&B.c(e)
e[u]=0}return w-1}}
A.abU.prototype={}
A.at0.prototype={
EJ(){return this.w},
nC(a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=a0.cE(),d=f.r
d.toString
d=f.w*d
x=A.Sk(e,d)
e=f.x;(e==null?f.x=A.IR(!1,d):e).a=0
w=B.b([0,0,0,0],y.t)
v=new Uint32Array(1)
u=J.cH(D.aw.gY(v),0,null)
if(a3==null)a3=f.c.w
if(a4==null)a4=f.c.cx
t=a1+a3-1
s=a2+a4-1
e=f.c
d=e.w
if(t>=d)t=d-1
d=e.x
if(s>=d)s=d-1
f.a=t-a1+1
f.b=s-a2+1
e=e.c
r=e.length
for(q=a2,p=0;q<=s;++q)for(o=0;o<r;++o){n=e[o]
d=n.r
d===$&&B.a()
if(D.e.R(a2,d)!==0)continue
d=n.f
d===$&&B.a()
m=D.e.bx(a1,d)
l=D.e.bx(t,d)
d=m*d<a1?0:1
k=l-m+d
v[0]=0
d=n.c
d===$&&B.a()
switch(d.a){case 0:w[0]=p
d=p+k
w[1]=d
d+=k
w[2]=d
p=d+k
for(j=0;j<k;++j){d=w[0]
w[0]=d+1
d=x[d]
i=w[1]
w[1]=i+1
i=x[i]
h=w[2]
w[2]=h+1
h=x[h]
v[0]=v[0]+((d<<24|i<<16|h<<8)>>>0)
for(g=0;g<4;++g)f.x.X(u[g])}break
case 1:w[0]=p
d=p+k
w[1]=d
p=d+k
for(j=0;j<k;++j){d=w[0]
w[0]=d+1
d=x[d]
i=w[1]
w[1]=i+1
i=x[i]
v[0]=v[0]+((d<<8|i)>>>0)
for(g=0;g<2;++g)f.x.X(u[g])}break
case 2:w[0]=p
d=p+k
w[1]=d
d+=k
w[2]=d
p=d+k
for(j=0;j<k;++j){d=w[0]
w[0]=d+1
d=x[d]
i=w[1]
w[1]=i+1
i=x[i]
h=w[2]
w[2]=h+1
h=x[h]
v[0]=v[0]+((d<<24|i<<16|h<<8)>>>0)
for(g=0;g<4;++g)f.x.X(u[g])}break}}e=f.x
return J.cH(D.D.gY(e.c),0,e.a)},
Ap(d,e,f){return this.nC(d,e,f,null,null)}}
A.at1.prototype={
EJ(){return 1},
nC(d,e,f,a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=d.c,g=A.IR(!1,(h-d.d)*2)
if(a0==null)a0=i.c.w
if(a1==null)a1=i.c.cx
x=e+a0-1
w=f+a1-1
v=i.c
u=v.w
if(x>=u)x=u-1
v=v.x
if(w>=v)w=v-1
i.a=x-e+1
i.b=w-f+1
while(v=d.d,v<h){u=d.a
d.d=v+1
v=J.q(u,v)
u=$.iA()
u.$flags&2&&B.c(u)
u[0]=v
t=$.j8()[0]
if(t<0){s=-t
for(;r=s-1,s>0;s=r)g.X(J.q(d.a,d.d++))}else for(s=t;r=s-1,s>=0;s=r)g.X(J.q(d.a,d.d++))}q=J.cH(D.D.gY(g.c),0,g.a)
p=q.length
for(h=q.$flags|0,o=1;o<p;++o){v=q[o-1]
u=q[o]
h&2&&B.c(q)
q[o]=v+u-128}h=i.r
if(h==null||h.length!==p)h=i.r=new Uint8Array(p)
v=D.e.au(p+1,2)
for(n=0,m=0;;v=j,n=k){if(m<p){l=m+1
k=n+1
u=q[n]
h.$flags&2&&B.c(h)
h[m]=u}else break
if(l<p){m=l+1
j=v+1
h[l]=q[v]}else break}return h},
Ap(d,e,f){return this.nC(d,e,f,null,null)},
k(d){return B.l(this.w)}}
A.Yr.prototype={
EJ(){return this.x},
nC(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=d.cE(),k=m.w
if(k==null)k=0
x=A.Sk(l,k*m.x)
if(g==null)g=m.c.w
if(h==null)h=m.c.cx
w=e+g-1
v=f+h-1
l=m.c
k=l.w
if(w>=k)w=k-1
l=l.x
if(v>=l)v=l-1
m.a=w-e+1
m.b=v-f+1
u=x.length
for(l=x.$flags|0,t=1;t<u;++t){k=x[t-1]
s=x[t]
l&2&&B.c(x)
x[t]=k+s-128}l=m.y
if(l==null||l.length!==u)l=m.y=new Uint8Array(u)
k=D.e.au(u+1,2)
for(r=0,q=0;;k=n,r=o){if(q<u){p=q+1
o=r+1
s=x[r]
l.$flags&2&&B.c(l)
l[q]=s}else break
if(p<u){q=p+1
n=k+1
l[p]=x[k]}else break}return l},
Ap(d,e,f){return this.nC(d,e,f,null,null)},
k(d){return B.l(this.w)}}
A.app.prototype={
h3(d){return A.dk(new A.aps(this,d))},
h8(d){return A.dk(new A.apq(this,d))},
awD(d){var x=this.a
if(x==null)return null
return x.c[d].b},
kR(d,e){return A.dk(new A.apr(this,d,e))},
awC(d,e){if(this.h3(d)==null)return null
return this.h8(0)}}
A.apO.prototype={
gbD(){return this.a},
gaz(){return this.b}}
A.X6.prototype={
i1(d){var x
if(d.length<16)return!1
for(x=0;x<8;++x)if(d[x]!==C.aYi[x])return!1
return!0},
h3(d){return A.dk(new A.apN(this,d))},
awM(d){var x,w,v,u,t=this
t.b=t.a=null
if(!t.i1(d))return null
x=B.jc(d,0,16)
w=x.getUint32(8,!1)
v=x.getUint32(12,!1)
A.hK(w,v,t.c,!1)
t.b=d
u=new A.apO()
u.a=w
u.b=v
return t.a=u},
awL(){var x,w,v,u,t,s,r,q,p=null,o=this.a,n=this.b
if(o==null||n==null)return p
x=D.e.au(n.length-16,8)
w=o.a
x=D.e.bx(x,w)
v=o.b
if(x<v)throw B.f(A.ah("Truncated farbfeld image"))
u=A.dX(p,p,C.cu,0,C.bl,v,p,0,4,p,C.a5,w,!1)
x=u.a
x.toString
t=y.Q.a(x).d
s=B.jc(n,16,p)
for(r=t.length,x=t.$flags|0,q=0;q<r;++q){w=s.getUint16(q*2,!1)
x&2&&B.c(t)
t[q]=w}return u},
kR(d,e){if(this.h3(d)==null)return null
return A.dk(this.gawK())}}
A.zS.prototype={
aj8(){var x,w,v,u,t,s,r=this,q=r.c
if(q==null)return r.d
x=r.e
if(x!=null&&r.f===q)return x
q=r.d
x=q.a
w=new A.nv(new Uint8Array(x*4),x,4)
for(v=0;v<x;++v){u=q.ei(v)
t=q.iN(v)
s=q.iL(v)
w.lJ(v,u,t,s,v===r.c?0:255)}r.f=r.c
return r.e=w}}
A.H4.prototype={
aq0(d){var x,w,v,u,t,s,r=this
r.a=d.Z()
r.b=d.Z()
r.c=d.Z()
r.d=d.Z()
x=d.bh()
r.e=(x&64)!==0
if((x&128)!==0){r.f=A.b5r(D.e.bi(1,(x&7)+1))
for(w=0;v=r.f,w<v.b;++w){u=J.q(d.a,d.d++)
t=J.q(d.a,d.d++)
s=J.q(d.a,d.d++)
v.d.lI(w,u,t,s)
v.e=null}}r.y=d.d-d.b}}
A.Ys.prototype={}
A.zT.prototype={
gbD(){return this.a},
gaz(){return this.b}}
A.ar4.prototype={
i1(d){var x,w
this.r=A.bF(d,!1,null,0)
this.a=new A.zT(B.b([],y.b))
try{x=this.a4l()
return x}catch(w){return!1}},
h3(d){return A.dk(new A.ar7(this,d))},
ays(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.r=A.bF(d,!1,null,0)
l.a=new A.zT(B.b([],y.b))
if(!l.a4l())return null
t=l.a
A.hK(t.a,t.b,l.b,!0)
x=B.u(y.p,y.dc)
try{while(t=l.r,s=t.d,s<t.c){r=t.a
t.d=s+1
w=J.q(r,s)
switch(w){case 44:v=l.a8R()
if(v==null){t=l.a
return t}t=v
t.r=l.f
t.w=l.d
s=l.c!==0
t.x=s?l.e:-1
if(s){if(v.f==null&&l.a.e!=null){t=l.e
s=J.q(x,t)
if(s==null){s=l.a.e
r=s.a
q=s.b
p=s.c
s=s.d
s=new A.zS(r,q,p,new A.nv(new Uint8Array(B.b0(s.c)),s.a,s.b))
J.dc(x,t,s)
t=s}else t=s
v.f=t}if(v.f!=null)v.f.c=l.e}l.a.r.push(v)
break
case 33:t=l.r
u=J.q(t.a,t.d++)
if(J.d(u,255)){t=l.r
if(t.fZ(J.q(t.a,t.d++))==="NETSCAPE2.0"){o=J.q(t.a,t.d++)
n=J.q(t.a,t.d++)
if(o===3&&n===1)l.w=t.Z()}else l.J3()}else if(J.d(u,249)){t=l.r
t.toString
l.aIY(t)}else l.J3()
break
case 59:t=l.a
return t
default:break}}}catch(m){}return l.a},
aIY(d){var x,w,v,u=this
d.bh()
x=d.bh()
u.f=d.Z()
u.e=d.bh()
d.bh()
u.d=D.e.D(x,2)&7
u.c=x&1
w=d.Gq(1,0)
if(J.q(w.a,w.d)===44){++d.d
v=u.a8R()
if(v==null)return
v.r=u.f
v.w=u.d
w=u.c!==0
v.x=w?u.e:-1
if(w){w=v.f
if(w==null&&u.a.e!=null){w=u.a.e
w.toString
w=v.f=A.bqP(w)}if(w!=null)w.c=u.e}u.a.r.push(v)}},
h8(d){return A.dk(new A.ar5(this,d))},
ayr(d){var x,w,v,u=this,t=u.r
if(t==null||u.a==null)return null
x=u.a.r
w=x.length
if(d>=w)return null
v=x[d]
x=v.y
x===$&&B.a()
t.d=x
return u.av0(v)},
kR(d,e){return A.dk(new A.ar6(this,d,e))},
ayq(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null
if(l.h3(d)==null)return k
x=l.a
w=x.r.length
if(w===1)return l.h8(0)
new A.ny(l.b,"Animation frames").yC(0,x.a,x.b,w)
for(v=k,u=v,t=u,s=t,r=0;x=l.a.r,r<x.length;++r,u=e,t=o){e=x[r]
q=l.h8(r)
if(q==null){if(s==null)return k
break}x=l.a
w=x.a
x=x.b
p=q.a
o=A.dX(k,k,C.a5,0,C.bl,x,k,0,1,p==null?k:p.gcA(),C.a5,w,!1)
x=o.a
x=x==null?k:x.gcA()
x.toString
n=l.atz(x)
x=u==null
if(x)m=k
else m=u.w===3?v:t
if(m==null){w=o.a
d=w==null?k:J.c9(w.gY(w))
if(d==null){w=o.a
w=w==null?k:w.gY(w)
if(w==null)w=D.D.gY(new Uint8Array(0))
d=J.c9(w)}D.D.d1(d,0,d.length,n)}else l.auc(m,o,n)
if(!x&&u.w===2)l.atA(o,u,n)
v=e.w===3?A.k5(o,!1,!1):k
x=e.a
x===$&&B.a()
w=e.b
w===$&&B.a()
l.atQ(q,o,x,w)
o.y=e.r*10
if(s==null){o.r=l.w
s=o}else s.jG(o)}return s},
atz(d){var x,w,v,u,t=d.a
for(x=0;x<t;++x)if(d.hV(x)===0)return x
w=this.a
v=w.e
w=w.c
if(w==null)u=null
else{w=w.a
w=D.e.A(!D.D.ga9(w)?w[0]:0)
u=w}if(u==null)u=0
if(v==null||u>=v.b)return 0
w=v.d
return this.a3i(d,w.ei(u),w.iN(u),w.iL(u))},
a3i(d,e,f,g){var x,w,v,u,t,s,r,q=d.a
for(x=0,w=-1,v=0;v<q;++v){if(d.hV(v)===0)continue
u=e-d.ei(v)
t=f-d.iN(v)
s=g-d.iL(v)
r=u*u+t*t+s*s
if(r===0)return v
if(w===-1||r<w){w=r
x=v}}return x},
auc(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m=d.cE(),l=e.cE(),k=d.a
k=k==null?null:k.gcA()
k.toString
x=e.a
x=x==null?null:x.gcA()
x.toString
w=new Uint8Array(256)
v=k.a
v=v<256?v:256
for(u=x.a,t=!0,s=0;s<v;++s){r=k.ei(s)
q=k.iN(s)
p=k.iL(s)
o=k.hV(s)
if(s<u&&x.ei(s)===r&&x.iN(s)===q&&x.iL(s)===p&&x.hV(s)===o){w[s]=s
continue}w[s]=o===0?f:this.a3i(x,r,q,p)
t=!1}if(t)D.D.dG(l,0,l.length,m)
else for(n=l.length,k=l.$flags|0,s=0;s<n;++s){x=w[m[s]]
k&2&&B.c(l)
l[s]=x}},
atA(d,e,f){var x,w,v,u,t,s=d.cE(),r=d.gbD(),q=e.a
q===$&&B.a()
if(q<r)x=q
else x=r
w=e.c
w===$&&B.a()
v=q+w
v=v<r?v:r
q=e.b
q===$&&B.a()
w=e.d
w===$&&B.a()
u=q+w
u=u<d.gaz()?u:d.gaz()
for(t=q;t<u;++t){q=t*r
D.D.d1(s,q+x,q+v,f)}},
a8R(){var x,w=this.r
if(w.d>=w.c)return null
x=new A.Ys()
x.aq0(w);++this.r.d
this.J3()
return x},
av0(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null
if(k.x==null){k.x=new Uint8Array(256)
k.y=new Uint8Array(4095)
k.z=new Uint8Array(4096)
k.Q=new Uint32Array(4096)}x=k.as=k.r.bh()
w=D.e.bo(1,x)
k.fr=w;++w
k.dy=w
k.dx=w+1;++x
k.db=x
k.cy=D.e.bo(1,x)
k.ch=0
k.cx=4098
k.ax=k.ay=0
x=k.x
x.toString
x.$flags&2&&B.c(x)
x[0]=0
x=k.Q
x.toString
D.aw.d1(x,0,4096,4098)
x=d.c
x===$&&B.a()
w=d.d
w===$&&B.a()
v=d.a
v===$&&B.a()
u=k.a
if(v+x<=u.a){v=d.b
v===$&&B.a()
v=v+w>u.b}else v=!0
if(v)return j
v=d.f
t=v==null?u.e:v
if(t==null)t=k.avj(d.x)
k.at=x*w
s=A.dX(j,j,C.a5,0,C.bl,w,j,0,1,t.aj8(),C.a5,x,!1)
r=new Uint8Array(x)
v=d.e
v===$&&B.a()
if(v){v=d.b
v===$&&B.a()
for(w=v+w,q=0,p=0;q<4;++q)for(o=v+C.aar[q];o<w;o+=C.aRu[q],++p){if(!k.a3U(r))return s
u=s.a
n=u==null
m=n?j:u.a
l=o*(m==null?0:m)
u=n?j:J.c9(u.gY(u))
if(u==null){u=s.a
u=u==null?j:u.gY(u)
if(u==null)u=D.D.gY(new Uint8Array(0))
u=J.c9(u)}D.D.dG(u,l,l+x,r)}}else for(o=0;o<w;++o){if(!k.a3U(r))return s
v=s.a
u=v==null
n=u?j:v.a
l=o*(n==null?0:n)
v=u?j:J.c9(v.gY(v))
if(v==null){v=s.a
v=v==null?j:v.gY(v)
if(v==null)v=D.D.gY(new Uint8Array(0))
v=J.c9(v)}D.D.dG(v,l,l+x,r)}return s},
avj(d){var x,w,v,u,t,s,r,q=this.as
if(q<1)x=1
else x=q>8?8:q
w=D.e.bo(1,x)
v=A.b5r(w)
for(q=v.d,u=w-1,t=w===1,s=0;s<w;++s){r=t?0:D.n.ao(s*255/u)
q.lI(s,r,r,r)
v.e=null}if(d>=0)v.c=d
return v},
atQ(d,e,a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=d.a,h=i==null?null:i.gcA(),g=h.a,f=J.hu(g,y.x)
for(x=0;x<g;++x)f[x]=h.hV(x)!==0
w=d.cE()
v=e.cE()
u=d.gbD()
t=e.gbD()
s=e.gaz()
i=d.a
r=f.length
q=v.$flags|0
p=i==null
o=0
for(;;){n=p?null:i.b
if(!(o<(n==null?0:n)))break
m=o+a1
if(m>=s)break
for(l=o*u,n=m*t,k=0;k<u;++k,++l){j=k+a0
if(j>=t)break
x=w[l]
if(x<r&&f[x]){q&2&&B.c(v)
v[n+j]=x}}++o}},
a4l(){var x,w,v,u,t,s=this,r=s.r.fZ(6)
if(r!=="GIF87a"&&r!=="GIF89a")return!1
x=s.a
x.toString
x.a=s.r.Z()
x=s.a
x.toString
x.b=s.r.Z()
w=s.r.bh()
x=s.a
x.toString
x.c=new A.kF(new Uint8Array(B.b0(B.b([s.r.bh()],y.t))));++s.r.d
if((w&128)!==0){x=s.a
x.toString
x.e=A.b5r(D.e.bi(1,(w&7)+1))
for(v=0;v<s.a.e.b;++v){x=s.r
u=J.q(x.a,x.d++)
x=s.r
t=J.q(x.a,x.d++)
x=s.r
w=J.q(x.a,x.d++)
x=s.a.e
x.d.lI(v,u,t,w)
x.e=null}}s.a.toString
return!0},
a3U(d){var x=this,w=x.at
w.toString
x.at=w-d.length
if(!x.avh(d))return!1
if(x.at===0)x.J3()
return!0},
J3(){var x,w,v,u=this.r
if(u.d>=u.c)return!0
x=u.bh()
for(;;){if(x!==0){u=this.r
u=u.d<u.c}else u=!1
if(!u)break
u=this.r
w=u.d+=x
if(w>=u.c)return!0
v=u.a
u.d=w+1
x=J.q(v,w)}return!0},
avh(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.ch
if(j>4095)return!1
x=d.length
w=0
if(j!==0){v=d.$flags|0
for(;;){if(!(j!==0&&w<x))break
u=w+1
t=k.y
t===$&&B.a()
j=k.ch=j-1
t=t[j]
v&2&&B.c(d)
d[w]=t
w=u}}for(j=d.$flags|0;w<x;){s=k.CW=k.avg()
if(s==null)return!1
if(s===k.dy)return!1
v=k.fr
if(s===v){t=k.dx
r=k.Q
r.toString
q=Math.min(t,4096)
if(v<q)D.aw.d1(r,v,q,4098)
k.dx=k.dy+1
v=k.as+1
k.db=v
k.cy=D.e.bo(1,v)
k.cx=4098}else{if(s<v){u=w+1
j&2&&B.c(d)
d[w]=s
w=u}else{t=k.Q
if(t[s]===4098){r=k.dx-2
if(s===r){s=k.cx
p=k.z
p===$&&B.a()
o=k.y
o===$&&B.a()
n=k.ch++
v=k.QC(t,s,v)
o.$flags&2&&B.c(o)
o[n]=v
p.$flags&2&&B.c(p)
p[r]=v}else return!1}m=0
for(;;){l=m+1
if(!(m<=4095&&s>k.fr&&s<=4095))break
v=k.y
v===$&&B.a()
t=k.ch++
r=k.z
r===$&&B.a()
r=r[s]
v.$flags&2&&B.c(v)
v[t]=r
s=k.Q[s]
m=l}if(l>=4095||s>4095)return!1
v=k.y
v===$&&B.a()
t=k.ch
r=k.ch=t+1
v.$flags&2&&B.c(v)
v[t]=s
t=r
for(;;){if(!(t!==0&&w<x))break
u=w+1
t=k.ch=t-1
r=v[t]
j&2&&B.c(d)
d[w]=r
w=u}}v=k.cx
if(v!==4098&&k.Q[k.dx-2]===4098){t=k.Q
t.toString
r=k.dx-2
t.$flags&2&&B.c(t)
t[r]=v
p=k.CW
o=k.z
n=k.fr
if(p===r){o===$&&B.a()
v=k.QC(t,v,n)
o.$flags&2&&B.c(o)
o[r]=v}else{o===$&&B.a()
p.toString
v=k.QC(t,p,n)
o.$flags&2&&B.c(o)
o[r]=v}}v=k.CW
v.toString
k.cx=v}}return!0},
avg(){var x,w,v,u,t=this
if(t.db>12)return null
while(x=t.ay,w=t.db,x<w){x=t.asa()
x.toString
w=t.ax
v=t.ay
t.ax=(w|D.e.bo(x,v))>>>0
t.ay=v+8}v=t.ax
u=C.aVj[w]
t.ax=D.e.dm(v,w)
t.ay=x-w
x=t.dx
if(x<4097){++x
t.dx=x
x=x>t.cy&&w<12}else x=!1
if(x){t.cy=t.cy<<1>>>0
t.db=w+1}return v&u},
QC(d,e,f){var x,w,v=0
for(;;){if(e>f){x=v+1
w=v<=4095
v=x}else w=!1
if(!w)break
if(e>4095)return 4098
e=d[e]}return e},
asa(){var x,w,v=this,u=v.x,t=u[0],s=u.$flags|0
if(t===0){t=v.r.bh()
s&2&&B.c(u)
u[0]=t
u=v.x
t=u[0]
if(t===0)return null
D.D.dG(u,1,1+t,v.r.e_(t).cE())
u=v.x
x=u[1]
u.$flags&2&&B.c(u)
u[1]=2
u[0]=u[0]-1}else{w=u[1]
s&2&&B.c(u)
u[1]=w+1
x=u[w]
u[0]=t-1}return x}}
A.zX.prototype={
J(){return"IcoType."+this.b}}
A.asD.prototype={
gbD(){return 0},
gaz(){return 0}}
A.Yd.prototype={}
A.asy.prototype={
gaz(){return D.e.au(A.oi.prototype.gaz.call(this),2)},
gEf(){return!(this.d===40&&this.f===32)&&A.oi.prototype.gEf.call(this)}}
A.asz.prototype={
i1(d){var x,w=this,v=A.bF(d,!1,null,0)
w.a=v
try{w.b=A.bct(v)}catch(x){w.b=null}return w.b!=null},
h3(d){return A.dk(new A.asC(this,d))},
kR(d,e){return A.dk(new A.asB(this,d,e))},
aDg(d,e){var x,w,v,u,t,s,r,q=this
if(q.h3(d)==null)return null
x=q.b.e
w=x.length
if(w===1)return q.h8(0)
for(v=0,u=0;u<w;++u)v+=x[u].d
if(v>4*d.length)throw B.f(A.ah("ICO images share too much data"))
t=new A.ny(q.c,"Animation frames")
for(s=null,r=0;r<q.b.e.length;++r){e=q.a5j(r,t)
if(e==null)continue
if(s==null){e.w=C.bl
s=e}else s.jG(e)}return s},
h8(d){return A.dk(new A.asA(this,d))},
a5j(b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=null,b0=a8.a
if(b0!=null){x=a8.b
x=x==null||b1>=x.d}else x=!0
if(x)return a9
w=a8.b.e[b1]
x=y.D.a(b0.a)
b0=b0.b+w.e
v=w.d
u=B.f3(x,b0,b0+v)
b0=a8.c
t=A.b6l(b0)
if(t.i1(u)){if(b2!=null){s=A.b6l(b0).h3(u)
if(s==null)return a9
b2.dZ(0,s.gbD(),s.gaz())}return t.kR(u,0)}r=A.IR(!1,14)
r.d8(19778)
r.cX(v)
r.cX(0)
r.cX(0)
x=A.bF(u,!1,a9,0)
v=A.baU(A.bF(J.cH(D.D.gY(r.c),0,r.a),!1,a9,0))
q=x.d
p=x.U()
o=x.U()
n=$.dR()
n.$flags&2&&B.c(n)
n[0]=o
o=$.fS()
m=o[0]
n[0]=x.U()
o=o[0]
l=x.Z()
k=x.Z()
j=x.U()
if(j>=14)B.U(A.ah("Unsupported BMP compression type: "+j))
j=C.M7[j]
x.U()
n[0]=x.U()
n[0]=x.U()
n=x.U()
x.U()
i=new A.asy(v,m,o,p,l,k,j,n,q)
i.a_O(x,v)
if(p!==40&&l!==1)return a9
if(b2!=null)b2.dZ(0,m,D.e.au(A.oi.prototype.gaz.call(i),2))
h=n===0&&k<=8?40+4*D.e.bi(1,k):40+4*n
v.b=h
r.a-=4
r.cX(h)
g=A.bF(u,!1,a9,0)
f=new A.ana(!0,b0)
f.a=g
f.b=i
e=f.h8(0)
if(k>=32)return e
d=32-D.e.R(m,32)
a0=D.e.au(d===32?m:m+d,8)
for(a1=e.gaz()-1,b0=o<0,x=o===0,o=1/o<0;a1>=0;--a1){if(!(x?o:b0))a2=a1
else{v=e.a
v=v==null?a9:v.b
a2=(v==null?0:v)-1-a1}a3=g.hu(a0)
g.d=g.d+(a3.c-a3.d)
v=e.a
a4=v==null?a9:v.cu(0,a2,a9)
if(a4==null)a4=new A.dp()
for(a5=0;a5<m;){a6=J.q(a3.a,a3.d++)
a7=7
for(;;){if(!(a7>-1&&a5<m))break
if((a6&D.e.bo(1,a7))>>>0!==0)a4.sa8(0)
a4.q();++a5;--a7}}}return e},
aDh(d){return this.a5j(d,null)}}
A.U9.prototype={}
A.vb.prototype={}
A.vc.prototype={}
A.zW.prototype={}
A.ath.prototype={
iJ(d){var x,w,v,u
if(d.c-d.d<14)return
for(x=0;x<12;++x){w=C.MG[x]
if(J.q(d.a,d.d++)!==w)return}v=d.cE()
u=v.length
if(u>=4&&v[0]===0&&B.jc(v,0,null).getUint32(0,!1)===u)this.a_Z(1,1,v)
else this.a_Z(v[0],v[1],B.f3(v,2,null))},
gaZK(){var x,w,v,u,t=this
if(t.c){x=t.a.a
x=x===0||x!==t.b}else x=!0
if(x)return null
w=new A.a7Y(B.b([],y.a))
for(x=t.a,v=1;v<=t.b;++v){u=x.h(0,v)
u.toString
w.H(0,u)}return w.ahX()},
a_Z(d,e,f){var x=this,w=x.b
if(w===0)w=x.b=e
if(d===0||d>e||e!==w||x.a.am(d)){x.c=!1
return}x.a.l(0,d,f)}}
A.ati.prototype={
aqe(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l="ifd0",k=n.a,j=k.as
if(j.h(0,l).a.am(274)){x=j.h(0,l).geK()
x.toString
w=x}else w=0
v=w>=5&&w<=8
u=v?n.c:n.b
t=v?n.b:n.c
s=k.gacL()
if(s==null)throw B.f(A.ah("Unsupported color mode"))
n.x!==$&&B.as()
n.x=s
x=k.c&&k.b!==8
n.y!==$&&B.as()
n.y=x
r=s===C.uw||s===C.Bq?4:3
x=A.dX(m,m,C.a5,0,C.bl,t,m,0,r,m,C.a5,u,!1)
x.e=A.zF(j)
x.gn5().h(0,l).seK(m)
x.c=k.Q
n.d!==$&&B.as()
n.d=x
k=x.a
k=J.c9(k.gY(k))
n.e!==$&&B.as()
n.e=k
q=x.a.ghE()
p=n.b-1
o=n.c-1
k=n.f
switch(w){case 2:k!==$&&B.as()
n.f=p*r
n.r!==$&&B.as()
n.r=-r
n.w!==$&&B.as()
n.w=q
break
case 3:k!==$&&B.as()
n.f=o*q+p*r
n.r!==$&&B.as()
n.r=-r
n.w!==$&&B.as()
n.w=-q
break
case 4:k!==$&&B.as()
n.f=o*q
n.r!==$&&B.as()
n.r=r
n.w!==$&&B.as()
n.w=-q
break
case 5:k!==$&&B.as()
n.f=0
n.r!==$&&B.as()
n.r=q
n.w!==$&&B.as()
n.w=r
break
case 6:k!==$&&B.as()
n.f=o*r
n.r!==$&&B.as()
n.r=q
n.w!==$&&B.as()
n.w=-r
break
case 7:k!==$&&B.as()
n.f=p*q+o*r
n.r!==$&&B.as()
n.r=-q
n.w!==$&&B.as()
n.w=-r
break
case 8:k!==$&&B.as()
n.f=p*q
n.r!==$&&B.as()
n.r=-q
n.w!==$&&B.as()
n.w=r
break
default:k!==$&&B.as()
n.f=0
n.r!==$&&B.as()
n.r=r
n.w!==$&&B.as()
n.w=q
break}},
a0U(b3,b4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=b1.a.CW
for(x=b1.Q,w=b1.b,v=b1.z,u=b4!=null,t=w/2,s=b1.c/2,r=(b3&1)===1,q=!r,p=b1.as,o=0;o<b2.length;++o){n=b2[o]
m=n.f
l=n.r
k=n.e
j=D.e.D(b3,l)
i=u&&b4[o]!=null?b4[o]:k[j]
if(i==null)return!1
h=l===0
if(h&&m===0){x[o]=i
continue}g=v[o]
if(g==null||g.length!==w){g=new Uint8Array(w)
v[o]=g}f=m===1
e=f?Math.min(i.length,D.n.e4(t)):0
d=b1.y
d===$&&B.a()
a0=d&&f&&e>2
a1=!1
if(d)if(l===1){f=m===0||a0
a1=f}if(h)if(a0)for(h=g.$flags|0,a2=0;a2<e;++a2){a3=a2<<1>>>0
a4=i[a2]
a5=a4*3
if(a3<w){if(a2>0)a4=i[a2-1]
h&2&&B.c(g)
g[a3]=a5+a4+1>>>2}f=a3+1
if(f<w){d=a2+1
a6=d<e?i[d]:i[a2]
h&2&&B.c(g)
g[f]=a5+a6+2>>>2}}else for(h=g.$flags|0,a3=0;a3<w;++a3){f=i[D.e.fH(a3,m)]
h&2&&B.c(g)
g[a3]=f}else if(a1){a7=D.n.e4(s)
a8=r?j+1:j-1
a9=a8<0||a8>=a7?i:k[a8]
if(a9==null&&q)a9=p[o]
if(a9==null){if(!u)return!1
a9=i}if(m===0){b0=r?2:1
for(h=g.$flags|0,a3=0;a3<w;++a3){f=i[a3]
d=a9[a3]
h&2&&B.c(g)
g[a3]=f*3+d+b0>>>2}}else for(h=g.$flags|0,a2=0;a2<e;++a2){a3=a2<<1>>>0
a5=i[a2]*3+a9[a2]
if(a3<w){if(a2>0){f=a2-1
a4=i[f]*3+a9[f]}else a4=a5
h&2&&B.c(g)
g[a3]=a5*3+a4+8>>>4}f=a3+1
if(f<w){d=a2+1
a6=d<e?i[d]*3+a9[d]:a5
h&2&&B.c(g)
g[f]=a5*3+a6+7>>>4}}}else for(h=g.$flags|0,a3=0;a3<w;++a3){f=i[D.e.fH(a3,m)]
h&2&&B.c(g)
g[a3]=f}x[o]=g}return!0},
asg(d){return this.a0U(d,null)},
aKf(d){var x,w,v,u,t=this.a.CW
for(x=this.at,w=0;w<t.length;++w){v=t[w]
u=v.e[D.e.D(d,v.r)]
x[w]=u==null?null:new Uint8Array(B.b0(u))}this.ax=d},
abh(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=a0.f
a1===$&&B.a()
x=a0.w
x===$&&B.a()
w=a1+a2*x
a1=a0.x
a1===$&&B.a()
switch(a1.a){case 0:a1=a0.Q[0]
a1.toString
x=a0.b
v=a0.r
u=a0.e
t=w
s=0
while(s<x){r=a1[s]
u===$&&B.a()
u.$flags&2&&B.c(u)
u[t]=r
u[t+1]=r
u[t+2]=r;++s
v===$&&B.a()
t+=v}break
case 1:a1=a0.Q
x=a1[0]
x.toString
a1=a1[1]
a1.toString
v=a0.b
u=a0.r
q=a0.e
t=w
s=0
while(s<v){r=x[s]
q===$&&B.a()
q.$flags&2&&B.c(q)
q[t]=r
q[t+1]=r
q[t+2]=r
q[t+3]=a1[s];++s
u===$&&B.a()
t+=u}break
case 2:a1=a0.Q
x=a1[0]
x.toString
v=a1[1]
v.toString
a1=a1[2]
a1.toString
u=a0.b
q=a0.r
p=a0.e
t=w
s=0
while(s<u){p===$&&B.a()
o=x[s]
p.$flags&2&&B.c(p)
p[t]=o
p[t+1]=v[s]
p[t+2]=a1[s];++s
q===$&&B.a()
t+=q}break
case 3:a1=a0.Q
x=a1[0]
x.toString
v=a1[1]
v.toString
a1=a1[2]
a1.toString
n=$.b9N()
u=a0.b
q=a0.r
p=a0.e
t=w
s=0
while(s<u){r=(x[s]<<8>>>0)+65536
m=v[s]-128
l=a1[s]-128
p===$&&B.a()
o=n[D.e.D(r+359*l,8)]
p.$flags&2&&B.c(p)
p[t]=o
p[t+1]=n[D.e.D(r-88*m-183*l,8)]
p[t+2]=n[D.e.D(r+454*m,8)];++s
q===$&&B.a()
t+=q}break
case 4:a1=a0.Q
x=a1[0]
x.toString
v=a1[1]
v.toString
u=a1[2]
u.toString
a1=a1[3]
a1.toString
q=a0.b
p=a0.r
o=a0.e
t=w
s=0
while(s<q){o===$&&B.a()
k=x[s]
o.$flags&2&&B.c(o)
o[t]=k
o[t+1]=v[s]
o[t+2]=u[s]
o[t+3]=a1[s];++s
p===$&&B.a()
t+=p}break
case 5:a1=a0.Q
x=a1[0]
x.toString
v=a1[1]
v.toString
u=a1[2]
u.toString
a1=a1[3]
a1.toString
q=a0.b
p=a0.r
o=a0.e
t=w
s=0
while(s<q){j=x[s]
i=v[s]
a2=u[s]
h=255-a1[s]
o===$&&B.a()
k=D.n.ao((255-j)*h/255)
o.$flags&2&&B.c(o)
o[t]=k
o[t+1]=D.n.ao((255-i)*h/255)
o[t+2]=D.n.ao((255-a2)*h/255);++s
p===$&&B.a()
t+=p}break
case 6:a1=a0.Q
x=a1[0]
x.toString
v=a1[1]
v.toString
u=a1[2]
u.toString
a1=a1[3]
a1.toString
q=a0.b
p=a0.r
o=a0.e
t=w
s=0
while(s<q){g=a1[s]
o===$&&B.a()
k=x[s]
o.$flags&2&&B.c(o)
o[t]=k*g>>>8
o[t+1]=v[s]*g>>>8
o[t+2]=u[s]*g>>>8;++s
p===$&&B.a()
t+=p}break
case 7:a1=a0.Q
x=a1[0]
x.toString
v=a1[1]
v.toString
u=a1[2]
u.toString
a1=a1[3]
a1.toString
n=$.b9N()
q=a0.b
p=a0.r
o=a0.e
t=w
s=0
while(s<q){f=(x[s]<<8>>>0)+65536
m=v[s]-128
l=u[s]-128
k=n[D.e.D(f+359*l,8)]
e=n[D.e.D(f-88*m-183*l,8)]
d=n[D.e.D(f+454*m,8)]
g=a1[s]
o===$&&B.a()
k=D.e.D((255-k)*g,8)
o.$flags&2&&B.c(o)
o[t]=k
o[t+1]=D.e.D((255-e)*g,8)
o[t+2]=D.e.D((255-d)*g,8);++s
p===$&&B.a()
t+=p}break}},
aiz(d,e){var x,w,v,u,t,s,r,q=this,p=q.ax
if(p>=0){q.ax=-1
x=q.at
if(q.a0U(p,x))q.abh(p)
D.l.d1(x,0,x.length,null)}for(w=d;w<e;++w){if(!q.asg(w)){q.aKf(w)
break}q.abh(w)}p=q.y
p===$&&B.a()
if(p&&e<q.c){v=q.a.CW
u=e-1
for(p=q.as,t=0;t<v.length;++t){s=v[t]
if(s.r===1){r=s.e[D.e.D(u,1)]
p[t]=r==null?null:new Uint8Array(B.b0(r))}}}}}
A.atb.prototype={}
A.nf.prototype={
J(){return"JpegColorMode."+this.b}}
A.vx.prototype={}
A.Yz.prototype={
b0S(d){var x,w,v,u,t,s=this,r=A.bF(d,!0,null,0)
s.e=r
x=r.Gq(2,0)
if(J.q(x.a,x.d)!==255||J.q(x.a,x.d+1)!==216)return!1
if(s.pa()!==216)return!1
w=s.pa()
v=!1
u=!1
for(;;){if(w!==217){r=s.e
r=r.d<r.c}else r=!1
if(!r)break
t=s.e.Z()
if(t<2)break
r=s.e
r.d=r.d+(t-2)
switch(w){case 192:case 193:case 194:v=!0
break
case 218:if(v)return!0
u=!0
break}w=s.pa()}return v&&u},
b_3(d){var x,w,v,u,t,s,r=this
r.e=A.bF(d,!0,null,0)
if(r.pa()!==216)return null
x=new A.atj()
w=r.pa()
v=!1
u=!1
for(;;){if(w!==217){t=r.e
t=t.d<t.c}else t=!1
if(!t)break
switch(w){case 192:case 193:case 194:r.a7b(w,r.a78(),!1)
v=!0
break
case 218:r.a8Q()
u=!0
break
default:r.a8Q()
break}w=r.pa()}t=r.x
if(t!=null){s=t.e
s.toString
x.a=s
t=t.d
t.toString
x.b=t}t=r.x=null
D.l.a2(r.ax)
return v&&u?x:t},
iJ(d){var x,w,v,u,t,s,r=this
r.e=A.bF(d,!0,null,0)
r.aIP()
if(r.ax.length!==1)throw B.f(A.ah("Only single frame JPEGs supported"))
x=r.x
x.toString
if(r.dy!=null)return
if(!r.cx){r.cx=!0
x.aZE(r.b===8)}for(w=x.z,v=x.y,u=r.CW,t=0;t<w.length;++t){s=v.h(0,w[t])
u.push(A.bbm(s.a,x.f,s.b,x.r,r.asf(x,s)))}},
gNV(){var x,w=this.x.d
w.toString
x=this.b
return D.e.bx(w+x-1,x)},
gacL(){var x=this,w=x.x
w=w==null?null:w.z
return A.bCU(w,x.w,x.d,x.r)},
aIP(){var x,w,v,u,t,s=this
s.cy=0
if(s.pa()!==216)throw B.f(A.ah("Start Of Image marker not found."))
x=s.pa()
for(;;){if(x!==217){w=s.e
w===$&&B.a()
w=w.d<w.c}else w=!1
if(!w)break
A:{if(x>=208&&x<=215||x===1){x=s.pa()
break A}v=s.a78()
switch(x){case 224:case 225:case 226:case 227:case 228:case 229:case 230:case 231:case 232:case 233:case 234:case 235:case 236:case 237:case 238:case 239:case 254:s.aIQ(x,v)
break
case 219:s.aIU(v)
break
case 192:case 193:case 194:s.aIW(x,v)
break
case 195:case 197:case 198:case 199:case 200:case 201:case 202:case 203:case 205:case 206:case 207:throw B.f(A.ah("Unhandled frame type "+D.e.i8(x,16)))
case 196:s.aIT(v)
break
case 221:s.y=v.Z()
break
case 218:s.aJ8(v)
break
case 255:w=s.e
w===$&&B.a()
if(J.q(w.a,w.d)!==255)--s.e.d
break
default:w=s.e
w===$&&B.a()
u=!1
if(J.q(w.a,w.d+-3)===255){w=s.e
if(J.q(w.a,w.d+-2)>=192){w=s.e
w=J.q(w.a,w.d+-2)<=254}else w=u}else w=u
if(w){s.e.d-=3
break}if(x!==0)throw B.f(A.ah("Unknown JPEG marker "+D.e.i8(x,16)))
break}x=s.pa()}}t=s.fr.gaZK()
if(t!=null)s.Q=new A.oG("ICC_PROFILE",C.j_,t)},
a8Q(){var x,w=this.e
w===$&&B.a()
x=w.Z()
if(x<2)throw B.f(A.ah("Invalid Block"))
w=this.e
w.d=w.d+(x-2)},
a78(){var x,w=this.e
w===$&&B.a()
x=w.Z()
if(x<2)throw B.f(A.ah("Invalid Block"))
return this.e.e_(x-2)},
pa(){var x,w=this,v=w.e
v===$&&B.a()
if(v.d>=v.c)return 0
do{do{x=w.e.bh()
if(x!==255){v=w.e
v=v.d<v.c}else v=!1}while(v)
v=w.e
if(v.d>=v.c)return x
do{x=w.e.bh()
if(x===255){v=w.e
v=v.d<v.c}else v=!1}while(v)
if(x===0){v=w.e
v=v.d<v.c}else v=!1}while(v)
return x},
aIV(d){if(d.U()!==1165519206)return
if(d.Z()!==0)return
this.as.iJ(d)},
aIQ(d,e){var x,w,v,u,t,s=this,r=e
if(s.dy!=null)x=d===225||d===238
else x=!1
if(x)s.dx=!0
if(d===224){x=r
w=!1
if(J.q(x.a,x.d)===74){x=r
if(J.q(x.a,x.d+1)===70){x=r
if(J.q(x.a,x.d+2)===73){x=r
if(J.q(x.a,x.d+3)===70){x=r
x=J.q(x.a,x.d+4)===0}else x=w}else x=w}else x=w}else x=w
if(x){s.r=!0
x=new A.atk()
w=r
J.q(w.a,w.d+5)
w=r
J.q(w.a,w.d+6)
w=r
J.q(w.a,w.d+7)
w=r
J.q(w.a,w.d+8)
w=r
J.q(w.a,w.d+9)
w=r
J.q(w.a,w.d+10)
w=r
J.q(w.a,w.d+11)
w=r
w=J.q(w.a,w.d+12)
x.f=w
v=r
v=J.q(v.a,v.d+13)
x.r=v
s.f=x
r.Gq(14+3*w*v,14)}}else if(d===225)s.aIV(r)
else if(d===226)s.fr.iJ(r)
else if(d===238){x=r
w=!1
if(J.q(x.a,x.d)===65){x=r
if(J.q(x.a,x.d+1)===100){x=r
if(J.q(x.a,x.d+2)===111){x=r
if(J.q(x.a,x.d+3)===98){x=r
if(J.q(x.a,x.d+4)===101){x=r
x=J.q(x.a,x.d+5)===0}else x=w}else x=w}else x=w}else x=w}else x=w
if(x){u=new A.atb()
x=r
J.q(x.a,x.d+6)
x=r
J.q(x.a,x.d+7)
x=r
J.q(x.a,x.d+8)
x=r
J.q(x.a,x.d+9)
x=r
J.q(x.a,x.d+10)
x=r
u.d=J.q(x.a,x.d+11)
s.w=u}}else if(d===254)try{r.b_9()}catch(t){}},
aIU(d){var x,w,v,u,t,s,r,q,p
for(x=d.c,w=this.at;v=d.d,u=v<x,u;){u=d.a
d.d=v+1
t=J.q(u,v)
s=D.e.D(t,4)
t&=15
if(t>=4)throw B.f(A.ah("Invalid number of quantization tables"))
v=w[t]
if(v==null){v=new Int16Array(64)
w[t]=v}for(u=s!==0,r=0;r<64;++r){q=u?d.Z():J.q(d.a,d.d++)
p=$.aii()[r]
v.$flags&2&&B.c(v)
v[p]=q}}if(u)throw B.f(A.ah("Bad length for DQT block"))},
a7b(d,e,f){var x,w,v,u,t,s,r,q,p,o,n=this
if(n.x!=null)throw B.f(A.ah("Duplicate JPG frame data found."))
x=B.u(y.p,y.d2)
w=B.b([],y.t)
v=new A.YC(x,w)
v.b=d===194
v.c=e.bh()
v.d=e.Z()
v.e=e.Z()
u=e.bh()
for(t=n.at,s=0;s<u;++s){r=J.q(e.a,e.d++)
q=J.q(e.a,e.d++)
p=D.e.D(q,4)
o=J.q(e.a,e.d++)
w.push(r)
x.l(0,r,new A.vx(p&15,q&15,t,o))}if(f)n.aOr(v)
n.x=v
n.ax.push(v)},
aIW(d,e){return this.a7b(d,e,!0)},
aOr(d){var x,w,v,u=d.e
u.toString
x=d.d
x.toString
if(u===0||x===0)throw B.f(A.ah("Invalid JPEG dimensions "+u+"x"+x))
w=this.a
if(w>0&&u*x>w)throw B.f(A.ah("JPEG dimensions "+u+"x"+x+" exceed the maximum of "+w+" pixels"))
u=d.y
x=u.a
if(x===0||x>4)throw B.f(A.ah("Unsupported number of JPEG components: "+x))
for(u=new B.dn(u,u.r,u.e);u.q();){x=u.d
w=x.a
v=!0
if(w>=1)if(w<=4){x=x.b
x=x<1||x>4}else x=v
else x=v
if(x)throw B.f(A.ah("Invalid JPEG sampling factor"))}},
aIT(d){var x,w,v,u,t,s,r,q,p,o,n,m
for(x=d.c,w=this.ch,v=this.ay;u=d.d,u<x;){t=d.a
d.d=u+1
s=J.q(t,u)
r=new Uint8Array(16)
for(q=0,p=0;p<16;++p){r[p]=J.q(d.a,d.d++)
q+=r[p]}o=d.hu(q)
d.d=d.d+(o.c-o.d)
n=o.cE()
if((s&16)!==0){s-=16
m=v}else m=w
if(m.length<=s)D.l.st(m,s+1)
m[s]=this.asj(r,n)}},
aJ8(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this
if(++f.cy>100)throw B.f(A.ah("Too many JPEG scans"))
x=d.bh()
if(x<1||x>4)throw B.f(A.ah("Invalid SOS block"))
w=f.x
w.toString
if(f.gacL()==null)throw B.f(A.ah("Unsupported color mode ("+w.y.a+" components)"))
v=B.b([],y.b7)
for(u=f.ay,t=f.ch,s=w.y,r=0;r<x;++r){q=J.q(d.a,d.d++)
p=J.q(d.a,d.d++)
if(!s.am(q))throw B.f(A.ah("Invalid Component in SOS block"))
o=s.h(0,q)
o.toString
n=D.e.D(p,4)&15
m=p&15
if(n<t.length){l=t[n]
l.toString
o.Q=l
o.at=A.bja(l)}if(m<u.length){l=u[m]
l.toString
o.as=l
o.ax=A.bja(l)}v.push(o)}k=d.bh()
j=d.bh()
i=d.bh()
u=D.e.D(i,4)
t=w.b
t.toString
if(t&&f.b===8&&k>0)return
if(f.dy!=null)throw B.f(C.a2a)
h=!1
if(!f.cx){f.cx=!0
t=s.h(0,w.z[0])
t.toString
if(f.db){o=w.b
o.toString
if(!o){o=v.length
if(o===s.a)if(o<=1)t=t.a===1&&t.b===1
else t=!0
else t=h
h=t}}w.ah5(h,f.b===8)
if(h)f.aMc(w)}t=f.e
t===$&&B.a()
s=f.y
g=new A.YD(t,w,v,s,k,j,u&15,i&15,new Int16Array(64))
u=w.w
u===$&&B.a()
g.f=u
g.r=w.b
if(h)g.ay=f.gauP()
g.qE()},
asj(d,e){var x,w,v,u,t,s,r,q=B.b([],y.e8),p=16
for(;;){if(!(p>0&&d[p-1]===0))break;--p}x=y.fe
q.push(new A.Df(B.b6(2,null,!1,x)))
w=q[0]
for(v=0,u=0;u<p;){for(t=0;t<d[u];++t){w=q.pop()
w.a[w.b]=new A.zW(e[v])
while(s=w.b,s>0)w=q.pop()
w.b=s+1
q.push(w)
for(;q.length<=u;w=r){s=B.b6(2,null,!1,x)
r=new A.Df(s)
q.push(r)
w.a[w.b]=new A.vc(s)}++v}++u
if(u<p){s=B.b6(2,null,!1,x)
r=new A.Df(s)
q.push(r)
w.a[w.b]=new A.vc(s)
w=r}}return q[0].a},
asf(d,e){var x,w,v,u,t,s,r,q,p=e.e
p===$&&B.a()
x=e.f
x===$&&B.a()
w=D.e.bx(8,this.b)
v=p*w
u=new Int32Array(64)
t=new Uint8Array(64)
s=B.b6(x*w,null,!1,y.C)
for(r=0;r<x;++r){for(p=r*w,q=0;q<w;++q)s[p+q]=new Uint8Array(v)
this.a0T(e,r,s,p,t,u)}e.x=new Int16Array(0)
return s},
a0T(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=D.e.bx(8,this.b),j=d.x
j===$&&B.a()
x=d.r
x===$&&B.a()
w=d.c[d.d]
w.toString
v=k===8
u=k===1
x=e*x
t=0
for(;;){s=d.e
s===$&&B.a()
if(!(t<s))break
A:{r=x+t
q=r<<6>>>0
if(u){p=j[d.y?r:q]
s=f[g]
s.toString
o=128+D.n.fh((D.n.fh((5793*D.n.fh((5793*(p*w[0])+512)/1024)+8192)/16384)+8)/16)
if(o<0)n=0
else n=o>255?255:o
s.$flags&2&&B.c(s)
s[t]=n
break A}A.bDX(w,j,q,h,i)
m=t*k
if(v)for(s=m+8,l=0;l<8;++l){n=f[g+l]
if(n!=null)D.D.ce(n,m,s,h,l<<3>>>0)}else A.bro(h,k,f,g,m)}++t}},
ade(d){var x,w,v,u=this
u.db=!0
try{u.iJ(d)}catch(x){if(B.ak(x) instanceof A.PM)return u.a2j(d)
else throw x}w=u.dy
if(w==null)return A.bj4(u)
if(u.dx)return u.a2j(d)
v=w.d
v===$&&B.a()
v.c=u.Q
return v},
a2j(d){var x=this,w=A.YA()
w.a=x.a
w.b=x.b
w.c=x.c
w.d=x.d
w.iJ(d)
return A.bj4(w)},
aMc(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=D.e.bx(8,h.b),f=h.fx
D.l.a2(f)
for(x=d.z,w=x.length,v=y.a,u=d.y,t=h.CW,s=y.C,r=0;r<x.length;x.length===w||(0,B.o)(x),++r){q=u.h(0,x[r])
p=q.a
o=d.f
n=q.b
m=d.r
l=q.f
l===$&&B.a()
t.push(A.bbm(p,o,n,m,B.b6(l*g,null,!1,s)))
k=n*g
j=B.b(new Array(k),v)
for(p=q.e,i=0;i<k;++i){p===$&&B.a()
j[i]=new Uint8Array(p*g)}f.push(j)}h.dy=A.bcZ(h)},
auQ(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=a2.x
a3.toString
x=D.e.bx(8,a2.b)
for(w=a3.z,v=a2.fy,u=a2.go,t=a3.y,s=a2.CW,r=a2.fx,q=0;q<w.length;++q){p=t.h(0,w[q])
o=s[q].e
n=r[q]
for(m=p.b,l=a4*m,k=0;k<m;++k){j=l+k
i=p.f
i===$&&B.a()
if(j>=i)break
for(i=j*x,h=k*x,g=0;g<x;++g)o[i+g]=n[h+g]
a2.a0T(p,k,o,i,v,u)}m=p.x
m===$&&B.a()
l=a2.id
i=m.length
if(l.length<i)l=a2.id=new Int16Array(i)
D.i5.dG(m,0,i,l)}f=a3.r*x
e=a4*f
d=Math.min(e+f,a2.gNV())
if(e<d)a2.dy.aiz(e,d)
for(q=0;q<w.length;++q){p=t.h(0,w[q])
o=s[q].e
a3=p.b
a0=a4*a3*x
a3=a0+a3*x
v=o.length
a1=a0
for(;;){if(!(a1<a3&&a1<v))break
o[a1]=null;++a1}}}}
A.Df.prototype={}
A.PM.prototype={$ici:1}
A.YC.prototype={
ah5(d,e){var x,w,v,u,t,s,r,q,p,o,n=this
for(x=n.y,w=new B.dA(x,x.r,x.e);w.q();){v=x.h(0,w.d)
n.f=Math.max(n.f,v.a)
n.r=Math.max(n.r,v.b)}w=n.e
w.toString
n.w=D.n.e4(w/8/n.f)
w=n.d
w.toString
n.x=D.n.e4(w/8/n.r)
for(w=new B.dA(x,x.r,x.e);w.q();){u=x.h(0,w.d)
u.toString
t=n.e
t.toString
s=u.a
r=D.n.e4(D.n.e4(t/8)*s/n.f)
t=n.d
t.toString
q=u.b
p=D.n.e4(D.n.e4(t/8)*q/n.r)
o=n.w*s
s=n.x
u.e=r
u.f=p
u.r=o
s=u.w=s*q
u.y=e
u.z=d?q:0
t=d?q:s
s=e?1:64
u.x=new Int16Array(o*t*s)}},
aZE(d){return this.ah5(!1,d)}}
A.atj.prototype={
gbD(){return this.a},
gaz(){return this.b}}
A.atk.prototype={}
A.YD.prototype={
qE(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.y,d=e.length,a0=f.r
a0.toString
if(a0)if(f.Q===0)x=f.at===0?f.gauT():f.gauV()
else x=f.at===0?f.gauJ():f.gauL()
else x=f.gauR()
a0=d===1
if(a0){w=e[0]
v=w.e
v===$&&B.a()
w=w.f
w===$&&B.a()
u=v*w}else{w=f.f
w===$&&B.a()
v=f.b.x
v===$&&B.a()
u=w*v}w=f.z
if(w==null||w===0)f.z=u
for(w=f.a,t=0;t<u;){for(s=0;s<d;++s)e[s].ay=0
f.db=0
v=f.z
v.toString
r=Math.min(v,u-t)
if(a0){q=e[0]
for(p=0;p<r;++p){v=q.e
v===$&&B.a()
o=D.e.bx(t,v)
n=D.e.R(t,v)
v=q.z
v=v>0?D.e.R(o,v):o
m=q.r
m===$&&B.a()
f.a2l(q,x,v*m+n);++t
if(f.ay!=null&&D.e.R(t,q.e)===0)f.Sv(D.e.bx(t,q.e))}}else for(p=0;p<r;++p){for(s=0;s<d;++s){q=e[s]
l=q.a
k=q.b
for(j=0;j<k;++j)for(i=0;i<l;++i)f.av1(q,x,t,j,i)}++t
if(f.ay!=null){v=f.f
v===$&&B.a()
v=D.e.R(t,v)===0}else v=!1
if(v){v=f.f
v===$&&B.a()
f.Sv(D.e.bx(t,v))}}f.cx=f.CW=0
v=f.cy=!1
if(t>=u)break
h=J.q(w.a,w.d)
g=J.q(w.a,w.d+1)
if(h===255)if(g>=208?g<=215:v)w.d+=2
else break}if(f.ay!=null){if(a0){e=e[0].f
e===$&&B.a()}else{e=f.b.x
e===$&&B.a()}f.Sv(e)}},
Sv(d){var x,w
while(x=this.ch,x<d){w=this.ay
w.toString
this.ch=x+1
w.$1(x)}},
Q7(){var x,w,v=this,u=v.a,t=u.c
for(;;){if(!(v.cx<=24&&!v.cy))break
x=u.d
if(x>=t){v.cy=!0
break}w=J.q(u.a,x)
if(w===255){x=u.d
if(t-x<2||J.q(u.a,x+1)!==0){v.cy=!0
break}u.d+=2}else ++u.d
v.CW=(v.CW<<8|w)>>>0
v.cx+=8}},
ID(){var x=this,w=x.cx
if(w===0){x.Q7()
w=x.cx
if(w===0)return null}--w
x.cx=w
return D.e.dm(x.CW,w)&1},
C0(d,e){var x,w,v,u,t,s=this
if(s.cx<9)s.Q7()
x=s.cx
if(x>=9){w=e[D.e.dm(s.CW,x-9)&511]
if(w!==0){s.cx=x-(w>>>8)
return w&255}}for(v=d;;){u=s.ID()
if(u==null)return null
t=v[u]
if(t instanceof A.zW)return t.a
if(!(t instanceof A.vc))return null
v=t.a}},
Sb(d){var x=this,w=x.cx
if(w<d){x.Q7()
w=x.cx
if(w<d){x.cx=0
return null}}w-=d
x.cx=w
return(D.e.dm(x.CW,w)&D.e.bi(1,d)-1)>>>0},
Cn(d){var x
if(d==null)return 0
if(d===1)return this.ID()===1?1:-1
x=this.Sb(d)
if(x==null)return 0
if(x>=D.e.bo(1,d-1))return x
return x+D.e.bi(-1,d)+1},
auS(d,e,f){var x,w,v,u,t,s,r,q=this,p=d.Q
p===$&&B.a()
x=d.at
x===$&&B.a()
w=q.C0(p,x)
v=w===0?0:q.Cn(w)
p=d.ay
p===$&&B.a()
p+=v
d.ay=p
e.$flags&2&&B.c(e)
e[f]=p
for(u=1;u<64;){p=d.as
p===$&&B.a()
x=d.ax
x===$&&B.a()
t=q.C0(p,x)
if(t==null)break
s=t&15
r=t>>>4
if(s===0){if(r<15)break
u+=16
continue}u+=r
s=q.Cn(s)
e[f+$.aii()[u]]=s;++u}},
auU(d,e,f){var x,w,v,u=d.Q
u===$&&B.a()
x=d.at
x===$&&B.a()
w=this.C0(u,x)
v=w===0?0:D.e.bi(this.Cn(w),this.ax)
u=d.ay
u===$&&B.a()
u+=v
d.ay=u
e.$flags&2&&B.c(e)
e[f]=u},
auW(d,e,f){var x=e[f],w=this.ID()
w.toString
w=D.e.bi(w,this.ax)
e.$flags&2&&B.c(e)
e[f]=(x|w)>>>0},
auK(d,e,f){var x,w,v,u,t,s,r,q,p=this,o=p.db
if(o>0){p.db=o-1
return}x=p.Q
w=p.as
for(o=p.ax,v=e.$flags|0;x<=w;){u=d.as
u===$&&B.a()
t=d.ax
t===$&&B.a()
t=p.C0(u,t)
t.toString
s=t&15
r=t>>>4
if(s===0){if(r<15){o=p.Sb(r)
o.toString
p.db=o+D.e.bi(1,r)-1
break}x+=16
continue}x+=r
q=$.aii()[x]
u=p.Cn(s)
t=D.e.bi(1,o)
v&2&&B.c(e)
e[f+q]=u*t;++x}},
Sc(d,e){var x,w=D.e.bi(1,this.ax),v=this.ID()
v.toString
if(v!==0&&(d[e]&w)>>>0===0){v=d[e]
x=v>=0?w:-w
d.$flags&2&&B.c(d)
d[e]=v+x}},
auM(d,e,f){var x,w,v,u,t,s,r,q,p=this,o=p.Q,n=p.as
A:for(x=p.ax,w=e.$flags|0,v=0;o<=n;){u=f+$.aii()[o]
t=p.dx
switch(t){case 0:t=d.as
t===$&&B.a()
s=d.ax
s===$&&B.a()
r=p.C0(t,s)
if(r==null)throw B.f(A.ah("Invalid progressive encoding"))
q=r&15
v=r>>>4
if(q===0)if(v<15){t=p.Sb(v)
t.toString
p.db=t+D.e.bi(1,v)
p.dx=4}else{p.dx=1
v=16}else{if(q!==1)throw B.f(A.ah("invalid ACn encoding"))
p.dy=p.Cn(q)
p.dx=v!==0?2:3}continue A
case 1:case 2:if(e[u]!==0)p.Sc(e,u)
else{--v
if(v===0)p.dx=t===2?3:0}break
case 3:if(e[u]!==0)p.Sc(e,u)
else{t=p.dy
t===$&&B.a()
t=D.e.bi(t,x)
w&2&&B.c(e)
e[u]=t
p.dx=0}break
case 4:if(e[u]!==0)p.Sc(e,u)
break}++o}if(p.dx===4)if(--p.db===0)p.dx=0},
av1(d,e,f,g,h){var x,w,v,u=this.f
u===$&&B.a()
x=D.e.bx(f,u)*d.b+g
w=D.e.R(f,u)*d.a+h
u=d.w
u===$&&B.a()
if(x<u){u=d.r
u===$&&B.a()
u=w>=u}else u=!0
if(u)return
u=d.z
u=u>0?D.e.R(x,u):x
v=d.r
v===$&&B.a()
this.a2l(d,e,u*v+w)},
a2l(d,e,f){var x,w,v=d.x
v===$&&B.a()
if(!d.y){e.$3(d,v,f<<6>>>0)
return}x=this.fr
w=v[f]
x.$flags&2&&B.c(x)
x[0]=w
e.$3(d,x,0)
w=x[0]
v.$flags&2&&B.c(v)
v[f]=w}}
A.YB.prototype={
i1(d){var x,w
if(d.length<2||d[0]!==255||d[1]!==216)return!1
try{x=A.YA().b0S(d)
return x}catch(w){return!1}},
h3(d){return A.dk(new A.atf(this,d))},
kR(d,e){return A.dk(new A.ate(this,d,e))},
hN(d){return this.kR(d,null)}}
A.AZ.prototype={
J(){return"PngDisposeMode."+this.b}}
A.Jq.prototype={
J(){return"PngBlendMode."+this.b}}
A.Jr.prototype={}
A.Yt.prototype={}
A.rm.prototype={
J(){return"PngFilterType."+this.b}}
A.azA.prototype={
gbD(){return this.a},
gaz(){return this.b}}
A.at2.prototype={}
A.azw.prototype={
i1(d){var x
if(d.length<8)return!1
for(x=0;x<8;++x)if(d[x]!==C.Mm[x])return!1
return!0},
h3(d){return A.dk(new A.azz(this,d))},
aId(c3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0=this,c1=null,c2=A.bF(c3,!0,c1,0)
c0.f=c2
v=c2.e_(8)
for(u=0;u<8;++u)if(J.q(v.a,v.d+u)!==C.Mm[u])return c1
c0.b=null
for(c2=c0.a,t=c2.db,s=y.t,r=c2.dx,q=y.N,p=y.P,o=y.L,n=c0.c,m=c2.ax,l=!1;;){k=c0.f
j=k.d-k.b
i=k.U()
h=c0.f.fZ(4)
switch(h){case"tEXt":k=c0.f
g=k.hu(i)
k.d=k.d+(g.c-g.d)
f=g.cE()
e=f.length
for(u=0;u<e;++u)if(f[u]===0){k=u+1
m.l(0,D.ek.hN(new Uint8Array(f.subarray(0,B.mD(0,u,e)))),D.ek.hN(new Uint8Array(f.subarray(k,B.mD(k,c1,e)))))
break}c0.f.d+=4
break
case"pHYs":k=c0.f
g=k.hu(i)
k.d=k.d+(g.c-g.d)
d=A.bI(g,c1,0)
d.U()
d.U()
J.q(d.a,d.d++)
c0.f.d+=4
break
case"IHDR":if(l)throw B.f(A.ah("PNG with more than one IHDR chunk"))
k=c0.f
g=k.hu(i)
k.d=k.d+(g.c-g.d)
a0=A.bI(g,c1,0)
a1=a0.cE()
c2.a=a0.U()
k=a0.U()
c2.b=k
A.hK(c2.a,k,n,!1)
c2.c=J.q(a0.a,a0.d++)
c2.d=J.q(a0.a,a0.d++)
J.q(a0.a,a0.d++)
c2.f=J.q(a0.a,a0.d++)
c2.r=J.q(a0.a,a0.d++)
k=c2.d
if(!(k===0||k===2||k===3||k===4||k===6))return c1
if(c2.f!==0)return c1
switch(k){case 0:if(!D.l.n(B.b([1,2,4,8,16],s),c2.c))return c1
break
case 2:if(!D.l.n(B.b([8,16],s),c2.c))return c1
break
case 3:if(!D.l.n(B.b([1,2,4,8],s),c2.c))return c1
break
case 4:if(!D.l.n(B.b([8,16],s),c2.c))return c1
break
case 6:if(!D.l.n(B.b([8,16],s),c2.c))return c1
break}if(c0.f.U()!==A.eF(a1,A.eF(new B.b2(h),0)))throw B.f(A.ah("Invalid "+h+" checksum"))
l=!0
break
case"PLTE":k=c0.f
g=k.hu(i)
k.d=k.d+(g.c-g.d)
c2.w=g.cE()
if(c0.f.U()!==A.eF(o.a(c2.w),A.eF(new B.b2(h),0)))throw B.f(A.ah("Invalid "+h+" checksum"))
break
case"tRNS":k=c0.f
g=k.hu(i)
k.d=k.d+(g.c-g.d)
c2.x=g.cE()
a2=c0.f.U()
k=c2.x
k.toString
if(a2!==A.eF(k,A.eF(new B.b2(h),0)))throw B.f(A.ah("Invalid "+h+" checksum"))
break
case"IEND":c0.f.d+=4
break
case"eXIf":k=c0.f
g=k.hu(i)
k.d=k.d+(g.c-g.d)
x=g.cE()
try{k=x
a3=J.bb(k)
a4=a3.gt(k)
a3=a3.gt(k)
a5=new A.n0(B.u(q,p))
a5.iJ(new A.fG(k,0,Math.min(a4,a3),0,!1))
w=a5
if(!J.mJ(w))c2.CW=w}catch(a6){}c0.f.d+=4
break
case"gAMA":if(i!==4)throw B.f(A.ah("Invalid gAMA chunk"))
c0.f.U()
c0.f.d+=4
break
case"IDAT":r.push(j)
k=c0.f
k.d=(k.d+=i)+4
break
case"acTL":c2.cx=c0.f.U()
c2.cy=c0.f.U()
c0.f.d+=4
break
case"fcTL":c0.f.U()
a7=c0.f.U()
a8=c0.f.U()
a9=c0.f.U()
b0=c0.f.U()
b1=c0.f.Z()
b2=c0.f.Z()
k=c0.f
b3=J.q(k.a,k.d++)
k=c0.f
b4=J.q(k.a,k.d++)
k=c2.a
if(a9+a7>k||b0+a8>c2.b)throw B.f(A.ah("APNG frame "+a7+"x"+a8+" at "+a9+","+b0+" is outside the "+k+"x"+c2.b+" canvas"))
k=C.ast[b3]
a3=C.b_d[b4]
t.push(new A.Yt(B.b([],s),a7,a8,a9,b0,b1,b2,k,a3))
c0.f.d+=4
break
case"fdAT":c0.f.U()
D.l.gaL(t).y.push(j)
k=c0.f
k.d=(k.d+=i-4)+4
break
case"bKGD":k=c2.d
if(k===3){k=c0.f
b5=J.q(k.a,k.d++);--i
b6=b5*3
k=c2.w
b7=k[b6]
b8=k[b6+1]
b9=k[b6+2]
k=c2.x
if(k!=null){k=b5<k.length&&k[b5]===0?0:255
a3=new Uint8Array(4)
a3[0]=b7
a3[1]=b8
a3[2]=b9
a3[3]=k
c2.z=new A.ut(a3)}else{k=new Uint8Array(3)
k[0]=b7
k[1]=b8
k[2]=b9
c2.z=new A.U5(k)}}else if(k===0||k===4){c0.f.Z()
i-=2}else if(k===2||k===6){k=c0.f
k.Z()
k.Z()
k.Z()
i-=24}if(i>0)c0.f.d+=i
c0.f.d+=4
break
case"iCCP":c2.Q=c0.f.F7()
k=c0.f
J.q(k.a,k.d++)
k=c2.Q
a3=c0.f
g=a3.hu(i-(k.length+2))
a3.d=a3.d+(g.c-g.d)
c2.at=g.cE()
c0.f.d+=4
break
case"cICP":k=c0.f
a3=k.d
if(i===4){a4=k.a
k.d=a3+1
J.q(a4,a3)
a3=c0.f
J.q(a3.a,a3.d++)
a3=c0.f
J.q(a3.a,a3.d++)
a3=c0.f
J.q(a3.a,a3.d++)}else k.d=a3+i
c0.f.d+=4
break
default:k=c0.f
k.d=(k.d+=i)+4
break}if(h==="IEND")break
k=c0.f
if(k.d>=k.c)return c1}return c2},
h8(d){return A.dk(new A.azx(this,d))},
a05(d){if(d!=null&&this.a.CW!=null)d.e=A.zF(this.a.CW)
return d},
a6T(b8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=null,b3=b1.a,b4=b3.a,b5=b3.b,b6=b3.db,b7=b6.length
if(b7===0||b8===0){r=B.b([],y.a)
b6=b3.dx
q=b6.length
for(p=0,o=0;o<q;++o){b7=b1.f
b7===$&&B.a()
b7.d=b6[o]
n=b7.U()
m=b1.f.fZ(4)
b7=b1.f
l=b7.hu(n)
b7.d=b7.d+(l.c-l.d)
k=l.cE()
p+=k.length
r.push(k)
if(b1.f.U()!==A.eF(k,A.eF(new B.b2(m),0)))throw B.f(A.ah("Invalid "+m+" checksum"))}j=new Uint8Array(p)
for(b6=r.length,i=0,h=0;h<r.length;r.length===b6||(0,B.o)(r),++h){k=r[h]
D.D.ht(j,i,k)
i+=k.length}}else{if(b8>=b7)throw B.f(A.ah("Invalid Frame Number: "+b8))
g=b6[b8]
b4=g.b
b5=g.c
A.hK(b4,b5,b1.c,!1)
r=B.b([],y.a)
for(b6=g.y,p=0,o=0;o<b6.length;++o){b7=b1.f
b7===$&&B.a()
b7.d=b6[o]
n=b7.U()
b7=b1.f
b7.fZ(4)
b7.d+=4
b7=b1.f
l=b7.hu(n-4)
b7.d=b7.d+(l.c-l.d)
k=l.cE()
p+=k.length
r.push(k)}j=new Uint8Array(p)
for(b6=r.length,i=0,h=0;h<r.length;r.length===b6||(0,B.o)(r),++h){k=r[h]
D.D.ht(j,i,k)
i+=k.length}}b6=b3.d
f=1
if(!(b6===3))if(!(b6===0)){if(b6===4)b6=2
else b6=b6===6?4:3
f=b6}x=C.yV.adf(A.bgS(j,8192),!0)
b1.e=b1.d=0
e=b2
if(b3.d===3){b6=b3.w
if(b6!=null){d=Math.min(b6.length/3|0,256)
a0=b3.x
b7=a0!=null
a1=b7?a0.length:0
a2=b7?4:3
e=new A.nv(new Uint8Array(d*a2),d,a2)
for(b7=a2===4,o=0,a3=0;o<d;++o,a3+=3){a4=b7&&o<a1?a0[o]:255
e.lJ(o,b6[a3],b6[a3+1],b6[a3+2],a4)}}}if(b3.d===0&&b3.x!=null&&e==null&&b3.c<=8){a0=b3.x
a5=Math.min(a0.length,512)
b6=b3.c
d=D.e.bo(1,b6)
b7=new Uint8Array(d*4)
e=new A.nv(b7,d,4)
if(b6===1)a6=255
else if(b6===2)a6=85
else{b6=b6===4?17:1
a6=b6}for(o=0;o<d;++o){a7=o*a6
e.lJ(o,a7,a7,a7,255)}for(o=0;o<a5;o+=2){a8=(a0[o]&255)<<8|a0[o+1]&255
if(a8<d)b7[a8*4+3]=0}}b6=b3.c
if(b6===1)a9=C.eT
else if(b6===2)a9=C.fk
else{if(b6===4)b7=C.fl
else b7=b6===16?C.cu:C.a5
a9=b7}b7=b3.d
if(b7===0&&b3.x!=null&&b6>8)f=4
w=A.dX(b2,b2,a9,0,C.bl,b5,b2,0,b7===2&&b3.x!=null?4:f,e,C.a5,b4,!1)
v=b3.a
u=b3.b
b3.a=b4
b3.b=b5
t=b4
s=b5
b1.r=0
try{if(b3.r!==0){b1.v4(x,w,0,0,8,8,D.n.D(t+7,3),D.n.D(s+7,3))
b1.v4(x,w,4,0,8,8,D.n.D(t+3,3),D.n.D(s+7,3))
b1.v4(x,w,0,4,4,8,D.n.D(t+3,2),D.n.D(s+3,3))
b1.v4(x,w,2,0,4,4,D.n.D(t+1,2),D.n.D(s+3,2))
b1.v4(x,w,0,2,2,4,D.n.D(t+1,1),D.n.D(s+1,2))
b1.v4(x,w,1,0,2,2,D.n.D(t,1),D.n.D(s+1,1))
b1.v4(x,w,0,1,1,2,t,D.n.D(s,1))}else b1.aIc(x,w)
x.e_(1).cE()}catch(b0){b6=B.ak(b0)
if(b6 instanceof A.kC)return b2
else if(y.Y.b(b6))return b2
else if(b6 instanceof A.Of)return b2
else throw b0}finally{x.Kh()
b3.a=v
b3.b=u}b6=b3.at
if(b6!=null)w.c=new A.oG(b3.Q,C.a8z,b6)
b3=b3.ax
if(b3.a!==0){b6=b1.b
if(b6==null){b6=y.N
b6=b1.b=B.vH(b3,b6,b6)
b3=b6}else b3=b6
w.d=b3}return w},
kR(d,e){return A.dk(new A.azy(this,d,e))},
aIb(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null
if(f.h3(d)==null)return e
x=f.a
w=x.db
v=w.length
if(v===0||a0!=null)return f.h8(a0==null?0:a0)
u=Math.min(x.cx,v)
new A.ny(f.c,"Animation frames").yC(0,x.a,x.b,u)
for(v=y.g,t=e,s=t,r=0;r<u;++r){a0=w[r]
q=f.a6T(r)
if(q==null)continue
if(s==null||t==null){s=q.aR7(q.gi3())
p=a0.f
s.y=D.n.A((p===0||a0.r===0?0:p/a0.r)*1000)
t=s
continue}p=r-1
o=w[p]
n=q.a
m=n==null
l=m?e:n.a
if(l==null)l=0
k=t.a
j=k==null
i=j?e:k.a
if(l===(i==null?0:i)){n=m?e:n.b
if(n==null)n=0
m=j?e:k.b
n=n===(m==null?0:m)&&a0.d===0&&a0.e===0&&a0.x===C.WF}else n=!1
if(n){p=a0.f
q.y=D.n.A((p===0||a0.r===0?0:p/a0.r)*1000)
s.jG(q)
t=q
continue}h=s.x
t=A.bcE((h===$?s.x=B.b([],v):h)[p])
g=o.w
if(g===C.WH){p=o.d
n=o.e
m=x.z
if(m==null){m=new Uint8Array(4)
l=new A.ut(m)
m[0]=0
m[1]=0
m[2]=0
m[3]=0
m=l}A.biY(t,!1,m,p,p+o.b-1,n,n+o.c-1)}else if(g===C.WI&&r>1){h=s.x
if(h===$)h=s.x=B.b([],v)
p=o.d
n=o.e
m=o.b
l=o.c
t=A.b8u(t,h[r-2],C.rM,l,m,p,n,l,m,p,n)}p=a0.f
t.y=D.n.A((p===0||a0.r===0?0:p/a0.r)*1000)
p=a0.x===C.WG?C.rM:C.mG
t=A.b8u(t,q,p,e,e,a0.d,a0.e,e,e,e,e)
s.jG(t)}if(s!=null)s.r=x.cy
return f.a05(s)},
gS1(){var x=this.a.d
if(x===4)x=2
else if(x===2)x=3
else x=x===6?4:1
return x},
v4(d,e,f,g,a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this
if(a2===0||a3===0)return
x=h.gS1()
w=h.a.c
v=x*w
u=D.e.D(v+7,3)
t=D.e.au(v*a2+7,8)
s=w===8||w===16
r=B.b([0,0,0,0],y.t)
for(q=g,p=null,o=null,n=0;n<a3;++n,q+=a1,++h.r,o=l){x=d.bh()
m=x<5?C.LE[x]:B.U(C.mP)
l=d.e_(t).cE()
x=l.length
if(x!==t)throw B.f(C.mP)
h.a9X(m,u,l,o)
if(s){h.abp(l,e,q,f,a0,a2)
continue}h.e=h.d=0
k=new A.fG(l,0,Math.min(x,x),0,!0)
for(j=f,i=0;i<a2;++i,j+=a0){h.a7f(k,r)
x=e.a
p=x==null?null:x.cu(j,q,p)
if(p==null)p=new A.dp()
h.a8A(p,r)}}},
aIc(d,e){var x,w,v,u,t,s,r,q=this,p=q.gS1(),o=q.a,n=o.c,m=p*n,l=o.a,k=o.b,j=D.e.au(l*m+7,8),i=D.e.D(m+7,3),h=n===8||n===16,g=B.b([0,0,0,0],y.t)
p=e.a
x=p.gV(p)
x.q()
for(w=null,v=0;v<k;++v,w=t){p=d.bh()
u=p<5?C.LE[p]:B.U(C.mP)
t=d.e_(j).cE()
p=t.length
if(p!==j)throw B.f(C.mP)
q.a9X(u,i,t,w)
if(h){q.abp(t,e,v,0,1,l)
continue}q.e=q.d=0
s=new A.fG(t,0,Math.min(p,p),0,!0)
for(r=0;r<l;++r){q.a7f(s,g)
q.a8A(x.gM(),g)
x.q()}}},
abp(d,e,a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this.gS1(),i=e.a,h=i.c,g=this.a,f=g.x
if(g.c===8){x=J.c9(i.gY(i))
w=a0*e.a.ghE()+a1*h
v=a2*h
if(h===j){if(a2===1){D.D.dG(x,w,w+a3*j,d)
return}for(i=x.$flags|0,u=0,t=0;u<a3;++u,w+=v)for(s=0;s<j;++s,t=r){r=t+1
g=d[t]
i&2&&B.c(x)
x[w+s]=g}return}q=(f[0]&255)<<8|f[1]&255
p=(f[2]&255)<<8|f[3]&255
o=(f[4]&255)<<8|f[5]&255
for(i=x.$flags|0,u=0,t=0;u<a3;++u,t+=3,w+=v){n=d[t]
m=d[t+1]
l=d[t+2]
i&2&&B.c(x)
x[w]=n
x[w+1]=m
x[w+2]=l
g=n===q&&m===p&&l===o?0:255
x[w+3]=g}return}x=y.Q.a(i).d
w=(a0*e.gbD()+a1)*h
v=a2*h
if(h===j)for(i=x.$flags|0,u=0,t=0;u<a3;++u,w+=v)for(s=0;s<j;++s,t+=2){g=d[t]
k=d[t+1]
i&2&&B.c(x)
x[w+s]=(g<<8|k)>>>0}else if(j===3){q=(f[0]&255)<<8|f[1]&255
p=(f[2]&255)<<8|f[3]&255
o=(f[4]&255)<<8|f[5]&255
for(i=x.$flags|0,u=0,t=0;u<a3;++u,t+=6,w+=v){n=(d[t]<<8|d[t+1])>>>0
m=(d[t+2]<<8|d[t+3])>>>0
l=(d[t+4]<<8|d[t+5])>>>0
i&2&&B.c(x)
x[w]=n
x[w+1]=m
x[w+2]=l
g=n===q&&m===p&&l===o?0:65535
x[w+3]=g}}else{p=(f[0]&255)<<8|f[1]&255
for(i=x.$flags|0,u=0,t=0;u<a3;++u,t+=2,w+=v){m=(d[t]<<8|d[t+1])>>>0
i&2&&B.c(x)
x[w]=m
x[w+1]=m
x[w+2]=m
g=m===p?0:65535
x[w+3]=g}}},
a9X(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m=f.length,l=e<m?e:m
switch(d.a){case 0:break
case 1:for(x=f.$flags|0,w=e;w<m;++w){v=f[w]
u=f[w-e]
x&2&&B.c(f)
f[w]=v+u}break
case 2:if(g!=null)for(x=f.$flags|0,w=0;w<m;++w){v=f[w]
u=g[w]
x&2&&B.c(f)
f[w]=v+u}break
case 3:if(g==null)for(x=f.$flags|0,w=e;w<m;++w){v=f[w]
u=f[w-e]
x&2&&B.c(f)
f[w]=v+(u>>>1)}else{for(x=f.$flags|0,w=0;w<l;++w){v=f[w]
u=g[w]
x&2&&B.c(f)
f[w]=v+(u>>>1)}for(w=e;w<m;++w){v=f[w]
u=f[w-e]
t=g[w]
x&2&&B.c(f)
f[w]=v+(u+t>>>1)}}break
case 4:if(g==null)for(x=f.$flags|0,w=e;w<m;++w){v=f[w]
u=f[w-e]
x&2&&B.c(f)
f[w]=v+u}else{for(x=f.$flags|0,w=0;w<l;++w){v=f[w]
u=g[w]
x&2&&B.c(f)
f[w]=v+u}for(w=e;w<m;++w){v=w-e
s=f[v]
r=g[w]
q=g[v]
p=r-q
o=s-q
n=p+o
if(p<0)p=-p
if(o<0)o=-o
if(n<0)n=-n
v=f[w]
if(p<=o&&p<=n)u=s
else u=o<=n?r:q
x&2&&B.c(f)
f[w]=v+u}}break}},
nQ(d,e){var x,w,v,u,t,s=this
if(e===0)return 0
if(e===8)return d.bh()
if(e===16)return d.Z()
for(x=d.c;w=s.e,w<e;){w=d.d
if(w>=x)throw B.f(A.ah("Invalid PNG data."))
v=d.a
d.d=w+1
u=J.q(v,w)
w=s.e
s.d=D.e.bo(u,w)
s.e=w+8}if(e===1)t=1
else if(e===2)t=3
else{if(e===4)x=15
else x=0
t=x}x=w-e
w=D.e.dm(s.d,x)
s.e=x
return w&t},
a7f(d,e){var x=this,w=x.a,v=w.d
switch(v){case 0:e[0]=x.nQ(d,w.c)
return
case 2:e[0]=x.nQ(d,w.c)
e[1]=x.nQ(d,w.c)
e[2]=x.nQ(d,w.c)
return
case 3:e[0]=x.nQ(d,w.c)
return
case 4:e[0]=x.nQ(d,w.c)
e[1]=x.nQ(d,w.c)
return
case 6:e[0]=x.nQ(d,w.c)
e[1]=x.nQ(d,w.c)
e[2]=x.nQ(d,w.c)
e[3]=x.nQ(d,w.c)
return}throw B.f(A.ah("Invalid color type: "+v+"."))},
a8A(d,e){var x,w,v,u,t,s,r,q=this.a,p=q.d
switch(p){case 0:p=q.x
if(p!=null&&q.c>8){q=p[0]
p=p[1]
x=e[0]
d.fq(x,x,x,x!==((q&255)<<8|p&255)?d.gaR():0)
return}d.j5(e[0],0,0)
return
case 2:w=e[0]
x=e[1]
v=e[2]
q=q.x
if(q!=null){p=q[0]
u=q[1]
t=q[2]
s=q[3]
r=q[4]
q=q[5]
if(w!==((p&255)<<8|u&255)||x!==((t&255)<<8|s&255)||v!==((r&255)<<8|q&255)){d.fq(w,x,v,d.gaR())
return}}d.j5(w,x,v)
return
case 3:d.scr(e[0])
return
case 4:d.fq(e[0],0,0,e[1])
return
case 6:d.fq(e[0],e[1],e[2],e[3])
return}throw B.f(A.ah("Invalid color type: "+p+"."))}}
A.Of.prototype={$ici:1}
A.p6.prototype={
J(){return"PnmFormat."+this.b}}
A.azG.prototype={
gbD(){return this.a},
gaz(){return this.b}}
A.azB.prototype={
kR(d,e){return A.dk(new A.azE(this,d,e))},
aIe(d,e){if(this.h3(d)==null)return null
return this.h8(0)},
h3(d){return A.dk(new A.azF(this,d))},
aIg(d){var x,w,v,u=this
u.b=A.bF(d,!1,null,0)
x=A.bee(u.QA())
if(x===C.qr)return u.b=null
w=new A.azG(C.qr)
w.e=x
u.a=w
w.a=u.Iu()
w=u.a
w.toString
w.b=u.Iu()
w=u.a
v=w.a
if(v<1||w.b<1)return u.a=u.b=null
A.hK(v,w.b,u.c,!1)
return u.a},
h8(d){return A.dk(new A.azD(this,d))},
aIf(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.a
if(e==null)return f
x=e.e
w=e.a
v=e.b
if(x===C.WJ||x===C.wt){u=A.dX(f,f,C.eT,0,C.bl,v,f,0,1,f,C.a5,w,!1)
if(x===C.wt){++g.b.d
t=D.e.D(w+7,3)
g.Pa(t*v)
for(s=0;s<v;++s){e=g.b
r=e.hu(t)
e.d=e.d+(r.c-r.d)
for(q=0;q<w;++q){e=D.e.iu(J.q(r.a,r.d+(q>>>3)),7-(q&7))
p=u.a
if(p!=null)p.it(q,s,1-(e&1),0,0)}}}else{g.Pa(w*v)
for(e=u.a,e=e.gV(e);e.q();){o=e.gM()
g.a8S()
p=g.b
n=p.d
if(n>=p.c)throw B.f(A.ah("Truncated PNM data"))
m=p.a
p.d=n+1
o.sa0(J.q(m,n)===49?0:1)}}return u}l=g.Iu()
if(l<=0||l>65535)return f
e=x===C.WL
k=e||x===C.WM
j=x===C.WK||e?1:3
i=k&&l>255
if(k)++g.b.d
e=i?2:1
g.Pa(w*v*j*e)
u=A.dX(f,f,g.aUy(l),0,C.bl,v,f,0,j,f,C.a5,w,!1)
h=new A.azC(g,k,i,l,D.e.A(u.gaR()))
for(e=u.a,e=e.gV(e),p=j===1;e.q();){o=e.gM()
if(p)o.sa0(h.$0())
else o.j5(h.$0(),h.$0(),h.$0())}return u},
Pa(d){var x=this.b
if(x.c-x.d<d)throw B.f(A.ah("Truncated PNM data"))},
aUy(d){if(d>255)return C.cu
if(d>15)return C.a5
if(d>3)return C.fl
if(d>1)return C.fk
return C.eT},
Iu(){var x=B.hZ(this.QA(),null)
return x==null?0:x},
a8S(){var x,w,v,u=this.b
for(x=u.c;w=u.d,w<x;){v=J.q(u.a,w)
if(v===35)for(;;){w=u.d
if(!(w<x&&J.q(u.a,w)!==10&&J.q(u.a,u.d)!==13))break;++u.d}else{if(v!==32)w=v>=9&&v<=13
else w=!0
if(w)++u.d
else break}}},
QA(){var x,w,v,u,t
if(this.b==null)return""
this.a8S()
x=this.b
x.toString
w=B.b([],y.t)
v=x.c
for(;;){u=x.d
if(!(u<v&&w.length<20))break
t=J.q(x.a,u)
if(t!==32)u=t>=9&&t<=13
else u=!0
if(u||t===35)break
w.push(t);++x.d}return B.fs(w,0,null)}}
A.a1q.prototype={}
A.a1r.prototype={}
A.nB.prototype={}
A.a1t.prototype={}
A.a1u.prototype={}
A.a1x.prototype={}
A.a1y.prototype={}
A.Jz.prototype={}
A.a1w.prototype={}
A.aA2.prototype={
aqp(d){var x,w,v,u,t=this
d.Z()
d.Z()
d.Z()
d.Z()
x=D.e.au(d.c-d.d,8)
if(x>0){t.e=new Uint16Array(x)
t.f=new Uint16Array(x)
t.r=new Uint16Array(x)
t.w=new Uint16Array(x)
for(w=0;w<x;++w){v=t.e
u=d.Z()
v.$flags&2&&B.c(v)
v[w]=u
u=t.f
v=d.Z()
u.$flags&2&&B.c(u)
u[w]=v
v=t.r
u=d.Z()
v.$flags&2&&B.c(v)
v[w]=u
u=t.w
v=d.Z()
u.$flags&2&&B.c(u)
u[w]=v}}}}
A.Bb.prototype={
aho(d,e,f,g,h,i,j){if(d.c-d.d<2)return
if(h==null)h=d.Z()
switch(h){case 0:g.toString
this.aJ7(d,e,f,g)
break
case 1:if(i==null)i=this.aJ4(d,f)
g.toString
this.aJ6(d,e,f,g,i,j)
break
default:throw B.f(A.ah("Unsupported compression: "+h))}},
b_8(d,e,f,g){return this.aho(d,e,f,g,null,null,0)},
aJ4(d,e){var x,w
if(e*2>d.c-d.d)throw B.f(A.ah("Truncated PSD channel"))
x=new Uint16Array(e)
for(w=0;w<e;++w)x[w]=d.Z()
return x},
aJ7(d,e,f,g){var x,w=e*f
if(g===16)w*=2
if(w>d.c-d.d){x=new Uint8Array(w)
this.c=x
D.D.d1(x,0,w,255)
return}this.c=d.e_(w).cE()},
aJ6(d,e,f,g,h,i){var x,w,v,u,t,s,r=e*f
if(g===16)r*=2
x=new Uint8Array(r)
this.c=x
w=i*f
if(w>=h.length){D.D.d1(x,0,r,255)
return}for(v=0,u=0;u<f;++u,w=t){t=w+1
s=d.hu(h[w])
d.d=d.d+(s.c-s.d)
x=this.c
x.toString
this.av8(s,x,v)
v+=e}},
av8(d,e,f){var x,w,v,u,t,s,r,q,p
for(x=d.c,w=e.$flags|0,v=e.length;u=d.d,u<x;){t=d.a
d.d=u+1
u=J.q(t,u)
t=$.iA()
t.$flags&2&&B.c(t)
t[0]=u
s=$.j8()[0]
if(s<0){s=1-s
u=d.d
if(u>=x)break
t=d.a
d.d=u+1
r=J.q(t,u)
if(f+s>v)s=v-f
for(q=0;q<s;++q,f=p){p=f+1
w&2&&B.c(e)
e[f]=r}}else{++s
if(f+s>v)s=v-f
s=Math.min(s,x-d.d)
for(q=0;q<s;++q,f=p){p=f+1
u=J.q(d.a,d.d++)
w&2&&B.c(e)
e[f]=u}}}}}
A.m9.prototype={
J(){return"PsdColorMode."+this.b}}
A.aA7.prototype={
gaQy(){var x=this.e
x===$&&B.a()
return x},
aqq(d,e){var x,w,v=this
v.as=A.bF(d,!0,null,0)
v.aIC()
if(v.c!==943870035)return
x=v.as.U()
v.as.e_(x)
x=v.as.U()
v.ax=v.as.e_(x)
x=v.as.U()
v.ay=v.as.e_(x)
w=v.as
v.ch=w.e_(w.c-w.d)},
qE(){var x,w=this
if(w.c===943870035){x=w.as
x===$&&B.a()
x=x==null}else x=!0
if(x)return!1
A.hK(w.a,w.b,w.CW,!1)
x=w.e
x===$&&B.a()
if(x<1||x>56)throw B.f(A.ah("Invalid number of PSD channels: "+w.gaQy()))
w.aJ2()
w.aJ3()
w.aJ5()
w.ch=w.ay=w.ax=w.as=null
return!0},
aSL(){if(!this.qE())return null
return this.b_C()},
b_C(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0=e.y
if(a0!=null)return a0
a0=e.a
a0=A.dX(d,d,C.a5,0,C.bl,e.b,d,0,4,d,C.a5,a0,!1)
e.y=a0
a0.a2(0)
for(a0=e.w,x=0;x<a0.length;++x){w=a0[x]
v=w.y
v===$&&B.a()
if((v&2)!==0)continue
v=w.w
v===$&&B.a()
u=v/255
t=w.r
s=w.cx
v=w.a
v.toString
r=v
q=0
for(;;){v=w.f
v===$&&B.a()
if(!(q<v))break
v=w.a
v.toString
p=v+q
o=w.b
v=r>=0
n=0
for(;;){m=w.e
m===$&&B.a()
if(!(n<m))break
m=s.a
l=m==null?d:m.cu(n,q,d)
if(l==null)l=new A.dp()
k=D.n.A(l.ga0())
j=D.n.A(l.gah())
i=D.n.A(l.gaj())
h=D.n.A(l.ga8())
o.toString
if(o>=0&&o<e.a&&v&&r<e.b){m=w.b
m.toString
g=e.y.a
f=g==null?d:g.cu(m+n,p,d)
if(f==null)f=new A.dp()
e.arY(D.n.A(f.ga0()),D.n.A(f.gah()),D.n.A(f.gaj()),D.n.A(f.ga8()),k,j,i,h,t,u,f)}++n;++o}++q;++r}}a0=e.y
a0.toString
return a0},
arY(d,e,f,g,h,i,j,k,l,m,n){var x,w,v,u,t,s=k/255*m
switch(l){case 1885434739:x=g
w=f
v=e
u=d
break
case 1852797549:x=k
w=j
v=i
u=h
break
case 1684632435:x=k
w=j
v=i
u=h
break
case 1684107883:u=Math.min(d,h)
v=Math.min(e,i)
w=Math.min(f,j)
x=k
break
case 1836411936:u=D.e.D(d*h,8)
v=D.e.D(e*i,8)
w=D.e.D(f*j,8)
x=k
break
case 1768188278:u=A.aA8(d,h)
v=A.aA8(e,i)
w=A.aA8(f,j)
x=k
break
case 1818391150:u=A.aAa(d,h)
v=A.aAa(e,i)
w=A.aAa(f,j)
x=k
break
case 1684751212:x=k
w=j
v=i
u=h
break
case 1818850405:u=Math.max(d,h)
v=Math.max(e,i)
w=Math.max(f,j)
x=k
break
case 1935897198:u=A.b6w(d,h)
v=A.b6w(e,i)
w=A.b6w(f,j)
x=k
break
case 1684633120:u=A.aA9(d,h)
v=A.aA9(e,i)
w=A.aA9(f,j)
x=k
break
case 1818518631:u=h+d>255?255:d+h
v=i+e>255?255:e+i
w=j+f>255?255:f+j
x=k
break
case 1818706796:x=k
w=j
v=i
u=h
break
case 1870030194:u=A.b6u(d,h,g,k)
v=A.b6u(e,i,g,k)
w=A.b6u(f,j,g,k)
x=k
break
case 1934387572:u=A.b6x(d,h)
v=A.b6x(e,i)
w=A.b6x(f,j)
x=k
break
case 1749838196:u=A.b6s(d,h)
v=A.b6s(e,i)
w=A.b6s(f,j)
x=k
break
case 1984719220:u=A.b6y(d,h)
v=A.b6y(e,i)
w=A.b6y(f,j)
x=k
break
case 1816947060:u=A.b6t(d,h)
v=A.b6t(e,i)
w=A.b6t(f,j)
x=k
break
case 1884055924:u=A.b6v(d,h)
v=A.b6v(e,i)
w=A.b6v(f,j)
x=k
break
case 1749903736:u=h<255-d?0:255
v=i<255-e?0:255
w=j<255-f?0:255
x=k
break
case 1684629094:u=Math.abs(h-d)
v=Math.abs(i-e)
w=Math.abs(j-f)
x=k
break
case 1936553316:u=A.b6r(d,h)
v=A.b6r(e,i)
w=A.b6r(f,j)
x=k
break
case 1718842722:x=k
w=j
v=i
u=h
break
case 1717856630:x=k
w=j
v=i
u=h
break
case 1752524064:x=k
w=j
v=i
u=h
break
case 1935766560:x=k
w=j
v=i
u=h
break
case 1668246642:x=k
w=j
v=i
u=h
break
case 1819634976:x=k
w=j
v=i
u=h
break
default:x=k
w=j
v=i
u=h}t=1-s
n.sa0(D.n.A(d*t+u*s))
n.sah(D.n.A(e*t+v*s))
n.saj(D.n.A(f*t+w*s))
n.sa8(D.n.A(g*t+x*s))},
aIC(){var x,w,v=this,u=v.as
u===$&&B.a()
v.c=u.U()
u=v.as.Z()
v.d=u
if(u!==1){v.c=0
return}x=v.as.e_(6)
for(w=0;w<6;++w)if(J.q(x.a,x.d+w)!==0){v.c=0
return}v.e=v.as.Z()
v.b=v.as.U()
v.a=v.as.U()
v.f=v.as.Z()
v.r=C.b9h[v.as.Z()]},
aJ2(){var x,w,v,u,t,s=this,r=s.ax
r.d=r.b
for(r=s.z;x=s.ax,x.d<x.c;){w=x.U()
v=s.ax.Z()
x=s.ax
u=J.q(x.a,x.d++)
s.ax.fZ(u)
if((u&1)===0)++s.ax.d
u=s.ax.U()
x=s.ax
t=x.hu(u)
x.d=x.d+(t.c-t.d)
if((u&1)===1)++s.ax.d
if(w===943868237)r.l(0,v,new A.a1s())}},
aJ3(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=i.ay
h.d=h.b
x=h.U()
if((x&1)!==0)++x
w=i.ay.e_(x)
h=i.w
D.l.a2(h)
if(x>0){v=w.Z()
u=$.iz()
u.$flags&2&&B.c(u)
u[0]=v
t=$.j7()[0]
if(t<0)t=-t
for(v=y.N,u=y.hf,s=y.l,r=y.af,q=0;q<t;++q){p=new A.a1v(B.u(v,u),B.b([],s),B.b([],r))
p.aqr(w)
h.push(p)}}v=i.CW
o=new A.ny(v,"Animation frames")
n=i.f===16?2:1
u=i.a
s=i.b
r=i.e
r===$&&B.a()
m=u*s*r*n
for(u=h.length,l=0;l<h.length;h.length===u||(0,B.o)(h),++l){p=h[l]
s=p.e
s===$&&B.a()
r=p.f
r===$&&B.a()
A.hK(s,r,v,!0)
o.dZ(0,p.e,p.f)
r=p.e
s=p.f
k=p.as
k===$&&B.a()
m+=r*s*k.length*n}if(m>Math.max(128*i.at,16777216))throw B.f(A.ah("PSD data is too small for its size"))
for(q=0;q<h.length;++q)h[q].b_2(w,i)
x=i.ay.U()
j=i.ay.e_(x)
if(x>0){j.Z()
j.Z()
j.Z()
j.Z()
j.Z()
j.Z()
j.bh()}},
aJ5(){var x,w,v,u,t,s,r=this,q=r.ch
q.d=q.b
x=q.Z()
if(x===1){q=r.b
w=r.e
w===$&&B.a()
v=q*w
u=new Uint16Array(v)
for(t=0;t<v;++t)u[t]=r.ch.Z()}else u=null
r.x=B.b([],y.X)
t=0
for(;;){q=r.e
q===$&&B.a()
if(!(t<q))break
q=r.x
w=r.ch
w.toString
s=t===3?-1:t
s=new A.Bb(s)
s.aho(w,r.a,r.b,r.f,x,u,t)
q.push(s);++t}r.y=A.bes(r.r,r.f,r.a,r.b,r.x)},
gbD(){return this.a},
gaz(){return this.b}}
A.a1s.prototype={}
A.a1v.prototype={
aqr(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=a1.U(),a0=$.dR()
a0.$flags&2&&B.c(a0)
a0[0]=d
d=$.fS()
e.a=d[0]
a0[0]=a1.U()
e.b=d[0]
a0[0]=a1.U()
e.c=d[0]
a0[0]=a1.U()
d=d[0]
e.d=d
a0=e.b
a0.toString
e.e=d-a0
a0=e.c
d=e.a
d.toString
e.f=a0-d
e.as=B.b([],y.X)
x=a1.Z()
for(w=0;w<x;++w){d=a1.Z()
a0=$.iz()
a0.$flags&2&&B.c(a0)
a0[0]=d
v=$.j7()[0]
a1.U()
e.as.push(new A.Bb(v))}u=a1.U()
if(u!==943868237)throw B.f(A.ah("Invalid PSD layer signature: "+D.e.i8(u,16)))
e.r=a1.U()
e.w=a1.bh()
a1.bh()
e.y=a1.bh()
if(a1.bh()!==0)throw B.f(A.ah("Invalid PSD layer data"))
t=a1.U()
s=a1.e_(t)
if(t>0){t=s.U()
if(t>0){r=s.e_(t)
d=r.d
r.U()
r.U()
r.U()
r.U()
r.bh()
r.bh()
if(r.c-d===20)r.d+=2
else{r.bh()
r.bh()
r.U()
r.U()
r.U()
r.U()}}t=s.U()
if(t>0)new A.aA2().aqp(s.e_(t))
t=s.bh()
s.fZ(t)
q=4-D.e.R(t,4)-1
if(q>0)s.d+=q
for(d=s.c,a0=e.ay,p=e.cy,o=y.cE;s.d<d;){u=s.U()
if(u!==943868237)throw B.f(A.ah("PSD invalid signature for layer additional data: "+D.e.i8(u,16)))
n=s.fZ(4)
t=s.U()
m=s.hu(t)
l=s.d+(m.c-m.d)
s.d=l
if((t&1)===1)s.d=l+1
a0.l(0,n,A.bto(n,m))
if(n==="lrFX"){k=A.bI(o.a(a0.h(0,"lrFX")).b,null,0)
k.Z()
j=k.Z()
l=k.c
i=0
for(;;){if(!(i<j&&l-k.d>=12))break
k.fZ(4)
h=k.fZ(4)
g=k.U()
if(h==="dsdw"){f=new A.a1r()
p.push(f)
f.a=k.U()
k.U()
k.U()
k.U()
k.U()
k.Z()
k.Z()
k.Z()
k.Z()
k.Z()
k.fZ(8)
f.b=J.q(k.a,k.d++)!==0
J.q(k.a,k.d++)
J.q(k.a,k.d++)
k.Z()
k.Z()
k.Z()
k.Z()
k.Z()}else if(h==="isdw"){f=new A.a1u()
p.push(f)
f.a=k.U()
k.U()
k.U()
k.U()
k.U()
k.Z()
k.Z()
k.Z()
k.Z()
k.Z()
k.fZ(8)
f.b=J.q(k.a,k.d++)!==0
J.q(k.a,k.d++)
J.q(k.a,k.d++)
k.Z()
k.Z()
k.Z()
k.Z()
k.Z()}else if(h==="oglw"){f=new A.a1x()
p.push(f)
f.a=k.U()
k.U()
k.U()
k.Z()
k.Z()
k.Z()
k.Z()
k.Z()
k.fZ(8)
f.b=J.q(k.a,k.d++)!==0
J.q(k.a,k.d++)
if(f.a===2){k.Z()
k.Z()
k.Z()
k.Z()
k.Z()}}else if(h==="iglw"){f=new A.a1t()
p.push(f)
f.a=k.U()
k.U()
k.U()
k.Z()
k.Z()
k.Z()
k.Z()
k.Z()
k.fZ(8)
f.b=J.q(k.a,k.d++)!==0
J.q(k.a,k.d++)
if(f.a===2){J.q(k.a,k.d++)
k.Z()
k.Z()
k.Z()
k.Z()
k.Z()}}else if(h==="bevl"){f=new A.a1q()
p.push(f)
f.a=k.U()
k.U()
k.U()
k.U()
k.fZ(8)
k.fZ(8)
k.Z()
k.Z()
k.Z()
k.Z()
k.Z()
k.Z()
k.Z()
k.Z()
k.Z()
k.Z()
J.q(k.a,k.d++)
J.q(k.a,k.d++)
J.q(k.a,k.d++)
f.b=J.q(k.a,k.d++)!==0
J.q(k.a,k.d++)
J.q(k.a,k.d++)
if(f.a===2){k.Z()
k.Z()
k.Z()
k.Z()
k.Z()
k.Z()
k.Z()
k.Z()
k.Z()
k.Z()}}else if(h==="sofi"){f=new A.a1y()
p.push(f)
f.a=k.U()
k.fZ(4)
k.Z()
k.Z()
k.Z()
k.Z()
k.Z()
J.q(k.a,k.d++)
f.b=J.q(k.a,k.d++)!==0
k.Z()
k.Z()
k.Z()
k.Z()
k.Z()}else k.d+=g;++i}}}}},
b_2(d,e){var x,w,v,u,t,s=this,r=0
for(;;){x=s.as
x===$&&B.a()
if(!(r<x.length))break
x=x[r]
w=s.e
w===$&&B.a()
v=s.f
v===$&&B.a()
x.b_8(d,w,v,e.f);++r}w=e.r
v=e.f
u=s.e
u===$&&B.a()
t=s.f
t===$&&B.a()
s.cx=A.bes(w,v,u,t,x)}}
A.Bc.prototype={}
A.aA3.prototype={
i1(d){var x,w
try{x=A.ber(d,null).c
return x===943870035}catch(w){return!1}},
kR(d,e){return A.dk(new A.aA5(this,d,e))},
aIA(d,e){var x,w,v,u=this
if(u.h3(d)==null)return null
x=u.a==null?null:1
if(x==null)x=0
if(x===1)return u.h8(0)
for(w=null,v=0;v<x;++v){e=u.h8(v)
if(e==null)continue
if(w==null){e.w=C.AW
w=e}else w.jG(e)}return w},
h3(d){return A.dk(new A.aA6(this,d))},
aIB(d){var x=A.ber(d,this.b)
if(x.c!==943870035)return this.a=null
return this.a=x},
h8(d){return A.dk(new A.aA4(this,d))}}
A.a1A.prototype={}
A.pd.prototype={
aF(d,e){return new A.pd(this.a*e,this.b*e,this.c*e)},
a3(d,e){return new A.pd(this.a+e.a,this.b+e.b,this.c+e.c)},
aB(d,e){return new A.pd(this.a-e.a,this.b-e.b,this.c-e.c)}}
A.i_.prototype={
aF(d,e){var x=this
return new A.i_(x.a*e,x.b*e,x.c*e,x.d*e)},
a3(d,e){var x=this
return new A.i_(x.a+e.a,x.b+e.b,x.c+e.c,x.d+e.d)},
aB(d,e){var x=this
return new A.i_(x.a-e.a,x.b-e.b,x.c-e.c,x.d-e.d)}}
A.JA.prototype={
gbD(){return this.a},
gaz(){return this.b}}
A.Bd.prototype={
gaz(){return this.f},
gbD(){return this.r}}
A.a1z.prototype={
gbD(){return this.a},
gaz(){return this.b}}
A.l4.prototype={
sDd(d){var x=this.a,w=this.b
x.$flags&2&&B.c(x)
x[w+1]=d},
FK(){var x=this.e,w=this.d
if(x)return new A.pd(C.f2[w>>>9],C.f2[w>>>4&31],C.ec[w&15])
else return new A.pd(C.ec[w>>>7&15],C.ec[w>>>3&15],C.pZ[w&7])},
FM(){var x=this.e,w=this.d
if(x)return new A.i_(C.f2[w>>>9],C.f2[w>>>4&31],C.ec[w&15],255)
else return new A.i_(C.ec[w>>>7&15],C.ec[w>>>3&15],C.pZ[w&7],C.pZ[w>>>11&7])},
FL(){var x=this.r,w=this.f
if(x)return new A.pd(C.f2[w>>>10],C.f2[w>>>5&31],C.f2[w&31])
else return new A.pd(C.ec[w>>>8&15],C.ec[w>>>4&15],C.ec[w&15])},
FN(){var x=this.r,w=this.f
if(x)return new A.i_(C.f2[w>>>10],C.f2[w>>>5&31],C.f2[w&31],255)
else return new A.i_(C.ec[w>>>8&15],C.ec[w>>>4&15],C.ec[w&15],C.pZ[w>>>12&7])},
BI(){var x=this,w=x.c?1:0,v=x.d,u=x.e?1:0,t=x.f,s=x.r?1:0
return(w|(v&16383)<<1|u<<15|(t&32767)<<16|s<<31)>>>0},
pb(){var x=this,w=x.a[x.b+1]
x.c=(w&1)===1
x.sDd(x.BI())
x.d=w>>>1&16383
x.sDd(x.BI())
x.e=(w>>>15&1)===1
x.sDd(x.BI())
x.f=w>>>16&32767
x.sDd(x.BI())
x.r=(w>>>31&1)===1
x.sDd(x.BI())}}
A.aAb.prototype={
i1(d){var x,w
try{x=this.h3(d)
return x!=null}catch(w){return!1}},
h3(d){return A.dk(new A.aAe(this,d))},
aMd(d){var x,w=this,v=d.length,u=v-(v>>>1&1431655765)>>>0
u=(u&858993459)+(u>>>2&858993459)
if((u+(u>>>4)>>>0&252645135)*16843009>>>0>>>24===1){x=w.auO(d)
if(x!=null){w.a=d
return w.b=x}}x=w.av7(d)
if(x!=null){w.a=d
return w.b=x}x=w.av5(d)
if(x!=null){w.a=d
return w.b=x}return null},
av7(d){var x,w,v=A.bF(d,!1,null,0)
if(v.c-v.d<52)return null
if(v.U()!==55727696)return null
x=B.b([0,0,0,0],y.t)
w=new A.Bd(x)
v.U()
w.b=v.U()
x[0]=v.bh()
x[1]=v.bh()
x[2]=v.bh()
x[3]=v.bh()
v.U()
v.U()
w.f=v.U()
w.r=v.U()
v.U()
v.U()
v.U()
v.U()
w.Q=v.U()
return w},
av5(d){var x,w,v=A.bF(d,!1,null,0)
if(v.U()!==52)return null
x=new A.JA()
x.b=v.U()
x.a=v.U()
v.U()
x.d=v.U()
v.U()
x.f=v.U()
v.U()
v.U()
v.U()
x.y=v.U()
w=v.U()
x.z=w
x.Q=v.U()
if(w!==559044176)return null
return x},
auO(d){var x,w,v,u,t,s,r=null,q=d.length,p=A.bF(d,!1,r,0)
if(p.U()!==0)return r
x=new A.a1z()
x.b=p.U()
x.a=p.U()
p.U()
p.U()
p.U()
p.U()
p.U()
p.U()
p.U()
w=p.U()
x.y=w
if(w===559044176)return r
v=0
u=8
if(!(q===32)){t=0
for(;;){if(!(t<10)){v=1
break}s=t<<1>>>0
if((D.e.bi(64,s)&q)>>>0!==0){u=D.e.bi(16,t)
v=1
break}if((D.e.bi(128,s)&q)>>>0!==0){u=D.e.bi(16,t)
break}++t}if(t===10)return r}if((v+1)*2===4)return r
x.b=x.a=u
return x},
h8(d){return A.dk(new A.aAc(this,d))},
auZ(d){var x,w,v=this,u=v.b
if(u==null||v.a==null)return null
A.hK(u.gbD(),v.b.gaz(),v.c,!1)
u=v.b
if(u instanceof A.a1z){u=u.a
x=v.b.gaz()
w=v.a
w.toString
return v.PK(u,x,w)}else if(u instanceof A.JA){u=v.a
u.toString
return v.av4(u)}else if(u instanceof A.Bd){u=v.a
u.toString
return v.av6(u)}return null},
kR(d,e){return A.dk(new A.aAd(this,d,e))},
aIG(d,e){if(this.h3(d)==null)return null
return this.h8(0)},
av4(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=d.length
if(j<52||l.b==null)return k
x=l.b
x.toString
y.fi.a(x)
w=A.bF(d,!1,k,0)
w.d+=52
v=x.Q
if(v<1)v=(x.d&4096)!==0?6:1
if(v!==1)return k
u=x.a
t=x.b
if(u*t*x.f/8>j-52)return k
switch(x.d&255){case 16:s=A.dX(k,k,C.a5,0,C.bl,t,k,0,4,k,C.a5,u,!1)
for(x=s.a,x=x.gV(x);x.q();){r=x.gM()
q=J.q(w.a,w.d++)
p=J.q(w.a,w.d++)
r.sa0(p&240)
r.sah((p&15)<<4)
r.saj(q&240)
r.sa8((q&15)<<4)}return s
case 17:s=A.dX(k,k,C.a5,0,C.bl,t,k,0,4,k,C.a5,u,!1)
for(x=s.a,x=x.gV(x);x.q();){r=x.gM()
o=w.Z()
n=(o&1)!==0?255:0
r.sa0(o>>>8&248)
r.sah(o>>>3&248)
r.saj((o&62)<<2)
r.sa8(n)}return s
case 18:s=A.dX(k,k,C.a5,0,C.bl,t,k,0,4,k,C.a5,u,!1)
for(x=s.a,x=x.gV(x);x.q();){r=x.gM()
r.sa0(J.q(w.a,w.d++))
r.sah(J.q(w.a,w.d++))
r.saj(J.q(w.a,w.d++))
r.sa8(J.q(w.a,w.d++))}return s
case 19:s=A.dX(k,k,C.a5,0,C.bl,t,k,0,3,k,C.a5,u,!1)
for(x=s.a,x=x.gV(x);x.q();){r=x.gM()
o=w.Z()
r.sa0(o>>>8&248)
r.sah(o>>>3&252)
r.saj((o&31)<<3)}return s
case 20:s=A.dX(k,k,C.a5,0,C.bl,t,k,0,3,k,C.a5,u,!1)
for(x=s.a,x=x.gV(x);x.q();){r=x.gM()
o=w.Z()
r.sa0((o&31)<<3)
r.sah(o>>>2&248)
r.saj(o>>>7&248)}return s
case 21:s=A.dX(k,k,C.a5,0,C.bl,t,k,0,3,k,C.a5,u,!1)
for(x=s.a,x=x.gV(x);x.q();){r=x.gM()
r.sa0(J.q(w.a,w.d++))
r.sah(J.q(w.a,w.d++))
r.saj(J.q(w.a,w.d++))}return s
case 22:s=A.dX(k,k,C.a5,0,C.bl,t,k,0,1,k,C.a5,u,!1)
for(x=s.a,x=x.gV(x);x.q();)x.gM().sa0(J.q(w.a,w.d++))
return s
case 23:s=A.dX(k,k,C.a5,0,C.bl,t,k,0,4,k,C.a5,u,!1)
for(x=s.a,x=x.gV(x);x.q();){r=x.gM()
n=J.q(w.a,w.d++)
m=J.q(w.a,w.d++)
r.sa0(m)
r.sah(m)
r.saj(m)
r.sa8(n)}return s
case 24:return k
case 25:return x.y===0?l.a2o(u,t,w.cE()):l.PK(u,t,w.cE())}return k},
av6(d){var x,w,v,u=this
if(!(u.b instanceof A.Bd))return null
x=A.bF(d,!1,null,0)
w=x.d+=52
v=y.a7.a(u.b)
x.d=w+v.Q
if(v.c[0]===0)switch(v.b){case 2:return u.a2o(v.r,v.f,x.cE())
case 3:return u.PK(v.r,v.f,x.cE())}return null},
a2o(c6,c7,c8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6=new Uint8Array(B.b0(c8)),b7=A.dX(b5,b5,C.a5,0,C.bl,c7,b5,0,3,b5,C.a5,c6,!1),b8=c6/4|0,b9=b8-1,c0=J.j9(D.D.gY(b6),0,null),c1=new A.l4(c0),c2=new A.l4(J.j9(D.D.gY(b6),0,null)),c3=new A.l4(J.j9(D.D.gY(b6),0,null)),c4=new A.l4(J.j9(D.D.gY(b6),0,null)),c5=new A.l4(J.j9(D.D.gY(b6),0,null))
for(x=0,w=0;x<b8;++x,w+=4)for(v=0,u=0;v<b8;++v,u+=4){c1.b=A.pe(v,x)<<1>>>0
c1.pb()
t=c0[c1.b]
s=c1.c?4:0
for(r=0,q=0;q<4;++q){p=(x+(q<2?-1:0)&b9)>>>0
o=(p+1&b9)>>>0
for(n=q+w,m=0;m<4;++m){l=(v+(m<2?-1:0)&b9)>>>0
k=(l+1&b9)>>>0
c2.b=A.pe(l,p)<<1>>>0
c2.pb()
c3.b=A.pe(k,p)<<1>>>0
c3.pb()
c4.b=A.pe(l,o)<<1>>>0
c4.pb()
c5.b=A.pe(k,o)<<1>>>0
c5.pb()
j=c2.FK()
i=C.d3[r][0]
h=c3.FK()
g=C.d3[r][1]
f=c4.FK()
e=C.d3[r][2]
d=c5.FK()
a0=C.d3[r][3]
a1=c2.FL()
a2=C.d3[r][0]
a3=c3.FL()
a4=C.d3[r][1]
a5=c4.FL()
a6=C.d3[r][2]
a7=c5.FL()
a8=C.d3[r][3]
a9=C.Kv[s+t&3]
b0=a9[0]
b1=a9[1]
b2=D.e.D((j.a*i+h.a*g+f.a*e+d.a*a0)*b0+(a1.a*a2+a3.a*a4+a5.a*a6+a7.a*a8)*b1,7)
b3=D.e.D((j.b*i+h.b*g+f.b*e+d.b*a0)*b0+(a1.b*a2+a3.b*a4+a5.b*a6+a7.b*a8)*b1,7)
b4=D.e.D((j.c*i+h.c*g+f.c*e+d.c*a0)*b0+(a1.c*a2+a3.c*a4+a5.c*a6+a7.c*a8)*b1,7)
b1=b7.a
if(b1!=null)b1.it(m+u,n,b2,b3,b4)
t=t>>>2;++r}}}return b7},
PK(b5,b6,b7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=null,a5=new Uint8Array(B.b0(b7)),a6=A.dX(a4,a4,C.a5,0,C.bl,b6,a4,0,4,a4,C.a5,b5,!1),a7=b5/4|0,a8=a7-1,a9=J.j9(D.D.gY(a5),0,null),b0=new A.l4(a9),b1=new A.l4(J.j9(D.D.gY(a5),0,null)),b2=new A.l4(J.j9(D.D.gY(a5),0,null)),b3=new A.l4(J.j9(D.D.gY(a5),0,null)),b4=new A.l4(J.j9(D.D.gY(a5),0,null))
for(x=0,w=0;x<a7;++x,w+=4)for(v=0,u=0;v<a7;++v,u+=4){b0.b=A.pe(v,x)<<1>>>0
b0.pb()
t=a9[b0.b]
s=b0.c?4:0
for(r=0,q=0;q<4;++q){p=(x+(q<2?-1:0)&a8)>>>0
o=(p+1&a8)>>>0
for(n=q+w,m=0;m<4;++m){l=(v+(m<2?-1:0)&a8)>>>0
k=(l+1&a8)>>>0
b1.b=A.pe(l,p)<<1>>>0
b1.pb()
b2.b=A.pe(k,p)<<1>>>0
b2.pb()
b3.b=A.pe(l,o)<<1>>>0
b3.pb()
b4.b=A.pe(k,o)<<1>>>0
b4.pb()
j=b1.FM()
i=C.d3[r][0]
h=b2.FM()
g=C.d3[r][1]
g=new A.i_(j.a*i,j.b*i,j.c*i,j.d*i).a3(0,new A.i_(h.a*g,h.b*g,h.c*g,h.d*g))
h=b3.FM()
i=C.d3[r][2]
i=g.a3(0,new A.i_(h.a*i,h.b*i,h.c*i,h.d*i))
h=b4.FM()
g=C.d3[r][3]
f=i.a3(0,new A.i_(h.a*g,h.b*g,h.c*g,h.d*g))
g=b1.FN()
h=C.d3[r][0]
i=b2.FN()
j=C.d3[r][1]
j=new A.i_(g.a*h,g.b*h,g.c*h,g.d*h).a3(0,new A.i_(i.a*j,i.b*j,i.c*j,i.d*j))
i=b3.FN()
h=C.d3[r][2]
h=j.a3(0,new A.i_(i.a*h,i.b*h,i.c*h,i.d*h))
i=b4.FN()
j=C.d3[r][3]
e=h.a3(0,new A.i_(i.a*j,i.b*j,i.c*j,i.d*j))
d=C.Kv[s+t&3]
j=d[0]
i=d[1]
a0=D.e.D(f.a*j+e.a*i,7)
a1=D.e.D(f.b*j+e.b*i,7)
a2=D.e.D(f.c*j+e.c*i,7)
a3=D.e.D(f.d*d[2]+e.d*d[3],7)
i=a6.a
if(i!=null)i.fp(m+u,n,a0,a1,a2,a3)
t=t>>>2;++r}}}return a6}}
A.a4v.prototype={
iJ(d){var x,w,v=this
if(d.c-d.d<18)return
v.a=d.bh()
v.b=d.bh()
x=d.bh()
v.c=x<12?C.b0F[x]:C.qZ
d.Z()
v.e=d.Z()
v.f=d.bh()
d.Z()
d.Z()
v.x=d.Z()
v.y=d.Z()
v.z=d.bh()
w=d.bh()
v.Q=w
v.at=w>>>4&3},
ag9(){var x=this,w=x.z
if(w!==8&&w!==16&&w!==24&&w!==32)return!1
w=x.c
if(w===C.hd||w===C.he){if(x.e>256||x.b!==1)return!1
w=x.f
if(w!==16&&w!==24&&w!==32)return!1}else if(x.b===1)return!1
return!0},
gbD(){return this.x},
gaz(){return this.y}}
A.iW.prototype={
J(){return"TgaImageType."+this.b}}
A.aGM.prototype={
kR(d,e){return A.dk(new A.aGO(this,d,e))},
aMQ(d,e){if(this.h3(d)==null)return null
return this.h8(0)},
h3(d){return A.dk(new A.aGP(this,d))},
aMT(d){var x,w,v,u,t=this
t.a=new A.a4v(C.qZ)
x=A.bF(d,!1,null,0)
t.b=x
w=x.e_(18)
t.a.iJ(w)
x=t.a
if(!x.ag9()||x.x<1||x.y<1)return null
v=t.b
v.d+=x.a
u=x.c
if(u===C.hd||u===C.he)x.as=v.e_(x.e*D.e.D(x.f,3)).cE()
x=t.a
x.ax=t.b.d
return x},
h8(d){return A.dk(new A.aGN(this,d))},
aMR(d){var x,w=this,v=w.a
if(v==null)return null
A.hK(v.x,v.y,w.c,!1)
v=w.a.c
if(v===C.Z_)x=w.a2n()
else if(v===C.YZ||v===C.he)x=w.aMS()
else x=v===C.hd?w.a2n():null
if(x==null)return null
switch(w.a.at){case 1:return A.ai1(x)
case 2:return A.b8D(x)
case 3:return A.bj_(x)}return x},
a2i(d,e){var x,w,v,u,t,s,r,q=this,p=A.bF(d,!1,null,0),o=q.a.f
if(o===16){o=q.b
o===$&&B.a()
x=o.Z()
w=x>>>7&248
v=x>>>2&248
u=(x&31)<<3
t=(x&32768)!==0?0:255
for(s=0;s<q.a.e;++s){e.oP(s,w)
e.oO(s,v)
e.oN(s,u)
e.oM(s,t)}}else{r=o===32
for(s=0;s<q.a.e;++s){u=J.q(p.a,p.d++)
v=J.q(p.a,p.d++)
w=J.q(p.a,p.d++)
t=r?J.q(p.a,p.d++):255
e.oP(s,w)
e.oO(s,v)
e.oN(s,u)
e.oM(s,t)}}},
aMS(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.a,g=h.z,f=g===16,e=f||g===32,d=h.x,a0=h.y,a1=e?4:3
h=h.c
x=A.dX(i,i,C.a5,0,C.bl,a0,i,0,a1,i,C.a5,d,h===C.hd||h===C.he)
h=x.a
if((h==null?i:h.gcA())!=null){h=j.a.as
h.toString
d=x.a
d=d==null?i:d.gcA()
d.toString
j.a2i(h,d)}w=x.gbD()
v=x.gaz()-1
h=g===8
u=0
for(;;){d=j.b
d===$&&B.a()
a0=d.d
if(!(a0<d.c&&v>=0))break
a1=d.a
d.d=a0+1
t=J.q(a1,a0)
s=(t&127)+1
r=0
if((t&128)!==0)if(h){d=j.b
q=J.q(d.a,d.d++)
for(p=0;p<s;++p){o=u+1
d=x.a
if(d!=null)d.iQ(u,v,q)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}}else{d=j.b
if(f){n=d.Z()
q=n>>>7&248
m=n>>>2&248
l=(n&31)<<3
k=(n&32768)!==0?0:255
for(p=0;p<s;++p){o=u+1
d=x.a
if(d!=null)d.fp(u,v,q,m,l,k)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}}else{l=J.q(d.a,d.d++)
d=j.b
m=J.q(d.a,d.d++)
d=j.b
q=J.q(d.a,d.d++)
if(e){d=j.b
k=J.q(d.a,d.d++)}else k=255
for(p=0;p<s;++p){o=u+1
d=x.a
if(d!=null)d.fp(u,v,q,m,l,k)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}}}else if(h)for(p=0;p<s;++p){d=j.b
q=J.q(d.a,d.d++)
o=u+1
d=x.a
if(d!=null)d.iQ(u,v,q)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}else if(f)for(p=0;p<s;++p){n=j.b.Z()
k=(n&32768)!==0?0:255
o=u+1
d=x.a
if(d!=null)d.fp(u,v,n>>>7&248,n>>>2&248,(n&31)<<3,k)
d=j.b
if(d.d>=d.c){u=o
break}if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}else for(p=0;p<s;++p){d=j.b
l=J.q(d.a,d.d++)
d=j.b
m=J.q(d.a,d.d++)
d=j.b
q=J.q(d.a,d.d++)
if(e){d=j.b
k=J.q(d.a,d.d++)}else k=255
o=u+1
d=x.a
if(d!=null)d.fp(u,v,q,m,l,k)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}if(u>=w){--v
if(v<0)break
u=0}}return x},
a2n(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.b
g===$&&B.a()
x=i.a
g.d=x.ax
w=x.z
g=w===16
v=!0
if(!g)if(w!==32){u=x.c
if(u===C.hd||u===C.he){u=x.f
u=u===16||u===32}else u=!1
v=u}u=x.x
t=x.y
s=v?4:3
x=x.c
r=A.dX(h,h,C.a5,0,C.bl,t,h,0,s,h,C.a5,u,x===C.hd||x===C.he)
x=i.a
u=x.c
if(u===C.hd||u===C.he){x=x.as
x.toString
u=r.a
u=u==null?h:u.gcA()
u.toString
i.a2i(x,u)}if(w===8)for(q=r.gaz()-1;q>=0;--q){p=0
for(;;){g=r.a
g=g==null?h:g.a
if(!(p<(g==null?0:g)))break
g=i.b
o=J.q(g.a,g.d++)
g=r.a
if(g!=null)g.iQ(p,q,o);++p}}else if(g)for(q=r.gaz()-1;q>=0;--q){p=0
for(;;){g=r.a
g=g==null?h:g.a
if(!(p<(g==null?0:g)))break
n=i.b.Z()
m=(n&32768)!==0?0:255
g=r.a
if(g!=null)g.fp(p,q,n>>>7&248,n>>>2&248,(n&31)<<3,m);++p}}else for(q=r.gaz()-1;q>=0;--q){p=0
for(;;){g=r.a
g=g==null?h:g.a
if(!(p<(g==null?0:g)))break
g=i.b
l=J.q(g.a,g.d++)
g=i.b
k=J.q(g.a,g.d++)
g=i.b
j=J.q(g.a,g.d++)
if(v){g=i.b
m=J.q(g.a,g.d++)}else m=255
g=r.a
if(g!=null)g.fp(p,q,j,k,l,m);++p}}return r}}
A.ml.prototype={
k(d){var x=this,w=x.a,v=$.b4b().h(0,w)
if(v!=null)return v.a+": "+x.b.k(0)+" "+x.c
return"<"+w+">: "+x.b.k(0)+" "+x.c},
jR(){var x,w,v,u,t,s=this,r=s.e
if(r!=null)return r
r=s.f
x=s.d
r.d=x
w=s.c
v=s.b
u=v!==C.a3
if(w*(u?C.ep[v.a]:0)>r.c-x)throw B.f(A.ah("Invalid TIFF tag "+s.a+" count: "+w))
t=r.e_(w*(u?C.ep[v.a]:0))
switch(v.a){case 1:return s.e=new A.oI(new Uint8Array(B.b0(t.e_(w).cE())))
case 2:return s.e=new A.vh(w===0?"":t.fZ(w-1))
case 7:return s.e=new A.oI(new Uint8Array(B.b0(t.e_(w).cE())))
case 3:return s.e=A.bcC(t,w)
case 4:return s.e=A.bcx(t,w)
case 5:return s.e=A.bcy(t,w)
case 11:return s.e=A.bcD(t,w)
case 12:return s.e=A.bcw(t,w)
case 6:return s.e=new A.qR(new Int8Array(B.b0(t.Ah(0,w))))
case 8:return s.e=A.bcB(t,w)
case 9:return s.e=A.bcz(t,w)
case 10:return s.e=A.bcA(t,w)
case 13:case 0:return null}}}
A.aH0.prototype={
aSH(d,e,f,g){var x,w,v,u=this
u.r=e
u.x=u.w=0
x=D.e.au(u.a+7,8)
for(w=0,v=0;v<g;++v){u.PH(d,w,f)
w+=x}},
PH(d,e,f){var x,w,v,u,t,s,r,q,p=this
p.d=0
for(x=p.a,w=!0;f<x;){while(w){v=p.t0(10)
u=C.KW[v]
t=D.e.D(u,1)&15
if(t===12){u=C.pG[(v<<2&12|p.lj(2))>>>0]
s=D.e.D(u,1)
f+=D.e.D(u,4)&4095
p.iy(4-(s&7))}else if(t===0)throw B.f(A.ah("TIFFFaxDecoder0"))
else if(t===15)throw B.f(A.ah("TIFFFaxDecoder1"))
else{f+=D.e.D(u,5)&2047
p.iy(10-t)
if((u&1)===0){p.f[p.d++]=f
w=!1}}}if(f===x){if(p.z===2)if(p.w!==0){x=p.x
x.toString
p.x=x+1
p.w=0}break}while(!w){u=C.FT[p.lj(4)]
r=u>>>5&2047
q=!0
if(r===100){u=C.Ih[p.t0(9)]
t=D.e.D(u,1)&15
r=D.e.D(u,5)&2047
if(t===12){p.iy(5)
u=C.pG[p.lj(4)]
s=D.e.D(u,1)
r=D.e.D(u,4)&4095
p.lY(d,e,f,r)
f+=r
p.iy(4-(s&7))}else if(t===15)throw B.f(A.ah("TIFFFaxDecoder2"))
else{p.lY(d,e,f,r)
f+=r
p.iy(9-t)
if((u&1)===0){p.f[p.d++]=f
w=q}}}else{if(r===200){u=C.FL[p.lj(2)]
r=u>>>5&2047
p.lY(d,e,f,r)
f+=r
p.iy(2-(u>>>1&15))
p.f[p.d++]=f}else{p.lY(d,e,f,r)
f+=r
p.iy(4-(u>>>1&15))
p.f[p.d++]=f}w=q}}if(f===x){if(p.z===2)if(p.w!==0){x=p.x
x.toString
p.x=x+1
p.w=0}break}}p.f[p.d++]=f},
aSI(a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d="TIFFFaxDecoder4"
e.r=a1
e.z=3
e.x=e.w=0
x=e.a
w=D.e.au(x+7,8)
v=B.b6(2,null,!1,y.u)
e.at=a4&1
e.as=a4>>>2&1
if(e.a79()!==1)throw B.f(A.ah("TIFFFaxDecoder3"))
e.PH(a0,0,a2)
for(u=w,t=1;t<a3;++t){if(e.a79()===0){s=e.e
e.e=e.f
e.f=s
e.y=0
for(r=a2,q=-1,p=!0,o=0;r<x;){e.a3W(q,p,v)
n=v[0]
m=v[1]
l=C.KI[e.lj(7)]&255
k=l>>>3&15
j=l&7
if(k===0){m.toString
if(m<=q)throw B.f(A.ah(d))
if(!p)e.lY(a0,u,r,m-r)
e.iy(7-j)
r=m
q=r}else if(k===1){e.iy(7-j)
i=o+1
h=i+1
if(p){r+=e.H7()
e.f[o]=r
g=e.H6()
e.lY(a0,u,r,g)
r+=g
e.f[i]=r}else{g=e.H6()
e.lY(a0,u,r,g)
r+=g
e.f[o]=r
r+=e.H7()
e.f[i]=r}o=h
q=r}else{if(k<=8){n.toString
f=n+(k-5)
i=o+1
e.f[o]=f
p=!p
if(p)e.lY(a0,u,r,f-r)
e.iy(7-j)}else throw B.f(A.ah(d))
r=f
o=i
q=r}}e.f[o]=r
e.d=o+1}else e.PH(a0,u,a2)
u+=w}},
aSN(a4,a5,a6,a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3="TIFFFaxDecoder5"
a2.r=a5
a2.z=4
a2.x=a2.w=0
x=a2.a
w=D.e.au(x+7,8)
v=B.b6(2,null,!1,y.u)
u=a2.f
a2.d=0
a2.d=1
u[0]=x
a2.d=2
u[1]=x
for(t=0,s=0;s<a7;++s){r=a2.e
a2.e=a2.f
a2.f=r
a2.y=0
for(q=a6,p=-1,o=!0,n=0;q<x;){a2.a3W(p,o,v)
m=v[0]
l=v[1]
k=C.KI[a2.lj(7)]&255
j=k>>>3&15
i=k&7
if(j===0){l.toString
if(l<=p)throw B.f(A.ah(a3))
if(!o)a2.lY(a4,t,q,l-q)
a2.iy(7-i)
q=l
p=q}else if(j===1){a2.iy(7-i)
h=n+1
g=h+1
if(o){q+=a2.H7()
r[n]=q
f=a2.H6()
a2.lY(a4,t,q,f)
q+=f
r[h]=q}else{f=a2.H6()
a2.lY(a4,t,q,f)
q+=f
r[n]=q
q+=a2.H7()
r[h]=q}n=g
p=q}else if(j<=8){m.toString
e=m+(j-5)
h=n+1
r[n]=e
o=!o
if(o)a2.lY(a4,t,q,e-q)
a2.iy(7-i)
q=e
n=h
p=q}else if(j===11){if(a2.lj(3)!==7)throw B.f(A.ah(a3))
for(d=0,a0=!1;!a0;o=a1){while(a2.lj(1)!==1)++d
if(d>5){d-=6
if(!o&&d>0){h=n+1
r[n]=q
n=h}q+=d
if(d>0)o=!0
a1=a2.lj(1)===0
if(a1){if(!o){h=n+1
r[n]=q
n=h}}else if(o){h=n+1
r[n]=q
n=h}o=a1
a0=!0}a1=d===5
if(a1){if(!o){h=n+1
r[n]=q
n=h}q+=d}else{q+=d
h=n+1
r[n]=q
a2.lY(a4,t,q,1);++q
n=h}}}else throw B.f(A.ah("TIFFFaxDecoder5 "+j))}r[n]=q
a2.d=n+1
t+=w}},
H7(){var x,w,v,u,t,s,r=this
for(x=0,w=!0;w;){v=r.t0(10)
u=C.KW[v]
t=D.e.D(u,1)&15
if(t===12){u=C.pG[(v<<2&12|r.lj(2))>>>0]
s=D.e.D(u,1)
x+=D.e.D(u,4)&4095
r.iy(4-(s&7))}else if(t===0)throw B.f(A.ah("TIFFFaxDecoder0"))
else if(t===15)throw B.f(A.ah("TIFFFaxDecoder1"))
else{x+=D.e.D(u,5)&2047
r.iy(10-t)
if((u&1)===0)w=!1}}return x},
H6(){var x,w,v,u,t,s,r=this
for(x=0,w=!1;!w;){v=C.FT[r.lj(4)]
u=v>>>5&2047
if(u===100){v=C.Ih[r.t0(9)]
t=D.e.D(v,1)&15
s=D.e.D(v,5)
if(t===12){r.iy(5)
v=C.pG[r.lj(4)]
s=D.e.D(v,1)
x+=D.e.D(v,4)&4095
r.iy(4-(s&7))}else if(t===15)throw B.f(A.ah("TIFFFaxDecoder2"))
else{x+=s&2047
r.iy(9-t)
if((v&1)===0)w=!0}}else{if(u===200){v=C.FL[r.lj(2)]
x+=v>>>5&2047
r.iy(2-(v>>>1&15))}else{x+=u
r.iy(4-(v>>>1&15))}w=!0}}return x},
a79(){var x,w,v=this,u="TIFFFaxDecoder8",t=v.as
if(t===0){if(v.t0(12)!==1)throw B.f(A.ah("TIFFFaxDecoder6"))}else if(t===1){t=v.w
t.toString
x=8-t
if(v.t0(x)!==0)throw B.f(A.ah(u))
if(x<4)if(v.t0(8)!==0)throw B.f(A.ah(u))
while(w=v.t0(8),w!==1)if(w!==0)throw B.f(A.ah(u))}if(v.at===0)return 1
else return v.lj(1)},
a3W(d,e,f){var x,w=this,v=w.e,u=w.d,t=w.y,s=t>0?t-1:0
s=e?(s&4294967294)>>>0:(s|1)>>>0
for(x=s;x<u;x+=2){t=v[x]
t.toString
d.toString
if(t>d){w.y=x
f[0]=t
break}}if(x>=u)w.y=u
t=x+1
if(t<u)f[1]=v[t]},
lY(d,e,f,g){var x,w,v,u,t=8*e,s=t+f,r=Math.min(s+g,t+this.a),q=D.e.D(s,3),p=s&7
if(p>0){x=D.e.bo(1,7-p)
w=J.q(d.a,d.d+q)
for(;;){if(!(x>0&&s<r))break
w=(w|x)>>>0
x=x>>>1;++s}d.l(0,q,w)}q=D.e.D(s,3)
for(t=r-7;s<t;q=v){v=q+1
J.dc(d.a,d.d+q,255)
s+=8}while(s<r){q=D.e.D(s,3)
t=J.q(d.a,d.d+q)
u=D.e.bo(1,7-(s&7))
J.dc(d.a,d.d+q,(t|u)>>>0);++s}},
t0(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.r
j===$&&B.a()
x=j.d
w=j.c-x-1
v=k.x
u=k.c
t=0
s=0
if(u===1){v.toString
r=J.q(j.a,x+v)
if(!(v===w)){j=v+1
x=k.r
u=x.a
x=x.d
if(j===w)t=J.q(u,x+j)
else{t=J.q(u,x+j)
j=k.r
s=J.q(j.a,j.d+(v+2))}}}else if(u===2){v.toString
r=C.jp[J.q(j.a,x+v)&255]
if(!(v===w)){j=v+1
x=k.r
u=x.a
x=x.d
if(j===w)t=C.jp[J.q(u,x+j)&255]
else{t=C.jp[J.q(u,x+j)&255]
j=k.r
s=C.jp[J.q(j.a,j.d+(v+2))&255]}}}else throw B.f(A.ah("TIFFFaxDecoder7"))
j=k.w
j.toString
q=8-j
p=d-q
if(p>8){o=p-8
n=8}else{n=p
o=0}j=k.x
j.toString
j=k.x=j+1
m=D.e.bo(r&C.vA[q],p)
l=D.e.dm(t&C.vD[n],8-n)
if(o!==0){l=D.e.bo(l,o)|D.e.dm(s&C.vD[o],8-o)
k.x=j+1
k.w=o}else if(n===8){k.w=0
k.x=j+1}else k.w=n
return(m|l)>>>0},
lj(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.r
m===$&&B.a()
x=m.d
w=m.c-x-1
v=n.x
u=n.c
t=0
if(u===1){v.toString
s=J.q(m.a,x+v)
if(!(v===w)){m=n.r
t=J.q(m.a,m.d+(v+1))}}else if(u===2){v.toString
s=C.jp[J.q(m.a,x+v)&255]
if(!(v===w)){m=n.r
t=C.jp[J.q(m.a,m.d+(v+1))&255]}}else throw B.f(A.ah("TIFFFaxDecoder7"))
m=n.w
m.toString
r=8-m
q=d-r
p=r-d
if(p>=0){o=D.e.dm(s&C.vA[r],p)
m+=d
n.w=m
if(m===8){n.w=0
m=n.x
m.toString
n.x=m+1}}else{o=(D.e.bo(s&C.vA[r],-p)|D.e.dm(t&C.vD[q],8-q))>>>0
m=n.x
m.toString
n.x=m+1
n.w=q}return o},
iy(d){var x,w=this,v=w.w
v.toString
x=v-d
if(x<0){v=w.x
v.toString
w.x=v-1
w.w=8+x}else w.w=x}}
A.a4x.prototype={
aqz(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=A.bI(a1,e,0),a0=a1.Z()
f.p4=a0*12
for(x=f.a,w=0;w<a0;++w){v=a1.Z()
u=a1.Z()
t=a1.U()
if(u>13){a1.d+=4
continue}s=C.JF[u]
if(t*C.ep[u]>4)r=a1.U()
else{r=a1.d
a1.d=r+4}x.l(0,v,new A.ml(v,s,t,r,d))}for(q=new B.dn(x,x.r,x.e);q.q();){p=q.d
v=p.a
if(v===256){p=p.jR()
p=p==null?e:p.A(0)
f.b=p==null?0:p}else if(v===257){p=p.jR()
p=p==null?e:p.A(0)
f.c=p==null?0:p}else if(v===262){o=p.jR()
n=o==null?e:o.A(0)
if(n==null)n=17
if(n<17)f.d=C.aZ9[n]
else f.d=C.xs}else if(v===259){p=p.jR()
p=p==null?e:p.A(0)
f.e=p==null?0:p}else if(v===258){p=p.jR()
p=p==null?e:p.A(0)
f.f=p==null?0:p}else if(v===277){p=p.jR()
p=p==null?e:p.A(0)
f.r=p==null?0:p}else if(v===317){p=p.jR()
p=p==null?e:p.A(0)
f.Q=p==null?0:p}else if(v===339){p=p.jR()
o=p==null?e:p.A(0)
f.x=C.b_i[o==null?0:o]}else if(v===320){o=p.jR()
if(o!=null){p=J.bnj(D.D.gY(o.my()))
f.ok=p
f.p1=0
p=p.length/3|0
f.p2=p
f.p3=p*2}}}q=f.ok
p=q!=null
if(p&&f.d===C.xt)f.r=1
if(f.b===0||f.c===0)return
if(p&&f.f<=8){m=q.length
for(p=q.$flags|0,w=0;w<m;++w){l=q[w]
p&2&&B.c(q)
q[w]=l>>>8}}if(f.d===C.k_)f.z=!0
f.w=f.r
if(x.am(324)){f.cx=!0
f.cy=f.qs(322)
f.db=f.qs(323)
f.dx=f.IE(324)
f.dy=f.IE(325)}else{f.cx=!1
f.cy=f.Cm(322,f.b)
if(!x.am(278))q=f.db=f.Cm(323,f.c)
else{k=f.qs(278)
if(k===-1){q=f.c
f.db=q}else{f.db=k
q=k}}p=f.c
if(q>p)f.db=p
f.dx=f.IE(273)
f.dy=f.IE(279)}q=f.b
p=f.cy
f.fr=D.e.bx(q+p-1,p)
p=f.c
q=f.db
f.fx=D.e.bx(p+q-1,q)
f.go=f.Cm(266,1)
f.id=f.qs(292)
f.k1=f.qs(293)
f.qs(338)
f.k3=f.Cm(284,1)
switch(f.d.a){case 0:case 1:x=f.f
if(x===1&&f.r===1)f.y=C.Z2
else if(x===4&&f.r===1)f.y=C.bux
else if(f.gBZ()||D.e.R(x,8)===0){x=f.r
if(x===1)f.y=C.buy
else if(x===2)f.y=C.buz
else f.y=C.mk}break
case 2:if(f.gBZ()||D.e.R(f.f,8)===0){x=f.r
if(x===3)f.y=C.Z3
else if(x===4)f.y=C.buB
else f.y=C.mk}break
case 3:x=!1
if(f.r===1)if(f.ok!=null)if(!f.gBZ()){x=f.f
x=x===8||x===16}else x=!0
if(x)f.y=C.buA
break
case 4:if(f.f===1&&f.r===1)f.y=C.Z2
break
case 6:f.at=f.as=2
q=x.h(0,530)
j=q==null?e:q.jR()
if(j!=null&&j.gt(j)>=2){f.as=j.A(0)
f.at=j.fn(0,1)}q=x.h(0,532)
i=q==null?e:q.jR()
if(i!=null&&i.gt(i)>=6)for(q=f.ax,w=0;w<6;++w)q[w]=i.oF(0,w)
x=x.h(0,529)
h=x==null?e:x.jR()
if(h!=null&&h.gt(h)>=3)for(x=f.ay,w=0;w<3;++w)x[w]=h.oF(0,w)
x=f.e
if((x===7||x===6)&&f.f===8&&f.r===3)f.y=C.Z3
else{x=f.as
if(x===1||x===2||x===4){q=f.at
g=q===1||q===2||q===4}else g=!1
if(f.f===8&&f.r===3&&g)f.y=C.Z4
else if(x*f.at===1)f.y=C.mk}break
case 5:if(D.e.R(f.f,8)===0)f.y=C.mk
x=f.r
if(x===4)f.w=3
else if(x===5)f.w=4
break
default:if(D.e.R(f.f,8)===0)f.y=C.mk
break}},
gBZ(){var x=this.f
return x===1||x===2||x===4},
hN(a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=null,a2=a0.r
if(a2<1||a0.f<1)throw B.f(A.ah("Invalid TIFF with "+a2+" samples of "+a0.f+" bits"))
a2=a0.x
x=a2===C.mj
w=a2===C.b3
a2=a0.f
if(a2===1)v=C.eT
else if(a2===2)v=C.fk
else{if(a2===4)a2=C.fl
else if(x&&a2===16)a2=C.fm
else if(x&&a2===32)a2=C.fX
else if(x&&a2===64)a2=C.hP
else if(w&&a2===8)a2=C.iX
else if(w&&a2===16)a2=C.iY
else if(w&&a2===32)a2=C.iZ
else if(a2===16)a2=C.cu
else a2=a2===32?C.hQ:C.a5
v=a2}u=a0.ok!=null&&a0.d===C.xt
t=u?3:a0.w
a2=a0.b
s=a0.c
r=A.dX(a1,a1,v,0,C.bl,s,a1,0,t,a1,a0.gBZ()?C.a5:v,a2,u)
if(u){a2=r.a
a2=a2==null?a1:a2.gcA()
a2.toString
q=a0.ok
s=q.length
p=Math.min(s/3|0,a2.a)
o=a0.p1
o===$&&B.a()
n=a0.p2
n===$&&B.a()
m=a0.p3
m===$&&B.a()
for(l=m,k=n,j=o,i=0;i<p;++i,++j,++k,++l){if(l>=s)break
a2.lI(i,q[j],q[k],q[l])}}if(a0.e===6){h=a0.aFw(a3)
if(h!=null){g=A.atd(!1,a0.b*a0.c).hN(h)
if(g!=null)a0.a5L(g,r,0,0,Math.min(a0.b,g.gbD()),Math.min(a0.c,g.gaz()))
return r}}if(a0.k3===2&&a0.e===7){a0.av3(a3,r)
return r}f=0
e=0
for(;;){a2=a0.fx
a2===$&&B.a()
if(!(f<a2))break
d=0
for(;;){a2=a0.fr
a2===$&&B.a()
if(!(d<a2))break
a0.avb(a3,r,d,f);++d;++e}++f}return r},
aFw(a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.qs(513),a0=f.qs(514),a1=f.dx,a2=f.dy,a3=a5.a,a4=!0
if(!f.cx)if(d>0)if(a0>=4)if(d+a0<=J.bE(a3))if(a1!=null)if(a2!=null){a4=a1.length
a4=a4===0||a2.length<a4}if(a4)return e
x=d+a0
a4=J.bb(a3)
if(a4.h(a3,d)!==255||a4.h(a3,d+1)!==216)return e
w=d+2
v=1
u=1
t=!1
for(;;){if(!(w+4<=x&&a4.h(a3,w)===255))break
s=a4.h(a3,w+1)
if(s===217)break
if(s===218)return new Uint8Array(B.b0(a4.dv(a3,d,x)))
r=w+2
q=(a4.h(a3,r)<<8|a4.h(a3,w+3))>>>0
if(q<2||r+q>x)return e
if(s===221)t=!0
else if(s>=192&&s<=194&&q>=8){p=a4.h(a3,w+9)
for(r+=q,o=w+10,n=0;n<p;++n){m=o+n*3
if(m+2>=r)break
l=m+1
v=Math.max(v,D.e.D(a4.h(a3,l),4))
u=Math.max(u,a4.h(a3,l)&15)}}w+=2+q}k=a1.length
for(n=0;n<k;++n)if(a1[n]+a2[n]>a4.gt(a3)||a2[n]<2)return e
if(a4.h(a3,a1[0])!==255||a4.h(a3,a1[0]+1)!==218)return e
if(k>1&&!t){j=8*v
i=8*u
r=f.db
if(D.e.R(r,i)!==0)return e
h=D.e.bx(f.b+j-1,j)*D.e.bx(r,i)
if(h===0||h>65535)return e}else h=0
g=new A.a7Y(B.b([],y.a))
g.H(0,a4.dv(a3,d,w))
r=h!==0
if(r)g.H(0,B.b([255,221,0,4,D.e.D(h,8),h&255],y.t))
for(o=y.t,n=0;n<k;++n){if(n>0&&r)g.H(0,B.b([255,208+(n-1&7)],o))
l=a1[n]
g.H(0,a4.dv(a3,l,l+a2[n]))}g.H(0,B.b([255,217],o))
return g.ahX()},
gb0U(){var x=this.a
return new B.by(x,B.m(x).i("by<2>")).j_(0,0,new A.aH4())},
gb0e(){return new B.aj(B.b(["TileOffsets","TileByteCounts","StripOffsets","StripByteCounts"],y.s),new A.aH2(this),y.et).j_(0,0,new A.aH3())},
aQZ(d){var x,w,v,u,t,s,r=this,q=r.dy
if(q==null||r.e===1)return 0
x=r.e
if(x===7){w=r.a.h(0,347)
if(w!=null){x=w.c
v=w.b
v=v!==C.a3?C.ep[v.a]:0
u=Math.max(x*v-r.cy*r.db,0)*Math.max(q.length,1)}else u=0}else u=x===6?D.e.aM(r.qs(514),0,d):0
for(x=q.length,t=0;t<q.length;q.length===x||(0,B.o)(q),++t){s=q[t]
if(s<=0){v=r.e
v=v===2||v===3||v===4}else v=!1
u+=v?d:D.e.aM(s,0,d)}return u},
ga5F(){var x=this.e
return x===2||x===3||x===4},
avb(a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=!1
if(a6.gBZ())if(a6.y!==C.Z5)a8=a6.r===1||a6.k3===1
if(a8){a6.av2(a9,b0,b1,b2)
return}if(a6.y===C.Z4){a6.avd(a9,b0,b1,b2)
return}a8=a6.fr
a8===$&&B.a()
u=b2*a8+b1
a9.d=a6.dx[u]
a8=a6.cy
t=b1*a8
s=b2*a6.db
x=a6.dy[u]
r=a6.Sw(s)
q=a6.f
p=D.e.D(q+7,3)
o=a8*r*a6.r*p
w=null
if(q===8||q===16||q===32||q===64){a8=a6.e
if(a8===1)w=a9
else if(a8===5){w=A.bF(new Uint8Array(o),a9.e,a7,0)
v=A.b5V()
try{v.V2(A.bI(a9,x,0),w.a)}catch(n){}a6.a9W(w)}else if(a8===32773){w=A.bF(new Uint8Array(o),a9.e,a7,0)
a6.PI(A.bI(a9,x,0),o,w.a)}else if(a8===32946||a8===8){w=A.bF(A.Sk(a9.ai4(0,0,x),o),a9.e,a7,0)
a6.a9W(w)}else if(a8===6||a8===7){m=a6.a2m(a9,x)
if(m!=null)a6.a5L(m,b0,t,s,a6.cy,a6.db)
return}else throw B.f(A.ah("Unsupported Compression Type: "+a8))
l=B.b([0,0,0],y.t)
k=w.d
j=a6.cy*a6.r*p
i=s
h=0
for(;;){if(!(h<a6.db&&i<a6.c))break
w.d=k+h*j
for(g=t,f=0;f<a6.cy;++f,++g){a8=w
if(a8.d>=a8.c||g>=a6.b||i>=a6.c)break
a8=a6.r
if(a8===1){a8=a6.x
if(a8===C.mj){a8=a6.f
if(a8===32){a8=w.U()
q=$.dR()
q.$flags&2&&B.c(q)
q[0]=a8
e=$.u_()[0]}else if(a8===64)e=w.MR()
else if(a8===16){a8=w.Z()
q=$.dy
e=(q!=null?q:A.dM())[a8]}else e=0
if(g<a6.b&&i<a6.c){a8=b0.a
if(a8!=null)a8.iQ(g,i,e)}}else{q=a6.f
if(q===8)if(a8===C.b3){a8=w
a8=J.q(a8.a,a8.d++)
q=$.iA()
q.$flags&2&&B.c(q)
q[0]=a8
e=$.j8()[0]}else{a8=w
e=J.q(a8.a,a8.d++)}else if(q===16)if(a8===C.b3){a8=w.Z()
q=$.iz()
q.$flags&2&&B.c(q)
q[0]=a8
e=$.j7()[0]}else e=w.Z()
else if(q===32)if(a8===C.b3){a8=w.U()
q=$.dR()
q.$flags&2&&B.c(q)
q[0]=a8
e=$.fS()[0]}else e=w.U()
else e=0
if(a6.d===C.k_){a8=b0.a
d=a8==null?a7:a8.gaR()
e=(d==null?0:d)-e}if(g<a6.b&&i<a6.c){a8=b0.a
if(a8!=null)a8.iQ(g,i,e)}}}else if(a8===2){a8=a6.f
if(a8===8){if(a6.x===C.b3){a8=w
a8=J.q(a8.a,a8.d++)
q=$.iA()
q.$flags&2&&B.c(q)
q[0]=a8
a0=$.j8()[0]}else{a8=w
a0=J.q(a8.a,a8.d++)}if(a6.x===C.b3){a8=w
a8=J.q(a8.a,a8.d++)
q=$.iA()
q.$flags&2&&B.c(q)
q[0]=a8
a1=$.j8()[0]}else{a8=w
a1=J.q(a8.a,a8.d++)}}else if(a8===16){if(a6.x===C.b3){a8=w.Z()
q=$.iz()
q.$flags&2&&B.c(q)
q[0]=a8
a0=$.j7()[0]}else a0=w.Z()
if(a6.x===C.b3){a8=w.Z()
q=$.iz()
q.$flags&2&&B.c(q)
q[0]=a8
a1=$.j7()[0]}else a1=w.Z()}else if(a8===32){if(a6.x===C.b3){a8=w.U()
q=$.dR()
q.$flags&2&&B.c(q)
q[0]=a8
a0=$.fS()[0]}else a0=w.U()
if(a6.x===C.b3){a8=w.U()
q=$.dR()
q.$flags&2&&B.c(q)
q[0]=a8
a1=$.fS()[0]}else a1=w.U()}else{a0=0
a1=0}if(g<a6.b&&i<a6.c){a8=b0.a
if(a8!=null)a8.fp(g,i,a0,0,0,a1)}}else if(a8===3){a8=a6.x
if(a8===C.mj){a8=a6.f
if(a8===32){a8=w.U()
q=$.dR()
q.$flags&2&&B.c(q)
q[0]=a8
a8=$.u_()
a2=a8[0]
q[0]=w.U()
a3=a8[0]
q[0]=w.U()
a4=a8[0]}else{a3=0
a4=0
if(a8===64)a2=w.MR()
else if(a8===16){a8=w.Z()
q=$.dy
a2=(q!=null?q:A.dM())[a8]
a8=w.Z()
q=$.dy
a3=(q!=null?q:A.dM())[a8]
a8=w.Z()
q=$.dy
a4=(q!=null?q:A.dM())[a8]}else a2=0}if(g<a6.b&&i<a6.c){a8=b0.a
if(a8!=null)a8.it(g,i,a2,a3,a4)}}else{q=a6.f
if(q===8){if(a8===C.b3){a8=w
a8=J.q(a8.a,a8.d++)
q=$.iA()
q.$flags&2&&B.c(q)
q[0]=a8
a2=$.j8()[0]}else{a8=w
a2=J.q(a8.a,a8.d++)}if(a6.x===C.b3){a8=w
a8=J.q(a8.a,a8.d++)
q=$.iA()
q.$flags&2&&B.c(q)
q[0]=a8
a3=$.j8()[0]}else{a8=w
a3=J.q(a8.a,a8.d++)}if(a6.x===C.b3){a8=w
a8=J.q(a8.a,a8.d++)
q=$.iA()
q.$flags&2&&B.c(q)
q[0]=a8
a4=$.j8()[0]}else{a8=w
a4=J.q(a8.a,a8.d++)}}else if(q===16){if(a8===C.b3){a8=w.Z()
q=$.iz()
q.$flags&2&&B.c(q)
q[0]=a8
a2=$.j7()[0]}else a2=w.Z()
if(a6.x===C.b3){a8=w.Z()
q=$.iz()
q.$flags&2&&B.c(q)
q[0]=a8
a3=$.j7()[0]}else a3=w.Z()
if(a6.x===C.b3){a8=w.Z()
q=$.iz()
q.$flags&2&&B.c(q)
q[0]=a8
a4=$.j7()[0]}else a4=w.Z()}else if(q===32){if(a8===C.b3){a8=w.U()
q=$.dR()
q.$flags&2&&B.c(q)
q[0]=a8
a2=$.fS()[0]}else a2=w.U()
if(a6.x===C.b3){a8=w.U()
q=$.dR()
q.$flags&2&&B.c(q)
q[0]=a8
a3=$.fS()[0]}else a3=w.U()
if(a6.x===C.b3){a8=w.U()
q=$.dR()
q.$flags&2&&B.c(q)
q[0]=a8
a4=$.fS()[0]}else a4=w.U()}else{a2=0
a3=0
a4=0}if(g<a6.b&&i<a6.c){a8=b0.a
if(a8!=null)a8.it(g,i,a2,a3,a4)}}}else if(a8>=4)if(a6.x===C.mj){a8=a6.f
if(a8===32){a8=w.U()
q=$.dR()
q.$flags&2&&B.c(q)
q[0]=a8
a8=$.u_()
a2=a8[0]
q[0]=w.U()
a3=a8[0]
q[0]=w.U()
a4=a8[0]
q[0]=w.U()
a5=a8[0]}else{a3=0
a4=0
a5=0
if(a8===64)a2=w.MR()
else if(a8===16){a8=w.Z()
q=$.dy
a2=(q!=null?q:A.dM())[a8]
a8=w.Z()
q=$.dy
a3=(q!=null?q:A.dM())[a8]
a8=w.Z()
q=$.dy
a4=(q!=null?q:A.dM())[a8]
a8=w.Z()
q=$.dy
a5=(q!=null?q:A.dM())[a8]}else a2=0}if(g<a6.b&&i<a6.c){a8=b0.a
if(a8!=null)a8.fp(g,i,a2,a3,a4,a5)}}else{a8=b0.a
a1=a8==null?a7:a8.gaR()
if(a1==null)a1=0
a8=a6.f
if(a8===8){if(a6.x===C.b3){a8=w
a8=J.q(a8.a,a8.d++)
q=$.iA()
q.$flags&2&&B.c(q)
q[0]=a8
a2=$.j8()[0]}else{a8=w
a2=J.q(a8.a,a8.d++)}if(a6.x===C.b3){a8=w
a8=J.q(a8.a,a8.d++)
q=$.iA()
q.$flags&2&&B.c(q)
q[0]=a8
a3=$.j8()[0]}else{a8=w
a3=J.q(a8.a,a8.d++)}if(a6.x===C.b3){a8=w
a8=J.q(a8.a,a8.d++)
q=$.iA()
q.$flags&2&&B.c(q)
q[0]=a8
a4=$.j8()[0]}else{a8=w
a4=J.q(a8.a,a8.d++)}if(a6.x===C.b3){a8=w
a8=J.q(a8.a,a8.d++)
q=$.iA()
q.$flags&2&&B.c(q)
q[0]=a8
a5=$.j8()[0]}else{a8=w
a5=J.q(a8.a,a8.d++)}if(a6.r===5)if(a6.x===C.b3){a8=w
a8=J.q(a8.a,a8.d++)
q=$.iA()
q.$flags&2&&B.c(q)
q[0]=a8
a1=$.j8()[0]}else{a8=w
a1=J.q(a8.a,a8.d++)}}else if(a8===16){if(a6.x===C.b3){a8=w.Z()
q=$.iz()
q.$flags&2&&B.c(q)
q[0]=a8
a2=$.j7()[0]}else a2=w.Z()
if(a6.x===C.b3){a8=w.Z()
q=$.iz()
q.$flags&2&&B.c(q)
q[0]=a8
a3=$.j7()[0]}else a3=w.Z()
if(a6.x===C.b3){a8=w.Z()
q=$.iz()
q.$flags&2&&B.c(q)
q[0]=a8
a4=$.j7()[0]}else a4=w.Z()
if(a6.x===C.b3){a8=w.Z()
q=$.iz()
q.$flags&2&&B.c(q)
q[0]=a8
a5=$.j7()[0]}else a5=w.Z()
if(a6.r===5)if(a6.x===C.b3){a8=w.Z()
q=$.iz()
q.$flags&2&&B.c(q)
q[0]=a8
a1=$.j7()[0]}else a1=w.Z()}else if(a8===32){if(a6.x===C.b3){a8=w.U()
q=$.dR()
q.$flags&2&&B.c(q)
q[0]=a8
a2=$.fS()[0]}else a2=w.U()
if(a6.x===C.b3){a8=w.U()
q=$.dR()
q.$flags&2&&B.c(q)
q[0]=a8
a3=$.fS()[0]}else a3=w.U()
if(a6.x===C.b3){a8=w.U()
q=$.dR()
q.$flags&2&&B.c(q)
q[0]=a8
a4=$.fS()[0]}else a4=w.U()
if(a6.x===C.b3){a8=w.U()
q=$.dR()
q.$flags&2&&B.c(q)
q[0]=a8
a5=$.fS()[0]}else a5=w.U()
if(a6.r===5)if(a6.x===C.b3){a8=w.U()
q=$.dR()
q.$flags&2&&B.c(q)
q[0]=a8
a1=$.fS()[0]}else a1=w.U()}else{a2=0
a3=0
a4=0
a5=0}if(a6.d===C.xu){A.b8p(a2,a3,a4,a5,l)
a2=l[0]
a3=l[1]
a4=l[2]
a5=a1}if(g<a6.b&&i<a6.c){a8=b0.a
if(a8!=null)a8.fp(g,i,a2,a3,a4,a5)}}}++h;++i}}else throw B.f(A.ah("Unsupported bitsPerSample: "+q))},
a5L(d,e,a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=Math.min(a2,Math.min(d.gbD(),e.gbD()-a0)),f=Math.min(a3,Math.min(d.gaz(),e.gaz()-a1))
if(g<=0||f<=0)return
x=this.d===C.k_
w=D.e.A(e.gaR())
v=e.gi3()
u=d.j4(0,0)
for(t=v===3,s=v===2,r=v===1,q=v>=3,p=0;p<f;++p)for(o=p+a1,n=0;n<g;++n){m=d.a
if(m!=null)m.cu(n,p,u)
l=u.ga0()
k=u.gah()
j=u.gaj()
if(x){l=w-l
if(q){k=w-k
j=w-j}}if(r){m=e.a
if(m!=null)m.iQ(n+a0,o,l)}else if(s){m=u.ga8()
i=e.a
if(i!=null)i.fp(n+a0,o,l,0,0,m)}else{m=n+a0
if(t){i=e.a
if(i!=null)i.it(m,o,l,k,j)}else{i=u.ga8()
h=e.a
if(h!=null)h.fp(m,o,l,k,j,i)}}}},
aDX(){var x,w=this,v=null
if(w.e!==7)return v
if(w.k3===2)return C.uv
switch(w.d.a){case 0:case 1:x=w.r
if(x===1)x=C.uv
else x=x===2?C.uw:v
return x
case 2:x=w.r
if(x===3)x=C.nF
else x=x===4?C.Bq:v
return x
case 6:return w.r===3?C.nG:v
case 5:return w.r===4?C.ux:v
default:return v}},
a2m(d,e){var x=this,w={},v=d.Ah(0,e)
w.a=v
if(x.e===7)w.a=x.aDY(v)
return A.dk(new A.aH1(w,x,x.e!==6,x.aDX()))},
av3(f4,f5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1=this,f2=f1.dx,f3=f1.dy
if(f2==null||f3==null)throw B.f(A.ah("Missing planar JPEG tile offsets"))
x=f1.fr
x===$&&B.a()
w=f1.fx
w===$&&B.a()
v=x*w
x=f1.d
u=x===C.xu&&f1.r===4
t=x===C.Z8&&f1.r===3&&f5.gc3()===C.a5&&f5.gi3()===3
w=!u
s=!1
if(w)if(f5.gc3()===C.a5){if(f5.gi3()===f1.r)r=x===C.Z7||x===C.Z6||x===C.k_
else r=s
s=r}if(w&&!t&&!s)throw B.f(A.ah("Unsupported planar JPEG: photometric "+x.b+", "+f1.r+" samples"))
if(t){x=f1.as
x===$&&B.a()
q=x}else q=1
if(t){x=f1.at
x===$&&B.a()
p=x}else p=1
if(q===1||q===2||q===4)x=!(p===1||p===2||p===4)
else x=!0
if(x)throw B.f(A.ah("Invalid YCbCrSubSampling: "+q+" x "+p))
o=B.b([],y.a)
if(s){x=f5.a
n=J.c9(x.gY(x))}else n=null
m=s?f5.gi3():1
l=f1.d===C.k_
for(x=!s,w=n==null,k=0;k<f1.r;++k){r=k>0
j=r?q:1
i=r?p:1
h=D.e.bx(f1.b+j-1,j)
g=D.e.bx(f1.c+i-1,i)
f=D.e.bx(f1.cy+j-1,j)
e=D.e.bx(f1.db+i-1,i)
if(w)d=new Uint8Array(h*g)
else d=n
if(x)o.push(d)
a0=s?f5.a.ghE():h
a1=s?k:0
for(r=d.$flags|0,a2=k*v,a3=k===0,a4=0,a5=0;a4<f1.fx;++a4)for(a6=0;a6<f1.fr;++a6,++a5){a7=a2+a5
if(a7>=f2.length||a7>=f3.length)throw B.f(A.ah("Invalid planar JPEG tile: "+a7))
a8=f2[a7]
a9=f3[a7]
f4.d=a8
b0=f1.a2m(f4,a9)
if(b0==null)continue
b1=D.e.bx(a6*f1.cy,j)
b2=D.e.bx(a4*f1.db,i)
b3=b0.a
b4=b3==null
b5=b4?null:b3.a
if(b5==null)b5=0
b6=Math.min(b5,Math.min(f,h-b1))
b4=b4?null:b3.b
if(b4==null)b4=0
b7=Math.min(b4,Math.min(e,g-b2))
b8=J.c9(b3.gY(b3))
b9=b0.a.ghE()
c0=b0.gi3()
c1=l&&a3
for(b3=b1*m,c2=0;c2<b7;++c2){c3=c2*b9
c4=(b2+c2)*a0+b3+a1
for(c5=0;c5<b6;++c5,c3+=c0){c6=b8[c3]
if(c1)c6=255-c6
r&2&&B.c(d)
d[c4]=c6
c4+=m}}}}if(u){c7=o[0]
c8=o[1]
c2=o[2]
c9=o[3]
d0=B.b([0,0,0],y.t)
for(d1=0;d1<f1.c;++d1){c4=d1*f1.b
for(d2=0;d2<f1.b;++d2,++c4){A.b8p(c7[c4],c8[c4],c2[c4],c9[c4],d0)
x=d0[0]
w=d0[1]
r=d0[2]
a2=f5.a
if(a2!=null)a2.it(d2,d1,x,w,r)}}}else if(t){d3=o[0]
d4=o[1]
d5=o[2]
d6=D.e.bx(f1.b+q-1,q)
d7=A.bhh(f1.ax,f1.ay)
x=f5.a
d8=J.c9(x.gY(x))
d9=f5.a.ghE()
for(x=d7.b,w=d7.e,r=d7.c,a2=d7.f,b3=d7.a,b4=d7.d,b5=d7.r,e0=d8.$flags|0,e1=d7.x,e2=d7.y,e3=d7.w,d1=0;d1<f1.c;++d1){e4=D.e.bx(d1,p)*d6
e5=d1*f1.b
c4=d1*d9
for(d2=0;d2<f1.b;++d2,++e5,c4+=3){e6=e4+D.e.bx(d2,q)
e7=(d4[e6]-x)*w
e8=(d5[e6]-r)*a2
e9=(d3[e5]-b3)*b4
f0=D.e.aM(D.n.ao(e9+b5*e8),0,255)
e0&2&&B.c(d8)
d8[c4]=f0
d8[c4+1]=D.e.aM(D.n.ao(e9-e1*e7-e2*e8),0,255)
d8[c4+2]=D.e.aM(D.n.ao(e9+e3*e7),0,255)}}}},
aDY(d){var x,w,v,u,t,s,r,q,p,o=this
if(!o.CW){o.CW=!0
x=o.a.h(0,347)
if(x!=null){w=x.jR()
v=w==null?null:w.my()
if(v!=null)o.ch=A.bvq(v)}}u=o.ch
if(u==null)return d
w=d.length
t=w>=2
s=t&&d[0]===255&&d[1]===216?2:0
r=t&&d[w-2]===255&&d[w-1]===217
t=2+u.length
w=t+(w-s)
q=r?0:2
p=new Uint8Array(w+q)
p[0]=255
p[1]=216
D.D.dG(p,2,t,u)
D.D.ce(p,t,w,d,s)
if(!r){p[w]=255
p[w+1]=217}return p},
a9W(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.Q
if(d!==2&&d!==3)return
x=a0.a
w=D.e.D(e.f,3)
v=e.cy
u=e.r
t=v*u
s=t*w
r=d===3
q=r?1:w
p=u*q
d=a0.e
o=d?q-1:0
n=d?-1:1
if(r)m=new Uint8Array(s)
else m=null
for(d=J.bb(x),v=w-1,l=0;k=l+s,k<=d.gt(x);l=k){for(j=l+p;j<k;j+=q)for(i=j+o,h=0,g=0;g<q;++g,i+=n){h+=d.h(x,i)+d.h(x,i-p)
d.l(x,i,h&255)
h=D.e.D(h,8)}if(m!=null){D.D.ce(m,0,s,x,l)
for(g=0;g<w;++g){f=a0.e?g:v-g
for(u=g*t,j=0;j<t;++j)d.l(x,l+j*w+f,m[u+j])}}}},
av2(a8,a9,b0,b1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this,a6=null,a7=a5.fr
a7===$&&B.a()
u=b1*a7+b0
a8.d=a5.dx[u]
a7=a5.cy
t=b0*a7
s=b1*a5.db
x=a5.dy[u]
r=a5.Sw(s)
q=a5.r
p=a5.f
o=D.e.D(a7*q*p+7,3)
n=o*r
if(a5.ga5F())a7=p!==1||q!==1
else a7=!1
if(a7)throw B.f(A.ah("Fax compression needs 1 bit per pixel"))
w=a8
if(a5.ga5F()&&x>0){m=A.bI(a8,x,0)
if(m.d>=m.c)a7=new Uint8Array(0)
else a7=m.cE()
w=A.bF(a7,!1,a6,0)}v=null
a7=a5.e
if(a7===32773){v=A.bF(new Uint8Array(n),!1,a6,0)
a5.PI(A.bI(a8,x,0),n,v.a)}else if(a7===5){v=A.bF(new Uint8Array(n),!1,a6,0)
try{A.b5V().V2(A.bI(a8,x,0),v.a)}catch(l){}}else if(a7===2){a7=a5.cy
q=a5.db
v=A.bF(new Uint8Array(a7*q),!1,a6,0)
try{A.b74(a5.go,a5.cy,a5.db).aSH(v,w,0,a5.db)}catch(l){}}else if(a7===3){a7=a5.cy
q=a5.db
v=A.bF(new Uint8Array(a7*q),!1,a6,0)
try{A.b74(a5.go,a5.cy,a5.db).aSI(v,w,0,a5.db,a5.id)}catch(l){}}else if(a7===4){a7=a5.cy
q=a5.db
v=A.bF(new Uint8Array(a7*q),!1,a6,0)
try{A.b74(a5.go,a5.cy,a5.db).aSN(v,w,0,a5.db,a5.k1)}catch(l){}}else if(a7===8||a7===32946)v=A.bF(A.Sk(a8.ai4(0,0,x),n),!1,a6,0)
else if(a7===1)v=a8
else throw B.f(A.ah("Unsupported Compression Type: "+a7))
k=a5.f
j=D.e.bo(1,k)-1
i=Math.min(a5.r,a9.gi3())
h=Math.min(a5.cy,a9.gbD()-t)
g=Math.min(r,a9.gaz()-s)
for(a7=8-k,f=a6,e=0;e<g;++e){d=e*o
for(q=s+e,a0=0;a0<h;++a0){p=a9.a
f=p==null?a6:p.cu(t+a0,q,f)
if(f==null)f=new A.dp()
for(a1=0;a1<i;++a1){a2=(a0*a5.r+a1)*k
a3=d+D.e.D(a2,3)
p=v
if(a3>=p.c-p.d)return
p=v
a4=(D.e.iu(J.q(p.a,p.d+a3),a7-(a2&7))&j)>>>0
if(a5.z&&a1===0)a4=j-a4
p=a9.a
if((p==null?a6:p.gcA())!=null)f.scr(a4)
else f.l(0,a1,a4)}}}},
Sw(d){var x=this.cx,w=this.db
return x?w:Math.min(w,this.c-d)},
avd(c5,c6,c7,c8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=this,c4=c3.fr
c4===$&&B.a()
v=c8*c4+c7
c5.d=c3.dx[v]
x=A.bI(c5,c3.dy[v],0)
c4=c3.cy
u=c7*c4
t=c8*c3.db
s=c3.as
s===$&&B.a()
r=c3.at
r===$&&B.a()
q=D.e.bx(c4+s-1,s)
p=D.e.bx(c3.Sw(t)+r-1,r)
o=s*r+2
n=q*p*o
w=null
c4=c3.e
if(c4===1){c4=x
w=x.Ah(0,Math.min(n,c4.c-c4.d))}else if(c4===5){w=new Uint8Array(n)
try{A.b5V().V2(x,w)}catch(m){}}else if(c4===32773){w=new Uint8Array(n)
c3.PI(x,n,w)}else if(c4===32946||c4===8)w=A.Sk(x.cE(),n)
else throw B.f(A.ah("Unsupported Compression Type: "+c4))
l=A.bhh(c3.ax,c3.ay)
k=l.a
j=l.b
i=l.c
h=l.d
g=l.e
f=l.f
e=l.r
d=l.w
a0=l.x
a1=l.y
a2=J.bE(w)
for(a3=0,a4=0;a4<p;++a4)for(c4=t+a4*r,a5=0;a5<q;++a5,a3=a6){a6=a3+o
if(a6>a2)return
a7=(J.q(w,a6-2)-j)*g
a8=(J.q(w,a6-1)-i)*f
a9=e*a8
b0=a0*a7+a1*a8
b1=d*a7
for(b2=u+a5*s,b3=a3,b4=0;b4<r;++b4){b5=c4+b4
for(b6=0;b6<s;++b6,++b3){b7=b2+b6
if(b7>=c3.b||b5>=c3.c)continue
b8=(J.q(w,b3)-k)*h
b9=D.e.aM(D.n.ao(b8+a9),0,255)
c0=D.e.aM(D.n.ao(b8-b0),0,255)
c1=D.e.aM(D.n.ao(b8+b1),0,255)
c2=c6.a
if(c2!=null)c2.it(b7,b5,b9,c0,c1)}}}},
PI(d,e,f){var x,w,v,u,t,s,r,q,p=d.c-d.d,o=J.bb(f),n=Math.min(e,o.gt(f)),m=0,l=0
for(;;){if(!(l<n&&m<p))break
x=m+1
w=J.q(d.a,d.d+m)
v=$.iA()
v.$flags&2&&B.c(v)
v[0]=w
u=$.j8()[0]
if(u>=0){t=Math.min(u+1,Math.min(n-l,p-x))
for(m=x,s=0;s<t;++s,l=r,m=x){r=l+1
x=m+1
o.l(f,l,J.q(d.a,d.d+m))}}else if(u!==-128){if(x>=p)break
m=x+1
q=J.q(d.a,d.d+x)
t=Math.min(-u+1,n-l)
for(s=0;s<t;++s,l=r){r=l+1
o.l(f,l,q)}}else m=x}},
Cm(d,e){var x=this.a
if(!x.am(d))return e
x=x.h(0,d).jR()
x=x==null?null:x.A(0)
return x==null?0:x},
qs(d){return this.Cm(d,0)},
IE(d){var x,w=this.a
if(!w.am(d))return null
x=w.h(0,d)
w=x.jR()
w.toString
return B.YY(x.c,w.gpV(w),!0,y.p)}}
A.xp.prototype={
J(){return"TiffFormat."+this.b}}
A.b0A.prototype={}
A.h3.prototype={
J(){return"TiffPhotometricType."+this.b}}
A.li.prototype={
J(){return"TiffImageType."+this.b}}
A.LT.prototype={
gbD(){return this.a},
gaz(){return this.b}}
A.auk.prototype={
aqg(){var x,w,v
for(x=this.z,w=x.$flags|0,v=0;v<256;++v){w&2&&B.c(x)
x[v]=v}},
V2(d,e){var x,w,v,u,t,s,r,q=this
q.w=e
x=J.bE(e)
q.x=0
w=y.D.a(d.a)
q.f=w
v=d.c
q.r=v
u=q.c=d.d
q.b=v-u>=2&&w[u]===0&&(w[u+1]&1)!==0
q.a5t()
q.e=q.d=0
t=q.Qz()
w=q.y
s=0
for(;;){if(!(t!==257&&q.x<x))break
if(t===256){q.a5t()
t=q.Qz()
q.at=0
if(t===257)break
J.dc(q.w,q.x++,t)
s=t}else{if(t<q.as){q.a4d(t)
v=q.at
v===$&&B.a()
r=v-1
for(;r>=0;--r)J.dc(q.w,q.x++,w[r])
q.a0b(s,w[q.at-1])}else{q.a4d(s)
v=q.at
v===$&&B.a()
r=v-1
for(;r>=0;--r)J.dc(q.w,q.x++,w[r])
J.dc(q.w,q.x++,w[q.at-1])
q.a0b(s,w[q.at-1])}s=t}t=q.Qz()}},
a0b(d,e){var x,w,v=this,u=v.as
if(u>4095)return
x=v.z
x.$flags&2&&B.c(x)
x[u]=e
x=v.Q
x.$flags&2&&B.c(x)
x[u]=d
w=v.as=u+1
w=v.b?w:w+1
if(w===512)v.a=10
else if(w===1024)v.a=11
else if(w===2048)v.a=12},
a4d(d){var x,w,v,u,t,s,r=this
r.at=0
x=r.y
r.at=1
w=r.z
v=w[d]
x.$flags&2&&B.c(x)
x[0]=v
v=r.Q
u=v[d]
for(t=1;u!==4098;t=s){s=t+1
r.at=s
x[t]=w[u]
u=v[u]}},
Qz(){var x,w,v,u,t=this,s=t.c,r=t.r
r===$&&B.a()
if(s>=r)return 257
if(t.b){for(;x=t.e,w=t.a,x<w;s=u){if(s>=r)return 257
w=t.d
v=t.f
v===$&&B.a()
u=s+1
t.c=u
t.d=(w|D.e.bo(v[s],x))>>>0
t.e=x+8}s=t.d
r=C.H_[w-9]
t.d=D.e.fH(s,w)
t.e=x-w
return s&r}for(;x=t.e,w=t.a,x<w;s=u){if(s>=r)return 257
w=t.d
v=t.f
v===$&&B.a()
u=s+1
t.c=u
t.d=(w<<8>>>0)+v[s]>>>0
t.e=x+8}s=x-w
t.e=s
return D.e.dm(t.d,s)&C.H_[w-9]},
a5t(){var x=this
D.D.d1(x.z,258,x.as,0)
D.aw.d1(x.Q,258,x.as,4098)
x.a=9
x.as=258}}
A.aGX.prototype={
h3(d){return A.dk(new A.aH_(this,d))},
h8(d){return A.dk(new A.aGY(this,d))},
aN2(d){var x,w,v=this,u=v.a
if(u==null)return null
x=u.f[d]
u=v.d
A.hK(x.b,x.c,u,!1)
A.hK(x.cy,x.db,u,!1)
A.b8n(x.b,x.c,x.r,u)
A.b8n(x.cy,x.db,x.r,u)
v.a1r(B.b([x],y.O))
u=v.c
u===$&&B.a()
w=x.hN(u)
u=v.b
if(u!=null)w.e=u
return w},
kR(d,e){return A.dk(new A.aGZ(this,d,e))},
aN1(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=A.bF(d,!1,n,0)
o.c=m
m=o.a=o.a7c(m)
if(m==null)return n
m=m.f
x=m.length
if(x>1){w=new A.ny(o.d,"TIFF pages")
for(v=0;v<m.length;m.length===x||(0,B.o)(m),++v){u=m[v]
t=u.b
s=u.c
r=u.r
w.yC(0,t,s,r<=4?1:D.e.au(r+3,4))}o.a1r(o.a.f)}q=o.h8(0)
if(q==null)return n
q.e=A.apn(A.bF(d,!1,n,0))
q.w=C.AW
for(p=1;p<x;++p)q.jG(o.h8(p))
return q},
a1r(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this.d
if(l<=0)return
x=Math.min(l,281474976710656)
w=new A.ny(x*4,"TIFF tiles")
l=this.c
l===$&&B.a()
v=J.bE(l.a)
for(l=d.length,u=v+x,t=0,s=0;s<d.length;d.length===l||(0,B.o)(d),++s){r=d[s]
q=r.fr
q===$&&B.a()
p=r.cy
o=r.fx
o===$&&B.a()
n=r.db
m=r.r
m=m<=4?1:D.e.au(m+3,4)
w.yC(0,q*p,o*n,m)
t+=r.aQZ(v)
if(t>u)throw B.f(A.ah("TIFF tiles share too much data"))}},
a7d(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=B.b([],y.O),f=new A.LT(g),e=d.c
if(e-d.d<8)return h
v=d.Z()
if(v!==18761&&v!==19789)return h
if(v===19789)d.e=!0
else d.e=!1
u=d.Z()
f.d=u
if(u!==42)return h
t=d.U()
s=A.bI(d,h,0)
s.d=t
x=s
u=y.p
r=B.av(u)
q=y.cV
p=y.n
o=0
n=0
m=0
for(;;){if(!(t!==0&&t<e&&g.length<1024&&r.H(0,t)))break
w=null
try{l=new A.a4x(B.u(u,q),C.xs,C.Z1,C.Z5,B.b([0,255,128,255,128,255],p),B.b([0.299,0.587,0.114],p))
l.aqz(x)
w=l
k=w
if(!(k.b!==0&&k.c!==0))break}catch(j){break}g.push(w)
if(g.length===1){k=g[0]
f.a=k.b
f.b=k.c}if(a0)break
o+=w.gb0U()
n+=w.gb0e()
m+=w.p4
i=J.bE(d.a)
if(o>i+4194304||n>i||m>i)throw B.f(A.ah("TIFF pages share too much tag data"))
t=x.U()
if(t!==0)x.d=t}return g.length!==0?f:h},
a7c(d){return this.a7d(d,!1)}}
A.aHG.prototype={
vy(){var x,w=this.a,v=w.nw()
if((v&1)!==0)return!1
if((v>>>1&7)>3)return!1
if((v>>>4&1)===0)return!1
this.f.d=v>>>5
if(w.nw()!==2752925)return!1
x=this.b
x.a=w.Z()&16383
x.b=w.Z()&16383
return!0},
qE(){var x,w,v,u,t=this,s=null
if(!t.ay0())return s
x=t.b
w=x.a
t.d=A.dX(s,s,C.a5,0,C.bl,x.b,s,0,4,s,C.a5,w,!1)
t.aDp()
if(!t.aHg())return s
w=x.w
if(w.length!==0){v=A.bF(new B.b2(w),!1,s,0)
w=t.d
w.toString
w.e=A.apn(v)}u=x.r
if(u!=null)t.d.c=new A.oG("ICC_PROFILE",C.j_,u)
return t.d},
ay0(){var x,w,v,u,t=this
if(!t.vy())return!1
t.fr=A.bwk()
for(x=t.dy,w=0;w<4;++w){v=new Int32Array(2)
u=new Int32Array(2)
x[w]=new A.a4S(v,u,new Int32Array(2))}x=t.b
v=t.r.b=x.b
t.y=t.Q=0
x=x.a
t.z=x
t.as=v
t.at=x+15>>>4
t.ax=v+15>>>4
t.k1=0
v=t.a
x=t.f
u=x.d
u===$&&B.a()
u=A.bfL(v.hu(u))
t.c=u
v.d+=x.d
u.eb(1)
t.c.eb(1)
t.aHo(t.x,t.fr)
t.aHf()
if(!t.aHk(v))return!1
t.aHm()
t.c.eb(1)
t.aHl()
return!0},
aHo(d,e){var x,w,v,u=this,t=u.c
t===$&&B.a()
t=t.eb(1)!==0
d.a=t
if(t){d.b=u.c.eb(1)!==0
if(u.c.eb(1)!==0){d.c=u.c.eb(1)!==0
for(t=d.d,x=0;x<4;++x){if(u.c.eb(1)!==0){w=u.c
v=w.eb(7)
w=w.eb(1)===1?-v:v}else w=0
t.$flags&2&&B.c(t)
t[x]=w}for(t=d.e,x=0;x<4;++x){if(u.c.eb(1)!==0){w=u.c
v=w.eb(6)
w=w.eb(1)===1?-v:v}else w=0
t.$flags&2&&B.c(t)
t[x]=w}}if(d.b)for(x=0;x<3;++x){t=e.a
w=u.c.eb(1)!==0?u.c.eb(8):255
t.$flags&2&&B.c(t)
t[x]=w}}else d.b=!1
return!0},
aHf(){var x,w,v,u=this,t=u.w,s=u.c
s===$&&B.a()
t.a=s.eb(1)!==0
t.b=u.c.eb(6)
t.c=u.c.eb(3)
s=u.c.eb(1)!==0
t.d=s
if(s)if(u.c.eb(1)!==0){for(s=t.e,x=0;x<4;++x)if(u.c.eb(1)!==0){w=u.c
v=w.eb(6)
w=w.eb(1)===1?-v:v
s.$flags&2&&B.c(s)
s[x]=w}for(s=t.f,x=0;x<4;++x)if(u.c.eb(1)!==0){w=u.c
v=w.eb(6)
w=w.eb(1)===1?-v:v
s.$flags&2&&B.c(s)
s[x]=w}}if(t.b===0)s=0
else s=t.a?1:2
u.aS=s
return!0},
aHk(d){var x,w,v,u,t,s,r,q=d.c-d.d,p=this.c
p===$&&B.a()
p=D.e.bi(1,p.eb(2))
this.cy=p
x=p-1
w=x*3
if(q<w)return!1
for(p=this.db,v=0,u=0;u<x;++u,w=s){t=d.Gq(3,v)
s=w+((J.q(t.a,t.d)|J.q(t.a,t.d+1)<<8|J.q(t.a,t.d+2)<<16)>>>0)
if(s>q)s=q
r=new A.Mb(d.xm(s-w,w))
r.b=254
r.c=0
r.d=-8
p[u]=r
v+=3}p[x]=A.bfL(d.xm(q-w,d.d-d.b+w))
return w<q},
aHm(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=i.c
h===$&&B.a()
x=h.eb(7)
w=i.c.eb(1)!==0?i.c.AH(4):0
v=i.c.eb(1)!==0?i.c.AH(4):0
u=i.c.eb(1)!==0?i.c.AH(4):0
t=i.c.eb(1)!==0?i.c.AH(4):0
s=i.c.eb(1)!==0?i.c.AH(4):0
r=i.x
for(h=i.dy,q=r.a,p=!r.c,o=r.d,n=0;n<4;++n){if(q){m=o[n]
if(p)m+=x}else{if(n>0){h[n]=h[0]
continue}m=x}l=h[n]
k=l.a
j=m+w
if(j<0)j=0
else if(j>127)j=127
j=C.vn[j]
k.$flags&2&&B.c(k)
k[0]=j
if(m<0)j=0
else j=m>127?127:m
k[1]=C.vp[j]
j=l.b
k=m+v
if(k<0)k=0
else if(k>127)k=127
k=C.vn[k]
j.$flags&2&&B.c(j)
j[0]=k*2
k=m+u
if(k<0)k=0
else if(k>127)k=127
j[1]=C.vp[k]*101581>>>16
if(j[1]<8)j[1]=8
k=l.c
j=m+t
if(j<0)j=0
else if(j>117)j=117
j=C.vn[j]
k.$flags&2&&B.c(k)
k[0]=j
j=m+s
if(j<0)j=0
else if(j>127)j=127
k[1]=C.vp[j]}},
aHl(){var x,w,v,u,t,s,r=this,q=r.fr
for(x=0;x<4;++x)for(w=0;w<8;++w)for(v=0;v<3;++v)for(u=0;u<11;++u){t=r.c
t===$&&B.a()
s=t.fo(C.b6H[x][w][v][u])!==0?r.c.eb(8):C.aFQ[x][w][v][u]
t=q.b[x][w].a[v]
t.$flags&2&&B.c(t)
t[u]=s}t=r.c
t===$&&B.a()
t=t.eb(1)!==0
r.fx=t
if(t)r.fy=r.c.eb(8)},
aIs(){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.aS
k.toString
if(k>0){x=l.w
for(k=x.e,w=x.f,v=l.x,u=v.e,t=0;t<4;++t){if(v.a){s=u[t]
if(!v.c){r=x.b
r.toString
s+=r}}else s=x.b
for(q=0;q<=1;++q){r=l.u
r===$&&B.a()
p=r[t][q]
r=x.d
r===$&&B.a()
if(r){s.toString
o=s+k[0]
if(q!==0)o+=w[0]}else o=s
o.toString
if(o<0)o=0
else if(o>63)o=63
if(o>0){r=x.c
r===$&&B.a()
if(r>0){n=r>4?D.e.D(o,2):D.e.D(o,1)
m=9-r
if(n>m)n=m}else n=o
if(n<1)n=1
p.b=n
p.a=2*o+n
if(o>=40)r=2
else r=o>=15?1:0
p.d=r}else p.a=0
p.c=q!==0}}}},
aDp(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.b,h=i.at
if(h!=null)k.ab=h
x=J.hV(4,y.e6)
for(h=y.c1,w=0;w<4;++w)x[w]=B.b([new A.ti(),new A.ti()],h)
k.u=x
h=k.at
h.toString
x=J.hV(h,y.dE)
for(v=0;v<h;++v){u=new Uint8Array(16)
t=new Uint8Array(8)
x[v]=new A.a4T(u,t,new Uint8Array(8))}k.k2=x
k.ok=new Uint8Array(832)
h=k.at
h.toString
k.go=new Uint8Array(4*h)
u=k.p4=16*h
h=8*h
k.R8=h
t=k.aS
t.toString
s=C.uE[t]
r=s*u
q=(s/2|0)*h
k.p1=A.bF(new Uint8Array(16*u+r),!1,j,r)
h=k.R8
h.toString
k.p2=A.bF(new Uint8Array(8*h+q),!1,j,q)
h=k.R8
h.toString
k.p3=A.bF(new Uint8Array(8*h+q),!1,j,q)
h=i.a
k.RG=A.bF(new Uint8Array(h),!1,j,0)
p=i.a+1>>>1
k.rx=A.bF(new Uint8Array(p),!1,j,0)
k.ry=A.bF(new Uint8Array(p),!1,j,0)
i=k.aS
i.toString
o=C.uE[i]
if(i===2)k.ch=k.ay=0
else{i=D.e.au(k.y-o,16)
k.ay=i
h=D.e.au(k.Q-o,16)
k.ch=h
if(i<0)k.ay=0
if(h<0)k.ch=0}i=D.e.au(k.as+15+o,16)
k.cx=i
h=D.e.au(k.z+15+o,16)
k.CW=h
u=k.at
u.toString
if(h>u)k.CW=u
h=k.ax
h.toString
if(i>h)k.cx=h
n=u+1
x=J.hV(n,y.ai)
for(v=0;v<n;++v)x[v]=new A.a4Q()
k.k3=x
i=k.at
i.toString
x=J.hV(i,y.cP)
for(v=0;v<i;++v){h=new Int16Array(384)
x[v]=new A.a4R(h,new Uint8Array(16))}k.bk=x
i=k.at
i.toString
x=J.hV(i,y.fD)
for(v=0;v<i;++v)x[v]=new A.ti()
k.k4=x
k.aIs()
i=$.b9x()
h=$.b9y()
u=$.b9z()
t=$.b9A()
m=$.b3Y()
l=new Int32Array(16)
A.bvL()
k.e=new A.aHI(i,h,u,t,m,l)
return!0},
aHg(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this
k.y2=0
x=k.id
w=k.x
v=k.db
u=0
for(;;){t=k.cx
t.toString
if(!(u<t))break
t=k.cy
t===$&&B.a()
s=v[(u&t-1)>>>0]
for(;;){u=k.y1
t=k.at
t.toString
if(!(u<t))break
t=k.k3
t===$&&B.a()
r=t[0]
q=t[1+u]
t=k.bk
t===$&&B.a()
p=t[u]
if(w.b){u=k.c
u===$&&B.a()
u=u.fo(k.fr.a[0])
t=k.c
o=k.fr
k.k1=u===0?t.fo(o.a[1]):2+t.fo(o.a[2])}u=k.fx
u===$&&B.a()
if(u){u=k.c
u===$&&B.a()
t=k.fy
t===$&&B.a()
n=u.fo(t)!==0}else n=!1
k.aHj()
if(!n)n=k.aHn(q,s)
else{r.a=q.a=0
u=p.b
u===$&&B.a()
if(!u)r.b=q.b=0
p.f=p.e=0}u=k.aS
u.toString
if(u>0){u=k.u
u===$&&B.a()
t=k.k1
t===$&&B.a()
t=u[t]
u=p.b
u===$&&B.a()
m=t[u?1:0]
t=k.k4
t===$&&B.a()
t=t[k.y1]
t.a=m.a
t.b=m.b
t.d=m.d
t.c=m.c||!n}++k.y1}u=k.k3
u===$&&B.a()
u=u[0]
u.b=u.a=0
D.D.d1(x,0,4,0)
k.y1=0
k.aJl()
u=k.aS
u.toString
l=!1
if(u>0){u=k.y2
t=k.ch
t===$&&B.a()
if(u>=t){t=k.cx
t.toString
t=u<=t
l=t}}if(!k.axa(l))return!1
u=++k.y2}return!0},
aJl(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=null,a9=a7.y2,b0=a7.ok
b0===$&&B.a()
x=A.bF(b0,!1,a8,40)
w=A.bF(b0,!1,a8,584)
v=A.bF(b0,!1,a8,600)
u=a7.p1
u===$&&B.a()
t=y.D
s=t.a(u.a)
u=a7.p2
u===$&&B.a()
r=t.a(u.a)
u=a7.p3
u===$&&B.a()
q=t.a(u.a)
u=a7.p4
u.toString
t=a7.R8
t.toString
p=a9>0
o=b0.$flags|0
n=0
for(;;){m=a7.at
m.toString
if(!(n<m))break
m=a7.bk
m===$&&B.a()
l=m[n]
if(n>0){for(k=-1;k<16;++k){m=40+k*32
A.iX(b0,m-4,b0,m+12,4)}for(k=-1;k<8;++k){m=k*32
j=584+m
A.iX(b0,j-4,b0,j+4,4)
m=600+m
A.iX(b0,m-4,b0,m+4,4)}}else{for(k=0;k<16;++k){o&2&&B.c(b0)
b0[40+k*32-1]=129}for(k=0;k<8;++k){m=k*32
o&2&&B.c(b0)
b0[584+m-1]=129
b0[600+m-1]=129}if(p){o&2&&B.c(b0)
b0[567]=129
b0[551]=129
b0[7]=129}}m=a7.k2
m===$&&B.a()
i=m[n]
h=l.a
g=l.e
if(p){A.iX(b0,8,i.a,0,16)
A.iX(b0,552,i.b,0,8)
A.iX(b0,568,i.c,0,8)}else if(n===0){D.D.d1(b0,7,28,127)
D.D.d1(b0,551,560,127)
D.D.d1(b0,567,576,127)}m=l.b
m===$&&B.a()
if(m){if(p){m=a7.at
m.toString
if(n>=m-1)D.D.d1(b0,24,28,i.a[15])
else A.iX(b0,24,a7.k2[n+1].a,0,4)}A.iX(b0,152,b0,24,4)
A.iX(b0,280,b0,24,4)
A.iX(b0,408,b0,24,4)
for(m=l.c,f=0;f<16;++f,g=g<<2>>>0){e=A.bI(x,a8,C.MM[f])
C.b1K[m[f]].$1(e)
g.toString
j=f*16
a7.a2K(g,new A.fG(h,j,Math.min(384,384),j,!1),e)}}else{m=A.bfN(n,a9,l.c[0])
m.toString
C.b8z[m].$1(x)
if(g!==0)for(f=0;f<16;++f,g=g<<2>>>0){e=A.bI(x,a8,C.MM[f])
g.toString
m=f*16
a7.a2K(g,new A.fG(h,m,Math.min(384,384),m,!1),e)}}m=l.f
m===$&&B.a()
j=A.bfN(n,a9,l.d)
j.toString
C.IS[j].$1(w)
C.IS[j].$1(v)
j=Math.min(384,384)
d=new A.fG(h,256,j,256,!1)
if((m&255)!==0){a0=a7.e
if((m&170)!==0){a0===$&&B.a()
a0.pX(d,w)
a0.pX(A.bI(d,a8,16),A.bI(w,a8,4))
a1=A.bI(d,a8,32)
a2=A.bI(w,a8,128)
a0.pX(a1,a2)
a0.pX(A.bI(a1,a8,16),A.bI(a2,a8,4))}else{a0===$&&B.a()
a0.aic(d,w)}}a3=new A.fG(h,320,j,320,!1)
m=m>>>8
if((m&255)!==0){j=a7.e
if((m&170)!==0){j===$&&B.a()
j.pX(a3,v)
j.pX(A.bI(a3,a8,16),A.bI(v,a8,4))
m=A.bI(a3,a8,32)
a0=A.bI(v,a8,128)
j.pX(m,a0)
j.pX(A.bI(m,a8,16),A.bI(a0,a8,4))}else{j===$&&B.a()
j.aic(a3,v)}}m=a7.ax
m.toString
if(a9<m-1){A.iX(i.a,0,b0,520,16)
A.iX(i.b,0,b0,808,8)
A.iX(i.c,0,b0,824,8)}a4=a7.p1.d+n*16
m=n*8
a5=a7.p2.d+m
a6=a7.p3.d+m
for(k=0;k<16;++k)A.iX(s,a4+k*u,b0,40+k*32,16)
for(k=0;k<8;++k){m=k*t
j=k*32
A.iX(r,a5+m,b0,584+j,8)
A.iX(q,a6+m,b0,600+j,8)}++n}},
a2K(d,e,f){var x,w,v,u,t,s
switch(d>>>30){case 3:x=this.e
x===$&&B.a()
x.b0z(e,f,!1)
break
case 2:this.e===$&&B.a()
w=J.q(e.a,e.d)+4
v=A.aHK(J.q(e.a,e.d+4),35468)
u=A.aHK(J.q(e.a,e.d+4),85627)
t=A.aHK(J.q(e.a,e.d+1),35468)
s=A.aHK(J.q(e.a,e.d+1),85627)
A.aHM(f,0,w+u,s,t)
A.aHM(f,1,w+v,s,t)
A.aHM(f,2,w-v,s,t)
A.aHM(f,3,w-u,s,t)
break
case 1:x=this.e
x===$&&B.a()
x.Fr(e,f)
break
default:break}},
avS(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=j.p4
i.toString
x=j.k4
x===$&&B.a()
w=x[d]
x=j.p1
x===$&&B.a()
v=y.D
u=v.a(x.a)
t=x.d+d*16
s=w.a
if(s===0)return
if(j.aS===1){if(d>0){x=j.e
x===$&&B.a()
x.ZD(u,t,i,s+4)}if(w.c){x=j.e
x===$&&B.a()
x.akQ(u,t,i,s)}if(e>0){x=j.e
x===$&&B.a()
x.ZE(u,t,i,s+4)}if(w.c){x=j.e
x===$&&B.a()
x.akR(u,t,i,s)}}else{r=w.b
x=j.R8
x.toString
q=j.p2
q===$&&B.a()
p=v.a(q.a)
o=d*8
n=q.d+o
q=j.p3
q===$&&B.a()
m=v.a(q.a)
l=q.d+o
k=w.d
if(d>0){v=j.e
v===$&&B.a()
q=s+4
v.xO(u,t,1,i,16,q,r,k)
v.xO(p,n,1,x,8,q,r,k)
v.xO(m,l,1,x,8,q,r,k)}if(w.c){v=j.e
v===$&&B.a()
v.aUG(u,t,i,s,r,k)
v.xN(p,n+4,1,x,8,s,r,k)
v.xN(m,l+4,1,x,8,s,r,k)}if(e>0){v=j.e
v===$&&B.a()
q=s+4
v.xO(u,t,i,1,16,q,r,k)
v.xO(p,n,x,1,8,q,r,k)
v.xO(m,l,x,1,8,q,r,k)}if(w.c){v=j.e
v===$&&B.a()
v.b0Q(u,t,i,s,r,k)
i=4*x
v.xN(p,n+i,x,1,8,s,r,k)
v.xN(m,l+i,x,1,8,s,r,k)}}},
awX(){var x,w=this,v=w.ay
v===$&&B.a()
x=v
for(;;){v=w.CW
v.toString
if(!(x<v))break
w.avS(x,w.y2);++x}},
axa(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.aS
d.toString
x=C.uE[d]
d=f.p4
d.toString
w=x*d
d=f.R8
d.toString
v=(x/2|0)*d
d=f.p1
d===$&&B.a()
u=-w
t=A.bI(d,e,u)
d=f.p2
d===$&&B.a()
s=-v
r=A.bI(d,e,s)
d=f.p3
d===$&&B.a()
q=A.bI(d,e,s)
p=f.y2
d=f.cx
d.toString
o=p*16
n=(p+1)*16
if(a0)f.awX()
if(p!==0){o-=x
f.to=A.bI(t,e,0)
f.x1=A.bI(r,e,0)
f.x2=A.bI(q,e,0)}else{f.to=A.bI(f.p1,e,0)
f.x1=A.bI(f.p2,e,0)
f.x2=A.bI(f.p3,e,0)}d=p<d-1
if(d)n-=x
m=f.as
if(n>m)n=m
f.xr=null
if(f.ab!=null&&o<n){l=f.xr=f.avf(o,n-o)
if(l==null)return!1}else l=e
k=f.Q
if(o<k){j=k-o
i=f.to
i===$&&B.a()
h=i.d
g=f.p4
g.toString
i.d=h+g*j
g=f.x1
g===$&&B.a()
h=g.d
i=f.R8
i.toString
i*=D.e.D(j,1)
g.d=h+i
h=f.x2
h===$&&B.a()
h.d+=i
if(l!=null)l.d=l.d+f.b.a*j
o=k}if(o<n){i=f.to
i===$&&B.a()
h=i.d
g=f.y
i.d=h+g
h=f.x1
h===$&&B.a()
i=g>>>1
h.d=h.d+i
h=f.x2
h===$&&B.a()
h.d+=i
if(l!=null)l.d+=g
f.aID(o-k,f.z-g,n-o)}if(d){d=f.p1
l=f.p4
l.toString
d.zP(u,w,t,16*l)
l=f.p2
u=f.R8
u.toString
l.zP(s,v,r,8*u)
u=f.p3
l=f.R8
l.toString
u.zP(s,v,q,8*l)}return!0},
aID(d,e,f){if(e<=0||f<=0)return!1
this.awi(d,e,f)
this.awh(d,e,f)
return!0},
Ph(d){var x
if((d&-4194304)>>>0===0)x=D.e.D(d,14)
else x=d<0?0:255
return x},
td(d,e,f,g,h){var x=19077*d,w=this.Ph(x+26149*f+-3644112)
g.$flags&2&&B.c(g)
g[h]=w
g[h+1]=this.Ph(x-6419*e-13320*f+2229552)
g[h+2]=this.Ph(x+33050*e+-4527440)
g[h+3]=255},
Jl(b4,b5,b6,b7,b8,b9,c0,c1,c2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=y.D,d=e.a(b4.a),a0=b4.d,a1=e.a(b6.a),a2=b6.d,a3=e.a(b7.a),a4=b7.d,a5=e.a(b8.a),a6=b8.d,a7=e.a(b9.a),a8=b9.d,a9=e.a(c0.a),b0=c0.d,b1=b5==null,b2=b1?f:e.a(b5.a),b3=b1?f:b5.d
if(b3==null)b3=0
b1=c1==null
x=b1?f:e.a(c1.a)
w=b1?f:c1.d
if(w==null)w=0
e=c2-1
v=D.e.D(e,1)
u=(a1[a2]|a3[a4]<<16)>>>0
t=(a5[a6]|a7[a8]<<16)>>>0
s=3*u+t+131074>>>2
g.td(d[a0],s&255,s>>>16,a9,b0)
b1=b2!=null
if(b1){s=3*t+u+131074>>>2
r=b2[b3]
x.toString
g.td(r,s&255,s>>>16,x,w)}for(q=1;q<=v;++q,t=o,u=p){p=(a1[a2+q]|a3[a4+q]<<16)>>>0
o=(a5[a6+q]|a7[a8+q]<<16)>>>0
n=u+p+t+o+524296
m=n+2*(p+t)>>>3
l=n+2*(u+o)>>>3
s=m+u>>>1
k=l+p>>>1
r=2*q
j=a0+r
i=(r-1)*4
g.td(d[j-1],s&255,s>>>16,a9,b0+i)
h=r*4
g.td(d[j],k&255,k>>>16,a9,b0+h)
if(b1){s=l+t>>>1
k=m+o>>>1
r=b3+r
j=b2[r-1]
x.toString
g.td(j,s&255,s>>>16,x,w+i)
g.td(b2[r],k&255,k>>>16,x,w+h)}}if((c2&1)===0){s=3*u+t+131074>>>2
e*=4
g.td(d[a0+c2-1],s&255,s>>>16,a9,b0+e)
if(b1){s=3*t+u+131074>>>2
b1=b2[b3+c2-1]
x.toString
g.td(b1,s&255,s>>>16,x,w+e)}}},
awh(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=m.xr
if(l==null)return
x=y.D.a(l.a)
w=l.d
if(d===0){v=f-1
u=d}else{u=d-1
w-=m.b.a
v=f}l=m.Q
t=m.as
if(l+d+f===t)v=t-l-u
s=m.d.cE()
r=m.d.gbD()*4
for(l=m.b.a,t=s.$flags|0,q=0;q<v;++q){p=(q+u)*r+3
for(o=0;o<e;++o,p+=4){n=x[w+o]
t&2&&B.c(s)
s[p]=n}w+=l}},
awi(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.b,i=A.bF(J.cH(l.d.gY(0),0,null),!1,k,d*j.a*4),h=l.to
h===$&&B.a()
x=A.bI(h,k,0)
h=l.x1
h===$&&B.a()
w=A.bI(h,k,0)
h=l.x2
h===$&&B.a()
v=A.bI(h,k,0)
u=d+f
t=D.e.D(e+1,1)
s=j.a*4
j=l.rx
j===$&&B.a()
r=A.bI(j,k,0)
j=l.ry
j===$&&B.a()
q=A.bI(j,k,0)
if(d===0){l.Jl(x,k,w,v,w,v,i,k,e)
p=f}else{j=l.RG
j===$&&B.a()
l.Jl(j,x,r,q,w,v,A.bI(i,k,-s),i,e)
p=f+1}r.a=w.a
q.a=v.a
for(j=2*s,h=-s,o=d;o+=2,o<u;){r.d=w.d
q.d=v.d
n=w.d
m=l.R8
m.toString
w.d=n+m
v.d+=m
i.d+=j
m=x.d
n=l.p4
n.toString
x.d=m+2*n
l.Jl(A.bI(x,k,-n),x,r,q,w,v,A.bI(i,k,h),i,e)}j=x.d
h=l.p4
h.toString
x.d=j+h
if(l.Q+u<l.as){j=l.RG
j===$&&B.a()
j.M1(0,e,x)
l.rx.M1(0,t,w)
l.ry.M1(0,t,v);--p}else if((u&1)===0)l.Jl(x,k,w,v,w,v,A.bI(i,k,s),k,e)
return p},
avf(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=o.b,m=n.a,l=n.b
if(d<0||e<=0||d+e>l)return null
if(d===0){n=m*l
o.ak=new Uint8Array(n)
x=o.ab
w=new A.aIa(x,m,l)
v=x.bh()
u=w.d=v&3
w.e=D.e.D(v,2)&3
w.f=D.e.D(v,4)&3
w.r=D.e.D(v,6)&3
if(w.gds())if(u===0){if(x.c-x.d<n)w.r=1}else if(u===1){t=new A.CD(C.r6,B.b([],y.J))
t.a=m
t.b=l
n=B.b([],y.F)
u=B.b([],y.H)
s=new Uint32Array(2)
r=new A.a4O(x,s)
s=r.e=J.cH(D.aw.gY(s),0,null)
q=x.bh()
s.$flags&2&&B.c(s)
s[0]=q
q=x.bh()
s.$flags&2&&B.c(s)
s[1]=q
q=x.bh()
s.$flags&2&&B.c(s)
s[2]=q
q=x.bh()
s.$flags&2&&B.c(s)
s[3]=q
q=x.bh()
s.$flags&2&&B.c(s)
s[4]=q
q=x.bh()
s.$flags&2&&B.c(s)
s[5]=q
q=x.bh()
s.$flags&2&&B.c(s)
s[6]=q
x=x.bh()
s.$flags&2&&B.c(s)
s[7]=x
r.b=!1
u=new A.Yu(r,t,n,u)
u.dy=m
u.fr=l
w.x=u
u.Bq(m,l,!0)
n=w.x
x=n.ch
if(x.length===1&&x[0].a===C.ZT&&n.aDK()){w.y=!0
n=w.x
x=n.c
p=x.a*x.b
n.db=0
x=D.e.R(p,4)
x=new Uint8Array(p+(4-x))
n.cy=x
n.cx=J.j9(D.D.gY(x),0,null)}else{w.y=!1
w.x.a0l(m)}}else w.r=1
o.a_=w}n=o.a_
if(n!=null)if(!n.w){x=o.ak
x===$&&B.a()
if(!n.Dy(d,e,x))return null}n=o.ak
n===$&&B.a()
return A.bF(n,!1,null,d*m)},
aHn(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=a1.fr.b,a3=a1.k1
a3===$&&B.a()
x=a1.dy[a3]
a3=a1.bk
a3===$&&B.a()
w=a3[a1.y1]
v=A.bF(w.a,!1,null,0)
a3=a1.k3
a3===$&&B.a()
u=a3[0]
v.aXH(0,v.c-v.d,0)
a3=w.b
a3===$&&B.a()
if(!a3){t=A.bF(new Int16Array(16),!1,null,0)
a3=a4.b
s=u.b
r=a1.Qv(a5,a2[1],a3+s,x.b,0,t)
a4.b=u.b=r>0?1:0
if(r>1)a1.aNh(t,v)
else{q=D.e.D(J.q(t.a,t.d)+3,3)
for(p=0;p<256;p+=16)J.dc(v.a,v.d+p,q)}o=a2[0]
n=1}else{o=a2[3]
n=0}m=a4.a&15
l=u.a&15
for(k=0,j=0;j<4;++j){i=l&1
for(h=0,g=0;g<4;++g){r=a1.Qv(a5,o,i+(m&1),x.a,n,v)
i=r>n?1:0
m=m>>>1|i<<7
a3=J.q(v.a,v.d)!==0?1:0
if(r>3)a3=3
else if(r>1)a3=2
h=h<<2|a3
v.d+=16}m=m>>>4
l=l>>>1|i<<7
k=(k<<8|h)>>>0}f=l>>>4
for(e=m,d=0,a0=0;a0<4;a0+=2){a3=4+a0
m=D.e.fH(a4.a,a3)
l=D.e.fH(u.a,a3)
for(h=0,j=0;j<2;++j){i=l&1
for(g=0;g<2;++g){r=a1.Qv(a5,a2[2],i+(m&1),x.c,0,v)
i=r>0?1:0
m=m>>>1|i<<3
a3=J.q(v.a,v.d)!==0?1:0
if(r>3)a3=3
else if(r>1)a3=2
h=(h<<2|a3)>>>0
v.d+=16}m=m>>>2
l=l>>>1|i<<5}d=(d|D.e.bi(h,4*a0))>>>0
e=(e|D.e.bi(m<<4>>>0,a0))>>>0
f=(f|D.e.bi(l&240,a0))>>>0}a4.a=e
u.a=f
w.e=k
w.f=d
if((d&43690)===0)x.toString
return(k|d)>>>0===0},
aNh(d,e){var x,w,v,u,t,s,r,q,p,o,n=new Int32Array(16)
for(x=0;x<4;++x){w=12+x
v=J.q(d.a,d.d+x)+J.q(d.a,d.d+w)
u=4+x
t=8+x
s=J.q(d.a,d.d+u)+J.q(d.a,d.d+t)
r=J.q(d.a,d.d+u)-J.q(d.a,d.d+t)
q=J.q(d.a,d.d+x)-J.q(d.a,d.d+w)
n[x]=v+s
n[t]=v-s
n[u]=q+r
n[w]=q-r}for(p=0,x=0;x<4;++x){w=x*4
o=n[w]+3
u=n[3+w]
v=o+u
t=n[1+w]
w=n[2+w]
s=t+w
r=t-w
q=o-u
u=D.e.D(v+s,3)
J.dc(e.a,e.d+p,u)
u=D.e.D(q+r,3)
J.dc(e.a,e.d+(p+16),u)
u=D.e.D(v-s,3)
J.dc(e.a,e.d+(p+32),u)
u=D.e.D(q-r,3)
J.dc(e.a,e.d+(p+48),u)
p+=64}},
ay3(d,e){var x,w,v,u,t,s
if(d.fo(e[3])===0)x=d.fo(e[4])===0?2:3+d.fo(e[5])
else if(d.fo(e[6])===0)x=d.fo(e[7])===0?5+d.fo(159):7+2*d.fo(165)+d.fo(145)
else{w=d.fo(e[8])
v=2*w+d.fo(e[9+w])
u=C.aRy[v]
t=u.length
for(x=0,s=0;s<t;++s)x+=x+d.fo(u[s])
x+=3+D.e.bi(8,v)}return x},
Qv(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p=e[h].a[f]
for(;h<16;h=x){if(d.fo(p[0])===0)return h
while(d.fo(p[1])===0){++h
p=e[C.LA[h]].a[0]
if(h===16)return 16}x=h+1
w=e[C.LA[x]].a
if(d.fo(p[2])===0){p=w[1]
v=1}else{v=this.ay3(d,p)
p=w[2]}u=C.b0c[h]
t=d.b
t===$&&B.a()
s=d.a0K(D.e.D(t,1))
t=d.b
r=C.KP[t]
d.b=C.KL[t]
t=d.d
t===$&&B.a()
d.d=t-r
t=s!==0?-v:v
q=g[h>0?1:0]
J.dc(i.a,i.d+u,t*q)}return 16},
aHj(){var x,w,v,u,t,s,r,q,p,o=this,n=o.y1,m=4*n,l=o.go,k=o.id,j=o.bk
j===$&&B.a()
x=j[n]
n=o.c
n===$&&B.a()
n=n.fo(145)===0
x.b=n
if(!n){if(o.c.fo(156)!==0)w=o.c.fo(128)!==0?1:3
else w=o.c.fo(163)!==0?2:0
n=x.c
n.$flags&2&&B.c(n)
n[0]=w
l.toString
D.D.d1(l,m,m+4,w)
D.D.d1(k,0,4,w)}else{v=x.c
for(n=k.$flags|0,u=0,t=0;t<4;++t,u=p){w=k[t]
for(s=0;s<4;++s){j=m+s
r=C.b0s[l[j]][w]
q=C.JC[o.c.fo(r[0])]
while(q>0)q=C.JC[2*q+o.c.fo(r[q])]
w=-q
l.$flags&2&&B.c(l)
l[j]=w}p=u+4
l.toString
D.D.ce(v,u,p,l,m)
n&2&&B.c(k)
k[t]=w}}if(o.c.fo(142)===0)n=0
else if(o.c.fo(114)===0)n=2
else n=o.c.fo(183)!==0?1:3
x.d=n}}
A.Mb.prototype={
eb(d){var x,w
for(x=0;w=d-1,d>0;d=w)x=(x|D.e.bo(this.fo(128),w))>>>0
return x},
AH(d){var x=this.eb(d)
return this.eb(1)===1?-x:x},
fo(d){var x,w=this,v=w.b
v===$&&B.a()
x=w.a0K(D.e.D(v*d,8))
if(w.b<=126)w.aLv()
return x},
a0K(d){var x,w,v,u,t,s=this,r=s.d
r===$&&B.a()
if(r<0){x=s.a
w=x.c
v=x.d
if(w-v>=1){u=x.bh()
r=s.c
r===$&&B.a()
s.c=(u|r<<8)>>>0
r=s.d+8
s.d=r
t=r}else{if(v<w){r=x.bh()
x=s.c
x===$&&B.a()
s.c=(r|x<<8)>>>0
x=s.d+8
s.d=x
r=x}else if(!s.e){x=s.c
x===$&&B.a()
s.c=x<<8>>>0
r+=8
s.d=r
s.e=!0}t=r}}else t=r
r=s.c
r===$&&B.a()
if(D.e.iu(r,t)>d){x=s.b
x===$&&B.a()
w=d+1
s.b=x-w
s.c=r-D.e.bo(w,t)
return 1}else{s.b=d
return 0}},
aLv(){var x,w=this,v=w.b
v===$&&B.a()
x=C.KP[v]
w.b=C.KL[v]
v=w.d
v===$&&B.a()
w.d=v-x}}
A.aHI.prototype={
ZE(d,e,f,g){var x,w
for(x=0;x<16;++x){w=e+x
if(this.a6a(d,w,f,g))this.He(d,w,f)}},
ZD(d,e,f,g){var x,w
for(x=0;x<16;++x){w=e+x*f
if(this.a6a(d,w,1,g))this.He(d,w,1)}},
akR(d,e,f,g){var x
for(x=1;x<=3;++x)this.ZE(d,e+4*x*f,f,g)},
akQ(d,e,f,g){var x
for(x=1;x<=3;++x)this.ZD(d,e+4*x,f,g)},
b0Q(d,e,f,g,h,i){var x
for(x=1;x<=3;++x)this.xN(d,e+4*x*f,f,1,16,g,h,i)},
aUG(d,e,f,g,h,i){var x
for(x=1;x<=3;++x)this.xN(d,e+4*x,1,f,16,g,h,i)},
xO(a2,a3,a4,a5,a6,a7,a8,a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this
for(x=3*a4,w=2*a4,v=a1.c,u=a1.e,t=a2.$flags|0,s=0;s<a6;++s,a3+=a5)if(a1.a6b(a2,a3,a4,a7,a8))if(a1.a5d(a2,a3,a4,a9))a1.He(a2,a3,a4)
else{r=a3-x
q=a2[r]
p=a3-w
o=a2[p]
n=a3-a4
m=a2[n]
l=a2[a3]
k=a3+a4
j=a2[k]
i=a3+w
h=a2[i]
g=v[1020+3*(l-m)+v[1020+o-j]]
f=D.e.D(27*g+63+3456,7)-27
e=D.e.D(18*g+63+2304,7)-18
d=D.e.D(9*g+63+1152,7)-9
a0=u[255+q+d]
t&2&&B.c(a2)
a2[r]=a0
a2[p]=u[255+o+e]
a2[n]=u[255+m+f]
a2[a3]=u[255+l-f]
a2[k]=u[255+j-e]
a2[i]=u[255+h-d]}},
xN(d,e,f,a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
for(x=2*f,w=g.d,v=g.e,u=d.$flags|0,t=0;t<a1;++t,e+=a0)if(g.a6b(d,e,f,a2,a3))if(g.a5d(d,e,f,a4))g.He(d,e,f)
else{s=e-x
r=d[s]
q=e-f
p=d[q]
o=d[e]
n=e+f
m=d[n]
l=3*(o-p)
k=w[D.e.D(l+4+1024,3)-128+112]
j=w[D.e.D(l+3+1024,3)-128+112]
i=D.e.D(k+1+16,1)-8
h=v[255+r+i]
u&2&&B.c(d)
d[s]=h
d[q]=v[255+p+j]
d[e]=v[255+o-k]
d[n]=v[255+m-i]}},
He(d,e,f){var x=d[e-2*f],w=e-f,v=d[w],u=d[e],t=3*(u-v)+this.c[1020+x-d[e+f]],s=this.d,r=s[D.e.D(t+4+1024,3)-128+112],q=this.e
s=q[255+v+s[D.e.D(t+3+1024,3)-128+112]]
d.$flags&2&&B.c(d)
d[w]=s
d[e]=q[255+u-r]},
a5d(d,e,f,g){var x=d[e-2*f],w=d[e-f],v=d[e],u=d[e+f],t=this.a
return t[255+x-w]>g||t[255+u-v]>g},
a6a(d,e,f,g){var x=d[e-2*f],w=d[e-f],v=d[e],u=d[e+f]
return 2*this.a[255+w-v]+this.b[255+x-u]<=g},
a6b(d,e,f,g,h){var x=d[e-4*f],w=3*f,v=d[e-w],u=2*f,t=d[e-u],s=d[e-f],r=d[e],q=d[e+f],p=d[e+u],o=d[e+w]
w=this.a
u=255+t
if(2*w[255+s-r]+this.b[u-q]>g)return!1
return w[255+x-v]<=h&&w[255+v-t]<=h&&w[u-s]<=h&&w[255+o-p]<=h&&w[255+p-q]<=h&&w[255+q-r]<=h},
pX(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=y.dQ.a(d.a),j=y.D.a(e.a),i=this.f,h=d.d
for(x=i.$flags|0,w=0,v=0;v<4;++v){u=k[h]
t=k[h+8]
s=u+t
r=u-t
t=k[h+4]
u=D.e.D(t*35468+1073741824,16)
q=k[h+12]
p=u-16384-(D.e.D(q*85627+1073741824,16)-16384)
o=D.e.D(t*85627+1073741824,16)-16384+(D.e.D(q*35468+1073741824,16)-16384)
n=w+1
x&2&&B.c(i)
i[w]=s+o
w=n+1
i[n]=r+p
n=w+1
i[w]=r-p
w=n+1
i[n]=s-o;++h}m=e.d
for(x=j.$flags|0,w=0,v=0;v<4;++v){l=i[w]+4
u=i[w+8]
s=l+u
r=l-u
u=i[w+4]
t=D.e.D(u*35468+1073741824,16)
q=i[w+12]
p=t-16384-(D.e.D(q*85627+1073741824,16)-16384)
o=D.e.D(u*85627+1073741824,16)-16384+(D.e.D(q*35468+1073741824,16)-16384)
q=j[m]+(D.e.D(s+o+65536,3)-8192)
if((q&-256)>>>0===0)u=q
else u=q<0?0:255
x&2&&B.c(j)
j[m]=u
u=m+1
t=j[u]+(D.e.D(r+p+65536,3)-8192)
if(!((t&-256)>>>0===0))t=t<0?0:255
j[u]=t
t=m+2
u=j[t]+(D.e.D(r-p+65536,3)-8192)
if(!((u&-256)>>>0===0))u=u<0?0:255
j[t]=u
u=m+3
t=j[u]+(D.e.D(s-o+65536,3)-8192)
if(!((t&-256)>>>0===0))t=t<0?0:255
j[u]=t;++w
m+=32}},
b0z(d,e,f){this.pX(d,e)
if(f)this.pX(A.bI(d,null,16),A.bI(e,null,4))},
Fr(d,e){var x,w,v,u,t,s
for(x=J.q(d.a,d.d)+4+65536,w=0;w<4;++w)for(v=w*32,u=0;u<4;++u){t=u+v
s=J.q(e.a,e.d+t)+(D.e.D(x,3)-8192)
if(!((s&-256)>>>0===0))s=s<0?0:255
J.dc(e.a,e.d+t,s)}},
aic(d,e){var x=this,w=null
if(J.q(d.a,d.d)!==0)x.Fr(d,e)
if(J.q(d.a,d.d+16)!==0)x.Fr(A.bI(d,w,16),A.bI(e,w,4))
if(J.q(d.a,d.d+32)!==0)x.Fr(A.bI(d,w,32),A.bI(e,w,128))
if(J.q(d.a,d.d+48)!==0)x.Fr(A.bI(d,w,48),A.bI(e,w,132))}}
A.aHP.prototype={}
A.aHT.prototype={}
A.aHV.prototype={}
A.Ma.prototype={}
A.aHU.prototype={}
A.aHJ.prototype={}
A.ti.prototype={}
A.a4Q.prototype={}
A.a4S.prototype={}
A.a4R.prototype={}
A.a4T.prototype={}
A.Mc.prototype={
vy(){var x,w,v,u,t=this,s=t.b
if(s.hp(8)!==47)return!1
x=s.hp(14)+1
w=s.hp(14)+1
v=s.hp(1)
t.dy=x
t.fr=w
u=t.c
u.f=C.r7
u.a=x
u.b=w
u.d=v!==0
if(s.hp(3)!==0)return!1
return!0},
qE(){var x,w,v,u,t,s,r=this,q=null
r.f=0
if(!r.vy())return q
r.Bq(r.dy,r.fr,!0)
r.a0l(r.dy)
x=r.dy
r.d=A.dX(q,q,C.a5,0,C.bl,r.fr,q,0,4,q,C.a5,x,!1)
x=r.cx
x.toString
w=r.c
v=w.a
u=w.b
if(!r.PG(x,v,u,u,r.gaIx()))return q
x=w.w
if(x.length!==0){t=A.bF(new B.b2(x),!1,q,0)
x=r.d
x.toString
x.e=A.apn(t)}s=w.r
if(s!=null)r.d.c=new A.oG("ICC_PROFILE",C.j_,s)
return r.d},
a0l(d){var x,w=this,v=w.c
v=v.a*v.b+d
x=new Uint32Array(v+d*16)
w.cx=x
w.cy=J.cH(D.aw.gY(x),0,null)
w.db=v
return!0},
aJc(d){var x,w,v,u=this,t=u.b,s=t.hp(2),r=u.CW,q=D.e.bi(1,s)
if((r&q)>>>0!==0)return!1
u.CW=(r|q)>>>0
x=new A.a4P(C.ZS)
u.ch.push(x)
r=C.b7R[s]
x.a=r
x.b=d[0]
x.c=d[1]
switch(r.a){case 0:case 1:t=t.hp(3)+2
x.e=t
x.d=u.Bq(A.tj(x.b,t),A.tj(x.c,x.e),!1)
break
case 3:w=t.hp(8)+1
if(w>16)v=0
else if(w>4)v=1
else{t=w>2?2:3
v=t}d[0]=A.tj(x.b,v)
x.e=v
x.d=u.Bq(w,1,!1)
u.awy(w,x)
break
case 2:break}return!0},
Bq(d,e,f){var x,w,v,u,t,s,r,q,p=this
if(f)for(x=p.b,w=y.t,v=e,u=d;x.hp(1)!==0;){t=B.b([u,v],w)
if(!p.aJc(t))throw B.f(A.ah("Invalid Transform"))
u=t[0]
v=t[1]}else{v=e
u=d}x=p.b
if(x.hp(1)!==0){s=x.hp(4)
if(!(s>=1&&s<=11))throw B.f(A.ah("Invalid Color Cache"))}else s=0
if(!p.aJ_(u,v,s,f))throw B.f(A.ah("Invalid Huffman Codes"))
if(s>0){x=D.e.bi(1,s)
p.w=x
p.x=new A.aHR(new Uint32Array(x),32-s)}else p.w=0
x=p.c
x.a=u
x.b=v
r=p.z
p.Q=A.tj(u,r)
p.y=r===0?4294967295:D.e.bi(1,r)-1
if(f){p.f=0
return null}q=new Uint32Array(u*v)
if(!p.PG(q,u,v,v,null))throw B.f(A.ah("Failed to decode image data."))
p.f=0
return q},
PG(b0,b1,b2,b3,b4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=this,a4=506832829,a5=a3.f,a6=D.e.bx(a5,b1),a7=D.e.R(a5,b1),a8=b1*b2,a9=b1*b3
if(a5>=a9){if(b4!=null)b4.$2(b3,!1)
return!0}x=a3.a3S(a7,a6)
w=a3.w
v=280+w
u=w>0?a3.x:null
t=a3.y
for(w=b0.$flags|0,s=a3.b,r=b4!=null,q=a5;q<a9;){if((a7&t)>>>0===0){p=a3.BL(a3.as,a3.Q,a3.z,a7,a6)
x=a3.ax[p]}o=0
if(x.d){n=x.c
w&2&&B.c(b0)
b0[q]=n;++q;++a7
if(a7>=b1){++a6
if(r&&a6<=b3)b4.$2(a6,!0)
if(u!=null)for(n=u.a,m=u.b,l=n.$flags|0;a5<q;){k=b0[a5]
j=D.e.dm(A.Sm(k,a4),m)
l&2&&B.c(n)
n[j]=k;++a5}a7=o}continue}if(s.a>=32)s.vc()
if(x.e){n=s.EZ()
i=x.gagT()[n&63]
n=i.a
m=s.a
if(n<256){s.a=m+n
n=i.b
w&2&&B.c(b0)
b0[q]=n
h=0}else{s.a=m+(n-256)
h=i.b}if(s.b)break
if(h===0){++q;++a7
if(a7>=b1){++a6
if(r&&a6<=b3)b4.$2(a6,!0)
if(u!=null)for(n=u.a,m=u.b,l=n.$flags|0;a5<q;){k=b0[a5]
j=D.e.dm(A.Sm(k,a4),m)
l&2&&B.c(n)
n[j]=k;++a5}a7=o}continue}}else h=x.wz(0,s)
if(h<256){if(x.b){n=x.c
w&2&&B.c(b0)
b0[q]=(n|h<<8)>>>0}else{g=x.wz(1,s)
if(s.a>=32)s.vc()
f=A.bjI(x.wz(2,s),h,g,x.wz(3,s))
w&2&&B.c(b0)
b0[q]=f}++q;++a7
if(a7>=b1){++a6
if(r&&a6<=b3)b4.$2(a6,!0)
if(u!=null)for(n=u.a,m=u.b,l=n.$flags|0;a5<q;){k=b0[a5]
j=D.e.dm(A.Sm(k,a4),m)
l&2&&B.c(n)
n[j]=k;++a5}a7=o}}else if(h<280){e=a3.Ht(h-256)
d=x.wz(4,s)
if(s.a>=32)s.vc()
a0=a3.a6Q(b1,a3.Ht(d))
if(q<a0||a8-q<e)return!1
else{a1=q-a0
for(a2=0;a2<e;++a2){n=b0[a1+a2]
w&2&&B.c(b0)
b0[q+a2]=n}}q+=e
a7+=e
while(a7>=b1){a7-=b1;++a6
if(r&&a6<=b3)b4.$2(a6,!0)}if((a7&t)>>>0!==0){p=a3.BL(a3.as,a3.Q,a3.z,a7,a6)
x=a3.ax[p]}if(u!=null)for(n=u.a,m=u.b,l=n.$flags|0;a5<q;){k=b0[a5]
j=D.e.dm(A.Sm(k,a4),m)
l&2&&B.c(n)
n[j]=k;++a5}}else if(h<v){while(a5<q){n=b0[a5]
m=u.a
l=u.b
l=D.e.dm(A.Sm(n,a4),l)
m.$flags&2&&B.c(m)
m[l]=n;++a5}n=u.a
m=n[h-280]
w&2&&B.c(b0)
b0[q]=m;++q;++a7
if(a7>=b1){++a6
if(r&&a6<=b3)b4.$2(a6,!0)
for(m=u.b,l=n.$flags|0;a5<q;){k=b0[a5]
j=D.e.dm(A.Sm(k,a4),m)
l&2&&B.c(n)
n[j]=k;++a5}a7=o}}else return!1}if(r)b4.$2(a6>b3?b3:a6,!1)
a3.f=q
return!0},
aDK(){var x,w,v,u,t
if(this.w>0)return!1
for(x=this.at,w=this.ax,v=0;v<x;++v){u=w[v].a
t=u[1]
if((t.a[t.b]&255)>0)return!1
t=u[2]
if((t.a[t.b]&255)>0)return!1
t=u[3]
if((t.a[t.b]&255)>0)return!1}return!0},
awF(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this
if(e&&D.e.R(d,16)!==0)return
x=m.r
w=d-x
v=m.dy
u=v*x
while(w>0){t=w>16?16:w
s=v*t
r=v*x
q=m.db
m.a0t(x,t,u)
for(v=m.dx,p=m.cx,o=0;o<s;++o){v.toString
n=p[q+o]
v.$flags&2&&B.c(v)
v[r+o]=n>>>8&255}w-=t
v=m.dy
u+=t*v
x+=t}m.r=d},
auN(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.f,j=D.e.bx(k,d),i=D.e.R(k,d),h=d*e,g=d*f
if(k>=g){l.Hl(j)
return!0}x=l.a3S(i,j)
w=l.y
v=l.b
for(;;){if(!(!v.b&&k<g))break
if((i&w)>>>0===0){u=l.BL(l.as,l.Q,l.z,i,j)
x=l.ax[u]}if(v.a>=32)v.vc()
t=x.wz(0,v)
if(t<256){s=l.cy
s===$&&B.a()
s.$flags&2&&B.c(s)
s[k]=t;++k;++i
if(i>=d){++j
if(D.e.R(j,16)===0)l.Hl(j)
i=0}}else if(t<280){r=l.Ht(t-256)
q=x.wz(4,v)
if(v.a>=32)v.vc()
p=l.a6Q(d,l.Ht(q))
if(k>=p&&h-k>=r)for(s=l.cy,o=0;o<r;++o){s===$&&B.a()
n=k+o
m=s[n-p]
s.$flags&2&&B.c(s)
s[n]=m}else{l.f=k
return!0}k+=r
i+=r
while(i>=d){i-=d;++j
if(D.e.R(j,16)===0)l.Hl(j)}if(k<g&&(i&w)>>>0!==0){u=l.BL(l.as,l.Q,l.z,i,j)
x=l.ax[u]}}else return!1}l.Hl(j)
l.f=k
return!0},
Hl(d){var x,w,v,u=this,t=u.r,s=d-t,r=u.cy
r===$&&B.a()
x=A.bF(r,!1,null,u.c.a*t)
if(s>0){w=u.r
t=u.dx
t.toString
v=A.bF(t,!1,null,u.dy*w)
u.ch[0].aQT(w,w+s,x,v)}u.r=d},
aIy(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=o.c.a,m=o.r
if(e)if(D.e.R(d,16)!==0)return
x=d-m
if(x<=0){o.r=d
return}o.a0t(m,x,n*m)
n=o.cx
n.toString
w=o.d.cE()
m=o.r
v=o.dy
u=m*v*4
for(t=o.db,m=w.$flags|0,s=0;s<x;++s)for(r=0;r<v;++r,++t){q=n[t]
p=u+1
m&2&&B.c(w)
w[u]=q>>>16&255
u=p+1
w[p]=q>>>8&255
p=u+1
w[u]=q&255
u=p+1
w[p]=q>>>24&255}o.r=d},
a0t(d,e,f){var x,w=this,v=w.ch,u=v.length,t=w.c.a,s=d+e,r=w.db,q=w.cx
q.toString
D.aw.ce(q,r,r+t*e,q,f)
for(;x=u-1,u>0;u=x){t=v[x]
q=w.cx
q.toString
t.aWs(d,s,q,r,q,r)}},
aJ_(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=1,i=null
if(g&&k.b.hp(1)!==0){x=2+k.b.hp(3)
w=A.tj(d,x)
v=A.tj(e,x)
u=w*v
t=k.Bq(w,v,!1)
if(t==null)return!1
k.z=x
for(s=t.$flags|0,r=j,q=0;q<u;++q){p=t[q]>>>8&65535
s&2&&B.c(t)
t[q]=p
if(p>=r)r=p+1}if(r>1){i=new Int32Array(r)
D.cw.d1(i,0,r,-1)
for(j=0,q=0;q<u;++q){o=t[q]
if(i[o]===-1){n=j+1
i[o]=j
j=n}m=i[o]
s&2&&B.c(t)
t[q]=m}}else j=r}else{t=null
r=1}if(k.b.b)return!1
l=k.aJ0(f,j,r,i)
if(l==null)return!1
k.as=t
k.at=j
k.ax=l
return!0},
Sj(d,e,f,g,h,i){var x=g
do{x-=f
d.dt(e+x,h,i)}while(x>0)},
aFo(d,e,f){var x=D.e.bo(1,e-f)
while(e<15){x-=d[e]
if(x<=0)break;++e
x=x<<1>>>0}return e-f},
a3X(d,e){var x=D.e.bo(1,e-1)
while((d&x)>>>0!==0)x=x>>>1
return x!==0?((d&x-1)>>>0)+x:d},
ab1(a3,a4,a5,a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=D.e.bi(1,a4),a1=new Int32Array(16),a2=new Int32Array(16)
for(x=0;x<a6;++x){w=a5[x]
if(w>15)return 0
a1[w]=a1[w]+1}if(a1[0]===a6)return 0
a2[1]=0
for(v=1;v<15;v=u){w=a1[v]
if(w>D.e.bi(1,v))return 0
u=v+1
a2[u]=a2[v]+w}for(w=a7!=null,x=0;x<a6;++x){t=a5[x]
if(t>0)if(w){s=a2[t]
if(s>=a6)return 0
a2[t]=s+1
a7.$flags&2&&B.c(a7)
a7[s]=x}else a2[t]=a2[t]+1}if(a2[15]===1){if(w){a3.toString
d.Sj(a3,0,1,a0,0,a7[0])}return a0}r=a0-1
for(q=0,p=1,o=1,x=0,v=1,n=2;v<=a4;++v,n=n<<1>>>0){o=o<<1>>>0
p+=o
o-=a1[v]
if(o<0)return 0
if(a3==null)continue
for(m=v&255;a1[v]>0;a1[v]=a1[v]-1,x=l){l=x+1
d.Sj(a3,q,n,a0,m,a7[x])
q=d.a3X(q,v)}}for(v=a4+1,w=a3!=null,k=a0,j=0,i=4294967295,n=2;v<=15;++v,n=n<<1>>>0){o=o<<1>>>0
p+=o
o-=a1[v]
if(o<0)return 0
for(m=v-a4&255;a1[v]>0;a1[v]=a1[v]-1){h=(q&r)>>>0
if(h!==i){if(w)j+=k
g=d.aFo(a1,v,a4)
k=D.e.bo(1,g)
a0+=k
if(w){s=a3.a
f=a3.b
s.$flags&2&&B.c(s)
s[f+h]=(j-h<<8|g+a4&255)>>>0}i=h}if(w){l=x+1
e=a7[x]
d.Sj(a3,j+D.e.fH(q,a4),n,k,m,e)
x=l}q=d.a3X(q,v)}}if(p!==2*a2[15]-1)return 0
return a0},
ab2(d,e,f,g){var x,w,v,u,t,s=this.ab1(null,e,f,g,null)
if(s===0||d==null)return s
x=d.b
w=x.d
v=x.e
if(w+s>=v){u=new A.He()
if(s>v)v=s
x=new Int32Array(v)
u.e=v
u.b=u.a=new A.va(x,0)
d.b=u
x=u}t=new Uint16Array(g)
this.ab1(x.b,e,f,g,t)
return s},
aIZ(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=new A.XV(new A.He())
g.a_R(128)
if(this.ab2(g,7,d,19)===0)return!1
x=this.b
if(x.hp(1)!==0){w=2+x.hp(2+2*x.hp(3))
if(w>e)return!1}else w=e
for(v=f.$flags|0,u=8,t=0;t<e;w=s){s=w-1
if(w===0)break
if(x.a>=32)x.vc()
r=g.b.a
r.toString
q=x.EZ()
p=x.a
q=r.a[r.b+(q&127)]
x.a=p+(q&255)
o=D.e.D(q,8)
if(o<16){n=t+1
v&2&&B.c(f)
f[t]=o
if(o!==0)u=o
t=n}else{m=o-16
l=C.atJ[m]
k=C.azx[m]
j=x.hp(l)+k
if(t+j>e)return!1
i=o===16?u:0
for(;h=j-1,j>0;j=h,t=n){n=t+1
v&2&&B.c(f)
f[t]=i}}}return!0},
a7e(d,e,f){var x,w,v,u,t,s,r=this.b,q=r.hp(1)
D.cw.d1(e,0,d,0)
if(q!==0){x=r.hp(1)
w=r.hp(r.hp(1)===0?1:8)
e.$flags&2&&B.c(e)
e[w]=1
if(x+1===2)e[r.hp(8)]=1
v=!0}else{u=new Int32Array(19)
t=r.hp(4)+4
for(s=0;s<t;++s)u[C.b_p[s]]=r.hp(3)
v=this.aIZ(u,d,e)}return v&&!r.b?this.ab2(f,8,e,d):0},
GK(d,e,f,g){var x=d.Ud(e)
g.a+=x
g.b=(g.b|D.e.bi(d.Yh(e),f))>>>0
return x},
asr(d){var x,w,v,u,t,s,r,q=this
for(x=d.a,w=0;w<64;++w){v=d.gagT()[w]
u=x[0]
t=u.a[u.b+w]
s=D.e.D(t,8)
if(s>=256){v.a=(t&255)+256
v.b=s}else{v.b=v.a=0
r=D.e.fH(w,q.GK(u,w,8,v))
r=D.e.fH(r,q.GK(x[1],r,16,v))
r=D.e.fH(r,q.GK(x[2],r,0,v))
D.e.fH(r,q.GK(x[3],r,24,v))}}},
aJ0(a5,a6,a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1=a5>0,a2=a1?D.e.bi(1,a5):0,a3=C.aVX[a5],a4=a8==null
if(a4&&a6!==a7)return a0
x=new Int32Array(280+a2)
w=J.hV(a6,y.f)
for(v=0;v<a6;++v)w[v]=A.bqW()
a2=new A.XV(new A.He())
a2.a_R(Math.min(a6,16)*a3)
d.ay=a2
for(a2=!a4,u=0;u<a7;++u)if(a2&&a8[u]===-1)for(t=0;t<5;++t){s=C.Ie[t]
if(d.a7e(t===0&&a1?s+D.e.bi(1,a5):s,x,a0)===0)return a0}else{r=w[a4?u:a8[u]]
q=r.a
for(p=0,o=!0,n=0,t=0;t<5;++t){s=C.Ie[t]
if(t===0&&a1)s+=D.e.bi(1,a5)
m=d.a7e(s,x,d.ay)
l=d.ay.b
k=l.b
k.toString
q[t]=k
if(m===0)return a0
if(o&&C.b1I[t]===1)o=(k.a[k.b]&255)===0
j=k.a
k=k.b
n+=j[k]&255
l.d+=m
l.b=new A.va(j,k+m)
if(t<=3){i=x[0]
for(h=1;h<s;++h){g=x[h]
if(g>i)i=g}p+=i}}r.b=o
r.d=!1
l=!1
if(o){k=q[1]
f=D.e.D(k.a[k.b],8)
k=q[2]
e=D.e.D(k.a[k.b],8)
k=q[3]
k=(D.e.D(k.a[k.b],8)<<24|f<<16|e)>>>0
r.c=k
if(n===0){l=q[0]
l=D.e.D(l.a[l.b],8)<256}if(l){r.d=!0
j=q[0]
r.c=(k|D.e.D(j.a[j.b],8)<<8)>>>0}}l=!l&&p<6
r.e=l
if(l)d.asr(r)}return w},
Ht(d){var x
if(d<4)return d+1
x=D.e.D(d-2,1)
return D.e.bi(2+(d&1),x)+this.b.hp(x)+1},
a6Q(d,e){var x,w
if(e>120)return e-120
else{x=C.aWz[e-1]
w=(x>>>4)*d+(8-(x&15))
return w>=1?w:1}},
awy(d,e){var x,w,v,u,t,s,r=D.e.bi(1,D.e.fH(8,e.e)),q=new Uint32Array(r),p=e.d
p.toString
x=J.cH(D.aw.gY(p),0,null)
w=J.cH(D.aw.gY(q),0,null)
q[0]=e.d[0]
v=4*d
for(p=w.$flags|0,u=4;u<v;++u){t=x[u]
s=w[u-4]
p&2&&B.c(w)
w[u]=t+s&255}for(v=4*r;u<v;++u){p&2&&B.c(w)
w[u]=0}e.d=q
return!0},
BL(d,e,f,g,h){if(f===0||d==null)return 0
return d[e*D.e.D(h,f)+D.e.D(g,f)]},
a3S(d,e){var x=this,w=x.BL(x.as,x.Q,x.z,d,e)
return x.ax[w]}}
A.Yu.prototype={
aTY(d,e){return this.awF(d,e)}}
A.a4O.prototype={
EZ(){var x,w,v=this.a
if(v<32){x=this.d
w=D.e.dm(x[0],v)+((x[1]&C.vE[v])>>>0)*(C.vE[32-v]+1)}else{x=this.d
w=v===32?x[1]:D.e.dm(x[1],v-32)}return w},
hp(d){var x,w,v=this
if(!v.b&&d<25){x=v.EZ()
w=C.vE[d]
v.a+=d
v.vc()
return(x&w)>>>0}else{v.b=!0
throw B.f(A.ah("Not enough data in input."))}},
vc(){var x,w,v,u=this,t=u.c,s=u.d,r=s.$flags|0,q=t.c
for(;;){if(!(u.a>=8&&t.d<q))break
x=J.q(t.a,t.d++)
w=s[0]
v=s[1]
r&2&&B.c(s)
s[0]=(w>>>8)+(v&255)*16777216
s[1]=v>>>8
s[1]=(s[1]|x*16777216)>>>0
u.a-=8}}}
A.aHR.prototype={}
A.xx.prototype={
J(){return"VP8LImageTransformType."+this.b}}
A.a4P.prototype={
aWs(d,e,f,g,h,i){var x,w,v,u,t=this,s=t.b
switch(t.a.a){case 2:t.aPw(h,i,(e-d)*s)
break
case 0:t.aZC(d,e,f,g,h,i)
if(e!==t.c){x=i-s
D.aw.ce(h,x,x+s,f,i+(e-d-1)*s)}break
case 1:t.aQU(d,e,f,g,h,i)
break
case 3:if(g===i&&t.e>0){w=e-d
v=w*A.tj(s,t.e)
u=i+w*s-v
D.aw.ce(h,u,u+v,f,i)
t.acK(d,e,f,u,h,i)}else t.acK(d,e,f,g,h,i)
break}},
aQT(d,e,f,g){var x,w,v,u,t,s,r=this.e,q=D.e.fH(8,r),p=this.b,o=this.d
if(q<8){x=D.e.bi(1,r)-1
w=D.e.bi(1,q)-1
for(v=d;v<e;++v)for(u=0,t=0;t<p;++t){if((t&x)>>>0===0){u=J.q(f.a,f.d);++f.d}r=o[(u&w)>>>0]
J.dc(g.a,g.d,r>>>8&255);++g.d
u=D.e.D(u,q)}}else for(v=d;v<e;++v)for(t=0;t<p;++t){s=J.q(f.a,f.d);++f.d
r=o[s]
J.dc(g.a,g.d,r>>>8&255);++g.d}},
acK(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p=this.e,o=D.e.fH(8,p),n=this.b,m=this.d
if(o<8){x=D.e.bi(1,p)-1
w=D.e.bi(1,o)-1
for(p=h.$flags|0,v=d;v<e;++v)for(u=0,t=0;t<n;++t,i=r){if((t&x)>>>0===0){s=g+1
u=f[g]>>>8&255
g=s}r=i+1
q=m[u&w]
p&2&&B.c(h)
h[i]=q
u=D.e.fH(u,o)}}else for(p=h.$flags|0,v=d;v<e;++v)for(t=0;t<n;++t,i=r,g=s){r=i+1
s=g+1
q=m[f[g]>>>8&255]
p&2&&B.c(h)
h[i]=q}},
aQU(a1,a2,a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.b,f=h.e,e=D.e.bi(1,f)-1,d=A.tj(g,f),a0=D.e.D(a1,h.e)*d
for(f=a5.$flags|0,x=a1;x<a2;){w=new Uint8Array(3)
for(v=a0,u=0;u<g;++u){if((u&e)>>>0===0){t=v+1
s=h.d[v]
w[0]=s&255
w[1]=s>>>8&255
w[2]=s>>>16&255
v=t}s=a3[a4+u]
r=s>>>8&255
q=w[0]
p=$.iA()
p.$flags&2&&B.c(p)
p[0]=q
q=$.j8()
o=q[0]
p[0]=r
n=q[0]
m=$.air()
m.$flags&2&&B.c(m)
m[0]=o*n
l=$.b42()
k=(s>>>16&255)+(l[0]>>>5)>>>0&255
p[0]=w[1]
o=q[0]
p[0]=r
m[0]=o*q[0]
j=l[0]
p[0]=w[2]
o=q[0]
p[0]=k
m[0]=o*q[0]
i=l[0]
f&2&&B.c(a5)
a5[a6+u]=(s&4278255360|k<<16|((s&255)+(j>>>5)>>>0)+(i>>>5)>>>0&255)>>>0}a6+=g
a4+=g;++x
if((x&e)>>>0===0)a0+=d}},
xx(d,e){return(((d&4278255360)>>>0)+((e&4278255360)>>>0)&4278255360|(d&16711935)+(e&16711935)&16711935)>>>0},
aZC(a6,a7,a8,a9,b0,b1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=this,a4=4278190080,a5=a3.b
if(a6===0){x=a3.xx(a8[a9],a4)
b0.$flags&2&&B.c(b0)
b0[b1]=x
w=a9+1
v=b1+1
u=a5-1
t=b0[b1]
for(s=0;s<u;++s){t=a3.xx(a8[w+s],t)
b0[v+s]=t}a9+=a5
b1+=a5;++a6}x=a3.e
r=D.e.bi(1,x)
q=r-1
p=A.tj(a5,x)
o=D.e.D(a6,a3.e)*p
for(x=~q,n=b0.$flags|0,m=a6;m<a7;){l=b0[b1-a5]
k=a3.xx(a8[a9],l)
n&2&&B.c(b0)
b0[b1]=k
for(j=o,i=1;i<a5;i=e,j=h){h=j+1
g=a3.d[j]>>>8&15
f=$.bwj[g]
e=((i&x)>>>0)+r
if(e>a5)e=a5
d=a9+i
k=b1+i
a0=k-a5
a1=e-i
if(g===0)for(s=0;s<a1;++s)b0[k+s]=a3.xx(a8[d+s],a4)
else if(g===1){t=b0[k-1]
for(s=0;s<a1;++s){t=a3.xx(a8[d+s],t)
b0[k+s]=t}}else for(s=0;s<a1;++s){a2=k+s
l=f.$3(b0[a2-1],b0,a0+s)
b0[a2]=a3.xx(a8[d+s],l)}}a9+=a5
b1+=a5;++m
if((m&q)>>>0===0)o+=p}},
aPw(d,e,f){var x,w,v,u,t
for(x=d.$flags|0,w=0;w<f;++w){v=e+w
u=d[v]
t=u>>>8&255
x&2&&B.c(d)
d[v]=(u&4278255360|(u&16711935)+(t<<16|t)&16711935)>>>0}}}
A.aIa.prototype={
gds(){var x=this,w=x.d
if(w>1||x.e>=4||x.f>1||x.r!==0)return!1
return!0},
Dy(d,e,f){var x,w,v,u,t,s,r=this
if(!r.gds())return!1
x=C.b8P[r.e]
if(r.d===0){w=r.b
v=d*w
u=r.a
D.D.ce(f,v,v+e*w,u.a,u.d-u.b+v)}else{w=d+e
u=r.x
u===$&&B.a()
u.dx=f
t=u.c
if(r.y)w=u.auN(t.a,t.b,w)
else{s=u.cx
s.toString
u=u.PG(s,t.a,t.b,w,u.gaTX())
w=u}if(!w)return!1}if(x!=null){w=r.b
x.$6(w,r.c,w,d,e,f)}if(r.f===1)if(!r.avt(f,r.b,r.c,d,e))return!1
if(d+e>=r.c)r.w=!0
return!0},
avt(d,e,f,g,h){if(e<=0||f<=0||g<0||h<0||g+h>f)return!1
return!0}}
A.Mg.prototype={
aqC(d,e){var x=this,w=d.bh()
x.w=0
x.f=(w&1)!==0
x.r=(w&2)===0
x.x=d.d-d.b
x.y=e-16}}
A.Yv.prototype={}
A.XU.prototype={}
A.va.prototype={
gt(d){return this.a.length-this.b},
Ud(d){return this.a[this.b+d]&255},
Yh(d){return D.e.D(this.a[this.b+d],8)},
dt(d,e,f){var x=this.a
x.$flags&2&&B.c(x)
x[this.b+d]=(f<<8|e)>>>0}}
A.H9.prototype={
gagT(){var x,w,v=this.f
if(v===$){x=J.hV(64,y.ak)
for(w=0;w<64;++w)x[w]=new A.XU()
this.f!==$&&B.al()
this.f=x
v=x}return v},
h(d,e){return this.a[e]},
wz(d,e){var x,w=e.EZ()&255,v=this.a[d],u=v.Ud(w)-8
if(u>0){e.a+=8
x=e.EZ()
w=w+v.Yh(w)+((x&D.e.bo(1,u)-1)>>>0)}e.a=e.a+v.Ud(w)
return v.Yh(w)}}
A.He.prototype={}
A.XV.prototype={
a_R(d){var x=this.b=this.a,w=new Int32Array(d)
x.e=d
x.b=x.a=new A.va(w,0)}}
A.CC.prototype={
J(){return"WebPFormat."+this.b}}
A.CD.prototype={
gbD(){return this.a},
gaz(){return this.b}}
A.Yw.prototype={}
A.aIb.prototype={
i1(d){var x,w=A.bF(d,!1,null,0)
this.c=w
try{w=this.a3P(w)
return w}catch(x){return!1}},
h3(d){return A.dk(new A.aIf(this,d))},
aOJ(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=A.bF(d,!1,n,0)
o.c=m
if(!o.a3P(m))return n
m=new A.Yw(C.r6,B.b([],y.J))
o.a=m
x=o.c
x.toString
if(!o.a3T(x,m))return n
m=o.a
if(m.e)m.f=C.xN
switch(m.f.a){case 3:x=o.b
A.hK(m.a,m.b,x,!1)
for(m=o.a,w=m.z,v=w.length,u=0;u<w.length;w.length===v||(0,B.o)(w),++u,m=q){t=w[u]
m=t.c
s=t.d
A.hK(m,s,x,!1)
r=t.a
q=o.a
p=q.a
if(r+m>p||t.b+s>q.b)throw B.f(A.ah("WebP frame "+m+"x"+s+" at "+r+","+t.b+" is outside the "+p+"x"+q.b+" canvas"))}m.as=m.z.length
return m
case 2:x=o.c
x.toString
x.d=m.ay
if(!A.aHQ(x,m).vy())return n
m=o.a
A.hK(m.a,m.b,o.b,!1)
m=o.a
m.as=m.z.length
return m
case 1:x=o.c
x.toString
x.d=m.ay
if(!A.aHH(x,m).vy())return n
m=o.a
A.hK(m.a,m.b,o.b,!1)
m=o.a
m.as=m.z.length
return m
case 0:throw B.f(A.ah("Unknown format for WebP"))}},
h8(d){return A.dk(new A.aId(this,d))},
av_(d){var x,w,v,u,t=this,s=t.c
if(s==null||t.a==null)return null
x=t.a
if(x.e){x=x.z
w=x.length
if(d>=w)return null
v=x[d]
x=v.y
x===$&&B.a()
w=v.x
w===$&&B.a()
return t.aOI(s.xm(x,w),d,v.d,v.c)}w=x.f
if(w===C.r7){u=s.xm(x.ch,x.ay)
s=t.a
s.toString
return A.aHQ(u,s).qE()}else if(w===C.xM){u=s.xm(x.ch,x.ay)
s=t.a
s.toString
return A.aHH(u,s).qE()}return null},
kR(d,e){return A.dk(new A.aIe(this,d,e))},
aOH(a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null
if(d.h3(a1)==null)return a0
x=d.a
w=x.e
if(!w)return d.h8(0)
new A.ny(d.b,"Animation frames").yC(0,x.a,x.b,x.as)
for(x=y.N,w=y.P,v=a0,u=v,t=u,s=0;r=d.a,s<r.as;++s){a2=r.z[s]
q=d.h8(s)
if(q==null)continue
r=a2.e
q.y=r
if(t==null||u==null){p=d.a
o=p.a
p=p.b
n=q.gi3()
m=q.a
m=m==null?a0:m.gc3()
if(m==null)m=C.a5
l=q.y
k=d.a
j=k.y
i=k.c
k=k.w
if(k.length===0)k=a0
else{k=new B.b2(k)
h=k.gt(0)
g=k.gt(0)
f=new A.n0(B.u(x,w))
f.iJ(new A.fG(k,0,Math.min(h,g),0,!1))
k=f}e=d.a.r
t=A.dX(i,k,m,l,C.bl,p,e==null?a0:new A.oG("ICC_PROFILE",C.j_,e),j,n,a0,C.a5,o,!1)
u=t}else{u=A.bcE(u)
if(v!=null){p=v.f
p===$&&B.a()}else p=!1
if(p){p=v.a
o=v.b
n=v.c
m=v.d
A.biY(u,!1,$.bln(),p,p+n-1,o,o+m-1)}}u.y=r
r=a2.r
r===$&&B.a()
r=r?C.rM:C.mG
A.b8u(u,q,r,a0,a0,a2.a,a2.b,a0,a0,a0,a0)
if(u!==t)t.jG(u)
v=a2}return t},
aOI(d,e,f,g){var x,w,v=B.b([],y.J),u=new A.Yw(C.r6,v)
if(!this.a3T(d,u))return null
if(u.e||v.length!==0||u.f===C.xN)throw B.f(A.ah("WebP frame holds an animation"))
v=u.f
x=v===C.r7
if(!x&&v!==C.xM)return null
u.as=this.a.as
v=new A.aIc(d,u)
if(!(x?A.aHQ(v.$0(),u).vy():A.aHH(v.$0(),u).vy()))return null
w=u.a
if(w!==g||u.b!==f)throw B.f(A.ah("WebP frame bitstream size "+w+"x"+u.b+" does not match its frame size "+g+"x"+f))
A.hK(g,f,this.b,!1)
return x?A.aHQ(v.$0(),u).qE():A.aHH(v.$0(),u).qE()},
a3P(d){if(d.fZ(4)!=="RIFF")return!1
d.U()
if(d.fZ(4)!=="WEBP")return!1
return!0},
a3T(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l
for(x=d.c,w=d.b;d.d<x;){v=d.fZ(4)
u=d.U()
t=u+1>>>1<<1>>>0
s=d.d
r=s-w
switch(v){case"VP8X":if(!this.ayo(d,e))return!1
break
case"VP8 ":e.ay=r
e.ch=u
e.f=C.xM
break
case"VP8L":e.ay=r
e.ch=u
e.f=C.r7
break
case"ALPH":e.toString
s=d.a
q=d.e
p=J.bb(s)
o=p.gt(s)
p=p.gt(s)
s=new A.fG(s,0,Math.min(o,p),0,q)
e.at=s
s.d=d.d
d.d+=t
break
case"ANIM":e.f=C.xN
n=d.U()
s=new Uint8Array(4)
s[0]=n>>>16&255
s[1]=n>>>8&255
s[2]=n&255
s[3]=n>>>24&255
e.c=new A.ut(s)
e.y=d.Z()
break
case"ANMF":if(!this.axI(d,e,u))return!1
break
case"ICCP":e.toString
m=d.hu(u)
d.d=d.d+(m.c-m.d)
e.r=m.cE()
break
case"EXIF":e.toString
e.w=d.fZ(u)
break
case"XMP ":e.toString
d.fZ(u)
break
default:d.d=s+t
break}s=d.d
l=t-(s-w-r)
if(l>0)d.d=s+l}if(!e.d)e.d=e.at!=null
return e.f!==C.r6},
ayo(d,e){var x,w,v,u,t=d.bh()
if((t&192)!==0)return!1
x=D.e.D(t,4)
w=D.e.D(t,1)
if((t&1)!==0)return!1
if(d.nw()!==0)return!1
v=d.nw()
u=d.nw()
e.a=v+1
e.b=u+1
e.e=(w&1)!==0
e.d=(x&1)!==0
return!0},
axI(d,e,f){var x=new A.Yv(d.nw()*2,d.nw()*2,d.nw()+1,d.nw()+1,d.nw())
x.aqC(d,f)
if(x.w!==0)return!1
e.z.push(x)
return!0}}
A.Yc.prototype={
J(){return"IccProfileCompression."+this.b}}
A.oG.prototype={
aSP(){var x,w=this
if(w.b===C.j_)return w.c
x=A.Sk(w.c,16777216)
w.c=x
w.b=C.j_
return x}}
A.Xt.prototype={
J(){return"FrameType."+this.b}}
A.fl.prototype={
ghb(){var x=this.x
return x===$?this.x=B.b([],y.g):x},
aqb(d,e,f,g){var x,w,v,u=this,t=d.gc3(),s=d.gi3(),r=d.a
u.a2a(g,e,t,s,r==null?null:r.gcA())
t=d.b
if(t!=null)u.b=B.vH(t,y.N,y.I)
t=d.d
if(t!=null){s=y.N
u.d=B.vH(t,s,s)}u.ghb().push(u)
if(!f){x=d.ghb().length
for(t=y.g,w=1;w<x;++w){v=d.x
u.jG(E.Yf((v===$?d.x=B.b([],t):v)[w],e,!1,g))}}},
aqa(d,e,f){var x,w,v,u,t=this,s=d.b
if(s!=null)t.b=B.vH(s,y.N,y.I)
s=d.d
if(s!=null){x=y.N
t.d=B.vH(s,x,x)}t.ghb().push(t)
if(!e&&d.ghb().length>1){w=d.ghb().length
for(s=y.g,v=1;v<w;++v){u=d.x
t.jG(A.k5((u===$?d.x=B.b([],s):u)[v],!1,!1))}}},
jG(d){var x=this
if(d==null)d=A.k5(x,!0,!0)
d.z=x.ghb().length
if(x.ghb().length===0||D.l.gaL(x.ghb())!==d)x.ghb().push(d)
return d},
a2a(d,e,f,g,h){var x,w,v=this,u=null
switch(f.a){case 0:if(h==null){x=D.n.e4(d*g/8)
w=new A.A5($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.n.e4(d/8)
w=new A.A5($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 1:if(h==null){x=D.n.e4(d*(g<<1>>>0)/8)
w=new A.A6($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.n.e4(d/4)
w=new A.A6($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 2:if(h==null){if(g===2)x=d
else if(g===4)x=d*2
else x=g===3?D.n.e4(d*1.5):D.n.e4(d/2)
w=new A.A8($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.n.e4(d/2)
w=new A.A8($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 3:x=d*e
if(h==null)v.a=new A.nb(new Uint8Array(x*g),u,d,e,g)
else v.a=new A.nb(new Uint8Array(x),h,d,e,1)
break
case 4:x=d*e
if(h==null)v.a=new A.oJ(new Uint16Array(x*g),u,d,e,g)
else v.a=new A.oJ(new Uint16Array(x),h,d,e,1)
break
case 5:v.a=A.brb(d,e,g)
break
case 6:v.a=new A.Hm(new Int8Array(d*e*g),d,e,g)
break
case 7:v.a=new A.Hk(new Int16Array(d*e*g),d,e,g)
break
case 8:v.a=new A.Hl(new Int32Array(d*e*g),d,e,g)
break
case 9:v.a=A.br9(d,e,g)
break
case 10:v.a=A.bra(d,e,g)
break
case 11:v.a=new A.Hj(new Float64Array(d*e*4*g),d,e,g)
break}},
k(d){var x=this
return"Image("+x.gbD()+", "+x.gaz()+", "+x.gc3().b+", "+x.gi3()+")"},
gbD(){var x=this.a
x=x==null?null:x.a
return x==null?0:x},
gaz(){var x=this.a
x=x==null?null:x.b
return x==null?0:x},
gc3(){var x=this.a
x=x==null?null:x.gc3()
return x==null?C.a5:x},
gjO(){var x=this.a
x=x==null?null:x.gjO()
return x==null?C.fW:x},
gn5(){var x=this.e
return x==null?this.e=new A.n0(B.u(y.N,y.P)):x},
akc(d,e){var x=this,w=x.b;(w==null?x.b=B.u(y.N,y.I):w).l(0,d,e)
if(x.b.a===0)x.b=null},
gV(d){var x=this.a
return x.gV(x)},
gY(d){var x=this.a
x=x==null?null:x.gY(x)
if(x==null)x=D.D.gY(new Uint8Array(0))
return x},
cE(){var x=this.a
x=x==null?null:J.c9(x.gY(x))
return x==null?J.c9(this.gY(0)):x},
gi3(){var x=this.a
x=x==null?null:x.gcA()
x=x==null?null:x.b
if(x==null){x=this.a
x=x==null?null:x.c}return x==null?0:x},
gom(){var x=this.a
return(x==null?null:x.gcA())!=null},
afN(d,e){return d>=0&&e>=0&&d<this.gbD()&&e<this.gaz()},
iM(d,e,f,g){var x=this.a
x=x==null?null:x.iM(d,e,f,g)
if(x==null)x=new A.kF(new Uint8Array(0))
return x},
cu(d,e,f){var x=this.a
x=x==null?null:x.cu(d,e,f)
return x==null?new A.dp():x},
j4(d,e){return this.cu(d,e,null)},
fO(d,e){if(d<0||d>=this.gbD()||e<0||e>=this.gaz())return new A.dp()
return this.cu(d,e,null)},
YN(d,e,f){switch(f.a){case 0:return this.fO(D.n.A(d),D.n.A(e))
case 1:case 3:return this.ajc(d,e)
case 2:case 4:return this.ajb(d,e)}},
ajc(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=D.n.A(a2),a0=d-(a2>=0?0:1),a1=a0+1
d=D.n.A(a3)
x=d-(a3>=0?0:1)
w=x+1
v=a2-a0
u=a3-x
d=new A.asO(v,u)
t=e.fO(a0,x)
s=w>=e.gaz()?t:e.fO(a0,w)
r=a1>=e.gbD()?t:e.fO(a1,x)
q=a1>=e.gbD()||w>=e.gaz()?t:e.fO(a1,w)
p=t.ga8()
o=r.ga8()
n=s.ga8()
m=q.ga8()
l=d.$4(p,o,n,m)
if(e.gi3()===2||e.gi3()===4)k=p===o&&p===n&&p===m
else k=!0
if(!k&&l>0){p=t.ga8()
o=r.ga8()
n=s.ga8()
m=q.ga8()
d=t.ga0()
j=r.ga0()
i=s.ga0()
h=q.ga0()
g=A.Sh(d,j,i,h,p,o,n,m,v,u,l)
d=t.gah()
j=r.gah()
i=s.gah()
h=q.gah()
f=A.Sh(d,j,i,h,p,o,n,m,v,u,l)
d=t.gaj()
j=r.gaj()
i=s.gaj()
h=q.gaj()
return e.iM(g,f,A.Sh(d,j,i,h,p,o,n,m,v,u,l),l)}return e.iM(d.$4(t.ga0(),r.ga0(),s.ga0(),q.ga0()),d.$4(t.gah(),r.gah(),s.gah(),q.gah()),d.$4(t.gaj(),r.gaj(),s.gaj(),q.gaj()),l)},
ajb(f4,f5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8=this,e9=D.n.A(f4),f0=e9-(f4>=0?0:1),f1=f0-1,f2=f0+1,f3=f0+2
e9=D.n.A(f5)
x=e9-(f5>=0?0:1)
w=x-1
v=x+1
u=x+2
t=f4-f0
s=f5-x
e9=new A.asN()
r=e8.fO(f0,x)
q=r.ga8()
p=f1<0
o=!p
n=!o||w<0?r:e8.fO(f1,w)
m=w<0
l=m?r:e8.fO(f0,w)
k=m||f2>=e8.gbD()?r:e8.fO(f2,w)
j=f3>=e8.gbD()||m?r:e8.fO(f3,w)
i=n.ga8()
h=l.ga8()
g=k.ga8()
f=j.ga8()
e=e9.$5(t,i,h,g,f)
d=i===q&&h===q&&g===q&&f===q
a0=p?r:e8.fO(f1,x)
a1=f2>=e8.gbD()?r:e8.fO(f2,x)
a2=f3>=e8.gbD()?r:e8.fO(f3,x)
a3=a0.ga8()
a4=a1.ga8()
a5=a2.ga8()
a6=e9.$5(t,a3,q,a4,a5)
a7=a3===q&&a4===q&&a5===q
a8=!o||v>=e8.gaz()?r:e8.fO(f1,v)
a9=v>=e8.gaz()?r:e8.fO(f0,v)
b0=f2>=e8.gbD()||v>=e8.gaz()?r:e8.fO(f2,v)
b1=f3>=e8.gbD()||v>=e8.gaz()?r:e8.fO(f3,v)
b2=a8.ga8()
b3=a9.ga8()
b4=b0.ga8()
b5=b1.ga8()
b6=e9.$5(t,b2,b3,b4,b5)
b7=b2===q&&b3===q&&b4===q&&b5===q
b8=!o||u>=e8.gaz()?r:e8.fO(f1,u)
b9=u>=e8.gaz()?r:e8.fO(f0,u)
c0=f2>=e8.gbD()||u>=e8.gaz()?r:e8.fO(f2,u)
c1=f3>=e8.gbD()||u>=e8.gaz()?r:e8.fO(f3,u)
c2=b8.ga8()
c3=b9.ga8()
c4=c0.ga8()
c5=c1.ga8()
c6=e9.$5(t,c2,c3,c4,c5)
c7=c2===q&&c3===q&&c4===q&&c5===q
c8=e9.$5(s,e,a6,b6,c6)
c9=e8.gjO()!==C.l_
d0=e8.gaR()
d1=e8.gjO()===C.kZ?-d0-1:0
if(e8.gi3()===2||e8.gi3()===4)d2=d&&a7&&b7&&c7
else d2=!0
if(!d2&&c8>0)return e8.aOK(B.b([n,l,k,j,a0,r,a1,a2,a8,a9,b0,b1,b8,b9,c0,c1],y.bi),t,s,c8,c9,d1,d0)
d3=e9.$5(t,n.ga0(),l.ga0(),k.ga0(),j.ga0())
d4=e9.$5(t,n.gah(),l.gah(),k.gah(),j.gah())
d5=e9.$5(t,n.gaj(),l.gaj(),k.gaj(),j.gaj())
d6=e9.$5(t,a0.ga0(),r.ga0(),a1.ga0(),a2.ga0())
d7=e9.$5(t,a0.gah(),r.gah(),a1.gah(),a2.gah())
d8=e9.$5(t,a0.gaj(),r.gaj(),a1.gaj(),a2.gaj())
d9=e9.$5(t,a8.ga0(),a9.ga0(),b0.ga0(),b1.ga0())
e0=e9.$5(t,a8.gah(),a9.gah(),b0.gah(),b1.gah())
e1=e9.$5(t,a8.gaj(),a9.gaj(),b0.gaj(),b1.gaj())
e2=e9.$5(t,b8.ga0(),b9.ga0(),c0.ga0(),c1.ga0())
e3=e9.$5(t,b8.gah(),b9.gah(),c0.gah(),c1.gah())
e4=e9.$5(t,b8.gaj(),b9.gaj(),c0.gaj(),c1.gaj())
e5=e9.$5(s,d3,d6,d9,e2)
e6=e9.$5(s,d4,d7,e0,e3)
e7=e9.$5(s,d5,d8,e1,e4)
if(c9){if(e5<d1)e9=d1
else e9=e5>d0?d0:e5
if(e6<d1)p=d1
else p=e6>d0?d0:e6
if(e7<d1)o=d1
else o=e7>d0?d0:e7
if(c8<d1)m=d1
else m=c8>d0?d0:c8
return e8.iM(e9,p,o,m)}return e8.iM(e5,e6,e7,c8)},
aOK(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p=new Float64Array(16),o=new Float64Array(16)
for(x=0,w=0;w<16;++w){v=d[w].ga8()
p[w]=v
if(v!==0)x=(x|D.e.bi(1,w))>>>0}u=A.biQ(p,e,f)
for(w=0;w<16;++w){t=d[w].ga0()
o[w]=t}s=A.b5D(A.b8l(o,p,u,g),o,x)
for(w=0;w<16;++w){t=d[w].gah()
o[w]=t}r=A.b5D(A.b8l(o,p,u,g),o,x)
for(w=0;w<16;++w){t=d[w].gaj()
o[w]=t}q=A.b5D(A.b8l(o,p,u,g),o,x)
if(!h)return this.iM(s,r,q,g)
if(g<i)t=i
else t=g>j?j:g
return this.iM(s,r,q,t)},
x8(d,e,f){var x=this.a,w=x==null?null:x.gcA()
if(w!=null){x=this.a
if(x!=null)x.iQ(d,e,A.Sq(w,f))
return}x=this.a
if(x!=null)x.fp(d,e,f.ga0(),f.gah(),f.gaj(),f.ga8())},
gaR(){var x=this.a
x=x==null?null:x.gaR()
return x==null?0:x},
yX(d,e){var x=this.a
return x==null?null:x.yX(0,e)},
a2(d){return this.yX(0,null)},
UH(a9,b0,b1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=null
if(a9==null)a9=a7.gc3()
x=C.St.h(0,a9)
w=!1
if(a9===a7.gc3())if(b1===a7.gi3()){v=a7.a
w=(v==null?a8:v.gcA())==null}if(w){u=A.k5(a7,!1,!1)
return u}for(w=a7.ghb(),v=w.length,t=y.N,s=y.p,r=a8,q=0;q<w.length;w.length===v||(0,B.o)(w),++q){p=w[q]
o=p.a
n=o==null
m=n?a8:o.a
if(m==null)m=0
o=n?a8:o.b
if(o==null)o=0
n=p.e
n=n==null?a8:A.zF(n)
l=p.c
if(l==null)l=a8
else{k=l.a
j=l.b
l=l.c
l=new A.oG(k,j,new Uint8Array(l.subarray(0,B.mD(0,a8,l.length))))}k=p.f
k=k==null?a8:new A.kF(new Uint8Array(B.b0(k.a)))
j=p.w
i=p.r
u=A.dX(k,n,a9,p.y,j,o,l,i,b1,a8,C.a5,m,!1)
o=p.d
u.d=o!=null?B.vH(o,t,t):a8
if(r!=null)r.jG(u)
else r=u
o=u.a
h=o==null?a8:o.gcA()
o=u.a
o=o==null?a8:o.gcA()
g=o==null?a8:o.gc3()
if(g==null)g=a9
if(h!=null){o=h.b
f=o===2||o>3
e=B.u(s,s)
o=p.a
d=o==null?a8:o.cu(0,0,a8)
if(d==null)d=new A.dp()
for(o=u.a,o=o.gV(o),a0=0;o.q();){a1=o.gM()
a2=D.n.fh(d.geS()*255)
a3=D.n.fh(d.geT()*255)
a4=D.n.fh(d.geX()*255)
a5=A.bjI(a2,a3,a4,f?D.n.fh(d.gdw()*255):0)
if(e.am(a5)){n=e.h(0,a5)
n.toString
a1.scr(n)}else{e.l(0,a5,a0)
a1.scr(a0)
a6=A.j3(d,x,g,b1,a8)
if(f)h.lJ(a0,a6.ga0(),a6.gah(),a6.gaj(),a6.ga8())
else h.lI(a0,a6.ga0(),a6.gah(),a6.gaj());++a0}d.q()}}else if(!A.brc(p,u,x))A.bcI(p,u,x)
if(b0)break}r.toString
return r},
aR7(d){return this.UH(null,!1,d)},
auo(d,e,f){var x,w=65536
switch(e.a){case 0:return null
case 1:return null
case 2:return null
case 3:x=d===C.cu?w:256
return new A.nv(new Uint8Array(x*f),x,f)
case 4:x=d===C.cu?w:256
return new A.a0I(new Uint16Array(x*f),x,f)
case 5:x=d===C.cu?w:256
return new A.a0J(new Uint32Array(x*f),x,f)
case 6:x=d===C.cu?w:256
return new A.a0H(new Int8Array(x*f),x,f)
case 7:x=d===C.cu?w:256
return new A.a0F(new Int16Array(x*f),x,f)
case 8:x=d===C.cu?w:256
return new A.a0G(new Int32Array(x*f),x,f)
case 9:x=d===C.cu?w:256
return new A.a0C(new Uint16Array(x*f),x,f)
case 10:x=d===C.cu?w:256
return new A.a0D(new Float32Array(x*f),x,f)
case 11:x=d===C.cu?w:256
return new A.a0E(new Float64Array(x*f),x,f)}}}
A.hU.prototype={
gcA(){return null},
yX(d,e){var x,w,v,u,t=this
if(t.gcA()==null)if(e==null)x=null
else{w=t.gc3()
v=e.gt(e)===3?4:null
v=e.fc(t.gaR(),w,v)
x=v}else x=e
for(w=t.gV(t),v=x==null;w.q();){u=w.gM()
if(v){u.sa0(0)
u.sah(0)
u.saj(0)
u.sa8(0)}else u.k0(x)}}}
A.A4.prototype={
hz(d){var x=this,w=x.d
if(d)w=new Uint16Array(w.length)
else w=new Uint16Array(B.b0(w))
return new A.A4(w,x.a,x.b,x.c)},
c7(){return this.hz(!1)},
gc3(){return C.fm},
gjO(){return C.l_},
gY(d){return D.di.gY(this.d)},
gmY(){return 16},
ghE(){return this.a*this.c*2},
gV(d){return A.b6c(this)},
lF(d,e,f,g,h){return A.m5(A.b6c(this),e,f,g,h)},
gt(d){return this.d.byteLength},
gaR(){return 1},
iM(d,e,f,g){var x=new Uint16Array(4),w=new A.yZ(x)
x[0]=A.dm(d)
x[1]=A.dm(e)
x[2]=A.dm(f)
x[3]=A.dm(g)
x=w
return x},
cu(d,e,f){if(f==null||!(f instanceof A.wg)||f.d!==this)f=A.b6c(this)
f.ev(d,e)
return f},
j4(d,e){return this.cu(d,e,null)},
iQ(d,e,f){var x=this.c,w=this.d,v=A.dm(f)
w.$flags&2&&B.c(w)
w[e*this.a*x+d*x]=v},
it(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=A.dm(f)
v.$flags&2&&B.c(v)
v[w]=u
if(x>2){v[w+1]=A.dm(g)
v[w+2]=A.dm(h)}},
fp(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=A.dm(f)
v.$flags&2&&B.c(v)
v[w]=u
if(x===2)v[w+1]=A.dm(i)
else if(x>2){v[w+1]=A.dm(g)
v[w+2]=A.dm(h)
if(x>3)v[w+3]=A.dm(i)}},
k(d){return"ImageDataFloat16("+this.a+", "+this.b+", "+this.c+")"}}
A.qT.prototype={
hz(d){var x=this,w=x.d
if(d)w=new Float32Array(w.length)
else w=new Float32Array(B.b0(w))
return new A.qT(w,x.a,x.b,x.c)},
c7(){return this.hz(!1)},
gc3(){return C.fX},
gjO(){return C.l_},
gY(d){return D.f5.gY(this.d)},
gmY(){return 32},
gV(d){return A.b6d(this)},
lF(d,e,f,g,h){return A.m5(A.b6d(this),e,f,g,h)},
gt(d){return this.d.byteLength},
gaR(){return 1},
ghE(){return this.a*this.c*4},
iM(d,e,f,g){var x=A.bot(d,e,f,g)
return x},
cu(d,e,f){if(f==null||!(f instanceof A.wh)||f.d!==this)f=A.b6d(this)
f.ev(d,e)
return f},
j4(d,e){return this.cu(d,e,null)},
iQ(d,e,f){var x=this.c,w=this.d
w.$flags&2&&B.c(w)
w[e*this.a*x+d*x]=f},
it(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&B.c(v)
v[w]=f
if(x>2){v[w+1]=g
v[w+2]=h}},
fp(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&B.c(v)
v[w]=f
if(x===2)v[w+1]=i
else if(x>2){v[w+1]=g
v[w+2]=h
if(x>3)v[w+3]=i}},
k(d){return"ImageDataFloat32("+this.a+", "+this.b+", "+this.c+")"},
yX(d,e){var x,w,v,u,t,s,r,q,p=this
if(e==null){x=p.d
D.f5.d1(x,0,x.length,0)
return}x=p.c
w=y.h
v=x===2?B.b([e.geS(),e.gdw()],w):B.b([e.geS(),e.geT(),e.geX(),e.gdw()],w)
u=p.a*p.b*x
for(w=p.d,t=w.$flags|0,s=0;s<u;s+=x)for(r=0;r<x;++r){q=v[r]
t&2&&B.c(w)
w[s+r]=q}}}
A.Hj.prototype={
hz(d){var x=this,w=x.d
if(d)w=new Float64Array(w.length)
else w=new Float64Array(B.b0(w))
return new A.Hj(w,x.a,x.b,x.c)},
c7(){return this.hz(!1)},
gc3(){return C.hP},
gjO(){return C.l_},
gY(d){return D.fu.gY(this.d)},
gt(d){return this.d.byteLength},
gmY(){return 64},
gV(d){return A.b6e(this)},
lF(d,e,f,g,h){return A.m5(A.b6e(this),e,f,g,h)},
gaR(){return 1},
ghE(){return this.a*this.c*8},
iM(d,e,f,g){var x=new Float64Array(4),w=new A.z0(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
x=w
return x},
cu(d,e,f){if(f==null||!(f instanceof A.wi)||f.d!==this)f=A.b6e(this)
f.ev(d,e)
return f},
j4(d,e){return this.cu(d,e,null)},
iQ(d,e,f){var x=this.c,w=this.d
w.$flags&2&&B.c(w)
w[e*this.a*x+d*x]=f},
it(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&B.c(v)
v[w]=f
if(x>2){v[w+1]=g
v[w+2]=h}},
fp(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&B.c(v)
v[w]=f
if(x===2)v[w+1]=i
else if(x>2){v[w+1]=g
v[w+2]=h
if(x>3)v[w+3]=i}},
k(d){return"ImageDataFloat64("+this.a+", "+this.b+", "+this.c+")"}}
A.Hk.prototype={
hz(d){var x=this,w=x.d
if(d)w=new Int16Array(w.length)
else w=new Int16Array(B.b0(w))
return new A.Hk(w,x.a,x.b,x.c)},
c7(){return this.hz(!1)},
gc3(){return C.iY},
gjO(){return C.kZ},
gY(d){return D.i5.gY(this.d)},
gV(d){return A.b6f(this)},
lF(d,e,f,g,h){return A.m5(A.b6f(this),e,f,g,h)},
gt(d){return this.d.byteLength},
gaR(){return 32767},
gmY(){return 16},
ghE(){return this.a*this.c*2},
iM(d,e,f,g){var x=D.n.A(d),w=D.n.A(e),v=D.n.A(f),u=D.n.A(g),t=new Int16Array(4),s=new A.z1(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cu(d,e,f){if(f==null||!(f instanceof A.wj)||f.d!==this)f=A.b6f(this)
f.ev(d,e)
return f},
j4(d,e){return this.cu(d,e,null)},
iQ(d,e,f){var x=this.c,w=this.d,v=D.n.A(f)
w.$flags&2&&B.c(w)
w[e*this.a*x+d*x]=v},
it(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.n.A(f)
v.$flags&2&&B.c(v)
v[w]=u
if(x>2){v[w+1]=D.n.A(g)
v[w+2]=D.n.A(h)}},
fp(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.n.A(f)
v.$flags&2&&B.c(v)
v[w]=u
if(x===2)v[w+1]=D.n.A(i)
else if(x>2){v[w+1]=D.n.A(g)
v[w+2]=D.n.A(h)
if(x>3)v[w+3]=D.n.A(i)}},
k(d){return"ImageDataInt16("+this.a+", "+this.b+", "+this.c+")"}}
A.Hl.prototype={
hz(d){var x=this,w=x.d
if(d)w=new Int32Array(w.length)
else w=new Int32Array(B.b0(w))
return new A.Hl(w,x.a,x.b,x.c)},
c7(){return this.hz(!1)},
gc3(){return C.iZ},
gjO(){return C.kZ},
gY(d){return D.cw.gY(this.d)},
gmY(){return 32},
ghE(){return this.a*this.c*4},
gV(d){return A.b6g(this)},
lF(d,e,f,g,h){return A.m5(A.b6g(this),e,f,g,h)},
gt(d){return this.d.byteLength},
gaR(){return 2147483647},
iM(d,e,f,g){var x=D.n.A(d),w=D.n.A(e),v=D.n.A(f),u=D.n.A(g),t=new Int32Array(4),s=new A.z2(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cu(d,e,f){if(f==null||!(f instanceof A.wk)||f.d!==this)f=A.b6g(this)
f.ev(d,e)
return f},
j4(d,e){return this.cu(d,e,null)},
iQ(d,e,f){var x=this.c,w=this.d,v=D.n.A(f)
w.$flags&2&&B.c(w)
w[e*this.a*x+d*x]=v},
it(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.n.A(f)
v.$flags&2&&B.c(v)
v[w]=u
if(x>2){v[w+1]=D.n.A(g)
v[w+2]=D.n.A(h)}},
fp(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.n.A(f)
v.$flags&2&&B.c(v)
v[w]=u
if(x===2)v[w+1]=D.n.A(i)
else if(x>2){v[w+1]=D.n.A(g)
v[w+2]=D.n.A(h)
if(x>3)v[w+3]=D.n.A(i)}},
k(d){return"ImageDataInt32("+this.a+", "+this.b+", "+this.c+")"}}
A.Hm.prototype={
hz(d){var x=this,w=x.d
if(d)w=new Int8Array(w.length)
else w=new Int8Array(B.b0(w))
return new A.Hm(w,x.a,x.b,x.c)},
c7(){return this.hz(!1)},
gc3(){return C.iX},
gjO(){return C.kZ},
gY(d){return D.jz.gY(this.d)},
ghE(){return this.a*this.c},
gV(d){return A.b6h(this)},
lF(d,e,f,g,h){return A.m5(A.b6h(this),e,f,g,h)},
gt(d){return this.d.byteLength},
gaR(){return 127},
gmY(){return 8},
iM(d,e,f,g){var x=D.n.A(d),w=D.n.A(e),v=D.n.A(f),u=D.n.A(g),t=new Int8Array(4),s=new A.z3(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cu(d,e,f){if(f==null||!(f instanceof A.wl)||f.d!==this)f=A.b6h(this)
f.ev(d,e)
return f},
j4(d,e){return this.cu(d,e,null)},
iQ(d,e,f){var x=this.c,w=this.d,v=D.n.A(f)
w.$flags&2&&B.c(w)
w[e*(this.a*x)+d*x]=v},
it(d,e,f,g,h){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.n.A(f)
v.$flags&2&&B.c(v)
v[w]=u
if(x>2){v[w+1]=D.n.A(g)
v[w+2]=D.n.A(h)}},
fp(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.n.A(f)
v.$flags&2&&B.c(v)
v[w]=u
if(x===2)v[w+1]=D.n.A(i)
else if(x>2){v[w+1]=D.n.A(g)
v[w+2]=D.n.A(h)
if(x>3)v[w+3]=D.n.A(i)}},
k(d){return"ImageDataInt8("+this.a+", "+this.b+", "+this.c+")"}}
A.A5.prototype={
b1f(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&B.as()
this.d=x},
hz(d){var x,w=this,v=w.d
if(d){v===$&&B.a()
v=new Uint8Array(v.length)}else{v===$&&B.a()
v=new Uint8Array(B.b0(v))}x=w.f
x=x==null?null:x.c7()
return new A.A5(v,w.e,x,w.a,w.b,w.c)},
c7(){return this.hz(!1)},
gc3(){return C.eT},
gjO(){return C.fW},
gt(d){var x=this.d
x===$&&B.a()
return x.byteLength},
gaR(){var x=this.f
x=x==null?null:x.gaR()
return x==null?1:x},
gY(d){var x=this.d
x===$&&B.a()
return D.D.gY(x)},
gmY(){return 1},
gV(d){return A.Jg(this)},
lF(d,e,f,g,h){return A.m5(A.Jg(this),e,f,g,h)},
iM(d,e,f,g){var x=new A.z5(4,0)
x.fq(D.n.A(d),D.n.A(e),D.n.A(f),D.n.A(g))
return x},
cu(d,e,f){if(f==null||!(f instanceof A.wm)||f.f!==this)f=A.Jg(this)
f.ev(d,e)
return f},
j4(d,e){return this.cu(d,e,null)},
iQ(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.Jg(w):x).ev(d,e)
w.r.hv(0,f)},
it(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.Jg(w):x).ev(d,e)
w.r.j5(f,g,h)},
fp(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.Jg(w):x).ev(d,e)
w.r.fq(f,g,h,i)},
k(d){return"ImageDataUint1("+this.a+", "+this.b+", "+this.c+")"},
ghE(){return this.e},
gcA(){return this.f}}
A.oJ.prototype={
hz(d){var x,w=this,v=w.d
if(d)v=new Uint16Array(v.length)
else v=new Uint16Array(B.b0(v))
x=w.e
x=x==null?null:x.c7()
return new A.oJ(v,x,w.a,w.b,w.c)},
c7(){return this.hz(!1)},
gc3(){return C.cu},
gjO(){return C.fW},
gY(d){return D.di.gY(this.d)},
gmY(){return 16},
gaR(){var x=this.e
x=x==null?null:x.gaR()
return x==null?65535:x},
ghE(){return this.a*this.c*2},
gV(d){return A.b6i(this)},
lF(d,e,f,g,h){return A.m5(A.b6i(this),e,f,g,h)},
gt(d){return this.d.byteLength},
iM(d,e,f,g){var x=D.n.A(d),w=D.n.A(e),v=D.n.A(f),u=D.n.A(g),t=new Uint16Array(4),s=new A.z6(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cu(d,e,f){if(f==null||!(f instanceof A.wn)||f.d!==this)f=A.b6i(this)
f.ev(d,e)
return f},
j4(d,e){return this.cu(d,e,null)},
iQ(d,e,f){var x=this.c,w=this.d,v=D.n.A(f)
w.$flags&2&&B.c(w)
w[e*this.a*x+d*x]=v},
it(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.n.A(f)
v.$flags&2&&B.c(v)
v[w]=u
if(x>2){v[w+1]=D.n.A(g)
v[w+2]=D.n.A(h)}},
fp(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.n.A(f)
v.$flags&2&&B.c(v)
v[w]=u
if(x===2)v[w+1]=D.n.A(i)
else if(x>2){v[w+1]=D.n.A(g)
v[w+2]=D.n.A(h)
if(x>3)v[w+3]=D.n.A(i)}},
k(d){return"ImageDataUint16("+this.a+", "+this.b+", "+this.c+")"},
gcA(){return this.e}}
A.A6.prototype={
b1g(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&B.as()
this.d=x},
hz(d){var x,w=this,v=w.d
if(d){v===$&&B.a()
v=new Uint8Array(v.length)}else{v===$&&B.a()
v=new Uint8Array(B.b0(v))}x=w.f
x=x==null?null:x.c7()
return new A.A6(v,w.e,x,w.a,w.b,w.c)},
c7(){return this.hz(!1)},
gc3(){return C.fk},
gjO(){return C.fW},
gmY(){return 2},
gY(d){var x=this.d
x===$&&B.a()
return D.D.gY(x)},
gV(d){return A.Jh(this)},
lF(d,e,f,g,h){return A.m5(A.Jh(this),e,f,g,h)},
gt(d){var x=this.d
x===$&&B.a()
return x.byteLength},
gaR(){var x=this.f
x=x==null?null:x.gaR()
return x==null?3:x},
iM(d,e,f,g){var x=new A.z7(4,0)
x.fq(D.n.A(d),D.n.A(e),D.n.A(f),D.n.A(g))
return x},
cu(d,e,f){if(f==null||!(f instanceof A.wo)||f.f!==this)f=A.Jh(this)
f.ev(d,e)
return f},
j4(d,e){return this.cu(d,e,null)},
iQ(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.Jh(w):x).ev(d,e)
w.r.hw(0,f)},
it(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.Jh(w):x).ev(d,e)
w.r.j5(f,g,h)},
fp(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.Jh(w):x).ev(d,e)
w.r.fq(f,g,h,i)},
k(d){return"ImageDataUint2("+this.a+", "+this.b+", "+this.c+")"},
ghE(){return this.e},
gcA(){return this.f}}
A.A7.prototype={
hz(d){var x=this,w=x.d
if(d)w=new Uint32Array(w.length)
else w=new Uint32Array(B.b0(w))
return new A.A7(w,x.a,x.b,x.c)},
c7(){return this.hz(!1)},
gc3(){return C.hQ},
gjO(){return C.fW},
gY(d){return D.aw.gY(this.d)},
ghE(){return this.a*this.c*4},
gmY(){return 32},
gaR(){return 4294967295},
gV(d){return A.b6j(this)},
lF(d,e,f,g,h){return A.m5(A.b6j(this),e,f,g,h)},
gt(d){return this.d.byteLength},
iM(d,e,f,g){var x=D.n.A(d),w=D.n.A(e),v=D.n.A(f),u=D.n.A(g),t=new Uint32Array(4),s=new A.z8(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cu(d,e,f){if(f==null||!(f instanceof A.wp)||f.d!==this)f=A.b6j(this)
f.ev(d,e)
return f},
j4(d,e){return this.cu(d,e,null)},
iQ(d,e,f){var x=this.c,w=this.d,v=D.n.A(f)
w.$flags&2&&B.c(w)
w[e*this.a*x+d*x]=v},
it(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.n.A(f)
v.$flags&2&&B.c(v)
v[w]=u
if(x>2){v[w+1]=D.n.A(g)
v[w+2]=D.n.A(h)}},
fp(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.n.A(f)
v.$flags&2&&B.c(v)
v[w]=u
if(x===2)v[w+1]=D.n.A(i)
else if(x>2){v[w+1]=D.n.A(g)
v[w+2]=D.n.A(h)
if(x>3)v[w+3]=D.n.A(i)}},
k(d){return"ImageDataUint32("+this.a+", "+this.b+", "+this.c+")"}}
A.A8.prototype={
b1h(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&B.as()
this.d=x},
hz(d){var x,w=this,v=w.d
if(d){v===$&&B.a()
v=new Uint8Array(v.length)}else{v===$&&B.a()
v=new Uint8Array(B.b0(v))}x=w.f
x=x==null?null:x.c7()
return new A.A8(v,w.e,x,w.a,w.b,w.c)},
c7(){return this.hz(!1)},
gc3(){return C.fl},
gjO(){return C.fW},
gY(d){var x=this.d
x===$&&B.a()
return D.D.gY(x)},
gV(d){return A.Ji(this)},
lF(d,e,f,g,h){return A.m5(A.Ji(this),e,f,g,h)},
gt(d){var x=this.d
x===$&&B.a()
return x.byteLength},
gaR(){var x=this.f
x=x==null?null:x.gaR()
return x==null?15:x},
gmY(){return 4},
iM(d,e,f,g){var x=D.n.A(d),w=D.n.A(e),v=D.n.A(f),u=D.n.A(g),t=new A.z9(4,new Uint8Array(2))
t.fq(x,w,v,u)
x=t
return x},
cu(d,e,f){if(f==null||!(f instanceof A.wq)||f.e!==this)f=A.Ji(this)
f.ev(d,e)
return f},
j4(d,e){return this.cu(d,e,null)},
iQ(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.Ji(w):x).ev(d,e)
w.r.hx(0,f)},
it(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.Ji(w):x).ev(d,e)
w.r.j5(f,g,h)},
fp(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.Ji(w):x).ev(d,e)
w.r.fq(f,g,h,i)},
k(d){return"ImageDataUint4("+this.a+", "+this.b+", "+this.c+")"},
ghE(){return this.e},
gcA(){return this.f}}
A.nb.prototype={
hz(d){var x,w=this,v=w.d
if(d)v=new Uint8Array(v.length)
else v=new Uint8Array(B.b0(v))
x=w.e
x=x==null?null:x.c7()
return new A.nb(v,x,w.a,w.b,w.c)},
c7(){return this.hz(!1)},
gc3(){return C.a5},
gjO(){return C.fW},
gY(d){return D.D.gY(this.d)},
ghE(){return this.a*this.c},
gmY(){return 8},
gV(d){return A.az6(this)},
lF(d,e,f,g,h){return A.m5(A.az6(this),e,f,g,h)},
gt(d){return this.d.byteLength},
gaR(){var x=this.e
x=x==null?null:x.gaR()
return x==null?255:x},
iM(d,e,f,g){var x=A.bbh(D.n.A(D.n.aM(d,0,255)),D.n.A(D.n.aM(e,0,255)),D.n.A(D.n.aM(f,0,255)),D.n.A(D.n.aM(g,0,255)))
return x},
cu(d,e,f){if(f==null||!(f instanceof A.wr)||f.d!==this)f=A.az6(this)
f.ev(d,e)
return f},
j4(d,e){return this.cu(d,e,null)},
iQ(d,e,f){var x=this.c,w=this.d,v=D.n.A(f)
w.$flags&2&&B.c(w)
w[e*(this.a*x)+d*x]=v},
it(d,e,f,g,h){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.n.A(f)
v.$flags&2&&B.c(v)
v[w]=u
if(x>2){v[w+1]=D.n.A(g)
v[w+2]=D.n.A(h)}},
fp(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.n.A(f)
v.$flags&2&&B.c(v)
v[w]=u
if(x===2)v[w+1]=D.n.A(i)
else if(x>2){v[w+1]=D.n.A(g)
v[w+2]=D.n.A(h)
if(x>3)v[w+3]=D.n.A(i)}},
k(d){return"ImageDataUint8("+this.a+", "+this.b+", "+this.c+")"},
yX(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=e==null?null:e.kl(C.a5),j=l.c
if(j===1){x=k==null?0:D.e.aM(B.aS(k.ga0()),0,255)
j=l.d
D.D.d1(j,0,j.length,x)}else if(j===2){j=k==null
x=j?0:D.e.aM(B.aS(k.ga0()),0,255)
w=j?0:D.e.aM(B.aS(k.ga8()),0,255)
v=J.aiB(D.D.gY(l.d),0,null)
D.di.d1(v,0,v.length,(w<<8|x)>>>0)}else if(j===4){j=k==null
x=j?0:D.e.aM(B.aS(k.ga0()),0,255)
u=j?0:D.e.aM(B.aS(k.gah()),0,255)
t=j?0:D.e.aM(B.aS(k.gaj()),0,255)
w=j?0:D.e.aM(B.aS(k.ga8()),0,255)
s=J.j9(D.D.gY(l.d),0,null)
D.aw.d1(s,0,s.length,(w<<24|t<<16|u<<8|x)>>>0)}else{j=k==null
x=j?0:D.e.aM(B.aS(k.ga0()),0,255)
u=j?0:D.e.aM(B.aS(k.gah()),0,255)
t=j?0:D.e.aM(B.aS(k.gaj()),0,255)
for(r=A.az6(l),j=r.d,q=j.c,p=q>2,q=q>0,j=j.d,o=j.$flags|0;r.q();){if(q){n=r.c
m=D.n.A(D.e.aM(x,0,255))
o&2&&B.c(j)
j[n]=m}if(p){n=r.c
m=D.n.A(D.e.aM(u,0,255))
o&2&&B.c(j)
j[n+1]=m}if(p){n=r.c
m=D.n.A(D.e.aM(t,0,255))
o&2&&B.c(j)
j[n+2]=m}}}},
gcA(){return this.e}}
A.vv.prototype={
J(){return"Interpolation."+this.b}}
A.ays.prototype={}
A.a0C.prototype={
c7(){return new A.a0C(new Uint16Array(B.b0(this.c)),this.a,this.b)},
gc3(){return C.fm},
gaR(){return 1},
dt(d,e,f){var x,w,v=this.b
if(e<v){x=this.c
w=A.dm(f)
x.$flags&2&&B.c(x)
x[d*v+e]=w}},
lI(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=A.dm(e)
x.$flags&2&&B.c(x)
x[d]=w
if(v>2){x[d+1]=A.dm(f)
x[d+2]=A.dm(g)}},
lJ(d,e,f,g,h){var x,w,v=this.b
d*=v
x=this.c
w=A.dm(e)
x.$flags&2&&B.c(x)
x[d]=w
if(v===2)x[d+1]=A.dm(h)
else if(v>2){x[d+1]=A.dm(f)
x[d+2]=A.dm(g)
if(v>3)x[d+3]=A.dm(h)}},
lD(d,e){var x,w=this.b
if(e<w){w=this.c[d*w+e]
x=$.dy
w=(x!=null?x:A.dM())[w]}else w=0
return w},
ei(d){var x=this.c[d*this.b],w=$.dy
return(w!=null?w:A.dM())[x]},
iN(d){var x,w=this.b
if(w===2)return this.ei(d)
if(w<2)return 0
w=this.c[d*w+1]
x=$.dy
return(x!=null?x:A.dM())[w]},
iL(d){var x,w=this.b
if(w===2)return this.ei(d)
if(w<3)return 0
w=this.c[d*w+2]
x=$.dy
return(x!=null?x:A.dM())[w]},
hV(d){var x,w=this.b
if(w<4&&w!==2)return 1
x=w===2?1:3
x=this.c[d*w+x]
w=$.dy
return(w!=null?w:A.dM())[x]},
oP(d,e){return this.dt(d,0,e)},
oO(d,e){if(this.b>2)this.dt(d,1,e)},
oN(d,e){if(this.b>2)this.dt(d,2,e)},
oM(d,e){return this.dt(d,this.b===2?1:3,e)}}
A.a0D.prototype={
c7(){return new A.a0D(new Float32Array(B.b0(this.c)),this.a,this.b)},
gc3(){return C.fX},
gaR(){return 1},
dt(d,e,f){var x,w=this.b
if(e<w){x=this.c
x.$flags&2&&B.c(x)
x[d*w+e]=f}},
lI(d,e,f,g){var x,w=this.b
d*=w
x=this.c
x.$flags&2&&B.c(x)
x[d]=e
if(w>2){x[d+1]=f
x[d+2]=g}},
lJ(d,e,f,g,h){var x,w=this.b
d*=w
x=this.c
x.$flags&2&&B.c(x)
x[d]=e
if(w===2)x[d+1]=h
else if(w>2){x[d+1]=f
x[d+2]=g
if(w>3)x[d+3]=h}},
lD(d,e){var x=this.b
return e<x?this.c[d*x+e]:0},
ei(d){return this.c[d*this.b]},
iN(d){var x=this.b
if(x===2)return this.ei(d)
if(x<2)return 0
return this.c[d*x+1]},
iL(d){var x=this.b
if(x===2)return this.ei(d)
if(x<3)return 0
return this.c[d*x+2]},
hV(d){var x,w=this.b
if(w<4&&w!==2)return 1
x=w===2?1:3
return this.c[d*w+x]},
oP(d,e){return this.dt(d,0,e)},
oO(d,e){if(this.b>2)this.dt(d,1,e)},
oN(d,e){if(this.b>2)this.dt(d,2,e)},
oM(d,e){return this.dt(d,this.b===2?1:3,e)}}
A.a0E.prototype={
c7(){return new A.a0E(new Float64Array(B.b0(this.c)),this.a,this.b)},
gc3(){return C.hP},
gaR(){return 1},
dt(d,e,f){var x,w=this.b
if(e<w){x=this.c
x.$flags&2&&B.c(x)
x[d*w+e]=f}},
lI(d,e,f,g){var x,w=this.b
d*=w
x=this.c
x.$flags&2&&B.c(x)
x[d]=e
if(w>2){x[d+1]=f
x[d+2]=g}},
lJ(d,e,f,g,h){var x,w=this.b
d*=w
x=this.c
x.$flags&2&&B.c(x)
x[d]=e
if(w===2)x[d+1]=h
else if(w>2){x[d+1]=f
x[d+2]=g
if(w>3)x[d+3]=h}},
lD(d,e){var x=this.b
return e<x?this.c[d*x+e]:0},
ei(d){return this.c[d*this.b]},
iN(d){var x=this.b
if(x===2)return this.ei(d)
if(x<2)return 0
return this.c[d*x+1]},
iL(d){var x=this.b
if(x===2)return this.ei(d)
if(x<3)return 0
return this.c[d*x+2]},
hV(d){var x,w=this.b
if(w<4&&w!==2)return 1
x=w===2?1:3
return this.c[d*w+x]},
oP(d,e){return this.dt(d,0,e)},
oO(d,e){if(this.b>2)this.dt(d,1,e)},
oN(d,e){if(this.b>2)this.dt(d,2,e)},
oM(d,e){return this.dt(d,this.b===2?1:3,e)}}
A.a0F.prototype={
c7(){return new A.a0F(new Int16Array(B.b0(this.c)),this.a,this.b)},
gc3(){return C.iY},
gaR(){return 32767},
dt(d,e,f){var x,w,v=this.b
if(e<v){x=this.c
w=D.e.A(f)
x.$flags&2&&B.c(x)
x[d*v+e]=w}},
lI(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.n.A(e)
x.$flags&2&&B.c(x)
x[d]=w
if(v>2){x[d+1]=D.n.A(f)
x[d+2]=D.n.A(g)}},
lJ(d,e,f,g,h){var x,w,v=this.b
d*=v
x=this.c
w=D.n.A(e)
x.$flags&2&&B.c(x)
x[d]=w
if(v===2)x[d+1]=D.n.A(h)
else if(v>2){x[d+1]=D.n.A(f)
x[d+2]=D.n.A(g)
if(v>3)x[d+3]=D.n.A(h)}},
lD(d,e){var x=this.b
return e<x?this.c[d*x+e]:0},
ei(d){return this.c[d*this.b]},
iN(d){var x=this.b
if(x===2)return this.ei(d)
if(x<2)return 0
return this.c[d*x+1]},
iL(d){var x=this.b
if(x===2)return this.ei(d)
if(x<3)return 0
return this.c[d*x+2]},
hV(d){var x,w=this.b
if(w<4&&w!==2)return 32767
x=w===2?1:3
return this.c[d*w+x]},
oP(d,e){return this.dt(d,0,e)},
oO(d,e){if(this.b>2)this.dt(d,1,e)},
oN(d,e){if(this.b>2)this.dt(d,2,e)},
oM(d,e){return this.dt(d,this.b===2?1:3,e)}}
A.a0G.prototype={
c7(){return new A.a0G(new Int32Array(B.b0(this.c)),this.a,this.b)},
gc3(){return C.iZ},
gaR(){return 2147483647},
dt(d,e,f){var x,w,v=this.b
if(e<v){x=this.c
w=D.e.A(f)
x.$flags&2&&B.c(x)
x[d*v+e]=w}},
lI(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.n.A(e)
x.$flags&2&&B.c(x)
x[d]=w
if(v>2){x[d+1]=D.n.A(f)
x[d+2]=D.n.A(g)}},
lJ(d,e,f,g,h){var x,w,v=this.b
d*=v
x=this.c
w=D.n.A(e)
x.$flags&2&&B.c(x)
x[d]=w
if(v===2)x[d+1]=D.n.A(h)
else if(v>2){x[d+1]=D.n.A(f)
x[d+2]=D.n.A(g)
if(v>3)x[d+3]=D.n.A(h)}},
lD(d,e){var x=this.b
return e<x?this.c[d*x+e]:0},
ei(d){return this.c[d*this.b]},
iN(d){var x=this.b
if(x===2)return this.ei(d)
if(x<2)return 0
return this.c[d*x+1]},
iL(d){var x=this.b
if(x===2)return this.ei(d)
if(x<3)return 0
return this.c[d*x+2]},
hV(d){var x,w=this.b
if(w<4&&w!==2)return 2147483647
x=w===2?1:3
return this.c[d*w+x]},
oP(d,e){return this.dt(d,0,e)},
oO(d,e){if(this.b>2)this.dt(d,1,e)},
oN(d,e){if(this.b>2)this.dt(d,2,e)},
oM(d,e){return this.dt(d,this.b===2?1:3,e)}}
A.a0H.prototype={
c7(){return new A.a0H(new Int8Array(B.b0(this.c)),this.a,this.b)},
gc3(){return C.iX},
gaR(){return 127},
dt(d,e,f){var x,w,v=this.b
if(e<v){x=this.c
w=D.e.A(f)
x.$flags&2&&B.c(x)
x[d*v+e]=w}},
lI(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.n.A(e)
x.$flags&2&&B.c(x)
x[d]=w
if(v>2){x[d+1]=D.n.A(f)
x[d+2]=D.n.A(g)}},
lJ(d,e,f,g,h){var x,w,v=this.b
d*=v
x=this.c
w=D.n.A(e)
x.$flags&2&&B.c(x)
x[d]=w
if(v===2)x[d+1]=D.n.A(h)
else if(v>2){x[d+1]=D.n.A(f)
x[d+2]=D.n.A(g)
if(v>3)x[d+3]=D.n.A(h)}},
lD(d,e){var x=this.b
return e<x?this.c[d*x+e]:0},
ei(d){return this.c[d*this.b]},
iN(d){var x=this.b
if(x===2)return this.ei(d)
if(x<2)return 0
return this.c[d*x+1]},
iL(d){var x=this.b
if(x===2)return this.ei(d)
if(x<3)return 0
return this.c[d*x+2]},
hV(d){var x,w=this.b
if(w<4&&w!==2)return 127
x=w===2?1:3
return this.c[d*w+x]},
oP(d,e){return this.dt(d,0,e)},
oO(d,e){if(this.b>2)this.dt(d,1,e)},
oN(d,e){if(this.b>2)this.dt(d,2,e)},
oM(d,e){return this.dt(d,this.b===2?1:3,e)}}
A.a0I.prototype={
c7(){return new A.a0I(new Uint16Array(B.b0(this.c)),this.a,this.b)},
gc3(){return C.cu},
gaR(){return 65535},
dt(d,e,f){var x,w,v=this.b
if(e<v){x=this.c
w=D.e.A(f)
x.$flags&2&&B.c(x)
x[d*v+e]=w}},
lI(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.n.A(e)
x.$flags&2&&B.c(x)
x[d]=w
if(v>2){x[d+1]=D.n.A(f)
x[d+2]=D.n.A(g)}},
lJ(d,e,f,g,h){var x,w,v=this.b
d*=v
x=this.c
w=D.n.A(e)
x.$flags&2&&B.c(x)
x[d]=w
if(v===2)x[d+1]=D.n.A(h)
else if(v>2){x[d+1]=D.n.A(f)
x[d+2]=D.n.A(g)
if(v>3)x[d+3]=D.n.A(h)}},
lD(d,e){var x=this.b
return e<x?this.c[d*x+e]:0},
ei(d){return this.c[d*this.b]},
iN(d){var x=this.b
if(x===2)return this.ei(d)
if(x<2)return 0
return this.c[d*x+1]},
iL(d){var x=this.b
if(x===2)return this.ei(d)
if(x<3)return 0
return this.c[d*x+2]},
hV(d){var x,w=this.b
if(w<4&&w!==2)return 65535
x=w===2?1:3
return this.c[d*w+x]},
oP(d,e){return this.dt(d,0,e)},
oO(d,e){if(this.b>2)this.dt(d,1,e)},
oN(d,e){if(this.b>2)this.dt(d,2,e)},
oM(d,e){return this.dt(d,this.b===2?1:3,e)}}
A.a0J.prototype={
c7(){return new A.a0J(new Uint32Array(B.b0(this.c)),this.a,this.b)},
gc3(){return C.hQ},
gaR(){return 4294967295},
dt(d,e,f){var x,w,v=this.b
if(e<v){x=this.c
w=D.e.A(f)
x.$flags&2&&B.c(x)
x[d*v+e]=w}},
lI(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.n.A(e)
x.$flags&2&&B.c(x)
x[d]=w
if(v>2){x[d+1]=D.n.A(f)
x[d+2]=D.n.A(g)}},
lJ(d,e,f,g,h){var x,w,v=this.b
d*=v
x=this.c
w=D.n.A(e)
x.$flags&2&&B.c(x)
x[d]=w
if(v===2)x[d+1]=D.n.A(h)
else if(v>2){x[d+1]=D.n.A(f)
x[d+2]=D.n.A(g)
if(v>3)x[d+3]=D.n.A(h)}},
lD(d,e){var x=this.b
return e<x?this.c[d*x+e]:0},
ei(d){return this.c[d*this.b]},
iN(d){var x=this.b
if(x===2)return this.ei(d)
if(x<2)return 0
return this.c[d*x+1]},
iL(d){var x=this.b
if(x===2)return this.ei(d)
if(x<3)return 0
return this.c[d*x+2]},
hV(d){var x,w=this.b
if(w<4&&w!==2)return 4294967295
x=w===2?1:3
return this.c[d*w+x]},
oP(d,e){return this.dt(d,0,e)},
oO(d,e){if(this.b>2)this.dt(d,1,e)},
oN(d,e){if(this.b>2)this.dt(d,2,e)},
oM(d,e){return this.dt(d,this.b===2?1:3,e)}}
A.nv.prototype={
c7(){return A.bdW(this)},
gc3(){return C.a5},
gaR(){return 255},
dt(d,e,f){var x,w,v=this.b
if(e<v){x=this.c
w=D.e.A(f)
x.$flags&2&&B.c(x)
x[d*v+e]=w}},
lI(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.n.A(e)
x.$flags&2&&B.c(x)
x[d]=w
if(v>2){x[d+1]=D.n.A(f)
x[d+2]=D.n.A(g)}},
lJ(d,e,f,g,h){var x,w,v=this.b
d*=v
x=this.c
w=D.n.A(e)
x.$flags&2&&B.c(x)
x[d]=w
if(v===2)x[d+1]=D.n.A(h)
else if(v>2){x[d+1]=D.n.A(f)
x[d+2]=D.n.A(g)
if(v>3)x[d+3]=D.n.A(h)}},
lD(d,e){var x=this.b
return e<x?this.c[d*x+e]:0},
ei(d){var x
d*=this.b
x=this.c
if(d>=x.length)return 0
return x[d]},
iN(d){var x=this.b
if(x===2)return this.ei(d)
if(x<2)return 0
d*=x
x=this.c
if(d>=x.length)return 0
return x[d+1]},
iL(d){var x=this.b
if(x===2)return this.ei(d)
if(x<3)return 0
d*=x
x=this.c
if(d>=x.length)return 0
return x[d+2]},
hV(d){var x,w=this.b
if(w<4&&w!==2)return 255
d*=w
x=this.c
if(d>=x.length)return 0
return x[d+(w===2?1:3)]},
oP(d,e){return this.dt(d,0,e)},
oO(d,e){if(this.b>2)this.dt(d,1,e)},
oN(d,e){if(this.b>2)this.dt(d,2,e)},
oM(d,e){return this.dt(d,this.b===2?1:3,e)}}
A.wg.prototype={
c7(){var x=this
return new A.wg(x.a,x.b,x.c,x.d)},
gc3(){return C.fm},
gt(d){return this.d.c},
gcA(){return null},
gaR(){return 1},
gkF(){return this.a},
glc(){return this.b},
ev(d,e){var x,w,v=this
v.a=d
v.b=e
x=v.d
w=x.c
v.c=e*x.a*w+d*w},
gM(){return this},
q(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x,w=this.d
if(e<w.c){w=w.d[this.c+e]
x=$.dy
w=(x!=null?x:A.dM())[w]}else w=0
return w},
l(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=A.dm(f)
v.$flags&2&&B.c(v)
v[x+e]=w}},
gcr(){return this.ga0()},
scr(d){this.sa0(d)},
ga0(){var x,w=this.d
if(w.c>0){w=w.d[this.c]
x=$.dy
w=(x!=null?x:A.dM())[w]}else w=0
return w},
sa0(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=A.dm(d)
v.$flags&2&&B.c(v)
v[x]=w}},
gah(){var x=this.d,w=x.c
if(w===2){x=x.d[this.c]
w=$.dy
x=(w!=null?w:A.dM())[x]}else if(w>1){x=x.d[this.c+1]
w=$.dy
x=(w!=null?w:A.dM())[x]}else x=0
return x},
sah(d){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=A.dm(d)
v.$flags&2&&B.c(v)
v[x+1]=w}},
gaj(){var x=this.d,w=x.c
if(w===2){x=x.d[this.c]
w=$.dy
x=(w!=null?w:A.dM())[x]}else if(w>2){x=x.d[this.c+2]
w=$.dy
x=(w!=null?w:A.dM())[x]}else x=0
return x},
saj(d){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=A.dm(d)
v.$flags&2&&B.c(v)
v[x+2]=w}},
ga8(){var x=this.d,w=x.c
if(w===2){x=x.d[this.c+1]
w=$.dy
x=(w!=null?w:A.dM())[x]}else if(w>3){x=x.d[this.c+3]
w=$.dy
x=(w!=null?w:A.dM())[x]}else x=1
return x},
sa8(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=A.dm(d)
w.$flags&2&&B.c(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=A.dm(d)
w.$flags&2&&B.c(w)
w[v+3]=x}},
geS(){return this.ga0()/1},
seS(d){this.sa0(d)},
geT(){return this.gah()/1},
seT(d){this.sah(d)},
geX(){return this.gaj()/1},
seX(d){this.saj(d)},
gdw(){return this.ga8()/1},
sdw(d){this.sa8(d)},
gfX(){return this.d.c===2?this.ga0():A.f6(this)},
k0(d){var x=this
if(x.d.c>0){x.sa0(d.ga0())
x.sah(d.gah())
x.saj(d.gaj())
x.sa8(d.ga8())}},
j5(d,e,f){var x,w,v=this,u=v.d,t=u.c
if(t>0){u=u.d
x=v.c
w=A.dm(d)
u.$flags&2&&B.c(u)
u[x]=w
if(t>2){u[v.c+1]=A.dm(e)
u[v.c+2]=A.dm(f)}}},
fq(d,e,f,g){var x,w,v=this,u=v.d,t=u.c
if(t>0){u=u.d
x=v.c
w=A.dm(d)
u.$flags&2&&B.c(u)
u[x]=w
if(t===2)u[v.c+1]=A.dm(g)
else if(t>2){u[v.c+1]=A.dm(e)
u[v.c+2]=A.dm(f)
if(t>3)u[v.c+3]=A.dm(g)}}},
gV(d){return new A.e2(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.wg){x=B.P(u,B.m(u).i("n.E"))
x=B.ad(x)
w=B.P(e,B.m(e).i("n.E"))
return x===B.ad(w)}if(y.L.b(e)){x=J.bb(e)
w=u.d
v=w.c
if(x.gt(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gC(d){var x=B.P(this,B.m(this).i("n.E"))
return B.ad(x)},
fc(d,e,f){return A.j3(this,d,e,f,null)},
kl(d){return this.fc(null,d,null)},
$ic7:1,
$icj:1}
A.wh.prototype={
c7(){var x=this
return new A.wh(x.a,x.b,x.c,x.d)},
gt(d){return this.d.c},
gcA(){return null},
gaR(){return 1},
gc3(){return C.fX},
gkF(){return this.a},
glc(){return this.b},
ev(d,e){var x,w,v=this
v.a=d
v.b=e
x=v.d
w=x.c
v.c=e*x.a*w+d*w},
gM(){return this},
q(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x=this.d
return e<x.c?x.d[this.c+e]:0},
l(d,e,f){var x,w=this.d
if(e<w.c){w=w.d
x=this.c
w.$flags&2&&B.c(w)
w[x+e]=f}},
gcr(){return this.ga0()},
scr(d){this.sa0(d)},
ga0(){var x=this.d
return x.c>0?x.d[this.c]:0},
sa0(d){var x,w=this.d
if(w.c>0){w=w.d
x=this.c
w.$flags&2&&B.c(w)
w[x]=d}},
gah(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
sah(d){var x,w=this.d
if(w.c>2){w=w.d
x=this.c
w.$flags&2&&B.c(w)
w[x+1]=d}},
gaj(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
saj(d){var x,w=this.d
if(w.c>2){w=w.d
x=this.c
w.$flags&2&&B.c(w)
w[x+2]=d}},
ga8(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:1
return x},
sa8(d){var x=this.d,w=x.c
if(w===2){x=x.d
w=this.c
x.$flags&2&&B.c(x)
x[w+1]=d}else if(w>3){x=x.d
w=this.c
x.$flags&2&&B.c(x)
x[w+3]=d}},
geS(){return this.ga0()/1},
seS(d){this.sa0(d)},
geT(){return this.gah()/1},
seT(d){this.sah(d)},
geX(){return this.gaj()/1},
seX(d){this.saj(d)},
gdw(){return this.ga8()/1},
sdw(d){this.sa8(d)},
gfX(){return this.d.c===2?this.ga0():A.f6(this)},
k0(d){var x=this
x.sa0(d.ga0())
x.sah(d.gah())
x.saj(d.gaj())
x.sa8(d.ga8())},
j5(d,e,f){var x=this.d,w=x.d,v=this.c
w.$flags&2&&B.c(w)
w[v]=d
if(x.c>2){w[v+1]=e
w[v+2]=f}},
fq(d,e,f,g){var x=this.d,w=x.d,v=this.c
w.$flags&2&&B.c(w)
w[v]=d
x=x.c
if(x===2)w[v+1]=g
else if(x>2){w[v+1]=e
w[v+2]=f
if(x>3)w[v+3]=g}},
gV(d){return new A.e2(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.wh){x=B.P(u,B.m(u).i("n.E"))
x=B.ad(x)
w=B.P(e,B.m(e).i("n.E"))
return x===B.ad(w)}if(y.L.b(e)){x=J.bb(e)
w=u.d
v=w.c
if(x.gt(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gC(d){var x=B.P(this,B.m(this).i("n.E"))
return B.ad(x)},
fc(d,e,f){return A.j3(this,d,e,f,null)},
kl(d){return this.fc(null,d,null)},
$ic7:1,
$icj:1}
A.wi.prototype={
c7(){var x=this
return new A.wi(x.a,x.b,x.c,x.d)},
gt(d){return this.d.c},
gcA(){return null},
gaR(){return 1},
gc3(){return C.hP},
gkF(){return this.a},
glc(){return this.b},
ev(d,e){var x,w,v=this
v.a=d
v.b=e
x=v.d
w=x.c
v.c=e*x.a*w+d*w},
gM(){return this},
q(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x=this.d
return e<x.c?x.d[this.c+e]:0},
l(d,e,f){var x,w=this.d
if(e<w.c){w=w.d
x=this.c
w.$flags&2&&B.c(w)
w[x+e]=f}},
gcr(){return this.ga0()},
scr(d){this.sa0(d)},
ga0(){var x=this.d
return x.c>0?x.d[this.c]:0},
sa0(d){var x,w=this.d
if(w.c>0){w=w.d
x=this.c
w.$flags&2&&B.c(w)
w[x]=d}},
gah(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
sah(d){var x,w=this.d
if(w.c>2){w=w.d
x=this.c
w.$flags&2&&B.c(w)
w[x+1]=d}},
gaj(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
saj(d){var x,w=this.d
if(w.c>2){w=w.d
x=this.c
w.$flags&2&&B.c(w)
w[x+2]=d}},
ga8(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:1
return x},
sa8(d){var x=this.d,w=x.c
if(w===2){x=x.d
w=this.c
x.$flags&2&&B.c(x)
x[w+1]=d}else if(w>3){x=x.d
w=this.c
x.$flags&2&&B.c(x)
x[w+3]=d}},
geS(){return this.ga0()/1},
seS(d){this.sa0(d)},
geT(){return this.gah()/1},
seT(d){this.sah(d)},
geX(){return this.gaj()/1},
seX(d){this.saj(d)},
gdw(){return this.ga8()/1},
sdw(d){this.sa8(d)},
gfX(){return this.d.c===2?this.ga0():A.f6(this)},
k0(d){var x=this
x.sa0(d.ga0())
x.sah(d.gah())
x.saj(d.gaj())
x.sa8(d.ga8())},
j5(d,e,f){var x=this.d,w=x.d,v=this.c
w.$flags&2&&B.c(w)
w[v]=d
if(x.c>2){w[v+1]=e
w[v+2]=f}},
fq(d,e,f,g){var x=this.d,w=x.d,v=this.c
w.$flags&2&&B.c(w)
w[v]=d
x=x.c
if(x===2)w[v+1]=g
else if(x>2){w[v+1]=e
w[v+2]=f
if(x>3)w[v+3]=g}},
gV(d){return new A.e2(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.wi){x=B.P(u,B.m(u).i("n.E"))
x=B.ad(x)
w=B.P(e,B.m(e).i("n.E"))
return x===B.ad(w)}if(y.L.b(e)){x=J.bb(e)
w=u.d
v=w.c
if(x.gt(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gC(d){var x=B.P(this,B.m(this).i("n.E"))
return B.ad(x)},
fc(d,e,f){return A.j3(this,d,e,f,null)},
kl(d){return this.fc(null,d,null)},
$ic7:1,
$icj:1}
A.wj.prototype={
c7(){var x=this
return new A.wj(x.a,x.b,x.c,x.d)},
gt(d){return this.d.c},
gcA(){return null},
gaR(){return 32767},
gc3(){return C.iY},
gkF(){return this.a},
glc(){return this.b},
ev(d,e){var x,w,v=this
v.a=d
v.b=e
x=v.d
w=x.c
v.c=e*x.a*w+d*w},
gM(){return this},
q(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x=this.d
return e<x.c?x.d[this.c+e]:0},
l(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=D.n.A(f)
v.$flags&2&&B.c(v)
v[x+e]=w}},
gcr(){return this.ga0()},
scr(d){this.sa0(d)},
ga0(){var x=this.d
return x.c>0?x.d[this.c]:0},
sa0(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.n.A(d)
v.$flags&2&&B.c(v)
v[x]=w}},
gah(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
sah(d){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.n.A(d)
v.$flags&2&&B.c(v)
v[x+1]=w}},
gaj(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
saj(d){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.n.A(d)
v.$flags&2&&B.c(v)
v[x+2]=w}},
ga8(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:32767
return x},
sa8(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.n.A(d)
w.$flags&2&&B.c(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=D.n.A(d)
w.$flags&2&&B.c(w)
w[v+3]=x}},
geS(){return this.ga0()/32767},
seS(d){this.sa0(d*32767)},
geT(){return this.gah()/32767},
seT(d){this.sah(d*32767)},
geX(){return this.gaj()/32767},
seX(d){this.saj(d*32767)},
gdw(){return this.ga8()/32767},
sdw(d){this.sa8(d*32767)},
gfX(){return this.d.c===2?this.ga0():A.f6(this)},
k0(d){var x=this
x.sa0(d.ga0())
x.sah(d.gah())
x.saj(d.gaj())
x.sa8(d.ga8())},
j5(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.e.A(d)
v.$flags&2&&B.c(v)
v[x]=w
if(u>2){v[x+1]=D.e.A(e)
v[x+2]=D.e.A(f)}}},
fq(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.n.A(d)
v.$flags&2&&B.c(v)
v[x]=w
if(u===2)v[x+1]=D.n.A(g)
else if(u>2){v[x+1]=D.n.A(e)
v[x+2]=D.n.A(f)
if(u>3)v[x+3]=D.n.A(g)}}},
gV(d){return new A.e2(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.wj){x=B.P(u,B.m(u).i("n.E"))
x=B.ad(x)
w=B.P(e,B.m(e).i("n.E"))
return x===B.ad(w)}if(y.L.b(e)){x=J.bb(e)
w=u.d
v=w.c
if(x.gt(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gC(d){var x=B.P(this,B.m(this).i("n.E"))
return B.ad(x)},
fc(d,e,f){return A.j3(this,d,e,f,null)},
kl(d){return this.fc(null,d,null)},
$ic7:1,
$icj:1}
A.wk.prototype={
c7(){var x=this
return new A.wk(x.a,x.b,x.c,x.d)},
gt(d){return this.d.c},
gcA(){return null},
gaR(){return 2147483647},
gc3(){return C.iZ},
gkF(){return this.a},
glc(){return this.b},
ev(d,e){var x,w,v=this
v.a=d
v.b=e
x=v.d
w=x.c
v.c=e*x.a*w+d*w},
gM(){return this},
q(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x=this.d
return e<x.c?x.d[this.c+e]:0},
l(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=D.n.A(f)
v.$flags&2&&B.c(v)
v[x+e]=w}},
gcr(){return this.ga0()},
scr(d){this.sa0(d)},
ga0(){var x=this.d
return x.c>0?x.d[this.c]:0},
sa0(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.n.A(d)
v.$flags&2&&B.c(v)
v[x]=w}},
gah(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
sah(d){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.n.A(d)
v.$flags&2&&B.c(v)
v[x+1]=w}},
gaj(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
saj(d){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.n.A(d)
v.$flags&2&&B.c(v)
v[x+2]=w}},
ga8(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:2147483647
return x},
sa8(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.n.A(d)
w.$flags&2&&B.c(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=D.n.A(d)
w.$flags&2&&B.c(w)
w[v+3]=x}},
geS(){return this.ga0()/2147483647},
seS(d){this.sa0(d*2147483647)},
geT(){return this.gah()/2147483647},
seT(d){this.sah(d*2147483647)},
geX(){return this.gaj()/2147483647},
seX(d){this.saj(d*2147483647)},
gdw(){return this.ga8()/2147483647},
sdw(d){this.sa8(d*2147483647)},
gfX(){return this.d.c===2?this.ga0():A.f6(this)},
k0(d){var x=this
x.sa0(d.ga0())
x.sah(d.gah())
x.saj(d.gaj())
x.sa8(d.ga8())},
j5(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.e.A(d)
v.$flags&2&&B.c(v)
v[x]=w
if(u>2){v[x+1]=D.e.A(e)
v[x+2]=D.e.A(f)}}},
fq(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.n.A(d)
v.$flags&2&&B.c(v)
v[x]=w
if(u===2)v[x+1]=D.n.A(g)
else if(u>2){v[x+1]=D.n.A(e)
v[x+2]=D.n.A(f)
if(u>3)v[x+3]=D.n.A(g)}}},
gV(d){return new A.e2(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.wk){x=B.P(u,B.m(u).i("n.E"))
x=B.ad(x)
w=B.P(e,B.m(e).i("n.E"))
return x===B.ad(w)}if(y.L.b(e)){x=J.bb(e)
w=u.d
v=w.c
if(x.gt(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gC(d){var x=B.P(this,B.m(this).i("n.E"))
return B.ad(x)},
fc(d,e,f){return A.j3(this,d,e,f,null)},
kl(d){return this.fc(null,d,null)},
$ic7:1,
$icj:1}
A.wl.prototype={
c7(){var x=this
return new A.wl(x.a,x.b,x.c,x.d)},
gt(d){return this.d.c},
gcA(){return null},
gaR(){return 127},
gc3(){return C.iX},
gkF(){return this.a},
glc(){return this.b},
ev(d,e){var x,w,v=this
v.a=d
v.b=e
x=v.d
w=x.c
v.c=e*x.a*w+d*w},
gM(){return this},
q(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x=this.d
return e<x.c?x.d[this.c+e]:0},
l(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=D.n.A(f)
v.$flags&2&&B.c(v)
v[x+e]=w}},
gcr(){return this.ga0()},
scr(d){this.sa0(d)},
ga0(){var x=this.d
return x.c>0?x.d[this.c]:0},
sa0(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.n.A(d)
v.$flags&2&&B.c(v)
v[x]=w}},
gah(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
sah(d){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.n.A(d)
v.$flags&2&&B.c(v)
v[x+1]=w}},
gaj(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
saj(d){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.n.A(d)
v.$flags&2&&B.c(v)
v[x+2]=w}},
ga8(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:127
return x},
sa8(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.n.A(d)
w.$flags&2&&B.c(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=D.n.A(d)
w.$flags&2&&B.c(w)
w[v+3]=x}},
geS(){return this.ga0()/127},
seS(d){this.sa0(d*127)},
geT(){return this.gah()/127},
seT(d){this.sah(d*127)},
geX(){return this.gaj()/127},
seX(d){this.saj(d*127)},
gdw(){return this.ga8()/127},
sdw(d){this.sa8(d*127)},
gfX(){return this.d.c===2?this.ga0():A.f6(this)},
k0(d){var x=this
x.sa0(d.ga0())
x.sah(d.gah())
x.saj(d.gaj())
x.sa8(d.ga8())},
j5(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.e.A(d)
v.$flags&2&&B.c(v)
v[x]=w
if(u>2){v[x+1]=D.e.A(e)
v[x+2]=D.e.A(f)}}},
fq(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.n.A(d)
v.$flags&2&&B.c(v)
v[x]=w
if(u===2)v[x+1]=D.n.A(g)
else if(u>2){v[x+1]=D.n.A(e)
v[x+2]=D.n.A(f)
if(u>3)v[x+3]=D.n.A(g)}}},
gV(d){return new A.e2(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.wl){x=B.P(u,B.m(u).i("n.E"))
x=B.ad(x)
w=B.P(e,B.m(e).i("n.E"))
return x===B.ad(w)}if(y.L.b(e)){x=J.bb(e)
w=u.d
v=w.c
if(x.gt(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gC(d){var x=B.P(this,B.m(this).i("n.E"))
return B.ad(x)},
fc(d,e,f){return A.j3(this,d,e,f,null)},
kl(d){return this.fc(null,d,null)},
$ic7:1,
$icj:1}
A.az5.prototype={
q(){var x=this,w=x.a
if(w.gkF()+1>x.d){w.ev(x.b,w.glc()+1)
return w.glc()<=x.e}return w.q()},
gM(){return this.a}}
A.wm.prototype={
c7(){var x=this
return new A.wm(x.a,x.b,x.c,x.d,x.e,x.f)},
gt(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
gcA(){return this.f.f},
gaR(){return this.f.gaR()},
gc3(){return C.eT},
gkF(){return this.a},
glc(){return this.b},
ev(d,e){var x,w,v=this
v.a=d
v.b=e
x=v.f
w=e*x.e
v.e=w
x=d*x.c
v.c=w+D.e.D(x,3)
v.d=x&7},
gM(){return this},
q(){var x,w=this,v=++w.a,u=w.f
if(v===u.a){w.a=0
v=++w.b
w.d=0
w.c=w.e=w.e+u.e
return v<u.b}x=u.c
if(u.f!=null||x===1){if(++w.d>7){w.d=0;++w.c}}else{v*=x
w.d=v&7
w.c=w.e+D.e.D(v,3)}v=w.c
u=u.d
u===$&&B.a()
return v<u.byteLength},
Ix(d){var x,w=this.c,v=7-(this.d+d)
if(v<0){v+=8;++w}x=this.f.d
x===$&&B.a()
if(w>=x.length)return 0
return D.e.dm(x[w],v)&1},
lk(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.Ix(d):0
else x=w.lD(this.Ix(0),d)
return x},
hv(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=7-(this.d+d)
if(w<0){++x
w+=8}v=r.d
v===$&&B.a()
u=v[x]
t=D.e.aM(D.n.A(e),0,1)
s=C.aYs[w]
v=D.e.bo(t,w)
r=r.d
r.$flags&2&&B.c(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.lk(e)},
l(d,e,f){return this.hv(e,f)},
gcr(){return this.Ix(0)},
scr(d){this.hv(0,d)},
ga0(){return this.lk(0)},
sa0(d){this.hv(0,d)},
gah(){return this.gt(0)===2?this.lk(0):this.lk(1)},
sah(d){if(this.f.c!==2)this.hv(1,d)},
gaj(){return this.gt(0)===2?this.lk(0):this.lk(2)},
saj(d){if(this.f.c!==2)this.hv(2,d)},
ga8(){var x=this,w=x.f,v=w.f
if(v!=null)w=v.hV(x.Ix(0))
else{v=w.c
if(v===2)w=x.lk(1)
else w=v<4?w.gaR():x.lk(3)}return w},
sa8(d){this.hv(this.f.c===2?1:3,d)},
geS(){return this.lk(0)/this.f.gaR()},
seS(d){this.hv(0,d*this.f.gaR())},
geT(){return this.gah()/this.f.gaR()},
seT(d){var x=this.f,w=x.gaR()
if(x.c!==2)this.hv(1,d*w)},
geX(){return this.gaj()/this.f.gaR()},
seX(d){var x=this.f,w=x.gaR()
if(x.c!==2)this.hv(2,d*w)},
gdw(){return this.ga8()/this.f.gaR()},
sdw(d){var x=this.f,w=x.gaR()
x=x.c===2?1:3
this.hv(x,d*w)},
gfX(){return this.f.c===2?this.lk(0):A.f6(this)},
k0(d){var x,w=this,v=w.f,u=v.f
if(u!=null)w.hv(0,A.Sq(u,d))
else{w.hv(0,d.ga0())
u=d.gah()
v=v.c===2
x=!v
if(x)w.hv(1,u)
u=d.gaj()
if(x)w.hv(2,u)
u=d.ga8()
w.hv(v?1:3,u)}},
j5(d,e,f){var x=this,w=x.f.c
if(w>0){x.hv(0,d)
if(w>2){x.hv(1,e)
x.hv(2,f)}}},
fq(d,e,f,g){var x=this,w=x.f.c
if(w>0){x.hv(0,d)
if(w===2)x.hv(1,g)
else if(w>2){x.hv(1,e)
x.hv(2,f)
if(w>3)x.hv(3,g)}}},
gV(d){return new A.e2(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.wm){x=B.P(u,B.m(u).i("n.E"))
x=B.ad(x)
w=B.P(e,B.m(e).i("n.E"))
return x===B.ad(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.bb(e)
if(x.gt(e)!==v)return!1
if(u.lk(0)!==x.h(e,0))return!1
if(v>1){if(u.lk(1)!==x.h(e,1))return!1
if(v>2){if(u.lk(2)!==x.h(e,2))return!1
if(v>3)if(u.lk(3)!==x.h(e,3))return!1}}return!0}return!1},
gC(d){var x=B.P(this,B.m(this).i("n.E"))
return B.ad(x)},
fc(d,e,f){return A.j3(this,d,e,f,null)},
kl(d){return this.fc(null,d,null)},
$ic7:1,
$icj:1}
A.wn.prototype={
c7(){var x=this
return new A.wn(x.a,x.b,x.c,x.d)},
gt(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
gcA(){return this.d.e},
gaR(){return this.d.gaR()},
gc3(){return C.cu},
gkF(){return this.a},
glc(){return this.b},
ev(d,e){var x,w,v=this
v.a=d
v.b=e
x=v.d
w=x.c
v.c=e*x.a*w+d*w},
gM(){return this},
q(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c
x+=v.e==null?v.c:1
w.c=x
return x<v.d.length},
h0(d){var x=this.d,w=x.e
if(w!=null)x=w.lD(x.d[this.c],d)
else x=d<x.c?x.d[this.c+d]:0
return x},
h(d,e){return this.h0(e)},
l(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=D.n.A(f)
v.$flags&2&&B.c(v)
v[x+e]=w}},
gcr(){return this.d.d[this.c]},
scr(d){this.sa0(d)},
ga0(){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.ei(x.d[this.c])
return x},
sa0(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.n.A(d)
v.$flags&2&&B.c(v)
v[x]=w}},
gah(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>1?w.d[x.c+1]:0}else w=v.iN(w.d[x.c])
return w},
sah(d){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.n.A(d)
v.$flags&2&&B.c(v)
v[x+1]=w}},
gaj(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>2?w.d[x.c+2]:0}else w=v.iL(w.d[x.c])
return w},
saj(d){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.n.A(d)
v.$flags&2&&B.c(v)
v[x+2]=w}},
ga8(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c+1]
else w=v>3?w.d[x.c+3]:w.gaR()}else w=v.hV(w.d[x.c])
return w},
sa8(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.n.A(d)
w.$flags&2&&B.c(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=D.n.A(d)
w.$flags&2&&B.c(w)
w[v+3]=x}},
geS(){return this.ga0()/this.d.gaR()},
seS(d){this.sa0(d*this.d.gaR())},
geT(){return this.gah()/this.d.gaR()},
seT(d){this.sah(d*this.d.gaR())},
geX(){return this.gaj()/this.d.gaR()},
seX(d){this.saj(d*this.d.gaR())},
gdw(){return this.ga8()/this.d.gaR()},
sdw(d){this.sa8(d*this.d.gaR())},
gfX(){return this.d.c===2?this.ga0():A.f6(this)},
k0(d){var x=this,w=x.d.e
if(w!=null)x.sa0(A.Sq(w,d))
else{x.sa0(d.ga0())
x.sah(d.gah())
x.saj(d.gaj())
x.sa8(d.ga8())}},
j5(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.e.A(d)
v.$flags&2&&B.c(v)
v[x]=w
if(u>2){v[x+1]=D.e.A(e)
v[x+2]=D.e.A(f)}}},
fq(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.n.A(d)
v.$flags&2&&B.c(v)
v[x]=w
if(u===2)v[x+1]=D.n.A(g)
else if(u>2){v[x+1]=D.n.A(e)
v[x+2]=D.n.A(f)
if(u>3)v[x+3]=D.n.A(g)}}},
gV(d){return new A.e2(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.wn){x=B.P(u,B.m(u).i("n.E"))
x=B.ad(x)
w=B.P(e,B.m(e).i("n.E"))
return x===B.ad(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.bb(e)
if(x.gt(e)!==v)return!1
if(u.h0(0)!==x.h(e,0))return!1
if(v>1){if(u.h0(1)!==x.h(e,1))return!1
if(v>2){if(u.h0(2)!==x.h(e,2))return!1
if(v>3)if(u.h0(3)!==x.h(e,3))return!1}}return!0}return!1},
gC(d){var x=B.P(this,B.m(this).i("n.E"))
return B.ad(x)},
fc(d,e,f){return A.j3(this,d,e,f,null)},
kl(d){return this.fc(null,d,null)},
$ic7:1,
$icj:1}
A.wo.prototype={
c7(){var x=this
return new A.wo(x.a,x.b,x.c,x.d,x.e,x.f)},
gt(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
gcA(){return this.f.f},
gaR(){return this.f.gaR()},
gc3(){return C.fk},
gach(){var x=this.f
return x.f!=null?2:x.c<<1>>>0},
gkF(){return this.a},
glc(){return this.b},
ev(d,e){var x,w,v,u=this
u.a=d
u.b=e
x=u.gach()
w=e*u.f.e
u.e=w
v=d*x
u.c=w+D.e.D(v,3)
u.d=v&7},
gM(){return this},
q(){var x=this,w=++x.a,v=x.f
if(w===v.a){x.a=0
w=++x.b
x.d=0
x.c=x.e=x.e+v.e
return w<v.b}if(v.f!=null||v.c===1){if((x.d+=2)>7){x.d=0;++x.c}}else{w*=x.gach()
x.d=w&7
x.c=x.e+D.e.D(w,3)}w=x.c
v=v.d
v===$&&B.a()
return w<v.length},
Iy(d){var x,w=this.c,v=6-(this.d+(d<<1>>>0))
if(v<0){v+=8;++w}x=this.f.d
x===$&&B.a()
return D.e.dm(x[w],v)&3},
ll(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.Iy(d):0
else x=w.lD(this.Iy(0),d)
return x},
hw(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=6-(this.d+(d<<1>>>0))
if(w<0){++x
w+=8}v=r.d
v===$&&B.a()
u=v[x]
t=D.e.aM(D.n.A(e),0,3)
s=C.ar6[D.e.D(w,1)]
v=D.e.bo(t,w)
r=r.d
r.$flags&2&&B.c(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.ll(e)},
l(d,e,f){return this.hw(e,f)},
gcr(){return this.Iy(0)},
scr(d){this.hw(0,d)},
ga0(){return this.ll(0)},
sa0(d){this.hw(0,d)},
gah(){return this.gt(0)===2?this.ll(0):this.ll(1)},
sah(d){if(this.f.c!==2)this.hw(1,d)},
gaj(){return this.gt(0)===2?this.ll(0):this.ll(2)},
saj(d){if(this.f.c!==2)this.hw(2,d)},
ga8(){var x=this,w=x.f,v=w.f
if(v!=null)w=v.hV(x.Iy(0))
else{v=w.c
if(v===2)w=x.ll(1)
else w=v<4?w.gaR():x.ll(3)}return w},
sa8(d){this.hw(this.f.c===2?1:3,d)},
geS(){return this.ll(0)/this.f.gaR()},
seS(d){this.hw(0,d*this.f.gaR())},
geT(){return this.gah()/this.f.gaR()},
seT(d){var x=this.f,w=x.gaR()
if(x.c!==2)this.hw(1,d*w)},
geX(){return this.gaj()/this.f.gaR()},
seX(d){var x=this.f,w=x.gaR()
if(x.c!==2)this.hw(2,d*w)},
gdw(){return this.ga8()/this.f.gaR()},
sdw(d){var x=this.f,w=x.gaR()
x=x.c===2?1:3
this.hw(x,d*w)},
gfX(){return this.f.c===2?this.ll(0):A.f6(this)},
k0(d){var x,w=this,v=w.f,u=v.f
if(u!=null)w.hw(0,A.Sq(u,d))
else{w.hw(0,d.ga0())
u=d.gah()
v=v.c===2
x=!v
if(x)w.hw(1,u)
u=d.gaj()
if(x)w.hw(2,u)
u=d.ga8()
w.hw(v?1:3,u)}},
j5(d,e,f){var x=this,w=x.f.c
if(w>0){x.hw(0,d)
if(w>2){x.hw(1,e)
x.hw(2,f)}}},
fq(d,e,f,g){var x=this,w=x.f.c
if(w>0){x.hw(0,d)
if(w===2)x.hw(1,g)
else if(w>2){x.hw(1,e)
x.hw(2,f)
if(w>3)x.hw(3,g)}}},
gV(d){return new A.e2(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.wo){x=B.P(u,B.m(u).i("n.E"))
x=B.ad(x)
w=B.P(e,B.m(e).i("n.E"))
return x===B.ad(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.bb(e)
if(x.gt(e)!==v)return!1
if(u.ll(0)!==x.h(e,0))return!1
if(v>1){if(u.ll(1)!==x.h(e,1))return!1
if(v>2){if(u.ll(2)!==x.h(e,2))return!1
if(v>3)if(u.ll(3)!==x.h(e,3))return!1}}return!0}return!1},
gC(d){var x=B.P(this,B.m(this).i("n.E"))
return B.ad(x)},
fc(d,e,f){return A.j3(this,d,e,f,null)},
kl(d){return this.fc(null,d,null)},
$ic7:1,
$icj:1}
A.wp.prototype={
c7(){var x=this
return new A.wp(x.a,x.b,x.c,x.d)},
gt(d){return this.d.c},
gcA(){return null},
gaR(){return 4294967295},
gc3(){return C.hQ},
gkF(){return this.a},
glc(){return this.b},
ev(d,e){var x,w,v=this
v.a=d
v.b=e
x=v.d
w=x.c
v.c=e*x.a*w+d*w},
gM(){return this},
q(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x=this.d
return e<x.c?x.d[this.c+e]:0},
l(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=D.n.A(f)
v.$flags&2&&B.c(v)
v[x+e]=w}},
gcr(){return this.ga0()},
scr(d){this.sa0(d)},
ga0(){var x=this.d
return x.c>0?x.d[this.c]:0},
sa0(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.n.A(d)
v.$flags&2&&B.c(v)
v[x]=w}},
gah(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
sah(d){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.n.A(d)
v.$flags&2&&B.c(v)
v[x+1]=w}},
gaj(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
saj(d){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.n.A(d)
v.$flags&2&&B.c(v)
v[x+2]=w}},
ga8(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:4294967295
return x},
sa8(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.n.A(d)
w.$flags&2&&B.c(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=D.n.A(d)
w.$flags&2&&B.c(w)
w[v+3]=x}},
geS(){return this.ga0()/4294967295},
seS(d){this.sa0(d*4294967295)},
geT(){return this.gah()/4294967295},
seT(d){this.sah(d*4294967295)},
geX(){return this.gaj()/4294967295},
seX(d){this.saj(d*4294967295)},
gdw(){return this.ga8()/4294967295},
sdw(d){this.sa8(d*4294967295)},
gfX(){return this.d.c===2?this.ga0():A.f6(this)},
k0(d){var x=this
x.sa0(d.ga0())
x.sah(d.gah())
x.saj(d.gaj())
x.sa8(d.ga8())},
j5(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.e.A(d)
v.$flags&2&&B.c(v)
v[x]=w
if(u>2){v[x+1]=D.e.A(e)
v[x+2]=D.e.A(f)}}},
fq(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.n.A(d)
v.$flags&2&&B.c(v)
v[x]=w
if(u===2)v[x+1]=D.n.A(g)
else if(u>2){v[x+1]=D.n.A(e)
v[x+2]=D.n.A(f)
if(u>3)v[x+3]=D.n.A(g)}}},
gV(d){return new A.e2(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.wp){x=B.P(u,B.m(u).i("n.E"))
x=B.ad(x)
w=B.P(e,B.m(e).i("n.E"))
return x===B.ad(w)}if(y.L.b(e)){x=J.bb(e)
w=u.d
v=w.c
if(x.gt(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gC(d){var x=B.P(this,B.m(this).i("n.E"))
return B.ad(x)},
fc(d,e,f){return A.j3(this,d,e,f,null)},
kl(d){return this.fc(null,d,null)},
$ic7:1,
$icj:1}
A.wq.prototype={
c7(){var x=this
return new A.wq(x.a,x.b,x.c,x.d,x.e)},
gt(d){var x=this.e,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
gcA(){return this.e.f},
gaR(){return this.e.gaR()},
gc3(){return C.fl},
gkF(){return this.a},
glc(){return this.b},
ev(d,e){var x,w,v,u=this
u.a=d
u.b=e
x=u.e
w=x.c*4
v=x.e
if(w===4)x=e*v+D.e.D(d,1)
else if(w===8)x=e*v+d
else{x=e*v
x=w===16?x+(d<<1>>>0):x+D.e.D(d*w,3)}u.c=x
x=d*w
u.d=w>7?x&4:x&7},
gM(){return this},
q(){var x,w,v,u=this,t=u.e
if(++u.a===t.a){u.a=0
x=++u.b
u.d=0
u.c=x*t.e
return x<t.b}w=t.c
x=t.f!=null||w===1
v=u.d
if(x){x=v+4
u.d=x
if(x>7){u.d=0;++u.c}}else{x=u.d=v+(w<<2>>>0)
while(x>7){x-=8
u.d=x;++u.c}}x=u.c
t=t.d
t===$&&B.a()
return x<t.length},
Iz(d){var x,w=this.c,v=4-(this.d+(d<<2>>>0))
if(v<0){v+=8;++w}x=this.e.d
x===$&&B.a()
return D.e.dm(x[w],v)&15},
lm(d){var x=this.e,w=x.f
if(w==null)x=x.c>d?this.Iz(d):0
else x=w.lD(this.Iz(0),d)
return x},
hx(d,e){var x,w,v,u,t,s,r=this.e
if(d>=r.c)return
x=this.c
w=4-(this.d+(d<<2>>>0))
if(w<0){w+=8;++x}v=r.d
v===$&&B.a()
u=v[x]
t=D.e.aM(D.n.A(e),0,15)
s=w===4?15:240
v=D.e.bo(t,w)
r=r.d
r.$flags&2&&B.c(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.lm(e)},
l(d,e,f){return this.hx(e,f)},
gcr(){return this.Iz(0)},
scr(d){this.hx(0,d)},
ga0(){return this.lm(0)},
sa0(d){this.hx(0,d)},
gah(){return this.gt(0)===2?this.lm(0):this.lm(1)},
sah(d){if(this.e.c!==2)this.hx(1,d)},
gaj(){return this.gt(0)===2?this.lm(0):this.lm(2)},
saj(d){if(this.e.c!==2)this.hx(2,d)},
ga8(){var x=this,w=x.e,v=w.f
if(v!=null)w=v.hV(x.Iz(0))
else{v=w.c
if(v===2)w=x.lm(1)
else w=v<4?w.gaR():x.lm(3)}return w},
sa8(d){this.hx(this.e.c===2?1:3,d)},
geS(){return this.lm(0)/this.e.gaR()},
seS(d){this.hx(0,d*this.e.gaR())},
geT(){return this.gah()/this.e.gaR()},
seT(d){var x=this.e,w=x.gaR()
if(x.c!==2)this.hx(1,d*w)},
geX(){return this.gaj()/this.e.gaR()},
seX(d){var x=this.e,w=x.gaR()
if(x.c!==2)this.hx(2,d*w)},
gdw(){return this.ga8()/this.e.gaR()},
sdw(d){var x=this.e,w=x.gaR()
x=x.c===2?1:3
this.hx(x,d*w)},
gfX(){return this.e.c===2?this.lm(0):A.f6(this)},
k0(d){var x,w=this,v=w.e,u=v.f
if(u!=null)w.hx(0,A.Sq(u,d))
else{w.hx(0,d.ga0())
u=d.gah()
v=v.c===2
x=!v
if(x)w.hx(1,u)
u=d.gaj()
if(x)w.hx(2,u)
u=d.ga8()
w.hx(v?1:3,u)}},
j5(d,e,f){var x=this,w=x.e.c
if(w>0){x.hx(0,d)
if(w>2){x.hx(1,e)
x.hx(2,f)}}},
fq(d,e,f,g){var x=this,w=x.e.c
if(w>0){x.hx(0,d)
if(w===2)x.hx(1,g)
else if(w>2){x.hx(1,e)
x.hx(2,f)
if(w>3)x.hx(3,g)}}},
gV(d){return new A.e2(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.wq){x=B.P(u,B.m(u).i("n.E"))
x=B.ad(x)
w=B.P(e,B.m(e).i("n.E"))
return x===B.ad(w)}if(y.L.b(e)){v=u.e.c
x=J.bb(e)
if(x.gt(e)!==v)return!1
if(u.lm(0)!==x.h(e,0))return!1
if(v>1){if(u.lm(1)!==x.h(e,1))return!1
if(v>2){if(u.lm(2)!==x.h(e,2))return!1
if(v>3)if(u.lm(3)!==x.h(e,3))return!1}}return!0}return!1},
gC(d){var x=B.P(this,B.m(this).i("n.E"))
return B.ad(x)},
fc(d,e,f){return A.j3(this,d,e,f,null)},
kl(d){return this.fc(null,d,null)},
$ic7:1,
$icj:1}
A.wr.prototype={
c7(){var x=this
return new A.wr(x.a,x.b,x.c,x.d)},
gt(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
gcA(){return this.d.e},
gaR(){return this.d.gaR()},
gc3(){return C.a5},
gkF(){return this.a},
glc(){return this.b},
ev(d,e){var x,w,v=this
v.a=d
v.b=e
x=v.d
w=x.c
v.c=e*x.a*w+d*w},
gM(){return this},
q(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c
x+=v.e==null?v.c:1
w.c=x
return x<v.d.length},
h0(d){var x=this.d,w=x.e
if(w!=null)x=w.lD(x.d[this.c],d)
else x=d<x.c?x.d[this.c+d]:0
return x},
h(d,e){return this.h0(e)},
l(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=D.n.A(D.n.aM(f,0,255))
v.$flags&2&&B.c(v)
v[x+e]=w}},
gcr(){return this.d.d[this.c]},
scr(d){var x=this.d.d,w=this.c,v=D.n.A(D.n.aM(d,0,255))
x.$flags&2&&B.c(x)
x[w]=v},
ga0(){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.ei(x.d[this.c])
return x},
sa0(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.n.A(D.n.aM(d,0,255))
v.$flags&2&&B.c(v)
v[x]=w}},
gah(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>1?w.d[x.c+1]:0}else w=v.iN(w.d[x.c])
return w},
sah(d){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.n.A(D.n.aM(d,0,255))
v.$flags&2&&B.c(v)
v[x+1]=w}},
gaj(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>2?w.d[x.c+2]:0}else w=v.iL(w.d[x.c])
return w},
saj(d){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.n.A(D.n.aM(d,0,255))
v.$flags&2&&B.c(v)
v[x+2]=w}},
ga8(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c+1]
else w=v>3?w.d[x.c+3]:255}else w=v.hV(w.d[x.c])
return w},
sa8(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.n.A(D.n.aM(d,0,255))
w.$flags&2&&B.c(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=D.n.A(D.n.aM(d,0,255))
w.$flags&2&&B.c(w)
w[v+3]=x}},
geS(){return this.ga0()/this.d.gaR()},
seS(d){this.sa0(d*this.d.gaR())},
geT(){return this.gah()/this.d.gaR()},
seT(d){this.sah(d*this.d.gaR())},
geX(){return this.gaj()/this.d.gaR()},
seX(d){this.saj(d*this.d.gaR())},
gdw(){return this.ga8()/this.d.gaR()},
sdw(d){this.sa8(d*this.d.gaR())},
gfX(){return this.d.c===2?this.ga0():A.f6(this)},
k0(d){var x=this,w=x.d.e
if(w!=null)x.scr(A.Sq(w,d))
else{x.sa0(d.ga0())
x.sah(d.gah())
x.saj(d.gaj())
x.sa8(d.ga8())}},
j5(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.e.A(d)
v.$flags&2&&B.c(v)
v[x]=w
if(u>2){v[x+1]=D.e.A(e)
v[x+2]=D.e.A(f)}}},
fq(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.n.A(d)
v.$flags&2&&B.c(v)
v[x]=w
if(u===2)v[x+1]=D.n.A(g)
else if(u>2){v[x+1]=D.n.A(e)
v[x+2]=D.n.A(f)
if(u>3)v[x+3]=D.n.A(g)}}},
gV(d){return new A.e2(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.wr){x=B.P(u,B.m(u).i("n.E"))
x=B.ad(x)
w=B.P(e,B.m(e).i("n.E"))
return x===B.ad(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.bb(e)
if(x.gt(e)!==v)return!1
if(u.h0(0)!==x.h(e,0))return!1
if(v>1){if(u.h0(1)!==x.h(e,1))return!1
if(v>2){if(u.h0(2)!==x.h(e,2))return!1
if(v>3)if(u.h0(3)!==x.h(e,3))return!1}}return!0}return!1},
gC(d){var x=B.P(this,B.m(this).i("n.E"))
return B.ad(x)},
fc(d,e,f){return A.j3(this,d,e,f,null)},
kl(d){return this.fc(null,d,null)},
$ic7:1,
$icj:1}
A.dp.prototype={
c7(){return new A.dp()},
gkF(){return 0},
glc(){return 0},
gt(d){return 0},
gaR(){return 0},
gc3(){return C.a5},
gcA(){return null},
h(d,e){return 0},
l(d,e,f){},
gcr(){return 0},
scr(d){},
ga0(){return 0},
sa0(d){},
gah(){return 0},
sah(d){},
gaj(){return 0},
saj(d){},
ga8(){return 0},
sa8(d){},
geS(){return 0},
seS(d){},
geT(){return 0},
seT(d){},
geX(){return 0},
seX(d){},
gdw(){return 0},
sdw(d){},
gfX(){return 0},
k0(d){},
j5(d,e,f){},
fq(d,e,f,g){},
ev(d,e){},
gM(){return this},
q(){return!1},
j(d,e){if(e==null)return!1
return e instanceof A.dp},
gC(d){return 0},
gV(d){return new A.e2(this)},
fc(d,e,f){return this},
kl(d){return this.fc(null,d,null)},
$ic7:1,
$icj:1}
A.aYV.prototype={
e_(d){var x=this.f
return this.a_8(d<x?d:x)}}
A.Hn.prototype={
k(d){return"ImageException: "+this.a},
$ici:1}
A.fG.prototype={
gt(d){return this.c-this.d},
h(d,e){return J.q(this.a,this.d+e)},
l(d,e,f){J.dc(this.a,this.d+e,f)
return f},
a3(d,e){var x=this,w=x.a,v=x.e,u=x.d
return A.bF(w,v,x.c-u-e,u+e)},
zP(d,e,f,g){var x=this.a,w=J.d7(x),v=this.d+d
if(f instanceof A.fG)w.ce(x,v,v+e,f.a,f.d+g)
else w.ce(x,v,v+e,y.L.a(f),g)},
M1(d,e,f){return this.zP(d,e,f,0)},
aXH(d,e,f){var x=this.a,w=this.d+d
J.ED(x,w,w+e,f)},
Ok(d,e,f){var x=this,w=f!=null?x.b+f:x.d
return A.bF(x.a,x.e,d,w+e)},
hu(d){return this.Ok(d,0,null)},
Gq(d,e){return this.Ok(d,e,null)},
xm(d,e){return this.Ok(d,0,e)},
bh(){return J.q(this.a,this.d++)},
e_(d){var x=this.hu(d)
this.d=this.d+(x.c-x.d)
return x},
fZ(d){var x,w,v,u,t,s=this
if(d==null){x=B.b([],y.t)
for(w=s.c;v=s.d,v<w;){u=s.a
s.d=v+1
t=J.q(u,v)
if(t===0)return B.fs(x,0,null)
x.push(t)}throw B.f(A.ah("EOF reached without finding string terminator (length: "+B.l(d)+")"))}return B.fs(s.e_(d).cE(),0,null)},
F7(){return this.fZ(null)},
b_9(){var x,w,v,u,t=this,s=B.b([],y.t)
for(x=t.c;w=t.d,w<x;){v=t.a
t.d=w+1
u=J.q(v,w)
if(u===0)return new B.tM(!0).Bo(s,0,null,!0)
s.push(u)}return D.bi.V3(s,!0)},
Z(){var x=this,w=J.q(x.a,x.d++)&255,v=J.q(x.a,x.d++)&255
if(x.e)return w<<8|v
return v<<8|w},
nw(){var x=this,w=J.q(x.a,x.d++)&255,v=J.q(x.a,x.d++)&255,u=J.q(x.a,x.d++)&255
if(x.e)return u|v<<8|w<<16
return w|v<<8|u<<16},
U(){var x=this,w=J.q(x.a,x.d++)&255,v=J.q(x.a,x.d++)&255,u=J.q(x.a,x.d++)&255,t=J.q(x.a,x.d++)&255
if(x.e)return(w<<24|v<<16|u<<8|t)>>>0
return(t<<24|u<<16|v<<8|w)>>>0},
MR(){return A.bEu(this.XA())},
XA(){var x=this,w=J.q(x.a,x.d++)&255,v=J.q(x.a,x.d++)&255,u=J.q(x.a,x.d++)&255,t=J.q(x.a,x.d++)&255,s=J.q(x.a,x.d++)&255,r=J.q(x.a,x.d++)&255,q=J.q(x.a,x.d++)&255,p=J.q(x.a,x.d++)&255
if(x.e)return(D.e.bi(w,56)|D.e.bi(v,48)|D.e.bi(u,40)|D.e.bi(t,32)|s<<24|r<<16|q<<8|p)>>>0
return(D.e.bi(p,56)|D.e.bi(q,48)|D.e.bi(r,40)|D.e.bi(s,32)|t<<24|u<<16|v<<8|w)>>>0},
ai4(d,e,f){var x,w=this,v=w.a
if(y.D.b(v))return w.Ah(e,f)
x=w.b+w.d+e
return J.b4j(v,x,f<=0?w.c:x+f)},
Ah(d,e){var x,w,v=this,u=e==null?v.c-v.d-d:e,t=v.a
if(y.D.b(t)){x=v.d+d
return B.f3(t,x,x+u)}w=v.d+d
w=new Uint8Array(B.b0(J.b4j(t,w,w+u)))
return w},
cE(){return this.Ah(0,null)},
Ne(){var x,w=this,v=w.a
if(y.D.b(v)){x=w.d
return B.bvz(v,x,x+((w.c-x&4294967292)>>>0))}return J.j9(D.D.gY(w.cE()),0,null)}}
A.ay9.prototype={
X(d){var x,w=this,v=w.a
if(v===w.c.length)w.a36(v+1)
v=w.c
x=w.a++
v.$flags&2&&B.c(v)
v[x]=d&255},
d2(d){var x,w=this,v=J.bE(d),u=w.a+v
if(u>w.c.length)w.a36(u)
u=w.c
x=w.a
D.D.dG(u,x,x+v,d)
w.a+=v},
d8(d){var x=this
if(x.b){x.X(D.e.D(d,8)&255)
x.X(d&255)
return}x.X(d&255)
x.X(D.e.D(d,8)&255)},
cX(d){var x=this
if(x.b){x.X(D.e.D(d,24)&255)
x.X(D.e.D(d,16)&255)
x.X(D.e.D(d,8)&255)
x.X(d&255)
return}x.X(d&255)
x.X(D.e.D(d,8)&255)
x.X(D.e.D(d,16)&255)
x.X(D.e.D(d,24)&255)},
b12(d){var x,w=this,v=new Float32Array(1)
v[0]=d
x=J.cH(D.f5.gY(v),0,null)
if(w.b){w.X(x[3])
w.X(x[2])
w.X(x[1])
w.X(x[0])
return}w.X(x[0])
w.X(x[1])
w.X(x[2])
w.X(x[3])},
b13(d){var x,w=this,v=new Float64Array(1)
v[0]=d
x=J.cH(D.fu.gY(v),0,null)
if(w.b){w.X(x[7])
w.X(x[6])
w.X(x[5])
w.X(x[4])
w.X(x[3])
w.X(x[2])
w.X(x[1])
w.X(x[0])
return}w.X(x[0])
w.X(x[1])
w.X(x[2])
w.X(x[3])
w.X(x[4])
w.X(x[5])
w.X(x[6])
w.X(x[7])},
a36(d){var x=this.c,w=Math.max(x.length*3,d+8192),v=new Uint8Array(w)
D.D.dG(v,0,this.a,x)
this.c=v},
gt(d){return this.a}}
A.Bg.prototype={
A(d){var x=this.b
return x===0?0:D.e.bx(this.a,x)},
oE(d){var x=this.b
return x===0?0:this.a/x},
j(d,e){if(e==null)return!1
return e instanceof A.Bg&&this.a===e.a&&this.b===e.b},
gC(d){return B.a0(this.a,this.b,D.c,D.c,D.c,D.c,D.c,D.c,D.c,D.c,D.c,D.c,D.c,D.c,D.c,D.c,D.c,D.c,D.c,D.c)},
k(d){return""+this.a+"/"+this.b}}
A.a0Q.prototype={
k(d){var x=B.H(this).k(0)
return x+": "+this.a},
$ici:1}
A.l1.prototype={
A(d){var x=this
return((D.n.ao(x.a*255)&255)<<24|(D.n.ao(x.b*255)&255)<<16|(D.n.ao(x.c*255)&255)<<8|D.n.ao(x.d*255)&255)>>>0},
k(d){var x=this
return B.H(x).k(0)+"("+B.l(x.b)+", "+B.l(x.c)+", "+B.l(x.d)+", "+B.l(x.a)+")"},
j(d,e){var x=this
if(e==null)return!1
if(x===e)return!0
if(J.a3(e)!==B.H(x))return!1
return e instanceof A.l1&&e.b===x.b&&e.c===x.c&&e.d===x.d&&e.a===x.a},
gC(d){var x=this
return((D.n.ao(x.a*255)&255)<<24|(D.n.ao(x.b*255)&255)<<16|(D.n.ao(x.c*255)&255)<<8|D.n.ao(x.d*255)&255)>>>0}}
A.ayJ.prototype={
J(){return"PdfPageMode."+this.b}}
A.ayD.prototype={
aql(d,e,f,g,h,i){var x,w,v,u,t,s,r=this,q=null,p=$.bn3()
r.e!==$&&B.as()
p=r.e=new A.a0W(p,new A.ayF(r),!1,i,!1)
x=B.b([],y.aJ)
w=y.N
v=y.K
u=A.iO(B.af(["/Type",C.bhC],w,v),v)
t=r.b++
s=y.s
u=new A.a0V(x,r,t,0,u,p,B.b([],s),q,q,0)
t=r.c
t.H(0,u)
v=A.iO(B.af(["/Type",C.bhJ],w,v),v)
x=r.b++
p=new A.a0N(u,f,r,x,0,v,p,B.b([],s),q,q,0)
t.H(0,p)
r.d!==$&&B.as()
r.d=p},
gaTf(){var x,w,v,u=this.as
if(u==null){x=$.b9p()
u=new B.b2(new B.cE(Date.now(),0,!1).ai2())
w=J.hu(32,y.p)
for(v=0;v<32;++v)w[v]=x.mt(256)
u=this.as=new Uint8Array(B.b0(C.a2c.eo(u.a3(u,w)).a))}return u},
gYV(){var x,w,v,u=this,t=u.y
if(t==null){t=B.b([],y.ds)
x=A.AS(null,y.K)
w=u.b++
v=u.e
v===$&&B.a()
v=new A.a0S(t,u,w,0,x,v,B.b([],y.s),null,null,0)
u.c.H(0,v)
u.y=v
t=v}return t},
TD(d,e){return this.aOR(d,!1)},
aOR(d,e){var x=0,w=B.D(y.aT),v=this,u,t,s,r,q,p,o,n,m,l
var $async$TD=B.E(function(f,g){if(f===1)return B.A(g,w)
for(;;)switch(x){case 0:o=v.b
n=A.AS(null,y.K)
m=B.av(y.c)
l=B.b([],y.s)
for(u=v.c.gV(0),t=new B.lm(u,new A.ayE()),s=y.fd,r=n.a;t.q();){q=u.gM()
q.l2()
if(s.b(q))r.l(0,"/Info",new A.dB(q.a,q.b))
m.H(0,q)}p=new A.jt(v.gaTf(),C.bhV,!1)
r.l(0,"/ID",A.wc(B.b([p,p],y.cN),y.bv))
u=v.d
u===$&&B.a()
new A.a1_(n,m,o,l,null,null,0).io(u,d)
return B.B(null,w)}})
return B.C($async$TD,w)},
NS(d){return this.ajt(!1)},
ajt(d){var x=0,w=B.D(y.D),v,u=this
var $async$NS=B.E(function(e,f){if(e===1)return B.A(f,w)
for(;;)switch(x){case 0:v=A.b33(new A.ayG(u,!1),y.D)
x=1
break
case 1:return B.B(v,w)}})
return B.C($async$NS,w)}}
A.ayI.prototype={
geK(){var x,w,v=this.e
if(v==null||v.h(0,C.wm)==null)return C.i6
try{x=J.bau(v.h(0,C.wm),1)
if(x>=0&&x<8){v=C.b7N[x]
return v}return C.i6}catch(w){if(y.j.b(B.ak(w)))return C.i6
else throw w}},
k(d){var x=this,w=null,v=x.a,u=x.b,t=x.e,s=t!=null,r=!s||t.h(0,C.wh)==null?w:D.bi.hN(t.h(0,C.wh)),q=!s||t.h(0,C.wi)==null?w:D.bi.hN(t.h(0,C.wi)),p=!s||t.h(0,C.qm)==null?w:J.aiD(J.q(t.h(0,C.qm),0))/J.aiD(J.q(t.h(0,C.qm),1)),o=!s||t.h(0,C.qn)==null?w:J.aiD(J.q(t.h(0,C.qn),0))/J.aiD(J.q(t.h(0,C.qn),1)),n=!s||t.h(0,C.wj)==null?v:t.h(0,C.wj)
t=!s||t.h(0,C.wk)==null?u:t.h(0,C.wk)
return"width: "+B.l(v)+" height: "+u+"\nexifVersion: "+B.l(r)+" flashpixVersion: "+B.l(q)+"\nxResolution: "+B.l(p)+" yResolution: "+B.l(o)+"\npixelXDimension: "+B.l(n)+" pixelYDimension: "+B.l(t)+"\norientation: "+x.geK().k(0)}}
A.b1.prototype={
J(){return"PdfExifTag."+this.b}}
A.nw.prototype={
k(d){var x=this,w=x.d,v=x.r
return"PdfFontMetrics(left:"+B.l(x.a)+", top:"+B.l(x.b)+", right:"+B.l(w)+", bottom:"+B.l(x.c)+", ascent:"+B.l(x.e)+", descent:"+B.l(x.f)+", advanceWidth:"+B.l(v)+", leftBearing:"+B.l(x.w)+", rightBearing:"+B.l(v-w)+")"},
ad3(d,e,f,g,h,i,j,k){var x=this,w=h==null?x.a:h,v=k==null?x.b:k,u=j==null?x.d:j,t=f==null?x.c:f,s=e==null?x.e:e,r=g==null?x.f:g
return A.J6(d,s,t,r,w,i==null?x.w:i,u,v)},
aRe(d){var x=null
return this.ad3(d,x,x,x,x,x,x,x)},
aF(d,e){var x=this
return x.ad3(x.r*e,x.e*e,x.c*e,x.f*e,x.a*e,x.w*e,x.d*e,x.b*e)}}
A.aHm.prototype={
J(){return"TtfParserName."+this.b}}
A.lj.prototype={
k(d){return"Glyph "+this.a+" "+B.l(this.c)}}
A.a4D.prototype={
k(d){var x=this
return"Bitmap Glyph "+x.c+"x"+x.b+" horiBearingX:"+x.d+" horiBearingY:"+x.e+" horiAdvance:"+x.f+" ascender:"+x.y+" descender:"+x.z}}
A.aHl.prototype={
aqA(d){var x,w,v,u,t,s,r,q,p=this,o=p.a,n=o.getUint16(4,!1)
for(x=p.b,w=p.c,v=0;v<n;++v){u=v*16
t=J.cH(D.b9.gY(o),u+12,4)
s=new B.tM(!1).Bo(t,0,null,!0)
r=o.getUint32(u+20,!1)
q=o.getUint32(u+24,!1)
x.l(0,s,r)
w.l(0,s,q)}p.aH4()
if(x.am("loca")&&x.am("glyf")){p.aHi()
p.aHh()}if(x.am("CBLC")&&x.am("CBDT"))p.aH2()},
gwO(){var x=this.b.h(0,"head")
x.toString
return this.a.getUint16(x+18,!1)},
gWl(){var x=this.b.h(0,"head")
x.toString
return this.a.getInt16(x+50,!1)},
gth(){var x=this.b.h(0,"hhea")
x.toString
return this.a.getInt16(x+4,!1)},
go6(){var x=this.b.h(0,"hhea")
x.toString
return this.a.getInt16(x+6,!1)},
gagL(){var x=this.b.h(0,"hhea")
x.toString
return this.a.getUint16(x+34,!1)},
gjN(){var x=this.aj4(C.bvi)
return x==null?D.e.k(B.eB(this)):x},
aj4(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this.b.h(0,"name")
if(g==null)return null
p=this.a
o=p.getUint16(g+2,!1)
x=p.getUint16(g+4,!1)
n=g+6
w=null
for(m=d.a,l=0;l<o;++l){v=p.getUint16(n,!1)
u=p.getUint16(n+6,!1)
t=p.getUint16(n+8,!1)
s=p.getUint16(n+10,!1)
n+=12
if(J.d(v,1)&&J.d(u,m))try{k=J.cH(D.b9.gY(p),g+x+s,t)
w=new B.tM(!1).Bo(k,0,null,!0)}catch(j){r=B.ak(j)
k=B.l(v)
i=B.l(u)
h=B.l(r)
B.b39("Error: "+k+" "+i+" "+h)}if(J.d(v,3)&&J.d(u,m))try{k=this.avc(J.cH(D.b9.gY(p),g+x+s,t))
return k}catch(j){q=B.ak(j)
k=B.l(v)
i=B.l(u)
h=B.l(q)
B.b39("Error: "+k+" "+i+" "+h)}}return w},
aH4(){var x,w,v,u,t=this,s=t.b.h(0,"cmap")
s.toString
x=t.a
w=x.getUint16(s+2,!1)
for(v=0;v<w;++v){u=s+x.getUint32(s+v*8+8,!1)
switch(x.getUint16(u,!1)){case 0:t.aH5(u+2)
break
case 4:t.aH7(u+2)
break
case 6:t.aH8(u+2)
break
case 12:t.aH6(u+2)
break}}},
aH5(d){var x,w,v,u
for(x=this.a,w=this.d,v=0;v<256;++v){u=x.getUint8(d+v+2)
if(u>0)w.l(0,v,u)}},
aH7(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this.a,g=h.getUint16(d+4,!1)/2|0,f=y.t,e=B.b([],f)
for(x=0;x<g;++x)e.push(h.getUint16(d+x*2+12,!1))
w=B.b([],f)
for(x=0;x<g;++x)w.push(h.getUint16(d+(g+x)*2+14,!1))
v=B.b([],f)
for(u=g*2,x=0;x<g;++x)v.push(h.getUint16(d+(u+x)*2+14,!1))
t=d+g*6+14
s=B.b([],f)
for(x=0;x<g;++x)s.push(h.getUint16(t+x*2,!1))
for(f=g-1,u=this.d,r=0;r<f;++r){q=w[r]
p=e[r]
o=v[r]
n=s[r]
m=t+r*2
for(l=n===0,k=q;k<=p;++k){j=l?D.e.R(o+k,65536):h.getUint16(n+2*(k-q)+m,!1)
u.l(0,k,j)
i=C.Sj.am(k)
if(i){i=C.Sj.h(0,k)
i.toString
u.l(0,i,j)}}}},
aH8(d){var x,w,v,u=this.a,t=u.getUint16(d+4,!1),s=u.getUint16(d+6,!1)
for(x=this.d,w=0;w<s;++w){v=u.getUint16(d+w*2+8,!1)
if(v>0)x.l(0,t+w,v)}},
aH6(d){var x,w,v,u,t,s,r,q=this.a,p=q.getUint32(d+10,!1)
for(x=this.d,w=0;w<p;++w){v=d+w*12
u=q.getUint32(v+14,!1)
t=q.getUint32(v+18,!1)
s=q.getUint32(v+22,!1)
for(r=u;r<=t;++r)x.l(0,r,s+r-u)}},
aHi(){var x,w,v,u,t,s,r,q=this,p=q.b,o=p.h(0,"loca")
o.toString
x=q.a
if(q.gWl()===0){w=x.getUint16(o,!1)*2
v=q.e
u=q.f
t=1
for(;;){s=p.h(0,"maxp")
s.toString
if(!(t<x.getUint16(s+4,!1)+1))break
r=x.getUint16(o+t*2,!1)*2
v.push(w)
u.push(r-w);++t
w=r}}else{w=x.getUint32(o,!1)
v=q.e
u=q.f
t=1
for(;;){s=p.h(0,"maxp")
s.toString
if(!(t<x.getUint16(s+4,!1)+1))break
r=x.getUint32(o+t*4,!1)
v.push(w)
u.push(r-w);++t
w=r}}},
aHh(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.b,d=e.h(0,"glyf")
d.toString
x=e.h(0,"hmtx")
x.toString
w=f.gwO()
v=f.gagL()
u=f.a
t=u.getUint16(x+(v-1)*4,!1)
s=f.e
r=f.r
q=f.f
p=x+v*4
o=0
for(;;){n=e.h(0,"maxp")
n.toString
if(!(o<u.getUint16(n+4,!1)))break
A:{n=o<v
m=n?u.getUint16(x+o*4,!1):t
l=n?u.getInt16(x+o*4+2,!1):u.getInt16(p+(o-v)*2,!1)
if(q[o]===0){r.l(0,o,A.J6(m/w,0,0,0,0,l/w,0,0))
break A}n=d+s[o]
k=u.getInt16(n+2,!1)
j=u.getInt16(n+4,!1)
i=u.getInt16(n+6,!1)
h=u.getInt16(n+8,!1)
n=e.h(0,"hhea")
n.toString
n=u.getInt16(n+4,!1)
g=e.h(0,"hhea")
g.toString
r.l(0,o,A.J6(m/w,n/w,h/w,u.getInt16(g+6,!1)/w,k/w,l/w,i/w,j/w))}++o}},
b_1(d){var x,w,v=this,u="glyf",t=v.b,s=t.h(0,u)
s.toString
x=s+v.e[d]
if(v.f[d]!==0){s=v.c.h(0,u)
s.toString
t=t.h(0,u)
t.toString
t=x>=s+t||x===0}else t=!0
if(t)return new A.lj(d,new Uint8Array(0),D.jk)
w=v.a.getInt16(x,!1)
t=x+10
if(w===-1)return v.aIS(d,x,t)
else return v.aJa(d,x,t,w)},
aJa(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n
for(x=this.a,w=1,v=0;v<g;++v){w=Math.max(w,x.getUint16(f,!1)+1)
f+=2}f+=x.getUint16(f,!1)+2
if(g===0)return new A.lj(d,J.cH(D.b9.gY(x),e,f-e),D.jk)
u=B.b([],y.t)
for(v=0;v<w;++v){t=f+1
s=x.getUint8(f)
u.push(s)
if((s&8)!==0){f=t+1
r=x.getUint8(t)
v+=r
for(;q=r-1,r>0;r=q)u.push(s)}else f=t}for(p=2,o=16,n=0;n<2;++n,p=4,o=32)for(v=0;v<w;++v){s=u[v]
if((s&p)!==0)++f
else if((~s&o)!==0)f+=2}return new A.lj(d,J.cH(D.b9.gY(x),e,f-e),D.jk)},
aIS(d,e,f){var x,w,v,u,t=B.b([],y.t)
for(x=this.a,w=!1,v=32;(v&32)!==0;){v=x.getUint16(f,!1)
u=x.getUint16(f+2,!1)
f+=(v&1)!==0?8:6
if((v&8)!==0)f+=2
else if((v&64)!==0)f+=4
else if((v&128)!==0)f+=8
t.push(u)
if((v&256)!==0)w=!0}if(w)f+=x.getUint16(f,!1)+2
return new A.lj(d,J.cH(D.b9.gY(x),e,f-e),t)},
avc(d){var x,w,v=B.b([],y.t)
for(x=d.length,w=0;w<x;w+=2)v.push((d[w]<<8|d[w+1])>>>0)
return B.fs(v,0,null)},
aH2(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this.b,a6=a5.h(0,"CBLC")
a6.toString
a5=a5.h(0,"CBDT")
a5.toString
x=this.a
w=x.getUint32(a6+4,!1)
v=a6+8
for(u=this.w,t=0;t<w;++t){s=a6+x.getUint32(v,!1)
r=x.getUint32(v+8,!1)
q=x.getInt8(v+12)
p=x.getInt8(v+13)
for(o=s,n=0;n<r;++n){m=x.getUint16(o,!1)
l=x.getUint16(o+2,!1)
k=s+x.getUint32(o+4,!1)
j=x.getUint16(k,!1)
i=x.getUint16(k+2,!1)
h=a5+x.getUint32(k+4,!1)
if(j===1)for(g=i===17,f=m;f<=l;++f){e=h+x.getUint32(k+(f-m+2)*4,!1)
if(g){d=x.getUint8(e)
a0=x.getUint8(e+1)
a1=x.getInt8(e+2)
a2=x.getInt8(e+3)
a3=x.getUint8(e+4)
a4=x.getUint32(e+5,!1)
u.l(0,f,new A.a4D(J.cH(D.b9.gY(x),x.byteOffset+e+9,a4),d,a0,a1,a2,a3,q,p))}}o+=8}v+=48}}}
A.aHn.prototype={
a16(d){var x,w
for(x=0,w=0;w<d.byteLength-3;w+=4)x=x+d.getUint32(w,!1)>>>0
return x},
aNC(d,e){var x,w,v,u,t=d.b,s=J.qe(D.D.gY(t),t.byteOffset,t.byteLength)
for(t=s.$flags|0,x=10,w=32;(w&32)!==0;){if(x+4>s.byteLength)break
w=s.getUint16(x,!1)
v=x+2
u=e.h(0,s.getUint16(v,!1))
if(u!=null){t&2&&B.c(s,10)
s.setUint16(v,u,!1)}x+=(w&1)!==0?8:6
if((w&8)!==0)x+=2
else if((w&64)!==0)x+=4
else if((w&128)!==0)x+=8}},
vj(d){return d+D.e.R(4-D.e.R(d,4),4)},
b0Z(d6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=this,c5="loca",c6="post",c7="hmtx",c8=y.N,c9=B.u(c8,y.D),d0=y.p,d1=B.u(c8,d0),d2=B.u(d0,y.a4),d3=B.u(d0,d0),d4=B.u(d0,d0),d5=B.av(d0)
for(x=d6.length,w=c4.a,v=w.e,u=w.d,t=0;t<d6.length;d6.length===x||(0,B.o)(d6),++t){s=d6[t]
if(s===32){r=u.h(0,s)
r.toString
d2.l(0,r,new A.lj(r,new Uint8Array(0),D.jk))
d3.l(0,s,r)
continue}q=u.h(0,s)
if(q==null)q=0
if(q>=v.length)continue
d3.l(0,s,q)
new A.aHo(c4,d5,d4,d2).$1(q)}p=B.b([],y.bM)
o=B.av(d0)
for(x=d6.length,v=d2.$ti.i("by<2>"),t=0;t<d6.length;d6.length===x||(0,B.o)(d6),++t){s=d6[t]
n=d3.h(0,s)
if(n!=null){m=d2.h(0,n)
if(m!=null)p.push(m)
else if(d2.a!==0){l=new B.by(d2,v).gV(0)
if(!l.q())B.U(B.br())
p.push(l.gM())}else throw B.f(B.fE("Missing glyph for character '"+B.aFA(s)+"' (U+"+D.p.e7(D.p.b0q(D.e.i8(s,16)),4,"0")+") in font "+w.gjN()+". Use a font that includes this codepoint, or strip/normalize the character before passing it to the PDF."))
o.H(0,n)}}D.l.I(p,new B.ao(new B.by(d2,v),new A.aHp(o),v.i("ao<n.E>")))
k=B.u(d0,d0)
for(j=0;j<p.length;++j)k.cH(p[j].a,new A.aHq(j))
for(d0=new B.dA(d4,d4.r,d4.e);d0.q();){x=d0.d
j=k.h(0,x)
if(j==null)throw B.f(B.cm("Missing compound glyph "+B.l(x)+" in subset",null,null))
d4.l(0,x,j)}for(d0=p.length,t=0;x=p.length,t<x;p.length===d0||(0,B.o)(p),++t){m=p[t]
if(m.c.length!==0)c4.aNC(m,d4)}for(i=0,t=0;t<x;++t){d0=i+p[t].b.byteLength
i=d0+D.e.R(4-D.e.R(d0,4),4)}d0=c4.vj(i)
h=new Uint8Array(d0)
c9.l(0,"glyf",h)
d1.l(0,"glyf",i)
d0=w.gWl()
x=p.length+1
if(d0===0){d0=c4.vj(x*2)
c9.l(0,c5,new Uint8Array(d0))
d1.l(0,c5,(p.length+1)*2)}else{d0=c4.vj(x*4)
c9.l(0,c5,new Uint8Array(d0))
d1.l(0,c5,(p.length+1)*4)}d0=c9.h(0,c5)
d0.toString
g=J.eR(D.D.gY(d0))
for(d0=p.length,x=w.a,v=w.b,u=g.$flags|0,f=0,j=0,t=0;t<p.length;p.length===d0||(0,B.o)(p),++t){m=p[t]
r=v.h(0,"head")
r.toString
if(x.getInt16(r+50,!1)===0){r=D.e.au(f,2)
u&2&&B.c(g,10)
g.setUint16(j,r,!1)
j+=2}else{u&2&&B.c(g,11)
g.setUint32(j,f,!1)
j+=4}r=m.b
D.D.ht(h,f,r)
r=f+r.byteLength
f=r+D.e.R(4-D.e.R(r,4),4)}if(w.gWl()===0){d0=D.e.au(f,2)
u&2&&B.c(g,10)
g.setUint16(j,d0,!1)}else{u&2&&B.c(g,11)
g.setUint32(j,f,!1)}for(c8=B.cO(["head","maxp","hhea","OS/2"],c8),c8=B.cx(c8,c8.r,c8.$ti.c),d0=w.c,u=c8.$ti.c;c8.q();){r=c8.d
if(r==null)r=u.a(r)
e=v.h(0,r)
if(e==null)continue
d=d0.h(0,r)
d.toString
c9.l(0,r,new Uint8Array(B.b0(J.cH(D.b9.gY(x),e,d+D.e.R(4-D.e.R(d,4),4)))))
d1.l(0,r,d)}c8=c9.h(0,"head")
c8.toString
c8=J.eR(D.D.gY(c8))
c8.$flags&2&&B.c(c8,11)
c8.setUint32(8,0,!1)
c8=c9.h(0,"maxp")
c8.toString
c8=J.eR(D.D.gY(c8))
d0=p.length
c8.$flags&2&&B.c(c8,10)
c8.setUint16(4,d0,!1)
d0=c9.h(0,"hhea")
d0.toString
d0=J.eR(D.D.gY(d0))
c8=p.length
d0.$flags&2&&B.c(d0,10)
d0.setUint16(34,c8,!1)
c8=v.h(0,c6)
c8.toString
a0=new Uint8Array(B.b0(J.cH(D.b9.gY(x),c8,c4.vj(32))))
c8=J.eR(D.D.gY(a0))
c8.$flags&2&&B.c(c8,11)
c8.setUint32(0,196608,!1)
c9.l(0,c6,a0)
d1.l(0,c6,32)
a1=4*p.length
c8=c4.vj(a1)
a2=new Uint8Array(c8)
c8=v.h(0,c7)
c8.toString
a3=J.eR(D.D.gY(a2))
a4=w.gagL()
a5=x.getUint16(c8+(a4-1)*4,!1)
for(d0=p.length,w=c8+a4*4,v=a3.$flags|0,j=0,t=0;t<p.length;p.length===d0||(0,B.o)(p),++t){u=p[t].a
r=u<a4
a6=r?x.getUint16(c8+u*4,!1):a5
a7=r?x.getInt16(c8+u*4+2,!1):x.getInt16(w+(u-a4)*2,!1)
v&2&&B.c(a3,10)
a3.setUint16(j,a6,!1)
a3.setInt16(j+2,a7,!1)
j+=4}c9.l(0,c7,a2)
d1.l(0,c7,a1)
c8=c4.vj(40)
a8=new Uint8Array(c8)
a9=J.eR(D.D.gY(a8))
a9.$flags&2&&B.c(a9,10)
a9.setUint16(0,0,!1)
a9.setUint16(2,1,!1)
a9.setUint16(4,3,!1)
a9.setUint16(6,10,!1)
a9.setUint32(8,12,!1)
a9.setUint16(12,12,!1)
a9.setUint32(16,28,!1)
a9.setUint32(20,1,!1)
a9.setUint32(24,1,!1)
a9.setUint32(28,32,!1)
a9.setUint32(32,d6.length+31,!1)
a9.setUint32(36,0,!1)
c9.l(0,"cmap",a8)
d1.l(0,"cmap",40)
c8=c4.vj(18)
b0=new Uint8Array(c8)
b1=J.eR(D.D.gY(b0))
b1.$flags&2&&B.c(b1,10)
b1.setUint16(0,0,!1)
b1.setUint16(2,0,!1)
b1.setUint16(4,6,!1)
c9.l(0,"name",b0)
d1.l(0,"name",18)
b2=new A.aM_($.b3Z())
b3=c9.a
c8=b3*16
f=12+c8
e=new DataView(new ArrayBuffer(f))
e.setUint32(0,65536,!1)
e.setUint16(4,b3,!1)
for(b4=1,b5=0;b6=b4*2,b6<=b3;b4=b6)++b5
b7=b4*16
e.setUint16(6,b7,!1)
e.setUint16(8,b5,!1)
e.setUint16(10,c8-b7,!1)
b8=["head","hhea","maxp","OS/2","hmtx","cmap","loca","glyf","name","post"]
for(c8=y.W.i("n.E"),b9=0,c0=0,t=0;t<10;++t){c1=b8[t]
d0=c9.h(0,c1)
d0.toString
c2=B.P(new B.rJ(c1),c8)
x=12+b9*16
e.setUint8(x,c2[0])
e.setUint8(x+1,c2[1])
e.setUint8(x+2,c2[2])
e.setUint8(x+3,c2[3])
e.setUint32(x+4,c4.a16(J.eR(D.D.gY(d0))),!1)
e.setUint32(x+8,f,!1)
w=d1.h(0,c1)
w.toString
e.setUint32(x+12,w,!1)
if(c1==="head")c0=f
f+=d0.byteLength;++b9}b2.H(0,J.c9(D.b9.gY(e)))
for(t=0;t<10;++t){c8=c9.h(0,b8[t])
c8.toString
b2.H(0,J.c9(D.D.gY(c8)))}c3=b2.N9()
c8=c4.a16(J.eR(D.D.gY(c3)))
d0=J.eR(D.D.gY(c3))
d0.$flags&2&&B.c(d0,11)
d0.setUint32(c0+8,2981146554-c8>>>0,!1)
return c3}}
A.kf.prototype={
j2(d,e,f){var x,w,v,u,t,s,r
if(f!=null){e.cp(B.b6(f,32,!1,y.p))
f+=2}e.cp(new B.b2("["))
x=this.a
if(x.length!==0){for(w=f!=null,v=y.p,u=0;u<x.length;++u){t=x[u]
if(w){e.dN(1)
s=e.a
r=e.b++
s.$flags&2&&B.c(s)
s[r]=10
if(!(t instanceof A.cf)&&!(t instanceof A.kf)){s=B.b6(f,32,!1,v)
e.dN(f)
D.D.ht(e.a,e.b,s)
e.b+=f}}else{if(u>0)s=!(t instanceof A.cz||t instanceof A.jt||t instanceof A.kf||t instanceof A.cf)
else s=!1
if(s){e.dN(1)
s=e.a
r=e.b++
s.$flags&2&&B.c(s)
s[r]=32}}t.j2(d,e,f)}if(w)e.ky(10)}if(f!=null)e.cp(B.b6(f-2,32,!1,y.p))
e.cp(new B.b2("]"))},
aie(){var x,w,v,u=this.a
if(u.length<=1)return
x=B.atY(null,null,this.$ti.c,y.x)
for(w=u.length,v=0;v<u.length;u.length===w||(0,B.o)(u),++v)x.l(0,u[v],!0)
D.l.a2(u)
D.l.I(u,new B.bn(x,B.m(x).i("bn<1>")))},
j(d,e){if(e==null)return!1
if(e instanceof A.kf)return this.a===e.a
return!1},
gC(d){return B.eB(this.a)}}
A.aje.prototype={
eo(d){var x,w,v,u,t,s=d.length,r=D.e.au(s+3,4),q=new Uint8Array(r*5+2)
for(x=0,w=0;w<s;){q[x]=0
v=x+1
q[v]=0
q[x+2]=0
q[x+3]=0
q[x+4]=0
r=s-w
switch(r){case 3:u=(d[w]<<24|d[w+1]<<16|d[w+2]<<8|0)>>>0
break
case 2:u=(d[w]<<24|d[w+1]<<16|0)>>>0
break
case 1:u=(d[w]<<24|0)>>>0
break
default:u=(d[w]<<24|d[w+1]<<16|d[w+2]<<8|d[w+3]|0)>>>0}if(u===0&&r>=4){q[x]=122
w+=4
x=v
continue}for(t=4;t>=0;--t){q[x+t]=33+D.e.R(u,85)
u=u/85|0}if(r<4){x+=r+1
break}w+=4
x+=5}v=x+1
q[x]=126
q[v]=62
return D.D.dv(q,0,v+1)}}
A.bN.prototype={
k(d){var x=null,w=new A.wf(new Uint8Array(65536))
this.j2(new A.dU(0,0,this,C.bhU,B.b([],y.s),x,x,0,y.c),w,x)
return B.fs(D.D.dv(w.a,0,w.b),0,x)}}
A.we.prototype={
j2(d,e,f){e.cp(new B.b2("false"))},
j(d,e){if(e==null)return!1
if(e instanceof A.we)return!0
return!1},
gC(d){return 218159}}
A.a0P.prototype={}
A.cf.prototype={
l(d,e,f){this.a.l(0,e,f)},
h(d,e){return this.a.h(0,e)},
j2(d,e,f){var x,w={}
w.a=f
x=f!=null
if(x)e.cp(B.b6(f,32,!1,y.p))
e.cp(C.aI8)
w.b=0
w.c=1
if(x){e.ky(10)
w.a=f+2
x=this.a
w.b=new B.bn(x,B.m(x).i("bn<1>")).j_(0,0,new A.ayB())}this.a.b1(0,new A.ayC(w,this,e,d))
x=w.a
if(x!=null){f=x-2
w.a=f
e.cp(B.b6(f,32,!1,y.p))}e.cp(C.aIs)},
am(d){return this.a.am(d)},
c_(d){var x,w,v,u,t,s
for(x=d.a,w=new B.dA(x,x.r,x.e),v=this.a;w.q();){u=w.d
t=x.h(0,u)
t.toString
s=v.h(0,u)
if(s==null)v.l(0,u,t)
else if(t instanceof A.kf&&s instanceof A.kf){D.l.I(s.a,t.a)
s.aie()}else if(t instanceof A.cf&&s instanceof A.cf)s.c_(t)
else v.l(0,u,t)}},
j(d,e){if(e==null)return!1
if(e instanceof A.cf)return this.a===e.a
return!1},
gC(d){return B.eB(this.a)}}
A.J4.prototype={
j2(d,e,f){var x,w,v=this,u="/Filter",t=A.AS(v.a,y.K),s=t.a
if(s.am(u))x=v.b
else{x=null
if(v.e&&d.d.a!=null){w=new Uint8Array(B.b0(d.d.a.$1(v.b)))
if(w.byteLength<v.b.byteLength){s.l(0,u,C.bhz)
x=w}}}if(x==null){x=v.b
if(v.c){x=new A.aje().eo(x)
s.l(0,u,C.bhy)}}if(v.d&&d.d.b!=null)x=d.d.b.$2(x,d)
s.l(0,"/Length",new A.cP(x.length))
t.j2(d,e,f)
if(f!=null)e.ky(10)
e.cp(new B.b2("stream\n"))
e.cp(x)
e.cp(new B.b2("\nendstream"))}}
A.dB.prototype={
j2(d,e,f){e.cp(new B.b2(""+this.a+" "+this.b+" R"))},
j(d,e){if(e==null)return!1
if(e instanceof A.dB)return this.a===e.a&&this.b===e.b
return!1},
gC(d){return D.e.gC(this.a)+D.e.gC(this.b)}}
A.cz.prototype={
j2(d,e,f){var x,w,v,u,t,s=this.a,r=s.length,q=0
for(;;){if(!(q<r)){x=!0
break}w=s.charCodeAt(q)
v=!0
if(w>=33)if(w<=126)if(w!==35)v=w===47&&q>0||w===91||w===93||w===40||w===60||w===62
if(v){x=!1
break}++q}if(x){e.cp(new B.b2(s))
return}u=B.b([],y.t)
for(s=new B.b2(s),r=y.V,s=new B.bf(s,s.gt(0),r.i("bf<b5.E>")),r=r.i("b5.E");s.q();){v=s.d
if(v==null)v=r.a(v)
t=!0
if(!(v<33))if(!(v>126))if(v!==35)t=v===47&&u.length!==0||v===91||v===93||v===40||v===60||v===62
if(t){u.push(35)
D.l.I(u,new B.b2(D.p.e7(D.e.i8(v,16),2,"0")))}else u.push(v)}e.cp(u)},
j(d,e){if(e==null)return!1
if(e instanceof A.cz)return this.a===e.a
return!1},
gC(d){return D.p.gC(this.a)}}
A.cP.prototype={
j2(d,e,f){A.Ja(e,this.a)},
j(d,e){if(e==null)return!1
if(e instanceof A.cP)return this.a===e.a
return!1},
gC(d){return D.n.gC(this.a)}}
A.fJ.prototype={
j2(d,e,f){var x,w,v,u
for(x=this.a,w=0;w<x.length;++w){if(w>0){e.dN(1)
v=e.a
u=e.b++
v.$flags&2&&B.c(v)
v[u]=32}A.Ja(e,x[w])}},
io(d,e){return this.j2(d,e,null)},
j(d,e){if(e==null)return!1
if(e instanceof A.fJ)return this.a===e.a
return!1},
gC(d){return B.eB(this.a)}}
A.ayQ.prototype={
J(){return"PdfVersion."+this.b}}
A.a0W.prototype={}
A.dU.prototype={
aYZ(d){var x=d.b
d.cp(new B.b2(""+this.a+" "+this.b+" obj\n"))
this.FA(d)
d.cp(new B.b2("endobj\n"))
return x},
FA(d){this.c.j2(this,d,null)
d.ky(10)}}
A.abR.prototype={}
A.wf.prototype={
dN(d){var x,w,v=this.a,u=v.length,t=this.b
if(u-t>=d)return
x=u*2
u=t+d
if(x<u)x=u+65536
w=new Uint8Array(x)
D.D.ht(w,0,v)
this.a=w},
ky(d){var x,w
this.dN(1)
x=this.a
w=this.b++
x.$flags&2&&B.c(x)
x[w]=d},
cp(d){var x=this,w=J.bb(d)
x.dN(w.gt(d))
D.D.ht(x.a,x.b,d)
x.b=x.b+w.gt(d)},
aZS(d){var x,w,v,u,t,s=this
if(d.length===0)s.ky(10)
else for(x=d.split("\n"),w=x.length,v=0;v<w;++v){u=x[v]
if(u.length!==0){t=new B.b2("% "+u+"\n")
s.dN(t.gt(0))
D.D.ht(s.a,s.b,t)
s.b=s.b+t.gt(0)}}}}
A.a0X.prototype={
J(){return"PdfStringFormat."+this.b}}
A.jt.prototype={
aIF(d,e){var x,w,v,u,t
for(x=e.length,w=0;w<x;++w){v=e[w]
switch(v){case 10:d.dN(1)
u=d.a
t=d.b++
u.$flags&2&&B.c(u)
u[t]=92
d.dN(1)
t=d.a
u=d.b++
t.$flags&2&&B.c(t)
t[u]=110
break
case 13:d.dN(1)
u=d.a
t=d.b++
u.$flags&2&&B.c(u)
u[t]=92
d.dN(1)
t=d.a
u=d.b++
t.$flags&2&&B.c(t)
t[u]=114
break
case 9:d.dN(1)
u=d.a
t=d.b++
u.$flags&2&&B.c(u)
u[t]=92
d.dN(1)
t=d.a
u=d.b++
t.$flags&2&&B.c(t)
t[u]=116
break
case 8:d.dN(1)
u=d.a
t=d.b++
u.$flags&2&&B.c(u)
u[t]=92
d.dN(1)
t=d.a
u=d.b++
t.$flags&2&&B.c(t)
t[u]=98
break
case 12:d.dN(1)
u=d.a
t=d.b++
u.$flags&2&&B.c(u)
u[t]=92
d.dN(1)
t=d.a
u=d.b++
t.$flags&2&&B.c(t)
t[u]=102
break
case 40:d.dN(1)
u=d.a
t=d.b++
u.$flags&2&&B.c(u)
u[t]=92
d.dN(1)
t=d.a
u=d.b++
t.$flags&2&&B.c(t)
t[u]=40
break
case 41:d.dN(1)
u=d.a
t=d.b++
u.$flags&2&&B.c(u)
u[t]=92
d.dN(1)
t=d.a
u=d.b++
t.$flags&2&&B.c(t)
t[u]=41
break
case 92:d.dN(1)
u=d.a
t=d.b++
u.$flags&2&&B.c(u)
u[t]=92
d.dN(1)
t=d.a
u=d.b++
t.$flags&2&&B.c(t)
t[u]=92
break
default:d.dN(1)
u=d.a
t=d.b++
u.$flags&2&&B.c(u)
u[t]=v}}},
a6t(d,e){var x,w,v,u,t,s
switch(this.b.a){case 0:d.ky(60)
for(x=e.length,w=0;w<x;++w){v=e[w]
u=v>>>4&15
u=u<10?u+48:u+97-10
d.dN(1)
t=d.a
s=d.b++
t.$flags&2&&B.c(t)
t[s]=u
u=v&15
u=u<10?u+48:u+97-10
d.dN(1)
t=d.a
s=d.b++
t.$flags&2&&B.c(t)
t[s]=u}d.ky(62)
break
case 1:d.ky(40)
this.aIF(d,e)
d.ky(41)
break}},
j2(d,e,f){var x=this
if(!x.c||d.d.b==null)return x.a6t(e,x.a)
x.a6t(e,d.d.b.$2(x.a,d))},
io(d,e){return this.j2(d,e,null)},
j(d,e){if(e==null)return!1
if(e instanceof A.jt)return this.a===e.a
return!1},
gC(d){return B.eB(this.a)}}
A.a0O.prototype={
J(){return"PdfCrossRefEntryType."+this.b}}
A.l2.prototype={
atT(d,e,f){var x,w,v={}
v.a=e
x=new A.ayU(v,d)
w=f[0]
x.$2(w,this.e===C.ql?1:0)
x.$2(f[1],this.c)
x.$2(f[2],this.b)
return v.a},
j(d,e){if(e==null)return!1
if(e instanceof A.l2)return this.c===e.c
return!1},
k(d){var x=this
return""+x.a+" "+x.b+" obj "+x.e.b+" "+x.c},
gC(d){return this.c}}
A.a1_.prototype={
abf(d,e,f){var x,w,v,u,t,s
d.cp(new B.b2(""+e+" "+f.length+"\n"))
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.o)(f),++w){v=f[w]
u=D.p.e7(D.e.k(v.c),10,"0")
t=D.p.e7(D.e.k(v.b),5,"0")
s=v.e===C.ql?" n ":" f "
s=new B.b2(u+" "+t+s)
d.dN(s.gt(0))
D.D.ht(d.a,d.b,s)
d.b=d.b+s.gt(0)
d.dN(1)
s=d.a
t=d.b++
s.$flags&2&&B.c(s)
s[t]=10}},
j2(d,e,f){var x,w,v,u,t,s,r,q,p,o,n=this,m=d.d.d.a
switch(m){case 0:x="1.4"
break
case 1:x="1.5"
break
default:x=null}e.cp(new B.b2("%PDF-"+B.l(x)+"\n"))
e.cp(C.aWC)
e.aZS("https://github.com/DavBfr/dart_pdf")
w=B.b([],y.d)
for(v=n.b,v=B.cx(v,v.r,B.m(v).c),u=v.$ti.c;v.q();){t=v.d
if(t==null)t=u.a(t)
s=e.b
r=t.a
q=t.b
p=new B.b2(""+r+" "+q+" obj\n")
e.dN(p.gt(0))
D.D.ht(e.a,e.b,p)
e.b=e.b+p.gt(0)
t.FA(e)
t=new B.b2("endobj\n")
e.dN(t.gt(0))
D.D.ht(e.a,e.b,t)
e.b=e.b+t.gt(0)
w.push(new A.l2(s,C.ql,r,q))}n.a.a.l(0,"/Root",new A.dB(d.a,d.b))
switch(m){case 0:o=n.aGw(d,e,w)
break
case 1:o=n.aGv(d,e,w)
break
default:o=null}e.cp(new B.b2("startxref\n"+B.l(o)+"\n%%EOF\n"))},
io(d,e){return this.j2(d,e,null)},
aGw(d,e,f){var x,w,v,u,t,s,r,q,p,o=this
D.l.eU(f,new A.ayT())
x=Math.max(o.c,D.l.gaL(f).a+1)
w=B.b([],y.d)
w.push(C.bhW)
v=e.b
e.cp(new B.b2("xref\n"))
for(u=f.length,t=0,s=0,r=0;r<f.length;f.length===u||(0,B.o)(f),++r,s=p){q=f[r]
p=q.a
if(p!==s+1){o.abf(e,t,w)
D.l.a2(w)
t=p}w.push(q)}o.abf(e,t,w)
e.cp(new B.b2("trailer\n"))
u=o.a
u.a.l(0,"/Size",new A.cP(x))
u.j2(d,e,null)
e.ky(10)
return v},
aGv(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=e.b
D.l.eU(f,new A.ayR())
x=Math.max(this.c,D.l.gaL(f).a+1)
w=x+1
f.push(new A.l2(i,C.ql,x,0))
v=this.a.a
v.l(0,"/Type",C.bhH)
v.l(0,"/Size",new A.cP(w))
u=y.t
t=B.b([],u)
t.push(0)
for(s=f.length,r=0,q=0,p=0;p<f.length;f.length===s||(0,B.o)(f),++p,q=o){o=f[p].a
if(o!==q+1){t.push(q-r+1)
t.push(o)
r=o}}t.push(q-r+1)
if(!(t.length===2&&t[0]===0&&t[1]===w))v.l(0,"/Index",A.wd(t))
n=B.b([1,Math.max(1,D.e.au(D.e.gh6(i)+7,8)),1],u)
v.l(0,"/W",A.wd(n))
m=D.l.i4(n,new A.ayS())
u=f.length
l=new DataView(new ArrayBuffer((u+1)*m))
for(k=m,p=0;p<f.length;f.length===u||(0,B.o)(f),++p)k=f[p].atT(l,k,n)
j=e.b
new A.dU(x,0,A.be0(!0,J.c9(D.b9.gY(l)),!1,!1,v),d.d,B.b([],y.s),null,null,0,y.q).aYZ(e)
return j}}
A.abS.prototype={}
A.a0S.prototype={
l2(){var x,w,v
this.uO()
for(x=this.cx,w=this.c.a,v=0;v<x.length;++v)w.l(0,"/a"+v,x[v].aYY())}}
A.ayN.prototype={
J(){return"PdfTextRenderingMode."+this.b}}
A.Dy.prototype={}
A.a0T.prototype={
aU9(){this.e.cp(new B.b2("f "))
this.d.zu$=!0},
oR(){this.e.cp(new B.b2("S "))
this.d.zu$=!0},
acG(){this.e.cp(new B.b2("W n "))},
l4(){var x=this.c
if(!x.ga9(0)){this.e.cp(new B.b2("Q "))
this.b=x.kz(0)}},
hH(){var x,w
this.e.cp(new B.b2("q "))
x=this.b
x===$&&B.a()
w=new B.ce(new Float64Array(16))
w.ec(x.a)
this.c.ib(new A.Dy(w))},
aTk(d,e,f,g,h){var x,w,v
if(g==null)g=d.gbD()
if(h==null)h=d.gaz()*g/d.gbD()
x=this.d
w=x.aef$
v="/I"+d.a
if(!w.am(v))w.l(0,v,d)
w=this.e
w.cp(new B.b2("q "))
switch(d.y2.a){case 0:new A.fJ(B.b([g,0,0,h,e,f],y.n)).io(x,w)
break
case 1:new A.fJ(B.b([-g,0,0,h,g+e,f],y.n)).io(x,w)
break
case 2:new A.fJ(B.b([-g,0,0,-h,g+e,h+f],y.n)).io(x,w)
break
case 3:new A.fJ(B.b([g,0,0,-h,e,h+f],y.n)).io(x,w)
break
case 4:new A.fJ(B.b([0,-h,-g,0,g+e,h+f],y.n)).io(x,w)
break
case 5:new A.fJ(B.b([0,-h,g,0,e,h+f],y.n)).io(x,w)
break
case 6:new A.fJ(B.b([0,h,g,0,e,f],y.n)).io(x,w)
break
case 7:new A.fJ(B.b([0,h,-g,0,g+e,f],y.n)).io(x,w)
break}w.cp(new B.b2(" cm "+v+" Do Q "))
x.zu$=!0},
aTi(d,e,f,g){var x,w,v,u,t,s,r=this,q=e-g
r.mr(d,q)
x=0.551784*f
w=d+x
v=d+f
u=0.551784*g
t=e-u
r.KD(w,q,v,t,v,e)
u=e+u
s=e+g
r.KD(v,u,w,s,d,s)
x=d-x
w=d-f
r.KD(x,s,w,u,w,e)
r.KD(w,t,x,q,d,q)},
aTl(d,e,f,g){var x=this.e
new A.fJ(B.b([d,e,f,g],y.h)).io(this.d,x)
x.cp(new B.b2(" re "))},
DJ(d){this.aTl(d.a,d.b,d.c,d.d)},
aTm(d,e,f,g,h,i,j){var x,w,v,u=this.e
u.cp(new B.b2("BT "))
x=this.d
w=x.aee$
v="/F"+d.a
if(!w.am(v))w.l(0,v,d)
u.cp(new B.b2(v+" "))
A.Ja(u,e)
u.cp(new B.b2(" Tf "))
if(i!=null){A.Ja(u,i)
u.cp(new B.b2(" Tc "))}if(j!==C.wq)u.cp(new B.b2(""+j.a+" Tr "))
new A.fJ(B.b([g,h],y.h)).io(x,u)
u.cp(new B.b2(" Td "))
u.cp(new B.b2("["))
d.Xr(u,f)
u.cp(new B.b2("]TJ "))
u.cp(new B.b2("ET "))
x.zu$=!0},
Zi(d){var x=this.e
new A.fJ(B.b([d.b,d.c,d.d],y.n)).io(this.d,x)
x.cp(new B.b2(" rg "))},
rq(d){var x=this.e
new A.fJ(B.b([d.b,d.c,d.d],y.n)).io(this.d,x)
x.cp(new B.b2(" RG "))},
Zk(d){var x=this.d.x.gYV().cx,w=D.l.eA(x,d)
if(w<0){w=x.length
x.push(d)}this.e.cp(new B.b2("/a"+w+" gs "))},
xb(d){var x=d.a,w=this.e
new A.fJ(B.b([x[0],x[1],x[4],x[5],x[12],x[13]],y.n)).io(this.d,w)
w.cp(new B.b2(" cm "))
w=this.b
w===$&&B.a()
w.a.fK(d)},
nm(d,e){var x=this.e
new A.fJ(B.b([d,e],y.h)).io(this.d,x)
x.cp(new B.b2(" l "))},
mr(d,e){var x=this.e
new A.fJ(B.b([d,e],y.h)).io(this.d,x)
x.cp(new B.b2(" m "))},
KD(d,e,f,g,h,i){var x=this.e
new A.fJ(B.b([d,e,f,g,h,i],y.h)).io(this.d,x)
x.cp(new B.b2(" c "))},
ro(d){var x=this.e
A.Ja(x,d)
x.cp(new B.b2(" w "))},
Zq(d){var x=this.e
A.Ja(x,d)
x.cp(new B.b2(" M "))}}
A.a0N.prototype={
l2(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h="/AcroForm",g="/SigFlags"
i.uO()
x=i.c.a
x.l(0,"/Version",new A.cz("/1.7"))
w=i.cx
x.l(0,"/Pages",new A.dB(w.a,w.b))
w=i.db
if(w!=null)x.l(0,"/Metadata",new A.dB(w.a,w.b))
x.l(0,"/PageMode",new A.cz(C.b9I[i.fr.a]))
v=[]
w=i.x.d
w===$&&B.a()
w=w.cx.cx
u=w.length
t=0
for(;t<w.length;w.length===u||(0,B.o)(w),++t)for(s=w[t].dx,r=0;!1;++r)s[r].gabO().gGr()
if(v.length!==0){w=x.h(0,h)
if(w==null){w=A.AS(null,y.K)
x.l(0,h,w)
x=w}else x=w
w=y.w
w.a(x)
x=x.a
u=y.dt.a(x.h(0,g))
x.l(0,g,new A.cP((D.n.A((u==null?C.lN:u).a)|0)>>>0))
u=x.h(0,"/Fields")
if(u==null){u=A.wc(null,y.K)
x.l(0,"/Fields",u)}y.B.a(u)
s=y.K
q=A.AS(null,s)
for(p=v.length,u=u.a,o=y.N,n=q.a,t=0;t<v.length;v.length===p||(0,B.o)(v),++t){m=v[t]
m.gabO()
l=m.gabO()
k=B.af([l.gqO().gly(),l.gqO().b_f()],o,s)
n.I(0,k)
j=m.b_f()
if(!D.l.n(u,j))u.push(j)}if(n.a!==0)x.l(0,"/DR",A.iO(B.af(["/Font",q],o,w),w))}}}
A.kg.prototype={
l2(){var x,w=this
w.uO()
x=w.c.a
x.l(0,"/Subtype",new A.cz(w.gGr()))
x.l(0,"/Name",new A.cz("/F"+w.a))
x.l(0,"/Encoding",C.bhv)},
xi(d,e){var x,w,v,u
if(d.length===0)return C.lM
try{x=D.nL.eo(d)
v=x
w=new B.aj(v,this.gNQ(),B.e_(v).i("aj<b5.E,nw>"))
v=A.be1(w,e)
return v}catch(u){throw u}},
ZO(d){return this.xi(d,0)},
k(d){return"Font("+this.gjN()+")"},
Xr(d,e){var x
try{new A.jt(D.nL.eo(e),C.jD,!1).io(this,d)}catch(x){throw x}},
gGr(){return this.cx}}
A.a0R.prototype={
l2(){var x,w,v,u,t,s,r,q,p,o=this,n="head"
o.uO()
x=o.cy
w=x.p1
v=o.c.a
v.l(0,"/FontName",new A.cz("/"+w.gjN()))
u=o.cx
v.l(0,"/FontFile2",new A.dB(u.a,u.b))
u=w.a
t=u.getUint32(0,!1)
v.l(0,"/Flags",new A.cP(t===65536?4:32))
s=w.b
r=s.h(0,n)
r.toString
r=D.n.A(u.getInt16(r+36,!1)/w.gwO()*1000)
q=s.h(0,n)
q.toString
q=D.n.A(u.getInt16(q+38,!1)/w.gwO()*1000)
p=s.h(0,n)
p.toString
p=D.n.A(u.getInt16(p+40,!1)/w.gwO()*1000)
s=s.h(0,n)
s.toString
v.l(0,"/FontBBox",A.wd(B.b([r,q,p,D.n.A(u.getInt16(s+42,!1)/w.gwO()*1000)],y.t)))
v.l(0,"/Ascent",new A.cP(D.n.A(x.gth()*1000)))
v.l(0,"/Descent",new A.cP(D.n.A(x.go6()*1000)))
v.l(0,"/ItalicAngle",C.lN)
v.l(0,"/CapHeight",C.bhO)
v.l(0,"/StemV",C.bhR)}}
A.ayH.prototype={}
A.m4.prototype={
J(){return"PdfImageOrientation."+this.b}}
A.J8.prototype={
gbD(){return this.y2.a>=4?this.y1:this.x1},
gaz(){return this.y2.a<4?this.y1:this.x1},
FA(d){this.aml(d)
return}}
A.ed.prototype={
l2(){},
k(d){return B.H(this).k(0)+" "+this.c.k(0)}}
A.AT.prototype={
FA(d){var x=this,w=x.cx
w=A.be0(!0,D.D.dv(w.a,0,w.b),!0,x.cy,x.c.a)
w.j2(x,d,null)
d.ky(10)}}
A.ayK.prototype={
J(){return"PdfPageRotation."+this.b}}
A.Jb.prototype={
aiY(){var x=this,w=A.beb(x.x,!1,null),v=new A.a0T(B.lV(null,y.eL),x,w.cx)
v.b=new A.Dy(B.ec())
x.dy.l(0,w,v)
x.db.push(w)
return v},
l2(){var x,w,v,u,t,s,r,q=this,p="/Contents"
q.ao2()
x=q.x.d
x===$&&B.a()
x=x.cx
w=q.c.a
w.l(0,"/Parent",new A.dB(x.a,x.b))
x=q.cx
w.l(0,"/MediaBox",A.wd(B.b([0,0,x.a,x.b],y.n)))
for(x=q.db,v=x.length,u=q.dy,t=0;t<x.length;x.length===v||(0,B.o)(x),++t){s=x[t]
if(!u.h(0,s).d.zu$)s.y=!1}v=B.a_(x).i("ao<1>")
x=B.P(new B.ao(x,new A.ayL(),v),v.i("n.E"))
r=A.be_(x)
if(w.am(p)){x=w.h(0,p)
x.toString
if(x instanceof A.kf)D.l.wc(r.a,0,new B.dj(x.a,y.du))
else if(x instanceof A.dB)D.l.kY(r.a,0,x)}r.aie()
x=r.a
v=x.length
if(v===1)w.l(0,p,D.l.gal(x))
else if(v!==0)w.l(0,p,r)}}
A.OX.prototype={
l2(){var x,w,v,u,t=this,s="/Resources"
t.uO()
x=y.K
w=A.AS(null,x)
if(t.zu$)w.a.l(0,"/ProcSet",A.wc(C.b5V,y.di))
v=t.aee$
if(v.a!==0)w.a.l(0,"/Font",A.ayz(v))
v=t.aU5$
if(v.a!==0)w.a.l(0,"/Shading",A.ayz(v))
v=t.aU6$
if(v.a!==0)w.a.l(0,"/Pattern",A.ayz(v))
v=t.aef$
if(v.a!==0)w.a.l(0,"/XObject",A.ayz(v))
v=t.x
if(v.y!=null&&!t.c.a.am("/Group")){t.c.a.l(0,"/Group",A.iO(B.af(["/Type",C.bhE,"/S",C.bhN,"/CS",C.wn,"/I",new A.we(!1),"/K",new A.we(!1)],y.N,x),x))
x=v.gYV()
w.a.l(0,"/ExtGState",new A.dB(x.a,x.b))}if(w.a.a!==0){x=t.c.a
if(x.am(s)){u=x.h(0,s)
if(u instanceof A.cf){u.c_(w)
return}}x.l(0,s,w)}}}
A.a0V.prototype={
l2(){var x,w
this.uO()
x=this.cx
w=this.c.a
w.l(0,"/Kids",A.be_(x))
w.l(0,"/Count",new A.cP(x.length))}}
A.AU.prototype={
gGr(){var x=this.p1.a.getUint32(0,!1)
return x===65536?"/Type0":this.cx},
aMC(){var x,w,v,u=this,t=u.k2
t===$&&B.a()
x=t.k3
if(u.p3===x.length)return
t=u.p2
t.a2(0)
for(w=0;v=x.length,w<v;++w)t.cH(x[w],new A.ayO(w))
u.p3=v},
gjN(){return this.p1.gjN()},
gth(){var x=this.p1
return x.gth()/x.gwO()},
go6(){var x=this.p1
return x.go6()/x.gwO()},
AL(d){var x,w,v=this.p1,u=v.d.h(0,d)
if(u==null)return C.lM
x=C.bc6.kP(d)
if(x){w=v.r.h(0,u)
return(w==null?C.lM:w).aRe(0)}v=v.r.h(0,u)
return v==null?C.lM:v},
asy(d){var x,w,v,u=this,t=u.k4
t===$&&B.a()
x=u.p1
w=x.a
t.cx.cp(J.c9(D.b9.gY(w)))
u.k4.c.a.l(0,"/Length1",new A.cP(w.byteLength))
w=d.a
w.l(0,"/BaseFont",new A.cz("/"+x.gjN()))
x=u.k3
x===$&&B.a()
w.l(0,"/FontDescriptor",new A.dB(x.a,x.b))
for(v=32;v<=255;++v){t=u.ok
t===$&&B.a()
t.c.a.push(new A.cP(D.n.A(u.AL(v).r*1000)))}w.l(0,"/FirstChar",new A.cP(32))
w.l(0,"/LastChar",new A.cP(255))
t=u.ok
t===$&&B.a()
w.l(0,"/Widths",new A.dB(t.a,t.b))},
asz(d){var x,w,v,u,t,s,r,q,p,o=this,n=o.p1,m=o.k2
m===$&&B.a()
x=new A.aHn(n).b0Z(m.k3)
m=o.k4
m===$&&B.a()
m.cx.cp(x)
o.k4.c.a.l(0,"/Length1",new A.cP(x.length))
m=n.gjN()
w=o.k4
v=o.k3
v===$&&B.a()
u=o.ok
u===$&&B.a()
t=y.K
s=y.N
r=A.iO(B.af(["/Type",C.wo,"/BaseFont",new A.cz("/"+m),"/FontFile2",new A.dB(w.a,w.b),"/FontDescriptor",new A.dB(v.a,v.b),"/W",A.wc(B.b([C.lN,new A.dB(u.a,u.b)],y.b9),t),"/CIDToGIDMap",C.bhL,"/DW",C.bhP,"/Subtype",C.bhG,"/CIDSystemInfo",A.iO(B.af(["/Supplement",C.lN,"/Registry",new A.jt(A.a0Y("Adobe"),C.jD,!0),"/Ordering",new A.jt(A.a0Y("Identity-H"),C.jD,!0)],s,t),t)],s,t),t)
t=d.a
t.l(0,"/BaseFont",new A.cz("/"+n.gjN()))
t.l(0,"/Encoding",C.bhw)
t.l(0,"/DescendantFonts",A.wc(B.b([r],y.aG),y.w))
n=o.k2
t.l(0,"/ToUnicode",new A.dB(n.a,n.b))
q=o.k2.k3.length-1
for(p=0;p<=q;++p)o.ok.c.a.push(new A.cP(D.n.A(o.AL(o.k2.k3[p]).r*1000)))},
l2(){var x,w,v=this
v.ami()
x=v.p1.a.getUint32(0,!1)
w=v.c
if(x===65536)v.asz(w)
else v.asy(w)},
Xr(d,e){var x,w,v,u,t,s,r=this,q="0123456789abcdef",p=r.p1.a.getUint32(0,!1)
if(p!==65536)return r.amj(d,e)
r.aMC()
d.ky(60)
for(p=new B.a2H(e),x=r.p2;p.q();){w=p.d
v=x.h(0,w)
if(v==null){u=r.k2
u===$&&B.a()
u=u.k3
v=u.length
if(v>65535)throw B.f(B.bg("A Type0 font cannot encode more than 65536 CIDs"))
u.push(w)
x.l(0,w,v);++r.p3}u=D.e.D(v,12)
d.dN(1)
t=d.a
s=d.b++
t.$flags&2&&B.c(t)
t[s]=q.charCodeAt(u&15)
u=D.e.D(v,8)
d.dN(1)
s=d.a
t=d.b++
s.$flags&2&&B.c(s)
s[t]=q.charCodeAt(u&15)
u=D.e.D(v,4)
d.dN(1)
t=d.a
s=d.b++
t.$flags&2&&B.c(t)
t[s]=q.charCodeAt(u&15)
d.dN(1)
u=d.a
s=d.b++
u.$flags&2&&B.c(u)
u[s]=q.charCodeAt(v&15)}d.ky(62)},
xi(d,e){if(d.length===0||this.p1.a.getUint32(0,!1)!==65536)return this.amk(d,e)
return A.be1(B.nl(new B.rJ(d),this.gNQ(),y.W.i("n.E"),y.R),e)},
ZO(d){return this.xi(d,0)},
WC(d){return this.p1.d.am(d)}}
A.a0Z.prototype={
aOo(d){var x
if(d<0||d>1114111)throw B.f(A.J5("Invalid Unicode codepoint: "+d))
if(d<=65535)return D.p.e7(D.e.i8(d,16).toUpperCase(),4,"0")
x=d-65536
return D.e.i8(55296+D.e.D(x,10),16).toUpperCase()+D.e.i8(56320+(x&1023),16).toUpperCase()},
l2(){var x,w,v,u,t,s,r,q=this,p=q.cx
p.cp(new B.b2("/CIDInit/ProcSet\nfindresource begin\n12 dict begin\nbegincmap\n/CIDSystemInfo<<\n/Registry (Adobe)\n/Ordering (UCS)\n/Supplement 0\n>> def\n/CMapName/Adobe-Identity-UCS def\n/CMapType 2 def\n1 begincodespacerange\n<0000> <FFFF>\nendcodespacerange\n"))
for(x=q.k3,w=0;v=x.length,w<v;w=u){u=w+100
if(u<v)v=u
t=new B.b2(""+(v-w)+" beginbfchar\n")
p.dN(t.gt(0))
D.D.ht(p.a,p.b,t)
p.b=p.b+t.gt(0)
for(s=w;s<v;++s){r=x[s]
t=new B.b2("<"+D.p.e7(D.e.i8(s,16).toUpperCase(),4,"0")+"> <"+q.aOo(r)+">\n")
p.dN(t.gt(0))
D.D.ht(p.a,p.b,t)
p.b=p.b+t.gt(0)}t=new B.b2("endbfchar\n")
p.dN(t.gt(0))
D.D.ht(p.a,p.b,t)
p.b=p.b+t.gt(0)}p.cp(new B.b2("endcmap\nCMapName currentdict /CMap defineresource pop\nend\nend"))
q.uO()}}
A.AV.prototype={
aqn(d,e,f){this.c.a.l(0,"/Subtype",new A.cz(e))}}
A.a0U.prototype={
k(d){var x=this
return B.H(x).k(0)+" "+B.l(x.a)+"x"+B.l(x.b)+" margins:"+B.l(x.e)+", "+B.l(x.c)+", "+B.l(x.f)+", "+B.l(x.d)},
j(d,e){var x=this
if(e==null)return!1
if(!(e instanceof A.a0U))return!1
return e.a===x.a&&e.b===x.b&&e.e===x.e&&e.c===x.c&&e.f===x.f&&e.d===x.d},
gC(d){return D.p.gC(this.k(0))}}
A.dJ.prototype={
k(d){return"PdfPoint("+B.l(this.a)+", "+B.l(this.b)+")"}}
A.b6b.prototype={
k(d){var x=this.a,w=this.b
return"Image "+x+"x"+w+" "+x*w*4+" bytes"}}
var z=a.updateTypes(["~(fG)","fl?()","j(j,jH,j)","j([j])","Gb?()","~(vx,vs,j)","~(j,j,j,j,j,ft)","~(p,iJ)","fl()","~(j,y)","y(ed<bN>)","j(l2,l2)","T<j>(T<j>{level:j?,windowBits:j})","~(j,f8)","oi?()","zT?()","~(j)","j(j,ml)","ml?(p)","j(j,ml?)","LT?()","CD?()","fG()","ft(ft,dU<bN>)","y(lj)","dB(dU<bN>)","cP(az)","bu<p,dB>(p,dU<bN>)","nw(j)"])
A.asH.prototype={
$2(d,e){var x=A.bcv(e)
this.a.a.l(0,d,x)
return x},
$S:z+7}
A.asI.prototype={
$2(d,e){var x=e.c7()
this.a.a.l(0,d,x)
return x},
$S:z+13}
A.asJ.prototype={
$2(d,e){var x=A.bcv(e)
this.a.b.a.l(0,d,x)
return x},
$S:z+7}
A.aka.prototype={
$0(){return this.a.as1(this.b)},
$S:z+14}
A.ak8.prototype={
$0(){return this.a.as0(this.b)},
$S:z+8}
A.ak7.prototype={
$4(d,e,f,g){var x,w,v=this,u=v.a
if(u.a<v.c){x=v.b.c&&v.d.ch!=null
w=v.e
if(x){x=v.d
w.fq(x.ch.ei(d),x.ch.iN(d),x.ch.iL(d),x.ch.hV(d))}else w.fq(d,e,f,g)
w.q();++u.a}},
$S:723}
A.ak9.prototype={
$0(){return this.a.as_(this.b,this.c)},
$S:z+1}
A.apv.prototype={
$1(d){var x,w,v,u,t=this.b,s=t.fy,r=this.a,q=r.b
s=s[q]
x=t.go
w=r.a
x=x[w]
v=new Uint32Array(s*x)
u=q+1
r.b=u
if(u===t.id){r.b=0
r.a=w+1}return v},
$S:724}
A.aps.prototype={
$0(){var x=this.a,w=new A.apu(B.b([],y.m))
w.apY(this.b,x.b)
return x.a=w},
$S:z+4}
A.apq.prototype={
$0(){return this.a.awD(this.b)},
$S:z+1}
A.apr.prototype={
$0(){return this.a.awC(this.b,this.c)},
$S:z+1}
A.apN.prototype={
$0(){return this.a.awM(this.b)},
$S:z+4}
A.ar7.prototype={
$0(){return this.a.ays(this.b)},
$S:z+15}
A.ar5.prototype={
$0(){return this.a.ayr(this.b)},
$S:z+1}
A.ar6.prototype={
$0(){return this.a.ayq(this.b,this.c)},
$S:z+1}
A.asC.prototype={
$0(){var x=this.a,w=A.bF(this.b,!1,null,0)
x.a=w
return x.b=A.bct(w)},
$S:z+4}
A.asB.prototype={
$0(){return this.a.aDg(this.b,this.c)},
$S:z+1}
A.asA.prototype={
$0(){return this.a.aDh(this.b)},
$S:z+1}
A.atf.prototype={
$0(){var x=this.b
A.bF(x,!0,null,0)
return A.YA().b_3(x)},
$S:z+4}
A.ate.prototype={
$0(){var x=this.a,w=A.YA()
w.a=x.a
w.b=1
w.c=x.c
return w.ade(this.b)},
$S:z+1}
A.azz.prototype={
$0(){return this.a.aId(this.b)},
$S:z+4}
A.azx.prototype={
$0(){var x=this.a
return x.a05(x.a6T(this.b))},
$S:z+1}
A.azy.prototype={
$0(){return this.a.aIb(this.b,this.c)},
$S:z+1}
A.azE.prototype={
$0(){return this.a.aIe(this.b,this.c)},
$S:z+1}
A.azF.prototype={
$0(){return this.a.aIg(this.b)},
$S:z+4}
A.azD.prototype={
$0(){return this.a.aIf(this.b)},
$S:z+1}
A.azC.prototype={
$0(){var x,w,v,u,t=this
if(t.b){x=t.a
w=x.b
v=t.c?(w.bh()<<8|x.b.bh())>>>0:w.bh()}else v=t.a.Iu()
if(v<0)u=0
else{x=t.d
u=v>x?x:v}x=t.d
w=t.e
return x===w?u:D.e.bx(u*w+D.e.D(x,1),x)},
$S:53}
A.aA5.prototype={
$0(){return this.a.aIA(this.b,this.c)},
$S:z+1}
A.aA6.prototype={
$0(){return this.a.aIB(this.b)},
$S:z+4}
A.aA4.prototype={
$0(){var x=this.a.a
return x==null?null:x.aSL()},
$S:z+1}
A.aAe.prototype={
$0(){return this.a.aMd(this.b)},
$S:z+4}
A.aAc.prototype={
$0(){return this.a.auZ(this.b)},
$S:z+1}
A.aAd.prototype={
$0(){return this.a.aIG(this.b,this.c)},
$S:z+1}
A.aGO.prototype={
$0(){return this.a.aMQ(this.b,this.c)},
$S:z+1}
A.aGP.prototype={
$0(){return this.a.aMT(this.b)},
$S:z+4}
A.aGN.prototype={
$0(){return this.a.aMR(this.b)},
$S:z+1}
A.aH4.prototype={
$2(d,e){var x
if(e.e==null)x=d
else{x=e.b
x=x!==C.a3?C.ep[x.a]:0
x=d+e.c*x}return x},
$S:z+17}
A.aH2.prototype={
$1(d){return this.a.a.h(0,C.vZ.h(0,d))},
$S:z+18}
A.aH3.prototype={
$2(d,e){var x,w
if((e==null?null:e.e)==null)x=d
else{x=e.c
w=e.b
x=d+x*(w!==C.a3?C.ep[w.a]:0)}return x},
$S:z+19}
A.aH1.prototype={
$0(){var x=this,w=A.YA(),v=x.b
w.a=v.cy*v.db
w.c=x.c
w.d=x.d
return w.ade(x.a.a)},
$S:z+8}
A.aH_.prototype={
$0(){var x=this.a,w=this.b,v=A.bF(w,!1,null,0)
x.c=v
v=x.a7c(v)
x.a=v
if(v!=null)x.b=A.apn(A.bF(w,!1,null,0))
return x.a},
$S:z+20}
A.aGY.prototype={
$0(){return this.a.aN2(this.b)},
$S:z+1}
A.aGZ.prototype={
$0(){return this.a.aN1(this.b,this.c)},
$S:z+1}
A.aIf.prototype={
$0(){return this.a.aOJ(this.b)},
$S:z+21}
A.aId.prototype={
$0(){return this.a.av_(this.b)},
$S:z+1}
A.aIe.prototype={
$0(){return this.a.aOH(this.b,this.c)},
$S:z+1}
A.aIc.prototype={
$0(){var x=this.b
return this.a.xm(x.ch,x.ay)},
$S:z+22}
A.b30.prototype={
$1(d){var x,w,v=this,u=v.a,t=v.b,s=u.ei(d)/t,r=s-v.c,q=v.d>=3,p=q?u.iN(d)/t:s,o=p-v.e
q=q?u.iL(d)/t:s
x=q-v.f
w=u.hV(d)/t-v.r
return r*r+o*o+x*x+w*w},
$S:725}
A.asO.prototype={
$4(d,e,f,g){var x=this.b
return d+this.a*(e-d+x*(d+g-f-e))+x*(f-d)},
$S:726}
A.asN.prototype={
$5(d,e,f,g,h){var x=-e,w=d*d
return f+0.5*(d*(x+g)+w*(2*e-5*f+4*g-h)+w*d*(x+3*f-3*g+h))},
$S:727}
A.ayF.prototype={
$2(d,e){return d},
$S:z+23}
A.ayE.prototype={
$1(d){return d.y},
$S:z+10}
A.ayG.prototype={
$0(){var x=0,w=B.D(y.D),v,u=this,t
var $async$$0=B.E(function(d,e){if(d===1)return B.A(e,w)
for(;;)switch(x){case 0:t=new A.wf(new Uint8Array(65536))
x=3
return B.t(u.a.TD(t,u.b),$async$$0)
case 3:v=D.D.dv(t.a,0,t.b)
x=1
break
case 1:return B.B(v,w)}})
return B.C($async$$0,w)},
$S:100}
A.aHo.prototype={
$1(d){var x,w,v,u,t,s,r,q=this
if(!q.b.H(0,d))return
if(d<0||d>=q.a.a.e.length)throw B.f(B.cm("Compound glyph index "+d+" is invalid",null,null))
x=q.a.a.b_1(d)
w=x.a
v=new Uint8Array(B.b0(x.b))
x=B.iL(x.c,!0,y.p)
for(u=x.length,t=q.c,s=0;s<x.length;x.length===u||(0,B.o)(x),++s){r=x[s]
t.l(0,r,-1)
q.$1(r)}q.d.l(0,w,new A.lj(w,v,x))},
$S:8}
A.aHp.prototype={
$1(d){return!this.a.n(0,d.a)},
$S:z+24}
A.aHq.prototype={
$0(){return this.a},
$S:53}
A.ayy.prototype={
$1(d){return new A.dB(d.a,d.b)},
$S:z+25}
A.ayx.prototype={
$1(d){return new A.cP(d)},
$S:z+26}
A.ayA.prototype={
$2(d,e){return new B.bu(d,new A.dB(e.a,e.b),y.Z)},
$S:z+27}
A.ayB.prototype={
$2(d,e){return Math.max(d,e.length)},
$S:728}
A.ayC.prototype={
$2(d,e){var x,w=this,v=w.a,u=v.a
if(u!=null){w.c.cp(B.b6(u,32,!1,y.p))
v.c=v.b-d.length+1}u=w.c
u.cp(new B.b2(d))
if(v.a!=null)if(e instanceof A.cf||e instanceof A.kf)u.ky(10)
else u.cp(B.b6(v.c,32,!1,y.p))
else{x=!0
if(!(e instanceof A.cP))if(!(e instanceof A.we))x=e instanceof A.dB
if(x)u.ky(32)}e.j2(w.d,u,v.a)
if(v.a!=null)u.ky(10)},
$S(){return B.m(this.b).i("~(p,cf.T)")}}
A.ayM.prototype={
$1(d){var x=this.a
x.push(d>>>8&255)
x.push(d&255)},
$S:8}
A.ayU.prototype={
$2(d,e){var x,w,v,u,t,s
for(x=this.b,w=this.a,v=x.$flags|0,u=0;u<d;++u){t=w.a
s=D.e.iu(e,(d-u-1)*8)
v&2&&B.c(x,9)
x.setUint8(t,s&255);++w.a}},
$S:152}
A.ayT.prototype={
$2(d,e){return D.e.cf(d.a,e.a)},
$S:z+11}
A.ayR.prototype={
$2(d,e){return D.e.cf(d.a,e.a)},
$S:z+11}
A.ayS.prototype={
$2(d,e){return d+e},
$S:42}
A.ayL.prototype={
$1(d){return d.y},
$S:z+10}
A.ayO.prototype={
$0(){return this.a},
$S:53};(function aliases(){var x=A.HA.prototype
x.a_8=x.e_
x=A.kg.prototype
x.ami=x.l2
x.amk=x.xi
x.amj=x.Xr
x=A.ed.prototype
x.uO=x.l2
x=A.AT.prototype
x.aml=x.FA
x=A.OX.prototype
x.ao2=x.l2})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_1,t=a._instance_2u,s=a.installStaticTearOff
x(A.a70.prototype,"gaTu",0,1,null,["$3$level$windowBits","$1"],["adW","oc"],12,0,0)
x(A.f8.prototype,"gpV",1,0,null,["$1","$0"],["fn","A"],3,0,0)
x(A.oI.prototype,"gpV",1,0,null,["$1","$0"],["fn","A"],3,0,0)
x(A.vm.prototype,"gpV",1,0,null,["$1","$0"],["fn","A"],3,0,0)
x(A.lQ.prototype,"gpV",1,0,null,["$1","$0"],["fn","A"],3,0,0)
x(A.vi.prototype,"gpV",1,0,null,["$1","$0"],["fn","A"],3,0,0)
x(A.qR.prototype,"gpV",1,0,null,["$1","$0"],["fn","A"],3,0,0)
x(A.vl.prototype,"gpV",1,0,null,["$1","$0"],["fn","A"],3,0,0)
x(A.vj.prototype,"gpV",1,0,null,["$1","$0"],["fn","A"],3,0,0)
x(A.vk.prototype,"gpV",1,0,null,["$1","$0"],["fn","A"],3,0,0)
x(A.A0.prototype,"gpV",1,0,null,["$1","$0"],["fn","A"],3,0,0)
w(A.X6.prototype,"gawK","awL",1)
v(A.Yz.prototype,"gauP","auQ",16)
var r
x(r=A.YD.prototype,"gauR",0,3,null,["$3"],["auS"],5,0,0)
x(r,"gauT",0,3,null,["$3"],["auU"],5,0,0)
x(r,"gauV",0,3,null,["$3"],["auW"],5,0,0)
x(r,"gauJ",0,3,null,["$3"],["auK"],5,0,0)
x(r,"gauL",0,3,null,["$3"],["auM"],5,0,0)
u(A,"bEG","bvR",0)
u(A,"bEz","bvJ",0)
u(A,"bEx","bvH",0)
u(A,"bEE","bvP",0)
u(A,"bEF","bvQ",0)
u(A,"bED","bvO",0)
u(A,"bEC","bvN",0)
u(A,"bEB","bvM",0)
u(A,"bEI","bvT",0)
u(A,"bEH","bvS",0)
u(A,"bEA","bvK",0)
u(A,"bEy","bvI",0)
u(A,"bET","bw3",0)
u(A,"bER","bw1",0)
u(A,"bEJ","bvU",0)
u(A,"bEL","bvW",0)
u(A,"bEK","bvV",0)
u(A,"bEM","bvX",0)
u(A,"bEU","bw4",0)
u(A,"bES","bw2",0)
u(A,"bEN","bvY",0)
u(A,"bEO","bvZ",0)
u(A,"bEP","bw_",0)
u(A,"bEQ","bw0",0)
t(A.Mc.prototype,"gaIx","aIy",9)
t(A.Yu.prototype,"gaTX","aTY",9)
s(A,"b96",3,null,["$3"],["bw5"],2,0)
s(A,"bEV",3,null,["$3"],["bw6"],2,0)
s(A,"bF_",3,null,["$3"],["bwb"],2,0)
s(A,"bF0",3,null,["$3"],["bwc"],2,0)
s(A,"bF1",3,null,["$3"],["bwd"],2,0)
s(A,"bF2",3,null,["$3"],["bwe"],2,0)
s(A,"bF3",3,null,["$3"],["bwf"],2,0)
s(A,"bF4",3,null,["$3"],["bwg"],2,0)
s(A,"bF5",3,null,["$3"],["bwh"],2,0)
s(A,"bF6",3,null,["$3"],["bwi"],2,0)
s(A,"bEW",3,null,["$3"],["bw7"],2,0)
s(A,"bEX",3,null,["$3"],["bw8"],2,0)
s(A,"bEY",3,null,["$3"],["bw9"],2,0)
s(A,"bEZ",3,null,["$3"],["bwa"],2,0)
v(A.AU.prototype,"gNQ","AL",28)
s(A,"bF8",6,null,["$6"],["bwt"],6,0)
s(A,"bF9",6,null,["$6"],["bwu"],6,0)
s(A,"bF7",6,null,["$6"],["bws"],6,0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(B.Y,[A.aM_,A.a7Y,A.ass,A.asT,A.aIG,A.an1,A.lo,A.aQc,A.aYU,A.asS,A.aIF,A.a70,A.HA,A.p_,A.WI,A.anb,A.e2,A.kM,A.a9L,A.X1,A.iJ,A.f8,A.ny,A.akb,A.oi,A.amR,A.Gb,A.X3,A.apo,A.X4,A.apt,A.zH,A.apu,A.GH,A.abU,A.zS,A.H4,A.zT,A.asD,A.Yd,A.U9,A.vb,A.ath,A.ati,A.atb,A.vx,A.Yz,A.Df,A.PM,A.YC,A.atj,A.atk,A.YD,A.Jr,A.azA,A.Of,A.nB,A.Bc,A.aA2,A.Bb,A.aA7,A.a1s,A.a1v,A.a1A,A.JA,A.Bd,A.a1z,A.l4,A.a4v,A.ml,A.aH0,A.a4x,A.b0A,A.LT,A.auk,A.aHG,A.Mb,A.aHI,A.aHP,A.aHT,A.aHV,A.Ma,A.aHU,A.aHJ,A.ti,A.a4Q,A.a4S,A.a4R,A.a4T,A.Mc,A.a4O,A.aHR,A.a4P,A.aIa,A.Mg,A.XU,A.va,A.H9,A.He,A.XV,A.CD,A.oG,A.ays,A.az5,A.Hn,A.fG,A.ay9,A.Bg,A.a0Q,A.l1,A.ayD,A.ayI,A.nw,A.lj,A.a4D,A.aHl,A.aHn,A.bN,A.a0P,A.a0W,A.abR,A.wf,A.Dy,A.a0T,A.ayH,A.a0U,A.dJ,A.b6b])
v(B.NI,[A.Hr,A.DT,A.D0,A.TF,A.al3,A.ii,A.H0,A.Tn,A.hT,A.hM,A.uP,A.uO,A.lI,A.zX,A.nf,A.AZ,A.Jq,A.rm,A.p6,A.m9,A.iW,A.xp,A.h3,A.li,A.xx,A.CC,A.Yc,A.Xt,A.vv,A.ayJ,A.b1,A.aHm,A.ayQ,A.a0X,A.a0O,A.ayN,A.m4,A.ayK])
u(A.b0L,A.aIG)
u(A.kC,B.dN)
u(A.EZ,A.kC)
v(A.HA,[A.Ab,A.Ad])
v(A.p_,[A.a91,A.IS])
v(B.zf,[A.art,A.aje])
u(A.aru,B.Fi)
u(A.aYw,A.art)
u(A.aYx,A.aru)
u(A.aep,A.aYx)
v(B.n,[A.yZ,A.z_,A.z0,A.z1,A.z2,A.z3,A.z5,A.z6,A.z7,A.z8,A.z9,A.kF,A.fl,A.hU,A.wg,A.wh,A.wi,A.wj,A.wk,A.wl,A.wm,A.wn,A.wo,A.wp,A.wq,A.wr,A.dp])
v(A.kF,[A.U5,A.ut])
u(A.n0,A.kM)
v(B.yY,[A.asH,A.asI,A.asJ,A.aH4,A.aH3,A.ayF,A.ayA,A.ayB,A.ayC,A.ayU,A.ayT,A.ayR,A.ayS])
v(A.f8,[A.oI,A.vh,A.vm,A.lQ,A.vi,A.qR,A.vl,A.vj,A.vk,A.A1,A.A_,A.A2,A.A0])
v(A.amR,[A.Tq,A.app,A.X6,A.ar4,A.asz,A.YB,A.azw,A.azB,A.aA3,A.aAb,A.aGM,A.aGX,A.aIb])
v(B.yX,[A.aka,A.ak8,A.ak9,A.aps,A.apq,A.apr,A.apN,A.ar7,A.ar5,A.ar6,A.asC,A.asB,A.asA,A.atf,A.ate,A.azz,A.azx,A.azy,A.azE,A.azF,A.azD,A.azC,A.aA5,A.aA6,A.aA4,A.aAe,A.aAc,A.aAd,A.aGO,A.aGP,A.aGN,A.aH1,A.aH_,A.aGY,A.aGZ,A.aIf,A.aId,A.aIe,A.aIc,A.ayG,A.aHq,A.ayO])
v(B.mQ,[A.ak7,A.apv,A.aH2,A.b30,A.asO,A.asN,A.ayE,A.aHo,A.aHp,A.ayy,A.ayx,A.ayM,A.ayL])
u(A.ana,A.Tq)
u(A.asZ,A.apo)
v(A.asZ,[A.Yp,A.at_,A.at0,A.at1,A.Yr])
u(A.Yq,A.GH)
v(A.Gb,[A.apO,A.azG])
u(A.Ys,A.H4)
u(A.asy,A.oi)
v(A.vb,[A.vc,A.zW])
u(A.Yt,A.Jr)
u(A.at2,A.azA)
v(A.nB,[A.a1q,A.a1r,A.a1t,A.a1u,A.a1x,A.a1y])
v(A.Bc,[A.Jz,A.a1w])
v(A.a1A,[A.pd,A.i_])
u(A.Yu,A.Mc)
u(A.Yv,A.Mg)
u(A.Yw,A.CD)
v(A.hU,[A.A4,A.qT,A.Hj,A.Hk,A.Hl,A.Hm,A.A5,A.oJ,A.A6,A.A7,A.A8,A.nb])
v(A.ays,[A.a0C,A.a0D,A.a0E,A.a0F,A.a0G,A.a0H,A.a0I,A.a0J,A.nv])
u(A.aYV,A.Ad)
v(A.bN,[A.kf,A.we,A.cf,A.dB,A.cz,A.cP,A.fJ,A.jt,A.abS])
u(A.J4,A.cf)
u(A.dU,A.abR)
u(A.l2,A.dB)
u(A.a1_,A.abS)
u(A.ed,A.dU)
v(A.ed,[A.a0S,A.a0N,A.kg,A.a0R,A.AT,A.OX,A.a0V])
v(A.AT,[A.AV,A.a0Z])
u(A.J8,A.AV)
u(A.Jb,A.OX)
u(A.AU,A.kg)
x(A.abR,A.a0P)
x(A.abS,A.a0P)
w(A.OX,A.ayH)})()
B.b7S(b.typeUniverse,JSON.parse('{"kC":{"dN":[],"ci":[]},"EZ":{"dN":[],"ci":[]},"a91":{"p_":[]},"IS":{"p_":[]},"yZ":{"c7":[],"n":["az"],"n.E":"az"},"z_":{"c7":[],"n":["az"],"n.E":"az"},"z0":{"c7":[],"n":["az"],"n.E":"az"},"z1":{"c7":[],"n":["az"],"n.E":"az"},"z2":{"c7":[],"n":["az"],"n.E":"az"},"z3":{"c7":[],"n":["az"],"n.E":"az"},"z5":{"c7":[],"n":["az"],"n.E":"az"},"z6":{"c7":[],"n":["az"],"n.E":"az"},"z7":{"c7":[],"n":["az"],"n.E":"az"},"z8":{"c7":[],"n":["az"],"n.E":"az"},"z9":{"c7":[],"n":["az"],"n.E":"az"},"kF":{"c7":[],"n":["az"],"n.E":"az"},"U5":{"c7":[],"n":["az"],"n.E":"az"},"ut":{"c7":[],"n":["az"],"n.E":"az"},"oI":{"f8":[]},"vh":{"f8":[]},"vm":{"f8":[]},"lQ":{"f8":[]},"vi":{"f8":[]},"qR":{"f8":[]},"vl":{"f8":[]},"vj":{"f8":[]},"vk":{"f8":[]},"A1":{"f8":[]},"A_":{"f8":[]},"A2":{"f8":[]},"A0":{"f8":[]},"Yq":{"GH":[]},"Ys":{"H4":[]},"vc":{"vb":[]},"zW":{"vb":[]},"PM":{"ci":[]},"Yt":{"Jr":[]},"Of":{"ci":[]},"a1q":{"nB":[]},"a1r":{"nB":[]},"a1t":{"nB":[]},"a1u":{"nB":[]},"a1x":{"nB":[]},"a1y":{"nB":[]},"Jz":{"Bc":[]},"a1w":{"Bc":[]},"Yv":{"Mg":[]},"fl":{"n":["cj"],"n.E":"cj"},"hU":{"n":["cj"]},"A4":{"hU":[],"n":["cj"],"n.E":"cj"},"qT":{"hU":[],"n":["cj"],"n.E":"cj"},"Hj":{"hU":[],"n":["cj"],"n.E":"cj"},"Hk":{"hU":[],"n":["cj"],"n.E":"cj"},"Hl":{"hU":[],"n":["cj"],"n.E":"cj"},"Hm":{"hU":[],"n":["cj"],"n.E":"cj"},"A5":{"hU":[],"n":["cj"],"n.E":"cj"},"oJ":{"hU":[],"n":["cj"],"n.E":"cj"},"A6":{"hU":[],"n":["cj"],"n.E":"cj"},"A7":{"hU":[],"n":["cj"],"n.E":"cj"},"A8":{"hU":[],"n":["cj"],"n.E":"cj"},"nb":{"hU":[],"n":["cj"],"n.E":"cj"},"wg":{"cj":[],"c7":[],"n":["az"],"n.E":"az"},"wh":{"cj":[],"c7":[],"n":["az"],"n.E":"az"},"wi":{"cj":[],"c7":[],"n":["az"],"n.E":"az"},"wj":{"cj":[],"c7":[],"n":["az"],"n.E":"az"},"wk":{"cj":[],"c7":[],"n":["az"],"n.E":"az"},"wl":{"cj":[],"c7":[],"n":["az"],"n.E":"az"},"wm":{"cj":[],"c7":[],"n":["az"],"n.E":"az"},"wn":{"cj":[],"c7":[],"n":["az"],"n.E":"az"},"wo":{"cj":[],"c7":[],"n":["az"],"n.E":"az"},"wp":{"cj":[],"c7":[],"n":["az"],"n.E":"az"},"wq":{"cj":[],"c7":[],"n":["az"],"n.E":"az"},"wr":{"cj":[],"c7":[],"n":["az"],"n.E":"az"},"dp":{"cj":[],"c7":[],"n":["az"],"n.E":"az"},"Hn":{"ci":[]},"a0Q":{"ci":[]},"kf":{"bN":[]},"we":{"bN":[]},"cf":{"bN":[],"cf.T":"1"},"J4":{"cf":["bN"],"bN":[],"cf.T":"bN"},"dB":{"bN":[]},"cz":{"bN":[]},"cP":{"bN":[]},"fJ":{"bN":[]},"jt":{"bN":[]},"l2":{"dB":[],"bN":[]},"a1_":{"bN":[]},"a0S":{"ed":["cf<bN>"],"dU":["cf<bN>"]},"a0N":{"ed":["cf<bN>"],"dU":["cf<bN>"]},"kg":{"ed":["cf<bN>"],"dU":["cf<bN>"]},"a0R":{"ed":["cf<bN>"],"dU":["cf<bN>"]},"J8":{"AV":[],"ed":["cf<bN>"],"dU":["cf<bN>"]},"ed":{"dU":["1"]},"AT":{"ed":["cf<bN>"],"dU":["cf<bN>"]},"Jb":{"ed":["cf<bN>"],"dU":["cf<bN>"]},"a0V":{"ed":["cf<bN>"],"dU":["cf<bN>"]},"AU":{"kg":[],"ed":["cf<bN>"],"dU":["cf<bN>"]},"a0Z":{"ed":["cf<bN>"],"dU":["cf<bN>"]},"AV":{"ed":["cf<bN>"],"dU":["cf<bN>"]},"cj":{"c7":[],"n":["az"]},"bsG":{"ed":["cf<bN>"],"dU":["cf<bN>"]},"bsP":{"ed":["cf<bN>"],"dU":["cf<bN>"]},"bsQ":{"ed":["cf<bN>"],"dU":["cf<bN>"]}}'))
B.bh0(b.typeUniverse,JSON.parse('{"a1A":1}'))
var y=(function rtii(){var x=B.aa
return{V:x("b2"),G:x("c7"),_:x("X3"),k:x("uP"),Y:x("dN"),E:x("ca<j,j>"),dc:x("zS"),f:x("H9"),ak:x("XU"),fa:x("va"),gx:x("Yd"),P:x("iJ"),r:x("f8"),I:x("hU"),Q:x("oJ"),bt:x("nb"),dQ:x("vs"),eB:x("r<U9>"),g9:x("r<X4>"),ao:x("r<zH>"),m:x("r<GH>"),b:x("r<H4>"),F:x("r<H9>"),g:x("r<fl>"),b7:x("r<vx>"),M:x("r<T<T<T<j>>>>"),o:x("r<T<T<j>>>"),cJ:x("r<T<ft>>"),S:x("r<T<j>>"),fX:x("r<bsG>"),b9:x("r<bN>"),aG:x("r<cf<bN>>"),ds:x("r<J7>"),eG:x("r<ed<bN>>"),aJ:x("r<Jb>"),cN:x("r<jt>"),d:x("r<l2>"),bi:x("r<cj>"),dm:x("r<Jr>"),X:x("r<Bb>"),af:x("r<nB>"),l:x("r<a1v>"),s:x("r<p>"),O:x("r<a4x>"),bM:x("r<lj>"),a:x("r<ft>"),c1:x("r<ti>"),H:x("r<a4P>"),J:x("r<Mg>"),gn:x("r<a9L>"),e8:x("r<Df>"),n:x("r<N>"),t:x("r<j>"),f8:x("r<YC?>"),hh:x("r<jH?>"),h:x("r<az>"),y:x("r<~(fG)>"),d2:x("vx"),c7:x("T<Ma>"),e6:x("T<ti>"),L:x("T<j>"),Z:x("bu<p,dB>"),et:x("aj<p,ml?>"),fL:x("bY"),B:x("kf<bN>"),K:x("bN"),w:x("cf<bN>"),z:x("b1"),v:x("kg"),R:x("nw"),d5:x("a0T"),T:x("dB"),fd:x("J9"),di:x("cz"),eq:x("cP"),c:x("dU<bN>"),q:x("dU<J4>"),U:x("ed<bN>"),aY:x("bsP"),ew:x("bsQ"),bv:x("jt"),bE:x("AV"),e:x("Bb"),fh:x("a1s"),cE:x("Jz"),hf:x("Bc"),fi:x("JA"),a7:x("Bd"),j:x("nC"),i:x("Bg"),W:x("rJ"),N:x("p"),cV:x("ml"),bS:x("a4D"),a4:x("lj"),aj:x("jH"),D:x("ft"),dd:x("Ma"),fD:x("ti"),ai:x("a4Q"),cP:x("a4R"),dE:x("a4T"),da:x("dj<zH>"),du:x("dj<dB>"),eL:x("Dy"),aX:x("abU"),x:x("y"),A:x("@"),p:x("j"),eK:x("zH?"),fe:x("vb?"),bC:x("vs?"),aU:x("T<vb?>?"),dt:x("cP?"),C:x("ft?"),eW:x("Mb?"),dP:x("a4S?"),u:x("j?"),aT:x("~")}})();(function constants(){var x=a.makeConstList
C.mG=new A.Tn(0,"direct")
C.rM=new A.Tn(1,"alpha")
C.yr=new A.hM(0,"none")
C.rN=new A.hM(1,"rle8")
C.rO=new A.hM(2,"rle4")
C.rP=new A.hM(3,"bitfields")
C.rQ=new A.hM(6,"alphaBitfields")
C.bd=new A.TF(0,"littleEndian")
C.hw=new A.TF(1,"bigEndian")
C.yV=new A.aIF()
C.a22=new A.a70()
C.mP=new A.Of()
C.a2a=new A.PM()
C.a2c=new A.aYw()
C.z0=new A.al3(4,"luminance")
C.a7C=new A.uO(0,"red")
C.a7D=new A.uO(1,"green")
C.a7E=new A.uO(2,"blue")
C.a7F=new A.uO(3,"alpha")
C.a7G=new A.uO(4,"other")
C.Ay=new A.uP(1,"half")
C.Az=new A.uP(2,"float")
C.AA=new A.lI(0,"none")
C.a83=new B.dN("Invalid Huffman code length",null,null)
C.a85=new B.dN("Incomplete Huffman table",null,null)
C.a86=new B.dN("Oversubscribed Huffman table",null,null)
C.fW=new A.H0(0,"uint")
C.kZ=new A.H0(1,"int")
C.l_=new A.H0(2,"float")
C.eT=new A.ii(0,"uint1")
C.fk=new A.ii(1,"uint2")
C.fX=new A.ii(10,"float32")
C.hP=new A.ii(11,"float64")
C.fl=new A.ii(2,"uint4")
C.a5=new A.ii(3,"uint8")
C.cu=new A.ii(4,"uint16")
C.hQ=new A.ii(5,"uint32")
C.iX=new A.ii(6,"int8")
C.iY=new A.ii(7,"int16")
C.iZ=new A.ii(8,"int32")
C.fm=new A.ii(9,"float16")
C.AW=new A.Xt(1,"page")
C.bl=new A.Xt(2,"sequence")
C.j_=new A.Yc(0,"none")
C.a8z=new A.Yc(1,"deflate")
C.B0=new A.zX(2,"cur")
C.a3=new A.hT(0,"none")
C.Ba=new A.hT(1,"byte")
C.Bb=new A.hT(10,"sRational")
C.Bc=new A.hT(11,"single")
C.Bd=new A.hT(12,"double")
C.Be=new A.hT(13,"ifd")
C.bE=new A.hT(2,"ascii")
C.bf=new A.hT(3,"short")
C.cE=new A.hT(4,"long")
C.dO=new A.hT(5,"rational")
C.Bf=new A.hT(6,"sByte")
C.fY=new A.hT(7,"undefined")
C.Bg=new A.hT(8,"sShort")
C.Bh=new A.hT(9,"sLong")
C.nD=new A.Hr(0,"gzip")
C.j2=new A.Hr(1,"zlib")
C.Bj=new A.Hr(2,"raw")
C.eW=new A.vv(0,"nearest")
C.Bk=new A.vv(1,"linear")
C.a9G=new A.vv(2,"cubic")
C.a9H=new A.vv(3,"average")
C.a9I=new A.vv(4,"lanczos")
C.uv=new A.nf(0,"grayscale")
C.uw=new A.nf(1,"grayscaleAlpha")
C.nF=new A.nf(2,"rgb")
C.nG=new A.nf(3,"yCbCr")
C.Bq=new A.nf(4,"rgba")
C.ux=new A.nf(5,"cmyk")
C.aa0=new A.nf(6,"adobeCmyk")
C.Br=new A.nf(7,"adobeYcck")
C.uE=x([0,2,8],y.t)
C.aar=x([0,4,2,1],y.t)
C.a8A=new A.zX(0,"invalid")
C.a8B=new A.zX(1,"ico")
C.aav=x([C.a8A,C.a8B,C.B0],B.aa("r<zX>"))
C.an_=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],y.t)
C.ar6=x([252,243,207,63],y.t)
C.biB=new A.AZ(0,"none")
C.WH=new A.AZ(1,"background")
C.WI=new A.AZ(2,"previous")
C.ast=x([C.biB,C.WH,C.WI],B.aa("r<AZ>"))
C.FL=x([292,260,226,226],y.t)
C.atB=x([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],y.t)
C.atJ=x([2,3,7],y.t)
C.FT=x([3226,6412,200,168,38,38,134,134,100,100,100,100,68,68,68,68],y.t)
C.atT=x([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],y.t)
C.azx=x([3,3,11],y.t)
C.vB=x([128,128,128,128,128,128,128,128,128,128,128],y.t)
C.HM=x([C.vB,C.vB,C.vB],y.S)
C.aRn=x([253,136,254,255,228,219,128,128,128,128,128],y.t)
C.aXQ=x([189,129,242,255,227,213,255,219,128,128,128],y.t)
C.aY1=x([106,126,227,252,214,209,255,255,128,128,128],y.t)
C.b2F=x([C.aRn,C.aXQ,C.aY1],y.S)
C.b35=x([1,98,248,255,236,226,255,255,128,128,128],y.t)
C.aE8=x([181,133,238,254,221,234,255,154,128,128,128],y.t)
C.azJ=x([78,134,202,247,198,180,255,219,128,128,128],y.t)
C.b4M=x([C.b35,C.aE8,C.azJ],y.S)
C.aO_=x([1,185,249,255,243,255,128,128,128,128,128],y.t)
C.b2O=x([184,150,247,255,236,224,128,128,128,128,128],y.t)
C.b7L=x([77,110,216,255,236,230,128,128,128,128,128],y.t)
C.b1_=x([C.aO_,C.b2O,C.b7L],y.S)
C.b1r=x([1,101,251,255,241,255,128,128,128,128,128],y.t)
C.aRl=x([170,139,241,252,236,209,255,255,128,128,128],y.t)
C.b1J=x([37,116,196,243,228,255,255,255,128,128,128],y.t)
C.aJY=x([C.b1r,C.aRl,C.b1J],y.S)
C.aYU=x([1,204,254,255,245,255,128,128,128,128,128],y.t)
C.b8S=x([207,160,250,255,238,128,128,128,128,128,128],y.t)
C.b8Q=x([102,103,231,255,211,171,128,128,128,128,128],y.t)
C.aVx=x([C.aYU,C.b8S,C.b8Q],y.S)
C.aHC=x([1,152,252,255,240,255,128,128,128,128,128],y.t)
C.b9c=x([177,135,243,255,234,225,128,128,128,128,128],y.t)
C.b0B=x([80,129,211,255,194,224,128,128,128,128,128],y.t)
C.b2E=x([C.aHC,C.b9c,C.b0B],y.S)
C.Id=x([1,1,255,128,128,128,128,128,128,128,128],y.t)
C.b3W=x([246,1,255,128,128,128,128,128,128,128,128],y.t)
C.b_S=x([255,128,128,128,128,128,128,128,128,128,128],y.t)
C.b9T=x([C.Id,C.b3W,C.b_S],y.S)
C.aVe=x([C.HM,C.b2F,C.b4M,C.b1_,C.aJY,C.aVx,C.b2E,C.b9T],y.o)
C.b8_=x([198,35,237,223,193,187,162,160,145,155,62],y.t)
C.aRm=x([131,45,198,221,172,176,220,157,252,221,1],y.t)
C.b7Z=x([68,47,146,208,149,167,221,162,255,223,128],y.t)
C.aZO=x([C.b8_,C.aRm,C.b7Z],y.S)
C.b4T=x([1,149,241,255,221,224,255,255,128,128,128],y.t)
C.b65=x([184,141,234,253,222,220,255,199,128,128,128],y.t)
C.b_B=x([81,99,181,242,176,190,249,202,255,255,128],y.t)
C.b77=x([C.b4T,C.b65,C.b_B],y.S)
C.b6G=x([1,129,232,253,214,197,242,196,255,255,128],y.t)
C.b8y=x([99,121,210,250,201,198,255,202,128,128,128],y.t)
C.b2I=x([23,91,163,242,170,187,247,210,255,255,128],y.t)
C.b_Y=x([C.b6G,C.b8y,C.b2I],y.S)
C.aWw=x([1,200,246,255,234,255,128,128,128,128,128],y.t)
C.b6x=x([109,178,241,255,231,245,255,255,128,128,128],y.t)
C.atA=x([44,130,201,253,205,192,255,255,128,128,128],y.t)
C.b7m=x([C.aWw,C.b6x,C.atA],y.S)
C.aFO=x([1,132,239,251,219,209,255,165,128,128,128],y.t)
C.aax=x([94,136,225,251,218,190,255,255,128,128,128],y.t)
C.b6N=x([22,100,174,245,186,161,255,199,128,128,128],y.t)
C.b1l=x([C.aFO,C.aax,C.b6N],y.S)
C.b64=x([1,182,249,255,232,235,128,128,128,128,128],y.t)
C.b2m=x([124,143,241,255,227,234,128,128,128,128,128],y.t)
C.aXB=x([35,77,181,251,193,211,255,205,128,128,128],y.t)
C.aYb=x([C.b64,C.b2m,C.aXB],y.S)
C.b9U=x([1,157,247,255,236,231,255,255,128,128,128],y.t)
C.aV2=x([121,141,235,255,225,227,255,255,128,128,128],y.t)
C.b6D=x([45,99,188,251,195,217,255,224,128,128,128],y.t)
C.aI0=x([C.b9U,C.aV2,C.b6D],y.S)
C.aay=x([1,1,251,255,213,255,128,128,128,128,128],y.t)
C.atX=x([203,1,248,255,255,128,128,128,128,128,128],y.t)
C.b6b=x([137,1,177,255,224,255,128,128,128,128,128],y.t)
C.aHN=x([C.aay,C.atX,C.b6b],y.S)
C.b5A=x([C.aZO,C.b77,C.b_Y,C.b7m,C.b1l,C.aYb,C.aI0,C.aHN],y.o)
C.aVS=x([253,9,248,251,207,208,255,192,128,128,128],y.t)
C.b3X=x([175,13,224,243,193,185,249,198,255,255,128],y.t)
C.b9J=x([73,17,171,221,161,179,236,167,255,234,128],y.t)
C.b3y=x([C.aVS,C.b3X,C.b9J],y.S)
C.b5g=x([1,95,247,253,212,183,255,255,128,128,128],y.t)
C.b0g=x([239,90,244,250,211,209,255,255,128,128,128],y.t)
C.b7K=x([155,77,195,248,188,195,255,255,128,128,128],y.t)
C.b63=x([C.b5g,C.b0g,C.b7K],y.S)
C.aZ1=x([1,24,239,251,218,219,255,205,128,128,128],y.t)
C.b4u=x([201,51,219,255,196,186,128,128,128,128,128],y.t)
C.b0e=x([69,46,190,239,201,218,255,228,128,128,128],y.t)
C.b52=x([C.aZ1,C.b4u,C.b0e],y.S)
C.aXZ=x([1,191,251,255,255,128,128,128,128,128,128],y.t)
C.b1H=x([223,165,249,255,213,255,128,128,128,128,128],y.t)
C.b2Y=x([141,124,248,255,255,128,128,128,128,128,128],y.t)
C.b6E=x([C.aXZ,C.b1H,C.b2Y],y.S)
C.b_3=x([1,16,248,255,255,128,128,128,128,128,128],y.t)
C.aUZ=x([190,36,230,255,236,255,128,128,128,128,128],y.t)
C.aRr=x([149,1,255,128,128,128,128,128,128,128,128],y.t)
C.aFP=x([C.b_3,C.aUZ,C.aRr],y.S)
C.b2M=x([1,226,255,128,128,128,128,128,128,128,128],y.t)
C.b3E=x([247,192,255,128,128,128,128,128,128,128,128],y.t)
C.b7H=x([240,128,255,128,128,128,128,128,128,128,128],y.t)
C.azq=x([C.b2M,C.b3E,C.b7H],y.S)
C.b7l=x([1,134,252,255,255,128,128,128,128,128,128],y.t)
C.b2k=x([213,62,250,255,255,128,128,128,128,128,128],y.t)
C.b93=x([55,93,255,128,128,128,128,128,128,128,128],y.t)
C.b2K=x([C.b7l,C.b2k,C.b93],y.S)
C.aNQ=x([C.b3y,C.b63,C.b52,C.b6E,C.aFP,C.azq,C.b2K,C.HM],y.o)
C.b2n=x([202,24,213,235,186,191,220,160,240,175,255],y.t)
C.aRk=x([126,38,182,232,169,184,228,174,255,187,128],y.t)
C.aFR=x([61,46,138,219,151,178,240,170,255,216,128],y.t)
C.b5L=x([C.b2n,C.aRk,C.aFR],y.S)
C.b0z=x([1,112,230,250,199,191,247,159,255,255,128],y.t)
C.aHZ=x([166,109,228,252,211,215,255,174,128,128,128],y.t)
C.b1v=x([39,77,162,232,172,180,245,178,255,255,128],y.t)
C.b5C=x([C.b0z,C.aHZ,C.b1v],y.S)
C.b0N=x([1,52,220,246,198,199,249,220,255,255,128],y.t)
C.aVt=x([124,74,191,243,183,193,250,221,255,255,128],y.t)
C.aXA=x([24,71,130,219,154,170,243,182,255,255,128],y.t)
C.b5B=x([C.b0N,C.aVt,C.aXA],y.S)
C.aXw=x([1,182,225,249,219,240,255,224,128,128,128],y.t)
C.b9_=x([149,150,226,252,216,205,255,171,128,128,128],y.t)
C.baf=x([28,108,170,242,183,194,254,223,255,255,128],y.t)
C.b8f=x([C.aXw,C.b9_,C.baf],y.S)
C.bai=x([1,81,230,252,204,203,255,192,128,128,128],y.t)
C.b6u=x([123,102,209,247,188,196,255,233,128,128,128],y.t)
C.b7A=x([20,95,153,243,164,173,255,203,128,128,128],y.t)
C.b6v=x([C.bai,C.b6u,C.b7A],y.S)
C.b_t=x([1,222,248,255,216,213,128,128,128,128,128],y.t)
C.b2f=x([168,175,246,252,235,205,255,255,128,128,128],y.t)
C.aXL=x([47,116,215,255,211,212,255,255,128,128,128],y.t)
C.aUO=x([C.b_t,C.b2f,C.aXL],y.S)
C.b_m=x([1,121,236,253,212,214,255,255,128,128,128],y.t)
C.b0Q=x([141,84,213,252,201,202,255,219,128,128,128],y.t)
C.b3q=x([42,80,160,240,162,185,255,205,128,128,128],y.t)
C.aYg=x([C.b_m,C.b0Q,C.b3q],y.S)
C.b9p=x([244,1,255,128,128,128,128,128,128,128,128],y.t)
C.aas=x([238,1,255,128,128,128,128,128,128,128,128],y.t)
C.b3K=x([C.Id,C.b9p,C.aas],y.S)
C.an3=x([C.b5L,C.b5C,C.b5B,C.b8f,C.b6v,C.aUO,C.aYg,C.b3K],y.o)
C.aFQ=x([C.aVe,C.b5A,C.aNQ,C.an3],y.M)
C.H_=x([511,1023,2047,4095],y.t)
C.aI8=x([60,60],y.t)
C.aIs=x([62,62],y.t)
C.aIx=x([63,207,243,252],y.t)
C.aRs=x([8,16],y.t)
C.aRu=x([8,8,4,2],y.t)
C.am9=x([173,148,140],y.t)
C.amd=x([176,155,140,135],y.t)
C.akX=x([180,157,141,134,130],y.t)
C.atU=x([254,254,243,230,196,177,153,140,133,130,129],y.t)
C.aRy=x([C.am9,C.amd,C.akX,C.atU],y.S)
C.aTQ=x([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],y.t)
C.aVj=x([0,1,3,7,15,31,63,127,255,511,1023,2047,4095],y.t)
C.aVn=x([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],y.t)
C.ep=x([0,1,1,2,4,8,1,1,2,4,8,4,8,4],y.t)
C.aVX=x([2954,2956,2958,2962,2970,2986,3018,3082,3212,3468,3980,5004],y.t)
C.Ie=x([280,256,256,256,40],y.t)
C.Ih=x([62,62,30,30,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,588,588,588,588,588,588,588,588,1680,1680,20499,22547,24595,26643,1776,1776,1808,1808,-24557,-22509,-20461,-18413,1904,1904,1936,1936,-16365,-14317,782,782,782,782,814,814,814,814,-12269,-10221,10257,10257,12305,12305,14353,14353,16403,18451,1712,1712,1744,1744,28691,30739,-32749,-30701,-28653,-26605,2061,2061,2061,2061,2061,2061,2061,2061,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,750,750,750,750,1616,1616,1648,1648,1424,1424,1456,1456,1488,1488,1520,1520,1840,1840,1872,1872,1968,1968,8209,8209,524,524,524,524,524,524,524,524,556,556,556,556,556,556,556,556,1552,1552,1584,1584,2000,2000,2032,2032,976,976,1008,1008,1040,1040,1072,1072,1296,1296,1328,1328,718,718,718,718,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,490,490,490,490,490,490,490,490,490,490,490,490,490,490,490,490,4113,4113,6161,6161,848,848,880,880,912,912,944,944,622,622,622,622,654,654,654,654,1104,1104,1136,1136,1168,1168,1200,1200,1232,1232,1264,1264,686,686,686,686,1360,1360,1392,1392,12,12,12,12,12,12,12,12,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390],y.t)
C.vn=x([4,5,6,7,8,9,10,10,11,12,13,14,15,16,17,17,18,19,20,20,21,21,22,22,23,23,24,25,25,26,27,28,29,30,31,32,33,34,35,36,37,37,38,39,40,41,42,43,44,45,46,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,76,77,78,79,80,81,82,83,84,85,86,87,88,89,91,93,95,96,98,100,101,102,104,106,108,110,112,114,116,118,122,124,126,128,130,132,134,136,138,140,143,145,148,151,154,157],y.t)
C.aWz=x([24,7,23,25,40,6,39,41,22,26,38,42,56,5,55,57,21,27,54,58,37,43,72,4,71,73,20,28,53,59,70,74,36,44,88,69,75,52,60,3,87,89,19,29,86,90,35,45,68,76,85,91,51,61,104,2,103,105,18,30,102,106,34,46,84,92,67,77,101,107,50,62,120,1,119,121,83,93,17,31,100,108,66,78,118,122,33,47,117,123,49,63,99,109,82,94,0,116,124,65,79,16,32,98,110,48,115,125,81,95,64,114,126,97,111,80,113,127,96,112],y.t)
C.aWC=x([37,194,165,194,177,195,171,10],y.t)
C.vp=x([4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,60,62,64,66,68,70,72,74,76,78,80,82,84,86,88,90,92,94,96,98,100,102,104,106,108,110,112,114,116,119,122,125,128,131,134,137,140,143,146,149,152,155,158,161,164,167,170,173,177,181,185,189,193,197,201,205,209,213,217,221,225,229,234,239,245,249,254,259,264,269,274,279,284],y.t)
C.aX1=x([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],y.t)
C.fq=x([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],y.t)
C.a7H=new A.uP(0,"uint")
C.aXe=x([C.a7H,C.Ay,C.Az],B.aa("r<uP>"))
C.IA=x([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],y.t)
C.aYi=x([102,97,114,98,102,101,108,100],y.t)
C.aYs=x([254,253,251,247,239,223,191,127],y.t)
C.aYu=x([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],y.t)
C.IS=x([A.bEN(),A.bEF(),A.bEU(),A.bES(),A.bEP(),A.bEO(),A.bEQ()],y.y)
C.aYw=x([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],y.t)
C.k_=new A.h3(0,"whiteIsZero")
C.Z6=new A.h3(1,"blackIsZero")
C.Z7=new A.h3(2,"rgb")
C.xt=new A.h3(3,"palette")
C.buI=new A.h3(4,"transparencyMask")
C.xu=new A.h3(5,"cmyk")
C.Z8=new A.h3(6,"yCbCr")
C.buJ=new A.h3(7,"reserved7")
C.buK=new A.h3(8,"cieLab")
C.buL=new A.h3(9,"iccLab")
C.buC=new A.h3(10,"ituLab")
C.buD=new A.h3(11,"logL")
C.buE=new A.h3(12,"logLuv")
C.buF=new A.h3(13,"colorFilterArray")
C.buG=new A.h3(14,"linearRaw")
C.buH=new A.h3(15,"depth")
C.xs=new A.h3(16,"unknown")
C.aZ9=x([C.k_,C.Z6,C.Z7,C.xt,C.buI,C.xu,C.Z8,C.buJ,C.buK,C.buL,C.buC,C.buD,C.buE,C.buF,C.buG,C.buH,C.xs],B.aa("r<h3>"))
C.WF=new A.Jq(0,"source")
C.WG=new A.Jq(1,"over")
C.b_d=x([C.WF,C.WG],B.aa("r<Jq>"))
C.buw=new A.xp(0,"invalid")
C.Z1=new A.xp(1,"uint")
C.b3=new A.xp(2,"int")
C.mj=new A.xp(3,"float")
C.b_i=x([C.buw,C.Z1,C.b3,C.mj],B.aa("r<xp>"))
C.b_p=x([17,18,0,1,2,3,4,5,16,6,7,8,9,10,11,12,13,14,15],y.t)
C.JC=x([-0.0,1,-1,2,-2,3,4,6,-3,5,-4,-5,-6,7,-7,8,-8,-9],y.t)
C.JF=x([C.a3,C.Ba,C.bE,C.bf,C.cE,C.dO,C.Bf,C.fY,C.Bg,C.Bh,C.Bb,C.Bc,C.Bd,C.Be],B.aa("r<hT>"))
C.b0c=x([0,1,4,8,5,2,3,6,9,12,13,10,7,11,14,15],y.t)
C.a7I=new A.lI(1,"rle")
C.a7J=new A.lI(2,"zips")
C.a7K=new A.lI(3,"zip")
C.a7L=new A.lI(4,"piz")
C.a7M=new A.lI(5,"pxr24")
C.a7N=new A.lI(6,"b44")
C.a7O=new A.lI(7,"b44a")
C.b0h=x([C.AA,C.a7I,C.a7J,C.a7K,C.a7L,C.a7M,C.a7N,C.a7O],B.aa("r<lI>"))
C.b3g=x([231,120,48,89,115,113,120,152,112],y.t)
C.an4=x([152,179,64,126,170,118,46,70,95],y.t)
C.b0b=x([175,69,143,80,85,82,72,155,103],y.t)
C.aFv=x([56,58,10,171,218,189,17,13,152],y.t)
C.b1s=x([114,26,17,163,44,195,21,10,173],y.t)
C.b2b=x([121,24,80,195,26,62,44,64,85],y.t)
C.b1j=x([144,71,10,38,171,213,144,34,26],y.t)
C.b6R=x([170,46,55,19,136,160,33,206,71],y.t)
C.aWE=x([63,20,8,114,114,208,12,9,226],y.t)
C.aYX=x([81,40,11,96,182,84,29,16,36],y.t)
C.aaz=x([C.b3g,C.an4,C.b0b,C.aFv,C.b1s,C.b2b,C.b1j,C.b6R,C.aWE,C.aYX],y.S)
C.aUY=x([134,183,89,137,98,101,106,165,148],y.t)
C.b6i=x([72,187,100,130,157,111,32,75,80],y.t)
C.b2y=x([66,102,167,99,74,62,40,234,128],y.t)
C.azp=x([41,53,9,178,241,141,26,8,107],y.t)
C.aYt=x([74,43,26,146,73,166,49,23,157],y.t)
C.aX8=x([65,38,105,160,51,52,31,115,128],y.t)
C.aXq=x([104,79,12,27,217,255,87,17,7],y.t)
C.b08=x([87,68,71,44,114,51,15,186,23],y.t)
C.b5I=x([47,41,14,110,182,183,21,17,194],y.t)
C.b3V=x([66,45,25,102,197,189,23,18,22],y.t)
C.b7B=x([C.aUY,C.b6i,C.b2y,C.azp,C.aYt,C.aX8,C.aXq,C.b08,C.b5I,C.b3V],y.S)
C.b3b=x([88,88,147,150,42,46,45,196,205],y.t)
C.b1y=x([43,97,183,117,85,38,35,179,61],y.t)
C.aXI=x([39,53,200,87,26,21,43,232,171],y.t)
C.b_M=x([56,34,51,104,114,102,29,93,77],y.t)
C.b19=x([39,28,85,171,58,165,90,98,64],y.t)
C.aWV=x([34,22,116,206,23,34,43,166,73],y.t)
C.aaB=x([107,54,32,26,51,1,81,43,31],y.t)
C.b6Z=x([68,25,106,22,64,171,36,225,114],y.t)
C.aUX=x([34,19,21,102,132,188,16,76,124],y.t)
C.b87=x([62,18,78,95,85,57,50,48,51],y.t)
C.aVJ=x([C.b3b,C.b1y,C.aXI,C.b_M,C.b19,C.aWV,C.aaB,C.b6Z,C.aUX,C.b87],y.S)
C.b0W=x([193,101,35,159,215,111,89,46,111],y.t)
C.aNO=x([60,148,31,172,219,228,21,18,111],y.t)
C.aFM=x([112,113,77,85,179,255,38,120,114],y.t)
C.b83=x([40,42,1,196,245,209,10,25,109],y.t)
C.b_e=x([88,43,29,140,166,213,37,43,154],y.t)
C.aWZ=x([61,63,30,155,67,45,68,1,209],y.t)
C.aY0=x([100,80,8,43,154,1,51,26,71],y.t)
C.azv=x([142,78,78,16,255,128,34,197,171],y.t)
C.b0v=x([41,40,5,102,211,183,4,1,221],y.t)
C.aW9=x([51,50,17,168,209,192,23,25,82],y.t)
C.aVB=x([C.b0W,C.aNO,C.aFM,C.b83,C.b_e,C.aWZ,C.aY0,C.azv,C.b0v,C.aW9],y.S)
C.aXx=x([138,31,36,171,27,166,38,44,229],y.t)
C.aVu=x([67,87,58,169,82,115,26,59,179],y.t)
C.b4L=x([63,59,90,180,59,166,93,73,154],y.t)
C.b7u=x([40,40,21,116,143,209,34,39,175],y.t)
C.azE=x([47,15,16,183,34,223,49,45,183],y.t)
C.aPB=x([46,17,33,183,6,98,15,32,183],y.t)
C.bak=x([57,46,22,24,128,1,54,17,37],y.t)
C.aY8=x([65,32,73,115,28,128,23,128,205],y.t)
C.b2x=x([40,3,9,115,51,192,18,6,223],y.t)
C.aYo=x([87,37,9,115,59,77,64,21,47],y.t)
C.b0t=x([C.aXx,C.aVu,C.b4L,C.b7u,C.azE,C.aPB,C.bak,C.aY8,C.b2x,C.aYo],y.S)
C.b9n=x([104,55,44,218,9,54,53,130,226],y.t)
C.aHY=x([64,90,70,205,40,41,23,26,57],y.t)
C.b4J=x([54,57,112,184,5,41,38,166,213],y.t)
C.aWY=x([30,34,26,133,152,116,10,32,134],y.t)
C.b3z=x([39,19,53,221,26,114,32,73,255],y.t)
C.aW5=x([31,9,65,234,2,15,1,118,73],y.t)
C.b0r=x([75,32,12,51,192,255,160,43,51],y.t)
C.aX5=x([88,31,35,67,102,85,55,186,85],y.t)
C.aZk=x([56,21,23,111,59,205,45,37,192],y.t)
C.aZA=x([55,38,70,124,73,102,1,34,98],y.t)
C.b9D=x([C.b9n,C.aHY,C.b4J,C.aWY,C.b3z,C.aW5,C.b0r,C.aX5,C.aZk,C.aZA],y.S)
C.aZh=x([125,98,42,88,104,85,117,175,82],y.t)
C.aXd=x([95,84,53,89,128,100,113,101,45],y.t)
C.b1L=x([75,79,123,47,51,128,81,171,1],y.t)
C.aHR=x([57,17,5,71,102,57,53,41,49],y.t)
C.b4q=x([38,33,13,121,57,73,26,1,85],y.t)
C.b8X=x([41,10,67,138,77,110,90,47,114],y.t)
C.b0j=x([115,21,2,10,102,255,166,23,6],y.t)
C.aV0=x([101,29,16,10,85,128,101,196,26],y.t)
C.aXX=x([57,18,10,102,102,213,34,20,43],y.t)
C.b_7=x([117,20,15,36,163,128,68,1,26],y.t)
C.b04=x([C.aZh,C.aXd,C.b1L,C.aHR,C.b4q,C.b8X,C.b0j,C.aV0,C.aXX,C.b_7],y.S)
C.aYl=x([102,61,71,37,34,53,31,243,192],y.t)
C.b8K=x([69,60,71,38,73,119,28,222,37],y.t)
C.aYq=x([68,45,128,34,1,47,11,245,171],y.t)
C.ajq=x([62,17,19,70,146,85,55,62,70],y.t)
C.ba8=x([37,43,37,154,100,163,85,160,1],y.t)
C.b8i=x([63,9,92,136,28,64,32,201,85],y.t)
C.b6o=x([75,15,9,9,64,255,184,119,16],y.t)
C.aVp=x([86,6,28,5,64,255,25,248,1],y.t)
C.b3M=x([56,8,17,132,137,255,55,116,128],y.t)
C.aGK=x([58,15,20,82,135,57,26,121,40],y.t)
C.b1f=x([C.aYl,C.b8K,C.aYq,C.ajq,C.ba8,C.b8i,C.b6o,C.aVp,C.b3M,C.aGK],y.S)
C.b20=x([164,50,31,137,154,133,25,35,218],y.t)
C.aVm=x([51,103,44,131,131,123,31,6,158],y.t)
C.b8d=x([86,40,64,135,148,224,45,183,128],y.t)
C.b0a=x([22,26,17,131,240,154,14,1,209],y.t)
C.aNX=x([45,16,21,91,64,222,7,1,197],y.t)
C.b7v=x([56,21,39,155,60,138,23,102,213],y.t)
C.b9z=x([83,12,13,54,192,255,68,47,28],y.t)
C.b2z=x([85,26,85,85,128,128,32,146,171],y.t)
C.b_T=x([18,11,7,63,144,171,4,4,246],y.t)
C.aVK=x([35,27,10,146,174,171,12,26,128],y.t)
C.b_v=x([C.b20,C.aVm,C.b8d,C.b0a,C.aNX,C.b7v,C.b9z,C.b2z,C.b_T,C.aVK],y.S)
C.b5x=x([190,80,35,99,180,80,126,54,45],y.t)
C.b6Q=x([85,126,47,87,176,51,41,20,32],y.t)
C.b4x=x([101,75,128,139,118,146,116,128,85],y.t)
C.b6e=x([56,41,15,176,236,85,37,9,62],y.t)
C.aHB=x([71,30,17,119,118,255,17,18,138],y.t)
C.b1e=x([101,38,60,138,55,70,43,26,142],y.t)
C.b_E=x([146,36,19,30,171,255,97,27,20],y.t)
C.b38=x([138,45,61,62,219,1,81,188,64],y.t)
C.b84=x([32,41,20,117,151,142,20,21,163],y.t)
C.b6T=x([112,19,12,61,195,128,48,4,24],y.t)
C.b51=x([C.b5x,C.b6Q,C.b4x,C.b6e,C.aHB,C.b1e,C.b_E,C.b38,C.b84,C.b6T],y.S)
C.b0s=x([C.aaz,C.b7B,C.aVJ,C.aVB,C.b0t,C.b9D,C.b04,C.b1f,C.b_v,C.b51],y.o)
C.qZ=new A.iW(0,"none")
C.hd=new A.iW(1,"palette")
C.Z_=new A.iW(2,"rgb")
C.bup=new A.iW(3,"gray")
C.buq=new A.iW(4,"reserved4")
C.bur=new A.iW(5,"reserved5")
C.bus=new A.iW(6,"reserved6")
C.but=new A.iW(7,"reserved7")
C.buu=new A.iW(8,"reserved8")
C.he=new A.iW(9,"paletteRle")
C.YZ=new A.iW(10,"rgbRle")
C.buo=new A.iW(11,"grayRle")
C.b0F=x([C.qZ,C.hd,C.Z_,C.bup,C.buq,C.bur,C.bus,C.but,C.buu,C.he,C.YZ,C.buo],B.aa("r<iW>"))
C.b1I=x([0,1,1,1,0],y.t)
C.b1K=x([A.bEx(),A.bEE(),A.bEG(),A.bEz(),A.bEC(),A.bEI(),A.bEB(),A.bEH(),A.bEy(),A.bEA()],y.y)
C.vi=x([8,0,8,0],y.t)
C.aHV=x([5,3,5,3],y.t)
C.azz=x([3,5,3,5],y.t)
C.BC=x([0,8,0,8],y.t)
C.GU=x([4,4,4,4],y.t)
C.aFK=x([4,4,0,0],y.t)
C.Kv=x([C.vi,C.aHV,C.azz,C.BC,C.vi,C.GU,C.aFK,C.BC],y.S)
C.KI=x([80,88,23,71,30,30,62,62,4,4,4,4,4,4,4,4,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41],y.t)
C.pF=x([0,1,4,5,16,17,20,21,64,65,68,69,80,81,84,85,256,257,260,261,272,273,276,277,320,321,324,325,336,337,340,341,1024,1025,1028,1029,1040,1041,1044,1045,1088,1089,1092,1093,1104,1105,1108,1109,1280,1281,1284,1285,1296,1297,1300,1301,1344,1345,1348,1349,1360,1361,1364,1365,4096,4097,4100,4101,4112,4113,4116,4117,4160,4161,4164,4165,4176,4177,4180,4181,4352,4353,4356,4357,4368,4369,4372,4373,4416,4417,4420,4421,4432,4433,4436,4437,5120,5121,5124,5125,5136,5137,5140,5141,5184,5185,5188,5189,5200,5201,5204,5205,5376,5377,5380,5381,5392,5393,5396,5397,5440,5441,5444,5445,5456,5457,5460,5461,16384,16385,16388,16389,16400,16401,16404,16405,16448,16449,16452,16453,16464,16465,16468,16469,16640,16641,16644,16645,16656,16657,16660,16661,16704,16705,16708,16709,16720,16721,16724,16725,17408,17409,17412,17413,17424,17425,17428,17429,17472,17473,17476,17477,17488,17489,17492,17493,17664,17665,17668,17669,17680,17681,17684,17685,17728,17729,17732,17733,17744,17745,17748,17749,20480,20481,20484,20485,20496,20497,20500,20501,20544,20545,20548,20549,20560,20561,20564,20565,20736,20737,20740,20741,20752,20753,20756,20757,20800,20801,20804,20805,20816,20817,20820,20821,21504,21505,21508,21509,21520,21521,21524,21525,21568,21569,21572,21573,21584,21585,21588,21589,21760,21761,21764,21765,21776,21777,21780,21781,21824,21825,21828,21829,21840,21841,21844,21845],y.t)
C.KL=x([127,127,191,127,159,191,223,127,143,159,175,191,207,223,239,127,135,143,151,159,167,175,183,191,199,207,215,223,231,239,247,127,131,135,139,143,147,151,155,159,163,167,171,175,179,183,187,191,195,199,203,207,211,215,219,223,227,231,235,239,243,247,251,127,129,131,133,135,137,139,141,143,145,147,149,151,153,155,157,159,161,163,165,167,169,171,173,175,177,179,181,183,185,187,189,191,193,195,197,199,201,203,205,207,209,211,213,215,217,219,221,223,225,227,229,231,233,235,237,239,241,243,245,247,249,251,253,127],y.t)
C.KP=x([7,6,6,5,5,5,5,4,4,4,4,4,4,4,4,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],y.t)
C.pG=x([28679,28679,31752,-32759,-31735,-30711,-29687,-28663,29703,29703,30727,30727,-27639,-26615,-25591,-24567],y.t)
C.KW=x([6430,6400,6400,6400,3225,3225,3225,3225,944,944,944,944,976,976,976,976,1456,1456,1456,1456,1488,1488,1488,1488,718,718,718,718,718,718,718,718,750,750,750,750,750,750,750,750,1520,1520,1520,1520,1552,1552,1552,1552,428,428,428,428,428,428,428,428,428,428,428,428,428,428,428,428,654,654,654,654,654,654,654,654,1072,1072,1072,1072,1104,1104,1104,1104,1136,1136,1136,1136,1168,1168,1168,1168,1200,1200,1200,1200,1232,1232,1232,1232,622,622,622,622,622,622,622,622,1008,1008,1008,1008,1040,1040,1040,1040,44,44,44,44,44,44,44,44,44,44,44,44,44,44,44,44,396,396,396,396,396,396,396,396,396,396,396,396,396,396,396,396,1712,1712,1712,1712,1744,1744,1744,1744,846,846,846,846,846,846,846,846,1264,1264,1264,1264,1296,1296,1296,1296,1328,1328,1328,1328,1360,1360,1360,1360,1392,1392,1392,1392,1424,1424,1424,1424,686,686,686,686,686,686,686,686,910,910,910,910,910,910,910,910,1968,1968,1968,1968,2000,2000,2000,2000,2032,2032,2032,2032,16,16,16,16,10257,10257,10257,10257,12305,12305,12305,12305,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,878,878,878,878,878,878,878,878,1904,1904,1904,1904,1936,1936,1936,1936,-18413,-18413,-16365,-16365,-14317,-14317,-10221,-10221,590,590,590,590,590,590,590,590,782,782,782,782,782,782,782,782,1584,1584,1584,1584,1616,1616,1616,1616,1648,1648,1648,1648,1680,1680,1680,1680,814,814,814,814,814,814,814,814,1776,1776,1776,1776,1808,1808,1808,1808,1840,1840,1840,1840,1872,1872,1872,1872,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,14353,14353,14353,14353,16401,16401,16401,16401,22547,22547,24595,24595,20497,20497,20497,20497,18449,18449,18449,18449,26643,26643,28691,28691,30739,30739,-32749,-32749,-30701,-30701,-28653,-28653,-26605,-26605,-24557,-24557,-22509,-22509,-20461,-20461,8207,8207,8207,8207,8207,8207,8207,8207,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,524,524,524,524,524,524,524,524,524,524,524,524,524,524,524,524,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,492,492,492,492,492,492,492,492,492,492,492,492,492,492,492,492,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232],y.t)
C.b4B=x([5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],y.t)
C.LA=x([0,1,2,3,6,4,5,6,6,6,6,6,6,6,6,7,0],y.t)
C.biC=new A.rm(0,"none")
C.biD=new A.rm(1,"sub")
C.biE=new A.rm(2,"up")
C.biF=new A.rm(3,"average")
C.biG=new A.rm(4,"paeth")
C.LE=x([C.biC,C.biD,C.biE,C.biF,C.biG],B.aa("r<rm>"))
C.bhK=new A.cz("/PDF")
C.bhM=new A.cz("/Text")
C.bhB=new A.cz("/ImageB")
C.bhI=new A.cz("/ImageC")
C.b5V=x([C.bhK,C.bhM,C.bhB,C.bhI],B.aa("r<cz>"))
C.f1=x([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],y.t)
C.vA=x([0,1,3,7,15,31,63,127,255],y.t)
C.M2=x([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],y.t)
C.e9=x([255,255,255,255,255,255,255,255,255,255,255],y.t)
C.jo=x([C.e9,C.e9,C.e9],y.S)
C.b_L=x([176,246,255,255,255,255,255,255,255,255,255],y.t)
C.b9b=x([223,241,252,255,255,255,255,255,255,255,255],y.t)
C.aUI=x([249,253,253,255,255,255,255,255,255,255,255],y.t)
C.b0o=x([C.b_L,C.b9b,C.aUI],y.S)
C.aZ4=x([255,244,252,255,255,255,255,255,255,255,255],y.t)
C.aYd=x([234,254,254,255,255,255,255,255,255,255,255],y.t)
C.Mt=x([253,255,255,255,255,255,255,255,255,255,255],y.t)
C.aVi=x([C.aZ4,C.aYd,C.Mt],y.S)
C.b8c=x([255,246,254,255,255,255,255,255,255,255,255],y.t)
C.b3C=x([239,253,254,255,255,255,255,255,255,255,255],y.t)
C.M6=x([254,255,254,255,255,255,255,255,255,255,255],y.t)
C.b6j=x([C.b8c,C.b3C,C.M6],y.S)
C.IV=x([255,248,254,255,255,255,255,255,255,255,255],y.t)
C.aWo=x([251,255,254,255,255,255,255,255,255,255,255],y.t)
C.b2a=x([C.IV,C.aWo,C.e9],y.S)
C.v2=x([255,253,254,255,255,255,255,255,255,255,255],y.t)
C.b1Q=x([251,254,254,255,255,255,255,255,255,255,255],y.t)
C.aWM=x([C.v2,C.b1Q,C.M6],y.S)
C.aFq=x([255,254,253,255,254,255,255,255,255,255,255],y.t)
C.aYT=x([250,255,254,255,254,255,255,255,255,255,255],y.t)
C.pM=x([254,255,255,255,255,255,255,255,255,255,255],y.t)
C.b_g=x([C.aFq,C.aYT,C.pM],y.S)
C.aXV=x([C.jo,C.b0o,C.aVi,C.b6j,C.b2a,C.aWM,C.b_g,C.jo],y.o)
C.an0=x([217,255,255,255,255,255,255,255,255,255,255],y.t)
C.b_z=x([225,252,241,253,255,255,254,255,255,255,255],y.t)
C.b4F=x([234,250,241,250,253,255,253,254,255,255,255],y.t)
C.b6U=x([C.an0,C.b_z,C.b4F],y.S)
C.vK=x([255,254,255,255,255,255,255,255,255,255,255],y.t)
C.aUQ=x([223,254,254,255,255,255,255,255,255,255,255],y.t)
C.aNY=x([238,253,254,254,255,255,255,255,255,255,255],y.t)
C.b3w=x([C.vK,C.aUQ,C.aNY],y.S)
C.aYn=x([249,254,255,255,255,255,255,255,255,255,255],y.t)
C.b86=x([C.IV,C.aYn,C.e9],y.S)
C.b73=x([255,253,255,255,255,255,255,255,255,255,255],y.t)
C.b1N=x([247,254,255,255,255,255,255,255,255,255,255],y.t)
C.b1m=x([C.b73,C.b1N,C.e9],y.S)
C.aKu=x([252,255,255,255,255,255,255,255,255,255,255],y.t)
C.azr=x([C.v2,C.aKu,C.e9],y.S)
C.Mz=x([255,254,254,255,255,255,255,255,255,255,255],y.t)
C.aNW=x([C.Mz,C.Mt,C.e9],y.S)
C.b3p=x([255,254,253,255,255,255,255,255,255,255,255],y.t)
C.J8=x([250,255,255,255,255,255,255,255,255,255,255],y.t)
C.aKq=x([C.b3p,C.J8,C.pM],y.S)
C.aFy=x([C.b6U,C.b3w,C.b86,C.b1m,C.azr,C.aNW,C.aKq,C.jo],y.o)
C.b54=x([186,251,250,255,255,255,255,255,255,255,255],y.t)
C.aWa=x([234,251,244,254,255,255,255,255,255,255,255],y.t)
C.b6m=x([251,251,243,253,254,255,254,255,255,255,255],y.t)
C.aWI=x([C.b54,C.aWa,C.b6m],y.S)
C.aWs=x([236,253,254,255,255,255,255,255,255,255,255],y.t)
C.b3k=x([251,253,253,254,254,255,255,255,255,255,255],y.t)
C.aZK=x([C.v2,C.aWs,C.b3k],y.S)
C.b5v=x([254,254,254,255,255,255,255,255,255,255,255],y.t)
C.aWj=x([C.Mz,C.b5v,C.e9],y.S)
C.b6w=x([254,254,255,255,255,255,255,255,255,255,255],y.t)
C.aWp=x([C.vK,C.b6w,C.pM],y.S)
C.MA=x([C.e9,C.pM,C.e9],y.S)
C.aFu=x([C.aWI,C.aZK,C.aWj,C.aWp,C.MA,C.jo,C.jo,C.jo],y.o)
C.aYP=x([248,255,255,255,255,255,255,255,255,255,255],y.t)
C.aXc=x([250,254,252,254,255,255,255,255,255,255,255],y.t)
C.aW7=x([248,254,249,253,255,255,255,255,255,255,255],y.t)
C.aZU=x([C.aYP,C.aXc,C.aW7],y.S)
C.aCf=x([255,253,253,255,255,255,255,255,255,255,255],y.t)
C.b7k=x([246,253,253,255,255,255,255,255,255,255,255],y.t)
C.aWL=x([252,254,251,254,254,255,255,255,255,255,255],y.t)
C.b7i=x([C.aCf,C.b7k,C.aWL],y.S)
C.b9W=x([255,254,252,255,255,255,255,255,255,255,255],y.t)
C.aW_=x([248,254,253,255,255,255,255,255,255,255,255],y.t)
C.aKp=x([253,255,254,254,255,255,255,255,255,255,255],y.t)
C.b2r=x([C.b9W,C.aW_,C.aKp],y.S)
C.b9t=x([255,251,254,255,255,255,255,255,255,255,255],y.t)
C.b0Y=x([245,251,254,255,255,255,255,255,255,255,255],y.t)
C.b1c=x([253,253,254,255,255,255,255,255,255,255,255],y.t)
C.aTm=x([C.b9t,C.b0Y,C.b1c],y.S)
C.aUC=x([255,251,253,255,255,255,255,255,255,255,255],y.t)
C.aZf=x([252,253,254,255,255,255,255,255,255,255,255],y.t)
C.b5S=x([C.aUC,C.aZf,C.vK],y.S)
C.aK_=x([255,252,255,255,255,255,255,255,255,255,255],y.t)
C.b9j=x([249,255,254,255,255,255,255,255,255,255,255],y.t)
C.aXs=x([255,255,254,255,255,255,255,255,255,255,255],y.t)
C.ajp=x([C.aK_,C.b9j,C.aXs],y.S)
C.baa=x([255,255,253,255,255,255,255,255,255,255,255],y.t)
C.aWn=x([C.baa,C.J8,C.e9],y.S)
C.aKo=x([C.aZU,C.b7i,C.b2r,C.aTm,C.b5S,C.ajp,C.aWn,C.MA],y.o)
C.b6H=x([C.aXV,C.aFy,C.aFu,C.aKo],y.M)
C.a0i=new A.hM(4,"jpeg")
C.a0j=new A.hM(5,"png")
C.a0k=new A.hM(7,"reserved7")
C.a0l=new A.hM(8,"reserved8")
C.a0m=new A.hM(9,"reserved9")
C.a0e=new A.hM(10,"reserved10")
C.a0f=new A.hM(11,"cmyk")
C.a0g=new A.hM(12,"cmykRle8")
C.a0h=new A.hM(13,"cmykRle4")
C.M7=x([C.yr,C.rN,C.rO,C.rP,C.a0i,C.a0j,C.rQ,C.a0k,C.a0l,C.a0m,C.a0e,C.a0f,C.a0g,C.a0h],B.aa("r<hM>"))
C.vD=x([0,128,192,224,240,248,252,254,255],y.t)
C.Mm=x([137,80,78,71,13,10,26,10],y.t)
C.vE=x([0,1,3,7,15,31,63,127,255,511,1023,2047,4095,8191,16383,32767,65535,131071,262143,524287,1048575,2097151,4194303,8388607,16777215,33554431,67108863,134217727,268435455,536870911,1073741823,2147483647,4294967295],y.t)
C.b7c=x([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],y.t)
C.b7p=x([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],y.t)
C.i6=new A.m4(0,"topLeft")
C.bho=new A.m4(1,"topRight")
C.bhp=new A.m4(2,"bottomRight")
C.bhq=new A.m4(3,"bottomLeft")
C.bhr=new A.m4(4,"leftTop")
C.bhs=new A.m4(5,"rightTop")
C.bht=new A.m4(6,"rightBottom")
C.bhu=new A.m4(7,"leftBottom")
C.b7N=x([C.i6,C.bho,C.bhp,C.bhq,C.bhr,C.bhs,C.bht,C.bhu],B.aa("r<m4>"))
C.ZS=new A.xx(0,"predictor")
C.bwh=new A.xx(1,"crossColor")
C.bwi=new A.xx(2,"subtractGreen")
C.ZT=new A.xx(3,"colorIndexing")
C.b7R=x([C.ZS,C.bwh,C.bwi,C.ZT],B.aa("r<xx>"))
C.ec=x([0,17,34,51,68,85,102,119,136,153,170,187,204,221,238,255],y.t)
C.MG=x([73,67,67,95,80,82,79,70,73,76,69,0],y.t)
C.b8z=x([A.bEJ(),A.bED(),A.bET(),A.bER(),A.bEL(),A.bEK(),A.bEM()],y.y)
C.MM=x([0,4,8,12,128,132,136,140,256,260,264,268,384,388,392,396],y.t)
C.b8P=x([null,A.bF8(),A.bF9(),A.bF7()],B.aa("r<~(j,j,j,j,j,ft)?>"))
C.pZ=x([0,36,72,109,145,182,218,255],y.t)
C.f2=x([0,8,16,24,32,41,49,57,65,74,82,90,98,106,115,123,131,139,148,156,164,172,180,189,197,205,213,222,230,238,246,255],y.t)
C.b9d=x([8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8],y.t)
C.biV=new A.m9(0,"bitmap")
C.WO=new A.m9(1,"grayscale")
C.biW=new A.m9(2,"indexed")
C.WP=new A.m9(3,"rgb")
C.WQ=new A.m9(4,"cmyk")
C.biX=new A.m9(5,"multiChannel")
C.biY=new A.m9(6,"duoTone")
C.WR=new A.m9(7,"lab")
C.b9h=x([C.biV,C.WO,C.biW,C.WP,C.WQ,C.biX,C.biY,C.WR],B.aa("r<m9>"))
C.b9G=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0],y.t)
C.b9I=x(["/UseNone","/UseOutlines","/UseThumbs","/FullScreen"],y.s)
C.atN=x([2,6,2,6],y.t)
C.aKc=x([6,2,6,2],y.t)
C.atG=x([2,2,6,6],y.t)
C.amQ=x([1,3,3,9],y.t)
C.aFA=x([4,0,12,0],y.t)
C.azw=x([3,1,9,3],y.t)
C.aRt=x([8,8,0,0],y.t)
C.aFC=x([4,12,0,0],y.t)
C.am5=x([16,0,0,0],y.t)
C.aiT=x([12,4,0,0],y.t)
C.aKm=x([6,6,2,2],y.t)
C.azB=x([3,9,1,3],y.t)
C.aiS=x([12,0,4,0],y.t)
C.aUG=x([9,3,3,1],y.t)
C.d3=x([C.GU,C.atN,C.vi,C.aKc,C.atG,C.amQ,C.aFA,C.azw,C.aRt,C.aFC,C.am5,C.aiT,C.aKm,C.azB,C.aiS,C.aUG],y.S)
C.jp=x([0,-128,64,-64,32,-96,96,-32,16,-112,80,-48,48,-80,112,-16,8,-120,72,-56,40,-88,104,-24,24,-104,88,-40,56,-72,120,-8,4,-124,68,-60,36,-92,100,-28,20,-108,84,-44,52,-76,116,-12,12,-116,76,-52,44,-84,108,-20,28,-100,92,-36,60,-68,124,-4,2,-126,66,-62,34,-94,98,-30,18,-110,82,-46,50,-78,114,-14,10,-118,74,-54,42,-86,106,-22,26,-102,90,-38,58,-70,122,-6,6,-122,70,-58,38,-90,102,-26,22,-106,86,-42,54,-74,118,-10,14,-114,78,-50,46,-82,110,-18,30,-98,94,-34,62,-66,126,-2,1,-127,65,-63,33,-95,97,-31,17,-111,81,-47,49,-79,113,-15,9,-119,73,-55,41,-87,105,-23,25,-103,89,-39,57,-71,121,-7,5,-123,69,-59,37,-91,101,-27,21,-107,85,-43,53,-75,117,-11,13,-115,77,-51,45,-83,109,-19,29,-99,93,-35,61,-67,125,-3,3,-125,67,-61,35,-93,99,-29,19,-109,83,-45,51,-77,115,-13,11,-117,75,-53,43,-85,107,-21,27,-101,91,-37,59,-69,123,-5,7,-121,71,-57,39,-89,103,-25,23,-105,87,-41,55,-73,119,-9,15,-113,79,-49,47,-81,111,-17,31,-97,95,-33,63,-65,127,-1],y.t)
C.bew={ProcessingSoftware:0,SubfileType:1,OldSubfileType:2,ImageWidth:3,ImageLength:4,ImageHeight:5,BitsPerSample:6,Compression:7,PhotometricInterpretation:8,Thresholding:9,CellWidth:10,CellLength:11,FillOrder:12,DocumentName:13,ImageDescription:14,Make:15,Model:16,StripOffsets:17,Orientation:18,SamplesPerPixel:19,RowsPerStrip:20,StripByteCounts:21,MinSampleValue:22,MaxSampleValue:23,XResolution:24,YResolution:25,PlanarConfiguration:26,PageName:27,XPosition:28,YPosition:29,GrayResponseUnit:30,GrayResponseCurve:31,T4Options:32,T6Options:33,ResolutionUnit:34,PageNumber:35,ColorResponseUnit:36,TransferFunction:37,Software:38,DateTime:39,Artist:40,HostComputer:41,Predictor:42,WhitePoint:43,PrimaryChromaticities:44,ColorMap:45,HalftoneHints:46,TileWidth:47,TileLength:48,TileOffsets:49,TileByteCounts:50,BadFaxLines:51,CleanFaxData:52,ConsecutiveBadFaxLines:53,InkSet:54,InkNames:55,NumberofInks:56,DotRange:57,TargetPrinter:58,ExtraSamples:59,SampleFormat:60,SMinSampleValue:61,SMaxSampleValue:62,TransferRange:63,ClipPath:64,JPEGProc:65,JPEGInterchangeFormat:66,JPEGInterchangeFormatLength:67,YCbCrCoefficients:68,YCbCrSubSampling:69,YCbCrPositioning:70,ReferenceBlackWhite:71,ApplicationNotes:72,Rating:73,CFARepeatPatternDim:74,CFAPattern:75,BatteryLevel:76,Copyright:77,ExposureTime:78,FNumber:79,"IPTC-NAA":80,ExifOffset:81,InterColorProfile:82,ExposureProgram:83,SpectralSensitivity:84,GPSOffset:85,ISOSpeed:86,OECF:87,SensitivityType:88,RecommendedExposureIndex:89,ExifVersion:90,DateTimeOriginal:91,DateTimeDigitized:92,OffsetTime:93,OffsetTimeOriginal:94,OffsetTimeDigitized:95,ComponentsConfiguration:96,CompressedBitsPerPixel:97,ShutterSpeedValue:98,ApertureValue:99,BrightnessValue:100,ExposureBiasValue:101,MaxApertureValue:102,SubjectDistance:103,MeteringMode:104,LightSource:105,Flash:106,FocalLength:107,SubjectArea:108,MakerNote:109,UserComment:110,SubSecTime:111,SubSecTimeOriginal:112,SubSecTimeDigitized:113,XPTitle:114,XPComment:115,XPAuthor:116,XPKeywords:117,XPSubject:118,FlashPixVersion:119,ColorSpace:120,ExifImageWidth:121,ExifImageLength:122,RelatedSoundFile:123,InteroperabilityOffset:124,FlashEnergy:125,SpatialFrequencyResponse:126,FocalPlaneXResolution:127,FocalPlaneYResolution:128,FocalPlaneResolutionUnit:129,SubjectLocation:130,ExposureIndex:131,SensingMethod:132,FileSource:133,SceneType:134,CVAPattern:135,CustomRendered:136,ExposureMode:137,WhiteBalance:138,DigitalZoomRatio:139,FocalLengthIn35mmFilm:140,SceneCaptureType:141,GainControl:142,Contrast:143,Saturation:144,Sharpness:145,DeviceSettingDescription:146,SubjectDistanceRange:147,ImageUniqueID:148,CameraOwnerName:149,BodySerialNumber:150,LensSpecification:151,LensMake:152,LensModel:153,LensSerialNumber:154,Gamma:155,PrintIM:156,Padding:157,OffsetSchema:158,OwnerName:159,SerialNumber:160,InteropIndex:161,InteropVersion:162,RelatedImageFileFormat:163,RelatedImageWidth:164,RelatedImageLength:165,GPSVersionID:166,GPSLatitudeRef:167,GPSLatitude:168,GPSLongitudeRef:169,GPSLongitude:170,GPSAltitudeRef:171,GPSAltitude:172,GPSTimeStamp:173,GPSSatellites:174,GPSStatus:175,GPSMeasureMode:176,GPSDOP:177,GPSSpeedRef:178,GPSSpeed:179,GPSTrackRef:180,GPSTrack:181,GPSImgDirectionRef:182,GPSImgDirection:183,GPSMapDatum:184,GPSDestLatitudeRef:185,GPSDestLatitude:186,GPSDestLongitudeRef:187,GPSDestLongitude:188,GPSDestBearingRef:189,GPSDestBearing:190,GPSDestDistanceRef:191,GPSDestDistance:192,GPSProcessingMethod:193,GPSAreaInformation:194,GPSDate:195,GPSDifferential:196}
C.vZ=new B.ai(C.bew,[11,254,255,256,257,257,258,259,262,263,264,265,266,269,270,271,272,273,274,277,278,279,280,281,282,283,284,285,286,287,290,291,292,293,296,297,300,301,305,306,315,316,317,318,319,320,321,322,323,324,325,326,327,328,332,333,334,336,337,338,339,340,341,342,343,512,513,514,529,530,531,532,700,18246,33421,33422,33423,33432,33434,33437,33723,34665,34675,34850,34852,34853,34855,34856,34864,34866,36864,36867,36868,36880,36881,36882,37121,37122,37377,37378,37379,37380,37381,37382,37383,37384,37385,37386,37396,37500,37510,37520,37521,37522,40091,40092,40093,40094,40095,40960,40961,40962,40963,40964,40965,41483,41484,41486,41487,41488,41492,41493,41495,41728,41729,41730,41985,41986,41987,41988,41989,41990,41991,41992,41993,41994,41995,41996,42016,42032,42033,42034,42035,42036,42037,42240,50341,59932,59933,65e3,65001,1,2,4096,4097,4098,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],B.aa("ai<p,j>"))
C.wh=new A.b1(0,"ExifVersion")
C.wi=new A.b1(1,"FlashpixVersion")
C.bgg=new A.b1(2,"ColorSpace")
C.wj=new A.b1(3,"PixelXDimension")
C.wk=new A.b1(4,"PixelYDimension")
C.bgL=new A.b1(5,"ComponentsConfiguration")
C.bgV=new A.b1(6,"CompressedBitsPerPixel")
C.bh3=new A.b1(7,"MakerNote")
C.bhd=new A.b1(8,"UserComment")
C.bhn=new A.b1(9,"RelatedSoundFile")
C.bg6=new A.b1(10,"DateTimeOriginal")
C.bg7=new A.b1(11,"DateTimeDigitized")
C.bg8=new A.b1(12,"SubsecTime")
C.bg9=new A.b1(13,"SubsecTimeOriginal")
C.bga=new A.b1(14,"SubsecTimeDigitized")
C.bgb=new A.b1(15,"ExposureTime")
C.bgc=new A.b1(16,"FNumber")
C.bgd=new A.b1(17,"ExposureProgram")
C.bge=new A.b1(18,"SpectralSensitivity")
C.bgf=new A.b1(19,"ISOSpeedRatings")
C.bgh=new A.b1(20,"OECF")
C.bgi=new A.b1(21,"ShutterSpeedValue")
C.bgj=new A.b1(22,"ApertureValue")
C.bgk=new A.b1(23,"BrightnessValue")
C.bgl=new A.b1(24,"ExposureBias")
C.bgm=new A.b1(25,"MaxApertureValue")
C.bgn=new A.b1(26,"SubjectDistance")
C.bgo=new A.b1(27,"MeteringMode")
C.bgp=new A.b1(28,"LightSource")
C.bgq=new A.b1(29,"Flash")
C.bgr=new A.b1(30,"SubjectArea")
C.bgs=new A.b1(31,"FocalLength")
C.bgt=new A.b1(32,"FlashEnergy")
C.bgu=new A.b1(33,"SpatialFrequencyResponse")
C.bgv=new A.b1(34,"FocalPlaneXResolution")
C.bgw=new A.b1(35,"FocalPlaneYResolution")
C.bgx=new A.b1(36,"FocalPlaneResolutionUnit")
C.bgy=new A.b1(37,"SubjectLocation")
C.bgz=new A.b1(38,"ExposureIndex")
C.bgA=new A.b1(39,"SensingMethod")
C.bgB=new A.b1(40,"FileSource")
C.bgC=new A.b1(41,"SceneType")
C.bgD=new A.b1(42,"CFAPattern")
C.bgE=new A.b1(43,"CustomRendered")
C.bgF=new A.b1(44,"ExposureMode")
C.bgG=new A.b1(45,"WhiteBalance")
C.bgH=new A.b1(46,"DigitalZoomRation")
C.bgI=new A.b1(47,"FocalLengthIn35mmFilm")
C.bgJ=new A.b1(48,"SceneCaptureType")
C.bgK=new A.b1(49,"GainControl")
C.bgM=new A.b1(50,"Contrast")
C.bgN=new A.b1(51,"Saturation")
C.bgO=new A.b1(52,"Sharpness")
C.bgP=new A.b1(53,"DeviceSettingDescription")
C.bgQ=new A.b1(54,"SubjectDistanceRange")
C.bgR=new A.b1(55,"InteroperabilityIFDPointer")
C.bgS=new A.b1(56,"ImageUniqueID")
C.bgT=new A.b1(57,"ImageWidth")
C.bgU=new A.b1(58,"ImageHeight")
C.wl=new A.b1(59,"ExifIFDPointer")
C.bgW=new A.b1(60,"GPSInfoIFDPointer")
C.bgX=new A.b1(61,"BitsPerSample")
C.bgY=new A.b1(62,"Compression")
C.bgZ=new A.b1(63,"PhotometricInterpretation")
C.wm=new A.b1(64,"Orientation")
C.bh_=new A.b1(65,"SamplesPerPixel")
C.bh0=new A.b1(66,"PlanarConfiguration")
C.bh1=new A.b1(67,"YCbCrSubSampling")
C.bh2=new A.b1(68,"YCbCrPositioning")
C.qm=new A.b1(69,"XResolution")
C.qn=new A.b1(70,"YResolution")
C.bh4=new A.b1(71,"ResolutionUnit")
C.bh5=new A.b1(72,"StripOffsets")
C.bh6=new A.b1(73,"RowsPerStrip")
C.bh7=new A.b1(74,"StripByteCounts")
C.bh8=new A.b1(75,"JPEGInterchangeFormat")
C.bh9=new A.b1(76,"JPEGInterchangeFormatLength")
C.bha=new A.b1(77,"TransferFunction")
C.bhb=new A.b1(78,"WhitePoint")
C.bhc=new A.b1(79,"PrimaryChromaticities")
C.bhe=new A.b1(80,"YCbCrCoefficients")
C.bhf=new A.b1(81,"ReferenceBlackWhite")
C.bhg=new A.b1(82,"DateTime")
C.bhh=new A.b1(83,"ImageDescription")
C.bhi=new A.b1(84,"Make")
C.bhj=new A.b1(85,"Model")
C.bhk=new A.b1(86,"Software")
C.bhl=new A.b1(87,"Artist")
C.bhm=new A.b1(88,"Copyright")
C.bc_=new B.ca([36864,C.wh,40960,C.wi,40961,C.bgg,40962,C.wj,40963,C.wk,37121,C.bgL,37122,C.bgV,37500,C.bh3,37510,C.bhd,40964,C.bhn,36867,C.bg6,36868,C.bg7,37520,C.bg8,37521,C.bg9,37522,C.bga,33434,C.bgb,33437,C.bgc,34850,C.bgd,34852,C.bge,34855,C.bgf,34856,C.bgh,37377,C.bgi,37378,C.bgj,37379,C.bgk,37380,C.bgl,37381,C.bgm,37382,C.bgn,37383,C.bgo,37384,C.bgp,37385,C.bgq,37396,C.bgr,37386,C.bgs,41483,C.bgt,41484,C.bgu,41486,C.bgv,41487,C.bgw,41488,C.bgx,41492,C.bgy,41493,C.bgz,41495,C.bgA,41728,C.bgB,41729,C.bgC,41730,C.bgD,41985,C.bgE,41986,C.bgF,41987,C.bgG,41988,C.bgH,41989,C.bgI,41990,C.bgJ,41991,C.bgK,41992,C.bgM,41993,C.bgN,41994,C.bgO,41995,C.bgP,41996,C.bgQ,40965,C.bgR,42016,C.bgS,256,C.bgT,257,C.bgU,34665,C.wl,34853,C.bgW,258,C.bgX,259,C.bgY,262,C.bgZ,274,C.wm,277,C.bh_,284,C.bh0,530,C.bh1,531,C.bh2,282,C.qm,283,C.qn,296,C.bh4,273,C.bh5,278,C.bh6,279,C.bh7,513,C.bh8,514,C.bh9,301,C.bha,318,C.bhb,319,C.bhc,529,C.bhe,532,C.bhf,306,C.bhg,270,C.bhh,271,C.bhi,272,C.bhj,305,C.bhk,315,C.bhl,33432,C.bhm],B.aa("ca<j,b1>"))
C.bc6=new B.ca([1611,1611,1612,1612,1613,1613,1614,1614,1615,1615,1616,1616,1617,1617,1618,1618,1648,1648,64606,64606,64607,64607,64608,64608,64609,64609,64610,64610,64611,64611],y.E)
C.Se=new B.ca([34665,"exif",40965,"interop",34853,"gps"],B.aa("ca<j,p>"))
C.Sj=new B.ca([1575,65165,1576,65167,1578,65173,1579,65177,1580,65181,1581,65185,1582,65189,1583,65193,1584,65195,1585,65197,1586,65199,1587,65201,1588,65205,1589,65209,1590,65213,1591,65217,1592,65221,1593,65225,1594,65229,1601,65233,1602,65237,1603,65241,1604,65245,1605,65249,1606,65253,1607,65257,1608,65261,1609,65263,1610,65265,1569,65152,1570,65153,1571,65155,1572,65157,1573,65159,1574,65161,1577,65171],y.E)
C.St=new B.ca([C.eT,1,C.fk,3,C.fl,15,C.a5,255,C.cu,65535,C.hQ,4294967295,C.iX,127,C.iY,32767,C.iZ,2147483647,C.fm,1,C.fX,1,C.hP,1],B.aa("ca<ii,j>"))
C.ql=new A.a0O(1,"inUse")
C.lM=new A.nw(0,0,0,0,0,0,0,0)
C.wn=new A.cz("/DeviceRGB")
C.bhv=new A.cz("/WinAnsiEncoding")
C.bhw=new A.cz("/Identity-H")
C.bhx=new A.cz("/Page")
C.bhy=new A.cz("/ASCII85Decode")
C.bhz=new A.cz("/FlateDecode")
C.bhA=new A.cz("/RelativeColorimetric")
C.T2=new A.cz("/FontDescriptor")
C.bhC=new A.cz("/Pages")
C.T3=new A.cz("/DeviceGray")
C.bhD=new A.cz("/DCTDecode")
C.bhE=new A.cz("/Group")
C.bhF=new A.cz("/DeviceCMYK")
C.bhG=new A.cz("/CIDFontType2")
C.bhH=new A.cz("/XRef")
C.bhJ=new A.cz("/Catalog")
C.wo=new A.cz("/Font")
C.bhL=new A.cz("/Identity")
C.bhN=new A.cz("/Transparency")
C.lN=new A.cP(0)
C.bhO=new A.cP(10)
C.bhP=new A.cP(1000)
C.bhR=new A.cP(79)
C.wp=new A.cP(8)
C.bhS=new A.a0U(595.275590551181,841.8897637795275,56.69291338582677,56.69291338582677,56.69291338582677,56.69291338582677)
C.bhT=new A.ayJ(0,"none")
C.bDd=new A.ayK(0,"none")
C.T4=new A.ayQ(1,"pdf_1_5")
C.bhU=new A.a0W(null,null,!1,C.T4,!1)
C.bhV=new A.a0X(0,"binary")
C.jD=new A.a0X(1,"literal")
C.wq=new A.ayN(0,"fill")
C.bg5=new A.a0O(0,"free")
C.bhW=new A.l2(0,C.bg5,0,65535)
C.qr=new A.p6(0,"invalid")
C.WJ=new A.p6(1,"pbm")
C.WK=new A.p6(2,"pgm2")
C.WL=new A.p6(3,"pgm5")
C.biH=new A.p6(4,"ppm3")
C.WM=new A.p6(5,"ppm6")
C.wt=new A.p6(6,"pbm4")
C.XB=new B.e8([C.fm,C.fX,C.hP],B.aa("e8<ii>"))
C.Z2=new A.li(0,"bilevel")
C.bux=new A.li(1,"gray4bit")
C.buy=new A.li(2,"gray")
C.buz=new A.li(3,"grayAlpha")
C.buA=new A.li(4,"palette")
C.Z3=new A.li(5,"rgb")
C.buB=new A.li(6,"rgba")
C.Z4=new A.li(7,"yCbCrSub")
C.mk=new A.li(8,"generic")
C.Z5=new A.li(9,"invalid")
C.bvi=new A.aHm(6,"postScriptName")
C.r6=new A.CC(0,"undefined")
C.xM=new A.CC(1,"lossy")
C.r7=new A.CC(2,"lossless")
C.xN=new A.CC(3,"animated")
C.ri=new A.D0(0,"none")
C.bBn=new A.D0(1,"partial")
C.bBo=new A.D0(2,"full")
C.mr=new A.D0(3,"finish")
C.a_J=new A.DT(0,"header")
C.bCD=new A.DT(1,"blocks")
C.bCE=new A.DT(2,"trailer")
C.a_K=new A.DT(3,"done")
C.yf=new A.b0L(null)})();(function staticFields(){$.mV=B.cp()
$.bis=null
$.b81=null
$.bfM=!1
$.bwj=B.b([A.b96(),A.bEV(),A.bF_(),A.bF0(),A.bF1(),A.bF2(),A.bF3(),A.bF4(),A.bF5(),A.bF6(),A.bEW(),A.bEX(),A.bEY(),A.bEZ(),A.b96(),A.b96()],B.aa("r<j(j,jH,j)>"))
$.dy=null
$.bc7=B.cp()
$.b6a=B.u(B.aa("N"),y.N)})();(function lazyInitializers(){var x=a.lazyFinal,w=a.lazy
x($,"bIf","b3Z",()=>B.oW(0))
x($,"bIt","b9F",()=>B.no(C.an_))
x($,"bIs","b4_",()=>B.no(C.IA))
x($,"bIr","blG",()=>B.no(C.atT))
x($,"bIq","b9E",()=>B.no(C.M2))
x($,"bIn","b9D",()=>B.no(C.aVn))
x($,"bIu","b9G",()=>B.no(C.aX1))
x($,"bIp","blF",()=>B.IE(C.atB))
x($,"bIo","blE",()=>B.IE(C.aTQ))
x($,"bIJ","b41",()=>B.IE(C.aYu))
x($,"bIH","b9I",()=>B.IE(C.aYw))
x($,"bII","blN",()=>A.b7O($.b41(),$.b9F(),257,286,15))
x($,"bIG","blM",()=>A.b7O($.b9I(),$.b4_(),0,30,15))
x($,"bIF","blL",()=>A.b7O(null,$.blG(),0,19,7))
x($,"bG5","bko",()=>A.b5y(C.b9d,!1))
x($,"bG4","bkn",()=>A.b5y(C.b4B,!1))
x($,"bL2","b4b",()=>{var v=null,u="ISOSpeed"
return B.af([11,A.a8("ProcessingSoftware",C.bE,v),254,A.a8("SubfileType",C.cE,1),255,A.a8("OldSubfileType",C.cE,1),256,A.a8("ImageWidth",C.cE,1),257,A.a8("ImageLength",C.cE,1),258,A.a8("BitsPerSample",C.bf,1),259,A.a8("Compression",C.bf,1),262,A.a8("PhotometricInterpretation",C.bf,1),263,A.a8("Thresholding",C.bf,1),264,A.a8("CellWidth",C.bf,1),265,A.a8("CellLength",C.bf,1),266,A.a8("FillOrder",C.bf,1),269,A.a8("DocumentName",C.bE,v),270,A.a8("ImageDescription",C.bE,v),271,A.a8("Make",C.bE,v),272,A.a8("Model",C.bE,v),273,A.a8("StripOffsets",C.cE,v),274,A.a8("Orientation",C.bf,1),277,A.a8("SamplesPerPixel",C.bf,1),278,A.a8("RowsPerStrip",C.cE,1),279,A.a8("StripByteCounts",C.cE,1),280,A.a8("MinSampleValue",C.bf,1),281,A.a8("MaxSampleValue",C.bf,1),282,A.a8("XResolution",C.dO,1),283,A.a8("YResolution",C.dO,1),284,A.a8("PlanarConfiguration",C.bf,1),285,A.a8("PageName",C.bE,v),286,A.a8("XPosition",C.dO,1),287,A.a8("YPosition",C.dO,1),290,A.a8("GrayResponseUnit",C.bf,1),291,A.a8("GrayResponseCurve",C.a3,v),292,A.a8("T4Options",C.a3,v),293,A.a8("T6Options",C.a3,v),296,A.a8("ResolutionUnit",C.bf,1),297,A.a8("PageNumber",C.bf,2),300,A.a8("ColorResponseUnit",C.a3,v),301,A.a8("TransferFunction",C.bf,768),305,A.a8("Software",C.bE,v),306,A.a8("DateTime",C.bE,v),315,A.a8("Artist",C.bE,v),316,A.a8("HostComputer",C.bE,v),317,A.a8("Predictor",C.bf,1),318,A.a8("WhitePoint",C.dO,2),319,A.a8("PrimaryChromaticities",C.dO,6),320,A.a8("ColorMap",C.bf,v),321,A.a8("HalftoneHints",C.bf,2),322,A.a8("TileWidth",C.cE,1),323,A.a8("TileLength",C.cE,1),324,A.a8("TileOffsets",C.cE,v),325,A.a8("TileByteCounts",C.cE,v),326,A.a8("BadFaxLines",C.a3,v),327,A.a8("CleanFaxData",C.a3,v),328,A.a8("ConsecutiveBadFaxLines",C.a3,v),332,A.a8("InkSet",C.a3,v),333,A.a8("InkNames",C.a3,v),334,A.a8("NumberofInks",C.a3,v),336,A.a8("DotRange",C.a3,v),337,A.a8("TargetPrinter",C.bE,v),338,A.a8("ExtraSamples",C.bf,v),339,A.a8("SampleFormat",C.bf,1),340,A.a8("SMinSampleValue",C.a3,v),341,A.a8("SMaxSampleValue",C.a3,v),342,A.a8("TransferRange",C.a3,v),343,A.a8("ClipPath",C.a3,v),512,A.a8("JPEGProc",C.a3,v),513,A.a8("JPEGInterchangeFormat",C.a3,v),514,A.a8("JPEGInterchangeFormatLength",C.a3,v),529,A.a8("YCbCrCoefficients",C.dO,3),530,A.a8("YCbCrSubSampling",C.bf,1),531,A.a8("YCbCrPositioning",C.bf,1),532,A.a8("ReferenceBlackWhite",C.dO,6),700,A.a8("ApplicationNotes",C.bf,1),18246,A.a8("Rating",C.bf,1),33421,A.a8("CFARepeatPatternDim",C.a3,v),33422,A.a8("CFAPattern",C.a3,v),33423,A.a8("BatteryLevel",C.a3,v),33432,A.a8("Copyright",C.bE,v),33434,A.a8("ExposureTime",C.dO,1),33437,A.a8("FNumber",C.dO,v),33723,A.a8("IPTC-NAA",C.cE,1),34665,A.a8("ExifOffset",C.a3,v),34675,A.a8("InterColorProfile",C.a3,v),34850,A.a8("ExposureProgram",C.bf,1),34852,A.a8("SpectralSensitivity",C.bE,v),34853,A.a8("GPSOffset",C.a3,v),34855,A.a8(u,C.cE,1),34856,A.a8("OECF",C.a3,v),34864,A.a8("SensitivityType",C.bf,1),34866,A.a8("RecommendedExposureIndex",C.cE,1),34867,A.a8(u,C.cE,1),36864,A.a8("ExifVersion",C.fY,v),36867,A.a8("DateTimeOriginal",C.bE,v),36868,A.a8("DateTimeDigitized",C.bE,v),36880,A.a8("OffsetTime",C.bE,v),36881,A.a8("OffsetTimeOriginal",C.bE,v),36882,A.a8("OffsetTimeDigitized",C.bE,v),37121,A.a8("ComponentsConfiguration",C.fY,v),37122,A.a8("CompressedBitsPerPixel",C.a3,v),37377,A.a8("ShutterSpeedValue",C.a3,v),37378,A.a8("ApertureValue",C.a3,v),37379,A.a8("BrightnessValue",C.a3,v),37380,A.a8("ExposureBiasValue",C.a3,v),37381,A.a8("MaxApertureValue",C.a3,v),37382,A.a8("SubjectDistance",C.a3,v),37383,A.a8("MeteringMode",C.a3,v),37384,A.a8("LightSource",C.a3,v),37385,A.a8("Flash",C.a3,v),37386,A.a8("FocalLength",C.a3,v),37396,A.a8("SubjectArea",C.a3,v),37500,A.a8("MakerNote",C.fY,v),37510,A.a8("UserComment",C.fY,v),37520,A.a8("SubSecTime",C.a3,v),37521,A.a8("SubSecTimeOriginal",C.a3,v),37522,A.a8("SubSecTimeDigitized",C.a3,v),40091,A.a8("XPTitle",C.a3,v),40092,A.a8("XPComment",C.a3,v),40093,A.a8("XPAuthor",C.a3,v),40094,A.a8("XPKeywords",C.a3,v),40095,A.a8("XPSubject",C.a3,v),40960,A.a8("FlashPixVersion",C.a3,v),40961,A.a8("ColorSpace",C.bf,1),40962,A.a8("ExifImageWidth",C.bf,1),40963,A.a8("ExifImageLength",C.bf,1),40964,A.a8("RelatedSoundFile",C.a3,v),40965,A.a8("InteroperabilityOffset",C.a3,v),41483,A.a8("FlashEnergy",C.a3,v),41484,A.a8("SpatialFrequencyResponse",C.a3,v),41486,A.a8("FocalPlaneXResolution",C.a3,v),41487,A.a8("FocalPlaneYResolution",C.a3,v),41488,A.a8("FocalPlaneResolutionUnit",C.a3,v),41492,A.a8("SubjectLocation",C.a3,v),41493,A.a8("ExposureIndex",C.a3,v),41495,A.a8("SensingMethod",C.a3,v),41728,A.a8("FileSource",C.a3,v),41729,A.a8("SceneType",C.a3,v),41730,A.a8("CVAPattern",C.a3,v),41985,A.a8("CustomRendered",C.a3,v),41986,A.a8("ExposureMode",C.a3,v),41987,A.a8("WhiteBalance",C.a3,v),41988,A.a8("DigitalZoomRatio",C.a3,v),41989,A.a8("FocalLengthIn35mmFilm",C.a3,v),41990,A.a8("SceneCaptureType",C.a3,v),41991,A.a8("GainControl",C.a3,v),41992,A.a8("Contrast",C.a3,v),41993,A.a8("Saturation",C.a3,v),41994,A.a8("Sharpness",C.a3,v),41995,A.a8("DeviceSettingDescription",C.a3,v),41996,A.a8("SubjectDistanceRange",C.a3,v),42016,A.a8("ImageUniqueID",C.a3,v),42032,A.a8("CameraOwnerName",C.bE,v),42033,A.a8("BodySerialNumber",C.bE,v),42034,A.a8("LensSpecification",C.a3,v),42035,A.a8("LensMake",C.bE,v),42036,A.a8("LensModel",C.bE,v),42037,A.a8("LensSerialNumber",C.bE,v),42240,A.a8("Gamma",C.dO,1),50341,A.a8("PrintIM",C.a3,v),59932,A.a8("Padding",C.a3,v),59933,A.a8("OffsetSchema",C.a3,v),65e3,A.a8("OwnerName",C.bE,v),65001,A.a8("SerialNumber",C.bE,v)],y.p,B.aa("X1"))})
x($,"bK6","bmz",()=>B.b5c())
x($,"bJi","b9N",()=>{var v,u=B.oW(768),t=J.hu(256,y.p)
for(v=0;v<256;++v)t[v]=v
D.D.dG(u,256,512,t)
D.D.d1(u,512,768,255)
return u})
x($,"bG8","aii",()=>B.no(B.b([0,1,8,16,9,2,3,10,17,24,32,25,18,11,4,5,12,19,26,33,40,48,41,34,27,20,13,6,7,14,21,28,35,42,49,56,57,50,43,36,29,22,15,23,30,37,44,51,58,59,52,45,38,31,39,46,53,60,61,54,47,55,62,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63],y.t)))
w($,"bHS","b9x",()=>B.oW(511))
w($,"bHT","b9y",()=>B.oW(511))
w($,"bHV","b9z",()=>A.bdC(2041))
w($,"bHW","b9A",()=>A.bdC(225))
w($,"bHU","b3Y",()=>B.oW(766))
x($,"bHZ","bln",()=>A.bbh(0,0,0,0))
x($,"bJd","iA",()=>B.oW(1))
x($,"bJe","j8",()=>J.bni(D.D.gY($.iA()),0,null))
x($,"bJ6","iz",()=>B.bsm(1))
x($,"bJ7","j7",()=>J.bnh(D.di.gY($.iz()),0,null))
x($,"bJ8","dR",()=>B.bdD(1))
x($,"bJa","fS",()=>J.b4f(D.aw.gY($.dR()),0,null))
x($,"bJ9","u_",()=>A.bqt(D.aw.gY($.dR())))
x($,"bJ4","air",()=>B.axC(1))
x($,"bJ5","b42",()=>A.bfD(D.cw.gY($.air())))
x($,"bJ2","b9K",()=>B.axB(1))
x($,"bJ3","bm3",()=>A.bfD(D.f5.gY($.b9K())))
x($,"bJb","b9L",()=>A.bvA(1))
x($,"bJc","bm4",()=>{var v=$.b9L()
return A.bqu(v.gY(v))})
x($,"bH2","b9o",()=>B.b6(4096,null,!1,B.aa("p?")))
w($,"bKZ","bn3",()=>C.a22.gaTu())})()};
(a=>{a["Tkw9SPqBUreIziGhBjFILv/C4ms="]=a.current})($__dart_deferred_initializers__);
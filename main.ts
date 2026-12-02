import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const $V={e:'#VALUE!'},$R={e:'#REF!'},$N={e:'#N/A'},$U={e:'#NUM!'},$D={e:'#DIV/0!'},$M={e:'#NAME?'},$C={e:'#CIRC!'};
const e=v=>v&&v.e;
const _=Math.trunc,fi=isFinite,G=-2209161600000;
const nn=v=>v===+v,ns=v=>typeof v=='string',nb=v=>v===true||v===false;
const cn=(a,i)=>{let v=N(x(a[i]));return e(v)?v:_(v)};
const rg=a=>a[0]>2&a[0]<5;
const R=s=>{s=s.replace(/\$/g,'');return s.charCodeAt(0)-65+(+s.slice(1)-1)*26};
function z(s){let t=[];
for(let m of s.matchAll(/"(([^"]|"")*)"|(\d+\.?\d*)|([\w$]+)|(<=|>=|<>|\S)/g)){let w=m[0];
if(w[0]=='"')t.push([1,w.slice(1,-1).replace(/""/g,'"')]);
else if(/\d/.test(w[0]))t.push([0,+w]);
else if(/[\w$]/.test(w[0])){w=w.toUpperCase();let r=R(w);t.push(r>=0?[3,r]:w=='TRUE'?[2,true]:w=='FALSE'?[2,false]:[8,w])}
else t.push([7,w])}
return t}
let t,p;
const j=()=>t[p++];
const O2=()=>{let a=t[p];return a&&a[0]==7?a[1]:0};
function Y(){let a=j();
if(a[0]<3)return a;
if(a[0]==8){if(O2()=='('){j();let r=[];while(O2()!=')'){r.push(Q(0));if(O2()!=',')break;j()}j();return[6,a[1],r]}return $M}
if(a[0]==3){if(O2()==':'){j();return[4,a[1],j()[1]]}return a}
if(a[1]=='('){let q=Q(0);j();return q}
return $M}
function U(){let a=O2();
if(a=='-'){j();return[5,'-',[0,0],U()]}
if(a=='+')return U();
let v=Y();while(O2()=='%'){j();v=[5,'/',v,[0,100]]}return v}
function Q(l){if(l==5)return U();let v=Q(l+1);
let o=['= <><=> >=','&','+-','*/','^'][l],w;
while(o.includes(w=O2())){j();v=[5,w,v,Q(l+1)]}
return v}
function N(v){let m;return v==null?0:nn(v)?v:nb(v)?v?1:0:e(v)?v:(m=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:[e][+-]?\d+)?)(%?)\s*$/i.exec(v))?+m[1]/(m[2]?100:1):$V}
function X(v){return v==null?'':ns(v)?v:nb(v)?v?'TRUE':'FALSE':''+ +v.toPrecision(15)}
function B(v){let w;return nb(v)?v:nn(v)?v!=0:v==null?false:e(v)?v:(w=/^true$/i.test(v),w||/^false$/i.test(v)?w:$V)}
const $r=v=>nn(v)?0:ns(v)?1:2,$k=v=>nn(v)?0:ns(v)?'':false;
function C(a,b){if(a==null&b==null)return 0;if(a==null)a=$k(b);else if(b==null)b=$k(a);let r=$r(a),q=$r(b);return r!=q?r<q?-1:1:r==0?a<b?-1:a>b?1:0:r==1?(a=a.toLowerCase(),b=b.toLowerCase(),a<b?-1:a>b?1:0):a==b?0:a?1:-1}
function J(n){let x=n[1],y=n[0]==3?x:n[2],t=x/26|0,e=y/26|0,l=x%26,r=y%26;if(t>e)[t,e]=[e,t];if(l>r)[l,r]=[r,l];let o=[];for(let i=t;i<=e;i++)for(let c=l;c<=r;c++)o.push(i*26+c);o.h=e-t+1;o.w=r-l+1;return o}
let l,f,m,y;
function V(i){return m[i]!==undefined?m[i]:m[i]=!f.has(i)?l[i]:y.has(i)?$C:x(f.get(i))}
function x(n){if(!Array.isArray(n))return n;let h=n[0];
if(h==3)return V(n[1]);
if(n.length==2)return n[1];
if(h==4)return $V;
if(h==5)return b(n[1],n[2],n[3]);
return P(n[1],n[2])}
function b(o,a,c){let d=x(a),g=x(c);if(e(d))return d;if(e(g))return g;
if(o=='&')return X(d)+X(g);
if('=<>'.includes(o[0])){let q=C(d,g);
return o=='='?q==0:o=='<>'?q!=0:o=='<'?q<0:o=='>'?q>0:o=='<='?q<=0:q>=0}
d=N(d);if(e(d))return d;g=N(g);if(e(g))return g;
let q={'+':d+g,'-':d-g,'*':d*g,'/':g==0?$D:d/g}[o];
if(q===undefined){q=d**g;return !d&g<0?$D:!d&!g|isNaN(q)|!fi(q)?$U:q}
if(e(q))return q;return fi(q)?q:$U}
function L(v,s,ty){let n=$r(v),q=-1;
for(let i=0;i<s.length;i++){let c=s[i];
if(c==null||e(c)||$r(c)!=n)continue;
let d=C(c,v);
if(ty==0){if(d==0)return i}else{if(ty==1?d>0:d<0)break;q=i}}
return q}
function F(n,o){let h=n[0];
if(h==3){if(f.has(n[1]))o.push(n[1])}
else if(h==4){for(let i of J(n))if(f.has(i))o.push(i)}
else if(h==5){F(n[2],o);F(n[3],o)}
else if(h==6){for(let a of n[2])F(a,o)}}
function lk(a){let v=x(a[0]);if(e(v))return v;return v==null?$N:!rg(a[1])?$V:v}
function it(a,f2,g2,k){for(let q of a){if(rg(q)){for(let i of J(q)){let v=V(i);if(k&&e(v))return v;let r=f2(v);if(r)return r}}else{let v=x(q);if(k&&e(v))return v;let r=(g2||f2)(v);if(r)return r}}}
function P(nm,a){switch(nm){
case 'SUM':case 'AVERAGE':case 'MIN':case 'MAX':if(!a.length)return $V;
var s=[],r=it(a,v=>{if(nn(v))s.push(v)},v=>{let n=N(v);if(e(n))return n;s.push(n)},1);
if(r)return r;
var t=0;for(let v of s)t+=v;if(!fi(t))return $U;
if(nm=='SUM')return t;
if(nm=='AVERAGE'){if(!s.length)return $D;return t/s.length}
if(!s.length)return 0;
var n=s[0];for(let v of s)n=nm=='MIN'?n<v?n:v:n>v?n:v;
return n;
case 'COUNT':if(!a.length)return $V;
var c=0;
it(a,v=>{if(nn(v))c++},v=>{if(nn(v)||nb(v))c++;else if(ns(v)&&!e(N(v)))c++});
return c;
case 'CONCAT':if(!a.length)return $V;
var o='',r=it(a,v=>{o+=X(v)},0,1);
if(r)return r;
return o;
case 'IF':if(a.length<2||a.length>3)return $V;
var c=B(x(a[0]));if(e(c))return c;
return c?x(a[1]):a.length==3?x(a[2]):false;
case 'VLOOKUP':if(a.length<3||a.length>4)return $V;
var v=lk(a);if(e(v))return v;
var o=cn(a,2),q=a.length==4?B(x(a[3])):true;if(e(o))return o;if(e(q))return q;
if(o<1)return $V;
var j=J(a[1]);if(o>j.w)return $R;
var s=j.filter((_,i)=>!(i%j.w)).map(V);
var r=L(v,s,q?1:0);if(r<0)return $N;
return V(j[r*j.w+o-1]);
case 'INDEX':if(a.length<2||a.length>3)return $V;
if(!rg(a[0]))return $V;
var j=J(a[0]),r,c;
if(a.length==3){r=cn(a,1);c=cn(a,2);if(e(r))return r;if(e(c))return c}
else{var n=cn(a,1);if(e(n))return n;
if(j.h==1&&j.w>1){r=1;c=n}else{r=n;c=1}}
if(r<1|c<1)return $V;
if(r>j.h|c>j.w)return $R;
return V(j[(r-1)*j.w+c-1]);
case 'MATCH':if(a.length<2||a.length>3)return $V;
var v=lk(a);if(e(v))return v;
var ty=1;
if(a.length==3){var s=cn(a,2);if(e(s))return s;ty=Math.sign(s)}
var j=J(a[1]);if(j.h>1&j.w>1)return $N;
var r=L(v,j.map(V),ty);return r<0?$N:r+1;
case 'LEFT':case 'RIGHT':if(a.length<1||a.length>2)return $V;
var v=x(a[0]);if(e(v))return v;
var s=X(v),n=1;
if(a.length==2){n=cn(a,1);if(e(n))return n}
if(n<0)return $V;
if(nm=='LEFT')return s.slice(0,n);
return s.slice(-n||9e9);
case 'LEN':if(a.length!=1)return $V;
var v=x(a[0]);if(e(v))return v;
return X(v).length;
case 'DATE':if(a.length!=3)return $V;
var s=cn(a,0),h=cn(a,1),d=cn(a,2);if(e(s))return s;if(e(h))return h;if(e(d))return d;
if(s<1900|s>9999)return $U;
var ms=Date.UTC(s,h-1,d);if(!fi(ms))return $U;
var r=(ms-G)/864e5;return r<61|r>2958465?$U:r;
case 'YEAR':case 'MONTH':case 'DAY':if(a.length!=1)return $V;
var s=N(x(a[0]));if(e(s))return s;
var n=Math.floor(s);if(n<61|n>2958465)return $U;
var d=new Date(G+n*864e5);
return nm=='YEAR'?d.getUTCFullYear():nm=='MONTH'?d.getUTCMonth()+1:d.getUTCDate();
default:return $M}}
for(let id of fs.readdirSync(I)){
l={};f=new Map();m={};
let o=[];
for(let u of fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){if(!u)continue;
let s=u.split('\t'),c=s[1],ix=R(s[0]);
if(c[0]=='='){t=z(c.slice(1));p=0;f.set(ix,Q(0));o.push([ix,s[0]])}
else l[ix]=c[0]=="'"?c.slice(1):c=='TRUE'?true:c=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c}
let d={};
for(let[i,v]of f){let r=[];F(v,r);d[i]=r}
y=new Set();
for(let v of f.keys()){let n=new Set(),h=[...d[v]],q;
while((q=h.pop())!==undefined){if(q==v){y.add(v);break}if(!n.has(q)){n.add(q);h.push(...d[q])}}}
let w='';
for(let q of o){let v=V(q[0]);w+=q[1]+'\t'+(v==null?0:nb(v)?v?'TRUE':'FALSE':v.e||JSON.stringify(v))+'\n'}
fs.mkdirSync(O+'/'+id,{recursive:!0});
fs.writeFileSync(O+'/'+id+'/values.txt',w)}

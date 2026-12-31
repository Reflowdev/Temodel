{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
// ---------- цвет
const rgb=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
const hx=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const mix=(a,b,t)=>{a=rgb(a);b=rgb(b);return hx(a.map((v,i)=>v+(b[i]-v)*t))};
const lum=h=>{const c=rgb(h).map(v=>(v/=255)<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const con=(a,b)=>{a=lum(a);b=lum(b);return (Math.max(a,b)+.05)/(Math.min(a,b)+.05)};
const on=c=>con(c,'#ffffff')>=con(c,'#111111')?'#ffffff':'#111111';
const ens=(c,bg,m)=>{const t=on(bg);for(let i=0;i<=20;i++){const r=mix(c,t,i/20);if(con(r,bg)>=m)return r}return t};
const h2r=(h,s,l)=>{s/=100;l/=100;const f=n=>{const k=(n+h/30)%12;return 255*(l-s*Math.min(l,1-l)*Math.max(-1,Math.min(k-3,9-k,1)))};return hx([f(0),f(8),f(4)])};
const r2h=c=>{const [r,g,b]=rgb(c).map(v=>v/255),M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m,l=(M+m)/2;let h=0;if(d)h=M==r?((g-b)/d+6)%6:M==g?(b-r)/d+2:(r-g)/d+4;return{h:Math.round(h*60)%360,s:Math.round(d?d/(1-Math.abs(2*l-1))*100:0),l:Math.round(l*100)}};
// ---------- модель
const K=[['bg','Фон'],['panel','Вторичный фон'],['head','Шапка'],['headT','Текст шапки'],['text','Основной текст'],['mute','Серый текст'],['acc','Акцент'],['inBg','Входящие'],['inT','Текст входящих'],['outBg','Исходящие'],['outT','Текст исходящих'],['wall','Фон обоев'],['ink','Символы обоев']];
const mk=(n,s,pat)=>({name:n,pat,p:Object.fromEntries(s.split(' ').map((c,i)=>[K[i][0],'#'+c]))});
const PRE=[
mk('Кофе','231710 32221a 32221a f6e7d6 f6e7d6 b0967f e39a54 3d2a20 f6e7d6 7a4a26 fff3e4 1b110b 4b3323','bricks'),
mk('Крем','fbf5ea f1e6d4 efe0c8 2c1d12 2c1d12 7d6853 8a5429 fffaf1 2c1d12 d9b993 2c1d12 ece0cc cdb797','cats'),
mk('Вишня','1b0f17 2a1723 2a1723 f7e6ec f7e6ec b08a99 ff6b86 331b2a f7e6ec a32a4e ffeef3 150b12 4a2138','cats'),
mk('Матрица','050a06 0c160e 0c160e a8ffbe c4f5cf 5f9a6c 35e065 0f2114 c4f5cf 135c2b e2ffe9 030604 124d22','rain'),
mk('Бумага','ffffff f1f0ee ffffff 161616 161616 77746f d9361c ffffff 161616 1c1c1c ffffff e6e4e0 c2beb7','grid'),
mk('Океан','07212e 0c2f40 0c2f40 e3f7ff e3f7ff 7ea9bb 2ec4e6 10394d e3f7ff 0b7285 effcff 051a25 12465c','waves'),
mk('Сакура','fff7f9 fde8ee f7a8bf 3b1220 3b1220 96707d d12f66 ffffff 3b1220 f9c3d3 3b1220 fbdde6 eda9bf','hearts'),
mk('Чернила','000000 0d0d0d 000000 ffffff f2f2f2 8a8a8a ffffff 1a1a1a f2f2f2 f2f2f2 0a0a0a 000000 2b2b2b','maze'),
mk('Космос','0d0b24 171439 171439 e9e6ff e9e6ff 918cc0 8f7bff 201b4b e9e6ff 4a35b8 f3f0ff 080718 3f3a86','stars'),
mk('Лайм','f8fbe9 eaf1cb c5e03a 1d2603 1d2603 6e7650 527000 ffffff 1d2603 d7ec76 1d2603 e4edbd b9cb72','waves'),
mk('Пиксель','1f2335 2b3150 ff4f79 ffffff f4f4ff 989fc7 ffd23f 323a61 f4f4ff 1d7a8c f2feff 181b2a 38406b','grid')];
PRE.splice(1,0,mk('Ёлка','0b1a12 12271b 12271b f3f7ec f3f7ec 8fab97 ffc94d 183324 f3f7ec 9c2430 fff3ec 07130c 24583a','trees'),mk('Снег','f7fbff e6f0f9 d3e6f5 0f2536 0f2536 577085 1f6fb0 ffffff 0f2536 bcdcf2 0f2536 dbe9f5 a6c6de','snow'),mk('Гирлянда','14101f 1f1930 1f1930 f6f0ff f6f0ff a59bbd ff5d73 2a2240 f6f0ff 5b3fa0 fbf7ff 0e0b17 40365e','lights'));
const PATS=[['none','пусто'],['cats','коты'],['rain','дождь'],['stars','звёзды'],['waves','волны'],['maze','лабиринт'],['grid','сетка'],['bricks','кирпичи'],['hearts','сердца'],['snow','снег'],['trees','ёлки'],['lights','гирлянды'],['nick','большой ник'],['text','свой текст'],['ascii','ASCII-фото'],['photo','фото']];
const OK=v=>v&&v.p&&K.every(([k])=>/^#[0-9a-f]{6}$/i.test(v.p[k]))&&PATS.some(x=>x[0]==v.pat);
const cp=o=>JSON.parse(JSON.stringify(o));
const ls={g(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}},s(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}};
let S=cp(PRE[0]);S.txt='(^_^)/';S.a=100;S.dim=20;S.bl=0;
const al=()=>(S.a??100)/100;
let plat='and',scr='chat',cur='acc',ed=r2h(S.p.acc),hist=[],hi=-1,img=null,mine=[],swat=[],pp='all',pf='p';
const derive=p=>{const dark=lum(p.bg)<.18,d={...p,dark};
 d.onAcc=on(p.acc);d.line=mix(p.bg,p.text,.13);d.hov=mix(p.bg,p.text,.07);d.accT=ens(p.acc,p.bg,3);
 d.headM=mix(p.headT,p.head,.35);d.headA=ens(p.acc,p.head,3);
 d.inM=mix(p.inT,p.inBg,.42);d.outM=mix(p.outT,p.outBg,.35);d.inA=ens(p.acc,p.inBg,3);d.outA=con(p.acc,p.outBg)>=3?p.acc:p.outT;
 d.inS=mix(p.inBg,p.acc,.22);d.outS=mix(p.outBg,p.outT,.18);d.svc=mix(p.wall,dark?'#000000':mix(p.text,'#3a3a3a',.4),dark?.35:.74);d.svcT=on(d.svc);
 d.red=ens('#e5484d',p.bg,3);d.green=ens('#2fa84f',p.bg,3);d.mutBg=mix(p.mute,p.bg,.35);d.onMut=on(d.mutBg);d.white='#ffffff';d.black='#000000';return d};
// ---------- узоры
const rn=(x,y)=>{let n=Math.imul(x+11,374761393)^Math.imul(y+7,668265263);n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967296};
const CAT=['  /\\_/\\  ',' ( o.o ) ','  > ^ <  ','         '],HRT=[' .-..-. ','(  <3  )',' `.  .` ','   `\'   ','        '];
const tile=(a,x,y,gap)=>{const w=a[0].length+gap,h=a.length,r=Math.floor(y/h),xx=((x+(r%2?w>>1:0))%w+w)%w;return a[y%h][xx]||' '};
const TREE=['    *    ','   /o\\   ','  /  o\\  ',' /_o___\\ ','   |_|   ','         '],FLK=[' \\|/ ','--*--',' /|\\ ','     '],LG=['#ff5d5d','#ffd23f','#4dd27a','#5aa9ff'];
const PF={trees:(x,y)=>{const c=tile(TREE,x,y,3);return c=='*'?[c,LG[1]]:c=='o'?[c,LG[(x+y)%4]]:c},
snow:(x,y)=>{const c=tile(FLK,x,y,9);if(c!=' ')return c;const r=rn(x,y);return r<.03?'*':r<.09?'.':' '},
lights:(x,y)=>{const r=Math.floor(y/5),v=(y%5)-Math.round(1+Math.sin((x+r*7)/5));return v==0?(x%4==0?'+':'~'):v==1&&x%4==0?['o',LG[((x>>2)+r)%4]]:' '},
nick:()=>' ',none:()=>' ',cats:(x,y)=>tile(CAT,x,y,4),hearts:(x,y)=>tile(HRT,x,y,3),
rain:(x,y)=>{const o=Math.floor(rn(x,0)*30),l=5+rn(x,1)*10,q=(y+o)%26;return rn(x,2)<.45||q>l?' ':'01:|+7'[Math.floor(rn(x,y+9)*6)]},
stars:(x,y)=>{const r=rn(x,y);return r<.012?'*':r<.03?'+':r<.08?'.':' '},
waves:(x,y)=>{const v=(y+Math.round(Math.sin(x/4)*1.4)+90)%4;return v==0?'~':v==2&&x%5==0?'.':' '},
maze:(x,y)=>rn(x,y)<.5?'/':'\\',
grid:(x,y)=>x%8==0&&y%4==0?'+':y%4==0?'-':x%8==0?'|':' ',
bricks:(x,y)=>y%2==1&&(x+(y%4==1?0:4))%8==0?'|':'_',
text:(x,y)=>{const t=(S.txt||'(^_^)/')+'   ',c=[...t],r=y>>1;return y%2?' ':c[(x+r*3)%c.length]}};
const RAMP=' .:-=+*#%@';
// картинки лежат отдельно от темы, тема хранит только номер
const IM={};let mode='one',side=0,alt=null,cropK='m';
const sync=()=>{const o=IM[S.im];img=o?o.c:null;swat=o?o.sw:[]};
const withS=(st,fn)=>{const o=[S,img,swat,D];S=st;sync();D=derive(S.p);try{return fn()}finally{[S,img,swat,D]=o}};
const T0=()=>({m:{z:1,x:.5,y:.5},d:{z:1,x:.5,y:.5},r:0,f:0});
const geo=(k,W,H)=>{const t=S.tf||(S.tf=T0()),q=t[k],V=S.half?W*2:W,o=t.r%2,iw=o?img.height:img.width,ih=o?img.width:img.height,s0=Math.max(V/iw,H/ih),mn=Math.min(V/iw,H/ih)/s0,z=Math.max(mn,Math.min(6,q.z)),s=s0*z,cl=(v,h)=>h>=.5?.5:Math.max(h,Math.min(1-h,v));return{t,q,V,mn,z,s,iw,ih,x:cl(q.x,V/iw/s/2),y:cl(q.y,H/ih/s/2)}};
const photo0=(g,W,H,k)=>{const o=geo(k,W,H);g.save();g.beginPath();g.rect(0,0,W,H);g.clip();g.translate(o.V/2-(S.half==2?W:0),H/2);g.scale(o.s,o.s);g.translate(-(o.x-.5)*o.iw,-(o.y-.5)*o.ih);g.rotate(o.t.r*Math.PI/2);if(o.t.f)g.scale(-1,1);g.drawImage(img,-img.width/2,-img.height/2);g.restore()};
const drawPhoto=(g,W,H,k)=>{if(!S.bl)return photo0(g,W,H,k);let w=Math.max(6,Math.round(W/(1+S.bl/100*W/16))),h=Math.max(6,Math.round(H*w/W));const mkc=(a,b)=>{const c=document.createElement('canvas');c.width=a;c.height=b;const q=c.getContext('2d');q.fillStyle=S.p.wall;q.fillRect(0,0,a,b);q.imageSmoothingQuality='high';return[c,q]};let[c,q]=mkc(w,h);photo0(q,w,h,k);while(w*2<W){const[c2,q2]=mkc(w*2,h*2);q2.drawImage(c,0,0,w*2,h*2);c=c2;w*=2;h*=2}g.imageSmoothingQuality='high';g.drawImage(c,0,0,W,H)};
const sample=(c,r,k)=>{const cv=document.createElement('canvas');cv.width=c;cv.height=r;const g=cv.getContext('2d',{willReadFrequently:true});g.fillStyle=S.p.wall;g.fillRect(0,0,c,r);g.scale(1,.5);drawPhoto(g,c,r*2,k);return g.getImageData(0,0,c,r).data};
const nickF=(c,r)=>{const V=S.half?c*2:c,off=S.half==2?c:0,cv=document.createElement('canvas');cv.width=c;cv.height=r*2;const g=cv.getContext('2d',{willReadFrequently:true}),t=S.txt||'temodel';g.font='800 100px Onest,Arial,sans-serif';const z=Math.min(r,V*.9/g.measureText(t).width*100),st=z*1.35;g.font=`800 ${z}px Onest,Arial,sans-serif`;g.textAlign='center';g.textBaseline='middle';for(let y=st/2;y<r*2+st;y+=st)g.fillText(t,V/2-off,y);const d=g.getImageData(0,0,c,r*2).data;return(x,y)=>d[(y*2*c+x)*4+3]>110?'#':(x+y*3)%9==0?'.':' '};
const isP=()=>img&&(S.pat=="ascii"||S.pat=="photo");
const fine=()=>isP()||S.pat=='nick';
const field=(c,r,k='m')=>{if(isP()){const d=sample(c,r,k),inv=lum(S.p.ink)<lum(S.p.wall);return(x,y)=>{const i=(y*c+x)*4;let v=(d[i]*.3+d[i+1]*.59+d[i+2]*.11)/255;if(inv)v=1-v;return[RAMP[Math.min(9,Math.floor(v*10))],S.p.ink]}}
 const f=S.pat=='nick'?nickF(c,r):PF[S.pat]||PF.none,o=S.half==2&&S.pat!='nick'?c:0;return(x,y)=>{const v=f(x+o,y);return Array.isArray(v)?v:[v,S.p.ink]}};
// ---------- превью в символах
let D;
const grid=(w,h)=>{const g=Array.from({length:h},()=>Array.from({length:w},()=>[' ',D.text,D.bg,'bg']));
 return{g,w,h,rect(x,y,W,H,bg,k){for(let j=y;j<y+H;j++)for(let i=x;i<x+W;i++)if(g[j]&&g[j][i])g[j][i]=[' ',D.text,bg,k]},
 put(x,y,s,fg,k){[...s].forEach((c,i)=>{const e=g[y]&&g[y][x+i];if(e&&(c!=' '||!e[4])){e[0]=c;e[1]=fg;if(k)e[3]=k}})}}};
const wallp=(G,x,y,W,H)=>{G.rect(x,y,W,H,D.wall,'wall');if(fine()){G.ph=[x,y,W,H];for(let j=0;j<H;j++)for(let i=0;i<W;i++)G.g[y+j][x+i][4]={a:0};return}
 const f=field(W,H);for(let j=0;j<H;j++)for(let i=0;i<W;i++){const[c,q]=f(i,j);if(c!=' ')G.put(x+i,y+j,c,q,'ink')}};
const glass=(G,x,y,w,h,B,k)=>{const a=al();if(a==1)return G.rect(x,y,w,h,B,k);for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++){const e=G.g[j]&&G.g[j][i];if(!e)continue;if(e[4])e[4]={a,c:B};else{e[1]=mix(e[1],B,a);e[2]=mix(e[2],B,a)}e[3]=k}};
const bub=(G,x0,W,y,lines,out,tm,extra)=>{const n=Math.max(...lines.map(l=>[...l].length),tm.length+2),w=n+4,x=out?x0+W-w-1:x0+1,a=out?'out':'in',B=D[a+'Bg'],T=D[a+'T'],M=D[a+'M'],bk=a+'Bg',tk=a+'T',h=lines.length+2;
 glass(G,x,y,w,h,B,bk);G.put(x,y,'.'+'-'.repeat(w-2)+'.',M,bk);
 lines.forEach((l,i)=>{G.put(x,y+1+i,'|',M,bk);G.put(x+2,y+1+i,l,extra&&i==extra.i?D[a+'A']:T,extra&&i==extra.i?'acc':tk);G.put(x+w-1,y+1+i,'|',M,bk)});
 const b="'"+'-'.repeat(w-tm.length-4)+' '+tm+" '";G.put(x,y+h-1,b,M,bk);return y+h};
const chat=(G,x,y,W,H)=>{const f=S.pat;wallp(G,x,y,W,H);
 const d=' 30 декабря ',dx=x+(W-d.length>>1);G.rect(dx,y,d.length,1,D.svc,'wall');G.put(dx,y,d,D.svcT,'wall');
 let q=y+2;q=bub(G,x,W,q,['ну как тебе тема?'],0,'13:36');
 q=bub(G,x,W,q,['имба, сам собрал','temodel://имба'],1,'13:37 //',{i:1});
 q=bub(G,x,W,q,['> .:|:|.|:.||:. 0:07'],0,'13:37',{i:0});
 q=bub(G,x,W,q,['скинь файл'],0,'13:38');};
const inp=(G,x,y,W)=>{G.rect(x,y,W,3,D.panel,'panel');G.put(x,y,'-'.repeat(W),D.line,'panel');G.put(x+1,y+1,'(:)  Сообщение',D.mute,'mute');G.put(x+W-5,y+1,'[>]',D.accT,'acc')};
const CH=[['К','Катя','скинь файл','13:38',2],['Р','Работа','дедлайн вчера','13:20',14,1],['М','Мама','ты поел?','12:55',1],['Л','Лёха','го в катку','11:02',0],['И','Избранное','тема.zip','вт',0],['Н','Новости','с наступающим!','вт',87,1]];
const list=(G,x,y,W,H,sel)=>{G.rect(x,y,W,H,D.bg,'bg');CH.forEach((c,i)=>{const Y=y+i*3;if(Y+2>y+H)return;const s=sel&&i==0,B=s?D.acc:D.bg;if(s)G.rect(x,Y,W,3,B,'acc');
 G.put(x+1,Y,'.-.',s?D.onAcc:D.accT,'acc');G.put(x+1,Y+1,'('+c[0]+')',s?D.onAcc:D.accT,'acc');
 G.put(x+5,Y,c[1],s?D.onAcc:D.text,s?'acc':'text');const wd=W-6-(c[4]&&!s?String(c[4]).length+3:0);G.put(x+5,Y+1,[...c[2]].slice(0,wd).join(''),s?D.onAcc:D.mute,s?'acc':'mute');
 G.put(x+W-c[3].length-1,Y,c[3],s?D.onAcc:D.mute,s?'acc':'mute');
 if(c[4]&&!s){const b=' '+c[4]+' ',bx=x+W-b.length-1;G.rect(bx,Y+1,b.length,1,c[5]?D.mutBg:D.acc,c[5]?'mute':'acc');G.put(bx,Y+1,b,c[5]?D.onMut:D.onAcc,c[5]?'mute':'acc')}
 if(!s&&Y+2<y+H)G.put(x+5,Y+2,'-'.repeat(W-5),D.line,'bg')})};
const PH=()=>L.s=='plain'?37:30;
const build=(pl,sc,W=62)=>{const G=build0(pl,sc,W);if(pl!='pc')G.h=PH();G.pl=pl;G.sc=sc;return G};
const build0=(pl,sc,W)=>{let G;
 if(pl=='pc'){const lw=W>70?26:21,cx=lw+1,cw=W-cx;G=grid(W,27);G.rect(0,0,W,1,D.panel,'panel');G.put(1,0,'Telegram',D.mute,'mute');G.put(W-9,0,'_  #  x',D.mute,'mute');
  G.rect(0,1,lw,3,D.bg,'bg');G.put(1,2,'=',D.mute,'mute');G.rect(4,2,lw-5,1,D.panel,'panel');G.put(5,2,'Поиск',D.mute,'mute');list(G,0,4,lw,23,1);
  G.rect(cx,1,cw,3,D.head,'head');G.put(cx+2,1,'Катя',D.headT,'headT');G.put(cx+2,2,'в сети',D.headA,'acc');G.put(W-8,2,'?  :',D.headM,'headT');
  for(let i=1;i<27;i++)G.g[i][lw]=['|',D.line,D.bg,'bg'];chat(G,cx,4,cw,20);inp(G,cx,24,cw)}
 else{G=grid(40,30);const i=pl=='ios';G.rect(0,0,40,4,D.head,'head');G.put(2,0,'13:37',D.headT,'headT');G.put(29,0,'.:| [###]',D.headT,'headT');
  if(sc=='chat'){if(i){G.put(1,2,'< Чаты',D.headA,'acc');G.put(18,1,'Катя',D.headT,'headT');G.put(17,2,'в сети',D.headM,'headT');G.put(35,2,'(К)',D.headA,'acc')}
   else{G.put(1,2,'<-',D.headT,'headT');G.put(5,1,'.-.',D.headA,'acc');G.put(5,2,'(К)',D.headA,'acc');G.put(10,1,'Катя',D.headT,'headT');G.put(10,2,'в сети',D.headM,'headT');G.put(37,2,':',D.headT,'headT')}
   chat(G,0,4,40,23);inp(G,0,27,40)}
  else{if(i){G.put(1,2,'Изм.',D.headA,'acc');G.put(18,2,'Чаты',D.headT,'headT');G.put(35,2,'[+]',D.headA,'acc')}else{G.put(1,2,'=',D.headT,'headT');G.put(5,2,'Telegram',D.headT,'headT');G.put(35,2,'(?)',D.headT,'headT')}
   list(G,0,5,40,22);
   if(i){G.rect(0,27,40,3,D.head,'head');G.put(0,27,'-'.repeat(40),D.line,'head');G.put(3,28,'(@)',D.headM,'headT');G.put(18,28,'[=]',D.headA,'acc');G.put(33,28,'{*}',D.headM,'headT');G.put(1,29,'Контакты',D.headM,'headT');G.put(18,29,'Чаты',D.headA,'acc');G.put(30,29,'Настройки',D.headM,'headT')}
   else{G.rect(32,25,6,3,D.acc,'acc');G.put(32,25,'.----.',D.onAcc,'acc');G.put(32,26,'| // |',D.onAcc,'acc');G.put(32,27,"'----'",D.onAcc,'acc')}}}
 return G};
const R0=13/6,FF='"JetBrains Mono",monospace';
const wallCv=(W,H,cw,k='m')=>{const cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');g.fillStyle=S.p.wall;g.fillRect(0,0,W,H);
 if(img&&S.pat=='photo'){drawPhoto(g,W,H,k);g.globalAlpha=(S.dim||0)/100;g.fillRect(0,0,W,H);g.globalAlpha=1}
 else{const ch=cw*2,cs=Math.ceil(W/cw),rs=Math.ceil(H/ch),f=field(cs,rs,k);g.font=`700 ${cw/.6}px ${FF}`;g.textBaseline='middle';g.textAlign='center';g.globalAlpha=isP()?1-(S.dim||0)/100:1;for(let y=0;y<rs;y++)for(let x=0;x<cs;x++){const[c,q]=f(x,y);if(c!=' '){g.fillStyle=q;g.fillText(c,(x+.5)*cw,(y+.5)*ch)}}}return cv};
const wc=new Map;const wcached=(w,h,pc)=>{const k=[w,h,pc,S.pat,S.txt,S.dim,S.bl,S.half,JSON.stringify(S.tf),S.p.wall,S.p.ink,S.im].join();if(!wc.has(k)){if(wc.size>14)wc.clear();let c;
 if(fine()){const a=pc?1.6:9/16,W=Math.round(Math.max(w,h*a)),H=Math.round(W/a),b=wallCv(W,H,Math.max(2.5,W/100),pc?'d':'m');c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(b,(w-W)/2,(h-H)/2)}else c=wallCv(w,h,Math.max(2.5,w/100));wc.set(k,c)}return wc.get(k)};
// рисует сетку символов: сначала фоны, потом текст отрезками
const UF='Onest,system-ui,sans-serif',plain=()=>L.s=='plain';
const drawN=(c,G,x0,y0,cw)=>{const pc=G.pl=='pc',ios=G.pl=='ios',W=pc?(G.w>70?900:760):360,z=G.w*cw/W,H=G.h*R0*cw/z,hit=G.hit=[];c.save();c.translate(x0,y0);c.scale(z,z);c.beginPath();c.roundRect(0,0,W,H,pc?10:38);c.clip();
 const r=(x,y,w,h,q,k,d=0,a=1)=>{c.globalAlpha=a;c.fillStyle=q;c.beginPath();c.roundRect(x,y,w,h,d);c.fill();c.globalAlpha=1;if(k)hit.push([k,x,y,w,h])};
 const t=(s,x,y,q,k,n=14,w=400,al='left')=>{c.font=`${w} ${n}px ${UF}`;c.fillStyle=q;c.textAlign=al;c.textBaseline='middle';c.fillText(s,x,y);const m=c.measureText(s).width;if(k)hit.push([k,al=='left'?x:al=='right'?x-m:x-m/2,y-n*.8,m,n*1.6]);return m};
 const ln=(p,q,w=2)=>{c.strokeStyle=q;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.beginPath();p.forEach((a,i)=>i?c.lineTo(...a):c.moveTo(...a));c.stroke()};
 const ava=(x,y,d,l,q,o)=>{r(x,y,d,d,q,'acc',d/2);t(l,x+d/2,y+d/2+1,o,0,d*.42,600,'center')};
 const dots=(x,y,q)=>[-6,0,6].forEach(i=>r(x-1.6,y+i-1.6,3.2,3.2,q,0,2)),burger=(x,y,q)=>[-6,0,6].forEach(i=>ln([[x,y+i],[x+18,y+i]],q));
 const chatN=(x,y,w,h)=>{c.drawImage(wcached(Math.round(w*z),Math.round(h*z),pc),x,y,w,h);hit.push([S.pat=='none'||isP()?'wall':'ink',x,y,w,h]);
  c.font=`600 12px ${UF}`;const dw=c.measureText('30 декабря').width+20;r(x+(w-dw)/2,y+10,dw,22,D.svc,'wall',11,.85);t('30 декабря',x+w/2,y+21.5,D.svcT,0,12,600,'center');let q=y+44;
  const bb=(o,s,tm,link,aud)=>{const a=o?'out':'in';c.font=`400 15px ${UF}`;const tw=aud?170:Math.max(c.measureText(s).width,link?c.measureText(link).width:0),bw=Math.max(tw+24+(link||aud?0:o?58:44),90),bh=aud?58:link?74:38,X=o?x+w-bw-10:x+10;r(X,q,bw,bh,D[a+'Bg'],a+'Bg',14,al());
   if(aud){r(X+10,q+10,38,38,D[a+'A'],'acc',19);c.fillStyle=D[a+'Bg'];c.beginPath();c.moveTo(X+25,q+22);c.lineTo(X+36,q+29);c.lineTo(X+25,q+36);c.fill();for(let i=0;i<24;i++){const v=5+rn(i,3)*17;r(X+58+i*5,q+32-v,3,v,D[a+'A'],0,1.5,i<11?1:.4)}t('0:07',X+58,q+44,D[a+'M'],0,11)}
   else{t(s,X+12,q+19,D[a+'T'],a+'T',15);if(link)t(link,X+12,q+42,D[a+'A'],'acc',15)}
   t(tm,X+bw-(o?28:11),q+bh-12,D[a+'M'],0,11,400,'right');if(o){const k=X+bw-24,Y=q+bh-12;ln([[k,Y],[k+3,Y+3.5],[k+9,Y-4]],D.outA,1.4);ln([[k+7,Y+3],[k+13,Y-4]],D.outA,1.4)}q+=bh+8};
  bb(0,'ну как тебе тема?','13:36');bb(1,'имба, сам собрал','13:37','temodel://имба');bb(0,'','13:37',0,1);bb(0,'скинь файл','13:38')};
 const inpN=(x,y,w,h)=>{r(x,y,w,h,D.panel,'panel');const m=y+h/2;c.strokeStyle=D.mute;c.lineWidth=1.8;c.beginPath();c.arc(x+26,m,10,0,7);c.moveTo(x+31,m+2);c.arc(x+26,m+2,5,0,Math.PI);c.stroke();t('Сообщение',x+48,m,D.mute,'mute',15);r(x+w-46,m-17,34,34,D.acc,'acc',17);c.fillStyle=D.onAcc;c.beginPath();c.moveTo(x+w-36,m-8);c.lineTo(x+w-19,m);c.lineTo(x+w-36,m+8);c.lineTo(x+w-33,m);c.fill()};
 const listN=(x,y,w,rh,sel)=>CH.forEach((v,i)=>{const Y=y+i*rh,s=sel&&i==0,A=s?D.onAcc:0;r(x,Y,w,rh,s?D.acc:D.bg,s?'acc':'bg');const d=rh-20;ava(x+10,Y+10,d,v[0],s?D.onAcc:D.acc,s?D.acc:D.onAcc);const X=x+d+22;t(v[1],X,Y+rh*.33,A||D.text,s?'acc':'text',15,600);t(v[3],x+w-12,Y+rh*.33,A||D.mute,s?'acc':'mute',12,400,'right');t(v[2],X,Y+rh*.68,A||D.mute,s?'acc':'mute',14);
  if(v[4]&&!s){c.font=`600 12px ${UF}`;const b=Math.max(22,c.measureText(v[4]).width+14);r(x+w-12-b,Y+rh*.68-11,b,22,v[5]?D.mutBg:D.acc,v[5]?'mute':'acc',11);t(v[4],x+w-12-b/2,Y+rh*.68+.5,v[5]?D.onMut:D.onAcc,0,12,600,'center')}if(!s)r(X,Y+rh-1,w-X+x,1,D.line)});
 r(0,0,W,H,D.bg,'bg');
 if(pc){const lw=W*.34,y=28;r(0,0,W,y,D.panel,'panel');t('Telegram',12,14,D.mute,'mute',12);ln([[W-88,17],[W-78,17]],D.mute,1.3);c.strokeRect(W-55,9.5,9,9);ln([[W-24,9],[W-14,19]],D.mute,1.3);ln([[W-14,9],[W-24,19]],D.mute,1.3);
  burger(16,y+28,D.mute);r(48,y+11,lw-60,34,D.panel,'panel',17);t('Поиск',64,y+28.5,D.mute,'mute',14);listN(0,y+56,lw,66,1);
  r(lw,y,W-lw,56,D.head,'head');t('Катя',lw+18,y+19,D.headT,'headT',15,600);t('в сети',lw+18,y+38,D.headA,'acc',13);dots(W-22,y+28,D.headM);chatN(lw,y+56,W-lw,H-y-56-52);inpN(lw,H-52,W-lw,52);r(lw,y,1,H,D.line)}
 else{const DK=D.dark,G1=mix(D.head,D.headT,DK?.13:.04),wh=DK?'#ffffff':'#000000',badge='#ff4538';
  // стеклянная плашка: полупрозрачная заливка, тень и светлая кромка
  const gl=(x,y,w,h,k,q=G1,a=.72)=>{const d=Math.min(h/2,26);c.save();c.shadowColor='rgba(0,0,0,.18)';c.shadowBlur=10*z;c.shadowOffsetY=2*z;c.globalAlpha=a;c.fillStyle=q;c.beginPath();c.roundRect(x,y,w,h,d);c.fill();c.restore();c.globalAlpha=DK?.2:.12;c.strokeStyle=wh;c.lineWidth=1;c.beginPath();c.roundRect(x+.5,y+.5,w-1,h-1,d);c.stroke();c.globalAlpha=1;hit.push([k,x,y,w,h])};
  const arc=(x,y,R1,a,b,q,w=2)=>{c.strokeStyle=q;c.lineWidth=w;c.beginPath();c.arc(x,y,R1,a,b);c.stroke()};
  const pill=(s,xr,y,q,o,k,n=11)=>{c.font=`600 ${n}px ${UF}`;const w=Math.max(18,c.measureText(s).width+11);r(xr-w,y-9,w,18,q,k,9);t(s,xr-w/2,y+.5,o,0,n,600,'center');return w};
  const status=q=>{t('13:37',ios?44:24,28,q,'headT',14.5,600,ios?'center':'left');if(ios)r(W/2-41,13,82,28,'#000000',0,14);const X=W-(ios?78:62);[0,1,2,3].forEach(i=>r(X+i*4.6,32-(3+i*2.6),3,3+i*2.6,q,0,1));r(W-(ios?52:38),21.5,24,13,q,'headT',4);t('87',W-(ios?40:26),28.5,lum(q)>.4?'#111111':'#ffffff',0,9.5,700,'center')};
  const chev=(x,y,q)=>ln([[x+6,y-7],[x,y],[x+6,y+7]],q,2.2);
  if(sc0(G)=='chat'){
   c.drawImage(wcached(Math.round(W*z),Math.round(H*z)),0,0,W,H);hit.push([S.pat=='none'||isP()?'wall':'ink',0,0,W,H]);
   const F=(s,n,w=400)=>{c.font=`${w} ${n}px ${UF}`;return c.measureText(s).width};let q=112;
   const tick=(x,y,q)=>{ln([[x,y],[x+3,y+3.4],[x+9,y-4]],q,1.3);ln([[x+6.6,y+2.8],[x+7.2,y+3.4],[x+13.2,y-4]],q,1.3)};
   const m=(o,s,tm,{tail=1,link,aud}={})=>{const a=o?'out':'in',mw=F(tm,11)+(o?17:0),tw=aud?152:Math.max(F(s,16.5)+(link?0:mw+8),link?F(link,16.5)+mw+8:0),w=tw+22,h=aud?54:link?58:35,x=o?W-w-10:10,y=q,R1=16.5;
    c.globalAlpha=al();c.fillStyle=D[a+'Bg'];c.beginPath();c.roundRect(x,y,w,h,tail?(o?[R1,R1,4,R1]:[R1,R1,R1,4]):R1);if(tail){const e=o?x+w:x;if(o){c.moveTo(e-1,y+h-13);c.quadraticCurveTo(e,y+h-3,e+6.5,y+h);c.quadraticCurveTo(e-3,y+h+.5,e-11,y+h)}else{c.moveTo(e+1,y+h-13);c.lineTo(e+11,y+h);c.quadraticCurveTo(e+3,y+h+.5,e-6.5,y+h);c.quadraticCurveTo(e,y+h-3,e+1,y+h-13)}c.closePath()}c.fill('nonzero');c.globalAlpha=1;hit.push([a+'Bg',x,y,w,h]);
    if(aud){r(x+9,y+9,36,36,D[a+'A'],'acc',18);c.fillStyle=D[a+'Bg'];c.beginPath();c.moveTo(x+23,y+20);c.lineTo(x+34,y+27);c.lineTo(x+23,y+34);c.fill();for(let i=0;i<24;i++){const v=4+rn(i,3)*14;r(x+53+i*4.6,y+28-v,2.6,v,D[a+'A'],0,1.3,i<11?1:.4)}t('0:07',x+53,y+41,D[a+'M'],0,11)}
    else{t(s,x+11,y+17.5,D[a+'T'],a+'T',16.5);if(link)t(link,x+11,y+40,D[a+'A'],'acc',16.5)}
    t(tm,x+w-(o?25:9),y+h-10,D[a+'M'],0,11,400,'right');if(o)tick(x+w-22,y+h-10,D.outA);q+=h+(tail?9:3)};
   const day=s=>{const w=F(s,12.5,600)+18;q+=3;r((W-w)/2,q,w,22,D.svc,'wall',11,.86);t(s,W/2,q+11.5,D.svcT,0,12.5,600,'center');q+=31};
   m(0,'ку, новая тема есть?','13:30');m(1,'есть, зацени','13:31',{tail:0});m(1,'сам собрал','13:31',{link:'temodel://имба'});m(0,'','13:33',{aud:1});m(1,'спасибо)','13:34');day('Сегодня');m(0,'скинь файл','13:36',{tail:0});m(0,'поставлю себе','13:36');m(1,'лови','13:37');
   let g=c.createLinearGradient(0,0,0,104);const hx2=D.head;g.addColorStop(0,hx2+'d9');g.addColorStop(.5,hx2+'80');g.addColorStop(1,hx2+'00');c.fillStyle=g;c.fillRect(0,0,W,104);g=c.createLinearGradient(0,H-86,0,H);g.addColorStop(0,D.panel+'00');g.addColorStop(1,D.panel+'99');c.fillStyle=g;c.fillRect(0,H-86,W,86);
   status(D.headT);const y=56,h=40;
   if(ios){gl(14,y,68,h,'head');chev(27,y+20,D.headT);pill('87',74,y+20,mix(D.headT,D.head,.25),on(mix(D.headT,D.head,.25)),'headT',12);
    gl(W/2-78,y,156,h,'head');t('Катя',W/2,y+13.5,D.headT,'headT',15,600,'center');t('в сети',W/2,y+29,D.headM,'headT',11.5,400,'center');c.beginPath();ava(W-54,y,h,'К',D.acc,D.onAcc)}
   else{gl(14,y,h,h,'head');chev(30,y+20,D.headT);gl(62,y,W-62-62,h,'head');ava(66,y+4,32,'К',D.acc,D.onAcc);t('Катя',107,y+13.5,D.headT,'headT',15,600);t('в сети',107,y+29,D.headM,'headT',11.5);gl(W-54,y,h,h,'head');[-6,0,6].forEach(i=>r(W-35.6,y+18.4+i,3.2,3.2,D.headT,0,2))}
   const b=H-58;const P=mix(D.panel,D.text,DK?.12:.02);gl(20,b,38,38,'panel',P);c.save();c.translate(39,b+19);c.rotate(.75);c.strokeStyle=D.text;c.lineWidth=1.7;c.beginPath();c.moveTo(4.5,-6);c.lineTo(4.5,4);c.arc(0,4,4.5,0,Math.PI);c.lineTo(-4.5,-5);c.arc(-1.4,-5,3.1,Math.PI,0);c.lineTo(1.7,3);c.arc(.2,3,1.5,0,Math.PI);c.lineTo(-1.3,-3);c.stroke();c.restore();
   gl(64,b,W-128,38,'panel',P);t('Сообщение',80,b+19.5,D.mute,'mute',16);arc(W-86,b+19,8.5,0,7,D.mute,1.7);ln([[W-86,b+27.5],[W-84,b+22],[W-77.5,b+19]],D.mute,1.5);
   gl(W-58,b,38,38,'acc',P);c.strokeStyle=D.text;c.lineWidth=1.7;c.beginPath();c.roundRect(W-42.5,b+9,7,12,3.5);c.stroke();arc(W-39,b+17,7,.15,Math.PI-.15,D.text,1.7);ln([[W-39,b+24],[W-39,b+28]],D.text,1.7)}
  else{const pin=3,ry=140,rh=66;r(0,0,W,ry+pin*rh,D.panel,'panel');r(0,ry+pin*rh,W,H,D.bg,'bg');status(D.headT);const y=52,h=38;
   if(ios){gl(14,y,56,h,'head');t('Изм.',42,y+19.5,D.headT,'headT',15,400,'center');t('Чаты',W/2,y+19.5,D.headT,'headT',17,700,'center')}else{t('Telegram',18,y+19.5,D.headT,'headT',20,700)}
   gl(W-100,y,h,h,'head');arc(W-81,y+19,8,.5,5.8,D.headT,1.7);ln([[W-85,y+19],[W-77,y+19]],D.headT,1.7);ln([[W-81,y+15],[W-81,y+23]],D.headT,1.7);
   r(W-54,y,h,h,D.acc,'acc',19);c.strokeStyle=D.onAcc;c.lineWidth=1.8;c.beginPath();c.moveTo(W-34,y+11.5);c.lineTo(W-41,y+11.5);c.arcTo(W-44,y+11.5,W-44,y+14,3);c.lineTo(W-44,y+25);c.arcTo(W-44,y+28,W-41,y+28,3);c.lineTo(W-30,y+28);c.arcTo(W-27,y+28,W-27,y+25,3);c.lineTo(W-27,y+18);c.stroke();ln([[W-37,y+21],[W-26.5,y+10.5]],D.onAcc,1.8);
   gl(14,98,W-28,34,'panel');r(17,101,106,28,D.bg,'bg',14,.75);t('Все',70,115.5,D.text,'text',13.5,600,'center');t('Личные',167,115.5,D.mute,'mute',13.5,400,'center');pill('3',217,115,D.acc,D.onAcc,'acc');t('Каналы',276,115.5,D.mute,'mute',13.5,400,'center');pill('87',328,115,D.mutBg,D.onMut,'mute');
   const pinI=(x,y,q)=>{c.save();c.translate(x,y);c.rotate(.75);c.fillStyle=q;c.beginPath();c.roundRect(-4,-6,8,3,1);c.fill();c.fillRect(-2.4,-4,4.8,5);c.beginPath();c.roundRect(-5,.5,10,2.6,1);c.fill();c.fillRect(-.7,3,1.4,5);c.restore()};
   [...CH,['Ф','Фото','закат над морем','пн',0],['Т','Темы','новая пачка уже тут','пн',5,1]].forEach((v,i)=>{const Y=ry+i*rh;if(Y>H)return;ava(14,Y+7,52,v[0],[D.acc,mix(D.acc,D.bg,.35),mix(D.acc,D.text,.3)][i%3],D.onAcc);t(v[1],78,Y+20,D.text,'text',15.5,600);t(v[2],78,Y+41,D.mute,'mute',14.5);const tw=t(v[3],W-14,Y+20,D.mute,'mute',12.5,400,'right');if(i==1||i==3){ln([[W-14-tw-15,Y+20],[W-14-tw-11.5,Y+23.6],[W-14-tw-4.5,Y+15.5]],D.accT,1.6)}if(v[4])pill(String(v[4]),W-14,Y+43,v[5]?D.mutBg:D.acc,v[5]?D.onMut:D.onAcc,v[5]?'mute':'acc');else if(i<pin||i==3)pinI(W-22,Y+42,D.mute);r(78,Y+rh-.7,W,.7,D.line)});
   const b=H-66,TB=mix(D.head,D.headT,DK?.1:.02),tw=(W-40)/4;let g=c.createLinearGradient(0,b-20,0,H);g.addColorStop(0,D.bg+'00');g.addColorStop(1,D.bg+'e6');c.fillStyle=g;c.fillRect(0,b-20,W,H-b+20);gl(18,b,W-36,54,'head',TB,.93);r(20+tw*2+1,b+3,tw-2,48,DK?mix(D.head,'#000000',.35):mix(D.head,D.headT,.09),'head',24);
   ['Контакты','Звонки','Чаты','Настройки'].forEach((n,i)=>{const X=20+tw*(i+.5),q=i==2?D.headA:D.headT,Y=b+20;c.fillStyle=q;if(i==0){r(X-10,Y-11,20,20,q,0,10);r(X-3.4,Y-7,6.8,6.8,TB,0,4);c.save();c.beginPath();c.arc(X,Y-1,8.6,0,7);c.clip();r(X-6.4,Y+1.6,12.8,12,TB,0,6);c.restore()}else if(i==1){c.save();c.translate(X,Y-1);c.rotate(-.78);c.strokeStyle=q;c.lineWidth=4.4;c.lineCap='round';c.beginPath();c.arc(0,-6,9,.35,Math.PI-.35);c.stroke();c.lineWidth=6;c.beginPath();c.moveTo(-8,-2.4);c.lineTo(-7.4,-1);c.moveTo(8,-2.4);c.lineTo(7.4,-1);c.stroke();c.restore()}else if(i==2){r(X-3,Y-10,14,12,mix(q,TB,.35),0,6);c.fillStyle=q;c.beginPath();c.roundRect(X-12,Y-8,17,14,7);c.moveTo(X-10,Y+3);c.lineTo(X-12.5,Y+9);c.lineTo(X-4,Y+6);c.fill()}else{r(X-10,Y-11,20,20,mix(D.acc,D.bg,.2),0,10);t('Я',X,Y-.5,D.onAcc,0,11,700,'center')}
    t(n,X,b+43,q,i==2?'acc':'headT',10,500,'center');if(i==2)pill('95',X+27,b+10,badge,'#ffffff','red',10.5)})}}
 if(flash){c.strokeStyle=D.dark?'#fff':'#000';c.lineWidth=3;for(const[k,x,y,w,h]of hit)if(k==flash)c.strokeRect(x+1.5,y+1.5,w-3,h-3)}
 G.z=z;c.restore()};
const sc0=G=>G.sc;
const drawG=(c,G,x0,y0,cw)=>{if(plain())return drawN(c,G,x0,y0,cw);const ch=cw*R0;if(G.ph){const[x,y,W,H]=G.ph;c.drawImage(wcached(Math.round(W*cw),Math.round(H*ch),G.pl=='pc'),x0+x*cw,y0+y*ch,W*cw,H*ch)}
 c.font=`${cw/.6}px ${FF}`;c.textBaseline='middle';c.textAlign='left';
 G.g.forEach((r,y)=>{const key=e=>e[4]?(e[4].a?e[4].c+e[4].a:''):e[2],Y=y0+y*ch;for(let i=0;i<r.length;){let j=i;const k=key(r[i]);while(j<r.length&&key(r[j])==k)j++;if(k){const e=r[i];c.globalAlpha=e[4]?e[4].a:1;c.fillStyle=e[4]?e[4].c:e[2];const X=Math.floor(x0+i*cw),Q=Math.floor(Y);c.fillRect(X,Q,Math.floor(x0+j*cw)-X,Math.floor(Y+ch)-Q);c.globalAlpha=1}i=j}
  r.forEach((e,i)=>{if(e[0]!=' '){c.fillStyle=e[1];c.fillText(e[0],x0+i*cw,Y+ch*.54)}if(flash&&e[3]==flash){c.globalAlpha=.55;c.fillStyle=D.onAcc==D.white?'#fff':'#888';c.fillRect(x0+i*cw,Y,cw+.5,ch);c.globalAlpha=1}})})};
let flash='',regs=[];
const mob=()=>innerWidth<900;let zoom=false;
const paint=()=>{D=derive(S.p);const cv=$('scr'),A=$('scrw').clientWidth||320,dp=Math.min(3,devicePixelRatio||1),c=cv.getContext('2d'),cap=zoom?1e9:mob()?Math.max(170,innerHeight*(plain()?.33:.28)-(mode=='one'?0:34)):Math.max(320,innerHeight-340);let its,W=A,H;
 const go=W=>{if(plat=='all'){const a=W/62,b=(W-10)/80,h=27*R0*a;H=h+10+PH()*R0*b;return[['pc','',0,0,a],['and','chat',0,h+10,b],['ios','list',W/2+5,h+10,b]]}
  if(plat=='pc'){H=27*R0*W/62;return[['pc','',0,0,W/62]]}
  if(zoom){H=PH()*R0*W/40;return[[plat,scr,0,0,W/40]]}
  const g=mode=='pair'?2:10,b=(W-g)/80;H=PH()*R0*b;return mode=='one'?[[plat,'chat',0,0,b],[plat,'list',W/2+5,0,b]]:[[plat,'chat',0,0,b,0],[plat,'chat',(W+g)/2,0,b,1]]};
 its=go(W);if(H>cap){W=Math.floor(A*cap/H);its=go(W)}
 regs=its.map(([p,q,x,y,w,n])=>[withS(n==null?S:sd(n),()=>build(p,q)),x,y,w,n]);cv.width=W*dp;cv.height=H*dp;cv.style.width=W+'px';cv.style.height=H+'px';c.scale(dp,dp);regs.forEach(r=>{const o=flash;if(r[4]!=null&&r[4]!=side)flash='';withS(r[4]==null?S:sd(r[4]),()=>drawG(c,...r));flash=o})};
const sd=n=>n==side||!alt?S:alt,LAB=()=>mode=='dn'?['день','ночь']:['левая','правая'];
// ---------- пост
const FM={p:[1280,1600],s:[1280,1280],w:[1600,900]},PN={and:'Android',ios:'iOS',pc:'ПК'};
let PSO=null;
const poster1=()=>{D=derive(S.p);const[W,H]=FM[pf],cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d'),p=S.p,ink=ens(p.text,p.bg,7),dim=ens(p.mute,p.bg,4.5),acc=ens(p.acc,p.bg,4.5),u=12,fs=20,lh=26,PL=plain(),PFF=PL?UF:FF,T=(s,x,y,q,z=fs,w=400)=>{c.font=`${w} ${z}px ${PFF}`;c.fillStyle=q;c.textBaseline='middle';c.textAlign='left';c.fillText(s,x,y)};
 c.fillStyle=p.bg;c.fillRect(0,0,W,H);
 const frame=(x,y,w,h,l,q)=>{if(PL)return;const n=Math.floor(w/u),t=l?`+--[ ${l} ]`:'+';T(t+'-'.repeat(Math.max(0,n-[...t].length-1))+'+',x,y,q);T('+'+'-'.repeat(n-2)+'+',x,y+h,q);for(let j=y+20;j<y+h-8;j+=20){T('|',x,j,q);T('|',x+(n-1)*u,j,q)}};
 const nm=title(),M=52,z=Math.min(76,(W-2*M)/[...nm].length/.6);T(nm,M,82,acc,z,700);
 const ps=PSO||(pp=='all'?['and','ios','pc']:[pp]),q=ps.length==1?ps[0]:ps.includes('pc')?'all':'two',a1=ps.includes('and')?'and':'ios',a2=ps.includes('ios')?'ios':'and',ch=S.ch?'  '+S.ch:'';T('Тема для Telegram: '+ps.map(x=>PN[x]).join(', '),M,146,ink,26);if(S.tr)T('Под трек: '+S.tr,M,180,acc,Math.min(24,(W-2*M)/[...('Под трек: '+S.tr)].length/.6));
 const y0=S.tr?204:190,A={x:M,y:y0,w:W-2*M,h:H-y0-96},gp=40,it=(a,b,l)=>{const G=build(a,b,84);return{G,r:G.w/(G.h*R0),l}};
 const pc=()=>it('pc','',PN.pc),two=()=>[it(a1,'chat',PN[a1]),it(a2,'list',a1==a2?'Чаты':PN[a2])],rows=q=='pc'?[[pc()]]:q=='all'?(pf=='w'?[[pc(),...two()]]:[[pc()],two()]):[two()];
 const pad=22,n=rows.length,sum=r=>r.reduce((a,b)=>a+b.r,0),mx=r=>(A.w-(r.length-1)*gp-r.length*2*pad)/sum(r),av=A.h-n*2*pad-(n-1)*20;let hs=rows.map(mx);if(n==1)hs=[Math.min(hs[0],av)];else{const h0=Math.min(hs[0],av*.44);hs=[h0,Math.min(hs[1],av-h0)]}
 let y=A.y+(A.h-hs.reduce((a,b)=>a+b+2*pad,0)-(n-1)*20)/2;
 rows.forEach((r,i)=>{const h=hs[i],w=h*sum(r)+r.length*2*pad+(r.length-1)*gp;let x=A.x+(A.w-w)/2;for(const o of r){const iw=h*o.r;drawG(c,o.G,x+pad,y+pad,iw/o.G.w);const fw=Math.ceil((iw+2*pad)/u)*u;if(PL){c.strokeStyle=mix(p.bg,p.text,.28);c.lineWidth=5;c.beginPath();c.roundRect(x+pad-4,y+pad-4,iw+8,h+8,o.G.pl=='pc'?14:h*.056);c.stroke()}frame(x+pad-(fw-iw)/2,y+6,fw,h+2*pad-12,o.l,dim);x+=iw+2*pad+gp}y+=h+2*pad+20});
 let x=M;for(const k of['bg','panel','head','acc','inBg','outBg','wall','ink']){c.fillStyle=p[k];if(PL){c.beginPath();c.arc(x+22,H-51,20,0,7);c.fill();c.strokeStyle=dim;c.lineWidth=1.5;c.stroke();x+=54}else{c.fillRect(x,H-66,60,30);T('[   ]',x,H-51,dim);x+=74}}
 if(S.ch){c.font=`700 28px ${PFF}`;const w=c.measureText(S.ch).width;T(S.ch,Math.max(x+10,W-M-w),H-51,acc,28,700)}
 return cv};
const packs=()=>[['dark','тёмная'],['light','светлая'],['pop','сочная'],['alt','контраст'],['mono','моно']].map(([k,n])=>({...cp(S),...themeP(swat,k),pat:S.pat=='ascii'?'ascii':'photo',half:0,name:title()+' '+n}));
const bopts=()=>[['c','текущая: '+title(),S],...PRE.map((t,i)=>['p'+i,t.name,{...cp(t),a:100}]),...mine.map((t,i)=>['m'+i,'моя: '+t.name,t])];
let pk='one',bs=['c','p1'];
const duo=()=>pk=='bat'?bs.map(v=>{const q=bopts();return{...cp((q.find(x=>x[0]==v)||q[0])[2]),half:0}}):[sd(0),sd(1)];
const txt=(c,s,x,y,q,z,w=400,al='left',mx=0)=>{const F=plain()?UF:FF;c.font=`${w} ${z}px ${F}`;let m=c.measureText(s).width;if(mx&&m>mx){z*=mx/m;c.font=`${w} ${z}px ${F}`}c.fillStyle=q;c.textAlign=al;c.textBaseline='middle';c.fillText(s,x,y);c.textAlign='left'};
const dev=(c,st,pl,sc,x,y,w)=>withS(st,()=>{const G=build(pl,sc,84),cw=w/G.w,h=G.h*R0*cw;drawG(c,G,x,y,cw);c.strokeStyle=mix(st.p.bg,st.p.text,.35);c.lineWidth=5;c.beginPath();c.roundRect(x-3,y-3,w+6,h+6,plain()?(pl=='pc'?12:h*.054):0);c.stroke();return h});
const newC=()=>{const[W,H]=FM[pf],v=document.createElement('canvas');v.width=W;v.height=H;return[v,v.getContext('2d'),W,H]};
const posterDuo=()=>{const[v,c,W,H]=newC(),L2=duo(),pl=pp=='all'?'and':pp,bat=pk=='bat',lab=bat?L2.map(x=>x.name):LAB(),hw=W/2;
 L2.forEach((st,i)=>{const p=st.p,x=i*hw,ink=ens(p.text,p.bg,7),acc=ens(p.acc,p.bg,4.5);c.fillStyle=p.bg;c.fillRect(x,0,hw,H);txt(c,lab[i],x+hw/2,bat?96:170,bat?acc:ink,bat?60:34,700,'center',hw-90);
  const top=bat?160:215,av=H-top-100,wide=pf=='w'&&pl!='pc';let w=wide?(hw-110)/2:hw-90,r=pl=='pc'?84/(27*R0):40/(PH()*R0);
  if(pl=='pc'){const h=w/r;dev(c,st,'pc','',x+45,top+(av-h)/2,w)}
  else if(pp=='all'&&pf=='p'){const h1=(hw-90)/(84/(27*R0));dev(c,st,'pc','',x+45,top,hw-90);const h2=av-h1-36;w=Math.min(hw-90,h2*r);dev(c,st,'and','chat',x+(hw-w)/2,top+h1+36,w)}
  else{const h=Math.min(av,w/r);w=h*r;const n=wide?2:1,x0=x+(hw-w*n-20*(n-1))/2;for(let k=0;k<n;k++)dev(c,st,k&&pp=='all'?'ios':pl,k?'list':'chat',x0+k*(w+20),top+(av-h)/2,w)}});
 if(!bat){const p=L2[0].p,a=title();c.fillStyle=p.bg;c.fillRect(0,0,W,128);txt(c,a,W/2,68,ens(p.acc,p.bg,4.5),64,700,'center',W-104)}
 else{const r=52;c.fillStyle='#111';c.beginPath();plain()?c.arc(hw,H/2,r,0,7):c.rect(hw-r,H/2-r*.7,r*2,r*1.4);c.fill();txt(c,'VS',hw,H/2+2,'#fff',44,700,'center')}
 const p=L2[1].p;if(S.ch)txt(c,S.ch,W-52,H-50,ens(p.acc,p.bg,4.5),28,700,'right',hw-80);const q=L2[0].p,cap=bat?'Голосуй за тему':S.tr?'Под трек: '+S.tr:mode=='dn'?'Тема на день и на ночь':'Парные темы для двоих';txt(c,cap,52,H-50,ens(q.text,q.bg,7),24,400,'left',hw-80);return v};
const posterPack=()=>{const[v,c,W,H]=newC(),P=packs(),p=P[0].p,acc=ens(p.acc,p.bg,4.5),ink=ens(p.text,p.bg,7),pl=pp=='pc'?'pc':pp=='ios'?'ios':'and',r=pl=='pc'?84/(27*R0):40/(PH()*R0);c.fillStyle=p.bg;c.fillRect(0,0,W,H);txt(c,title(),52,82,acc,68,700,'left',W-104);txt(c,S.tr?'Под трек: '+S.tr:'Пак: 5 тем из одного фото',52,146,ink,26,400,'left',W-104);
 const rows=pf=='w'&&pl!='pc'?[P]:pl=='pc'&&pf!='w'?[P.slice(0,2),P.slice(2,4),P.slice(4)]:[P.slice(0,3),P.slice(3)],n=Math.max(...rows.map(x=>x.length)),top=196,av=H-top-90,w=Math.min((W-104-(n-1)*30)/n,(av/rows.length-54)*r),h=w/r,y0=top+(av-rows.length*(h+54))/2;
 rows.forEach((R1,j)=>{const x0=(W-R1.length*w-(R1.length-1)*30)/2;R1.forEach((st,i)=>{const x=x0+i*(w+30),y=y0+j*(h+54);dev(c,st,pl,'chat',x,y,w);txt(c,st.name.slice(title().length+1),x+w/2,y+h+26,ink,22,400,'center')})});if(S.ch)txt(c,S.ch,W-52,H-48,acc,28,700,'right');return v};
const pkOk=()=>{if(pk=='duo'&&mode=='one'||pk=='pack'&&!img)pk='one';return pk};
const poster=()=>({one:poster1,duo:posterDuo,bat:posterDuo,pack:posterPack})[pkOk()]();
let capT='';const caption=()=>{if(pkOk()=='bat'){const[a,b]=duo();return`Батл тем: «${a.name}» против «${b.name}»\n\nКакая круче? Голосуй в опросе ниже.\n1. ${a.name}\n2. ${b.name}\n\nОбе темы лежат файлами под постом.\n\n#темы #батл`+(S.ch?'\n'+S.ch:'')}
 const kind=pk=='duo'?(mode=='dn'?'Тема на день и ночь':'Парные темы'):pk=='pack'?'Пак из 5 тем':'Новая тема',tr=S.tr?'\nПод трек: '+S.tr:'';const ps=pp=='all'?['Android','iOS','ПК']:[PN[pp]];return`${kind} «${title()}»${tr}\n\nПлатформы: ${ps.join(', ')}\nФайлы тем ниже. Нажми на файл для своего устройства и примени.\n\n#темы #telegram`+(S.ch?'\n'+S.ch:'')};
let pt=0;const postUI=()=>{clearTimeout(pt);pt=setTimeout(()=>{const s=poster(),d=$('post');d.width=s.width;d.height=s.height;d.getContext('2d').drawImage(s,0,0);const n=caption();if($('cap').value==capT)$('cap').value=n;capT=n},180)};
// ---------- палитра фото
const scan=()=>{const n=56,cv=document.createElement('canvas');cv.width=cv.height=n;const g=cv.getContext('2d');g.drawImage(img,0,0,n,n);const d=g.getImageData(0,0,n,n).data,P=[];for(let i=0;i<d.length;i+=4)if(d[i+3]>128)P.push([d[i],d[i+1],d[i+2]]);if(!P.length)P.push([128,128,128]);
 const ds=(a,b)=>(a[0]-b[0])**2+(a[1]-b[1])**2+(a[2]-b[2])**2,C=[P[P.length>>1]];while(C.length<12){let b=P[0],m=-1;for(const q of P){const v=Math.min(...C.map(c=>ds(c,q)));if(v>m){m=v;b=q}}if(m<250)break;C.push(b)}
 let N;for(let t=0;t<9;t++){const s=C.map(()=>[0,0,0,0]);for(const q of P){let b=0,m=1e9;C.forEach((c,i)=>{const v=ds(c,q);if(v<m){m=v;b=i}});s[b][0]+=q[0];s[b][1]+=q[1];s[b][2]+=q[2];s[b][3]++}s.forEach((v,i)=>{if(v[3])C[i]=[v[0]/v[3],v[1]/v[3],v[2]/v[3]]});N=s.map(v=>v[3]/P.length)}
 return C.map((c,i)=>({c:hx(c),n:N[i],...r2h(hx(c))})).filter(v=>v.n>0).sort((a,b)=>b.n-a.n)};
const themeP=(swat,m)=>{const sc=v=>v.s*(1-Math.abs(v.l-55)/60)*Math.sqrt(v.n+.01),B=swat[0],V=[...swat].sort((a,b)=>sc(b)-sc(a));let A=V[0];const far=V.slice(1).find(v=>v.s>25&&v.l>15&&v.l<85&&Math.min(Math.abs(v.h-A.h),360-Math.abs(v.h-A.h))>35)||A;
 if(m=='alt')A=far==A?{...A,h:(A.h+150)%360,s:Math.max(45,A.s)}:far;
 const avg=swat.reduce((a,v)=>a+v.l*v.n,0),dk=m=='dark'||m=='pop'||m=='alt'||m=='mono'||(m=='auto'&&avg<62),s=Math.min(B.s,m=='pop'?55:32),h=B.s<8?A.h:B.h,f=(H,Q,l)=>h2r(H,Math.max(0,Math.min(100,Q)),l),o=m=='pop'?far:A,p=dk?{bg:f(h,s,8),panel:f(h,s,13),head:m=='pop'?f(A.h,Math.min(A.s,70),24):f(h,s,13),headT:f(h,25,96),text:f(h,20,95),mute:f(h,14,66),inBg:f(h,s,17),inT:f(h,20,95),outBg:f(o.h,Math.min(o.s,62),30),outT:f(o.h,40,96)}:{bg:f(h,s,99),panel:f(h,s,95),head:f(h,s+10,92),headT:f(h,40,12),text:f(h,30,11),mute:f(h,12,42),inBg:'#ffffff',inT:f(h,30,11),outBg:f(o.h,Math.min(o.s+10,75),85),outT:f(o.h,45,12)};
 p.wall=dk?f(h,s,7):f(h,s,93);p.ink=dk?f(A.h,Math.min(A.s,60),62):f(A.h,Math.min(A.s,60),35);const hit=dk?Math.max(62,Math.min(75,A.l)):Math.min(45,Math.max(32,A.l));p.acc=ens(f(A.h,A.s<8?A.s:Math.max(A.s,m=='pop'?80:50),hit),p.bg,4);if(m=='mono'){for(const k in p)p[k]=h2r(0,0,r2h(p[k]).l);p.acc='#ffffff'}p.mute=ens(p.mute,p.bg,4.5);return{p,a:dk?84:88,dim:dk?20:10}};
const autoT=m=>{Object.assign(S,themeP(swat,m));ed=r2h(S.p[cur]);push()};
// ---------- интерфейс
const btns=(id,a,get,set)=>{const ae=document.activeElement,fv=$(id).contains(ae)&&ae.dataset.v;$(id).innerHTML=a.map(([k,n])=>`<button class="b" data-v="${k}" aria-pressed="${get()==k}">${n}</button>`).join('');if(fv){const q=$(id).querySelector(`[data-v="${fv}"]`);if(q)q.focus({preventScroll:true})}$(id).onclick=e=>{const b=e.target.closest('[data-v]');if(b)set(b.dataset.v)}};
const SITE={cream:['#f4ecdf','#2c1d12','#7a6452','#7b4a26','#fff6ea','#e6d8c3'],coffee:['#1f1611','#f3e7d7','#b39c86','#d9a878','#1f1611','#32251c'],white:['#ffffff','#111111','#666666','#111111','#ffffff','#ececec'],black:['#000000','#ffffff','#9c9c9c','#ffffff','#000000','#1e1e1e']};
let L={s:'ascii',c:'coffee'},SB='#1f1611';
const wear=()=>{const p=S.p,ink=ens(p.text,p.bg,7),acc=ens(p.acc,p.bg,4.5),v=SITE[L.c]||[p.bg,ink,ens(p.mute,p.bg,4.5),acc,on(acc),mix(p.bg,ink,.1)],R=document.documentElement;['bg','ink','dim','acc','on','pan'].forEach((k,i)=>R.style.setProperty('--'+k,v[i]));SB=v[0];R.dataset.style=L.s;document.body.style.colorScheme=lum(SB)<.18?'dark':'light'};
const PAIR=[['Текст на фоне','text','bg',4.5],['Шапка','headT','head',4.5],['Входящие','inT','inBg',4.5],['Исходящие','outT','outBg',4.5],['Серый текст','mute','bg',3]];
const SL=[['h','H',359],['s','S',100],['l','L',100]];
const bar=(id,v,m,txt,off)=>{const n=Math.max(8,Math.floor(($('right').clientWidth-60)/9.05)-off),at=Math.round(v/m*(n-1));$('v'+id).textContent=plain()?txt:'['+'#'.repeat(at)+'O'+'-'.repeat(n-1-at)+'] '+txt;$('r'+id).value=v};
const slid=()=>{bar('a',100-(S.a??100),90,100-(S.a??100)+'%',22);bar('dim',S.dim||0,90,(S.dim||0)+'%',22);bar('bl',S.bl||0,100,(S.bl||0)+'%',22);{const z=img?geo(cropK,cropK=='m'?9:16,cropK=='m'?16:10).z:1;bar('zm',Math.max(0,Math.min(100,100*Math.log(z/.3)/Math.log(20))),100,Math.round(z*100)+'%',22)}
 const n=Math.max(12,Math.floor(($('sls').clientWidth||300)/9.05)-5);SL.forEach(([k,,m])=>{const at=Math.round(ed[k]/m*(n-1));let o='';for(let i=0;i<n;i++){const v={...ed,[k]:i/(n-1)*m};if(k=='h'){v.s=Math.max(60,v.s);v.l=Math.min(70,Math.max(45,v.l))}o+=i==at?`<b style="color:var(--bg);background:var(--ink)">O</b>`:`<span style="color:${ens(h2r(v.h,v.s,v.l),SB,1.15)}">#</span>`}$('v'+k).innerHTML='['+o+']';$('r'+k).value=ed[k];$('r'+k).style.setProperty('--g','linear-gradient(90deg,'+Array.from({length:13},(_,i)=>{const v={...ed,[k]:i/12*m};if(k=='h'){v.s=Math.max(60,v.s);v.l=Math.min(65,Math.max(45,v.l))}return h2r(v.h,v.s,v.l)}).join()+')');$('n'+k).textContent=plain()?{h:'Оттенок',s:'Насыщен.',l:'Яркость'}[k]:k.toUpperCase()})};
const setL=o=>{L={...L,...o};ls.s('temodel-look',L);presets();ui()};
const MET=[['pre','темы'],['col','цвета'],['img','фото'],['wal','обои'],['dl','скачать']],CHT=[['bul','пачка'],['bk','корзина'],['qz','опрос'],['pst','картинка'],['bot','бот']];
const isCh=k=>CHT.some(x=>x[0]==k);let area='me';const TABS=()=>area=='ch'?CHT:MET,ltab={me:'pre',ch:'bul'};
const DEV=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1?'ios':/Android/.test(navigator.userAgent)?'and':'pc';
let tab='pre';
const tabs=()=>{area=isCh(tab)?'ch':'me';ltab[area]=tab;ls.s('temodel-area',area);$('left').hidden=area=='ch';$('left').parentNode.classList.toggle('ch',area=='ch');btns('area',[['me','Тема для себя'],['ch','Для канала']],()=>area,v=>setT(ltab[v]));$('tabs').innerHTML=TABS().map(([k,n])=>`<button role="tab" data-t="${k}" aria-selected="${k==tab}" tabindex="${k==tab?0:-1}">${n}</button>`).join('');document.querySelectorAll('#right>section').forEach(e=>e.hidden=e.dataset.t!=tab);$('left').classList.toggle('free',zoom||(tab=='dl'||isCh(tab)))};
const setT=(k,f)=>{const ch=k!=tab;tab=k;tabs();ui();if(f)$('tabs').querySelector('[aria-selected=true]').focus({preventScroll:true});if(ch){const y=(mob()&&(k=='dl'))?$('right').getBoundingClientRect().top+scrollY-4:$('left').parentNode.getBoundingClientRect().top+scrollY;if(mob()&&(k=='dl')||scrollY>y)scrollTo(0,y)}};
const ui=()=>{wear();paint();bul();btns('mode',[['one','одна тема'],['dn','день и ночь'],['pair','парные']],()=>mode,setM);btns('sides',mode=='one'?[]:LAB().map((n,i)=>[i,n]),()=>side,v=>go(+v));
 $('modeh').textContent={one:'Обычная тема, одна на всё.',dn:'Две темы в одном наборе. Нажми «день» или «ночь» над превью и настрой каждую отдельно: свои цвета и своё фото.',pair:'Две темы для двоих. Одно фото делится пополам: положи телефоны рядом, и обои сложатся в одну картинку.'}[mode];$('pairb').hidden=mode!='pair';$('dnb').hidden=mode!='dn';
 $('dln').textContent=mode=='one'?'':'В архиве будут обе темы: '+LAB().join(' и ')+'.';crop();$('zoom').setAttribute('aria-pressed',zoom);btns('lk',[['ascii','символы'],['plain','обычный']],()=>L.s,v=>setL({s:v}));btns('lp',[['coffee','кофе'],['black','чёрный'],['cream','крем'],['white','белый'],['theme','под тему']],()=>L.c,v=>setL({c:v}));
 btns('plats',[['and','Android'],['ios','iOS'],['pc','ПК'],['all','все']],()=>plat,v=>{plat=v;ui()});
 btns('screens',!zoom||plat=='pc'||plat=='all'?[]:[['chat','чат'],['list','список чатов']],()=>scr,v=>{scr=v;ui()});
 btns('pats',PATS.filter(x=>img||!/ascii|photo/.test(x[0])),()=>S.pat,v=>{S.pat=v;S.wl='';push()});
 const cl=$('cols').scrollLeft,cf=$('cols').contains(document.activeElement);$('cols').innerHTML=K.map(([k,n])=>`<button class="co" data-c="${k}" aria-pressed="${k==cur}"><span class="sw" style="background:${S.p[k]};color:${on(S.p[k])}">[##]</span><span>${n}</span></button>`).join('');$('cols').scrollLeft=cl;if(cf)$('cols').querySelector('[aria-pressed=true]').focus({preventScroll:true});
 $('con').innerHTML=PAIR.map(([n,a,b,m])=>{const c=con(S.p[a],b=='inBg'||b=='outBg'?mix(S.p.wall,S.p[b],al()):S.p[b]);return`<div>${plain()?'':c>=m?'[ok]':'<b>[!!]</b>'} ${n}: ${c.toFixed(1)}${c<m?' <b>плохо видно</b>':''}</div>`}).join('');
 $('pho').hidden=!img;$('phh').hidden=!!img;$('fl').textContent=(img?'другое фото':'загрузить фото')+(mode=='dn'?' на '+LAB()[side]:'');$('who').textContent='Нажми, чтобы покрасить: '+K.find(x=>x[0]==cur)[1].toLowerCase();
 $('sw1').innerHTML=$('sw2').innerHTML=img?swat.map(v=>`<button data-h="${v.c}" aria-label="Цвет ${v.c}" style="background:${v.c};color:${on(v.c)}">[ ]</button>`).join(''):'';
 btns('pp',[['all','все вместе'],['and','Android'],['ios','iOS'],['pc','ПК']],()=>pp,v=>{pp=v;ui()});btns('pf',[['p','4:5'],['s','1:1'],['w','16:9']],()=>pf,v=>{pf=v;ui()});if(document.activeElement!=$('chan'))$('chan').value=S.ch||'';{const w=wlink(S.wl);if(document.activeElement!=$('wl'))$('wl').value=S.wl||'';$('wll').textContent='Ссылка на обои'+(mode=='one'?'':' ('+LAB()[side]+')')+':';$('wlm').textContent=!S.wl?'':w?'Ссылка подходит, обои будут в теме.':'Это не ссылка на обои. Нужна такая: https://t.me/bg/...'}
 if(document.activeElement!=$('track'))$('track').value=S.tr||'';
 btns('pk',[['one','одна тема'],...(mode=='one'?[]:[['duo',mode=='dn'?'день и ночь':'пара']]),['bat','батл'],...(img?[['pack','пак из фото']]:[])],pkOk,v=>{pk=v;ui()});$('bat').hidden=pk!='bat';if(pk=='bat')bs.forEach((v,i)=>{$(i?'bb':'ba').innerHTML=bopts().map(([k,n])=>`<option value="${k}"${k==v?' selected':''}>${esc(n)}</option>`).join('')});postUI();
 $('dn').textContent=K.find(x=>x[0]==cur)[1];if(document.activeElement!=$('hex'))$('hex').value=S.p[cur];slid();
 if(document.activeElement!=$('name'))$('name').value=S.name;if(document.activeElement!=$('txt'))$('txt').value=S.txt||'';
 if(document.activeElement!=$('code'))$('code').value=code();
 $('undo').style.opacity=hi>0?1:.45;$('redo').style.opacity=hi<hist.length-1?1:.45;
 $('mine').innerHTML=mine.map((m,i)=>`<div style="display:flex;gap:1ch;align-items:center"><button class="co" style="flex:1" data-m="${i}"><span style="color:${m.p.acc};background:${m.p.bg}">[##]</span><span style="overflow:hidden;text-overflow:ellipsis">${esc(m.name)}</span></button><button class="b" data-d="${i}" aria-label="Удалить ${esc(m.name)}">x</button></div>`).join('')||'<p class="dim">Пока пусто.</p>'};
const store=()=>{ls.s('temodel-cur',S);ls.s('temodel-doc',{alt,mode,side})};
const push=()=>{if(alt){alt.name=S.name;alt.ch=S.ch;alt.tr=S.tr;if(mode=='pair')for(const k of['im','tf','pat','txt','dim','bl'])alt[k]=cp({v:S[k]}).v}hist=hist.slice(0,hi+1);hist.push(cp({S,alt,mode,side}));if(hist.length>80)hist.shift();hi=hist.length-1;store();ui()};
const jump=n=>{if(hist[n]){hi=n;({S,alt,mode,side}=cp(hist[n]));sync();ed=r2h(S.p[cur]);store();ui()}};
const pick0=k=>{cur=k;ed=r2h(S.p[k]);flash=k;if(tab!='col')setT('col');else ui();const b=$('cols').querySelector('[aria-pressed=true]');$('cols').scrollLeft=b.offsetLeft-$('cols').offsetLeft-$('cols').clientWidth/2+b.offsetWidth/2;setTimeout(()=>{flash='';paint()},220)};
const apply=o=>{S={dim:S.dim,bl:S.bl,ch:S.ch,tr:S.tr,im:S.im,tf:S.tf,a:100,...cp(o),txt:o.txt||S.txt,half:S.half};sync();ed=r2h(S.p[cur]);push()};
let RND=Math.random;
const genr=(h,dark,sat)=>{const H=(x)=>(h+x+360)%360,q=20+RND()*25,b=sat??80,p=dark?{bg:h2r(h,q,8),panel:h2r(h,q,13),head:h2r(h,q,13),headT:h2r(h,50,95),text:h2r(h,50,94),mute:h2r(h,18,62),inBg:h2r(h,q,17),inT:h2r(h,50,94),outBg:h2r(h,55,30),outT:h2r(h,70,96),wall:h2r(h,q,5),ink:h2r(h,q+10,20)}:{bg:h2r(h,60,99),panel:h2r(h,45,95),head:h2r(h,55,90),headT:h2r(h,50,12),text:h2r(h,45,11),mute:h2r(h,12,44),inBg:'#ffffff',inT:h2r(h,45,11),outBg:h2r(h,70,85),outT:h2r(h,55,12),wall:h2r(h,45,90),ink:h2r(h,40,74)};p.acc=ens(h2r(h,b,dark?66:42),p.bg,3.5);return p};
$('cols').onclick=e=>{const b=e.target.closest('[data-c]');if(b)pick0(b.dataset.c)};
$('scr').onclick=e=>{for(const[G,x,y,w,n]of regs){const pick=k=>{if(n!=null)go(n,1);pick0(k)};if(plain()){const X=(e.offsetX-x)/G.z,Y=(e.offsetY-y)/G.z,h=G.hit.filter(q=>X>=q[1]&&X<=q[1]+q[3]&&Y>=q[2]&&Y<=q[2]+q[4]).pop();if(h)return pick(h[0]);continue}const i=Math.floor((e.offsetX-x)/w),j=Math.floor((e.offsetY-y)/(w*R0)),c=G.g[j]&&G.g[j][i];if(c)return pick(c[3])}};
$('undo').onclick=()=>jump(hi-1);$('redo').onclick=()=>jump(hi+1);
const roll=()=>{const dk=mode=='dn'?side==1:RND()<.65,pl=PATS.slice(1,12);S.p=genr(Math.floor(RND()*360),dk);const h2=Math.floor(RND()*360);if(RND()<.5)S.p.acc=ens(h2r(h2,85,dk?66:42),S.p.bg,3.5);if(mode=='one'||!isP())S.pat=pl[Math.floor(RND()*pl.length)][0];ed=r2h(S.p[cur]);if(mode=='pair'){alt.p=mirP(S.p)}};
$('rnd').onclick=()=>{roll();push()};
$('today').onclick=()=>{const d=new Date,n=d.getFullYear()*372+d.getMonth()*31+d.getDate();let a=n*2654435761>>>0;RND=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};if(isP())S.pat='none';try{roll()}finally{RND=Math.random}S.a=100;S.name='Тема дня '+String(d.getDate()).padStart(2,'0')+'.'+String(d.getMonth()+1).padStart(2,'0');push()};
// ---------- две темы в наборе
const rot=(c,a)=>{const q=r2h(c);return h2r((q.h+a)%360,q.s,q.l)};
const mirP=p=>{const n={};for(const k in p)n[k]=rot(p[k],180);n.acc=ens(n.acc,n.bg,3);for(const[a,b,m]of[['text','bg',4.5],['headT','head',4.5],['inT','inBg',4.5],['outT','outBg',4.5],['mute','bg',3]])n[a]=ens(n[a],n[b],m);return n};
const second=dark=>{const o=cp(S);if(img){Object.assign(o,themeP(swat,dark?'dark':'light'))}else{const q=r2h(S.p.acc);o.p=genr(q.h,dark,q.s)}return o};
const setM=m=>{if(m==mode)return;const A=sd(0);S=cp(m=='one'?S:A);if(m=='one'){alt=null;side=0;S.half=0}
 else{sync();if(m=='dn'){S.half=0;const dk=lum(S.p.bg)<.18;alt=second(!dk);side=dk?1:0}else{side=0;alt=cp(S);alt.wl='';alt.p=mirP(S.p);S.half=1;alt.half=2}pk='duo'}
 mode=m;sync();ed=r2h(S.p[cur]);push()};
const go=(n,q)=>{if(n==side||!alt)return;[S,alt]=[alt,S];side=n;sync();ed=r2h(S.p[cur]);if(!q)push();else store()};
$('mir').onclick=()=>{alt.p=mirP(S.p);push()};$('sam').onclick=()=>{alt.p=cp(S.p);push()};$('redn').onclick=()=>{alt=second(side==0);push()};
// ---------- кадр фото
const CS=()=>{const A=($('right').clientWidth||320)-48,a=(cropK=='m'?9/16:1.6)*(S.half?2:1),H=Math.min(300,A/a);return[Math.round(H*a),Math.round(H)]};
const crop=()=>{btns('cropk',[['m','телефон'],['d','ПК']],()=>cropK,v=>{cropK=v;ui()});if(!img||tab!='img')return;const[W,H]=CS(),v=$('crop'),d=Math.min(2,devicePixelRatio||1);v.width=W*d;v.height=H*d;v.style.width=W+'px';v.style.height=H+'px';const g=v.getContext('2d');withS({...S,half:0},()=>{g.fillStyle=S.p.wall;g.fillRect(0,0,W*d,H*d);drawPhoto(g,W*d,H*d,cropK)});g.strokeStyle='#fff8';g.lineWidth=d;g.setLineDash([5*d,5*d]);g.beginPath();if(S.half){g.moveTo(W*d/2,0);g.lineTo(W*d/2,H*d)}else for(const i of[1,2]){g.moveTo(W*d*i/3,0);g.lineTo(W*d*i/3,H*d);g.moveTo(0,H*d*i/3);g.lineTo(W*d,H*d*i/3)}g.stroke()};
let cr=0;const live=()=>{if(!cr)cr=requestAnimationFrame(()=>{cr=0;paint();crop();slid()})};
const mv=(dx,dy,z=1)=>{const[W,H]=CS(),o=geo(cropK,S.half?W/2:W,H);o.q.x=o.x-dx/(o.iw*o.s);o.q.y=o.y-dy/(o.ih*o.s);o.q.z=Math.max(o.mn,Math.min(6,o.z*z));live()};
const PT=new Map;let ct=0;const cc=$('crop');
cc.onpointerdown=e=>{cc.setPointerCapture(e.pointerId);PT.set(e.pointerId,[e.clientX,e.clientY])};
cc.onpointermove=e=>{const a=PT.get(e.pointerId);if(!a)return;const b=[e.clientX,e.clientY],o=[...PT].find(x=>x[0]!=e.pointerId);if(o){const q=o[1],d=(u)=>Math.hypot(u[0]-q[0],u[1]-q[1]);mv((b[0]-a[0])/2,(b[1]-a[1])/2,d(b)/Math.max(1,d(a)))}else mv(b[0]-a[0],b[1]-a[1]);PT.set(e.pointerId,b)};
cc.onpointerup=cc.onpointercancel=e=>{if(PT.delete(e.pointerId)&&!PT.size)push()};
cc.addEventListener('wheel',e=>{e.preventDefault();mv(0,0,Math.exp(-e.deltaY*.0015));clearTimeout(ct);ct=setTimeout(push,300)},{passive:false});
cc.onkeydown=e=>{const k={ArrowLeft:[12,0],ArrowRight:[-12,0],ArrowUp:[0,12],ArrowDown:[0,-12],'+':[0,0,1.1],'=':[0,0,1.1],'-':[0,0,1/1.1]}[e.key];if(k){e.preventDefault();mv(...k);clearTimeout(ct);ct=setTimeout(push,400)}};
$('rzm').oninput=e=>{geo(cropK,9,16).q.z=.3*20**(e.target.value/100);live()};$('rbl').oninput=e=>{S.bl=+e.target.value;live()};$('rzm').onchange=$('rbl').onchange=()=>push();
$('crot').onclick=()=>{geo(cropK,9,16);S.tf.r=(S.tf.r+1)%4;push()};$('cflip').onclick=()=>{geo(cropK,9,16);S.tf.f^=1;push()};
$('cfill').onclick=()=>{geo(cropK,9,16);S.tf[cropK]={z:1,x:.5,y:.5};push()};$('cfit').onclick=()=>{geo(cropK,9,16);S.tf[cropK]={z:.01,x:.5,y:.5};push()};
// ---------- картинки живут в IndexedDB этого браузера
const idb=new Promise(r=>{try{const q=indexedDB.open('temodel',1);q.onupgradeneeded=()=>q.result.createObjectStore('img');q.onsuccess=()=>r(q.result);q.onerror=()=>r(null)}catch{r(null)}});
const ido=async(m,f)=>{const d=await idb;if(!d)return;return new Promise(r=>{try{const t=d.transaction('img',m),q=f(t.objectStore('img'));q.onsuccess=()=>r(q.result);q.onerror=()=>r()}catch{r()}})};
const toC=i=>{const k=Math.min(1,2400/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=Math.max(1,i.width*k);c.height=Math.max(1,i.height*k);c.getContext('2d').drawImage(i,0,0,c.width,c.height);return c};
const addIm=(id,c)=>{const o=img;img=c;IM[id]={c,sw:scan()};img=o;return id};
const loadI=b=>new Promise((r,j)=>{const u=URL.createObjectURL(b),i=new Image;i.onload=()=>{r(toC(i));URL.revokeObjectURL(u)};i.onerror=()=>{URL.revokeObjectURL(u);j(Error('img'))};i.src=u});
const newIm=async b=>{const c=await loadI(b),id='i'+Date.now()+Math.random().toString(36).slice(2,6);addIm(id,c);c.toBlob(x=>x&&ido('readwrite',s=>s.put(x,id)),'image/jpeg',.9);return id};
const loadAll=async()=>{const use=new Set([S,alt,...mine].filter(Boolean).map(x=>x.im).filter(Boolean));for(const id of use){const b=await ido('readonly',s=>s.get(id));if(b)try{addIm(id,await loadI(b))}catch{}}
 for(const k of await ido('readonly',s=>s.getAllKeys())||[])if(k!='tgconf'&&k!='tgbk'&&!use.has(k)&&Date.now()-parseInt(k.slice(1))>864e5)ido('readwrite',s=>s.delete(k));sync();ui()};
// ---------- открыть чужую тему
const unzip=async u=>{const v=new DataView(u.buffer,u.byteOffset,u.length);let e=u.length-22;while(e>=0&&v.getUint32(e,true)!=0x06054b50)e--;if(e<0)throw Error('zip');let p=v.getUint32(e+16,true);const o={};for(let i=v.getUint16(e+10,true);i--;){const m=v.getUint16(p+10,true),cs=v.getUint32(p+20,true),us=v.getUint32(p+24,true),n=v.getUint16(p+28,true),l=v.getUint32(p+42,true),nm=new TextDecoder().decode(u.subarray(p+46,p+46+n)),q=l+30+v.getUint16(l+26,true)+v.getUint16(l+28,true),d=u.subarray(q,q+cs);if(us<6e7&&!nm.endsWith('/'))o[nm]=m==0?d:m==8?new Uint8Array(await new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()):null;p+=46+n+v.getUint16(p+30,true)+v.getUint16(p+32,true)}return o};
const IMK={and:{bg:'windowBackgroundWhite',panel:'windowBackgroundGray',head:'actionBarDefault',headT:'actionBarDefaultTitle',text:'windowBackgroundWhiteBlackText',mute:'windowBackgroundWhiteGrayText2',acc:'chats_actionBackground',inBg:'chat_inBubble',inT:'chat_messageTextIn',outBg:'chat_outBubble',outT:'chat_messageTextOut',wall:'chat_wallpaper'},
pc:{bg:'windowBg',panel:'historyComposeAreaBg',head:'topBarBg',headT:'windowBoldFg',text:'windowFg',mute:'windowSubTextFg',acc:'windowBgActive',inBg:'msgInBg',inT:'historyTextInFg',outBg:'msgOutBg',outT:'historyTextOutFg'},
ios:{bg:'list.plainBg',panel:'list.blocksBg',head:'root.navBar.background',headT:'root.navBar.primaryText',text:'list.primaryText',mute:'list.secondaryText',acc:'list.accent',inBg:'chat.message.incoming.bubble.withWp.bg',inT:'chat.message.incoming.primaryText',outBg:'chat.message.outgoing.bubble.withWp.bg',outT:'chat.message.outgoing.primaryText',wall:'chat.defaultWallpaper'}};
const findB=(u,s,from=0)=>{const n=enc(s);o:for(let i=from;i<=u.length-n.length;i++){for(let j=0;j<n.length;j++)if(u[i+j]!=n[j])continue o;return i}return-1};
const parseT=async(name,u,dp=0)=>{if(u[0]==80&&u[1]==75){const z=await unzip(u),k=Object.keys(z).find(x=>/colors\.tdesktop-(theme|palette)$/i.test(x));if(!k){const i=Object.keys(z).find(x=>/\.(attheme|tdesktop-theme|tgios-theme)$/i.test(x));if(!i||dp)throw Error('no');return parseT(i,z[i],1)}const w=Object.keys(z).find(x=>/(background|tiled)\.(jpg|png)$/i.test(x));return{...await parseT('x.tdesktop-theme',z[k],1),w:w&&z[w],name}}
 const wi=findB(u,'WPS\n'),t=new TextDecoder().decode(wi>=0?u.subarray(0,wi):u),m={};let kind,w;
 if(/^\s*[\w]+=(-?\d+|#[0-9a-f]+)\s*$/im.test(t)){kind='and';for(const l of t.split('\n')){const q=l.trim().match(/^(\w+)=(.+)$/);if(q){let v=q[2].trim();if(v[0]=='#')v=v.length==7?'ff'+v.slice(1):v.slice(1);else v=((parseInt(v)||0)>>>0).toString(16).padStart(8,'0');m[q[1]]=[v.slice(2),v.slice(0,2)]}}if(wi>=0){const e=findB(u,'\nWPE',wi);w=u.subarray(wi+4,e<0?u.length:e)}}
 else if(/^\s*\w+\s*:\s*[^;\n]+;/m.test(t)){kind='pc';const q=t.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\/\/.*/g,'');for(const x of q.matchAll(/(\w+)\s*:\s*(#?\w+)\s*;/g))m[x[1]]=x[2][0]=='#'?[x[2].slice(1,7),x[2].slice(7)||'ff']:m[x[2]]}
 else{kind='ios';const st=[];for(const l of t.split('\n')){const q=l.match(/^( *)([\w]+):\s*(.*)$/);if(!q)continue;const d=q[1].length>>1;st.length=d;st[d]=q[2];const v=q[3].trim().split(/\s+/)[0];if(/^[0-9a-f]{6}([0-9a-f]{2})?$/i.test(v))m[st.join('.')]=v.length==8?[v.slice(2),v.slice(0,2)]:[v,'ff']}}
 const p={},M=IMK[kind];let hit=0;for(const k in M){const c=m[M[k]];if(c&&/^[0-9a-f]{6}$/i.test(c[0])){p[k]='#'+c[0].toLowerCase();hit++}}if(hit<3)throw Error('no');
 const bg=p.bg||'#ffffff',B=cp((lum(bg)<.18?PRE.find(x=>x.name=='Чернила'):PRE.find(x=>x.name=='Бумага')).p),r={...B,...p};if(!p.wall)r.wall=mix(r.bg,r.panel,.6);r.ink=mix(r.wall,r.text,.16);const al=m[M.inBg];return{p:r,w,a:al?Math.max(10,Math.round(parseInt(al[1],16)/2.55)):100,name}};
const imp=async f=>{const e=$('imsg');e.textContent='Открываю...';try{if(f.size>4e7)throw Error('big');const o=await parseT(f.name,new Uint8Array(await f.arrayBuffer()));let im=null;if(o.w)try{im=await newIm(new Blob([o.w]))}catch{}apply({name:f.name.replace(/\.[^.]+$/,'').slice(0,30),p:o.p,a:o.a,dim:0,bl:0,pat:im?'photo':'none',...(im?{im,tf:T0()}:{})});e.textContent='Открыл «'+S.name+'». Меняй цвета и качай под любую платформу.'}catch{e.textContent='Не похоже на тему Telegram. Нужен файл .attheme, .tdesktop-theme или .tgios-theme.'}setT('pre')};
$('fimp').onchange=e=>{const f=e.target.files[0];e.target.value='';if(f)imp(f)};
$('wl').oninput=e=>{S.wl=e.target.value.trim();store();ui()};
$('iwd').onclick=()=>again($('msg'),vk('wl'))||run($('msg'),async()=>{const key=vk('wl'),n=fname(),d=await jpg(wallOf(1290,2796,'m')),sh=shareF([[n+'_oboi.jpg',d]]);if(sh){const r=await sendF(sh,key);return/^Готово/.test(r)?'Готово. Теперь поставь эту картинку обоями в Telegram.':r}await give(n+'_oboi.jpg',d);return'Обои сохранены.'});
$('track').oninput=e=>{S.tr=e.target.value;if(alt)alt.tr=S.tr;store();postUI()};$('ba').onchange=e=>{bs[0]=e.target.value;postUI()};$('bb').onchange=e=>{bs[1]=e.target.value;postUI()};
$('gen').onclick=()=>{const a=S.p.acc,q=r2h(a),n=genr(q.h,D.dark,q.s);if(q.s<8)for(const k in n){const l=r2h(n[k]).l;n[k]=h2r(0,0,l)}n.acc=a;S.p=n;ed=r2h(S.p[cur]);push()};
$('fix').onclick=()=>{for(const[,a,b,m]of PAIR)S.p[a]=ens(S.p[a],S.p[b],m);ed=r2h(S.p[cur]);push()};
$('sls').innerHTML=SL.map(([k,n,m])=>`<div class="sl"><span id="n${k}">${n}</span><pre id="v${k}" aria-hidden="true"></pre><input type="range" id="r${k}" min="0" max="${m}" aria-label="${{h:'Оттенок',s:'Насыщенность',l:'Яркость'}[k]}"></div>`).join('');
let raf=0;SL.forEach(([k])=>{$('r'+k).oninput=e=>{ed[k]=+e.target.value;S.p[cur]=h2r(ed.h,ed.s,ed.l);if(!raf)raf=requestAnimationFrame(()=>{raf=0;ui()})};$('r'+k).onchange=push});
$('hex').oninput=e=>{let v=e.target.value.trim().toLowerCase();if(v[0]!='#')v='#'+v;if(/^#[0-9a-f]{6}$/.test(v)){S.p[cur]=v;ed=r2h(v);push()}};$('hex').onblur=ui;
const presets=()=>{const P=plain(),br=x=>P?x:`( ${x} )`;$('pre').innerHTML=PRE.map((t,i)=>{const p=t.p;return`<button data-i="${i}" style="background:${p.wall}"><span style="background:${p.head};color:${p.headT}">${P?'':' '}${t.name}</span><span style="color:${p.ink};font-family:'JetBrains Mono',monospace;padding-inline:0">${esc(Array.from({length:60},(_,x)=>[].concat(PF[t.pat](x,1))[0]).join(''))}</span><span><b style="background:${p.inBg};color:${p.inT};font-weight:400">${br('прив')}</b></span><span style="text-align:right"><b style="background:${p.outBg};color:${p.outT};font-weight:400">${br('ку')}</b></span></button>`}).join('')};
$('pre').onclick=e=>{const b=e.target.closest('[data-i]');if(b)apply(PRE[b.dataset.i])};
$('txt').oninput=e=>{S.txt=e.target.value;if(S.pat!='nick')S.pat='text';push()};
$('name').oninput=e=>{S.name=e.target.value;store();postUI()};
$('f1').onchange=e=>{const f=e.target.files[0];e.target.value='';if(f)take(f)};
const take=async f=>{try{const id=await newIm(f);S.im=id;S.tf=T0();S.bl=0;S.wl='';S.pat='photo';sync();if(PRE.some(t=>t.name==S.name))S.name='Из фото';autoT(mode=='dn'?(side?'dark':'light'):'auto');if(mode=='pair'){alt.p=mirP(S.p);alt.a=S.a;push()}setT('img')}catch{$('fl').textContent='не открылось, возьми JPG или PNG';setT('img')}};
$('auto').innerHTML=[['auto','авто'],['dark','тёмная'],['light','светлая'],['pop','сочная'],['alt','контраст'],['mono','моно']].map(([k,n])=>`<button class="b" data-a="${k}">${n}</button>`).join('');$('auto').onclick=e=>{const b=e.target.closest('[data-a]');if(b)autoT(b.dataset.a)};
$('sw1').onclick=$('sw2').onclick=e=>{const b=e.target.closest('[data-h]');if(b){S.p[cur]=b.dataset.h;ed=r2h(S.p[cur]);push()}};
$('ra').oninput=e=>{S.a=100-e.target.value;ui()};$('rdim').oninput=e=>{S.dim=+e.target.value;ui()};$('ra').onchange=$('rdim').onchange=push;
$('chan').oninput=e=>{S.ch=e.target.value.trim();store();postUI()};$('tabs').onclick=e=>{const b=e.target.closest('[data-t]');if(b)setT(b.dataset.t)};
$('tabs').onkeydown=e=>{const d=e.key=='ArrowRight'?1:e.key=='ArrowLeft'?-1:0;if(d){e.preventDefault();const L3=TABS();setT(L3[(L3.findIndex(x=>x[0]==tab)+d+L3.length)%L3.length][0],1)}};
$('zoom').onclick=()=>{zoom=!zoom;tabs();ui()};$('lookb').onclick=()=>$('lookb').setAttribute('aria-expanded',$('look').classList.toggle('open'));
addEventListener('keydown',e=>{if(!(e.ctrlKey||e.metaKey)||e.target.matches('textarea,input:not([type=range])'))return;const y=e.code=='KeyY'||e.code=='KeyZ'&&e.shiftKey;if(y||e.code=='KeyZ'){e.preventDefault();jump(hi+(y?1:-1))}});
addEventListener('dragover',e=>{e.preventDefault();document.body.classList.add('dragging')});addEventListener('dragleave',e=>{if(!e.relatedTarget)document.body.classList.remove('dragging')});
addEventListener('drop',e=>{e.preventDefault();document.body.classList.remove('dragging');const L=[...e.dataTransfer.files].filter(f=>/^image/.test(f.type));if(L.length>1||L.length&&tab=='bul'){setT('bul');bulAdd(L);return}const f=e.dataTransfer.files[0];if(f)/^image/.test(f.type)?take(f):imp(f)});
addEventListener('paste',e=>{const f=[...(e.clipboardData?e.clipboardData.files:[])].find(f=>/^image/.test(f.type));if(f){e.preventDefault();take(f)}});
const code=()=>'TG1.'+K.map(([k])=>S.p[k].slice(1)).join('')+'.'+(/ascii|photo/.test(S.pat)?'none':S.pat)+'.'+(S.a??100);
const say=t=>{$('msg').textContent=t};
$('copy').onclick=async()=>{const b=$('copy');try{await navigator.clipboard.writeText(code());b.textContent='скопировано'}catch{$('code').focus();$('code').select();b.textContent='выделено, копируй'}setTimeout(()=>b.textContent='копировать',1800)};
$('load').onclick=()=>{const m=$('code').value.trim().match(/^TG1\.([0-9a-f]{78})\.([a-z]+)(?:\.(\d{1,3}))?$/i),b=$('load');const o=m&&{name:'Из кода',pat:m[2],a:Math.max(10,Math.min(100,+(m[3]||100))),p:Object.fromEntries(K.map(([k],i)=>[k,'#'+m[1].substr(i*6,6).toLowerCase()]))};if(OK(o))apply(o);else{b.textContent='код битый';setTimeout(()=>b.textContent='применить код',1800)}};
$('save').onclick=()=>{const c=cp(S);c.half=0;if(mode!='one')c.name+=' '+LAB()[side];mine.unshift(c);const k=ls.s('temodel-mine',mine);ui();const b=$('save');b.textContent=k?'сохранено':'браузер не дал сохранить';setTimeout(()=>b.textContent='сохранить текущую',1800)};
$('mine').onclick=e=>{const m=e.target.closest('[data-m]'),d=e.target.closest('[data-d]');if(d){mine.splice(+d.dataset.d,1);ls.s('temodel-mine',mine);ui()}else if(m)apply(mine[+m.dataset.m])};
// ---------- экспорт. Формат строки: роль[@прозрачность 0-100]: ключи
const AND=`bg: windowBackgroundWhite dialogBackground chats_menuBackground chat_emojiPanelBackground player_background actionBarActionModeDefault actionBarDefaultSubmenuBackground iv_background dialogTopBackground key_chat_messagePanelVoiceLockBackground chat_attachEmptyImage
panel: windowBackgroundGray graySection dialogBackgroundGray chat_messagePanelBackground dialogSearchBackground inappPlayerBackground chat_topPanelBackground returnToCallBackground chat_stickersHintPanel chat_goDownButton groupcreate_spanBackground iv_backgroundGray chat_replyPanelBackground chats_archivePullDownBackground undo_background glass_targetMainTabs glass_targetMainTopPanel table_background
head: actionBarDefault avatar_backgroundActionBarBlue actionBarDefaultArchived player_actionBar chats_menuTopBackground chats_menuTopBackgroundCats avatar_backgroundInProfileBlue
headT: actionBarDefaultTitle actionBarDefaultIcon actionBarDefaultSearch actionBarDefaultArchivedTitle actionBarDefaultArchivedIcon actionBarDefaultArchivedSearch profile_title avatar_actionBarIconBlue chats_menuName actionBarTabActiveText
headM: actionBarDefaultSubtitle actionBarDefaultSearchPlaceholder actionBarTabUnactiveText chat_status avatar_subtitleInProfileBlue profile_status chats_menuPhone chats_menuPhoneCats actionBarDefaultArchivedSearchPlaceholder
headA: actionBarTabLine
headT@15: actionBarDefaultSelector actionBarTabSelector actionBarWhiteSelector actionBarDefaultArchivedSelector avatar_actionBarSelectorBlue
text: windowBackgroundWhiteBlackText dialogTextBlack chats_name chats_nameArchived chats_menuItemText actionBarDefaultSubmenuItem actionBarActionModeDefaultIcon chat_messagePanelText player_actionBarTitle inappPlayerTitle groupcreate_spanText chat_emojiPanelTrendingTitle player_buttonActive undo_infoColor dialogSearchText chat_emojiPanelStickerSetName glass_defaultText glass_defaultIcon chat_searchPanelText
mute: windowBackgroundWhiteGrayText windowBackgroundWhiteGrayText2 windowBackgroundWhiteGrayText3 windowBackgroundWhiteGrayText4 windowBackgroundWhiteGrayText5 windowBackgroundWhiteGrayText6 windowBackgroundWhiteGrayText7 windowBackgroundWhiteGrayText8 windowBackgroundWhiteGrayIcon windowBackgroundWhiteHintText chats_message chats_message_threeLines chats_date chats_menuItemIcon chats_pinnedIcon chats_muteIcon chats_tabUnactiveText dialogTextGray dialogTextGray2 dialogTextGray3 dialogTextGray4 dialogTextHint dialogIcon dialogSearchHint dialogSearchIcon chat_messagePanelHint chat_messagePanelIcons chat_emojiPanelIcon chat_emojiPanelEmptyText chat_emojiSearchIcon chat_emojiBottomPanelIcon chat_emojiPanelBackspace chat_emojiPanelTrendingDescription chat_topPanelMessage chat_topPanelClose chat_replyPanelClose inappPlayerPerformer inappPlayerClose actionBarDefaultSubmenuItemIcon key_graySectionText emptyListPlaceholder groupcreate_hintText groupcreate_sectionText player_time player_button player_actionBarSubtitle player_actionBarItems chat_goDownButtonIcon chat_recordTime chat_attachUnactiveTab stickers_menu chat_fieldOverlayText profile_tabText sharedMedia_linkPlaceholderText chats_sentClock chat_inlineResultIcon
acc: chats_actionBackground chats_unreadCounter chat_messagePanelVoiceBackground chat_goDownButtonCounterBackground featuredStickers_addButton dialogRoundCheckBox windowBackgroundChecked dialogFloatingButton checkboxSquareBackground dialogCheckboxSquareBackground dialogBadgeBackground chat_emojiPanelBadgeBackground checkbox chats_archiveBackground passport_authorizeBackground location_sendLocationBackground groupcreate_checkbox switchTrackChecked switchTrackBlueChecked player_progress picker_badge avatar_backgroundSaved
accT: windowBackgroundWhiteBlueText windowBackgroundWhiteBlueText2 windowBackgroundWhiteBlueText3 windowBackgroundWhiteBlueText4 windowBackgroundWhiteBlueText5 windowBackgroundWhiteBlueText6 windowBackgroundWhiteBlueText7 windowBackgroundWhiteBlueHeader windowBackgroundWhiteBlueIcon windowBackgroundWhiteBlueButton windowBackgroundWhiteValueText windowBackgroundWhiteLinkText windowBackgroundWhiteInputFieldActivated windowBackgroundWhiteGreenText2 dialogTextBlue dialogTextBlue2 dialogTextBlue4 dialogTextLink dialogButton dialogInputFieldActivated dialogRadioBackgroundChecked dialogLineProgress radioBackgroundChecked chats_nameMessage chats_nameMessage_threeLines chats_nameMessageArchived chats_actionMessage chats_attachMessage chats_sentCheck chats_sentReadCheck chats_onlineCircle chats_verifiedBackground chats_menuItemCheck chat_messagePanelSend chat_messagePanelCursor chat_emojiPanelIconSelected chat_emojiPanelStickerPackSelectorLine chat_topPanelTitle chat_topPanelLine chat_replyPanelIcons chat_replyPanelLine chat_replyPanelName chat_searchPanelIcons chat_TextSelectionCursor chat_attachActiveTab contextProgressOuter1 progressCircle groupcreate_cursor sharedMedia_startStopLoadIcon profile_tabSelectedText profile_tabSelectedLine profile_verifiedBackground fastScrollActive undo_cancelColor chat_recordVoiceCancel chat_addContact picker_enabledButton featuredStickers_addedIcon profile_actionIcon share_icon
onAcc: chats_actionIcon chats_unreadCounterText chat_messagePanelVoicePressed chat_goDownButtonCounter featuredStickers_buttonText checkboxCheck checkboxSquareCheck dialogCheckboxSquareCheck dialogRoundCheckBoxCheck windowBackgroundCheckText dialogFloatingIcon dialogBadgeText chat_emojiPanelBadgeText passport_authorizeText location_sendLocationIcon groupcreate_checkboxCheck chats_archiveIcon chats_archiveText chats_verifiedCheck profile_verifiedCheck fastScrollText switchTrackBlueThumbChecked
mutBg: chats_unreadCounterMuted switchTrack switchTrackBlue radioBackground checkboxSquareUnchecked dialogCheckboxSquareUnchecked dialogRadioBackground windowBackgroundUnchecked chats_archivePinBackground fastScrollInactive switch2Track
onMut: chats_unreadCounterMutedText
line: divider dialogGrayLine windowBackgroundWhiteInputField dialogInputField chat_emojiPanelShadowLine actionBarDefaultSubmenuSeparator dialogShadowLine player_progressBackground player_progressCachedBackground dialogLineProgressBackground contextProgressInner1 chat_emojiPanelStickerPackSelector sharedMedia_linkPlaceholder profile_actionBackground table_border checkboxDisabled chat_messagePanelShadow
text@8: listSelectorSDK21 chats_pinnedOverlay dialogButtonSelector actionBarActionModeDefaultSelector player_actionBarSelector stickers_menuSelector chats_tabletSelectedOverlay
acc@30: windowBackgroundWhiteLinkSelection chat_linkSelectBackground chat_inTextSelectionHighlight chat_outTextSelectionHighlight chat_selectedBackground
red: windowBackgroundWhiteRedText windowBackgroundWhiteRedText2 windowBackgroundWhiteRedText3 windowBackgroundWhiteRedText4 windowBackgroundWhiteRedText5 text_RedBold text_RedRegular dialogTextRed dialogTextRed2 chats_draft chats_sentError chat_sentError chat_recordedVoiceDot chat_messagePanelVoiceDelete
green: windowBackgroundWhiteGreenText calls_callReceivedGreenIcon chats_secretName chats_secretIcon
inBg: chat_inBubble chat_inMediaIcon chat_inReactionButtonTextSelected
inS: chat_inBubbleSelected chat_inFileBackground chat_inFileBackgroundSelected chat_inLocationBackground
inT: chat_messageTextIn chat_inFileNameText chat_inReplyMessageText
inM: chat_inTimeText chat_inTimeSelectedText chat_inFileInfoText chat_inFileInfoSelectedText chat_inViews chat_inViewsSelected chat_inMenu chat_inMenuSelected chat_inAudioDurationText chat_inAudioDurationSelectedText chat_inAudioPerfomerText chat_inAudioPerfomerSelectedText chat_inVenueInfoText chat_inVenueInfoSelectedText chat_inContactPhoneText chat_inContactPhoneSelectedText chat_inReplyMediaMessageText chat_inReplyMediaMessageSelectedText chat_inSentClock chat_inSentClockSelected chat_adminText chat_adminSelectedText
inA: chat_messageLinkIn chat_inLoader chat_inLoaderSelected chat_inInstant chat_inInstantSelected chat_inPreviewLine chat_inPreviewInstantText chat_inReplyLine chat_inReplyNameText chat_inForwardedNameText chat_inViaBotNameText chat_inSiteNameText chat_inQuote chat_inAudioProgress chat_inAudioSelectedProgress chat_inAudioSeekbarFill chat_inVoiceSeekbarFill chat_inFileProgress chat_inFileProgressSelected chat_inContactBackground chat_inContactNameText chat_inAudioTitleText chat_inLocationIcon chat_inReactionButtonBackground chat_inReactionButtonText
inA@40: chat_inAudioSeekbar chat_inAudioSeekbarSelected chat_inVoiceSeekbar chat_inVoiceSeekbarSelected chat_inAudioCacheSeekbar
inBg: chat_inContactIcon chat_inMediaIconSelected
outBg: chat_outBubble chat_outMediaIcon chat_outMediaIconSelected chat_outContactIcon chat_outReactionButtonTextSelected
outS: chat_outBubbleSelected chat_outFileBackground chat_outFileBackgroundSelected chat_outLocationBackground
outT: chat_messageTextOut chat_outFileNameText chat_outReplyMessageText
outM: chat_outTimeText chat_outTimeSelectedText chat_outFileInfoText chat_outFileInfoSelectedText chat_outViews chat_outViewsSelected chat_outMenu chat_outMenuSelected chat_outAudioDurationText chat_outAudioDurationSelectedText chat_outAudioPerfomerText chat_outAudioPerfomerSelectedText chat_outVenueInfoText chat_outVenueInfoSelectedText chat_outContactPhoneText chat_outContactPhoneSelectedText chat_outReplyMediaMessageText chat_outReplyMediaMessageSelectedText chat_outSentClock chat_outSentClockSelected
outA: chat_messageLinkOut chat_outSentCheck chat_outSentCheckSelected chat_outSentCheckRead chat_outSentCheckReadSelected chat_outLoader chat_outLoaderSelected chat_outInstant chat_outInstantSelected chat_outPreviewLine chat_outPreviewInstantText chat_outReplyLine chat_outReplyNameText chat_outForwardedNameText chat_outViaBotNameText chat_outSiteNameText chat_outAudioProgress chat_outAudioSelectedProgress chat_outAudioSeekbarFill chat_outVoiceSeekbarFill chat_outFileProgress chat_outFileProgressSelected chat_outContactBackground chat_outContactNameText chat_outAudioTitleText chat_outLocationIcon chat_outReactionButtonBackground chat_outReactionButtonText
outA@40: chat_outAudioSeekbar chat_outAudioSeekbarSelected chat_outVoiceSeekbar chat_outVoiceSeekbarSelected chat_outAudioCacheSeekbar
black@25: chat_inBubbleShadow chat_outBubbleShadow
wall: chat_wallpaper
svc@75: chat_serviceBackground chat_serviceBackgroundSelected chat_unreadMessagesStartBackground
svcT: chat_serviceText chat_serviceLink chat_serviceIcon chat_unreadMessagesStartText chat_unreadMessagesStartArrowIcon
panel: chat_botKeyboardButtonBackground
line: chat_botKeyboardButtonBackgroundPressed
text: chat_botKeyboardButtonText`;
const DSK=`bg: windowBg boxBg menuBg dialogsBg emojiPanBg introBg mainMenuBg notificationBg filterInputActiveBg contactsBg
text: windowFg windowFgOver windowBoldFg windowBoldFgOver boxTextFg boxTitleFg menuFg dialogsNameFg historyComposeAreaFg
hov: windowBgOver windowBgRipple dialogsBgOver dialogsRippleBg menuBgOver menuBgRipple lightButtonBgOver lightButtonBgRipple emojiPanCategories emojiPanHeaderBg
mute: windowSubTextFg windowSubTextFgOver menuIconFg menuIconFgOver menuSubmenuArrowFg menuFgDisabled placeholderFg placeholderFgActive smallCloseIconFg smallCloseIconFgOver checkboxFg titleButtonFg titleButtonFgOver titleFg titleFgActive boxTitleAdditionalFg boxTitleCloseFg dialogsTextFg dialogsDateFg dialogsArchiveFg dialogsArchiveFgOver dialogsSendingIconFg emojiIconFg historyComposeIconFg historyComposeIconFgOver historyReplyCancelFg historySendingInIconFg
acc: windowBgActive activeButtonBg dialogsBgActive dialogsUnreadBg activeLineFg sideBarBadgeBg botKbInlinePrimaryBg historyUnreadBadge introCoverTopBg introCoverBottomBg settingsIconBg4 callBarBg mediaviewPlaybackActive
onAcc: windowFgActive activeButtonFg activeButtonFgOver activeButtonSecondaryFg dialogsNameFgActive dialogsTextFgActive dialogsDateFgActive dialogsUnreadFg dialogsUnreadBgActive dialogsVerifiedIconFg dialogsVerifiedIconBgActive dialogsSendingIconFgActive dialogsSentIconFgActive dialogsDraftFgActive dialogsTextFgServiceActive dialogsChatIconFgActive dialogsOnlineBadgeFgActive sideBarBadgeFg introCoverIconsFg callBarFg
accT: windowActiveTextFg lightButtonFg lightButtonFgOver dialogsTextFgService dialogsSentIconFg dialogsSentIconFgOver dialogsOnlineBadgeFg dialogsVerifiedIconBg dialogsMentionIconFg historyReplyIconFg historySendIconFg historySendIconFgOver emojiSubIconFgActive historyComposeButtonFg historyComposeButtonFgOver mediaPlayerActiveFg
acc@20: dialogsRippleBgActive
line: inputBorderFg filterInputBorderFg menuSeparatorFg sliderBgInactive tooltipBorderFg windowShadowFgFallback titleShadow dialogsBorder mediaPlayerInactiveFg mediaPlayerDisabledFg
black@24: shadowFg
black@50: windowShadowFg
black@55: layerBg
mutBg: dialogsUnreadBgMuted dialogsUnreadBgMutedOver sideBarBadgeBgMuted
panel: titleBg titleBgActive titleButtonBg titleButtonBgActive searchedBarBg filterInputInactiveBg imageBg historyComposeAreaBg historyComposeButtonBg historyReplyBg historyPinnedBg historyContactStatusButtonBg tooltipBg mediaPlayerBg sideBarBg boxDividerBg historyUnreadBarBg
hov: titleButtonBgOver titleButtonBgActiveOver historyComposeButtonBgOver historyComposeButtonBgRipple historyContactStatusButtonBgOver sideBarBgActive sideBarBgRipple
text: tooltipFg
mute: sideBarTextFg sideBarIconFg historyComposeAreaFgService historyUnreadBarFg
accT: sideBarTextFgActive sideBarIconFgActive
text@25: scrollBarBg
text@40: scrollBarBgOver
text@8: scrollBg
text@12: scrollBgOver
head: topBarBg
red: attentionButtonFg attentionButtonFgOver activeLineFgError boxTextFgError dialogsDraftFg callArrowMissedFg
red@14: attentionButtonBgOver
red@24: attentionButtonBgRipple
green: boxTextFgGood callArrowFg
inBg: msgInBg historyFileInIconFg
inS: msgInBgSelected
inT: historyTextInFg historyTextInFgSelected historyFileNameInFg historyFileNameInFgSelected
inM: msgInDateFg msgInDateFgSelected mediaInFg mediaInFgSelected
inA: historyLinkInFg historyLinkInFgSelected msgInServiceFg msgInServiceFgSelected msgInReplyBarColor msgInReplyBarSelColor msgFileInBg msgFileInBgOver msgFileInBgSelected msgWaveformInActive msgWaveformInActiveSelected msgInMonoFg msgFileThumbLinkInFg historyCallArrowInFg historyCallArrowInFgSelected
inM@50: msgWaveformInInactive msgWaveformInInactiveSelected
outBg: msgOutBg historyFileOutIconFg
outS: msgOutBgSelected
outT: historyTextOutFg historyTextOutFgSelected historyFileNameOutFg historyFileNameOutFgSelected
outM: msgOutDateFg msgOutDateFgSelected mediaOutFg mediaOutFgSelected historySendingOutIconFg
outA: historyLinkOutFg historyLinkOutFgSelected msgOutServiceFg msgOutServiceFgSelected msgOutReplyBarColor msgOutReplyBarSelColor msgFileOutBg msgFileOutBgOver msgFileOutBgSelected msgWaveformOutActive msgWaveformOutActiveSelected msgOutMonoFg msgFileThumbLinkOutFg msgFileThumbLinkOutFgSelected historyOutIconFg historyOutIconFgSelected
outM@50: msgWaveformOutInactive msgWaveformOutInactiveSelected
black@10: msgInShadow msgInShadowSelected msgOutShadow msgOutShadowSelected
svc@80: msgServiceBg
acc@60: msgServiceBgSelected
svcT: msgServiceFg
acc@35: msgSelectOverlay msgStickerOverlay
svcT@35: historyScrollBarBg
svcT@55: historyScrollBarBgOver
svcT@10: historyScrollBg
svcT@18: historyScrollBgOver
bg: historyToDownBg
hov: historyToDownBgOver historyToDownBgRipple
mute: historyToDownFg historyToDownFgOver
accOver: activeButtonBgOver
accRip: activeButtonBgRipple`;
const pairs=t=>{const out=new Map;for(const l of t.split('\n')){const[r,ks]=l.split(': '),[n,a]=r.split('@');for(const k of ks.split(' '))out.set(k,[D[n],a?+a/100:1])}for(const[k,c]of[['chat_inBubble','inBg'],['chat_outBubble','outBg'],['msgInBg','inBg'],['msgOutBg','outBg']])if(out.has(k))out.set(k,[D[c],al()]);return out};
const b2=a=>Math.round(a*255).toString(16).padStart(2,'0');
const andTxt=()=>[...pairs(AND)].map(([k,[c,a]])=>k+'='+(parseInt(b2(a)+c.slice(1),16)|0)).join('\n')+'\n';
const dskTxt=()=>'// '+title()+'\n'+[...pairs(DSK)].map(([k,[c,a]])=>`${k}: ${c}${a<1?b2(a):''};`).join('\n')+'\n';
// t.me/bg/имя?mode=blur+motion превращается в строку обоев темы iOS: имя blur motion
const wlink=u=>{const m=String(u||'').trim().match(/(?:t\.me|telegram\.me)\/bg\/([\w-]+)(?:\?(\S*))?$/i)||String(u||'').trim().match(/^tg:\/\/bg\?slug=([\w-]+)&?(\S*)$/i);if(!m||m[1].length<9||/^[0-9a-f]{6}([-~][0-9a-f]{6})*$/i.test(m[1]))return null;const q=new URLSearchParams(m[2]||''),mode=(q.get('mode')||'').split(/[ +]/),cs=(q.get('bg_color')||'').split(/[-~]/).filter(x=>/^[0-9a-f]{6}$/i.test(x)),o=[m[1]];if(cs.length){o.push(cs[0]);if(/^-?\d{1,3}$/.test(q.get('intensity')||''))o.push(q.get('intensity'));o.push(...cs.slice(1,4));if(q.get('intensity')&&/^\d{1,3}$/.test(q.get('rotation')||''))o.push(q.get('rotation'))}for(const k of['motion','blur'])if(mode.includes(k))o.push(k);return o.join(' ')};
// Полный набор ключей Telegram для iOS. Без любого обязательного ключа Telegram молча не открывает файл.
const iosObj=()=>{const d=D,c=k=>d[k].slice(1),a=(k,o)=>o<1?b2(o)+c(k):c(k),fg=(x,y)=>({bg:c(x),fg:c(y)}),two=(x,y=x)=>({withWp:x,withoutWp:y}),gr=(x,y=x)=>({top:c(x),bottom:c(y)});
 const inF={bg:c('panel'),stroke:c('panel'),placeholder:c('mute'),primary:c('text'),control:c('mute')};
 const bb=x=>{const b=a(x+'Bg',al());return{bg:b,gradientBg:b,bgList:{0:b,1:b},highlightedBg:c(x+'S'),stroke:'clear',reactionInactiveBg:a(x+'A',.15),reactionInactiveFg:c(x+'A'),reactionInactiveMediaPlaceholder:a(x+'A',.1),reactionActiveMediaPlaceholder:a(x+'A',.1),reactionActiveBg:c(x+'A'),reactionActiveFg:c(x+'Bg')}};
 const part=x=>({bubble:two(bb(x)),primaryText:c(x+'T'),secondaryText:c(x+'M'),linkText:c(x+'A'),linkHighlight:a(x+'A',.3),scam:c('red'),textHighlight:a(x+'A',.35),accentText:c(x+'A'),accentControl:c(x+'A'),accentControlDisabled:a(x+'A',.5),mediaActiveControl:c(x+'A'),mediaInactiveControl:a(x+'A',.4),mediaControlInnerBg:c(x+'Bg'),pendingActivity:c(x+'M'),fileTitle:c(x+'A'),fileDescription:c(x+'M'),fileDuration:c(x+'M'),mediaPlaceholder:c(x+'S'),
  polls:{radioButton:c(x+'M'),radioProgress:c(x+'A'),highlight:a(x+'A',.12),separator:a(x+'M',.4),bar:c(x+'A'),barIconForeground:c(x+'Bg'),barPositive:c(x+'A'),barNegative:c(x+'A')},
  actionButtonsBg:two(a('svc',.8)),actionButtonsStroke:two('clear'),actionButtonsText:two(c('svcT')),textSelection:a(x+'A',.3),textSelectionKnob:c(x+'A')});
 const svc={bg:a('svc',.8),primaryText:c('svcT'),linkHighlight:a('svcT',.25),scam:c('red'),dateFillStatic:a('svc',.8),dateFillFloat:a('svc',.8)};
 const hl=lum(d.head)<.35,ty=d.dark?'dark':'light';
 return{name:title(),basedOn:d.dark?'night':'day',dark:d.dark,
 intro:{statusBar:d.dark?'white':'black',primaryText:c('text'),accentText:c('accT'),disabledText:c('mute'),startButton:c('acc'),dot:c('mute')},
 passcode:{bg:gr('bg','panel'),button:c('panel')},
 root:{statusBar:hl?'white':'black',tabBar:{background:c('head'),separator:c('line'),icon:c('headM'),selectedIcon:c('headA'),text:c('headM'),selectedText:c('headA'),badgeBackground:c('acc'),badgeStroke:c('acc'),badgeText:c('onAcc')},
  navBar:{button:c('headA'),disabledButton:c('headM'),primaryText:c('headT'),secondaryText:c('headM'),control:c('headM'),accentText:c('headA'),background:c('head'),opaqueBackground:c('head'),separator:c('line'),badgeFill:c('acc'),badgeStroke:c('acc'),badgeText:c('onAcc'),segmentedBg:c('panel'),segmentedFg:c('mutBg'),segmentedText:c('text'),segmentedDivider:c('line'),clearButtonBackground:c('hov'),clearButtonForeground:c('mute')},
  searchBar:{background:c('head'),accent:c('headA'),inputFill:c('hov'),inputText:c('text'),inputPlaceholderText:c('mute'),inputIcon:c('mute'),inputClearButton:c('mute'),separator:c('line')},keyboard:ty},
 list:{blocksBg:c('panel'),modalBlocksBg:c('panel'),plainBg:c('bg'),modalPlainBg:c('bg'),primaryText:c('text'),secondaryText:c('mute'),disabledText:c('mute'),accent:c('accT'),highlighted:c('accT'),destructive:c('red'),placeholderText:c('mute'),itemBlocksBg:c('bg'),itemModalBlocksBg:c('bg'),itemHighlightedBg:c('hov'),blocksSeparator:c('line'),plainSeparator:c('line'),disclosureArrow:c('mute'),sectionHeaderText:c('mute'),freeText:c('mute'),freeTextError:c('red'),freeTextSuccess:c('green'),freeMonoIcon:c('mute'),
  switch:{frame:c('mutBg'),handle:'ffffff',content:c('acc'),positive:c('green'),negative:c('red')},
  disclosureActions:{neutral1:{bg:c('mutBg'),fg:c('onMut')},neutral2:{bg:c('mutBg'),fg:c('onMut')},destructive:{bg:c('red'),fg:'ffffff'},constructive:{bg:c('green'),fg:'ffffff'},accent:fg('acc','onAcc'),warning:{bg:c('red'),fg:'ffffff'},inactive:{bg:c('mutBg'),fg:c('onMut')}},
  check:{bg:c('acc'),stroke:c('mute'),fg:c('onAcc')},controlSecondary:c('mute'),freeInputField:inF,freePlainInputField:inF,mediaPlaceholder:c('panel'),scrollIndicator:a('text',.3),pageIndicatorInactive:c('mutBg'),inputClearButton:c('mute'),itemBarChart:{color1:c('accT'),color2:c('mute'),color3:c('line')},itemInputField:inF,
  paymentOption:{inactiveFill:a('acc',.12),inactiveForeground:c('accT'),activeFill:c('acc'),activeForeground:c('onAcc')}},
 chatList:{bg:c('bg'),itemSeparator:c('line'),itemBg:c('bg'),pinnedItemBg:c('panel'),itemHighlightedBg:c('hov'),pinnedItemHighlightedBg:c('hov'),itemSelectedBg:c('hov'),title:c('text'),secretTitle:c('green'),dateText:c('mute'),authorName:c('text'),messageText:c('mute'),messageHighlightedText:c('text'),messageDraftText:c('red'),checkmark:c('accT'),pendingIndicator:c('mute'),failedFill:c('red'),failedFg:'ffffff',muteIcon:c('mute'),unreadBadgeActiveBg:c('acc'),unreadBadgeActiveText:c('onAcc'),unreadBadgeInactiveBg:c('mutBg'),unreadBadgeInactiveText:c('onMut'),reactionBadgeActiveBg:c('red'),pinnedBadge:c('mute'),pinnedSearchBar:c('hov'),regularSearchBar:c('hov'),sectionHeaderBg:c('panel'),sectionHeaderText:c('mute'),verifiedIconBg:c('acc'),verifiedIconFg:c('onAcc'),secretIcon:c('green'),
  pinnedArchiveAvatar:{background:gr('acc'),foreground:c('onAcc')},unpinnedArchiveAvatar:{background:gr('mutBg'),foreground:c('onMut')},onlineDot:c('accT'),storyUnseen:gr('accT'),storyUnseenPrivate:gr('green'),storySeen:gr('mutBg')},
 chat:{defaultWallpaper:wlink(S.wl)||c('wall'),animateMessageColors:false,
  message:{incoming:part('in'),outgoing:part('out'),freeform:two(bb('in')),infoPrimaryText:c('text'),infoLinkText:c('accT'),outgoingCheck:c('outA'),mediaDateAndStatusBg:'80000000',mediaDateAndStatusText:'ffffff',shareButtonBg:two(a('svc',.8)),shareButtonStroke:two('clear'),shareButtonFg:two(c('svcT')),mediaOverlayControl:{bg:'99000000',fg:'ffffff'},selectionControl:{bg:c('acc'),stroke:c('svcT'),fg:c('onAcc')},deliveryFailed:{bg:c('red'),fg:'ffffff'},mediaHighlightOverlay:'99ffffff',stickerPlaceholder:two(a('svcT',.2)),stickerPlaceholderShimmer:two(a('svcT',.2))},
  serviceMessage:{components:{withDefaultWp:svc,withCustomWp:svc},unreadBarBg:c('panel'),unreadBarStroke:c('line'),unreadBarText:c('mute'),dateText:two(c('svcT'))},
  inputPanel:{panelBg:c('panel'),panelBgNoWallpaper:c('panel'),panelSeparator:c('line'),panelControlAccent:c('accT'),panelControl_v2:c('mute'),panelControlDisabled:c('mute'),panelControlDestructive:c('red'),inputBg:c('bg'),inputStroke:c('line'),inputPlaceholder_v2:c('mute'),inputText_v2:c('text'),inputControl_v2:c('mute'),panelControl:c('mute'),inputPlaceholder:c('mute'),inputText:c('text'),inputControl:c('mute'),actionControlBg:c('acc'),actionControlFg:c('onAcc'),primaryText:c('text'),secondaryText:c('mute'),mediaRecordDot:c('red'),mediaRecordControl:{button:c('acc'),micLevel:a('acc',.2),activeIcon:c('onAcc')}},
  inputMediaPanel:{panelSeparator:c('line'),panelIcon:c('mute'),panelHighlightedIconBg:a('mute',.25),panelHighlightedIcon:c('text'),panelContentVibrantOverlay:c('mute'),panelContentControlVibrantOverlay:c('mute'),panelContentControlVibrantSelection:a('mute',.2),panelContentControlOpaqueOverlay:a('mute',.2),panelContentControlOpaqueSelection:a('mute',.2),panelContentVibrantSearchOverlay:c('mute'),panelContentVibrantSearchOverlaySelected:c('mute'),panelContentVibrantSearchOverlayHighlight:a('mute',.25),panelContentOpaqueSearchOverlay:c('mute'),panelContentOpaqueSearchOverlaySelected:c('mute'),panelContentOpaqueSearchOverlayHighlight:a('mute',.25),stickersBg:c('bg'),stickersSectionText:c('mute'),stickersSearchBg:c('panel'),stickersSearchPlaceholder:c('mute'),stickersSearchPrimary:c('text'),stickersSearchControl:c('mute'),gifsBg:c('bg'),bg:a('bg',.75)},
  inputButtonPanel:{panelBg:c('panel'),panelSeparator:c('line'),buttonBg:c('bg'),buttonHighlight:c('hov'),buttonStroke:c('line'),buttonHighlightedBg:c('hov'),buttonHighlightedStroke:c('line'),buttonText:c('text')},
  historyNav:{bg:c('panel'),stroke:c('line'),fg:c('mute'),badgeBg:c('acc'),badgeStroke:c('acc'),badgeText:c('onAcc')}},
 actionSheet:{dim:'80000000',bgType:ty,opaqueItemBg:c('panel'),itemBg:c('panel'),opaqueItemHighlightedBg:c('hov'),itemHighlightedBg:c('hov'),opaqueItemSeparator:c('line'),standardActionText:c('accT'),destructiveActionText:c('red'),disabledActionText:c('mute'),primaryText:c('text'),secondaryText:c('mute'),controlAccent:c('accT'),inputBg:c('hov'),inputHollowBg:c('hov'),inputBorder:c('hov'),inputPlaceholder:c('mute'),inputText:c('text'),inputClearButton:c('mute'),checkContent:c('onAcc')},
 contextMenu:{dim:'66000000',background:c('panel'),itemSeparator:c('line'),sectionSeparator:c('bg'),itemBg:'clear',itemHighlightedBg:c('hov'),primary:c('text'),secondary:c('mute'),destructive:c('red')},
 notification:{bg:c('panel'),primaryText:c('text'),expanded:{bgType:ty,navBar:{background:c('panel'),primaryText:c('text'),control:c('accT'),separator:c('line')}}},
 chart:{labels:c('mute'),helperLines:a('mute',.25),strongLines:a('mute',.35),barStrongLines:a('mute',.45),detailsText:c('text'),detailsArrow:c('mute'),detailsView:c('panel'),rangeViewFrame:c('mutBg'),rangeViewMarker:'ffffff'}}};
const yml=(o,n=0)=>Object.entries(o).map(([k,v])=>' '.repeat(n)+k+':'+(typeof v=='object'?'\n'+yml(v,n+2):' '+v+'\n')).join('');
const jpg=async c=>new Uint8Array(await(await new Promise(r=>c.toBlob(r,'image/jpeg',.88))).arrayBuffer());
const wallOf=(W,H,k)=>wallCv(W,H,isP()||S.pat=='nick'?W/(k=='d'?170:100):W>H?16:21,k);
const enc=s=>new TextEncoder().encode(s),cat=a=>{const o=new Uint8Array(a.reduce((n,x)=>n+x.length,0));let i=0;for(const x of a){o.set(x,i);i+=x.length}return o};
const CT=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xEDB88320^n>>>1:n>>>1;return n>>>0});
const crc=u=>{let c=~0;for(const b of u)c=CT[(c^b)&255]^c>>>8;return~c>>>0};
const zip=fs=>{const L=[],C=[];let off=0;for(const[n,d]of fs){const nm=enc(n),h=new DataView(new ArrayBuffer(26)),v=[20,0x800,0,0,0x5D9E];v.forEach((x,i)=>h.setUint16(i*2,x,true));h.setUint32(10,crc(d),true);h.setUint32(14,d.length,true);h.setUint32(18,d.length,true);h.setUint16(22,nm.length,true);const hb=new Uint8Array(h.buffer);L.push(new Uint8Array([80,75,3,4]),hb,nm,d);const t=new DataView(new ArrayBuffer(14));t.setUint32(10,off,true);C.push(new Uint8Array([80,75,1,2,20,0]),hb,new Uint8Array(t.buffer).slice(0,14),nm);off+=30+nm.length+d.length}
 const c=cat(C),e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,fs.length,true);e.setUint16(10,fs.length,true);e.setUint32(12,c.length,true);e.setUint32(16,off,true);return cat([...L,c,new Uint8Array(e.buffer)])};
const title=()=>(S.name||'').replace(/[\r\n:#]/g,' ').trim()||'Моя тема';
const fname=()=>title().replace(/[^\p{L}\p{N} _-]/gu,'').trim().replace(/\s+/g,'_')||'tema';
// всё, что зависит от текущей темы, считается сразу, а сжатие картинок идёт потом
const make1=(w,st,nojpg)=>{const go=withS(st,()=>{D.accOver=mix(D.acc,D.onAcc,.1);D.accRip=mix(D.acc,D.onAcc,.2);const n=fname(),A=w=='and'||w=='all',P=w=='pc'||w=='all',I=w=='ios'||w=='all',a=A&&[andTxt(),wallOf(1080,1920,'m')],p=P&&[dskTxt(),wallOf(1920,1200,'d')],i=I&&[yml(iosObj()),nojpg||wlink(S.wl)?null:wallOf(1290,2796,'m')];
 return async()=>{const o=[];if(a)o.push([n+'.attheme',cat([enc(a[0]+'WPS\n'),await jpg(a[1]),enc('\nWPE\n')])]);if(p)o.push([n+'.tdesktop-theme',zip([['colors.tdesktop-theme',enc(p[0])],['background.jpg',await jpg(p[1])]])]);if(i){o.push([n+'.tgios-theme',enc(i[0])]);if(i[1])o.push([n+'_oboi.jpg',await jpg(i[1])])}return o}});return go()};
const makeL=async(w,l)=>{const o=[];for(const st of l)o.push(...await make1(w,st));return o};
const setOf=()=>mode=='one'?[S]:[0,1].map(i=>({...sd(i),name:title()+' '+LAB()[i]}));
const make=w=>makeL(w,setOf());
const inC=()=>!!(window.claude&&window.claude.use);let dlp=inC()?claude.use('downloads').catch(()=>null):null;
let busy=false;
const give=async(fn,data,sy)=>{if(inC()){const d=await Promise.race([dlp,new Promise(r=>setTimeout(()=>r(null),8000))]);if(!d)throw{code:'unavailable'};await d.save({filename:fn,data:new Blob([data])})}
 else{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'application/octet-stream'}));a.download=fn;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),9e3)}};
// iPhone: файлы сразу уходят в меню «Поделиться», оттуда в Telegram, без ZIP
const IOS=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1;
const shareF=fs=>{if(inC()||!IOS||!navigator.canShare)return null;const a=fs.map(([n,d])=>new File([d],n,{type:/png$/.test(n)?'image/png':/jpg$/.test(n)?'image/jpeg':/txt$/.test(n)?'text/plain':'application/octet-stream'}));return navigator.canShare({files:a})?a:null};
let wait=null;
const sendF=async(a,key)=>{try{await navigator.share({files:a});wait=null;return'Готово. Если отправил в «Избранное», открой там файл темы.'}catch(e){if(e.name=='AbortError'){wait=null;return'Отменено.'}if(e.name=='NotAllowedError'){wait={a,key};return'Файлы готовы. Нажми ту же кнопку ещё раз, чтобы отправить.'}throw e}};
const again=(el,key)=>{if(!wait||wait.key!=key)return false;run(el,()=>sendF(wait.a,key));return true};
const run=async(el,f)=>{if(busy)return;busy=true;el.textContent='Собираю...';try{el.textContent=await f()}catch(e){el.textContent=e&&e.code=='declined'?'Скачивание отменено.':e&&e.code=='rate_limited'?'Слишком часто. Подожди немного и нажми ещё раз.':'Здесь файл не сохранился. Открой сайт в браузере и попробуй снова.'}busy=false};
const vk=w=>w+JSON.stringify([S,alt,mode,pk,bs,pp,pf,$('cap').value]);
const down=w=>again($('msg'),vk(w))||run($('msg'),async()=>{const key=vk(w),fs=await make(w),sh=shareF(fs);if(sh)return sendF(sh,key);const n=fname(),one=!inC()&&fs.length==1;if(one){await give(...fs[0]);return'Готово: '+fs[0][0]}await give(n+(w=='all'?'':'_'+w)+'.zip',zip(fs));return'Готово. Распакуй ZIP и открой файл темы в Telegram.'});
const png=async()=>new Uint8Array(await(await new Promise(r=>poster().toBlob(r,'image/png'))).arrayBuffer());
$('ppng').onclick=()=>again($('pmsg'),vk('png'))||run($('pmsg'),async()=>{const key=vk('png'),d=await png(),sh=shareF([[fname()+'_post.png',d]]);if(sh)return sendF(sh,key);await give(fname()+'_post.png',d);return'Картинка готова.'});
$('pzip').onclick=()=>again($('pmsg'),vk('zip'))||run($('pmsg'),async()=>{const key=vk('zip'),k=pkOk(),fs=await makeL(pp,k=='bat'?duo().map((x,i)=>({...x,name:(i+1)+' '+x.name})):k=='pack'?packs():k=='duo'?setOf():[{...S,half:0}]);fs.push([fname()+'_post.png',await png()],['post.txt',enc($('cap').value)]);const sh=shareF(fs);if(sh)return sendF(sh,key);await give(fname()+'_post.zip',zip(fs));return'Готово: картинка, текст и файлы тем в одном ZIP.'});
$('pcopy').onclick=async()=>{try{await navigator.clipboard.writeText($('cap').value);$('pmsg').textContent='Текст скопирован.'}catch{$('cap').focus();$('cap').select();$('pmsg').textContent='Текст выделен, скопируй его.'}};
const DN={and:'Android',ios:'iPhone',pc:'ПК'};$('dl').innerHTML=`<button class="b big" data-w="${DEV}">скачать для ${DN[DEV]}</button><span class="dim" style="width:100%;padding-top:8px">Для другого устройства:</span>`+['and','ios','pc'].filter(k=>k!=DEV).map(k=>`<button class="b" data-w="${k}">${DN[k]}</button>`).join('')+'<button class="b" data-w="all">все сразу</button>';
$('dl').onclick=e=>{const b=e.target.closest('[data-w]');if(b)down(b.dataset.w)};
$('how').innerHTML='<h3>Как поставить</h3>'+[['Android','.attheme','Кинь файл себе в «Избранное», нажми на него и выбери «Применить». Обои уже внутри.'],['ПК','.tdesktop-theme','Кинь файл в чат в Telegram Desktop и открой его, появится кнопка применения. Обои уже внутри.'],['iOS','.tgios-theme','Кинь файл в «Избранное» и нажми на него. Обои ставятся отдельно картинкой или по ссылке, как это сделать, написано выше.']].sort((a,b)=>(b[0]=={and:'Android',ios:'iOS',pc:'ПК'}[DEV])-(a[0]=={and:'Android',ios:'iOS',pc:'ПК'}[DEV])).map(([a,b,c])=>`<h3>${a} <span class="dim">${b}</span></h3><p>${c}</p>`).join('');
// Хостинг может повесить свою плашку справа внизу. Она остаётся на месте, а вкладки поднимаются над ней.
const lift=()=>{const e=document.elementFromPoint(innerWidth-70,innerHeight-34),b=mob()&&!!e&&e!=document.documentElement&&e!=document.body&&!e.closest('main,header');for(const x of[$('tabs'),$('left').parentNode])x.classList.toggle('up',b)};
let ln=0;const lt=setInterval(()=>{lift();if(++ln>20)clearInterval(lt)},700);addEventListener('resize',lift);addEventListener('click',()=>setTimeout(lift,400));
// ---------- пачка тем и постинг в канал
let BK=Object.assign({ch:'',ct:'',u:[],at:0},ls.g('temodel-bk')||{});let bloud=false,bgap=900,BL=[],bed=null,bst='auto',bgoing=false,bstop=false,bsure=0,bcur=0;
const BP=Object.assign({pl:['and','ios'],tags:true,sil:true,jpg:false,ch:''},ls.g('temodel-bul')||{});if(!(BP.v>=4)){if(!(BP.v>=3))BP.sil=false;Object.assign(BP,{v:4,jpg:false,mode:'one',src:'end',full:false})}if(BP.wm==null)BP.wm=/^@/.test(BP.ch||'')?BP.ch:'';if(BP.et==null)Object.assign(BP,{end:false,et:'Нажми на файл для своего устройства и выбери «Применить».',eb:'Сделать свою тему',el:'https://reflowdev.github.io/Temodel/'});let btk=ls.g('temodel-bot')||'';
const BS=[['auto','авто'],['dark','тёмная'],['light','светлая'],['pop','сочная'],['alt','контраст'],['mono','моно']],TAG={and:'#android #андроид',ios:'#ios #айос',pc:'#pc #пк',src:'#sources #исходники'},slp=t=>new Promise(r=>setTimeout(r,t));
const nextN=()=>{const n=(ls.g('temodel-n')||0)+1;ls.s('temodel-n',n);return n};
const small=c=>{const k=Math.min(1,300/Math.max(c.width,c.height)),o=document.createElement('canvas');o.width=Math.max(1,Math.round(c.width*k));o.height=Math.max(1,Math.round(c.height*k));o.getContext('2d').drawImage(c,0,0,o.width,o.height);return o};
const bstyle=(b,m)=>{const t=themeP(IM[b.st.im].sw,m);Object.assign(b.st,t);b.m=m;b.done=0;b.ph=0};
// отпечаток картинки: ловит то же фото, даже если оно другого размера или сжато по-другому
const dhash=c=>{const v=document.createElement('canvas');v.width=36;v.height=32;const g=v.getContext('2d',{willReadFrequently:true});g.imageSmoothingQuality='high';g.drawImage(c,0,0,36,32);const d=g.getImageData(0,0,36,32).data,m=(x,y)=>{let t=0;for(let j=0;j<4;j++)for(let i=0;i<4;i++){const k=((y*4+j)*36+x*4+i)*4;t+=d[k]*.3+d[k+1]*.59+d[k+2]*.11}return t/16};let r='';for(let y=0;y<8;y++){let n=0;for(let x=0;x<8;x++)n=n*2+(m(x,y)>m(x+1,y)+.7?1:0);r+=n.toString(16).padStart(2,'0')}return r};
const hdiff=(a,b)=>{let n=0;for(let i=0;i<16;i++){let x=parseInt(a[i],16)^parseInt(b[i],16);while(x){n+=x&1;x>>=1}}return n};
const bseen=(h,me)=>{if(!h||/^(0|f)+$/.test(h))return'';if(BL.some(b=>b!=me&&b.h&&hdiff(b.h,h)<=5))return'похожее фото уже в пачке';if((ls.g('temodel-seen')||[]).some(x=>hdiff(x,h)<=5))return'похожее фото уже постил';return''};
const bmark=b=>{if(b.h)ls.s('temodel-seen',[...(ls.g('temodel-seen')||[]),b.h].slice(-4000))};
const bulAdd=async files=>{if(bgoing)return;const bad=[];let n=0;for(const f of files){$('binf').textContent='Собираю темы: '+(++n)+' из '+files.length;try{const id='b'+Date.now()+'_'+n,c=await loadI(f);const hs=dhash(c);addIm(id,small(c));c.width=c.height=0;const b={id,file:f,st:{pat:'photo',im:id,tf:T0(),bl:0,half:0,txt:''}};bstyle(b,bst);b.n=nextN();b.st.name='Тема '+b.n;b.h=hs;b.dup=bseen(hs,b);BL.push(b)}catch{bad.push(f.name)}await slp(0)}bul();if(bad.length)$('binf').textContent+=' Не открылись: '+bad.join(', ')};
const bthumb=(b,cv)=>asTg(()=>withS({...b.st,ch:''},()=>{const G=build(BP.pl.includes('and')?'and':BP.pl[0]=='ios'?'ios':'pc','chat'),w=184,cw=w/G.w;cv.width=w;cv.height=Math.round(G.h*R0*cw);drawG(cv.getContext('2d'),G,0,0,cw)}));
const bcount=n=>{const a=n%10,b=n%100;return n+' '+(a==1&&b!=11?'тема':a>1&&a<5&&(b<12||b>14)?'темы':'тем')};
const needBot=()=>{$('bset').open=true;setT('bot');$('bcm').textContent='Сначала подключи бота и канал. Это один раз.'};
const bul=()=>{$('bback').hidden=!(bed&&BL.includes(bed));if(!isCh(tab))return;$('bneed').textContent=btk&&BP.ch?'Канал: '+(BP.ct||BP.ch):'Чтобы постить сразу в канал, подключи бота во вкладке «бот».';$('bpl').innerHTML=[['and','Android'],['ios','iOS'],['pc','ПК']].map(([k,n])=>`<button class="b" data-v="${k}" aria-pressed="${BP.pl.includes(k)}">${n}</button>`).join('');btns('bst',BS,()=>bst,v=>{bst=v;bul()});
 for(const[i,k]of[['btags','tags'],['bsil','sil']])$(i).setAttribute('aria-pressed',!!BP[k]);$('bsf').hidden=$('bsh').hidden=BP.src=='no';btns('bsf',[['alb','альбомами'],['doc','файлами'],['zip','одним ZIP']],()=>BP.sf||'alb',v=>{if(!bgoing){BP.sf=v;BP.full=v!='alb';bsave();bul()}});$('bsh').textContent={alb:'Видно сразу в канале. Telegram пускает в одно сообщение максимум 10 фото, поэтому на 10+ тем альбомов будет несколько.',doc:'В полном качестве, тоже по 10 в сообщении.',zip:'Все исходники пачки одним сообщением, в полном качестве.'}[BP.sf||'alb'];btns('bsrc',[['end','в конце'],['start','в начале'],['no','не слать']],()=>BP.src,v=>{if(!bgoing){BP.src=v;bsave();bul()}});
 const left=BL.filter(b=>!b.done).length,lsr=BP.src!='no'?BL.filter(b=>!b.sr).length:0;if(!bgoing)$('binf').textContent=BL.length?'В пачке '+bcount(BL.length)+(left<BL.length?', осталось отправить: '+left:'')+'. Не закрывай сайт, пока не отправишь: пачка не сохраняется.':'Выбери сразу много фото, каждое станет отдельной темой. В посте будет вид темы и файлы с хештегами, а сами фото придут одним альбомом.';
 $('badd').textContent=bed&&BL.includes(bed)?'вернуть правку в пачку':'добавить тему из редактора';
 $('blist').innerHTML=!BL.length?'<p class="dim">Пока пусто.</p>':BL.map((b,i)=>`<div class="bi" data-i="${i}"><canvas></canvas><span class="dim" style="padding-top:8px">${i+1} из ${BL.length}${b.dup&&!b.done?'. <b>'+b.dup+'</b>':''}</span><div class="row">${b.done?'<span style="padding-top:12px">[ok] отправлена</span>':b.m?`<button class="b" data-a="s">${BS.find(x=>x[0]==b.m)[1]}</button>`:''}${b.done?'':'<button class="b" data-a="e">править</button>'}<button class="b" data-a="x" aria-label="Убрать тему">x</button></div></div>`).join('');
 $('blist').querySelectorAll('.bi').forEach((e,i)=>{const b=BL[i],k=JSON.stringify([b.st.p,b.st.a,b.st.tf,b.st.dim,b.st.pat,b.st.im,BP.pl]);if(b.ck!=k){b.cv=document.createElement('canvas');bthumb(b,b.cv);b.ck=k}e.firstChild.replaceWith(b.cv)});bkui();
 const net=!inC();$('btg').hidden=$('bset').hidden=!net;$('bcl').hidden=net;if(net){if(document.activeElement!=$('btok'))$('btok').value=btk;if(document.activeElement!=$('bch'))$('bch').value=BP.ch;$('bsum').textContent=btk&&BP.ch?'Подключено: '+(BP.ct||BP.ch):'Подключить канал';if(!btk)$('bset').open=true}
 if(!bgoing)$('bgo').textContent=bsure?'точно? '+(left?bcount(left):'исходники: '+lsr)+' в «'+(BP.ct||BP.ch)+'»':'запостить всё в канал';$('bstop').hidden=!bgoing};
const bdone=b=>{const e=$('blist').querySelector('.bi[data-i="'+BL.indexOf(b)+'"] .row');if(e&&tab=='bul')e.innerHTML='<span style="padding-top:12px">[ok] отправлена</span>';if(tab=='bul')bkui()};
const bsave=()=>{ls.s('temodel-bul',BP);if(btk)ido('readwrite',s=>s.put({btk,ch:BP.ch,ct:BP.ct},'tgconf'))};
// запасная копия в IndexedDB: если браузер почистил одно хранилище, подключение берётся из другого
(async()=>{const c=await ido('readonly',s=>s.get('tgconf'));if(c&&c.btk&&!btk){btk=c.btk;BP.ch=BP.ch||c.ch;BP.ct=BP.ct||c.ct;ls.s('temodel-bot',btk);bul()}else if(btk&&!c)bsave()})();
const bkeep=()=>{try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch{}};
const b64=u=>btoa(String.fromCharCode(...u)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),ub64=t=>Uint8Array.from(atob(t.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const bkey=async(pw,salt)=>crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:600000},await crypto.subtle.importKey('raw',enc(pw),'PBKDF2',false,['deriveKey']),{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
const hashC=()=>{const m=location.hash.match(/^#tg-([\w-]{40,})$/);return m&&m[1]};
const bmove=()=>{const h=!!hashC();$('bmvt').textContent=h?'Введи пароль, который придумал на другом устройстве.':'Придумай пароль и сделай ссылку. Сохрани её в «Избранное» и открой на другом телефоне или ПК. Без пароля она бесполезна.';$('bmk').textContent=h?'подключить':'сделать ссылку';if(h){$('bset').open=$('bmv').open=true}};

$('bf').onchange=e=>{const L=[...e.target.files];e.target.value='';if(L.length)bulAdd(L)};
$('bpl').onclick=e=>{const k=e.target.closest('[data-v]')?.dataset.v;if(!k||bgoing)return;const n=['and','ios','pc'].filter(x=>x==k?!BP.pl.includes(x):BP.pl.includes(x));if(n.length){BP.pl=n;bsure=0;bsave();bul()}};
for(const[i,k]of[['btags','tags'],['bsil','sil']])$(i).onclick=()=>{if(!bgoing){BP[k]=!BP[k];bsave();bul()}};
$('blist').onclick=e=>{const a=e.target.closest('[data-a]');if(!a||bgoing)return;const i=+a.closest('.bi').dataset.i,b=BL[i],k=a.dataset.a;bsure=0;if(k=='x'){BL.splice(i,1);bul()}else if(k=='s'){bstyle(b,BS[(BS.findIndex(x=>x[0]==b.m)+1)%BS.length][0]);bul()}else bedit(b)};
const bedit=async b=>{if(b.file&&!b.kid){$('binf').textContent='Открываю...';try{b.kid=await newIm(b.file)}catch{return}}if(mode!='one')setM('one');bed=b;S={...cp(b.st),ch:S.ch,tr:'',wl:b.st.wl||'',im:b.kid||b.st.im};sync();ed=r2h(S.p[cur]);push();setT('col')};
$('badd').onclick=()=>{if(bgoing)return;const st=cp(S);st.half=0;st.name=title();if(bed&&BL.includes(bed)){Object.assign(bed,{st:{...st,name:'Тема '+bed.n},m:null,src:bed.file||bed.src,file:null,done:0,ph:0});bed=null}else{const n=nextN();BL.push({id:'e'+Date.now(),n,file:null,st:{...st,name:'Тема '+n},m:null})};bul()};
$('bclr').onclick=()=>{if(bgoing)return;BL.forEach(b=>{if(b.file)delete IM[b.st.im]});BL=[];bed=null;bul()};
// большая картинка грузится только на время сборки одной темы, иначе телефон не вытянет
const bfull=async(b,fn)=>{const o=IM[b.st.im];let c=null;if(b.file){c=await loadI(b.file);IM[b.st.im]={c,sw:o.sw}}try{return await fn({...b.st,ch:S.ch||'',half:0})}finally{if(c){IM[b.st.im]=o;wc.clear();c.width=c.height=0}}};
// Картинка «как выглядит»: всегда обычный вид Telegram, без названий и подписей
const asTg=fn=>{const o=L;L={...L,s:'plain'};try{return fn()}finally{L=o}};
const look=st=>asTg(()=>{const pl=BP.pl,W=1280,g=40,hp=pl.filter(x=>x!='pc'),v=document.createElement('canvas'),pw=W-2*g,ph=pw*27*R0/84,w=(W-3*g)/2,h=w*PH()*R0/40;v.width=W;v.height=Math.round(g+(pl.includes('pc')?ph+g:0)+(hp.length?h+g:0));const c=v.getContext('2d');c.fillStyle=mix(st.p.bg,st.p.text,.06);c.fillRect(0,0,W,v.height);let y=g;if(pl.includes('pc')){dev(c,st,'pc','',g,y,pw);y+=ph+g}if(hp.length){const dv=hp.includes('ios')?'ios':'and';dev(c,st,dv,'chat',g,y,w);dev(c,st,dv,'list',g*2+w,y,w)}const wm=BP.wm||'';if(wm){const pt=(x,y,z,al)=>{c.save();c.globalAlpha=al;c.font=`700 ${z}px ${UF}`;c.textAlign='center';c.textBaseline='middle';c.lineWidth=z/7;c.strokeStyle='#000';c.fillStyle='#fff';c.lineJoin='round';c.globalAlpha=al*.45;c.strokeText(wm,x,y);c.globalAlpha=al;c.fillText(wm,x,y);c.restore()};const fit=(m,z)=>{c.font=`700 ${z}px ${UF}`;const t=c.measureText(wm).width;return t>m?z*m/t:z};if(hp.length)pt(g+w/2,y+h*.82,fit(w*.8,44),.8);if(pl.includes('pc'))pt(g+pw*.67,g+ph*.8,fit(pw*.5,44),.8)}return v});
const fitC=(c,m)=>{const k=Math.min(1,m/Math.max(c.width,c.height));if(k==1)return c;const o=document.createElement('canvas');o.width=Math.round(c.width*k);o.height=Math.round(c.height*k);const g=o.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(c,0,0,o.width,o.height);return o};
// миниатюра на самом файле, чтобы в куче было видно, где какая тема
const thumbOf=st=>asTg(()=>withS(st,()=>{const G=build(BP.pl[0]=='pc'?'pc':BP.pl[0],'chat'),k=Math.min(320/G.w,318/(G.h*R0)),v=document.createElement('canvas');v.width=Math.round(G.w*k);v.height=Math.round(G.h*R0*k);const c=v.getContext('2d');c.fillStyle=st.p.bg;c.fillRect(0,0,v.width,v.height);drawG(c,G,0,0,k);return v}));
const jblob=(c,q=.9)=>new Promise(r=>c.toBlob(r,'image/jpeg',q));
const bmake=b=>bfull(b,async st=>{const fs=[];for(const k of BP.pl)for(const x of await make1(k,st,1))fs.push([...x,k]);if(b.file&&BP.src=='end'&&!BP.full&&!b.sr)b.rb=await jblob(fitC(IM[st.im].c,2048));return{fs,pic:await jblob(look(st)),th:await jblob(thumbOf(st),.8)}});
const braw=async b=>{if(b.rb&&!BP.full){const r=b.rb;b.rb=null;return r}const f=b.file||b.src;if(f&&BP.full&&/^image\/(jpeg|png)$/.test(f.type)&&f.size<45e6)return f;let c;if(f)c=await loadI(f);else{c=withS(b.st,()=>img&&S.pat=='photo'?img:null);if(!c)c=withS(b.st,()=>wallOf(1080,1920,'m'))}const o=await jblob(BP.full?c:fitC(c,2048),BP.full?.95:.9);if(f)c.width=c.height=0;return o};
const TM={attheme:'application/x-tgtheme-android','tgios-theme':'application/x-tgtheme-ios','tdesktop-theme':'application/x-tgtheme-tdesktop',jpg:'image/jpeg'};
const tg=async(m,o,files=[])=>{for(let t=0;;t++){const d=files.length?new FormData:new URLSearchParams;for(const k in o)d.append(k,o[k]);for(const[k,b,n]of files)d.append(k,b,n);let r,j;try{r=await fetch('https://api.telegram.org/bot'+btk+'/'+m,{method:'POST',...(files.length||Object.keys(o).length?{body:d}:{}),cache:'no-store',referrerPolicy:'no-referrer'});j=await r.json()}catch{throw{net:1}}if(j.ok)return j.result;if(j.error_code==429&&t<20){bgap=Math.min(4000,Math.max(1200,bgap*1.8));const w=(j.parameters&&j.parameters.retry_after||20)+1;for(let i=w;i>0;i--){if(bstop)throw{stop:1};$(/^(copy|delete)Messages$/.test(m)?'bkm':'bbar').textContent='Telegram просит паузу: '+i+' с';await slp(1000)}continue}throw{code:j.error_code,d:j.description||''}}};
const raw=e=>e.code?' (ответ Telegram: '+e.code+' '+e.d+')':'';
const terr=e=>e.stop?'Остановлено.':e.net?'Нет связи с Telegram. Проверь интернет, выключи VPN или блокировщик и попробуй снова.':e.code==401||e.code==404?'Токен неверный или отозван. Скопируй его у @BotFather заново.'+raw(e):e.code==409?'Этот бот уже занят другой программой. Создай для сайта отдельного бота.'+raw(e):/chat not found/i.test(e.d)?'Канал не найден. Проверь @имя и что бот добавлен в админы этого канала.'+raw(e):e.code==403||/rights|member|admin/i.test(e.d)?'Бот не админ канала или у него выключена публикация сообщений.'+raw(e):e.code?'Telegram отказал.'+raw(e):'Ошибка на сайте: '+(e.message||e);
const TOK=/\d{5,}:[\w-]{30,}/;
const bconf=()=>{const m=$('btok').value.replace(/\s+/g,'').match(TOK);btk=m?m[0]:'';let c=$('bch').value.trim().replace(/^(https?:\/\/)?(www\.)?(t|telegram)\.me\//i,'').replace(/^(s|c)\//,'').replace(/[\/?].*$/,'');if(/^\+|^joinchat$/i.test(c))c='';if(c&&!/^-?\d+$/.test(c)&&c[0]!='@')c='@'+c;if(/^\d{9,}$/.test(c))c='-100'+c;BP.ch=c;if(btk)ls.s('temodel-bot',btk);bsave();return btk?'':$('btok').value.trim()?'Это не токен. Он выглядит так: 123456789:AAE... и приходит от @BotFather после /newbot.':'Вставь токен бота.'};
// Канал можно не вписывать: бот сам видит, куда его добавили за последние сутки
const bfind=async()=>{const u=await tg('getUpdates',{allowed_updates:JSON.stringify(['my_chat_member','channel_post']),limit:'100'}),M=new Map;for(const x of u){const c=(x.my_chat_member||x.channel_post||{}).chat;if(c&&c.type=='channel'){const m=x.my_chat_member;if(m&&!/administrator|creator/.test(m.new_chat_member.status))M.delete(c.id);else M.set(c.id,c)}}return[...M.values()]};
const bcheck=async(say=()=>{})=>{const e=bconf();if(e)throw{d:e,own:1};say('1 из 3. Проверяю токен...');const me=await tg('getMe',{}),nm='@'+me.username;$('btok').value=btk;
 if(!BP.ch){say('Токен верный, это '+nm+'. Ищу твой канал...');const L2=await bfind();if(!L2.length)throw{own:1,d:'Токен верный, это '+nm+'. Но канал не найден. Добавь '+nm+' в админы канала (если уже добавлен, удали и добавь снова) и нажми «проверить». Или впиши @имя канала.'};const c=L2[L2.length-1];BP.ch=c.username?'@'+c.username:String(c.id);$('bch').value=BP.ch;bsave()}
 say('2 из 3. Токен верный, это '+nm+'. Смотрю канал...');let c,m;try{c=await tg('getChat',{chat_id:BP.ch})}catch(x){if(x.code)throw{own:1,d:'Токен верный, это '+nm+'. А с каналом '+BP.ch+' не вышло. '+terr(x)};throw x}
 say('3 из 3. Проверяю права...');try{m=await tg('getChatMember',{chat_id:BP.ch,user_id:me.id})}catch(x){if(x.code)throw{own:1,d:'Канал «'+c.title+'» нашёл, но '+nm+' там не админ. Добавь его в админы.'+raw(x)};throw x}
 if(!(m.status=='creator'||m.status=='administrator'&&(c.type!='channel'||m.can_post_messages)))throw{own:1,d:'Канал «'+c.title+'» нашёл, но у '+nm+(m.status=='administrator'?' выключено право «Публикация сообщений».':' нет прав админа.')};BP.ct=c.title;if(!BP.wm&&!BP.wms&&c.username){BP.wm='@'+c.username}BP.wms=1;bsave();bkeep();bkui();return'Готово: '+nm+' может постить в «'+c.title+'».'};
$('bchk').onclick=async()=>{const m=$('bcm');m.textContent='Проверяю...';try{m.textContent=await bcheck(t=>{m.textContent=t})}catch(e){m.textContent=e.own?e.d:terr(e)}};
$('btok').onchange=$('bch').onchange=()=>{$('bcm').textContent=bconf();bsure=0};
$('bmk').onclick=async()=>{const m=$('bmm'),pw=$('bpw').value,h=hashC();if(pw.length<8){m.textContent='Пароль хотя бы из 8 символов.';return}if(!(window.crypto&&crypto.subtle)){m.textContent='Этот браузер так не умеет.';return}m.textContent='Секунду...';
 if(h){try{const u=ub64(h),d=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:u.slice(16,28)},await bkey(pw,u.slice(0,16)),u.slice(28))));if(!TOK.test(d.t))throw 0;btk=d.t;BP.ch=d.c;BP.ct=d.n;ls.s('temodel-bot',btk);bsave();bkeep();history.replaceState(null,'',location.pathname);$('bpw').value='';m.textContent='Подключено'+(d.n?': «'+d.n+'»':'')+'.';bmove();bul()}catch{m.textContent='Пароль не подошёл.'}return}
 if(!btk){m.textContent='Сначала подключи бота на этом устройстве.';return}const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12)),ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},await bkey(pw,salt),enc(JSON.stringify({t:btk,c:BP.ch,n:BP.ct}))));$('bln').hidden=false;$('bln').value=location.href.split('#')[0]+'#tg-'+b64(cat([salt,iv,ct]));$('bpw').value='';try{await navigator.clipboard.writeText($('bln').value);m.textContent='Ссылка скопирована.'}catch{$('bln').focus();$('bln').select();m.textContent='Скопируй ссылку выше.'}};
addEventListener('hashchange',()=>{if(hashC()){setT('bot');bmove()}else if(location.hash=='#kanal')setT('bul')});
$('bback').onclick=()=>{$('badd').onclick();setT('bul')};$('i1').onclick=()=>setT('img');$('i2').onclick=()=>setT('dl');
$('bfor').onclick=()=>{btk='';BP.ch='';BP.ct='';bsave();ido('readwrite',s=>s.delete('tgconf'));$('bch').value='';$('btok').value='';try{localStorage.removeItem('temodel-bot')}catch{}$('bcm').textContent='Токен удалён из этого браузера.'};
$('bstop').onclick=()=>{bstop=true;$('bbar').textContent='Останавливаю...'};
const bsend=async dst=>{if(bgoing)return;const bk=dst=='bk';const T=BL.filter(b=>!b.done||BP.src!='no'&&!b.sr),bar=$('bbar');if(!T.length){bar.textContent=BL.length?'Всё уже отправлено.':'Сначала закинь фото.';return}
 if(bk){if(!btk){bar.textContent='Сначала подключи бота.';needBot();return}if(!BK.ch){bar.textContent='Сначала подключи склад, это один раз.';$('bkset').open=true;setT('bk');$('bkm').textContent='Сначала подключи склад, это один раз.';return}bar.textContent='Проверяю склад...';try{await bkcheck(BK.ch)}catch(e){bar.textContent='Склад: '+(e.own?e.d:terr(e));return}}
 if(!bk&&!bsure){bar.textContent='Проверяю канал...';try{bar.textContent=await bcheck(t=>{bar.textContent=t})}catch(e){bar.textContent=e.own?e.d:terr(e);needBot();return}bsure=1;bul();setTimeout(()=>{if(!bgoing&&bsure){bsure=0;bul()}},9000);return}
 bsure=0;bgoing=true;bstop=false;bul();$('bgo').textContent='отправляю...';let lock=null;try{lock=await navigator.wakeLock.request('screen')}catch{}
 let err=null,what='',loud=!bk&&!BP.sil&&!bloud;const base=()=>{const o={chat_id:bk?BK.ch:BP.ch};if(loud){loud=false;bloud=true}else o.disable_notification='true';return o},bar2=t=>{bar.textContent=t+' Готово '+T.filter(b=>b.done).length+' из '+T.length+'.'};bgap=250;
 try{let last=0;const pace=async()=>{const d=last+bgap-Date.now();if(d>0)await slp(d);last=Date.now()},eta=()=>{const d=T.filter(b=>b.done).length-d0,l=T.filter(b=>!b.done).length;if(d<2||!l)return'';const s=(Date.now()-t0)/d*l/1000;return s<60?' Ещё меньше минуты.':' Ещё примерно '+Math.ceil(s/60)+' мин.'},t0=Date.now(),d0=T.filter(b=>b.done).length;
  const album=async(L2,type,caps)=>{await pace();const r=await album0(L2,type,caps);bgap=Math.max(250,bgap*.94);return r};
  const album0=async(L2,type,caps)=>{const one=L2.length==1,fk=type=='photo'?'photo':'document';const ids=r=>[].concat(r).map(x=>x&&x.message_id).filter(Boolean);if(one)return ids(await tg(type=='photo'?'sendPhoto':'sendDocument',{...base(),...(caps[0]?{caption:caps[0]}:{})},[[fk,L2[0].b,L2[0].nm],...(L2[0].th?[['thumbnail',L2[0].th,'t.jpg']]:[])]));
   return ids(await tg('sendMediaGroup',{...base(),media:JSON.stringify(L2.map((x,i)=>({type,media:'attach://f'+i,...(x.th?{thumbnail:'attach://t'+i}:{}),...(caps[i]?{caption:caps[i]}:{})})))},L2.flatMap((x,i)=>[['f'+i,x.b,x.nm],...(x.th?[['t'+i,x.th,'t.jpg']]:[])])))};
  // исходники: альбомами по 10, хештег один на альбом
  const sources=async()=>{for(;;){let L2=T.filter(b=>!b.sr);if(!L2.length)return;const zp=BP.sf=='zip';if(!zp)L2=L2.slice(0,L2.length==11?9:10);const P=[];let zs=0;for(const b of L2){if(bstop)throw{stop:1};bar2('Готовлю исходники...');const bl=await braw(b);if(zp&&zs&&zs+bl.size>46e6){L2=L2.slice(0,P.length);break}zs+=bl.size;P.push({b:bl,nm:'foto_'+b.n+(bl.type=='image/png'?'.png':'.jpg')});await slp(0)}if(zp){const fs=[];for(const x of P)fs.push([x.nm,new Uint8Array(await x.b.arrayBuffer())]);P.splice(0,P.length,{b:new Blob([zip(fs)],{type:'application/zip'}),nm:'Ishodniki_'+L2.length+'.zip'})}if(bstop)throw{stop:1};bar2('Отправляю исходники...');what='пачка исходников';const cp1=BP.tags?TAG.src:'',doc=BP.full;const I=await album(P,doc?'document':'photo',P.map((_,i)=>i==(doc?P.length-1:0)?cp1:''));L2.forEach(b=>b.sr=1);if(bk){BK.u.push({k:'s',n:0,i:I});bksave()}what=''}};
  if(BP.src=='start')await sources();
  // пока одна тема летит, следующая уже собирается
  const Q=T.filter(b=>!b.done);let nx=null;const prep=k=>Q[k]?(async()=>{await slp(0);try{return{r:await bmake(Q[k])}}catch(e){return{e}}})():null;
  try{for(let k=0;k<Q.length;k++){const b=Q[k];if(bstop)throw{stop:1};if(!nx)bar2('Собираю темы...');const o=await(nx||prep(k));nx=null;if(o.e)throw o.e;const r=o.r;if(bstop)throw{stop:1};nx=prep(k+1);
   bar2((bk?'Складываю в корзину.':'Отправляю в канал.')+eta());
   if(!b.ph){what='картинка';b.vi=await album([{b:r.pic,nm:'vid.jpg'}],'photo',[]);b.ph=1}
   what='пачка файлов';const F=r.fs.map(([nm,d,k2])=>({nm,th:r.th,b:new Blob([d],{type:TM[nm.split('.').pop()]||'application/octet-stream'}),c:BP.tags?TAG[k2]:''})),I2=await album(F,'document',F.map(x=>x.c));
   if(bk){BK.u.push({k:'t',n:1,i:[...(b.vi||[]),...I2]});bksave()}b.done=1;bmark(b);if(BP.src=='no')b.sr=1;what='';bdone(b)}}finally{if(nx)await nx}
  if(BP.src=='end')await sources();if(!bk)await bfinal();}catch(e){err=e;if(!e.stop&&!e.net&&!e.code)console.error(e)}
 bgoing=false;if(!err)bloud=false;try{lock&&lock.release()}catch{}bul();const ok=T.filter(b=>b.done).length;if(bk&&BL.some(b=>b.done&&b.sr)){BL.filter(b=>b.done&&b.sr&&b.file).forEach(b=>delete IM[b.st.im]);BL=BL.filter(b=>!(b.done&&b.sr));bul()}bar.textContent=!err?(bk?'Готово! В корзине теперь '+bcount(bkcnt())+'.':'Готово! В канале '+bcount(ok)+'.'):terr(err)+' Отправлено: '+ok+' из '+T.length+'.'+(err.net&&what?' Глянь в канале, дошла ли последняя '+what+', прежде чем продолжать.':ok<T.length?' Нажми ещё раз, чтобы продолжить с этого места.':'')};
$('bgo').onclick=()=>bsend('ch');$('bbk').onclick=()=>bsend('bk');
// старые записи «кучей» (сначала все картинки, потом все файлы) раскладываются по темам: картинка и её файлы
const bkfix=()=>{let ch=0;BK.u=BK.u.flatMap(x=>{const I=[...x.i].sort((a,b)=>a-b),f=I.length/x.n-1;if(x.k!='t'||x.n<2||f<1||f%1)return[x];ch=1;return Array.from({length:x.n},(_,t)=>({k:'t',n:1,i:[I[t],...I.slice(x.n+t*f,x.n+(t+1)*f)]}))});if(ch)bksave()};
// ================= корзина: темы лежат в закрытом канале, выкладка копирует их пачками по 100
const bksave=()=>{ls.s('temodel-bk',BK);ido('readwrite',s=>s.put(cp(BK),'tgbk'))},bkcnt=()=>BK.u.reduce((a,x)=>a+x.n,0);
(async()=>{const c=await ido('readonly',s=>s.get('tgbk'));if(c&&c.u&&c.u.length&&!BK.u.length&&!BK.ch){BK=c;ls.s('temodel-bk',BK);bul()}})();
const bkcheck=async ch=>{const me=await tg('getMe',{}),c=await tg('getChat',{chat_id:ch});if(BP.ch&&(String(c.id)==BP.ch||c.username&&'@'+c.username.toLowerCase()==BP.ch.toLowerCase()))throw{own:1,d:'это твой основной канал. Для склада нужен отдельный закрытый.'};const m=await tg('getChatMember',{chat_id:ch,user_id:me.id});if(m.status!='creator'&&!(m.status=='administrator'&&m.can_post_messages))throw{own:1,d:'бот там не админ или без права публикации.'};return c};
const bkpick=async c=>{const m=$('bkm');try{const x=await bkcheck(c.id);if(BK.u.length&&BK.ch!=String(c.id)){m.textContent='В корзине ещё есть темы из прошлого склада. Сначала выложи их.';return}BK.ch=String(c.id);BK.ct=x.title;bksave();$('bkl').innerHTML='';$('bkset').open=false;m.textContent='Склад подключён: «'+x.title+'».';bul()}catch(e){m.textContent='«'+c.title+'»: '+(e.own?e.d:terr(e))}};
$('bkf').onclick=async()=>{const m=$('bkm');if(!btk){m.textContent='Сначала подключи бота.';needBot();return}m.textContent='Ищу...';try{let main='';if(BP.ch)try{main=(await tg('getChat',{chat_id:BP.ch})).id}catch{}const L2=(await bfind()).filter(c=>c.id!=main);if(!L2.length){m.textContent='Не нашёл. Удали бота из админов склада, добавь снова и нажми ещё раз: он видит только свежие добавления.';return}if(L2.length==1)return bkpick(L2[0]);m.textContent='Какой из них склад?';$('bkl').innerHTML=L2.map((c,i)=>`<button class="b" data-i="${i}">${esc(c.title)}</button>`).join('');$('bkl').onclick=e=>{const b=e.target.closest('[data-i]');if(b)bkpick(L2[b.dataset.i])}}catch(e){m.textContent=terr(e)}};
const bfinal=async()=>{if(!BP.end||!(BP.et||'').trim())return;const u=(BP.el||'').trim(),ok=/^https?:\/\/\S+$/.test(u)&&(BP.eb||'').trim();await tg('sendMessage',{chat_id:BP.ch,text:BP.et.trim(),disable_notification:'true',...(ok?{reply_markup:JSON.stringify({inline_keyboard:[[{text:BP.eb.trim(),url:u}]]})}:{})})};
let bksure=0;
const bkrel=async()=>{if(bgoing)return;const m=$('bkm');bksure=0;BK.at=0;bksave();if(!BK.u.length)return;bgoing=true;bstop=false;bgap=900;bul();$('bkgo').textContent='выкладываю...';let lock=null;try{lock=await navigator.wakeLock.request('screen')}catch{}
 const all=bkcnt(),t0=Date.now();let err=null,sent=0,going=false;const say=()=>{m.textContent='Выкладываю: '+sent+' из '+all};say();
 try{bkfix();m.textContent='Проверяю канал...';await bcheck();let first=!BP.sil;BK.u.sort((a,b)=>(a.k==b.k?0:(a.k=='s')==(BP.src=='start')?-1:1)||Math.min(...a.i)-Math.min(...b.i));
  while(BK.u.length){if(bstop)throw{stop:1};let n=1,I=[...BK.u[0].i].sort((a,b)=>a-b);if(!first)while(n<BK.u.length&&BK.u[n].k==BK.u[0].k&&I.length+BK.u[n].i.length<=100&&Math.max(...I)<Math.min(...BK.u[n].i))I.push(...[...BK.u[n++].i].sort((a,b)=>a-b));
   going=true;await tg('copyMessages',{chat_id:BP.ch,from_chat_id:BK.ch,message_ids:JSON.stringify(I),...(first?{}:{disable_notification:'true'})});going=false;first=false;sent+=BK.u.splice(0,n).reduce((a,x)=>a+x.n,0);bksave();say();if(BK.u.length)await slp(bgap)}
  await bfinal()}catch(e){err=e}
 bgoing=false;try{lock&&lock.release()}catch{}bul();m.textContent=!err?'Готово! Вылетело: '+bcount(all)+' за '+Math.max(1,Math.round((Date.now()-t0)/1000))+' с.':(err.own?err.d:terr(err))+' Выложено '+sent+' из '+all+', остальное ждёт в корзине.'+(err.net&&going?' Глянь в канале, что вышло последним: этот кусок мог дойти.':'')};
$('bkgo').onclick=()=>{if(bgoing||!BK.u.length)return;if(!BP.ch||!btk){$('bkm').textContent='Сначала подключи канал.';needBot();return}if(!bksure){bksure=1;bkui();setTimeout(()=>{if(bksure){bksure=0;bkui()}},7000);return}bkrel()};
$('bktm').onclick=()=>{const m=$('bkm');if(BK.at){BK.at=0;bksave();m.textContent='Таймер выключен.';bkui();return}const t=new Date($('bkt').value).getTime();if(!BK.u.length)m.textContent='Корзина пустая.';else if(!(t>Date.now()))m.textContent='Выбери время, которое ещё не прошло.';else if(!BP.ch||!btk)m.textContent='Сначала подключи канал.';else{BK.at=t;bksave();m.textContent='';bkui()}};
let bkdt=0;const bkx0=()=>{clearTimeout(bkdt);bkdt=0;$('bkx').textContent='удалить всё из корзины'};
$('bkx').onclick=async()=>{const b=$('bkx'),m=$('bkm');if(bgoing||!BK.u.length)return;if(!bkdt){b.textContent='точно удалить '+bcount(bkcnt())+'?';bkdt=setTimeout(bkx0,6000);return}bkx0();if(!btk){m.textContent='Сначала подключи бота.';needBot();return}
 bgoing=true;BK.at=0;bksave();bklk(0);bul();let left=0,err=null;const all=bkcnt();
 try{while(BK.u.length){let n=0,I=[];while(n<BK.u.length&&I.length+BK.u[n].i.length<=100)I.push(...BK.u[n++].i);if(!n){I=BK.u[0].i.slice(0,100);n=1}m.textContent='Удаляю со склада...';try{await tg('deleteMessages',{chat_id:BK.ch,message_ids:JSON.stringify([...new Set(I)].sort((a,b)=>a-b))})}catch(e){if(e.code!=400)throw e;left+=I.length}BK.u.splice(0,n);bksave();bkui();if(BK.u.length)await slp(500)}}catch(e){err=e}
 bgoing=false;bul();m.textContent=err?terr(err)+' В корзине осталось: '+bcount(bkcnt())+'.':left?'Корзина пустая, но часть сообщений Telegram не дал удалить со склада. Удали их там сам.':'Готово, корзина пустая. Удалено: '+bcount(all)+'. Если на складе остались сообщения старше двух дней, убери их там сам.'};
const bkleft=t=>{t=Math.max(0,Math.round((t-Date.now())/1000));const h=Math.floor(t/3600),m=Math.floor(t%3600/60);return(h?h+' ч ':'')+(h||m?m+' мин ':'')+t%60+' с'};
const bkui=()=>{const n=bkcnt(),I=BK.u.reduce((a,x)=>a+x.i.length,0);$('bkn').textContent=n?'Накоплено: '+bcount(n)+(I>n?' ('+I+' сообщений)':''):'Пока пусто.';$('bksum').textContent=BK.ch?'Склад: '+(BK.ct||BK.ch):'Подключить склад';$('bkrel').hidden=!BK.u.length;$('bbk').textContent=n?'в корзину, там уже '+n:'в корзину, на потом';if(!bgoing)$('bkgo').textContent=bksure?'точно? '+bcount(n)+' в «'+(BP.ct||BP.ch)+'»':'выложить всю корзину';$('bktm').textContent=BK.at?'выключить таймер':'завести таймер';$('bkt').disabled=!!BK.at;if(!$('bkt').value){const d=new Date(BK.at||Date.now()+864e5);if(!BK.at)d.setHours(12,0,0,0);$('bkt').value=new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,16)}
 $('bend').setAttribute('aria-pressed',!!BP.end);$('bendw').hidden=!BP.end;for(const[i,k]of[['bet','et'],['beb','eb'],['bel','el'],['bwm','wm']])if(document.activeElement!=$(i))$(i).value=BP[k]||''};
let bklock=null;const bklk=async on=>{try{if(on&&!bklock){bklock=await navigator.wakeLock.request('screen');bklock.onrelease=()=>bklock=null}else if(!on&&bklock){await bklock.release();bklock=null}}catch{}};
setInterval(()=>{if(!BK.at||bgoing)return;const d=BK.at-Date.now();if(d<=0){const late=d<-12e4;if(late){BK.at=0;bksave();bklk(0);$('bkm').textContent='Время прошло, пока сайт был закрыт. Нажми «выложить всю корзину».';bkui()}else{bklk(0);bkrel()}return}if(document.visibilityState=='visible')bklk(1);$('bkm').textContent='Вылет через '+bkleft(BK.at)+'. Держи сайт открытым, экран сам не погаснет.'},1000);
$('bend').onclick=()=>{BP.end=!BP.end;bsave();bkui()};for(const[i,k]of[['bet','et'],['beb','eb'],['bel','el'],['bwm','wm']])$(i).oninput=e=>{BP[k]=e.target.value;bsave()};$('bwm').onchange=()=>{BP.wm=$('bwm').value.trim();bsave()};
// ================= опрос
const QP=[['Дальше','Что сделать дальше?','Темы с аниме\nТемы с тачками\nТемы с природой\nМинимализм\nНеон'],['Устройства','Для чего вам темы?','Android\niPhone\nПК\nНесколько сразу'],['Цвета','Какой цвет следующий?','Чёрный\nСиний\nФиолетовый\nКрасный\nЗелёный\nРозовый'],['Стиль','Какие темы больше нравятся?','Тёмные\nСветлые\nЯркие\nЧёрно-белые'],['Своё','','']];
let qsure=0,qmul=false;$('qp').innerHTML=QP.map((q,i)=>`<button class="b" data-i="${i}">${q[0]}</button>`).join('');$('qp').onclick=e=>{const b=e.target.closest('[data-i]');if(b){$('qq').value=QP[b.dataset.i][1];$('qo').value=QP[b.dataset.i][2];qs0();if(!$('qq').value)$('qq').focus()}};
const qs0=()=>{qsure=0;$('qgo').textContent='отправить опрос'};$('qm').onclick=()=>{qmul=!qmul;$('qm').setAttribute('aria-pressed',qmul)};$('qq').oninput=$('qo').oninput=qs0;
$('qgo').onclick=async()=>{const m=$('qs'),q=$('qq').value.trim(),o=$('qo').value.split('\n').map(x=>x.trim()).filter(Boolean);if(bgoing||qsure==2)return;if(!q){m.textContent='Напиши вопрос.';return}if(o.length<2||o.length>10){m.textContent='Нужно от 2 до 10 ответов.';return}if(o.some(x=>x.length>100)){m.textContent='Ответ длиннее 100 символов, сократи.';return}if(!btk||!BP.ch){m.textContent='Сначала подключи канал.';needBot();return}if(!qsure){qsure=1;$('qgo').textContent='точно? в «'+(BP.ct||BP.ch)+'»';setTimeout(()=>{if(qsure==1)qs0()},7000);return}qsure=2;m.textContent='Отправляю...';try{await tg('sendPoll',{chat_id:BP.ch,question:q,options:JSON.stringify(o.map(text=>({text}))),is_anonymous:'true',allows_multiple_answers:String(qmul)});m.textContent='Опрос в канале.'}catch(e){m.textContent=terr(e)}qs0()};
$('bzip').onclick=()=>run($('bbar'),async()=>{if(!BL.length)return'Сначала закинь фото.';const o=[];let i=0;for(const b of BL){$('bbar').textContent=`Собираю ${++i} из ${BL.length}`;await slp(30);const{fs,pic}=await bmake(b),raw=await braw(b),p=String(i).padStart(2,'0')+'_';for(const[n,d]of fs)o.push([p+n,d]);o.push([p+'1_vid.jpg',new Uint8Array(await pic.arrayBuffer())],[p+'2_foto.jpg',new Uint8Array(await raw.arrayBuffer())])}await give('temy_'+BL.length+'.zip',zip(o));return'Готово: '+bcount(BL.length)+' в архиве.'});
addEventListener('beforeunload',e=>{if(bgoing||BK.at)e.preventDefault()});
// ---------- рамки и запуск
document.querySelectorAll('.box').forEach(b=>{const v='|\n'.repeat(140);[['l',v],['r',v],['c','+'],['d','+'+'-'.repeat(160)],['k','+']].forEach(([c,t])=>{const e=document.createElement('span');e.className='e '+c;e.setAttribute('aria-hidden','true');e.textContent=t;b.append(e)})});
const start=d=>{bkfix();const l=ls.g('temodel-look');if(l&&(l.s=='plain'||l.s=='ascii'))L={s:l.s,c:SITE[l.c]?l.c:l.c=='theme'?'theme':'coffee'};if(!ls.g('temodel-dark')){ls.s('temodel-dark',1);if(L.c=='cream'||L.c=='white'){L.c='coffee';ls.s('temodel-look',L)}const o=ls.g('temodel-cur');if(o&&o.name=='Крем')ls.s('temodel-cur',{...S,ch:o.ch})};wear();presets();tabs();const a=d&&OK(d.S)?d.S:ls.g('temodel-cur');if(OK(a))S=a;const q=d&&d.S?d:ls.g('temodel-doc');if(q&&OK(q.alt)&&/^(dn|pair)$/.test(q.mode)){alt=q.alt;mode=q.mode;side=q.side?1:0}else S.half=0;const m=ls.g('temodel-mine');mine=Array.isArray(m)?m.filter(OK):[];if(d&&d.plat){plat=d.plat;scr=d.scr}ed=r2h(S.p[cur]);push();loadAll();const ro=new ResizeObserver(()=>{const w=innerWidth;if(w!=ow){ow=w;ui()}});let ow=innerWidth;ro.observe($('left'));Promise.all(['400 20px "JetBrains Mono"','700 20px "JetBrains Mono"','400 20px Onest','600 20px Onest','800 20px Onest'].map(w=>document.fonts.load(w,'Ая'))).then(ui).catch(()=>{})};
bmove();if(ls.g('temodel-area')=='ch'||location.hash=='#kanal')tab='bul';if(hashC())tab='bot';plat=DEV;
const hot=window.claude&&window.claude.hot;if(hot&&hot.snapshot)hot.snapshot(()=>({S,alt,mode,side,plat,scr}));
start(hot&&hot.data);
}

/* Hikmah illustration engine v3: original painted scenes generated in code (no stock images).
   Each package gets its own landscape: layered terrain with atmospheric depth, sky and light,
   topic landmarks, gold geometric detail and a fine paper grain. */
const TOPICS = {
  "Tafsir":                  {c1:"#0F7A5F", c2:"#E9C46A", ink:"#04261D", scene:"desert", tod:["night","dusk","dawn"], motifs:["lantern","crescent","book","arch"], islamic:true},
  "Character":               {c1:"#6D3FD0", c2:"#F2A65A", ink:"#1E0B45", scene:"peak", tod:["dusk","dawn","night"], motifs:["heart","seedling","mountain","sun"]},
  "Work & Leadership":       {c1:"#1F4FB8", c2:"#F4B860", ink:"#0B1A40", scene:"summit", tod:["dawn","dusk"], motifs:["compass","key","scales","road"]},
  "Family":                  {c1:"#B8325A", c2:"#F7B267", ink:"#3A0A1C", scene:"meadow", tod:["dusk","dawn"], motifs:["tree","people","heart","sun"]},
  "Heart":                   {c1:"#8E2C9E", c2:"#F5C7E8", ink:"#2A0730", scene:"lake", tod:["night","night","dusk"], motifs:["heart","crescent","eye","lantern"]},
  "Leading People":          {c1:"#C2501A", c2:"#FFD08A", ink:"#3A1205", scene:"summit", tod:["dawn","dusk"], motifs:["people","compass","mountain","flag"]},
  "Thinking & Decisions":    {c1:"#0E6E8C", c2:"#F6C87A", ink:"#04222E", scene:"coast", tod:["dusk","night"], motifs:["bulb","scales","eye","hourglass"]},
  "Strategy & Execution":    {c1:"#B5651D", c2:"#FCD98A", ink:"#2E1504", scene:"valley", tod:["dawn","dusk"], motifs:["target","road","compass","flag"]},
  "Influence & Negotiation": {c1:"#0B7A72", c2:"#F2C98A", ink:"#032622", scene:"river", tod:["dusk","dawn"], motifs:["chat","people","key","bridge"]},
  "The Good Life":           {c1:"#4E8A1E", c2:"#F9DC7A", ink:"#13260A", scene:"meadow", tod:["dawn","dusk"], motifs:["sun","tree","seedling","heart"]},
  "Habits & Productivity":   {c1:"#13679E", c2:"#BFE3F2", ink:"#05213A", scene:"terraces", tod:["dawn","dusk"], motifs:["loop","hourglass","target","seedling"]},
  "Mind & Meaning":          {c1:"#3B3BB5", c2:"#C8B6FF", ink:"#100F3A", scene:"peak", tod:["night","night","dusk"], motifs:["bulb","mountain","eye","sun"]},
  "Money & Wealth":          {c1:"#A86A12", c2:"#FFE08A", ink:"#2E1A03", scene:"oasis", tod:["dusk","dawn"], motifs:["coins","key","scales","seedling"]},
  "Communication & People":  {c1:"#B02A63", c2:"#FFC07A", ink:"#33081C", scene:"village", tod:["dusk","night"], motifs:["chat","people","bridge","heart"]},
  "Islamic Classics":        {c1:"#1B5E3A", c2:"#E8C37A", ink:"#061F12", scene:"oldcity", tod:["night","dusk"], motifs:["quill","book","lantern","arch"], islamic:true},
  "African Wisdom":          {c1:"#B4471A", c2:"#FFC46B", ink:"#2E0E03", scene:"savanna", tod:["dusk","dusk","dawn"], motifs:["baobab","drum","sun","people"]},
  "Asia & the Arab World":   {c1:"#8E1B2C", c2:"#F2C14E", ink:"#2A060C", scene:"mist", tod:["dawn","dusk"], motifs:["mountain","bridge","quill","compass"]},
  "Dreams & Deeds":          {c1:"#2E2A86", c2:"#F5A623", ink:"#0D0B30", scene:"clouds", tod:["night","dusk"], motifs:["cloud","road","hourglass","seedling"]},
  "Guarding the Tongue":     {c1:"#0F5257", c2:"#E9C46A", ink:"#03191B", scene:"stillsea", tod:["night","dusk"], motifs:["chat","key","scales","quill"]},
  "Progress Over Perfection":{c1:"#9A3412", c2:"#FCD34D", ink:"#2B0D04", scene:"trail", tod:["dawn","dusk"], motifs:["seedling","road","target","loop"]},
  "Joy Within Limits":       {c1:"#1D4ED8", c2:"#FDBA74", ink:"#0A1A4A", scene:"meadow", tod:["dawn","dusk"], motifs:["sun","drum","scales","heart"]},
  "Enterprise & Value":      {c1:"#0B5E48", c2:"#FBBF24", ink:"#022019", scene:"city", tod:["dusk","night"], motifs:["coins","compass","bridge","seedling"]},
  "Give & Take":             {c1:"#6A1FB0", c2:"#FDE68A", ink:"#1F0638", scene:"river", tod:["dusk","dawn"], motifs:["heart","loop","bridge","scales"]},
  "Risk & Opportunity":      {c1:"#0E5C8A", c2:"#F7B955", ink:"#041C2C", scene:"coast", tod:["dawn","dusk"], motifs:["compass","key","target","road"]},
  "When Ideas Go Unheard":   {c1:"#7A2E5A", c2:"#F4C27A", ink:"#240A1B", scene:"valley", tod:["dusk","night"], motifs:["bulb","seedling","chat","heart"]},
  "The Power of Silence":    {c1:"#24416B", c2:"#D9C8A0", ink:"#0A1424", scene:"lake", tod:["night","night","dawn"], motifs:["crescent","eye","lantern","mountain"]},
  "Mastering Your Phone":    {c1:"#1E4D6B", c2:"#9AD0C2", ink:"#071A26", scene:"stillsea", tod:["dawn","night"], motifs:["eye","hourglass","target","lantern"]},
  "Influence & Manipulation":{c1:"#6B1E43", c2:"#E8B04B", ink:"#1F0714", scene:"city", tod:["night","dusk"], motifs:["eye","chat","key","scales"]},
  "Breakthrough Stories":    {c1:"#0F6B5C", c2:"#FFC857", ink:"#032A23", scene:"summit", tod:["dawn","dawn","dusk"], motifs:["bulb","target","seedling","flag"]},
  "Power & Governance":      {c1:"#3A2A6B", c2:"#E9C46A", ink:"#120A2A", scene:"oldcity", tod:["dusk","night"], motifs:["scales","key","compass","arch"]}
};
const W = "#FFFFFF";
const MOTIFS = {
  cloud:`<path d="M24 56a13 13 0 0 1 5-25 20 20 0 0 1 38-5 15 15 0 0 1 9 30z" fill="${W}"/><path d="M22 92h16V80h16V68h16V56" stroke="${W}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>`,
  book:`<path d="M10 28c14-6 28-6 40 4v52c-12-10-26-10-40-4z" fill="${W}"/><path d="M90 28c-14-6-28-6-40 4v52c12-10 26-10 40-4z" fill="${W}" opacity=".85"/><path d="M50 32v52" stroke="rgba(0,0,0,.15)" stroke-width="2"/>`,
  lantern:`<path d="M44 8h12v8H44z" fill="${W}"/><path d="M50 2v6" stroke="${W}" stroke-width="3"/><path d="M34 22h32l6 14H28z" fill="${W}"/><rect x="32" y="36" width="36" height="38" rx="6" fill="${W}" opacity=".9"/><path d="M40 42h20v26H40z" fill="rgba(255,200,80,.85)"/><path d="M50 46c4 6 4 12 0 18-4-6-4-12 0-18z" fill="#fff6"/><path d="M28 74h44l-6 12H34z" fill="${W}"/>`,
  crescent:`<path d="M58 14a36 36 0 1 0 22 62A30 30 0 1 1 58 14z" fill="${W}"/><path d="M74 24l3 8 8 1-6 6 2 8-7-4-7 4 2-8-6-6 8-1z" fill="${W}"/>`,
  arch:`<path d="M18 90V48C18 28 34 14 50 8c16 6 32 20 32 40v42z" fill="${W}"/><path d="M32 90V54c0-12 8-22 18-26 10 4 18 14 18 26v36z" fill="rgba(0,0,0,.18)"/><circle cx="50" cy="20" r="3" fill="${W}"/>`,
  heart:`<path d="M50 86S12 62 12 36c0-12 10-22 22-22 7 0 13 4 16 9 3-5 9-9 16-9 12 0 22 10 22 22 0 26-38 50-38 50z" fill="${W}"/>`,
  seedling:`<path d="M50 90V46" stroke="${W}" stroke-width="5" stroke-linecap="round"/><path d="M50 52C50 30 34 20 16 22c0 18 14 30 34 30z" fill="${W}"/><path d="M50 44c0-18 14-28 32-26 0 16-12 26-32 26z" fill="${W}" opacity=".85"/><path d="M28 90h44" stroke="${W}" stroke-width="5" stroke-linecap="round"/>`,
  mountain:`<path d="M4 88l30-46 14 20 14-30 34 56z" fill="${W}"/><path d="M62 32l-7 15 7-4 7 5z" fill="rgba(0,0,0,.15)"/><circle cx="26" cy="24" r="9" fill="${W}" opacity=".9"/>`,
  sun:`<circle cx="50" cy="50" r="20" fill="${W}"/>${[...Array(12)].map((_,i)=>{const a=i*Math.PI/6,x1=50+Math.cos(a)*28,y1=50+Math.sin(a)*28,x2=50+Math.cos(a)*40,y2=50+Math.sin(a)*40;return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="${W}" stroke-width="5" stroke-linecap="round"/>`}).join("")}`,
  compass:`<circle cx="50" cy="50" r="38" fill="none" stroke="${W}" stroke-width="6"/><path d="M50 18l10 32-10 32-10-32z" fill="${W}"/><path d="M50 18l10 32H40z" fill="rgba(0,0,0,.18)"/><circle cx="50" cy="50" r="4" fill="${W}"/>`,
  key:`<circle cx="30" cy="40" r="18" fill="none" stroke="${W}" stroke-width="7"/><path d="M44 50l38 30M66 68l8-8M74 74l6-6" stroke="${W}" stroke-width="7" stroke-linecap="round"/>`,
  scales:`<path d="M50 12v72M30 88h40M18 28h64" stroke="${W}" stroke-width="5" stroke-linecap="round"/><path d="M18 28L8 54h20zM82 28L72 54h20z" fill="none" stroke="${W}" stroke-width="3"/><path d="M6 54a12 8 0 0 0 24 0zM70 54a12 8 0 0 0 24 0z" fill="${W}"/><circle cx="50" cy="12" r="5" fill="${W}"/>`,
  road:`<path d="M38 92L46 8h8l8 84z" fill="${W}"/><path d="M50 16v8M50 36v10M50 60v12" stroke="rgba(0,0,0,.25)" stroke-width="3"/><path d="M8 92c10-20 22-30 30-34M92 92c-10-20-22-30-30-34" stroke="${W}" stroke-width="3" opacity=".6"/>`,
  tree:`<path d="M46 92V58h8v34z" fill="${W}"/><circle cx="50" cy="38" r="26" fill="${W}"/><circle cx="30" cy="50" r="16" fill="${W}" opacity=".9"/><circle cx="70" cy="50" r="16" fill="${W}" opacity=".9"/>`,
  people:`<circle cx="30" cy="32" r="10" fill="${W}" opacity=".8"/><path d="M14 74c0-14 7-24 16-24s16 10 16 24z" fill="${W}" opacity=".8"/><circle cx="70" cy="32" r="10" fill="${W}" opacity=".8"/><path d="M54 74c0-14 7-24 16-24s16 10 16 24z" fill="${W}" opacity=".8"/><circle cx="50" cy="28" r="13" fill="${W}"/><path d="M30 86c0-18 9-30 20-30s20 12 20 30z" fill="${W}"/>`,
  eye:`<path d="M6 50C20 26 34 18 50 18s30 8 44 32C80 74 66 82 50 82S20 74 6 50z" fill="${W}"/><circle cx="50" cy="50" r="18" fill="rgba(0,0,0,.2)"/><circle cx="50" cy="50" r="9" fill="${W}"/>`,
  hourglass:`<path d="M24 8h52M24 92h52" stroke="${W}" stroke-width="6" stroke-linecap="round"/><path d="M30 12c0 22 16 28 16 38S30 66 30 88h40c0-22-16-28-16-38s16-16 16-38z" fill="${W}"/><path d="M38 84c4-10 8-14 12-16 4 2 8 6 12 16z" fill="rgba(0,0,0,.2)"/>`,
  flag:`<path d="M24 92V8" stroke="${W}" stroke-width="6" stroke-linecap="round"/><path d="M27 12c14-6 26 6 46 0v34c-20 6-32-6-46 0z" fill="${W}"/>`,
  bulb:`<path d="M50 8c-18 0-30 13-30 29 0 12 8 19 12 26 2 4 2 8 2 11h32c0-3 0-7 2-11 4-7 12-14 12-26C80 21 68 8 50 8z" fill="${W}"/><path d="M36 80h28M38 88h24" stroke="${W}" stroke-width="5" stroke-linecap="round"/><path d="M44 50l6 8 6-8" stroke="rgba(0,0,0,.2)" stroke-width="3" fill="none"/>`,
  target:`<circle cx="46" cy="54" r="36" fill="${W}"/><circle cx="46" cy="54" r="24" fill="rgba(0,0,0,.18)"/><circle cx="46" cy="54" r="13" fill="${W}"/><path d="M46 54L88 12" stroke="${W}" stroke-width="5" stroke-linecap="round"/><path d="M80 10l10 2-2 10z" fill="${W}"/>`,
  loop:`<path d="M30 50c0-12 8-20 20-20 18 0 18 40 36 40 10 0 14-8 14-20S96 30 86 30c-18 0-18 40-36 40-12 0-20-8-20-20z" fill="none" stroke="${W}" stroke-width="8" transform="translate(-14 0)"/>`,
  chat:`<path d="M10 16h52a8 8 0 0 1 8 8v26a8 8 0 0 1-8 8H32l-14 12V58h-8a8 8 0 0 1-8-8V24a8 8 0 0 1 8-8z" fill="${W}"/><path d="M48 46h34a8 8 0 0 1 8 8v20a8 8 0 0 1-8 8h-4v10L66 82H48a8 8 0 0 1-8-8V54a8 8 0 0 1 8-8z" fill="${W}" opacity=".75"/>`,
  bridge:`<path d="M4 64h92" stroke="${W}" stroke-width="6"/><path d="M8 64C20 30 80 30 92 64" fill="none" stroke="${W}" stroke-width="6"/><path d="M26 64V44M38 64V38M50 64V36M62 64V38M74 64V44" stroke="${W}" stroke-width="3"/><path d="M4 76c10-4 20 4 30 0s20 4 30 0 20 4 32 0" stroke="${W}" stroke-width="3" fill="none" opacity=".6"/>`,
  coins:`${[0,1,2,3].map(k=>`<ellipse cx="38" cy="${82-k*12}" rx="26" ry="9" fill="${W}"/><path d="M12 ${82-k*12}v-8a26 9 0 0 0 52 0v8" fill="${W}"/><ellipse cx="38" cy="${74-k*12}" rx="26" ry="9" fill="${W}" stroke="rgba(0,0,0,.18)" stroke-width="2"/>`).join("")}<circle cx="74" cy="58" r="20" fill="${W}" stroke="rgba(0,0,0,.18)" stroke-width="2"/><circle cx="74" cy="58" r="12" fill="none" stroke="rgba(0,0,0,.18)" stroke-width="2"/>`,
  quill:`<path d="M84 8C56 14 34 36 26 70l8 4C44 44 62 26 84 8z" fill="${W}"/><path d="M26 70l-6 18 14-14" stroke="${W}" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="12" y="76" width="30" height="16" rx="4" fill="${W}" opacity=".85"/>`,
  baobab:`<path d="M38 92c3-18 2-34-4-44h32c-6 10-7 26-4 44z" fill="${W}"/><path d="M36 50C24 44 18 34 20 24M42 48c-3-10-2-20 3-28M58 48c3-10 2-20-3-28M64 50c12-6 18-16 16-26" stroke="${W}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="20" cy="22" r="10" fill="${W}"/><circle cx="44" cy="16" r="11" fill="${W}"/><circle cx="58" cy="16" r="11" fill="${W}"/><circle cx="80" cy="22" r="10" fill="${W}"/><path d="M6 92h88" stroke="${W}" stroke-width="4" stroke-linecap="round" opacity=".7"/>`,
  drum:`<ellipse cx="50" cy="26" rx="30" ry="10" fill="${W}"/><path d="M20 26c0 22 10 30 18 36l-4 26h32l-4-26c8-6 18-14 18-36" fill="${W}" opacity=".85"/><path d="M24 32l52 20M76 32L24 52" stroke="rgba(0,0,0,.18)" stroke-width="2"/>`
};
let ART_N=0;
function hashStr(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function rng(seed){let a=seed||1;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function topicOf(cat){return TOPICS[cat]||TOPICS["Character"]}
const _hx=h=>{if(h.length===4)h="#"+h[1]+h[1]+h[2]+h[2]+h[3]+h[3];return [1,3,5].map(i=>parseInt(h.slice(i,i+2),16))};
function mix(a,b,t){const A=_hx(a),B=_hx(b);return "#"+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,"0")).join("")}
const f1=n=>(Math.round(n*10)/10).toString();
const GOLD=["#8A6420","#E9C77B","#B8862B","#F6E2A8"];
/* smooth ridge path through points, closed to the bottom */
function ridgePath(pts,H){let d=`M${f1(pts[0][0])} ${f1(pts[0][1])}`;for(let i=1;i<pts.length;i++){const p=pts[i-1],q=pts[i],mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2;d+=` Q${f1(p[0])} ${f1(p[1])} ${f1(mx)} ${f1(my)}`}const l=pts[pts.length-1];return d+` L${f1(l[0])} ${f1(l[1])} L${f1(l[0])} ${H} L${f1(pts[0][0])} ${H}Z`}
function facets(pts,lx,lite,dark){let o="";for(let i=1;i<pts.length-1;i++){const p=pts[i],a=pts[i-1],b=pts[i+1];if(p[1]<a[1]&&p[1]<b[1]){const v=lx<p[0]?a:b,w=lx<p[0]?b:a,m=[p[0]+(v[0]-p[0])*.18,p[1]+(v[1]-p[1])*.95];o+=`<path d="M${f1(p[0])} ${f1(p[1])} L${f1(v[0])} ${f1(v[1])} L${f1(m[0])} ${f1(m[1]+8)}Z" fill="${lite}" opacity=".28"/><path d="M${f1(p[0])} ${f1(p[1])} L${f1(w[0])} ${f1(w[1])} L${f1(p[0]+(w[0]-p[0])*.25)} ${f1(w[1]+6)}Z" fill="${dark}" opacity=".22"/>`}}return o}
function sharpPath(pts,H){return "M"+pts.map(p=>f1(p[0])+" "+f1(p[1])).join(" L")+` L${f1(pts[pts.length-1][0])} ${H} L${f1(pts[0][0])} ${H}Z`}
function ridgePts(r,W,y0,amp,n,peak){const pts=[];const ph=r()*6.28,ph2=r()*6.28;for(let i=0;i<=n;i++){const x=-20+(W+40)*i/n;let y=y0-amp*(.5+.32*Math.sin(i*1.3+ph)+.18*Math.sin(i*2.9+ph2))-amp*.25*(r()-.5);if(peak!=null){const d=Math.abs(x-peak.x)/peak.w;y-=peak.h*Math.max(0,1-d*d)}pts.push([x,y])}return pts}
function mountainPts(r,W,y0,amp,n){const pts=[[-20,y0-amp*.2]];let x=-20;while(x<W+20){x+=W/n*(.55+r()*.9);const up=pts.length%2===1;pts.push([x,y0-(up?amp*(.55+r()*.45):amp*(.1+r()*.3))])}return pts}
/* landmarks: silhouettes drawn in the colour of the layer they stand on */
const LM={
  mosque(x,b,s,c,lit){const dw=34*s,dh=30*s;let o=`<g fill="${c}">`;
    o+=`<rect x="${f1(x-dw*1.3)}" y="${f1(b-14*s)}" width="${f1(dw*2.6)}" height="${f1(14*s+2)}"/>`;
    o+=`<rect x="${f1(x-dw*.62)}" y="${f1(b-24*s)}" width="${f1(dw*1.24)}" height="${f1(12*s)}"/>`;
    o+=`<path d="M${f1(x-dw*.6)} ${f1(b-23*s)} C${f1(x-dw*.62)} ${f1(b-23*s-dh)} ${f1(x+dw*.62)} ${f1(b-23*s-dh)} ${f1(x+dw*.6)} ${f1(b-23*s)}Z"/>`;
    o+=`<path d="M${f1(x)} ${f1(b-23*s-dh*.78)} l${f1(1.2*s)} ${f1(-9*s)} l${f1(1.2*s)} ${f1(9*s)}z" transform="translate(${f1(-1.2*s)} 0)"/>`;
    for(const k of [-1,1]){const sx=x+k*dw*1.05;o+=`<path d="M${f1(sx-dw*.32)} ${f1(b-13*s)} C${f1(sx-dw*.33)} ${f1(b-13*s-dh*.5)} ${f1(sx+dw*.33)} ${f1(b-13*s-dh*.5)} ${f1(sx+dw*.32)} ${f1(b-13*s)}Z"/>`;
      const mx=x+k*dw*1.75,mh=78*s,mw=4.2*s;o+=`<rect x="${f1(mx-mw/2)}" y="${f1(b-mh)}" width="${f1(mw)}" height="${f1(mh)}"/><rect x="${f1(mx-mw*.9)}" y="${f1(b-mh*.72)}" width="${f1(mw*1.8)}" height="${f1(2.2*s)}"/><rect x="${f1(mx-mw*.8)}" y="${f1(b-mh*.94)}" width="${f1(mw*1.6)}" height="${f1(2*s)}"/><path d="M${f1(mx-mw*.6)} ${f1(b-mh)} L${f1(mx)} ${f1(b-mh-11*s)} L${f1(mx+mw*.6)} ${f1(b-mh)}Z"/>`}
    o+=`</g>`;if(lit){for(let i=-2;i<=2;i++){const wx=x+i*dw*.36;o+=`<path d="M${f1(wx-2.2*s)} ${f1(b-3*s)} v${f1(-6*s)} a${f1(2.2*s)} ${f1(2.4*s)} 0 0 1 ${f1(4.4*s)} 0 v${f1(6*s)}z" fill="#FFD98A" opacity=".85"/>`}}return o},
  palm(x,b,s,c,r){const lean=(r()-.5)*18*s,tx=x+lean,ty=b-46*s;let o=`<path d="M${f1(x-1.6*s)} ${f1(b)} Q${f1(x+lean*.2)} ${f1(b-24*s)} ${f1(tx-1*s)} ${f1(ty)} L${f1(tx+1*s)} ${f1(ty)} Q${f1(x+lean*.2+3*s)} ${f1(b-24*s)} ${f1(x+1.6*s)} ${f1(b)}Z" fill="${c}"/>`;
    for(let i=0;i<7;i++){const a=-Math.PI*(.05+.9*i/6),L=(18+r()*6)*s,ex=tx+Math.cos(a)*L,ey=ty+Math.sin(a)*L*.55+L*.35*Math.abs(Math.cos(a));o+=`<path d="M${f1(tx)} ${f1(ty)} Q${f1(tx+Math.cos(a)*L*.5)} ${f1(ty+Math.sin(a)*L*.7-4*s)} ${f1(ex)} ${f1(ey)}" stroke="${c}" stroke-width="${f1(3.4*s)}" fill="none" stroke-linecap="round"/>`}return o},
  tree(x,b,s,c,r){let o=`<rect x="${f1(x-1.8*s)}" y="${f1(b-20*s)}" width="${f1(3.6*s)}" height="${f1(20*s)}" fill="${c}"/>`;for(let i=0;i<6;i++){o+=`<circle cx="${f1(x+(r()-.5)*20*s)}" cy="${f1(b-24*s-r()*16*s)}" r="${f1((8+r()*6)*s)}" fill="${c}"/>`}return o},
  cypress(x,b,s,c){return `<path d="M${f1(x)} ${f1(b-56*s)} C${f1(x+9*s)} ${f1(b-36*s)} ${f1(x+8*s)} ${f1(b-8*s)} ${f1(x+1.5*s)} ${f1(b)} L${f1(x-1.5*s)} ${f1(b)} C${f1(x-8*s)} ${f1(b-8*s)} ${f1(x-9*s)} ${f1(b-36*s)} ${f1(x)} ${f1(b-56*s)}Z" fill="${c}"/>`},
  baobab(x,b,s,c,r){let o=`<path d="M${f1(x-9*s)} ${f1(b)} C${f1(x-7*s)} ${f1(b-20*s)} ${f1(x-8*s)} ${f1(b-34*s)} ${f1(x-5*s)} ${f1(b-44*s)} L${f1(x+5*s)} ${f1(b-44*s)} C${f1(x+8*s)} ${f1(b-34*s)} ${f1(x+7*s)} ${f1(b-20*s)} ${f1(x+9*s)} ${f1(b)}Z" fill="${c}"/>`;
    for(let i=0;i<6;i++){const a=-Math.PI*(.08+.84*i/5),L=(16+r()*10)*s,ex=x+Math.cos(a)*L*1.3,ey=b-44*s+Math.sin(a)*L*.8;o+=`<path d="M${f1(x)} ${f1(b-42*s)} Q${f1(x+Math.cos(a)*L*.4)} ${f1(b-48*s)} ${f1(ex)} ${f1(ey)}" stroke="${c}" stroke-width="${f1(3*s)}" fill="none" stroke-linecap="round"/><ellipse cx="${f1(ex)}" cy="${f1(ey-2*s)}" rx="${f1(7*s)}" ry="${f1(3.6*s)}" fill="${c}"/>`}return o},
  acacia(x,b,s,c,r){const h=(34+r()*10)*s;return `<path d="M${f1(x)} ${f1(b)} L${f1(x-1*s)} ${f1(b-h*.6)} L${f1(x-10*s)} ${f1(b-h)} M${f1(x-1*s)} ${f1(b-h*.6)} L${f1(x+9*s)} ${f1(b-h*.98)}" stroke="${c}" stroke-width="${f1(2.6*s)}" fill="none" stroke-linecap="round"/><path d="M${f1(x-30*s)} ${f1(b-h)} C${f1(x-20*s)} ${f1(b-h-9*s)} ${f1(x+20*s)} ${f1(b-h-10*s)} ${f1(x+32*s)} ${f1(b-h+1*s)} C${f1(x+12*s)} ${f1(b-h+3*s)} ${f1(x-12*s)} ${f1(b-h+3*s)} ${f1(x-30*s)} ${f1(b-h)}Z" fill="${c}"/>`},
  house(x,b,s,c,lit){return `<path d="M${f1(x-11*s)} ${f1(b)} V${f1(b-12*s)} L${f1(x)} ${f1(b-22*s)} L${f1(x+11*s)} ${f1(b-12*s)} V${f1(b)}Z" fill="${c}"/>`+(lit?`<rect x="${f1(x-3*s)}" y="${f1(b-10*s)}" width="${f1(6*s)}" height="${f1(5*s)}" rx="${f1(.8*s)}" fill="#FFD98A" opacity=".9"/>`:"")},
  dome(x,b,s,c,lit){return `<rect x="${f1(x-12*s)}" y="${f1(b-16*s)}" width="${f1(24*s)}" height="${f1(16*s)}" fill="${c}"/><path d="M${f1(x-11*s)} ${f1(b-15*s)} C${f1(x-11*s)} ${f1(b-30*s)} ${f1(x+11*s)} ${f1(b-30*s)} ${f1(x+11*s)} ${f1(b-15*s)}Z" fill="${c}"/>`+(lit?`<rect x="${f1(x-2.4*s)}" y="${f1(b-10*s)}" width="${f1(4.8*s)}" height="${f1(6*s)}" rx="${f1(2.4*s)}" fill="#FFD98A" opacity=".85"/>`:"")},
  lighthouse(x,b,s,c,lit,gold){let o=`<path d="M${f1(x-7*s)} ${f1(b)} L${f1(x-4.4*s)} ${f1(b-52*s)} L${f1(x+4.4*s)} ${f1(b-52*s)} L${f1(x+7*s)} ${f1(b)}Z" fill="${c}"/><rect x="${f1(x-5.6*s)}" y="${f1(b-60*s)}" width="${f1(11.2*s)}" height="${f1(8*s)}" fill="${c}"/><path d="M${f1(x-6*s)} ${f1(b-60*s)} L${f1(x)} ${f1(b-67*s)} L${f1(x+6*s)} ${f1(b-60*s)}Z" fill="${c}"/>`;
    if(lit)o+=`<path d="M${f1(x)} ${f1(b-56*s)} L${f1(x-150*s)} ${f1(b-80*s)} L${f1(x-150*s)} ${f1(b-36*s)}Z" fill="url(#${gold})" opacity=".22"/><circle cx="${f1(x)}" cy="${f1(b-56*s)}" r="${f1(3.6*s)}" fill="#FFF1C2"/>`;return o},
  city(x0,x1,b,c,r,s){let o="",x=x0;while(x<x1){const w=(8+r()*14)*s,h=(18+r()*58)*s*(1-Math.abs((x-(x0+x1)/2)/(x1-x0))*.9);o+=`<rect x="${f1(x)}" y="${f1(b-h)}" width="${f1(w+.6)}" height="${f1(h)}" fill="${c}"/>`;
      for(let yy=b-h+4*s;yy<b-4*s;yy+=6*s)for(let xx=x+2.5*s;xx<x+w-2*s;xx+=4.5*s)if(r()<.22)o+=`<rect x="${f1(xx)}" y="${f1(yy)}" width="${f1(1.6*s)}" height="${f1(2.2*s)}" fill="#FFD98A" opacity="${(.5+r()*.5).toFixed(2)}"/>`;
      if(r()<.18)o+=`<rect x="${f1(x+w/2-.6)}" y="${f1(b-h-10*s)}" width="1.2" height="${f1(10*s)}" fill="${c}"/>`;x+=w+r()*2*s}return o},
  tent(x,b,s,c,lit){return `<path d="M${f1(x-18*s)} ${f1(b)} L${f1(x-4*s)} ${f1(b-16*s)} Q${f1(x)} ${f1(b-19*s)} ${f1(x+4*s)} ${f1(b-16*s)} L${f1(x+18*s)} ${f1(b)}Z" fill="${c}"/>`+(lit?`<path d="M${f1(x-3.5*s)} ${f1(b)} L${f1(x)} ${f1(b-9*s)} L${f1(x+3.5*s)} ${f1(b)}Z" fill="#FFD98A" opacity=".85"/>`:"")},
    birds(r,W,y,n,c){let o="";for(let i=0;i<n;i++){const x=W*(.25+r()*.5),yy=y+(r()-.5)*30,s=.6+r()*.7;o+=`<path d="M${f1(x-6*s)} ${f1(yy-2*s)} Q${f1(x-3*s)} ${f1(yy-4*s)} ${f1(x)} ${f1(yy)} Q${f1(x+3*s)} ${f1(yy-4*s)} ${f1(x+6*s)} ${f1(yy-2*s)}" stroke="${c}" stroke-width="1.3" fill="none" stroke-linecap="round"/>`}return o},
  flag(x,b,s,c,gold){return `<path d="M${f1(x)} ${f1(b)} V${f1(b-20*s)}" stroke="${c}" stroke-width="${f1(1.4*s)}"/><path d="M${f1(x)} ${f1(b-20*s)} q${f1(5*s)} ${f1(-2*s)} ${f1(10*s)} ${f1(1*s)} v${f1(6*s)} q${f1(-5*s)} ${f1(-3*s)} ${f1(-10*s)} ${f1(-1*s)}z" fill="url(#${gold})"/>`},
  lantern(x,y,s,gold){return `<path d="M${f1(x)} ${f1(y-14*s)} v${f1(6*s)}" stroke="#2a2033" stroke-width="1"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(12*s)}" fill="#FFC861" opacity=".18"/><path d="M${f1(x-4*s)} ${f1(y-6*s)} h${f1(8*s)} l${f1(2*s)} ${f1(4*s)} v${f1(6*s)} l${f1(-2*s)} ${f1(4*s)} h${f1(-8*s)} l${f1(-2*s)} ${f1(-4*s)} v${f1(-6*s)}z" fill="url(#${gold})"/><rect x="${f1(x-2.4*s)}" y="${f1(y-3*s)}" width="${f1(4.8*s)}" height="${f1(6*s)}" fill="#FFF3C8" opacity=".9"/>`}
};
/* eight-point star lattice (khatam) used as a gold filigree */
function khatam(uid,col,sz){const h=sz/2,q=sz*.29;const star=`M${h} ${h-q*1.25} L${h+q*.42} ${h-q*.42} L${h+q*1.25} ${h} L${h+q*.42} ${h+q*.42} L${h} ${h+q*1.25} L${h-q*.42} ${h+q*.42} L${h-q*1.25} ${h} L${h-q*.42} ${h-q*.42}Z`;
  return `<pattern id="k${uid}" width="${sz}" height="${sz}" patternUnits="userSpaceOnUse"><path d="${star}" fill="none" stroke="${col}" stroke-width=".8"/><rect x="${f1(h-q*.75)}" y="${f1(h-q*.75)}" width="${f1(q*1.5)}" height="${f1(q*1.5)}" transform="rotate(45 ${h} ${h})" fill="none" stroke="${col}" stroke-width=".6"/><path d="M0 0L${f1(q*.5)} 0M0 0L0 ${f1(q*.5)}M${sz} ${sz}L${f1(sz-q*.5)} ${sz}M${sz} ${sz}L${sz} ${f1(sz-q*.5)}M${sz} 0L${f1(sz-q*.5)} 0M0 ${sz}L0 ${f1(sz-q*.5)}" stroke="${col}" stroke-width=".6"/></pattern>`}
/* cover(seed, cat, opts) -> SVG string. opts.motif adds a gold medallion, opts.ratio "wide"|"square"|"tall" */
function coverSVG(seed, cat, opts={}){
  const T=topicOf(cat), r=rng(hashStr(seed+"|"+cat)), ratio=opts.ratio||"wide";
  const W=ratio==="wide"?400:300, H=ratio==="tall"?400:300;
  const uid="a"+(++ART_N)+"_"+(hashStr(seed+cat+ratio)%1e6);
  const tods=T.tod||["dusk"], tod0=tods[Math.floor(r()*tods.length)], tod=opts.tod||tod0;
  const deep=mix(T.ink,"#05040A",.45);
  const pal=tod==="night"?{top:mix(T.ink,"#03030A",.55),mid:mix(T.c1,T.ink,.62),hor:mix(T.c1,T.c2,.28),glow:mix(T.c2,"#FFF6DC",.4),haze:mix(T.c1,T.ink,.35)}
    :tod==="dawn"?{top:mix(T.c1,T.ink,.45),mid:mix(T.c1,T.c2,.42),hor:mix(T.c2,"#FFF4DA",.5),glow:"#FFF3D1",haze:mix(T.c2,T.c1,.45)}
    :{top:mix(T.ink,"#070611",.25),mid:mix(T.c1,T.ink,.12),hor:mix(T.c2,"#FFE3B0",.3),glow:mix(T.c2,"#FFF2CF",.55),haze:mix(T.c1,T.c2,.45)};
  const hy=H*(ratio==="tall"?.5:.6);
  const G=`au${uid}`;
  let defs=`<linearGradient id="sky${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${pal.top}"/><stop offset="${(hy/H*.55).toFixed(2)}" stop-color="${pal.mid}"/><stop offset="${(hy/H).toFixed(2)}" stop-color="${pal.hor}"/><stop offset="1" stop-color="${pal.hor}"/></linearGradient>`
   +`<linearGradient id="${G}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${GOLD[0]}"/><stop offset=".35" stop-color="${GOLD[1]}"/><stop offset=".65" stop-color="${GOLD[2]}"/><stop offset="1" stop-color="${GOLD[3]}"/></linearGradient>`
   +`<radialGradient id="vg${uid}" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".42"/></radialGradient>`
   ;
  let body=`<rect width="${W}" height="${H}" fill="url(#sky${uid})"/>`;
  /* light source */
  const lx=W*(.22+r()*.56), ly=tod==="night"?H*(.12+r()*.18):hy-H*(.06+r()*.2);
  defs+=`<radialGradient id="gl${uid}"><stop offset="0" stop-color="${pal.glow}" stop-opacity="${tod==="night"?.35:.75}"/><stop offset=".35" stop-color="${pal.glow}" stop-opacity="${tod==="night"?.1:.28}"/><stop offset="1" stop-color="${pal.glow}" stop-opacity="0"/></radialGradient>`;
  if(tod!=="night")defs+=`<radialGradient id="hz${uid}" cx=".5" cy="1" r=".9"><stop offset="0" stop-color="${pal.glow}" stop-opacity=".55"/><stop offset="1" stop-color="${pal.glow}" stop-opacity="0"/></radialGradient>`;
  if(tod!=="night")body+=`<ellipse cx="${f1(lx)}" cy="${f1(hy)}" rx="${f1(W*.9)}" ry="${f1(H*.38)}" fill="url(#hz${uid})"/>`;
  /* stars */
  if(tod!=="dawn"){const n=tod==="night"?46:16;for(let i=0;i<n;i++){const x=r()*W,y=r()*hy*(tod==="night"?.85:.45);body+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${(.35+r()*.9).toFixed(2)}" fill="#FFF8E7" opacity="${(.35+r()*.6).toFixed(2)}"/>`}
    for(let i=0;i<(tod==="night"?3:1);i++){const x=r()*W,y=r()*hy*.5,s=(.5+r()*.6);body+=`<path transform="translate(${f1(x)} ${f1(y)}) scale(${s.toFixed(2)})" d="M0-7 L1.2-1.2 7 0 1.2 1.2 0 7-1.2 1.2-7 0-1.2-1.2Z" fill="#FFF6DA" opacity=".9"/>`}}
  body+=`<circle cx="${f1(lx)}" cy="${f1(ly)}" r="${f1(H*(tod==="night"?.38:.62))}" fill="url(#gl${uid})"/>`;
  const R=H*(tod==="night"?.055:.075);
  if(tod==="night"){defs+=`<mask id="mn${uid}"><circle cx="${f1(lx)}" cy="${f1(ly)}" r="${f1(R)}" fill="#fff"/><circle cx="${f1(lx+R*.42)}" cy="${f1(ly-R*.22)}" r="${f1(R*.86)}" fill="#000"/></mask>`;body+=`<circle cx="${f1(lx)}" cy="${f1(ly)}" r="${f1(R)}" fill="#FFF1C9" mask="url(#mn${uid})"/>`}
  else body+=`<circle cx="${f1(lx)}" cy="${f1(ly)}" r="${f1(R)}" fill="${mix(pal.glow,"#FFFFFF",.35)}" opacity=".96"/>`;
  /* filigree in the sky */
  const kOp=T.islamic?.22:.1;
  defs+=khatam(uid,GOLD[1],ratio==="wide"?34:30)+`<linearGradient id="kf${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="1"/><stop offset=".42" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="km${uid}"><rect width="${W}" height="${H}" fill="url(#kf${uid})"/></mask>`;
  body+=`<rect width="${W}" height="${H}" fill="url(#k${uid})" opacity="${kOp}" mask="url(#km${uid})"/>`;
  /* layered terrain with atmospheric depth */
  const layer=(i,n)=>mix(pal.haze,deep,Math.pow((i+1)/n,.9));
  const mist=(y,op)=>{const id=`ms${uid}_${Math.round(y)}`;defs+=`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${pal.hor}" stop-opacity="0"/><stop offset=".7" stop-color="${pal.hor}" stop-opacity="${op}"/><stop offset="1" stop-color="${pal.hor}" stop-opacity="0"/></linearGradient>`;return `<rect x="0" y="${f1(y-H*.1)}" width="${W}" height="${f1(H*.14)}" fill="url(#${id})"/>`};
  const fill=(d,c,lift)=>{const id=`lf${uid}_${ART_N++}`;defs+=`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix(c,pal.glow,lift||.12)}"/><stop offset=".5" stop-color="${c}"/></linearGradient>`;return `<path d="${d}" fill="url(#${id})"/>`};
  const water=(y)=>{const id=`wt${uid}`;defs+=`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix(pal.hor,pal.haze,.3)}"/><stop offset="1" stop-color="${deep}"/></linearGradient>`;let o=`<rect x="0" y="${f1(y)}" width="${W}" height="${f1(H-y)}" fill="url(#${id})"/>`;
    for(let i=0;i<22;i++){const t=i/22,yy=y+3+(H-y)*Math.pow(t,1.4)*.9,w=(W*.05+r()*W*.14)*(1-t*.5);o+=`<rect x="${f1(lx-w/2+(r()-.5)*W*.06*(1+t*3))}" y="${f1(yy)}" width="${f1(w)}" height="${(1+t*1.6).toFixed(1)}" rx="1" fill="${pal.glow}" opacity="${((1-t)*(tod==="night"?.5:.7)).toFixed(2)}"/>`}
    for(let i=0;i<14;i++){const yy=y+6+r()*(H-y),w=W*(.04+r()*.12);o+=`<rect x="${f1(r()*W)}" y="${f1(yy)}" width="${f1(w)}" height=".8" fill="#fff" opacity=".12"/>`}return o};
  const sc=T.scene||"peak", S=Math.min(W,H)/300;
  let land="";
  const far=(n,amp,yo)=>{for(let i=0;i<n;i++){const y=hy+(yo||0)+i*H*.035;land+=fill(ridgePath(ridgePts(r,W,y,amp*(1-i*.15),9),H),layer(i,n+2),.18);land+=mist(y+H*.02,.35-i*.08)}};
  const lmC=layer(3,4);
  switch(sc){
    case "desert":case "oasis":{far(1,H*.05);
      const dl=[hy+H*.02,hy+H*.1,hy+H*.22];dl.forEach((y,i)=>{const pts=[];const ph=r()*6;for(let k=0;k<=6;k++)pts.push([-20+(W+40)*k/6,y-H*(.03+.05*Math.sin(k*1.1+ph))]);land+=fill(ridgePath(pts,H),layer(i+1,4),.3)});
      if(sc==="desert"){const v=Math.floor(r()*3);
        if(v===0){const mx=W*(.3+r()*.4);land+=LM.mosque(mx,hy+H*.06,S*(ratio==="wide"?1.05:.9),layer(1,4),tod!=="dawn");if(r()<.6)land+=LM.palm(mx+W*(r()<.5?-.3:.3),hy+H*.14,S*.9,layer(2,4),r)}
        else if(v===1){const left=r()<.5,mx=W*(left?.22:.78);land+=LM.mosque(mx,hy+H*.03,S*.6,layer(1,4),true);for(let i=0;i<3;i++)land+=LM.palm(W*(left?.55+i*.13:.45-i*.13),hy+H*(.17+r()*.04),S*(1+r()*.5),layer(3,4),r);land+=LM.tent(W*(left?.4:.6),hy+H*.16,S*1.1,layer(3,4),true)}
        else{const cx=W*(.35+r()*.3);for(let i=0;i<4;i++)land+=LM.dome(cx+(i-1.5)*W*.09,hy+H*(.07+(i%2)*.02),S*(.8+r()*.5),layer(2,4),r()<.7);land+=LM.palm(cx-W*.26,hy+H*.15,S*1.2,layer(3,4),r)+LM.palm(cx+W*.27,hy+H*.16,S*1.05,layer(3,4),r)}}
      else{const wy=hy+H*.13;land+=`<ellipse cx="${f1(W*.5)}" cy="${f1(wy+H*.03)}" rx="${f1(W*.3)}" ry="${f1(H*.035)}" fill="${pal.glow}" opacity=".45"/>`;for(let i=0;i<4;i++)land+=LM.palm(W*(.25+i*.17+(r()-.5)*.06),wy+H*.03+r()*H*.02,S*(.8+r()*.5),layer(3,4),r);land+=LM.dome(W*(.15+r()*.1),wy+H*.02,S*.9,layer(3,4),true)}
      break}
    case "peak":case "summit":case "trail":{for(let i=0;i<3;i++){const y=hy+i*H*.06,mp=mountainPts(r,W,y,H*(.34-i*.07),4+i*2),c=layer(i,4);land+=fill(sharpPath(mp,H),c,.22)+facets(mp,lx,pal.glow,deep);land+=mist(y+H*.03,.3-i*.06)}
      if(sc==="summit"){land+=LM.flag(W*(.4+r()*.2),hy-H*.24,S*1.1,layer(0,4),G);land+=LM.birds(r,W,hy-H*.33,4,mix(deep,pal.top,.2))}
      if(sc==="trail"){let d=`M${f1(W*.5)} ${H}`;let x=W*.5,y=H;for(let k=0;k<6;k++){x=W*(.3+r()*.4);y-=H*.075;d+=` L${f1(x)} ${f1(y)}`}land+=`<path d="${d}" stroke="${pal.glow}" stroke-width="1.6" stroke-dasharray="3 4" fill="none" opacity=".7"/>`+LM.flag(x,y,S,layer(3,4),G)}
      if(sc==="peak")land+=LM.tree(W*(.2+r()*.6),hy+H*.22,S*1.5,layer(3,4),r);
      land+=fill(ridgePath(ridgePts(r,W,hy+H*.24,H*.04,8),H),layer(3,4),.08);break}
    case "meadow":{far(2,H*.06);const y=hy+H*.12;land+=fill(ridgePath(ridgePts(r,W,y,H*.07,7),H),layer(2,4),.25);
      const hx=W*(.25+r()*.5);land+=LM.house(hx,y-H*.02,S*1.6,lmC,true);for(let i=0;i<4;i++){const tx=W*(.08+r()*.84);if(Math.abs(tx-hx)>W*.08)land+=LM.tree(tx,y-H*.015+r()*H*.03,S*(1+r()*.6),lmC,r)}
      land+=fill(ridgePath(ridgePts(r,W,hy+H*.26,H*.05,8),H),layer(3,4),.1);land+=LM.birds(r,W,hy-H*.25,3,mix(deep,pal.top,.1));break}
    case "lake":case "stillsea":case "coast":{
      if(sc!=="stillsea")far(1,H*.07,-H*.01);const wy=hy+H*.04;land+=water(wy);
      if(sc==="lake"){land+=LM.cypress(W*.1,wy+H*.06,S*1.1,deep,r)+LM.cypress(W*.17,wy+H*.07,S*.8,deep,r);land+=fill(`M-5 ${f1(wy+H*.02)} C${f1(W*.12)} ${f1(wy+H*.01)} ${f1(W*.24)} ${f1(wy+H*.05)} ${f1(W*.34)} ${f1(wy+H*.1)} S${f1(W*.5)} ${f1(wy+H*.2)} ${f1(W*.62)} ${H} L-5 ${H}Z`,deep,.05)}
      if(sc==="coast"){const lx2=W*(lx>W/2?.2:.8);land+=fill(`M${f1(lx2-W*.25)} ${H} L${f1(lx2-W*.18)} ${f1(wy+H*.08)} Q${f1(lx2)} ${f1(wy+H*.02)} ${f1(lx2+W*.2)} ${f1(wy+H*.1)} L${f1(lx2+W*.28)} ${H}Z`,deep,.05);land+=LM.lighthouse(lx2,wy+H*.06,S*.95,deep,true,G)}
      if(sc==="stillsea"){land+=`<path d="M${f1(W*.1)} ${f1(wy+H*.22)} q${f1(W*.04)} ${f1(-H*.02)} ${f1(W*.08)} 0 z" fill="${deep}"/>`}
      break}
    case "valley":case "river":{far(2,H*.08);const y=hy+H*.1;
      const ld=fill(ridgePath(ridgePts(r,W,y,H*.05,7),H),layer(2,4),.2);land+=ld;
      if(sc==="valley"){const cx=W*(.4+r()*.2);land+=`<path d="M${f1(cx-W*.02)} ${f1(y+H*.02)} C${f1(cx+W*.18)} ${f1(y+H*.08)} ${f1(cx-W*.3)} ${f1(y+H*.18)} ${f1(W*.3)} ${H} L${f1(W*.62)} ${H} C${f1(cx-W*.05)} ${f1(y+H*.2)} ${f1(cx+W*.26)} ${f1(y+H*.09)} ${f1(cx+W*.02)} ${f1(y+H*.02)}Z" fill="${pal.glow}" opacity=".5"/>`;for(let i=0;i<5;i++)land+=LM.cypress(W*(.05+r()*.9),y+H*(.04+r()*.1),S*(.5+r()*.4),lmC,r)}
      else{const ry=y+H*.06;land+=`<path d="M0 ${f1(ry+H*.06)} C${f1(W*.3)} ${f1(ry)} ${f1(W*.6)} ${f1(ry+H*.14)} ${W} ${f1(ry+H*.04)} L${W} ${f1(ry+H*.1)} C${f1(W*.6)} ${f1(ry+H*.22)} ${f1(W*.3)} ${f1(ry+H*.08)} 0 ${f1(ry+H*.14)}Z" fill="${pal.glow}" opacity=".55"/>`;
        const bx=W*(.35+r()*.3),by=ry+H*.1;land+=`<path d="M${f1(bx-W*.2)} ${f1(by)} Q${f1(bx)} ${f1(by-H*.12)} ${f1(bx+W*.2)} ${f1(by)}" stroke="${lmC}" stroke-width="${f1(4.5*S)}" fill="none"/><path d="M${f1(bx-W*.22)} ${f1(by)} H${f1(bx+W*.22)}" stroke="${lmC}" stroke-width="${f1(3.4*S)}"/>${[...Array(7)].map((_,k)=>{const t=(k+1)/8,xx=bx-W*.2+W*.4*t,yy=by-H*.12*2*t*(1-t)*2*.5*2;return `<path d="M${f1(xx)} ${f1(by)} V${f1(by-(by-(by-H*.12*4*t*(1-t)*.5)))}" stroke="${lmC}" stroke-width="1"/>`}).join("")}`;
        land+=LM.tree(W*(.12+r()*.1),ry+H*.1,S*1.5,lmC,r)+LM.tree(W*(.8+r()*.1),ry+H*.12,S*1.7,lmC,r)}
      land+=fill(ridgePath(ridgePts(r,W,hy+H*.3,H*.05,8),H),layer(3,4),.08);break}
    case "terraces":{far(1,H*.1);for(let i=0;i<6;i++){const y=hy+H*.02+i*H*.055;const pts=ridgePts(r,W,y,H*.05,6);land+=fill(ridgePath(pts,H),layer(Math.min(3,i*.62),4),.45);land+=`<path d="${ridgePath(pts,H).split(" L")[0]}" stroke="${pal.glow}" stroke-width="1.1" fill="none" opacity="${(.7-i*.09).toFixed(2)}"/>`;if(i===1||i===3)for(let k=0;k<3;k++)land+=LM.cypress(W*(.1+r()*.8),y-H*.02,S*(.55+r()*.3),layer(Math.min(3,i*.62+.4),4),r)}
      land+=LM.house(W*(.6+r()*.25),hy+H*.06,S*1.1,layer(1,4),true);break}
    case "village":{far(1,H*.07);const y=hy+H*.1;land+=fill(ridgePath(ridgePts(r,W,y,H*.05,6),H),layer(2,4),.2);
      for(let i=0;i<6;i++){const x=W*(.1+i*.16+(r()-.5)*.05);land+=r()<.3?LM.dome(x,y+H*.02,S*1.15,lmC,true):LM.house(x,y+H*.025,S*(1.2+r()*.5),lmC,r()<.8)}
      const ly2=hy-H*.16;let d=`M-10 ${f1(ly2-H*.04)} Q${f1(W/2)} ${f1(ly2+H*.06)} ${W+10} ${f1(ly2-H*.04)}`;land+=`<path d="${d}" stroke="${mix(deep,"#000",.3)}" stroke-width=".8" fill="none" opacity=".7"/>`;for(let i=1;i<6;i++){const t=i/6,x=-10+(W+20)*t,yy=(1-t)*(1-t)*(ly2-H*.04)+2*(1-t)*t*(ly2+H*.06)+t*t*(ly2-H*.04);land+=LM.lantern(x,yy+H*.03,S*.7,G)}
      land+=fill(ridgePath(ridgePts(r,W,hy+H*.28,H*.04,8),H),layer(3,4),.08);break}
    case "oldcity":{far(1,H*.05);const y=hy+H*.1;
      land+=LM.mosque(W*(.3+r()*.4),y,S*(ratio==="wide"?1.1:.95),layer(1,4),true);for(let i=0;i<5;i++){const x=W*(.06+r()*.88);land+=r()<.5?LM.dome(x,y+H*.01,S*(.6+r()*.4),layer(2,4),r()<.7):LM.house(x,y+H*.01,S*.8,layer(2,4),r()<.7)}
      land+=`<rect x="0" y="${f1(y)}" width="${W}" height="${f1(H-y)}" fill="${layer(2,4)}"/>`;
      const ay=y+H*.16,aw=W/4;let arc=`M0 ${H} V${f1(ay-H*.14)} H${W} V${H}Z`;for(let k=0;k<4;k++){const ax=k*aw+aw/2,hw=aw*.34,top=ay-H*.11;arc+=` M${f1(ax-hw)} ${H} V${f1(ay)} C${f1(ax-hw)} ${f1(top+H*.03)} ${f1(ax-hw*.2)} ${f1(top+H*.01)} ${f1(ax)} ${f1(top)} C${f1(ax+hw*.2)} ${f1(top+H*.01)} ${f1(ax+hw)} ${f1(top+H*.03)} ${f1(ax+hw)} ${f1(ay)} V${H}Z`}
      land+=`<path d="${arc}" fill="${deep}" fill-rule="evenodd"/><rect x="0" y="${f1(ay-H*.145)}" width="${W}" height="1.2" fill="url(#${G})" opacity=".7"/>`;
      break}
    case "savanna":{far(1,H*.04);const y=hy+H*.08;land+=fill(ridgePath(ridgePts(r,W,y,H*.025,6),H),layer(2,4),.3);
      land+=LM.baobab(W*(.22+r()*.2),y+H*.03,S*1.45,lmC,r);land+=LM.acacia(W*(.66+r()*.2),y+H*.02,S*1.05,lmC,r);if(r()<.6)land+=LM.acacia(W*(.05+r()*.1),y+H*.025,S*.6,layer(2,4),r);
      land+=LM.birds(r,W,hy-H*.2,3,mix(deep,pal.top,.1));land+=fill(ridgePath(ridgePts(r,W,hy+H*.28,H*.03,8),H),layer(3,4),.08);break}
    case "mist":{for(let i=0;i<5;i++){const y=hy-H*.04+i*H*.075,mp=mountainPts(r,W,y,H*(.3-i*.04),3+i);land+=fill(sharpPath(mp,H),layer(i*.75,4),.15)+facets(mp,lx,pal.glow,deep);land+=mist(y+H*.05,.75-i*.1)}
      land+=LM.dome(W*(.65+r()*.2),hy+H*.12,S*.9,layer(2,4),true);
      land+=LM.cypress(W*(.12+r()*.1),hy+H*.33,S*.9,deep,r);land+=LM.birds(r,W,hy-H*.25,3,mix(deep,pal.top,.15));break}
    case "clouds":{for(let i=0;i<4;i++){const y=hy-H*.02+i*H*.085;let o="";for(let k=0;k<9;k++){const cx=-40+(W+80)*k/8+(i%2?W/16:0)+(r()-.5)*30,rx=W*(.09+r()*.09),ry=H*(.035+r()*.045);o+=`<ellipse cx="${f1(cx)}" cy="${f1(y-ry*.4)}" rx="${f1(rx)}" ry="${f1(ry)}"/>`}
        const cid=`cl${uid}_${i}`,cc=mix(pal.hor,deep,.1+i*.25);defs+=`<linearGradient id="${cid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix(cc,pal.glow,.45)}"/><stop offset=".22" stop-color="${cc}"/></linearGradient>`;land+=`<g fill="url(#${cid})">${o}<rect x="0" y="${f1(y-H*.005)}" width="${W}" height="${H}"/></g>`;land+=mist(y+H*.03,.3)}
      const sx=W*(.35+r()*.3);land+=`<path d="M${f1(sx)} ${H} L${f1(sx+W*.04)} ${f1(hy+H*.1)}" stroke="${pal.glow}" stroke-width="2" stroke-dasharray="2 5" opacity=".6"/>`;break}
    case "city":{far(1,H*.05);const y=hy+H*.08;land+=LM.city(W*.04,W*.96,y,layer(2,4),r,S);land+=water(y);
      land+=`<g opacity=".25" transform="translate(0 ${f1(2*y)}) scale(1 -1)">${LM.city(W*.04,W*.96,y,layer(2,4),rng(hashStr(seed+"c")),S)}</g>`;break}
  }
  body+=land;
  if(!opts.motif&&!opts.tod&&ratio!=="wide"&&r()<.24){const ow=W*.62,ox=(W-ow)/2,oy=H*.12,sp=H*.2;const d=`M0 0H${W}V${H}H0Z M${f1(ox)} ${H} V${f1(oy+sp)} C${f1(ox)} ${f1(oy+sp*.35)} ${f1(W/2-ow*.12)} ${f1(oy+sp*.12)} ${f1(W/2)} ${f1(oy)} C${f1(W/2+ow*.12)} ${f1(oy+sp*.12)} ${f1(ox+ow)} ${f1(oy+sp*.35)} ${f1(ox+ow)} ${f1(oy+sp)} V${H}Z`;
    body+=`<path d="${d}" fill="${mix(deep,"#000",.25)}" fill-rule="evenodd" opacity=".96"/><path d="${d.split("Z")[1]}" fill="none" stroke="url(#${G})" stroke-width="2.2"/><path d="${d.split("Z")[1]}" fill="none" stroke="url(#${G})" stroke-width=".7" opacity=".7" transform="translate(${f1(W/2)} ${H}) scale(1.06 1.04) translate(${f1(-W/2)} ${-H})"/>`;
    body+=`<rect width="${W}" height="${H}" fill="url(#k${uid})" opacity=".35" mask="url(#fm${uid})"/>`;defs+=`<mask id="fm${uid}"><path d="${d}" fill="#fff" fill-rule="evenodd"/></mask>`}
  /* medallion with gold emblem for collections and people */
  if(opts.motif&&MOTIFS[opts.motif]){const ms=Math.min(W,H)*(opts.small?.27:.34),cx=W/2,cy=H*(ratio==="tall"?.36:opts.small?.3:.42);
    body+=`<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(ms*.72)}" fill="${deep}" opacity=".55"/><circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(ms*.72)}" fill="none" stroke="url(#${G})" stroke-width="2"/><circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(ms*.64)}" fill="none" stroke="url(#${G})" stroke-width=".7" opacity=".8"/>`
      +`<g transform="translate(${f1(cx-ms*.42)} ${f1(cy-ms*.42)}) scale(${(ms*.84/100).toFixed(3)})">${MOTIFS[opts.motif].replace(/#FFFFFF/g,`url(#${G})`)}</g>`}
  if(opts.fit==="top"){defs+=`<linearGradient id="bf${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${deep}" stop-opacity="0"/><stop offset="1" stop-color="${deep}"/></linearGradient>`;body+=`<rect y="${f1(H*.78)}" width="${W}" height="${f1(H*.22+1)}" fill="url(#bf${uid})"/>`}
  body+=`<rect width="${W}" height="${H}" fill="url(#vg${uid})"/>`;
  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="${opts.fit==="top"?"xMidYMin meet":"xMidYMid slice"}" role="img" aria-hidden="true"><defs>${defs}</defs>${body}</svg>`;
}
/* Covers are drawn once into an image and cached: the page then scrolls simple pictures
   instead of thousands of live vector shapes, which phone graphics chips handle far better. */
const _CV=new Map();
function coverURL(seed,cat,opts={}){const k=seed+"|"+cat+"|"+(opts.ratio||"")+"|"+(opts.motif||"")+"|"+(opts.small?1:0)+"|"+(opts.tod||"")+"|"+(opts.fit||"");let u=_CV.get(k);if(!u){u="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(coverSVG(seed,cat,opts));_CV.set(k,u)}return u}
function cover(seed,cat,opts={}){return `<img class="cv${opts.fit==="top"?" top":""}" alt="" decoding="async" draggable="false" src="${coverURL(seed,cat,opts)}">`}
function topicIcon(cat,size=28){const T=topicOf(cat);return `<svg viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true">${(MOTIFS[T.motifs[0]]||"").replace(/#FFFFFF/g,"currentColor")}</svg>`}

function coverDeep(cat){const T=topicOf(cat);return mix(T.ink,"#05040A",.45)}

/* ---------- Hubert, la mascotte : un sanglier dessiné en SVG, avec ses humeurs et sa garde-robe ----------
   Dessin « à plat » façon appli de jeu : formes pleines sans contour, lumière venant d'en haut à gauche,
   ombres et reflets en aplats (pas de dégradés), mêmes noms de classes que l'ancienne version pour les animations.
   humeurs : idle (au repos), happy (bonne réponse), cheer (fête), sad (erreur), wow (combo), sleep (série en danger), wink (bonjour), run */
/* Hubert grandit avec toi : un dessin par rang (pelage, rayures du marcassin, défenses, crinière, museau gris du vieux solitaire) */
const HUBRK=[{fur:'#A86C40',furD:'#86522F',mane:'#6A4226',hi:'#C48A5C',tusk:0,mane_s:.45,stripes:1,sz:.84},
 {fur:'#B65E2A',furD:'#8F461E',mane:'#6E3416',hi:'#D07E48',tusk:.45,mane_s:.7,sz:.9},
 {fur:'#8C5333',furD:'#6A3B22',mane:'#4E2C18',hi:'#A9683F',tusk:.7,mane_s:.9,sz:.95},
 {fur:'#7B4A2E',furD:'#5C3520',mane:'#3D2416',hi:'#985F3B',tusk:1,mane_s:1.05,sz:1},
 {fur:'#6B4431',furD:'#4F3123',mane:'#30201A',hi:'#86583F',tusk:1.25,mane_s:1.2,sz:1},
 {fur:'#5B3E31',furD:'#432D24',mane:'#251812',hi:'#755242',tusk:1.5,mane_s:1.35,sz:1},
 {fur:'#4F3D35',furD:'#3B2D27',mane:'#8E857D',hi:'#6E5C52',tusk:1.8,mane_s:1.35,grey:1,brow:'#D3CCC4',sz:1}];
let HBN=0;
/* mélange de deux couleurs #rrggbb (t = part de b) */
const hbMix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-t)+parseInt(b.substr(i,2),16)*t).toString(16).padStart(2,'0')).join('');
const hbPal=RK=>({fur:RK.fur,furD:RK.furD,furS:hbMix(RK.furD,'#1a0d06',.25),mane:RK.mane,maneH:hbMix(RK.mane,RK.fur,.45),hi:RK.hi,
  muz:RK.grey?'#B9AEA4':hbMix(RK.fur,'#F3D7AC',.32),muzD:RK.grey?'#9E938A':hbMix(RK.fur,'#F3D7AC',.12),
  snout:'#F4B9A0',snoutD:'#E39878',snoutH:'#FBD3C1',nose:'#6E3324',ear:'#E9A08A',earD:'#C97B66',
  hoof:'#3A2318',hoofH:'#5A3828',tusk:'#FFF7EA',tuskD:'#E7D6BB',ink:'#2A1810',or:'#ff5f0f',orD:'#d94a06',orH:'#ff8a4a',
  blush:'#F08A7A',brow:RK.brow||RK.mane,eyeS:'#E9E3DC'});
/* sourcil plein, effilé vers l'extérieur : a = bout extérieur, b = bout intérieur, c = point de courbure, t = épaisseur côté intérieur */
const hbBrow=(ax,ay,bx,by,cx,cy,t,fill)=>`<path d="M${ax} ${ay} Q${cx} ${cy} ${bx} ${by-t/2} Q${bx+2} ${by} ${bx} ${by+t/2} Q${cx} ${cy+t*.95} ${ax} ${ay+1.6} Q${ax-1.4} ${ay+.8} ${ax} ${ay}Z" fill="${fill}"/>`;
/* touffe de poils en pointes, de x0 à x1, base y, hauteurs h[] */
const hbSpikes=(x0,x1,y,h,fill,fan=0)=>{const n=h.length,st=(x1-x0)/n;let d=`M${x0} ${y}`;
  h.forEach((hh,i)=>{const a=x0+i*st,b=a+st,m=(a+b)/2+fan*(i-(n-1)/2)/((n-1)/2||1)*hh*.35;d+=` Q${(a+st*.15).toFixed(1)} ${(y-hh*.55).toFixed(1)} ${m.toFixed(1)} ${(y-hh).toFixed(1)} Q${(b-st*.2).toFixed(1)} ${(y-hh*.45).toFixed(1)} ${b.toFixed(1)} ${y}`});
  return `<path d="${d} Z" fill="${fill}"/>`};
function boarSVG(m='idle',opt={}){
  const rk=Math.max(0,Math.min(6,opt.rk==null?2:opt.rk)),RK=HUBRK[rk],C=hbPal(RK),u='hb'+(++HBN).toString(36);
  const w=opt.wear||{head:'',eyes:'',neck:'bandana'},k=RK.tusk,ms=RK.mane_s;
  /* silhouette : grosse tête-corps en poire, joues larges */
  const BODY='M100 42 C139 42 163 64 170 94 C175 115 179 136 175 157 C169 184 140 199 100 199 C60 199 31 184 25 157 C21 136 25 115 30 94 C37 64 61 42 100 42Z';
  /* yeux */
  const eyeW=(x,y,rx,ry)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff"/><path d="M${x-rx} ${y+1} A${rx} ${ry} 0 0 0 ${x+rx} ${y+1} A${rx} ${ry*.62} 0 0 1 ${x-rx} ${y+1}Z" fill="${C.eyeS}"/>`;
  const pup=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${C.ink}"/><circle cx="${x+r*.38}" cy="${y-r*.42}" r="${r*.38}" fill="#fff"/><circle cx="${x-r*.42}" cy="${y+r*.4}" r="${r*.16}" fill="#fff" opacity=".85"/>`;
  const open=(px,py,r=8.6)=>`<g class="eyes">${eyeW(76,96,14.5,16.5)}${eyeW(124,96,14.5,16.5)}${pup(76+px,97+py,r)}${pup(124-px,97+py,r)}</g>`;
  /* yeux fermés de joie : croissants pleins */
  const shut=(up)=>`<g class="eyes" fill="${C.ink}">${up?'<path d="M62 101 Q76 82 90 101 Q76 92 62 101Z"/><path d="M110 101 Q124 82 138 101 Q124 92 110 101Z"/>':'<path d="M63 97 Q76 109 89 97 Q76 103 63 97Z"/><path d="M111 97 Q124 109 137 97 Q124 103 111 97Z"/>'}</g>`;
  const eyes=m==='happy'||m==='cheer'?shut(1)
    :m==='sleep'?shut(0)
    :m==='wow'?`<g class="eyes">${eyeW(76,94,16,19)}${eyeW(124,94,16,19)}${pup(76,95,6.4)}${pup(124,95,6.4)}</g>`
    :m==='wink'?`<g class="eyes">${eyeW(76,96,14.5,16.5)}${pup(79,98,8.6)}<path d="M110 101 Q124 84 138 101 Q124 93 110 101Z" fill="${C.ink}"/></g>`
    :m==='run'?`<g class="eyes">${eyeW(76,97,14.5,15.5)}${eyeW(124,97,14.5,15.5)}${pup(83,98,8)}${pup(131,98,8)}<path d="M60 86 Q76 80 92 90 L92 82 L60 82Z" fill="${C.fur}"/><path d="M108 90 Q124 80 140 86 L140 82 L108 82Z" fill="${C.fur}"/></g>`
    :m==='sad'?`<g class="eyes">${eyeW(76,97,14.5,16)}${eyeW(124,97,14.5,16)}${pup(77,103,8.2)}${pup(123,103,8.2)}<path d="M60 90 Q70 84 92 82 L92 78 L60 78Z" fill="${C.fur}"/><path d="M108 82 Q130 84 140 90 L140 78 L108 78Z" fill="${C.fur}"/><path d="M137 108 Q141 116 137 120 Q133 116 137 108Z" fill="#8FD3F4"/></g>`
    :open(2.5,2.5);
  const BR={idle:[[60,78,89,74,74,68]],sad:[[60,82,89,72,74,72]],wow:[[60,70,89,68,74,60]],happy:[[60,80,89,77,74,72]],cheer:[[60,78,89,74,74,67]],
    sleep:[[63,86,89,85,76,82]],wink:[[60,78,89,74,74,68],[140,82,111,79,126,76]],run:[[60,76,91,82,76,74]]}[m]||[[60,78,89,74,74,68]];
  const L=BR[0],R=BR[1]||[200-L[0],L[1],200-L[2],L[3],200-L[4],L[5]],bt=RK.grey?8.5:7.5;
  const brows=`<g class="brows">${hbBrow(L[0],L[1],L[2],L[3],L[4],L[5],bt,C.brow)}${hbBrow(R[0],R[1],R[2],R[3],R[4],R[5],bt,C.brow)}</g>`;
  /* bouche sous le groin */
  const mouth={idle:`<path d="M88 160 Q100 168 112 160 Q100 172 88 160Z" fill="${C.ink}"/>`,
    wink:`<path d="M85 158 Q100 170 115 158 Q100 175 85 158Z" fill="${C.ink}"/>`,
    happy:`<path d="M82 156 Q100 160 118 156 Q116 178 100 179 Q84 178 82 156Z" fill="${C.ink}"/><path d="M86 158 Q100 161 114 158 L113 162 Q100 165 87 162Z" fill="#fff"/><path d="M90 171 Q100 164 110 171 Q106 178 100 178 Q94 178 90 171Z" fill="#F0706A"/>`,
    cheer:`<path d="M79 155 Q100 160 121 155 Q118 182 100 183 Q82 182 79 155Z" fill="${C.ink}"/><path d="M84 157 Q100 161 116 157 L115 162 Q100 166 85 162Z" fill="#fff"/><path d="M89 173 Q100 165 111 173 Q107 181 100 181 Q93 181 89 173Z" fill="#F0706A"/>`,
    sad:`<path d="M88 168 Q100 158 112 168 Q100 163 88 168Z" fill="${C.ink}" stroke="${C.ink}" stroke-width="2.4" stroke-linejoin="round"/>`,
    wow:`<ellipse cx="100" cy="166" rx="7.5" ry="9" fill="${C.ink}"/><ellipse cx="100" cy="170" rx="4.5" ry="3.6" fill="#F0706A"/>`,
    sleep:`<path d="M93 162 Q100 167 107 162 Q100 169 93 162Z" fill="${C.ink}" stroke="${C.ink}" stroke-width="1.6" stroke-linejoin="round"/>`,
    run:`<path d="M88 157 Q104 156 118 160 Q114 175 102 175 Q91 174 88 157Z" fill="${C.ink}"/><path d="M91 158 Q104 158 115 161 L114 164 Q103 162 91 162Z" fill="#fff"/><path d="M95 169 Q103 164 111 169 Q108 174 102 174 Q97 174 95 169Z" fill="#F0706A"/>`}[m]||'';
  /* défenses : sortent des coins de la bouche et remontent, deux tons */
  const tuskL=s=>{const f=v=>v.toFixed(1),tx=70-8*s,ty=146-22*s;
    return `<path d="M81 152 Q72 154 69 147 Q${f(tx-7)} ${f(ty+16*s)} ${f(tx)} ${f(ty)} Q${f(tx+3)} ${f(ty+12*s)} 76 145 Q78 148 81 148Z" fill="${C.tusk}"/><path d="M81 152 Q72 154 69 147 Q${f(tx-7)} ${f(ty+16*s)} ${f(tx)} ${f(ty)} Q${f(tx-2)} ${f(ty+14*s)} 73 148 Q76 151 81 150Z" fill="${C.tuskD}"/>`};
  const tusks=k?`<g class="tusks">${tuskL(k)}<g transform="translate(200 0) scale(-1 1)">${tuskL(k)}</g></g>`:'';
  /* groin : disque avec dessus éclairé et narines en haricot */
  const snout=`<g class="snout"><ellipse cx="100" cy="131" rx="33" ry="23.5" fill="${C.snoutD}"/><ellipse cx="100" cy="128" rx="31" ry="20.5" fill="${C.snout}"/><ellipse cx="86" cy="119" rx="10" ry="4.2" fill="${C.snoutH}" transform="rotate(-12 86 119)"/>
    <ellipse cx="88" cy="130" rx="5.6" ry="8.6" fill="${C.nose}" transform="rotate(-14 88 130)"/><ellipse cx="112" cy="130" rx="5.6" ry="8.6" fill="${C.nose}" transform="rotate(14 112 130)"/><ellipse cx="86.6" cy="126" rx="1.6" ry="2.6" fill="#fff" opacity=".35" transform="rotate(-14 86.6 126)"/><ellipse cx="110.6" cy="126" rx="1.6" ry="2.6" fill="#fff" opacity=".35" transform="rotate(14 110.6 126)"/></g>`;
  const blush=m==='happy'||m==='cheer'||m==='wink'?`<ellipse cx="54" cy="124" rx="10" ry="6" fill="${C.blush}" opacity=".5"/><ellipse cx="146" cy="124" rx="10" ry="6" fill="${C.blush}" opacity=".5"/>`:'';
  /* oreilles : dehors plus foncé, pointe dans la couleur de la crinière, dedans rose */
  const ear=`<path d="M52 76 C44 60 36 42 36 24 C52 28 72 42 82 60Z" fill="${C.furD}"/><path d="M36 24 C40 30 44 34 48 36 C44 30 40 27 36 24Z" fill="${C.mane}"/><path d="M38 24 C42 32 46 34 50 38 C46 32 42 28 38 24Z" fill="${C.mane}"/>
    <path d="M53 68 C47 56 43 44 43 34 C54 38 66 48 72 60Z" fill="${C.ear}"/><path d="M53 68 C48 58 45 48 44 38 C50 48 57 58 66 62Z" fill="${C.earD}"/>`;
  const earT=m==='sad'?'rotate(-22 66 64)':m==='wow'?'rotate(6 66 64)':m==='sleep'?'rotate(-12 66 64)':'';
  const ears=`<g class="ears"><g class="earl"${earT?` transform="${earT}"`:''}><g class="ef">${ear}</g></g><g class="earr" transform="translate(200 0) scale(-1 1)${earT?' '+earT:''}"><g class="ef">${ear}</g></g></g>`;
  /* crinière sur le crâne : deux épaisseurs de poils raides */
  const mh=[9,14,18,21,24,21,17,13,9].map(h=>h*ms),mane=`<g class="mane">${hbSpikes(64,136,55,mh.map(h=>h*1.1),C.mane,1)}${hbSpikes(76,124,52,[12,16,19,16,12].map(h=>h*ms*.72),C.maneH,.8)}</g>`;
  /* pattes avant et sabots fendus */
  const hooves=(x)=>`<rect x="${x-13}" y="190" width="12" height="12" rx="4.5" fill="${C.hoof}"/><rect x="${x+1}" y="190" width="12" height="12" rx="4.5" fill="${C.hoof}"/><rect x="${x-11}" y="191.5" width="5" height="3" rx="1.5" fill="${C.hoofH}"/><rect x="${x+3}" y="191.5" width="5" height="3" rx="1.5" fill="${C.hoofH}"/>`;
  const feet=m==='run'?`<ellipse class="wheel" cx="100" cy="200" rx="50" ry="11" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-dasharray="16 14" opacity=".75"/><g class="feet"><rect x="61" y="166" width="25" height="38" rx="11" fill="${C.furD}"/><rect x="114" y="166" width="25" height="38" rx="11" fill="${C.furD}"/></g>`
    :`<g class="feet"><path d="M60 176 Q60 194 64 194 L88 194 Q92 194 92 176Z" fill="${C.furS}"/><path d="M108 176 Q108 194 112 194 L136 194 Q140 194 140 176Z" fill="${C.furS}"/>${hooves(76)}${hooves(124)}</g>`;
  /* rayures claires du marcassin, coupées au contour du corps */
  const stripes=RK.stripes?`<g clip-path="url(#${u}c)" fill="none" stroke="#F3D7AC" stroke-width="6" stroke-linecap="round" opacity=".9"><path d="M46 78 Q30 118 42 168"/><path d="M34 100 Q26 132 34 160"/><path d="M154 78 Q170 118 158 168"/><path d="M166 100 Q174 132 166 160"/><path d="M88 50 Q85 62 87 72"/><path d="M100 47 V72"/><path d="M112 50 Q115 62 113 72"/></g>`:'';
  /* bras levés pour la fête */
  const arm=`<path d="M40 146 C30 138 18 124 16 100 L30 98 C32 116 40 128 50 136Z" fill="${C.furD}"/><rect x="6" y="84" width="12" height="16" rx="5" fill="${C.hoof}"/><rect x="19" y="84" width="12" height="16" rx="5" fill="${C.hoof}"/><rect x="8" y="86" width="4" height="6" rx="2" fill="${C.hoofH}"/><rect x="21" y="86" width="4" height="6" rx="2" fill="${C.hoofH}"/>`;
  const arms=m==='cheer'?`<g class="arms">${arm}<g transform="translate(200 0) scale(-1 1)">${arm}</g></g>`:'';
  const zz=m==='sleep'?`<g class="zz" fill="${C.furD}" font-family="'Barlow Condensed',system-ui,sans-serif" font-weight="800"><text x="168" y="70" font-size="26">z</text><text x="184" y="48" font-size="18">z</text></g>`:'';
  /* garde-robe */
  const head={bonnet:`<g class="hat"><path d="M58 56 C58 26 90 8 120 10 C142 12 156 22 162 38 C150 32 140 36 138 56Z" fill="#D7262E"/><path d="M120 10 C142 12 156 22 162 38 C154 34 146 34 142 40 C140 26 132 16 120 10Z" fill="#B01C24"/><path d="M70 30 C80 18 96 13 110 13" stroke="#E8505A" stroke-width="5" stroke-linecap="round" fill="none" opacity=".8"/>
      <rect x="52" y="46" width="96" height="19" rx="9.5" fill="#F6F3EE"/><path d="M60 50 H140" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M58 60 H142" stroke="#DCD6CD" stroke-width="3" stroke-linecap="round"/><circle cx="163" cy="38" r="11" fill="#F6F3EE"/><circle cx="160" cy="35" r="4.5" fill="#fff"/></g>`,
    casquette:`<g class="hat"><path d="M60 58 C60 32 78 18 100 18 C122 18 140 32 140 58Z" fill="${C.or}"/><path d="M100 18 C122 18 140 32 140 58 L118 58 C120 38 112 24 100 18Z" fill="${C.orD}"/><path d="M100 18 V58" stroke="${C.orD}" stroke-width="3"/><path d="M74 32 C80 25 88 21 96 20" stroke="${C.orH}" stroke-width="4" stroke-linecap="round" fill="none"/><circle cx="100" cy="19" r="4.5" fill="${C.orD}"/><path d="M50 60 Q100 46 150 60 Q100 70 50 60Z" fill="${C.orD}"/><path d="M56 59 Q100 50 144 59" stroke="${C.orH}" stroke-width="2.5" fill="none" opacity=".7"/></g>`,
    couronne:`<g class="hat">${[[57,52,-38],[71,42,-22],[87,36,-8],[113,36,8],[129,42,22],[143,52,38]].map(([x,y,r],i)=>`<g transform="rotate(${r} ${x} ${y})"><path d="M${x} ${y-16} C${x+9} ${y-10} ${x+10} ${y+8} ${x} ${y+15} C${x-10} ${y+8} ${x-9} ${y-10} ${x} ${y-16}Z" fill="${i%2?'#5E8C31':'#77A33D'}"/><path d="M${x} ${y-12} V${y+12}" stroke="${i%2?'#4A7326':'#5E8C31'}" stroke-width="1.6"/></g>`).join('')}${[[86,44],[100,40],[114,44]].map(([x,y])=>`<ellipse cx="${x}" cy="${y+5}" rx="5.8" ry="7.2" fill="#C98F45"/><ellipse cx="${x-1.8}" cy="${y+3.6}" rx="1.6" ry="3" fill="#fff" opacity=".35"/><path d="M${x-7.4} ${y+.6} Q${x} ${y-7} ${x+7.4} ${y+.6} Q${x} ${y+2.6} ${x-7.4} ${y+.6}Z" fill="#6B4320"/>`).join('')}</g>`}[w.head]||'';
  const eyesAcc=w.eyes==='lunettes'?`<g class="glasses"><path d="M57 86 Q57 80 64 80 H88 Q95 80 95 88 Q95 112 76 112 Q57 112 57 86Z" fill="#1C1C1C"/><path d="M105 88 Q105 80 112 80 H136 Q143 80 143 86 Q143 112 124 112 Q105 112 105 88Z" fill="#1C1C1C"/><path d="M95 89 Q100 84 105 89" stroke="#1C1C1C" stroke-width="4" fill="none"/><path d="M64 86 L72 104 M70 85 L76 97 M112 86 L120 104 M118 85 L124 97" stroke="#fff" stroke-width="3" opacity=".28" stroke-linecap="round"/></g>`:'';
  const neck=w.neck==='noeud'?`<g class="bandana"><path d="M100 184 L74 168 Q70 184 74 200Z" fill="#C8283A"/><path d="M100 184 L126 168 Q130 184 126 200Z" fill="#C8283A"/><path d="M100 184 L126 168 Q128 176 127 182Z" fill="#A51F31"/><path d="M100 184 L74 168 Q72 176 73 182Z" fill="#A51F31"/><rect x="92" y="176" width="16" height="16" rx="6" fill="#9E1C2C"/><circle cx="83" cy="188" r="2" fill="#fff" opacity=".6"/><circle cx="117" cy="190" r="2" fill="#fff" opacity=".6"/><circle cx="80" cy="177" r="1.6" fill="#fff" opacity=".6"/></g>`
    :opt.bandana===false?'':`<g class="bandana"><path d="M40 168 Q100 190 160 168 L157 179 Q100 201 43 179Z" fill="${C.or}"/><path d="M43 172 Q100 193 157 172" stroke="${C.orH}" stroke-width="3" fill="none" opacity=".6"/><path d="M78 181 Q100 189 122 181 L102 202 Q100 204 98 202Z" fill="${C.or}"/><path d="M100 187 Q112 186 122 181 L102 202 Q101 203 100 203Z" fill="${C.orD}"/><path d="M76 181 Q100 189 124 181 L121 186 Q100 194 79 186Z" fill="${C.orD}" opacity=".5"/></g>`;
  const sh=opt.head?'':`<ellipse class="shadow" cx="100" cy="203" rx="${(56*RK.sz).toFixed(1)}" ry="6.5" fill="#000" opacity=".13"/>`;
  return `<svg class="boar b-${m}" viewBox="${opt.head?'2 6 196 196':'0 0 200 210'}" xmlns="http://www.w3.org/2000/svg"${opt.label?` role="img" aria-label="${opt.label}"`:' aria-hidden="true" focusable="false"'}>
  <defs><clipPath id="${u}c"><path d="${BODY}"/></clipPath></defs>${sh}
  <g transform="translate(100 203) scale(${RK.sz}) translate(-100 -203)"><g class="bod">
  ${feet}${ears}
  <g class="tufts"><path d="M31 112 C24 114 18 118 14 124 C21 123 26 124 30 126 C22 130 17 136 15 143 C21 140 27 140 31 141 C25 147 23 152 23 158 C28 154 32 152 36 152Z" fill="${C.furD}"/><g transform="translate(200 0) scale(-1 1)"><path d="M31 112 C24 114 18 118 14 124 C21 123 26 124 30 126 C22 130 17 136 15 143 C21 140 27 140 31 141 C25 147 23 152 23 158 C28 154 32 152 36 152Z" fill="${C.furD}"/></g></g>
  <path d="${BODY}" fill="${C.furD}"/>
  <g clip-path="url(#${u}c)"><ellipse cx="92" cy="112" rx="80" ry="84" fill="${C.fur}"/><path d="M40 160 Q100 214 160 160 L170 210 L30 210Z" fill="${C.furD}" opacity=".55"/>
   <path d="M44 92 C50 66 70 52 96 49" stroke="${C.hi}" stroke-width="10" stroke-linecap="round" fill="none" opacity=".75"/><circle cx="44" cy="104" r="4.5" fill="${C.hi}" opacity=".75"/><g fill="none" stroke="${C.furD}" stroke-width="3" stroke-linecap="round" opacity=".7"><path d="M150 96 q5 6 4 13"/><path d="M158 112 q4 6 3 12"/><path d="M42 128 q-3 7 -1 13"/><path d="M152 132 q3 6 1 12"/></g>
   <path d="M100 100 C124 100 142 116 142 142 C142 168 124 182 100 182 C76 182 58 168 58 142 C58 116 76 100 100 100Z" fill="${C.muz}"/><path d="M142 142 C142 168 124 182 100 182 C118 176 134 162 135 142Z" fill="${C.muzD}"/></g>
  ${stripes}${mane}${head}
  <g transform="translate(0,-8)">${blush}${brows}${eyes}${eyesAcc}${snout}${tusks}${mouth}</g>
  ${neck}${arms}</g></g>${zz}</svg>`}
/* Hubert de profil, tourné vers la droite (course de l'intro) : mêmes couleurs que de face selon le rang, même tenue */
function boarSide(opt={}){
  const rk=Math.max(0,Math.min(6,opt.rk==null?2:opt.rk)),RK=HUBRK[rk],C=hbPal(RK),u='hb'+(++HBN).toString(36),w=opt.wear||{head:'',eyes:'',neck:'bandana'};
  const k=RK.tusk,sz=RK.sz,ms=RK.mane_s;
  /* patte : cuisse épaisse qui s'affine, sabot fendu ; origine en haut pour pivoter au galop */
  const leg=(x,y,far,cls)=>`<g transform="translate(${x} ${y})"><g class="leg ${cls}"><path d="M-12 -8 C-14 6 -10 17 -7 27 L7 27 C10 17 13 6 12 -8Z" fill="${far?C.furS:C.furD}"/><path d="M-8 26 L-8 33 Q-8 38 -3 38 L-1 38 L-1 27Z M1 27 L1 38 L4 38 Q9 38 9 33 L9 26Z" fill="${C.hoof}"/><path d="M-6 28 h3 v3 h-3Z" fill="${C.hoofH}"/></g></g>`;
  const BODY='M42 116 C38 92 52 76 74 70 C98 63 124 56 146 58 C166 60 180 72 184 92 C188 112 182 136 166 148 C148 160 98 162 70 154 C52 149 44 134 42 116Z';
  const stripes=RK.stripes?`<g clip-path="url(#${u}b)" fill="none" stroke="#F3D7AC" stroke-width="6" stroke-linecap="round" opacity=".9"><path d="M52 94 Q100 76 150 80"/><path d="M46 114 Q100 98 158 102"/><path d="M50 134 Q100 122 160 126"/></g>`:'';
  /* crinière le long du dos, poils couchés vers l'arrière */
  const bh=[8,11,13,15,17,19,20,19,16].map(h=>h*ms);let bd='M66 74';
  bh.forEach((h,i)=>{const x0=66+i*11,x1=x0+11,lean=-h*.45;bd+=` Q${x0+2} ${(70-i*1.6-h*.5).toFixed(1)} ${(x0+5+lean).toFixed(1)} ${(72-i*1.6-h).toFixed(1)} Q${x1-1} ${(70-i*1.6-h*.35).toFixed(1)} ${x1} ${(72-(i+1)*1.6).toFixed(1)}`});
  bd+=' L166 66 L150 76 Q110 72 66 80Z';
  const tusk=k?`<path d="M196 130 Q${(198+10*k).toFixed(1)} ${(132-2*k).toFixed(1)} ${(200+11*k).toFixed(1)} ${(126-18*k).toFixed(1)} Q${(198+6*k).toFixed(1)} ${(126-6*k).toFixed(1)} 192 126Z" fill="${C.tusk}"/><path d="M196 130 Q${(198+10*k).toFixed(1)} ${(132-2*k).toFixed(1)} ${(200+11*k).toFixed(1)} ${(126-18*k).toFixed(1)} Q${(200+8*k).toFixed(1)} ${(130-6*k).toFixed(1)} 194 128.5Z" fill="${C.tuskD}"/>`:'';
  const head={bonnet:`<g><path d="M144 66 C140 42 124 28 104 30 C116 34 124 44 126 54 C132 60 138 64 144 66Z" fill="#D7262E"/><path d="M142 52 C158 42 182 44 194 58 L188 70 C176 62 158 60 146 66Z" fill="#D7262E"/><path d="M140 62 C158 50 180 52 194 64" stroke="#F6F3EE" stroke-width="11" stroke-linecap="round" fill="none"/><path d="M146 58 C160 52 176 53 188 60" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"/><circle cx="102" cy="30" r="8.5" fill="#F6F3EE"/><circle cx="100" cy="28" r="3.5" fill="#fff"/></g>`,
    casquette:`<g><path d="M150 66 C150 46 164 38 177 40 C190 42 197 52 195 66Z" fill="${C.or}"/><path d="M177 40 C190 42 197 52 195 66 L184 66 C186 54 183 45 177 40Z" fill="${C.orD}"/><path d="M191 61 Q210 58 218 67 Q204 70 191 67Z" fill="${C.orD}"/><circle cx="172" cy="41" r="3.2" fill="${C.orD}"/><path d="M158 50 C162 45 167 42 172 42" stroke="${C.orH}" stroke-width="3" stroke-linecap="round" fill="none"/></g>`,
    couronne:`<g>${[[150,62,-40],[160,52,-20],[172,48,0],[184,50,20],[194,58,40]].map(([x,y,r],i)=>`<g transform="rotate(${r} ${x} ${y})"><path d="M${x} ${y-13} C${x+7} ${y-8} ${x+8} ${y+6} ${x} ${y+12} C${x-8} ${y+6} ${x-7} ${y-8} ${x} ${y-13}Z" fill="${i%2?'#5E8C31':'#77A33D'}"/></g>`).join('')}<ellipse cx="172" cy="56" rx="4.8" ry="6" fill="#C98F45"/><path d="M166 52 Q172 45 178 52 Q172 54 166 52Z" fill="#6B4320"/></g>`}[w.head]||'';
  const glasses=w.eyes==='lunettes'?`<g><path d="M174 80 Q174 76 179 76 H198 Q202 76 202 82 Q202 100 188 100 Q174 100 174 84Z" fill="#1C1C1C"/><path d="M174 84 L158 80" stroke="#1C1C1C" stroke-width="4" stroke-linecap="round"/><path d="M180 81 L187 95" stroke="#fff" stroke-width="3" opacity=".3" stroke-linecap="round"/></g>`:'';
  const neck=w.neck==='noeud'?`<g><path d="M156 134 L140 123 Q137 134 140 146Z" fill="#C8283A"/><path d="M156 134 L172 123 Q175 134 172 146Z" fill="#C8283A"/><path d="M156 134 L172 123 Q174 128 173 132Z" fill="#A51F31"/><rect x="150" y="128" width="12" height="12" rx="4.5" fill="#9E1C2C"/></g>`
    :`<g><path d="M146 70 C138 92 138 120 148 142 L163 138 C155 116 155 92 161 72Z" fill="${C.or}"/><path d="M146 70 C140 90 140 112 145 128 L150 127 C146 110 146 90 152 71Z" fill="${C.orH}" opacity=".6"/><path d="M148 130 L182 136 L160 162Z" fill="${C.or}"/><path d="M148 130 L182 136 L171 143 L150 137Z" fill="${C.orD}" opacity=".6"/><path d="M162 140 L182 136 L160 162Z" fill="${C.orD}"/></g>`;
  return `<svg class="boar side" viewBox="0 0 240 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
  <defs><clipPath id="${u}b"><path d="${BODY}"/></clipPath><clipPath id="${u}h"><path d="M146 74 C164 56 196 62 206 90 L214 104 C218 116 214 128 204 133 L180 138 C160 138 146 126 143 106 C142 94 142 82 146 74Z"/></clipPath></defs>
  <ellipse class="shadow" cx="118" cy="194" rx="${(76*sz).toFixed(1)}" ry="6.5" fill="#000" opacity=".14"/>
  <g transform="translate(118 194) scale(${sz}) translate(-118 -194)"><g class="sbod">
  <g class="wheels"><ellipse class="wheel wb" cx="74" cy="180" rx="26" ry="12" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-dasharray="12 10" opacity=".7"/><ellipse class="wheel wf" cx="156" cy="180" rx="26" ry="12" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-dasharray="12 10" opacity=".7"/></g>
  ${leg(72,146,1,'bf')}${leg(152,146,1,'ff')}
  <g class="tail"><path d="M45 104 C34 102 28 94 31 86 C33 80 40 80 41 86 C42 90 37 92 35 89" stroke="${C.furD}" stroke-width="5.5" stroke-linecap="round" fill="none"/><path d="M33 87 C28 84 26 78 30 74 C31 80 36 82 38 84Z" fill="${C.mane}"/></g>
  <path d="${BODY}" fill="${C.furD}"/>
  <g clip-path="url(#${u}b)"><ellipse cx="108" cy="96" rx="82" ry="58" fill="${C.fur}"/><path d="M40 140 Q110 176 190 132 L190 170 L40 170Z" fill="${C.furS}" opacity=".45"/>
   <path d="M60 86 C80 72 108 64 140 62" stroke="${C.hi}" stroke-width="9" stroke-linecap="round" fill="none" opacity=".75"/>
   <g fill="none" stroke="${C.furD}" stroke-width="3" stroke-linecap="round" opacity=".6"><path d="M70 112 q6 4 12 3"/><path d="M96 124 q6 4 12 3"/><path d="M120 108 q6 4 12 3"/><path d="M60 132 q5 4 10 3"/></g></g>
  ${stripes}
  <path d="${bd}" fill="${C.mane}"/>
  <g transform="translate(168 108) scale(1.08) translate(-168 -108)"><g class="shead"><path class="ear" d="M154 72 C144 56 142 42 148 28 C160 40 168 54 170 70Z" fill="${C.furD}"/><path d="M148 28 C150 34 152 37 155 40 C152 35 150 31 148 28Z" fill="${C.mane}"/><path d="M156 66 C150 56 149 46 151 38 C158 47 163 56 165 66Z" fill="${C.ear}"/>
  <path d="M146 74 C164 56 196 62 206 90 L214 104 C218 116 214 128 204 133 L180 138 C160 138 146 126 143 106 C142 94 142 82 146 74Z" fill="${C.furD}"/>
  <g clip-path="url(#${u}h)"><ellipse cx="172" cy="94" rx="40" ry="34" fill="${C.fur}"/><path d="M182 104 C196 102 210 106 216 114 L216 140 L170 140 C172 120 176 108 182 104Z" fill="${C.muz}"/><path d="M150 128 Q180 146 214 128 L214 142 L150 142Z" fill="${C.furS}" opacity=".4"/>
   <path d="M156 74 C168 66 182 66 194 74" stroke="${C.hi}" stroke-width="7" stroke-linecap="round" fill="none" opacity=".7"/></g>
  <path d="M168 120 C162 118 158 112 160 106 C164 112 170 114 176 114Z" fill="${C.furD}" opacity=".7"/>
  <path d="M200 92 C206 92 212 96 214 100 L224 98 C228 98 230 104 230 112 C230 122 228 128 224 128 L212 126 C206 124 202 118 200 112Z" fill="${C.snout}"/>
  <path d="M212 126 C206 124 202 118 201 112 C206 118 214 121 224 120 C228 120 229 124 228 126 L224 128Z" fill="${C.snoutD}"/>
  <ellipse cx="226" cy="113" rx="4.6" ry="13" fill="${C.snoutD}"/><ellipse cx="226.6" cy="112" rx="2.2" ry="5.5" fill="${C.nose}"/><path d="M206 96 C210 95 216 97 219 99" stroke="${C.snoutH}" stroke-width="3" stroke-linecap="round" fill="none"/>
  <path d="M206 131 Q198 138 186 135 Q196 130 204 128Z" fill="${C.ink}"/>${tusk}
  <ellipse cx="183" cy="90" rx="10.5" ry="11.5" fill="#fff"/><path d="M172.5 91 A10.5 11.5 0 0 0 193.5 91 A10.5 7 0 0 1 172.5 91Z" fill="${C.eyeS}"/><circle cx="187" cy="91" r="5.8" fill="${C.ink}"/><circle cx="189" cy="88.6" r="2.2" fill="#fff"/><circle cx="185" cy="93.4" r=".9" fill="#fff" opacity=".85"/>
  ${hbBrow(170,80,194,78,182,72,RK.grey?6.5:6,C.brow)}${glasses}${head}</g></g>
  ${neck}${leg(88,148,0,'bn')}${leg(168,148,0,'fn')}
  </g></g></svg>`}
module.exports={boarSVG,boarSide,HUBRK,hbPal,hbMix,hbSpikes,hbBrow};

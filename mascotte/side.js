/* Hubert de profil, tourné vers la droite (course de l'intro) : mêmes couleurs que de face selon le rang, même tenue */
function boarSide(opt={}){
  const rk=Math.max(0,Math.min(6,opt.rk==null?2:opt.rk)),RK=HUBRK[rk],w=opt.wear||{head:'',eyes:'',neck:'bandana'};
  const C={fur:RK.fur,furD:RK.furD,mane:RK.mane,hi:RK.hi,snout:'#F2B59A',snoutD:'#E59A7C',nose:'#7B3A28',hoof:'#3E2517',tusk:'#FFF8EC',ink:'#2A1810',or:'#ff5f0f',orD:'#d94a06',brow:RK.brow||RK.mane};
  const k=RK.tusk,sz=RK.sz;
  const my=y=>(62-(62-y)*RK.mane_s).toFixed(1);
  const leg=(x,y,far,cls)=>`<g transform="translate(${x} ${y})"><g class="leg ${cls}"><rect x="-9" y="-4" width="18" height="40" rx="8" fill="${far?C.furD:C.fur}"/><rect x="-9" y="27" width="18" height="11" rx="4" fill="${C.hoof}"/></g></g>`;
  const stripes=RK.stripes?`<g fill="none" stroke="#F3D7AC" stroke-width="5.5" stroke-linecap="round" opacity=".85"><path d="M58 92 Q100 80 146 86"/><path d="M50 112 Q100 102 150 108"/><path d="M56 132 Q100 126 146 130"/></g>`:'';
  const grey=RK.grey?`<ellipse cx="200" cy="118" rx="24" ry="17" fill="#B7ADA4"/>`:'';
  const tusk=k?`<path d="M194 128 Q${194+14*k} ${128} ${196+12*k} ${128-20*k} Q${192+6*k} ${124-6*k} 188 122Z" fill="${C.tusk}"/>`:'';
  const head={bonnet:`<g><path d="M150 66 C146 40 128 26 108 30 C120 34 126 44 128 54 C134 60 142 66 150 66Z" fill="#D7262E"/><path d="M146 52 C160 44 182 46 192 58 L186 70 C176 62 160 60 150 66Z" fill="#D7262E"/><path d="M144 62 C160 52 180 54 192 64" stroke="#fff" stroke-width="10" stroke-linecap="round" fill="none"/><circle cx="106" cy="30" r="8" fill="#fff"/></g>`,
    casquette:`<g><path d="M154 64 C154 46 168 38 180 40 C192 42 198 52 196 64Z" fill="${C.or}"/><path d="M192 60 Q210 58 216 66 Q204 68 192 66Z" fill="${C.orD}"/><circle cx="174" cy="41" r="3" fill="${C.orD}"/></g>`,
    couronne:`<g>${[[152,62,-40],[162,52,-20],[174,48,0],[186,50,20],[196,58,40]].map(([x,y,r],i)=>`<ellipse cx="${x}" cy="${y}" rx="7" ry="12" transform="rotate(${r} ${x} ${y})" fill="${i%2?'#5E8C31':'#77A33D'}"/>`).join('')}<ellipse cx="174" cy="56" rx="4.5" ry="6" fill="#C98F45"/><path d="M168 52 Q174 46 180 52Z" fill="#6B4320"/></g>`}[w.head]||'';
  const glasses=w.eyes==='lunettes'?`<g><rect x="172" y="78" width="28" height="22" rx="9" fill="#1C1C1C"/><path d="M172 86 L156 82" stroke="#1C1C1C" stroke-width="4"/><path d="M178 82 L186 96" stroke="#fff" stroke-width="3" opacity=".35" stroke-linecap="round"/></g>`:'';
  const neck=w.neck==='noeud'?`<g><path d="M156 132 L140 122 L140 144Z" fill="#C8283A"/><path d="M156 132 L172 122 L172 144Z" fill="#C8283A"/><rect x="150" y="126" width="12" height="12" rx="4" fill="#9E1C2C"/></g>`
    :`<g><path d="M148 70 C140 92 140 118 150 140 L164 136 C156 116 156 92 162 72Z" fill="${C.or}"/><path d="M150 128 L180 134 L160 158Z" fill="${C.or}"/><path d="M150 128 L180 134 L172 140 L152 136Z" fill="${C.orD}" opacity=".55"/></g>`;
  return `<svg class="boar side" viewBox="0 0 240 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
  <ellipse class="shadow" cx="118" cy="194" rx="${(74*sz).toFixed(1)}" ry="6" fill="#000" opacity=".14"/>
  <g transform="translate(118 194) scale(${sz}) translate(-118 -194)"><g class="sbod">
  <g class="wheels"><ellipse class="wheel wb" cx="74" cy="178" rx="26" ry="12" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-dasharray="12 10" opacity=".7"/><ellipse class="wheel wf" cx="156" cy="178" rx="26" ry="12" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-dasharray="12 10" opacity=".7"/></g>
  ${leg(70,144,1,'bf')}${leg(152,144,1,'ff')}
  <path class="tail" d="M42 100 Q24 96 22 80" stroke="${C.furD}" stroke-width="6" stroke-linecap="round" fill="none"/><circle cx="22" cy="77" r="6" fill="${C.mane}"/>
  <path d="M40 112 C40 74 70 56 112 56 C152 56 178 70 188 96 C194 114 186 140 160 150 C130 160 82 160 60 150 C46 143 40 130 40 112Z" fill="${C.fur}"/>
  <path d="M58 76 Q84 60 122 60" stroke="${C.hi}" stroke-width="9" stroke-linecap="round" fill="none" opacity=".7"/>${stripes}
  <path d="M166 66 Q158 ${my(40)} 148 ${my(56)} Q140 ${my(36)} 128 ${my(54)} Q118 ${my(34)} 108 ${my(54)} Q98 ${my(38)} 90 ${my(56)} Q80 ${my(44)} 70 ${my(62)} Q112 52 166 66Z" fill="${C.mane}"/>
  <path class="ear" d="M158 70 Q140 44 150 30 Q166 44 172 68Z" fill="${C.furD}"/><path d="M160 66 Q148 48 152 38 Q162 48 166 64Z" fill="${C.snoutD}"/>
  <path d="M148 74 C166 58 196 64 204 92 L212 106 C216 116 212 128 202 132 L178 136 C160 136 146 124 144 104 C143 92 144 80 148 74Z" fill="${C.fur}"/>${grey}
  <rect x="196" y="96" width="32" height="34" rx="13" fill="${C.snout}" stroke="${C.snoutD}" stroke-width="3"/><ellipse cx="225" cy="113" rx="4" ry="11" fill="${C.snoutD}"/><ellipse cx="226" cy="113" rx="2" ry="5" fill="${C.nose}"/>
  <path d="M198 134 Q190 142 178 138 Q188 132 198 130Z" fill="${C.ink}"/>${tusk}
  <ellipse cx="182" cy="90" rx="10" ry="11" fill="#fff"/><circle cx="186" cy="91" r="5.5" fill="${C.ink}"/><circle cx="188" cy="88" r="1.8" fill="#fff"/>
  <path d="M168 78 Q182 74 196 82" stroke="${C.brow}" stroke-width="${RK.grey?6:5}" stroke-linecap="round" fill="none"/>${glasses}${head}
  ${neck}${leg(86,146,0,'bn')}${leg(166,146,0,'fn')}
  </g></g></svg>`}
if(typeof module!=='undefined')module.exports={boarSide};

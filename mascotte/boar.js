/* Sanglier mascotte : SVG plat, formes rondes. humeurs : idle, happy, cheer, sad, wow, sleep, wink */
function boarSVG(mood='idle',opt={}){
  const C={fur:'#8C5333',furD:'#6A3B22',mane:'#4E2C18',belly:'#B9814F',snout:'#F2B59A',snoutD:'#E59A7C',nose:'#7B3A28',hoof:'#3E2517',tusk:'#FFF8EC',ink:'#2A1810',bandana:'#ff5f0f',bandanaD:'#d94a06',blush:'#F08A7A',white:'#fff'};
  const m=mood;
  const eyesOpen=`<g class="eyes"><ellipse cx="76" cy="98" rx="15" ry="17" fill="${C.white}"/><ellipse cx="124" cy="98" rx="15" ry="17" fill="${C.white}"/>
   <g class="pup"><circle cx="${m==='sad'?77:79}" cy="${m==='sad'?104:101}" r="8.5" fill="${C.ink}"/><circle cx="${m==='sad'?123:121}" cy="${m==='sad'?104:101}" r="8.5" fill="${C.ink}"/>
   <circle cx="${m==='sad'?80:82}" cy="${m==='sad'?100:97}" r="3" fill="${C.white}"/><circle cx="${m==='sad'?126:124}" cy="${m==='sad'?100:97}" r="3" fill="${C.white}"/></g>
   <g class="lids"><rect x="58" y="78" width="36" height="0" fill="${C.fur}"/><rect x="106" y="78" width="36" height="0" fill="${C.fur}"/></g></g>`;
  const eyesWow=`<g class="eyes"><ellipse cx="76" cy="96" rx="16" ry="19" fill="${C.white}"/><ellipse cx="124" cy="96" rx="16" ry="19" fill="${C.white}"/><circle cx="76" cy="97" r="6.5" fill="${C.ink}"/><circle cx="124" cy="97" r="6.5" fill="${C.ink}"/><circle cx="78.5" cy="94" r="2.4" fill="#fff"/><circle cx="126.5" cy="94" r="2.4" fill="#fff"/></g>`;
  const eyesHappy=`<g class="eyes" fill="none" stroke="${C.ink}" stroke-width="6.5" stroke-linecap="round"><path d="M63 102 Q76 86 89 102"/><path d="M111 102 Q124 86 137 102"/></g>`;
  const eyesSleep=`<g class="eyes" fill="none" stroke="${C.ink}" stroke-width="5.5" stroke-linecap="round"><path d="M64 100 Q76 108 88 100"/><path d="M112 100 Q124 108 136 100"/></g>`;
  const eyesWink=`<g class="eyes"><ellipse cx="76" cy="98" rx="15" ry="17" fill="${C.white}"/><circle cx="79" cy="101" r="8.5" fill="${C.ink}"/><circle cx="82" cy="97" r="3" fill="#fff"/><path d="M111 102 Q124 88 137 102" fill="none" stroke="${C.ink}" stroke-width="6.5" stroke-linecap="round"/></g>`;
  const eyes=m==='happy'||m==='cheer'?eyesHappy:m==='sleep'?eyesSleep:m==='wow'?eyesWow:m==='wink'?eyesWink:eyesOpen;
  const brow={idle:['M62 76 Q75 70 88 75','M112 75 Q125 70 138 76'],sad:['M62 80 Q74 76 88 70','M112 70 Q126 76 138 80'],wow:['M62 70 Q75 62 88 68','M112 68 Q125 62 138 70'],happy:['M62 78 Q75 72 88 77','M112 77 Q125 72 138 78'],cheer:['M62 76 Q75 68 88 74','M112 74 Q125 68 138 76'],sleep:['M64 84 Q76 82 88 84','M112 84 Q124 82 136 84'],wink:['M62 76 Q75 70 88 75','M112 79 Q125 75 138 80']}[m]||[];
  const brows=`<g class="brows" fill="none" stroke="${C.mane}" stroke-width="6" stroke-linecap="round"><path d="${brow[0]}"/><path d="${brow[1]}"/></g>`;
  const mouth={idle:`<path d="M88 160 Q100 168 112 160" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>`,
    wink:`<path d="M86 159 Q100 170 114 159" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>`,
    happy:`<path d="M83 157 Q100 158 117 157 Q114 177 100 178 Q86 177 83 157Z" fill="${C.ink}"/><path d="M90 170 Q100 164 110 170 Q106 177 100 177 Q94 177 90 170Z" fill="#F0706A"/>`,
    cheer:`<path d="M80 156 Q100 157 120 156 Q117 181 100 182 Q83 181 80 156Z" fill="${C.ink}"/><path d="M89 171 Q100 164 111 171 Q107 180 100 180 Q93 180 89 171Z" fill="#F0706A"/>`,
    sad:`<path d="M89 167 Q100 159 111 167" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>`,
    wow:`<ellipse cx="100" cy="166" rx="7" ry="8" fill="${C.ink}"/>`,
    sleep:`<path d="M93 163 Q100 166 107 163" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>`}[m]||'';
  const blush=(m==='happy'||m==='cheer'||m==='wink')?`<ellipse cx="56" cy="124" rx="9" ry="6" fill="${C.blush}" opacity=".55"/><ellipse cx="144" cy="124" rx="9" ry="6" fill="${C.blush}" opacity=".55"/>`:'';
  const arms=m==='cheer'?`<g class="arms"><path d="M36 140 Q14 122 12 96" stroke="${C.furD}" stroke-width="18" stroke-linecap="round" fill="none"/><rect x="2" y="78" width="20" height="16" rx="7" fill="${C.hoof}"/>
     <path d="M164 140 Q186 122 188 96" stroke="${C.furD}" stroke-width="18" stroke-linecap="round" fill="none"/><rect x="178" y="78" width="20" height="16" rx="7" fill="${C.hoof}"/></g>`:'';
  const zz=m==='sleep'?`<g class="zz" fill="${C.furD}" font-family="system-ui,sans-serif" font-weight="900"><text x="170" y="74" font-size="24">z</text><text x="184" y="52" font-size="17">z</text></g>`:'';
  const tear=m==='sad'&&opt.tear?`<path d="M58 112 Q54 120 58 124 Q62 120 58 112Z" fill="#7CC4F2"/>`:'';
  return `<svg class="boar b-${m}" viewBox="0 0 200 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${opt.label||'Sanglier'}">
  <ellipse class="shadow" cx="100" cy="203" rx="54" ry="6" fill="#000" opacity=".12"/>
  <g class="bod">
   <g class="feet"><rect x="64" y="182" width="26" height="20" rx="8" fill="${C.hoof}"/><rect x="110" y="182" width="26" height="20" rx="8" fill="${C.hoof}"/><path d="M77 190v12M123 190v12" stroke="${C.mane}" stroke-width="2.5"/></g>
   <g class="ears"><path class="earL" d="M50 74 Q30 44 38 24 Q60 30 80 58Z" fill="${C.furD}"/><path d="M50 64 Q40 46 44 34 Q58 40 68 56Z" fill="${C.snoutD}"/>
     <path class="earR" d="M150 74 Q170 44 162 24 Q140 30 120 58Z" fill="${C.furD}"/><path d="M150 64 Q160 46 156 34 Q142 40 132 56Z" fill="${C.snoutD}"/></g>
   <path class="body" d="M100 42 C150 42 176 80 176 124 C176 168 146 192 100 192 C54 192 24 168 24 124 C24 80 50 42 100 42Z" fill="${C.fur}"/>
   <path d="M44 86 Q58 54 96 48" stroke="#A9683F" stroke-width="9" stroke-linecap="round" fill="none" opacity=".7"/>
   <path class="mane" d="M70 50 Q74 30 88 40 Q94 22 106 36 Q116 22 124 42 Q136 34 134 52 Q100 40 70 50Z" fill="${C.mane}"/>
   <g transform="translate(0,-8)">${blush}${brows}${eyes}${tear}
   <g class="snout"><rect x="68" y="112" width="64" height="44" rx="22" fill="${C.snout}"/><rect x="68" y="112" width="64" height="44" rx="22" fill="none" stroke="${C.snoutD}" stroke-width="3"/>
     <ellipse cx="88" cy="134" rx="6.5" ry="9" fill="${C.nose}"/><ellipse cx="112" cy="134" rx="6.5" ry="9" fill="${C.nose}"/><ellipse cx="90" cy="130" rx="2" ry="3" fill="#fff" opacity=".35"/><ellipse cx="114" cy="130" rx="2" ry="3" fill="#fff" opacity=".35"/></g>
   <g class="tusks"><path d="M72 150 Q60 146 60 132 Q68 142 78 144Z" fill="${C.tusk}"/><path d="M128 150 Q140 146 140 132 Q132 142 122 144Z" fill="${C.tusk}"/></g>
   ${mouth}</g>
   ${opt.bandana===false?'':`<g class="bandana"><path d="M40 166 Q100 190 160 166 L156 176 Q100 200 44 176Z" fill="${C.bandana}"/><path d="M78 180 Q100 188 122 180 L100 204Z" fill="${C.bandana}"/><path d="M78 180 Q100 188 122 180 L118 186 Q100 193 82 186Z" fill="${C.bandanaD}" opacity=".55"/></g>`}
  ${arms}</g>${zz}</svg>`}
if(typeof module!=='undefined')module.exports={boarSVG};

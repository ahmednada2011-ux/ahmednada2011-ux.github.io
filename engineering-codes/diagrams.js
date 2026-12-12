// Dimension drawings (SVG). Values match the "requirements" tables in guides.js
const DG = (()=>{
const C={ln:"#9AAAB0",fill:"#1A2830",fill2:"#22343F",gold:"#E2B981",dim:"#6FB7E6",txt:"#EAF0EE",mut:"#9AAAB0",red:"#E07A6B",grn:"#3FB27F"};
const defs=`<defs><marker id="ar" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 1 L9 5 L0 9z" fill="${C.dim}"/></marker>
<pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="#3a4c57" stroke-width="2"/></pattern>
<pattern id="soil" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.2" fill="#5b4a36"/><circle cx="9" cy="8" r="1" fill="#5b4a36"/></pattern></defs>`;
const svg=(w,h,body)=>`<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans Arabic, Archivo, sans-serif" role="img">${defs}${body}</svg>`;
// dimension line with label
const dim=(x1,y1,x2,y2,label,off=0,anchor="middle")=>{const mx=(x1+x2)/2,my=(y1+y2)/2;const vert=Math.abs(x1-x2)<Math.abs(y1-y2);
 const tx=vert?mx+(off||10):mx, ty=vert?my+4:my-(off||8);
 return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C.dim}" stroke-width="1.6" marker-start="url(#ar)" marker-end="url(#ar)"/><text x="${tx}" y="${ty}" fill="${C.dim}" font-size="14" font-weight="700" text-anchor="${vert?(off<0?"end":"start"):anchor}">${label}</text>`};
const t=(x,y,s,o={})=>`<text x="${x}" y="${y}" fill="${o.c||C.txt}" font-size="${o.s||13}" font-weight="${o.w||500}" text-anchor="${o.a||"start"}">${s}</text>`;
const title=(s)=>t(16,26,s,{c:C.gold,s:15,w:700});
const D={};

// 1. Inverted roof build-up + upstand + falls
D.roof=svg(680,360,title("Inverted roof – typical build-up · السطح المقلوب")+`
<rect x="60" y="250" width="470" height="40" fill="url(#hatch)" stroke="${C.ln}"/>${t(70,275,"Structural slab بلاطة إنشائية",{c:C.mut,s:12})}
<path d="M60 250 L530 238 L530 250 L60 250z" fill="#2c3b44" stroke="${C.ln}"/>
<path d="M60 250 L530 238" stroke="${C.ln}" />
<path d="M60 246 L530 234" stroke="${C.gold}" stroke-width="4"/>
<rect x="60" y="214" width="470" height="20" fill="#3e5361" stroke="${C.ln}" transform="skewY(-1.46)"/>
<path d="M60 230 L530 218" stroke="${C.ln}" stroke-dasharray="4 3"/>
<rect x="530" y="120" width="40" height="170" fill="url(#hatch)" stroke="${C.ln}"/>${t(578,140,"Parapet",{c:C.mut,s:12})}${t(578,156,"دروة",{c:C.mut,s:12})}
<path d="M530 238 L530 176 L545 176" stroke="${C.gold}" stroke-width="4" fill="none"/>
<rect x="545" y="170" width="8" height="12" fill="${C.ln}"/>
<path d="M60 214 L530 202" stroke="#c9c2b0" stroke-width="7" opacity=".55"/>
${dim(510,202,510,176,"≥150 mm",-12)}
${[["① Protection: tiles / gravel  طبقة حماية",206,C.txt],["② Separation + insulation boards  عزل حراري",222,C.txt],["③ Waterproofing membrane  عزل مائي",240,C.gold],["④ Screed to falls  طبقة ميول",247,C.txt]].map(([s,y,c],i)=>`<line x1="${110+i*70}" y1="${y}" x2="${110+i*70}" y2="${60+i*30}" stroke="${c}" stroke-width="1" opacity=".7"/><circle cx="${110+i*70}" cy="${y}" r="2.5" fill="${c}"/>`+t(116+i*70,64+i*30,s,{s:12,c})).join("")}
<line x1="140" y1="318" x2="430" y2="318" stroke="${C.dim}" stroke-width="1.6" marker-end="url(#ar)"/>${t(285,312,"Fall ≥ 2% (1/4 : 12) toward drain  ميول نحو الصفاية",{c:C.dim,s:13,w:700,a:"middle"})}
<rect x="40" y="236" width="18" height="18" fill="#0b1116" stroke="${C.gold}"/>${t(18,350,"Drain صفاية ←",{c:C.mut,s:12})}
${t(600,330,"Flood test 24–48 h",{c:C.grn,s:12,a:"middle"})}${t(600,346,"اختبار غمر",{c:C.grn,s:12,a:"middle"})}`);

// 2. Concrete cover – beam section + footing
D.cover=svg(680,360,title("Concrete cover · الغطاء الخرساني (ACI 318, cast-in-place)")+`
<rect x="50" y="60" width="180" height="250" fill="${C.fill2}" stroke="${C.ln}" stroke-width="2"/>
<rect x="88" y="98" width="104" height="174" rx="8" fill="none" stroke="${C.gold}" stroke-width="3"/>
${[110,140,170].map(x=>`<circle cx="${x}" cy="252" r="9" fill="${C.gold}"/>`).join("")}${[110,170].map(x=>`<circle cx="${x}" cy="118" r="7" fill="${C.gold}"/>`).join("")}
${dim(50,330,88,330,"40",0)}${t(140,348,"Beam / column (not exposed): 40 mm to stirrup",{s:12,a:"middle",c:C.mut})}
${dim(240,272,240,310,"40",8)}
${t(140,50,"Beam section قطاع كمرة",{a:"middle",s:13,w:700})}
<rect x="330" y="200" width="320" height="90" fill="${C.fill2}" stroke="${C.ln}" stroke-width="2"/>
<rect x="330" y="290" width="320" height="40" fill="url(#soil)"/>${t(490,325,"Soil  تربة",{a:"middle",s:12,c:C.mut})}
<line x1="350" y1="275" x2="630" y2="275" stroke="${C.gold}" stroke-width="4"/>${[370,420,470,520,570,620].map(x=>`<circle cx="${x}" cy="275" r="4" fill="${C.gold}"/>`).join("")}
${dim(640,275,640,290,"",8)}${t(600,262,"75 mm",{c:C.dim,s:14,w:700})}
${t(490,190,"Footing cast against soil  قاعدة مصبوبة على التربة",{a:"middle",s:13,w:700})}
<rect x="330" y="70" width="320" height="100" rx="10" fill="#101a20" stroke="${C.line||"#22323D"}"/>
${t(345,94,"Cast against earth ملامس للتربة ............ 75 mm",{s:12.5})}
${t(345,116,"Exposed to weather/earth, Ø ≥ 19 mm ........... 50 mm",{s:12.5})}
${t(345,138,"Exposed to weather/earth, Ø ≤ 16 mm ........... 40 mm",{s:12.5})}
${t(345,160,"Slabs/walls inside, Ø ≤ 36 mm ................ 20 mm",{s:12.5})}`);

// 3. Stair profile
D.stair=svg(680,380,title("Stair dimensions · أبعاد السلم (IBC 1011)")+`
${(()=>{let p="M80 320",x=80,y=320;for(let i=0;i<5;i++){p+=` L${x} ${y-50} L${x+80} ${y-50}`;x+=80;y-=50}return `<path d="${p} L${x} 320 Z" fill="${C.fill2}" stroke="${C.ln}" stroke-width="2"/>`})()}
${dim(240,220,320,220,"Tread ≥ 279 mm (11 in)",12)}
${dim(330,170,330,120,"Riser 102–178 mm",8)}
<line x1="80" y1="250" x2="480" y2="50" stroke="${C.gold}" stroke-width="3"/>${t(488,52,"Handrail درابزين",{c:C.gold,s:12})}
${dim(160,270,160,210,"864–965 mm",-8)}
<line x1="120" y1="0" x2="520" y2="0" />
<line x1="100" y1="70" x2="470" y2="70" stroke="${C.red}" stroke-dasharray="6 4"/>${t(475,84,"Ceiling",{c:C.red,s:12})}
${dim(420,120,420,70,"Headroom ≥ 2032 mm",8)}
${t(80,350,"Width ≥ 1118 mm (44 in) · 914 mm if occupant load < 50",{s:12.5,c:C.mut})}
${t(80,368,"العرض ≥ 1118 مم، و914 مم إذا كان حمل الإشغال أقل من 50 شخصاً",{s:12.5,c:C.mut})}`);

// 4. Egress door + corridor plan
D.egress=svg(680,340,title("Egress door & corridor · باب ومسار الخروج (IBC 1010, 1020)")+`
<rect x="40" y="120" width="600" height="110" fill="${C.fill}" stroke="${C.ln}" stroke-width="2"/>
${t(340,180,"Corridor ممر",{a:"middle",s:14,w:700})}
${dim(600,120,600,230,"≥ 1118 mm",-10)}
<rect x="40" y="60" width="600" height="60" fill="url(#hatch)" opacity=".5"/><rect x="40" y="230" width="600" height="60" fill="url(#hatch)" opacity=".5"/>
<rect x="180" y="114" width="110" height="12" fill="#0B1116"/>
<path d="M180 120 A100 100 0 0 1 280 220" fill="none" stroke="${C.gold}" stroke-dasharray="5 4"/><line x1="180" y1="120" x2="180" y2="220" stroke="${C.gold}" stroke-width="4"/>
${dim(186,105,288,105,"Clear ≥ 813 mm",10)}
${t(40,315,"Door: clear width ≥ 813 mm (32 in) · height ≥ 2032 mm · leaf ≤ 1219 mm · swings in egress direction (occupant load ≥ 50)",{s:11.5,c:C.mut})}
${t(40,333,"الباب: عرض صافٍ ≥ 813 مم، ارتفاع ≥ 2032 مم، ويفتح باتجاه الهروب عند حمل إشغال ≥ 50",{s:11.5,c:C.mut})}`);

// 5. Ramp
D.ramp=svg(680,320,title("Accessible ramp · منحدر ذوي الإعاقة (IBC 1012 / ICC A117.1)")+`
<path d="M60 260 L420 230 L420 260 Z" fill="${C.fill2}" stroke="${C.ln}" stroke-width="2"/>
<rect x="420" y="230" width="190" height="30" fill="${C.fill}" stroke="${C.ln}"/>${t(515,250,"Landing بسطة",{a:"middle",s:12})}
${dim(60,280,420,280,"Run = 12 × rise (max slope 1:12 = 8.33%)",12)}
${dim(440,230,440,260,"",8)}${t(60,140,"Max rise per run 760 mm · أقصى ارتفاع للشوط",{s:12.5,c:C.dim,w:700})}
${dim(420,295,610,295,"Landing ≥ 1525 mm",12)}
<line x1="60" y1="225" x2="420" y2="195" stroke="${C.gold}" stroke-width="3"/>${t(70,200,"Handrails both sides if rise > 150 mm",{c:C.gold,s:12})}
${t(60,70,"Clear width ≥ 914 mm  العرض الصافي",{s:13,w:700})}
${t(60,92,"Edge protection + landings at top, bottom and changes of direction",{s:12,c:C.mut})}
${t(60,110,"حماية الحواف وبسطات أعلى وأسفل المنحدر وعند تغيير الاتجاه",{s:12,c:C.mut})}`);

// 6. Accessible parking
D.parking=svg(680,320,title("Accessible parking · موقف ذوي الإعاقة (ICC A117.1)")+`
<rect x="80" y="60" width="160" height="220" fill="${C.fill2}" stroke="${C.ln}" stroke-width="2"/>${t(160,170,"♿",{a:"middle",s:48,c:C.intl||"#5AA5D6"})}
<rect x="240" y="60" width="100" height="220" fill="url(#hatch)" stroke="${C.ln}" stroke-width="2"/>${t(290,175,"Aisle",{a:"middle",s:13,w:700})}
<rect x="340" y="60" width="160" height="220" fill="${C.fill2}" stroke="${C.ln}" stroke-width="2"/>${t(420,170,"♿",{a:"middle",s:48,c:"#5AA5D6"})}
${dim(80,300,240,300,"2440 mm",10)}${dim(240,300,340,300,"1525 mm",10)}
${t(520,90,"Car aisle 1525 mm",{s:12.5})}${t(520,110,"Van aisle 2440 mm",{s:12.5})}${t(520,140,"Aisle can be shared",{s:12,c:C.mut})}${t(520,158,"يمكن مشاركة الممر",{s:12,c:C.mut})}${t(520,190,"Nearest to entrance",{s:12,c:C.mut})}${t(520,208,"الأقرب للمدخل",{s:12,c:C.mut})}`);

// 7. Sprinkler spacing plan
D.sprinkler=svg(680,360,title("Standard sprinkler spacing · تباعد الرشاشات (NFPA 13)")+`
<rect x="60" y="50" width="400" height="280" fill="${C.fill}" stroke="${C.ln}" stroke-width="3"/>
${[0,1,2].map(r=>[0,1,2,3].map(c=>`<circle cx="${110+c*100}" cy="${95+r*95}" r="8" fill="none" stroke="${C.red}" stroke-width="3"/><circle cx="${110+c*100}" cy="${95+r*95}" r="2.5" fill="${C.red}"/>`).join("")).join("")}
${dim(110,350-22,210,350-22,"≤ 4.6 m",8)}
${dim(46,50,46,95,"≤ ½ S",-6)}
${t(480,70,"Light hazard",{c:C.gold,s:13,w:700})}${t(480,90,"≤ 20.9 m² per head",{s:12.5})}${t(480,108,"S ≤ 4.6 m",{s:12.5})}
${t(480,140,"Ordinary hazard",{c:C.gold,s:13,w:700})}${t(480,160,"≤ 12.1 m² per head",{s:12.5})}${t(480,178,"S ≤ 4.6 m",{s:12.5})}
${t(480,210,"Min between heads 1.8 m",{s:12.5})}${t(480,230,"Min to wall 102 mm",{s:12.5})}${t(480,250,"Max to wall ½ S",{s:12.5})}
${t(480,282,"Deflector 25–305 mm",{s:12.5})}${t(480,300,"below ceiling (unobstructed)",{s:12,c:C.mut})}
${t(480,330,"Standard spray, pendent/upright",{s:11.5,c:C.mut})}`);

// 8. Smoke detector spacing
D.detector=svg(680,360,title("Smoke detector spacing · تباعد كواشف الدخان (NFPA 72, smooth ceiling)")+`
<rect x="60" y="50" width="380" height="280" fill="${C.fill}" stroke="${C.ln}" stroke-width="3"/>
${[0,1].map(r=>[0,1].map(c=>`<circle cx="${155+c*190}" cy="${120+r*140}" r="10" fill="${C.fill2}" stroke="${C.gold}" stroke-width="3"/><circle cx="${155+c*190}" cy="${120+r*140}" r="133" fill="none" stroke="${C.gold}" stroke-dasharray="3 5" opacity=".35"/>`).join("")).join("")}
${dim(155,345-12,345,345-12,"S = 9.1 m (listed)",8)}
${dim(46,50,46,120,"½ S",-6)}
<line x1="155" y1="120" x2="249" y2="214" stroke="${C.dim}" stroke-width="1.6" marker-end="url(#ar)"/>${t(205,160,"0.7 S",{c:C.dim,s:13,w:700})}
${t(460,80,"Every point of ceiling within",{s:12.5})}${t(460,98,"0.7 S = 6.4 m of a detector",{s:12.5,c:C.gold,w:700})}
${t(460,130,"Max to wall: ½ S = 4.6 m",{s:12.5})}
${t(460,160,"Ceiling mount: ≥ 100 mm",{s:12.5})}${t(460,178,"from wall",{s:12.5})}
${t(460,208,"Wall mount: top of detector",{s:12.5})}${t(460,226,"100–300 mm below ceiling",{s:12.5})}
${t(460,262,"Reduce spacing for beams,",{s:12,c:C.mut})}${t(460,280,"high ceilings and airflow",{s:12,c:C.mut})}${t(460,300,"يقل التباعد مع الكمرات والأسقف العالية",{s:12,c:C.mut})}`);

// 9. Extinguisher
D.extinguisher=svg(680,340,title("Portable extinguishers · طفايات الحريق (NFPA 10)")+`
<line x1="60" y1="300" x2="360" y2="300" stroke="${C.ln}" stroke-width="3"/><rect x="60" y="40" width="20" height="260" fill="url(#hatch)" stroke="${C.ln}"/>
<rect x="110" y="150" width="44" height="110" rx="14" fill="${C.red}"/><rect x="122" y="132" width="20" height="20" fill="#333"/>
${dim(190,300,190,150,"Top ≤ 1.53 m",8)}
${dim(100,300,100,260,"",-8)}${t(30,290,"≥ 102 mm",{c:C.dim,s:13,w:700})}
${t(300,140,"(≤ 18 kg units)",{s:12,c:C.mut})}
${t(390,80,"Max travel distance",{c:C.gold,s:13,w:700})}${t(390,100,"Class A (ordinary): 22.9 m",{s:12.5})}${t(390,120,"Class B: 9.1–15.2 m by rating",{s:12.5})}
${t(390,160,"أقصى مسافة انتقال",{c:C.gold,s:13,w:700})}${t(390,180,"الفئة A: ‏22.9 م",{s:12.5})}
${t(390,220,"Visible, unobstructed, signed",{s:12.5})}${t(390,240,"Monthly check, annual service",{s:12.5})}${t(390,260,"فحص شهري وصيانة سنوية",{s:12.5})}`);

// 10. Slump cone
D.slump=svg(680,330,title("Slump test · اختبار الهبوط (ASTM C143)")+`
<path d="M120 280 L170 80 L220 80 L270 280 Z" fill="none" stroke="${C.ln}" stroke-width="3"/>
${dim(120,300,270,300,"Ø 200 mm",10)}${dim(170,65,220,65,"Ø 100 mm",8)}${dim(290,280,290,80,"300 mm",8)}
<path d="M380 280 Q380 150 430 140 L520 140 Q560 150 560 280 Z" fill="${C.fill2}" stroke="${C.ln}" stroke-width="2"/>
<line x1="370" y1="80" x2="600" y2="80" stroke="${C.ln}" stroke-dasharray="5 4"/>${t(605,84,"cone top",{s:11,c:C.mut})}
${dim(590,80,590,140,"Slump",8)}
${t(380,300,"3 layers × 25 rods (Ø16 mm rod)",{s:12.5})}${t(380,318,"3 طبقات × 25 دكة بقضيب 16 مم",{s:12.5,c:C.mut})}`);

// 11. Strength acceptance
D.strength=svg(680,320,title("Strength acceptance · قبول مقاومة الخرسانة (ACI 318 §26.12)")+`
<line x1="70" y1="270" x2="640" y2="270" stroke="${C.ln}"/><line x1="70" y1="50" x2="70" y2="270" stroke="${C.ln}"/>
<line x1="70" y1="150" x2="640" y2="150" stroke="${C.gold}" stroke-width="2"/>${t(76,144,"f'c",{c:C.gold,s:13,w:700})}
<line x1="70" y1="200" x2="640" y2="200" stroke="${C.red}" stroke-dasharray="6 4"/>${t(76,194,"f'c − 3.5 MPa (f'c ≤ 35)",{c:C.red,s:12})}
${[[120,120],[180,140],[240,170],[300,130],[360,125],[420,210],[480,135],[540,118],[600,128]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="6" fill="${y>200?C.red:C.dim}"/>`).join("")}
${t(420,232,"✗ below limit",{c:C.red,s:12,a:"middle"})}
${t(80,295,"① Average of any 3 consecutive tests ≥ f'c   ② No single test < f'c − 3.5 MPa (or < 0.9 f'c if f'c > 35 MPa)",{s:11.5})}
${t(80,313,"Test = average of 2 cylinders 150×300 (or 3 of 100×200) at 28 days",{s:11.5,c:C.mut})}`);

// 12. Drain pipe slopes
D.slope=svg(680,300,title("Horizontal drainage slope · ميول مواسير الصرف (IPC Table 704.1)")+`
<line x1="80" y1="110" x2="560" y2="150" stroke="${C.gold}" stroke-width="16" stroke-linecap="round"/>
<line x1="80" y1="190" x2="560" y2="190" stroke="${C.ln}" stroke-dasharray="5 4"/>
<rect x="80" y="210" width="520" height="80" rx="10" fill="#101a20" stroke="#22323D"/>
${t(100,236,"Ø ≤ 65 mm (2½ in) ............ 2%  (1/4 in per ft)",{s:13})}
${t(100,258,"Ø 75–150 mm (3–6 in) ......... 1%  (1/8 in per ft)",{s:13})}
${t(100,280,"Ø ≥ 200 mm (8 in) ............. 0.5% (1/16 in per ft)",{s:13})}
${t(300,95,"Minimum slope الحد الأدنى للميل",{s:13,w:700,a:"middle",c:C.dim})}`);

// 13. Basement waterproofing section
D.basement=svg(680,360,title("Basement protection · حماية البدروم (BS 8102)")+`
<rect x="0" y="40" width="680" height="320" fill="url(#soil)" opacity=".7"/>
<rect x="120" y="60" width="40" height="230" fill="url(#hatch)" stroke="${C.ln}"/>
<rect x="120" y="290" width="420" height="40" fill="url(#hatch)" stroke="${C.ln}"/>
<rect x="160" y="60" width="380" height="230" fill="#0B1116"/>
<path d="M114 60 L114 336 L546 336" stroke="${C.gold}" stroke-width="5" fill="none"/>${t(18,120,"Membrane",{c:C.gold,s:12})}${t(18,136,"عزل خارجي",{c:C.gold,s:12})}
<path d="M106 60 L106 330" stroke="#5c6f7a" stroke-width="6"/>${t(18,190,"Protection",{c:C.mut,s:12})}${t(18,206,"board",{c:C.mut,s:12})}
<rect x="135" y="282" width="10" height="16" fill="${C.dim}"/>${t(170,280,"Waterstop at joint مانع تسرب عند فاصل الصب",{c:C.dim,s:12})}
<line x1="0" y1="150" x2="680" y2="150" stroke="${C.dim}" stroke-dasharray="8 6"/>${t(560,144,"▽ Water table",{c:C.dim,s:12})}
${t(330,170,"Grade 1: some seepage OK (car parks)",{a:"middle",s:12.5})}
${t(330,192,"Grade 2: no water penetration (plant rooms)",{a:"middle",s:12.5})}
${t(330,214,"Grade 3: dry, controlled environment (habitable)",{a:"middle",s:12.5})}
${t(330,240,"Higher grades → combine 2 protection types",{a:"middle",s:12,c:C.gold})}`);

// 14. OR / isolation pressure
D.hospital=svg(680,320,title("Room pressure · ضغط الغرف (ASHRAE 170)")+`
<rect x="40" y="70" width="270" height="180" fill="${C.fill2}" stroke="${C.ln}" stroke-width="2"/>${t(175,100,"Operating room غرفة عمليات",{a:"middle",s:13,w:700})}
${t(175,150,"+",{a:"middle",s:48,c:C.grn,w:700})}${t(175,185,"Positive ضغط موجب",{a:"middle",s:12.5,c:C.grn})}
${t(175,212,"≥ 20 ACH total · ≥ 4 ACH outdoor",{a:"middle",s:12})}${t(175,232,"20–24 °C · RH ≤ 60%",{a:"middle",s:12})}
<path d="M310 160 L360 160" stroke="${C.grn}" stroke-width="3" marker-end="url(#ar)"/>
<rect x="370" y="70" width="270" height="180" fill="${C.fill2}" stroke="${C.ln}" stroke-width="2"/>${t(505,100,"Airborne isolation غرفة عزل",{a:"middle",s:13,w:700})}
${t(505,150,"−",{a:"middle",s:48,c:C.red,w:700})}${t(505,185,"Negative ضغط سالب",{a:"middle",s:12.5,c:C.red})}
${t(505,212,"≥ 12 ACH total · ≥ 2 ACH outdoor",{a:"middle",s:12})}${t(505,232,"Exhaust directly outside",{a:"middle",s:12})}
<path d="M420 260 L380 260" stroke="${C.red}" stroke-width="3" marker-end="url(#ar)"/>${t(340,290,"Air flows from clean to less clean · ≥ 2.5 Pa differential at isolation rooms",{a:"middle",s:12,c:C.mut})}`);

// 15. EOT claim timeline FIDIC 2017
D.eot=svg(680,300,title("FIDIC 2017 claim timeline · مواعيد المطالبة (Clause 20.2)")+`
<line x1="50" y1="150" x2="640" y2="150" stroke="${C.ln}" stroke-width="3"/>
${[[60,"Aware of event","العلم بالحدث",C.gold],[200,"Notice ≤ 28 d","إشعار",C.red],[400,"Detailed claim ≤ 84 d","مطالبة مفصلة",C.dim],[600,"Engineer response 42 d","رد المهندس",C.grn]].map(([x,a,b,c])=>`<circle cx="${x}" cy="150" r="10" fill="${c}"/>${t(x,120,a,{a:"middle",s:12.5,w:700,c})}${t(x,186,b,{a:"middle",s:12.5})}`).join("")}
${dim(60,220,200,220,"28 days",10)}${dim(60,255,400,255,"84 days from awareness",10)}
${t(340,290,"Late notice may time-bar the claim · إشعار متأخر قد يسقط المطالبة",{a:"middle",s:12,c:C.red})}`);

// 16. S-curve EVM
D.evm=svg(680,340,title("Earned value S-curve · منحنى القيمة المكتسبة")+`
<line x1="70" y1="290" x2="640" y2="290" stroke="${C.ln}"/><line x1="70" y1="40" x2="70" y2="290" stroke="${C.ln}"/>
<path d="M70 288 C200 280 260 200 360 150 S560 60 630 52" fill="none" stroke="${C.ln}" stroke-width="3" stroke-dasharray="6 4"/>${t(560,48,"PV planned",{s:12,c:C.mut})}
<path d="M70 288 C190 284 250 230 360 190" fill="none" stroke="${C.dim}" stroke-width="3"/>${t(366,196,"EV earned",{s:12,c:C.dim})}
<path d="M70 288 C190 278 250 200 360 160" fill="none" stroke="${C.red}" stroke-width="3"/>${t(366,160,"AC actual",{s:12,c:C.red})}
<line x1="360" y1="40" x2="360" y2="290" stroke="${C.gold}" stroke-dasharray="3 4"/>${t(360,308,"Data date",{a:"middle",s:12,c:C.gold})}
${t(470,220,"SPI = EV / PV < 1 → behind",{s:12.5})}${t(470,240,"CPI = EV / AC < 1 → over budget",{s:12.5})}${t(470,260,"SV = EV − PV · CV = EV − AC",{s:12.5,c:C.mut})}`);

// 17. ISO 19650 document code
D.doccode=svg(680,240,title("Document code · ترميز الوثيقة (ISO 19650, UK annex style)")+`
${[["AJT","Project","المشروع"],["SAE","Originator","الجهة"],["ZZ","Volume","المنطقة"],["L03","Level","المنسوب"],["DR","Type","النوع"],["A","Role","التخصص"],["0001","Number","الرقم"]].map(([c,e,a],i)=>{const x=30+i*90;return `<rect x="${x}" y="70" width="80" height="50" rx="8" fill="${C.fill2}" stroke="${i==4?C.gold:C.ln}"/>${t(x+40,102,c,{a:"middle",s:17,w:700,c:C.gold})}${t(x+40,142,e,{a:"middle",s:12})}${t(x+40,160,a,{a:"middle",s:12,c:C.mut})}`}).join("")}
${t(30,200,"Status: S0 WIP · S1 coordination · S2 information · S3 review · S4 approval · A1… authorised",{s:12})}
${t(30,222,"Revision: P01, P02 (preliminary) → C01, C02 (contractual)",{s:12,c:C.mut})}`);

// 18. Hot weather
D.hot=svg(680,300,title("Hot weather concreting plan · خطة الصب في الجو الحار")+`
${[["Cool materials","تبريد المواد","Chilled water/ice, shaded aggregate"],["Check at gate","فحص عند الوصول","Concrete temp ≤ spec limit (often 32–35 °C)"],["Place fast","صب سريع","Retarder, planned truck intervals, night pours"],["Cure at once","معالجة فورية","Fog spray, wet hessian, curing compound"]].map(([a,b,c],i)=>{const x=24+i*162;return `<rect x="${x}" y="70" width="150" height="170" rx="12" fill="${C.fill2}" stroke="${C.ln}"/>${t(x+75,104,(i+1)+"",{a:"middle",s:26,w:800,c:C.gold})}${t(x+75,140,a,{a:"middle",s:13,w:700})}${t(x+75,160,b,{a:"middle",s:12.5,c:C.mut})}${c.match(/.{1,24}(\s|$)/g).map((l,j)=>t(x+75,190+j*16,l.trim(),{a:"middle",s:11}).replace("<text","<text")).join("")}`}).join("")}
${t(340,275,"Evaporation > 1 kg/m²/h → plastic cracking risk · تبخر عالٍ = خطر شروخ لدنة",{a:"middle",s:12,c:C.red})}`);

// 19. Earthing pit
D.earth=svg(680,330,title("Earth pit (typical) · غرفة التأريض النموذجية")+`
<rect x="0" y="110" width="680" height="220" fill="url(#soil)" opacity=".7"/>
<rect x="250" y="90" width="120" height="70" fill="none" stroke="${C.ln}" stroke-width="3"/><rect x="240" y="84" width="140" height="10" fill="${C.ln}"/>${t(390,94,"Inspection pit + cover",{s:12})}
<line x1="310" y1="120" x2="310" y2="285" stroke="${C.gold}" stroke-width="6"/>${t(320,250,"Copper-bonded rod",{s:12,c:C.gold})}${t(320,266,"قضيب نحاسي (طوله حسب التصميم)",{s:12,c:C.gold})}
<path d="M310 130 L190 130 L190 60" stroke="${C.gold}" stroke-width="3" fill="none"/>${t(60,58,"To main earth bar",{s:12})}${t(60,74,"إلى قضيب التأريض الرئيسي",{s:12,c:C.mut})}
<circle cx="310" cy="130" r="6" fill="${C.dim}"/>${t(340,140,"Test link / clamp",{s:12,c:C.dim})}
${t(40,318,"Measure resistance (fall-of-potential) and record; value per design/utility spec",{s:12})}`);

return D})();

// Marcas y modelos para la pestaña "Por vehículo".
// El catálogo no tiene una columna de modelo: se reconoce leyendo la descripción de cada repuesto.
// Formato: 'Marca': ['cómo aparece la marca', 'Modelo; Modelo=otra forma|otra forma; …']
//   - Un espacio en la forma acepta espacio, guion o nada: "HR V" encuentra HRV, HR-V y HR V.
//   - "~" acepta listas de números: "R~18" encuentra R18, R12-18 y R9-11-18.
const VEHICULOS = {
'Agrale': ['AGRALE', ''],
'Asia': ['ASIA', 'Topic; Towner=TOWNER|TOWER; Rocsta; Combi'],
'Audi': ['AUDI', 'A1; A3; A4=A4|A3 4; A5; A6=A6|A4 6; A8; Q3; Q5; Q7; TT; 80; 100'],
'BAIC': ['BAIC', ''],
'BMW': ['BMW', 'Serie 1 E81-E87=E81|E87|E82; Serie 1 F20=F20; Serie 3 E21=E21; Serie 3 E30=E30; Serie 3 E36=E~36; Serie 3 E46=E~46; Serie 3 E90=E90|E91|E92|E93; Serie 3 F30=F30; Serie 5 E28=E28; Serie 5 E34=E~34; Serie 5 E39=E~39; Serie 5 E60=E60|E61; X1; X3; X5; X6'],
'BYD': ['BYD', 'F0; F3; S1; S6; Tang; Yuan; Song; Dolphin; Seagull; Seal; King; Shark; D1; E2; E5; E6; G3'],
'Chana / Changan': ['CHANA|CHANGAN', 'Star; Benni; CB10; CS15; CS35; CS55; CS75; Alsvin; Hunter; 1000; Pick-up=PICK UP|PICKUP|P UP'],
'Changhe': ['CHANGHE', 'Coolcar; Freedom; Ideal; Van'],
'Chery': ['CHERY', 'QQ; Face; Tiggo; Tiggo 2=TIGGO 2; Tiggo 3=TIGGO 3; Tiggo 4=TIGGO 4; Tiggo 5=TIGGO 5; Tiggo 7=TIGGO 7; Tiggo 8=TIGGO 8; Fulwin=FULWIN|FULLWIN; Yoyo; Beat; Cowin; Yoki; Q22; Arrizo; A13; B11'],
'Chevrolet': ['GM|CHEVROLET', 'Agile; Astra; Aveo; Blazer; C10=C10|C D10|C~10; Captiva; Celta; Chevette; Classic; Cobalt; Combo; Corsa; Cruze; D10=D10|C D10; D20=D~20|C D10 20; D40=D~40; D-Max=D MAX; Equinox; Groove; Ipanema; Kadett; Meriva; Montana; Monza; N200=N 200; N300=N 300; N400=N 400; Onix; Opala; Prisma; S10=S 10; Sail; Silverado; Sonic; Spark; Spin; Tracker; Trailblazer; Vectra; Zafira'],
'Chrysler / Dodge': ['CHRYSLER|DODGE|RAM', 'Journey; Ram; Neon; Caravan; Stratus; Dakota'],
'Citroën': ['CITROEN|CITR|CIT', 'AX; Berlingo; BX; C15; C3; C3 Aircross=AIRCROSS; C4; C5; C-Elysée=ELYSEE; DS3; Jumper; Jumpy; Nemo; Picasso; Saxo; Visa; Xantia; Xsara=XSARA|XZARA; ZX'],
'Daewoo': ['DAEWOO', 'Cielo; Damas; Espero; Labo; Lanos; Matiz; Nubira; Racer; Tico; Leganza'],
'Daihatsu': ['DAIHATSU', 'Applause; Charade; Cuore; Delta; Feroza; Hijet; Move; Sirion; Terios; Rocky'],
'Dongfeng': ['DONGFENG|DFSK|DFM|DF', 'Aeolus; C31=C31; C32=C32|C~32; C35=C35; C37=C37|C~37; Captain; City; DF-1718=DF 1718; DF-1818=DF 1818; DF-1921=DF 1921; Glory; K01=K01|K01S|K01H; K02=K02|K02S; K05=K05|K05S; K07; Kingrun; Kinland; Nammi; Rich; T-Lift=T LIFT; V21; V22; V27; Vigo'],
'Effa': ['EFFA', 'Ideal; Minyi; Plutus; Aojun; Hafei; 1000'],
'FAW': ['FAW', 'Brio; JH6; N5; N7; R7; S80; V2; V5; V70; V80; Vita; X40; 1083'],
'Fiat': ['FIAT', '125; 128; 147; 500; 500L; 600; Argo; Brava; Cinquecento; Cronos; Doblo; Ducato; Duna; Elba; Fastback; Fiorino; Idea; Linea; Mobi; Oggi; Palio; Panda; Premio; Pulse; Punto; Seicento; Siena; Spazio; Stilo; Strada; Tempra; Tipo; Titano; Toro; Uno'],
'Ford': ['FORD', 'Belina; Cargo; Contour; Corcel; Courier; Del Rey=DEL REY; Ecosport; Escort; Explorer; F100=F100|F 100; F1000=F1000|F 1000; F4000=F4000|F1000 4000; F14000=F14000; Falcon; Festiva; Fiesta; Focus; Fusion; Ka; Logus; Maverick; Mondeo; Orion; Ranger; Sierra; Territory; Transit; Verona'],
'Foton': ['FOTON', '210; 245; 290; 336; Auman; Aumark; BJ-1034=BJ 1034; BJ-1039=BJ 1039; BJ-1044=BJ 1044; BJ-1049=BJ 1049; BJ-1061=BJ 1061; BJ-1088=BJ 1088; BJ-1226=BJ 1226; BJ-3253=BJ 3253; Gratour; Midi; Miler; Ollin; TM1; Toano; Tunland; View'],
'Freightliner': ['FREIGHTLINER', 'M2'],
'GAC': ['GAC', 'Aion ES=AION ES; Aion UT=AION UT; Aion V=AION V; Aion Y=AION Y'],
'Geely': ['GEELY', 'CK=CK|CK1|CK~2|CK2; CK6; Coolray; Emgrand; EX2; EX5; GC515=GC 515; Geometry; GX3; LC; Panda; Riddara'],
'Gonow': ['GONOW', 'Alter; Fan; Troy; Van; Way'],
'GWM / Great Wall': ['GWM|GMW|GREAT WALL', 'Deer; Florid; Haval; Haval H6=H6; Hover; M4; Ora; Peri; Poer; Sailor; Voleex=VOLEEX|VOLEX|VOOLEX; C30; Wingle; Wingle 5=WINGLE 5; Wingle 6=WINGLE 6; Wingle 7=WINGLE 7|WINGLE 6 7'],
'Haima': ['HAIMA', 'Freema; H2; 1=HAIMA 1; 2=HAIMA 2; 3=HAIMA 3; 7=HAIMA 7'],
'Honda': ['HONDA', 'Accord; City; Civic; CR-V=CR V; Fit; HR-V=HR V; Prelude; Ridgeline; WR-V=WR V'],
'Howo / Sinotruk': ['HOWO|SINOTRUK', 'A7; C7H; T5G; T7H; 380; 7 (camión)=HOWO 7'],
'Hyundai': ['HYUNDAI|HYUNDAY|HYNDAI|HYUNDA', 'Accent; Atos; County; Coupe; Creta; Elantra; Eon; Excel; Galloper; Getz; H1=H 1; H100=H 100|H1 100; H350; HB20; HD35=HD35; HD45=HD45; HD65=HD65; HD72=HD~72; HD78=HD~78; HD170; i10=I 10|G I10; i20=I 20; i30=I 30; Ioniq; Kona; Mighty=MIGHTY|MIGTHY|MYGHTY; Porter; Santa Fe=SANTA FE; Scoupe; Sonata; Starex; Staria; Tucson; Veloster; Venue; Verna'],
'Isuzu': ['ISUZU', 'D-Max=D MAX; Gemini; KB; NHR; NKR; NPR; TFR; Trooper'],
'Iveco': ['IVECO', 'Cavallino=CAVALLINO|CAVALINO; Cursor; Daily; Eurocargo; Stralis; Tector; Trakker; Vertis'],
'JAC': ['JAC', '160; 190; 1020; 1035=1035|HFC 1035; 1040=1040|1035 1040|1040KT2; 1048; 1063=1063|HFC 1063; 1083; E-J7=E J7; E-S1=E S1; E-S4=E S4; ES3; Gallop; J2; J3; J4; J5; J6; J7; M3; M4; Refine; S1; S2; S3; S4; S5; Sunray; T6; T8; X200'],
'Jeep': ['JEEP', 'Cherokee; Compass; Grand Cherokee=GRAND CHEROKEE|G CHEROKEE|G/CHEROKEE; Liberty; Patriot; Renegade; Wrangler; Commander'],
'Jetour': ['JETOUR', 'Dashing; X70=X 70; X95; T2'],
'JMC': ['JMC', 'EV3; N520=N 520; N720=N 720; N800=N 800; N822=N 822; N900=N 900; Touring; Vigus; Work'],
'Karry': ['KARRY', 'KQ52; Q22; Yoyo'],
'Kia': ['KIA', 'Avella; Besta; Bongo; Carens; Carnival; Cerato; Ceres; K2400=K2400|KIA 2400; K2500; K2700=K2700|KIA 2700; K3; K3000=K3000|K3000S|KIA 3000; K3600=K3600|K2700 3600|KIA 3600; Festiva; Picanto; Pop; Pregio; Pride; Rio; Seltos; Sephia; Sorento; Soul; Sportage; Stonic'],
'Lada': ['LADA', '2104; 2105=2105|2104 05|2104 5; 2108; 2121; Aleko; Laika; Niva; Samara'],
'Land Rover': ['ROVER', '200; 214; 216; 400; 414; 416; 620; Defender; Discovery; Freelander; Maestro'],
'Lifan': ['LIFAN', '320; 520; 620; Foison; X50; X60; X7; X70'],
'Mahindra': ['MAHINDRA', ''],
'MAN': ['MAN TG.', 'TGA; TGL; TGM; TGS; TGX'],
'Mazda': ['MAZDA', '121; 323; 626; 929; B1600; B2000; B2200; B2500=B~2500; B2900=B~2900; BT-50=BT 50|BT50; CX-3=CX 3; CX-5=CX 5'],
'Mercedes-Benz': ['MB|M.BENZ|MERCEDES|MBENZ', '608; 708; 709; 710; 711; 912; 914; 915; 1112; 1113; 1114; 1313; 1414; 1513; 1514; 1517; 1518; 1519; 1614; 1618; 1620; 1622; 1720; 1721; 1722; 1723; 1728; 1935; 1938; Accelo=ACCELO|ACELLO; Actros; Atego; Axor; Clase A=CLASE A|W168|W169; Sprinter; Vito; W114=W114|W115; W123; W124; W201 (190)=W201; W202; W203; W204; W210; W211'],
'MG': ['MG MG.', 'MG3'],
'Mitsubishi': ['MITSUBISHI|MITSUB|MITS|MTSUBISHI', 'ASX; Canter; Colt; Eclipse; Galant; L100; L200; L300=L300|L~300; Lancer; Mirage; Montero; Nativa; Outlander; Space Wagon=SPACE|S WAGON; Triton'],
'Nissan': ['NISSAN|DATSUN', '720; 1200; AD; Bluebird; D21=D21; D22=D22|D~22; D23; Frontier; Juke; Kicks; March; Maxima; Murano; Navara; Note; NP300=NP 300; Pathfinder; Patrol; Prairie; Primera; Qashqai; Sentra; Sentra B11=B11; Sentra B12=B12|B~12; Sentra B13=B13|B~13; Sentra B14=B14|B~14; Sentra B15=B15|B~15; Sentra B16=B16; Sentra B17=B17; Sentra B18=B18; Sunny; SX200; Terrano; Tiida; Trade; Vanette; Versa; X-Trail=X TRAIL'],
'Omoda': ['OMODA', 'C5; E5'],
'Opel': ['OPEL', 'Ascona; Corsa; Kadett; Rekord=REKORD|RECKORD'],
'Peugeot': ['PEUGEOT|PEUG|PEU', '104; 106; 107; 205; 206; 207; 208; 301; 306; 307; 308; 309; 404; 405; 406; 407; 408; 504; 505; 2008; 3008; 5008; Bipper; Boxer; Expert; Hoggar; Landtrek; Partner=PARTNER|PART|BERLINGO PART; Rifter'],
'Renault': ['RENAULT', 'Captur; Clio; Duster; Express; Fluence; Kangoo; Kardian; Koleos; Kwid; Laguna; Logan; Master; Megane; Midlum; Oroch; Premium; R4=R4; R9=R9; R11=R~11; R12=R~12; R18=R~18; R19=R~19; R21=R~21; Sandero; Scenic; Stepway; Symbol; Trafic; Twingo'],
'Scania': ['SCANIA', '111; 112; 113=113|113H; 114; 124; 142; 143; Serie 4=SERIE 4; Serie 5=SERIE 5; Serie 6=SERIE 6; Serie 7=SERIE 7; G360; G380; G410; G420; G460; G480; P220; P250; P280; P310; P340; P360; P380; P410; P440; P450; P460; R360; R410; R420; R450; R480; S7'],
'Seat': ['SEAT', 'Cordoba; Ibiza; Inca; Leon; Toledo'],
'Shacman': ['SHACMAN', 'H3000=H3000|H3000S; X3000; X6000'],
'SsangYong': ['SSANGYONG', 'Actyon; Family; Istana; Korando; Musso; Rexton'],
'Subaru': ['SUBARU', '600; Forester; Impreza; J10=J10; J12=J~12; Legacy=LEGACY|LEGAXY; Vivio; XV'],
'Suzuki': ['SUZUKI|MARUTI', '800=MARUTI 800|800; Alto; Alto K10=K10; APV; Baleno; Carry; Celerio; Ciaz; Dzire; Ertiga; Forza; Fronx; Grand Vitara=GRAND VITARA|G VITARA|G/VITARA; Ignis; Jimny; S-Presso=S PRESSO|PRESSO; Samurai; Sidekick; Swift; SX4; Vitara'],
'Tata': ['TATA', 'Indica; Indigo'],
'Toyota': ['TOYOTA', '4Runner=4 RUNNER|RUNNER; Camry; Carina; Celica; Corolla; Corolla Cross=COROLLA CROSS; Corona; Cressida; Etios; Fortuner; Hiace; Hilux; Hilux Vigo=VIGO; Hilux Revo=REVO; Land Cruiser=LAND CRUISER; Prius; RAV4=RAV 4|RAV; Starlet; Tercel; Yaris'],
'Volkswagen': ['VW|VOLKSWAGEN', 'Amarok; Amazon; Bora; Brasilia; Caddy; Constellation; CrossFox=CROSSFOX|FOX CROSS|CROSS FOX; Delivery; Fox; Fusca; Gol; Golf; Kombi; Nivus; Parati; Passat; Pointer; Polo; Santana; Saveiro; Senda; Suran; T-Cross=T CROSS; Taos; Tiguan; Up=VW UP|UP TSI|GOL UP|FOX UP; Vento; Virtus; Voyage; Worker; 7-110=7 110; 8-120=8 120; 8-150=8 150; 13-180=13 180; 14-150=14 150; 17-210=17 210'],
'Volvo': ['VOLVO', '850; FH; FH12; FH13; FH380; FH400; FH460; FM; FMX; NH; NL10; NL12; S40; S70; V40; V70; VM; VM260; VM310; VM330; XC60; XC90'],
'Wuling': ['WULING|WULLING', '1000'],
'Yutong': ['YUTONG', ''],
'Zotye': ['ZOTYE', 'Hunter; Nomad'],
'ZX Auto': ['ZX AUTO|ZXAUTO|GRAND TIGER|G TIGER|TERRALORD', 'Admiral; Grand Tiger=TIGER; Terralord']
};
// Palabras que también son repuestos, medidas o nombres comunes: solo cuentan si la descripción nombra la marca.
const VEHICULOS_AMBIGUOS = /^(CARGO|CLASSIC|COMBO|CURSOR|DELTA|FOCUS|HUNTER|IDEAL|LINEA|MASTER|POINTER|PUNTO|SPACE|TOURING|TRADE|EXPRESS|DELIVERY|WORKER|PREMIUM|PULSE|PRIDE|SONIC|SPARK|CROSS|EXPERT|FAMILY|PREMIO|MIGHTY|ALTER|COMBI|BRAVA|GROOVE|CAPTAIN|EVENTO|VISA|LOGUS|CORONA|COUPE|SIERRA|STAR|PICK UP|P UP|PICKUP|TIGER|STRADA|ORION|MAXIMA|PATROL|COMPACT)$/;

const Vehiculos = (() => {
  const src = a => a.trim().replace(/~/g, '(?:\\d+[-/])*').replace(/ /g, '[ -]?');
  const rx = as => new RegExp('(?:^|[^A-Z0-9.])(?:' + as.map(src).join('|') + ')(?![A-Z0-9]|[.]\\d)');
  const plain = s => s.toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const models = brand => VEHICULOS[brand][1].split(';').filter(Boolean).map(m => {
    const [name, forms] = m.trim().split('=');
    const as = (forms || plain(name)).split('|');
    const free = as.filter(a => /^[A-Z ]{5,}$/.test(a) && !VEHICULOS_AMBIGUOS.test(a));
    // Los modelos que son solo un número (206, 1113…) tienen que venir enseguida de la marca.
    const num = as.every(a => /^\d+$/.test(a));
    return { name, re: rx(as), free: free.length ? rx(free) : null, num };
  });
  const cache = {};
  // Devuelve { all: [repuestos de la marca], models: Map(modelo → repuestos), rest: [sin modelo reconocido] }
  function index(parts, brand) {
    if (cache[brand]) return cache[brand];
    const kw = new RegExp('(?:^|[^A-Z0-9])(?:' + VEHICULOS[brand][0] + ')(?![A-Z0-9])', 'g');
    const ms = models(brand), out = { all: [], models: new Map(), rest: [] };
    for (const p of parts) {
      const t = plain(p[0]);
      let near = '', m; kw.lastIndex = 0;
      while ((m = kw.exec(t))) near += ' ' + t.slice(kw.lastIndex).split('(')[0].slice(0, 26) + ' |';
      const own = near || p[5] === brand, loose = !own && /^Varias/.test(p[5]);
      if (!own && !loose) continue;
      let hit = false;
      for (const x of ms) {
        if (own ? x.re.test(x.num ? near : t) : x.free && x.free.test(t)) {
          hit = true;
          if (!out.models.has(x.name)) out.models.set(x.name, []);
          out.models.get(x.name).push(p);
        }
      }
      if (own || hit) out.all.push(p);
      if (own && !hit) out.rest.push(p);
    }
    return cache[brand] = out;
  }
  return { brands: Object.keys(VEHICULOS), index };
})();
if (typeof module !== 'undefined') module.exports = Vehiculos;

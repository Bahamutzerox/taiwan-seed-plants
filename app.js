// ── Configuration ────────────────────────────────────────────────
const CONFIG = {
  speciesUrl: 'https://raw.githubusercontent.com/Bahamutzerox/taiwan-seed-plants/master/data/species.csv',
  refsUrl:    'https://raw.githubusercontent.com/Bahamutzerox/taiwan-seed-plants/master/data/references.csv',
};

// ── Sample data (fallback) ────────────────────────────────────────
const SAMPLE_SPECIES = [
  { group_cn:'裸子植物', group_lat:'Gymnosperm', family_cn:'蘇鐵科', family_lat:'Cycadaceae', genus_cn:'蘇鐵屬', genus_lat:'Cycas', species_cn:'蘇鐵', species_lat:'Cycas revoluta', author:'Thunb.', is_exotic:'FALSE', notes:'' },
];
const SAMPLE_REFS = [
  { taxon_lat:'Cycas revoluta', citation:'Chang et al. 2022. Divergence With Gene Flow...', doi:'10.3389/fpls.2022.824158' },
];

// ── APG V 科別分組對照表（順序依 Byng et al. 2026 Linear Classification）─
const APG_FAMILY = {
  // 裸子植物
  'Cycadaceae':      { group: 0, ord: '蘇鐵目', order:  1 },
  'Ginkgoaceae':     { group: 0, ord: '銀杏目', order:  2 },
  'Pinaceae':        { group: 0, ord: '松目',   order:  3 },
  'Podocarpaceae':   { group: 0, ord: '松目',   order:  4 },
  'Taxaceae':        { group: 0, ord: '松目',   order:  5 },
  'Cupressaceae':    { group: 0, ord: '松目',   order:  6 },
  'Ephedraceae':     { group: 0, ord: '麻黃目', order:  7 },
  'Gnetaceae':       { group: 0, ord: '麻黃目', order:  8 },

  // 被子植物基群 + 木蘭類（含金魚藻）
  'Cabombaceae':     { group: 1, ord: '睡蓮目',   order:   3 },
  'Nymphaeaceae':    { group: 1, ord: '睡蓮目',   order:   4 },
  'Schisandraceae':  { group: 1, ord: '八角目',   order:   7 },
  'Chloranthaceae':  { group: 1, ord: '金粟蘭目', order:   8 },
  'Aristolochiaceae':{ group: 1, ord: '胡椒目',   order:  11 },
  'Saururaceae':     { group: 1, ord: '胡椒目',   order:  12 },
  'Piperaceae':      { group: 1, ord: '胡椒目',   order:  13 },
  'Myristicaceae':   { group: 1, ord: '木蘭目',   order:  14 },
  'Magnoliaceae':    { group: 1, ord: '木蘭目',   order:  17 },
  'Annonaceae':      { group: 1, ord: '木蘭目',   order:  19 },
  'Hernandiaceae':   { group: 1, ord: '樟目',     order:  23 },
  'Lauraceae':       { group: 1, ord: '樟目',     order:  26 },
  'Ceratophyllaceae':{ group: 1, ord: '金魚藻目', order: 103 },

  // 單子葉植物
  'Acoraceae':       { group: 2, ord: '菖蒲目',   order:  27 },
  'Araceae':         { group: 2, ord: '澤瀉目',   order:  29 },
  'Alismataceae':    { group: 2, ord: '澤瀉目',   order:  30 },
  'Hydrocharitaceae':{ group: 2, ord: '澤瀉目',   order:  32 },
  'Aponogetonaceae': { group: 2, ord: '澤瀉目',   order:  33 },
  'Ruppiaceae':      { group: 2, ord: '澤瀉目',   order:  38 },
  'Cymodoceaceae':   { group: 2, ord: '澤瀉目',   order:  39 },
  'Zosteraceae':     { group: 2, ord: '澤瀉目',   order:  40 },
  'Potamogetonaceae':{ group: 2, ord: '澤瀉目',   order:  41 },
  'Petrosaviaceae':  { group: 2, ord: '櫻井草目', order:  42 },
  'Nartheciaceae':   { group: 2, ord: '薯蕷目',   order:  43 },
  'Burmanniaceae':   { group: 2, ord: '薯蕷目',   order:  44 },
  'Dioscoreaceae':   { group: 2, ord: '薯蕷目',   order:  45 },
  'Triuridaceae':    { group: 2, ord: '露兜樹目', order:  47 },
  'Stemonaceae':     { group: 2, ord: '露兜樹目', order:  48 },
  'Pandanaceae':     { group: 2, ord: '露兜樹目', order:  50 },
  'Melanthiaceae':   { group: 2, ord: '百合目',   order:  53 },
  'Colchicaceae':    { group: 2, ord: '百合目',   order:  56 },
  'Smilacaceae':     { group: 2, ord: '百合目',   order:  59 },
  'Liliaceae':       { group: 2, ord: '百合目',   order:  60 },
  'Orchidaceae':     { group: 2, ord: '天門冬目', order:  61 },
  'Hypoxidaceae':    { group: 2, ord: '天門冬目', order:  66 },
  'Iridaceae':       { group: 2, ord: '天門冬目', order:  69 },
  'Asphodelaceae':   { group: 2, ord: '天門冬目', order:  71 },
  'Amaryllidaceae':  { group: 2, ord: '天門冬目', order:  72 },
  'Asparagaceae':    { group: 2, ord: '天門冬目', order:  73 },
  'Arecaceae':       { group: 2, ord: '棕櫚目',   order:  75 },
  'Pontederiaceae':  { group: 2, ord: '鴨跖草目', order:  76 },
  'Philydraceae':    { group: 2, ord: '鴨跖草目', order:  78 },
  'Commelinaceae':   { group: 2, ord: '鴨跖草目', order:  80 },
  'Musaceae':        { group: 2, ord: '薑目',     order:  81 },
  'Cannaceae':       { group: 2, ord: '薑目',     order:  85 },
  'Marantaceae':     { group: 2, ord: '薑目',     order:  86 },
  'Costaceae':       { group: 2, ord: '薑目',     order:  87 },
  'Zingiberaceae':   { group: 2, ord: '薑目',     order:  88 },
  'Typhaceae':       { group: 2, ord: '禾本目',   order:  89 },
  'Juncaceae':       { group: 2, ord: '禾本目',   order:  93 },
  'Eriocaulaceae':   { group: 2, ord: '禾本目',   order:  95 },
  'Xyridaceae':      { group: 2, ord: '禾本目',   order:  96 },
  'Flagellariaceae': { group: 2, ord: '禾本目',   order:  98 },
  'Cyperaceae':      { group: 2, ord: '禾本目',   order: 100 },
  'Poaceae':         { group: 2, ord: '禾本目',   order: 101 },

  // 真雙子葉植物
  // Ranunculales 毛茛目
  'Papaveraceae':    { group: 3, ord: '毛茛目',    order: 105 },
  'Lardizabalaceae': { group: 3, ord: '毛茛目',    order: 107 },
  'Menispermaceae':  { group: 3, ord: '毛茛目',    order: 108 },
  'Berberidaceae':   { group: 3, ord: '毛茛目',    order: 109 },
  'Ranunculaceae':   { group: 3, ord: '毛茛目',    order: 110 },
  // Proteales 山龍眼目
  'Sabiaceae':       { group: 3, ord: '山龍眼目',  order: 111 },
  'Proteaceae':      { group: 3, ord: '山龍眼目',  order: 114 },
  // Trochodendrales 昆欄樹目
  'Trochodendraceae':{ group: 3, ord: '昆欄樹目',  order: 115 },
  // Buxales 黃楊目
  'Buxaceae':        { group: 3, ord: '黃楊目',    order: 116 },
  // Vitales 葡萄目
  'Vitaceae':        { group: 3, ord: '葡萄目',    order: 120 },
  // Saxifragales 虎耳草目（含 Daphniphyllaceae，APG V 移入本目）
  'Daphniphyllaceae':{ group: 3, ord: '虎耳草目',  order: 124 },
  'Altingiaceae':    { group: 3, ord: '虎耳草目',  order: 126 },
  'Hamamelidaceae':  { group: 3, ord: '虎耳草目',  order: 127 },
  'Iteaceae':        { group: 3, ord: '虎耳草目',  order: 128 },
  'Grossulariaceae': { group: 3, ord: '虎耳草目',  order: 129 },
  'Saxifragaceae':   { group: 3, ord: '虎耳草目',  order: 130 },
  'Haloragaceae':    { group: 3, ord: '虎耳草目',  order: 134 },
  'Crassulaceae':    { group: 3, ord: '虎耳草目',  order: 135 },
  // Crossosomatales 旌節花目
  'Stachyuraceae':   { group: 3, ord: '旌節花目',  order: 140 },
  'Staphyleaceae':   { group: 3, ord: '旌節花目',  order: 142 },
  // Geraniales 牻牛兒苗目
  'Geraniaceae':     { group: 3, ord: '牻牛兒苗目',order: 144 },
  // Zygophyllales 蒺藜目
  'Zygophyllaceae':  { group: 3, ord: '蒺藜目',    order: 146 },
  // Myrtales 桃金孃目
  'Combretaceae':    { group: 3, ord: '桃金孃目',  order: 147 },
  'Lythraceae':      { group: 3, ord: '桃金孃目',  order: 148 },
  'Onagraceae':      { group: 3, ord: '桃金孃目',  order: 149 },
  'Melastomataceae': { group: 3, ord: '桃金孃目',  order: 153 },
  'Myrtaceae':       { group: 3, ord: '桃金孃目',  order: 155 },
  // Fagales 殼斗目
  'Myricaceae':      { group: 3, ord: '殼斗目',    order: 157 },
  'Juglandaceae':    { group: 3, ord: '殼斗目',    order: 158 },
  'Casuarinaceae':   { group: 3, ord: '殼斗目',    order: 159 },
  'Betulaceae':      { group: 3, ord: '殼斗目',    order: 161 },
  'Fagaceae':        { group: 3, ord: '殼斗目',    order: 162 },
  // Fabales 豆目
  'Surianaceae':     { group: 3, ord: '豆目',      order: 163 },
  'Polygalaceae':    { group: 3, ord: '豆目',      order: 164 },
  'Fabaceae':        { group: 3, ord: '豆目',      order: 166 },
  // Cucurbitales 葫蘆目
  'Coriariaceae':    { group: 3, ord: '葫蘆目',    order: 169 },
  'Cucurbitaceae':   { group: 3, ord: '葫蘆目',    order: 170 },
  'Begoniaceae':     { group: 3, ord: '葫蘆目',    order: 173 },
  // Rosales 薔薇目
  'Elaeagnaceae':    { group: 3, ord: '薔薇目',    order: 176 },
  'Rhamnaceae':      { group: 3, ord: '薔薇目',    order: 177 },
  'Ulmaceae':        { group: 3, ord: '薔薇目',    order: 178 },
  'Cannabaceae':     { group: 3, ord: '薔薇目',    order: 179 },
  'Moraceae':        { group: 3, ord: '薔薇目',    order: 180 },
  'Urticaceae':      { group: 3, ord: '薔薇目',    order: 181 },
  'Rosaceae':        { group: 3, ord: '薔薇目',    order: 182 },
  // Celastrales 衛矛目
  'Celastraceae':    { group: 3, ord: '衛矛目',    order: 185 },
  // Malpighiales 金虎尾目
  'Clusiaceae':      { group: 3, ord: '金虎尾目',  order: 194 },
  'Calophyllaceae':  { group: 3, ord: '金虎尾目',  order: 195 },
  'Hypericaceae':    { group: 3, ord: '金虎尾目',  order: 197 },
  'Putranjivaceae':  { group: 3, ord: '金虎尾目',  order: 200 },
  'Elatinaceae':     { group: 3, ord: '金虎尾目',  order: 202 },
  'Malpighiaceae':   { group: 3, ord: '金虎尾目',  order: 203 },
  'Linaceae':        { group: 3, ord: '金虎尾目',  order: 204 },
  'Rhizophoraceae':  { group: 3, ord: '金虎尾目',  order: 206 },
  'Passifloraceae':  { group: 3, ord: '金虎尾目',  order: 217 },
  'Salicaceae':      { group: 3, ord: '金虎尾目',  order: 216 },
  'Violaceae':       { group: 3, ord: '金虎尾目',  order: 218 },
  'Phyllanthaceae':  { group: 3, ord: '金虎尾目',  order: 220 },
  'Euphorbiaceae':   { group: 3, ord: '金虎尾目',  order: 221 },
  // Huerteales 十齒花目
  'Dipentodontaceae':{ group: 3, ord: '十齒花目',  order: 225 },
  // Oxalidales 酢醬草目
  'Connaraceae':     { group: 3, ord: '酢醬草目',  order: 226 },
  'Oxalidaceae':     { group: 3, ord: '酢醬草目',  order: 227 },
  'Elaeocarpaceae':  { group: 3, ord: '酢醬草目',  order: 231 },
  // Sapindales 無患子目
  'Sapindaceae':     { group: 3, ord: '無患子目',  order: 234 },
  'Anacardiaceae':   { group: 3, ord: '無患子目',  order: 237 },
  'Simaroubaceae':   { group: 3, ord: '無患子目',  order: 238 },
  'Rutaceae':        { group: 3, ord: '無患子目',  order: 239 },
  'Meliaceae':       { group: 3, ord: '無患子目',  order: 240 },
  // Brassicales 十字花目
  'Caricaceae':      { group: 3, ord: '十字花目',  order: 242 },
  'Akaniaceae':      { group: 3, ord: '十字花目',  order: 243 },
  'Capparaceae':     { group: 3, ord: '十字花目',  order: 255 },
  'Cleomaceae':      { group: 3, ord: '十字花目',  order: 256 },
  'Brassicaceae':    { group: 3, ord: '十字花目',  order: 257 },
  // Malvales 錦葵目
  'Thymelaeaceae':   { group: 3, ord: '錦葵目',    order: 260 },
  'Muntingiaceae':   { group: 3, ord: '錦葵目',    order: 261 },
  'Malvaceae':       { group: 3, ord: '錦葵目',    order: 267 },
  // Santalales 檀香目
  'Olacaceae':       { group: 3, ord: '檀香目',    order: 270 },
  'Opiliaceae':      { group: 3, ord: '檀香目',    order: 271 },
  'Balanophoraceae': { group: 3, ord: '檀香目',    order: 272 },
  'Santalaceae':     { group: 3, ord: '檀香目',    order: 273 },
  'Schoepfiaceae':   { group: 3, ord: '檀香目',    order: 275 },
  'Loranthaceae':    { group: 3, ord: '檀香目',    order: 276 },
  // Caryophyllales 石竹目
  'Droseraceae':     { group: 3, ord: '石竹目',    order: 277 },
  'Frankeniaceae':   { group: 3, ord: '石竹目',    order: 282 },
  'Plumbaginaceae':  { group: 3, ord: '石竹目',    order: 283 },
  'Polygonaceae':    { group: 3, ord: '石竹目',    order: 284 },
  'Amaranthaceae':   { group: 3, ord: '石竹目',    order: 292 },
  'Caryophyllaceae': { group: 3, ord: '石竹目',    order: 293 },
  'Aizoaceae':       { group: 3, ord: '石竹目',    order: 299 },
  'Phytolaccaceae':  { group: 3, ord: '石竹目',    order: 301 },
  'Petiveriaceae':   { group: 3, ord: '石竹目',    order: 302 },
  'Nyctaginaceae':   { group: 3, ord: '石竹目',    order: 303 },
  'Molluginaceae':   { group: 3, ord: '石竹目',    order: 304 },
  'Basellaceae':     { group: 3, ord: '石竹目',    order: 307 },
  'Talinaceae':      { group: 3, ord: '石竹目',    order: 309 },
  'Portulacaceae':   { group: 3, ord: '石竹目',    order: 311 },
  'Cactaceae':       { group: 3, ord: '石竹目',    order: 312 },
  // Cornales 山茱萸目
  'Cornaceae':       { group: 3, ord: '山茱萸目',  order: 319 },
  'Hydrangeaceae':   { group: 3, ord: '山茱萸目',  order: 320 },
  // Ericales 杜鵑花目
  'Mitrastemonaceae':{ group: 3, ord: '杜鵑花目',  order: 322 },
  'Balsaminaceae':   { group: 3, ord: '杜鵑花目',  order: 325 },
  'Lecythidaceae':   { group: 3, ord: '杜鵑花目',  order: 326 },
  'Ebenaceae':       { group: 3, ord: '杜鵑花目',  order: 329 },
  'Primulaceae':     { group: 3, ord: '杜鵑花目',  order: 330 },
  'Pentaphylacaceae':{ group: 3, ord: '杜鵑花目',  order: 331 },
  'Sapotaceae':      { group: 3, ord: '杜鵑花目',  order: 332 },
  'Theaceae':        { group: 3, ord: '杜鵑花目',  order: 333 },
  'Symplocaceae':    { group: 3, ord: '杜鵑花目',  order: 334 },
  'Styracaceae':     { group: 3, ord: '杜鵑花目',  order: 335 },
  'Diapensiaceae':   { group: 3, ord: '杜鵑花目',  order: 336 },
  'Actinidiaceae':   { group: 3, ord: '杜鵑花目',  order: 338 },
  'Ericaceae':       { group: 3, ord: '杜鵑花目',  order: 341 },
  // Cardiopteridales 心翼果目
  'Stemonuraceae':   { group: 3, ord: '心翼果目',  order: 344 },
  // Garryales 絞木目
  'Garryaceae':      { group: 3, ord: '絞木目',    order: 346 },
  // Aquifoliales 冬青目
  'Helwingiaceae':   { group: 3, ord: '冬青目',    order: 347 },
  'Aquifoliaceae':   { group: 3, ord: '冬青目',    order: 348 },
  // Solanales 茄目
  'Sphenocleaceae':  { group: 3, ord: '茄目',      order: 352 },
  'Hydroleaceae':    { group: 3, ord: '茄目',      order: 353 },
  'Convolvulaceae':  { group: 3, ord: '茄目',      order: 354 },
  'Solanaceae':      { group: 3, ord: '茄目',      order: 355 },
  // Boraginales 紫草目
  'Boraginaceae':    { group: 3, ord: '紫草目',    order: 356 },
  'Coldeniaceae':    { group: 3, ord: '紫草目',    order: 356 },
  'Cordiaceae':      { group: 3, ord: '紫草目',    order: 356 },
  'Ehretiaceae':     { group: 3, ord: '紫草目',    order: 356 },
  'Heliotropiaceae': { group: 3, ord: '紫草目',    order: 356 },
  // Gentianales 龍膽目
  'Gentianaceae':    { group: 3, ord: '龍膽目',    order: 358 },
  'Loganiaceae':     { group: 3, ord: '龍膽目',    order: 359 },
  'Apocynaceae':     { group: 3, ord: '龍膽目',    order: 360 },
  'Rubiaceae':       { group: 3, ord: '龍膽目',    order: 361 },
  // Lamiales 唇形目
  'Carlemanniaceae': { group: 3, ord: '唇形目',    order: 363 },
  'Oleaceae':        { group: 3, ord: '唇形目',    order: 364 },
  'Gesneriaceae':    { group: 3, ord: '唇形目',    order: 366 },
  'Plantaginaceae':  { group: 3, ord: '唇形目',    order: 367 },
  'Linderniaceae':   { group: 3, ord: '唇形目',    order: 369 },
  'Scrophulariaceae':{ group: 3, ord: '唇形目',    order: 370 },
  'Lentibulariaceae':{ group: 3, ord: '唇形目',    order: 372 },
  'Pedaliaceae':     { group: 3, ord: '唇形目',    order: 374 },
  'Acanthaceae':     { group: 3, ord: '唇形目',    order: 375 },
  'Verbenaceae':     { group: 3, ord: '唇形目',    order: 377 },
  'Bignoniaceae':    { group: 3, ord: '唇形目',    order: 379 },
  'Orobanchaceae':   { group: 3, ord: '唇形目',    order: 380 },
  'Lamiaceae':       { group: 3, ord: '唇形目',    order: 381 },
  // Asterales 菊目
  'Campanulaceae':   { group: 3, ord: '菊目',      order: 387 },
  'Stylidiaceae':    { group: 3, ord: '菊目',      order: 388 },
  'Menyanthaceae':   { group: 3, ord: '菊目',      order: 392 },
  'Goodeniaceae':    { group: 3, ord: '菊目',      order: 393 },
  'Asteraceae':      { group: 3, ord: '菊目',      order: 395 },
  // Dipsacales 川續斷目
  'Adoxaceae':       { group: 3, ord: '川續斷目',  order: 399 },
  'Caprifoliaceae':  { group: 3, ord: '川續斷目',  order: 400 },
  // Apiales 繖形目
  'Pittosporaceae':  { group: 3, ord: '繖形目',    order: 404 },
  'Araliaceae':      { group: 3, ord: '繖形目',    order: 405 },
  'Apiaceae':        { group: 3, ord: '繖形目',    order: 407 },
};

const APG_GROUP_NAMES = ['裸子植物', '被子植物基群', '單子葉植物', '真雙子葉植物'];
const APG_GROUP_EN    = ['Gymnosperms', 'Basal Angiosperms', 'Monocots', 'Eudicots'];
const APG_GROUP_ROMAN = ['Ⅰ', 'Ⅱ', 'Ⅲ', 'Ⅳ'];

const APG_ORDER_LAT = {
  '蘇鐵目': 'Cycadales', '銀杏目': 'Ginkgoales', '松目': 'Pinales', '麻黃目': 'Ephedrales',
  '睡蓮目': 'Nymphaeales', '八角目': 'Austrobaileyales', '金粟蘭目': 'Chloranthales',
  '胡椒目': 'Piperales', '木蘭目': 'Magnoliales', '樟目': 'Laurales', '金魚藻目': 'Ceratophyllales',
  '菖蒲目': 'Acorales', '澤瀉目': 'Alismatales', '櫻井草目': 'Petrosaviales',
  '薯蕷目': 'Dioscoreales', '露兜樹目': 'Pandanales', '百合目': 'Liliales',
  '天門冬目': 'Asparagales', '棕櫚目': 'Arecales', '鴨跖草目': 'Commelinales',
  '禾本目': 'Poales', '薑目': 'Zingiberales',
  '毛茛目': 'Ranunculales', '山龍眼目': 'Proteales', '昆欄樹目': 'Trochodendrales',
  '黃楊目': 'Buxales', '虎耳草目': 'Saxifragales',
  '葡萄目': 'Vitales', '蒺藜目': 'Zygophyllales', '衛矛目': 'Celastrales',
  '酢醬草目': 'Oxalidales', '金虎尾目': 'Malpighiales', '豆目': 'Fabales',
  '薔薇目': 'Rosales', '葫蘆目': 'Cucurbitales', '殼斗目': 'Fagales',
  '牻牛兒苗目': 'Geraniales', '桃金孃目': 'Myrtales', '旌節花目': 'Crossosomatales',
  '十齒花目': 'Huerteales', '十字花目': 'Brassicales', '錦葵目': 'Malvales',
  '無患子目': 'Sapindales', '檀香目': 'Santalales', '石竹目': 'Caryophyllales',
  '山茱萸目': 'Cornales', '杜鵑花目': 'Ericales',
  '心翼果目': 'Cardiopteridales', '絞木目': 'Garryales', '冬青目': 'Aquifoliales',
  '茄目': 'Solanales', '紫草目': 'Boraginales', '龍膽目': 'Gentianales',
  '唇形目': 'Lamiales', '菊目': 'Asterales', '川續斷目': 'Dipsacales', '繖形目': 'Apiales',
};

function getApgInfo(familyLat) {
  return APG_FAMILY[familyLat] || { group: 3, order: 999 };
}

// ── State ────────────────────────────────────────────────────────
let allSpecies = [];
let allRefs    = [];
let query      = '';
let showNative = true;
let showExotic = true;

// ── DOM refs ──────────────────────────────────────────────────────
const searchInput  = document.getElementById('search-input');
const clearBtn     = document.getElementById('clear-search');
const filterNative = document.getElementById('filter-native');
const filterExotic = document.getElementById('filter-exotic');
const chipNative   = document.getElementById('chip-native');
const chipExotic   = document.getElementById('chip-exotic');
const checklistEl  = document.getElementById('checklist');
const noResultsEl  = document.getElementById('no-results');
const searchTermEl = document.getElementById('search-term');
const statsEl      = document.getElementById('stats');
const loadingEl    = document.getElementById('loading');
const sidebarEl    = document.getElementById('family-sidebar');
const stickyBar    = document.getElementById('td-stickybar');

// ── Scroll: sticky bar + active family ───────────────────────────
window.addEventListener('scroll', () => {
  // Sticky bar is always visible (no hero), so just track active family
  const fams = document.querySelectorAll('.td-family');
  let current = null;
  for (const f of fams) {
    const r = f.getBoundingClientRect();
    if (r.top < 80) current = f.dataset.familyLat;
    else break;
  }
  // Update sidebar active link
  document.querySelectorAll('.td-side-fam').forEach(a => {
    const isActive = a.getAttribute('href') === '#fam-' + current;
    a.classList.toggle('td-side-fam--active', isActive);
  });
}, { passive: true });

// ── Data loading ──────────────────────────────────────────────────
async function loadData() {
  try {
    const [speciesData, refsData] = await Promise.all([
      fetchCSV(CONFIG.speciesUrl),
      fetchCSV(CONFIG.refsUrl),
    ]);
    allSpecies = speciesData;
    allRefs    = refsData;
  } catch (err) {
    console.warn('無法載入資料，改用示範資料。', err);
    allSpecies = SAMPLE_SPECIES;
    allRefs    = SAMPLE_REFS;
  }
  loadingEl.classList.add('hidden');
  render();
}

function fetchCSV(url) {
  return new Promise((resolve, reject) => {
    Papa.parse(url, {
      download: true, header: true, skipEmptyLines: true,
      complete: r => resolve(r.data),
      error: reject,
    });
  });
}

// ── Data grouping ─────────────────────────────────────────────────
function buildHierarchy(species, refs) {
  const refsByTaxon = new Map();
  for (const ref of refs) {
    const key = (ref.taxon_lat ?? ref.species_lat ?? '').trim();
    if (!key) continue;
    if (!refsByTaxon.has(key)) refsByTaxon.set(key, []);
    refsByTaxon.get(key).push(ref);
  }

  const familyMap = new Map();
  for (const sp of species) {
    if (!sp.family_lat?.trim() && !sp.family_cn?.trim()) continue;
    const fKey = sp.family_lat?.trim() || sp.family_cn?.trim() || '';
    if (!familyMap.has(fKey)) {
      familyMap.set(fKey, { cn: sp.family_cn?.trim() || '', lat: fKey, genera: new Map(), refs: refsByTaxon.get(fKey) || [] });
    }
    const family = familyMap.get(fKey);
    const geKey  = sp.genus_lat?.trim() || '';
    if (!family.genera.has(geKey)) {
      family.genera.set(geKey, { cn: sp.genus_cn?.trim() || '', lat: geKey, species: [], refs: refsByTaxon.get(geKey) || [] });
    }
    const spRefs    = refsByTaxon.get(sp.species_lat?.trim()) || [];
    const fullLat   = sp.species_lat?.trim() || '';
    const rankSplit = fullLat.match(/^(.*?)\s+((?:var|subsp|f)\.)\s+(\S+)(.*)$/);
    const isAutonym = rankSplit && rankSplit[1].split(/\s+/).pop() === rankSplit[3] && !rankSplit[4].trim();
    family.genera.get(geKey).species.push({
      cn: sp.species_cn?.trim() || '', lat: fullLat,
      latBase: isAutonym ? rankSplit[1] : null,
      latInfra: isAutonym ? (rankSplit[2] + ' ' + rankSplit[3] + rankSplit[4]) : null,
      author: sp.author?.trim() || '', isExotic: sp.is_exotic?.trim().toUpperCase() === 'TRUE',
      notes: sp.notes?.trim() || '', refs: spRefs,
      familyCn: sp.family_cn?.trim() || '', familyLat: fKey,
      genusCn: sp.genus_cn?.trim() || '', genusLat: geKey,
    });
  }

  const apgGroups = APG_GROUP_NAMES.map((cn, i) => ({ cn, en: APG_GROUP_EN[i], families: [] }));
  for (const [, family] of familyMap) {
    const info = getApgInfo(family.lat);
    apgGroups[info.group].families.push({ ...family, apgOrder: info.order });
  }
  for (const group of apgGroups) {
    group.families.sort((a, b) => a.apgOrder - b.apgOrder);
  }
  return apgGroups;
}

// ── Text helpers ──────────────────────────────────────────────────
function matchesQuery(sp, q) {
  if (!q) return true;
  const low = q.toLowerCase();
  return sp.cn.toLowerCase().includes(low)
      || sp.lat.toLowerCase().includes(low)
      || sp.genusCn.toLowerCase().includes(low)
      || sp.genusLat.toLowerCase().includes(low)
      || sp.familyCn.toLowerCase().includes(low)
      || sp.familyLat.toLowerCase().includes(low);
}

function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function highlight(text, q) {
  if (!q) return escHtml(text);
  const safeQ = escHtml(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return escHtml(text).replace(new RegExp(`(${safeQ})`, 'gi'), '<mark>$1</mark>');
}

function formatLat(text, q) {
  const parts = text.split(/\b(var\.|subsp\.|f\.|ex)(?=\s|$)/);
  return parts.map(p =>
    /^(var\.|subsp\.|f\.|ex)$/.test(p)
      ? `<span class="lat-abbr">${escHtml(p)}</span>`
      : highlight(p, q)
  ).join('');
}


function pad2(n) { return String(n).padStart(2, '0'); }

// ── Sidebar rendering ─────────────────────────────────────────────
function renderSidebar(apgGroups, visibleFamilyLats) {
  if (!sidebarEl) return;
  let html = `<div class="td-side-label">
    <span class="td-side-label-num">索 引</span>
    <span class="td-side-label-en">Index — by family</span>
  </div>`;

  for (const group of apgGroups) {
    const visible = group.families.filter(f => visibleFamilyLats.has(f.lat));
    if (!visible.length) continue;

    html += `<div class="td-side-group">
      <div class="td-side-group-title">
        <span class="td-side-group-cn">${escHtml(group.cn)}</span>
        <span class="td-side-group-en">${escHtml(group.en)}</span>
      </div>`;

    // Group by order
    const orderMap = new Map();
    for (const f of visible) {
      const ordName = getApgInfo(f.lat).ord || '';
      if (!orderMap.has(ordName)) orderMap.set(ordName, []);
      orderMap.get(ordName).push(f);
    }
    for (const [ordName, families] of orderMap) {
      if (ordName) {
        const ordLat = APG_ORDER_LAT[ordName] || '';
        html += `<div class="td-side-order-block">
          <div class="td-side-order">
            <span class="td-side-order-cn">${escHtml(ordName)}</span>
            <span class="td-side-order-lat">${escHtml(ordLat)}</span>
          </div>`;
      }
      for (const f of families) {
        html += `<a class="td-side-fam" href="#fam-${escHtml(f.lat)}">
          <span class="td-side-fam-cn">${escHtml(f.cn)}</span>
          <span class="td-side-fam-lat">${escHtml(f.lat)}</span>
        </a>`;
      }
      if (ordName) html += `</div>`;
    }
    html += `</div>`;
  }
  sidebarEl.innerHTML = html;
}

// ── Main render ───────────────────────────────────────────────────
function render() {
  const apgGroups = buildHierarchy(allSpecies, allRefs);
  const q = query.trim();
  let totalVisible = 0, familyCount = 0, genusCount = 0;
  let html = '';
  const visibleFamilyLats = new Set();

  for (let gi = 0; gi < apgGroups.length; gi++) {
    const group = apgGroups[gi];
    let groupHtml = '';
    let groupFamNum = 0;

    for (const family of group.families) {
      let familyHtml = '', familyVisible = false, genusNum = 0;

      for (const [, genus] of family.genera) {
        let genusSp = '', spNum = 0;

        for (const sp of genus.species) {
          if (sp.isExotic && !showExotic) continue;
          if (!sp.isExotic && !showNative) continue;
          if (!matchesQuery(sp, q)) continue;

          spNum++;
          totalVisible++;

          const hasRefs    = sp.refs.length > 0;
          const exoticMark = sp.isExotic ? `<span class="td-ex-mark" title="外來種">＊</span>` : '';
          const refTog     = hasRefs ? `<span class="td-ref-tog" aria-hidden="true">▾</span>` : '';

          const refsHtml = hasRefs
            ? `<div class="td-refs">${sp.refs.map(r => {
                const doi = r.doi?.trim()
                  ? ` <a class="td-doi" href="https://doi.org/${escHtml(r.doi.trim())}" target="_blank" rel="noopener">DOI&nbsp;↗</a>`
                  : '';
                return `<div class="td-ref"><span class="td-ref-cite">${escHtml(r.citation || '')}</span>${doi}</div>`;
              }).join('')}</div>`
            : '';

          genusSp += `
<li class="td-sp${hasRefs ? ' has-refs' : ''}">
  <div class="td-sp-line">
    <span class="td-sp-num">${pad2(spNum)}</span>
    <span class="td-sp-bullet" aria-hidden="true">·</span>
    <span class="td-sp-cn">${highlight(sp.cn, q)}</span>
    <span class="td-sp-lat">${formatLat(sp.latBase ?? sp.lat, q)}</span>
    <span class="td-sp-suffix">
      <span class="td-sp-author">${escHtml(sp.author)}</span>
      ${sp.latInfra ? `<span class="td-sp-lat">${formatLat(sp.latInfra, q)}</span>` : ''}
      ${exoticMark}${refTog}
    </span>
  </div>
  ${refsHtml}
  ${sp.notes.startsWith('※') ? `<p class="td-sp-note">${escHtml(sp.notes)}</p>` : ''}
</li>`;
        }

        if (spNum > 0) {
          genusNum++;
          genusCount++;
          familyVisible = true;
          const genusRefsTog = genus.refs.length > 0
            ? `<button class="td-genus-refs-tog" aria-expanded="false">文獻 <span class="td-genus-refs-arrow" aria-hidden="true">▾</span></button>`
            : '';
          const genusRefsHtml = genus.refs.length > 0
            ? `<div class="td-genus-refs">${genus.refs.map(r => {
                const doi = r.doi?.trim()
                  ? ` <a class="td-doi" href="https://doi.org/${escHtml(r.doi.trim())}" target="_blank" rel="noopener">DOI&nbsp;↗</a>`
                  : '';
                return `<div class="td-ref"><span class="td-ref-cite">${escHtml(r.citation || '')}</span>${doi}</div>`;
              }).join('')}</div>`
            : '';
          familyHtml += `
<div class="td-genus">
  <div class="td-genus-title">
    <span class="td-genus-num">${pad2(genusNum)}</span>
    <span class="td-genus-cn">${escHtml(genus.cn)}</span>
    <em class="td-genus-lat">${escHtml(genus.lat)}</em>
    ${genusRefsTog}
  </div>
  ${genusRefsHtml}
  <ol class="td-sp-list">${genusSp}</ol>
</div>`;
        }
      }

      if (familyVisible) {
        groupFamNum++;
        familyCount++;
        visibleFamilyLats.add(family.lat);

        // Count genera and species in this family for display
        let famGenCount = 0, famSpCount = 0;
        for (const [, g] of family.genera) {
          const visible = g.species.filter(sp =>
            (sp.isExotic ? showExotic : showNative) && matchesQuery(sp, q)
          );
          if (visible.length) { famGenCount++; famSpCount += visible.length; }
        }

        const famRefsTog = family.refs.length > 0
          ? `<button class="td-fam-refs-tog" aria-expanded="false">文獻 <span class="td-fam-refs-arrow" aria-hidden="true">▾</span></button>`
          : `<span></span>`;
        const famRefsHtml = family.refs.length > 0
          ? `<div class="td-fam-refs">${family.refs.map(r => {
              const doi = r.doi?.trim()
                ? ` <a class="td-doi" href="https://doi.org/${escHtml(r.doi.trim())}" target="_blank" rel="noopener">DOI&nbsp;↗</a>`
                : '';
              return `<div class="td-ref"><span class="td-ref-cite">${escHtml(r.citation || '')}</span>${doi}</div>`;
            }).join('')}</div>`
          : '';

        groupHtml += `
<section class="td-family" id="fam-${escHtml(family.lat)}" data-family-lat="${escHtml(family.lat)}">
  <header class="td-fam-header">
    <span class="td-fam-num">第 ${pad2(familyCount)} 科</span>
    <span class="td-fam-title">
      <span class="td-fam-cn">${escHtml(family.cn)}</span>
      <span class="td-fam-lat">${escHtml(family.lat)}</span>
    </span>
    <span class="td-fam-count">${famGenCount} 屬 · ${famSpCount} 種</span>
    ${famRefsTog}
    <span class="td-fam-tog" aria-hidden="true">▾</span>
  </header>
  <div class="td-fam-content">${famRefsHtml}${familyHtml}</div>
</section>`;
      }
    }

    if (groupFamNum > 0) {
      html += `
<section class="td-higher-group">
  <header class="td-higher-head">
    <h2 class="td-higher-cn">${escHtml(group.cn)}</h2>
    <span class="td-higher-en">${escHtml(group.en)}</span>
    <span class="td-higher-no">PART · ${APG_GROUP_ROMAN[gi]}</span>
  </header>
  ${groupHtml}
</section>`;
    }
  }

  checklistEl.innerHTML = html;
  checklistEl.classList.toggle('hidden', totalVisible === 0);
  noResultsEl.classList.toggle('hidden', totalVisible > 0);
  if (searchTermEl) searchTermEl.textContent = q;

  statsEl.textContent = q
    ? `搜尋結果 ${familyCount} 科 · ${genusCount} 屬 · ${totalVisible} 種`
    : `共 ${familyCount} 科 · ${genusCount} 屬 · ${totalVisible} 種`;

  renderSidebar(apgGroups, visibleFamilyLats);
  attachEvents();
}

// ── Event delegation ──────────────────────────────────────────────
function attachEvents() {
  document.querySelectorAll('.td-fam-header').forEach(header => {
    header.addEventListener('click', () => {
      header.closest('.td-family').classList.toggle('collapsed');
    });
  });

  document.querySelectorAll('.td-fam-refs-tog').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const family = btn.closest('.td-family');
      const open = family.classList.toggle('refs-open');
      btn.setAttribute('aria-expanded', open);
    });
  });

  document.querySelectorAll('.td-genus-refs-tog').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const genus = btn.closest('.td-genus');
      const open = genus.classList.toggle('refs-open');
      btn.setAttribute('aria-expanded', open);
    });
  });

  document.querySelectorAll('.td-sp.has-refs .td-sp-line').forEach(line => {
    line.addEventListener('click', () => {
      line.closest('.td-sp').classList.toggle('open');
    });
  });

  // Sidebar family links: scroll without touching the URL hash
  document.querySelectorAll('.td-side-fam').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(a.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

// ── Input listeners ───────────────────────────────────────────────
let debounceTimer;
searchInput.addEventListener('input', () => {
  query = searchInput.value;
  clearBtn.classList.toggle('hidden', !query);
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(render, 200);
});

clearBtn.addEventListener('click', () => {
  searchInput.value = '';
  query = '';
  clearBtn.classList.add('hidden');
  render();
  searchInput.focus();
});

filterNative.addEventListener('change', () => {
  showNative = filterNative.checked;
  chipNative.classList.toggle('on', showNative);
  render();
});

filterExotic.addEventListener('change', () => {
  showExotic = filterExotic.checked;
  chipExotic.classList.toggle('on', showExotic);
  render();
});

// Smooth scroll for sidebar wheel
if (sidebarEl) {
  sidebarEl.addEventListener('wheel', e => {
    const atTop    = sidebarEl.scrollTop === 0 && e.deltaY < 0;
    const atBottom = sidebarEl.scrollTop + sidebarEl.clientHeight >= sidebarEl.scrollHeight && e.deltaY > 0;
    if (!atTop && !atBottom) {
      e.preventDefault();
      sidebarEl.scrollTop += e.deltaY;
    }
  }, { passive: false });
}

// ── Boot ──────────────────────────────────────────────────────────
loadData();

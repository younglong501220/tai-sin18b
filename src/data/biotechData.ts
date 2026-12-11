import labImg from '/src/assets/images/scene_biotech_lab_1796995841865.jpg';
import vitalityImg from '/src/assets/images/scene_healthy_vitality_1796995843849.jpg';
import botanicalImg from '/src/assets/images/scene_botanical_extracts_1796995843866.jpg';
import petImg from '/src/assets/images/scene_pet_vitality_1796995842404.jpg';
import farmImg from '/src/assets/images/scene_sustainable_farm_1796995843575.jpg';
import aquaImg from '/src/assets/images/scene_pure_aquaculture_1796995845342.jpg';

export const SCENES = {
  lab: labImg,
  vitality: vitalityImg,
  botanical: botanicalImg,
  pet: petImg,
  farm: farmImg,
  aqua: aquaImg,
};

export interface EcosystemItem {
  id: number;
  tag: string;
  title: string;
  en: string;
  desc: string;
  highlights: { k: string; v: string }[];
  ctaText: string;
  ctaHref: string;
  image: string;
  alt: string;
}

export const ECOSYSTEMS: EcosystemItem[] = [
  {
    id: 0,
    tag: '01 · Human Biotech Supplements',
    title: '人體保健生技食品系列',
    en: 'Biotech Foods',
    desc: '嚴選國際專利菌株、天然植萃菁華與高吸收率油萃配方，涵蓋代謝消化、循環保護、好眠養顏、骨骼關節與男女專屬調理，共 18 項科學實證配方。',
    highlights: [
      { k: '專利發酵技術', v: '12種複合益生菌、專利酵母NMN、固態培養牛樟芝' },
      { k: '國際高純度原料', v: '挪威EPAX® rTG魚油、德國療肺草、秘魯印加果油' },
    ],
    ctaText: '瀏覽 18 項生技食品',
    ctaHref: '#biotech-foods',
    image: SCENES.vitality,
    alt: '陽光公園中健康散步的自然生活實景',
  },
  {
    id: 1,
    tag: '02 · Pet Supplements',
    title: '寵物微生態與關節保健',
    en: 'Pet Supplements',
    desc: '專為犬貓、鳥類與伴侶動物研發的非人用高機能生技配方。以高單位活菌維持腸道平衡與毛髮亮麗，搭配 11 合 1 黃金關節精華守護行動力。',
    highlights: [
      { k: '寵益益生菌', v: '高單位活菌 ≥ 200億 CFU/g · 雙益生元守護' },
      { k: '寵益固鈣旺', v: '專利蛋殼膜(NEM) × 綠唇貝粉 × 第II型膠原蛋白' },
    ],
    ctaText: '查看寵物專用配方',
    ctaHref: '#pet-scene',
    image: SCENES.pet,
    alt: '黃金獵犬與虎斑貓在陽光草地上的健康活力實景',
  },
  {
    id: 2,
    tag: '03 · Livestock Solutions',
    title: '畜產高效生物製劑',
    en: 'Livestock Solutions',
    desc: '由畜產養殖與微生物專家團隊精心研製「優利康綜合益生菌」，融合多元活性酵素與必需胺基酸，優化腸道吸收、強化自我免疫力並減少牧場環境臭味。',
    highlights: [
      { k: '複合功能菌株', v: '納豆芽孢桿菌、枯草芽孢桿菌、乳酸菌、硝化菌、酵母菌' },
      { k: '永續養殖效能', v: '促進育成生長性能 · 降低排泄物氨氣與臭味' },
    ],
    ctaText: '探索畜產製劑詳情',
    ctaHref: '#agri-aqua',
    image: SCENES.farm,
    alt: '晨光草地牧場牛群與永續綠地實景',
  },
  {
    id: 3,
    tag: '04 · Agriculture Biotechnology',
    title: '農業植物專用天然生物製劑',
    en: 'Agriculture Plants',
    desc: '「富力康 Fully Come」專為作物效能調理與優化設計，結合多種芽孢菌、微生態素、植物必需胺基酸與沸石粉，活化土壤微環境並提升作物抗逆力。',
    highlights: [
      { k: '土壤活化調理', v: '促進根系營養吸收 · 豐富腐植化有機基質' },
      { k: '優化作物產能', v: '維持植物天然抵抗力 · 打造友善永續農法' },
    ],
    ctaText: '查看農業植物配方',
    ctaHref: '#agri-aqua',
    image: SCENES.botanical,
    alt: '新鮮草本植萃與天然金黃油滴近拍實景',
  },
  {
    id: 4,
    tag: '05 · Aquaculture Bio-tech',
    title: '水產養殖微生態環境改良劑',
    en: 'Aquaculture Products',
    desc: '台灣專業級水產專用「善利康 Sunny Come」，以多機能綜合益生菌群與精純發酵代謝產物，同步改良養殖水質與守護魚蝦腸道機能，穩定育成表現。',
    highlights: [
      { k: '水質環境改良', v: '分解有機沉積物 · 維持清澈穩定的生態水色' },
      { k: '魚蝦生理調節', v: '腸道機能保養 · 提升養殖存活率與育成品質' },
    ],
    ctaText: '查看水產養殖方案',
    ctaHref: '#agri-aqua',
    image: SCENES.aqua,
    alt: '清澈陽光折射的純淨生態水產水域與魚群實景',
  },
];

export type FoodCategory = 'all' | 'digest' | 'vitality' | 'sleep' | 'focus' | 'gender';

export interface BiotechFoodItem {
  id: number;
  cn: string;
  en: string;
  cat: Exclude<FoodCategory, 'all'>;
  catLabel: string;
  spec: string;
  backdrop: string;
  functions: string[];
  ingredients: { label: string; detail: string }[];
  notice: string;
}

export const FOOD_CATEGORIES: { id: FoodCategory; label: string }[] = [
  { id: 'all', label: '全部 18 項' },
  { id: 'digest', label: '代謝與消化道' },
  { id: 'vitality', label: '循環活力與滋補' },
  { id: 'sleep', label: '舒壓好眠與養顏' },
  { id: 'focus', label: '骨骼・晶亮・呼吸' },
  { id: 'gender', label: '男女專屬調理' },
];

export const BIOTECH_FOODS: BiotechFoodItem[] = [
  {
    id: 1,
    cn: '克醣寧',
    en: 'Ko Tang Ling',
    cat: 'digest',
    catLabel: '代謝與消化道',
    spec: '單顆 500mg · 每瓶 60 顆',
    backdrop: SCENES.botanical,
    functions: ['幫助消化', '調整體質', '健康維持', '促進新陳代謝'],
    ingredients: [
      { label: '植萃核心', detail: '苦瓜胜肽、葫蘆巴萃取物、巴拿巴萃取物、武靴葉萃取物' },
      { label: '代謝輔助', detail: '菊苣纖維、酵母鉻、澱粉分解酵素' },
    ],
    notice: '本品為生技食品，多食無益。',
  },
  {
    id: 2,
    cn: '活力益生菌',
    en: 'Vitality Probiotics',
    cat: 'digest',
    catLabel: '代謝與消化道',
    spec: '單顆 500mg · 每瓶 60 顆',
    backdrop: SCENES.lab,
    functions: ['調整體質', '維持消化道機能', '改變細菌叢生態', '使排便順暢'],
    ingredients: [
      {
        label: '12種複合益生菌',
        detail: '凝結芽孢乳酸桿菌、雷特氏B菌、比菲德氏菌、龍根菌、短雙歧桿菌、鼠李糖桿菌、副乾酪乳酸桿菌、嗜酸乳酸桿菌、乾酪乳酸桿菌、植物乳桿菌、羅氏乳桿菌、嗜熱鏈球菌',
      },
      {
        label: '綜合植物酵素粉',
        detail: '果寡糖、澱粉/蛋白/脂肪/乳糖/纖維分解酵素、異麥芽寡糖',
      },
      { label: '優質益生元', detail: '菊苣纖維' },
    ],
    notice: '本品為生技食品，多食無益。本產品含有牛奶、大豆及其製品（益生菌培養基來源），不適合對其過敏體質者食用。',
  },
  {
    id: 3,
    cn: '護衛康',
    en: 'Guard Kang',
    cat: 'digest',
    catLabel: '代謝與消化道',
    spec: '單顆 600mg · 每瓶 60 顆',
    backdrop: SCENES.botanical,
    functions: ['調整體質', '健康維持', '幫助維持消化道機能', '幫助消化'],
    ingredients: [
      { label: '護衛黃金組', detail: '高麗菜濃縮粉、牛蒡粉' },
      { label: '消化酵素群', detail: '鳳梨莖萃取粉、木瓜酵素' },
      {
        label: '七大複合乳酸菌',
        detail: '植物乳桿菌、鼠李糖乳桿菌、乾酪乳桿菌、乳酸乳球菌、乳酸雙歧桿菌、嗜酸乳桿菌、兩歧雙歧桿菌',
      },
      { label: '基質輔助', detail: '乳糖、菊糖、麥芽糊精、玉米澱粉' },
    ],
    notice: '本品為生技食品，多食無益。本產品含有牛奶製品（乳糖），不適合對其過敏體質者食用。',
  },
  {
    id: 4,
    cn: '樂清魚油',
    en: 'Le Qing Fish Oil',
    cat: 'vitality',
    catLabel: '循環活力與滋補',
    spec: '單顆 700mg · 每瓶 60 顆 · DHA 33% / EPA 50% / Omega-3 > 94% / rTG > 93%',
    backdrop: SCENES.aqua,
    functions: ['幫助入睡', '降火氣', '高活性 rTG 吸收'],
    ingredients: [
      { label: '挪威頂級來源', detail: '挪威 EPAX® rTG 高活性魚油（Omega-3 > 94%、rTG 量 > 93%）' },
      { label: '深海協同油萃', detail: '日本鮫魚肝油' },
      { label: '抗氧化守護', detail: '維生素E（抗氧化劑）' },
    ],
    notice: '本品為生技食品，多食無益。本產品含有魚類及其製品，不適合對其過敏體質者食用。',
  },
  {
    id: 5,
    cn: '固鈣勇',
    en: 'Gu Gai Yong',
    cat: 'focus',
    catLabel: '骨骼・晶亮・呼吸',
    spec: '單顆 1200mg（高單位）· 每瓶 50 顆',
    backdrop: SCENES.vitality,
    functions: ['幫助牙齒骨骼正常發育', '健康維持', '行動靈活關鍵'],
    ingredients: [
      { label: '強健結構組', detail: '專利蛋殼膜、檸檬酸鈣、碳酸鈣、氧化鎂' },
      { label: '活動靈活組', detail: 'MSM、葡萄糖胺鹽酸鹽、鯊魚軟骨素、第II型膠原蛋白、綠唇貝粉末' },
      { label: '草本舒緩組', detail: '薑黃萃取粉末、鳳梨酵素' },
    ],
    notice: '本品為生技食品，多食無益。本產品含有甲殼類（葡萄糖胺）、魚類（軟骨素）、蛋類（蛋殼膜），孕婦、哺乳婦女食用前請諮詢醫師。',
  },
  {
    id: 6,
    cn: '明亮',
    en: 'Lutein Complex',
    cat: 'focus',
    catLabel: '骨骼・晶亮・呼吸',
    spec: '單顆 500mg · 每瓶 60 顆',
    backdrop: SCENES.botanical,
    functions: ['幫助消化', '調整體質', '健康維持', '促進新陳代謝'],
    ingredients: [
      { label: '核心守護', detail: '金盞花萃取物（含葉黃素）、藻類DHA' },
      { label: '漿果菁華', detail: '山桑子萃取粉、葡萄籽萃取物' },
      { label: '草本調理', detail: '小米草萃取粉、枸杞萃取粉、決明子萃取粉' },
    ],
    notice: '本品為生技食品，多食無益。',
  },
  {
    id: 7,
    cn: '專利酵母 NMN',
    en: 'NMN Compound',
    cat: 'sleep',
    catLabel: '舒壓好眠與養顏',
    spec: '單顆 600mg · 每瓶 60 顆',
    backdrop: SCENES.lab,
    functions: ['調整體質', '幫助入睡', '健康維持'],
    ingredients: [
      { label: '能量核心', detail: '純天然專利型啤酒酵母粉（含 β-菸醯胺單核苷酸 NMN）' },
      { label: '黑鑽修復', detail: '黑松露子實體萃取粉（極致奢華修復因子）' },
      { label: '亮顏守護', detail: '水溶性酵母粉（含穀胱甘肽）' },
      { label: '營養基底', detail: '埔鹽花粉、酵母粉、玉米澱粉、乳糖' },
    ],
    notice: '本品為生技食品，多食無益。對穀胱甘肽過敏者、孕婦、哺乳婦女及嬰幼兒應避免食用。本產品含有牛奶製品（乳糖）。',
  },
  {
    id: 8,
    cn: '牛樟芝',
    en: 'Antrodia Cinnamomea',
    cat: 'vitality',
    catLabel: '循環活力與滋補',
    spec: '單顆 500mg · 每瓶 60 顆 · 三萜 49% / 多醣體 10%',
    backdrop: SCENES.lab,
    functions: ['調整體質', '增強體力', '精神旺盛', '幫助入睡'],
    ingredients: [
      { label: '高純度單一配方', detail: '牛樟芝固態培養菌絲體粉末（含三萜佔49%，多醣體佔10%）' },
    ],
    notice: '法規強制警語：嬰幼兒、孕婦、哺餵母乳者，如欲食用本產品，請諮詢醫師或醫療專業人員。',
  },
  {
    id: 9,
    cn: '麗保清',
    en: 'Lypo Qing',
    cat: 'vitality',
    catLabel: '循環活力與滋補',
    spec: '單顆 500mg · 每瓶 60 顆',
    backdrop: SCENES.botanical,
    functions: ['調節生理機能', '幫助入睡', '循環健康', '淨化守護'],
    ingredients: [
      { label: '淨化循環黃金配方', detail: '紅麴粉、納豆醱酵物（含納豆激酶）、Monacolin K' },
      { label: '草本協同能量', detail: '紅景天萃取粉、丹參萃取粉、山楂萃取粉、輔酶Q10' },
    ],
    notice: '法規強制警語：15歲以下小孩、懷孕或哺乳期間婦女及服用抗凝血藥品（warfarin）之病患，不宜食用。',
  },
  {
    id: 10,
    cn: '芝麻素',
    en: 'Sesamin',
    cat: 'sleep',
    catLabel: '舒壓好眠與養顏',
    spec: '單顆 350mg · 每瓶 60 顆',
    backdrop: SCENES.vitality,
    functions: ['幫助入睡', '青春美麗'],
    ingredients: [
      { label: '多重活性油萃', detail: '日本芝麻素（Sesamin）、亞麻籽油（Omega-3）、米糠油（穀維素）、魚油（DHA/EPA）' },
      { label: '皇室美顏配方', detail: '蜂王乳、維生素E（抗氧化）' },
    ],
    notice: '本品為生技食品，多食無益。本產品含有芝麻、魚類及其製品，不適合對其過敏體質者食用。',
  },
  {
    id: 11,
    cn: '攝護適（南瓜籽蔓越莓複方）',
    en: 'Prosta-Comfort',
    cat: 'gender',
    catLabel: '男女專屬調理',
    spec: '單顆 500mg · 每瓶 60 顆',
    backdrop: SCENES.botanical,
    functions: ['調節生理機能', '幫助入睡', '男性生理平衡設計'],
    ingredients: [
      { label: '男性調節核心', detail: '南瓜籽萃取物、蔓越莓萃取物、茄紅素' },
      { label: '優質油萃與草本', detail: '亞麻籽油、琉璃苣油、紫花苜蓿、玉米鬚萃取物' },
    ],
    notice: '本品為生技食品，多食無益。本產品不適合對其成分過敏體質者食用。',
  },
  {
    id: 12,
    cn: '療肺草複方',
    en: 'Lung Herb Complex',
    cat: 'focus',
    catLabel: '骨骼・晶亮・呼吸',
    spec: '單顆 500mg · 每瓶 60 顆',
    backdrop: SCENES.botanical,
    functions: ['調整體質', '健康維持', '呼吸順暢清新守護'],
    ingredients: [
      { label: '核心守護', detail: '療肺草萃取物（德國進口）、專利百里香萃取物' },
      { label: '漢方淨化', detail: '金銀花萃取物、草珊瑚萃取物、魚腥草萃取物、甘草萃取物' },
    ],
    notice: '本品為生技食品，多食無益。',
  },
  {
    id: 13,
    cn: '珍蟲草',
    en: 'Treasured Cordyceps',
    cat: 'vitality',
    catLabel: '循環活力與滋補',
    spec: '單顆 500mg · 每包 60 顆',
    backdrop: SCENES.lab,
    functions: ['調整體質', '滋補強身', '增強體力', '精神旺盛'],
    ingredients: [
      { label: '高純度滋補強身菁華', detail: '冬蟲夏草菌絲體粉末、蛹蟲草子實體粉末' },
    ],
    notice: '本品含有蛹蟲草子實體，不建議嬰幼兒、兒童、孕婦與真菌過敏者食用。',
  },
  {
    id: 14,
    cn: '優紅素',
    en: 'Red Supplement',
    cat: 'vitality',
    catLabel: '循環活力與滋補',
    spec: '單顆 500mg · 每瓶 100 顆（超大容量）',
    backdrop: SCENES.vitality,
    functions: ['調整體質', '健康維持', '增強體力', '精神旺盛'],
    ingredients: [
      { label: '核心補血', detail: '血紅蛋白、甘胺酸亞鐵、肝臟乾燥粉' },
      { label: '關鍵輔助', detail: '葉酸、維生素 B6 / B12' },
      { label: '營養強化', detail: '西印度櫻桃萃取物、葡萄糖酸錳、葡萄糖酸銅' },
    ],
    notice: '本品為生技食品，多食無益。',
  },
  {
    id: 15,
    cn: '活麗姿',
    en: 'Vitality & Beauty',
    cat: 'gender',
    catLabel: '男女專屬調理',
    spec: '單顆 500mg · 每包 60 顆',
    backdrop: SCENES.vitality,
    functions: ['調節生理機能', '養顏美容', '青春美麗'],
    ingredients: [
      { label: '生理平衡', detail: '紫花苜蓿、玉米鬚（調節代謝）' },
      { label: '私密守護', detail: '蔓越莓萃取粉、葡萄糖酸鋅' },
      { label: '關鍵油萃', detail: '亞麻籽油、琉璃苣油（豐富 GLA）' },
      { label: '營養輔助', detail: '大豆卵磷脂、脂肪酸甘油酯' },
    ],
    notice: '本品為生技食品，多食無益。本產品含有大豆製品（卵磷脂），不適合對其過敏體質者食用。',
  },
  {
    id: 16,
    cn: '印加果油',
    en: 'Inca Inchi Oil',
    cat: 'sleep',
    catLabel: '舒壓好眠與養顏',
    spec: '單顆 500mg · 每包 60 顆',
    backdrop: SCENES.botanical,
    functions: ['幫助入睡', '養顏美容', '青春美麗', '降火氣'],
    ingredients: [
      { label: '秘魯高山植物性黃金', detail: '秘魯原生種印加果油（富含不飽和脂肪酸、維生素E與優質植物固醇）' },
    ],
    notice: '本品為生技食品，多食無益。建議隨餐或飯後食用，以達最佳吸收率。',
  },
  {
    id: 17,
    cn: '攝護寶',
    en: 'Prostate Care Gold',
    cat: 'gender',
    catLabel: '男女專屬調理',
    spec: '單顆 1400mg（超高單位）· 每包 60 顆',
    backdrop: SCENES.vitality,
    functions: ['調節生理機能', '幫助入睡', '熟男超高單位守護'],
    ingredients: [
      { label: '黃金油萃組', detail: '南瓜籽油、紅花籽油、葡萄籽油、杜松籽油、支鏈胺基酸（BCAA）' },
      { label: '菁華調節組', detail: '黑麥花粉萃取、番茄紅素（茄紅素）、玉米鬚粉、花粉粉末' },
      { label: '營養支撐', detail: '卵磷脂、蜂蠟' },
    ],
    notice: '本品含有大豆製品（卵磷脂），不適合對其過敏體質者食用。一日請勿超過建議份量。',
  },
  {
    id: 18,
    cn: '活力綜合B群錠',
    en: 'Vitality Complex B-Group Tablets',
    cat: 'vitality',
    catLabel: '循環活力與滋補',
    spec: '單顆 600mg（高活性）· 每瓶 60 顆',
    backdrop: SCENES.lab,
    functions: ['增強體力', '精神旺盛'],
    ingredients: [
      { label: '嚴選專利啤酒酵母粉', detail: '含豐富天然維生素B1、維生素B2、維生素B6、維生素B12、葉酸、菸鹼酸B3、泛酸B5、生物素' },
    ],
    notice: '本品為生技食品，多食無益。建議隨餐食用。',
  },
];

export interface PetProductItem {
  name: string;
  img: string;
  alt: string;
  spec1: string;
  label1: string;
  spec2: string;
  label2: string;
  desc: string;
  benefits: string;
}

export const PET_PRODUCTS: PetProductItem[] = [
  {
    name: '寵益益生菌 · Pet & Livestock Probiotics',
    img: SCENES.pet,
    alt: '健康快樂犬貓在陽光草地上',
    spec1: '1公斤（250g × 4包）',
    label1: '專業防潮鋁箔袋',
    spec2: '≥ 200億 CFU/g',
    label2: '高單位功能活菌',
    desc: '適用鳥類及禽類、犬貓寵物、水族及畜產（非人用）。含凝結芽孢桿菌、枯草芽孢桿菌、植物/乾酪/鼠李糖/副乾酪/嗜酸乳桿菌、短雙歧桿菌、龍根菌及嗜熱鏈球菌，搭配果寡糖與菊苣纖維。',
    benefits: '腸道保養與平衡 · 幫助消化吸收 · 維持生理機能 · 毛髮與羽毛亮麗',
  },
  {
    name: '寵益固鈣旺 · Gu-Gai-Wang（11合1黃金關節配方）',
    img: SCENES.pet,
    alt: '活力充沛的毛孩行動力實景',
    spec1: '1.5公克 × 50顆',
    label1: '瓶裝寵物專用膠囊',
    spec2: '11 合 1 配方',
    label2: '行動力與骨骼雙效',
    desc: '黃金四重奏（葡萄糖胺鹽酸鹽×鯊魚軟骨素）＋深度滋養（紐西蘭綠唇貝粉×第II型膠原蛋白）＋舒適舒緩（專利蛋殼膜NEM×薑黃萃取×MSM×鳳梨酵素）＋骨質鞏固（檸檬酸鈣×碳酸鈣×氧化鎂）。',
    benefits: '骨骼與骨質保健 · 強化關節與保護肌腱 · 維持靈活行動力 · 調節日常免疫力',
  },
];

export interface EcoBioProductItem {
  name: string;
  img: string;
  alt: string;
  spec1: string;
  label1: string;
  spec2: string;
  label2: string;
  desc: string;
  notice: string;
}

export const ECO_BIO_PRODUCTS: EcoBioProductItem[] = [
  {
    name: '20 · 優利康綜合益生菌（畜產養殖專用）',
    img: SCENES.farm,
    alt: '藍天綠地牧場牛群自然放牧實景',
    spec1: '1KG / 包',
    label1: '天然生物製劑鋁箔袋',
    spec2: '5 大核心菌群',
    label2: '活性酵素 × 必需胺基酸',
    desc: '由畜產養殖與微生物專家研製。含納豆芽孢桿菌、枯草芽孢桿菌、乳酸菌群、硝化菌、酵母菌，結合多元活性酵素與L-離胺酸、L-羥丁胺酸、DL-蛋胺酸。',
    notice: '本品為「保健補充飼料」，調整腸道機能、調節自我免疫力、促進育成生長，並降低排泄物臭味與環境影響。',
  },
  {
    name: '21 · 富力康 Fully Come（農業植物專用）',
    img: SCENES.farm,
    alt: '翠綠永續農業稻田景觀',
    spec1: '1公斤 / 包',
    label1: '專業植保防潮包裝',
    spec2: '全方位植保',
    label2: '土壤活化 × 產能優化',
    desc: '蘊含多種芽孢菌、複合微生態素、益菌因子群、植物必需胺基酸、作物專用酵素複合物、綜合維生素、腐植化物質與沸石粉。',
    notice: '注意事項：不可與銅劑或抗生素類藥劑混合使用。請置於陰涼處保存，避免高溫及日照。',
  },
  {
    name: '22 · 善利康 Sunny Come（水產養殖專用）',
    img: SCENES.aqua,
    alt: '清澈透亮的水產養殖池與健康魚群',
    spec1: '1公斤 / 包',
    label1: '台灣專業級水產改良劑',
    spec2: '水質 × 腸道',
    label2: '雙重微生態平衡',
    desc: '含多機能綜合益生菌群、高效多活性酵素複合體、精純發酵代謝產物與綜合有機微量基質，全面提升水質環境與魚蝦體質調節。',
    notice: '專業注意事項：投放前 3 天及投放後 5 天避免使用消毒劑及抗生素，以維持生物菌群活性。',
  },
];

export const OEM_STEPS = [
  {
    step: 'STEP 01',
    title: '01. 全方位研發配方',
    desc: '依市場需求客製複方成分比例，整合專利菌株與草本菁華。',
  },
  {
    step: 'STEP 02',
    title: '02. 合規標示編修',
    desc: '符合台灣相關主管機關法規規範，完善營養標示與警語審核。',
  },
  {
    step: 'STEP 03',
    title: '03. 代工代料一條龍',
    desc: '支援膠囊、錠劑、鋁箔袋裝與防潮粉末包，嚴選國際溯源原料。',
  },
  {
    step: 'STEP 04',
    title: '04. 嚴謹專業製程',
    desc: '台灣在地高規格生技製程把關，穩定量產交付與品質保證。',
  },
];

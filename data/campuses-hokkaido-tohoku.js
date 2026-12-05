window.CAMPUS_DATA = window.CAMPUS_DATA || [];
window.CAMPUS_DATA.push(
  // ==================== 北海道 ====================
  {
    id: 'hokudai-sapporo',
    u: '北海道大学',
    c: '札幌キャンパス',
    t: '国立',
    p: '北海道',
    r: '北海道・東北',
    lat: 43.0710,
    lng: 141.3414,
    addr: '北海道札幌市北区北8条西5丁目',
    access: 'JR札幌駅 徒歩7分 / 地下鉄北12条駅 徒歩4分',
    url: 'https://www.hokudai.ac.jp/',
    f: [
      { n: '文学部', cat: 'hum', min: 57.5, max: 60.0 },
      { n: '教育学部', cat: 'edu', min: 57.5, max: 57.5 },
      { n: '法学部', cat: 'law', min: 60.0, max: 60.0 },
      { n: '経済学部', cat: 'econ', min: 60.0, max: 60.0 },
      { n: '理学部', cat: 'sci', min: 57.5, max: 60.0 },
      { n: '工学部', cat: 'sci', min: 57.5, max: 60.0 },
      { n: '農学部', cat: 'agri', min: 57.5, max: 60.0 },
      { n: '獣医学部', cat: 'agri', min: 65.0, max: 65.0 },
      { n: '医学部', cat: 'med', min: 67.5, max: 67.5 },
      { n: '歯学部', cat: 'med', min: 57.5, max: 57.5 },
      { n: '薬学部', cat: 'med', min: 60.0, max: 62.5 },
      { n: '医学部保健学科', cat: 'nurse', min: 52.5, max: 55.0 },
      { n: '水産学部', cat: 'agri', min: 55.0, max: 57.5, note: '1〜2年次（3年次から函館）' }
    ]
  },
  {
    id: 'hokudai-hakodate',
    u: '北海道大学',
    c: '函館キャンパス',
    t: '国立',
    p: '北海道',
    r: '北海道・東北',
    lat: 41.8087,
    lng: 140.7196,
    addr: '北海道函館市港町3-1-1',
    access: 'JR五稜郭駅 徒歩20分 / 函館バス北大前 下車',
    url: 'https://www2.fish.hokudai.ac.jp/',
    f: [
      { n: '水産学部', cat: 'agri', min: 55.0, max: 57.5, note: '3〜4年次' }
    ]
  },
  {
    id: 'otaru-uc-midori',
    u: '小樽商科大学',
    c: '緑丘キャンパス',
    t: '国立',
    p: '北海道',
    r: '北海道・東北',
    lat: 43.1904,
    lng: 140.9803,
    addr: '北海道小樽市緑3-5-21',
    access: 'JR小樽駅 バス10分（商大通）',
    url: 'https://www.otaru-uc.ac.jp/',
    f: [
      { n: '商学部', cat: 'econ', min: 52.5, max: 55.0 }
    ]
  },
  {
    id: 'obihiro-inada',
    u: '帯広畜産大学',
    c: '稲田キャンパス',
    t: '国立',
    p: '北海道',
    r: '北海道・東北',
    lat: 42.8712,
    lng: 143.1764,
    addr: '北海道帯広市稲田町西2線11',
    access: 'JR帯広駅 バス25分（畜大前）',
    url: 'https://www.obihiro.ac.jp/',
    f: [
      { n: '畜産学部（共同獣医学課程）', cat: 'agri', min: 60.0, max: 62.5 },
      { n: '畜産学部（畜産科学課程）', cat: 'agri', min: 50.0, max: 52.5 }
    ]
  },
  {
    id: 'asahikawa-med',
    u: '旭川医科大学',
    c: '緑が丘キャンパス',
    t: '国立',
    p: '北海道',
    r: '北海道・東北',
    lat: 43.7302,
    lng: 142.3828,
    addr: '北海道旭川市緑が丘東2条1-1-1',
    access: 'JR旭川駅 バス25分（医大病院前）',
    url: 'https://www.asahikawa-med.ac.jp/',
    f: [
      { n: '医学部医学科', cat: 'med', min: 65.0, max: 65.0 },
      { n: '医学部看護学科', cat: 'nurse', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'muroran-it',
    u: '室蘭工業大学',
    c: '水元キャンパス',
    t: '国立',
    p: '北海道',
    r: '北海道・東北',
    lat: 42.3788,
    lng: 141.0338,
    addr: '北海道室蘭市水元町27-1',
    access: 'JR鷲別駅 バス15分（工大）',
    url: 'https://muroran-it.ac.jp/',
    f: [
      { n: '理工学部', cat: 'sci', min: 42.5, max: 45.0 }
    ]
  },
  {
    id: 'kitami-it',
    u: '北見工業大学',
    c: '公園町キャンパス',
    t: '国立',
    p: '北海道',
    r: '北海道・東北',
    lat: 43.8257,
    lng: 143.9037,
    addr: '北海道北見市公園町165',
    access: 'JR北見駅 バス15分（工業大学入口）',
    url: 'https://www.kitami-it.ac.jp/',
    f: [
      { n: '工学部', cat: 'sci', min: 40.0, max: 42.5 }
    ]
  },
  {
    id: 'hokkyodai-sapporo',
    u: '北海道教育大学',
    c: '札幌校',
    t: '国立',
    p: '北海道',
    r: '北海道・東北',
    lat: 43.1684,
    lng: 141.3924,
    addr: '北海道札幌市北区あいの里5条3-1-5',
    access: 'JRあいの里教育大駅 徒歩20分',
    url: 'https://www.hokkyodai.ac.jp/',
    f: [
      { n: '教育学部', cat: 'edu', min: 47.5, max: 52.5 }
    ]
  },
  {
    id: 'hokkyodai-hakodate',
    u: '北海道教育大学',
    c: '函館校',
    t: '国立',
    p: '北海道',
    r: '北海道・東北',
    lat: 41.7878,
    lng: 140.7429,
    addr: '北海道函館市八幡町1-2',
    access: '函館市電 五稜郭公園前 徒歩15分',
    url: 'https://www.hokkyodai.ac.jp/',
    f: [
      { n: '教育学部（国際地域学科）', cat: 'intl', min: 45.0, max: 50.0 }
    ]
  },
  {
    id: 'sapmed-main',
    u: '札幌医科大学',
    c: '南1条キャンパス',
    t: '公立',
    p: '北海道',
    r: '北海道・東北',
    lat: 43.0554,
    lng: 141.3339,
    addr: '北海道札幌市中央区南1条西17丁目',
    access: '地下鉄西18丁目駅 徒歩3分',
    url: 'https://web.sapmed.ac.jp/',
    f: [
      { n: '医学部', cat: 'med', min: 65.0, max: 65.0 },
      { n: '保健医療学部', cat: 'nurse', min: 50.0, max: 55.0 }
    ]
  },
  {
    id: 'fun-hakodate',
    u: '公立はこだて未来大学',
    c: '亀田中野キャンパス',
    t: '公立',
    p: '北海道',
    r: '北海道・東北',
    lat: 41.8419,
    lng: 140.7670,
    addr: '北海道函館市亀田中野町116-2',
    access: 'JR函館駅 バス40分（はこだて未来大学）',
    url: 'https://www.fun.ac.jp/',
    f: [
      { n: 'システム情報科学部', cat: 'info', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'sapporo-cu-geijutsu',
    u: '札幌市立大学',
    c: '芸術の森キャンパス',
    t: '公立',
    p: '北海道',
    r: '北海道・東北',
    lat: 42.9317,
    lng: 141.3413,
    addr: '北海道札幌市南区芸術の森1丁目',
    access: '地下鉄真駒内駅 バス12分',
    url: 'https://www.scu.ac.jp/',
    f: [
      { n: 'デザイン学部', cat: 'art', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'sapporo-cu-soen',
    u: '札幌市立大学',
    c: '桑園キャンパス',
    t: '公立',
    p: '北海道',
    r: '北海道・東北',
    lat: 43.0715,
    lng: 141.3312,
    addr: '北海道札幌市中央区北11条西13丁目',
    access: 'JR桑園駅 徒歩3分',
    url: 'https://www.scu.ac.jp/',
    f: [
      { n: '看護学部', cat: 'nurse', min: 50.0, max: 52.5 }
    ]
  },
  {
    id: 'hgu-toyohira',
    u: '北海学園大学',
    c: '豊平キャンパス',
    t: '私立',
    p: '北海道',
    r: '北海道・東北',
    lat: 43.0472,
    lng: 141.3694,
    addr: '北海道札幌市豊平区旭町4-1-40',
    access: '地下鉄学園前駅 直結',
    url: 'https://www.hgu.jp/',
    f: [
      { n: '経済学部', cat: 'econ', min: 45.0, max: 50.0 },
      { n: '経営学部', cat: 'econ', min: 45.0, max: 47.5 },
      { n: '法学部', cat: 'law', min: 45.0, max: 50.0 },
      { n: '人文学部', cat: 'hum', min: 45.0, max: 50.0 }
    ]
  },
  {
    id: 'hgu-yamahana',
    u: '北海学園大学',
    c: '山鼻キャンパス',
    t: '私立',
    p: '北海道',
    r: '北海道・東北',
    lat: 43.0258,
    lng: 141.3469,
    addr: '北海道札幌市中央区南26条西11-1-1',
    access: '札幌市電 石山通 徒歩10分',
    url: 'https://www.hgu.jp/',
    f: [
      { n: '工学部', cat: 'sci', min: 42.5, max: 47.5 }
    ]
  },
  {
    id: 'hokusei-oyachi',
    u: '北星学園大学',
    c: '大谷地キャンパス',
    t: '私立',
    p: '北海道',
    r: '北海道・東北',
    lat: 43.0298,
    lng: 141.4547,
    addr: '北海道札幌市厚別区大谷地西2-3-1',
    access: '地下鉄大谷地駅 徒歩5分',
    url: 'https://www.hokusei.ac.jp/',
    f: [
      { n: '文学部', cat: 'hum', min: 45.0, max: 47.5 },
      { n: '経済学部', cat: 'econ', min: 45.0, max: 47.5 },
      { n: '社会福祉学部', cat: 'edu', min: 42.5, max: 47.5 }
    ]
  },
  {
    id: 'rakuno-ebetsu',
    u: '酪農学園大学',
    c: '江別キャンパス',
    t: '私立',
    p: '北海道',
    r: '北海道・東北',
    lat: 43.0686,
    lng: 141.5123,
    addr: '北海道江別市文京台緑町582',
    access: 'JR大麻駅 徒歩10分',
    url: 'https://www.rakuno.ac.jp/',
    f: [
      { n: '獣医学群（獣医学類）', cat: 'agri', min: 57.5, max: 60.0 },
      { n: '農食環境学群', cat: 'agri', min: 40.0, max: 47.5 }
    ]
  },
  {
    id: 'hus-teine',
    u: '北海道科学大学',
    c: '前田キャンパス',
    t: '私立',
    p: '北海道',
    r: '北海道・東北',
    lat: 43.1235,
    lng: 141.2544,
    addr: '北海道札幌市手稲区前田7条15-4-1',
    access: 'JR手稲駅 徒歩12分',
    url: 'https://www.hus.ac.jp/',
    f: [
      { n: '工学部', cat: 'sci', min: 40.0, max: 45.0 },
      { n: '薬学部', cat: 'med', min: 42.5, max: 45.0 },
      { n: '保健医療学部', cat: 'nurse', min: 42.5, max: 47.5 },
      { n: '未来デザイン学部', cat: 'info', min: 40.0, max: 42.5 }
    ]
  },
  {
    id: 'hoku-iryo-tobetsu',
    u: '北海道医療大学',
    c: '当別キャンパス',
    t: '私立',
    p: '北海道',
    r: '北海道・東北',
    lat: 43.2089,
    lng: 141.4847,
    addr: '北海道石狩郡当別町金沢1757',
    access: 'JR北海道医療大学駅 直結',
    url: 'https://www.hoku-iryo-u.ac.jp/',
    f: [
      { n: '薬学部', cat: 'med', min: 37.5, max: 40.0 },
      { n: '歯学部', cat: 'med', min: 37.5, max: 40.0 },
      { n: '看護福祉学部', cat: 'nurse', min: 37.5, max: 42.5 },
      { n: 'リハビリテーション科学部', cat: 'nurse', min: 37.5, max: 42.5 }
    ]
  },
  {
    id: 'tokai-sapporo',
    u: '東海大学',
    c: '札幌キャンパス',
    t: '私立',
    p: '北海道',
    r: '北海道・東北',
    lat: 42.9990,
    lng: 141.3204,
    addr: '北海道札幌市南区南沢5条1-1-1',
    access: '地下鉄真駒内駅 バス20分',
    url: 'https://www.u-tokai.ac.jp/',
    f: [
      { n: '生物学部', cat: 'agri', min: 40.0, max: 42.5 },
      { n: '国際文化学部', cat: 'intl', min: 37.5, max: 40.0 }
    ]
  },

  // ==================== 青森県 ====================
  {
    id: 'hirosaki-bunkyo',
    u: '弘前大学',
    c: '文京町キャンパス',
    t: '国立',
    p: '青森県',
    r: '北海道・東北',
    lat: 40.5892,
    lng: 140.4730,
    addr: '青森県弘前市文京町1',
    access: 'JR弘前駅 バス15分（弘大前）',
    url: 'https://www.hirosaki-u.ac.jp/',
    f: [
      { n: '人文社会科学部', cat: 'hum', min: 47.5, max: 50.0 },
      { n: '教育学部', cat: 'edu', min: 45.0, max: 47.5 },
      { n: '理工学部', cat: 'sci', min: 45.0, max: 47.5 },
      { n: '農学生命科学部', cat: 'agri', min: 45.0, max: 47.5 }
    ]
  },
  {
    id: 'hirosaki-honcho',
    u: '弘前大学',
    c: '本町キャンパス',
    t: '国立',
    p: '青森県',
    r: '北海道・東北',
    lat: 40.6001,
    lng: 140.4631,
    addr: '青森県弘前市在府町5',
    access: 'JR弘前駅 バス10分（大学病院前）',
    url: 'https://www.hirosaki-u.ac.jp/',
    f: [
      { n: '医学部医学科', cat: 'med', min: 65.0, max: 65.0 },
      { n: '医学部保健学科', cat: 'nurse', min: 45.0, max: 50.0 },
      { n: '医学部心理支援科学科', cat: 'edu', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'aomori-public',
    u: '青森公立大学',
    c: '合子沢キャンパス',
    t: '公立',
    p: '青森県',
    r: '北海道・東北',
    lat: 40.7429,
    lng: 140.7711,
    addr: '青森県青森市合子沢字山崎153-4',
    access: 'JR青森駅 バス35分',
    url: 'https://www.nebuta.ac.jp/',
    f: [
      { n: '経営経済学部', cat: 'econ', min: 45.0, max: 47.5 }
    ]
  },
  {
    id: 'kitasato-towada',
    u: '北里大学',
    c: '十和田キャンパス',
    t: '私立',
    p: '青森県',
    r: '北海道・東北',
    lat: 40.6258,
    lng: 141.2165,
    addr: '青森県十和田市東二十三番町35-1',
    access: 'JR七戸十和田駅 バス25分',
    url: 'https://www.kitasato-u.ac.jp/',
    f: [
      { n: '獣医学部（獣医学科）', cat: 'agri', min: 57.5, max: 60.0, note: '2〜6年次' },
      { n: '獣医学部（動物資源・生物環境）', cat: 'agri', min: 42.5, max: 47.5, note: '2〜4年次' }
    ]
  },

  // ==================== 岩手県 ====================
  {
    id: 'iwate-ueda',
    u: '岩手大学',
    c: '上田キャンパス',
    t: '国立',
    p: '岩手県',
    r: '北海道・東北',
    lat: 39.7131,
    lng: 141.1369,
    addr: '岩手県盛岡市上田3-18-8',
    access: 'JR盛岡駅 バス15分（岩手大学前）',
    url: 'https://www.iwate-u.ac.jp/',
    f: [
      { n: '人文社会科学部', cat: 'hum', min: 47.5, max: 50.0 },
      { n: '教育学部', cat: 'edu', min: 47.5, max: 50.0 },
      { n: '理工学部', cat: 'sci', min: 45.0, max: 47.5 },
      { n: '農学部', cat: 'agri', min: 47.5, max: 52.5 },
      { n: '獣医学部（共同獣医学科）', cat: 'agri', min: 60.0, max: 62.5 }
    ]
  },
  {
    id: 'iwate-pu-takizawa',
    u: '岩手県立大学',
    c: '滝沢キャンパス',
    t: '公立',
    p: '岩手県',
    r: '北海道・東北',
    lat: 39.8027,
    lng: 141.1364,
    addr: '岩手県滝沢市巣子152-52',
    access: 'IGR滝沢駅 徒歩15分',
    url: 'https://www.iwate-pu.ac.jp/',
    f: [
      { n: '看護学部', cat: 'nurse', min: 47.5, max: 50.0 },
      { n: '社会福祉学部', cat: 'edu', min: 45.0, max: 47.5 },
      { n: 'ソフトウェア情報学部', cat: 'info', min: 47.5, max: 50.0 },
      { n: '総合政策学部', cat: 'intl', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'iwate-med-yahaba',
    u: '岩手医科大学',
    c: '矢巾キャンパス',
    t: '私立',
    p: '岩手県',
    r: '北海道・東北',
    lat: 39.6130,
    lng: 141.1584,
    addr: '岩手県紫波郡矢巾町医大通1-1-1',
    access: 'JR矢幅駅 バス5分',
    url: 'https://www.iwate-med.ac.jp/',
    f: [
      { n: '医学部', cat: 'med', min: 62.5, max: 65.0 },
      { n: '歯学部', cat: 'med', min: 40.0, max: 42.5 },
      { n: '薬学部', cat: 'med', min: 40.0, max: 42.5 },
      { n: '看護学部', cat: 'nurse', min: 42.5, max: 45.0 }
    ]
  },

  // ==================== 宮城県 ====================
  {
    id: 'tohoku-kawauchi',
    u: '東北大学',
    c: '川内キャンパス',
    t: '国立',
    p: '宮城県',
    r: '北海道・東北',
    lat: 38.2597,
    lng: 140.8519,
    addr: '宮城県仙台市青葉区川内27-1',
    access: '地下鉄東西線 川内駅 徒歩1分',
    url: 'https://www.tohoku.ac.jp/',
    f: [
      { n: '文学部', cat: 'hum', min: 62.5, max: 62.5 },
      { n: '教育学部', cat: 'edu', min: 60.0, max: 62.5 },
      { n: '法学部', cat: 'law', min: 62.5, max: 62.5 },
      { n: '経済学部', cat: 'econ', min: 62.5, max: 62.5 },
      { n: '全学部共通教育', cat: 'hum', min: 57.5, max: 67.5, note: '1〜2年次教養科目' }
    ]
  },
  {
    id: 'tohoku-aobayama',
    u: '東北大学',
    c: '青葉山キャンパス',
    t: '国立',
    p: '宮城県',
    r: '北海道・東北',
    lat: 38.2547,
    lng: 140.8369,
    addr: '宮城県仙台市青葉区荒巻字青葉6-6',
    access: '地下鉄東西線 青葉山駅 直結',
    url: 'https://www.tohoku.ac.jp/',
    f: [
      { n: '理学部', cat: 'sci', min: 60.0, max: 62.5 },
      { n: '工学部', cat: 'sci', min: 57.5, max: 62.5 },
      { n: '薬学部', cat: 'med', min: 62.5, max: 62.5 },
      { n: '農学部', cat: 'agri', min: 60.0, max: 60.0 }
    ]
  },
  {
    id: 'tohoku-seiryo',
    u: '東北大学',
    c: '星陵キャンパス',
    t: '国立',
    p: '宮城県',
    r: '北海道・東北',
    lat: 38.2738,
    lng: 140.8617,
    addr: '宮城県仙台市青葉区星陵町2-1',
    access: '地下鉄北四番丁駅 徒歩15分',
    url: 'https://www.tohoku.ac.jp/',
    f: [
      { n: '医学部医学科', cat: 'med', min: 67.5, max: 67.5 },
      { n: '医学部保健学科', cat: 'nurse', min: 52.5, max: 57.5 },
      { n: '歯学部', cat: 'med', min: 57.5, max: 60.0 }
    ]
  },
  {
    id: 'miyakyo-aoba',
    u: '宮城教育大学',
    c: '青葉山キャンパス',
    t: '国立',
    p: '宮城県',
    r: '北海道・東北',
    lat: 38.2610,
    lng: 140.8294,
    addr: '宮城県仙台市青葉区荒巻字青葉149',
    access: '地下鉄青葉山駅 徒歩7分',
    url: 'https://www.miyakyo-u.ac.jp/',
    f: [
      { n: '教育学部', cat: 'edu', min: 47.5, max: 52.5 }
    ]
  },
  {
    id: 'myu-taiwa',
    u: '宮城大学',
    c: '大和キャンパス',
    t: '公立',
    p: '宮城県',
    r: '北海道・東北',
    lat: 38.3489,
    lng: 140.8409,
    addr: '宮城県黒川郡大和町学苑1-1',
    access: '地下鉄泉中央駅 バス20分',
    url: 'https://www.myu.ac.jp/',
    f: [
      { n: '看護学群', cat: 'nurse', min: 50.0, max: 52.5 },
      { n: '事業構想学群', cat: 'econ', min: 50.0, max: 52.5 }
    ]
  },
  {
    id: 'myu-taihaku',
    u: '宮城大学',
    c: '太白キャンパス',
    t: '公立',
    p: '宮城県',
    r: '北海道・東北',
    lat: 38.2216,
    lng: 140.8253,
    addr: '宮城県仙台市太白区旗立2-2-1',
    access: 'JR長町駅 バス20分',
    url: 'https://www.myu.ac.jp/',
    f: [
      { n: '食産業学群', cat: 'agri', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'tohoku-gakuin-itsutsubashi',
    u: '東北学院大学',
    c: '五橋・土樋キャンパス',
    t: '私立',
    p: '宮城県',
    r: '北海道・東北',
    lat: 38.2504,
    lng: 140.8809,
    addr: '宮城県仙台市若林区清水小路3-1',
    access: '地下鉄五橋駅 直結',
    url: 'https://www.tohoku-gakuin.ac.jp/',
    f: [
      { n: '文学部', cat: 'hum', min: 45.0, max: 50.0 },
      { n: '経済学部', cat: 'econ', min: 45.0, max: 47.5 },
      { n: '経営学部', cat: 'econ', min: 45.0, max: 47.5 },
      { n: '法学部', cat: 'law', min: 45.0, max: 47.5 },
      { n: '工学部', cat: 'sci', min: 42.5, max: 45.0 },
      { n: '情報学部', cat: 'info', min: 45.0, max: 47.5 },
      { n: '人間科学部', cat: 'edu', min: 45.0, max: 47.5 },
      { n: '国際学部', cat: 'intl', min: 45.0, max: 47.5 }
    ]
  },
  {
    id: 'tfu-kunimi',
    u: '東北福祉大学',
    c: '国見キャンパス',
    t: '私立',
    p: '宮城県',
    r: '北海道・東北',
    lat: 38.2797,
    lng: 140.8448,
    addr: '宮城県仙台市青葉区国見1-8-1',
    access: 'JR東北福祉大前駅 徒歩3分',
    url: 'https://www.tfu.ac.jp/',
    f: [
      { n: '総合福祉学部', cat: 'edu', min: 42.5, max: 47.5 },
      { n: '教育学部', cat: 'edu', min: 42.5, max: 47.5 },
      { n: '健康科学部', cat: 'nurse', min: 45.0, max: 50.0 }
    ]
  },
  {
    id: 'tohoku-mpu-komatsushima',
    u: '東北医科薬科大学',
    c: '小松島キャンパス',
    t: '私立',
    p: '宮城県',
    r: '北海道・東北',
    lat: 38.2849,
    lng: 140.8920,
    addr: '宮城県仙台市青葉区小松島4-4-1',
    access: 'JR東照宮駅 徒歩15分',
    url: 'https://www.tohoku-mpu.ac.jp/',
    f: [
      { n: '医学部', cat: 'med', min: 65.0, max: 65.0 },
      { n: '薬学部', cat: 'med', min: 42.5, max: 45.0 }
    ]
  },

  // ==================== 秋田県 ====================
  {
    id: 'akita-tegata',
    u: '秋田大学',
    c: '手形キャンパス',
    t: '国立',
    p: '秋田県',
    r: '北海道・東北',
    lat: 39.7279,
    lng: 140.1355,
    addr: '秋田県秋田市手形学園町1-1',
    access: 'JR秋田駅 徒歩15分',
    url: 'https://www.akita-u.ac.jp/',
    f: [
      { n: '国際資源学部', cat: 'intl', min: 47.5, max: 50.0 },
      { n: '教育文化学部', cat: 'edu', min: 47.5, max: 50.0 },
      { n: '総合環境理工学部', cat: 'sci', min: 45.0, max: 47.5 },
      { n: '情報データ科学部', cat: 'info', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'akita-hondo',
    u: '秋田大学',
    c: '本道キャンパス',
    t: '国立',
    p: '秋田県',
    r: '北海道・東北',
    lat: 39.7343,
    lng: 140.1538,
    addr: '秋田県秋田市本道1-1-1',
    access: 'JR秋田駅 バス15分（大学病院前）',
    url: 'https://www.akita-u.ac.jp/',
    f: [
      { n: '医学部医学科', cat: 'med', min: 65.0, max: 65.0 },
      { n: '医学部保健学科', cat: 'nurse', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'aiu-akita',
    u: '国際教養大学',
    c: '雄和キャンパス',
    t: '公立',
    p: '秋田県',
    r: '北海道・東北',
    lat: 39.6279,
    lng: 140.1972,
    addr: '秋田県秋田市雄和椿川字奥椿岱',
    access: 'JR和田駅 バス15分 / 秋田空港 車5分',
    url: 'https://web.aiu.ac.jp/',
    f: [
      { n: '国際教養学部', cat: 'intl', min: 65.0, max: 67.5 }
    ]
  },
  {
    id: 'akita-pu-honjo',
    u: '秋田県立大学',
    c: '本荘キャンパス',
    t: '公立',
    p: '秋田県',
    r: '北海道・東北',
    lat: 39.3935,
    lng: 140.0736,
    addr: '秋田県由利本荘市土谷字海老ノ口84-4',
    access: 'JR羽後本荘駅 バス10分',
    url: 'https://www.akita-pu.ac.jp/',
    f: [
      { n: 'システム科学技術学部', cat: 'sci', min: 45.0, max: 47.5 }
    ]
  },

  // ==================== 山形県 ====================
  {
    id: 'yamagata-kojirakawa',
    u: '山形大学',
    c: '小白川キャンパス',
    t: '国立',
    p: '山形県',
    r: '北海道・東北',
    lat: 38.2484,
    lng: 140.3496,
    addr: '山形県山形市小白川町1-4-12',
    access: 'JR山形駅 徒歩25分 / バス10分',
    url: 'https://www.yamagata-u.ac.jp/',
    f: [
      { n: '人文社会科学部', cat: 'hum', min: 47.5, max: 50.0 },
      { n: '地域教育文化学部', cat: 'edu', min: 45.0, max: 50.0 },
      { n: '理学部', cat: 'sci', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'yamagata-iida',
    u: '山形大学',
    c: '飯田キャンパス',
    t: '国立',
    p: '山形県',
    r: '北海道・東北',
    lat: 38.2144,
    lng: 140.3204,
    addr: '山形県山形市飯田西2-2-2',
    access: 'JR山形駅 バス15分（大学病院）',
    url: 'https://www.yamagata-u.ac.jp/',
    f: [
      { n: '医学部医学科', cat: 'med', min: 65.0, max: 65.0 },
      { n: '医学部看護学科', cat: 'nurse', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'yamagata-yonezawa',
    u: '山形大学',
    c: '米沢キャンパス',
    t: '国立',
    p: '山形県',
    r: '北海道・東北',
    lat: 37.9001,
    lng: 140.1050,
    addr: '山形県米沢市城南4-3-16',
    access: 'JR米沢駅 バス10分（山大正門）',
    url: 'https://www.yamagata-u.ac.jp/',
    f: [
      { n: '工学部', cat: 'sci', min: 45.0, max: 47.5, note: '2〜4年次' }
    ]
  },
  {
    id: 'yamagata-tsuruoka',
    u: '山形大学',
    c: '鶴岡キャンパス',
    t: '国立',
    p: '山形県',
    r: '北海道・東北',
    lat: 38.7327,
    lng: 139.8253,
    addr: '山形県鶴岡市若葉町1-23',
    access: 'JR鶴岡駅 バス10分',
    url: 'https://www.yamagata-u.ac.jp/',
    f: [
      { n: '農学部', cat: 'agri', min: 47.5, max: 50.0, note: '2〜4年次' }
    ]
  },
  {
    id: 'tuad-yamagata',
    u: '東北芸術工科大学',
    c: '上桜田キャンパス',
    t: '私立',
    p: '山形県',
    r: '北海道・東北',
    lat: 38.2233,
    lng: 140.3694,
    addr: '山形県山形市上桜田3-4-5',
    access: 'JR山形駅 バス15分',
    url: 'https://www.tuad.ac.jp/',
    f: [
      { n: '芸術学部', cat: 'art', min: 42.5, max: 47.5 },
      { n: 'デザイン工学部', cat: 'art', min: 42.5, max: 47.5 }
    ]
  },

  // ==================== 福島県 ====================
  {
    id: 'fukushima-kanayagawa',
    u: '福島大学',
    c: '金谷川キャンパス',
    t: '国立',
    p: '福島県',
    r: '北海道・東北',
    lat: 37.6838,
    lng: 140.4534,
    addr: '福島県福島市金谷川1',
    access: 'JR金谷川駅 徒歩10分',
    url: 'https://www.fukushima-u.ac.jp/',
    f: [
      { n: '人間発達文化学類', cat: 'edu', min: 47.5, max: 50.0 },
      { n: '行政政策学類', cat: 'law', min: 47.5, max: 50.0 },
      { n: '経済経営学類', cat: 'econ', min: 47.5, max: 50.0 },
      { n: '共生システム理工学類', cat: 'sci', min: 45.0, max: 47.5 },
      { n: '食農学類', cat: 'agri', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'u-aizu-main',
    u: '会津大学',
    c: '一箕町キャンパス',
    t: '公立',
    p: '福島県',
    r: '北海道・東北',
    lat: 37.5239,
    lng: 139.9383,
    addr: '福島県会津若松市一箕町大字鶴賀字上居合90',
    access: 'JR会津若松駅 バス15分',
    url: 'https://u-aizu.ac.jp/',
    f: [
      { n: 'コンピュータ理工学部', cat: 'info', min: 50.0, max: 52.5 }
    ]
  },
  {
    id: 'fmu-hikarigaoka',
    u: '福島県立医科大学',
    c: '光が丘キャンパス',
    t: '公立',
    p: '福島県',
    r: '北海道・東北',
    lat: 37.6889,
    lng: 140.4706,
    addr: '福島県福島市光が丘1',
    access: 'JR金谷川駅 バス10分',
    url: 'https://www.fmu.ac.jp/',
    f: [
      { n: '医学部', cat: 'med', min: 65.0, max: 65.0 },
      { n: '看護学部', cat: 'nurse', min: 47.5, max: 50.0 },
      { n: '保健科学部', cat: 'nurse', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'nihon-koriyama',
    u: '日本大学',
    c: '工学部キャンパス（郡山）',
    t: '私立',
    p: '福島県',
    r: '北海道・東北',
    lat: 37.3596,
    lng: 140.3792,
    addr: '福島県郡山市田村町徳定字中河原1',
    access: 'JR郡山駅 バス15分',
    url: 'https://www.ce.nihon-u.ac.jp/',
    f: [
      { n: '工学部', cat: 'sci', min: 37.5, max: 42.5 }
    ]
  }
);

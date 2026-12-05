window.CAMPUS_DATA = window.CAMPUS_DATA || [];
window.CAMPUS_DATA.push(
  // ==================== 三重県 ====================
  {
    id: 'mie-kamihama',
    u: '三重大学',
    c: '上浜キャンパス',
    t: '国立',
    p: '三重県',
    r: '近畿',
    lat: 34.7460,
    lng: 136.5245,
    addr: '三重県津市栗真町屋町1577',
    access: '近鉄名古屋線 江戸橋駅 徒歩15分',
    url: 'https://www.mie-u.ac.jp/',
    f: [
      { n: '人文学部', cat: 'hum', min: 52.5, max: 52.5 },
      { n: '教育学部', cat: 'edu', min: 47.5, max: 52.5 },
      { n: '医学部医学科', cat: 'med', min: 65.0, max: 67.5 },
      { n: '医学部看護学科', cat: 'nurse', min: 50.0, max: 52.5 },
      { n: '工学部', cat: 'sci', min: 47.5, max: 50.0 },
      { n: '生物資源学部', cat: 'agri', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'kogakkan-ise',
    u: '皇學館大学',
    c: '伊勢キャンパス',
    t: '私立',
    p: '三重県',
    r: '近畿',
    lat: 34.4800,
    lng: 136.7279,
    addr: '三重県伊勢市神田久志本町1704',
    access: '近鉄宇治山田駅 バス7分',
    url: 'https://www.kogakkan-u.ac.jp/',
    f: [
      { n: '文学部', cat: 'hum', min: 42.5, max: 47.5 },
      { n: '教育学部', cat: 'edu', min: 42.5, max: 47.5 },
      { n: '現代日本社会学部', cat: 'hum', min: 42.5, max: 45.0 }
    ]
  },

  // ==================== 滋賀県 ====================
  {
    id: 'shiga-hikone',
    u: '滋賀大学',
    c: '彦根キャンパス',
    t: '国立',
    p: '滋賀県',
    r: '近畿',
    lat: 35.2842,
    lng: 136.2452,
    addr: '滋賀県彦根市馬場1-1-1',
    access: 'JR彦根駅 バス10分 / 徒歩20分',
    url: 'https://www.shiga-u.ac.jp/',
    f: [
      { n: '経済学部', cat: 'econ', min: 55.0, max: 55.0 },
      { n: 'データサイエンス学部', cat: 'info', min: 55.0, max: 57.5 }
    ]
  },
  {
    id: 'shiga-otsu',
    u: '滋賀大学',
    c: '大津キャンパス',
    t: '国立',
    p: '滋賀県',
    r: '近畿',
    lat: 34.9689,
    lng: 135.9102,
    addr: '滋賀県大津市平津2-5-1',
    access: 'JR石山駅 バス10分',
    url: 'https://www.shiga-u.ac.jp/',
    f: [
      { n: '教育学部', cat: 'edu', min: 50.0, max: 52.5 }
    ]
  },
  {
    id: 'shiga-med-seta',
    u: '滋賀医科大学',
    c: '瀬田キャンパス',
    t: '国立',
    p: '滋賀県',
    r: '近畿',
    lat: 34.9718,
    lng: 135.9630,
    addr: '滋賀県大津市瀬田月輪町',
    access: 'JR瀬田駅 バス15分（医大西門）',
    url: 'https://www.shiga-med.ac.jp/',
    f: [
      { n: '医学部医学科', cat: 'med', min: 65.0, max: 67.5 },
      { n: '医学部看護学科', cat: 'nurse', min: 50.0, max: 52.5 }
    ]
  },
  {
    id: 'usp-hikone',
    u: '滋賀県立大学',
    c: '彦根キャンパス',
    t: '公立',
    p: '滋賀県',
    r: '近畿',
    lat: 35.2564,
    lng: 136.2192,
    addr: '滋賀県彦根市八坂町2500',
    access: 'JR南彦根駅 バス15分',
    url: 'https://www.usp.ac.jp/',
    f: [
      { n: '環境科学部', cat: 'sci', min: 47.5, max: 52.5 },
      { n: '工学部', cat: 'sci', min: 47.5, max: 50.0 },
      { n: '人間文化学部', cat: 'hum', min: 50.0, max: 52.5 },
      { n: '人間看護学部', cat: 'nurse', min: 50.0, max: 52.5 }
    ]
  },
  {
    id: 'ritsumei-bkc',
    u: '立命館大学',
    c: 'びわこ・くさつキャンパス（BKC）',
    t: '私立',
    p: '滋賀県',
    r: '近畿',
    lat: 34.9822,
    lng: 135.9636,
    addr: '滋賀県草津市野路東1-1-1',
    access: 'JR南草津駅 バス20分',
    url: 'https://www.ritsumei.ac.jp/',
    f: [
      { n: '経済学部', cat: 'econ', min: 55.0, max: 57.5 },
      { n: 'スポーツ健康科学部', cat: 'art', min: 52.5, max: 55.0 },
      { n: '食マネジメント学部', cat: 'agri', min: 52.5, max: 55.0 },
      { n: '理工学部', cat: 'sci', min: 52.5, max: 57.5 },
      { n: '生命科学部', cat: 'agri', min: 52.5, max: 55.0 },
      { n: '薬学部', cat: 'med', min: 55.0, max: 57.5 }
    ]
  },
  {
    id: 'ryukoku-seta',
    u: '龍谷大学',
    c: '瀬田キャンパス',
    t: '私立',
    p: '滋賀県',
    r: '近畿',
    lat: 34.9652,
    lng: 135.9412,
    addr: '滋賀県大津市瀬田大江町横谷1-5',
    access: 'JR瀬田駅 バス8分',
    url: 'https://www.ryukoku.ac.jp/',
    f: [
      { n: '先端理工学部', cat: 'sci', min: 47.5, max: 50.0 },
      { n: '農学部', cat: 'agri', min: 47.5, max: 52.5 }
    ]
  },

  // ==================== 京都府 ====================
  {
    id: 'kyoto-yoshida',
    u: '京都大学',
    c: '吉田キャンパス',
    t: '国立',
    p: '京都府',
    r: '近畿',
    lat: 35.0262,
    lng: 135.7808,
    addr: '京都府京都市左京区吉田本町',
    access: '京阪本線 出町柳駅 徒歩15分',
    url: 'https://www.kyoto-u.ac.jp/',
    f: [
      { n: '総合人間学部', cat: 'hum', min: 65.0, max: 67.5 },
      { n: '文学部', cat: 'hum', min: 67.5, max: 67.5 },
      { n: '教育学部', cat: 'edu', min: 65.0, max: 67.5 },
      { n: '法学部', cat: 'law', min: 67.5, max: 67.5 },
      { n: '経済学部', cat: 'econ', min: 67.5, max: 67.5 },
      { n: '理学部', cat: 'sci', min: 65.0, max: 65.0 },
      { n: '医学部医学科', cat: 'med', min: 72.5, max: 72.5 },
      { n: '医学部人間健康科学科', cat: 'nurse', min: 60.0, max: 62.5 },
      { n: '薬学部', cat: 'med', min: 65.0, max: 65.0 },
      { n: '工学部', cat: 'sci', min: 65.0, max: 67.5 },
      { n: '農学部', cat: 'agri', min: 65.0, max: 65.0 }
    ]
  },
  {
    id: 'kyoto-katsura',
    u: '京都大学',
    c: '桂キャンパス',
    t: '国立',
    p: '京都府',
    r: '近畿',
    lat: 34.9826,
    lng: 135.6787,
    addr: '京都府京都市西京区京都大学桂',
    access: '阪急京都線 桂駅 バス12分',
    url: 'https://www.kyoto-u.ac.jp/',
    f: [
      { n: '工学部（4年次研究室・大学院）', cat: 'sci', min: 65.0, max: 67.5, note: '4年次・大学院中心' }
    ]
  },
  {
    id: 'kit-matsugasaki',
    u: '京都工芸繊維大学',
    c: '松ヶ崎キャンパス',
    t: '国立',
    p: '京都府',
    r: '近畿',
    lat: 35.0493,
    lng: 135.7834,
    addr: '京都府京都市左京区松ヶ崎橋上町1',
    access: '地下鉄烏丸線 松ヶ崎駅 徒歩8分',
    url: 'https://www.kit.ac.jp/',
    f: [
      { n: '工芸科学部（設計工学・建築・応用化学・応用生物）', cat: 'sci', min: 55.0, max: 57.5 },
      { n: '工芸科学部（情報工学課程）', cat: 'info', min: 57.5, max: 60.0 }
    ]
  },
  {
    id: 'kyokyo-fujinomori',
    u: '京都教育大学',
    c: '藤森キャンパス',
    t: '国立',
    p: '京都府',
    r: '近畿',
    lat: 34.9547,
    lng: 135.7745,
    addr: '京都府京都市伏見区深草藤森町1',
    access: 'JR藤森駅 徒歩5分 / 京阪墨染駅 徒歩7分',
    url: 'https://www.kyokyo-u.ac.jp/',
    f: [
      { n: '教育学部', cat: 'edu', min: 50.0, max: 55.0 }
    ]
  },
  {
    id: 'kpu-shimogamo',
    u: '京都府立大学',
    c: '下鴨キャンパス',
    t: '公立',
    p: '京都府',
    r: '近畿',
    lat: 35.0468,
    lng: 135.7647,
    addr: '京都府京都市左京区下鴨半木町1-5',
    access: '地下鉄烏丸線 北山駅 徒歩10分',
    url: 'https://www.kpu.ac.jp/',
    f: [
      { n: '文学部', cat: 'hum', min: 55.0, max: 57.5 },
      { n: '公共政策学部', cat: 'law', min: 55.0, max: 57.5 },
      { n: '生命環境学部', cat: 'agri', min: 52.5, max: 57.5 }
    ]
  },
  {
    id: 'kpum-kawaramachi',
    u: '京都府立医科大学',
    c: '河原町キャンパス',
    t: '公立',
    p: '京都府',
    r: '近畿',
    lat: 35.0249,
    lng: 135.7691,
    addr: '京都府京都市上京区河原町通広小路上る梶井町465',
    access: '京阪鴨東線 神宮丸太町駅 徒歩10分',
    url: 'https://www.kpu-m.ac.jp/',
    f: [
      { n: '医学部医学科', cat: 'med', min: 67.5, max: 70.0 },
      { n: '医学部看護学科', cat: 'nurse', min: 52.5, max: 55.0 }
    ]
  },
  {
    id: 'kcua-sujin',
    u: '京都市立芸術大学',
    c: '崇仁キャンパス',
    t: '公立',
    p: '京都府',
    r: '近畿',
    lat: 34.9875,
    lng: 135.7634,
    addr: '京都府京都市下京区下之町57-1',
    access: 'JR京都駅 東口徒歩6分',
    url: 'https://www.kcua.ac.jp/',
    f: [
      { n: '美術学部', cat: 'art', min: 50.0, max: 57.5 },
      { n: '音楽学部', cat: 'art', min: 50.0, max: 55.0 }
    ]
  },
  {
    id: 'doshisha-imadegawa',
    u: '同志社大学',
    c: '今出川キャンパス',
    t: '私立',
    p: '京都府',
    r: '近畿',
    lat: 35.0299,
    lng: 135.7607,
    addr: '京都府京都市上京区今出川通烏丸東入',
    access: '地下鉄烏丸線 今出川駅 徒歩1分',
    url: 'https://www.doshisha.ac.jp/',
    f: [
      { n: '神学部', cat: 'hum', min: 55.0, max: 57.5 },
      { n: '文学部', cat: 'hum', min: 60.0, max: 62.5 },
      { n: '社会学部', cat: 'hum', min: 60.0, max: 62.5 },
      { n: '法学部', cat: 'law', min: 60.0, max: 62.5 },
      { n: '経済学部', cat: 'econ', min: 60.0, max: 62.5 },
      { n: '商学部', cat: 'econ', min: 60.0, max: 62.5 },
      { n: '政策学部', cat: 'intl', min: 60.0, max: 62.5 },
      { n: 'グローバル地域文化学部', cat: 'intl', min: 62.5, max: 65.0 }
    ]
  },
  {
    id: 'doshisha-kyotanabe',
    u: '同志社大学',
    c: '京田辺キャンパス',
    t: '私立',
    p: '京都府',
    r: '近畿',
    lat: 34.8035,
    lng: 135.7706,
    addr: '京都府京田辺市多々羅都谷1-3',
    access: '近鉄興戸駅 徒歩15分 / JR同志社前駅 徒歩10分',
    url: 'https://www.doshisha.ac.jp/',
    f: [
      { n: '理工学部', cat: 'sci', min: 55.0, max: 60.0 },
      { n: '生命医科学部', cat: 'med', min: 57.5, max: 60.0 },
      { n: '文化情報学部', cat: 'info', min: 57.5, max: 60.0 },
      { n: 'スポーツ健康科学部', cat: 'art', min: 57.5, max: 60.0 },
      { n: '心理学部', cat: 'edu', min: 60.0, max: 62.5 },
      { n: 'グローバル・コミュニケーション学部', cat: 'intl', min: 60.0, max: 62.5 }
    ]
  },
  {
    id: 'ritsumei-kinugasa',
    u: '立命館大学',
    c: '衣笠キャンパス',
    t: '私立',
    p: '京都府',
    r: '近畿',
    lat: 35.0327,
    lng: 135.7243,
    addr: '京都府京都市北区等持院北町56-1',
    access: '嵐電 等持院・立命館大学衣笠キャンパス前 徒歩10分',
    url: 'https://www.ritsumei.ac.jp/',
    f: [
      { n: '法学部', cat: 'law', min: 57.5, max: 60.0 },
      { n: '産業社会学部', cat: 'hum', min: 55.0, max: 57.5 },
      { n: '国際関係学部', cat: 'intl', min: 60.0, max: 62.5 },
      { n: '文学部', cat: 'hum', min: 57.5, max: 60.0 }
    ]
  },
  {
    id: 'kyoto-su-kamigamo',
    u: '京都産業大学',
    c: '神山キャンパス',
    t: '私立',
    p: '京都府',
    r: '近畿',
    lat: 35.0695,
    lng: 135.7575,
    addr: '京都府京都市北区上賀茂本山',
    access: '地下鉄国際会館駅 バス10分 / 京都市バス京都産大前',
    url: 'https://www.kyoto-su.ac.jp/',
    f: [
      { n: '経済学部', cat: 'econ', min: 50.0, max: 52.5 },
      { n: '経営学部', cat: 'econ', min: 50.0, max: 52.5 },
      { n: '法学部', cat: 'law', min: 50.0, max: 52.5 },
      { n: '現代社会学部', cat: 'hum', min: 50.0, max: 52.5 },
      { n: '国際関係学部', cat: 'intl', min: 50.0, max: 52.5 },
      { n: '外国語学部', cat: 'hum', min: 50.0, max: 52.5 },
      { n: '文化学部', cat: 'hum', min: 50.0, max: 52.5 },
      { n: '理学部', cat: 'sci', min: 47.5, max: 50.0 },
      { n: '情報理工学部', cat: 'info', min: 50.0, max: 52.5 },
      { n: '生命科学部', cat: 'agri', min: 47.5, max: 52.5 }
    ]
  },
  {
    id: 'ryukoku-fukakusa',
    u: '龍谷大学',
    c: '深草キャンパス',
    t: '私立',
    p: '京都府',
    r: '近畿',
    lat: 34.9631,
    lng: 135.7681,
    addr: '京都府京都市伏見区深草塚本町67',
    access: '京阪本線 龍谷大前深草駅 徒歩3分 / 地下鉄くいな橋駅 徒歩7分',
    url: 'https://www.ryukoku.ac.jp/',
    f: [
      { n: '経済学部', cat: 'econ', min: 50.0, max: 52.5 },
      { n: '経営学部', cat: 'econ', min: 50.0, max: 52.5 },
      { n: '法学部', cat: 'law', min: 50.0, max: 52.5 },
      { n: '政策学部', cat: 'intl', min: 50.0, max: 52.5 },
      { n: '国際学部', cat: 'intl', min: 50.0, max: 55.0 },
      { n: '心理学部', cat: 'edu', min: 52.5, max: 55.0 },
      { n: '社会学部', cat: 'hum', min: 50.0, max: 52.5 }
    ]
  },
  {
    id: 'kyoto-phu-yamashina',
    u: '京都薬科大学',
    c: '山科キャンパス',
    t: '私立',
    p: '京都府',
    r: '近畿',
    lat: 34.9918,
    lng: 135.8058,
    addr: '京都府京都市山科区御陵中内町5',
    access: 'JR・地下鉄・京阪 山科駅 徒歩9分',
    url: 'https://www.kyoto-phu.ac.jp/',
    f: [
      { n: '薬学部', cat: 'med', min: 50.0, max: 52.5 }
    ]
  },
  {
    id: 'kyoto-art-uryuyama',
    u: '京都芸術大学',
    c: '瓜生山キャンパス',
    t: '私立',
    p: '京都府',
    r: '近畿',
    lat: 35.0398,
    lng: 135.7888,
    addr: '京都府京都市左京区北白川瓜生山2-116',
    access: '叡山電鉄 茶山・京都芸術大学駅 徒歩10分',
    url: 'https://www.kyoto-art.ac.jp/',
    f: [
      { n: '芸術学部', cat: 'art', min: 45.0, max: 52.5 }
    ]
  },

  // ==================== 大阪府 ====================
  {
    id: 'osaka-toyonaka',
    u: '大阪大学',
    c: '豊中キャンパス',
    t: '国立',
    p: '大阪府',
    r: '近畿',
    lat: 34.8053,
    lng: 135.4554,
    addr: '大阪府豊中市待兼山町1-1',
    access: '阪急宝塚線 石橋阪大前駅 徒歩15分 / 大阪モノレール 柴原阪大前駅 徒歩7分',
    url: 'https://www.osaka-u.ac.jp/',
    f: [
      { n: '文学部', cat: 'hum', min: 65.0, max: 65.0 },
      { n: '法学部', cat: 'law', min: 65.0, max: 65.0 },
      { n: '経済学部', cat: 'econ', min: 65.0, max: 65.0 },
      { n: '理学部', cat: 'sci', min: 60.0, max: 62.5 },
      { n: '基礎工学部', cat: 'sci', min: 60.0, max: 62.5 },
      { n: '基礎工学部（情報科学科）', cat: 'info', min: 62.5, max: 65.0 }
    ]
  },
  {
    id: 'osaka-suita',
    u: '大阪大学',
    c: '吹田キャンパス',
    t: '国立',
    p: '大阪府',
    r: '近畿',
    lat: 34.8226,
    lng: 135.5241,
    addr: '大阪府吹田市山田丘1-1',
    access: '大阪モノレール 阪大病院前駅 徒歩5分 / 阪急北千里駅 徒歩15分',
    url: 'https://www.osaka-u.ac.jp/',
    f: [
      { n: '人間科学部', cat: 'edu', min: 65.0, max: 65.0 },
      { n: '医学部医学科', cat: 'med', min: 70.0, max: 70.0 },
      { n: '医学部保健学科', cat: 'nurse', min: 57.5, max: 60.0 },
      { n: '歯学部', cat: 'med', min: 60.0, max: 60.0 },
      { n: '薬学部', cat: 'med', min: 62.5, max: 62.5 },
      { n: '工学部', cat: 'sci', min: 60.0, max: 62.5 }
    ]
  },
  {
    id: 'osaka-minoh',
    u: '大阪大学',
    c: '箕面キャンパス',
    t: '国立',
    p: '大阪府',
    r: '近畿',
    lat: 34.8266,
    lng: 135.4892,
    addr: '大阪府箕面市船場東3-5-10',
    access: '北大阪急行 箕面船場阪大前駅 徒歩3分',
    url: 'https://www.osaka-u.ac.jp/',
    f: [
      { n: '外国語学部', cat: 'hum', min: 62.5, max: 65.0 }
    ]
  },
  {
    id: 'osaka-kyoiku-kashiwara',
    u: '大阪教育大学',
    c: '柏原キャンパス',
    t: '国立',
    p: '大阪府',
    r: '近畿',
    lat: 34.5499,
    lng: 135.6494,
    addr: '大阪府柏原市旭ケ丘4-698-1',
    access: '近鉄大阪線 大阪教育大前駅 徒歩15分',
    url: 'https://osaka-kyoiku.ac.jp/',
    f: [
      { n: '教育学部', cat: 'edu', min: 50.0, max: 55.0 }
    ]
  },
  {
    id: 'omu-sugimoto',
    u: '大阪公立大学',
    c: '杉本キャンパス',
    t: '公立',
    p: '大阪府',
    r: '近畿',
    lat: 34.5916,
    lng: 135.5056,
    addr: '大阪府大阪市住吉区杉本3-3-138',
    access: 'JR阪和線 杉本町駅 徒歩5分',
    url: 'https://www.omu.ac.jp/',
    f: [
      { n: '法学部', cat: 'law', min: 60.0, max: 60.0 },
      { n: '経済学部', cat: 'econ', min: 60.0, max: 60.0 },
      { n: '商学部', cat: 'econ', min: 60.0, max: 60.0 },
      { n: '理学部', cat: 'sci', min: 57.5, max: 60.0 },
      { n: '工学部（建築・都市系等）', cat: 'sci', min: 57.5, max: 60.0 },
      { n: '生活科学部（居住環境・人間福祉）', cat: 'edu', min: 55.0, max: 57.5 }
    ]
  },
  {
    id: 'omu-nakamozu',
    u: '大阪公立大学',
    c: '中百舌鳥キャンパス',
    t: '公立',
    p: '大阪府',
    r: '近畿',
    lat: 34.5467,
    lng: 135.5059,
    addr: '大阪府堺市中区学園町1-1',
    access: '南海高野線 白鷺駅 徒歩7分 / 地下鉄なかもず駅 徒歩13分',
    url: 'https://www.omu.ac.jp/',
    f: [
      { n: '現代システム科学域', cat: 'info', min: 57.5, max: 60.0 },
      { n: '工学部（航空宇宙・機械・情報・電気電子・化学等）', cat: 'sci', min: 57.5, max: 60.0 },
      { n: '農学部', cat: 'agri', min: 57.5, max: 60.0 },
      { n: '獣医学部（りんくうキャンパス連携）', cat: 'agri', min: 65.0, max: 65.0 }
    ]
  },
  {
    id: 'omu-morinomiya',
    u: '大阪公立大学',
    c: '森之宮キャンパス',
    t: '公立',
    p: '大阪府',
    r: '近畿',
    lat: 34.6820,
    lng: 135.5393,
    addr: '大阪府大阪市城東区森之宮2-1-132',
    access: 'JR・地下鉄 森ノ宮駅 徒歩8分',
    url: 'https://www.omu.ac.jp/about/campus/morinomiya',
    f: [
      { n: '文学部', cat: 'hum', min: 60.0, max: 62.5, note: '2025年開設' },
      { n: '医学部リハビリテーション学科', cat: 'nurse', min: 55.0, max: 57.5, note: '2025年開設' },
      { n: '生活科学部食栄養学科', cat: 'nurse', min: 55.0, max: 57.5, note: '2025年開設' }
    ]
  },
  {
    id: 'omu-abeno',
    u: '大阪公立大学',
    c: '阿倍野キャンパス',
    t: '公立',
    p: '大阪府',
    r: '近畿',
    lat: 34.6455,
    lng: 135.5091,
    addr: '大阪府大阪市阿倍野区旭町1-4-3',
    access: 'JR・地下鉄 天王寺駅 徒歩10分',
    url: 'https://www.omu.ac.jp/',
    f: [
      { n: '医学部医学科', cat: 'med', min: 67.5, max: 70.0 },
      { n: '看護学部', cat: 'nurse', min: 55.0, max: 57.5 }
    ]
  },
  {
    id: 'ritsumei-oic',
    u: '立命館大学',
    c: '大阪いばらきキャンパス（OIC）',
    t: '私立',
    p: '大阪府',
    r: '近畿',
    lat: 34.8101,
    lng: 135.5612,
    addr: '大阪府茨木市岩倉町2-150',
    access: 'JR京都線 茨木駅 徒歩5分',
    url: 'https://www.ritsumei.ac.jp/',
    f: [
      { n: '経営学部', cat: 'econ', min: 57.5, max: 60.0 },
      { n: '政策科学部', cat: 'intl', min: 57.5, max: 60.0 },
      { n: '総合心理学部', cat: 'edu', min: 57.5, max: 60.0 },
      { n: 'グローバル教養学部', cat: 'intl', min: 60.0, max: 62.5 },
      { n: '映像学部', cat: 'art', min: 55.0, max: 57.5, note: '2024年移転' },
      { n: '情報理工学部', cat: 'info', min: 55.0, max: 57.5, note: '2024年移転' }
    ]
  },
  {
    id: 'kansai-senriyama',
    u: '関西大学',
    c: '千里山キャンパス',
    t: '私立',
    p: '大阪府',
    r: '近畿',
    lat: 34.7745,
    lng: 135.5113,
    addr: '大阪府吹田市山手町3-3-35',
    access: '阪急千里線 関大前駅 徒歩5分',
    url: 'https://www.kansai-u.ac.jp/',
    f: [
      { n: '法学部', cat: 'law', min: 55.0, max: 57.5 },
      { n: '文学部', cat: 'hum', min: 55.0, max: 57.5 },
      { n: '経済学部', cat: 'econ', min: 55.0, max: 57.5 },
      { n: '商学部', cat: 'econ', min: 55.0, max: 57.5 },
      { n: '社会学部', cat: 'hum', min: 55.0, max: 57.5 },
      { n: '政策創造学部', cat: 'intl', min: 55.0, max: 57.5 },
      { n: '外国語学部', cat: 'hum', min: 57.5, max: 60.0 },
      { n: 'システム理工学部', cat: 'sci', min: 52.5, max: 55.0 },
      { n: '環境都市工学部（建築等）', cat: 'sci', min: 52.5, max: 55.0 },
      { n: '化学生命工学部', cat: 'sci', min: 52.5, max: 55.0 },
      { n: 'ビジネスデータサイエンス学部（吹田みらい）', cat: 'info', min: 55.0, max: 57.5 }
    ]
  },
  {
    id: 'kansai-takatsuki',
    u: '関西大学',
    c: '高槻キャンパス',
    t: '私立',
    p: '大阪府',
    r: '近畿',
    lat: 34.8881,
    lng: 135.5956,
    addr: '大阪府高槻市霊仙寺町2-1-1',
    access: 'JR高槻駅・富田駅 バス20分',
    url: 'https://www.kansai-u.ac.jp/',
    f: [
      { n: '総合情報学部', cat: 'info', min: 55.0, max: 57.5 }
    ]
  },
  {
    id: 'kansai-sakai',
    u: '関西大学',
    c: '堺キャンパス',
    t: '私立',
    p: '大阪府',
    r: '近畿',
    lat: 34.5880,
    lng: 135.4878,
    addr: '大阪府堺市堺区香ヶ丘町1-11-1',
    access: '南海高野線 浅香山駅 徒歩1分',
    url: 'https://www.kansai-u.ac.jp/',
    f: [
      { n: '人間健康学部', cat: 'art', min: 52.5, max: 55.0 }
    ]
  },
  {
    id: 'kindai-higashiosaka',
    u: '近畿大学',
    c: '東大阪キャンパス',
    t: '私立',
    p: '大阪府',
    r: '近畿',
    lat: 34.6510,
    lng: 135.5882,
    addr: '大阪府東大阪市小若江3-4-1',
    access: '近鉄大阪線 長瀬駅 徒歩10分',
    url: 'https://www.kindai.ac.jp/',
    f: [
      { n: '法学部', cat: 'law', min: 50.0, max: 52.5 },
      { n: '経済学部', cat: 'econ', min: 52.5, max: 55.0 },
      { n: '経営学部', cat: 'econ', min: 52.5, max: 55.0 },
      { n: '理工学部', cat: 'sci', min: 50.0, max: 52.5 },
      { n: '建築学部', cat: 'sci', min: 52.5, max: 55.0 },
      { n: '薬学部', cat: 'med', min: 52.5, max: 55.0 },
      { n: '文芸学部', cat: 'hum', min: 50.0, max: 55.0 },
      { n: '総合社会学部', cat: 'hum', min: 52.5, max: 55.0 },
      { n: '国際学部', cat: 'intl', min: 52.5, max: 55.0 },
      { n: '情報学部', cat: 'info', min: 52.5, max: 55.0 }
    ]
  },
  {
    id: 'kindai-osakasayama',
    u: '近畿大学',
    c: 'おおさかメディカルキャンパス（泉ヶ丘/狭山）',
    t: '私立',
    p: '大阪府',
    r: '近畿',
    lat: 34.4820,
    lng: 135.5453,
    addr: '大阪府大阪狭山市大野東377-2',
    access: '南海高野線 金剛駅 バス15分',
    url: 'https://www.med.kindai.ac.jp/',
    f: [
      { n: '医学部', cat: 'med', min: 65.0, max: 67.5 }
    ]
  },
  {
    id: 'oit-omiya',
    u: '大阪工業大学',
    c: '大宮キャンパス',
    t: '私立',
    p: '大阪府',
    r: '近畿',
    lat: 34.7302,
    lng: 135.5451,
    addr: '大阪府大阪市旭区大宮5-16-1',
    access: '地下鉄谷町線 千林大宮駅 徒歩12分',
    url: 'https://www.oit.ac.jp/',
    f: [
      { n: '工学部', cat: 'sci', min: 45.0, max: 50.0 },
      { n: '知的財産学部', cat: 'law', min: 45.0, max: 47.5 }
    ]
  },
  {
    id: 'oit-umeda',
    u: '大阪工業大学',
    c: '梅田キャンパス',
    t: '私立',
    p: '大阪府',
    r: '近畿',
    lat: 34.7061,
    lng: 135.5008,
    addr: '大阪府大阪市北区茶屋町1-45',
    access: 'JR大阪駅 徒歩5分 / 阪急大阪梅田駅 徒歩3分',
    url: 'https://www.oit.ac.jp/',
    f: [
      { n: 'ロボティクス＆デザイン工学部', cat: 'sci', min: 47.5, max: 52.5 }
    ]
  },
  {
    id: 'ompu-takatsuki',
    u: '大阪医科薬科大学',
    c: '本部キャンパス（高槻）',
    t: '私立',
    p: '大阪府',
    r: '近畿',
    lat: 34.8495,
    lng: 135.6227,
    addr: '大阪府高槻市大学町2-7',
    access: '阪急高槻市駅 徒歩3分 / JR高槻駅 徒歩8分',
    url: 'https://www.ompu.ac.jp/',
    f: [
      { n: '医学部', cat: 'med', min: 67.5, max: 70.0 },
      { n: '薬学部（阿武山）', cat: 'med', min: 47.5, max: 50.0 },
      { n: '看護学部', cat: 'nurse', min: 47.5, max: 52.5 }
    ]
  },
  {
    id: 'kmu-hirakata',
    u: '関西医科大学',
    c: '枚方キャンパス',
    t: '私立',
    p: '大阪府',
    r: '近畿',
    lat: 34.8195,
    lng: 135.6471,
    addr: '大阪府枚方市新町2-5-1',
    access: '京阪本線 枚方市駅 徒歩5分',
    url: 'https://www.kmu.ac.jp/',
    f: [
      { n: '医学部', cat: 'med', min: 67.5, max: 67.5 },
      { n: '看護学部', cat: 'nurse', min: 47.5, max: 50.0 },
      { n: 'リハビリテーション学部', cat: 'nurse', min: 45.0, max: 47.5 }
    ]
  },
  {
    id: 'kansaigaidai-nakamiya',
    u: '関西外国語大学',
    c: '中宮キャンパス',
    t: '私立',
    p: '大阪府',
    r: '近畿',
    lat: 34.8235,
    lng: 135.6626,
    addr: '大阪府枚方市中宮東之町16-1',
    access: '京阪本線 枚方市駅 バス7分',
    url: 'https://www.kansaigaidai.ac.jp/',
    f: [
      { n: '外国語学部', cat: 'hum', min: 47.5, max: 52.5 },
      { n: '英語国際学部', cat: 'intl', min: 47.5, max: 50.0 },
      { n: '国際共生学部', cat: 'intl', min: 47.5, max: 52.5 }
    ]
  },
  {
    id: 'osaka-geidai-kanan',
    u: '大阪芸術大学',
    c: '河南キャンパス',
    t: '私立',
    p: '大阪府',
    r: '近畿',
    lat: 34.4834,
    lng: 135.6295,
    addr: '大阪府南河内郡河南町東山469',
    access: '近鉄長野線 喜志駅 スクールバス10分',
    url: 'https://www.osaka-geidai.ac.jp/',
    f: [
      { n: '芸術学部', cat: 'art', min: 42.5, max: 47.5 }
    ]
  },
  {
    id: 'yamato-suita',
    u: '大和大学',
    c: '吹田キャンパス',
    t: '私立',
    p: '大阪府',
    r: '近畿',
    lat: 34.7652,
    lng: 135.5240,
    addr: '大阪府吹田市片山町2-5-1',
    access: 'JR吹田駅 徒歩7分',
    url: 'https://www.yamato-u.ac.jp/',
    f: [
      { n: '教育学部', cat: 'edu', min: 47.5, max: 52.5 },
      { n: '保健医療学部', cat: 'nurse', min: 45.0, max: 50.0 },
      { n: '政治経済学部', cat: 'law', min: 50.0, max: 55.0 },
      { n: '社会学部', cat: 'hum', min: 47.5, max: 52.5 },
      { n: '理工学部', cat: 'sci', min: 47.5, max: 52.5 },
      { n: '情報学部', cat: 'info', min: 50.0, max: 52.5 }
    ]
  },

  // ==================== 兵庫県 ====================
  {
    id: 'kobe-rokkodai',
    u: '神戸大学',
    c: '六甲台キャンパス',
    t: '国立',
    p: '兵庫県',
    r: '近畿',
    lat: 34.7259,
    lng: 135.2356,
    addr: '兵庫県神戸市灘区六甲台町1-1',
    access: '阪急神戸線 六甲駅 徒歩15分 / バス10分',
    url: 'https://www.kobe-u.ac.jp/',
    f: [
      { n: '文学部', cat: 'hum', min: 62.5, max: 62.5 },
      { n: '国際人間科学部', cat: 'intl', min: 60.0, max: 62.5 },
      { n: '法学部', cat: 'law', min: 62.5, max: 65.0 },
      { n: '経済学部', cat: 'econ', min: 62.5, max: 65.0 },
      { n: '経営学部', cat: 'econ', min: 62.5, max: 65.0 },
      { n: '理学部', cat: 'sci', min: 57.5, max: 60.0 },
      { n: '工学部', cat: 'sci', min: 57.5, max: 62.5 },
      { n: '農学部', cat: 'agri', min: 60.0, max: 60.0 },
      { n: 'システム情報学部', cat: 'info', min: 60.0, max: 62.5 }
    ]
  },
  {
    id: 'kobe-kusunoki',
    u: '神戸大学',
    c: '楠キャンパス',
    t: '国立',
    p: '兵庫県',
    r: '近畿',
    lat: 34.6852,
    lng: 135.1743,
    addr: '兵庫県神戸市中央区楠町7-5-1',
    access: '地下鉄大倉山駅 徒歩5分 / JR神戸駅 徒歩15分',
    url: 'https://www.med.kobe-u.ac.jp/',
    f: [
      { n: '医学部医学科', cat: 'med', min: 67.5, max: 70.0 }
    ]
  },
  {
    id: 'kobe-myodani',
    u: '神戸大学',
    c: '名谷キャンパス',
    t: '国立',
    p: '兵庫県',
    r: '近畿',
    lat: 34.6797,
    lng: 135.0913,
    addr: '兵庫県神戸市須磨区友が丘7-10-2',
    access: '神戸市営地下鉄 名谷駅 徒歩15分',
    url: 'https://www.ams.kobe-u.ac.jp/',
    f: [
      { n: '医学部保健学科', cat: 'nurse', min: 55.0, max: 57.5 }
    ]
  },
  {
    id: 'kobe-fukae',
    u: '神戸大学',
    c: '深江キャンパス',
    t: '国立',
    p: '兵庫県',
    r: '近畿',
    lat: 34.7183,
    lng: 135.2914,
    addr: '兵庫県神戸市東灘区深江南町5-1-1',
    access: '阪神本線 深江駅 徒歩10分',
    url: 'https://www.maritime.kobe-u.ac.jp/',
    f: [
      { n: '海洋政策科学部', cat: 'sci', min: 55.0, max: 57.5 }
    ]
  },
  {
    id: 'u-hyogo-kobe',
    u: '兵庫県立大学',
    c: '神戸商科キャンパス',
    t: '公立',
    p: '兵庫県',
    r: '近畿',
    lat: 34.6820,
    lng: 135.0558,
    addr: '兵庫県神戸市西区学園西町8-2-1',
    access: '神戸市営地下鉄 学園都市駅 徒歩10分',
    url: 'https://www.u-hyogo.ac.jp/',
    f: [
      { n: '国際商経学部', cat: 'econ', min: 55.0, max: 57.5 },
      { n: '社会情報科学部', cat: 'info', min: 55.0, max: 57.5 }
    ]
  },
  {
    id: 'u-hyogo-himeji',
    u: '兵庫県立大学',
    c: '姫路工学キャンパス',
    t: '公立',
    p: '兵庫県',
    r: '近畿',
    lat: 34.8658,
    lng: 134.6563,
    addr: '兵庫県姫路市書写2167',
    access: 'JR姫路駅 バス25分',
    url: 'https://www.u-hyogo.ac.jp/',
    f: [
      { n: '工学部', cat: 'sci', min: 50.0, max: 52.5 }
    ]
  },
  {
    id: 'kobe-cufs-gakuen',
    u: '神戸市外国語大学',
    c: '学園都市キャンパス',
    t: '公立',
    p: '兵庫県',
    r: '近畿',
    lat: 34.6819,
    lng: 135.0617,
    addr: '兵庫県神戸市西区学園東町9-1',
    access: '神戸市営地下鉄 学園都市駅 徒歩3分',
    url: 'https://www.kobe-cufs.ac.jp/',
    f: [
      { n: '外国語学部', cat: 'hum', min: 57.5, max: 60.0 }
    ]
  },
  {
    id: 'kwansei-uegahara',
    u: '関西学院大学',
    c: '西宮上ケ原キャンパス',
    t: '私立',
    p: '兵庫県',
    r: '近畿',
    lat: 34.7652,
    lng: 135.3463,
    addr: '兵庫県西宮市上ケ原一番町1-155',
    access: '阪急今津線 甲東園駅 徒歩12分',
    url: 'https://www.kwansei.ac.jp/',
    f: [
      { n: '神学部', cat: 'hum', min: 50.0, max: 52.5 },
      { n: '文学部', cat: 'hum', min: 55.0, max: 57.5 },
      { n: '社会学部', cat: 'hum', min: 55.0, max: 57.5 },
      { n: '法学部', cat: 'law', min: 55.0, max: 57.5 },
      { n: '経済学部', cat: 'econ', min: 55.0, max: 57.5 },
      { n: '商学部', cat: 'econ', min: 55.0, max: 57.5 },
      { n: '人間福祉学部', cat: 'edu', min: 52.5, max: 55.0 },
      { n: '国際学部', cat: 'intl', min: 60.0, max: 62.5 }
    ]
  },
  {
    id: 'kwansei-sanda',
    u: '関西学院大学',
    c: '神戸三田キャンパス',
    t: '私立',
    p: '兵庫県',
    r: '近畿',
    lat: 34.9182,
    lng: 135.1666,
    addr: '兵庫県三田市学園上ケ原1',
    access: 'JR新三田駅 バス15分',
    url: 'https://www.kwansei.ac.jp/',
    f: [
      { n: '総合政策学部', cat: 'intl', min: 52.5, max: 55.0 },
      { n: '理学部', cat: 'sci', min: 50.0, max: 52.5 },
      { n: '工学部（情報工学・知能機械・電気等）', cat: 'info', min: 50.0, max: 55.0 },
      { n: '生命環境学部', cat: 'agri', min: 50.0, max: 52.5 },
      { n: '建築学部', cat: 'sci', min: 52.5, max: 55.0 }
    ]
  },
  {
    id: 'kwansei-seiwa',
    u: '関西学院大学',
    c: '西宮聖和キャンパス',
    t: '私立',
    p: '兵庫県',
    r: '近畿',
    lat: 34.7623,
    lng: 135.3524,
    addr: '兵庫県西宮市岡田山7-54',
    access: '阪急今津線 門戸厄神駅 徒歩13分',
    url: 'https://www.kwansei.ac.jp/',
    f: [
      { n: '教育学部', cat: 'edu', min: 52.5, max: 57.5 }
    ]
  },
  {
    id: 'konan-okamoto',
    u: '甲南大学',
    c: '岡本キャンパス',
    t: '私立',
    p: '兵庫県',
    r: '近畿',
    lat: 34.7321,
    lng: 135.2683,
    addr: '兵庫県神戸市東灘区岡本8-9-1',
    access: '阪急神戸線 岡本駅 徒歩10分 / JR摂津本山駅 徒歩12分',
    url: 'https://www.konan-u.ac.jp/',
    f: [
      { n: '文学部', cat: 'hum', min: 50.0, max: 52.5 },
      { n: '理工学部', cat: 'sci', min: 47.5, max: 50.0 },
      { n: '経済学部', cat: 'econ', min: 50.0, max: 52.5 },
      { n: '法学部', cat: 'law', min: 50.0, max: 52.5 },
      { n: '経営学部', cat: 'econ', min: 50.0, max: 52.5 },
      { n: '知能情報学部', cat: 'info', min: 50.0, max: 52.5 }
    ]
  },
  {
    id: 'hyo-med-nishinomiya',
    u: '兵庫医科大学',
    c: '西宮キャンパス',
    t: '私立',
    p: '兵庫県',
    r: '近畿',
    lat: 34.7219,
    lng: 135.3746,
    addr: '兵庫県西宮市武庫川町1-1',
    access: '阪神本線 武庫川駅 徒歩5分',
    url: 'https://www.hyo-med.ac.jp/',
    f: [
      { n: '医学部', cat: 'med', min: 65.0, max: 65.0 },
      { n: '薬学部（神戸）', cat: 'med', min: 42.5, max: 45.0 },
      { n: '看護学部（神戸）', cat: 'nurse', min: 45.0, max: 47.5 }
    ]
  },
  {
    id: 'mukogawa-chuo',
    u: '武庫川女子大学',
    c: '中央キャンパス',
    t: '私立',
    p: '兵庫県',
    r: '近畿',
    lat: 34.7166,
    lng: 135.3679,
    addr: '兵庫県西宮市池開町6-46',
    access: '阪神本線 鳴尾・武庫川女子大前駅 徒歩7分',
    url: 'https://www.mukogawa-u.ac.jp/',
    f: [
      { n: '文学部', cat: 'hum', min: 45.0, max: 50.0 },
      { n: '教育学部', cat: 'edu', min: 47.5, max: 50.0 },
      { n: '心理・社会福祉学部', cat: 'edu', min: 45.0, max: 50.0 },
      { n: '食物栄養科学部', cat: 'nurse', min: 47.5, max: 52.5 },
      { n: '建築学部', cat: 'sci', min: 47.5, max: 50.0 },
      { n: '薬学部（浜甲子園）', cat: 'med', min: 45.0, max: 47.5 },
      { n: '看護学部', cat: 'nurse', min: 47.5, max: 50.0 }
    ]
  },

  // ==================== 奈良県 ====================
  {
    id: 'nara-wu-kitauoya',
    u: '奈良女子大学',
    c: '北魚屋キャンパス',
    t: '国立',
    p: '奈良県',
    r: '近畿',
    lat: 34.6877,
    lng: 135.8273,
    addr: '奈良県奈良市北魚屋東町',
    access: '近鉄奈良駅 徒歩5分',
    url: 'https://www.nara-wu.ac.jp/',
    f: [
      { n: '文学部', cat: 'hum', min: 57.5, max: 57.5 },
      { n: '理学部', cat: 'sci', min: 52.5, max: 55.0 },
      { n: '生活環境学部', cat: 'edu', min: 52.5, max: 57.5 },
      { n: '工学部', cat: 'sci', min: 52.5, max: 55.0 }
    ]
  },
  {
    id: 'nara-edu-takabatake',
    u: '奈良教育大学',
    c: '高畑キャンパス',
    t: '国立',
    p: '奈良県',
    r: '近畿',
    lat: 34.6754,
    lng: 135.8390,
    addr: '奈良県奈良市高畑町',
    access: '近鉄奈良駅 バス10分',
    url: 'https://www.nara-edu.ac.jp/',
    f: [
      { n: '教育学部', cat: 'edu', min: 50.0, max: 52.5 }
    ]
  },
  {
    id: 'naramed-kashihara',
    u: '奈良県立医科大学',
    c: '橿原キャンパス',
    t: '公立',
    p: '奈良県',
    r: '近畿',
    lat: 34.5023,
    lng: 135.7927,
    addr: '奈良県橿原市四条町840',
    access: '近鉄八木西口駅 徒歩8分 / 大和八木駅 徒歩15分',
    url: 'https://www.naramed-u.ac.jp/',
    f: [
      { n: '医学部医学科', cat: 'med', min: 67.5, max: 67.5 },
      { n: '医学部看護学科', cat: 'nurse', min: 52.5, max: 55.0 }
    ]
  },
  {
    id: 'kindai-nara',
    u: '近畿大学',
    c: '奈良キャンパス（農学部）',
    t: '私立',
    p: '奈良県',
    r: '近畿',
    lat: 34.6709,
    lng: 135.7367,
    addr: '奈良県奈良市中町3327-204',
    access: '近鉄奈良線 富雄駅 バス10分',
    url: 'https://www.nara.kindai.ac.jp/',
    f: [
      { n: '農学部（農業・水産・バイオ・食品栄養等）', cat: 'agri', min: 47.5, max: 52.5 }
    ]
  },

  // ==================== 和歌山県 ====================
  {
    id: 'wakayama-sakaedani',
    u: '和歌山大学',
    c: '栄谷キャンパス',
    t: '国立',
    p: '和歌山県',
    r: '近畿',
    lat: 34.2663,
    lng: 135.1518,
    addr: '和歌山県和歌山市栄谷930',
    access: '南海本線 和歌山大学前駅 バス4分 / 徒歩20分',
    url: 'https://www.wakayama-u.ac.jp/',
    f: [
      { n: '教育学部', cat: 'edu', min: 47.5, max: 50.0 },
      { n: '経済学部', cat: 'econ', min: 50.0, max: 52.5 },
      { n: 'システム工学部', cat: 'sci', min: 47.5, max: 50.0 },
      { n: '観光学部', cat: 'intl', min: 50.0, max: 52.5 },
      { n: '社会インフォマティクス学環', cat: 'info', min: 50.0, max: 52.5 }
    ]
  },
  {
    id: 'wakayama-med-kimiidera',
    u: '和歌山県立医科大学',
    c: '紀三井寺キャンパス',
    t: '公立',
    p: '和歌山県',
    r: '近畿',
    lat: 34.1873,
    lng: 135.1820,
    addr: '和歌山県和歌山市紀三井寺811-1',
    access: 'JRきのくに線 紀三井寺駅 徒歩10分',
    url: 'https://www.wakayama-med.ac.jp/',
    f: [
      { n: '医学部', cat: 'med', min: 65.0, max: 67.5 },
      { n: '薬学部（伏虎）', cat: 'med', min: 55.0, max: 57.5 },
      { n: '保健看護学部（三葛）', cat: 'nurse', min: 50.0, max: 52.5 }
    ]
  },
  {
    id: 'kindai-wakayama',
    u: '近畿大学',
    c: '和歌山キャンパス（生物理工学部）',
    t: '私立',
    p: '和歌山県',
    r: '近畿',
    lat: 34.2943,
    lng: 135.3358,
    addr: '和歌山県紀の川市西三谷930',
    access: 'JR紀伊駅 バス25分',
    url: 'https://www.waka.kindai.ac.jp/',
    f: [
      { n: '生物理工学部', cat: 'agri', min: 42.5, max: 47.5 }
    ]
  }
);

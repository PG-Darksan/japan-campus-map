window.CAMPUS_DATA = window.CAMPUS_DATA || [];
window.CAMPUS_DATA.push(
  // ==================== 福岡県 ====================
  {
    id: 'kyushu-ito',
    u: '九州大学',
    c: '伊都キャンパス',
    t: '国立',
    p: '福岡県',
    r: '九州・沖縄',
    lat: 33.5966,
    lng: 130.2194,
    addr: '福岡県福岡市西区元岡744',
    access: 'JR筑肥線 九大学研都市駅 バス15分',
    url: 'https://www.kyushu-u.ac.jp/',
    f: [
      { n: '共創学部', cat: 'intl', min: 60.0, max: 62.5 },
      { n: '文学部', cat: 'hum', min: 60.0, max: 62.5 },
      { n: '教育学部', cat: 'edu', min: 60.0, max: 62.5 },
      { n: '法学部', cat: 'law', min: 62.5, max: 62.5 },
      { n: '経済学部', cat: 'econ', min: 60.0, max: 62.5 },
      { n: '理学部', cat: 'sci', min: 57.5, max: 60.0 },
      { n: '工学部', cat: 'sci', min: 57.5, max: 60.0 },
      { n: '工学部（電気情報工学科）', cat: 'info', min: 60.0, max: 60.0 },
      { n: '農学部', cat: 'agri', min: 57.5, max: 60.0 }
    ]
  },
  {
    id: 'kyushu-maidashi',
    u: '九州大学',
    c: '病院キャンパス（馬出）',
    t: '国立',
    p: '福岡県',
    r: '九州・沖縄',
    lat: 33.6085,
    lng: 130.4150,
    addr: '福岡県福岡市東区馬出3-1-1',
    access: '福岡市地下鉄箱崎線 馬出九大病院前駅 徒歩5分',
    url: 'https://www.kyushu-u.ac.jp/',
    f: [
      { n: '医学部医学科', cat: 'med', min: 67.5, max: 70.0 },
      { n: '医学部生命科学・保健学科', cat: 'nurse', min: 55.0, max: 60.0 },
      { n: '歯学部', cat: 'med', min: 57.5, max: 60.0 },
      { n: '薬学部', cat: 'med', min: 62.5, max: 62.5 }
    ]
  },
  {
    id: 'kyushu-ohashi',
    u: '九州大学',
    c: '大橋キャンパス',
    t: '国立',
    p: '福岡県',
    r: '九州・沖縄',
    lat: 33.5608,
    lng: 130.4301,
    addr: '福岡県福岡市南区塩原4-9-1',
    access: '西鉄天神大牟田線 大橋駅 徒歩5分',
    url: 'https://www.design.kyushu-u.ac.jp/',
    f: [
      { n: '芸術工学部', cat: 'art', min: 57.5, max: 60.0 }
    ]
  },
  {
    id: 'kyutech-tobata',
    u: '九州工業大学',
    c: '戸畑キャンパス',
    t: '国立',
    p: '福岡県',
    r: '九州・沖縄',
    lat: 33.8935,
    lng: 130.8402,
    addr: '福岡県北九州市戸畑区仙水町1-1',
    access: 'JR鹿児島本線 九州工大前駅 徒歩8分',
    url: 'https://www.kyutech.ac.jp/',
    f: [
      { n: '工学部', cat: 'sci', min: 50.0, max: 52.5 }
    ]
  },
  {
    id: 'kyutech-iizuka',
    u: '九州工業大学',
    c: '飯塚キャンパス（情報工学部）',
    t: '国立',
    p: '福岡県',
    r: '九州・沖縄',
    lat: 33.6531,
    lng: 130.6719,
    addr: '福岡県飯塚市川津680-4',
    access: 'JR新飯塚駅 バス15分',
    url: 'https://www.iizuka.kyutech.ac.jp/',
    f: [
      { n: '情報工学部', cat: 'info', min: 50.0, max: 52.5 }
    ]
  },
  {
    id: 'fukuoka-edu-munakata',
    u: '福岡教育大学',
    c: '宗像キャンパス',
    t: '国立',
    p: '福岡県',
    r: '九州・沖縄',
    lat: 33.8165,
    lng: 130.5920,
    addr: '福岡県宗像市赤間文京町1-1',
    access: 'JR鹿児島本線 教育大前駅 徒歩5分',
    url: 'https://www.fukuoka-edu.ac.jp/',
    f: [
      { n: '教育学部', cat: 'edu', min: 47.5, max: 52.5 }
    ]
  },
  {
    id: 'kitakyu-kitagata',
    u: '北九州市立大学',
    c: '北方キャンパス',
    t: '公立',
    p: '福岡県',
    r: '九州・沖縄',
    lat: 33.8442,
    lng: 130.8756,
    addr: '福岡県北九州市小倉南区北方4-2-1',
    access: '北九州モノレール 競馬場前駅 徒歩3分',
    url: 'https://www.kitakyu-u.ac.jp/',
    f: [
      { n: '外国語学部', cat: 'hum', min: 52.5, max: 55.0 },
      { n: '経済学部', cat: 'econ', min: 52.5, max: 55.0 },
      { n: '文学部', cat: 'hum', min: 52.5, max: 55.0 },
      { n: '法学部', cat: 'law', min: 52.5, max: 55.0 },
      { n: '地域創生学群', cat: 'intl', min: 50.0, max: 52.5 }
    ]
  },
  {
    id: 'kitakyu-hibikino',
    u: '北九州市立大学',
    c: 'ひびきのキャンパス',
    t: '公立',
    p: '福岡県',
    r: '九州・沖縄',
    lat: 33.8891,
    lng: 130.7105,
    addr: '福岡県北九州市若松区ひびきの1-1',
    access: 'JR折尾駅 バス15分',
    url: 'https://www.kitakyu-u.ac.jp/',
    f: [
      { n: '国際環境工学部', cat: 'sci', min: 47.5, max: 52.5 }
    ]
  },
  {
    id: 'seinan-nishijin',
    u: '西南学院大学',
    c: '西新キャンパス',
    t: '私立',
    p: '福岡県',
    r: '九州・沖縄',
    lat: 33.5836,
    lng: 130.3547,
    addr: '福岡県福岡市早良区西新6-2-92',
    access: '福岡市地下鉄空港線 西新駅 徒歩5分',
    url: 'https://www.seinan-gu.ac.jp/',
    f: [
      { n: '神学部', cat: 'hum', min: 47.5, max: 50.0 },
      { n: '外国語学部', cat: 'hum', min: 52.5, max: 55.0 },
      { n: '商学部', cat: 'econ', min: 52.5, max: 55.0 },
      { n: '経済学部', cat: 'econ', min: 52.5, max: 55.0 },
      { n: '法学部', cat: 'law', min: 52.5, max: 55.0 },
      { n: '人間科学部', cat: 'edu', min: 52.5, max: 55.0 },
      { n: '国際文化学部', cat: 'intl', min: 52.5, max: 55.0 }
    ]
  },
  {
    id: 'fukuoka-nanakuma',
    u: '福岡大学',
    c: '七隈キャンパス',
    t: '私立',
    p: '福岡県',
    r: '九州・沖縄',
    lat: 33.5476,
    lng: 130.3637,
    addr: '福岡県福岡市城南区七隈8-19-1',
    access: '福岡市地下鉄七隈線 福大前駅 徒歩1分',
    url: 'https://www.fukuoka-u.ac.jp/',
    f: [
      { n: '人文学部', cat: 'hum', min: 47.5, max: 50.0 },
      { n: '法学部', cat: 'law', min: 47.5, max: 50.0 },
      { n: '経済学部', cat: 'econ', min: 47.5, max: 50.0 },
      { n: '商学部', cat: 'econ', min: 47.5, max: 50.0 },
      { n: '理学部', cat: 'sci', min: 45.0, max: 47.5 },
      { n: '工学部', cat: 'sci', min: 45.0, max: 50.0 },
      { n: '医学部医学科', cat: 'med', min: 65.0, max: 65.0 },
      { n: '医学部看護学科', cat: 'nurse', min: 47.5, max: 50.0 },
      { n: '薬学部', cat: 'med', min: 47.5, max: 50.0 },
      { n: 'スポーツ科学部', cat: 'art', min: 45.0, max: 47.5 }
    ]
  },
  {
    id: 'uoeh-kitakyushu',
    u: '産業医科大学',
    c: '折尾キャンパス',
    t: '私立',
    p: '福岡県',
    r: '九州・沖縄',
    lat: 33.8806,
    lng: 130.7209,
    addr: '福岡県北九州市八幡西区医生ケ丘1-1',
    access: 'JR折尾駅 バス10分',
    url: 'https://www.uoeh-u.ac.jp/',
    f: [
      { n: '医学部', cat: 'med', min: 65.0, max: 67.5 },
      { n: '産業保健学部', cat: 'nurse', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'kurume-asahi',
    u: '久留米大学',
    c: '旭町キャンパス（医学部）',
    t: '私立',
    p: '福岡県',
    r: '九州・沖縄',
    lat: 33.3292,
    lng: 130.5112,
    addr: '福岡県久留米市旭町67',
    access: 'JR久留米駅 徒歩12分',
    url: 'https://www.kurume-u.ac.jp/',
    f: [
      { n: '医学部医学科', cat: 'med', min: 65.0, max: 65.0 },
      { n: '医学部看護学科', cat: 'nurse', min: 45.0, max: 47.5 }
    ]
  },
  {
    id: 'kyusan-kashii',
    u: '九州産業大学',
    c: '香椎キャンパス',
    t: '私立',
    p: '福岡県',
    r: '九州・沖縄',
    lat: 33.6709,
    lng: 130.4451,
    addr: '福岡県福岡市東区松香台2-3-1',
    access: 'JR鹿児島本線 九産大前駅 徒歩1分',
    url: 'https://www.kyusan-u.ac.jp/',
    f: [
      { n: '国際文化学部', cat: 'intl', min: 42.5, max: 45.0 },
      { n: '経済学部', cat: 'econ', min: 42.5, max: 45.0 },
      { n: '商学部', cat: 'econ', min: 42.5, max: 45.0 },
      { n: '理工学部', cat: 'sci', min: 42.5, max: 45.0 },
      { n: '建築都市工学部', cat: 'sci', min: 42.5, max: 47.5 },
      { n: '芸術学部', cat: 'art', min: 42.5, max: 47.5 }
    ]
  },
  {
    id: 'kindai-fukuoka',
    u: '近畿大学',
    c: '福岡キャンパス（産業理工学部）',
    t: '私立',
    p: '福岡県',
    r: '九州・沖縄',
    lat: 33.6431,
    lng: 130.6929,
    addr: '福岡県飯塚市柏の森11-6',
    access: 'JR新飯塚駅 バス5分',
    url: 'https://www.fuk.kindai.ac.jp/',
    f: [
      { n: '産業理工学部（情報・建築・電気・経営ビジネス等）', cat: 'sci', min: 42.5, max: 47.5 }
    ]
  },

  // ==================== 佐賀県 ====================
  {
    id: 'saga-honjo',
    u: '佐賀大学',
    c: '本庄キャンパス',
    t: '国立',
    p: '佐賀県',
    r: '九州・沖縄',
    lat: 33.2414,
    lng: 130.2903,
    addr: '佐賀県佐賀市本庄町1',
    access: 'JR佐賀駅 バス15分（佐大前）',
    url: 'https://www.saga-u.ac.jp/',
    f: [
      { n: '教育学部', cat: 'edu', min: 47.5, max: 50.0 },
      { n: '芸術地域デザイン学部', cat: 'art', min: 47.5, max: 50.0 },
      { n: '経済学部', cat: 'econ', min: 50.0, max: 50.0 },
      { n: '理工学部', cat: 'sci', min: 47.5, max: 50.0 },
      { n: '農学部', cat: 'agri', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'saga-nabeshima',
    u: '佐賀大学',
    c: '鍋島キャンパス（医学部）',
    t: '国立',
    p: '佐賀県',
    r: '九州・沖縄',
    lat: 33.2852,
    lng: 130.2665,
    addr: '佐賀県佐賀市鍋島5-1-1',
    access: 'JR佐賀駅 バス25分（佐賀大学病院）',
    url: 'https://www.med.saga-u.ac.jp/',
    f: [
      { n: '医学部医学科', cat: 'med', min: 65.0, max: 65.0 },
      { n: '医学部看護学科', cat: 'nurse', min: 47.5, max: 50.0 }
    ]
  },

  // ==================== 長崎県 ====================
  {
    id: 'nagasaki-bunkyo',
    u: '長崎大学',
    c: '文教キャンパス',
    t: '国立',
    p: '長崎県',
    r: '九州・沖縄',
    lat: 32.7859,
    lng: 129.8648,
    addr: '長崎県長崎市文教町1-14',
    access: '長崎電気軌道 長崎大学電停 徒歩1分',
    url: 'https://www.nagasaki-u.ac.jp/',
    f: [
      { n: '多文化社会学部', cat: 'intl', min: 52.5, max: 55.0 },
      { n: '教育学部', cat: 'edu', min: 47.5, max: 52.5 },
      { n: '情報データ科学部', cat: 'info', min: 50.0, max: 52.5 },
      { n: '薬学部', cat: 'med', min: 57.5, max: 57.5 },
      { n: '工学部', cat: 'sci', min: 47.5, max: 50.0 },
      { n: '環境科学部', cat: 'sci', min: 50.0, max: 52.5 },
      { n: '水産学部', cat: 'agri', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'nagasaki-sakamoto',
    u: '長崎大学',
    c: '坂本キャンパス（医・歯）',
    t: '国立',
    p: '長崎県',
    r: '九州・沖縄',
    lat: 32.7717,
    lng: 129.8685,
    addr: '長崎県長崎市坂本1-12-4',
    access: '長崎電気軌道 大学病院電停 徒歩8分',
    url: 'https://www.nagasaki-u.ac.jp/',
    f: [
      { n: '医学部医学科', cat: 'med', min: 65.0, max: 67.5 },
      { n: '医学部保健学科', cat: 'nurse', min: 50.0, max: 52.5 },
      { n: '歯学部', cat: 'med', min: 52.5, max: 55.0 }
    ]
  },
  {
    id: 'nagasaki-katafuchi',
    u: '長崎大学',
    c: '片淵キャンパス（経済学部）',
    t: '国立',
    p: '長崎県',
    r: '九州・沖縄',
    lat: 32.7556,
    lng: 129.8878,
    addr: '長崎県長崎市片淵4-2-1',
    access: '長崎電気軌道 新大工町電停 徒歩10分',
    url: 'https://www.econ.nagasaki-u.ac.jp/',
    f: [
      { n: '経済学部', cat: 'econ', min: 50.0, max: 52.5 }
    ]
  },
  {
    id: 'sun-sasebo',
    u: '長崎県立大学',
    c: '佐世保校',
    t: '公立',
    p: '長崎県',
    r: '九州・沖縄',
    lat: 33.1966,
    lng: 129.7010,
    addr: '長崎県佐世保市川下町123',
    access: '松浦鉄道 大学駅 徒歩3分',
    url: 'https://sun.ac.jp/',
    f: [
      { n: '経営学部', cat: 'econ', min: 47.5, max: 50.0 },
      { n: '地域創造学部', cat: 'econ', min: 47.5, max: 50.0 }
    ]
  },

  // ==================== 熊本県 ====================
  {
    id: 'kumamoto-kurokami',
    u: '熊本大学',
    c: '黒髪キャンパス',
    t: '国立',
    p: '熊本県',
    r: '九州・沖縄',
    lat: 32.8141,
    lng: 130.7277,
    addr: '熊本県熊本市中央区黒髪2-40-1',
    access: 'JR竜田口駅 バス10分 / 熊本駅 バス25分',
    url: 'https://www.kumamoto-u.ac.jp/',
    f: [
      { n: '文学部', cat: 'hum', min: 55.0, max: 57.5 },
      { n: '教育学部', cat: 'edu', min: 50.0, max: 55.0 },
      { n: '法学部', cat: 'law', min: 55.0, max: 57.5 },
      { n: '理学部', cat: 'sci', min: 52.5, max: 55.0 },
      { n: '工学部', cat: 'sci', min: 50.0, max: 55.0 },
      { n: '情報融合学環', cat: 'info', min: 52.5, max: 55.0 }
    ]
  },
  {
    id: 'kumamoto-honjo',
    u: '熊本大学',
    c: '本荘・大江キャンパス（医・薬）',
    t: '国立',
    p: '熊本県',
    r: '九州・沖縄',
    lat: 32.7927,
    lng: 130.7118,
    addr: '熊本県熊本市中央区本荘1-1-1',
    access: '熊本市電 味噌天神前 徒歩15分 / バス大学病院前',
    url: 'https://www.kumamoto-u.ac.jp/',
    f: [
      { n: '医学部医学科', cat: 'med', min: 65.0, max: 67.5 },
      { n: '医学部保健学科', cat: 'nurse', min: 50.0, max: 52.5 },
      { n: '薬学部（大江）', cat: 'med', min: 57.5, max: 60.0 }
    ]
  },
  {
    id: 'pu-kumamoto-tsukide',
    u: '熊本県立大学',
    c: '月出キャンパス',
    t: '公立',
    p: '熊本県',
    r: '九州・沖縄',
    lat: 32.8049,
    lng: 130.7640,
    addr: '熊本県熊本市東区月出3-1-100',
    access: 'JR東海学園前駅 徒歩20分 / バス県立大学前',
    url: 'https://www.pu-kumamoto.ac.jp/',
    f: [
      { n: '文学部', cat: 'hum', min: 50.0, max: 52.5 },
      { n: '環境共生学部', cat: 'agri', min: 50.0, max: 52.5 },
      { n: '総合管理学部', cat: 'econ', min: 50.0, max: 52.5 }
    ]
  },
  {
    id: 'tokai-kumamoto',
    u: '東海大学',
    c: '熊本キャンパス',
    t: '私立',
    p: '熊本県',
    r: '九州・沖縄',
    lat: 32.8104,
    lng: 130.7510,
    addr: '熊本県熊本市東区渡鹿9-1-1',
    access: 'JR豊肥本線 東海学園前駅 徒歩1分',
    url: 'https://www.u-tokai.ac.jp/',
    f: [
      { n: '文理融合学部', cat: 'info', min: 40.0, max: 42.5 },
      { n: '農学部', cat: 'agri', min: 40.0, max: 42.5 }
    ]
  },

  // ==================== 大分県 ====================
  {
    id: 'oita-dannoharu',
    u: '大分大学',
    c: '旦野原キャンパス',
    t: '国立',
    p: '大分県',
    r: '九州・沖縄',
    lat: 33.1753,
    lng: 131.6134,
    addr: '大分県大分市大字旦野原700',
    access: 'JR豊肥本線 大分大学前駅 徒歩5分',
    url: 'https://www.oita-u.ac.jp/',
    f: [
      { n: '教育学部', cat: 'edu', min: 47.5, max: 50.0 },
      { n: '経済学部', cat: 'econ', min: 47.5, max: 50.0 },
      { n: '理工学部', cat: 'sci', min: 45.0, max: 47.5 },
      { n: '福祉健康科学部', cat: 'nurse', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'oita-hasama',
    u: '大分大学',
    c: '挾間キャンパス（医学部）',
    t: '国立',
    p: '大分県',
    r: '九州・沖縄',
    lat: 33.1704,
    lng: 131.5197,
    addr: '大分県由布市挾間町医大ヶ丘1-1',
    access: 'JR大分駅 バス35分（大学病院）',
    url: 'https://www.med.oita-u.ac.jp/',
    f: [
      { n: '医学部医学科', cat: 'med', min: 65.0, max: 65.0 },
      { n: '医学部看護学科', cat: 'nurse', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'apu-beppu',
    u: '立命館アジア太平洋大学（APU）',
    c: '別府キャンパス',
    t: '私立',
    p: '大分県',
    r: '九州・沖縄',
    lat: 33.3379,
    lng: 131.4666,
    addr: '大分県別府市十文字原1-1',
    access: 'JR別府駅 バス35分 / 亀川駅 バス15分',
    url: 'https://www.apu.ac.jp/',
    f: [
      { n: 'アジア太平洋学部', cat: 'intl', min: 52.5, max: 55.0 },
      { n: '国際経営学部', cat: 'econ', min: 52.5, max: 55.0 },
      { n: 'サステイナビリティ観光学部', cat: 'intl', min: 52.5, max: 55.0 }
    ]
  },

  // ==================== 宮崎県 ====================
  {
    id: 'miyazaki-kibana',
    u: '宮崎大学',
    c: '木花キャンパス',
    t: '国立',
    p: '宮崎県',
    r: '九州・沖縄',
    lat: 31.8291,
    lng: 131.4126,
    addr: '宮崎県宮崎市学園木花台西1-1',
    access: 'JR木花駅 バス10分 / 宮崎駅 バス35分',
    url: 'https://www.miyazaki-u.ac.jp/',
    f: [
      { n: '教育学部', cat: 'edu', min: 47.5, max: 50.0 },
      { n: '工学部', cat: 'sci', min: 45.0, max: 47.5 },
      { n: '農学部（獣医学科）', cat: 'agri', min: 60.0, max: 62.5 },
      { n: '農学部', cat: 'agri', min: 47.5, max: 50.0 },
      { n: '地域資源創成学部', cat: 'econ', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'miyazaki-kiyotake',
    u: '宮崎大学',
    c: '清武キャンパス（医学部）',
    t: '国立',
    p: '宮崎県',
    r: '九州・沖縄',
    lat: 31.8352,
    lng: 131.3879,
    addr: '宮崎県宮崎市清武町木原5200',
    access: 'JR清武駅 バス10分（大学病院）',
    url: 'https://www.med.miyazaki-u.ac.jp/',
    f: [
      { n: '医学部医学科', cat: 'med', min: 65.0, max: 65.0 },
      { n: '医学部看護学科', cat: 'nurse', min: 47.5, max: 50.0 }
    ]
  },

  // ==================== 鹿児島県 ====================
  {
    id: 'kagoshima-korimoto',
    u: '鹿児島大学',
    c: '郡元キャンパス',
    t: '国立',
    p: '鹿児島県',
    r: '九州・沖縄',
    lat: 31.5714,
    lng: 130.5446,
    addr: '鹿児島県鹿児島市郡元1-21-24',
    access: '鹿児島市電 唐湊・工学部前・騎射場 徒歩5分',
    url: 'https://www.kagoshima-u.ac.jp/',
    f: [
      { n: '法文学部', cat: 'law', min: 47.5, max: 52.5 },
      { n: '教育学部', cat: 'edu', min: 47.5, max: 50.0 },
      { n: '理学部', cat: 'sci', min: 47.5, max: 50.0 },
      { n: '工学部', cat: 'sci', min: 45.0, max: 50.0 },
      { n: '農学部', cat: 'agri', min: 47.5, max: 50.0 },
      { n: '共同獣医学部', cat: 'agri', min: 60.0, max: 62.5 }
    ]
  },
  {
    id: 'kagoshima-sakuragaoka',
    u: '鹿児島大学',
    c: '桜ヶ丘キャンパス（医・歯）',
    t: '国立',
    p: '鹿児島県',
    r: '九州・沖縄',
    lat: 31.5471,
    lng: 130.5256,
    addr: '鹿児島県鹿児島市桜ヶ丘8-35-1',
    access: 'JR宇宿駅 バス10分',
    url: 'https://www.kagoshima-u.ac.jp/',
    f: [
      { n: '医学部医学科', cat: 'med', min: 65.0, max: 65.0 },
      { n: '医学部保健学科', cat: 'nurse', min: 47.5, max: 50.0 },
      { n: '歯学部', cat: 'med', min: 52.5, max: 55.0 }
    ]
  },
  {
    id: 'kagoshima-shimoarata',
    u: '鹿児島大学',
    c: '下荒田キャンパス（水産学部）',
    t: '国立',
    p: '鹿児島県',
    r: '九州・沖縄',
    lat: 31.5681,
    lng: 130.5562,
    addr: '鹿児島県鹿児島市下荒田4-50-20',
    access: '鹿児島市電 騎射場 徒歩5分',
    url: 'https://www.fish.kagoshima-u.ac.jp/',
    f: [
      { n: '水産学部', cat: 'agri', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'nifs-kanoya',
    u: '鹿屋体育大学',
    c: '白水キャンパス',
    t: '国立',
    p: '鹿児島県',
    r: '九州・沖縄',
    lat: 31.3474,
    lng: 130.7885,
    addr: '鹿児島県鹿屋市白水町1',
    access: '垂水港 バス40分 / 鹿児島空港 バス90分',
    url: 'https://www.nifs-k.ac.jp/',
    f: [
      { n: '体育学部（スポーツ総合・武道課程）', cat: 'art', min: 47.5, max: 50.0 }
    ]
  },

  // ==================== 沖縄県 ====================
  {
    id: 'ryukyu-senbaru',
    u: '琉球大学',
    c: '千原キャンパス',
    t: '国立',
    p: '沖縄県',
    r: '九州・沖縄',
    lat: 26.2516,
    lng: 127.7662,
    addr: '沖縄県中頭郡西原町字千原1',
    access: 'ゆいレール てだこ浦西駅 バス15分',
    url: 'https://www.u-ryukyu.ac.jp/',
    f: [
      { n: '人文社会学部', cat: 'hum', min: 47.5, max: 52.5 },
      { n: '国際地域創造学部', cat: 'intl', min: 47.5, max: 52.5 },
      { n: '教育学部', cat: 'edu', min: 47.5, max: 50.0 },
      { n: '理学部', cat: 'sci', min: 47.5, max: 50.0 },
      { n: '工学部', cat: 'sci', min: 45.0, max: 47.5 },
      { n: '農学部', cat: 'agri', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'ryukyu-uehara',
    u: '琉球大学',
    c: '西普天間・上原キャンパス（医学部）',
    t: '国立',
    p: '沖縄県',
    r: '九州・沖縄',
    lat: 26.2775,
    lng: 127.7689,
    addr: '沖縄県宜野湾市喜友名1076',
    access: '那覇バスターミナル バス45分（琉球大学病院前）',
    url: 'https://www.med.u-ryukyu.ac.jp/',
    f: [
      { n: '医学部医学科', cat: 'med', min: 65.0, max: 65.0 },
      { n: '医学部保健学科', cat: 'nurse', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'okigei-shuri',
    u: '沖縄県立芸術大学',
    c: '首里当蔵キャンパス',
    t: '公立',
    p: '沖縄県',
    r: '九州・沖縄',
    lat: 26.2194,
    lng: 127.7176,
    addr: '沖縄県那覇市首里当蔵町1-4',
    access: 'ゆいレール 首里駅 徒歩15分',
    url: 'https://www.okigei.ac.jp/',
    f: [
      { n: '美術工芸学部', cat: 'art', min: 45.0, max: 50.0 },
      { n: '音楽学部', cat: 'art', min: 45.0, max: 47.5 }
    ]
  },
  {
    id: 'meio-nago',
    u: '名桜大学',
    c: '名護キャンパス',
    t: '公立',
    p: '沖縄県',
    r: '九州・沖縄',
    lat: 26.6258,
    lng: 127.9718,
    addr: '沖縄県名護市字為又1220-1',
    access: '名護バスターミナル バス15分',
    url: 'https://www.meio-u.ac.jp/',
    f: [
      { n: '国際学部', cat: 'intl', min: 45.0, max: 50.0 },
      { n: '人間健康学部（看護・スポーツ健康・健康情報）', cat: 'nurse', min: 45.0, max: 50.0 }
    ]
  },
  {
    id: 'okiu-ginowan',
    u: '沖縄国際大学',
    c: '宜野湾キャンパス',
    t: '私立',
    p: '沖縄県',
    r: '九州・沖縄',
    lat: 26.2654,
    lng: 127.7524,
    addr: '沖縄県宜野湾市宜野湾2-6-1',
    access: '那覇バスターミナル バス40分（沖国大前）',
    url: 'https://www.okiu.ac.jp/',
    f: [
      { n: '法学部', cat: 'law', min: 40.0, max: 42.5 },
      { n: '経済学部', cat: 'econ', min: 40.0, max: 42.5 },
      { n: '産業情報学部', cat: 'info', min: 40.0, max: 45.0 },
      { n: '総合文化学部', cat: 'hum', min: 40.0, max: 45.0 }
    ]
  }
);

window.CAMPUS_DATA = window.CAMPUS_DATA || [];
window.CAMPUS_DATA.push(
  // ==================== 新潟県 ====================
  {
    id: 'niigata-igarashi',
    u: '新潟大学',
    c: '五十嵐キャンパス',
    t: '国立',
    p: '新潟県',
    r: '中部・北陸',
    lat: 37.8687,
    lng: 138.9410,
    addr: '新潟県新潟市西区五十嵐2の町8050',
    access: 'JR越後線 新潟大学前駅 徒歩15分',
    url: 'https://www.niigata-u.ac.jp/',
    f: [
      { n: '人文学部', cat: 'hum', min: 50.0, max: 52.5 },
      { n: '教育学部', cat: 'edu', min: 47.5, max: 50.0 },
      { n: '法学部', cat: 'law', min: 50.0, max: 52.5 },
      { n: '経済科学部', cat: 'econ', min: 50.0, max: 52.5 },
      { n: '理学部', cat: 'sci', min: 47.5, max: 50.0 },
      { n: '工学部', cat: 'sci', min: 47.5, max: 50.0 },
      { n: '農学部', cat: 'agri', min: 50.0, max: 52.5 },
      { n: '創生学部', cat: 'intl', min: 50.0, max: 52.5 }
    ]
  },
  {
    id: 'niigata-asahimachi',
    u: '新潟大学',
    c: '旭町キャンパス',
    t: '国立',
    p: '新潟県',
    r: '中部・北陸',
    lat: 37.9189,
    lng: 139.0355,
    addr: '新潟県新潟市中央区旭町通1-757',
    access: 'JR新潟駅 バス15分（市役所前）',
    url: 'https://www.niigata-u.ac.jp/',
    f: [
      { n: '医学部医学科', cat: 'med', min: 65.0, max: 67.5 },
      { n: '医学部保健学科', cat: 'nurse', min: 50.0, max: 52.5 },
      { n: '歯学部', cat: 'med', min: 52.5, max: 55.0 }
    ]
  },
  {
    id: 'nagaokaut-main',
    u: '長岡技術科学大学',
    c: '上富岡キャンパス',
    t: '国立',
    p: '新潟県',
    r: '中部・北陸',
    lat: 37.4256,
    lng: 138.7795,
    addr: '新潟県長岡市上富岡町1603-1',
    access: 'JR長岡駅 バス30分',
    url: 'https://www.nagaokaut.ac.jp/',
    f: [
      { n: '工学部', cat: 'sci', min: 45.0, max: 47.5 }
    ]
  },
  {
    id: 'nuhw-niigata',
    u: '新潟医療福祉大学',
    c: '島見町キャンパス',
    t: '私立',
    p: '新潟県',
    r: '中部・北陸',
    lat: 37.9718,
    lng: 139.1869,
    addr: '新潟県新潟市北区島見町1398',
    access: 'JR豊栄駅 スクールバス20分',
    url: 'https://www.nuhw.ac.jp/',
    f: [
      { n: 'リハビリテーション学部', cat: 'nurse', min: 40.0, max: 45.0 },
      { n: '看護学部', cat: 'nurse', min: 42.5, max: 45.0 },
      { n: '健康科学部（スポーツ・栄養）', cat: 'art', min: 40.0, max: 45.0 }
    ]
  },

  // ==================== 富山県 ====================
  {
    id: 'toyama-gofuku',
    u: '富山大学',
    c: '五福キャンパス',
    t: '国立',
    p: '富山県',
    r: '中部・北陸',
    lat: 36.6987,
    lng: 137.1872,
    addr: '富山県富山市五福3190',
    access: '富山地方鉄道市内電車 富山大学前 徒歩5分',
    url: 'https://www.u-toyama.ac.jp/',
    f: [
      { n: '人文学部', cat: 'hum', min: 50.0, max: 52.5 },
      { n: '教育学部', cat: 'edu', min: 47.5, max: 50.0 },
      { n: '経済学部', cat: 'econ', min: 50.0, max: 52.5 },
      { n: '理学部', cat: 'sci', min: 47.5, max: 50.0 },
      { n: '工学部', cat: 'sci', min: 47.5, max: 50.0 },
      { n: '都市デザイン学部', cat: 'sci', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'toyama-sugitani',
    u: '富山大学',
    c: '杉谷キャンパス',
    t: '国立',
    p: '富山県',
    r: '中部・北陸',
    lat: 36.6780,
    lng: 137.1394,
    addr: '富山県富山市杉谷2630',
    access: 'JR富山駅 バス30分（富山大学附属病院）',
    url: 'https://www.u-toyama.ac.jp/',
    f: [
      { n: '医学部医学科', cat: 'med', min: 65.0, max: 65.0 },
      { n: '医学部看護学科', cat: 'nurse', min: 47.5, max: 50.0 },
      { n: '薬学部', cat: 'med', min: 55.0, max: 57.5 }
    ]
  },
  {
    id: 'toyama-takaoka',
    u: '富山大学',
    c: '高岡キャンパス',
    t: '国立',
    p: '富山県',
    r: '中部・北陸',
    lat: 36.7590,
    lng: 137.0229,
    addr: '富山県高岡市二上町180',
    access: 'JR高岡駅 バス15分',
    url: 'https://www.u-toyama.ac.jp/',
    f: [
      { n: '芸術文化学部', cat: 'art', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'pu-toyama-imizu',
    u: '富山県立大学',
    c: '射水キャンパス',
    t: '公立',
    p: '富山県',
    r: '中部・北陸',
    lat: 36.7069,
    lng: 137.0947,
    addr: '富山県射水市黒河5180',
    access: 'あいの風とやま鉄道 小杉駅 バス10分',
    url: 'https://www.pu-toyama.ac.jp/',
    f: [
      { n: '工学部', cat: 'sci', min: 45.0, max: 47.5 },
      { n: '情報工学部', cat: 'info', min: 47.5, max: 50.0 }
    ]
  },

  // ==================== 石川県 ====================
  {
    id: 'kanazawa-kakuma',
    u: '金沢大学',
    c: '角間キャンパス',
    t: '国立',
    p: '石川県',
    r: '中部・北陸',
    lat: 36.5446,
    lng: 136.7067,
    addr: '石川県金沢市角間町',
    access: 'JR金沢駅 バス35分（金沢大学自然研前）',
    url: 'https://www.kanazawa-u.ac.jp/',
    f: [
      { n: '融合学域（先導学類・観光デザイン・スマート創成）', cat: 'info', min: 55.0, max: 57.5 },
      { n: '人間社会学域（人文・法・経済・教育・地域創造・国際）', cat: 'hum', min: 52.5, max: 57.5 },
      { n: '理工学域（数物・物質・機械・フロンティア・電子情報・地球社会）', cat: 'sci', min: 52.5, max: 55.0 },
      { n: '医薬保健学域（薬学類）', cat: 'med', min: 57.5, max: 60.0 }
    ]
  },
  {
    id: 'kanazawa-takaramachi',
    u: '金沢大学',
    c: '宝町・鶴間キャンパス',
    t: '国立',
    p: '石川県',
    r: '中部・北陸',
    lat: 36.5579,
    lng: 136.6710,
    addr: '石川県金沢市宝町13-1',
    access: 'JR金沢駅 バス20分（小立野）',
    url: 'https://www.kanazawa-u.ac.jp/',
    f: [
      { n: '医薬保健学域（医学類）', cat: 'med', min: 65.0, max: 67.5 },
      { n: '医薬保健学域（保健学類）', cat: 'nurse', min: 50.0, max: 55.0 }
    ]
  },
  {
    id: 'kanazawa-it-ogigaoka',
    u: '金沢工業大学',
    c: '扇が丘キャンパス',
    t: '私立',
    p: '石川県',
    r: '中部・北陸',
    lat: 36.5312,
    lng: 136.6285,
    addr: '石川県野々市市扇が丘7-1',
    access: '北陸鉄道 野々市工大前駅 徒歩10分',
    url: 'https://www.kanazawa-it.ac.jp/',
    f: [
      { n: '工学部', cat: 'sci', min: 42.5, max: 47.5 },
      { n: '情報デザイン学部', cat: 'info', min: 45.0, max: 47.5 },
      { n: '建築学部', cat: 'sci', min: 45.0, max: 47.5 },
      { n: 'バイオ・化学部', cat: 'agri', min: 42.5, max: 45.0 }
    ]
  },
  {
    id: 'kanazawa-med-uchinada',
    u: '金沢医科大学',
    c: '内灘キャンパス',
    t: '私立',
    p: '石川県',
    r: '中部・北陸',
    lat: 36.6626,
    lng: 136.6512,
    addr: '石川県河北郡内灘町大学1-1',
    access: '北陸鉄道 内灘駅 バス10分',
    url: 'https://www.kanazawa-med.ac.jp/',
    f: [
      { n: '医学部', cat: 'med', min: 62.5, max: 65.0 },
      { n: '看護学部', cat: 'nurse', min: 42.5, max: 45.0 }
    ]
  },

  // ==================== 福井県 ====================
  {
    id: 'fukui-bunkyo',
    u: '福井大学',
    c: '文京キャンパス',
    t: '国立',
    p: '福井県',
    r: '中部・北陸',
    lat: 36.0778,
    lng: 136.2121,
    addr: '福井県福井市文京3-9-1',
    access: 'えちぜん鉄道 福大前西福井駅 徒歩3分',
    url: 'https://www.u-fukui.ac.jp/',
    f: [
      { n: '教育学部', cat: 'edu', min: 47.5, max: 50.0 },
      { n: '工学部', cat: 'sci', min: 47.5, max: 50.0 },
      { n: '国際地域学部', cat: 'intl', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'fukui-matsuoka',
    u: '福井大学',
    c: '松岡キャンパス',
    t: '国立',
    p: '福井県',
    r: '中部・北陸',
    lat: 36.0937,
    lng: 136.2869,
    addr: '福井県吉田郡永平寺町松岡下合月23-3',
    access: 'えちぜん鉄道 松岡駅 バス5分',
    url: 'https://www.u-fukui.ac.jp/',
    f: [
      { n: '医学部医学科', cat: 'med', min: 65.0, max: 65.0 },
      { n: '医学部看護学科', cat: 'nurse', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'fpu-eiheiji',
    u: '福井県立大学',
    c: '永平寺キャンパス',
    t: '公立',
    p: '福井県',
    r: '中部・北陸',
    lat: 36.1135,
    lng: 136.2891,
    addr: '福井県吉田郡永平寺町松岡兼定島4-1-1',
    access: 'JR福井駅 バス25分',
    url: 'https://www.fpu.ac.jp/',
    f: [
      { n: '経済学部', cat: 'econ', min: 47.5, max: 50.0 },
      { n: '生物資源学部', cat: 'agri', min: 47.5, max: 50.0 },
      { n: '看護福祉学部', cat: 'nurse', min: 47.5, max: 50.0 },
      { n: '恐竜学部', cat: 'sci', min: 50.0, max: 52.5 }
    ]
  },

  // ==================== 山梨県 ====================
  {
    id: 'yamanashi-kofu',
    u: '山梨大学',
    c: '甲府キャンパス',
    t: '国立',
    p: '山梨県',
    r: '中部・北陸',
    lat: 35.6787,
    lng: 138.5734,
    addr: '山梨県甲府市武田4-4-37',
    access: 'JR甲府駅 徒歩15分',
    url: 'https://www.yamanashi.ac.jp/',
    f: [
      { n: '教育学部', cat: 'edu', min: 47.5, max: 50.0 },
      { n: '工学部', cat: 'sci', min: 45.0, max: 47.5 },
      { n: '生命環境学部', cat: 'agri', min: 47.5, max: 52.5 }
    ]
  },
  {
    id: 'yamanashi-med',
    u: '山梨大学',
    c: '医学部キャンパス（玉穂）',
    t: '国立',
    p: '山梨県',
    r: '中部・北陸',
    lat: 35.6113,
    lng: 138.5446,
    addr: '山梨県中央市下河東1110',
    access: 'JR常永駅 徒歩15分',
    url: 'https://www.yamanashi.ac.jp/',
    f: [
      { n: '医学部医学科', cat: 'med', min: 65.0, max: 67.5 },
      { n: '医学部看護学科', cat: 'nurse', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'tsuru-main',
    u: '都留文科大学',
    c: '田原キャンパス',
    t: '公立',
    p: '山梨県',
    r: '中部・北陸',
    lat: 35.5469,
    lng: 138.8986,
    addr: '山梨県都留市田原3-8-1',
    access: '富士急行 都留文科大学前駅 徒歩5分',
    url: 'https://www.tsuru.ac.jp/',
    f: [
      { n: '文学部', cat: 'hum', min: 52.5, max: 55.0 },
      { n: '教養学部（学校教育・地域社会・国際教育）', cat: 'edu', min: 52.5, max: 55.0 }
    ]
  },
  {
    id: 'ygu-kofu',
    u: '山梨学院大学',
    c: '酒折キャンパス',
    t: '私立',
    p: '山梨県',
    r: '中部・北陸',
    lat: 35.6612,
    lng: 138.6001,
    addr: '山梨県甲府市酒折2-4-5',
    access: 'JR酒折駅 徒歩3分',
    url: 'https://www.ygu.ac.jp/',
    f: [
      { n: '法学部', cat: 'law', min: 40.0, max: 42.5 },
      { n: '経営学部', cat: 'econ', min: 40.0, max: 42.5 },
      { n: '健康栄養学部', cat: 'nurse', min: 40.0, max: 42.5 },
      { n: '国際リベラルアーツ学部', cat: 'intl', min: 42.5, max: 45.0 },
      { n: 'スポーツ科学部', cat: 'art', min: 40.0, max: 42.5 }
    ]
  },

  // ==================== 長野県 ====================
  {
    id: 'shinshu-matsumoto',
    u: '信州大学',
    c: '松本キャンパス',
    t: '国立',
    p: '長野県',
    r: '中部・北陸',
    lat: 36.2498,
    lng: 137.9794,
    addr: '長野県松本市旭3-1-1',
    access: 'JR松本駅 バス15分（信州大学前）',
    url: 'https://www.shinshu-u.ac.jp/',
    f: [
      { n: '人文学部', cat: 'hum', min: 52.5, max: 55.0 },
      { n: '経法学部', cat: 'law', min: 52.5, max: 52.5 },
      { n: '理学部', cat: 'sci', min: 50.0, max: 52.5 },
      { n: '医学部医学科', cat: 'med', min: 65.0, max: 65.0 },
      { n: '医学部保健学科', cat: 'nurse', min: 50.0, max: 52.5 }
    ]
  },
  {
    id: 'shinshu-nagano-eng',
    u: '信州大学',
    c: '長野（工学）キャンパス',
    t: '国立',
    p: '長野県',
    r: '中部・北陸',
    lat: 36.6307,
    lng: 138.1890,
    addr: '長野県長野市若里4-17-1',
    access: 'JR長野駅 徒歩20分 / バス10分',
    url: 'https://www.shinshu-u.ac.jp/',
    f: [
      { n: '工学部', cat: 'sci', min: 47.5, max: 52.5, note: '2〜4年次' }
    ]
  },
  {
    id: 'shinshu-nagano-edu',
    u: '信州大学',
    c: '長野（教育）キャンパス',
    t: '国立',
    p: '長野県',
    r: '中部・北陸',
    lat: 36.6552,
    lng: 138.1806,
    addr: '長野県長野市西長野6-ロ',
    access: 'JR長野駅 バス10分',
    url: 'https://www.shinshu-u.ac.jp/',
    f: [
      { n: '教育学部', cat: 'edu', min: 47.5, max: 52.5, note: '2〜4年次' }
    ]
  },
  {
    id: 'shinshu-ueda',
    u: '信州大学',
    c: '上田キャンパス',
    t: '国立',
    p: '長野県',
    r: '中部・北陸',
    lat: 36.3920,
    lng: 138.2623,
    addr: '長野県上田市常田3-15-1',
    access: 'JR上田駅 徒歩15分',
    url: 'https://www.shinshu-u.ac.jp/',
    f: [
      { n: '繊維学部', cat: 'sci', min: 47.5, max: 50.0, note: '2〜4年次' }
    ]
  },
  {
    id: 'shinshu-ina',
    u: '信州大学',
    c: '伊那キャンパス',
    t: '国立',
    p: '長野県',
    r: '中部・北陸',
    lat: 35.8647,
    lng: 137.9347,
    addr: '長野県上伊那郡南箕輪村8304',
    access: 'JR伊那市駅 バス15分',
    url: 'https://www.shinshu-u.ac.jp/',
    f: [
      { n: '農学部', cat: 'agri', min: 50.0, max: 52.5, note: '2〜4年次' }
    ]
  },
  {
    id: 'u-nagano-miwa',
    u: '長野県立大学',
    c: '三輪キャンパス',
    t: '公立',
    p: '長野県',
    r: '中部・北陸',
    lat: 36.6633,
    lng: 138.2036,
    addr: '長野県長野市三輪8-49-7',
    access: '長野電鉄 本郷駅 徒歩10分',
    url: 'https://www.u-nagano.ac.jp/',
    f: [
      { n: 'グローバルマネジメント学部', cat: 'intl', min: 50.0, max: 52.5 },
      { n: '健康発達学部', cat: 'edu', min: 47.5, max: 52.5 }
    ]
  },

  // ==================== 岐阜県 ====================
  {
    id: 'gifu-yanagido',
    u: '岐阜大学',
    c: '柳戸キャンパス',
    t: '国立',
    p: '岐阜県',
    r: '中部・北陸',
    lat: 35.4644,
    lng: 136.7376,
    addr: '岐阜県岐阜市柳戸1-1',
    access: 'JR岐阜駅 バス30分（岐阜大学）',
    url: 'https://www.gifu-u.ac.jp/',
    f: [
      { n: '教育学部', cat: 'edu', min: 50.0, max: 52.5 },
      { n: '地域科学部', cat: 'hum', min: 50.0, max: 52.5 },
      { n: '医学部医学科', cat: 'med', min: 65.0, max: 67.5 },
      { n: '医学部看護学科', cat: 'nurse', min: 50.0, max: 52.5 },
      { n: '工学部', cat: 'sci', min: 50.0, max: 52.5 },
      { n: '応用生物科学部（共同獣医学科）', cat: 'agri', min: 62.5, max: 65.0 },
      { n: '応用生物科学部', cat: 'agri', min: 50.0, max: 52.5 }
    ]
  },
  {
    id: 'gifu-pu-main',
    u: '岐阜薬科大学',
    c: '本部キャンパス',
    t: '公立',
    p: '岐阜県',
    r: '中部・北陸',
    lat: 35.4623,
    lng: 136.7347,
    addr: '岐阜県岐阜市大学西1-25-4',
    access: 'JR岐阜駅 バス30分',
    url: 'https://www.gifu-pu.ac.jp/',
    f: [
      { n: '薬学部', cat: 'med', min: 57.5, max: 60.0 }
    ]
  },

  // ==================== 静岡県 ====================
  {
    id: 'shizuoka-oya',
    u: '静岡大学',
    c: '静岡キャンパス',
    t: '国立',
    p: '静岡県',
    r: '中部・北陸',
    lat: 34.9647,
    lng: 138.4316,
    addr: '静岡県静岡市駿河区大谷836',
    access: 'JR静岡駅 バス25分（静岡大学）',
    url: 'https://www.shizuoka.ac.jp/',
    f: [
      { n: '人文社会科学部', cat: 'hum', min: 52.5, max: 55.0 },
      { n: '教育学部', cat: 'edu', min: 50.0, max: 52.5 },
      { n: '理学部', cat: 'sci', min: 50.0, max: 52.5 },
      { n: '農学部', cat: 'agri', min: 50.0, max: 52.5 },
      { n: 'グローバル共創科学部', cat: 'intl', min: 52.5, max: 55.0 }
    ]
  },
  {
    id: 'shizuoka-hamamatsu',
    u: '静岡大学',
    c: '浜松キャンパス',
    t: '国立',
    p: '静岡県',
    r: '中部・北陸',
    lat: 34.7259,
    lng: 137.7176,
    addr: '静岡県浜松市中央区城北3-5-1',
    access: 'JR浜松駅 バス20分（静大前）',
    url: 'https://www.shizuoka.ac.jp/',
    f: [
      { n: '情報学部', cat: 'info', min: 52.5, max: 55.0 },
      { n: '工学部', cat: 'sci', min: 50.0, max: 52.5 }
    ]
  },
  {
    id: 'hama-med-handayama',
    u: '浜松医科大学',
    c: '半田山キャンパス',
    t: '国立',
    p: '静岡県',
    r: '中部・北陸',
    lat: 34.7690,
    lng: 137.7479,
    addr: '静岡県浜松市中央区半田山1-20-1',
    access: 'JR浜松駅 バス30分（医科大学）',
    url: 'https://www.hama-med.ac.jp/',
    f: [
      { n: '医学部医学科', cat: 'med', min: 65.0, max: 67.5 },
      { n: '医学部看護学科', cat: 'nurse', min: 50.0, max: 52.5 }
    ]
  },
  {
    id: 'u-shizuoka-yata',
    u: '静岡県立大学',
    c: '草薙キャンパス',
    t: '公立',
    p: '静岡県',
    r: '中部・北陸',
    lat: 34.9949,
    lng: 138.4470,
    addr: '静岡県静岡市駿河区谷田52-1',
    access: 'JR草薙駅 徒歩15分 / 静岡鉄道 県立美術館前駅 徒歩15分',
    url: 'https://www.u-shizuoka-ken.ac.jp/',
    f: [
      { n: '薬学部', cat: 'med', min: 57.5, max: 60.0 },
      { n: '食品栄養科学部', cat: 'agri', min: 52.5, max: 55.0 },
      { n: '国際関係学部', cat: 'intl', min: 52.5, max: 55.0 },
      { n: '経営情報学部', cat: 'econ', min: 52.5, max: 55.0 },
      { n: '看護学部', cat: 'nurse', min: 52.5, max: 55.0 }
    ]
  },
  {
    id: 'tokai-shimizu',
    u: '東海大学',
    c: '静岡キャンパス（清水）',
    t: '私立',
    p: '静岡県',
    r: '中部・北陸',
    lat: 34.9919,
    lng: 138.5138,
    addr: '静岡県静岡市清水区折戸3-20-1',
    access: 'JR清水駅 バス20分',
    url: 'https://www.u-tokai.ac.jp/',
    f: [
      { n: '海洋学部', cat: 'agri', min: 40.0, max: 45.0 },
      { n: '人文学部', cat: 'hum', min: 40.0, max: 42.5 }
    ]
  },
  {
    id: 'nihon-mishima',
    u: '日本大学',
    c: '国際関係学部キャンパス（三島）',
    t: '私立',
    p: '静岡県',
    r: '中部・北陸',
    lat: 35.1257,
    lng: 138.9182,
    addr: '静岡県三島市文教町2-31-145',
    access: 'JR三島駅 徒歩10分',
    url: 'https://www.ir.nihon-u.ac.jp/',
    f: [
      { n: '国際関係学部', cat: 'intl', min: 42.5, max: 47.5 }
    ]
  },

  // ==================== 愛知県 ====================
  {
    id: 'nagoya-higashiyama',
    u: '名古屋大学',
    c: '東山キャンパス',
    t: '国立',
    p: '愛知県',
    r: '中部・北陸',
    lat: 35.1544,
    lng: 136.9665,
    addr: '愛知県名古屋市千種区不老町',
    access: '地下鉄名城線 名古屋大学駅 直結',
    url: 'https://www.nagoya-u.ac.jp/',
    f: [
      { n: '文学部', cat: 'hum', min: 62.5, max: 62.5 },
      { n: '教育学部', cat: 'edu', min: 62.5, max: 62.5 },
      { n: '法学部', cat: 'law', min: 62.5, max: 62.5 },
      { n: '経済学部', cat: 'econ', min: 62.5, max: 62.5 },
      { n: '情報学部', cat: 'info', min: 60.0, max: 62.5 },
      { n: '理学部', cat: 'sci', min: 60.0, max: 60.0 },
      { n: '工学部', cat: 'sci', min: 57.5, max: 62.5 },
      { n: '農学部', cat: 'agri', min: 60.0, max: 60.0 }
    ]
  },
  {
    id: 'nagoya-tsurumai',
    u: '名古屋大学',
    c: '鶴舞キャンパス',
    t: '国立',
    p: '愛知県',
    r: '中部・北陸',
    lat: 35.1578,
    lng: 136.9212,
    addr: '愛知県名古屋市昭和区鶴舞町65',
    access: 'JR・地下鉄 鶴舞駅 徒歩5分',
    url: 'https://www.med.nagoya-u.ac.jp/',
    f: [
      { n: '医学部医学科', cat: 'med', min: 67.5, max: 70.0 }
    ]
  },
  {
    id: 'nagoya-daiko',
    u: '名古屋大学',
    c: '大幸キャンパス',
    t: '国立',
    p: '愛知県',
    r: '中部・北陸',
    lat: 35.1886,
    lng: 136.9499,
    addr: '愛知県名古屋市東区大幸南1-1-20',
    access: '地下鉄名城線 ナゴヤドーム前矢田駅 徒歩5分',
    url: 'https://www.met.nagoya-u.ac.jp/',
    f: [
      { n: '医学部保健学科（看護・放射線・検査・理学療法・作業療法）', cat: 'nurse', min: 52.5, max: 57.5 }
    ]
  },
  {
    id: 'nitech-gokiso',
    u: '名古屋工業大学',
    c: '御器所キャンパス',
    t: '国立',
    p: '愛知県',
    r: '中部・北陸',
    lat: 35.1566,
    lng: 136.9248,
    addr: '愛知県名古屋市昭和区御器所町',
    access: 'JR・地下鉄 鶴舞駅 徒歩7分',
    url: 'https://www.nitech.ac.jp/',
    f: [
      { n: '工学部（生命・物理・電気機械・社会工）', cat: 'sci', min: 55.0, max: 57.5 },
      { n: '工学部（情報工学科）', cat: 'info', min: 57.5, max: 60.0 }
    ]
  },
  {
    id: 'tut-toyohashi',
    u: '豊橋技術科学大学',
    c: '天伯キャンパス',
    t: '国立',
    p: '愛知県',
    r: '中部・北陸',
    lat: 34.7024,
    lng: 137.4086,
    addr: '愛知県豊橋市天伯町雲雀ヶ丘1-1',
    access: 'JR豊橋駅 バス30分',
    url: 'https://www.tut.ac.jp/',
    f: [
      { n: '工学部', cat: 'sci', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'aichi-edu-kariya',
    u: '愛知教育大学',
    c: '刈谷キャンパス',
    t: '国立',
    p: '愛知県',
    r: '中部・北陸',
    lat: 35.0499,
    lng: 137.0449,
    addr: '愛知県刈谷市井ケ谷町広沢1',
    access: '名鉄知立駅 バス20分',
    url: 'https://www.aichi-edu.ac.jp/',
    f: [
      { n: '教育学部', cat: 'edu', min: 47.5, max: 52.5 }
    ]
  },
  {
    id: 'nagoya-cu-takiko',
    u: '名古屋市立大学',
    c: '滝子（山の畑）キャンパス',
    t: '公立',
    p: '愛知県',
    r: '中部・北陸',
    lat: 35.1384,
    lng: 136.9317,
    addr: '愛知県名古屋市瑞穂区瑞穂町字山の畑1',
    access: '地下鉄桜通線 桜山駅 徒歩12分',
    url: 'https://www.nagoya-cu.ac.jp/',
    f: [
      { n: '経済学部', cat: 'econ', min: 57.5, max: 57.5 },
      { n: '人文社会学部', cat: 'hum', min: 55.0, max: 57.5 },
      { n: 'データサイエンス学部', cat: 'info', min: 57.5, max: 57.5 },
      { n: '総合生命理学部', cat: 'sci', min: 55.0, max: 55.0 }
    ]
  },
  {
    id: 'nagoya-cu-sakurayama',
    u: '名古屋市立大学',
    c: '桜山（川澄）キャンパス',
    t: '公立',
    p: '愛知県',
    r: '中部・北陸',
    lat: 35.1400,
    lng: 136.9355,
    addr: '愛知県名古屋市瑞穂区瑞穂町字川澄1',
    access: '地下鉄桜山駅 徒歩1分',
    url: 'https://www.nagoya-cu.ac.jp/',
    f: [
      { n: '医学部', cat: 'med', min: 67.5, max: 67.5 },
      { n: '看護学部', cat: 'nurse', min: 52.5, max: 55.0 }
    ]
  },
  {
    id: 'nagoya-cu-tanabedori',
    u: '名古屋市立大学',
    c: '田辺通キャンパス',
    t: '公立',
    p: '愛知県',
    r: '中部・北陸',
    lat: 35.1342,
    lng: 136.9532,
    addr: '愛知県名古屋市瑞穂区田辺通3-1',
    access: '地下鉄総合リハビリセンター駅 徒歩15分',
    url: 'https://www.nagoya-cu.ac.jp/',
    f: [
      { n: '薬学部', cat: 'med', min: 57.5, max: 60.0 }
    ]
  },
  {
    id: 'nagoya-cu-kitachikusa',
    u: '名古屋市立大学',
    c: '北千種キャンパス',
    t: '公立',
    p: '愛知県',
    r: '中部・北陸',
    lat: 35.1778,
    lng: 136.9477,
    addr: '愛知県名古屋市千種区北千種2-1-10',
    access: '地下鉄池下駅 バス10分',
    url: 'https://www.nagoya-cu.ac.jp/',
    f: [
      { n: '芸術工学部', cat: 'art', min: 52.5, max: 55.0 }
    ]
  },
  {
    id: 'aichi-pu-nagakute',
    u: '愛知県立大学',
    c: '長久手キャンパス',
    t: '公立',
    p: '愛知県',
    r: '中部・北陸',
    lat: 35.1820,
    lng: 137.0928,
    addr: '愛知県長久手市茨ケ廻間1522-3',
    access: 'リニモ 愛・地球博記念公園駅 徒歩10分',
    url: 'https://www.aichi-pu.ac.jp/',
    f: [
      { n: '外国語学部', cat: 'hum', min: 52.5, max: 55.0 },
      { n: '日本文化学部', cat: 'hum', min: 52.5, max: 55.0 },
      { n: '教育福祉学部', cat: 'edu', min: 50.0, max: 52.5 },
      { n: '情報科学部', cat: 'info', min: 50.0, max: 52.5 }
    ]
  },
  {
    id: 'nanzan-nagoya',
    u: '南山大学',
    c: '名古屋キャンパス',
    t: '私立',
    p: '愛知県',
    r: '中部・北陸',
    lat: 35.1490,
    lng: 136.9647,
    addr: '愛知県名古屋市昭和区山里町18',
    access: '地下鉄名城線 八事日赤駅 徒歩8分',
    url: 'https://www.nanzan-u.ac.jp/',
    f: [
      { n: '人文学部', cat: 'hum', min: 52.5, max: 55.0 },
      { n: '外国語学部', cat: 'hum', min: 52.5, max: 57.5 },
      { n: '経済学部', cat: 'econ', min: 52.5, max: 55.0 },
      { n: '経営学部', cat: 'econ', min: 52.5, max: 55.0 },
      { n: '法学部', cat: 'law', min: 52.5, max: 55.0 },
      { n: '総合政策学部', cat: 'intl', min: 52.5, max: 55.0 },
      { n: '理工学部', cat: 'sci', min: 50.0, max: 52.5 },
      { n: '国際教養学部', cat: 'intl', min: 55.0, max: 57.5 }
    ]
  },
  {
    id: 'meijo-tempaku',
    u: '名城大学',
    c: '天白キャンパス',
    t: '私立',
    p: '愛知県',
    r: '中部・北陸',
    lat: 35.1347,
    lng: 136.9765,
    addr: '愛知県名古屋市天白区塩釜口1-501',
    access: '地下鉄鶴舞線 塩釜口駅 徒歩4分',
    url: 'https://www.meijo-u.ac.jp/',
    f: [
      { n: '法学部', cat: 'law', min: 50.0, max: 52.5 },
      { n: '経営学部', cat: 'econ', min: 50.0, max: 52.5 },
      { n: '経済学部', cat: 'econ', min: 50.0, max: 52.5 },
      { n: '理工学部', cat: 'sci', min: 47.5, max: 52.5 },
      { n: '農学部', cat: 'agri', min: 50.0, max: 52.5 },
      { n: '情報工学部', cat: 'info', min: 50.0, max: 52.5 }
    ]
  },
  {
    id: 'meijo-yagoto',
    u: '名城大学',
    c: '八事キャンパス',
    t: '私立',
    p: '愛知県',
    r: '中部・北陸',
    lat: 35.1404,
    lng: 136.9685,
    addr: '愛知県名古屋市天白区八事山150',
    access: '地下鉄八事駅 徒歩6分',
    url: 'https://www.meijo-u.ac.jp/',
    f: [
      { n: '薬学部', cat: 'med', min: 50.0, max: 52.5 }
    ]
  },
  {
    id: 'meijo-nagoyadome',
    u: '名城大学',
    c: 'ナゴヤドーム前キャンパス',
    t: '私立',
    p: '愛知県',
    r: '中部・北陸',
    lat: 35.1886,
    lng: 136.9438,
    addr: '愛知県名古屋市東区矢田南4-102-9',
    access: '地下鉄ナゴヤドーム前矢田駅 徒歩3分',
    url: 'https://www.meijo-u.ac.jp/',
    f: [
      { n: '外国語学部', cat: 'hum', min: 50.0, max: 52.5 },
      { n: '人間学部', cat: 'edu', min: 50.0, max: 52.5 },
      { n: '都市情報学部', cat: 'info', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'chukyo-nagoya',
    u: '中京大学',
    c: '名古屋キャンパス',
    t: '私立',
    p: '愛知県',
    r: '中部・北陸',
    lat: 35.1376,
    lng: 136.9656,
    addr: '愛知県名古屋市昭和区八事本町101-2',
    access: '地下鉄鶴舞線・名城線 八事駅 直結',
    url: 'https://www.chukyo-u.ac.jp/',
    f: [
      { n: '文学部', cat: 'hum', min: 50.0, max: 52.5 },
      { n: '国際学部', cat: 'intl', min: 50.0, max: 52.5 },
      { n: '心理学部', cat: 'edu', min: 50.0, max: 55.0 },
      { n: '法学部', cat: 'law', min: 50.0, max: 52.5 },
      { n: '総合政策学部', cat: 'intl', min: 47.5, max: 52.5 },
      { n: '経済学部', cat: 'econ', min: 50.0, max: 52.5 },
      { n: '経営学部', cat: 'econ', min: 50.0, max: 52.5 }
    ]
  },
  {
    id: 'chukyo-toyota',
    u: '中京大学',
    c: '豊田キャンパス',
    t: '私立',
    p: '愛知県',
    r: '中部・北陸',
    lat: 35.1257,
    lng: 137.1471,
    addr: '愛知県豊田市貝津町床立101',
    access: '愛知環状鉄道 貝津駅 徒歩8分',
    url: 'https://www.chukyo-u.ac.jp/',
    f: [
      { n: '現代社会学部', cat: 'hum', min: 47.5, max: 50.0 },
      { n: '工学部', cat: 'sci', min: 47.5, max: 50.0 },
      { n: 'スポーツ科学部', cat: 'art', min: 47.5, max: 52.5 }
    ]
  },
  {
    id: 'aichi-nagoya',
    u: '愛知大学',
    c: '名古屋キャンパス',
    t: '私立',
    p: '愛知県',
    r: '中部・北陸',
    lat: 35.1619,
    lng: 136.8856,
    addr: '愛知県名古屋市中村区平池町4-60-6',
    access: 'あおなみ線 ささしまライブ駅 徒歩2分 / JR名古屋駅 徒歩10分',
    url: 'https://www.aichi-u.ac.jp/',
    f: [
      { n: '法学部', cat: 'law', min: 50.0, max: 52.5 },
      { n: '経済学部', cat: 'econ', min: 50.0, max: 52.5 },
      { n: '経営学部', cat: 'econ', min: 50.0, max: 52.5 },
      { n: '現代中国学部', cat: 'intl', min: 47.5, max: 50.0 },
      { n: '国際コミュニケーション学部', cat: 'intl', min: 50.0, max: 52.5 }
    ]
  },
  {
    id: 'fujita-hu-toyoake',
    u: '藤田医科大学',
    c: '豊明キャンパス',
    t: '私立',
    p: '愛知県',
    r: '中部・北陸',
    lat: 35.0757,
    lng: 136.9937,
    addr: '愛知県豊明市沓掛町田楽ケ窪1-98',
    access: '名鉄前後駅 バス15分',
    url: 'https://www.fujita-hu.ac.jp/',
    f: [
      { n: '医学部', cat: 'med', min: 65.0, max: 67.5 },
      { n: '医療科学部', cat: 'nurse', min: 45.0, max: 50.0 },
      { n: '保健衛生学部', cat: 'nurse', min: 47.5, max: 52.5 }
    ]
  },
  {
    id: 'toyota-ti-tempaku',
    u: '豊田工業大学',
    c: '久方キャンパス',
    t: '私立',
    p: '愛知県',
    r: '中部・北陸',
    lat: 35.1052,
    lng: 136.9822,
    addr: '愛知県名古屋市天白区久方2-12-1',
    access: '地下鉄桜通線 相生山駅 徒歩10分',
    url: 'https://www.toyota-ti.ac.jp/',
    f: [
      { n: '工学部（先端工学基礎学科）', cat: 'sci', min: 55.0, max: 57.5 }
    ]
  },
  {
    id: 'ait-yakusa',
    u: '愛知工業大学',
    c: '八草キャンパス',
    t: '私立',
    p: '愛知県',
    r: '中部・北陸',
    lat: 35.1837,
    lng: 137.1132,
    addr: '愛知県豊田市八草町八千草1247',
    access: 'リニモ・愛知環状鉄道 八草駅 スクールバス5分',
    url: 'https://www.ait.ac.jp/',
    f: [
      { n: '工学部', cat: 'sci', min: 42.5, max: 47.5 },
      { n: '情報科学部', cat: 'info', min: 45.0, max: 47.5 }
    ]
  },
  {
    id: 'chubu-kasugai',
    u: '中部大学',
    c: '春日井キャンパス',
    t: '私立',
    p: '愛知県',
    r: '中部・北陸',
    lat: 35.2747,
    lng: 137.0128,
    addr: '愛知県春日井市松本町1200',
    access: 'JR神領駅 バス10分',
    url: 'https://www.chubu.ac.jp/',
    f: [
      { n: '工学部', cat: 'sci', min: 40.0, max: 45.0 },
      { n: '理工学部', cat: 'sci', min: 42.5, max: 45.0 },
      { n: '経営情報学部', cat: 'econ', min: 42.5, max: 45.0 },
      { n: '国際関係学部', cat: 'intl', min: 42.5, max: 45.0 },
      { n: '人文学部', cat: 'hum', min: 42.5, max: 47.5 },
      { n: '応用生物学部', cat: 'agri', min: 42.5, max: 45.0 },
      { n: '生命健康科学部', cat: 'nurse', min: 42.5, max: 47.5 },
      { n: '現代教育学部', cat: 'edu', min: 42.5, max: 45.0 }
    ]
  }
);

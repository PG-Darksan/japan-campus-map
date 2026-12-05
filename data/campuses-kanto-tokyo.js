window.CAMPUS_DATA = window.CAMPUS_DATA || [];
window.CAMPUS_DATA.push(
  // ==================== 東京都（国立・公立） ====================
  {
    id: 'utokyo-hongo',
    u: '東京大学',
    c: '本郷キャンパス',
    t: '国立',
    p: '東京都',
    r: '関東',
    lat: 35.7126,
    lng: 139.7619,
    addr: '東京都文京区本郷7-3-1',
    access: '地下鉄本郷三丁目駅 徒歩8分 / 東大前駅 徒歩1分',
    url: 'https://www.u-tokyo.ac.jp/',
    f: [
      { n: '法学部', cat: 'law', min: 67.5, max: 67.5, note: '3〜4年次' },
      { n: '経済学部', cat: 'econ', min: 67.5, max: 67.5, note: '3〜4年次' },
      { n: '文学部', cat: 'hum', min: 67.5, max: 67.5, note: '3〜4年次' },
      { n: '教育学部', cat: 'edu', min: 67.5, max: 67.5, note: '3〜4年次' },
      { n: '理学部', cat: 'sci', min: 67.5, max: 67.5, note: '2年後期〜4年次' },
      { n: '工学部', cat: 'sci', min: 67.5, max: 67.5, note: '2年後期〜4年次' },
      { n: '農学部', cat: 'agri', min: 67.5, max: 67.5, note: '2年後期〜4年次' },
      { n: '薬学部', cat: 'med', min: 67.5, max: 67.5, note: '3〜4年次' },
      { n: '医学部', cat: 'med', min: 72.5, max: 72.5, note: '2年後期〜6年次' }
    ]
  },
  {
    id: 'utokyo-komaba',
    u: '東京大学',
    c: '駒場キャンパス',
    t: '国立',
    p: '東京都',
    r: '関東',
    lat: 35.6601,
    lng: 139.6852,
    addr: '東京都目黒区駒場3-8-1',
    access: '京王井の頭線 駒場東大前駅 徒歩1分',
    url: 'https://www.u-tokyo.ac.jp/',
    f: [
      { n: '教養学部', cat: 'hum', min: 67.5, max: 67.5, note: '1〜4年次' },
      { n: '全学部前期課程（文科・理科）', cat: 'intl', min: 67.5, max: 72.5, note: '1〜2年次' }
    ]
  },
  {
    id: 'isct-ookayama',
    u: '東京科学大学',
    c: '大岡山キャンパス（旧・東工大）',
    t: '国立',
    p: '東京都',
    r: '関東',
    lat: 35.6051,
    lng: 139.6838,
    addr: '東京都目黒区大岡山2-12-1',
    access: '東急大井町線・目黒線 大岡山駅 徒歩1分',
    url: 'https://www.isct.ac.jp/',
    f: [
      { n: '理学院', cat: 'sci', min: 65.0, max: 65.0 },
      { n: '工学院', cat: 'sci', min: 65.0, max: 65.0 },
      { n: '物質理工学院', cat: 'sci', min: 65.0, max: 65.0 },
      { n: '情報理工学院', cat: 'info', min: 65.0, max: 67.5 },
      { n: '生命理工学院', cat: 'agri', min: 65.0, max: 65.0 },
      { n: '環境・社会理工学院', cat: 'sci', min: 65.0, max: 65.0 }
    ]
  },
  {
    id: 'isct-yushima',
    u: '東京科学大学',
    c: '湯島キャンパス（旧・東京医科歯科大）',
    t: '国立',
    p: '東京都',
    r: '関東',
    lat: 35.7014,
    lng: 139.7641,
    addr: '東京都文京区湯島1-5-45',
    access: 'JR・地下鉄 御茶ノ水駅 徒歩3分',
    url: 'https://www.isct.ac.jp/',
    f: [
      { n: '医学部医学科', cat: 'med', min: 70.0, max: 70.0 },
      { n: '医学部保健衛生学科', cat: 'nurse', min: 57.5, max: 60.0 },
      { n: '歯学部歯学科', cat: 'med', min: 62.5, max: 62.5 },
      { n: '歯学部口腔保健学科', cat: 'nurse', min: 52.5, max: 55.0 }
    ]
  },
  {
    id: 'hitotsubashi-kunitachi',
    u: '一橋大学',
    c: '国立キャンパス',
    t: '国立',
    p: '東京都',
    r: '関東',
    lat: 35.6938,
    lng: 139.4447,
    addr: '東京都国立市中2-1',
    access: 'JR中央線 国立駅 徒歩8分',
    url: 'https://www.hit-u.ac.jp/',
    f: [
      { n: '商学部', cat: 'econ', min: 67.5, max: 67.5 },
      { n: '経済学部', cat: 'econ', min: 67.5, max: 67.5 },
      { n: '法学部', cat: 'law', min: 67.5, max: 67.5 },
      { n: '社会学部', cat: 'hum', min: 67.5, max: 67.5 },
      { n: 'ソーシャル・データサイエンス学部', cat: 'info', min: 67.5, max: 67.5 }
    ]
  },
  {
    id: 'tufs-fuchu',
    u: '東京外国語大学',
    c: '府中キャンパス',
    t: '国立',
    p: '東京都',
    r: '関東',
    lat: 35.6736,
    lng: 139.5193,
    addr: '東京都府中市朝日町3-11-1',
    access: '西武多摩川線 多磨駅 徒歩5分',
    url: 'https://www.tufs.ac.jp/',
    f: [
      { n: '言語文化学部', cat: 'hum', min: 62.5, max: 65.0 },
      { n: '国際社会学部', cat: 'intl', min: 62.5, max: 65.0 },
      { n: '国際日本学部', cat: 'intl', min: 62.5, max: 65.0 }
    ]
  },
  {
    id: 'ocha-otsuka',
    u: 'お茶の水女子大学',
    c: '大塚キャンパス',
    t: '国立',
    p: '東京都',
    r: '関東',
    lat: 35.7239,
    lng: 139.7327,
    addr: '東京都文京区大塚2-1-1',
    access: '地下鉄茗荷谷駅 徒歩7分 / 護国寺駅 徒歩8分',
    url: 'https://www.ocha.ac.jp/',
    f: [
      { n: '文教育学部', cat: 'edu', min: 60.0, max: 62.5 },
      { n: '理学部', cat: 'sci', min: 57.5, max: 60.0 },
      { n: '生活科学部', cat: 'edu', min: 57.5, max: 62.5 },
      { n: '共創工学部', cat: 'sci', min: 57.5, max: 60.0 }
    ]
  },
  {
    id: 'tuat-fuchu',
    u: '東京農工大学',
    c: '府中キャンパス',
    t: '国立',
    p: '東京都',
    r: '関東',
    lat: 35.6836,
    lng: 139.4804,
    addr: '東京都府中市幸町3-5-8',
    access: 'JR北府中駅 徒歩12分 / 国分寺駅 バス10分',
    url: 'https://www.tuat.ac.jp/',
    f: [
      { n: '農学部（共同獣医学科）', cat: 'agri', min: 65.0, max: 65.0 },
      { n: '農学部', cat: 'agri', min: 57.5, max: 60.0 }
    ]
  },
  {
    id: 'tuat-koganei',
    u: '東京農工大学',
    c: '小金井キャンパス',
    t: '国立',
    p: '東京都',
    r: '関東',
    lat: 35.6991,
    lng: 139.5177,
    addr: '東京都小金井市中町2-24-16',
    access: 'JR東小金井駅 徒歩8分',
    url: 'https://www.tuat.ac.jp/',
    f: [
      { n: '工学部', cat: 'sci', min: 55.0, max: 60.0 },
      { n: '工学部（知能情報システム工学科）', cat: 'info', min: 57.5, max: 60.0 }
    ]
  },
  {
    id: 'uec-chofu',
    u: '電気通信大学',
    c: '調布キャンパス',
    t: '国立',
    p: '東京都',
    r: '関東',
    lat: 35.6572,
    lng: 139.5439,
    addr: '東京都調布市調布ケ丘1-5-1',
    access: '京王線 調布駅 徒歩5分',
    url: 'https://www.uec.ac.jp/',
    f: [
      { n: '情報理工学域（Ⅰ類 情報系）', cat: 'info', min: 57.5, max: 60.0 },
      { n: '情報理工学域（Ⅱ・Ⅲ類 理工系）', cat: 'sci', min: 55.0, max: 57.5 }
    ]
  },
  {
    id: 'u-gakugei-koganei',
    u: '東京学芸大学',
    c: '小金井キャンパス',
    t: '国立',
    p: '東京都',
    r: '関東',
    lat: 35.7064,
    lng: 139.4907,
    addr: '東京都小金井市貫井北町4-1-1',
    access: 'JR武蔵小金井駅 バス10分 / 国分寺駅 徒歩20分',
    url: 'https://www.u-gakugei.ac.jp/',
    f: [
      { n: '教育学部', cat: 'edu', min: 52.5, max: 57.5 }
    ]
  },
  {
    id: 'geidai-ueno',
    u: '東京藝術大学',
    c: '上野キャンパス',
    t: '国立',
    p: '東京都',
    r: '関東',
    lat: 35.7193,
    lng: 139.7725,
    addr: '東京都台東区上野公園12-8',
    access: 'JR上野駅 徒歩10分 / 地下鉄根津駅 徒歩10分',
    url: 'https://www.geidai.ac.jp/',
    f: [
      { n: '美術学部', cat: 'art', min: 55.0, max: 65.0 },
      { n: '音楽学部', cat: 'art', min: 55.0, max: 62.5 }
    ]
  },
  {
    id: 'kaiyodai-shinagawa',
    u: '東京海洋大学',
    c: '品川キャンパス',
    t: '国立',
    p: '東京都',
    r: '関東',
    lat: 35.6267,
    lng: 139.7478,
    addr: '東京都港区港南4-5-7',
    access: 'JR品川駅 港南口 徒歩10分',
    url: 'https://www.kaiyodai.ac.jp/',
    f: [
      { n: '海洋生命科学部', cat: 'agri', min: 52.5, max: 57.5 },
      { n: '海洋資源環境学部', cat: 'sci', min: 52.5, max: 55.0 }
    ]
  },
  {
    id: 'kaiyodai-etchujima',
    u: '東京海洋大学',
    c: '越中島キャンパス',
    t: '国立',
    p: '東京都',
    r: '関東',
    lat: 35.6673,
    lng: 139.7924,
    addr: '東京都江東区越中島2-1-6',
    access: 'JR越中島駅 徒歩2分 / 門前仲町駅 徒歩10分',
    url: 'https://www.kaiyodai.ac.jp/',
    f: [
      { n: '海洋工学部', cat: 'sci', min: 50.0, max: 52.5 }
    ]
  },
  {
    id: 'tmu-minamiosawa',
    u: '東京都立大学',
    c: '南大沢キャンパス',
    t: '公立',
    p: '東京都',
    r: '関東',
    lat: 35.6199,
    lng: 139.3812,
    addr: '東京都八王子市南大沢1-1',
    access: '京王相模原線 南大沢駅 徒歩5分',
    url: 'https://www.tmu.ac.jp/',
    f: [
      { n: '人文社会学部', cat: 'hum', min: 57.5, max: 62.5 },
      { n: '法学部', cat: 'law', min: 60.0, max: 60.0 },
      { n: '経済経営学部', cat: 'econ', min: 60.0, max: 60.0 },
      { n: '理学部', cat: 'sci', min: 55.0, max: 57.5 },
      { n: '都市環境学部', cat: 'sci', min: 55.0, max: 57.5 }
    ]
  },
  {
    id: 'tmu-hino',
    u: '東京都立大学',
    c: '日野キャンパス',
    t: '公立',
    p: '東京都',
    r: '関東',
    lat: 35.6612,
    lng: 139.3665,
    addr: '東京都日野市旭が丘6-6',
    access: 'JR豊田駅 徒歩20分 / バス7分',
    url: 'https://www.tmu.ac.jp/',
    f: [
      { n: 'システムデザイン学部（情報・AI）', cat: 'info', min: 55.0, max: 57.5 },
      { n: 'システムデザイン学部（機械・航空・電子）', cat: 'sci', min: 55.0, max: 57.5 }
    ]
  },
  {
    id: 'tmu-arakawa',
    u: '東京都立大学',
    c: '荒川キャンパス',
    t: '公立',
    p: '東京都',
    r: '関東',
    lat: 35.7510,
    lng: 139.7662,
    addr: '東京都荒川区東尾久7-2-10',
    access: '日暮里・舎人ライナー 熊野前駅 徒歩3分',
    url: 'https://www.tmu.ac.jp/',
    f: [
      { n: '健康福祉学部（看護・理学療法・作業療法・放射線）', cat: 'nurse', min: 52.5, max: 57.5 }
    ]
  },

  // ==================== 東京都（早慶上理ICU・学習院） ====================
  {
    id: 'waseda-waseda',
    u: '早稲田大学',
    c: '早稲田キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.7090,
    lng: 139.7195,
    addr: '東京都新宿区西早稲田1-6-1',
    access: '東京メトロ東西線 早稲田駅 徒歩5分',
    url: 'https://www.waseda.jp/',
    f: [
      { n: '政治経済学部', cat: 'law', min: 70.0, max: 70.0 },
      { n: '法学部', cat: 'law', min: 67.5, max: 70.0 },
      { n: '商学部', cat: 'econ', min: 67.5, max: 70.0 },
      { n: '社会科学部', cat: 'hum', min: 67.5, max: 67.5 },
      { n: '国際教養学部', cat: 'intl', min: 70.0, max: 70.0 },
      { n: '教育学部', cat: 'edu', min: 62.5, max: 67.5 }
    ]
  },
  {
    id: 'waseda-toyama',
    u: '早稲田大学',
    c: '戸山キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.7042,
    lng: 139.7175,
    addr: '東京都新宿区戸山1-24-1',
    access: '東京メトロ東西線 早稲田駅 徒歩3分',
    url: 'https://www.waseda.jp/',
    f: [
      { n: '文学部', cat: 'hum', min: 67.5, max: 67.5 },
      { n: '文化構想学部', cat: 'hum', min: 67.5, max: 67.5 }
    ]
  },
  {
    id: 'waseda-nishiwaseda',
    u: '早稲田大学',
    c: '西早稲田キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.7061,
    lng: 139.7067,
    addr: '東京都新宿区大久保3-4-1',
    access: '東京メトロ副都心線 西早稲田駅 直結',
    url: 'https://www.waseda.jp/',
    f: [
      { n: '基幹理工学部', cat: 'sci', min: 65.0, max: 65.0 },
      { n: '創造理工学部（建築・機械等）', cat: 'sci', min: 65.0, max: 65.0 },
      { n: '先進理工学部', cat: 'sci', min: 65.0, max: 67.5 },
      { n: '基幹理工学部（情報理工学科）', cat: 'info', min: 65.0, max: 67.5 }
    ]
  },
  {
    id: 'keio-mita',
    u: '慶應義塾大学',
    c: '三田キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6487,
    lng: 139.7429,
    addr: '東京都港区三田2-15-45',
    access: 'JR田町駅 徒歩8分 / 都営三田駅 徒歩7分',
    url: 'https://www.keio.ac.jp/',
    f: [
      { n: '法学部', cat: 'law', min: 67.5, max: 70.0, note: '3〜4年次' },
      { n: '経済学部', cat: 'econ', min: 67.5, max: 67.5, note: '3〜4年次' },
      { n: '商学部', cat: 'econ', min: 65.0, max: 67.5, note: '3〜4年次' },
      { n: '文学部', cat: 'hum', min: 65.0, max: 65.0, note: '2〜4年次' }
    ]
  },
  {
    id: 'keio-shinanomachi',
    u: '慶應義塾大学',
    c: '信濃町キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6815,
    lng: 139.7174,
    addr: '東京都新宿区信濃町35',
    access: 'JR中央・総武線 信濃町駅 徒歩1分',
    url: 'https://www.keio.ac.jp/',
    f: [
      { n: '医学部', cat: 'med', min: 72.5, max: 72.5, note: '2〜6年次' },
      { n: '看護医療学部', cat: 'nurse', min: 60.0, max: 60.0, note: '3年次' }
    ]
  },
  {
    id: 'keio-shibakyoritsu',
    u: '慶應義塾大学',
    c: '芝共立キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6579,
    lng: 139.7519,
    addr: '東京都港区芝公園1-5-30',
    access: 'JR浜松町駅 徒歩10分 / 都営御成門駅 徒歩2分',
    url: 'https://www.keio.ac.jp/',
    f: [
      { n: '薬学部', cat: 'med', min: 62.5, max: 65.0, note: '2〜6年次' }
    ]
  },
  {
    id: 'sophia-yotsuya',
    u: '上智大学',
    c: '四谷キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6838,
    lng: 139.7317,
    addr: '東京都千代田区紀尾井町7-1',
    access: 'JR・地下鉄 四ツ谷駅 徒歩2分',
    url: 'https://www.sophia.ac.jp/',
    f: [
      { n: '神学部', cat: 'hum', min: 57.5, max: 60.0 },
      { n: '文学部', cat: 'hum', min: 62.5, max: 65.0 },
      { n: '総合人間科学部', cat: 'edu', min: 60.0, max: 65.0 },
      { n: '法学部', cat: 'law', min: 65.0, max: 67.5 },
      { n: '経済学部', cat: 'econ', min: 65.0, max: 67.5 },
      { n: '外国語学部', cat: 'hum', min: 62.5, max: 67.5 },
      { n: '総合グローバル学部', cat: 'intl', min: 65.0, max: 67.5 },
      { n: '国際教養学部', cat: 'intl', min: 65.0, max: 67.5 },
      { n: '理工学部', cat: 'sci', min: 60.0, max: 62.5 }
    ]
  },
  {
    id: 'tus-kagurazaka',
    u: '東京理科大学',
    c: '神楽坂キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6997,
    lng: 139.7414,
    addr: '東京都新宿区神楽坂1-3',
    access: 'JR・地下鉄 飯田橋駅 徒歩3分',
    url: 'https://www.tus.ac.jp/',
    f: [
      { n: '理学部第一部', cat: 'sci', min: 57.5, max: 62.5 },
      { n: '理学部第二部', cat: 'sci', min: 45.0, max: 50.0 },
      { n: '経営学部（富士見校舎）', cat: 'econ', min: 60.0, max: 62.5 }
    ]
  },
  {
    id: 'tus-katsushika',
    u: '東京理科大学',
    c: '葛飾キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.7709,
    lng: 139.8655,
    addr: '東京都葛飾区新宿6-3-1',
    access: 'JR常磐線 金町駅 徒歩8分',
    url: 'https://www.tus.ac.jp/',
    f: [
      { n: '工学部', cat: 'sci', min: 57.5, max: 62.5 },
      { n: '先進工学部', cat: 'sci', min: 57.5, max: 62.5 },
      { n: '薬学部', cat: 'med', min: 57.5, max: 60.0, note: '2025年野田から移転' }
    ]
  },
  {
    id: 'icu-mitaka',
    u: '国際基督教大学（ICU）',
    c: '三鷹キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6855,
    lng: 139.5300,
    addr: '東京都三鷹市大沢3-10-2',
    access: 'JR武蔵境駅 バス12分',
    url: 'https://www.icu.ac.jp/',
    f: [
      { n: '教養学部（アーツ・サイエンス学科）', cat: 'intl', min: 65.0, max: 67.5 }
    ]
  },
  {
    id: 'gakushuin-mejiro',
    u: '学習院大学',
    c: '目白キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.7186,
    lng: 139.7089,
    addr: '東京都豊島区目白1-5-1',
    access: 'JR山手線 目白駅 徒歩1分',
    url: 'https://www.univ.gakushuin.ac.jp/',
    f: [
      { n: '法学部', cat: 'law', min: 57.5, max: 60.0 },
      { n: '経済学部', cat: 'econ', min: 57.5, max: 60.0 },
      { n: '文学部', cat: 'hum', min: 55.0, max: 60.0 },
      { n: '理学部', cat: 'sci', min: 55.0, max: 57.5 },
      { n: '国際社会科学部', cat: 'intl', min: 57.5, max: 60.0 }
    ]
  },

  // ==================== 東京都（MARCH） ====================
  {
    id: 'meiji-surugadai',
    u: '明治大学',
    c: '駿河台キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6975,
    lng: 139.7618,
    addr: '東京都千代田区神田駿河台1-1',
    access: 'JR御茶ノ水駅 徒歩3分 / 神保町駅 徒歩5分',
    url: 'https://www.meiji.ac.jp/',
    f: [
      { n: '法学部', cat: 'law', min: 62.5, max: 62.5, note: '3〜4年次' },
      { n: '商学部', cat: 'econ', min: 62.5, max: 65.0, note: '3〜4年次' },
      { n: '政治経済学部', cat: 'law', min: 62.5, max: 65.0, note: '3〜4年次' },
      { n: '文学部', cat: 'hum', min: 60.0, max: 62.5, note: '3〜4年次' },
      { n: '経営学部', cat: 'econ', min: 62.5, max: 65.0, note: '3〜4年次' },
      { n: '情報コミュニケーション学部', cat: 'info', min: 62.5, max: 65.0, note: '3〜4年次' }
    ]
  },
  {
    id: 'meiji-izumi',
    u: '明治大学',
    c: '和泉キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6728,
    lng: 139.6442,
    addr: '東京都杉並区永福1-9-1',
    access: '京王線・井の頭線 明大前駅 徒歩5分',
    url: 'https://www.meiji.ac.jp/',
    f: [
      { n: '法学部', cat: 'law', min: 62.5, max: 62.5, note: '1〜2年次' },
      { n: '商学部', cat: 'econ', min: 62.5, max: 65.0, note: '1〜2年次' },
      { n: '政治経済学部', cat: 'law', min: 62.5, max: 65.0, note: '1〜2年次' },
      { n: '文学部', cat: 'hum', min: 60.0, max: 62.5, note: '1〜2年次' },
      { n: '経営学部', cat: 'econ', min: 62.5, max: 65.0, note: '1〜2年次' },
      { n: '情報コミュニケーション学部', cat: 'info', min: 62.5, max: 65.0, note: '1〜2年次' }
    ]
  },
  {
    id: 'meiji-nakano',
    u: '明治大学',
    c: '中野キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.7082,
    lng: 139.6615,
    addr: '東京都中野区中野4-21-1',
    access: 'JR・地下鉄 中野駅 徒歩8分',
    url: 'https://www.meiji.ac.jp/',
    f: [
      { n: '国際日本学部', cat: 'intl', min: 62.5, max: 65.0 },
      { n: '総合数理学部', cat: 'info', min: 57.5, max: 62.5 }
    ]
  },
  {
    id: 'aoyama-aoyama',
    u: '青山学院大学',
    c: '青山キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6606,
    lng: 139.7104,
    addr: '東京都渋谷区渋谷4-4-25',
    access: '東京メトロ 表参道駅 徒歩5分 / JR渋谷駅 徒歩10分',
    url: 'https://www.aoyama.ac.jp/',
    f: [
      { n: '文学部', cat: 'hum', min: 60.0, max: 65.0 },
      { n: '教育人間科学部', cat: 'edu', min: 60.0, max: 62.5 },
      { n: '経済学部', cat: 'econ', min: 60.0, max: 62.5 },
      { n: '法学部', cat: 'law', min: 60.0, max: 62.5 },
      { n: '経営学部', cat: 'econ', min: 60.0, max: 62.5 },
      { n: '国際政治経済学部', cat: 'intl', min: 62.5, max: 65.0 },
      { n: '総合文化政策学部', cat: 'intl', min: 62.5, max: 65.0 }
    ]
  },
  {
    id: 'rikkyo-ikebukuro',
    u: '立教大学',
    c: '池袋キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.7302,
    lng: 139.7034,
    addr: '東京都豊島区西池袋3-34-1',
    access: 'JR・地下鉄 池袋駅 西口徒歩7分',
    url: 'https://www.rikkyo.ac.jp/',
    f: [
      { n: '文学部', cat: 'hum', min: 60.0, max: 62.5 },
      { n: '異文化コミュニケーション学部', cat: 'intl', min: 65.0, max: 65.0 },
      { n: '経済学部', cat: 'econ', min: 60.0, max: 62.5 },
      { n: '経営学部', cat: 'econ', min: 62.5, max: 65.0 },
      { n: '理学部', cat: 'sci', min: 55.0, max: 57.5 },
      { n: '社会学部', cat: 'hum', min: 62.5, max: 65.0 },
      { n: '法学部', cat: 'law', min: 60.0, max: 62.5 }
    ]
  },
  {
    id: 'chuo-myogadani',
    u: '中央大学',
    c: '茗荷谷キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.7165,
    lng: 139.7367,
    addr: '東京都文京区大塚1-4-1',
    access: '東京メトロ丸ノ内線 茗荷谷駅 徒歩1分',
    url: 'https://www.chuo-u.ac.jp/',
    f: [
      { n: '法学部', cat: 'law', min: 60.0, max: 65.0, note: '2023年多摩から移転' }
    ]
  },
  {
    id: 'chuo-korakuen',
    u: '中央大学',
    c: '後楽園キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.7082,
    lng: 139.7463,
    addr: '東京都文京区春日1-13-27',
    access: '地下鉄後楽園駅 徒歩5分 / 春日駅 徒歩6分',
    url: 'https://www.chuo-u.ac.jp/',
    f: [
      { n: '理工学部', cat: 'sci', min: 55.0, max: 60.0 },
      { n: '理工学部（情報工・ビジネスデータサイエンス）', cat: 'info', min: 57.5, max: 60.0 }
    ]
  },
  {
    id: 'chuo-ichigayatamachi',
    u: '中央大学',
    c: '市ヶ谷田町キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6948,
    lng: 139.7376,
    addr: '東京都新宿区市谷田町1-18',
    access: '地下鉄市ヶ谷駅 徒歩1分',
    url: 'https://www.chuo-u.ac.jp/',
    f: [
      { n: '国際情報学部', cat: 'info', min: 60.0, max: 62.5 }
    ]
  },
  {
    id: 'chuo-tama',
    u: '中央大学',
    c: '多摩キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6429,
    lng: 139.4038,
    addr: '東京都八王子市東中野742-1',
    access: '多摩モノレール 中央大学・明星大学駅 直結',
    url: 'https://www.chuo-u.ac.jp/',
    f: [
      { n: '経済学部', cat: 'econ', min: 57.5, max: 60.0 },
      { n: '商学部', cat: 'econ', min: 57.5, max: 60.0 },
      { n: '文学部', cat: 'hum', min: 55.0, max: 60.0 },
      { n: '総合政策学部', cat: 'intl', min: 57.5, max: 60.0 },
      { n: '国際経営学部', cat: 'intl', min: 60.0, max: 62.5 }
    ]
  },
  {
    id: 'hosei-ichigaya',
    u: '法政大学',
    c: '市ヶ谷キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6957,
    lng: 139.7418,
    addr: '東京都千代田区富士見2-17-1',
    access: 'JR・地下鉄 市ヶ谷駅 / 飯田橋駅 徒歩10分',
    url: 'https://www.hosei.ac.jp/',
    f: [
      { n: '法学部', cat: 'law', min: 57.5, max: 62.5 },
      { n: '文学部', cat: 'hum', min: 57.5, max: 62.5 },
      { n: '経営学部', cat: 'econ', min: 60.0, max: 62.5 },
      { n: '国際文化学部', cat: 'intl', min: 60.0, max: 62.5 },
      { n: '人間環境学部', cat: 'hum', min: 57.5, max: 60.0 },
      { n: 'キャリアデザイン学部', cat: 'edu', min: 57.5, max: 60.0 },
      { n: 'デザイン工学部（建築等）', cat: 'sci', min: 57.5, max: 60.0 },
      { n: 'グローバル教養学部（GIS）', cat: 'intl', min: 62.5, max: 65.0 }
    ]
  },
  {
    id: 'hosei-tama',
    u: '法政大学',
    c: '多摩キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6033,
    lng: 139.2916,
    addr: '東京都町田市相原町4342',
    access: '京王線 めじろ台駅 バス10分 / JR相原駅 バス13分',
    url: 'https://www.hosei.ac.jp/',
    f: [
      { n: '経済学部', cat: 'econ', min: 55.0, max: 57.5 },
      { n: '社会学部', cat: 'hum', min: 55.0, max: 60.0 },
      { n: '現代福祉学部', cat: 'edu', min: 55.0, max: 57.5 },
      { n: 'スポーツ健康学部', cat: 'art', min: 55.0, max: 57.5 }
    ]
  },
  {
    id: 'hosei-koganei',
    u: '法政大学',
    c: '小金井キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.7102,
    lng: 139.5236,
    addr: '東京都小金井市梶野町3-7-2',
    access: 'JR中央線 東小金井駅 徒歩15分',
    url: 'https://www.hosei.ac.jp/',
    f: [
      { n: '情報科学部', cat: 'info', min: 57.5, max: 60.0 },
      { n: '理工学部', cat: 'sci', min: 55.0, max: 57.5 },
      { n: '生命科学部', cat: 'agri', min: 55.0, max: 57.5 }
    ]
  },

  // ==================== 東京都（成成明学國武・日東駒専・四工大） ====================
  {
    id: 'seikei-kichijoji',
    u: '成蹊大学',
    c: '吉祥寺キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.7124,
    lng: 139.5733,
    addr: '東京都武蔵野市吉祥寺北町3-3-1',
    access: 'JR・京王 吉祥寺駅 徒歩15分',
    url: 'https://www.seikei.ac.jp/',
    f: [
      { n: '経済学部', cat: 'econ', min: 55.0, max: 57.5 },
      { n: '経営学部', cat: 'econ', min: 55.0, max: 57.5 },
      { n: '法学部', cat: 'law', min: 55.0, max: 57.5 },
      { n: '文学部', cat: 'hum', min: 52.5, max: 57.5 },
      { n: '理工学部', cat: 'sci', min: 50.0, max: 55.0 }
    ]
  },
  {
    id: 'seijo-main',
    u: '成城大学',
    c: '成城キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6431,
    lng: 139.6003,
    addr: '東京都世田谷区成城6-1-20',
    access: '小田急線 成城学園前駅 徒歩4分',
    url: 'https://www.seijo.ac.jp/',
    f: [
      { n: '経済学部', cat: 'econ', min: 55.0, max: 57.5 },
      { n: '文芸学部', cat: 'hum', min: 52.5, max: 57.5 },
      { n: '法学部', cat: 'law', min: 55.0, max: 57.5 },
      { n: '社会イノベーション学部', cat: 'intl', min: 55.0, max: 57.5 }
    ]
  },
  {
    id: 'meijigakuin-shirokane',
    u: '明治学院大学',
    c: '白金キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6377,
    lng: 139.7310,
    addr: '東京都港区白金台1-2-37',
    access: '地下鉄白金台駅 / 白金高輪駅 徒歩7分',
    url: 'https://www.meijigakuin.ac.jp/',
    f: [
      { n: '文学部', cat: 'hum', min: 55.0, max: 57.5, note: '3〜4年次' },
      { n: '経済学部', cat: 'econ', min: 55.0, max: 57.5, note: '3〜4年次' },
      { n: '社会学部', cat: 'hum', min: 55.0, max: 57.5, note: '3〜4年次' },
      { n: '法学部', cat: 'law', min: 55.0, max: 57.5, note: '3〜4年次' },
      { n: '心理学部', cat: 'edu', min: 55.0, max: 60.0, note: '3〜4年次' }
    ]
  },
  {
    id: 'kokugakuin-shibuya',
    u: '國學院大學',
    c: '渋谷キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6552,
    lng: 139.7115,
    addr: '東京都渋谷区東4-10-28',
    access: 'JR渋谷駅 徒歩13分 / 表参道駅 徒歩15分',
    url: 'https://www.kokugakuin.ac.jp/',
    f: [
      { n: '文学部', cat: 'hum', min: 55.0, max: 60.0 },
      { n: '神道文化学部', cat: 'hum', min: 50.0, max: 55.0 },
      { n: '法学部', cat: 'law', min: 55.0, max: 57.5 },
      { n: '経済学部', cat: 'econ', min: 55.0, max: 57.5 }
    ]
  },
  {
    id: 'musashi-ekoda',
    u: '武蔵大学',
    c: '江古田キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.7366,
    lng: 139.6705,
    addr: '東京都練馬区豊玉上1-26-1',
    access: '西武池袋線 江古田駅 徒歩6分',
    url: 'https://www.musashi.ac.jp/',
    f: [
      { n: '経済学部', cat: 'econ', min: 55.0, max: 57.5 },
      { n: '人文学部', cat: 'hum', min: 52.5, max: 57.5 },
      { n: '社会学部', cat: 'hum', min: 55.0, max: 57.5 },
      { n: '国際教養学部', cat: 'intl', min: 55.0, max: 57.5 }
    ]
  },
  {
    id: 'nihon-misakicho',
    u: '日本大学',
    c: '神田三崎町キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.7003,
    lng: 139.7544,
    addr: '東京都千代田区神田三崎町2-3-1',
    access: 'JR水道橋駅 徒歩3分',
    url: 'https://www.nihon-u.ac.jp/',
    f: [
      { n: '法学部', cat: 'law', min: 47.5, max: 52.5 },
      { n: '経済学部', cat: 'econ', min: 47.5, max: 52.5 }
    ]
  },
  {
    id: 'nihon-bunri',
    u: '日本大学',
    c: '文理学部キャンパス（桜上水）',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6625,
    lng: 139.6335,
    addr: '東京都世田谷区桜上水3-25-40',
    access: '京王線 下高井戸駅・桜上水駅 徒歩8分',
    url: 'https://chs.nihon-u.ac.jp/',
    f: [
      { n: '文理学部（人文・社会系）', cat: 'hum', min: 47.5, max: 55.0 },
      { n: '文理学部（理学・情報系）', cat: 'sci', min: 45.0, max: 52.5 }
    ]
  },
  {
    id: 'nihon-kinuta',
    u: '日本大学',
    c: '商学部キャンパス（砧）',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6352,
    lng: 139.6079,
    addr: '東京都世田谷区砧5-2-1',
    access: '小田急線 祖師ヶ谷大蔵駅 徒歩12分',
    url: 'https://www.bus.nihon-u.ac.jp/',
    f: [
      { n: '商学部', cat: 'econ', min: 47.5, max: 52.5 }
    ]
  },
  {
    id: 'nihon-ekoda',
    u: '日本大学',
    c: '芸術学部キャンパス（江古田）',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.7385,
    lng: 139.6716,
    addr: '東京都練馬区旭丘2-42-1',
    access: '西武池袋線 江古田駅 徒歩1分',
    url: 'https://www.art.nihon-u.ac.jp/',
    f: [
      { n: '芸術学部', cat: 'art', min: 45.0, max: 52.5 }
    ]
  },
  {
    id: 'nihon-surugadai',
    u: '日本大学',
    c: '駿河台キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6987,
    lng: 139.7634,
    addr: '東京都千代田区神田駿河台1-8-14',
    access: 'JR御茶ノ水駅 徒歩3分',
    url: 'https://www.cst.nihon-u.ac.jp/',
    f: [
      { n: '理工学部（建築・土木・機械・情報等）', cat: 'sci', min: 47.5, max: 52.5 },
      { n: '歯学部', cat: 'med', min: 45.0, max: 47.5 }
    ]
  },
  {
    id: 'nihon-itabashi',
    u: '日本大学',
    c: '医学部キャンパス（板橋）',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.7478,
    lng: 139.6967,
    addr: '東京都板橋区大谷口上町30-1',
    access: '東武東上線 大山駅 徒歩15分',
    url: 'https://www.med.nihon-u.ac.jp/',
    f: [
      { n: '医学部', cat: 'med', min: 65.0, max: 67.5 }
    ]
  },
  {
    id: 'nihon-sangenjaya',
    u: '日本大学',
    c: '三軒茶屋キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6393,
    lng: 139.6691,
    addr: '東京都世田谷区下馬3-34-1',
    access: '東急田園都市線 三軒茶屋駅 徒歩10分',
    url: 'https://www.nihon-u.ac.jp/',
    f: [
      { n: '危機管理学部', cat: 'law', min: 45.0, max: 50.0 },
      { n: 'スポーツ科学部', cat: 'art', min: 45.0, max: 47.5 }
    ]
  },
  {
    id: 'toyo-hakusan',
    u: '東洋大学',
    c: '白山キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.7226,
    lng: 139.7495,
    addr: '東京都文京区白山5-28-20',
    access: '都営三田線 白山駅 徒歩5分 / 本駒込駅 徒歩5分',
    url: 'https://www.toyo.ac.jp/',
    f: [
      { n: '文学部', cat: 'hum', min: 52.5, max: 57.5 },
      { n: '経済学部', cat: 'econ', min: 52.5, max: 55.0 },
      { n: '経営学部', cat: 'econ', min: 52.5, max: 55.0 },
      { n: '法学部', cat: 'law', min: 52.5, max: 55.0 },
      { n: '社会学部', cat: 'hum', min: 52.5, max: 57.5 },
      { n: '国際学部', cat: 'intl', min: 52.5, max: 57.5 },
      { n: '国際観光学部', cat: 'intl', min: 52.5, max: 55.0 }
    ]
  },
  {
    id: 'toyo-akabanedai',
    u: '東洋大学',
    c: '赤羽台キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.7805,
    lng: 139.7156,
    addr: '東京都北区赤羽台1-7-11',
    access: 'JR赤羽駅 西口徒歩8分',
    url: 'https://www.toyo.ac.jp/',
    f: [
      { n: '情報連携学部（INIAD）', cat: 'info', min: 52.5, max: 55.0 },
      { n: '福祉社会デザイン学部', cat: 'edu', min: 47.5, max: 52.5 },
      { n: '健康スポーツ科学部', cat: 'art', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'komazawa-main',
    u: '駒澤大学',
    c: '駒沢キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6290,
    lng: 139.6606,
    addr: '東京都世田谷区駒沢1-23-1',
    access: '東急田園都市線 駒沢大学駅 徒歩10分',
    url: 'https://www.komazawa-u.ac.jp/',
    f: [
      { n: '仏教学部', cat: 'hum', min: 47.5, max: 50.0 },
      { n: '文学部', cat: 'hum', min: 50.0, max: 55.0 },
      { n: '経済学部', cat: 'econ', min: 50.0, max: 52.5 },
      { n: '法学部', cat: 'law', min: 50.0, max: 52.5 },
      { n: '経営学部', cat: 'econ', min: 50.0, max: 52.5 },
      { n: '医療健康科学部', cat: 'nurse', min: 47.5, max: 50.0 },
      { n: 'グローバル・メディア・スタディーズ学部', cat: 'info', min: 50.0, max: 55.0 }
    ]
  },
  {
    id: 'senshu-kanda',
    u: '専修大学',
    c: '神田キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6976,
    lng: 139.7540,
    addr: '東京都千代田区神田神保町3-8',
    access: '地下鉄九段下駅 徒歩3分 / 神保町駅 徒歩3分',
    url: 'https://www.senshu-u.ac.jp/',
    f: [
      { n: '法学部', cat: 'law', min: 50.0, max: 55.0 },
      { n: '商学部', cat: 'econ', min: 50.0, max: 52.5 },
      { n: '国際コミュニケーション学部', cat: 'intl', min: 50.0, max: 55.0 }
    ]
  },
  {
    id: 'shibaura-toyosu',
    u: '芝浦工業大学',
    c: '豊洲キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6606,
    lng: 139.7949,
    addr: '東京都江東区豊洲3-7-5',
    access: '東京メトロ有楽町線 豊洲駅 徒歩7分',
    url: 'https://www.shibaura-it.ac.jp/',
    f: [
      { n: '工学部', cat: 'sci', min: 52.5, max: 57.5 },
      { n: '建築学部', cat: 'sci', min: 55.0, max: 57.5 },
      { n: 'デザイン工学部', cat: 'sci', min: 52.5, max: 55.0 }
    ]
  },
  {
    id: 'dendai-senju',
    u: '東京電機大学',
    c: '東京千住キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.7484,
    lng: 139.8065,
    addr: '東京都足立区千住旭町5',
    access: 'JR・私鉄 北千住駅 東口徒歩1分',
    url: 'https://www.dendai.ac.jp/',
    f: [
      { n: 'システムデザイン工学部', cat: 'info', min: 47.5, max: 52.5 },
      { n: '未来科学部（建築・情報・ロボット）', cat: 'sci', min: 47.5, max: 55.0 },
      { n: '工学部', cat: 'sci', min: 47.5, max: 52.5 }
    ]
  },
  {
    id: 'tcu-setagaya',
    u: '東京都市大学',
    c: '世田谷キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6033,
    lng: 139.6552,
    addr: '東京都世田谷区玉堤1-28-1',
    access: '東急大井町線 尾山台駅 徒歩12分',
    url: 'https://www.tcu.ac.jp/',
    f: [
      { n: '理工学部', cat: 'sci', min: 47.5, max: 52.5 },
      { n: '建築都市デザイン学部', cat: 'sci', min: 50.0, max: 52.5 },
      { n: '情報工学部', cat: 'info', min: 50.0, max: 52.5 },
      { n: '人間科学部（等々力）', cat: 'edu', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'kogakuin-shinjuku',
    u: '工学院大学',
    c: '新宿キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6915,
    lng: 139.6946,
    addr: '東京都新宿区西新宿1-24-2',
    access: 'JR新宿駅 西口徒歩5分',
    url: 'https://www.kogakuin.ac.jp/',
    f: [
      { n: '先進工学部', cat: 'sci', min: 47.5, max: 52.5, note: '3〜4年次' },
      { n: '工学部', cat: 'sci', min: 47.5, max: 50.0, note: '3〜4年次' },
      { n: '建築学部', cat: 'sci', min: 50.0, max: 52.5, note: '3〜4年次' },
      { n: '情報学部', cat: 'info', min: 50.0, max: 52.5, note: '3〜4年次' }
    ]
  },

  // ==================== 東京都（医・薬・農・女子大・美大・音大・体育・その他） ====================
  {
    id: 'jikei-nishishinbashi',
    u: '東京慈恵会医科大学',
    c: '西新橋キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6645,
    lng: 139.7484,
    addr: '東京都港区西新橋3-25-8',
    access: '都営三田線 御成門駅 徒歩3分',
    url: 'https://www.jikei.ac.jp/',
    f: [
      { n: '医学部医学科', cat: 'med', min: 70.0, max: 70.0 },
      { n: '医学部看護学科', cat: 'nurse', min: 52.5, max: 55.0 }
    ]
  },
  {
    id: 'juntendo-hongo',
    u: '順天堂大学',
    c: '本郷・お茶の水キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.7024,
    lng: 139.7611,
    addr: '東京都文京区本郷2-1-1',
    access: 'JR・地下鉄 御茶ノ水駅 徒歩7分',
    url: 'https://www.juntendo.ac.jp/',
    f: [
      { n: '医学部', cat: 'med', min: 70.0, max: 70.0 },
      { n: '国際教養学部', cat: 'intl', min: 52.5, max: 55.0 },
      { n: '保健医療学部', cat: 'nurse', min: 50.0, max: 52.5 }
    ]
  },
  {
    id: 'nms-sendagi',
    u: '日本医科大学',
    c: '千駄木キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.7209,
    lng: 139.7623,
    addr: '東京都文京区千駄木1-1-5',
    access: '東京メトロ南北線 東大前駅 徒歩5分',
    url: 'https://www.nms.ac.jp/',
    f: [
      { n: '医学部', cat: 'med', min: 70.0, max: 70.0 }
    ]
  },
  {
    id: 'showa-hatanodai',
    u: '昭和医科大学（旧・昭和大学）',
    c: '旗の台キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6050,
    lng: 139.7019,
    addr: '東京都品川区旗の台1-5-8',
    access: '東急池上線・大井町線 旗の台駅 徒歩5分',
    url: 'https://www.showa-u.ac.jp/',
    f: [
      { n: '医学部', cat: 'med', min: 67.5, max: 67.5 },
      { n: '歯学部', cat: 'med', min: 47.5, max: 50.0 },
      { n: '薬学部', cat: 'med', min: 50.0, max: 52.5 },
      { n: '保健医療学部', cat: 'nurse', min: 47.5, max: 52.5 }
    ]
  },
  {
    id: 'tokyo-med-shinjuku',
    u: '東京医科大学',
    c: '新宿キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6949,
    lng: 139.7131,
    addr: '東京都新宿区新宿6-1-1',
    access: '地下鉄新宿三丁目駅 徒歩7分',
    url: 'https://www.tokyo-med.ac.jp/',
    f: [
      { n: '医学部医学科', cat: 'med', min: 67.5, max: 67.5 },
      { n: '医学部看護学科', cat: 'nurse', min: 50.0, max: 52.5 }
    ]
  },
  {
    id: 'hoshi-ebarakan',
    u: '星薬科大学',
    c: '荏原キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6161,
    lng: 139.7140,
    addr: '東京都品川区荏原2-4-41',
    access: '東急池上線 戸越銀座駅 徒歩8分',
    url: 'https://www.hoshi.ac.jp/',
    f: [
      { n: '薬学部', cat: 'med', min: 52.5, max: 55.0 }
    ]
  },
  {
    id: 'toyaku-hachioji',
    u: '東京薬科大学',
    c: '八王子キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6431,
    lng: 139.3812,
    addr: '東京都八王子市堀之内1432-1',
    access: '京王相模原線 京王堀之内駅 バス8分',
    url: 'https://www.toyaku.ac.jp/',
    f: [
      { n: '薬学部', cat: 'med', min: 47.5, max: 50.0 },
      { n: '生命科学部', cat: 'agri', min: 45.0, max: 47.5 }
    ]
  },
  {
    id: 'nodai-setagaya',
    u: '東京農業大学',
    c: '世田谷キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6426,
    lng: 139.6317,
    addr: '東京都世田谷区桜丘1-1-1',
    access: '小田急線 経堂駅 徒歩15分',
    url: 'https://www.nodai.ac.jp/',
    f: [
      { n: '応用生物科学部', cat: 'agri', min: 52.5, max: 57.5 },
      { n: '生命科学部', cat: 'agri', min: 50.0, max: 55.0 },
      { n: '地域環境科学部', cat: 'agri', min: 47.5, max: 52.5 },
      { n: '国際食料情報学部', cat: 'econ', min: 47.5, max: 52.5 }
    ]
  },
  {
    id: 'tsuda-kodaira',
    u: '津田塾大学',
    c: '小平キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.7224,
    lng: 139.4628,
    addr: '東京都小平市津田町2-1-1',
    access: '西武国分寺線 鷹の台駅 徒歩8分',
    url: 'https://www.tsuda.ac.jp/',
    f: [
      { n: '学芸学部（英語英文・国際関係・多文化）', cat: 'hum', min: 52.5, max: 57.5 },
      { n: '学芸学部（数学・情報科学）', cat: 'info', min: 50.0, max: 55.0 }
    ]
  },
  {
    id: 'twcu-zenpukuji',
    u: '東京女子大学',
    c: '善福寺キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.7145,
    lng: 139.5898,
    addr: '東京都杉並区善福寺2-6-1',
    access: 'JR西荻窪駅 徒歩12分',
    url: 'https://www.twcu.ac.jp/',
    f: [
      { n: '現代教養学部', cat: 'hum', min: 50.0, max: 55.0 }
    ]
  },
  {
    id: 'jwu-mejirodai',
    u: '日本女子大学',
    c: '目白キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.7160,
    lng: 139.7204,
    addr: '東京都文京区目白台2-8-1',
    access: 'JR目白駅 徒歩15分 / 地下鉄雑司が谷駅 徒歩8分',
    url: 'https://www.jwu.ac.jp/',
    f: [
      { n: '家政学部', cat: 'edu', min: 50.0, max: 55.0 },
      { n: '文学部', cat: 'hum', min: 52.5, max: 55.0 },
      { n: '人間社会学部', cat: 'edu', min: 50.0, max: 55.0 },
      { n: '理学部', cat: 'sci', min: 50.0, max: 52.5 },
      { n: '建築デザイン学部', cat: 'sci', min: 52.5, max: 55.0 },
      { n: '国際文化学部', cat: 'intl', min: 52.5, max: 55.0 }
    ]
  },
  {
    id: 'tamabi-hachioji',
    u: '多摩美術大学',
    c: '八王子キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6114,
    lng: 139.3504,
    addr: '東京都八王子市鑓水2-1723',
    access: 'JR・京王 橋本駅 バス8分',
    url: 'https://www.tamabi.ac.jp/',
    f: [
      { n: '美術学部', cat: 'art', min: 50.0, max: 57.5 }
    ]
  },
  {
    id: 'musabi-takanodai',
    u: '武蔵野美術大学',
    c: '鷹の台キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.7267,
    lng: 139.4494,
    addr: '東京都小平市小川町1-736',
    access: '西武国分寺線 鷹の台駅 徒歩18分',
    url: 'https://www.musabi.ac.jp/',
    f: [
      { n: '造形学部', cat: 'art', min: 50.0, max: 57.5 },
      { n: '造形構想学部', cat: 'art', min: 50.0, max: 55.0 }
    ]
  },
  {
    id: 'nittai-setagaya',
    u: '日本体育大学',
    c: '東京・世田谷キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6169,
    lng: 139.6502,
    addr: '東京都世田谷区深沢7-1-1',
    access: '東急田園都市線 桜新町駅 徒歩15分',
    url: 'https://www.nittai.ac.jp/',
    f: [
      { n: '体育学部', cat: 'art', min: 45.0, max: 50.0 },
      { n: 'スポーツ文化学部', cat: 'art', min: 45.0, max: 47.5 },
      { n: 'スポーツマネジメント学部', cat: 'econ', min: 45.0, max: 47.5 }
    ]
  },
  {
    id: 'teikyo-hachioji',
    u: '帝京大学',
    c: '八王子キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6378,
    lng: 139.4184,
    addr: '東京都八王子市大塚359',
    access: '多摩モノレール 大塚・帝京大学駅 徒歩15分',
    url: 'https://www.teikyo-u.ac.jp/',
    f: [
      { n: '経済学部', cat: 'econ', min: 42.5, max: 45.0 },
      { n: '法学部', cat: 'law', min: 42.5, max: 45.0 },
      { n: '文学部', cat: 'hum', min: 42.5, max: 47.5 },
      { n: '外国語学部', cat: 'hum', min: 42.5, max: 45.0 },
      { n: '教育学部', cat: 'edu', min: 42.5, max: 45.0 },
      { n: '医療技術学部（スポーツ医療）', cat: 'nurse', min: 42.5, max: 45.0 }
    ]
  },
  {
    id: 'teikyo-itabashi',
    u: '帝京大学',
    c: '板橋キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.7582,
    lng: 139.7153,
    addr: '東京都板橋区加賀2-11-1',
    access: 'JR埼京線 十条駅 徒歩10分',
    url: 'https://www.teikyo-u.ac.jp/',
    f: [
      { n: '医学部', cat: 'med', min: 65.0, max: 65.0 },
      { n: '薬学部', cat: 'med', min: 42.5, max: 45.0 },
      { n: '医療技術学部', cat: 'nurse', min: 42.5, max: 47.5 }
    ]
  },
  {
    id: 'tokai-shinagawa',
    u: '東海大学',
    c: '品川キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6345,
    lng: 139.7364,
    addr: '東京都港区高輪2-3-23',
    access: '地下鉄白金高輪駅 徒歩8分 / 高輪ゲートウェイ駅 徒歩12分',
    url: 'https://www.u-tokai.ac.jp/',
    f: [
      { n: '情報通信学部', cat: 'info', min: 45.0, max: 47.5 },
      { n: '国際学部', cat: 'intl', min: 45.0, max: 47.5 },
      { n: '経営学部', cat: 'econ', min: 45.0, max: 47.5 },
      { n: '観光学部', cat: 'intl', min: 45.0, max: 47.5 }
    ]
  },
  {
    id: 'daito-itabashi',
    u: '大東文化大学',
    c: '板橋キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.7867,
    lng: 139.6606,
    addr: '東京都板橋区高島平1-9-1',
    access: '都営三田線 西台駅 徒歩9分',
    url: 'https://www.daito.ac.jp/',
    f: [
      { n: '文学部', cat: 'hum', min: 42.5, max: 47.5 },
      { n: '経済学部', cat: 'econ', min: 42.5, max: 45.0 },
      { n: '外国語学部', cat: 'hum', min: 42.5, max: 47.5 },
      { n: '法学部', cat: 'law', min: 42.5, max: 45.0 },
      { n: '経営学部', cat: 'econ', min: 42.5, max: 45.0 }
    ]
  },
  {
    id: 'asia-musashino',
    u: '亜細亜大学',
    c: '武蔵野キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.7069,
    lng: 139.5523,
    addr: '東京都武蔵野市境5-8',
    access: 'JR中央線 武蔵境駅 徒歩12分',
    url: 'https://www.asia-u.ac.jp/',
    f: [
      { n: '経営学部', cat: 'econ', min: 42.5, max: 47.5 },
      { n: '経済学部', cat: 'econ', min: 42.5, max: 45.0 },
      { n: '法学部', cat: 'law', min: 42.5, max: 45.0 },
      { n: '国際関係学部', cat: 'intl', min: 45.0, max: 47.5 },
      { n: '都市創造学部', cat: 'econ', min: 42.5, max: 45.0 }
    ]
  },
  {
    id: 'kokushikan-setagaya',
    u: '国士舘大学',
    c: '世田谷キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6462,
    lng: 139.6561,
    addr: '東京都世田谷区世田谷4-28-1',
    access: '小田急線 梅ヶ丘駅 徒歩9分',
    url: 'https://www.kokushikan.ac.jp/',
    f: [
      { n: '政経学部', cat: 'law', min: 45.0, max: 47.5 },
      { n: '理工学部', cat: 'sci', min: 42.5, max: 45.0 },
      { n: '法学部', cat: 'law', min: 45.0, max: 47.5 },
      { n: '文学部', cat: 'hum', min: 45.0, max: 47.5 },
      { n: '経営学部', cat: 'econ', min: 45.0, max: 47.5 }
    ]
  },
  {
    id: 'tamagawa-machida',
    u: '玉川大学',
    c: '町田キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.5665,
    lng: 139.4680,
    addr: '東京都町田市玉川学園6-1-1',
    access: '小田急線 玉川学園前駅 徒歩3分',
    url: 'https://www.tamagawa.jp/',
    f: [
      { n: '文学部', cat: 'hum', min: 42.5, max: 47.5 },
      { n: '農学部', cat: 'agri', min: 42.5, max: 47.5 },
      { n: '工学部', cat: 'sci', min: 40.0, max: 45.0 },
      { n: '経営学部', cat: 'econ', min: 42.5, max: 45.0 },
      { n: '教育学部', cat: 'edu', min: 45.0, max: 50.0 },
      { n: '芸術学部', cat: 'art', min: 42.5, max: 47.5 },
      { n: 'リベラルアーツ学部', cat: 'hum', min: 42.5, max: 47.5 }
    ]
  },
  {
    id: 'teu-hachioji',
    u: '東京工科大学',
    c: '八王子キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6254,
    lng: 139.3422,
    addr: '東京都八王子市片倉町1404-1',
    access: 'JR横浜線 八王子みなみ野駅 バス5分',
    url: 'https://www.teu.ac.jp/',
    f: [
      { n: 'コンピュータサイエンス学部', cat: 'info', min: 45.0, max: 47.5 },
      { n: 'メディア学部', cat: 'info', min: 45.0, max: 47.5 },
      { n: '工学部', cat: 'sci', min: 42.5, max: 45.0 },
      { n: '応用生物学部', cat: 'agri', min: 42.5, max: 45.0 }
    ]
  },
  {
    id: 'teu-kamata',
    u: '東京工科大学',
    c: '蒲田キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.5637,
    lng: 139.7153,
    addr: '東京都大田区西蒲田5-23-22',
    access: 'JR蒲田駅 西口徒歩2分',
    url: 'https://www.teu.ac.jp/',
    f: [
      { n: 'デザイン学部', cat: 'art', min: 45.0, max: 47.5 },
      { n: '医療保健学部', cat: 'nurse', min: 45.0, max: 50.0 }
    ]
  },
  {
    id: 'soka-hachioji',
    u: '創価大学',
    c: '八王子キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6915,
    lng: 139.3270,
    addr: '東京都八王子市丹木町1-236',
    access: 'JR八王子駅 バス20分',
    url: 'https://www.soka.ac.jp/',
    f: [
      { n: '経済学部', cat: 'econ', min: 47.5, max: 50.0 },
      { n: '経営学部', cat: 'econ', min: 47.5, max: 50.0 },
      { n: '法学部', cat: 'law', min: 47.5, max: 52.5 },
      { n: '文学部', cat: 'hum', min: 47.5, max: 50.0 },
      { n: '教育学部', cat: 'edu', min: 47.5, max: 50.0 },
      { n: '理工学部', cat: 'sci', min: 45.0, max: 47.5 },
      { n: '看護学部', cat: 'nurse', min: 47.5, max: 50.0 },
      { n: '国際教養学部', cat: 'intl', min: 52.5, max: 55.0 }
    ]
  },
  {
    id: 'rissho-shinagawa',
    u: '立正大学',
    c: '品川キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6203,
    lng: 139.7239,
    addr: '東京都品川区大崎4-2-16',
    access: 'JR大崎駅 / 五反田駅 徒歩5分',
    url: 'https://www.ris.ac.jp/',
    f: [
      { n: '心理学部', cat: 'edu', min: 47.5, max: 52.5 },
      { n: '法学部', cat: 'law', min: 47.5, max: 50.0 },
      { n: '経営学部', cat: 'econ', min: 47.5, max: 50.0 },
      { n: '経済学部', cat: 'econ', min: 47.5, max: 50.0 },
      { n: '文学部', cat: 'hum', min: 47.5, max: 52.5 },
      { n: '仏教学部', cat: 'hum', min: 42.5, max: 47.5 }
    ]
  },
  {
    id: 'showa-womens-sangenjaya',
    u: '昭和女子大学',
    c: '世田谷キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6431,
    lng: 139.6754,
    addr: '東京都世田谷区太子堂1-7-57',
    access: '東急田園都市線 三軒茶屋駅 徒歩7分',
    url: 'https://www.swu.ac.jp/',
    f: [
      { n: '国際学部', cat: 'intl', min: 50.0, max: 55.0 },
      { n: 'グローバルビジネス学部', cat: 'econ', min: 50.0, max: 55.0 },
      { n: '人間文化学部', cat: 'hum', min: 47.5, max: 52.5 },
      { n: '人間社会学部', cat: 'edu', min: 47.5, max: 52.5 },
      { n: '食健康科学部', cat: 'nurse', min: 47.5, max: 52.5 },
      { n: '環境デザイン学部', cat: 'art', min: 47.5, max: 52.5 }
    ]
  },
  {
    id: 'dhw-ochanomizu',
    u: 'デジタルハリウッド大学',
    c: '駿河台キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6992,
    lng: 139.7667,
    addr: '東京都千代田区神田駿河台4-6 御茶ノ水ソラシティ',
    access: 'JR御茶ノ水駅 徒歩1分',
    url: 'https://www.dhw.ac.jp/',
    f: [
      { n: 'デジタルコミュニケーション学部', cat: 'info', min: 47.5, max: 52.5 }
    ]
  }
);

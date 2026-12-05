window.CAMPUS_DATA = window.CAMPUS_DATA || [];
window.CAMPUS_DATA.push(
  // ==================== 鳥取県 ====================
  {
    id: 'tottori-koyama',
    u: '鳥取大学',
    c: '鳥取キャンパス（湖山）',
    t: '国立',
    p: '鳥取県',
    r: '中国・四国',
    lat: 35.5152,
    lng: 134.1720,
    addr: '鳥取県鳥取市湖山町南4-101',
    access: 'JR山陰本線 鳥取大学前駅 徒歩3分',
    url: 'https://www.tottori-u.ac.jp/',
    f: [
      { n: '地域学部', cat: 'hum', min: 47.5, max: 50.0 },
      { n: '工学部', cat: 'sci', min: 45.0, max: 47.5 },
      { n: '農学部（共同獣医学科）', cat: 'agri', min: 62.5, max: 65.0 },
      { n: '農学部', cat: 'agri', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'tottori-yonago',
    u: '鳥取大学',
    c: '米子キャンパス',
    t: '国立',
    p: '鳥取県',
    r: '中国・四国',
    lat: 35.4292,
    lng: 133.3257,
    addr: '鳥取県米子市西町86',
    access: 'JR米子駅 徒歩15分',
    url: 'https://www.med.tottori-u.ac.jp/',
    f: [
      { n: '医学部医学科', cat: 'med', min: 65.0, max: 65.0 },
      { n: '医学部生命科学科', cat: 'agri', min: 50.0, max: 52.5 },
      { n: '医学部保健学科', cat: 'nurse', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'kankyo-tottori',
    u: '公立鳥取環境大学',
    c: '若葉台キャンパス',
    t: '公立',
    p: '鳥取県',
    r: '中国・四国',
    lat: 35.4486,
    lng: 134.2547,
    addr: '鳥取県鳥取市若葉台北1-1-1',
    access: 'JR津ノ井駅 徒歩20分 / 鳥取駅 バス20分',
    url: 'https://www.kankyo-u.ac.jp/',
    f: [
      { n: '環境学部', cat: 'sci', min: 45.0, max: 47.5 },
      { n: '経営学部', cat: 'econ', min: 45.0, max: 47.5 }
    ]
  },

  // ==================== 島根県 ====================
  {
    id: 'shimane-matsue',
    u: '島根大学',
    c: '松江キャンパス',
    t: '国立',
    p: '島根県',
    r: '中国・四国',
    lat: 35.4870,
    lng: 133.0681,
    addr: '島根県松江市西川津町1060',
    access: 'JR松江駅 バス15分（島根大学前）',
    url: 'https://www.shimane-u.ac.jp/',
    f: [
      { n: '法文学部', cat: 'law', min: 47.5, max: 50.0 },
      { n: '教育学部', cat: 'edu', min: 47.5, max: 50.0 },
      { n: '人間科学部', cat: 'edu', min: 47.5, max: 50.0 },
      { n: '総合理工学部', cat: 'sci', min: 45.0, max: 47.5 },
      { n: '材料エネルギー学部', cat: 'sci', min: 45.0, max: 47.5 },
      { n: '生物資源科学部', cat: 'agri', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'shimane-izumo',
    u: '島根大学',
    c: '出雲キャンパス',
    t: '国立',
    p: '島根県',
    r: '中国・四国',
    lat: 35.3490,
    lng: 132.7525,
    addr: '島根県出雲市塩冶町89-1',
    access: 'JR出雲市駅 バス10分（島大病院）',
    url: 'https://www.med.shimane-u.ac.jp/',
    f: [
      { n: '医学部医学科', cat: 'med', min: 65.0, max: 65.0 },
      { n: '医学部看護学科', cat: 'nurse', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'u-shimane-hamada',
    u: '島根県立大学',
    c: '浜田キャンパス',
    t: '公立',
    p: '島根県',
    r: '中国・四国',
    lat: 34.8962,
    lng: 132.1003,
    addr: '島根県浜田市野原町2433-2',
    access: 'JR浜田駅 バス7分',
    url: 'https://www.u-shimane.ac.jp/',
    f: [
      { n: '国際関係学部', cat: 'intl', min: 45.0, max: 47.5 },
      { n: '地域政策学部', cat: 'law', min: 45.0, max: 47.5 }
    ]
  },

  // ==================== 岡山県 ====================
  {
    id: 'okayama-tsushima',
    u: '岡山大学',
    c: '津島キャンパス',
    t: '国立',
    p: '岡山県',
    r: '中国・四国',
    lat: 34.6873,
    lng: 133.9221,
    addr: '岡山県岡山市北区津島中1-1-1',
    access: 'JR岡山駅 バス15分（岡大西門） / JR法界院駅 徒歩10分',
    url: 'https://www.okayama-u.ac.jp/',
    f: [
      { n: '文学部', cat: 'hum', min: 57.5, max: 57.5 },
      { n: '教育学部', cat: 'edu', min: 52.5, max: 55.0 },
      { n: '法学部', cat: 'law', min: 57.5, max: 57.5 },
      { n: '経済学部', cat: 'econ', min: 55.0, max: 57.5 },
      { n: '理学部', cat: 'sci', min: 52.5, max: 55.0 },
      { n: '工学部', cat: 'sci', min: 52.5, max: 55.0 },
      { n: '薬学部', cat: 'med', min: 57.5, max: 60.0 },
      { n: '農学部', cat: 'agri', min: 55.0, max: 55.0 },
      { n: 'グローバル・ディスカバリー・プログラム', cat: 'intl', min: 55.0, max: 57.5 }
    ]
  },
  {
    id: 'okayama-shikata',
    u: '岡山大学',
    c: '鹿田キャンパス',
    t: '国立',
    p: '岡山県',
    r: '中国・四国',
    lat: 34.6512,
    lng: 133.9197,
    addr: '岡山県岡山市北区鹿田町2-5-1',
    access: 'JR岡山駅 バス10分（大学病院入口）',
    url: 'https://www.okayama-u.ac.jp/',
    f: [
      { n: '医学部医学科', cat: 'med', min: 67.5, max: 67.5 },
      { n: '医学部保健学科', cat: 'nurse', min: 52.5, max: 55.0 },
      { n: '歯学部', cat: 'med', min: 55.0, max: 57.5 }
    ]
  },
  {
    id: 'oka-pu-soja',
    u: '岡山県立大学',
    c: '総社キャンパス',
    t: '公立',
    p: '岡山県',
    r: '中国・四国',
    lat: 34.6929,
    lng: 133.7819,
    addr: '岡山県総社市窪木111',
    access: 'JR桃太郎線 服部駅 徒歩5分',
    url: 'https://www.oka-pu.ac.jp/',
    f: [
      { n: '保健福祉学部', cat: 'nurse', min: 50.0, max: 52.5 },
      { n: '情報工学部', cat: 'info', min: 47.5, max: 50.0 },
      { n: 'デザイン学部', cat: 'art', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'ous-okayama',
    u: '岡山理科大学',
    c: '岡山キャンパス',
    t: '私立',
    p: '岡山県',
    r: '中国・四国',
    lat: 34.6969,
    lng: 133.9277,
    addr: '岡山県岡山市北区理大町1-1',
    access: 'JR岡山駅 バス20分',
    url: 'https://www.ous.ac.jp/',
    f: [
      { n: '理学部', cat: 'sci', min: 40.0, max: 45.0 },
      { n: '工学部', cat: 'sci', min: 40.0, max: 42.5 },
      { n: '情報理工学部', cat: 'info', min: 40.0, max: 45.0 },
      { n: '生命科学部', cat: 'agri', min: 40.0, max: 42.5 },
      { n: '生物地球学部', cat: 'sci', min: 40.0, max: 42.5 },
      { n: '教育学部', cat: 'edu', min: 40.0, max: 45.0 },
      { n: '経営学部', cat: 'econ', min: 40.0, max: 42.5 }
    ]
  },
  {
    id: 'kawasaki-m-kurashiki',
    u: '川崎医科大学',
    c: '倉敷キャンパス',
    t: '私立',
    p: '岡山県',
    r: '中国・四国',
    lat: 34.6226,
    lng: 133.8169,
    addr: '岡山県倉敷市松島577',
    access: 'JR山陽本線 中庄駅 徒歩15分',
    url: 'https://m.kawasaki-m.ac.jp/',
    f: [
      { n: '医学部', cat: 'med', min: 62.5, max: 62.5 }
    ]
  },

  // ==================== 広島県 ====================
  {
    id: 'hiroshima-higashihiroshima',
    u: '広島大学',
    c: '東広島キャンパス',
    t: '国立',
    p: '広島県',
    r: '中国・四国',
    lat: 34.4024,
    lng: 132.7125,
    addr: '広島県東広島市鏡山1-3-2',
    access: 'JR山陽本線 西条駅 バス15分（広大中央口）',
    url: 'https://www.hiroshima-u.ac.jp/',
    f: [
      { n: '総合科学部', cat: 'hum', min: 55.0, max: 57.5 },
      { n: '文学部', cat: 'hum', min: 57.5, max: 60.0 },
      { n: '教育学部', cat: 'edu', min: 52.5, max: 57.5 },
      { n: '法学部', cat: 'law', min: 57.5, max: 57.5 },
      { n: '経済学部', cat: 'econ', min: 55.0, max: 57.5 },
      { n: '理学部', cat: 'sci', min: 55.0, max: 57.5 },
      { n: '工学部', cat: 'sci', min: 52.5, max: 57.5 },
      { n: '生物生産学部', cat: 'agri', min: 55.0, max: 55.0 },
      { n: '情報科学部', cat: 'info', min: 57.5, max: 57.5 }
    ]
  },
  {
    id: 'hiroshima-kasumi',
    u: '広島大学',
    c: '霞キャンパス',
    t: '国立',
    p: '広島県',
    r: '中国・四国',
    lat: 34.3797,
    lng: 132.4789,
    addr: '広島県広島市南区霞1-2-3',
    access: 'JR広島駅 バス15分（大学病院前）',
    url: 'https://www.hiroshima-u.ac.jp/',
    f: [
      { n: '医学部医学科', cat: 'med', min: 67.5, max: 67.5 },
      { n: '医学部保健学科', cat: 'nurse', min: 52.5, max: 55.0 },
      { n: '歯学部', cat: 'med', min: 55.0, max: 57.5 },
      { n: '薬学部', cat: 'med', min: 60.0, max: 60.0 }
    ]
  },
  {
    id: 'hiroshima-cu-asaminami',
    u: '広島市立大学',
    c: '大塚東キャンパス',
    t: '公立',
    p: '広島県',
    r: '中国・四国',
    lat: 34.4395,
    lng: 132.4150,
    addr: '広島県広島市安佐南区大塚東3-4-1',
    access: 'アストラムライン 大塚駅 バス7分',
    url: 'https://www.hiroshima-cu.ac.jp/',
    f: [
      { n: '国際学部', cat: 'intl', min: 52.5, max: 55.0 },
      { n: '情報科学部', cat: 'info', min: 50.0, max: 52.5 },
      { n: '芸術学部', cat: 'art', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'shudo-asaminami',
    u: '広島修道大学',
    c: '沼田キャンパス',
    t: '私立',
    p: '広島県',
    r: '中国・四国',
    lat: 34.4390,
    lng: 132.4193,
    addr: '広島県広島市安佐南区大塚東1-1-1',
    access: 'アストラムライン 大塚駅 徒歩12分',
    url: 'https://www.shudo-u.ac.jp/',
    f: [
      { n: '商学部', cat: 'econ', min: 45.0, max: 47.5 },
      { n: '人文学部', cat: 'hum', min: 45.0, max: 47.5 },
      { n: '法学部', cat: 'law', min: 45.0, max: 47.5 },
      { n: '経済科学部', cat: 'econ', min: 45.0, max: 47.5 },
      { n: '人間環境学部', cat: 'hum', min: 45.0, max: 47.5 },
      { n: '健康科学部', cat: 'edu', min: 45.0, max: 50.0 },
      { n: '国際コミュニティ学部', cat: 'intl', min: 45.0, max: 47.5 }
    ]
  },
  {
    id: 'kindai-hiroshima',
    u: '近畿大学',
    c: '広島キャンパス（工学部）',
    t: '私立',
    p: '広島県',
    r: '中国・四国',
    lat: 34.4384,
    lng: 132.7850,
    addr: '広島県東広島市高屋うめの辺1',
    access: 'JR山陽本線 西高屋駅 バス5分',
    url: 'https://www.hiro.kindai.ac.jp/',
    f: [
      { n: '工学部（情報・ロボティクス・建築・機械等）', cat: 'sci', min: 45.0, max: 47.5 }
    ]
  },

  // ==================== 山口県 ====================
  {
    id: 'yamaguchi-yoshida',
    u: '山口大学',
    c: '吉田キャンパス',
    t: '国立',
    p: '山口県',
    r: '中国・四国',
    lat: 34.1489,
    lng: 131.4682,
    addr: '山口県山口市吉田1677-1',
    access: 'JR山口線 湯田温泉駅 徒歩20分',
    url: 'https://www.yamaguchi-u.ac.jp/',
    f: [
      { n: '人文学部', cat: 'hum', min: 50.0, max: 52.5 },
      { n: '教育学部', cat: 'edu', min: 47.5, max: 50.0 },
      { n: '経済学部', cat: 'econ', min: 50.0, max: 50.0 },
      { n: '理学部', cat: 'sci', min: 47.5, max: 50.0 },
      { n: '農学部', cat: 'agri', min: 50.0, max: 52.5 },
      { n: '共同獣医学部', cat: 'agri', min: 62.5, max: 62.5 },
      { n: '国際総合科学部', cat: 'intl', min: 50.0, max: 52.5 }
    ]
  },
  {
    id: 'yamaguchi-kogushi',
    u: '山口大学',
    c: '小串キャンパス（医学部）',
    t: '国立',
    p: '山口県',
    r: '中国・四国',
    lat: 33.9565,
    lng: 131.2463,
    addr: '山口県宇部市南小串1-1-1',
    access: 'JR宇部線 宇部新川駅 徒歩10分',
    url: 'https://www.med.yamaguchi-u.ac.jp/',
    f: [
      { n: '医学部医学科', cat: 'med', min: 65.0, max: 65.0 },
      { n: '医学部保健学科', cat: 'nurse', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'yamaguchi-tokiwa',
    u: '山口大学',
    c: '常盤キャンパス（工学部）',
    t: '国立',
    p: '山口県',
    r: '中国・四国',
    lat: 33.9564,
    lng: 131.2722,
    addr: '山口県宇部市常盤台2-16-1',
    access: 'JR宇部新川駅 バス15分（工学部前）',
    url: 'https://www.eng.yamaguchi-u.ac.jp/',
    f: [
      { n: '工学部', cat: 'sci', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'shimonoseki-cu-main',
    u: '下関市立大学',
    c: '大学町キャンパス',
    t: '公立',
    p: '山口県',
    r: '中国・四国',
    lat: 33.9873,
    lng: 130.9254,
    addr: '山口県下関市大学町2-1-1',
    access: 'JR幡生駅 徒歩20分 / バス7分',
    url: 'https://www.shimonoseki-cu.ac.jp/',
    f: [
      { n: '経済学部', cat: 'econ', min: 47.5, max: 50.0 },
      { n: 'データサイエンス学部', cat: 'info', min: 47.5, max: 50.0 },
      { n: '看護学部', cat: 'nurse', min: 47.5, max: 50.0 }
    ]
  },

  // ==================== 徳島県 ====================
  {
    id: 'tokushima-josanjima',
    u: '徳島大学',
    c: '常三島キャンパス',
    t: '国立',
    p: '徳島県',
    r: '中国・四国',
    lat: 34.0785,
    lng: 134.5612,
    addr: '徳島県徳島市南常三島町2-1',
    access: 'JR徳島駅 徒歩20分 / バス10分',
    url: 'https://www.tokushima-u.ac.jp/',
    f: [
      { n: '総合科学部', cat: 'hum', min: 50.0, max: 52.5 },
      { n: '理工学部', cat: 'sci', min: 47.5, max: 50.0 },
      { n: '生物資源産業学部', cat: 'agri', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'tokushima-kuramoto',
    u: '徳島大学',
    c: '蔵本キャンパス',
    t: '国立',
    p: '徳島県',
    r: '中国・四国',
    lat: 34.0755,
    lng: 134.5180,
    addr: '徳島県徳島市蔵本町3-18-15',
    access: 'JR徳島線 蔵本駅 徒歩5分',
    url: 'https://www.tokushima-u.ac.jp/',
    f: [
      { n: '医学部医学科', cat: 'med', min: 65.0, max: 67.5 },
      { n: '医学部医科栄養・保健学科', cat: 'nurse', min: 50.0, max: 52.5 },
      { n: '歯学部', cat: 'med', min: 52.5, max: 55.0 },
      { n: '薬学部', cat: 'med', min: 57.5, max: 60.0 }
    ]
  },
  {
    id: 'naruto-edu-main',
    u: '鳴門教育大学',
    c: '高島キャンパス',
    t: '国立',
    p: '徳島県',
    r: '中国・四国',
    lat: 34.1950,
    lng: 134.6149,
    addr: '徳島県鳴門市鳴門町高島字中島748',
    access: 'JR鳴門駅 バス15分',
    url: 'https://www.naruto-u.ac.jp/',
    f: [
      { n: '学校教育学部', cat: 'edu', min: 45.0, max: 47.5 }
    ]
  },

  // ==================== 香川県 ====================
  {
    id: 'kagawa-saiwai',
    u: '香川大学',
    c: '幸町キャンパス',
    t: '国立',
    p: '香川県',
    r: '中国・四国',
    lat: 34.3422,
    lng: 134.0369,
    addr: '香川県高松市幸町1-1',
    access: 'JR高松駅 徒歩20分 / 昭和町駅 徒歩5分',
    url: 'https://www.kagawa-u.ac.jp/',
    f: [
      { n: '教育学部', cat: 'edu', min: 47.5, max: 50.0 },
      { n: '法学部', cat: 'law', min: 50.0, max: 52.5 },
      { n: '経済学部', cat: 'econ', min: 50.0, max: 52.5 }
    ]
  },
  {
    id: 'kagawa-hayashi',
    u: '香川大学',
    c: '林町キャンパス（創造工学部）',
    t: '国立',
    p: '香川県',
    r: '中国・四国',
    lat: 34.2943,
    lng: 134.0637,
    addr: '香川県高松市林町2217-20',
    access: '琴電長尾線 林道駅 徒歩25分 / 高松駅 バス30分',
    url: 'https://www.kagawa-u.ac.jp/',
    f: [
      { n: '創造工学部', cat: 'sci', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'kagawa-miki',
    u: '香川大学',
    c: '三木町キャンパス（医・農）',
    t: '国立',
    p: '香川県',
    r: '中国・四国',
    lat: 34.2699,
    lng: 134.1292,
    addr: '香川県木田郡三木町池戸1750-1',
    access: '琴電長尾線 高田駅 バス10分',
    url: 'https://www.kagawa-u.ac.jp/',
    f: [
      { n: '医学部医学科', cat: 'med', min: 65.0, max: 65.0 },
      { n: '医学部看護・臨床心理学科', cat: 'nurse', min: 50.0, max: 52.5 },
      { n: '農学部', cat: 'agri', min: 47.5, max: 50.0 }
    ]
  },

  // ==================== 愛媛県 ====================
  {
    id: 'ehime-johoku',
    u: '愛媛大学',
    c: '城北キャンパス',
    t: '国立',
    p: '愛媛県',
    r: '中国・四国',
    lat: 33.8505,
    lng: 132.7720,
    addr: '愛媛県松山市文京町3',
    access: '伊予鉄道市内電車 赤十字病院前 徒歩2分',
    url: 'https://www.ehime-u.ac.jp/',
    f: [
      { n: '法文学部', cat: 'law', min: 50.0, max: 52.5 },
      { n: '教育学部', cat: 'edu', min: 47.5, max: 50.0 },
      { n: '社会共創学部', cat: 'intl', min: 47.5, max: 50.0 },
      { n: '理学部', cat: 'sci', min: 47.5, max: 50.0 },
      { n: '工学部', cat: 'sci', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'ehime-shigenobu',
    u: '愛媛大学',
    c: '重信キャンパス（医学部）',
    t: '国立',
    p: '愛媛県',
    r: '中国・四国',
    lat: 33.8020,
    lng: 132.8794,
    addr: '愛媛県東温市志津川454',
    access: '伊予鉄道横河原線 愛大医学部南口駅 徒歩5分',
    url: 'https://www.m.ehime-u.ac.jp/',
    f: [
      { n: '医学部医学科', cat: 'med', min: 65.0, max: 65.0 },
      { n: '医学部看護学科', cat: 'nurse', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'ehime-tarumi',
    u: '愛媛大学',
    c: '樽味キャンパス（農学部）',
    t: '国立',
    p: '愛媛県',
    r: '中国・四国',
    lat: 33.8388,
    lng: 132.7915,
    addr: '愛媛県松山市樽味3-5-7',
    access: '松山市駅 バス15分（愛大農学部前）',
    url: 'https://www.agr.ehime-u.ac.jp/',
    f: [
      { n: '農学部', cat: 'agri', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'matsuyama-bunkyo',
    u: '松山大学',
    c: '文京キャンパス',
    t: '私立',
    p: '愛媛県',
    r: '中国・四国',
    lat: 33.8501,
    lng: 132.7679,
    addr: '愛媛県松山市文京町4-2',
    access: '伊予鉄道 清水町駅 徒歩3分',
    url: 'https://www.matsuyama-u.ac.jp/',
    f: [
      { n: '経済学部', cat: 'econ', min: 42.5, max: 47.5 },
      { n: '経営学部', cat: 'econ', min: 42.5, max: 47.5 },
      { n: '人文学部', cat: 'hum', min: 42.5, max: 47.5 },
      { n: '法学部', cat: 'law', min: 42.5, max: 47.5 },
      { n: '薬学部', cat: 'med', min: 45.0, max: 47.5 },
      { n: '情報学部', cat: 'info', min: 45.0, max: 47.5 }
    ]
  },
  {
    id: 'ous-imabari',
    u: '岡山理科大学',
    c: '今治キャンパス（獣医学部）',
    t: '私立',
    p: '愛媛県',
    r: '中国・四国',
    lat: 34.0419,
    lng: 132.9774,
    addr: '愛媛県今治市いこいの丘1-3',
    access: 'JR今治駅 バス15分',
    url: 'https://www.vet.ous.ac.jp/',
    f: [
      { n: '獣医学部（獣医学科）', cat: 'agri', min: 57.5, max: 60.0 },
      { n: '獣医学部（獣医保健看護学科）', cat: 'agri', min: 42.5, max: 45.0 }
    ]
  },

  // ==================== 高知県 ====================
  {
    id: 'kochi-asakura',
    u: '高知大学',
    c: '朝倉キャンパス',
    t: '国立',
    p: '高知県',
    r: '中国・四国',
    lat: 33.5494,
    lng: 133.4878,
    addr: '高知県高知市曙町2-5-1',
    access: 'JR土讃線 朝倉駅 徒歩3分 / とさでん朝倉駅前',
    url: 'https://www.kochi-u.ac.jp/',
    f: [
      { n: '人文社会科学部', cat: 'hum', min: 47.5, max: 50.0 },
      { n: '教育学部', cat: 'edu', min: 47.5, max: 50.0 },
      { n: '理工学部', cat: 'sci', min: 45.0, max: 47.5 },
      { n: '地域協働学部', cat: 'intl', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'kochi-oko',
    u: '高知大学',
    c: '岡豊キャンパス（医学部）',
    t: '国立',
    p: '高知県',
    r: '中国・四国',
    lat: 33.5973,
    lng: 133.6104,
    addr: '高知県南国市岡豊町小蓮',
    access: 'JR高知駅 バス30分（医大病院）',
    url: 'https://www.kochi-u.ac.jp/',
    f: [
      { n: '医学部医学科', cat: 'med', min: 65.0, max: 65.0 },
      { n: '医学部看護学科', cat: 'nurse', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'kochi-monobe',
    u: '高知大学',
    c: '物部キャンパス（農林海洋科学部）',
    t: '国立',
    p: '高知県',
    r: '中国・四国',
    lat: 33.5535,
    lng: 133.6776,
    addr: '高知県南国市物部乙200',
    access: '高知龍馬空港 徒歩15分',
    url: 'https://www.kochi-u.ac.jp/',
    f: [
      { n: '農林海洋科学部', cat: 'agri', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'kochi-tech-kami',
    u: '高知工科大学',
    c: '香美キャンパス',
    t: '公立',
    p: '高知県',
    r: '中国・四国',
    lat: 33.6206,
    lng: 133.7196,
    addr: '高知県香美市土佐山田町宮ノ口185',
    access: 'JR土佐山田駅 バス10分',
    url: 'https://www.kochi-tech.ac.jp/',
    f: [
      { n: 'システム工学群', cat: 'sci', min: 47.5, max: 50.0 },
      { n: '理工学群', cat: 'sci', min: 47.5, max: 50.0 },
      { n: '情報学群', cat: 'info', min: 47.5, max: 50.0 },
      { n: 'データ＆イノベーション学群', cat: 'info', min: 47.5, max: 50.0 }
    ]
  }
);

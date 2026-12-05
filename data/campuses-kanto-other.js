window.CAMPUS_DATA = window.CAMPUS_DATA || [];
window.CAMPUS_DATA.push(
  // ==================== 茨城県 ====================
  {
    id: 'tsukuba-main',
    u: '筑波大学',
    c: '筑波キャンパス',
    t: '国立',
    p: '茨城県',
    r: '関東',
    lat: 36.1103,
    lng: 140.1003,
    addr: '茨城県つくば市天王台1-1-1',
    access: 'つくばエクスプレス つくば駅 バス10分',
    url: 'https://www.tsukuba.ac.jp/',
    f: [
      { n: '人文・文化学群', cat: 'hum', min: 60.0, max: 62.5 },
      { n: '社会・国際学群', cat: 'intl', min: 60.0, max: 62.5 },
      { n: '人間学群（教育・心理・障害科学）', cat: 'edu', min: 57.5, max: 62.5 },
      { n: '生命環境学群', cat: 'agri', min: 57.5, max: 60.0 },
      { n: '理工学群', cat: 'sci', min: 57.5, max: 60.0 },
      { n: '情報学群', cat: 'info', min: 57.5, max: 62.5 },
      { n: '医学群（医学類）', cat: 'med', min: 67.5, max: 67.5 },
      { n: '医学群（看護・医療科学類）', cat: 'nurse', min: 52.5, max: 57.5 },
      { n: '体育専門学群', cat: 'art', min: 55.0, max: 57.5 },
      { n: '芸術専門学群', cat: 'art', min: 55.0, max: 57.5 }
    ]
  },
  {
    id: 'ibaraki-mito',
    u: '茨城大学',
    c: '水戸キャンパス',
    t: '国立',
    p: '茨城県',
    r: '関東',
    lat: 36.4018,
    lng: 140.4426,
    addr: '茨城県水戸市文京2-1-1',
    access: 'JR水戸駅 バス25分（茨大前）',
    url: 'https://www.ibaraki.ac.jp/',
    f: [
      { n: '人文社会科学部', cat: 'hum', min: 50.0, max: 52.5 },
      { n: '教育学部', cat: 'edu', min: 47.5, max: 52.5 },
      { n: '理学部', cat: 'sci', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'ibaraki-hitachi',
    u: '茨城大学',
    c: '日立キャンパス',
    t: '国立',
    p: '茨城県',
    r: '関東',
    lat: 36.5718,
    lng: 140.6424,
    addr: '茨城県日立市中成沢町4-12-1',
    access: 'JR常陸多賀駅 バス10分',
    url: 'https://www.ibaraki.ac.jp/',
    f: [
      { n: '工学部', cat: 'sci', min: 45.0, max: 47.5, note: '2〜4年次' }
    ]
  },
  {
    id: 'ibaraki-ami',
    u: '茨城大学',
    c: '阿見キャンパス',
    t: '国立',
    p: '茨城県',
    r: '関東',
    lat: 36.0365,
    lng: 140.2130,
    addr: '茨城県稲敷郡阿見町中央3-21-1',
    access: 'JR土浦駅 バス20分（茨大前）',
    url: 'https://www.ibaraki.ac.jp/',
    f: [
      { n: '農学部', cat: 'agri', min: 47.5, max: 50.0, note: '2〜4年次' }
    ]
  },
  {
    id: 'rku-ryugasaki',
    u: '流通経済大学',
    c: '龍ケ崎キャンパス',
    t: '私立',
    p: '茨城県',
    r: '関東',
    lat: 35.9158,
    lng: 140.1945,
    addr: '茨城県龍ケ崎市120',
    access: '関東鉄道 竜ヶ崎駅 バス5分',
    url: 'https://www.rku.ac.jp/',
    f: [
      { n: '経済学部', cat: 'econ', min: 37.5, max: 40.0 },
      { n: 'スポーツ健康科学部', cat: 'art', min: 37.5, max: 42.5 }
    ]
  },

  // ==================== 栃木県 ====================
  {
    id: 'utsunomiya-mine',
    u: '宇都宮大学',
    c: '峰キャンパス',
    t: '国立',
    p: '栃木県',
    r: '関東',
    lat: 36.5488,
    lng: 139.9142,
    addr: '栃木県宇都宮市峰町350',
    access: '宇都宮ライトレール 峰停留場 徒歩7分',
    url: 'https://www.utsunomiya-u.ac.jp/',
    f: [
      { n: '地域デザイン科学部', cat: 'sci', min: 47.5, max: 52.5 },
      { n: '国際学部', cat: 'intl', min: 50.0, max: 52.5 },
      { n: '共同教育学部', cat: 'edu', min: 47.5, max: 50.0 },
      { n: '農学部', cat: 'agri', min: 47.5, max: 50.0 },
      { n: 'データサイエンス経営学部', cat: 'info', min: 50.0, max: 52.5 }
    ]
  },
  {
    id: 'utsunomiya-yoto',
    u: '宇都宮大学',
    c: '陽東キャンパス',
    t: '国立',
    p: '栃木県',
    r: '関東',
    lat: 36.5504,
    lng: 139.9302,
    addr: '栃木県宇都宮市陽東7-1-2',
    access: '宇都宮ライトレール 宇都宮大学陽東キャンパス 徒歩1分',
    url: 'https://www.utsunomiya-u.ac.jp/',
    f: [
      { n: '工学部', cat: 'sci', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'dokkyomed-mibu',
    u: '獨協医科大学',
    c: '壬生キャンパス',
    t: '私立',
    p: '栃木県',
    r: '関東',
    lat: 36.4730,
    lng: 139.8260,
    addr: '栃木県下都賀郡壬生町北小林880',
    access: '東武宇都宮線 おもちゃのまち駅 徒歩15分',
    url: 'https://www.dokkyomed.ac.jp/',
    f: [
      { n: '医学部', cat: 'med', min: 65.0, max: 65.0 },
      { n: '看護学部', cat: 'nurse', min: 45.0, max: 47.5 }
    ]
  },
  {
    id: 'iuhw-otawara',
    u: '国際医療福祉大学',
    c: '大田原キャンパス',
    t: '私立',
    p: '栃木県',
    r: '関東',
    lat: 36.8742,
    lng: 140.0445,
    addr: '栃木県大田原市北金丸2600-1',
    access: 'JR那須塩原駅 バス20分',
    url: 'https://www.iuhw.ac.jp/',
    f: [
      { n: '保健医療学部', cat: 'nurse', min: 42.5, max: 47.5 },
      { n: '薬学部', cat: 'med', min: 45.0, max: 47.5 },
      { n: '医療福祉学部', cat: 'edu', min: 40.0, max: 45.0 }
    ]
  },
  {
    id: 'hakuoh-oyama',
    u: '白鷗大学',
    c: '大行寺・本キャンパス',
    t: '私立',
    p: '栃木県',
    r: '関東',
    lat: 36.3143,
    lng: 139.8058,
    addr: '栃木県小山市駅東通り2-2-2',
    access: 'JR小山駅 東口徒歩1分',
    url: 'https://hakuoh.jp/',
    f: [
      { n: '経営学部', cat: 'econ', min: 42.5, max: 45.0 },
      { n: '法学部', cat: 'law', min: 42.5, max: 45.0 },
      { n: '教育学部', cat: 'edu', min: 42.5, max: 47.5 }
    ]
  },

  // ==================== 群馬県 ====================
  {
    id: 'gunma-aramaki',
    u: '群馬大学',
    c: '荒牧キャンパス',
    t: '国立',
    p: '群馬県',
    r: '関東',
    lat: 36.4316,
    lng: 139.0443,
    addr: '群馬県前橋市荒牧町4-2',
    access: 'JR前橋駅 バス25分（群馬大学荒牧）',
    url: 'https://www.gunma-u.ac.jp/',
    f: [
      { n: '共同教育学部', cat: 'edu', min: 47.5, max: 50.0 },
      { n: '情報学部', cat: 'info', min: 50.0, max: 52.5 }
    ]
  },
  {
    id: 'gunma-showa',
    u: '群馬大学',
    c: '昭和キャンパス',
    t: '国立',
    p: '群馬県',
    r: '関東',
    lat: 36.4057,
    lng: 139.0642,
    addr: '群馬県前橋市昭和町3-39-22',
    access: 'JR前橋駅 バス15分（群大病院）',
    url: 'https://www.gunma-u.ac.jp/',
    f: [
      { n: '医学部医学科', cat: 'med', min: 65.0, max: 65.0 },
      { n: '医学部保健学科', cat: 'nurse', min: 47.5, max: 52.5 }
    ]
  },
  {
    id: 'gunma-kiryu',
    u: '群馬大学',
    c: '桐生キャンパス',
    t: '国立',
    p: '群馬県',
    r: '関東',
    lat: 36.4227,
    lng: 139.3490,
    addr: '群馬県桐生市天神町1-5-1',
    access: 'JR桐生駅 バス7分',
    url: 'https://www.gunma-u.ac.jp/',
    f: [
      { n: '理工学部', cat: 'sci', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'tcue-takasaki',
    u: '高崎経済大学',
    c: '上並榎キャンパス',
    t: '公立',
    p: '群馬県',
    r: '関東',
    lat: 36.3422,
    lng: 138.9839,
    addr: '群馬県高崎市上並榎町1300',
    access: 'JR高崎駅 バス15分（経済大学前）',
    url: 'https://www.tcue.ac.jp/',
    f: [
      { n: '経済学部', cat: 'econ', min: 52.5, max: 55.0 },
      { n: '地域政策学部', cat: 'intl', min: 52.5, max: 55.0 }
    ]
  },

  // ==================== 埼玉県 ====================
  {
    id: 'saitama-okubo',
    u: '埼玉大学',
    c: '大久保キャンパス',
    t: '国立',
    p: '埼玉県',
    r: '関東',
    lat: 35.8624,
    lng: 139.6075,
    addr: '埼玉県さいたま市桜区下大久保255',
    access: 'JR北浦和駅 / 南与野駅 バス15分',
    url: 'https://www.saitama-u.ac.jp/',
    f: [
      { n: '教養学部', cat: 'hum', min: 52.5, max: 55.0 },
      { n: '経済学部', cat: 'econ', min: 52.5, max: 55.0 },
      { n: '教育学部', cat: 'edu', min: 50.0, max: 55.0 },
      { n: '理学部', cat: 'sci', min: 50.0, max: 52.5 },
      { n: '工学部', cat: 'sci', min: 50.0, max: 52.5 }
    ]
  },
  {
    id: 'spu-koshigaya',
    u: '埼玉県立大学',
    c: '越谷キャンパス',
    t: '公立',
    p: '埼玉県',
    r: '関東',
    lat: 35.9325,
    lng: 139.7731,
    addr: '埼玉県越谷市三野宮820',
    access: '東武スカイツリーライン せんげん台駅 バス5分',
    url: 'https://www.spu.ac.jp/',
    f: [
      { n: '保健医療福祉学部（看護・理学療法・作業療法等）', cat: 'nurse', min: 50.0, max: 52.5 }
    ]
  },
  {
    id: 'waseda-tokorozawa',
    u: '早稲田大学',
    c: '所沢キャンパス',
    t: '私立',
    p: '埼玉県',
    r: '関東',
    lat: 35.7878,
    lng: 139.3991,
    addr: '埼玉県所沢市三ケ島2-579-15',
    access: '西武池袋線 小手指駅 バス15分',
    url: 'https://www.waseda.jp/',
    f: [
      { n: '人間科学部', cat: 'edu', min: 62.5, max: 65.0 },
      { n: 'スポーツ科学部', cat: 'art', min: 62.5, max: 65.0 }
    ]
  },
  {
    id: 'rikkyo-niiza',
    u: '立教大学',
    c: '新座キャンパス',
    t: '私立',
    p: '埼玉県',
    r: '関東',
    lat: 35.8154,
    lng: 139.5668,
    addr: '埼玉県新座市北野1-2-26',
    access: '東武東上線 志木駅 徒歩15分 / JR新座駅 バス10分',
    url: 'https://www.rikkyo.ac.jp/',
    f: [
      { n: '観光学部', cat: 'intl', min: 57.5, max: 60.0 },
      { n: 'コミュニティ福祉学部', cat: 'edu', min: 55.0, max: 57.5 },
      { n: '現代心理学部', cat: 'edu', min: 60.0, max: 62.5 },
      { n: 'スポーツウエルネス学部', cat: 'art', min: 55.0, max: 57.5 }
    ]
  },
  {
    id: 'dokkyo-soka',
    u: '獨協大学',
    c: '草加キャンパス',
    t: '私立',
    p: '埼玉県',
    r: '関東',
    lat: 35.8442,
    lng: 139.8003,
    addr: '埼玉県草加市学園町1-1',
    access: '東武スカイツリーライン 獨協大学前駅 徒歩5分',
    url: 'https://www.dokkyo.ac.jp/',
    f: [
      { n: '外国語学部', cat: 'hum', min: 47.5, max: 55.0 },
      { n: '国際教養学部', cat: 'intl', min: 50.0, max: 52.5 },
      { n: '経済学部', cat: 'econ', min: 47.5, max: 50.0 },
      { n: '法学部', cat: 'law', min: 47.5, max: 52.5 }
    ]
  },
  {
    id: 'toyo-kawagoe',
    u: '東洋大学',
    c: '川越キャンパス',
    t: '私立',
    p: '埼玉県',
    r: '関東',
    lat: 35.9312,
    lng: 139.4426,
    addr: '埼玉県川越市鯨井2100',
    access: '東武東上線 鶴ヶ島駅 徒歩10分',
    url: 'https://www.toyo.ac.jp/',
    f: [
      { n: '理工学部', cat: 'sci', min: 45.0, max: 50.0 },
      { n: '総合情報学部', cat: 'info', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'toyo-asaka',
    u: '東洋大学',
    c: '朝霞キャンパス',
    t: '私立',
    p: '埼玉県',
    r: '関東',
    lat: 35.8168,
    lng: 139.5880,
    addr: '埼玉県朝霞市岡48-1',
    access: '東武東上線 朝霞台駅・JR北朝霞駅 徒歩10分',
    url: 'https://www.toyo.ac.jp/',
    f: [
      { n: '生命科学部', cat: 'agri', min: 47.5, max: 50.0 },
      { n: '食環境科学部', cat: 'agri', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'shibaura-omiya',
    u: '芝浦工業大学',
    c: '大宮キャンパス',
    t: '私立',
    p: '埼玉県',
    r: '関東',
    lat: 35.9519,
    lng: 139.6540,
    addr: '埼玉県さいたま市見沼区深作307',
    access: 'JR東大宮駅 バス5分',
    url: 'https://www.shibaura-it.ac.jp/',
    f: [
      { n: 'システム理工学部', cat: 'sci', min: 50.0, max: 55.0 },
      { n: '工学部・デザイン工学部（1〜2年次）', cat: 'sci', min: 52.5, max: 57.5, note: '1〜2年次' }
    ]
  },
  {
    id: 'bunkyo-koshigaya',
    u: '文教大学',
    c: '越谷キャンパス',
    t: '私立',
    p: '埼玉県',
    r: '関東',
    lat: 35.9082,
    lng: 139.7765,
    addr: '埼玉県越谷市南荻島3337',
    access: '東武スカイツリーライン 北越谷駅 徒歩10分',
    url: 'https://www.bunkyo.ac.jp/',
    f: [
      { n: '教育学部', cat: 'edu', min: 47.5, max: 52.5 },
      { n: '人間科学部', cat: 'edu', min: 45.0, max: 50.0 },
      { n: '文学部', cat: 'hum', min: 45.0, max: 50.0 }
    ]
  },
  {
    id: 'saitama-med-moroyama',
    u: '埼玉医科大学',
    c: '毛呂山キャンパス',
    t: '私立',
    p: '埼玉県',
    r: '関東',
    lat: 35.9432,
    lng: 139.3176,
    addr: '埼玉県入間郡毛呂山町毛呂本郷38',
    access: '東武越生線 東毛呂駅 徒歩15分',
    url: 'https://www.saitama-med.ac.jp/',
    f: [
      { n: '医学部', cat: 'med', min: 65.0, max: 65.0 }
    ]
  },
  {
    id: 'josai-sakado',
    u: '城西大学',
    c: '埼玉坂戸キャンパス',
    t: '私立',
    p: '埼玉県',
    r: '関東',
    lat: 35.9329,
    lng: 139.3658,
    addr: '埼玉県坂戸市けやき台1-1',
    access: '東武越生線 川角駅 徒歩10分',
    url: 'https://www.josai.ac.jp/',
    f: [
      { n: '薬学部', cat: 'med', min: 40.0, max: 45.0 },
      { n: '経済学部', cat: 'econ', min: 40.0, max: 42.5 },
      { n: '現代政策学部', cat: 'intl', min: 40.0, max: 42.5 },
      { n: '経営学部', cat: 'econ', min: 40.0, max: 42.5 },
      { n: '理学部', cat: 'sci', min: 40.0, max: 42.5 }
    ]
  },

  // ==================== 千葉県 ====================
  {
    id: 'chiba-nishichiba',
    u: '千葉大学',
    c: '西千葉キャンパス',
    t: '国立',
    p: '千葉県',
    r: '関東',
    lat: 35.6267,
    lng: 140.1030,
    addr: '千葉県千葉市稲毛区弥生町1-33',
    access: 'JR総武線 西千葉駅 徒歩2分',
    url: 'https://www.chiba-u.ac.jp/',
    f: [
      { n: '国際教養学部', cat: 'intl', min: 60.0, max: 60.0 },
      { n: '文学部', cat: 'hum', min: 57.5, max: 60.0 },
      { n: '法政経学部', cat: 'law', min: 57.5, max: 60.0 },
      { n: '教育学部', cat: 'edu', min: 52.5, max: 57.5 },
      { n: '理学部', cat: 'sci', min: 55.0, max: 57.5 },
      { n: '工学部', cat: 'sci', min: 55.0, max: 60.0 },
      { n: '情報・データサイエンス学部', cat: 'info', min: 57.5, max: 60.0 }
    ]
  },
  {
    id: 'chiba-inohana',
    u: '千葉大学',
    c: '亥鼻キャンパス',
    t: '国立',
    p: '千葉県',
    r: '関東',
    lat: 35.6042,
    lng: 140.1344,
    addr: '千葉県千葉市中央区亥鼻1-8-1',
    access: 'JR千葉駅 バス15分（千葉大医学部前）',
    url: 'https://www.chiba-u.ac.jp/',
    f: [
      { n: '医学部', cat: 'med', min: 67.5, max: 67.5 },
      { n: '薬学部', cat: 'med', min: 60.0, max: 62.5 },
      { n: '看護学部', cat: 'nurse', min: 55.0, max: 57.5 }
    ]
  },
  {
    id: 'chiba-matsudo',
    u: '千葉大学',
    c: '松戸キャンパス',
    t: '国立',
    p: '千葉県',
    r: '関東',
    lat: 35.7764,
    lng: 139.9016,
    addr: '千葉県松戸市松戸648',
    access: 'JR・新京成 松戸駅 徒歩15分',
    url: 'https://www.chiba-u.ac.jp/',
    f: [
      { n: '園芸学部', cat: 'agri', min: 55.0, max: 57.5 }
    ]
  },
  {
    id: 'utokyo-kashiwa',
    u: '東京大学',
    c: '柏キャンパス',
    t: '国立',
    p: '千葉県',
    r: '関東',
    lat: 35.9019,
    lng: 139.9347,
    addr: '千葉県柏市柏の葉5-1-5',
    access: 'つくばエクスプレス 柏の葉キャンパス駅 バス7分',
    url: 'https://www.u-tokyo.ac.jp/',
    f: [
      { n: '理学部・工学部（先端研究・大学院連携）', cat: 'sci', min: 67.5, max: 67.5, note: '主に大学院・研究拠点' }
    ]
  },
  {
    id: 'tus-noda',
    u: '東京理科大学',
    c: '野田キャンパス',
    t: '私立',
    p: '千葉県',
    r: '関東',
    lat: 35.9200,
    lng: 139.9096,
    addr: '千葉県野田市山崎2641',
    access: '東武アーバンパークライン 運河駅 徒歩5分',
    url: 'https://www.tus.ac.jp/',
    f: [
      { n: '創域理工学部（建築・情報・機械・数理・生命等）', cat: 'sci', min: 55.0, max: 60.0 },
      { n: '創域理工学部（情報計算科学科）', cat: 'info', min: 57.5, max: 60.0 }
    ]
  },
  {
    id: 'chibatech-tsudanuma',
    u: '千葉工業大学',
    c: '津田沼キャンパス',
    t: '私立',
    p: '千葉県',
    r: '関東',
    lat: 35.6894,
    lng: 140.0209,
    addr: '千葉県習志野市津田沼2-17-1',
    access: 'JR総武線 津田沼駅 徒歩1分',
    url: 'https://www.it-chiba.ac.jp/',
    f: [
      { n: '工学部', cat: 'sci', min: 45.0, max: 50.0 },
      { n: '創造工学部（建築・デザイン）', cat: 'sci', min: 47.5, max: 52.5 },
      { n: '先進工学部', cat: 'sci', min: 45.0, max: 50.0 },
      { n: '情報変革科学部', cat: 'info', min: 47.5, max: 52.5 },
      { n: '未来変革科学部', cat: 'econ', min: 45.0, max: 50.0 }
    ]
  },
  {
    id: 'nihon-funabashi',
    u: '日本大学',
    c: '船橋キャンパス（理工・薬）',
    t: '私立',
    p: '千葉県',
    r: '関東',
    lat: 35.7248,
    lng: 140.0567,
    addr: '千葉県船橋市習志野台7-24-1',
    access: '東葉高速線 船橋日大前駅 徒歩1分',
    url: 'https://www.nihon-u.ac.jp/',
    f: [
      { n: '理工学部', cat: 'sci', min: 45.0, max: 50.0 },
      { n: '薬学部', cat: 'med', min: 45.0, max: 47.5 }
    ]
  },
  {
    id: 'nihon-tsudanuma',
    u: '日本大学',
    c: '生産工学部キャンパス（津田沼）',
    t: '私立',
    p: '千葉県',
    r: '関東',
    lat: 35.6941,
    lng: 140.0488,
    addr: '千葉県習志野市泉町1-2-1',
    access: '京成本線 京成大久保駅 徒歩10分',
    url: 'https://www.cit.nihon-u.ac.jp/',
    f: [
      { n: '生産工学部', cat: 'sci', min: 42.5, max: 47.5 }
    ]
  },
  {
    id: 'toho-narashino',
    u: '東邦大学',
    c: '習志野キャンパス',
    t: '私立',
    p: '千葉県',
    r: '関東',
    lat: 35.6929,
    lng: 140.0528,
    addr: '千葉県船橋市三山2-2-1',
    access: '京成大久保駅 徒歩10分',
    url: 'https://www.toho-u.ac.jp/',
    f: [
      { n: '薬学部', cat: 'med', min: 47.5, max: 50.0 },
      { n: '理学部', cat: 'sci', min: 45.0, max: 50.0 },
      { n: '健康科学部', cat: 'nurse', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'kuis-makuhari',
    u: '神田外語大学',
    c: '幕張キャンパス',
    t: '私立',
    p: '千葉県',
    r: '関東',
    lat: 35.6567,
    lng: 140.0457,
    addr: '千葉県千葉市美浜区若葉1-4-1',
    access: 'JR海浜幕張駅 徒歩15分',
    url: 'https://www.kandagaigo.ac.jp/kuis/',
    f: [
      { n: '外国語学部', cat: 'hum', min: 47.5, max: 52.5 },
      { n: 'グローバル・リベラルアーツ学部', cat: 'intl', min: 50.0, max: 52.5 }
    ]
  },
  {
    id: 'iuhw-narita',
    u: '国際医療福祉大学',
    c: '成田キャンパス',
    t: '私立',
    p: '千葉県',
    r: '関東',
    lat: 35.7745,
    lng: 140.3016,
    addr: '千葉県成田市公津の杜4-3',
    access: '京成本線 公津の杜駅 徒歩1分',
    url: 'https://narita.iuhw.ac.jp/',
    f: [
      { n: '医学部', cat: 'med', min: 67.5, max: 70.0 },
      { n: '成田看護学部', cat: 'nurse', min: 47.5, max: 50.0 },
      { n: '成田保健医療学部', cat: 'nurse', min: 45.0, max: 50.0 }
    ]
  },
  {
    id: 'juntendo-sakura',
    u: '順天堂大学',
    c: 'さくらキャンパス',
    t: '私立',
    p: '千葉県',
    r: '関東',
    lat: 35.7759,
    lng: 140.2738,
    addr: '千葉県印西市平賀学園台1-1',
    access: '京成酒々井駅 バス15分',
    url: 'https://www.juntendo.ac.jp/',
    f: [
      { n: 'スポーツ健康科学部', cat: 'art', min: 47.5, max: 52.5 }
    ]
  },
  {
    id: 'reitaku-kashiwa',
    u: '麗澤大学',
    c: '柏キャンパス',
    t: '私立',
    p: '千葉県',
    r: '関東',
    lat: 35.8336,
    lng: 139.9547,
    addr: '千葉県柏市光ヶ丘2-1-1',
    access: 'JR南柏駅 バス5分 / 徒歩20分',
    url: 'https://www.reitaku-u.ac.jp/',
    f: [
      { n: '外国語学部', cat: 'hum', min: 45.0, max: 47.5 },
      { n: '国際学部', cat: 'intl', min: 45.0, max: 47.5 },
      { n: '経済学部', cat: 'econ', min: 42.5, max: 47.5 },
      { n: '経営学部', cat: 'econ', min: 42.5, max: 45.0 },
      { n: '工学部', cat: 'sci', min: 42.5, max: 45.0 }
    ]
  },

  // ==================== 神奈川県 ====================
  {
    id: 'ynu-tokiwadai',
    u: '横浜国立大学',
    c: '常盤台キャンパス',
    t: '国立',
    p: '神奈川県',
    r: '関東',
    lat: 35.4737,
    lng: 139.5917,
    addr: '神奈川県横浜市保土ケ谷区常盤台79-1',
    access: '横浜市営地下鉄 三ツ沢上町駅 徒歩16分 / 相鉄羽沢横浜国大駅 徒歩15分',
    url: 'https://www.ynu.ac.jp/',
    f: [
      { n: '教育学部', cat: 'edu', min: 55.0, max: 60.0 },
      { n: '経済学部', cat: 'econ', min: 62.5, max: 62.5 },
      { n: '経営学部', cat: 'econ', min: 60.0, max: 62.5 },
      { n: '理工学部', cat: 'sci', min: 57.5, max: 60.0 },
      { n: '都市科学部（建築・都市社会等）', cat: 'sci', min: 57.5, max: 62.5 }
    ]
  },
  {
    id: 'isct-suzukakedai',
    u: '東京科学大学',
    c: 'すずかけ台キャンパス（旧・東工大）',
    t: '国立',
    p: '神奈川県',
    r: '関東',
    lat: 35.5137,
    lng: 139.4836,
    addr: '神奈川県横浜市緑区長津田町4259',
    access: '東急田園都市線 すずかけ台駅 徒歩5分',
    url: 'https://www.isct.ac.jp/',
    f: [
      { n: '生命理工学院・物質理工学院・情報理工学院（研究室・大学院）', cat: 'sci', min: 65.0, max: 65.0, note: '4年次研究室・大学院中心' }
    ]
  },
  {
    id: 'ycu-kanazawa',
    u: '横浜市立大学',
    c: '金沢八景キャンパス',
    t: '公立',
    p: '神奈川県',
    r: '関東',
    lat: 35.3324,
    lng: 139.6197,
    addr: '神奈川県横浜市金沢区瀬戸22-2',
    access: '京急線・シーサイドライン 金沢八景駅 徒歩5分',
    url: 'https://www.yokohama-cu.ac.jp/',
    f: [
      { n: '国際教養学部', cat: 'intl', min: 60.0, max: 60.0 },
      { n: '国際商学部', cat: 'econ', min: 57.5, max: 60.0 },
      { n: '理学部', cat: 'sci', min: 55.0, max: 57.5 },
      { n: 'データサイエンス学部', cat: 'info', min: 60.0, max: 60.0 }
    ]
  },
  {
    id: 'ycu-fukuura',
    u: '横浜市立大学',
    c: '福浦キャンパス',
    t: '公立',
    p: '神奈川県',
    r: '関東',
    lat: 35.3490,
    lng: 139.6506,
    addr: '神奈川県横浜市金沢区福浦3-9',
    access: 'シーサイドライン 市大医学部駅 徒歩1分',
    url: 'https://www.yokohama-cu.ac.jp/',
    f: [
      { n: '医学部医学科', cat: 'med', min: 67.5, max: 67.5 },
      { n: '医学部看護学科', cat: 'nurse', min: 55.0, max: 55.0 }
    ]
  },
  {
    id: 'keio-hiyoshi',
    u: '慶應義塾大学',
    c: '日吉キャンパス',
    t: '私立',
    p: '神奈川県',
    r: '関東',
    lat: 35.5533,
    lng: 139.6499,
    addr: '神奈川県横浜市港北区日吉4-1-1',
    access: '東急東横線・目黒線 日吉駅 徒歩1分',
    url: 'https://www.keio.ac.jp/',
    f: [
      { n: '法学部', cat: 'law', min: 67.5, max: 70.0, note: '1〜2年次' },
      { n: '経済学部', cat: 'econ', min: 67.5, max: 67.5, note: '1〜2年次' },
      { n: '商学部', cat: 'econ', min: 65.0, max: 67.5, note: '1〜2年次' },
      { n: '文学部', cat: 'hum', min: 65.0, max: 65.0, note: '1年次' },
      { n: '理工学部', cat: 'sci', min: 65.0, max: 65.0, note: '1〜2年次' },
      { n: '医学部', cat: 'med', min: 72.5, max: 72.5, note: '1年次' },
      { n: '薬学部', cat: 'med', min: 62.5, max: 65.0, note: '1年次' }
    ]
  },
  {
    id: 'keio-yagami',
    u: '慶應義塾大学',
    c: '矢上キャンパス',
    t: '私立',
    p: '神奈川県',
    r: '関東',
    lat: 35.5553,
    lng: 139.6552,
    addr: '神奈川県横浜市港北区日吉3-14-1',
    access: '東急東横線 日吉駅 徒歩15分',
    url: 'https://www.st.keio.ac.jp/',
    f: [
      { n: '理工学部', cat: 'sci', min: 65.0, max: 65.0, note: '3〜4年次' },
      { n: '理工学部（情報工学科）', cat: 'info', min: 65.0, max: 65.0, note: '3〜4年次' }
    ]
  },
  {
    id: 'keio-sfc',
    u: '慶應義塾大学',
    c: '湘南藤沢キャンパス（SFC）',
    t: '私立',
    p: '神奈川県',
    r: '関東',
    lat: 35.3883,
    lng: 139.4272,
    addr: '神奈川県藤沢市遠藤5322',
    access: '小田急線 湘南台駅 バス15分',
    url: 'https://www.sfc.keio.ac.jp/',
    f: [
      { n: '総合政策学部', cat: 'intl', min: 70.0, max: 70.0 },
      { n: '環境情報学部', cat: 'info', min: 70.0, max: 70.0 },
      { n: '看護医療学部', cat: 'nurse', min: 60.0, max: 60.0, note: '1・2・4年次' }
    ]
  },
  {
    id: 'meiji-ikuta',
    u: '明治大学',
    c: '生田キャンパス',
    t: '私立',
    p: '神奈川県',
    r: '関東',
    lat: 35.6138,
    lng: 139.5491,
    addr: '神奈川県川崎市多摩区東三田1-1-1',
    access: '小田急線 生田駅 徒歩10分',
    url: 'https://www.meiji.ac.jp/',
    f: [
      { n: '理工学部', cat: 'sci', min: 57.5, max: 62.5 },
      { n: '理工学部（情報科学科）', cat: 'info', min: 60.0, max: 62.5 },
      { n: '農学部', cat: 'agri', min: 57.5, max: 62.5 }
    ]
  },
  {
    id: 'aoyama-sagamihara',
    u: '青山学院大学',
    c: '相模原キャンパス',
    t: '私立',
    p: '神奈川県',
    r: '関東',
    lat: 35.5666,
    lng: 139.4033,
    addr: '神奈川県相模原市中央区淵野辺5-10-1',
    access: 'JR横浜線 淵野辺駅 徒歩7分',
    url: 'https://www.aoyama.ac.jp/',
    f: [
      { n: '理工学部', cat: 'sci', min: 55.0, max: 60.0 },
      { n: '社会情報学部', cat: 'info', min: 57.5, max: 60.0 },
      { n: '地球社会共生学部', cat: 'intl', min: 57.5, max: 60.0 },
      { n: 'コミュニティ人間科学部', cat: 'edu', min: 55.0, max: 57.5 }
    ]
  },
  {
    id: 'meijigakuin-yokohama',
    u: '明治学院大学',
    c: '横浜キャンパス',
    t: '私立',
    p: '神奈川県',
    r: '関東',
    lat: 35.3822,
    lng: 139.5393,
    addr: '神奈川県横浜市戸塚区上倉田町1518',
    access: 'JR・地下鉄 戸塚駅 バス12分',
    url: 'https://www.meijigakuin.ac.jp/',
    f: [
      { n: '国際学部', cat: 'intl', min: 55.0, max: 57.5 },
      { n: '情報数理学部', cat: 'info', min: 50.0, max: 52.5 },
      { n: '文・経済・社会・法・心理（1〜2年次）', cat: 'hum', min: 55.0, max: 57.5, note: '1〜2年次' }
    ]
  },
  {
    id: 'senshu-ikuta',
    u: '専修大学',
    c: '生田キャンパス',
    t: '私立',
    p: '神奈川県',
    r: '関東',
    lat: 35.6095,
    lng: 139.5552,
    addr: '神奈川県川崎市多摩区東三田2-1-1',
    access: '小田急線 向ヶ丘遊園駅 バス10分 / 徒歩14分',
    url: 'https://www.senshu-u.ac.jp/',
    f: [
      { n: '経済学部', cat: 'econ', min: 47.5, max: 52.5 },
      { n: '経営学部', cat: 'econ', min: 47.5, max: 52.5 },
      { n: '文学部', cat: 'hum', min: 47.5, max: 52.5 },
      { n: 'ネットワーク情報学部', cat: 'info', min: 47.5, max: 52.5 },
      { n: '人間科学部', cat: 'edu', min: 47.5, max: 52.5 }
    ]
  },
  {
    id: 'nihon-shonan',
    u: '日本大学',
    c: '湘南キャンパス（生物資源科学部）',
    t: '私立',
    p: '神奈川県',
    r: '関東',
    lat: 35.3792,
    lng: 139.4682,
    addr: '神奈川県藤沢市亀井野1866',
    access: '小田急江ノ島線 六会日大前駅 徒歩3分',
    url: 'https://www.brs.nihon-u.ac.jp/',
    f: [
      { n: '生物資源科学部（獣医学科）', cat: 'agri', min: 60.0, max: 62.5 },
      { n: '生物資源科学部（農・生命・海洋系）', cat: 'agri', min: 42.5, max: 50.0 }
    ]
  },
  {
    id: 'tokai-shonan',
    u: '東海大学',
    c: '湘南キャンパス',
    t: '私立',
    p: '神奈川県',
    r: '関東',
    lat: 35.3638,
    lng: 139.2747,
    addr: '神奈川県平塚市北金目4-1-1',
    access: '小田急線 東海大学前駅 徒歩15分',
    url: 'https://www.u-tokai.ac.jp/',
    f: [
      { n: '文学部', cat: 'hum', min: 42.5, max: 47.5 },
      { n: '政治経済学部', cat: 'law', min: 42.5, max: 45.0 },
      { n: '法学部', cat: 'law', min: 42.5, max: 45.0 },
      { n: '理学部', cat: 'sci', min: 42.5, max: 45.0 },
      { n: '工学部（航空宇宙・機械・電気等）', cat: 'sci', min: 40.0, max: 47.5 },
      { n: '建築都市学部', cat: 'sci', min: 42.5, max: 47.5 },
      { n: '情報理工学部', cat: 'info', min: 42.5, max: 45.0 },
      { n: '体育学部', cat: 'art', min: 42.5, max: 47.5 }
    ]
  },
  {
    id: 'tokai-isehara',
    u: '東海大学',
    c: '伊勢原キャンパス',
    t: '私立',
    p: '神奈川県',
    r: '関東',
    lat: 35.4071,
    lng: 139.3137,
    addr: '神奈川県伊勢原市下糟屋143',
    access: '小田急線 伊勢原駅 徒歩15分',
    url: 'https://www.u-tokai.ac.jp/',
    f: [
      { n: '医学部医学科', cat: 'med', min: 65.0, max: 65.0 },
      { n: '医学部看護学科', cat: 'nurse', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'kanagawa-yokohama',
    u: '神奈川大学',
    c: '横浜キャンパス',
    t: '私立',
    p: '神奈川県',
    r: '関東',
    lat: 35.4852,
    lng: 139.6197,
    addr: '神奈川県横浜市神奈川区六角橋3-27-1',
    access: '東急東横線 白楽駅 徒歩13分',
    url: 'https://www.kanagawa-u.ac.jp/',
    f: [
      { n: '法学部', cat: 'law', min: 45.0, max: 47.5 },
      { n: '経済学部', cat: 'econ', min: 45.0, max: 47.5 },
      { n: '人間科学部', cat: 'edu', min: 45.0, max: 47.5 },
      { n: '理学部', cat: 'sci', min: 42.5, max: 47.5 },
      { n: '工学部', cat: 'sci', min: 42.5, max: 47.5 },
      { n: '建築学部', cat: 'sci', min: 45.0, max: 50.0 },
      { n: '化学生命学部', cat: 'sci', min: 42.5, max: 45.0 },
      { n: '情報学部', cat: 'info', min: 45.0, max: 47.5 }
    ]
  },
  {
    id: 'kanagawa-minatomirai',
    u: '神奈川大学',
    c: 'みなとみらいキャンパス',
    t: '私立',
    p: '神奈川県',
    r: '関東',
    lat: 35.4589,
    lng: 139.6305,
    addr: '神奈川県横浜市西区みなとみらい4-5-3',
    access: 'みなとみらい駅 徒歩6分 / JR横浜駅 徒歩11分',
    url: 'https://www.kanagawa-u.ac.jp/',
    f: [
      { n: '経営学部', cat: 'econ', min: 47.5, max: 50.0 },
      { n: '外国語学部', cat: 'hum', min: 47.5, max: 50.0 },
      { n: '国際日本学部', cat: 'intl', min: 47.5, max: 52.5 }
    ]
  },
  {
    id: 'kitasato-sagamihara',
    u: '北里大学',
    c: '相模原キャンパス',
    t: '私立',
    p: '神奈川県',
    r: '関東',
    lat: 35.5290,
    lng: 139.3895,
    addr: '神奈川県相模原市南区北里1-15-1',
    access: '小田急線 相模大野駅 バス25分',
    url: 'https://www.kitasato-u.ac.jp/',
    f: [
      { n: '医学部', cat: 'med', min: 65.0, max: 65.0 },
      { n: '看護学部', cat: 'nurse', min: 50.0, max: 52.5 },
      { n: '医療衛生学部', cat: 'nurse', min: 45.0, max: 50.0 },
      { n: '理学部', cat: 'sci', min: 45.0, max: 50.0 },
      { n: '海洋生命科学部', cat: 'agri', min: 45.0, max: 47.5 },
      { n: '未来工学部（データサイエンス）', cat: 'info', min: 45.0, max: 47.5 }
    ]
  },
  {
    id: 'azabu-sagamihara',
    u: '麻布大学',
    c: '相模原キャンパス',
    t: '私立',
    p: '神奈川県',
    r: '関東',
    lat: 35.5666,
    lng: 139.3941,
    addr: '神奈川県相模原市中央区淵野辺1-17-71',
    access: 'JR横浜線 矢部駅 徒歩4分',
    url: 'https://www.azabu-u.ac.jp/',
    f: [
      { n: '獣医学部（獣医学科）', cat: 'agri', min: 60.0, max: 62.5 },
      { n: '獣医学部（動物応用科学科）', cat: 'agri', min: 45.0, max: 47.5 },
      { n: '生命・環境科学部', cat: 'agri', min: 42.5, max: 47.5 }
    ]
  },
  {
    id: 'nodai-atsugi',
    u: '東京農業大学',
    c: '厚木キャンパス',
    t: '私立',
    p: '神奈川県',
    r: '関東',
    lat: 35.4293,
    lng: 139.3490,
    addr: '神奈川県厚木市船子1737',
    access: '小田急線 本厚木駅 バス15分',
    url: 'https://www.nodai.ac.jp/',
    f: [
      { n: '農学部（農学・動物科学・生物資源開発等）', cat: 'agri', min: 45.0, max: 52.5 }
    ]
  },
  {
    id: 'marianna-kawasaki',
    u: '聖マリアンナ医科大学',
    c: '菅生キャンパス',
    t: '私立',
    p: '神奈川県',
    r: '関東',
    lat: 35.5950,
    lng: 139.5554,
    addr: '神奈川県川崎市宮前区菅生2-16-1',
    access: '小田急線 向ヶ丘遊園駅 バス15分',
    url: 'https://www.marianna-u.ac.jp/',
    f: [
      { n: '医学部', cat: 'med', min: 65.0, max: 65.0 }
    ]
  },
  {
    id: 'ferris-izumi',
    u: 'フェリス女学院大学',
    c: '緑園キャンパス',
    t: '私立',
    p: '神奈川県',
    r: '関東',
    lat: 35.4307,
    lng: 139.5326,
    addr: '神奈川県横浜市泉区緑園4-5-3',
    access: '相鉄いずみ野線 緑園都市駅 徒歩3分',
    url: 'https://www.ferris.ac.jp/',
    f: [
      { n: 'グローバル教養学部（2025年再編）', cat: 'intl', min: 42.5, max: 47.5 },
      { n: '音楽学部', cat: 'art', min: 40.0, max: 45.0 }
    ]
  }
);

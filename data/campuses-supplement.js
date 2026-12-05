window.CAMPUS_DATA = window.CAMPUS_DATA || [];
window.CAMPUS_DATA.push(
  // ==================== 関東 追補 ====================
  {
    id: 'kokugakuin-tamaplaza',
    u: '國學院大學',
    c: 'たまプラーザキャンパス',
    t: '私立',
    p: '神奈川県',
    r: '関東',
    lat: 35.5798,
    lng: 139.5594,
    addr: '神奈川県横浜市青葉区新石川3-22-1',
    access: '東急田園都市線 たまプラーザ駅 徒歩5分',
    url: 'https://www.kokugakuin.ac.jp/',
    f: [
      { n: '人間開発学部', cat: 'edu', min: 52.5, max: 57.5 },
      { n: '観光まちづくり学部', cat: 'intl', min: 52.5, max: 57.5 }
    ]
  },
  {
    id: 'kogakuin-hachioji',
    u: '工学院大学',
    c: '八王子キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6897,
    lng: 139.3125,
    addr: '東京都八王子市中野町2665-1',
    access: 'JR八王子駅 バス20分',
    url: 'https://www.kogakuin.ac.jp/',
    f: [
      { n: '先進工学部・工学部・建築学部・情報学部（1〜2年次）', cat: 'sci', min: 47.5, max: 52.5, note: '1〜2年次' }
    ]
  },
  {
    id: 'dendai-hatoyama',
    u: '東京電機大学',
    c: '埼玉鳩山キャンパス',
    t: '私立',
    p: '埼玉県',
    r: '関東',
    lat: 35.9866,
    lng: 139.3732,
    addr: '埼玉県比企郡鳩山町石坂',
    access: '東武東上線 高坂駅 スクールバス8分',
    url: 'https://www.dendai.ac.jp/',
    f: [
      { n: '理工学部（理学・情報システムデザイン・生命理工・機械・建築）', cat: 'sci', min: 45.0, max: 50.0 }
    ]
  },
  {
    id: 'musashino-ariake',
    u: '武蔵野大学',
    c: '有明キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6327,
    lng: 139.7847,
    addr: '東京都江東区有明3-3-3',
    access: 'りんかい線 国際展示場駅 徒歩7分 / ゆりかもめ 東京ビッグサイト駅 徒歩6分',
    url: 'https://www.musashino-u.ac.jp/',
    f: [
      { n: '法学部', cat: 'law', min: 50.0, max: 52.5 },
      { n: '経済学部', cat: 'econ', min: 50.0, max: 52.5 },
      { n: '経営学部', cat: 'econ', min: 50.0, max: 52.5 },
      { n: 'データサイエンス学部', cat: 'info', min: 52.5, max: 55.0 },
      { n: 'グローバル学部', cat: 'intl', min: 50.0, max: 55.0 },
      { n: '工学部（建築・サステナビリティ・数理工学）', cat: 'sci', min: 47.5, max: 52.5 },
      { n: 'アントレプレナーシップ学部', cat: 'econ', min: 50.0, max: 52.5 }
    ]
  },
  {
    id: 'musashino-nishitokyo',
    u: '武蔵野大学',
    c: '武蔵野キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.7201,
    lng: 139.5469,
    addr: '東京都西東京市新町1-1-20',
    access: 'JR三鷹駅・吉祥寺駅 バス10分',
    url: 'https://www.musashino-u.ac.jp/',
    f: [
      { n: '文学部', cat: 'hum', min: 47.5, max: 52.5 },
      { n: '薬学部', cat: 'med', min: 47.5, max: 50.0 },
      { n: '看護学部', cat: 'nurse', min: 47.5, max: 50.0 },
      { n: '教育学部', cat: 'edu', min: 47.5, max: 50.0 },
      { n: '人間科学部', cat: 'edu', min: 47.5, max: 52.5 }
    ]
  },
  {
    id: 'tku-kokubunji',
    u: '東京経済大学',
    c: '国分寺キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6962,
    lng: 139.4832,
    addr: '東京都国分寺市南町1-7-34',
    access: 'JR中央線 国分寺駅 徒歩12分',
    url: 'https://www.tku.ac.jp/',
    f: [
      { n: '経済学部', cat: 'econ', min: 47.5, max: 50.0 },
      { n: '経営学部', cat: 'econ', min: 47.5, max: 50.0 },
      { n: 'コミュニケーション学部', cat: 'hum', min: 47.5, max: 50.0 },
      { n: '現代法学部', cat: 'law', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'kyorin-mitaka',
    u: '杏林大学',
    c: '三鷹・井の頭キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6908,
    lng: 139.5612,
    addr: '東京都三鷹市下連雀5-4-1',
    access: 'JR三鷹駅・吉祥寺駅 バス15分',
    url: 'https://www.kyorin-u.ac.jp/',
    f: [
      { n: '医学部', cat: 'med', min: 65.0, max: 67.5 },
      { n: '保健学部', cat: 'nurse', min: 45.0, max: 50.0 },
      { n: '総合政策学部', cat: 'intl', min: 45.0, max: 47.5 },
      { n: '外国語学部', cat: 'hum', min: 45.0, max: 47.5 }
    ]
  },
  {
    id: 'nvlu-musashino',
    u: '日本獣医生命科学大学',
    c: '武蔵境キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.7026,
    lng: 139.5469,
    addr: '東京都武蔵野市境南町1-7-1',
    access: 'JR中央線 武蔵境駅 徒歩2分',
    url: 'https://www.nvlu.ac.jp/',
    f: [
      { n: '獣医学部（獣医学科）', cat: 'agri', min: 62.5, max: 62.5 },
      { n: '獣医学部（獣医保健看護学科）', cat: 'agri', min: 47.5, max: 50.0 },
      { n: '応用生命科学部', cat: 'agri', min: 45.0, max: 50.0 }
    ]
  },
  {
    id: 'otsuma-chiyoda',
    u: '大妻女子大学',
    c: '千代田キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6908,
    lng: 139.7393,
    addr: '東京都千代田区三番町12',
    access: 'JR市ヶ谷駅 徒歩10分 / 地下鉄半蔵門駅 徒歩5分',
    url: 'https://www.otsuma.ac.jp/',
    f: [
      { n: '家政学部', cat: 'edu', min: 45.0, max: 52.5 },
      { n: '文学部', cat: 'hum', min: 47.5, max: 52.5 },
      { n: '比較文化学部', cat: 'intl', min: 47.5, max: 50.0 },
      { n: 'データサイエンス学部', cat: 'info', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'kyoritsu-hitotsubashi',
    u: '共立女子大学',
    c: '神田一ツ橋キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6934,
    lng: 139.7575,
    addr: '東京都千代田区一ツ橋2-2-1',
    access: '地下鉄神保町駅 徒歩3分 / 竹橋駅 徒歩5分',
    url: 'https://www.kyoritsu-wu.ac.jp/',
    f: [
      { n: '家政学部', cat: 'edu', min: 45.0, max: 52.5 },
      { n: '文芸学部', cat: 'hum', min: 47.5, max: 52.5 },
      { n: '国際学部', cat: 'intl', min: 47.5, max: 50.0 },
      { n: '看護学部', cat: 'nurse', min: 47.5, max: 50.0 },
      { n: 'ビジネス学部', cat: 'econ', min: 47.5, max: 50.0 },
      { n: '建築・デザイン学部', cat: 'sci', min: 47.5, max: 52.5 }
    ]
  },
  {
    id: 'tokyo-ondai-nakameguro',
    u: '東京音楽大学',
    c: '中目黒・代官山キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.6470,
    lng: 139.7010,
    addr: '東京都目黒区上目黒1-9-1',
    access: '東急東横線・地下鉄 中目黒駅 徒歩5分',
    url: 'https://www.tokyo-ondai.ac.jp/',
    f: [
      { n: '音楽学部', cat: 'art', min: 45.0, max: 55.0 }
    ]
  },
  {
    id: 'takushoku-bunkyo',
    u: '拓殖大学',
    c: '文京キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.7155,
    lng: 139.7361,
    addr: '東京都文京区小日向3-4-14',
    access: '東京メトロ丸ノ内線 茗荷谷駅 徒歩3分',
    url: 'https://www.takushoku-u.ac.jp/',
    f: [
      { n: '商学部', cat: 'econ', min: 42.5, max: 47.5 },
      { n: '政経学部', cat: 'law', min: 42.5, max: 47.5 }
    ]
  },
  {
    id: 'tiu-ikebukuro',
    u: '東京国際大学',
    c: '池袋キャンパス',
    t: '私立',
    p: '東京都',
    r: '関東',
    lat: 35.7282,
    lng: 139.7198,
    addr: '東京都豊島区東池袋4-42-31',
    access: 'JR池袋駅 徒歩12分 / 東京メトロ東池袋駅 徒歩4分',
    url: 'https://www.tiu.ac.jp/',
    f: [
      { n: '商学部', cat: 'econ', min: 42.5, max: 47.5 },
      { n: '経済学部', cat: 'econ', min: 42.5, max: 45.0 },
      { n: '言語コミュニケーション学部', cat: 'hum', min: 42.5, max: 47.5 },
      { n: '国際関係学部', cat: 'intl', min: 45.0, max: 47.5 }
    ]
  },
  {
    id: 'kanto-gakuin-yokohama',
    u: '関東学院大学',
    c: '横浜・関内キャンパス',
    t: '私立',
    p: '神奈川県',
    r: '関東',
    lat: 35.4446,
    lng: 139.6368,
    addr: '神奈川県横浜市中区万代町1-1-1',
    access: 'JR関内駅 徒歩2分',
    url: 'https://univ.kanto-gakuin.ac.jp/',
    f: [
      { n: '法学部', cat: 'law', min: 42.5, max: 47.5 },
      { n: '経営学部', cat: 'econ', min: 42.5, max: 47.5 },
      { n: '人間共生学部', cat: 'edu', min: 42.5, max: 45.0 }
    ]
  },
  {
    id: 'kanto-gakuin-kanazawa',
    u: '関東学院大学',
    c: '横浜・金沢八景キャンパス',
    t: '私立',
    p: '神奈川県',
    r: '関東',
    lat: 35.3247,
    lng: 139.6197,
    addr: '神奈川県横浜市金沢区六浦東1-50-1',
    access: '京急線 金沢八景駅 徒歩15分 / バス5分',
    url: 'https://univ.kanto-gakuin.ac.jp/',
    f: [
      { n: '理工学部', cat: 'sci', min: 40.0, max: 45.0 },
      { n: '建築・環境学部', cat: 'sci', min: 42.5, max: 47.5 },
      { n: '栄養学部', cat: 'nurse', min: 42.5, max: 45.0 },
      { n: '看護学部', cat: 'nurse', min: 45.0, max: 47.5 },
      { n: '経済学部', cat: 'econ', min: 42.5, max: 45.0 }
    ]
  },

  // ==================== 中部 追補 ====================
  {
    id: 'agu-nisshin',
    u: '愛知学院大学',
    c: '日進キャンパス',
    t: '私立',
    p: '愛知県',
    r: '中部・北陸',
    lat: 35.1544,
    lng: 137.0445,
    addr: '愛知県日進市岩崎町阿良池12',
    access: '地下鉄藤が丘駅 バス10分',
    url: 'https://www.agu.ac.jp/',
    f: [
      { n: '文学部', cat: 'hum', min: 42.5, max: 47.5 },
      { n: '心理学部', cat: 'edu', min: 45.0, max: 47.5 },
      { n: '健康科学部', cat: 'nurse', min: 42.5, max: 47.5 }
    ]
  },
  {
    id: 'agu-meijo',
    u: '愛知学院大学',
    c: '名城公園キャンパス',
    t: '私立',
    p: '愛知県',
    r: '中部・北陸',
    lat: 35.1904,
    lng: 136.9056,
    addr: '愛知県名古屋市北区名城3-1-1',
    access: '地下鉄名城公園駅 徒歩1分',
    url: 'https://www.agu.ac.jp/',
    f: [
      { n: '商学部', cat: 'econ', min: 45.0, max: 47.5 },
      { n: '経営学部', cat: 'econ', min: 45.0, max: 47.5 },
      { n: '経済学部', cat: 'econ', min: 45.0, max: 47.5 },
      { n: '法学部', cat: 'law', min: 45.0, max: 47.5 }
    ]
  },
  {
    id: 'aasa-nagakute',
    u: '愛知淑徳大学',
    c: '長久手キャンパス',
    t: '私立',
    p: '愛知県',
    r: '中部・北陸',
    lat: 35.1820,
    lng: 137.0397,
    addr: '愛知県長久手市片平2-9',
    access: '地下鉄藤が丘駅 バス15分',
    url: 'https://www.aasa.ac.jp/',
    f: [
      { n: '文学部', cat: 'hum', min: 45.0, max: 50.0 },
      { n: '人間情報学部', cat: 'info', min: 45.0, max: 47.5 },
      { n: '心理学部', cat: 'edu', min: 47.5, max: 50.0 },
      { n: '健康医療科学部', cat: 'nurse', min: 45.0, max: 50.0 },
      { n: '食健康科学部', cat: 'nurse', min: 45.0, max: 47.5 }
    ]
  },
  {
    id: 'tokoha-kusanagi',
    u: '常葉大学',
    c: '静岡草薙キャンパス',
    t: '私立',
    p: '静岡県',
    r: '中部・北陸',
    lat: 35.0028,
    lng: 138.4426,
    addr: '静岡県静岡市駿河区弥生町6-1',
    access: 'JR草薙駅 徒歩4分',
    url: 'https://www.tokoha-u.ac.jp/',
    f: [
      { n: '教育学部', cat: 'edu', min: 42.5, max: 47.5 },
      { n: '外国語学部', cat: 'hum', min: 42.5, max: 45.0 },
      { n: '法学部', cat: 'law', min: 42.5, max: 45.0 },
      { n: '経営学部', cat: 'econ', min: 42.5, max: 45.0 },
      { n: '健康科学部（看護・理学療法）', cat: 'nurse', min: 42.5, max: 47.5 }
    ]
  },

  // ==================== 近畿 追補（摂神追桃・京都女子系・佛教など） ====================
  {
    id: 'setsunan-neyagawa',
    u: '摂南大学',
    c: '寝屋川キャンパス',
    t: '私立',
    p: '大阪府',
    r: '近畿',
    lat: 34.7779,
    lng: 135.6054,
    addr: '大阪府寝屋川市池田中町17-8',
    access: '京阪本線 寝屋川市駅 バス10分',
    url: 'https://www.setsunan.ac.jp/',
    f: [
      { n: '法学部', cat: 'law', min: 45.0, max: 47.5 },
      { n: '国際学部', cat: 'intl', min: 45.0, max: 47.5 },
      { n: '経済学部', cat: 'econ', min: 45.0, max: 47.5 },
      { n: '経営学部', cat: 'econ', min: 45.0, max: 47.5 },
      { n: '理工学部', cat: 'sci', min: 42.5, max: 47.5 }
    ]
  },
  {
    id: 'setsunan-hirakata',
    u: '摂南大学',
    c: '枚方キャンパス',
    t: '私立',
    p: '大阪府',
    r: '近畿',
    lat: 34.8482,
    lng: 135.7145,
    addr: '大阪府枚方市長尾峠町45-1',
    access: 'JR長尾駅 / 京阪樟葉駅 バス15分',
    url: 'https://www.setsunan.ac.jp/',
    f: [
      { n: '薬学部', cat: 'med', min: 45.0, max: 47.5 },
      { n: '看護学部', cat: 'nurse', min: 47.5, max: 50.0 },
      { n: '農学部', cat: 'agri', min: 45.0, max: 47.5 }
    ]
  },
  {
    id: 'kobegakuin-portisland',
    u: '神戸学院大学',
    c: 'ポートアイランドキャンパス',
    t: '私立',
    p: '兵庫県',
    r: '近畿',
    lat: 34.6716,
    lng: 135.2063,
    addr: '兵庫県神戸市中央区港島1-1-3',
    access: 'ポートライナー みなとじま駅 徒歩6分',
    url: 'https://www.kobegakuin.ac.jp/',
    f: [
      { n: '法学部', cat: 'law', min: 42.5, max: 45.0 },
      { n: '経営学部', cat: 'econ', min: 42.5, max: 45.0 },
      { n: '現代社会学部', cat: 'hum', min: 42.5, max: 45.0 },
      { n: 'グローバル・コミュニケーション学部', cat: 'intl', min: 42.5, max: 47.5 },
      { n: '薬学部', cat: 'med', min: 42.5, max: 45.0 }
    ]
  },
  {
    id: 'otemon-sojiji',
    u: '追手門学院大学',
    c: '茨木総持寺キャンパス',
    t: '私立',
    p: '大阪府',
    r: '近畿',
    lat: 34.8323,
    lng: 135.5829,
    addr: '大阪府茨木市太田東芝町1-1',
    access: 'JR京都線 JR総持寺駅 徒歩10分',
    url: 'https://www.otemon.ac.jp/',
    f: [
      { n: '国際学部', cat: 'intl', min: 45.0, max: 47.5 },
      { n: '地域創造学部', cat: 'econ', min: 45.0, max: 47.5 },
      { n: '社会学部', cat: 'hum', min: 45.0, max: 47.5 },
      { n: '心理学部', cat: 'edu', min: 45.0, max: 50.0 },
      { n: '法学部', cat: 'law', min: 45.0, max: 47.5 },
      { n: '理工学部', cat: 'sci', min: 42.5, max: 47.5 }
    ]
  },
  {
    id: 'momoyama-izumi',
    u: '桃山学院大学',
    c: '和泉キャンパス',
    t: '私立',
    p: '大阪府',
    r: '近畿',
    lat: 34.4555,
    lng: 135.4622,
    addr: '大阪府和泉市まなび野1-1',
    access: '泉北高速鉄道 和泉中央駅 徒歩12分',
    url: 'https://www.andrew.ac.jp/',
    f: [
      { n: '国際教養学部', cat: 'intl', min: 42.5, max: 45.0 },
      { n: '社会学部', cat: 'hum', min: 42.5, max: 45.0 },
      { n: '法学部', cat: 'law', min: 42.5, max: 45.0 },
      { n: '経済学部', cat: 'econ', min: 42.5, max: 45.0 },
      { n: '経営学部', cat: 'econ', min: 42.5, max: 45.0 },
      { n: 'ビジネスデザイン学部', cat: 'econ', min: 45.0, max: 47.5 }
    ]
  },
  {
    id: 'kyoto-wu-higashiyama',
    u: '京都女子大学',
    c: '東山キャンパス',
    t: '私立',
    p: '京都府',
    r: '近畿',
    lat: 34.9912,
    lng: 135.7810,
    addr: '京都府京都市東山区今熊野北日吉町35',
    access: '京阪本線 七条駅 徒歩15分 / JR京都駅 バス10分',
    url: 'https://www.kyoto-wu.ac.jp/',
    f: [
      { n: '文学部', cat: 'hum', min: 47.5, max: 52.5 },
      { n: '発達教育学部', cat: 'edu', min: 47.5, max: 52.5 },
      { n: '家政学部', cat: 'edu', min: 47.5, max: 52.5 },
      { n: '現代社会学部', cat: 'hum', min: 47.5, max: 50.0 },
      { n: '法学部', cat: 'law', min: 47.5, max: 50.0 },
      { n: 'データサイエンス学部', cat: 'info', min: 47.5, max: 50.0 }
    ]
  },
  {
    id: 'bukkyo-murasakino',
    u: '佛教大学',
    c: '紫野キャンパス',
    t: '私立',
    p: '京都府',
    r: '近畿',
    lat: 35.0439,
    lng: 135.7364,
    addr: '京都府京都市北区紫野北花ノ坊町96',
    access: '地下鉄北大路駅 バス10分',
    url: 'https://www.bukkyo-u.ac.jp/',
    f: [
      { n: '仏教学部', cat: 'hum', min: 45.0, max: 47.5 },
      { n: '文学部', cat: 'hum', min: 47.5, max: 52.5 },
      { n: '歴史学部', cat: 'hum', min: 50.0, max: 52.5 },
      { n: '教育学部', cat: 'edu', min: 47.5, max: 52.5 },
      { n: '社会学部', cat: 'hum', min: 47.5, max: 50.0 },
      { n: '社会福祉学部', cat: 'edu', min: 45.0, max: 50.0 }
    ]
  },
  {
    id: 'kobe-c-okadayama',
    u: '神戸女学院大学',
    c: '岡田山キャンパス',
    t: '私立',
    p: '兵庫県',
    r: '近畿',
    lat: 34.7604,
    lng: 135.3510,
    addr: '兵庫県西宮市岡田山4-1',
    access: '阪急今津線 門戸厄神駅 徒歩10分',
    url: 'https://www.kobe-c.ac.jp/',
    f: [
      { n: '文学部', cat: 'hum', min: 45.0, max: 50.0 },
      { n: '国際学部', cat: 'intl', min: 47.5, max: 50.0 },
      { n: '心理学部', cat: 'edu', min: 47.5, max: 50.0 },
      { n: '生命環境学部', cat: 'agri', min: 45.0, max: 47.5 },
      { n: '音楽学部', cat: 'art', min: 42.5, max: 47.5 }
    ]
  },

  // ==================== 中国・四国・九州 追補 ====================
  {
    id: 'pu-hiroshima-ujina',
    u: '県立広島大学',
    c: '広島キャンパス',
    t: '公立',
    p: '広島県',
    r: '中国・四国',
    lat: 34.3652,
    lng: 132.4706,
    addr: '広島県広島市南区宇品東1-1-71',
    access: '広島電鉄 県病院前 徒歩7分',
    url: 'https://www.pu-hiroshima.ac.jp/',
    f: [
      { n: '地域創生学部', cat: 'econ', min: 50.0, max: 52.5 }
    ]
  },
  {
    id: 'eikei-hiroshima',
    u: '叡啓大学',
    c: '幟町キャンパス',
    t: '公立',
    p: '広島県',
    r: '中国・四国',
    lat: 34.3935,
    lng: 132.4638,
    addr: '広島県広島市中区幟町1-5',
    access: 'JR広島駅 徒歩15分 / 広電 銀山町 徒歩6分',
    url: 'https://www.eikei.ac.jp/',
    f: [
      { n: 'ソーシャルシステムデザイン学部', cat: 'intl', min: 50.0, max: 55.0 }
    ]
  },
  {
    id: 'fit-fukuoka',
    u: '福岡工業大学',
    c: '和白キャンパス',
    t: '私立',
    p: '福岡県',
    r: '九州・沖縄',
    lat: 33.6946,
    lng: 130.4404,
    addr: '福岡県福岡市東区和白東3-30-1',
    access: 'JR鹿児島本線 福工大前駅 直結',
    url: 'https://www.fit.ac.jp/',
    f: [
      { n: '工学部', cat: 'sci', min: 45.0, max: 47.5 },
      { n: '情報工学部', cat: 'info', min: 45.0, max: 50.0 },
      { n: '社会環境学部', cat: 'hum', min: 42.5, max: 45.0 }
    ]
  },
  {
    id: 'kumagaku-oe',
    u: '熊本学園大学',
    c: '大江キャンパス',
    t: '私立',
    p: '熊本県',
    r: '九州・沖縄',
    lat: 32.8012,
    lng: 130.7327,
    addr: '熊本県熊本市中央区大江2-5-1',
    access: 'JR豊肥本線 水前寺駅 徒歩10分',
    url: 'https://www.kumagaku.ac.jp/',
    f: [
      { n: '商学部', cat: 'econ', min: 42.5, max: 45.0 },
      { n: '経済学部', cat: 'econ', min: 42.5, max: 45.0 },
      { n: '外国語学部', cat: 'hum', min: 42.5, max: 47.5 },
      { n: '社会福祉学部', cat: 'edu', min: 42.5, max: 45.0 }
    ]
  },
  {
    id: 'sojo-ikeda',
    u: '崇城大学',
    c: '池田キャンパス',
    t: '私立',
    p: '熊本県',
    r: '九州・沖縄',
    lat: 32.8282,
    lng: 130.6997,
    addr: '熊本県熊本市西区池田4-22-1',
    access: 'JR鹿児島本線 崇城大学前駅 徒歩1分',
    url: 'https://www.sojo-u.ac.jp/',
    f: [
      { n: '工学部（宇宙航空システム・建築・機械・ナノサイエンス）', cat: 'sci', min: 40.0, max: 45.0 },
      { n: '情報学部', cat: 'info', min: 40.0, max: 42.5 },
      { n: '生物生命学部', cat: 'agri', min: 40.0, max: 42.5 },
      { n: '薬学部', cat: 'med', min: 40.0, max: 42.5 },
      { n: '芸術学部', cat: 'art', min: 40.0, max: 42.5 }
    ]
  },
  {
    id: 'bunri-tokushima',
    u: '徳島文理大学',
    c: '徳島キャンパス',
    t: '私立',
    p: '徳島県',
    r: '中国・四国',
    lat: 34.0548,
    lng: 134.5582,
    addr: '徳島県徳島市山城町西浜傍示180',
    access: 'JR徳島駅 バス10分',
    url: 'https://www.bunri-u.ac.jp/',
    f: [
      { n: '薬学部', cat: 'med', min: 40.0, max: 42.5 },
      { n: '人間生活学部', cat: 'edu', min: 37.5, max: 42.5 },
      { n: '保健福祉学部', cat: 'nurse', min: 40.0, max: 42.5 },
      { n: '総合政策学部', cat: 'intl', min: 37.5, max: 40.0 },
      { n: '音楽学部', cat: 'art', min: 37.5, max: 40.0 }
    ]
  }
);

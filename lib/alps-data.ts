// 北アルプス（飛騨山脈）の主な山のデータ
// 標高は国土地理院の公表値（m）。逸話には伝説・諸説を含む。

export type AreaId = "ushiro" | "tateyama" | "genryu" | "jonen" | "hotaka" | "south"

export interface Area {
  id: AreaId
  name: string
  color: string
  description: string
}

export interface Mountain {
  id: string
  name: string
  kana: string
  elevation: number
  lat: number
  lng: number
  area: AreaId
  prefectures: string
  trailhead: string
  note?: string
  story: string
  /** 日本語版 Wikipedia の記事名（写真の取得に使う） */
  wiki: string
}

export const AREAS: Area[] = [
  { id: "ushiro", name: "後立山連峰", color: "#f97316", description: "長野・富山県境を南北に走る稜線。白馬村・大町市から見上げる北アルプスの「顔」。" },
  { id: "tateyama", name: "立山・剱", color: "#3b82f6", description: "立山黒部アルペンルートで室堂（2450m）まで上がれる、信仰と岩の山域。" },
  { id: "genryu", name: "黒部源流", color: "#14b8a6", description: "北アルプスの最奥部。どこから入っても山中で1泊以上が必要な、静かで雄大な山域。" },
  { id: "jonen", name: "常念山脈", color: "#a855f7", description: "安曇野の西にそびえる前衛の山並み。槍・穂高を眺める「表銀座」の舞台。" },
  { id: "hotaka", name: "槍・穂高", color: "#ef4444", description: "3000m級の岩峰が連なる北アルプスの中心。拠点は上高地と新穂高。" },
  { id: "south", name: "焼岳・乗鞍", color: "#eab308", description: "北アルプスの南端。今も噴気を上げる火山の山域。" },
]

export const MOUNTAINS: Mountain[] = [
  {
    id: "hakuba", name: "白馬岳", kana: "しろうまだけ", elevation: 2932, lat: 36.7584, lng: 137.7586,
    area: "ushiro", prefectures: "長野・富山", trailhead: "猿倉（白馬大雪渓）", wiki: "白馬岳",
    story: "山名はもともと「代馬（しろうま）」。春、山肌に代掻き（しろかき）をする馬の形の雪形が現れ、田植えの合図にされていました。それに「白馬」の字が当てられ、いつしか「はくば」とも読まれるように。日本三大雪渓の白馬大雪渓とお花畑で有名です。",
  },
  {
    id: "goryu", name: "五竜岳", kana: "ごりゅうだけ", elevation: 2814, lat: 36.6588, lng: 137.7529,
    area: "ushiro", prefectures: "長野・富山", trailhead: "アルプス平（遠見尾根）", wiki: "五竜岳",
    story: "山肌に武田家の家紋「武田菱」に似た雪形が出ることから「御菱（ごりょう）」と呼ばれ、それが「五竜」に変わったという説があります。「後立山（ごたてやま）」が転じたという説も。重厚な岩の山容が魅力です。",
  },
  {
    id: "kashimayari", name: "鹿島槍ヶ岳", kana: "かしまやりがたけ", elevation: 2889, lat: 36.6247, lng: 137.7468,
    area: "ushiro", prefectures: "長野・富山", trailhead: "扇沢（柏原新道）", wiki: "鹿島槍ヶ岳",
    story: "麓の大町市鹿島の集落から、槍のようにとがって見えたことが名の由来とされます。南峰と北峰が並ぶ美しい双耳峰で、二つの頂は細い「吊尾根」で結ばれています。",
  },
  {
    id: "tsurugi", name: "剱岳", kana: "つるぎだけ", elevation: 2999, lat: 36.6235, lng: 137.6170,
    area: "tateyama", prefectures: "富山", trailhead: "室堂（別山尾根）／馬場島（早月尾根）", wiki: "剱岳",
    story: "険しさから「登ってはならない山」と恐れられ、明治まで未踏峰と思われていました。1907年、地図を作る陸軍の測量隊（柴崎芳太郎ら）がついに山頂へ。ところがそこで古い錫杖の頭と鉄剣を発見。はるか昔、すでに修験者が登っていたのです。この話は新田次郎の小説『劒岳 点の記』になり、映画化もされました。",
  },
  {
    id: "tateyama", name: "立山", kana: "たてやま", elevation: 3015, lat: 36.5761, lng: 137.6195,
    area: "tateyama", prefectures: "富山", trailhead: "室堂", note: "最高点は大汝山。主峰の雄山は3003m", wiki: "立山",
    story: "富士山・白山と並ぶ「日本三霊山」。伝説では701年、越中の国司の子・佐伯有頼が逃げた白鷹と、手負いの熊を追って山に入ると、熊は阿弥陀如来の姿に。お告げを受けた有頼が出家して開山したと伝わります。地獄谷の噴気は、かつて本当に「地獄」と信じられていました。",
  },
  {
    id: "yakushi", name: "薬師岳", kana: "やくしだけ", elevation: 2926, lat: 36.4687, lng: 137.5440,
    area: "tateyama", prefectures: "富山", trailhead: "折立", wiki: "薬師岳",
    story: "山頂に薬師如来を祀る祠があり、古くから信仰を集めた山。東側には氷河が削ったカール（圏谷）が並び、「薬師岳の圏谷群」として国の特別天然記念物に指定されています。",
  },
  {
    id: "suisho", name: "水晶岳", kana: "すいしょうだけ", elevation: 2986, lat: 36.4258, lng: 137.6030,
    area: "genryu", prefectures: "富山", trailhead: "高瀬ダム（裏銀座）／新穂高", note: "別名 黒岳", wiki: "水晶岳",
    story: "山頂付近で水晶が採れたことが名前の由来。一方で岩が黒っぽく見えるため「黒岳」の別名も。日本百名山の中でも、たどり着くのが最も大変な山のひとつです。",
  },
  {
    id: "washiba", name: "鷲羽岳", kana: "わしばだけ", elevation: 2924, lat: 36.4033, lng: 137.6064,
    area: "genryu", prefectures: "富山・長野", trailhead: "新穂高／高瀬ダム", wiki: "鷲羽岳",
    story: "鷲が羽を広げたような姿からの名と言われます。この山の南面が黒部川の源流。山頂直下には火口跡の「鷲羽池」があり、槍ヶ岳を映す景色は絶景として知られます。",
  },
  {
    id: "kurobegoro", name: "黒部五郎岳", kana: "くろべごろうだけ", elevation: 2840, lat: 36.3922, lng: 137.5401,
    area: "genryu", prefectures: "富山・岐阜", trailhead: "折立／新穂高", wiki: "黒部五郎岳",
    story: "「五郎」は人の名前ではなく、岩がゴロゴロした場所を指す「ゴーロ」から来たとされます。黒部川の源近くのゴーロ、というわけです。山頂東側の巨大なカールは北アルプス屈指の美しさ。",
  },
  {
    id: "kasa", name: "笠ヶ岳", kana: "かさがたけ", elevation: 2898, lat: 36.3170, lng: 137.5509,
    area: "genryu", prefectures: "岐阜", trailhead: "新穂高（笠新道）", wiki: "笠ヶ岳",
    story: "笠を伏せたような端正な形が名の由来。江戸時代、円空や、のちに槍ヶ岳を開く播隆が登ったと伝わる信仰の山です。槍・穂高を正面から眺められる展望台でもあります。",
  },
  {
    id: "tsubakuro", name: "燕岳", kana: "つばくろだけ", elevation: 2763, lat: 36.4006, lng: 137.7130,
    area: "jonen", prefectures: "長野", trailhead: "中房温泉（合戦尾根）", wiki: "燕岳",
    story: "白い花崗岩の砂と奇岩が並び、「北アルプスの女王」と呼ばれます。「イルカ岩」「メガネ岩」など、形に名前のついた岩探しも楽しい山。山名の由来には諸説あります。",
  },
  {
    id: "otensho", name: "大天井岳", kana: "おてんしょうだけ", elevation: 2922, lat: 36.3570, lng: 137.7067,
    area: "jonen", prefectures: "長野", trailhead: "中房温泉／一ノ沢", wiki: "大天井岳",
    story: "読み方が難しい山の代表格。ここから槍ヶ岳へ続く「喜作新道」は、大正時代に地元の猟師・小林喜作が自ら切り開いた道です。今も表銀座縦走の主要ルートとして歩かれています。",
  },
  {
    id: "jonen", name: "常念岳", kana: "じょうねんだけ", elevation: 2857, lat: 36.3255, lng: 137.7272,
    area: "jonen", prefectures: "長野", trailhead: "一ノ沢／三股", wiki: "常念岳",
    story: "昔、山から夜な夜な念仏を唱える声が聞こえ、「常に念仏」で常念坊と呼ばれた……という伝説があります。春には徳利を持ったお坊さんの雪形「常念坊」が現れます。安曇野から見える整ったピラミッド形は地域のシンボルです。",
  },
  {
    id: "yari", name: "槍ヶ岳", kana: "やりがたけ", elevation: 3180, lat: 36.3420, lng: 137.6476,
    area: "hotaka", prefectures: "長野・岐阜", trailhead: "上高地（槍沢）／新穂高", note: "日本5位の高さ", wiki: "槍ヶ岳",
    story: "天をつく穂先は「日本のマッターホルン」。1828年、越中出身の僧・播隆上人が山頂に立ち、仏像を安置して開山しました。播隆は誰もが登れるようにと、岩場に藤づるで編んだ綱をかけたと伝わります。今の鎖やハシゴの原点のような話です。",
  },
  {
    id: "okuhotaka", name: "奥穂高岳", kana: "おくほたかだけ", elevation: 3190, lat: 36.2893, lng: 137.6481,
    area: "hotaka", prefectures: "長野・岐阜", trailhead: "上高地（涸沢）／新穂高", note: "日本3位の高さ（間ノ岳と同率）", wiki: "奥穂高岳",
    story: "北アルプス最高峰で、富士山・北岳に次ぐ日本3番目の高さ。明治時代、英国人宣教師ウォルター・ウェストンが穂高や槍に登り「日本アルプス」を世界に紹介しました。上高地では今も毎年「ウェストン祭」が開かれます。秋の涸沢カールの紅葉は日本一とも。",
  },
  {
    id: "maehotaka", name: "前穂高岳", kana: "まえほたかだけ", elevation: 3090, lat: 36.2794, lng: 137.6560,
    area: "hotaka", prefectures: "長野", trailhead: "上高地（重太郎新道）", wiki: "前穂高岳",
    story: "1955年、この山の東壁で登山中のナイロンザイル（ロープ）が切れ、若い登山者が亡くなりました。「切れないはずのザイルがなぜ」と大きな論争になり、のちの安全基準づくりにつながります。この出来事は井上靖の小説『氷壁』のモデルになりました。",
  },
  {
    id: "nishihotaka", name: "西穂高岳", kana: "にしほたかだけ", elevation: 2909, lat: 36.2724, lng: 137.6234,
    area: "hotaka", prefectures: "長野・岐阜", trailhead: "新穂高ロープウェイ", wiki: "西穂高岳",
    story: "新穂高ロープウェイで標高約2150mまで一気に上がれるため、穂高の入門として人気。ただし山頂へ続く稜線は岩場の連続で、手前の「独標」で引き返す人も多い山です。",
  },
  {
    id: "yake", name: "焼岳", kana: "やけだけ", elevation: 2455, lat: 36.2268, lng: 137.5869,
    area: "south", prefectures: "長野・岐阜", trailhead: "中の湯／上高地", note: "活火山", wiki: "焼岳",
    story: "北アルプスで今も活動している火山。1915年（大正4年）の噴火で泥流が梓川をせき止め、上高地の大正池が生まれました。池に立ち枯れの木が並ぶ風景は、この噴火が作ったものです。",
  },
  {
    id: "norikura", name: "乗鞍岳", kana: "のりくらだけ", elevation: 3026, lat: 36.1063, lng: 137.5536,
    area: "south", prefectures: "長野・岐阜", trailhead: "畳平（バス）", note: "最高点は剣ヶ峰", wiki: "乗鞍岳",
    story: "馬の鞍のような山の形が名の由来。山頂近くの畳平（2702m）は日本で一番高い所にあるバスターミナルで、3000m峰としては最も登りやすい山のひとつ。剣ヶ峰には乗鞍本宮の奥宮が祀られています。",
  },
]

export const areaById = (id: AreaId) => AREAS.find((a) => a.id === id)!

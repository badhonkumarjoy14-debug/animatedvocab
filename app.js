const allLessons = {
"Lesson 1": [
    { kanji: "私", word: "わたし", romaji: "watashi", meaning: "I / আমি", readings: ["わたし"] },
    { kanji: "(お)名前", word: "(お)なまえ", romaji: "(o)namae", meaning: "name / নাম", readings: ["なまえ"] },
    { kanji: "(お)国", word: "(お)くに", romaji: "(o)kuni", meaning: "country / দেশ", readings: ["くに"] },
    { kanji: "日本", word: "にほん", romaji: "nihon", meaning: "Japan / জাপান", readings: ["にほん"] },
    { kanji: "アメリカ", word: "アメリカ", romaji: "amerika", meaning: "America / আমেরিকা", readings: ["0"] },
    { kanji: "イタリア", word: "イタリア", romaji: "itaria", meaning: "Italy / ইতালি", readings: ["0"] },
    { kanji: "オーストラリア", word: "オーストラリア", romaji: "oosutoraria", meaning: "Australia / অস্ট্রেলিয়া", readings: ["0"] },
    { kanji: "韓国", word: "かんこく", romaji: "kankoku", meaning: "Korea / কোরিয়া", readings: ["かん", "こく"] },
    { kanji: "タイ", word: "タイ", romaji: "tai", meaning: "Thailand / থাইল্যান্ড", readings: ["0"] },
    { kanji: "中国", word: "ちゅうごく", romaji: "chuugoku", meaning: "China / চীন", readings: ["ちゅう", "ごく"] },
    { kanji: "ロシア", word: "ロシア", romaji: "roshia", meaning: "Russia / রাশিয়া", readings: ["0"] },
    { kanji: "高校", word: "こうこう", romaji: "koukou", meaning: "high school / উচ্চ বিদ্যালয়", readings: ["こう", "こう"] },
    { kanji: "大学", word: "だいがく", romaji: "daigaku", meaning: "university / বিশ্ববিদ্যালয়", readings: ["だい", "がく"] },
    { kanji: "日本語学校", word: "にほんごがっこう", romaji: "nihongo gakkou", meaning: "Japanese language school / জাপানি ভাষার স্কুল", readings: ["に", "ほん", "ご", "がっ", "こう"] },
    { kanji: "(お)仕事", word: "(お)しごと", romaji: "(o)shigoto", meaning: "work/job / কাজ", readings: ["し", "ごと"] },
    { kanji: "学生", word: "がくせい", romaji: "gakusei", meaning: "student / ছাত্র", readings: ["がく", "せい"] },
    { kanji: "先生", word: "せんせい", romaji: "sensei", meaning: "teacher / শিক্ষক", readings: ["せん", "せい"] },
    { kanji: "教師", word: "きょうし", romaji: "kyoushi", meaning: "teacher (job title) / শিক্ষক", readings: ["きょう", "し"] },
    { kanji: "会社員", word: "かいしゃいん", romaji: "kaishain", meaning: "business person / ব্যবসায়ী", readings: ["かい", "しゃ", "いん"] },
    { kanji: "社員", word: "しゃいん", romaji: "shain", meaning: "company employee / কোম্পানির কর্মচারী", readings: ["しゃ", "いん"] },
    { kanji: "～さん", word: "～さん", romaji: "~san", meaning: "Mr./ Mrs./ Miss/ Ms. / মি:/ মিসেস / মিস", readings: ["0"] },
    { kanji: "～人", word: "～じん", romaji: "~jin", meaning: "nationality / জাতীয়তা", readings: ["じん"] },
    { kanji: "どちら", word: "どちら", romaji: "dochira", meaning: "which / কোনটি", readings: ["0"] },
    { kanji: "お国はどちらですか", word: "おくににどちらですか", romaji: "okuni wa dochira desu ka", meaning: "Where are you from? / আপনি কোন দেশ থেকে?", readings: ["くに"] },
    { kanji: "初めまして", word: "はじめまして", romaji: "hajimemashite", meaning: "It's a pleasure to meet you / আপনার সাথে দেখা করে আনন্দিত", readings: ["はじ"] },
    { kanji: "よろしくお願いします", word: "よろしくおねがいします", romaji: "yoroshiku onegaishimasu", meaning: "I'm looking forward to knowing you / আমি আপনাকে জানার অপেক্ষায় আছি", readings: ["ねが"] },
    { kanji: "こちらこそ", word: "こちらこそ", romaji: "kochirakoso", meaning: "Me, too / আমিও", readings: ["0"] },
    { kanji: "あのう", word: "あのう", romaji: "anou", meaning: "Ah/Um / আহ / উম", readings: ["0"] },
    { kanji: "すみません", word: "すみません", romaji: "sumimasen", meaning: "Excuse me / মাফ করবেন", readings: ["0"] },
    { kanji: "あのう、すみません", word: "あのう、すみません", romaji: "anou, sumimasen", meaning: "Ah, excuse me / আহ, মাফ করবেন", readings: ["0"] },
    { kanji: "そうですか", word: "そうてすか", romaji: "sou desu ka", meaning: "Oh, really? / ওহ, সত্যিই?", readings: ["0"] },
    { kanji: "はい", word: "はい", romaji: "hai", meaning: "Yes / হ্যাঁ", readings: ["0"] },
    { kanji: "いいえ", word: "いいえ", romaji: "iie", meaning: "No / না", readings: ["0"] },
    { kanji: "誕生日", word: "たんじょうび", romaji: "tanjoubi", meaning: "birthday / জন্মদিন", readings: ["たん", "じょう", "び"] },
    { kanji: "ブラジル", word: "ブラジル", romaji: "burajiru", meaning: "Brazil / ব্রাজিল", readings: ["0"] },
    { kanji: "～月", word: "～がつ", romaji: "~gatsu", meaning: "month / মাস", readings: ["がつ"] },
    { kanji: "～日", word: "～にち", romaji: "~nichi", meaning: "day / দিন", readings: ["にち"] },
    { kanji: "～歳", word: "～さい", romaji: "~sai", meaning: "years old / বছর বয়সী", readings: ["さい"] },
    { kanji: "いつ", word: "いつ", romaji: "itsu", meaning: "when / কখন", readings: ["0"] },
    { kanji: "趣味", word: "しゅみ", romaji: "shumi", meaning: "hobby/interest / শখ", readings: ["しゅ", "み"] },
    { kanji: "スポーツ", word: "スポーツ", romaji: "supootsu", meaning: "sports / ক্রীড়া", readings: ["0"] },
    { kanji: "サッカー", word: "サッカー", romaji: "sakkaa", meaning: "soccer / ফুটবল খেলা", readings: ["0"] },
    { kanji: "テニス", word: "テニス", romaji: "tenisu", meaning: "tennis / টেনিস", readings: ["0"] },
    { kanji: "水泳", word: "すいえい", romaji: "suiei", meaning: "swimming / সাঁতার", readings: ["すい", "えい"] },
    { kanji: "映画", word: "えいが", romaji: "eiga", meaning: "movies / চলচ্চিত্র", readings: ["えい", "が"] },
    { kanji: "音楽", word: "おんがく", romaji: "ongaku", meaning: "music / সঙ্গীত", readings: ["おん", "がく"] },
    { kanji: "読書", word: "どくしょ", romaji: "dokusho", meaning: "reading / পড়া", readings: ["どく", "しょ"] },
    { kanji: "旅行", word: "りょこう", romaji: "ryokou", meaning: "travel / ভ্রমণ", readings: ["りょ", "こう"] },
    { kanji: "料理", word: "りょうり", romaji: "ryouri", meaning: "cooking / রান্না করা", readings: ["りょう", "り"] },
    { kanji: "私の趣味は料理です", word: "わたしのしゅみはりょうりです", romaji: "watashi no shumi wa ryouri desu", meaning: "My hobby is cooking / আমার শখ রান্না করা", readings: ["わたし", "しゅ", "み", "りょう", "り"] },
    { kanji: "何", word: "なん", romaji: "nan", meaning: "what / কি", readings: ["0"] },
    { kanji: "あ（っ）", word: "あ（っ）", romaji: "a(tsu)", meaning: "Ah / অই", readings: ["0"] },
    { kanji: "わあ", word: "わあ", romaji: "waa", meaning: "Wow! / কি দারুণ!", readings: ["0"] },
    { kanji: "同じですね", word: "おなじですね", romaji: "onaji desu ne", meaning: "It's the same, isn't it? / এটি একই, তাই না?", readings: ["おな"] }
],

  "Lesson 26": [
  { kanji: "見ます、診ます", word: "みます", romaji: "mimasu", meaning: "Check, examine / দেখা, পরীক্ষা করা (ডাক্তার)", readings: ["み", "み"] },
  { kanji: "探します、捜します", word: "さがします", romaji: "sagashimasu", meaning: "Look for, search / খোঁজা, অনুসন্ধান করা", readings: ["さが", "さが"] },
  { kanji: "遅れます", word: "おくれます", romaji: "okuremasu", meaning: "Be late / দেরি হওয়া (সময়ে)", readings: ["おく"] },
  { kanji: "間に合います", word: "まにあいます", romaji: "maniaimasu", meaning: "Be in time / সময়মতো পৌঁছানো", readings: ["ま", "あ"] },
  { kanji: "やります", word: "やります", romaji: "yarimasu", stroke: "0", meaning: "Do / করা", readings: ["0"] },
  { kanji: "拾います", word: "ひろいます", romaji: "hiroimasu", meaning: "Pick up / কুড়িয়ে নেওয়া", readings: ["ひろ"] },
  { kanji: "連絡します", word: "れんらくします", romaji: "renrakushimasu", meaning: "Contact / যোগাযোগ করা", readings: ["れん", "らく"] },
  { kanji: "気分がいい", word: "きぶんがいい", romaji: "kibun ga ii", meaning: "Feel well / ভালো অনুভব করা", readings: ["き", "ぶん"] },
  { kanji: "気分が悪い", word: "きぶんがわるい", romaji: "kibun ga warui", meaning: "Feel ill / খারাপ অনুভব করা", readings: ["き", "ぶん", "わる"] },
  { kanji: "運動会", word: "うんどうかい", romaji: "undoukai", meaning: "Sports day / ক্রীড়া দিবস", readings: ["うん", "どう", "かい"] },
  { kanji: "盆踊り", word: "ぼんおどり", romaji: "bonodori", meaning: "Bon dance / বন নাচ (উৎসব)", readings: ["ぼん", "おど"] },
  { kanji: "フリーマーケット", word: "フリーマーケット", romaji: "furii maaketto", meaning: "Flea market / পুরনো জিনিসের বাজার", readings: ["0"] },
  { kanji: "場所", word: "ばしょ", romaji: "basho", meaning: "Place / জায়গা", readings: ["ば", "しょ"] },
  { kanji: "ボランティア", word: "ボランティア", romaji: "borantia", meaning: "Volunteer / স্বেচ্ছাসেবক", readings: ["0"] },
  { kanji: "財布", word: "さいふ", romaji: "saifu", meaning: "Wallet, purse / মানিব্যাগ", readings: ["さい", "ふ"] },
  { kanji: "国会議事堂", word: "こっかいぎじどう", romaji: "kokkaigijidou", meaning: "Diet Building / জাতীয় সংসদ ভবন", readings: ["こっ", "かい", "ぎ", "じ", "どう"] },
  { kanji: "平日", word: "へいじつ", romaji: "heijitsu", meaning: "Weekday / কর্মদিবস", readings: ["へい", "じつ"] },
  { kanji: "～弁", word: "～べん", romaji: "～ben", meaning: "Dialect / উপভাষা", readings: ["べん"] },
  { kanji: "今度", word: "こんど", romaji: "kondo", meaning: "Next time / পরের বার বা অন্য সময়", readings: ["こん", "ど"] },
  { kanji: "ずいぶん", word: "ずいぶん", romaji: "zuibun", meaning: "Pretty, very / খুবই", readings: ["0"] },
  { kanji: "直接", word: "ちょくせつ", romaji: "chokusetsu", meaning: "Directly / সরাসরি", readings: ["ちょく", "せつ"] },
  { kanji: "いつでも", word: "いつでも", romaji: "itsu demo", meaning: "Anytime / যেকোনো সময়", readings: ["0"] },
  { kanji: "どこでも", word: "どこでも", romaji: "doko demo", meaning: "Anywhere / যেকোনো জায়গায়", readings: ["0"] },
  { kanji: "だれでも", word: "だれでも", romaji: "dare demo", meaning: "Anybody / যে কেউ", readings: ["0"] },
  { kanji: "何でも", word: "なんでも", romaji: "nan demo", meaning: "Anything / যেকোনো কিছু", readings: ["なん"] },
  { kanji: "こんな～", word: "こんな～", romaji: "konna~", meaning: "Like this / এইরকম", readings: ["0"] },
  { kanji: "そんな～", word: "そんな～", romaji: "sonna~", meaning: "Like that / ওইরকম", readings: ["0"] },
  { kanji: "あんな～", word: "あんな～", romaji: "anna~", meaning: "Like that (over there) / সেইরকম", readings: ["0"] },
  { kanji: "片づきます", word: "かたづきます", romaji: "katadukimasu", meaning: "Tidy up / গুছিয়ে রাখা (জিনিসপত্র)", readings: ["かた"] },
  { kanji: "出します", word: "だします", romaji: "dashimasu", meaning: "Put out (garbage) / ময়লা বাইরে বের করা", readings: ["だ"] },
  { kanji: "燃えるごみ", word: "もえるごみ", romaji: "moeru gomi", meaning: "Burnable trash / পোড়ানো যায় এমন ময়লা", readings: ["も"] },
  { kanji: "置き場", word: "おきば", romaji: "okiba", meaning: "Place to put / রাখার জায়গা", readings: ["お", "ば"] },
  { kanji: "横", word: "よこ", romaji: "yoko", meaning: "Side / পাশে বা সাইড", readings: ["よこ"] },
  { kanji: "瓶", word: "びん", romaji: "bin", meaning: "Bottle / বোতল", readings: ["びん"] },
  { kanji: "缶", word: "かん", romaji: "kan", meaning: "Can / ক্যান", readings: ["かん"] },
  { kanji: "お湯", word: "おゆ", romaji: "oyu", meaning: "Hot water / গরম পানি", readings: ["ゆ"] },
  { kanji: "ガス", word: "ガス", romaji: "gasu", meaning: "Gas / গ্যাস", readings: ["0"] },
  { kanji: "～会社", word: "～がいしゃ", romaji: "～gaisha", meaning: "Company / কোম্পানি", readings: ["かい", "しゃ"] },
  { kanji: "困ったなあ", word: "こまったなあ", romaji: "komattanaa", meaning: "Trouble / কী যে করি (বিপদে পড়লে)", readings: ["こ"] },
  { kanji: "電子メール", word: "でんしメール", romaji: "denshi meeru", meaning: "E-mail / ইমেইল", readings: ["でん", "し"] },
  { kanji: "宇宙", word: "うちゅう", romaji: "uchuu", meaning: "Universe / মহাকাশ", readings: ["う", "ちゅう"] },
  { kanji: "～様", word: "～さま", romaji: "～sama", meaning: "Mr./Ms. (polite) / জনাব বা শ্রদ্ধাভাজন", readings: ["さま"] },
  { kanji: "宇宙船", word: "うちゅうせん", romaji: "uchuusen", meaning: "Spaceship / মহাকাশযান", readings: ["う", "ちゅう", "せん"] },
  { kanji: "怖い", word: "こわい", romaji: "kowai", meaning: "Scary / ভয়ংকর", readings: ["こわ"] },
  { kanji: "宇宙ステーション", word: "うちゅうステーション", romaji: "uchuu suteeshon", meaning: "Space station / মহাকাশ স্টেশন", readings: ["う", "ちゅう"] },
  { kanji: "違います", word: "ちがいます", romaji: "chigaimasu", meaning: "Be different / ভিন্ন হওয়া বা না মেলা", readings: ["ちが"] },
  { kanji: "宇宙飛行士", word: "うちゅうひこうし", romaji: "uchuuhikoushi", meaning: "Astronaut / নভোচারী", readings: ["う", "ちゅう", "ひ", "こう", "し"] }
],
  "Lesson 27": [
  { kanji: "飼います", word: "かいまず", romaji: "kaimasu", meaning: "Keep (a pet), raise (animal) / রাখা (পোষা প্রাণী), পালন করা (প্রাণী)", readings: ["か"] },
  { kanji: "走ります", word: "はしります", romaji: "hashirimasu", meaning: "Run, drive (along a road) / চালানো, ড্রাইভ করা (রাস্তায়)", readings: ["はし"] },
  { kanji: "見えます", word: "みえます", romaji: "miemasu", meaning: "Can be seen / দেখতে পারা (যেমন- পাহাড়)", readings: ["み"] },
  { kanji: "聞こえます", word: "きこえます", romaji: "kikoemasu", meaning: "Can be heard / শুনতে পারা (যেমন- শব্দ)", readings: ["き"] },
  { kanji: "できます", word: "できます", romaji: "dekimasu", meaning: "Be completed, be made / তৈরি হওয়া, সমাপ্ত হওয়া (যেমন- রাস্তা)", readings: ["0"] },
  { kanji: "開きます", word: "ひらきます", romaji: "hirakimasu", meaning: "Set up (a class), open / খোলা, চালু করা (ক্লাস)", readings: ["ひら"] },
  { kanji: "心配", word: "しんぱい", romaji: "shinpai", meaning: "Worried, anxious / দুশ্চিন্তা, উদ্বিগ্ন", readings: ["しん", "ぱい"] },
  { kanji: "ペット", word: "ペット", romaji: "petto", meaning: "Pet / পোষ্য প্রাণী", readings: ["0"] },
  { kanji: "鳥", word: "とり", romaji: "tori", meaning: "Bird / পাখি", readings: ["とり"] },
  { kanji: "声", word: "こえ", romaji: "koe", meaning: "Voice / কণ্ঠস্বর", readings: ["こえ"] },
  { kanji: "波", word: "なみ", romaji: "nami", meaning: "Wave / ঢেউ", readings: ["なみ"] },
  { kanji: "花火", word: "はなび", romaji: "hanabi", meaning: "Fireworks / আতশবাজি", readings: ["はな", "び"] },
  { kanji: "道具", word: "どうぐ", romaji: "dougu", meaning: "Tool, instrument / যন্ত্রপাতি, সরঞ্জাম", readings: ["どう", "ぐ"] },
  { kanji: "クリーニング", word: "クリーニング", romaji: "kuriiningu", meaning: "Cleaning, laundry / লন্ড্রি, পরিষ্কার", readings: ["0"] },
  { kanji: "家", word: "いえ", romaji: "ie", meaning: "House, home / বাড়ি", readings: ["いえ"] },
  { kanji: "マンション", word: "マンション", romaji: "manshon", meaning: "Apartment house / বাসাবাড়ি, ফ্ল্যাট", readings: ["0"] },
  { kanji: "キッチン", word: "キッチン", romaji: "kitchin", meaning: "Kitchen / রান্নাঘর", readings: ["0"] },
  { kanji: "教室", word: "きょうしつ", romaji: "kyoushitsu", meaning: "Classroom / শ্রেণিকক্ষ", readings: ["きょう", "しつ"] },
  { kanji: "パーテイールーム", word: "パーティールーム", romaji: "paatiiruumu", meaning: "Party room / পার্টিরুম", readings: ["0"] },
  { kanji: "方", word: "かた", romaji: "kata", meaning: "Person (polite) / ব্যক্তি", readings: ["かた"] },
  { kanji: "～後", word: "～ご", romaji: "～go", meaning: "After / পরে", readings: ["ご"] },
  { kanji: "～しか", word: "～しか", romaji: "～shika", meaning: "Only / শুধু", readings: ["0"] },
  { kanji: "ほかの", word: "ほかの", romaji: "hoka no", meaning: "Other / এছাড়া, পাশাপাশি", readings: ["0"] },
  { kanji: "はっきり", word: "はっきり", romaji: "hakkiri", meaning: "Clearly / পরিষ্কারভাবে", readings: ["0"] },
  { kanji: "休みを取ります", word: "やすみをとります", romaji: "yasumi o torimasu", meaning: "Take a holiday / ছুটি নেওয়া", readings: ["やす", "と"] },
  { kanji: "漫画", word: "まんが", romaji: "manga", meaning: "Cartoon / কার্টুন", readings: ["まん", "が"] },
  { kanji: "ロボット", word: "ロボット", romaji: "robotto", meaning: "Robot / রোবট", readings: ["0"] },
  { kanji: "家具", word: "かぐ", romaji: "kagu", meaning: "Furniture / আসবাবপত্র", readings: ["か", "ぐ"] },
  { kanji: "本棚", word: "ほんだな", romaji: "hondana", meaning: "Bookcase / বইয়ের তাক", readings: ["ほん", "だな"] },
  { kanji: "いつか", word: "いつか", romaji: "itsuka", meaning: "Someday / একদিন", readings: ["0"] },
  { kanji: "建てます", word: "たてます", romaji: "tatemasu", meaning: "Build / নির্মাণ করা", readings: ["た"] },
  { kanji: "素晴らしい", word: "すばらしい", romaji: "subarashii", meaning: "Wonderful / চমৎকার", readings: ["0"] },
  { kanji: "子供たち", word: "こどもたち", romaji: "kodomotachi", meaning: "Children / বাচ্চারা", readings: ["こ", "ども"] },
  { kanji: "大好き", word: "だいすき", romaji: "daisuki", meaning: "Like very much / খুব পছন্দ করা", readings: ["だい", "す"] },
  { kanji: "主人公", word: "しゅじんこう", romaji: "shujinkou", meaning: "Hero, heroine / নায়ক, নায়িকা", readings: ["しゅ", "じん", "こう"] },
  { kanji: "形", word: "かたち", romaji: "katachi", meaning: "Shape / আকার, আকৃতি", readings: ["かたち"] },
  { kanji: "不思議", word: "ふしぎ", romaji: "fushigi", meaning: "Fantastic, mysterious / রহস্যময়, দুর্দান্ত", readings: ["ふ", "し", "ぎ"] },
  { kanji: "ポケット", word: "ポケット", romaji: "poketto", meaning: "Pocket / পকেট", readings: ["0"] },
  { kanji: "例えば", word: "たとえは", romaji: "tatoeba", meaning: "For example / উদাহরণস্বরূপ", readings: ["たと"] },
  { kanji: "付けます", word: "つけます", romaji: "tsukemasu", meaning: "Attach, put on / সংযুক্ত করা, চালু করা", readings: ["つ"] },
  { kanji: "自由に", word: "じゆうに", romaji: "jiyuuni", meaning: "Freely / স্বাধীনভাবে", readings: ["じ", "ゆう"] },
  { kanji: "空", word: "そら", romaji: "sora", meaning: "Sky / আকাশ", readings: ["そら"] },
  { kanji: "飛びます", word: "とびます", romaji: "tobimasu", meaning: "Fly / উড়া", readings: ["と"] },
  { kanji: "昔", word: "むかし", romaji: "mukashi", meaning: "Old days, ancient times / প্রাচীনকাল, পুরোনো দিন", readings: ["むかし"] },
  { kanji: "自分", word: "じぶん", romaji: "jibun", meaning: "Oneself / নিজের", readings: ["じ", "ぶん"] },
  { kanji: "将来", word: "しょうらい", romaji: "shourai", meaning: "Future / ভবিষ্যৎ", readings: ["しょう", "らい"] },
  { kanji: "景色", word: "けしき", romaji: "keshiki", meaning: "Scenery, view / দৃশ্য", readings: ["け", "しき"] },
  { kanji: "昼間", word: "ひるま", romaji: "hiruma", meaning: "Daytime / দিনের বেলা", readings: ["ひる", "ま"] },
  { kanji: "自動販売機", word: "じどうはんばいき", romaji: "jidouhanbaiki", meaning: "Vending machine / ভেন্ডিং মেশিন", readings: ["じ", "どう", "はん", "ばい", "き"] },
  { kanji: "通信販売", word: "つうしんはんばい", romaji: "tsuushinhanbai", meaning: "Mail order / ডাকযোগে বিক্রি", readings: ["つう", "しん", "はん", "ばい"] },
  { kanji: "ほとんど", word: "ほとんど", romaji: "hotondo", meaning: "Almost all / প্রায় সব", readings: ["0"] },
  { kanji: "関西空港", word: "かんさいくうこう", romaji: "kansaikuukou", meaning: "Kansai Airport / কানসাই বিমানবন্দর", readings: ["かん", "さい", "くう", "こう"] },
  { kanji: "秋葉原", word: "あきはばら", romaji: "akihabara", meaning: "Akihabara (shopping district) / আকিহাবারা (শপিং এলাকা)", readings: ["あき", "は", "ばら"] },
  { kanji: "伊豆", word: "いず", romaji: "izu", meaning: "Izu (peninsula) / ইজু (উপদ্বীপ)", readings: ["い", "ず"] },
  { kanji: "日曜大工", word: "にちようだいく", romaji: "nichiyoubidaiku", meaning: "Sunday carpenter / রবিবারের ছুঁতার", readings: ["にち", "よう", "だい", "く"] },
  { kanji: "夢", word: "ゆめ", romaji: "yume", meaning: "Dream / স্বপ্ন", readings: ["ゆめ"] }
],
  "Lesson 28": [
  { kanji: "売れます", word: "うれます", romaji: "uremasu", meaning: "Sell, be sold / বিক্রি হওয়া", readings: ["う"] },
  { kanji: "踊ります", word: "おどります", romaji: "odorimasu", meaning: "Dance / নাচা", readings: ["おど"] },
  { kanji: "噛みます", word: "かみます", romaji: "kamimasu", meaning: "Chew, bite / চিবানো", readings: ["か"] },
  { kanji: "選びます", word: "えらびます", romaji: "erabimasu", meaning: "Choose / পছন্দ করা বা নির্বাচন করা", readings: ["えら"] },
  { kanji: "通います", word: "かよいます", romaji: "kayoimasu", meaning: "Commute / যাতায়াত করা (স্কুল/অফিসে)", readings: ["かよ"] },
  { kanji: "メモします", word: "メモします", romaji: "memo shimasu", meaning: "Take a note / নোট করা", readings: ["0"] },
  { kanji: "真面目", word: "まじめ", romaji: "majime", meaning: "Serious, earnest / গম্ভীর, নিষ্ঠাবান", readings: ["ま", "じ", "め"] },
  { kanji: "熱心", word: "ねっしん", romaji: "nesshin", meaning: "Enthusiastic / উৎসাহী", readings: ["ねっ", "しん"] },
  { kanji: "偉い", word: "えらい", romaji: "erai", meaning: "Admirable, great / মহান, প্রশংসনীয়", readings: ["えら"] },
  { kanji: "ちょうどいい", word: "ちょうどいい", romaji: "choudo ii", meaning: "Proper, just right / ঠিকঠাক", readings: ["0"] },
  { kanji: "景色", word: "けしき", romaji: "keshiki", meaning: "Scenery, view / দৃশ্য", readings: ["け", "しき"] },
  { kanji: "美容院", word: "びよういん", romaji: "biyouin", meaning: "Beauty parlor / বিউটি পার্লার", readings: ["び", "よう", "いん"] },
  { kanji: "台所", word: "だいどころ", romaji: "daidokoro", meaning: "Kitchen / রান্নাঘর", readings: ["だい", "どころ"] },
  { kanji: "経験", word: "けいけん", romaji: "keiken", meaning: "Experience / অভিজ্ঞতা", readings: ["けい", "けん"] },
  { kanji: "力", word: "ちから", romaji: "chikara", meaning: "Power, strength / শক্তি", readings: ["ちから"] },
  { kanji: "人気", word: "にんき", romaji: "ninki", meaning: "Popularity / জনপ্রিয়তা", readings: ["にん", "き"] },
  { kanji: "形", word: "かたち", romaji: "katachi", meaning: "Shape, form / আকার, আকৃতি", readings: ["かたち"] },
  { kanji: "色", word: "いろ", romaji: "iro", meaning: "Color / রঙ", readings: ["いろ"] },
  { kanji: "味", word: "あじ", romaji: "aji", meaning: "Taste / স্বাদ", readings: ["あじ"] },
  { kanji: "ガム", word: "ガム", romaji: "gamu", meaning: "Chewing gum / চুইংগাম", readings: ["0"] },
  { kanji: "品物", word: "しなもの", romaji: "shinamono", meaning: "Goods / পণ্য বা জিনিসপত্র", readings: ["しな", "もの"] },
  { kanji: "値段", word: "ねだん", romaji: "nedan", meaning: "Price / দাম", readings: ["ね", "だん"] },
  { kanji: "給料", word: "きゅうりょう", romaji: "kyuuryou", meaning: "Salary / বেতন", readings: ["きゅう", "りょう"] },
  { kanji: "ボーナス", word: "ボーナス", romaji: "boonasu", meaning: "Bonus / বোনাস", readings: ["0"] },
  { kanji: "番組", word: "ばんぐみ", romaji: "bangumi", meaning: "Program (TV/Radio) / অনুষ্ঠান", readings: ["ばん", "ぐみ"] },
  { kanji: "ドラマ", word: "ドラマ", romaji: "dorama", meaning: "Drama / নাটক", readings: ["0"] },
  { kanji: "歌手", word: "かしゅ", romaji: "kashu", meaning: "Singer / গায়ক", readings: ["か", "しゅ"] },
  { kanji: "小説", word: "しょうせつ", romaji: "shousetsu", meaning: "Novel / উপন্যাস", readings: ["しょう", "せつ"] },
  { kanji: "小説家", word: "しょうせつか", romaji: "shousetsuka", meaning: "Novelist / ঔপন্যাসিক", readings: ["しょう", "せつ", "か"] },
  { kanji: "～家", word: "～か", romaji: "～ka", meaning: "Specialist in... / বিশেষজ্ঞ", readings: ["か"] },
  { kanji: "機", word: "き", romaji: "ki", meaning: "Machine / যন্ত্র", readings: ["き"] },
  { kanji: "息子", word: "むすこ", romaji: "musuko", meaning: "(my) son / নিজের ছেলে", readings: ["むす", "こ"] },
  { kanji: "息子さん", word: "むすこさん", romaji: "musukosan", meaning: "(someone else's) son / অন্যের ছেলে", readings: ["むす", "こ"] },
  { kanji: "娘", word: "むすめ", romaji: "musume", meaning: "(my) daughter / নিজের মেয়ে", readings: ["むすめ"] },
  { kanji: "娘さん", word: "むすめさん", romaji: "musumesan", meaning: "(someone else's) daughter / অন্যের মেয়ে", readings: ["むすめ"] },
  { kanji: "自分", word: "じぶん", romaji: "jibun", meaning: "Oneself / নিজের", readings: ["じ", "ぶん"] },
  { kanji: "将来", word: "しょうらい", romaji: "shourai", meaning: "Future / ভবিষ্যৎ", readings: ["しょう", "らい"] },
  { kanji: "しばらく", word: "しばらく", romaji: "shibaraku", meaning: "A little while / কিছুক্ষণ", readings: ["0"] },
  { kanji: "大抵", word: "たいてい", romaji: "taitei", meaning: "Usually / সাধারণত", readings: ["たい", "てい"] },
  { kanji: "それに", word: "それに", romaji: "sore ni", meaning: "In addition / তদুপরি বা তাছাড়া", readings: ["0"] },
  { kanji: "それで", word: "それで", romaji: "sore de", meaning: "Therefore, so / সেই কারণে", readings: ["0"] },
  { kanji: "ちょっとお願いがあるんですが", word: "ちょっとおねがいがあるんですが", romaji: "chotto onegai ga arun desu ga", meaning: "I have a small favor to ask / আমার একটা অনুরোধ আছে", readings: ["ねが"] },
  { kanji: "実は", word: "じつは", romaji: "jitsu wa", meaning: "Actually / আসলে", readings: ["じつ"] },
  { kanji: "会話", word: "かいわ", romaji: "kaiwa", meaning: "Conversation / কথোপকথন", readings: ["かい", "わ"] },
  { kanji: "お知らせ", word: "おしらせ", romaji: "oshirase", meaning: "Notice / ঘোষণা বা নোটিশ", readings: ["し"] },
  { kanji: "参加します", word: "さんかします", romaji: "sankashimasu", meaning: "Participate / অংশগ্রহণ করা", readings: ["さん", "か"] },
  { kanji: "日にち", word: "ひにち", romaji: "hinichi", meaning: "Date / তারিখ", readings: ["ひ", "にち"] },
  { kanji: "土", word: "ど", romaji: "do", meaning: "Saturday / শনিবার", readings: ["ど"] },
  { kanji: "体育館", word: "たいいくかん", romaji: "taiikukan", meaning: "Gymnasium / ব্যায়ামাগার", readings: ["たい", "いく", "かん"] },
  { kanji: "無料", word: "むりょう", romaji: "muryou", meaning: "Free of charge / বিনামূল্যে", readings: ["む", "りょう"] },
  { kanji: "誘います", word: "さそいます", romaji: "sasoimasu", meaning: "Invite / দাওয়াত দেওয়া বা আমন্ত্রণ জানানো", readings: ["さそ"] },
  { kanji: "イベント", word: "イベント", romaji: "ibento", meaning: "Event / অনুষ্ঠান", readings: ["0"] }
],
  "Lesson 29": [
  { kanji: "開きます", word: "あきます", romaji: "akimasu", meaning: "[a door] Open / খোলা (দরজা)", readings: ["あ"] },
  { kanji: "閉まります", word: "しまります", romaji: "shimarimasu", meaning: "[a door] Close, shut / বন্ধ হওয়া (দরজা)", readings: ["し"] },
  { kanji: "つきます", word: "つきます", romaji: "tsukimasu", meaning: "[a light] come on / চালু হওয়া (লাইট)", readings: ["0"] },
  { kanji: "消えます", word: "きえます", romaji: "kiemasu", meaning: "[a light] go off, disappear / বন্ধ হওয়া (লাইট)", readings: ["き"] },
  { kanji: "壊れます", word: "こわれます", romaji: "kowaremasu", meaning: "[a chair] Break / ভেঙে যাওয়া (চেয়ার)", readings: ["こわ"] },
  { kanji: "割れます", word: "われます", romaji: "waremasu", meaning: "[a glass] Break, smash / ভেঙে যাওয়া (গ্লাস, কাপ)", readings: ["わ"] },
  { kanji: "折れます", word: "おれます", romaji: "oremasu", meaning: "[a tree] Break, snap / ভেঙে যাওয়া (গাছ)", readings: ["お"] },
  { kanji: "破れます", word: "やぶれます", romaji: "yaburemasu", meaning: "[paper] tear / ছিঁড়ে যাওয়া (কাগজ)", readings: ["やぶ"] },
  { kanji: "汚れます", word: "よごれます", romaji: "yogoremasu", meaning: "[clothes] get dirty / ময়লা হওয়া (পোশাক)", readings: ["よご"] },
  { kanji: "付きます", word: "つきまず", romaji: "tsukimasu", meaning: "[a pocket] be attached / লাগানো থাকা (পকেট)", readings: ["つ"] },
  { kanji: "外れます", word: "はずれます", romaji: "hazuremasu", meaning: "[a button] be undone / খুলে যাওয়া (বোতাম)", readings: ["はず"] },
  { kanji: "止まります", word: "とまります", romaji: "tomarimasu", meaning: "[a car] Stop, park / থামা বা দাঁড়ানো (গাড়ি)", readings: ["と"] },
  { kanji: "間違えます", word: "まちがえます", romaji: "machigaemasu", meaning: "Make a mistake / ভুল করা", readings: ["ま", "ちが"] },
  { kanji: "落とします", word: "おとします", romaji: "otoshimasu", meaning: "Drop, lose / হারিয়ে ফেলা বা পড়ে যাওয়া", readings: ["お"] },
  { kanji: "掛かります", word: "かかります", romaji: "kakarimasu", meaning: "Be locked / তালা লাগানো থাকা", readings: ["か"] },
  { kanji: "拭きます", word: "ふきます", romaji: "fukimasu", meaning: "Wipe / মোছা", readings: ["ふ"] },
  { kanji: "取り替えます", word: "とりかえます", romaji: "torikaemasu", meaning: "Change / পরিবর্তন করা", readings: ["と", "か"] },
  { kanji: "片付けます", word: "かたづけます", romaji: "katadukemasu", meaning: "Put things in order, tidy up / গুছিয়ে রাখা", readings: ["かた", "づ"] },
  { kanji: "お皿", word: "おさら", romaji: "osara", meaning: "Plate, dish / প্লেট, ডিশ", readings: ["さら"] },
  { kanji: "お茶碗", word: "おちゃわん", romaji: "ochawan", meaning: "Rice bowl / ভাতের বাটি", readings: ["ちゃ", "わん"] },
  { kanji: "コップ", word: "コップ", romaji: "koppu", meaning: "Glass, cup / কাপ, পেয়ালা", readings: ["0"] },
  { kanji: "ガラス", word: "ガラス", romaji: "garasu", meaning: "Glass (material) / কাঁচ", readings: ["0"] },
  { kanji: "袋", word: "ふくろ", romaji: "fukuro", meaning: "Bag / ব্যাগ, থলে", readings: ["ふくろ"] },
  { kanji: "書類", word: "しょるい", romaji: "shorui", meaning: "Document, papers / কাগজপত্র", readings: ["しょ", "るい"] },
  { kanji: "枝", word: "えだ", romaji: "eda", meaning: "Branch, twig / শাখা, ডাল", readings: ["えだ"] },
  { kanji: "駅員", word: "えきいん", romaji: "ekiin", meaning: "Station attendant / স্টেশন কর্মী", readings: ["えき", "いん"] },
  { kanji: "交番", word: "こうばん", romaji: "kouban", meaning: "Police box / পুলিশ বক্স", readings: ["こう", "ばん"] },
  { kanji: "スピーチ", word: "スピーチ", romaji: "supiichi", meaning: "Speech / বক্তৃতা", readings: ["0"] },
  { kanji: "返事", word: "へんじ", romaji: "henji", meaning: "Reply, answer / উত্তর", readings: ["へん", "じ"] },
  { kanji: "お先にどうぞ", word: "おさきにどうぞ", romaji: "osaki ni douzo", meaning: "After you, Go ahead please / আগে আপনি যান", readings: ["さき"] },
  { kanji: "忘れ物", word: "わすれもの", romaji: "wasuremono", meaning: "Things left behind / ভুলে যাওয়া জিনিস", readings: ["わす", "もの"] },
  { kanji: "このくらい", word: "このくらい", romaji: "kono kurai", meaning: "About this big / এই পরিমাণ বা এইটুকু", readings: ["0"] },
  { kanji: "～側", word: "～がわ", romaji: "～gawa", meaning: "～side / ～পাশ", readings: ["がわ"] },
  { kanji: "ポケット", word: "ポケット", romaji: "poketto", meaning: "Pocket / পকেট", readings: ["0"] },
  { kanji: "～辺", word: "～へん", romaji: "～hen", meaning: "Around, about / চারপাশে", readings: ["へん"] },
  { kanji: "覚えていません", word: "おぼえていません", romaji: "oboete imasen", meaning: "I don't remember / মনে নেই", readings: ["おぼ"] },
  { kanji: "網棚", word: "あみだな", romaji: "amidana", meaning: "Overhead rack / মাথার ওপরের তাক", readings: ["あみ", "だな"] },
  { kanji: "確か", word: "たしか", romaji: "tashika", meaning: "I'm pretty sure / নিশ্চিতভাবে", readings: ["たし"] },
  { kanji: "地震", word: "じしん", romaji: "jishin", meaning: "Earthquake / ভূমিকম্প", readings: ["じ", "しん"] },
  { kanji: "壁", word: "かべ", romaji: "kabe", meaning: "Wall / দেয়াল", readings: ["かべ"] },
  { kanji: "針", word: "はり", romaji: "hari", meaning: "Hands (of a clock) / ঘড়ির কাঁটা", readings: ["はり"] },
  { kanji: "指します", word: "さします", romaji: "sashimasu", meaning: "Point / নির্দেশ করা", readings: ["さ"] },
  { kanji: "駅前", word: "えきまえ", romaji: "ekimae", meaning: "Front of a station / স্টেশনের সামনে", readings: ["えき", "まえ"] },
  { kanji: "倒れます", word: "たおれます", romaji: "taoremasu", meaning: "Fall down / পড়ে যাওয়া", readings: ["たお"] },
  { kanji: "西", word: "にし", romaji: "nishi", meaning: "West / পশ্চিম", readings: ["にし"] },
  { kanji: "～の方", word: "～のほう", romaji: "～no hou", meaning: "Direction of ～ / ～এর দিক", readings: ["ほう"] },
  { kanji: "燃えます", word: "もえます", romaji: "moemasu", meaning: "Burn / পোড়া", readings: ["も"] }
],
  "Lesson 30": [
  { kanji: "貼ります", word: "はります", romaji: "harimasu", meaning: "put up, post, paste / লাগানো, আটকানো", readings: ["は"] },
  { kanji: "掛けます", word: "かけます", romaji: "kakemasu", meaning: "hang / ঝুলানো", readings: ["か"] },
  { kanji: "飾ります", word: "かざります", romaji: "kazarimasu", meaning: "display, decorate / সাজানো, প্রদর্শন করা", readings: ["かざ"] },
  { kanji: "並べます", word: "ならべます", romaji: "narabemasu", meaning: "arrange, line up / সারিবদ্ধভাবে রাখা", readings: ["なら"] },
  { kanji: "植えます", word: "うえます", romaji: "uemasu", meaning: "plant / রোপণ করা (গাছ)", readings: ["うえ"] },
  { kanji: "戻します", word: "もどします", romaji: "modoshimasu", meaning: "return, put back / ফিরিয়ে দেওয়া, আগের জায়গায় রাখা", readings: ["もど"] },
  { kanji: "まとめます", word: "まとめます", romaji: "matomemasu", meaning: "put together, summarize / গুছিয়ে রাখা, সংক্ষেপ করা", readings: ["0"] },
  { kanji: "片づけます", word: "かたづけます", romaji: "katadukemasu", meaning: "put things in order, tidy up / গুছিয়ে রাখা, সাজানো", readings: ["かた"] },
  { kanji: "しまいます", word: "しまいます", romaji: "shimaimasu", meaning: "put things away / তুলে রাখা, ভেতরে রাখা", readings: ["0"] },
  { kanji: "決めます", word: "きめます", romaji: "kimemasu", meaning: "decide / সিদ্ধান্ত নেওয়া", readings: ["き"] },
  { kanji: "知らせます", word: "しらせます", romaji: "shirasemasu", meaning: "inform / জানানো", readings: ["し"] },
  { kanji: "相談します", word: "そうだんします", romaji: "soudanshimasu", meaning: "consult, discuss / আলোচনা করা, পরামর্শ করা", readings: ["そう", "だん"] },
  { kanji: "予習します", word: "よしゅうします", romaji: "yoshuushimasu", meaning: "prepare one's lesson / পাঠের পূর্ব প্রস্তুতি নেওয়া", readings: ["よ", "しゅう"] },
  { kanji: "復習します", word: "ふくしゅうします", romaji: "fukushuushimasu", meaning: "review one's lesson / পাঠ পুনরায় পড়া (রিভিশন)", readings: ["ふく", "しゅう"] },
  { kanji: "そのままにします", word: "そのままにします", romaji: "sonomama ni shimasu", meaning: "leave things as they are / যেভাবে আছে সেভাবে রাখা", readings: ["0"] },
  { kanji: "お子さん", word: "おこさん", romaji: "okosan", meaning: "someone else's child / অন্যের সন্তান", readings: ["こ"] },
  { kanji: "授業", word: "じゅぎょう", romaji: "jugyou", meaning: "class / ক্লাস, পাঠদান", readings: ["じゅ", "ぎょう"] },
  { kanji: "講義", word: "こうぎ", romaji: "kougi", meaning: "lecture / বক্তৃতা, লেকচার", readings: ["こう", "ぎ"] },
  { kanji: "ミーティング", word: "ミーティング", romaji: "miitingu", meaning: "meeting / মিটিং, সভা", readings: ["0"] },
  { kanji: "予定", word: "よてい", romaji: "yotei", meaning: "plan, schedule / পরিকল্পনা, সময়সূচী", readings: ["よ", "てい"] },
  { kanji: "お知らせ", word: "おしらせ", romaji: "oshirase", meaning: "notice / ঘোষণা, নোটিশ", readings: ["し"] },
  { kanji: "案内書", word: "あんないしょ", romaji: "annaisho", meaning: "guidebook / নির্দেশিকা বই", readings: ["あん", "ない", "しょ"] },
  { kanji: "カレンダー", word: "カレンダー", romaji: "karendaa", meaning: "calendar / ক্যালেন্ডার", readings: ["0"] },
  { kanji: "ポスター", word: "ポスター", romaji: "posutaa", meaning: "poster / পোস্টার", readings: ["0"] },
  { kanji: "予定表", word: "よていひょう", romaji: "yoteihyou", meaning: "schedule / সূচীপত্র", readings: ["よ", "てい", "ひょう"] },
  { kanji: "ごみ箱", word: "ごみばこ", romaji: "gomibako", meaning: "trash can / ময়লা ফেলার ঝুড়ি", readings: ["はこ"] },
  { kanji: "人形", word: "にんぎょう", romaji: "ningyou", meaning: "doll / পুতুল", readings: ["にん", "ぎょう"] },
  { kanji: "花瓶", word: "かびん", romaji: "kabin", meaning: "vase / ফুলদানি", readings: ["か", "びん"] },
  { kanji: "鏡", word: "かがみ", romaji: "kagami", meaning: "mirror / আয়না", readings: ["かがみ"] },
  { kanji: "引き出し", word: "ひきだし", romaji: "hikidashi", meaning: "drawer / ড্রয়ার", readings: ["ひ", "だ"] },
  { kanji: "玄関", word: "げんかん", romaji: "genkan", meaning: "entrance / প্রবেশপথ", readings: ["げん", "かん"] },
  { kanji: "廊下", word: "ろうか", romaji: "ろうか", meaning: "corridor / বারান্দা, করিডোর", readings: ["ろう", "か"] },
  { kanji: "壁", word: "かべ", romaji: "kabe", meaning: "wall / দেয়াল", readings: ["かべ"] },
  { kanji: "池", word: "いけ", romaji: "ike", meaning: "pond / পুকুর", readings: ["いけ"] },
  { kanji: "交番", word: "こうばん", romaji: "kouban", meaning: "police box / পুলিশ বক্স", readings: ["こう", "ばん"] },
  { kanji: "元の所", word: "もとのところ", romaji: "moto no tokoro", meaning: "original place / মূল জায়গা", readings: ["もと", "ところ"] },
  { kanji: "周り", word: "まわり", romaji: "mawari", meaning: "around / চারপাশ", readings: ["まわ"] },
  { kanji: "真ん中", word: "まんなか", romaji: "mannaka", meaning: "center / মাঝখানে", readings: ["ま", "なか"] },
  { kanji: "隅", word: "すみ", romaji: "sumi", meaning: "corner / কোণা", readings: ["すみ"] },
  { kanji: "まだ", word: "まだ", romaji: "mada", meaning: "still / এখনও", readings: ["0"] },
  { kanji: "リュック", word: "リュック", romaji: "ryukku", meaning: "backpack / পিঠের ব্যাগ", readings: ["0"] },
  { kanji: "非常袋", word: "ひじょうぶくろ", romaji: "hijoubukuro", meaning: "emergency kit bag / জরুরি ব্যাগ", readings: ["ひ", "じょう", "ぶくろ"] },
  { kanji: "非常時", word: "ひじょうじ", romaji: "hijouji", meaning: "emergency / জরুরি সময়", readings: ["ひ", "じょう", "じ"] },
  { kanji: "生活します", word: "せいかつします", romaji: "seikatsushimasu", meaning: "live / জীবনযাপন করা", readings: ["せい", "かつ"] },
  { kanji: "懐中電灯", word: "かいちゅうでんとう", romaji: "kaichuudentou", meaning: "flashlight / টর্চলাইট", readings: ["かい", "ちゅう", "দের", "とう"] },
  { kanji: "～とか、～とか", word: "～とか、～とか", romaji: "~toka, ~toka", meaning: "..., ..., and so on / ...অথবা, ...ইত্যাদি", readings: ["0"] },
  { kanji: "丸い", word: "まるい", romaji: "marui", meaning: "round / গোলাকার", readings: ["まる"] },
  { kanji: "ある～", word: "ある～", romaji: "aru~", meaning: "a certain... / কোন এক...", readings: ["0"] },
  { kanji: "夢を見ます", word: "ゆめをみます", romaji: "yume o mimasu", meaning: "dream / স্বপ্ন দেখা", readings: ["ゆめ", "み"] },
  { kanji: "うれしい", word: "うれしい", romaji: "ureshii", meaning: "happy / খুশি", readings: ["0"] },
  { kanji: "嫌な", word: "いやな", romaji: "iyana", meaning: "hateful, disagreeable / অপছন্দনীয়", readings: ["いや"] },
  { kanji: "すると", word: "すると", romaji: "suruto", meaning: "then / তারপর", readings: ["0"] },
  { kanji: "目が覚めます", word: "めがさめます", romaji: "me ga samemasu", meaning: "wake up / ঘুম থেকে জাগা", readings: ["め", "さ"] }
],
  "pages_178_179": [
{"kanji": "土曜日", "word": "どようび", "romaji": "doyoubi", "meaning": "Saturday", "reading": "どようび", "sentence": "土曜日は休みです。"},
{"kanji": "作ります", "word": "つくります", "romaji": "tsukurimasu", "meaning": "make; produce", "reading": "つくります", "sentence": "ここで車を作っています。"},
{"kanji": "作文", "word": "さくぶん", "romaji": "sakubun", "meaning": "composition", "reading": "さくぶん", "sentence": "日曜日の夜、作文を書きました。"},
{"kanji": "使います", "word": "つかいます", "romaji": "tsukaimasu", "meaning": "use", "reading": "つかいます", "sentence": "このペンを使ってもいいですか。"},
{"kanji": "大使館", "word": "たいしかん", "romaji": "taishikan", "meaning": "embassy", "reading": "たいしかん", "sentence": "土曜日に、大使館に行きました。"},
{"kanji": "待ちます", "word": "まちます", "romaji": "machimasu", "meaning": "wait", "reading": "まちます", "sentence": "友だちを二時間待ちました。"},
{"kanji": "力", "word": "ちから", "romaji": "chikara", "meaning": "power; strength", "reading": "ちから", "sentence": "男は女より力があります。"},
{"kanji": "能力", "word": "のうりょく", "romaji": "nouryoku", "meaning": "ability", "reading": "のうりょく", "sentence": "今年の日本語能力試験はいつですか。"},
{"kanji": "不便", "word": "ふべん", "romaji": "fuben", "meaning": "inconvenient", "reading": "ふべん", "sentence": "ここは電気がなくて、とても不便です。"},
{"kanji": "心", "word": "こころ", "romaji": "kokoro", "meaning": "heart; mind", "reading": "こころ", "sentence": "父は心が広いです。"},
{"kanji": "心配します", "word": "しんぱいします", "romaji": "shinpai shimasu", "meaning": "worry", "reading": "しんぱいします", "sentence": "心配しないでください。"},
{"kanji": "安心します", "word": "あんしんします", "romaji": "anshin shimasu", "meaning": "be relieved", "reading": "あんしんします", "sentence": "もうだいじょうぶですから、安心してください。"},
{"kanji": "熱心", "word": "ねっしん", "romaji": "nesshin", "meaning": "eager; enthusiastic", "reading": "ねっしん", "sentence": "あの先生は、とても熱心です。"},
{"kanji": "文", "word": "ぶん", "romaji": "bun", "meaning": "sentence", "reading": "ぶん", "sentence": "この文を読んでください。"},
{"kanji": "文学", "word": "ぶんがく", "romaji": "bungaku", "meaning": "literature", "reading": "ぶんがく", "sentence": "大学で文学を勉強しました。"},
{"kanji": "文化", "word": "ぶんか", "romaji": "bunka", "meaning": "culture", "reading": "ぶんか", "sentence": "日本の文化はおもしろいです。"},
{"kanji": "文法", "word": "ぶんぽう", "romaji": "bunpou", "meaning": "grammar", "reading": "ぶんぽう", "sentence": "日本語の文法はやさしいです。"},
{"kanji": "元気", "word": "げんき", "romaji": "genki", "meaning": "healthy; well", "reading": "げんき", "sentence": "お元気ですか。"},
{"kanji": "音", "word": "おと", "romaji": "oto", "meaning": "sound", "reading": "おと", "sentence": "車の音が聞こえます。"},
{"kanji": "発音", "word": "はつおん", "romaji": "hatsuon", "meaning": "pronunciation", "reading": "はつおん", "sentence": "日本語の発音はやさしいです。"},
{"kanji": "楽しい", "word": "たのしい", "romaji": "tanoshii", "meaning": "pleasant; enjoyable", "reading": "たのしい", "sentence": "パーティーはとても楽しかったです。"},
{"kanji": "楽しみ", "word": "たのしみ", "romaji": "tanoshimi", "meaning": "pleasure (look forward to...)", "reading": "たのしみ", "sentence": "明日のデートが楽しみです。"},
{"kanji": "音楽", "word": "おんがく", "romaji": "ongaku", "meaning": "music", "reading": "おんがく", "sentence": "毎日、電車の中で音楽を聞きます。"},
{"kanji": "楽", "word": "らく", "romaji": "raku", "meaning": "easy", "reading": "らく", "sentence": "私の仕事は楽です。"},
{"kanji": "楽", "word": "らく", "romaji": "raku", "meaning": "comfortable", "reading": "らく", "sentence": "このソファは楽です。"},
{"kanji": "持ちます", "word": "もちます", "romaji": "mochimasu", "meaning": "have", "reading": "もちます", "sentence": "車を持っていますか。"},
{"kanji": "お金持ち", "word": "おかねもち", "romaji": "okanemochi", "meaning": "a rich person", "reading": "おかねもち", "sentence": "山本さんはお金持ちです。"},
{"kanji": "映画", "word": "えいが", "romaji": "eiga", "meaning": "movie; film", "reading": "えいが", "sentence": "日曜日、映画を見に行きませんか。"},
{"kanji": "計画", "word": "けいかく", "romaji": "keikaku", "meaning": "plan", "reading": "けいかく", "sentence": "社長はその計画を知っていますか。"}
],
"pages_180_181": [
{"kanji": "料理", "word": "りょうり", "romaji": "ryouri", "meaning": "cooking", "reading": "りょうり", "sentence": "母は料理が上手です。"},
{"kanji": "授業料", "word": "じゅぎょうりょう", "romaji": "jugyouryou", "meaning": "tuition", "reading": "じゅぎょうりょう", "sentence": "授業料はいくらですか。"},
{"kanji": "理由", "word": "りゆう", "romaji": "riyuu", "meaning": "reason", "reading": "りゆう", "sentence": "理由を話してください。"},
{"kanji": "無理", "word": "むり", "romaji": "muri", "meaning": "impossible", "reading": "むり", "sentence": "それは無理です。"},
{"kanji": "方", "word": "かた", "romaji": "kata", "meaning": "person (respect)", "reading": "かた", "sentence": "この方を知っていますか。"},
{"kanji": "~方", "word": "~かた", "romaji": "~kata", "meaning": "how to...; way of...", "reading": "~かた", "sentence": "書き方を教えてください。"},
{"kanji": "夕方", "word": "ゆうがた", "romaji": "yuugata", "meaning": "evening", "reading": "ゆうがた", "sentence": "明日の夕方五時に電話します。"},
{"kanji": "方", "word": "ほう", "romaji": "hou", "meaning": "direction; side", "reading": "ほう", "sentence": "右の方に行ってください。"},
{"kanji": "~台", "word": "~だい", "romaji": "~dai", "meaning": "counter for machinery", "reading": "~だい", "sentence": "私は車を二台持っています。"},
{"kanji": "台所", "word": "だいどころ", "romaji": "daidokoro", "meaning": "kitchen", "reading": "だいどころ", "sentence": "母は今、台所で料理をしています。"},
{"kanji": "台風", "word": "たいふう", "romaji": "taifuu", "meaning": "typhoon", "reading": "たいふう", "sentence": "来週、台風が来ます。"},
{"kanji": "字", "word": "じ", "romaji": "ji", "meaning": "letter", "reading": "じ", "sentence": "この字の読み方を知っていますか。"},
{"kanji": "ローマ字", "word": "ローマじ", "romaji": "roomaji", "meaning": "romaji; roman letters", "reading": "ローマじ", "sentence": "ローマ字の文は読みにくいです。"},
{"kanji": "漢字", "word": "かんじ", "romaji": "kanji", "meaning": "kanji; Chinese character", "reading": "かんじ", "sentence": "漢字はおもしろいです。"},
{"kanji": "主人", "word": "しゅじん", "romaji": "shujin", "meaning": "husband", "reading": "しゅじん", "sentence": "主人はアメリカにいます。"},
{"kanji": "以外", "word": "いがい", "romaji": "igai", "meaning": "except (for)", "reading": "いがい", "sentence": "金曜以外は時間があります。"},
{"kanji": "以内", "word": "いない", "romaji": "inai", "meaning": "within", "reading": "いない", "sentence": "千字以内の作文を書いてください。"},
{"kanji": "以上", "word": "いじょう", "romaji": "ijou", "meaning": "... or more than", "reading": "いじょう", "sentence": "三十分以上待ちました。"},
{"kanji": "以下", "word": "いか", "romaji": "ika", "meaning": "... or less than", "reading": "いか", "sentence": "十二歳以下は千円です。"},
{"kanji": "去年", "word": "きょねん", "romaji": "kyonen", "meaning": "last year", "reading": "きょねん", "sentence": "去年の夏に日本に来ました。"},
{"kanji": "正しい", "word": "ただしい", "romaji": "tadashii", "meaning": "right; correct", "reading": "ただしい", "sentence": "この漢字は正しいですか。"},
{"kanji": "正月", "word": "しょうがつ", "romaji": "shougatsu", "meaning": "the New Year", "reading": "しょうがつ", "sentence": "毎年、正月にハワイに行きます。"},
{"kanji": "山田", "word": "やまだ", "romaji": "Yamada", "meaning": "Yamada (surname)", "reading": "やまだ", "sentence": "こちらは山田さんです。"},
{"kanji": "田中", "word": "たなか", "romaji": "Tanaka", "meaning": "Tanaka (surname)", "reading": "たなか", "sentence": "あちらは田中さんです。"},
{"kanji": "同じ", "word": "おなじ", "romaji": "onaji", "meaning": "same", "reading": "おなじ", "sentence": "私の車は田中さんのと同じです。"},
{"kanji": "早い", "word": "はやい", "romaji": "hayai", "meaning": "early (adj.)", "reading": "はやい", "sentence": "「朝6時に来てください」、「早いですね」"},
{"kanji": "早く", "word": "はやく", "romaji": "hayaku", "meaning": "early (adv.)", "reading": "はやく", "sentence": "私は毎朝早く起きます。"},
{"kanji": "明るい", "word": "あかるい", "romaji": "akarui", "meaning": "bright", "reading": "あかるい", "sentence": "この店は明るいですね。"},
{"kanji": "明日", "word": "あした/あす", "romaji": "ashita / asu", "meaning": "tomorrow", "reading": "あした/あす", "sentence": "明日の朝早く出かけます。"},
{"kanji": "説明します", "word": "せつめいします", "romaji": "setsumei shimasu", "meaning": "explain", "reading": "せつめいします", "sentence": "日本語で説明してください。"}
],
"pages_182_183": [
{"kanji": "牛", "word": "うし", "romaji": "ushi", "meaning": "cow; bull; cattle", "reading": "うし", "sentence": "あそこに牛がたくさんいます。"},
{"kanji": "牛乳", "word": "ぎゅうにゅう", "romaji": "gyuunyuu", "meaning": "milk", "reading": "ぎゅうにゅう", "sentence": "毎朝、牛乳を飲みます。"},
{"kanji": "肉", "word": "にく", "romaji": "niku", "meaning": "meat", "reading": "にく", "sentence": "肉より魚の方が好きです。"},
{"kanji": "牛肉", "word": "ぎゅうにく", "romaji": "gyuuniku", "meaning": "beef", "reading": "ぎゅうにく", "sentence": "スーパーで牛肉を買いました。"},
{"kanji": "豚肉", "word": "ぶたにく", "romaji": "butaniku", "meaning": "pork", "reading": "ぶたにく", "sentence": "豚肉の料理が好きです。"},
{"kanji": "世話", "word": "せわ", "romaji": "sewa", "meaning": "care", "reading": "せわ", "sentence": "いつもお世話になっています。"},
{"kanji": "世界", "word": "せかい", "romaji": "sekai", "meaning": "world", "reading": "せかい", "sentence": "あれは世界一高いビルです。"},
{"kanji": "仕方がない", "word": "しかたがない", "romaji": "shikata ga nai", "meaning": "It can't be helped.", "reading": "しかたがない", "sentence": "仕方がありませんね。"},
{"kanji": "事", "word": "こと", "romaji": "koto", "meaning": "thing; matter", "reading": "こと", "sentence": "その事を知っていましたか。"},
{"kanji": "仕事", "word": "しごと", "romaji": "shigoto", "meaning": "work", "reading": "しごと", "sentence": "今日は仕事がたくさんあります。"},
{"kanji": "火事", "word": "かじ", "romaji": "kaji", "meaning": "fire", "reading": "かじ", "sentence": "火事です！119番に電話してください。"},
{"kanji": "食事", "word": "しょくじ", "romaji": "shokuji", "meaning": "meal", "reading": "しょくじ", "sentence": "明日、食事に行きませんか。"},
{"kanji": "大事", "word": "だいじ", "romaji": "daiji", "meaning": "important", "reading": "だいじ", "sentence": "明日、大事な会議があります。"},
{"kanji": "工事", "word": "こうじ", "romaji": "kouji", "meaning": "construction", "reading": "こうじ", "sentence": "ガスの工事はいつからですか。"},
{"kanji": "工事中", "word": "こうじちゅう", "romaji": "koujichuu", "meaning": "under construction", "reading": "こうじちゅう", "sentence": "ここは今工事中です。"},
{"kanji": "場所", "word": "ばしょ", "romaji": "basho", "meaning": "place", "reading": "ばしょ", "sentence": "場所と時間は後でメールします。"},
{"kanji": "工場", "word": "こうじょう", "romaji": "koujou", "meaning": "factory", "reading": "こうじょう", "sentence": "あれはビール工場です。"},
{"kanji": "ゴルフ場", "word": "ゴルフじょう", "romaji": "gorufujou", "meaning": "golf course", "reading": "ゴルフじょう", "sentence": "広いゴルフ場ですね。"},
{"kanji": "ボーリング場", "word": "ボーリングじょう", "romaji": "booringujou", "meaning": "bowling alley", "reading": "ボーリングじょう", "sentence": "きれいなボーリング場ですね。"},
{"kanji": "駐車場", "word": "ちゅうしゃじょう", "romaji": "chuushajou", "meaning": "car park; parking lot", "reading": "ちゅうしゃじょう", "sentence": "この近くに駐車場がありますか。"},
{"kanji": "会場", "word": "かいじょう", "romaji": "kaijou", "meaning": "meeting place; hall", "reading": "かいじょう", "sentence": "パーティーの会場はどこですか。"},
{"kanji": "~屋", "word": "~や", "romaji": "~ya", "meaning": "... store/shop", "reading": "~や", "sentence": "本屋で新聞を買いました。"},
{"kanji": "八百屋", "word": "やおや", "romaji": "yaoya", "meaning": "vegetable store", "reading": "やおや", "sentence": "八百屋でりんごを三つ買いました。"},
{"kanji": "屋上", "word": "おくじょう", "romaji": "okujou", "meaning": "the roof top", "reading": "おくじょう", "sentence": "屋上でバーベキューをしましょう。"},
{"kanji": "旅行", "word": "りょこう", "romaji": "ryokou", "meaning": "travel", "reading": "りょこう", "sentence": "ヨーロッパを旅行したいです。"},
{"kanji": "旅館", "word": "りょかん", "romaji": "ryokan", "meaning": "Japanese inn", "reading": "りょかん", "sentence": "旅館で日本料理を食べました。"},
{"kanji": "動きます", "word": "うごきます", "romaji": "ugokimasu", "meaning": "move", "reading": "うごきます", "sentence": "動かないでください。"},
{"kanji": "自動車", "word": "じどうしゃ", "romaji": "jidousha", "meaning": "car", "reading": "じどうしゃ", "sentence": "子どもは自動車のおもちゃが好きです。"},
{"kanji": "強い", "word": "つよい", "romaji": "tsuyoi", "meaning": "strong", "reading": "つよい", "sentence": "あの人は力が強いです。"},
{"kanji": "勉強します", "word": "べんきょうします", "romaji": "benkyou shimasu", "meaning": "study", "reading": "べんきょうします", "sentence": "毎日一時間以上勉強します。"},
{"kanji": "考えます", "word": "かんがえます", "romaji": "kangaemasu", "meaning": "think; consider", "reading": "かんがえます", "sentence": "よく考えてから電話します。"}
],
"pages_184_185": [
{"kanji": "送ります", "word": "おくります", "romaji": "okurimasu", "meaning": "send", "reading": "おくります", "sentence": "今朝、会社にFAXを送りました。"},
{"kanji": "売ります", "word": "うります", "romaji": "urimasu", "meaning": "sell (vt.)", "reading": "うります", "sentence": "どこで新聞を売っていますか。"},
{"kanji": "売り場", "word": "うりば", "romaji": "uriba", "meaning": "selling place", "reading": "うりば", "sentence": "カメラ売り場はどこですか。"},
{"kanji": "売れます", "word": "うれます", "romaji": "uremasu", "meaning": "sell (vi.)", "reading": "うれます", "sentence": "今年はビールが売れませんでした。"},
{"kanji": "始めます", "word": "はじめます", "romaji": "hajimemasu", "meaning": "start; begin (vt.)", "reading": "はじめます", "sentence": "九時に仕事を始めます。"},
{"kanji": "始まります", "word": "はじまります", "romaji": "hajimarimasu", "meaning": "start; begin (vi.)", "reading": "はじまります", "sentence": "パーティーはもう始まりましたか。"},
{"kanji": "終わります", "word": "おわります", "romaji": "owarimasu", "meaning": "finish; end", "reading": "おわります", "sentence": "今、レッスンが終わりました。"},
{"kanji": "終わり", "word": "おわり", "romaji": "owari", "meaning": "the end", "reading": "おわり", "sentence": "八月の終わりに旅行に行きます。"},
{"kanji": "時計", "word": "とけい", "romaji": "tokei", "meaning": "watch; clock", "reading": "とけい", "sentence": "ハワイに行った時、この時計を買いました。"},
{"kanji": "計画", "word": "けいかく", "romaji": "keikaku", "meaning": "plan", "reading": "けいかく", "sentence": "この計画についてどう思いますか。"},
{"kanji": "兄", "word": "あに", "romaji": "ani", "meaning": "(my) elder brother", "reading": "あに", "sentence": "兄は中学校の先生です。"},
{"kanji": "お兄さん", "word": "おにいさん", "romaji": "oniisan", "meaning": "(someone's) elder brother", "reading": "おにいさん", "sentence": "お兄さんはいますか。"},
{"kanji": "弟", "word": "おとうと", "romaji": "otouto", "meaning": "(my) younger brother", "reading": "おとうと", "sentence": "弟が二人います。"},
{"kanji": "弟さん", "word": "おとうとさん", "romaji": "otoutosan", "meaning": "(someone's) younger brother", "reading": "おとうとさん", "sentence": "弟さんは何歳ですか。"},
{"kanji": "兄弟", "word": "きょうだい", "romaji": "kyoudai", "meaning": "brothers", "reading": "きょうだい", "sentence": "兄弟は何人いますか。"},
{"kanji": "姉", "word": "あね", "romaji": "ane", "meaning": "(my) elder sister", "reading": "あね", "sentence": "日曜日、姉と映画を見に行きました。"},
{"kanji": "お姉さん", "word": "おねえさん", "romaji": "oneesan", "meaning": "(someone's) elder sister", "reading": "おねえさん", "sentence": "お姉さんはお元気ですか。"},
{"kanji": "妹", "word": "いもうと", "romaji": "imouto", "meaning": "(my) younger sister", "reading": "いもうと", "sentence": "妹は料理が上手です。"},
{"kanji": "妹さん", "word": "いもうとさん", "romaji": "imoutosan", "meaning": "(someone's) younger sister", "reading": "いもうとさん", "sentence": "妹さんのお仕事は何ですか。"},
{"kanji": "代わりに", "word": "かわりに", "romaji": "kawari ni", "meaning": "on behalf of ...", "reading": "かわりに", "sentence": "私の代わりに中山さんが行きます。"},
{"kanji": "時代", "word": "じだい", "romaji": "jidai", "meaning": "time; period", "reading": "じだい", "sentence": "学生時代、よく旅行しました。"},
{"kanji": "六十年代", "word": "ろくじゅうねんだい", "romaji": "rokujuu nendai", "meaning": "the 60's", "reading": "ろくじゅうねんだい", "sentence": "六十年代の音楽をよく聞きます。"},
{"kanji": "~代", "word": "~だい", "romaji": "~dai", "meaning": "charge; fee", "reading": "~だい", "sentence": "今月の電気代は高かったです。"},
{"kanji": "用", "word": "よう", "romaji": "you", "meaning": "business; something to do", "reading": "よう", "sentence": "用があるので、早く帰ります。"},
{"kanji": "用事", "word": "ようじ", "romaji": "youji", "meaning": "business; something to do", "reading": "ようじ", "sentence": "明日は、用事があります。"},
{"kanji": "自分", "word": "じぶん", "romaji": "jibun", "meaning": "oneself", "reading": "じぶん", "sentence": "この時計は自分で買いました。"},
{"kanji": "自動車", "word": "じどうしゃ", "romaji": "jidousha", "meaning": "car", "reading": "じどうしゃ", "sentence": "子どもに自動車のおもちゃを買いました。"},
{"kanji": "地下", "word": "ちか", "romaji": "chika", "meaning": "underground; basement", "reading": "ちか", "sentence": "肉売り場は地下です。"},
{"kanji": "地震", "word": "じしん", "romaji": "jishin", "meaning": "earthquake", "reading": "じしん", "sentence": "今朝、大きい地震がありました。"},
{"kanji": "図", "word": "ず", "romaji": "zu", "meaning": "drawing; diagram; chart; figure", "reading": "ず", "sentence": "図を見て考えてください。"},
{"kanji": "地図", "word": "ちず", "romaji": "chizu", "meaning": "map", "reading": "ちず", "sentence": "地図を見て友だちの家に行きました。"}
],
"pages_186_187": [
{"kanji": "旅館", "word": "りょかん", "romaji": "ryokan", "meaning": "Japanese inn", "reading": "りょかん", "sentence": "旅館までの地図をFAXしてください。"},
{"kanji": "大使館", "word": "たいしかん", "romaji": "taishikan", "meaning": "embassy", "reading": "たいしかん", "sentence": "来週、大使館に行かなければなりません。"},
{"kanji": "図書館", "word": "としょかん", "romaji": "toshokan", "meaning": "library", "reading": "としょかん", "sentence": "その図書館には日本語のテキストもあります。"},
{"kanji": "映画館", "word": "えいがかん", "romaji": "eigakan", "meaning": "movie theater", "reading": "えいがかん", "sentence": "妹と六本木の映画館に行きました。"},
{"kanji": "美術館", "word": "びじゅつかん", "romaji": "bijutsukan", "meaning": "art gallery; museum of art", "reading": "びじゅつかん", "sentence": "美術館に行きませんか。"},
{"kanji": "英語", "word": "えいご", "romaji": "eigo", "meaning": "English (language)", "reading": "えいご", "sentence": "英語が話せますか。"},
{"kanji": "英会話", "word": "えいかいわ", "romaji": "eikaiwa", "meaning": "English conversation", "reading": "えいかいわ", "sentence": "週に一回、英会話学校に行きます。"},
{"kanji": "鉄", "word": "てつ", "romaji": "tetsu", "meaning": "iron", "reading": "てつ", "sentence": "これは鉄ですか。プラスチックですか。"},
{"kanji": "地下鉄", "word": "ちかてつ", "romaji": "chikatetsu", "meaning": "subway; underground", "reading": "ちかてつ", "sentence": "毎日、地下鉄で会社に行きます。"},
{"kanji": "町", "word": "まち", "romaji": "machi", "meaning": "town", "reading": "まち", "sentence": "私はカリフォルニアの小さい町で生まれました。"},
{"kanji": "東京", "word": "とうきょう", "romaji": "Toukyou", "meaning": "Tokyo", "reading": "とうきょう", "sentence": "東京は人も車も多いです。"},
{"kanji": "味", "word": "あじ", "romaji": "aji", "meaning": "taste; flavor", "reading": "あじ", "sentence": "どんな味がしますか。"},
{"kanji": "意味", "word": "いみ", "romaji": "imi", "meaning": "meaning", "reading": "いみ", "sentence": "「工事中」ってどういう意味ですか。"},
{"kanji": "一度", "word": "いちど", "romaji": "ichido", "meaning": "once", "reading": "いちど", "sentence": "もう一度言ってください。"},
{"kanji": "今度", "word": "こんど", "romaji": "kondo", "meaning": "next time", "reading": "こんど", "sentence": "今度の日曜日、食事に行きませんか。"},
{"kanji": "今度", "word": "こんど", "romaji": "kondo", "meaning": "some time", "reading": "こんど", "sentence": "今度、私の家に来ませんか。"},
{"kanji": "今度", "word": "こんど", "romaji": "kondo", "meaning": "this time", "reading": "こんど", "sentence": "今度のテストはよくできました。"},
{"kanji": "二十五度", "word": "にじゅうごど", "romaji": "nijuugo-do", "meaning": "25 degrees", "reading": "にじゅうごど", "sentence": "今日は二十五度ぐらいです。"},
{"kanji": "風", "word": "かぜ", "romaji": "kaze", "meaning": "wind", "reading": "かぜ", "sentence": "今日は風が強いですね。"},
{"kanji": "台風", "word": "たいふう", "romaji": "taifuu", "meaning": "typhoon", "reading": "たいふう", "sentence": "夏は台風が多いです。"},
{"kanji": "洋服", "word": "ようふく", "romaji": "youfuku", "meaning": "clothes", "reading": "ようふく", "sentence": "姉は洋服をたくさん持っています。"},
{"kanji": "洋食", "word": "ようしょく", "romaji": "youshoku", "meaning": "Western food", "reading": "ようしょく", "sentence": "妹は洋食が好きです。"},
{"kanji": "西洋", "word": "せいよう", "romaji": "seiyou", "meaning": "the West; Western", "reading": "せいよう", "sentence": "西洋の文学を勉強しています。"},
{"kanji": "お茶", "word": "おちゃ", "romaji": "ocha", "meaning": "tea", "reading": "おちゃ", "sentence": "お茶を飲みませんか。"},
{"kanji": "茶わん", "word": "ちゃわん", "romaji": "chawan", "meaning": "(rice) bowl", "reading": "ちゃわん", "sentence": "この古い茶わんは三万円で買いました。"},
{"kanji": "鳥", "word": "とり", "romaji": "tori", "meaning": "bird", "reading": "とり", "sentence": "木の上に鳥がたくさんいます。"},
{"kanji": "小鳥", "word": "ことり", "romaji": "kotori", "meaning": "small bird", "reading": "ことり", "sentence": "友だちの家に白い小鳥がいます。"},
{"kanji": "食堂", "word": "しょくどう", "romaji": "shokudou", "meaning": "dining room", "reading": "しょくどう", "sentence": "毎日、会社の食堂で昼ごはんを食べます。"},
{"kanji": "教室", "word": "きょうしつ", "romaji": "kyoushitsu", "meaning": "classroom", "reading": "きょうしつ", "sentence": "この学校の教室は広くてきれいです。"},
{"kanji": "会議室", "word": "かいぎしつ", "romaji": "kaigishitsu", "meaning": "meeting room", "reading": "かいぎしつ", "sentence": "今、この会議室は空いていますか。"},
{"kanji": "洋室", "word": "ようしつ", "romaji": "youshitsu", "meaning": "Western-style room", "reading": "ようしつ", "sentence": "その旅館に洋室がありますか。"},
{"kanji": "色", "word": "いろ", "romaji": "iro", "meaning": "color", "reading": "いろ", "sentence": "明るい色のカーテンがほしいです。"},
{"kanji": "茶色", "word": "ちゃいろ", "romaji": "chairo", "meaning": "brown", "reading": "ちゃいろ", "sentence": "茶色のブーツを買いました。"}
],
"pages_188_189": [
{"kanji":"青い","word":"あおい","romaji":"aoi","meaning":"blue (adj.)","reading":"あおい","sentence":"目が青いねこを見ました。"},
{"kanji":"青","word":"あお","romaji":"ao","meaning":"blue (noun)","reading":"あお","sentence":"信号(traffic light)が青になりました。"},
{"kanji":"黒い","word":"くろい","romaji":"kuroi","meaning":"black (adj.)","reading":"くろい","sentence":"黒いペンで書いてください。"},
{"kanji":"黒","word":"くろ","romaji":"kuro","meaning":"black (noun)","reading":"くろ","sentence":"私は色は黒が好きです。"},
{"kanji":"品川","word":"しながわ","romaji":"Shinagawa","meaning":"Shinagawa (a name of town)","reading":"しながわ","sentence":"兄は品川に住んでいます。"},
{"kanji":"食料品","word":"しょくりょうひん","romaji":"shokuryouhin","meaning":"foodstuffs; groceries","reading":"しょくりょうひん","sentence":"一週間に一回、食料品を買います。"},
{"kanji":"物","word":"もの","romaji":"mono","meaning":"object; article","reading":"もの","sentence":"今一番ほしい物は何ですか。"},
{"kanji":"品物","word":"しなもの","romaji":"shinamono","meaning":"goods; selling item","reading":"しなもの","sentence":"この店は品物が多いです。"},
{"kanji":"買い物","word":"かいもの","romaji":"kaimono","meaning":"shopping","reading":"かいもの","sentence":"外国に行くと、いつもたくさん買い物します。"},
{"kanji":"食べ物","word":"たべもの","romaji":"tabemono","meaning":"food","reading":"たべもの","sentence":"何か食べ物を買って来てください。"},
{"kanji":"飲み物","word":"のみもの","romaji":"nomimono","meaning":"drink; beverage","reading":"のみもの","sentence":"飲み物は何がいいですか。"},
{"kanji":"動物","word":"どうぶつ","romaji":"doubutsu","meaning":"animal","reading":"どうぶつ","sentence":"くじら(whale)は魚じゃなくて、動物です。"},
{"kanji":"注射","word":"ちゅうしゃ","romaji":"chuusha","meaning":"injection","reading":"ちゅうしゃ","sentence":"明日、注射をしなければなりません。"},
{"kanji":"用意","word":"ようい","romaji":"youi","meaning":"preparation","reading":"ようい","sentence":"旅行の用意はできましたか。"},
{"kanji":"意見","word":"いけん","romaji":"iken","meaning":"opinion","reading":"いけん","sentence":"何も意見がなければ、これで終わりです。"},
{"kanji":"注意します","word":"ちゅういします","romaji":"chuui shimasu","meaning":"pay attention; take care","reading":"ちゅういします","sentence":"車に注意してください。"},
{"kanji":"注意します","word":"ちゅういします","romaji":"chuui shimasu","meaning":"advise; warn","reading":"ちゅういします","sentence":"たばこを吸っている人に注意しました。"},
{"kanji":"意味","word":"いみ","romaji":"imi","meaning":"meaning","reading":"いみ","sentence":"「ひさしぶり」ってどういう意味ですか。"},
{"kanji":"医学","word":"いがく","romaji":"igaku","meaning":"medical science; medicine","reading":"いがく","sentence":"大学で西洋医学を勉強しました。"},
{"kanji":"者","word":"もの","romaji":"mono","meaning":"person (humble)","reading":"もの","sentence":"会社の者がそちらにお電話します。"},
{"kanji":"医者","word":"いしゃ","romaji":"isha","meaning":"doctor","reading":"いしゃ","sentence":"子どもの時、医者になりたかったです。"},
{"kanji":"病気","word":"びょうき","romaji":"byouki","meaning":"sickness; illness; disease","reading":"びょうき","sentence":"先週、病気で会社を休みました。"},
{"kanji":"病院","word":"びょういん","romaji":"byouin","meaning":"hospital","reading":"びょういん","sentence":"病院に行くので、早く帰ります。"},
{"kanji":"入院します","word":"にゅういんします","romaji":"nyuuin shimasu","meaning":"be hospitalized","reading":"にゅういんします","sentence":"妹は今、入院しています。"},
{"kanji":"退院します","word":"たいいんします","romaji":"taiin shimasu","meaning":"leave hospital","reading":"たいいんします","sentence":"妹は来週、退院できると思います。"},
{"kanji":"急ぎます","word":"いそぎます","romaji":"isogimasu","meaning":"hurry","reading":"いそぎます","sentence":"時間がないので急いでください。"},
{"kanji":"急行","word":"きゅうこう","romaji":"kyuukou","meaning":"express","reading":"きゅうこう","sentence":"今度の電車は品川行き(bound for~)の急行です。"},
{"kanji":"急に","word":"きゅうに","romaji":"kyuu ni","meaning":"suddenly","reading":"きゅうに","sentence":"急に円が高くなりました。"},
{"kanji":"春","word":"はる","romaji":"haru","meaning":"spring","reading":"はる","sentence":"毎年、春に花見をします。"},
{"kanji":"夏","word":"なつ","romaji":"natsu","meaning":"summer","reading":"なつ","sentence":"今年の夏に会社でハワイに行きます。"},
{"kanji":"夏休み","word":"なつやすみ","romaji":"natsuyasumi","meaning":"summer vacation","reading":"なつやすみ","sentence":"来週から夏休みが始まります。"},
{"kanji":"秋","word":"あき","romaji":"aki","meaning":"fall; autumn","reading":"あき","sentence":"去年の秋に友だちとキャンプをしました。"}
],
"pages_190_191": [
{"kanji":"冬","word":"ふゆ","romaji":"fuyu","meaning":"winter","reading":"ふゆ","sentence":"毎年、冬にカナダにスキーに行きます。"},
{"kanji":"親","word":"おや","romaji":"oya","meaning":"parent","reading":"おや","sentence":"私の親は医者です。"},
{"kanji":"切ります","word":"きります","romaji":"kirimasu","meaning":"cut","reading":"きります","sentence":"料理をしている時、手を切りました。"},
{"kanji":"切手","word":"きって","romaji":"kitte","meaning":"stamp","reading":"きって","sentence":"手紙を送りたいので、切手を買って来てください。"},
{"kanji":"親切","word":"しんせつ","romaji":"shinsetsu","meaning":"kind","reading":"しんせつ","sentence":"その店の人たちはとても親切です。"},
{"kanji":"大切","word":"たいせつ","romaji":"taisetsu","meaning":"important","reading":"たいせつ","sentence":"毎日、勉強することが大切です。"},
{"kanji":"特に","word":"とくに","romaji":"toku ni","meaning":"specially","reading":"とくに","sentence":"この映画は特におもしろいですよ。"},
{"kanji":"特急","word":"とっきゅう","romaji":"tokkyuu","meaning":"special express","reading":"とっきゅう","sentence":"急行より特急の方が早いです。"},
{"kanji":"別れます","word":"わかれます","romaji":"wakaremasu","meaning":"part; separate","reading":"わかれます","sentence":"三日前にボーイフレンドと別れました。"},
{"kanji":"別","word":"べつ","romaji":"betsu","meaning":"another; different","reading":"べつ","sentence":"今日は雨ですから別の日にしましょう。"},
{"kanji":"別","word":"べつ","romaji":"betsu","meaning":"separately","reading":"べつ","sentence":"食べ物と飲み物は別に入れてください。"},
{"kanji":"特別","word":"とくべつ","romaji":"tokubetsu","meaning":"special","reading":"とくべつ","sentence":"今日は特別な日ですから、ケーキを買いました。"},
{"kanji":"写します","word":"うつします","romaji":"utsushimasu","meaning":"take; photograph","reading":"うつします","sentence":"これはデジカメで写しました。"},
{"kanji":"真ん中","word":"まんなか","romaji":"mannaka","meaning":"middle; center","reading":"まんなか","sentence":"テーブルの真ん中に花があります。"},
{"kanji":"写真","word":"しゃしん","romaji":"shashin","meaning":"photograph","reading":"しゃしん","sentence":"今度、兄弟の写真を見せてください。"},
{"kanji":"運びます","word":"はこびます","romaji":"hakobimasu","meaning":"carry; transport","reading":"はこびます","sentence":"買った物を車まで運んでください。"},
{"kanji":"運","word":"うん","romaji":"un","meaning":"luck","reading":"うん","sentence":"中山さんは運がいい人だと思います。"},
{"kanji":"運動します","word":"うんどうします","romaji":"undou shimasu","meaning":"exercise","reading":"うんどうします","sentence":"毎朝、運動してから会社に行きます。"},
{"kanji":"転びます","word":"ころびます","romaji":"korobimasu","meaning":"fall down","reading":"ころびます","sentence":"道で転んで、足にけがをしました。"},
{"kanji":"自転車","word":"じてんしゃ","romaji":"jitensha","meaning":"bicycle","reading":"じてんしゃ","sentence":"新しい自転車がほしいです。"},
{"kanji":"運転します","word":"うんてんします","romaji":"unten shimasu","meaning":"drive","reading":"うんてんします","sentence":"父も母も車を運転します。"},
{"kanji":"運転手","word":"うんてんしゅ","romaji":"untenshu","meaning":"driver","reading":"うんてんしゅ","sentence":"兄の仕事はタクシーの運転手です。"},
{"kanji":"質問","word":"しつもん","romaji":"shitsumon","meaning":"question","reading":"しつもん","sentence":"何か質問がありますか。"},
{"kanji":"問題","word":"もんだい","romaji":"mondai","meaning":"question","reading":"もんだい","sentence":"テストの問題は三つあります。"},
{"kanji":"問題","word":"もんだい","romaji":"mondai","meaning":"problem","reading":"もんだい","sentence":"問題があったらメールをください。"},
{"kanji":"宿題","word":"しゅくだい","romaji":"shukudai","meaning":"homework","reading":"しゅくだい","sentence":"宿題をする時間がありませんでした。"},
{"kanji":"答えます","word":"こたえます","romaji":"kotaemasu","meaning":"answer (verb)","reading":"こたえます","sentence":"私の質問に答えてください。"},
{"kanji":"答え","word":"こたえ","romaji":"kotae","meaning":"answer (noun)","reading":"こたえ","sentence":"その問題の答えがわかりますか。"},
{"kanji":"教えます","word":"おしえます","romaji":"oshiemasu","meaning":"teach","reading":"おしえます","sentence":"姉は高校で英語を教えています。"},
{"kanji":"教室","word":"きょうしつ","romaji":"kyoushitsu","meaning":"classroom","reading":"きょうしつ","sentence":"今、この教室は空いていますか。"},
{"kanji":"教育","word":"きょういく","romaji":"kyouiku","meaning":"education","reading":"きょういく","sentence":"子どもの教育は大切です。"},
{"kanji":"教会","word":"きょうかい","romaji":"kyoukai","meaning":"church","reading":"きょうかい","sentence":"毎週日曜日、近くの教会に行きます。"}
],
"pages_192_193": [
{"kanji":"習います","word":"ならいます","romaji":"naraimasu","meaning":"learn","reading":"ならいます","sentence":"週に一回、料理を習っています。"},
{"kanji":"予習します","word":"よしゅうします","romaji":"yoshuu shimasu","meaning":"prepare for the lesson","reading":"よしゅうします","sentence":"毎日予習しています。"},
{"kanji":"復習します","word":"ふくしゅうします","romaji":"fukushuu shimasu","meaning":"review","reading":"ふくしゅうします","sentence":"来週テストがあるので復習しようと思います。"},
{"kanji":"起きます","word":"おきます","romaji":"okimasu","meaning":"get/wake up (vi.)","reading":"おきます","sentence":"今朝、何時に起きましたか。"},
{"kanji":"起こします","word":"おこします","romaji":"okoshimasu","meaning":"get/wake somebody up (vt.)","reading":"おこします","sentence":"七時に起こしてください。"},
{"kanji":"死にます","word":"しにます","romaji":"shinimasu","meaning":"die","reading":"しにます","sentence":"去年、ペットの鳥が死んでしまいました。"},
{"kanji":"悪い","word":"わるい","romaji":"warui","meaning":"bad","reading":"わるい","sentence":"私は目が悪いです。"},
{"kanji":"重い","word":"おもい","romaji":"omoi","meaning":"heavy","reading":"おもい","sentence":"これは重くて一人で運べません。"},
{"kanji":"発音","word":"はつおん","romaji":"hatsuon","meaning":"pronunciation","reading":"はつおん","sentence":"「ら」の発音に注意してください。"},
{"kanji":"出発します","word":"しゅっぱつします","romaji":"shuppatsu shimasu","meaning":"depart","reading":"しゅっぱつします","sentence":"明日、何時に出発しますか。"},
{"kanji":"帰ります","word":"かえります","romaji":"kaerimasu","meaning":"return","reading":"かえります","sentence":"ご主人が帰ったら電話をください。"},
{"kanji":"通ります","word":"とおります","romaji":"toorimasu","meaning":"go through; pass","reading":"とおります","sentence":"この道を通ったことがあります。"},
{"kanji":"通り","word":"とおり","romaji":"toori","meaning":"road; street","reading":"とおり","sentence":"この通りにはいい店がたくさんあります。"},
{"kanji":"通います","word":"かよいます","romaji":"kayoimasu","meaning":"go to (school/work); commute","reading":"かよいます","sentence":"車で会社に通っています。"},
{"kanji":"開けます","word":"あけます","romaji":"akemasu","meaning":"open (vt.)","reading":"あけます","sentence":"風が強いので、ドアを開けないでください。"},
{"kanji":"開きます","word":"あきます","romaji":"akimasu","meaning":"open (vi.)","reading":"あきます","sentence":"その店は何時に開きますか。"},
{"kanji":"集めます","word":"あつめます","romaji":"atsumemasu","meaning":"gather (vt.); collect","reading":"あつめます","sentence":"外国の切手を集めています。"},
{"kanji":"集まります","word":"あつまります","romaji":"atsumarimasu","meaning":"gather (vi.)","reading":"あつまります","sentence":"店の前に人が集まっています。"},
{"kanji":"歌います","word":"うたいます","romaji":"utaimasu","meaning":"sing","reading":"うたいます","sentence":"カラオケで日本語の歌を歌いました。"},
{"kanji":"歌","word":"うた","romaji":"uta","meaning":"song","reading":"うた","sentence":"この歌を聞いたことがありますか。"},
{"kanji":"着ます","word":"きます","romaji":"kimasu","meaning":"put on; wear","reading":"きます","sentence":"このスーツを着てみてもいいですか。"},
{"kanji":"下着","word":"したぎ","romaji":"shitagi","meaning":"underwear","reading":"したぎ","sentence":"下着売り場はどこですか。"},
{"kanji":"着きます","word":"つきます","romaji":"tsukimasu","meaning":"arrive; reach","reading":"つきます","sentence":"この電車は何時に東京に着きますか。"},
{"kanji":"貸します","word":"かします","romaji":"kashimasu","meaning":"lend","reading":"かします","sentence":"お金が足りないので、少し貸してください。"},
{"kanji":"借ります","word":"かります","romaji":"karimasu","meaning":"borrow","reading":"かります","sentence":"銀行で五百万円借りました。"},
{"kanji":"犬","word":"いぬ","romaji":"inu","meaning":"dog","reading":"いぬ","sentence":"子どもの時、家に大きい犬がいました。"},
{"kanji":"服","word":"ふく","romaji":"fuku","meaning":"clothes","reading":"ふく","sentence":"その服、どこで買ったんですか。"},
{"kanji":"洋服","word":"ようふく","romaji":"youfuku","meaning":"(western) clothes","reading":"ようふく","sentence":"姉に借りた洋服を着て行きました。"}
],
"pages_194_195": [
{"kanji":"建てます","word":"たてます","romaji":"tatemasu","meaning":"build","reading":"たてます","sentence":"五年後に東京に家を建てたいです。"},
{"kanji":"建ちます","word":"たちます","romaji":"tachimasu","meaning":"be built","reading":"たちます","sentence":"駅の前に大きいビルが建ちました。"},
{"kanji":"建物","word":"たてもの","romaji":"tatemono","meaning":"building","reading":"たてもの","sentence":"品川は高い建物が多いです。"},
{"kanji":"海","word":"うみ","romaji":"umi","meaning":"sea; ocean","reading":"うみ","sentence":"夏休みに海に行くつもりです。"},
{"kanji":"海岸","word":"かいがん","romaji":"kaigan","meaning":"seashore","reading":"かいがん","sentence":"いい天気だったので、犬と海岸を走りました。"},
{"kanji":"海外","word":"かいがい","romaji":"kaigai","meaning":"overseas","reading":"かいがい","sentence":"お正月に海外旅行したいです。"},
{"kanji":"店員","word":"てんいん","romaji":"ten'in","meaning":"salesclerk","reading":"てんいん","sentence":"その店の店員はとても親切です。"},
{"kanji":"会社員","word":"かいしゃいん","romaji":"kaishain","meaning":"office worker","reading":"かいしゃいん","sentence":"父は会社員です。"},
{"kanji":"銀行員","word":"ぎんこういん","romaji":"ginkouin","meaning":"bank clerk","reading":"ぎんこういん","sentence":"ATMの使い方を銀行員に聞きました。"},
{"kanji":"駅員","word":"えきいん","romaji":"ekiin","meaning":"station employee","reading":"えきいん","sentence":"行き方を駅員に教えてもらいました。"},
{"kanji":"家族","word":"かぞく","romaji":"kazoku","meaning":"family","reading":"かぞく","sentence":"いつも家族の写真を持っています。"},
{"kanji":"水族館","word":"すいぞくかん","romaji":"suizokukan","meaning":"aquarium","reading":"すいぞくかん","sentence":"日曜日、家族と水族館に行きました。"},
{"kanji":"ご飯","word":"ごはん","romaji":"gohan","meaning":"cooked rice","reading":"ごはん","sentence":"パンとご飯とどちらをよく食べますか。"},
{"kanji":"夕飯","word":"ゆうはん","romaji":"yuuhan","meaning":"dinner; supper","reading":"ゆうはん","sentence":"毎日、夕飯の前に一時間勉強します。"},
{"kanji":"野菜","word":"やさい","romaji":"yasai","meaning":"vegetable","reading":"やさい","sentence":"あの八百屋は野菜が安いです。"},
{"kanji":"止めます","word":"とめます","romaji":"tomemasu","meaning":"stop (vt.)","reading":"とめます","sentence":"運転手さん、駅の前で止めてください。"},
{"kanji":"止まります","word":"とまります","romaji":"tomarimasu","meaning":"stop (vi.)","reading":"とまります","sentence":"台風で電車が止まりました。"},
{"kanji":"中止","word":"ちゅうし","romaji":"chuushi","meaning":"cancellation","reading":"ちゅうし","sentence":"明日のパーティーは中止です。"},
{"kanji":"漢字","word":"かんじ","romaji":"kanji","meaning":"kanji; Chinese character","reading":"かんじ","sentence":"この漢字はどう読みますか。"},
{"kanji":"研究します","word":"けんきゅうします","romaji":"kenkyuu shimasu","meaning":"research; study","reading":"けんきゅうします","sentence":"兄は大学で動物の研究をしています。"},
{"kanji":"研究室","word":"けんきゅうしつ","romaji":"kenkyuushitsu","meaning":"study room","reading":"けんきゅうしつ","sentence":"三時まで研究室で待っていてください。"},
{"kanji":"試験","word":"しけん","romaji":"shiken","meaning":"examination; test","reading":"しけん","sentence":"日本語能力試験は十二月です。"},
{"kanji":"以内","word":"いない","romaji":"inai","meaning":"within","reading":"いない","sentence":"田中さんは五分以内に来ると思います。"},
{"kanji":"国内","word":"こくない","romaji":"kokunai","meaning":"domestic","reading":"こくない","sentence":"海外旅行は高いので、国内旅行にしましょう。"},
{"kanji":"家内","word":"かない","romaji":"kanai","meaning":"(my) wife","reading":"かない","sentence":"家内は車の運転が上手です。"},
{"kanji":"体","word":"からだ","romaji":"karada","meaning":"body","reading":"からだ","sentence":"あの体が大きい人はだれですか。"},
{"kanji":"体にいい","word":"からだにいい","romaji":"karada ni ii","meaning":"good for health","reading":"からだにいい","sentence":"スポーツは体にいいです。"}
],
"pages_196_197": [
{"kanji":"全員","word":"ぜんいん","romaji":"zen'in","meaning":"all the members","reading":"ぜんいん","sentence":"私の会社の人は、全員英語が話せます。"},
{"kanji":"安全","word":"あんぜん","romaji":"anzen","meaning":"safe","reading":"あんぜん","sentence":"日本は安全な国だと思いますか。"},
{"kanji":"回ります","word":"まわります","romaji":"mawarimasu","meaning":"turn; go round","reading":"まわります","sentence":"レバーを上げると、モーターが回ります。"},
{"kanji":"三回","word":"さんかい","romaji":"sankai","meaning":"three times","reading":"さんかい","sentence":"その水族館に三回行ったことがあります。"},
{"kanji":"所","word":"ところ","romaji":"tokoro","meaning":"place","reading":"ところ","sentence":"山田さんの生まれた町はどんな所ですか。"},
{"kanji":"台所","word":"だいどころ","romaji":"daidokoro","meaning":"kitchen","reading":"だいどころ","sentence":"中田さんの家の台所はとても広いです。"},
{"kanji":"住所","word":"じゅうしょ","romaji":"juusho","meaning":"address","reading":"じゅうしょ","sentence":"社長の住所を知っていますか。"},
{"kanji":"近所","word":"きんじょ","romaji":"kinjo","meaning":"neighborhood","reading":"きんじょ","sentence":"近所の子どもたちが集まっています。"},
{"kanji":"事務所","word":"じむしょ","romaji":"jimusho","meaning":"office","reading":"じむしょ","sentence":"事務所までの行き方を教えてください。"},
{"kanji":"公園","word":"こうえん","romaji":"kouen","meaning":"park","reading":"こうえん","sentence":"公園を通って家に帰ります。"},
{"kanji":"動物園","word":"どうぶつえん","romaji":"doubutsuen","meaning":"zoo","reading":"どうぶつえん","sentence":"動物園でパンダの赤ちゃんを見ました。"},
{"kanji":"利用します","word":"りようします","romaji":"riyou shimasu","meaning":"make use of","reading":"りようします","sentence":"この公園は夕方五時まで利用できます。"},
{"kanji":"便利","word":"べんり","romaji":"benri","meaning":"convenient; useful","reading":"べんり","sentence":"ここは駅から近くて便利ですね。"},
{"kanji":"不便","word":"ふべん","romaji":"fuben","meaning":"inconvenient","reading":"ふべん","sentence":"ここは電気も水道もなくてとても不便です。"},
{"kanji":"頭","word":"あたま","romaji":"atama","meaning":"head","reading":"あたま","sentence":"頭が痛かったので、会社を休みました。"},
{"kanji":"全部","word":"ぜんぶ","romaji":"zenbu","meaning":"all","reading":"ぜんぶ","sentence":"この本は全部読みました。"},
{"kanji":"部長","word":"ぶちょう","romaji":"buchou","meaning":"the head/chief of a department","reading":"ぶちょう","sentence":"部長と夕飯を食べました。"},
{"kanji":"学部","word":"がくぶ","romaji":"gakubu","meaning":"faculty; department","reading":"がくぶ","sentence":"学部はどちらですか。"},
{"kanji":"~部","word":"~ぶ","romaji":"~bu","meaning":"copy","reading":"~ぶ","sentence":"これを二十部コピーしてください。"},
{"kanji":"部屋","word":"へや","romaji":"heya","meaning":"room","reading":"へや","sentence":"私の家は部屋が四つあります。"},
{"kanji":"祖父","word":"そふ","romaji":"sofu","meaning":"grandfather","reading":"そふ","sentence":"祖父に旅行の写真を送りました。"},
{"kanji":"祖母","word":"そぼ","romaji":"sobo","meaning":"grandmother","reading":"そぼ","sentence":"祖母は今、入院しています。"},
{"kanji":"工業","word":"こうぎょう","romaji":"kougyou","meaning":"industry","reading":"こうぎょう","sentence":"妹はイギリスの工業について勉強しています。"},
{"kanji":"授業","word":"じゅぎょう","romaji":"jugyou","meaning":"class; lesson","reading":"じゅぎょう","sentence":"病気で、授業を休みました。"},
{"kanji":"卒業します","word":"そつぎょうします","romaji":"sotsugyou shimasu","meaning":"graduate","reading":"そつぎょうします","sentence":"弟は去年大学を卒業しました。"},
{"kanji":"太い","word":"ふとい","romaji":"futoi","meaning":"thick","reading":"ふとい","sentence":"ぞう(elephant)の足は太いです。"},
{"kanji":"太ります","word":"ふとります","romaji":"futorimasu","meaning":"gain weight","reading":"ふとります","sentence":"食べすぎて、太ってしまいました。"},
{"kanji":"低い","word":"ひくい","romaji":"hikui","meaning":"low","reading":"ひくい","sentence":"このテーブルは低いです。"},
{"kanji":"短い","word":"みじかい","romaji":"mijikai","meaning":"short","reading":"みじかい","sentence":"一時間のレッスンは短いです。"},
{"kanji":"好き","word":"すき","romaji":"suki","meaning":"like; be fond of","reading":"すき","sentence":"どんな歌が好きですか。"},
{"kanji":"大好き","word":"だいすき","romaji":"daisuki","meaning":"be very fond of","reading":"だいすき","sentence":"家内は買い物が大好きです。"}
],
"pages_198_199": [
{"kanji":"若い","word":"わかい","romaji":"wakai","meaning":"young","reading":"わかい","sentence":"若い時、よく映画を見ました。"},
{"kanji":"弱い","word":"よわい","romaji":"yowai","meaning":"weak","reading":"よわい","sentence":"女性は男性より力が弱いです。"},
{"kanji":"軽い","word":"かるい","romaji":"karui","meaning":"light","reading":"かるい","sentence":"これは軽いので、一人で持てます。"},
{"kanji":"遠い","word":"とおい","romaji":"tooi","meaning":"far","reading":"とおい","sentence":"私の家は、駅から遠いので不便です。"},
{"kanji":"遠く","word":"とおく","romaji":"tooku","meaning":"distant place","reading":"とおく","sentence":"山田さんは遠くから会社に通っています。"},
{"kanji":"暑い","word":"あつい","romaji":"atsui","meaning":"hot (weather)","reading":"あつい","sentence":"今日は暑いですね。"},
{"kanji":"寒い","word":"さむい","romaji":"samui","meaning":"cold (weather)","reading":"さむい","sentence":"今日、外は寒いですか。"},
{"kanji":"合います","word":"あいます","romaji":"aimasu","meaning":"fit; suit; match","reading":"あいます","sentence":"この服とこのくつは、よく合います。"},
{"kanji":"間に合います","word":"まにあいます","romaji":"maniaimasu","meaning":"be in time","reading":"まにあいます","sentence":"出発の時間に間に合わないかもしれません。"},
{"kanji":"場合","word":"ばあい","romaji":"baai","meaning":"case","reading":"ばあい","sentence":"行けない場合は電話してください。"},
{"kanji":"試合","word":"しあい","romaji":"shiai","meaning":"match; game","reading":"しあい","sentence":"日曜日、サッカーの試合があります。"},
{"kanji":"伝えます","word":"つたえます","romaji":"tsutaemasu","meaning":"tell; inform","reading":"つたえます","sentence":"部長に明日の会議の時間を伝えてください。"},
{"kanji":"伝言","word":"でんごん","romaji":"dengon","meaning":"message","reading":"でんごん","sentence":"伝言をおねがいします。"},
{"kanji":"手伝います","word":"てつだいます","romaji":"tetsudaimasu","meaning":"help","reading":"てつだいます","sentence":"今日は仕事が多いので、手伝ってもらえませんか。"},
{"kanji":"決めます","word":"きめます","romaji":"kimemasu","meaning":"decide","reading":"きめます","sentence":"いつ国に帰るか、まだ決めていません。"},
{"kanji":"決まります","word":"きまります","romaji":"kimarimasu","meaning":"be decided","reading":"きまります","sentence":"来週のスケジュールは決まりましたか。"},
{"kanji":"困ります","word":"こまります","romaji":"komarimasu","meaning":"have difficulty; be in trouble","reading":"こまります","sentence":"お金がなくて困っています。"},
{"kanji":"返します","word":"かえします","romaji":"kaeshimasu","meaning":"return; give something back","reading":"かえします","sentence":"図書館に本を返しましたか。"},
{"kanji":"返事","word":"へんじ","romaji":"henji","meaning":"reply; answer","reading":"へんじ","sentence":"できるだけ早く返事をください。"},
{"kanji":"泳ぎます","word":"およぎます","romaji":"oyogimasu","meaning":"swim","reading":"およぎます","sentence":"週に一回スポーツクラブで泳いでいます。"},
{"kanji":"水泳","word":"すいえい","romaji":"suiei","meaning":"swimming","reading":"すいえい","sentence":"私の子どもは水泳を習っています。"},
{"kanji":"消します","word":"けします","romaji":"keshimasu","meaning":"put out","reading":"けします","sentence":"火を消してください。"},
{"kanji":"消します","word":"けします","romaji":"keshimasu","meaning":"turn off","reading":"けします","sentence":"テレビを消しましょうか。"},
{"kanji":"消します","word":"けします","romaji":"keshimasu","meaning":"erase","reading":"けします","sentence":"消しゴム(eraser)で、字を消します。"},
{"kanji":"消えます","word":"きえます","romaji":"kiemasu","meaning":"go out","reading":"きえます","sentence":"風が強くて、火が消えました。"},
{"kanji":"消えます","word":"きえます","romaji":"kiemasu","meaning":"go off","reading":"きえます","sentence":"会議室の電気が消えていますね。"},
{"kanji":"忘れます","word":"わすれます","romaji":"wasuremasu","meaning":"forget","reading":"わすれます","sentence":"この漢字は、勉強したのに忘れてしまいました。"},
{"kanji":"忘れます","word":"わすれます","romaji":"wasuremasu","meaning":"forget to take, leave","reading":"わすれます","sentence":"家にかぎを忘れました。"},
{"kanji":"呼びます","word":"よびます","romaji":"yobimasu","meaning":"call","reading":"よびます","sentence":"病院に行くので、タクシーを呼んでください。"},
{"kanji":"呼びます","word":"よびます","romaji":"yobimasu","meaning":"invite","reading":"よびます","sentence":"友だちをパーティーに呼びました。"}
],
"pages_200_201": [
{"kanji":"閉めます","word":"しめます","romaji":"shimemasu","meaning":"close (vt.)","reading":"しめます","sentence":"夜になったら、カーテンを閉めてください。"},
{"kanji":"閉まります","word":"しまります","romaji":"shimarimasu","meaning":"close (vi.)","reading":"しまります","sentence":"ドアが閉まりますから注意してください。"},
{"kanji":"引きます","word":"ひきます","romaji":"hikimasu","meaning":"pull","reading":"ひきます","sentence":"レバーを引くと、ドアが開きます。"},
{"kanji":"押します","word":"おします","romaji":"oshimasu","meaning":"push","reading":"おします","sentence":"このスイッチを押すと電気がつきます。"},
{"kanji":"拾います","word":"ひろいます","romaji":"hiroimasu","meaning":"pick up","reading":"ひろいます","sentence":"道で一万円拾いました。"},
{"kanji":"捨てます","word":"すてます","romaji":"sutemasu","meaning":"throw away","reading":"すてます","sentence":"ここにごみを捨てないでください。"},
{"kanji":"説明します","word":"せつめいします","romaji":"setsumei shimasu","meaning":"explain","reading":"せつめいします","sentence":"もう一度、説明してください。"},
{"kanji":"小説","word":"しょうせつ","romaji":"shousetsu","meaning":"novel","reading":"しょうせつ","sentence":"大学生の時、よく小説を読みました。"},
{"kanji":"受けます","word":"うけます","romaji":"ukemasu","meaning":"receive","reading":"うけます","sentence":"会社でトレーニングを受けました。"},
{"kanji":"受けます","word":"うけます","romaji":"ukemasu","meaning":"take (an exam)","reading":"うけます","sentence":"日本語能力試験三級を受けます。"},
{"kanji":"受かります","word":"うかります","romaji":"ukarimasu","meaning":"pass (an exam)","reading":"うかります","sentence":"日本語能力試験三級に受かりました。"},
{"kanji":"受付","word":"うけつけ","romaji":"uketsuke","meaning":"reception","reading":"うけつけ","sentence":"この病院の受付の人は親切です。"},
{"kanji":"取ります","word":"とります","romaji":"torimasu","meaning":"take","reading":"とります","sentence":"好きなのを一つ取ってください。"},
{"kanji":"席","word":"せき","romaji":"seki","meaning":"seat","reading":"せき","sentence":"この席は空いていますか。"},
{"kanji":"出席します","word":"しゅっせきします","romaji":"shusseki shimasu","meaning":"attend","reading":"しゅっせきします","sentence":"今日の会議に出席する人は何人ですか。"},
{"kanji":"連れて行きます","word":"つれていきます","romaji":"tsurete ikimasu","meaning":"take (someone)","reading":"つれていきます","sentence":"友だちを病院に連れて行きました。"},
{"kanji":"連れて来ます","word":"つれてきます","romaji":"tsurete kimasu","meaning":"bring (someone)","reading":"つれてきます","sentence":"今度、主人を連れて来ます。"},
{"kanji":"座ります","word":"すわります","romaji":"suwarimasu","meaning":"sit down","reading":"すわります","sentence":"このいすは低くて座りにくいです。"},
{"kanji":"変えます","word":"かえます","romaji":"kaemasu","meaning":"change (vt.)","reading":"かえます","sentence":"部屋のカーテンの色を変えました。"},
{"kanji":"変わります","word":"かわります","romaji":"kawarimasu","meaning":"change (vi.)","reading":"かわります","sentence":"パーティーの場所が変わりました。"},
{"kanji":"変","word":"へん","romaji":"hen","meaning":"odd; strange","reading":"へん","sentence":"あの人は変な服を着ています。"},
{"kanji":"大変","word":"たいへん","romaji":"taihen","meaning":"hard; serious","reading":"たいへん","sentence":"今日は仕事が多くて大変です。"},
{"kanji":"乗ります","word":"のります","romaji":"norimasu","meaning":"get on","reading":"のります","sentence":"駅前でタクシーに乗りました。"},
{"kanji":"乗り物","word":"のりもの","romaji":"norimono","meaning":"vehicle; vessel","reading":"のりもの","sentence":"駅からどんな乗り物がありますか。"},
{"kanji":"降ります","word":"おります","romaji":"orimasu","meaning":"get off","reading":"おります","sentence":"バスを降りてから十分ぐらい歩きます。"},
{"kanji":"降ります","word":"ふります","romaji":"furimasu","meaning":"fall (rain; snow)","reading":"ふります","sentence":"今、雨が降っていますか。"},
{"kanji":"働きます","word":"はたらきます","romaji":"hatarakimasu","meaning":"work","reading":"はたらきます","sentence":"外国で働きたいです。"}
],
"pages_202_203": [
{"kanji":"残します","word":"のこします","romaji":"nokoshimasu","meaning":"leave","reading":"のこします","sentence":"残さないで全部食べてください。"},
{"kanji":"残ります","word":"のこります","romaji":"nokorimasu","meaning":"remain; be left","reading":"のこります","sentence":"食べ物がたくさん残りました。"},
{"kanji":"残念","word":"ざんねん","romaji":"zannen","meaning":"unfortunate; regrettable; disappointing","reading":"ざんねん","sentence":"残念ですね。"},
{"kanji":"残業します","word":"ざんぎょうします","romaji":"zangyou shimasu","meaning":"work overtime","reading":"ざんぎょうします","sentence":"今日も残業しなければなりません。"},
{"kanji":"調べます","word":"しらべます","romaji":"shirabemasu","meaning":"investigate; check","reading":"しらべます","sentence":"インターネットで場所を調べてください。"},
{"kanji":"続けます","word":"つづけます","romaji":"tsuzukemasu","meaning":"continue (vt.)","reading":"つづけます","sentence":"試験の後も、日本語の勉強を続けたいです。"},
{"kanji":"続きます","word":"つづきます","romaji":"tsuzukimasu","meaning":"continue (vi.)","reading":"つづきます","sentence":"会議は夜まで続きました。"},
{"kanji":"練習します","word":"れんしゅうします","romaji":"renshuu shimasu","meaning":"practice","reading":"れんしゅうします","sentence":"カジュアルな会話を練習したいです。"},
{"kanji":"落とします","word":"おとします","romaji":"otoshimasu","meaning":"drop (vt.)","reading":"おとします","sentence":"ハンカチを落としましたよ。"},
{"kanji":"落ちます","word":"おちます","romaji":"ochimasu","meaning":"fall; drop (vi.)","reading":"おちます","sentence":"地震で、テレビの上から時計が落ちました。"},
{"kanji":"寝ます","word":"ねます","romaji":"nemasu","meaning":"go to bed; sleep","reading":"ねます","sentence":"明日から旅行なので、今日は早く寝ます。"},
{"kanji":"遅い","word":"おそい","romaji":"osoi","meaning":"late","reading":"おそい","sentence":"もう遅いですから、帰りましょう。"},
{"kanji":"遅い","word":"おそい","romaji":"osoi","meaning":"slow","reading":"おそい","sentence":"私は歩くのが遅いです。"},
{"kanji":"遅れます","word":"おくれます","romaji":"okuremasu","meaning":"be late","reading":"おくれます","sentence":"今朝、会社に十分遅れてしまいました。"},
{"kanji":"顔","word":"かお","romaji":"kao","meaning":"face","reading":"かお","sentence":"その人の顔を忘れてしまいました。"},
{"kanji":"首","word":"くび","romaji":"kubi","meaning":"neck","reading":"くび","sentence":"あの鳥、首が長いですね。"},
{"kanji":"声","word":"こえ","romaji":"koe","meaning":"voice","reading":"こえ","sentence":"すみませんが、もっと大きい声で話してください。"},
{"kanji":"東京都","word":"とうきょうと","romaji":"Toukyouto","meaning":"the Tokyo metropolitan area","reading":"とうきょうと","sentence":"東京都のホームページを見ました。"},
{"kanji":"山口県","word":"やまぐちけん","romaji":"Yamaguchi-ken","meaning":"Yamaguchi Prefecture","reading":"やまぐちけん","sentence":"山口県では、ふぐ(globefish)が有名です。"},
{"kanji":"目黒区","word":"めぐろく","romaji":"Meguro-ku","meaning":"Meguro Ward","reading":"めぐろく","sentence":"私は目黒区に住んでいます。"},
{"kanji":"町田市","word":"まちだし","romaji":"Machida-shi","meaning":"Machida City","reading":"まちだし","sentence":"町田市に、大きい図書館があります。"},
{"kanji":"村","word":"むら","romaji":"mura","meaning":"village","reading":"むら","sentence":"ここは村でしたが、去年市に変わりました。"},
{"kanji":"市民","word":"しみん","romaji":"shimin","meaning":"citizen","reading":"しみん","sentence":"月に一回、市民が集まって会議をします。"}
],
"pages_204_205": [
{"kanji":"生産します","word":"せいさんします","romaji":"seisan shimasu","meaning":"produce","reading":"せいさんします","sentence":"この会社では、一年間に車を一千万台生産しています。"},
{"kanji":"産業","word":"さんぎょう","romaji":"sangyou","meaning":"industry","reading":"さんぎょう","sentence":"中国の社会と産業について学びたいです。"},
{"kanji":"林","word":"はやし","romaji":"hayashi","meaning":"grove","reading":"はやし","sentence":"その小学校は、林の中に建っています。"},
{"kanji":"森","word":"もり","romaji":"mori","meaning":"forest","reading":"もり","sentence":"森の中にある小さなホテルに泊まりました。"},
{"kanji":"池","word":"いけ","romaji":"ike","meaning":"pond","reading":"いけ","sentence":"公園の池で、子どもとボートに乗りました。"},
{"kanji":"門","word":"もん","romaji":"mon","meaning":"gate","reading":"もん","sentence":"門を開けたら、大きな犬がいました。"},
{"kanji":"薬","word":"くすり","romaji":"kusuri","meaning":"medicine","reading":"くすり","sentence":"頭が痛かったので、薬を飲んで寝ました。"},
{"kanji":"洗います","word":"あらいます","romaji":"araimasu","meaning":"wash","reading":"あらいます","sentence":"朝起きて、顔を洗って、それから朝ごはんを食べます。"},
{"kanji":"洗濯します","word":"せんたくします","romaji":"sentaku shimasu","meaning":"wash; launder","reading":"せんたくします","sentence":"一週間に三回ぐらい洗濯します。"},
{"kanji":"進めます","word":"すすめます","romaji":"susumemasu","meaning":"advance; put forward","reading":"すすめます","sentence":"時間がないから、早く進めましょう。"},
{"kanji":"進みます","word":"すすみます","romaji":"susumimasu","meaning":"advance; go forward","reading":"すすみます","sentence":"もう少し前に進んでください。"},
{"kanji":"暗い","word":"くらい","romaji":"kurai","meaning":"dark","reading":"くらい","sentence":"空が急に暗くなって、雨が降りそうです。"},
{"kanji":"光","word":"ひかり","romaji":"hikari","meaning":"light","reading":"ひかり","sentence":"月の光が部屋の中に入ってきました。"},
{"kanji":"線","word":"せん","romaji":"sen","meaning":"line","reading":"せん","sentence":"危ないですから、線の外に出ないでください。"},
{"kanji":"山手線","word":"やまのてせん","romaji":"Yamanote-sen","meaning":"Yamanote Line","reading":"やまのてせん","sentence":"山手線に乗って、田町駅で降りてください。"}
],
  "n4": [
{"kanji": "土曜日", "word": "どようび", "romaji": "doyoubi", "meaning": "Saturday", "reading": "どようび", "sentence": "土曜日は休みです。"},
{"kanji": "作ります", "word": "つくります", "romaji": "tsukurimasu", "meaning": "make; produce", "reading": "つくります", "sentence": "ここで車を作っています。"},
{"kanji": "作文", "word": "さくぶん", "romaji": "sakubun", "meaning": "composition", "reading": "さくぶん", "sentence": "日曜日の夜、作文を書きました。"},
{"kanji": "使います", "word": "つかいます", "romaji": "tsukaimasu", "meaning": "use", "reading": "つかいます", "sentence": "このペンを使ってもいいですか。"},
{"kanji": "大使館", "word": "たいしかん", "romaji": "taishikan", "meaning": "embassy", "reading": "たいしかん", "sentence": "土曜日に、大使館に行きました。"},
{"kanji": "待ちます", "word": "まちます", "romaji": "machimasu", "meaning": "wait", "reading": "まちます", "sentence": "友だちを二時間待ちました。"},
{"kanji": "力", "word": "ちから", "romaji": "chikara", "meaning": "power; strength", "reading": "ちから", "sentence": "男は女より力があります。"},
{"kanji": "能力", "word": "のうりょく", "romaji": "nouryoku", "meaning": "ability", "reading": "のうりょく", "sentence": "今年の日本語能力試験はいつですか。"},
{"kanji": "不便", "word": "ふべん", "romaji": "fuben", "meaning": "inconvenient", "reading": "ふべん", "sentence": "ここは電気がなくて、とても不便です。"},
{"kanji": "心", "word": "こころ", "romaji": "kokoro", "meaning": "heart; mind", "reading": "こころ", "sentence": "父は心が広いです。"},
{"kanji": "心配します", "word": "しんぱいします", "romaji": "shinpai shimasu", "meaning": "worry", "reading": "しんぱいします", "sentence": "心配しないでください。"},
{"kanji": "安心します", "word": "あんしんします", "romaji": "anshin shimasu", "meaning": "be relieved", "reading": "あんしんします", "sentence": "もうだいじょうぶですから、安心してください。"},
{"kanji": "熱心", "word": "ねっしん", "romaji": "nesshin", "meaning": "eager; enthusiastic", "reading": "ねっしん", "sentence": "あの先生は、とても熱心です。"},
{"kanji": "文", "word": "ぶん", "romaji": "bun", "meaning": "sentence", "reading": "ぶん", "sentence": "この文を読んでください。"},
{"kanji": "文学", "word": "ぶんがく", "romaji": "bungaku", "meaning": "literature", "reading": "ぶんがく", "sentence": "大学で文学を勉強しました。"},
{"kanji": "文化", "word": "ぶんか", "romaji": "bunka", "meaning": "culture", "reading": "ぶんか", "sentence": "日本の文化はおもしろいです。"},
{"kanji": "文法", "word": "ぶんぽう", "romaji": "bunpou", "meaning": "grammar", "reading": "ぶんぽう", "sentence": "日本語の文法はやさしいです。"},
{"kanji": "元気", "word": "げんき", "romaji": "genki", "meaning": "healthy; well", "reading": "げんき", "sentence": "お元気ですか。"},
{"kanji": "音", "word": "おと", "romaji": "oto", "meaning": "sound", "reading": "おと", "sentence": "車の音が聞こえます。"},
{"kanji": "発音", "word": "はつおん", "romaji": "hatsuon", "meaning": "pronunciation", "reading": "はつおん", "sentence": "日本語の発音はやさしいです。"},
{"kanji": "楽しい", "word": "たのしい", "romaji": "tanoshii", "meaning": "pleasant; enjoyable", "reading": "たのしい", "sentence": "パーティーはとても楽しかったです。"},
{"kanji": "楽しみ", "word": "たのしみ", "romaji": "tanoshimi", "meaning": "pleasure (look forward to...)", "reading": "たのしみ", "sentence": "明日のデートが楽しみです。"},
{"kanji": "音楽", "word": "おんがく", "romaji": "ongaku", "meaning": "music", "reading": "おんがく", "sentence": "毎日、電車の中で音楽を聞きます。"},
{"kanji": "楽", "word": "らく", "romaji": "raku", "meaning": "easy", "reading": "らく", "sentence": "私の仕事は楽です。"},
{"kanji": "楽", "word": "らく", "romaji": "raku", "meaning": "comfortable", "reading": "らく", "sentence": "このソファは楽です。"},
{"kanji": "持ちます", "word": "もちます", "romaji": "mochimasu", "meaning": "have", "reading": "もちます", "sentence": "車を持っていますか。"},
{"kanji": "お金持ち", "word": "おかねもち", "romaji": "okanemochi", "meaning": "a rich person", "reading": "おかねもち", "sentence": "山本さんはお金持ちです。"},
{"kanji": "映画", "word": "えいが", "romaji": "eiga", "meaning": "movie; film", "reading": "えいが", "sentence": "日曜日、映画を見に行きませんか。"},
{"kanji": "計画", "word": "けいかく", "romaji": "keikaku", "meaning": "plan", "reading": "けいかく", "sentence": "社長はその計画を知っていますか。"},
{"kanji": "料理", "word": "りょうり", "romaji": "ryouri", "meaning": "cooking", "reading": "りょうり", "sentence": "母は料理が上手です。"},
{"kanji": "授業料", "word": "じゅぎょうりょう", "romaji": "jugyouryou", "meaning": "tuition", "reading": "じゅぎょうりょう", "sentence": "授業料はいくらですか。"},
{"kanji": "理由", "word": "りゆう", "romaji": "riyuu", "meaning": "reason", "reading": "りゆう", "sentence": "理由を話してください。"},
{"kanji": "無理", "word": "むり", "romaji": "muri", "meaning": "impossible", "reading": "むり", "sentence": "それは無理です。"},
{"kanji": "方", "word": "かた", "romaji": "kata", "meaning": "person (respect)", "reading": "かた", "sentence": "この方を知っていますか。"},
{"kanji": "~方", "word": "~かた", "romaji": "~kata", "meaning": "how to...; way of...", "reading": "~かた", "sentence": "書き方を教えてください。"},
{"kanji": "夕方", "word": "ゆうがた", "romaji": "yuugata", "meaning": "evening", "reading": "ゆうがた", "sentence": "明日の夕方五時に電話します。"},
{"kanji": "方", "word": "ほう", "romaji": "hou", "meaning": "direction; side", "reading": "ほう", "sentence": "右の方に行ってください。"},
{"kanji": "~台", "word": "~だい", "romaji": "~dai", "meaning": "counter for machinery", "reading": "~だい", "sentence": "私は車を二台持っています。"},
{"kanji": "台所", "word": "だいどころ", "romaji": "daidokoro", "meaning": "kitchen", "reading": "だいどころ", "sentence": "母は今、台所で料理をしています。"},
{"kanji": "台風", "word": "たいふう", "romaji": "taifuu", "meaning": "typhoon", "reading": "たいふう", "sentence": "来週、台風が来ます。"},
{"kanji": "字", "word": "じ", "romaji": "ji", "meaning": "letter", "reading": "じ", "sentence": "この字の読み方を知っていますか。"},
{"kanji": "ローマ字", "word": "ローマじ", "romaji": "roomaji", "meaning": "romaji; roman letters", "reading": "ローマじ", "sentence": "ローマ字の文は読みにくいです。"},
{"kanji": "漢字", "word": "かんじ", "romaji": "kanji", "meaning": "kanji; Chinese character", "reading": "かんじ", "sentence": "漢字はおもしろいです。"},
{"kanji": "主人", "word": "しゅじん", "romaji": "shujin", "meaning": "husband", "reading": "しゅじん", "sentence": "主人はアメリカにいます。"},
{"kanji": "以外", "word": "いがい", "romaji": "igai", "meaning": "except (for)", "reading": "いがい", "sentence": "金曜以外は時間があります。"},
{"kanji": "以内", "word": "いない", "romaji": "inai", "meaning": "within", "reading": "いない", "sentence": "千字以内の作文を書いてください。"},
{"kanji": "以上", "word": "いじょう", "romaji": "ijou", "meaning": "... or more than", "reading": "いじょう", "sentence": "三十分以上待ちました。"},
{"kanji": "以下", "word": "いか", "romaji": "ika", "meaning": "... or less than", "reading": "いか", "sentence": "十二歳以下は千円です。"},
{"kanji": "去年", "word": "きょねん", "romaji": "kyonen", "meaning": "last year", "reading": "きょねん", "sentence": "去年の夏に日本に来ました。"},
{"kanji": "正しい", "word": "ただしい", "romaji": "tadashii", "meaning": "right; correct", "reading": "ただしい", "sentence": "この漢字は正しいですか。"},
{"kanji": "正月", "word": "しょうがつ", "romaji": "shougatsu", "meaning": "the New Year", "reading": "しょうがつ", "sentence": "毎年、正月にハワイに行きます。"},
{"kanji": "山田", "word": "やまだ", "romaji": "Yamada", "meaning": "Yamada (surname)", "reading": "やまだ", "sentence": "こちらは山田さんです。"},
{"kanji": "田中", "word": "たなか", "romaji": "Tanaka", "meaning": "Tanaka (surname)", "reading": "たなか", "sentence": "あちらは田中さんです。"},
{"kanji": "同じ", "word": "おなじ", "romaji": "onaji", "meaning": "same", "reading": "おなじ", "sentence": "私の車は田中さんのと同じです。"},
{"kanji": "早い", "word": "はやい", "romaji": "hayai", "meaning": "early (adj.)", "reading": "はやい", "sentence": "「朝6時に来てください」、「早いですね」"},
{"kanji": "早く", "word": "はやく", "romaji": "hayaku", "meaning": "early (adv.)", "reading": "はやく", "sentence": "私は毎朝早く起きます。"},
{"kanji": "明るい", "word": "あかるい", "romaji": "akarui", "meaning": "bright", "reading": "あかるい", "sentence": "この店は明るいですね。"},
{"kanji": "明日", "word": "あした/あす", "romaji": "ashita / asu", "meaning": "tomorrow", "reading": "あした/あす", "sentence": "明日の朝早く出かけます。"},
{"kanji": "説明します", "word": "せつめいします", "romaji": "setsumei shimasu", "meaning": "explain", "reading": "せつめいします", "sentence": "日本語で説明してください。"},
{"kanji": "牛", "word": "うし", "romaji": "ushi", "meaning": "cow; bull; cattle", "reading": "うし", "sentence": "あそこに牛がたくさんいます。"},
{"kanji": "牛乳", "word": "ぎゅうにゅう", "romaji": "gyuunyuu", "meaning": "milk", "reading": "ぎゅうにゅう", "sentence": "毎朝、牛乳を飲みます。"},
{"kanji": "肉", "word": "にく", "romaji": "niku", "meaning": "meat", "reading": "にく", "sentence": "肉より魚の方が好きです。"},
{"kanji": "牛肉", "word": "ぎゅうにく", "romaji": "gyuuniku", "meaning": "beef", "reading": "ぎゅうにく", "sentence": "スーパーで牛肉を買いました。"},
{"kanji": "豚肉", "word": "ぶたにく", "romaji": "butaniku", "meaning": "pork", "reading": "ぶたにく", "sentence": "豚肉の料理が好きです。"},
{"kanji": "世話", "word": "せわ", "romaji": "sewa", "meaning": "care", "reading": "せわ", "sentence": "いつもお世話になっています。"},
{"kanji": "世界", "word": "せかい", "romaji": "sekai", "meaning": "world", "reading": "せかい", "sentence": "あれは世界一高いビルです。"},
{"kanji": "仕方がない", "word": "しかたがない", "romaji": "shikata ga nai", "meaning": "It can't be helped.", "reading": "しかたがない", "sentence": "仕方がありませんね。"},
{"kanji": "事", "word": "こと", "romaji": "koto", "meaning": "thing; matter", "reading": "こと", "sentence": "その事を知っていましたか。"},
{"kanji": "仕事", "word": "しごと", "romaji": "shigoto", "meaning": "work", "reading": "しごと", "sentence": "今日は仕事がたくさんあります。"},
{"kanji": "火事", "word": "かじ", "romaji": "kaji", "meaning": "fire", "reading": "かじ", "sentence": "火事です 119番に電話してください。"},
{"kanji": "食事", "word": "しょくじ", "romaji": "shokuji", "meaning": "meal", "reading": "しょくじ", "sentence": "明日、食事に行きませんか。"},
{"kanji": "大事", "word": "だいじ", "romaji": "daiji", "meaning": "important", "reading": "だいじ", "sentence": "明日、大事な会議があります。"},
{"kanji": "工事", "word": "こうじ", "romaji": "kouji", "meaning": "construction", "reading": "こうじ", "sentence": "ガスの工事はいつからですか。"},
{"kanji": "工事中", "word": "こうじちゅう", "romaji": "koujichuu", "meaning": "under construction", "reading": "こうじちゅう", "sentence": "ここは今工事中です。"},
{"kanji": "場所", "word": "ばしょ", "romaji": "basho", "meaning": "place", "reading": "ばしょ", "sentence": "場所と時間は後でメールします。"},
{"kanji": "工場", "word": "こうじょう", "romaji": "koujou", "meaning": "factory", "reading": "こうじょう", "sentence": "あれはビール工場です。"},
{"kanji": "ゴルフ場", "word": "ゴルフじょう", "romaji": "gorufujou", "meaning": "golf course", "reading": "ゴルフじょう", "sentence": "広いゴルフ場ですね。"},
{"kanji": "ボーリング場", "word": "ボーリングじょう", "romaji": "booringujou", "meaning": "bowling alley", "reading": "ボーリングじょう", "sentence": "きれいなボーリング場ですね。"},
{"kanji": "駐車場", "word": "ちゅうしゃじょう", "romaji": "chuushajou", "meaning": "car park; parking lot", "reading": "ちゅうしゃじょう", "sentence": "この近くに駐車場がありますか。"},
{"kanji": "会場", "word": "かいじょう", "romaji": "kaijou", "meaning": "meeting place; hall", "reading": "かいじょう", "sentence": "パーティーの会場はどこですか。"},
{"kanji": "~屋", "word": "~や", "romaji": "~ya", "meaning": "... store/shop", "reading": "~や", "sentence": "本屋で新聞を買いました。"},
{"kanji": "八百屋", "word": "やおや", "romaji": "yaoya", "meaning": "vegetable store", "reading": "やおや", "sentence": "八百屋でりんごを三つ買いました。"},
{"kanji": "屋上", "word": "おくじょう", "romaji": "okujou", "meaning": "the roof top", "reading": "おくじょう", "sentence": "屋上でバーベキューをしましょう。"},
{"kanji": "旅行", "word": "りょこう", "romaji": "ryokou", "meaning": "travel", "reading": "りょこう", "sentence": "ヨーロッパを旅行したいです。"},
{"kanji": "旅館", "word": "りょかん", "romaji": "ryokan", "meaning": "Japanese inn", "reading": "りょかん", "sentence": "旅館で日本料理を食べました。"},
{"kanji": "動きます", "word": "うごきます", "romaji": "ugokimasu", "meaning": "move", "reading": "うごきます", "sentence": "動かないでください。"},
{"kanji": "自動車", "word": "じどうしゃ", "romaji": "jidousha", "meaning": "car", "reading": "じどうしゃ", "sentence": "子どもは自動車のおもちゃが好きです。"},
{"kanji": "強い", "word": "つよい", "romaji": "tsuyoi", "meaning": "strong", "reading": "つよい", "sentence": "あの人は力が強いです。"},
{"kanji": "勉強します", "word": "べんきょうします", "romaji": "benkyou shimasu", "meaning": "study", "reading": "べんきょうします", "sentence": "毎日一時間以上勉強します。"},
{"kanji": "考えます", "word": "かんがえます", "romaji": "kangaemasu", "meaning": "think; consider", "reading": "かんがえます", "sentence": "よく考えてから電話します。"},
{"kanji": "送ります", "word": "おくります", "romaji": "okurimasu", "meaning": "send", "reading": "おくります", "sentence": "今朝、会社にFAXを送りました。"},
{"kanji": "売ります", "word": "うります", "romaji": "urimasu", "meaning": "sell (vt.)", "reading": "うります", "sentence": "どこで新聞を売っていますか。"},
{"kanji": "売り場", "word": "うりば", "romaji": "uriba", "meaning": "selling place", "reading": "うりば", "sentence": "カメラ売り場はどこですか。"},
{"kanji": "売れます", "word": "うれます", "romaji": "uremasu", "meaning": "sell (vi.)", "reading": "うれます", "sentence": "今年はビールが売れませんでした。"},
{"kanji": "始めます", "word": "はじめます", "romaji": "hajimemasu", "meaning": "start; begin (vt.)", "reading": "はじめます", "sentence": "九時に仕事を始めます。"},
{"kanji": "始まります", "word": "はじまります", "romaji": "hajimarimasu", "meaning": "start; begin (vi.)", "reading": "はじまります", "sentence": "パーティーはもう始まりましたか。"},
{"kanji": "終わります", "word": "おわります", "romaji": "owarimasu", "meaning": "finish; end", "reading": "おわります", "sentence": "今、レッスンが終わりました。"},
{"kanji": "終わり", "word": "おわり", "romaji": "owari", "meaning": "the end", "reading": "おわり", "sentence": "八月の終わりに旅行に行きます。"},
{"kanji": "時計", "word": "とけい", "romaji": "tokei", "meaning": "watch; clock", "reading": "とけい", "sentence": "ハワイに行った時、この時計を買いました。"},
{"kanji": "計画", "word": "けいかく", "romaji": "keikaku", "meaning": "plan", "reading": "けいかく", "sentence": "この計画についてどう思いますか。"},
{"kanji": "兄", "word": "あに", "romaji": "ani", "meaning": "(my) elder brother", "reading": "あに", "sentence": "兄は中学校の先生です。"},
{"kanji": "お兄さん", "word": "おにいさん", "romaji": "oniisan", "meaning": "(someone's) elder brother", "reading": "おにいさん", "sentence": "お兄さんはいますか。"},
{"kanji": "弟", "word": "おとうと", "romaji": "otouto", "meaning": "(my) younger brother", "reading": "おとうと", "sentence": "弟が二人います。"},
{"kanji": "弟さん", "word": "おとうとさん", "romaji": "otoutosan", "meaning": "(someone's) younger brother", "reading": "おとうとさん", "sentence": "弟さんは何歳ですか。"},
{"kanji": "兄弟", "word": "きょうだい", "romaji": "kyoudai", "meaning": "brothers", "reading": "きょうだい", "sentence": "兄弟は何人いますか。"},
{"kanji": "姉", "word": "あね", "romaji": "ane", "meaning": "(my) elder sister", "reading": "あね", "sentence": "日曜日、姉と映画を見に行きました。"},
{"kanji": "お姉さん", "word": "おねえさん", "romaji": "oneesan", "meaning": "(someone's) elder sister", "reading": "おねえさん", "sentence": "お姉さんはお元気ですか。"},
{"kanji": "妹", "word": "いもうと", "romaji": "imouto", "meaning": "(my) younger sister", "reading": "いもうと", "sentence": "妹は料理が上手です。"},
{"kanji": "妹さん", "word": "いもうとさん", "romaji": "imoutosan", "meaning": "(someone's) younger sister", "reading": "いもうとさん", "sentence": "妹さんのお仕事は何ですか。"},
{"kanji": "代わりに", "word": "かわりに", "romaji": "kawari ni", "meaning": "on behalf of ...", "reading": "かわりに", "sentence": "私の代わりに中山さんが行きます。"},
{"kanji": "時代", "word": "じだい", "romaji": "jidai", "meaning": "time; period", "reading": "じだい", "sentence": "学生時代、よく旅行しました。"},
{"kanji": "六十年代", "word": "ろくじゅうねんだい", "romaji": "rokujuu nendai", "meaning": "the 60's", "reading": "ろくじゅうねんだい", "sentence": "六十年代の音楽をよく聞きます。"},
{"kanji": "~代", "word": "~だい", "romaji": "~dai", "meaning": "charge; fee", "reading": "~だい", "sentence": "今月の電気代は高かったです。"},
{"kanji": "用", "word": "よう", "romaji": "you", "meaning": "business; something to do", "reading": "よう", "sentence": "用があるので、早く帰ります。"},
{"kanji": "用事", "word": "ようじ", "romaji": "youji", "meaning": "business; something to do", "reading": "ようじ", "sentence": "明日は、用事があります。"},
{"kanji": "自分", "word": "じぶん", "romaji": "jibun", "meaning": "oneself", "reading": "じぶん", "sentence": "この時計は自分で買いました。"},
{"kanji": "自動車", "word": "じどうしゃ", "romaji": "jidousha", "meaning": "car", "reading": "じどうしゃ", "sentence": "子どもに自動車のおもちゃを買いました。"},
{"kanji": "地下", "word": "ちか", "romaji": "chika", "meaning": "underground; basement", "reading": "ちか", "sentence": "肉売り場は地下です。"},
{"kanji": "地震", "word": "じしん", "romaji": "jishin", "meaning": "earthquake", "reading": "じしん", "sentence": "今朝、大きい地震がありました。"},
{"kanji": "図", "word": "ず", "romaji": "zu", "meaning": "drawing; diagram; chart; figure", "reading": "ず", "sentence": "図を見て考えてください。"},
{"kanji": "地図", "word": "ちず", "romaji": "chizu", "meaning": "map", "reading": "ちず", "sentence": "地図を見て友だちの家に行きました。"},
{"kanji": "旅館", "word": "りょかん", "romaji": "ryokan", "meaning": "Japanese inn", "reading": "りょかん", "sentence": "旅館までの地図をFAXしてください。"},
{"kanji": "大使館", "word": "たいしかん", "romaji": "taishikan", "meaning": "embassy", "reading": "たいしかん", "sentence": "来週、大使館に行かなければなりません。"},
{"kanji": "図書館", "word": "としょかん", "romaji": "toshokan", "meaning": "library", "reading": "としょかん", "sentence": "その図書館には日本語のテキストもあります。"},
{"kanji": "映画館", "word": "えいがかん", "romaji": "eigakan", "meaning": "movie theater", "reading": "えいがかん", "sentence": "妹と六本木の映画館に行きました。"},
{"kanji": "美術館", "word": "びじゅつかん", "romaji": "bijutsukan", "meaning": "art gallery; museum of art", "reading": "びじゅつかん", "sentence": "美術館に行きませんか。"},
{"kanji": "英語", "word": "えいご", "romaji": "eigo", "meaning": "English (language)", "reading": "えいご", "sentence": "英語が話せますか。"},
{"kanji": "英会話", "word": "えいかいわ", "romaji": "eikaiwa", "meaning": "English conversation", "reading": "えいかいわ", "sentence": "週に一回、英会話学校に行きます。"},
{"kanji": "鉄", "word": "てつ", "romaji": "tetsu", "meaning": "iron", "reading": "てつ", "sentence": "これは鉄ですか。プラスチックですか。"},
{"kanji": "地下鉄", "word": "ちかてつ", "romaji": "chikatetsu", "meaning": "subway; underground", "reading": "ちかてつ", "sentence": "毎日、地下鉄で会社に行きます。"},
{"kanji": "町", "word": "まち", "romaji": "machi", "meaning": "town", "reading": "まち", "sentence": "私はカリフォルニアの小さい町で生まれました。"},
{"kanji": "東京", "word": "とうきょう", "romaji": "Toukyou", "meaning": "Tokyo", "reading": "とうきょう", "sentence": "東京は人も車も多いです。"},
{"kanji": "味", "word": "あじ", "romaji": "aji", "meaning": "taste; flavor", "reading": "あじ", "sentence": "どんな味がしますか。"},
{"kanji": "意味", "word": "いみ", "romaji": "imi", "meaning": "meaning", "reading": "いみ", "sentence": "「工事中」ってどういう意味ですか。"},
{"kanji": "一度", "word": "いちど", "romaji": "ichido", "meaning": "once", "reading": "いちど", "sentence": "もう一度言ってください。"},
{"kanji": "今度", "word": "こんど", "romaji": "kondo", "meaning": "next time", "reading": "こんど", "sentence": "今度の日曜日、食事に行きませんか。"},
{"kanji": "今度", "word": "こんど", "romaji": "kondo", "meaning": "some time", "reading": "こんど", "sentence": "今度、私の家に来ませんか。"},
{"kanji": "今度", "word": "こんど", "romaji": "kondo", "meaning": "this time", "reading": "こんど", "sentence": "今度のテストはよくできました。"},
{"kanji": "二十五度", "word": "にじゅうごど", "romaji": "nijuugo-do", "meaning": "25 degrees", "reading": "にじゅうごど", "sentence": "今日は二十五度ぐらいです。"},
{"kanji": "風", "word": "かぜ", "romaji": "kaze", "meaning": "wind", "reading": "かぜ", "sentence": "今日は風が強いですね。"},
{"kanji": "台風", "word": "たいふう", "romaji": "taifuu", "meaning": "typhoon", "reading": "たいふう", "sentence": "夏は台風が多いです。"},
{"kanji": "洋服", "word": "ようふく", "romaji": "youfuku", "meaning": "clothes", "reading": "ようふく", "sentence": "姉は洋服をたくさん持っています。"},
{"kanji": "洋食", "word": "ようしょく", "romaji": "youshoku", "meaning": "Western food", "reading": "ようしょく", "sentence": "妹は洋食が好きです。"},
{"kanji": "西洋", "word": "せいよう", "romaji": "seiyou", "meaning": "the West; Western", "reading": "せいよう", "sentence": "西洋の文学を勉強しています。"},
{"kanji": "お茶", "word": "おちゃ", "romaji": "ocha", "meaning": "tea", "reading": "おちゃ", "sentence": "お茶を飲みませんか。"},
{"kanji": "茶わん", "word": "ちゃわん", "romaji": "chawan", "meaning": "(rice) bowl", "reading": "ちゃわん", "sentence": "この古い茶わんは三万円で買いました。"},
{"kanji": "鳥", "word": "とり", "romaji": "tori", "meaning": "bird", "reading": "とり", "sentence": "木の上に鳥がたくさんいます。"},
{"kanji": "小鳥", "word": "ことり", "romaji": "kotori", "meaning": "small bird", "reading": "ことり", "sentence": "友だちの家に白い小鳥がいます。"},
{"kanji": "食堂", "word": "しょくどう", "romaji": "shokudou", "meaning": "dining room", "reading": "しょくどう", "sentence": "毎日、会社の食堂で昼ごはんを食べます。"},
{"kanji": "教室", "word": "きょうしつ", "romaji": "kyoushitsu", "meaning": "classroom", "reading": "きょうしつ", "sentence": "この学校の教室は広くてきれいです。"},
{"kanji": "会議室", "word": "かいぎしつ", "romaji": "kaigishitsu", "meaning": "meeting room", "reading": "かいぎしつ", "sentence": "今、この会議室は空いていますか。"},
{"kanji": "洋室", "word": "ようしつ", "romaji": "youshitsu", "meaning": "Western-style room", "reading": "ようしつ", "sentence": "その旅館に洋室がありますか。"},
{"kanji": "色", "word": "いろ", "romaji": "iro", "meaning": "color", "reading": "いろ", "sentence": "明るい色のカーテンがほしいです。"},
{"kanji": "茶色", "word": "ちゃいろ", "romaji": "chairo", "meaning": "brown", "reading": "ちゃいろ", "sentence": "茶色のブーツを買いました。"},
{"kanji":"青い","word":"あおい","romaji":"aoi","meaning":"blue (adj.)","reading":"あおい","sentence":"目が青いねこを見ました。"},
{"kanji":"青","word":"あお","romaji":"ao","meaning":"blue (noun)","reading":"あお","sentence":"信号(traffic light)が青になりました。"},
{"kanji":"黒い","word":"くろい","romaji":"kuroi","meaning":"black (adj.)","reading":"くろい","sentence":"黒いペンで書いてください。"},
{"kanji":"黒","word":"くろ","romaji":"kuro","meaning":"black (noun)","reading":"くろ","sentence":"私は色は黒が好きです。"},
{"kanji":"品川","word":"しながわ","romaji":"Shinagawa","meaning":"Shinagawa (a name of town)","reading":"しながわ","sentence":"兄は品川に住んでいます。"},
{"kanji":"食料品","word":"しょくりょうひん","romaji":"shokuryouhin","meaning":"foodstuffs; groceries","reading":"しょくりょうひん","sentence":"一週間に一回、食料品を買います。"},
{"kanji":"物","word":"もの","romaji":"mono","meaning":"object; article","reading":"もの","sentence":"今一番ほしい物は何ですか。"},
{"kanji":"品物","word":"しなもの","romaji":"shinamono","meaning":"goods; selling item","reading":"しなもの","sentence":"この店は品物が多いです。"},
{"kanji":"買い物","word":"かいもの","romaji":"kaimono","meaning":"shopping","reading":"かいもの","sentence":"外国に行くと、いつもたくさん買い物します。"},
{"kanji":"食べ物","word":"たべもの","romaji":"tabemono","meaning":"food","reading":"たべもの","sentence":"何か食べ物を買って来てください。"},
{"kanji":"飲み物","word":"のみもの","romaji":"nomimono","meaning":"drink; beverage","reading":"のみもの","sentence":"飲み物は何がいいですか。"},
{"kanji":"動物","word":"どうぶつ","romaji":"doubutsu","meaning":"animal","reading":"どうぶつ","sentence":"くじら(whale)は魚じゃなくて、動物です。"},
{"kanji":"注射","word":"ちゅうしゃ","romaji":"chuusha","meaning":"injection","reading":"ちゅうしゃ","sentence":"明日、注射をしなければなりません。"},
{"kanji":"用意","word":"ようい","romaji":"youi","meaning":"preparation","reading":"ようい","sentence":"旅行の用意はできましたか。"},
{"kanji":"意見","word":"いけん","romaji":"iken","meaning":"opinion","reading":"いけん","sentence":"何も意見がなければ、これで終わりです。"},
{"kanji":"注意します","word":"ちゅういします","romaji":"chuui shimasu","meaning":"pay attention; take care","reading":"ちゅういします","sentence":"車に注意してください。"},
{"kanji":"注意します","word":"ちゅういします","romaji":"chuui shimasu","meaning":"advise; warn","reading":"ちゅういします","sentence":"たばこを吸っている人に注意しました。"},
{"kanji":"意味","word":"いみ","romaji":"imi","meaning":"meaning","reading":"いみ","sentence":"「ひさしぶり」ってどういう意味ですか。"},
{"kanji":"医学","word":"いがく","romaji":"igaku","meaning":"medical science; medicine","reading":"いがく","sentence":"大学で西洋医学を勉強しました。"},
{"kanji":"者","word":"もの","romaji":"mono","meaning":"person (humble)","reading":"もの","sentence":"会社の者がそちらにお電話します。"},
{"kanji":"医者","word":"いしゃ","romaji":"isha","meaning":"doctor","reading":"いしゃ","sentence":"子どもの時、医者になりたかったです。"},
{"kanji":"病気","word":"びょうき","romaji":"byouki","meaning":"sickness; illness; disease","reading":"びょうき","sentence":"先週、病気で会社を休みました。"},
{"kanji":"病院","word":"びょういん","romaji":"byouin","meaning":"hospital","reading":"びょういん","sentence":"病院に行くので、早く帰ります。"},
{"kanji":"入院します","word":"にゅういんします","romaji":"nyuuin shimasu","meaning":"be hospitalized","reading":"にゅういんします","sentence":"妹は今、入院しています。"},
{"kanji":"退院します","word":"たいいんします","romaji":"taiin shimasu","meaning":"leave hospital","reading":"たいいんします","sentence":"妹は来週、退院できると思います。"},
{"kanji":"急ぎます","word":"いそぎます","romaji":"isogimasu","meaning":"hurry","reading":"いそぎます","sentence":"時間がないので急いでください。"},
{"kanji":"急行","word":"きゅうこう","romaji":"kyuukou","meaning":"express","reading":"きゅうこう","sentence":"今度の電車は品川行き(bound for~)の急行です。"},
{"kanji":"急に","word":"きゅうに","romaji":"kyuu ni","meaning":"suddenly","reading":"きゅうに","sentence":"急に円が高くなりました。"},
{"kanji":"春","word":"はる","romaji":"haru","meaning":"spring","reading":"はる","sentence":"毎年、春に花見をします。"},
{"kanji":"夏","word":"なつ","romaji":"natsu","meaning":"summer","reading":"なつ","sentence":"今年の夏に会社でハワイに行きます。"},
{"kanji":"夏休み","word":"なつやすみ","romaji":"natsuyasumi","meaning":"summer vacation","reading":"なつやすみ","sentence":"来週から夏休みが始まります。"},
{"kanji":"秋","word":"あき","romaji":"aki","meaning":"fall; autumn","reading":"あき","sentence":"去年の秋に友だちとキャンプをしました。"},
{"kanji":"冬","word":"ふゆ","romaji":"fuyu","meaning":"winter","reading":"ふゆ","sentence":"毎年、冬にカナダにスキーに行きます。"},
{"kanji":"親","word":"おや","romaji":"oya","meaning":"parent","reading":"おや","sentence":"私の親は医者です。"},
{"kanji":"切ります","word":"きります","romaji":"kirimasu","meaning":"cut","reading":"きります","sentence":"料理をしている時、手を切りました。"},
{"kanji":"切手","word":"きって","romaji":"kitte","meaning":"stamp","reading":"きって","sentence":"手紙を送りたいので、切手を買って来てください。"},
{"kanji":"親切","word":"しんせつ","romaji":"shinsetsu","meaning":"kind","reading":"しんせつ","sentence":"その店の人たちはとても親切です。"},
{"kanji":"大切","word":"たいせつ","romaji":"taisetsu","meaning":"important","reading":"たいせつ","sentence":"毎日、勉強することが大切です。"},
{"kanji":"特に","word":"とくに","romaji":"toku ni","meaning":"specially","reading":"とくに","sentence":"この映画は特におもしろいですよ。"},
{"kanji":"特急","word":"とっきゅう","romaji":"tokkyuu","meaning":"special express","reading":"とっきゅう","sentence":"急行より特急の方が早いです。"},
{"kanji":"別れます","word":"わかれます","romaji":"wakaremasu","meaning":"part; separate","reading":"わかれます","sentence":"三日前にボーイフレンドと別れました。"},
{"kanji":"別","word":"べつ","romaji":"betsu","meaning":"another; different","reading":"べつ","sentence":"今日は雨ですから別の日にしましょう。"},
{"kanji":"別","word":"べつ","romaji":"betsu","meaning":"separately","reading":"べつ","sentence":"食べ物と飲み物は別に入れてください。"},
{"kanji":"特別","word":"とくべつ","romaji":"tokubetsu","meaning":"special","reading":"とくべつ","sentence":"今日は特別な日ですから、ケーキを買いました。"},
{"kanji":"写します","word":"うつします","romaji":"utsushimasu","meaning":"take; photograph","reading":"うつします","sentence":"これはデジカメで写しました。"},
{"kanji":"真ん中","word":"まんなか","romaji":"mannaka","meaning":"middle; center","reading":"まんなか","sentence":"テーブルの真ん中に花があります。"},
{"kanji":"写真","word":"しゃしん","romaji":"shashin","meaning":"photograph","reading":"しゃしん","sentence":"今度、兄弟の写真を見せてください。"},
{"kanji":"運びます","word":"はこびます","romaji":"hakobimasu","meaning":"carry; transport","reading":"はこびます","sentence":"買った物を車まで運んでください。"},
{"kanji":"運","word":"うん","romaji":"un","meaning":"luck","reading":"うん","sentence":"中山さんは運がいい人だと思います。"},
{"kanji":"運動します","word":"うんどうします","romaji":"undou shimasu","meaning":"exercise","reading":"うんどうします","sentence":"毎朝、運動してから会社に行きます。"},
{"kanji":"転びます","word":"ころびます","romaji":"korobimasu","meaning":"fall down","reading":"ころびます","sentence":"道で転んで、足にけがをしました。"},
{"kanji":"自転車","word":"じてんしゃ","romaji":"jitensha","meaning":"bicycle","reading":"じてんしゃ","sentence":"新しい自転車がほしいです。"},
{"kanji":"運転します","word":"うんてんします","romaji":"unten shimasu","meaning":"drive","reading":"うんてんします","sentence":"父も母も車を運転します。"},
{"kanji":"運転手","word":"うんてんしゅ","romaji":"untenshu","meaning":"driver","reading":"うんてんしゅ","sentence":"兄の仕事はタクシーの運転手です。"},
{"kanji":"質問","word":"しつもん","romaji":"shitsumon","meaning":"question","reading":"しつもん","sentence":"何か質問がありますか。"},
{"kanji":"問題","word":"もんだい","romaji":"mondai","meaning":"question","reading":"もんだい","sentence":"テストの問題は三つあります。"},
{"kanji":"問題","word":"もんだい","romaji":"mondai","meaning":"problem","reading":"もんだい","sentence":"問題があったらメールをください。"},
{"kanji":"宿題","word":"しゅくだい","romaji":"shukudai","meaning":"homework","reading":"しゅくだい","sentence":"宿題をする時間がありませんでした。"},
{"kanji":"答えます","word":"こたえます","romaji":"kotaemasu","meaning":"answer (verb)","reading":"こたえます","sentence":"私の質問に答えてください。"},
{"kanji":"答え","word":"こたえ","romaji":"kotae","meaning":"answer (noun)","reading":"こたえ","sentence":"その問題の答えがわかりますか。"},
{"kanji":"教えます","word":"おしえます","romaji":"oshiemasu","meaning":"teach","reading":"おしえます","sentence":"姉は高校で英語を教えています。"},
{"kanji":"教室","word":"きょうしつ","romaji":"kyoushitsu","meaning":"classroom","reading":"きょうしつ","sentence":"今、この教室は空いていますか。"},
{"kanji":"教育","word":"きょういく","romaji":"kyouiku","meaning":"education","reading":"きょういく","sentence":"子どもの教育は大切です。"},
{"kanji":"教会","word":"きょうかい","romaji":"kyoukai","meaning":"church","reading":"きょうかい","sentence":"毎週日曜日、近くの教会に行きます。"},
{"kanji":"習います","word":"ならいます","romaji":"naraimasu","meaning":"learn","reading":"ならいます","sentence":"週に一回、料理を習っています。"},
{"kanji":"予習します","word":"よしゅうします","romaji":"yoshuu shimasu","meaning":"prepare for the lesson","reading":"よしゅうします","sentence":"毎日予習しています。"},
{"kanji":"復習します","word":"ふくしゅうします","romaji":"fukushuu shimasu","meaning":"review","reading":"ふくしゅうします","sentence":"来週テストがあるので復習しようと思います。"},
{"kanji":"起きます","word":"おきます","romaji":"okimasu","meaning":"get/wake up (vi.)","reading":"おきます","sentence":"今朝、何時に起きましたか。"},
{"kanji":"起こします","word":"おこします","romaji":"okoshimasu","meaning":"get/wake somebody up (vt.)","reading":"おこします","sentence":"七時に起こしてください。"},
{"kanji":"死にます","word":"しにます","romaji":"shinimasu","meaning":"die","reading":"しにます","sentence":"去年、ペットの鳥が死んでしまいました。"},
{"kanji":"悪い","word":"わるい","romaji":"warui","meaning":"bad","reading":"わるい","sentence":"私は目が悪いです。"},
{"kanji":"重い","word":"おもい","romaji":"omoi","meaning":"heavy","reading":"おもい","sentence":"これは重くて一人で運べません。"},
{"kanji":"発音","word":"はつおん","romaji":"hatsuon","meaning":"pronunciation","reading":"はつおん","sentence":"「ら」の発音に注意してください。"},
{"kanji":"出発します","word":"しゅっぱつします","romaji":"shuppatsu shimasu","meaning":"depart","reading":"しゅっぱつします","sentence":"明日、何時に出発しますか。"},
{"kanji":"帰ります","word":"かえります","romaji":"kaerimasu","meaning":"return","reading":"かえります","sentence":"ご主人が帰ったら電話をください。"},
{"kanji":"通ります","word":"とおります","romaji":"toorimasu","meaning":"go through; pass","reading":"とおります","sentence":"この道を通ったことがあります。"},
{"kanji":"通り","word":"とおり","romaji":"toori","meaning":"road; street","reading":"とおり","sentence":"この通りにはいい店がたくさんあります。"},
{"kanji":"通います","word":"かよいます","romaji":"kayoimasu","meaning":"go to (school/work); commute","reading":"かよいます","sentence":"車で会社に通っています。"},
{"kanji":"開けます","word":"あけます","romaji":"akemasu","meaning":"open (vt.)","reading":"あけます","sentence":"風が強いので、ドアを開けないでください。"},
{"kanji":"開きます","word":"あきます","romaji":"akimasu","meaning":"open (vi.)","reading":"あきます","sentence":"その店は何時に開きますか。"},
{"kanji":"集めます","word":"あつめます","romaji":"atsumemasu","meaning":"gather (vt.); collect","reading":"あつめます","sentence":"外国の切手を集めています。"},
{"kanji":"集まります","word":"あつまります","romaji":"atsumarimasu","meaning":"gather (vi.)","reading":"あつまります","sentence":"店の前に人が集まっています。"},
{"kanji":"歌います","word":"うたいます","romaji":"utaimasu","meaning":"sing","reading":"うたいます","sentence":"カラオケで日本語の歌を歌いました。"},
{"kanji":"歌","word":"うた","romaji":"uta","meaning":"song","reading":"うた","sentence":"この歌を聞いたことがありますか。"},
{"kanji":"着ます","word":"きます","romaji":"kimasu","meaning":"put on; wear","reading":"きます","sentence":"このスーツを着てみてもいいですか。"},
{"kanji":"下着","word":"したぎ","romaji":"shitagi","meaning":"underwear","reading":"したぎ","sentence":"下着売り場はどこですか。"},
{"kanji":"着きます","word":"つきます","romaji":"tsukimasu","meaning":"arrive; reach","reading":"つきます","sentence":"この電車は何時に東京に着きますか。"},
{"kanji":"貸します","word":"かします","romaji":"kashimasu","meaning":"lend","reading":"かします","sentence":"お金が足りないので、少し貸してください。"},
{"kanji":"借ります","word":"かります","romaji":"karimasu","meaning":"borrow","reading":"かります","sentence":"銀行で五百万円借りました。"},
{"kanji":"犬","word":"いぬ","romaji":"inu","meaning":"dog","reading":"いぬ","sentence":"子どもの時、家に大きい犬がいました。"},
{"kanji":"服","word":"ふく","romaji":"fuku","meaning":"clothes","reading":"ふく","sentence":"その服、どこで買ったんですか。"},
{"kanji":"洋服","word":"ようふく","romaji":"youfuku","meaning":"(western) clothes","reading":"ようふく","sentence":"姉に借りた洋服を着て行きました。"},
{"kanji":"建てます","word":"たてます","romaji":"tatemasu","meaning":"build","reading":"たてます","sentence":"五年後に東京に家を建てたいです。"},
{"kanji":"建ちます","word":"たちます","romaji":"tachimasu","meaning":"be built","reading":"たちます","sentence":"駅の前に大きいビルが建ちました。"},
{"kanji":"建物","word":"たてもの","romaji":"tatemono","meaning":"building","reading":"たてもの","sentence":"品川は高い建物が多いです。"},
{"kanji":"海","word":"うみ","romaji":"umi","meaning":"sea; ocean","reading":"うみ","sentence":"夏休みに海に行くつもりです。"},
{"kanji":"海岸","word":"かいがん","romaji":"kaigan","meaning":"seashore","reading":"かいがん","sentence":"いい天気だったので、犬と海岸を走りました。"},
{"kanji":"海外","word":"かいがい","romaji":"kaigai","meaning":"overseas","reading":"かいがい","sentence":"お正月に海外旅行したいです。"},
{"kanji":"店員","word":"てんいん","romaji":"ten'in","meaning":"salesclerk","reading":"てんいん","sentence":"その店の店員はとても親切です。"},
{"kanji":"会社員","word":"かいしゃいん","romaji":"kaishain","meaning":"office worker","reading":"かいしゃいん","sentence":"父は会社員です。"},
{"kanji":"銀行員","word":"ぎんこういん","romaji":"ginkouin","meaning":"bank clerk","reading":"ぎんこういん","sentence":"ATMの使い方を銀行員に聞きました。"},
{"kanji":"駅員","word":"えきいん","romaji":"ekiin","meaning":"station employee","reading":"えきいん","sentence":"行き方を駅員に教えてもらいました。"},
{"kanji":"家族","word":"かぞく","romaji":"kazoku","meaning":"family","reading":"かぞく","sentence":"いつも家族の写真を持っています。"},
{"kanji":"水族館","word":"すいぞくかん","romaji":"suizokukan","meaning":"aquarium","reading":"すいぞくかん","sentence":"日曜日、家族と水族館に行きました。"},
{"kanji":"ご飯","word":"ごはん","romaji":"gohan","meaning":"cooked rice","reading":"ごはん","sentence":"パンとご飯とどちらをよく食べますか。"},
{"kanji":"夕飯","word":"ゆうはん","romaji":"yuuhan","meaning":"dinner; supper","reading":"ゆうはん","sentence":"毎日、夕飯の前に一時間勉強します。"},
{"kanji":"野菜","word":"やさい","romaji":"yasai","meaning":"vegetable","reading":"やさい","sentence":"あの八百屋は野菜が安いです。"},
{"kanji":"止めます","word":"とめます","romaji":"tomemasu","meaning":"stop (vt.)","reading":"とめます","sentence":"運転手さん、駅の前で止めてください。"},
{"kanji":"止まります","word":"とまります","romaji":"tomarimasu","meaning":"stop (vi.)","reading":"とまります","sentence":"台風で電車が止まりました。"},
{"kanji":"中止","word":"ちゅうし","romaji":"chuushi","meaning":"cancellation","reading":"ちゅうし","sentence":"明日のパーティーは中止です。"},
{"kanji":"漢字","word":"かんじ","romaji":"kanji","meaning":"kanji; Chinese character","reading":"かんじ","sentence":"この漢字はどう読みますか。"},
{"kanji":"研究します","word":"けんきゅうします","romaji":"kenkyuu shimasu","meaning":"research; study","reading":"けんきゅうします","sentence":"兄は大学で動物の研究をしています。"},
{"kanji":"研究室","word":"けんきゅうしつ","romaji":"kenkyuushitsu","meaning":"study room","reading":"けんきゅうしつ","sentence":"三時まで研究室で待っていてください。"},
{"kanji":"試験","word":"しけん","romaji":"shiken","meaning":"examination; test","reading":"しけん","sentence":"日本語能力試験は十二月です。"},
{"kanji":"以内","word":"いない","romaji":"inai","meaning":"within","reading":"いない","sentence":"田中さんは五分以内に来ると思います。"},
{"kanji":"国内","word":"こくない","romaji":"kokunai","meaning":"domestic","reading":"こくない","sentence":"海外旅行は高いので、国内旅行にしましょう。"},
{"kanji":"家内","word":"かない","romaji":"kanai","meaning":"(my) wife","reading":"かない","sentence":"家内は車の運転が上手です。"},
{"kanji":"体","word":"からだ","romaji":"karada","meaning":"body","reading":"からだ","sentence":"あの体が大きい人はだれですか。"},
{"kanji":"体にいい","word":"からだにいい","romaji":"karada ni ii","meaning":"good for health","reading":"からだにいい","sentence":"スポーツは体にいいです。"},
{"kanji":"全員","word":"ぜんいん","romaji":"zen'in","meaning":"all the members","reading":"ぜんいん","sentence":"私の会社の人は、全員英語が話せます。"},
{"kanji":"安全","word":"あんぜん","romaji":"anzen","meaning":"safe","reading":"あんぜん","sentence":"日本は安全な国だと思いますか。"},
{"kanji":"回ります","word":"まわります","romaji":"mawarimasu","meaning":"turn; go round","reading":"まわります","sentence":"レバーを上げると、モーターが回ります。"},
{"kanji":"三回","word":"さんかい","romaji":"sankai","meaning":"three times","reading":"さんかい","sentence":"その水族館に三回行ったことがあります。"},
{"kanji":"所","word":"ところ","romaji":"tokoro","meaning":"place","reading":"ところ","sentence":"山田さんの生まれた町はどんな所ですか。"},
{"kanji":"台所","word":"だいどころ","romaji":"daidokoro","meaning":"kitchen","reading":"だいどころ","sentence":"中田さんの家の台所はとても広いです。"},
{"kanji":"住所","word":"じゅうしょ","romaji":"juusho","meaning":"address","reading":"じゅうしょ","sentence":"社長の住所を知っていますか。"},
{"kanji":"近所","word":"きんじょ","romaji":"kinjo","meaning":"neighborhood","reading":"きんじょ","sentence":"近所の子どもたちが集まっています。"},
{"kanji":"事務所","word":"じむしょ","romaji":"jimusho","meaning":"office","reading":"じむしょ","sentence":"事務所までの行き方を教えてください。"},
{"kanji":"公園","word":"こうえん","romaji":"kouen","meaning":"park","reading":"こうえん","sentence":"公園を通って家に帰ります。"},
{"kanji":"動物園","word":"どうぶつえん","romaji":"doubutsuen","meaning":"zoo","reading":"どうぶつえん","sentence":"動物園でパンダの赤ちゃんを見ました。"},
{"kanji":"利用します","word":"りようします","romaji":"riyou shimasu","meaning":"make use of","reading":"りようします","sentence":"この公園は夕方五時まで利用できます。"},
{"kanji":"便利","word":"べんり","romaji":"benri","meaning":"convenient; useful","reading":"べんり","sentence":"ここは駅から近くて便利ですね。"},
{"kanji":"不便","word":"ふべん","romaji":"fuben","meaning":"inconvenient","reading":"ふべん","sentence":"ここは電気も水道もなくてとても不便です。"},
{"kanji":"頭","word":"あたま","romaji":"atama","meaning":"head","reading":"あたま","sentence":"頭が痛かったので、会社を休みました。"},
{"kanji":"全部","word":"ぜんぶ","romaji":"zenbu","meaning":"all","reading":"ぜんぶ","sentence":"この本は全部読みました。"},
{"kanji":"部長","word":"ぶちょう","romaji":"buchou","meaning":"the head/chief of a department","reading":"ぶちょう","sentence":"部長と夕飯を食べました。"},
{"kanji":"学部","word":"がくぶ","romaji":"gakubu","meaning":"faculty; department","reading":"がくぶ","sentence":"学部はどちらですか。"},
{"kanji":"~部","word":"~ぶ","romaji":"~bu","meaning":"copy","reading":"~ぶ","sentence":"これを二十部コピーしてください。"},
{"kanji":"部屋","word":"へや","romaji":"heya","meaning":"room","reading":"へや","sentence":"私の家は部屋が四つあります。"},
{"kanji":"祖父","word":"そふ","romaji":"sofu","meaning":"grandfather","reading":"そふ","sentence":"祖父に旅行の写真を送りました。"},
{"kanji":"祖母","word":"そぼ","romaji":"sobo","meaning":"grandmother","reading":"そぼ","sentence":"祖母は今、入院しています。"},
{"kanji":"工業","word":"こうぎょう","romaji":"kougyou","meaning":"industry","reading":"こうぎょう","sentence":"妹はイギリスの工業について勉強しています。"},
{"kanji":"授業","word":"じゅぎょう","romaji":"jugyou","meaning":"class; lesson","reading":"じゅぎょう","sentence":"病気で、授業を休みました。"},
{"kanji":"卒業します","word":"そつぎょうします","romaji":"sotsugyou shimasu","meaning":"graduate","reading":"そつぎょうします","sentence":"弟は去年大学を卒業しました。"},
{"kanji":"太い","word":"ふとい","romaji":"futoi","meaning":"thick","reading":"ふとい","sentence":"ぞう(elephant)の足は太いです。"},
{"kanji":"太ります","word":"ふとります","romaji":"futorimasu","meaning":"gain weight","reading":"ふとります","sentence":"食べすぎて、太ってしまいました。"},
{"kanji":"低い","word":"ひくい","romaji":"hikui","meaning":"low","reading":"ひくい","sentence":"このテーブルは低いです。"},
{"kanji":"短い","word":"みじかい","romaji":"mijikai","meaning":"short","reading":"みじかい","sentence":"一時間のレッスンは短いです。"},
{"kanji":"好き","word":"すき","romaji":"suki","meaning":"like; be fond of","reading":"すき","sentence":"どんな歌が好きですか。"},
{"kanji":"大好き","word":"だいすき","romaji":"daisuki","meaning":"be very fond of","reading":"だいすき","sentence":"家内は買い物が大好きです。"},
{"kanji":"若い","word":"わかい","romaji":"wakai","meaning":"young","reading":"わかい","sentence":"若い時、よく映画を見ました。"},
{"kanji":"弱い","word":"よわい","romaji":"yowai","meaning":"weak","reading":"よわい","sentence":"女性は男性より力が弱いです。"},
{"kanji":"軽い","word":"かるい","romaji":"karui","meaning":"light","reading":"かるい","sentence":"これは軽いので、一人で持てます。"},
{"kanji":"遠い","word":"とおい","romaji":"tooi","meaning":"far","reading":"とおい","sentence":"私の家は、駅から遠いので不便です。"},
{"kanji":"遠く","word":"とおく","romaji":"tooku","meaning":"distant place","reading":"とおく","sentence":"山田さんは遠くから会社に通っています。"},
{"kanji":"暑い","word":"あつい","romaji":"atsui","meaning":"hot (weather)","reading":"あつい","sentence":"今日は暑いですね。"},
{"kanji":"寒い","word":"さむい","romaji":"samui","meaning":"cold (weather)","reading":"さむい","sentence":"今日、外は寒いですか。"},
{"kanji":"合います","word":"あいます","romaji":"aimasu","meaning":"fit; suit; match","reading":"あいます","sentence":"この服とこのくつは、よく合います。"},
{"kanji":"間に合います","word":"まにあいます","romaji":"maniaimasu","meaning":"be in time","reading":"まにあいます","sentence":"出発の時間に間に合わないかもしれません。"},
{"kanji":"場合","word":"ばあい","romaji":"baai","meaning":"case","reading":"ばあい","sentence":"行けない場合は電話してください。"},
{"kanji":"試合","word":"しあい","romaji":"shiai","meaning":"match; game","reading":"しあい","sentence":"日曜日、サッカーの試合があります。"},
{"kanji":"伝えます","word":"つたえます","romaji":"tsutaemasu","meaning":"tell; inform","reading":"つたえます","sentence":"部長に明日の会議の時間を伝えてください。"},
{"kanji":"伝言","word":"でんごん","romaji":"dengon","meaning":"message","reading":"でんごん","sentence":"伝言をおねがいします。"},
{"kanji":"手伝います","word":"てつだいます","romaji":"tetsudaimasu","meaning":"help","reading":"てつだいます","sentence":"今日は仕事が多いので、手伝ってもらえませんか。"},
{"kanji":"決めます","word":"きめます","romaji":"kimemasu","meaning":"decide","reading":"きめます","sentence":"いつ国に帰るか、まだ決めていません。"},
{"kanji":"決まります","word":"きまります","romaji":"kimarimasu","meaning":"be decided","reading":"きまります","sentence":"来週のスケジュールは決まりましたか。"},
{"kanji":"困ります","word":"こまります","romaji":"komarimasu","meaning":"have difficulty; be in trouble","reading":"こまります","sentence":"お金がなくて困っています。"},
{"kanji":"返します","word":"かえします","romaji":"kaeshimasu","meaning":"return; give something back","reading":"かえします","sentence":"図書館に本を返しましたか。"},
{"kanji":"返事","word":"へんじ","romaji":"henji","meaning":"reply; answer","reading":"へんじ","sentence":"できるだけ早く返事をください。"},
{"kanji":"泳ぎます","word":"およぎます","romaji":"oyogimasu","meaning":"swim","reading":"およぎます","sentence":"週に一回スポーツクラブで泳いでいます。"},
{"kanji":"水泳","word":"すいえい","romaji":"suiei","meaning":"swimming","reading":"すいえい","sentence":"私の子どもは水泳を習っています。"},
{"kanji":"消します","word":"けします","romaji":"keshimasu","meaning":"put out","reading":"けします","sentence":"火を消してください。"},
{"kanji":"消します","word":"けします","romaji":"keshimasu","meaning":"turn off","reading":"けします","sentence":"テレビを消しましょうか。"},
{"kanji":"消します","word":"けします","romaji":"keshimasu","meaning":"erase","reading":"けします","sentence":"消しゴム(eraser)で、字を消します。"},
{"kanji":"消えます","word":"きえます","romaji":"kiemasu","meaning":"go out","reading":"きえます","sentence":"風が強くて、火が消えました。"},
{"kanji":"消えます","word":"きえます","romaji":"kiemasu","meaning":"go off","reading":"きえます","sentence":"会議室の電気が消えていますね。"},
{"kanji":"忘れます","word":"わすれます","romaji":"wasuremasu","meaning":"forget","reading":"わすれます","sentence":"この漢字は、勉強したのに忘れてしまいました。"},
{"kanji":"忘れます","word":"わすれます","romaji":"wasuremasu","meaning":"forget to take, leave","reading":"わすれます","sentence":"家にかぎを忘れました。"},
{"kanji":"呼びます","word":"よびます","romaji":"yobimasu","meaning":"call","reading":"よびます","sentence":"病院に行くので、タクシーを呼んでください。"},
{"kanji":"呼びます","word":"よびます","romaji":"yobimasu","meaning":"invite","reading":"よびます","sentence":"友だちをパーティーに呼びました。"},
{"kanji":"閉めます","word":"しめます","romaji":"shimemasu","meaning":"close (vt.)","reading":"しめます","sentence":"夜になったら、カーテンを閉めてください。"},
{"kanji":"閉まります","word":"しまります","romaji":"shimarimasu","meaning":"close (vi.)","reading":"しまります","sentence":"ドアが閉まりますから注意してください。"},
{"kanji":"引きます","word":"ひきます","romaji":"hikimasu","meaning":"pull","reading":"ひきます","sentence":"レバーを引くと、ドアが開きます。"},
{"kanji":"押します","word":"おします","romaji":"oshimasu","meaning":"push","reading":"おします","sentence":"このスイッチを押すと電気がつきます。"},
{"kanji":"拾います","word":"ひろいます","romaji":"hiroimasu","meaning":"pick up","reading":"ひろいます","sentence":"道で一万円拾いました。"},
{"kanji":"捨てます","word":"すてます","romaji":"sutemasu","meaning":"throw away","reading":"すてます","sentence":"ここにごみを捨てないでください。"},
{"kanji":"説明します","word":"せつめいします","romaji":"setsumei shimasu","meaning":"explain","reading":"せつめいします","sentence":"もう一度、説明してください。"},
{"kanji":"小説","word":"しょうせつ","romaji":"shousetsu","meaning":"novel","reading":"しょうせつ","sentence":"大学生の時、よく小説を読みました。"},
{"kanji":"受けます","word":"うけます","romaji":"ukemasu","meaning":"receive","reading":"うけます","sentence":"会社でトレーニングを受けました。"},
{"kanji":"受けます","word":"うけます","romaji":"ukemasu","meaning":"take (an exam)","reading":"うけます","sentence":"日本語能力試験三級を受けます。"},
{"kanji":"受かります","word":"うかります","romaji":"ukarimasu","meaning":"pass (an exam)","reading":"うかります","sentence":"日本語能力試験三級に受かりました。"},
{"kanji":"受付","word":"うけつけ","romaji":"uketsuke","meaning":"reception","reading":"うけつけ","sentence":"この病院の受付の人は親切です。"},
{"kanji":"取ります","word":"とります","romaji":"torimasu","meaning":"take","reading":"とります","sentence":"好きなのを一つ取ってください。"},
{"kanji":"席","word":"せき","romaji":"seki","meaning":"seat","reading":"せき","sentence":"この席は空いていますか。"},
{"kanji":"出席します","word":"しゅっせきします","romaji":"shusseki shimasu","meaning":"attend","reading":"しゅっせきします","sentence":"今日の会議に出席する人は何人ですか。"},
{"kanji":"連れて行きます","word":"つれていきます","romaji":"tsurete ikimasu","meaning":"take (someone)","reading":"つれていきます","sentence":"友だちを病院に連れて行きました。"},
{"kanji":"連れて来ます","word":"つれてきます","romaji":"tsurete kimasu","meaning":"bring (someone)","reading":"つれてきます","sentence":"今度、主人を連れて来ます。"},
{"kanji":"座ります","word":"すわります","romaji":"suwarimasu","meaning":"sit down","reading":"すわります","sentence":"このいすは低くて座りにくいです。"},
{"kanji":"変えます","word":"かえます","romaji":"kaemasu","meaning":"change (vt.)","reading":"かえます","sentence":"部屋のカーテンの色を変えました。"},
{"kanji":"変わります","word":"かわります","romaji":"kawarimasu","meaning":"change (vi.)","reading":"かわります","sentence":"パーティーの場所が変わりました。"},
{"kanji":"変","word":"へん","romaji":"hen","meaning":"odd; strange","reading":"へん","sentence":"あの人は変な服を着ています。"},
{"kanji":"大変","word":"たいへん","romaji":"taihen","meaning":"hard; serious","reading":"たいへん","sentence":"今日は仕事が多くて大変です。"},
{"kanji":"乗ります","word":"のります","romaji":"norimasu","meaning":"get on","reading":"のります","sentence":"駅前でタクシーに乗りました。"},
{"kanji":"乗り物","word":"のりもの","romaji":"norimono","meaning":"vehicle; vessel","reading":"のりもの","sentence":"駅からどんな乗り物がありますか。"},
{"kanji":"降ります","word":"おります","romaji":"orimasu","meaning":"get off","reading":"おります","sentence":"バスを降りてから十分ぐらい歩きます。"},
{"kanji":"降ります","word":"ふります","romaji":"furimasu","meaning":"fall (rain; snow)","reading":"ふります","sentence":"今、雨が降っていますか。"},
{"kanji":"働きます","word":"はたらきます","romaji":"hatarakimasu","meaning":"work","reading":"はたらきます","sentence":"外国で働きたいです。"},
{"kanji":"残します","word":"のこします","romaji":"nokoshimasu","meaning":"leave","reading":"のこします","sentence":"残さないで全部食べてください。"},
{"kanji":"残ります","word":"のこります","romaji":"nokorimasu","meaning":"remain; be left","reading":"のこります","sentence":"食べ物がたくさん残りました。"},
{"kanji":"残念","word":"ざんねん","romaji":"zannen","meaning":"unfortunate; regrettable; disappointing","reading":"ざんねん","sentence":"残念ですね。"},
{"kanji":"残業します","word":"ざんぎょうします","romaji":"zangyou shimasu","meaning":"work overtime","reading":"ざんぎょうします","sentence":"今日も残業しなければなりません。"},
{"kanji":"調べます","word":"しらべます","romaji":"shirabemasu","meaning":"investigate; check","reading":"しらべます","sentence":"インターネットで場所を調べてください。"},
{"kanji":"続けます","word":"つづけます","romaji":"tsuzukemasu","meaning":"continue (vt.)","reading":"つづけます","sentence":"試験の後も、日本語の勉強を続けたいです。"},
{"kanji":"続きます","word":"つづきます","romaji":"tsuzukimasu","meaning":"continue (vi.)","reading":"つづきます","sentence":"会議は夜まで続きました。"},
{"kanji":"練習します","word":"れんしゅうします","romaji":"renshuu shimasu","meaning":"practice","reading":"れんしゅうします","sentence":"カジュアルな会話を練習したいです。"},
{"kanji":"落とします","word":"おとします","romaji":"otoshimasu","meaning":"drop (vt.)","reading":"おとします","sentence":"ハンカチを落としましたよ。"},
{"kanji":"落ちます","word":"おちます","romaji":"ochimasu","meaning":"fall; drop (vi.)","reading":"おちます","sentence":"地震で、テレビの上から時計が落ちました。"},
{"kanji":"寝ます","word":"ねます","romaji":"nemasu","meaning":"go to bed; sleep","reading":"ねます","sentence":"明日から旅行なので、今日は早く寝ます。"},
{"kanji":"遅い","word":"おそい","romaji":"osoi","meaning":"late","reading":"おそい","sentence":"もう遅いですから、帰りましょう。"},
{"kanji":"遅い","word":"おそい","romaji":"osoi","meaning":"slow","reading":"おそい","sentence":"私は歩くのが遅いです。"},
{"kanji":"遅れます","word":"おくれます","romaji":"okuremasu","meaning":"be late","reading":"おくれます","sentence":"今朝、会社に十分遅れてしまいました。"},
{"kanji":"顔","word":"かお","romaji":"kao","meaning":"face","reading":"かお","sentence":"その人の顔を忘れてしまいました。"},
{"kanji":"首","word":"くび","romaji":"kubi","meaning":"neck","reading":"くび","sentence":"あの鳥、首が長いですね。"},
{"kanji":"声","word":"こえ","romaji":"koe","meaning":"voice","reading":"こえ","sentence":"すみませんが、もっと大きい声で話してください。"},
{"kanji":"東京都","word":"とうきょうと","romaji":"Toukyouto","meaning":"the Tokyo metropolitan area","reading":"とうきょうと","sentence":"東京都のホームページを見ました。"},
{"kanji":"山口県","word":"やまぐちけん","romaji":"Yamaguchi-ken","meaning":"Yamaguchi Prefecture","reading":"やまぐちけん","sentence":"山口県では、ふぐ(globefish)が有名です。"},
{"kanji":"目黒区","word":"めぐろく","romaji":"Meguro-ku","meaning":"Meguro Ward","reading":"めぐろく","sentence":"私は目黒区に住んでいます。"},
{"kanji":"町田市","word":"まちだし","romaji":"Machida-shi","meaning":"Machida City","reading":"まちだし","sentence":"町田市に、大きい図書館があります。"},
{"kanji":"村","word":"むら","romaji":"mura","meaning":"village","reading":"むら","sentence":"ここは村でしたが、去年市に変わりました。"},
{"kanji":"市民","word":"しみん","romaji":"shimin","meaning":"citizen","reading":"しみん","sentence":"月に一回、市民が集まって会議をします。"},
{"kanji":"生産します","word":"せいさんします","romaji":"seisan shimasu","meaning":"produce","reading":"せいさんします","sentence":"この会社では、一年間に車を一千万台生産しています。"},
{"kanji":"産業","word":"さんぎょう","romaji":"sangyou","meaning":"industry","reading":"さんぎょう","sentence":"中国の社会と産業について学びたいです。"},
{"kanji":"林","word":"はやし","romaji":"hayashi","meaning":"grove","reading":"はやし","sentence":"その小学校は、林の中に建っています。"},
{"kanji":"森","word":"もり","romaji":"mori","meaning":"forest","reading":"もり","sentence":"森の中にある小さなホテルに泊まりました。"},
{"kanji":"池","word":"いけ","romaji":"ike","meaning":"pond","reading":"いけ","sentence":"公園の池で、子どもとボートに乗りました。"},
{"kanji":"門","word":"もん","romaji":"mon","meaning":"gate","reading":"もん","sentence":"門を開けたら、大きな犬がいました。"},
{"kanji":"薬","word":"くすり","romaji":"kusuri","meaning":"medicine","reading":"くすり","sentence":"頭が痛かったので、薬を飲んで寝ました。"},
{"kanji":"洗います","word":"あらいます","romaji":"araimasu","meaning":"wash","reading":"あらいます","sentence":"朝起きて、顔を洗って、それから朝ごはんを食べます。"},
{"kanji":"洗濯します","word":"せんたくします","romaji":"sentaku shimasu","meaning":"wash; launder","reading":"せんたくします","sentence":"一週間に三回ぐらい洗濯します。"},
{"kanji":"進めます","word":"すすめます","romaji":"susumemasu","meaning":"advance; put forward","reading":"すすめます","sentence":"時間がないから、早く進めましょう。"},
{"kanji":"進みます","word":"すすみます","romaji":"susumimasu","meaning":"advance; go forward","reading":"すすみます","sentence":"もう少し前に進んでください。"},
{"kanji":"暗い","word":"くらい","romaji":"kurai","meaning":"dark","reading":"くらい","sentence":"空が急に暗くなって、雨が降りそうです。"},
{"kanji":"光","word":"ひかり","romaji":"hikari","meaning":"light","reading":"ひかり","sentence":"月の光が部屋の中に入ってきました。"},
{"kanji":"線","word":"せん","romaji":"sen","meaning":"line","reading":"せん","sentence":"危ないですから、線の外に出ないでください。"},
{"kanji":"山手線","word":"やまのてせん","romaji":"Yamanote-sen","meaning":"Yamanote Line","reading":"やまのてせん","sentence":"山手線に乗って、田町駅で降りてください。"}
],
"n5 kanjis": [
{"kanji": "一月", "word": "いちがつ", "romaji": "ichigatsu", "meaning": "January", "reading": "いちがつ"},
{"kanji": "一本", "word": "いっぽん", "romaji": "ippon", "meaning": "one long item", "reading": "いっぽん"},
{"kanji": "一つ", "word": "ひとつ", "romaji": "hitotsu", "meaning": "one item/year old", "reading": "ひとつ"},
{"kanji": "一人", "word": "ひとり", "romaji": "hitori", "meaning": "one person", "reading": "ひとり"},
{"kanji": "二つ", "word": "ふたつ", "romaji": "futatsu", "meaning": "two items/years old", "reading": "ふたつ"},
{"kanji": "二人", "word": "ふたり", "romaji": "futari", "meaning": "two people", "reading": "ふたり"},
{"kanji": "二時", "word": "にじ", "romaji": "niji", "meaning": "two o'clock", "reading": "にじ"},
{"kanji": "二度", "word": "にど", "romaji": "nido", "meaning": "twice", "reading": "にど"},
{"kanji": "三つ", "word": "みっつ", "romaji": "mittsu", "meaning": "three items/years old", "reading": "みっつ"},
{"kanji": "三月", "word": "さんがつ", "romaji": "sangatsu", "meaning": "March", "reading": "さんがつ"},
{"kanji": "三日", "word": "みっか", "romaji": "mikka", "meaning": "3rd of the month", "reading": "みっか"},
{"kanji": "三時", "word": "さんじ", "romaji": "sanji", "meaning": "three o'clock", "reading": "さんじ"},
{"kanji": "四つ", "word": "よっつ", "romaji": "yottsu", "meaning": "four items/years old", "reading": "よっつ"},
{"kanji": "四月", "word": "しがつ", "romaji": "shigatsu", "meaning": "April", "reading": "しがつ"},
{"kanji": "四日", "word": "よっか", "romaji": "yokka", "meaning": "4th of the month", "reading": "よっか"},
{"kanji": "四時", "word": "よじ", "romaji": "yoji", "meaning": "four o'clock", "reading": "よじ"},
{"kanji": "五月", "word": "ごがつ", "romaji": "gogatsu", "meaning": "May", "reading": "ごがつ"},
{"kanji": "五つ", "word": "いつつ", "romaji": "itsutsu", "meaning": "five items/years old", "reading": "いつつ"},
{"kanji": "五日", "word": "いつか", "romaji": "itsuka", "meaning": "5th of the month", "reading": "いつか"},
{"kanji": "五年", "word": "ごねん", "romaji": "gonen", "meaning": "five years", "reading": "ごねん"},
{"kanji": "六つ", "word": "むっつ", "romaji": "muttsu", "meaning": "six items/years old", "reading": "むっつ"},
{"kanji": "六時", "word": "ろくじ", "romaji": "rokuji", "meaning": "six o'clock", "reading": "ろくじ"},
{"kanji": "六日", "word": "むいか", "romaji": "muika", "meaning": "6th of the month", "reading": "むいか"},
{"kanji": "六年生", "word": "ろくねんせい", "romaji": "rokunensei", "meaning": "6th grader", "reading": "ろくねんせい"},
{"kanji": "七つ", "word": "ななつ", "romaji": "nanatsu", "meaning": "seven items/years old", "reading": "ななつ"},
{"kanji": "七時", "word": "しちじ", "romaji": "shichiji", "meaning": "seven o'clock", "reading": "しちじ"},
{"kanji": "七日", "word": "なのか", "romaji": "nanoka", "meaning": "7th of the month", "reading": "なのか"},
{"kanji": "七夕", "word": "たなばた", "romaji": "tanabata", "meaning": "star festival", "reading": "たなばた"},
{"kanji": "八つ", "word": "やっつ", "romaji": "yattsu", "meaning": "eight items/years old", "reading": "やっつ"},
{"kanji": "八時", "word": "はちじ", "romaji": "hachiji", "meaning": "eight o'clock", "reading": "はちじ"},
{"kanji": "八日", "word": "ようか", "romaji": "youka", "meaning": "8th of the month", "reading": "ようか"},
{"kanji": "八月", "word": "はちがつ", "romaji": "hachigatsu", "meaning": "August", "reading": "はちがつ"},
{"kanji": "九つ", "word": "ここのつ", "romaji": "kokonotsu", "meaning": "nine items/years old", "reading": "ここのつ"},
{"kanji": "九人", "word": "きゅうにん/くにん", "romaji": "kyuunin/kunin", "meaning": "nine people", "reading": "きゅうにん/くにん"},
{"kanji": "九九", "word": "くく", "romaji": "kuku", "meaning": "multiplication table", "reading": "くく"},
{"kanji": "九才", "word": "きゅうさい", "romaji": "kyuusai", "meaning": "nine years old", "reading": "きゅうさい"},
{"kanji": "十", "word": "とう/じゅう", "romaji": "tou/juu", "meaning": "ten items/years old", "reading": "とう/じゅう"},
{"kanji": "十時", "word": "じゅうじ", "romaji": "juuji", "meaning": "ten o'clock", "reading": "じゅうじ"},
{"kanji": "十日", "word": "とおか", "romaji": "tooka", "meaning": "10th of the month", "reading": "とおか"},
{"kanji": "三十", "word": "さんじゅう", "romaji": "sanjuu", "meaning": "thirty", "reading": "さんじゅう"},
{"kanji": "百", "word": "ひゃく", "romaji": "hyaku", "meaning": "hundred", "reading": "ひゃく"},
{"kanji": "百円", "word": "ひゃくえん", "romaji": "hyakuen", "meaning": "100 yen", "reading": "ひゃくえん"},
{"kanji": "百人", "word": "ひゃくにん", "romaji": "hyakunin", "meaning": "a hundred people", "reading": "ひゃくにん"},
{"kanji": "三百", "word": "さんびゃく", "romaji": "sanbyaku", "meaning": "three hundred", "reading": "さんびゃく"},
{"kanji": "千", "word": "せん", "romaji": "sen", "meaning": "thousand", "reading": "せん"},
{"kanji": "千円", "word": "せんえん", "romaji": "sen'en", "meaning": "1000 yen", "reading": "せんえん"},
{"kanji": "三千", "word": "さんぜん", "romaji": "sanzen", "meaning": "3000", "reading": "さんぜん"},
{"kanji": "千葉県", "word": "ちばけん", "romaji": "chibaken", "meaning": "Chiba prefecture", "reading": "ちばけん"},
{"kanji": "万", "word": "まん", "romaji": "man", "meaning": "ten thousand", "reading": "まん"},
{"kanji": "三万円", "word": "さんまんえん", "romaji": "sanman'en", "meaning": "thirty thousand yen", "reading": "さんまんえん"},
{"kanji": "二万人", "word": "にまんにん", "romaji": "niman'nin", "meaning": "twenty thousand people", "reading": "にまんにん"},
{"kanji": "万人", "word": "ばんにん", "romaji": "bannin", "meaning": "everybody", "reading": "ばんにん"},
{"kanji": "月", "word": "つき", "romaji": "tsuki", "meaning": "month/moon", "reading": "つき"},
{"kanji": "生年月日", "word": "せいねんがっぴ", "romaji": "seinengappi", "meaning": "birthdate", "reading": "せいねんがっぴ"},
{"kanji": "月曜日", "word": "げつようび", "romaji": "getsuyoubi", "meaning": "Monday", "reading": "げつようび"},
{"kanji": "火", "word": "ひ", "romaji": "hi", "meaning": "fire", "reading": "ひ"},
{"kanji": "火山", "word": "かざん", "romaji": "kazan", "meaning": "volcano", "reading": "かざん"},
{"kanji": "火事", "word": "かじ", "romaji": "kaji", "meaning": "fire", "reading": "かじ"},
{"kanji": "火曜日", "word": "かようび", "romaji": "kayoubi", "meaning": "Tuesday", "reading": "かようび"},
{"kanji": "水", "word": "みず", "romaji": "mizu", "meaning": "water", "reading": "みず"},
{"kanji": "海水", "word": "かいすい", "romaji": "kaisui", "meaning": "sea water", "reading": "かいすい"},
{"kanji": "水曜日", "word": "すいようび", "romaji": "suiyoubi", "meaning": "Wednesday", "reading": "すいようび"},
{"kanji": "水色", "word": "みずいろ", "romaji": "mizuiro", "meaning": "pale blue", "reading": "みずいろ"},
{"kanji": "木", "word": "き", "romaji": "ki", "meaning": "tree", "reading": "き"},
{"kanji": "木曜日", "word": "もくようび", "romaji": "mokuyoubi", "meaning": "Thursday", "reading": "もくようび"},
{"kanji": "木刀", "word": "ぼくとう", "romaji": "bokutou", "meaning": "wooden sword", "reading": "ぼくとう"},
{"kanji": "木の葉", "word": "このは", "romaji": "konoha", "meaning": "leaf", "reading": "このは"},
{"kanji": "お金", "word": "おかね", "romaji": "okane", "meaning": "money", "reading": "おかね"},
{"kanji": "金色", "word": "きんいろ", "romaji": "kin'iro", "meaning": "golden color", "reading": "きんいろ"},
{"kanji": "金曜日", "word": "きんようび", "romaji": "kin'youbi", "meaning": "Friday", "reading": "きんようび"},
{"kanji": "金物", "word": "かなもの", "romaji": "kanamono", "meaning": "metal material", "reading": "かなもの"},
{"kanji": "土", "word": "つち", "romaji": "tsuchi", "meaning": "soil", "reading": "つち"},
{"kanji": "土曜日", "word": "どようび", "romaji": "doyoubi", "meaning": "Saturday", "reading": "どようび"},
{"kanji": "土足", "word": "どそく", "romaji": "dosoku", "meaning": "with one's shoes on", "reading": "どそく"},
{"kanji": "土地", "word": "とち", "romaji": "tochi", "meaning": "land/plot", "reading": "とち"},
{"kanji": "日時", "word": "にちじ", "romaji": "nichiji", "meaning": "time and date", "reading": "にちじ"},
{"kanji": "昨日", "word": "きのう/さくじつ", "romaji": "kinou/sakujitsu", "meaning": "yesterday", "reading": "きのう/さくじつ"},
{"kanji": "日曜日", "word": "にちようび", "romaji": "nichiyoubi", "meaning": "Sunday", "reading": "にちようび"},
{"kanji": "上", "word": "うえ", "romaji": "ue", "meaning": "top", "reading": "うえ"},
{"kanji": "上下", "word": "じょうげ/うえした", "romaji": "jouge/ueshita", "meaning": "top and bottom", "reading": "じょうげ/うえした"},
{"kanji": "上り線", "word": "のぼりせん", "romaji": "noborisen", "meaning": "inbound lane", "reading": "のぼりせん"},
{"kanji": "上着", "word": "うわぎ", "romaji": "uwagi", "meaning": "jacket", "reading": "うわぎ"},
{"kanji": "下", "word": "した", "romaji": "shita", "meaning": "bottom", "reading": "した"},
{"kanji": "下がる", "word": "さがる", "romaji": "sagaru", "meaning": "to go down", "reading": "さがる"},
{"kanji": "下着", "word": "したぎ", "romaji": "shitagi", "meaning": "underwear", "reading": "したぎ"},
{"kanji": "地下鉄", "word": "ちかてつ", "romaji": "chikatetsu", "meaning": "subway", "reading": "ちかてつ"},
{"kanji": "中", "word": "なか", "romaji": "naka", "meaning": "inside", "reading": "なか"},
{"kanji": "中学校", "word": "ちゅうがっこう", "romaji": "chuugakkou", "meaning": "junior high school", "reading": "ちゅうがっこう"},
{"kanji": "夜中", "word": "よなか", "romaji": "yonaka", "meaning": "midnight", "reading": "よなか"},
{"kanji": "一日中", "word": "いちにちじゅう", "romaji": "ichinichijuu", "meaning": "all day (long)", "reading": "いちにちじゅう"},
{"kanji": "右", "word": "みぎ", "romaji": "migi", "meaning": "right", "reading": "みぎ"},
{"kanji": "右手", "word": "みぎて", "romaji": "migite", "meaning": "right hand", "reading": "みぎて"},
{"kanji": "右折", "word": "うせつ", "romaji": "usetsu", "meaning": "turn right", "reading": "うせつ"},
{"kanji": "右側", "word": "みぎがわ", "romaji": "migigawa", "meaning": "right side", "reading": "みぎがわ"},
{"kanji": "左", "word": "ひだり", "romaji": "hidari", "meaning": "left", "reading": "ひだり"},
{"kanji": "左手", "word": "ひだりて", "romaji": "hidarite", "meaning": "left hand", "reading": "ひだりて"},
{"kanji": "左折", "word": "させつ", "romaji": "sasetsu", "meaning": "turn left", "reading": "させつ"},
{"kanji": "左右", "word": "さゆう", "romaji": "sayuu", "meaning": "left and right", "reading": "さゆう"},
{"kanji": "東", "word": "ひがし", "romaji": "higashi", "meaning": "east", "reading": "ひがし"},
{"kanji": "東京", "word": "とうきょう", "romaji": "toukyou", "meaning": "Tokyo", "reading": "とうきょう"},
{"kanji": "東日本", "word": "ひがしにほん", "romaji": "higashinihon", "meaning": "Eastern Japan", "reading": "ひがしにほん"},
{"kanji": "東口", "word": "ひがしぐち", "romaji": "higashiguchi", "meaning": "east exit", "reading": "ひがしぐち"},
{"kanji": "西", "word": "にし", "romaji": "nishi", "meaning": "west", "reading": "にし"},
{"kanji": "東西", "word": "とうざい", "romaji": "touzai", "meaning": "east and west", "reading": "とうざい"},
{"kanji": "西日本", "word": "にしにほん", "romaji": "nishinihon", "meaning": "Western Japan", "reading": "にしにほん"},
{"kanji": "西洋", "word": "せいよう", "romaji": "seiyou", "meaning": "the West; Europe", "reading": "せいよう"},
{"kanji": "南", "word": "みなみ", "romaji": "minami", "meaning": "south", "reading": "みなみ"},
{"kanji": "南口", "word": "みなみぐち", "romaji": "minamiguchi", "meaning": "south exit", "reading": "みなみぐち"},
{"kanji": "東南アジア", "word": "とうなんアジア", "romaji": "tounan Ajia", "meaning": "South East Asia", "reading": "とうなんアジア"},
{"kanji": "南米", "word": "なんべい", "romaji": "nanbei", "meaning": "South America", "reading": "なんべい"},
{"kanji": "北", "word": "きた", "romaji": "kita", "meaning": "north", "reading": "きた"},
{"kanji": "南北", "word": "なんぼく", "romaji": "nanboku", "meaning": "south and north", "reading": "なんぼく"},
{"kanji": "北海道", "word": "ほっかいどう", "romaji": "hokkaidou", "meaning": "Hokkaido prefecture", "reading": "ほっかいどう"},
{"kanji": "東北", "word": "とうほく", "romaji": "touhoku", "meaning": "Northeastern Japan", "reading": "とうほく"},
{"kanji": "口", "word": "くち", "romaji": "kuchi", "meaning": "mouth", "reading": "くち"},
{"kanji": "一口", "word": "ひとくち", "romaji": "hitokuchi", "meaning": "a bite", "reading": "ひとくち"},
{"kanji": "人口", "word": "じんこう", "romaji": "jinkou", "meaning": "population", "reading": "じんこう"},
{"kanji": "入口", "word": "いりぐち", "romaji": "iriguchi", "meaning": "entrance", "reading": "いりぐち"},
{"kanji": "目", "word": "め", "romaji": "me", "meaning": "eye", "reading": "め"},
{"kanji": "右目", "word": "みぎめ", "romaji": "migime", "meaning": "right eye", "reading": "みぎめ"},
{"kanji": "一日目", "word": "いちにちめ", "romaji": "ichinichime", "meaning": "the first day", "reading": "いちにちめ"},
{"kanji": "目次", "word": "もくじ", "romaji": "mokuji", "meaning": "a table of contents", "reading": "もくじ"},
{"kanji": "耳", "word": "みみ", "romaji": "mimi", "meaning": "ear", "reading": "みみ"},
{"kanji": "左耳", "word": "ひだりみみ", "romaji": "hidarimimi", "meaning": "left ear", "reading": "ひだりみみ"},
{"kanji": "耳元", "word": "みみもと", "romaji": "mimimoto", "meaning": "(in) one's ear", "reading": "みみもと"},
{"kanji": "耳鼻科", "word": "じびか", "romaji": "jibika", "meaning": "otolaryngology", "reading": "じびか"},
{"kanji": "手", "word": "て", "romaji": "te", "meaning": "hand", "reading": "て"},
{"kanji": "手話", "word": "しゅわ", "romaji": "shuwa", "meaning": "sign language", "reading": "しゅわ"},
{"kanji": "上手", "word": "じょうず", "romaji": "jouzu", "meaning": "skillful", "reading": "じょうず"},
{"kanji": "足", "word": "あし", "romaji": "ashi", "meaning": "foot/leg", "reading": "あし"},
{"kanji": "後足", "word": "うしろあし", "romaji": "ushiroashi", "meaning": "hind leg", "reading": "うしろあし"},
{"kanji": "足首", "word": "あしくび", "romaji": "ashikubi", "meaning": "ankle", "reading": "あしくび"},
{"kanji": "力", "word": "ちから", "romaji": "chikara", "meaning": "power", "reading": "ちから"},
{"kanji": "体力", "word": "たいりょく", "romaji": "tairyoku", "meaning": "physical strength", "reading": "たいりょく"},
{"kanji": "水力", "word": "すいりょく", "romaji": "suiryoku", "meaning": "water power", "reading": "すいりょく"},
{"kanji": "気力", "word": "きりょく", "romaji": "kiryoku", "meaning": "verve, vitality, drive", "reading": "きりょく"},
{"kanji": "人", "word": "ひと", "romaji": "hito", "meaning": "person/human", "reading": "ひと"},
{"kanji": "人間", "word": "にんげん", "romaji": "ningen", "meaning": "human", "reading": "にんげん"},
{"kanji": "人気", "word": "にんき", "romaji": "ninki", "meaning": "popular", "reading": "にんき"},
{"kanji": "日本人", "word": "にほんじん", "romaji": "nihonjin", "meaning": "Japanese", "reading": "にほんじん"},
{"kanji": "男の子", "word": "おとこのこ", "romaji": "otokonoko", "meaning": "boy", "reading": "おとこのこ"},
{"kanji": "女の子", "word": "おんなのこ", "romaji": "onnanoko", "meaning": "girl", "reading": "おんなのこ"},
{"kanji": "男子", "word": "だんし", "romaji": "danshi", "meaning": "boy(s)", "reading": "だんし"},
{"kanji": "子ども", "word": "こども", "romaji": "kodomo", "meaning": "child", "reading": "こども"},
{"kanji": "男性", "word": "だんせい", "romaji": "dansei", "meaning": "man/men", "reading": "だんせい"},
{"kanji": "男前", "word": "おとこまえ", "romaji": "otokomae", "meaning": "handsome", "reading": "おとこまえ"},
{"kanji": "女性", "word": "じょせい", "romaji": "josei", "meaning": "woman/women", "reading": "じょせい"},
{"kanji": "女子", "word": "じょし", "romaji": "joshi", "meaning": "girl(s)", "reading": "じょし"},
{"kanji": "女の人", "word": "おんなのひと", "romaji": "onnanohito", "meaning": "woman", "reading": "おんなのひと"},
{"kanji": "父", "word": "ちち", "romaji": "chichi", "meaning": "father", "reading": "ちち"},
{"kanji": "お父さん", "word": "おとうさん", "romaji": "otousan", "meaning": "father/dad", "reading": "おとうさん"},
{"kanji": "父母", "word": "ふぼ", "romaji": "fubo", "meaning": "father and mother/parents", "reading": "ふぼ"},
{"kanji": "祖父", "word": "そふ", "romaji": "sofu", "meaning": "grandfather", "reading": "そふ"},
{"kanji": "母", "word": "はは", "romaji": "haha", "meaning": "mother", "reading": "はは"},
{"kanji": "お母さん", "word": "おかあさん", "romaji": "okaasan", "meaning": "mother/mom", "reading": "おかあさん"},
{"kanji": "母子", "word": "ぼし", "romaji": "boshi", "meaning": "mother and child(ren)", "reading": "ぼし"},
{"kanji": "母国", "word": "ぼこく", "romaji": "bokoku", "meaning": "mother country", "reading": "ぼこく"},
{"kanji": "名前", "word": "なまえ", "romaji": "namae", "meaning": "name", "reading": "なまえ"},
{"kanji": "三名", "word": "さんめい", "romaji": "sanmei", "meaning": "three people", "reading": "さんめい"},
{"kanji": "有名", "word": "ゆうめい", "romaji": "yuumei", "meaning": "famous", "reading": "ゆうめい"},
{"kanji": "名字", "word": "みょうじ", "romaji": "myouji", "meaning": "family name", "reading": "みょうじ"},
{"kanji": "友", "word": "とも", "romaji": "tomo", "meaning": "friend", "reading": "とも"},
{"kanji": "友だち", "word": "ともだち", "romaji": "tomodachi", "meaning": "friend", "reading": "ともだち"},
{"kanji": "友人", "word": "ゆうじん", "romaji": "yuujin", "meaning": "friend", "reading": "ゆうじん"},
{"kanji": "親友", "word": "しんゆう", "romaji": "shinyuu", "meaning": "best friend", "reading": "しんゆう"},
{"kanji": "時間", "word": "じかん", "romaji": "jikan", "meaning": "time", "reading": "じかん"},
{"kanji": "一時間", "word": "いちじかん", "romaji": "ichijikan", "meaning": "1 hour", "reading": "いちじかん"},
{"kanji": "時計", "word": "とけい", "romaji": "tokei", "meaning": "clock, watch", "reading": "とけい"},
{"kanji": "間", "word": "あいだ", "romaji": "aida", "meaning": "span", "reading": "あいだ"},
{"kanji": "間に合う", "word": "まにあう", "romaji": "maniau", "meaning": "to be in time", "reading": "まにあう"},
{"kanji": "正午", "word": "しょうご", "romaji": "shougo", "meaning": "noon", "reading": "しょうご"},
{"kanji": "午前", "word": "ごぜん", "romaji": "gozen", "meaning": "morning", "reading": "ごぜん"},
{"kanji": "午後", "word": "ごご", "romaji": "gogo", "meaning": "afternoon", "reading": "ごご"},
{"kanji": "正午前", "word": "しょうごまえ", "romaji": "shougomae", "meaning": "before noon", "reading": "しょうごまえ"},
{"kanji": "後", "word": "うしろ", "romaji": "ushiro", "meaning": "back, rear", "reading": "うしろ"},
{"kanji": "前後", "word": "ぜんご/まえうしろ", "romaji": "zengo/maeushiro", "meaning": "front and rear", "reading": "ぜんご/まえうしろ"},
{"kanji": "後半", "word": "こうはん", "romaji": "kouhan", "meaning": "latter half", "reading": "こうはん"},
{"kanji": "三日前", "word": "みっかまえ", "romaji": "mikkamae", "meaning": "three days ago", "reading": "みっかまえ"},
{"kanji": "前回", "word": "ぜんかい", "romaji": "zenkai", "meaning": "last time", "reading": "ぜんかい"},
{"kanji": "今", "word": "いま", "romaji": "ima", "meaning": "now", "reading": "いま"},
{"kanji": "今年", "word": "ことし", "romaji": "kotoshi", "meaning": "this year", "reading": "ことし"},
{"kanji": "今月", "word": "こんげつ", "romaji": "kongetsu", "meaning": "this month", "reading": "こんげつ"},
{"kanji": "今日", "word": "きょう", "romaji": "kyou", "meaning": "today", "reading": "きょう"},
{"kanji": "来年", "word": "らいねん", "romaji": "rainen", "meaning": "next year", "reading": "らいねん"},
{"kanji": "三年生", "word": "さんねんせい", "romaji": "sannensei", "meaning": "third grader", "reading": "さんねんせい"},
{"kanji": "新年", "word": "しんねん", "romaji": "shinnen", "meaning": "new year", "reading": "しんねん"},
{"kanji": "半分", "word": "はんぶん", "romaji": "hanbun", "meaning": "half", "reading": "はんぶん"},
{"kanji": "半日", "word": "はんにち", "romaji": "hannichi", "meaning": "half day", "reading": "はんにち"},
{"kanji": "三時半", "word": "さんじはん", "romaji": "sanjihan", "meaning": "half past three", "reading": "さんじはん"},
{"kanji": "7月半ば", "word": "しちがつなかば", "romaji": "shichigatsunakaba", "meaning": "in the middle of July", "reading": "しちがつなかば"},
{"kanji": "分かる", "word": "わかる", "romaji": "wakaru", "meaning": "to understand", "reading": "わかる"},
{"kanji": "分ける", "word": "わける", "romaji": "wakeru", "meaning": "to divide", "reading": "わける"},
{"kanji": "気分", "word": "きぶん", "romaji": "kibun", "meaning": "feeling", "reading": "きぶん"},
{"kanji": "毎日", "word": "まいにち", "romaji": "mainichi", "meaning": "every day", "reading": "まいにち"},
{"kanji": "毎回", "word": "まいかい", "romaji": "maikai", "meaning": "every time", "reading": "まいかい"},
{"kanji": "毎朝", "word": "まいあさ", "romaji": "maiasa", "meaning": "every morning", "reading": "まいあさ"},
{"kanji": "毎年", "word": "まいとし", "romaji": "maitoshi", "meaning": "every year", "reading": "まいとし"},
{"kanji": "一週目", "word": "いっしゅうめ", "romaji": "isshuume", "meaning": "the first week", "reading": "いっしゅうめ"},
{"kanji": "一週間", "word": "いっしゅうかん", "romaji": "isshuukan", "meaning": "one week", "reading": "いっしゅうかん"},
{"kanji": "週末", "word": "しゅうまつ", "romaji": "shuumatsu", "meaning": "weekend", "reading": "しゅうまつ"},
{"kanji": "週休二日", "word": "しゅうきゅうふつか", "romaji": "shuukyuufutsuka", "meaning": "a five-day week", "reading": "しゅうきゅうふつか"},
{"kanji": "学ぶ", "word": "まなぶ", "romaji": "manabu", "meaning": "to learn", "reading": "まなぶ"},
{"kanji": "学校", "word": "がっこう", "romaji": "gakkou", "meaning": "school", "reading": "がっこう"},
{"kanji": "語学", "word": "ごがく", "romaji": "gogaku", "meaning": "language", "reading": "ごがく"},
{"kanji": "学生", "word": "がくせい", "romaji": "gakusei", "meaning": "student", "reading": "がくせい"},
{"kanji": "小学校", "word": "しょうがっこう", "romaji": "shougakkou", "meaning": "primary school", "reading": "しょうがっこう"},
{"kanji": "高校", "word": "こうこう", "romaji": "koukou", "meaning": "high school", "reading": "こうこう"},
{"kanji": "先日", "word": "せんじつ", "romaji": "senjitsu", "meaning": "the other day", "reading": "せんじつ"},
{"kanji": "先生", "word": "せんせい", "romaji": "sensei", "meaning": "teacher", "reading": "せんせい"},
{"kanji": "つま先", "word": "つまさき", "romaji": "tsumasaki", "meaning": "tiptoe", "reading": "つまさき"},
{"kanji": "先月", "word": "せんげつ", "romaji": "sengetsu", "meaning": "last month", "reading": "せんげつ"},
{"kanji": "生き物", "word": "いきもの", "romaji": "ikimono", "meaning": "living things", "reading": "いきもの"},
{"kanji": "生活", "word": "せいかつ", "romaji": "seikatsu", "meaning": "life/living", "reading": "せいかつ"},
{"kanji": "生まれる", "word": "うまれる", "romaji": "umareru", "meaning": "to be born", "reading": "うまれる"},
{"kanji": "誕生日", "word": "たんじょうび", "romaji": "tanjoubi", "meaning": "birthday", "reading": "たんじょうび"},
{"kanji": "雨", "word": "あめ", "romaji": "ame", "meaning": "rain", "reading": "あめ"},
{"kanji": "大雨", "word": "おおあめ", "romaji": "ooame", "meaning": "heavy rain", "reading": "おおあめ"},
{"kanji": "雨音", "word": "あまおと", "romaji": "amaoto", "meaning": "rain sound", "reading": "あまおと"},
{"kanji": "雨天", "word": "うてん", "romaji": "uten", "meaning": "rainy weather", "reading": "うてん"},
{"kanji": "花", "word": "はな", "romaji": "hana", "meaning": "flower", "reading": "はな"},
{"kanji": "花火", "word": "はなび", "romaji": "hanabi", "meaning": "fireworks", "reading": "はなび"},
{"kanji": "草花", "word": "くさばな", "romaji": "kusabana", "meaning": "plants and flowers", "reading": "くさばな"},
{"kanji": "花びん", "word": "はなびん", "romaji": "hanabin", "meaning": "a flower vase", "reading": "はなびん"},
{"kanji": "魚", "word": "さかな", "romaji": "sakana", "meaning": "fish", "reading": "さかな"},
{"kanji": "魚屋", "word": "さかなや", "romaji": "sakanaya", "meaning": "fish store", "reading": "さかなや"},
{"kanji": "魚市場", "word": "うおいちば", "romaji": "uoichiba", "meaning": "fish market", "reading": "うおいちば"},
{"kanji": "金魚", "word": "きんぎょ", "romaji": "kingyo", "meaning": "goldfish", "reading": "きんぎょ"},
{"kanji": "空っぽ", "word": "からっぽ", "romaji": "karappo", "meaning": "empty", "reading": "からっぽ"},
{"kanji": "空", "word": "そら", "romaji": "sora", "meaning": "sky", "reading": "そら"},
{"kanji": "青空", "word": "あおぞら", "romaji": "aozora", "meaning": "blue sky", "reading": "あおぞら"},
{"kanji": "空気", "word": "くうき", "romaji": "kuuki", "meaning": "air", "reading": "くうき"},
{"kanji": "山", "word": "やま", "romaji": "yama", "meaning": "mountain", "reading": "やま"},
{"kanji": "山登り", "word": "やまのぼり", "romaji": "yamanobori", "meaning": "mountain trekking", "reading": "やまのぼり"},
{"kanji": "富士山", "word": "ふじさん", "romaji": "fujisan", "meaning": "Mt. Fuji", "reading": "ふじさん"},
{"kanji": "小川さん", "word": "おがわさん", "romaji": "ogawasan", "meaning": "Mr./Ms. Ogawa", "reading": "おがわさん"},
{"kanji": "川上", "word": "かわかみ", "romaji": "kawakami", "meaning": "upriver", "reading": "かわかみ"},
{"kanji": "川下", "word": "かわしも", "romaji": "kawashimo", "meaning": "downstream", "reading": "かわしも"},
{"kanji": "河川", "word": "かせん", "romaji": "kasen", "meaning": "river", "reading": "かせん"},
{"kanji": "天気", "word": "てんき", "romaji": "tenki", "meaning": "weather", "reading": "てんき"},
{"kanji": "天国", "word": "てんごく", "romaji": "tengoku", "meaning": "heaven", "reading": "てんごく"},
{"kanji": "天の川", "word": "あまのがわ", "romaji": "amanogawa", "meaning": "Milky Way", "reading": "あまのがわ"},
{"kanji": "天才", "word": "てんさい", "romaji": "tensai", "meaning": "genius", "reading": "てんさい"},
{"kanji": "気をつける", "word": "きをつける", "romaji": "ki o tsukeru", "meaning": "to take care", "reading": "きをつける"},
{"kanji": "気持ち", "word": "きもち", "romaji": "kimochi", "meaning": "feeling", "reading": "きもち"},
{"kanji": "気配", "word": "けはい", "romaji": "kehai", "meaning": "a sign", "reading": "けはい"},
{"kanji": "田んぼ", "word": "たんぼ", "romaji": "tanbo", "meaning": "rice field", "reading": "たんぼ"},
{"kanji": "山田さん", "word": "やまださん", "romaji": "yamadasan", "meaning": "Mr./Ms. Yamada", "reading": "やまださん"},
{"kanji": "水田", "word": "すいでん", "romaji": "suiden", "meaning": "rice field", "reading": "すいでん"},
{"kanji": "油田", "word": "ゆでん", "romaji": "yuden", "meaning": "oil field", "reading": "ゆでん"},
{"kanji": "牛", "word": "うし", "romaji": "ushi", "meaning": "cow", "reading": "うし"},
{"kanji": "牛乳", "word": "ぎゅうにゅう", "romaji": "gyuunyuu", "meaning": "milk", "reading": "ぎゅうにゅう"},
{"kanji": "牛肉", "word": "ぎゅうにく", "romaji": "gyuuniku", "meaning": "beef", "reading": "ぎゅうにく"},
{"kanji": "水牛", "word": "すいぎゅう", "romaji": "suigyuu", "meaning": "buffalo", "reading": "すいぎゅう"},
{"kanji": "馬", "word": "うま", "romaji": "uma", "meaning": "horse", "reading": "うま"},
{"kanji": "馬車", "word": "ばしゃ", "romaji": "basha", "meaning": "carriage", "reading": "ばしゃ"},
{"kanji": "木馬", "word": "もくば", "romaji": "mokuba", "meaning": "wooden horse", "reading": "もくば"},
{"kanji": "乗馬", "word": "じょうば", "romaji": "jouba", "meaning": "horse riding", "reading": "じょうば"},
{"kanji": "貝", "word": "かい", "romaji": "kai", "meaning": "shellfish", "reading": "かい"},
{"kanji": "貝がら", "word": "かいがら", "romaji": "kaigara", "meaning": "shell", "reading": "かいがら"},
{"kanji": "貝料理", "word": "かいりょうり", "romaji": "kairyouri", "meaning": "shellfish dishes", "reading": "かいりょうり"},
{"kanji": "生の貝", "word": "なまのかい", "romaji": "namanokai", "meaning": "raw shellfish", "reading": "なまのかい"},
{"kanji": "大きい", "word": "おおきい", "romaji": "ookii", "meaning": "big/large", "reading": "おおきい"},
{"kanji": "大学", "word": "だいがく", "romaji": "daigaku", "meaning": "university", "reading": "だいがく"},
{"kanji": "大声", "word": "おおごえ", "romaji": "oogoe", "meaning": "loud voice", "reading": "おおごえ"},
{"kanji": "大半", "word": "たいはん", "romaji": "taihan", "meaning": "majority", "reading": "たいはん"},
{"kanji": "小さい", "word": "ちいさい", "romaji": "chiisai", "meaning": "small", "reading": "ちいさい"},
{"kanji": "大小", "word": "だいしょう", "romaji": "daishou", "meaning": "size, large and small", "reading": "だいしょう"},
{"kanji": "小川", "word": "おがわ", "romaji": "ogawa", "meaning": "stream", "reading": "おがわ"},
{"kanji": "小指", "word": "こゆび", "romaji": "koyubi", "meaning": "little finger", "reading": "こゆび"},
{"kanji": "高い", "word": "たかい", "romaji": "takai", "meaning": "high/expensive", "reading": "たかい"},
{"kanji": "円高", "word": "えんだか", "romaji": "endaka", "meaning": "strong yen", "reading": "えんだか"},
{"kanji": "高台", "word": "たかだい", "romaji": "takadai", "meaning": "upland", "reading": "たかだい"},
{"kanji": "安い", "word": "やすい", "romaji": "yasui", "meaning": "cheap", "reading": "やすい"},
{"kanji": "安売り", "word": "やすうり", "romaji": "yasuuri", "meaning": "sale", "reading": "やすうり"},
{"kanji": "安全", "word": "あんぜん", "romaji": "anzen", "meaning": "safety", "reading": "あんぜん"},
{"kanji": "安心", "word": "あんしん", "romaji": "anshin", "meaning": "relief", "reading": "あんしん"},
{"kanji": "多い", "word": "おおい", "romaji": "ooi", "meaning": "many/much", "reading": "おおい"},
{"kanji": "多数", "word": "たすう", "romaji": "tasuu", "meaning": "a large number", "reading": "たすう"},
{"kanji": "多々", "word": "たた", "romaji": "tata", "meaning": "many things/times", "reading": "たた"},
{"kanji": "多少", "word": "たしょう", "romaji": "tashou", "meaning": "some/a few/a little", "reading": "たしょう"},
{"kanji": "少ない", "word": "すくない", "romaji": "sukunai", "meaning": "a little/a few", "reading": "すくない"},
{"kanji": "少年", "word": "しょうねん", "romaji": "shounen", "meaning": "boy", "reading": "しょうねん"},
{"kanji": "少し", "word": "すこし", "romaji": "sukoshi", "meaning": "a few, a little", "reading": "すこし"},
{"kanji": "長い", "word": "ながい", "romaji": "nagai", "meaning": "long", "reading": "ながい"},
{"kanji": "長時間", "word": "ちょうじかん", "romaji": "choujikan", "meaning": "long time", "reading": "ちょうじかん"},
{"kanji": "社長", "word": "しゃちょう", "romaji": "shachou", "meaning": "company president", "reading": "しゃちょう"},
{"kanji": "長短", "word": "ちょうたん", "romaji": "choutan", "meaning": "long and short/strong and weak", "reading": "ちょうたん"},
{"kanji": "古い", "word": "ふるい", "romaji": "furui", "meaning": "old", "reading": "ふるい"},
{"kanji": "中古", "word": "ちゅうこ", "romaji": "chuuko", "meaning": "used", "reading": "ちゅうこ"},
{"kanji": "古くさい", "word": "ふるくさい", "romaji": "furukusai", "meaning": "out of date", "reading": "ふるくさい"},
{"kanji": "古紙", "word": "こし", "romaji": "koshi", "meaning": "used paper", "reading": "こし"},
{"kanji": "新しい", "word": "あたらしい", "romaji": "atarashii", "meaning": "new", "reading": "あたらしい"},
{"kanji": "新人", "word": "しんじん", "romaji": "shinjin", "meaning": "newcomer", "reading": "しんじん"},
{"kanji": "新聞", "word": "しんぶん", "romaji": "shinbun", "meaning": "newspaper", "reading": "しんぶん"},
{"kanji": "早い", "word": "はやい", "romaji": "hayai", "meaning": "early", "reading": "はやい"},
{"kanji": "早朝", "word": "そうちょう", "romaji": "souchou", "meaning": "early morning", "reading": "そうちょう"},
{"kanji": "早送り", "word": "はやおくり", "romaji": "hayaokuri", "meaning": "fast forward", "reading": "はやおくり"},
{"kanji": "早起き", "word": "はやおき", "romaji": "hayaoki", "meaning": "an early riser", "reading": "はやおき"},
{"kanji": "行く", "word": "いく", "romaji": "iku", "meaning": "to go", "reading": "いく"},
{"kanji": "銀行", "word": "ぎんこう", "romaji": "ginkou", "meaning": "bank", "reading": "ぎんこう"},
{"kanji": "一行", "word": "いっこう/いちぎょう", "romaji": "ikkou/ichigyou", "meaning": "party/a line", "reading": "いっこう/いちぎょう"},
{"kanji": "行き方", "word": "いきかた", "romaji": "ikikata", "meaning": "how to get to a place", "reading": "いきかた"},
{"kanji": "来る", "word": "くる", "romaji": "kuru", "meaning": "to come", "reading": "くる"},
{"kanji": "将来", "word": "しょうらい", "romaji": "shourai", "meaning": "future", "reading": "しょうらい"},
{"kanji": "来日", "word": "らいにち", "romaji": "rainichi", "meaning": "coming to Japan", "reading": "らいにち"},
{"kanji": "食べる", "word": "たべる", "romaji": "taberu", "meaning": "to eat", "reading": "たべる"},
{"kanji": "食事", "word": "しょくじ", "romaji": "shokuji", "meaning": "meal", "reading": "しょくじ"},
{"kanji": "外食する", "word": "がいしょくする", "romaji": "gaishoku suru", "meaning": "to eat out", "reading": "がいしょくする"},
{"kanji": "食後", "word": "しょくご", "romaji": "shokugo", "meaning": "after a meal", "reading": "しょくご"},
{"kanji": "飲む", "word": "のむ", "romaji": "nomu", "meaning": "to drink", "reading": "のむ"},
{"kanji": "飲み物", "word": "のみもの", "romaji": "nomimono", "meaning": "beverage", "reading": "のみもの"},
{"kanji": "飲食", "word": "いんしょく", "romaji": "inshoku", "meaning": "eat and drink", "reading": "いんしょく"},
{"kanji": "飲酒", "word": "いんしゅ", "romaji": "inshu", "meaning": "drinking alcohol", "reading": "いんしゅ"},
{"kanji": "見る", "word": "みる", "romaji": "miru", "meaning": "to see", "reading": "みる"},
{"kanji": "見学", "word": "けんがく", "romaji": "kengaku", "meaning": "looking around", "reading": "けんがく"},
{"kanji": "見た目", "word": "みため", "romaji": "mitame", "meaning": "appearance", "reading": "みため"},
{"kanji": "会見", "word": "かいけん", "romaji": "kaiken", "meaning": "press conference", "reading": "かいけん"},
{"kanji": "言う", "word": "いう", "romaji": "iu", "meaning": "to say/tell", "reading": "いう"},
{"kanji": "言語", "word": "げんご", "romaji": "gengo", "meaning": "language", "reading": "げんご"},
{"kanji": "言い方", "word": "いいかた", "romaji": "iikata", "meaning": "way to say", "reading": "いいかた"},
{"kanji": "発言", "word": "はつげん", "romaji": "hatsugen", "meaning": "comment/remark", "reading": "はつげん"},
{"kanji": "話す", "word": "はなす", "romaji": "hanasu", "meaning": "to speak/talk", "reading": "はなす"},
{"kanji": "話", "word": "はなし", "romaji": "hanashi", "meaning": "story", "reading": "はなし"},
{"kanji": "会話", "word": "かいわ", "romaji": "kaiwa", "meaning": "conversation", "reading": "かいわ"},
{"kanji": "電話", "word": "でんわ", "romaji": "denwa", "meaning": "telephone", "reading": "でんわ"},
{"kanji": "読む", "word": "よむ", "romaji": "yomu", "meaning": "to read", "reading": "よむ"},
{"kanji": "読者", "word": "どくしゃ", "romaji": "dokusha", "meaning": "reader", "reading": "どくしゃ"},
{"kanji": "読書", "word": "どくしょ", "romaji": "dokusho", "meaning": "reading", "reading": "どくしょ"},
{"kanji": "音読", "word": "おんどく", "romaji": "ondoku", "meaning": "reading aloud", "reading": "おんどく"},
{"kanji": "聞く", "word": "きく", "romaji": "kiku", "meaning": "to listen/to hear", "reading": "きく"},
{"kanji": "聞き手", "word": "ききて", "romaji": "kikite", "meaning": "listener", "reading": "ききて"},
{"kanji": "聞こえる", "word": "きこえる", "romaji": "kikoeru", "meaning": "can be heard", "reading": "きこえる"},
{"kanji": "出る", "word": "でる", "romaji": "deru", "meaning": "to go out", "reading": "でる"},
{"kanji": "出国", "word": "しゅっこく", "romaji": "shukkoku", "meaning": "leaving a country", "reading": "しゅっこく"},
{"kanji": "出席する", "word": "しゅっせきする", "romaji": "shusseki suru", "meaning": "to attend", "reading": "しゅっせきする"},
{"kanji": "出口", "word": "でぐち", "romaji": "deguchi", "meaning": "exit", "reading": "でぐち"},
{"kanji": "入る", "word": "はいる", "romaji": "hairu", "meaning": "to enter", "reading": "はいる"},
{"kanji": "入学", "word": "にゅうがく", "romaji": "nyuugaku", "meaning": "entering (school)", "reading": "にゅうがく"},
{"kanji": "出入り", "word": "でいり", "romaji": "deiri", "meaning": "in and out/coming and going", "reading": "でいり"},
{"kanji": "書く", "word": "かく", "romaji": "kaku", "meaning": "to write", "reading": "かく"},
{"kanji": "辞書", "word": "じしょ", "romaji": "jisho", "meaning": "dictionary", "reading": "じしょ"},
{"kanji": "書き方", "word": "かきかた", "romaji": "kakikata", "meaning": "way to write", "reading": "かきかた"},
{"kanji": "文書", "word": "ぶんしょ", "romaji": "bunsho", "meaning": "document", "reading": "ぶんしょ"},
{"kanji": "休む", "word": "やすむ", "romaji": "yasumu", "meaning": "to rest", "reading": "やすむ"},
{"kanji": "休日", "word": "きゅうじつ", "romaji": "kyuujitsu", "meaning": "holiday", "reading": "きゅうじつ"},
{"kanji": "休校日", "word": "きゅうこうび", "romaji": "kyuukoubi", "meaning": "no school day", "reading": "きゅうこうび"},
{"kanji": "夏休み", "word": "なつやすみ", "romaji": "natsuyasumi", "meaning": "summer vacation", "reading": "なつやすみ"},
{"kanji": "会う", "word": "あう", "romaji": "au", "meaning": "to meet", "reading": "あう"},
{"kanji": "会社", "word": "かいしゃ", "romaji": "kaisha", "meaning": "company", "reading": "かいしゃ"},
{"kanji": "会議", "word": "かいぎ", "romaji": "kaigi", "meaning": "meeting", "reading": "かいぎ"},
{"kanji": "社会", "word": "しゃかい", "romaji": "shakai", "meaning": "society", "reading": "しゃかい"},
{"kanji": "買う", "word": "かう", "romaji": "kau", "meaning": "to buy", "reading": "かう"},
{"kanji": "買い物", "word": "かいもの", "romaji": "kaimono", "meaning": "shopping", "reading": "かいもの"},
{"kanji": "売買", "word": "ばいばい", "romaji": "baibai", "meaning": "buying and selling", "reading": "ばいばい"},
{"kanji": "買い食い", "word": "かいぐい", "romaji": "kaigui", "meaning": "to buy and eat on the street", "reading": "かいぐい"},
{"kanji": "立つ", "word": "たつ", "romaji": "tatsu", "meaning": "to stand", "reading": "たつ"},
{"kanji": "国立", "word": "こくりつ", "romaji": "kokuritsu", "meaning": "national", "reading": "こくりつ"},
{"kanji": "立ち上がる", "word": "たちあがる", "romaji": "tachiagaru", "meaning": "to stand up", "reading": "たちあがる"},
{"kanji": "立体", "word": "りったい", "romaji": "rittai", "meaning": "solid", "reading": "りったい"},
{"kanji": "駅", "word": "えき", "romaji": "eki", "meaning": "station", "reading": "えき"},
{"kanji": "駅前", "word": "えきまえ", "romaji": "ekimae", "meaning": "in front of the station", "reading": "えきまえ"},
{"kanji": "駅員", "word": "えきいん", "romaji": "ekiin", "meaning": "station worker", "reading": "えきいん"},
{"kanji": "駅長", "word": "えきちょう", "romaji": "ekichou", "meaning": "stationmaster", "reading": "えきちょう"},
{"kanji": "車", "word": "くるま", "romaji": "kuruma", "meaning": "car", "reading": "くるま"},
{"kanji": "電車", "word": "でんしゃ", "romaji": "densha", "meaning": "train", "reading": "でんしゃ"},
{"kanji": "外車", "word": "がいしゃ", "romaji": "gaisha", "meaning": "foreign-made car", "reading": "がいしゃ"},
{"kanji": "新車", "word": "しんしゃ", "romaji": "shinsha", "meaning": "new car", "reading": "しんしゃ"},
{"kanji": "神社", "word": "じんじゃ", "romaji": "jinja", "meaning": "shrine", "reading": "じんじゃ"},
{"kanji": "社", "word": "やしろ/しゃ", "romaji": "yashiro/sha", "meaning": "shinto shrine, my company", "reading": "やしろ/しゃ"},
{"kanji": "社会人", "word": "しゃかいじん", "romaji": "shakaijin", "meaning": "working adult", "reading": "しゃかいじん"},
{"kanji": "店", "word": "みせ", "romaji": "mise", "meaning": "shop", "reading": "みせ"},
{"kanji": "店員", "word": "てんいん", "romaji": "ten'in", "meaning": "sales clerk", "reading": "てんいん"},
{"kanji": "開店", "word": "かいてん", "romaji": "kaiten", "meaning": "open shop", "reading": "かいてん"},
{"kanji": "夜店", "word": "よみせ", "romaji": "yomise", "meaning": "night stalls", "reading": "よみせ"},
{"kanji": "道", "word": "みち", "romaji": "michi", "meaning": "road/street", "reading": "みち"},
{"kanji": "帰り道", "word": "かえりみち", "romaji": "kaerimichi", "meaning": "way back", "reading": "かえりみち"},
{"kanji": "書道", "word": "しょどう", "romaji": "shodou", "meaning": "calligraphy", "reading": "しょどう"},
{"kanji": "車道", "word": "しゃどう", "romaji": "shadou", "meaning": "roadway", "reading": "しゃどう"},
{"kanji": "電気", "word": "でんき", "romaji": "denki", "meaning": "electricity", "reading": "でんき"},
{"kanji": "電池", "word": "でんち", "romaji": "denchi", "meaning": "battery", "reading": "でんち"},
{"kanji": "電力", "word": "でんりょく", "romaji": "denryoku", "meaning": "electric power", "reading": "でんりょく"},
{"kanji": "門", "word": "もん", "romaji": "mon", "meaning": "gate", "reading": "もん"},
{"kanji": "正門", "word": "せいもん", "romaji": "seimon", "meaning": "main gate", "reading": "せいもん"},
{"kanji": "裏門", "word": "うらもん", "romaji": "uramon", "meaning": "a back gate", "reading": "うらもん"},
{"kanji": "専門", "word": "せんもん", "romaji": "senmon", "meaning": "major field of study", "reading": "せんもん"},
{"kanji": "円", "word": "えん", "romaji": "en", "meaning": "circle", "reading": "えん"},
{"kanji": "円い", "word": "まるい", "romaji": "marui", "meaning": "circular", "reading": "まるい"},
{"kanji": "半円", "word": "はんえん", "romaji": "han'en", "meaning": "semi-circle", "reading": "はんえん"},
{"kanji": "何人", "word": "なんにん", "romaji": "nannin", "meaning": "how many people", "reading": "なんにん"},
{"kanji": "何分", "word": "なんふん", "romaji": "nanpun", "meaning": "how many minutes", "reading": "なんふん"},
{"kanji": "何時", "word": "なんじ", "romaji": "nanji", "meaning": "what time", "reading": "なんじ"},
{"kanji": "何", "word": "なに", "romaji": "nani", "meaning": "what", "reading": "なに"},
{"kanji": "白い", "word": "しろい", "romaji": "shiroi", "meaning": "white", "reading": "しろい"},
{"kanji": "まっ白", "word": "まっしろ", "romaji": "masshiro", "meaning": "pure white", "reading": "まっしろ"},
{"kanji": "白黒", "word": "しろくろ", "romaji": "shirokuro", "meaning": "black and white", "reading": "しろくろ"},
{"kanji": "白人", "word": "はくじん", "romaji": "hakujin", "meaning": "Caucasian", "reading": "はくじん"},
{"kanji": "本", "word": "ほん", "romaji": "hon", "meaning": "book", "reading": "ほん"},
{"kanji": "三本", "word": "さんぼん", "romaji": "sanbon", "meaning": "three long items", "reading": "さんぼん"},
{"kanji": "根本", "word": "ねもと/こんぽん", "romaji": "nemoto/konpon", "meaning": "root/base", "reading": "ねもと/こんぽん"},
{"kanji": "本屋", "word": "ほんや", "romaji": "honya", "meaning": "book store", "reading": "ほんや"},
{"kanji": "外", "word": "そと", "romaji": "soto", "meaning": "outside", "reading": "そと"},
{"kanji": "外国", "word": "がいこく", "romaji": "gaikoku", "meaning": "foreign countries", "reading": "がいこく"},
{"kanji": "海外", "word": "かいがい", "romaji": "kaigai", "meaning": "overseas/outside the country", "reading": "かいがい"},
{"kanji": "外国人", "word": "がいこくじん", "romaji": "gaikokujin", "meaning": "foreign people", "reading": "がいこくじん"},
{"kanji": "国", "word": "くに", "romaji": "kuni", "meaning": "country", "reading": "くに"},
{"kanji": "国名", "word": "こくめい/くにめい", "romaji": "kokumei/kunimei", "meaning": "name of a country", "reading": "こくめい/くにめい"},
{"kanji": "中国", "word": "ちゅうごく", "romaji": "chuugoku", "meaning": "China", "reading": "ちゅうごく"},
{"kanji": "国語", "word": "こくご", "romaji": "kokugo", "meaning": "Japanese/national language", "reading": "こくご"},
{"kanji": "語る", "word": "かたる", "romaji": "kataru", "meaning": "to talk", "reading": "かたる"},
{"kanji": "外国語", "word": "がいこくご", "romaji": "gaikokugo", "meaning": "foreign language", "reading": "がいこくご"},
{"kanji": "日本語", "word": "にほんご", "romaji": "nihongo", "meaning": "Japanese", "reading": "にほんご"}
],
  "1W1D": [
    {"kanji": "駐車", "word": "ちゅうしゃ", "romaji": "chuusha", "meaning": "parking", "reading": "ちゅうしゃ", "sentence": "ここに駐車しないでください。"},
    {"kanji": "駐車場", "word": "ちゅうしゃじょう", "romaji": "chuushajou", "meaning": "a parking lot", "reading": "ちゅうしゃじょう", "sentence": "駅の近くに大きな駐車場があります。"},
    {"kanji": "無休", "word": "むきゅう", "romaji": "mukyuu", "meaning": "have no holiday", "reading": "むきゅう", "sentence": "このコンビニは年中無休で営業しています。"},
    {"kanji": "無料", "word": "むりょう", "romaji": "muryou", "meaning": "free (of charge)", "reading": "むりょう", "sentence": "小学生は入場料が無料です。"},
    {"kanji": "無理(な)", "word": "むり(な)", "romaji": "muri (na)", "meaning": "unreasonable", "reading": "むり(な)", "sentence": "一日で全部終わらせるのは無理です。"},
    {"kanji": "無い", "word": "ない", "romaji": "nai", "meaning": "have no ...", "reading": "ない", "sentence": "時間が無いので急ぎましょう。"},
    {"kanji": "満車", "word": "まんしゃ", "romaji": "mansha", "meaning": "full (of cars)", "reading": "まんしゃ", "sentence": "日曜日は駐車場が満車になりやすいです。"},
    {"kanji": "満員", "word": "まんいん", "romaji": "man'in", "meaning": "full (of people)", "reading": "まんいん", "sentence": "朝の通勤電車は毎日満員です。"},
    {"kanji": "不満(な)", "word": "ふまん(な)", "romaji": "fuman (na)", "meaning": "dissatisfied", "reading": "ふまん(な)", "sentence": "給料に不満がある社員が多いようです。"},
    {"kanji": "方向", "word": "ほうこう", "romaji": "houkou", "meaning": "direction", "reading": "ほうこう", "sentence": "あちらの方向に進むと駅に着きます。"},
    {"kanji": "向こう", "word": "むこう", "romaji": "mukou", "meaning": "over there, beyond", "reading": "むこう", "sentence": "川の向こうに大きな公園が見えます。"},
    {"kanji": "向かう", "word": "むかう", "romaji": "mukau", "meaning": "go forward", "reading": "むかう", "sentence": "これから空港へ向かいます。"},
    {"kanji": "～向き", "word": "～むき", "romaji": "~muki", "meaning": "suitable for ~", "reading": "～むき", "sentence": "この本は初心者向きに書かれています。"},
    {"kanji": "禁止", "word": "きんし", "romaji": "kinshi", "meaning": "prohibition", "reading": "きんし", "sentence": "美術館の中では写真撮影が禁止されています。"},
    {"kanji": "関心", "word": "かんしん", "romaji": "kanshin", "meaning": "interest", "reading": "かんしん", "sentence": "環境問題に強い関心を持っています。"},
    {"kanji": "関する", "word": "かんする", "romaji": "kansuru", "meaning": "of, about", "reading": "かんする", "sentence": "日本の歴史に関する本を読んでいます。"},
    {"kanji": "関係", "word": "かんけい", "romaji": "kankei", "meaning": "relation", "reading": "かんけい", "sentence": "この件は私とは全く関係がありません。"},
    {"kanji": "係", "word": "かかり", "romaji": "kakari", "meaning": "a person in charge", "reading": "かかり", "sentence": "詳しいことは受付の係に聞いてください。"},
    {"kanji": "無断", "word": "むだん", "romaji": "mudan", "meaning": "without permission", "reading": "むだん", "sentence": "無断で会社を休んではいけません。"},
    {"kanji": "断水", "word": "だんすい", "romaji": "dansui", "meaning": "water outage", "reading": "だんすい", "sentence": "工事のため、明日の午後は断水になります。"},
    {"kanji": "断る", "word": "ことわる", "romaji": "kotowaru", "meaning": "refuse", "reading": "ことわる", "sentence": "予定があったので、パーティーの誘いを断りました。"}
  ],
  "1W2D": [
    {"kanji": "横断", "word": "おうだん", "romaji": "oudan", "meaning": "a crossing", "reading": "おうだん", "sentence": "この道路は歩行者の横断が禁止されています。"},
    {"kanji": "横断歩道", "word": "おうだんほどう", "romaji": "oudanhodou", "meaning": "a pedestrian crossing", "reading": "おうだんほどう", "sentence": "左右をよく見てから横断歩道を渡ってください。"},
    {"kanji": "横", "word": "よこ", "romaji": "yoko", "meaning": "side", "reading": "よこ", "sentence": "銀行の横に小さなカフェがあります。"},
    {"kanji": "押す", "word": "おす", "romaji": "osu", "meaning": "push", "reading": "おす", "sentence": "エレベーターのボタンを押してください。"},
    {"kanji": "押さえる", "word": "おさえる", "romaji": "osaeru", "meaning": "hold", "reading": "おさえる", "sentence": "風で帽子が飛ばないように手で押さえました。"},
    {"kanji": "押し入れ", "word": "おしいれ", "romaji": "oshiire", "meaning": "closet", "reading": "おしいれ", "sentence": "朝起きたら布団を押し入れにしまいます。"},
    {"kanji": "JILC式", "word": "JILCしき", "romaji": "JILC shiki", "meaning": "JILC style", "reading": "JILCしき", "sentence": "JILC式の勉強法で漢字を覚えています。"},
    {"kanji": "入学式", "word": "にゅうがくしき", "romaji": "nyuugakushiki", "meaning": "an entrance ceremony", "reading": "にゅうがくしき", "sentence": "四月に大学の入学式が行われました。"},
    {"kanji": "数式", "word": "すうしき", "romaji": "suushiki", "meaning": "a numeral formula", "reading": "すうしき", "sentence": "黒板に書かれた数式をノートに写しました。"},
    {"kanji": "送信", "word": "そうしん", "romaji": "soushin", "meaning": "transmission", "reading": "そうしん", "sentence": "確認してからメールを送信してください。"},
    {"kanji": "信じる", "word": "しんじる", "romaji": "shinjiru", "meaning": "believe", "reading": "しんじる", "sentence": "私は彼の言葉を信じています。"},
    {"kanji": "自信", "word": "じしん", "romaji": "jishin", "meaning": "confidence", "reading": "じしん", "sentence": "たくさん練習したので、発表に自信があります。"},
    {"kanji": "信用", "word": "しんよう", "romaji": "shin'you", "meaning": "trust", "reading": "しんよう", "sentence": "約束を守る人は周りから信用されます。"},
    {"kanji": "信号", "word": "しんごう", "romaji": "shingou", "meaning": "traffic lights, a signal", "reading": "しんごう", "sentence": "次の信号を右に曲がってください。"},
    {"kanji": "～号車", "word": "～ごうしゃ", "romaji": "~gousha", "meaning": "coach no. ~", "reading": "～ごうしゃ", "sentence": "私の指定席は五号車にあります。"},
    {"kanji": "正確(な)", "word": "せいかく(な)", "romaji": "seikaku (na)", "meaning": "correct, exact", "reading": "せいかく(な)", "sentence": "正確な時間を教えてください。"},
    {"kanji": "確か(な)", "word": "たしか(な)", "romaji": "tashika (na)", "meaning": "certain, sure", "reading": "たしか(な)", "sentence": "確かな情報がないと判断できません。"},
    {"kanji": "確かめる", "word": "たしかめる", "romaji": "tashikameru", "meaning": "make sure", "reading": "たしかめる", "sentence": "家を出る前に鍵を閉めたか確かめました。"},
    {"kanji": "確認", "word": "かくにん", "romaji": "kakunin", "meaning": "confirmation", "reading": "かくにん", "sentence": "予約の日時をもう一度確認します。"},
    {"kanji": "認める", "word": "みとめる", "romaji": "mitomeru", "meaning": "admit, allow", "reading": "みとめる", "sentence": "彼は自分の間違いを素直に認めました。"},
    {"kanji": "飛行場", "word": "ひこうじょう", "romaji": "hikoujou", "meaning": "an airport", "reading": "ひこうじょう", "sentence": "飛行場までバスで一時間かかります。"},
    {"kanji": "飛ぶ", "word": "とぶ", "romaji": "tobu", "meaning": "fly", "reading": "とぶ", "sentence": "空を鳥が高く飛んでいます。"}
  ],
  "1W3D": [
    {"kanji": "非常(の)", "word": "ひじょう(の)", "romaji": "hijou (no)", "meaning": "emergency", "reading": "ひじょう(の)", "sentence": "非常の時はこのボタンを押してください。"},
    {"kanji": "非常に", "word": "ひじょうに", "romaji": "hijou ni", "meaning": "very", "reading": "ひじょうに", "sentence": "今年の冬は非常に寒いです。"},
    {"kanji": "非常口", "word": "ひじょうぐち", "romaji": "hijouguchi", "meaning": "an emergency exit", "reading": "ひじょうぐち", "sentence": "ホテルに着いたらまず非常口の場所を確認します。"},
    {"kanji": "日常(の)", "word": "にちじょう(の)", "romaji": "nichijou (no)", "meaning": "daily, everyday", "reading": "にちじょう(の)", "sentence": "日常の会話なら日本語で問題なくできます。"},
    {"kanji": "正常(な)", "word": "せいじょう(な)", "romaji": "seijou (na)", "meaning": "normal", "reading": "せいじょう(な)", "sentence": "修理が終わって機械は正常に動いています。"},
    {"kanji": "～階", "word": "～かい", "romaji": "~kai", "meaning": "floor", "reading": "～かい", "sentence": "会議室はこのビルの五階にあります。"},
    {"kanji": "階段", "word": "かいだん", "romaji": "kaidan", "meaning": "stairs", "reading": "かいだん", "sentence": "健康のために毎日階段を使っています。"},
    {"kanji": "箱", "word": "はこ", "romaji": "hako", "meaning": "a box", "reading": "はこ", "sentence": "古い本を大きな箱にしまいました。"},
    {"kanji": "ごみ箱", "word": "ごみばこ", "romaji": "gomibako", "meaning": "a garbage can", "reading": "ごみばこ", "sentence": "空き缶は分別してごみ箱に捨ててください。"},
    {"kanji": "危険(な)", "word": "きけん(な)", "romaji": "kiken (na)", "meaning": "danger", "reading": "きけん(な)", "sentence": "台風の日に川に近づくのは大変危険です。"},
    {"kanji": "危ない", "word": "あぶない", "romaji": "abunai", "meaning": "dangerous", "reading": "あぶない", "sentence": "道路に飛び出すと危ないですよ。"},
    {"kanji": "捨てる", "word": "すてる", "romaji": "suteru", "meaning": "throw away, abandon", "reading": "すてる", "sentence": "いらなくなった服を捨てました。"}
  ],
  "1W4D": [
    {"kanji": "線", "word": "せん", "romaji": "sen", "meaning": "a line", "reading": "せん", "sentence": "大事なところに赤い線を引いてください。"},
    {"kanji": "～番線", "word": "～ばんせん", "romaji": "~bansen", "meaning": "platform no. ~", "reading": "～ばんせん", "sentence": "東京行きの電車は三番線から発車します。"},
    {"kanji": "全面", "word": "ぜんめん", "romaji": "zenmen", "meaning": "all sides, complete", "reading": "ぜんめん", "sentence": "この建物は全面禁煙になっています。"},
    {"kanji": "画面", "word": "がめん", "romaji": "gamen", "meaning": "a screen", "reading": "がめん", "sentence": "パソコンの画面を長時間見ると目が疲れます。"},
    {"kanji": "～方面", "word": "～ほうめん", "romaji": "~houmen", "meaning": "~ area", "reading": "～ほうめん", "sentence": "新宿方面のバスはあちらから出ます。"},
    {"kanji": "普通(の)", "word": "ふつう(の)", "romaji": "futsuu (no)", "meaning": "usually, ordinary", "reading": "ふつう(の)", "sentence": "今日は普通の平日より人が多いです。"},
    {"kanji": "各駅", "word": "かくえき", "romaji": "kakueki", "meaning": "every station", "reading": "かくえき", "sentence": "この電車は各駅に止まります。"},
    {"kanji": "各国", "word": "かっこく", "romaji": "kakkoku", "meaning": "each country", "reading": "かっこく", "sentence": "世界各国から留学生が集まっています。"},
    {"kanji": "各自", "word": "かくじ", "romaji": "kakuji", "meaning": "each person", "reading": "かくじ", "sentence": "昼ご飯は各自で用意してください。"},
    {"kanji": "目次", "word": "もくじ", "romaji": "mokuji", "meaning": "(a table of) contents", "reading": "もくじ", "sentence": "まず本の目次を見て内容を確認しました。"},
    {"kanji": "次回", "word": "じかい", "romaji": "jikai", "meaning": "next time", "reading": "じかい", "sentence": "次回の会議は来週の月曜日です。"},
    {"kanji": "次", "word": "つぎ", "romaji": "tsugi", "meaning": "next", "reading": "つぎ", "sentence": "次の駅で降りなければなりません。"},
    {"kanji": "快速", "word": "かいそく", "romaji": "kaisoku", "meaning": "a rapid (train)", "reading": "かいそく", "sentence": "快速に乗ると二十分で着きます。"},
    {"kanji": "高速道路", "word": "こうそくどうろ", "romaji": "kousokudouro", "meaning": "an express way", "reading": "こうそくどうろ", "sentence": "休日は高速道路が渋滞することが多いです。"},
    {"kanji": "速度", "word": "そくど", "romaji": "sokudo", "meaning": "speed", "reading": "そくど", "sentence": "雨の日は車の速度を落として運転します。"},
    {"kanji": "速い", "word": "はやい", "romaji": "hayai", "meaning": "fast", "reading": "はやい", "sentence": "新幹線はとても速くて便利です。"},
    {"kanji": "通過(する)", "word": "つうか(する)", "romaji": "tsuuka (suru)", "meaning": "pass, transit", "reading": "つうか(する)", "sentence": "特急列車はこの駅を通過します。"},
    {"kanji": "過去", "word": "かこ", "romaji": "kako", "meaning": "past", "reading": "かこ", "sentence": "過去の失敗から学ぶことが大切です。"},
    {"kanji": "過ぎる", "word": "すぎる", "romaji": "sugiru", "meaning": "pass, exceed", "reading": "すぎる", "sentence": "楽しい時間はあっという間に過ぎます。"},
    {"kanji": "地下鉄", "word": "ちかてつ", "romaji": "chikatetsu", "meaning": "a subway", "reading": "ちかてつ", "sentence": "毎日地下鉄で会社に通っています。"},
    {"kanji": "鉄道", "word": "てつどう", "romaji": "tetsudou", "meaning": "a railway", "reading": "てつどう", "sentence": "日本の鉄道は時間に正確だと知られています。"},
    {"kanji": "鉄", "word": "てつ", "romaji": "tetsu", "meaning": "steel", "reading": "てつ", "sentence": "この橋は丈夫な鉄で作られています。"}
  ],
  "1W5D": [
    {"kanji": "指定(する)", "word": "してい(する)", "romaji": "shitei (suru)", "meaning": "designate", "reading": "してい(する)", "sentence": "配達の時間を指定することができます。"},
    {"kanji": "指定席", "word": "していせき", "romaji": "shiteiseki", "meaning": "a reserved seat", "reading": "していせき", "sentence": "あらかじめ新幹線の指定席を予約しました。"},
    {"kanji": "指", "word": "ゆび", "romaji": "yubi", "meaning": "a finger", "reading": "ゆび", "sentence": "料理中にうっかり指を切ってしまいました。"},
    {"kanji": "指輪", "word": "ゆびわ", "romaji": "yubiwa", "meaning": "a (finger) ring", "reading": "ゆびわ", "sentence": "誕生日にきれいな指輪をもらいました。"},
    {"kanji": "定休日", "word": "ていきゅうび", "romaji": "teikyuubi", "meaning": "a regular holiday", "reading": "ていきゅうび", "sentence": "そのレストランの定休日は水曜日です。"},
    {"kanji": "安定(した)", "word": "あんてい(した)", "romaji": "antei (shita)", "meaning": "stable", "reading": "あんてい(した)", "sentence": "安定した仕事に就きたいと考えています。"},
    {"kanji": "席", "word": "せき", "romaji": "seki", "meaning": "a seat", "reading": "せき", "sentence": "どうぞこちらの席にお掛けください。"},
    {"kanji": "出席(する)", "word": "しゅっせき(する)", "romaji": "shusseki (suru)", "meaning": "attend", "reading": "しゅっせき(する)", "sentence": "明日の会議には全員が出席する予定です。"},
    {"kanji": "欠席", "word": "けっせき", "romaji": "kesseki", "meaning": "absence", "reading": "けっせき", "sentence": "風邪をひいて授業を欠席しました。"},
    {"kanji": "自由(な)", "word": "じゆう(な)", "romaji": "jiyuu (na)", "meaning": "free", "reading": "じゆう(な)", "sentence": "午後は自由な時間なので散歩しようと思います。"},
    {"kanji": "理由", "word": "りゆう", "romaji": "riyuu", "meaning": "a reason", "reading": "りゆう", "sentence": "遅刻した理由を先生に説明しました。"},
    {"kanji": "番号", "word": "ばんごう", "romaji": "bangou", "meaning": "a number", "reading": "ばんごう", "sentence": "電話番号をメモに書いておきました。"},
    {"kanji": "～番", "word": "～ばん", "romaji": "~ban", "meaning": "no. ~", "reading": "～ばん", "sentence": "三番の窓口でお待ちください。"},
    {"kanji": "窓", "word": "まど", "romaji": "mado", "meaning": "a window", "reading": "まど", "sentence": "暑いので窓を開けてもいいですか。"},
    {"kanji": "窓口", "word": "まどぐち", "romaji": "madoguchi", "meaning": "a (teller's) window", "reading": "まどぐち", "sentence": "駅の窓口で切符を買いました。"},
    {"kanji": "両側", "word": "りょうがわ", "romaji": "ryougawa", "meaning": "both sides", "reading": "りょうがわ", "sentence": "道の両側に桜の木が並んでいます。"},
    {"kanji": "窓側", "word": "まどがわ", "romaji": "madogawa", "meaning": "the window side", "reading": "まどがわ", "sentence": "飛行機は景色が見える窓側の席が好きです。"},
    {"kanji": "右側", "word": "みぎがわ", "romaji": "migigawa", "meaning": "the right side", "reading": "みぎがわ", "sentence": "駅の右側を歩いていくと郵便局があります。"},
    {"kanji": "通路", "word": "つうろ", "romaji": "tsuuro", "meaning": "an aisle", "reading": "つうろ", "sentence": "通路に荷物を置かないでください。"},
    {"kanji": "道路", "word": "どうろ", "romaji": "douro", "meaning": "a road", "reading": "どうろ", "sentence": "雪で道路がとても滑りやすくなっています。"},
    {"kanji": "線路", "word": "せんろ", "romaji": "senro", "meaning": "a (railway) track", "reading": "せんろ", "sentence": "線路の近くに物を落とさないよう気をつけてください。"}
  ],
  "1W6D": [
    {"kanji": "停車(する)", "word": "ていしゃ(する)", "romaji": "teisha (suru)", "meaning": "stop", "reading": "ていしゃ(する)", "sentence": "この電車は次の駅に五分間停車します。"},
    {"kanji": "バス停", "word": "バスてい", "romaji": "basutei", "meaning": "a bus stop", "reading": "バスてい", "sentence": "家のすぐ前にバス停があって便利です。"},
    {"kanji": "整理(する)", "word": "せいり(する)", "romaji": "seiri (suru)", "meaning": "put ~ in order, arrange", "reading": "せいり(する)", "sentence": "週末に机の上の書類を整理しました。"},
    {"kanji": "整理券", "word": "せいりけん", "romaji": "seiriken", "meaning": "a numbered ticket", "reading": "せいりけん", "sentence": "バスに乗る時に整理券を取ってください。"},
    {"kanji": "駐車券", "word": "ちゅうしゃけん", "romaji": "chuushaken", "meaning": "a parking ticket", "reading": "ちゅうしゃけん", "sentence": "買い物をしたらレジで駐車券を見せてください。"},
    {"kanji": "乗車券", "word": "じょうしゃけん", "romaji": "joushaken", "meaning": "a (railway, streetcar) ticket", "reading": "じょうしゃけん", "sentence": "自動券売機で乗車券を購入しました。"},
    {"kanji": "回数券", "word": "かいすうけん", "romaji": "kaisuuken", "meaning": "a book of tickets, coupon tickets", "reading": "かいすうけん", "sentence": "よく利用するのでバスの回数券を買いました。"},
    {"kanji": "現金", "word": "げんきん", "romaji": "genkin", "meaning": "cash", "reading": "げんきん", "sentence": "このお店は現金のみのお支払いです。"},
    {"kanji": "表現(する)", "word": "ひょうげん(する)", "romaji": "hyougen (suru)", "meaning": "express", "reading": "ひょうげん(する)", "sentence": "自分の気持ちを言葉で表現するのは難しいです。"},
    {"kanji": "現れる", "word": "あらわれる", "romaji": "arawareru", "meaning": "appear", "reading": "あらわれる", "sentence": "雲の間から太陽が現れました。"},
    {"kanji": "両親", "word": "りょうしん", "romaji": "ryoushin", "meaning": "parents", "reading": "りょうしん", "sentence": "毎月一回は両親に電話をしています。"},
    {"kanji": "～両", "word": "～りょう", "romaji": "~ryou", "meaning": "~ cars (on a train)", "reading": "～りょう", "sentence": "この電車は十両編成で走っています。"},
    {"kanji": "取り替える", "word": "とりかえる", "romaji": "torikaeru", "meaning": "(ex)change", "reading": "とりかえる", "sentence": "時計の電池を新しいものに取り替えました。"},
    {"kanji": "両替", "word": "りょうがえ", "romaji": "ryougae", "meaning": "change (money)", "reading": "りょうがえ", "sentence": "空港で円をドルに両替しました。"},
    {"kanji": "着替える", "word": "きがえる", "romaji": "kigaeru", "meaning": "change (clothes)", "reading": "きがえる", "sentence": "家に帰ったらすぐに部屋着に着替えます。"},
    {"kanji": "優先席", "word": "ゆうせんせき", "romaji": "yuusenseki", "meaning": "a priority seat", "reading": "ゆうせんせき", "sentence": "優先席はお年寄りや体の不自由な方に譲りましょう。"},
    {"kanji": "俳優", "word": "はいゆう", "romaji": "haiyuu", "meaning": "an actor", "reading": "はいゆう", "sentence": "あの映画に出ている俳優はとても人気があります。"},
    {"kanji": "優しい", "word": "やさしい", "romaji": "yasashii", "meaning": "kind", "reading": "やさしい", "sentence": "先輩はいつも優しく仕事を教えてくれます。"},
    {"kanji": "座席", "word": "ざせき", "romaji": "zaseki", "meaning": "a seat", "reading": "ざせき", "sentence": "コンサートホールの座席はすでに満席でした。"},
    {"kanji": "正座(する)", "word": "せいざ(する)", "romaji": "seiza (suru)", "meaning": "sit erect with one's legs folded under one", "reading": "せいざ(する)", "sentence": "長い間正座をしていたので足がしびれました。"},
    {"kanji": "座る", "word": "すわる", "romaji": "suwaru", "meaning": "sit down", "reading": "すわる", "sentence": "空いているいすに座って待ってください。"},
    {"kanji": "降車口", "word": "こうしゃぐち", "romaji": "koushaguchi", "meaning": "an exit", "reading": "こうしゃぐち", "sentence": "バスの降車口は前方にあります。"},
    {"kanji": "以降", "word": "いこう", "romaji": "ikou", "meaning": "after, since", "reading": "いこう", "sentence": "午後六時以降は家にいます。"},
    {"kanji": "降りる", "word": "おりる", "romaji": "oriru", "meaning": "get off", "reading": "おりる", "sentence": "次のバス停で降ります。"},
    {"kanji": "降る", "word": "ふる", "romaji": "furu", "meaning": "fall", "reading": "ふる", "sentence": "夕方から強い雨が降ってきました。"}
  ],
  "1W7D": [
    {"kanji": "未定", "word": "みてい", "romaji": "mitei", "meaning": "undecided", "reading": "みてい", "sentence": "旅行の日程はまだ未定です。"},
    {"kanji": "未来", "word": "みらい", "romaji": "mirai", "meaning": "future", "reading": "みらい", "sentence": "子どもたちの明るい未来を願っています。"},
    {"kanji": "～未満", "word": "～みまん", "romaji": "~miman", "meaning": "less than ~", "reading": "～みまん", "sentence": "六歳未満の子どもは入場無料です。"},
    {"kanji": "週末", "word": "しゅうまつ", "romaji": "shuumatsu", "meaning": "a weekend", "reading": "しゅうまつ", "sentence": "今度の週末に友達と映画を見に行きます。"},
    {"kanji": "月末", "word": "げつまつ", "romaji": "getsumatsu", "meaning": "the end of a month", "reading": "げつまつ", "sentence": "月末までに家賃を振り込まなければなりません。"},
    {"kanji": "年末", "word": "ねんまつ", "romaji": "nenmatsu", "meaning": "the end of a year", "reading": "ねんまつ", "sentence": "年末は実家に帰省する予定です。"},
    {"kanji": "若い", "word": "わかい", "romaji": "wakai", "meaning": "young", "reading": "わかい", "sentence": "彼はまだ若いのにとてもしっかりしています。"},
    {"kanji": "晩", "word": "ばん", "romaji": "ban", "meaning": "night", "reading": "ばん", "sentence": "昨日の晩はよく眠れました。"},
    {"kanji": "今晩", "word": "こんばん", "romaji": "konban", "meaning": "tonight", "reading": "こんばん", "sentence": "今晩はカレーを作ろうと思っています。"},
    {"kanji": "晩ご飯", "word": "ばんごはん", "romaji": "bangohan", "meaning": "dinner", "reading": "ばんごはん", "sentence": "家族みんなで晩ご飯を食べました。"},
    {"kanji": "毎晩", "word": "まいばん", "romaji": "maiban", "meaning": "every night", "reading": "まいばん", "sentence": "毎晩寝る前に少し本を読みます。"},
    {"kanji": "～島", "word": "～とう", "romaji": "~tou", "meaning": "~ Island", "reading": "～とう", "sentence": "夏休みに沖縄本島へ行きました。"},
    {"kanji": "島", "word": "しま", "romaji": "shima", "meaning": "an island", "reading": "しま", "sentence": "船で小さな島へ渡りました。"},
    {"kanji": "皿", "word": "さら", "romaji": "sara", "meaning": "a plate", "reading": "さら", "sentence": "食事の後で皿を洗いました。"},
    {"kanji": "灰皿", "word": "はいざら", "romaji": "haizara", "meaning": "an ashtray", "reading": "はいざら", "sentence": "喫煙所には灰皿が置かれています。"},
    {"kanji": "出血", "word": "しゅっけつ", "romaji": "shukketsu", "meaning": "bleeding", "reading": "しゅっけつ", "sentence": "けがの出血が止まらないので病院へ行きました。"},
    {"kanji": "血", "word": "ち", "romaji": "chi", "meaning": "blood", "reading": "ち", "sentence": "転んでひざから血が出ました。"},
    {"kanji": "救助(する)", "word": "きゅうじょ(する)", "romaji": "kyuujo (suru)", "meaning": "rescue, save", "reading": "きゅうじょ(する)", "sentence": "山で遭難した人が無事に救助されました。"},
    {"kanji": "助ける", "word": "たすける", "romaji": "tasukeru", "meaning": "save, help", "reading": "たすける", "sentence": "困っている人がいたらみんなで助けましょう。"}
  ],
  "2W1D": [
    {"kanji": "準備", "word": "じゅんび", "romaji": "junbi", "meaning": "preparation", "reading": "じゅんび", "sentence": "旅行の準備はもう終わりましたか。"},
    {"kanji": "備える", "word": "そなえる", "romaji": "sonaeru", "meaning": "prepare", "reading": "そなえる", "sentence": "地震に備えて水と食料を買っておきました。"},
    {"kanji": "営業", "word": "えいぎょう", "romaji": "eigyou", "meaning": "business, open (for business)", "reading": "えいぎょう", "sentence": "この店は朝十時から営業しています。"},
    {"kanji": "開閉", "word": "かいへい", "romaji": "kaihei", "meaning": "open and shut (a door)", "reading": "かいへい", "sentence": "ドアの開閉にご注意ください。"},
    {"kanji": "閉まる", "word": "しまる", "romaji": "shimaru", "meaning": "shut, close", "reading": "しまる", "sentence": "図書館は午後八時に閉まります。"},
    {"kanji": "閉める", "word": "しめる", "romaji": "shimeru", "meaning": "shut, close (something)", "reading": "しめる", "sentence": "寒いので窓を閉めてください。"},
    {"kanji": "案内", "word": "あんない", "romaji": "annai", "meaning": "guidance, information", "reading": "あんない", "sentence": "友達に京都の有名な場所を案内してもらいました。"},
    {"kanji": "案", "word": "あん", "romaji": "an", "meaning": "plan, proposal, idea", "reading": "あん", "sentence": "会議で新しい案を出しました。"},
    {"kanji": "家内", "word": "かない", "romaji": "kanai", "meaning": "my wife", "reading": "かない", "sentence": "週末は家内と買い物に行く予定です。"},
    {"kanji": "～以内", "word": "～いない", "romaji": "~inai", "meaning": "within ～", "reading": "～いない", "sentence": "レポートは三日以内に提出してください。"},
    {"kanji": "国内（の）", "word": "こくない（の）", "romaji": "kokunai (no)", "meaning": "internal, domestic", "reading": "こくない（の）", "sentence": "今年の夏は国内を旅行するつもりです。"},
    {"kanji": "内側", "word": "うちがわ", "romaji": "uchigawa", "meaning": "the inside", "reading": "うちがわ", "sentence": "黄色い線の内側でお待ちください。"},
    {"kanji": "予定", "word": "よてい", "romaji": "yotei", "meaning": "a plan", "reading": "よてい", "sentence": "日曜日の予定はまだ決まっていません。"},
    {"kanji": "予習", "word": "よしゅう", "romaji": "yoshuu", "meaning": "preparations for lessons", "reading": "よしゅう", "sentence": "明日の授業のために予習をしました。"},
    {"kanji": "予約", "word": "よやく", "romaji": "yoyaku", "meaning": "a reservation, an appointment", "reading": "よやく", "sentence": "レストランを七時に予約しました。"},
    {"kanji": "約～", "word": "やく～", "romaji": "yaku~", "meaning": "about ～", "reading": "やく～", "sentence": "駅から家まで歩いて約十分かかります。"}
  ],
  "2W2D": [
    {"kanji": "禁煙", "word": "きんえん", "romaji": "kin'en", "meaning": "no smoking, give up smoking", "reading": "きんえん", "sentence": "このレストランは全席禁煙です。"},
    {"kanji": "煙", "word": "けむり", "romaji": "kemuri", "meaning": "smoke", "reading": "けむり", "sentence": "台所から白い煙が出ています。"},
    {"kanji": "本当", "word": "ほんとう", "romaji": "hontou", "meaning": "truth, true", "reading": "ほんとう", "sentence": "その話は本当ですか。"},
    {"kanji": "当～", "word": "とう～", "romaji": "tou~", "meaning": "this ～, our ～", "reading": "とう～", "sentence": "当ホテルをご利用いただき、ありがとうございます。"},
    {"kanji": "当たる", "word": "あたる", "romaji": "ataru", "meaning": "hit, win", "reading": "あたる", "sentence": "天気予報が当たって、午後から雨が降りました。"},
    {"kanji": "当たり前", "word": "あたりまえ", "romaji": "atarimae", "meaning": "natural, proper, usual", "reading": "あたりまえ", "sentence": "約束を守るのは当たり前のことです。"},
    {"kanji": "全部", "word": "ぜんぶ", "romaji": "zenbu", "meaning": "all, whole", "reading": "ぜんぶ", "sentence": "宿題を全部終わらせました。"},
    {"kanji": "全席", "word": "ぜんせき", "romaji": "zenseki", "meaning": "all seats", "reading": "ぜんせき", "sentence": "この新幹線は全席指定席です。"},
    {"kanji": "安全（な）", "word": "あんぜんな", "romaji": "anzen na", "meaning": "safe", "reading": "あんぜんな", "sentence": "ここは夜でも安全な町です。"},
    {"kanji": "客", "word": "きゃく", "romaji": "kyaku", "meaning": "a customer, guest", "reading": "きゃく", "sentence": "今日はお店にたくさんの客が来ました。"},
    {"kanji": "お客様", "word": "おきゃくさま", "romaji": "okyakusama", "meaning": "our customer", "reading": "おきゃくさま", "sentence": "お客様をお部屋にご案内しました。"},
    {"kanji": "様子", "word": "ようす", "romaji": "yousu", "meaning": "a state, look, sign", "reading": "ようす", "sentence": "彼の様子が少し変だったので心配しました。"},
    {"kanji": "～様", "word": "～さま", "romaji": "~sama", "meaning": "Mr. ～, Ms. ～", "reading": "～さま", "sentence": "田中様からお電話がありました。"},
    {"kanji": "理解", "word": "りかい", "romaji": "rikai", "meaning": "understanding", "reading": "りかい", "sentence": "先生の説明をよく理解できました。"},
    {"kanji": "解答", "word": "かいとう", "romaji": "kaitou", "meaning": "an answer", "reading": "かいとう", "sentence": "問題の解答をノートに書きました。"},
    {"kanji": "解説", "word": "かいせつ", "romaji": "kaisetsu", "meaning": "explanation", "reading": "かいせつ", "sentence": "この本の解説はとても分かりやすいです。"},
    {"kanji": "分解（する）", "word": "ぶんかい（する）", "romaji": "bunkai (suru)", "meaning": "take apart", "reading": "ぶんかい（する）", "sentence": "古い時計を分解して中を見てみました。"},
    {"kanji": "協力", "word": "きょうりょく", "romaji": "kyouryoku", "meaning": "cooperation", "reading": "きょうりょく", "sentence": "皆様のご協力をお願いいたします。"},
    {"kanji": "願う", "word": "ねがう", "romaji": "negau", "meaning": "wish", "reading": "ねがう", "sentence": "家族の健康を願っています。"}
  ],
  "2W3D": [
    {"kanji": "観光", "word": "かんこう", "romaji": "kankou", "meaning": "sightseeing", "reading": "かんこう", "sentence": "夏休みに北海道へ観光に行きました。"},
    {"kanji": "観客", "word": "かんきゃく", "romaji": "kankyaku", "meaning": "audience, spectator", "reading": "かんきゃく", "sentence": "スタジアムは多くの観客でいっぱいでした。"},
    {"kanji": "動物園", "word": "どうぶつえん", "romaji": "doubutsuen", "meaning": "a zoo", "reading": "どうぶつえん", "sentence": "子供と一緒に動物園でパンダを見ました。"},
    {"kanji": "空港", "word": "くうこう", "romaji": "kuukou", "meaning": "an airport", "reading": "くうこう", "sentence": "友達を迎えに空港へ行きました。"},
    {"kanji": "～港", "word": "～こう", "romaji": "~kou", "meaning": "～ port", "reading": "～こう", "sentence": "横浜港から大きな船が出発しました。"},
    {"kanji": "港", "word": "みなと", "romaji": "minato", "meaning": "a port", "reading": "みなと", "sentence": "朝早く港で新鮮な魚を買いました。"},
    {"kanji": "遊園地", "word": "ゆうえんち", "romaji": "yuuenchi", "meaning": "an amusement park", "reading": "ゆうえんち", "sentence": "週末は友達と遊園地で遊びました。"},
    {"kanji": "遊ぶ", "word": "あそぶ", "romaji": "asobu", "meaning": "play", "reading": "あそぶ", "sentence": "公園で子供たちが楽しそうに遊んでいます。"},
    {"kanji": "美術館", "word": "びじゅつかん", "romaji": "bijutsukan", "meaning": "an art museum", "reading": "びじゅつかん", "sentence": "日曜日に新しい美術館へ行きました。"},
    {"kanji": "美人", "word": "びじん", "romaji": "bijin", "meaning": "a beautiful woman", "reading": "びじん", "sentence": "あの女優はとても美人ですね。"},
    {"kanji": "美しい", "word": "うつくしい", "romaji": "utsukushii", "meaning": "beautiful", "reading": "うつくしい", "sentence": "山の上から美しい景色が見えました。"},
    {"kanji": "美術", "word": "びじゅつ", "romaji": "bijutsu", "meaning": "(fine) art", "reading": "びじゅつ", "sentence": "大学で日本の美術について勉強しています。"},
    {"kanji": "技術", "word": "ぎじゅつ", "romaji": "gijutsu", "meaning": "technique, technology", "reading": "ぎじゅつ", "sentence": "最近の技術はとても進歩しています。"},
    {"kanji": "手術", "word": "しゅじゅつ", "romaji": "shujutsu", "meaning": "an operation", "reading": "しゅじゅつ", "sentence": "祖父の手術は無事に成功しました。"},
    {"kanji": "神経質（な）", "word": "しんけいしつ（な）", "romaji": "shinkeishitsu (na)", "meaning": "worry about details", "reading": "しんけいしつ（な）", "sentence": "彼は細かいことに少し神経質なところがあります。"},
    {"kanji": "神社", "word": "じんじゃ", "romaji": "jinja", "meaning": "a shrine", "reading": "じんじゃ", "sentence": "お正月に家族と神社へ行きました。"},
    {"kanji": "神様", "word": "かみさま", "romaji": "kamisama", "meaning": "a god", "reading": "かみさま", "sentence": "試験に合格するように神様にお願いしました。"},
    {"kanji": "～寺", "word": "～じ", "romaji": "~ji", "meaning": "～ Temple", "reading": "～じ", "sentence": "京都で金閣寺を見学しました。"},
    {"kanji": "お寺", "word": "おてら", "romaji": "otera", "meaning": "a temple", "reading": "おてら", "sentence": "この町には古いお寺がたくさんあります。"}
  ],
  "2W4D": [
    {"kanji": "市役所", "word": "しやくしょ", "romaji": "shiyakusho", "meaning": "the city office", "reading": "しやくしょ", "sentence": "引っ越しの手続きをしに市役所へ行きました。"},
    {"kanji": "役に立つ", "word": "やくにたつ", "romaji": "yaku ni tatsu", "meaning": "useful", "reading": "やくにたつ", "sentence": "この辞書は日本語の勉強にとても役に立ちます。"},
    {"kanji": "役員", "word": "やくいん", "romaji": "yakuin", "meaning": "the board of the directors", "reading": "やくいん", "sentence": "来週、会社の役員会議があります。"},
    {"kanji": "郵便", "word": "ゆうびん", "romaji": "yuubin", "meaning": "mail (service)", "reading": "ゆうびん", "sentence": "書類を郵便で送りました。"},
    {"kanji": "郵便局", "word": "ゆうびんきょく", "romaji": "yuubinkyoku", "meaning": "a post office", "reading": "ゆうびんきょく", "sentence": "郵便局で切手を買いました。"},
    {"kanji": "薬局", "word": "やっきょく", "romaji": "yakkyoku", "meaning": "a drugstore", "reading": "やっきょく", "sentence": "病院の帰りに薬局で薬をもらいました。"},
    {"kanji": "交番", "word": "こうばん", "romaji": "kouban", "meaning": "a police box", "reading": "こうばん", "sentence": "道に迷ったので交番で道を聞きました。"},
    {"kanji": "交通", "word": "こうつう", "romaji": "koutsuu", "meaning": "traffic, transportation", "reading": "こうつう", "sentence": "この辺りは交通が便利です。"},
    {"kanji": "交換", "word": "こうかん", "romaji": "koukan", "meaning": "exchange", "reading": "こうかん", "sentence": "新しい友達と連絡先を交換しました。"},
    {"kanji": "差", "word": "さ", "romaji": "sa", "meaning": "difference", "reading": "さ", "sentence": "二つの商品の値段には大きな差があります。"},
    {"kanji": "差し出す", "word": "さしだす", "romaji": "sashidasu", "meaning": "submit, hold out", "reading": "さしだす", "sentence": "受付でパスポートを差し出しました。"},
    {"kanji": "差出人", "word": "さしだしにん", "romaji": "sashidashinin", "meaning": "the sender", "reading": "さしだしにん", "sentence": "封筒の裏に差出人の住所を書いてください。"},
    {"kanji": "交差点", "word": "こうさてん", "romaji": "kousaten", "meaning": "a crossing, an intersection", "reading": "こうさてん", "sentence": "次の交差点を右に曲がってください。"},
    {"kanji": "点数", "word": "てんすう", "romaji": "tensuu", "meaning": "a score, mark", "reading": "てんすう", "sentence": "今度のテストで良い点数を取りたいです。"},
    {"kanji": "～点", "word": "～てん", "romaji": "~ten", "meaning": "～ points", "reading": "～てん", "sentence": "数学の試験で九十点を取りました。"},
    {"kanji": "歩道橋", "word": "ほどうきょう", "romaji": "hodoukyou", "meaning": "a pedestrian bridge", "reading": "ほどうきょう", "sentence": "歩道橋を渡って向こう側へ行きます。"},
    {"kanji": "橋", "word": "はし", "romaji": "hashi", "meaning": "a bridge", "reading": "はし", "sentence": "川に長い橋がかかっています。"},
    {"kanji": "公園", "word": "こうえん", "romaji": "kouen", "meaning": "a park", "reading": "こうえん", "sentence": "毎朝、近くの公園を散歩しています。"}
  ],
  "2W5D": [
    {"kanji": "受信（する）", "word": "じゅしん（する）", "romaji": "jushin (suru)", "meaning": "receive (a message)", "reading": "じゅしん（する）", "sentence": "今朝、会社からのメールを受信しました。"},
    {"kanji": "受験（する）", "word": "じゅけん（する）", "romaji": "juken (suru)", "meaning": "take an exam", "reading": "じゅけん（する）", "sentence": "来年、日本の大学を受験する予定です。"},
    {"kanji": "受ける", "word": "うける", "romaji": "ukeru", "meaning": "receive", "reading": "うける", "sentence": "来月、日本語能力試験を受けます。"},
    {"kanji": "付ける", "word": "つける", "romaji": "tsukeru", "meaning": "put on, join, add", "reading": "つける", "sentence": "パンにバターを付けて食べました。"},
    {"kanji": "受付", "word": "うけつけ", "romaji": "uketsuke", "meaning": "accept, a reception desk", "reading": "うけつけ", "sentence": "病院に着いたら、まず受付で名前を言ってください。"},
    {"kanji": "付く", "word": "つく", "romaji": "tsuku", "meaning": "stick to", "reading": "つく", "sentence": "白いシャツにソースが付いてしまいました。"},
    {"kanji": "科学", "word": "かがく", "romaji": "kagaku", "meaning": "science", "reading": "かがく", "sentence": "弟は科学の本を読むのが好きです。"},
    {"kanji": "外科", "word": "げか", "romaji": "geka", "meaning": "surgery", "reading": "げか", "sentence": "足をけがしたので外科へ行きました。"},
    {"kanji": "内科", "word": "ないか", "romaji": "naika", "meaning": "internal medicine", "reading": "ないか", "sentence": "熱があるので内科で診てもらいました。"},
    {"kanji": "教科書", "word": "きょうかしょ", "romaji": "kyoukasho", "meaning": "a textbook", "reading": "きょうかしょ", "sentence": "教科書の二十ページを開いてください。"},
    {"kanji": "耳鼻科", "word": "じびか", "romaji": "jibika", "meaning": "ear, nose and throat medicine", "reading": "じびか", "sentence": "花粉症がひどいので耳鼻科へ行きました。"},
    {"kanji": "鼻", "word": "はな", "romaji": "hana", "meaning": "a nose", "reading": "はな", "sentence": "風邪をひいて鼻が詰まっています。"},
    {"kanji": "婦人", "word": "ふじん", "romaji": "fujin", "meaning": "a woman", "reading": "ふじん", "sentence": "デパートの三階は婦人服売り場です。"},
    {"kanji": "産婦人科", "word": "さんふじんか", "romaji": "sanfujinka", "meaning": "ob/gyn (子どもを産むための病院)", "reading": "さんふじんか", "sentence": "姉は昨日、産婦人科で元気な赤ちゃんを産みました。"},
    {"kanji": "主婦", "word": "しゅふ", "romaji": "shufu", "meaning": "a housewife", "reading": "しゅふ", "sentence": "母は毎日忙しい主婦です。"},
    {"kanji": "形式", "word": "けいしき", "romaji": "keishiki", "meaning": "form", "reading": "けいしき", "sentence": "試験の形式が今年から変わりました。"},
    {"kanji": "図形", "word": "ずけい", "romaji": "zukei", "meaning": "a figure, diagram", "reading": "ずけい", "sentence": "数学の授業で図形の問題を解きました。"},
    {"kanji": "整形外科", "word": "せいけいげか", "romaji": "seikeigeka", "meaning": "orthopedic surgery", "reading": "せいけいげか", "sentence": "腰が痛いので整形外科に通っています。"},
    {"kanji": "人形", "word": "にんぎょう", "romaji": "ningyou", "meaning": "a doll", "reading": "にんぎょう", "sentence": "お土産にきれいな日本人形を買いました。"},
    {"kanji": "形", "word": "かたち", "romaji": "katachi", "meaning": "a shape, form", "reading": "かたち", "sentence": "この雲は犬の形に見えます。"},
    {"kanji": "骨折（する）", "word": "こっせつ（する）", "romaji": "kossetsu (suru)", "meaning": "break a bone", "reading": "こっせつ（する）", "sentence": "スキーで転んで腕を骨折しました。"},
    {"kanji": "骨", "word": "ほね", "romaji": "hone", "meaning": "a bone", "reading": "ほね", "sentence": "魚の骨を取ってから食べてください。"},
    {"kanji": "右折（する）", "word": "うせつ（する）", "romaji": "usetsu (suru)", "meaning": "turn right", "reading": "うせつ（する）", "sentence": "次の信号を右折してください。"},
    {"kanji": "左折（する）", "word": "させつ（する）", "romaji": "sasetsu (suru)", "meaning": "turn left", "reading": "させつ（する）", "sentence": "この交差点は左折禁止です。"},
    {"kanji": "折る", "word": "おる", "romaji": "oru", "meaning": "fold, break", "reading": "おる", "sentence": "紙を半分に折ってください。"},
    {"kanji": "折り紙", "word": "おりがみ", "romaji": "origami", "meaning": "Origami, folding paper", "reading": "おりがみ", "sentence": "折り紙で鶴を折るのが得意です。"},
    {"kanji": "折れる", "word": "おれる", "romaji": "oreru", "meaning": "be folded, be broken", "reading": "おれる", "sentence": "強い風で木の枝が折れました。"}
  ],
  "2W6D": [
    {"kanji": "困る", "word": "こまる", "romaji": "komaru", "meaning": "be in trouble", "reading": "こまる", "sentence": "財布を忘れて困っています。"},
    {"kanji": "消防", "word": "しょうぼう", "romaji": "shoubou", "meaning": "fire fighting", "reading": "しょうぼう", "sentence": "火事が起きて消防車がすぐに来ました。"},
    {"kanji": "消える", "word": "きえる", "romaji": "kieru", "meaning": "go away, disappear", "reading": "きえる", "sentence": "突然、部屋の電気が消えました。"},
    {"kanji": "消す", "word": "けす", "romaji": "kesu", "meaning": "put out, turn off, erase", "reading": "けす", "sentence": "部屋を出るときは電気を消してください。"},
    {"kanji": "消しゴム", "word": "けしゴム", "romaji": "keshigomu", "meaning": "an eraser", "reading": "けしゴム", "sentence": "間違えた字を消しゴムで消しました。"},
    {"kanji": "予防（する）", "word": "よぼう（する）", "romaji": "yobou (suru)", "meaning": "prevent", "reading": "よぼう（する）", "sentence": "手洗いで風邪を予防しましょう。"},
    {"kanji": "防ぐ", "word": "ふせぐ", "romaji": "fusegu", "meaning": "protect, keep away", "reading": "ふせぐ", "sentence": "事故を防ぐためにルールを守りましょう。"},
    {"kanji": "救急車", "word": "きゅうきゅうしゃ", "romaji": "kyuukyuusha", "meaning": "an ambulance", "reading": "きゅうきゅうしゃ", "sentence": "誰かが倒れたので救急車を呼びました。"},
    {"kanji": "救う", "word": "すくう", "romaji": "sukuu", "meaning": "save, rescue, relieve", "reading": "すくう", "sentence": "医者は多くの人の命を救っています。"},
    {"kanji": "警官", "word": "けいかん", "romaji": "keikan", "meaning": "a police officer", "reading": "けいかん", "sentence": "駅の前で警官が道を案内していました。"},
    {"kanji": "警察", "word": "けいさつ", "romaji": "keisatsu", "meaning": "the police", "reading": "けいさつ", "sentence": "自転車を盗まれたので警察に連絡しました。"},
    {"kanji": "警察署", "word": "けいさつしょ", "romaji": "keisatsusho", "meaning": "a police station", "reading": "けいさつしょ", "sentence": "拾った財布を警察署に届けました。"},
    {"kanji": "事故", "word": "じこ", "romaji": "jiko", "meaning": "an accident", "reading": "じこ", "sentence": "事故のために電車が遅れています。"},
    {"kanji": "故障", "word": "こしょう", "romaji": "koshou", "meaning": "a breakdown", "reading": "こしょう", "sentence": "エアコンが故障して動きません。"},
    {"kanji": "故～", "word": "こ～", "romaji": "ko~", "meaning": "the late Mr. / Ms. ～", "reading": "こ～", "sentence": "この絵は故山田先生の作品です。"},
    {"kanji": "伝言", "word": "でんごん", "romaji": "dengon", "meaning": "a message", "reading": "でんごん", "sentence": "鈴木さんからの伝言を預かっています。"},
    {"kanji": "伝える", "word": "つたえる", "romaji": "tsutaeru", "meaning": "tell, give a message", "reading": "つたえる", "sentence": "田中さんによろしくとお伝えください。"},
    {"kanji": "手伝う", "word": "てつだう", "romaji": "tetsudau", "meaning": "help", "reading": "てつだう", "sentence": "母の料理を手伝いました。"}
  ],
  "2W7D": [
    {"kanji": "黄色", "word": "きいろ", "romaji": "kiiro", "meaning": "yellow (noun)", "reading": "きいろ", "sentence": "私が一番好きな色は黄色です。"},
    {"kanji": "黄色い", "word": "きいろい", "romaji": "kiiroi", "meaning": "yellow (adjective)", "reading": "きいろい", "sentence": "庭にきれいな黄色い花が咲いています。"},
    {"kanji": "絵画", "word": "かいが", "romaji": "kaiga", "meaning": "a picture, painting", "reading": "かいが", "sentence": "美術館で有名な絵画を見ました。"},
    {"kanji": "絵", "word": "え", "romaji": "e", "meaning": "a picture, painting", "reading": "え", "sentence": "妹は絵を描くのがとても上手です。"},
    {"kanji": "絵本", "word": "えほん", "romaji": "ehon", "meaning": "a picture book", "reading": "えほん", "sentence": "寝る前に子供に絵本を読んであげます。"},
    {"kanji": "～組", "word": "～くみ", "romaji": "~kumi", "meaning": "a pair of ～", "reading": "～くみ", "sentence": "二人一組になって練習してください。"},
    {"kanji": "番組", "word": "ばんぐみ", "romaji": "bangumi", "meaning": "a program", "reading": "ばんぐみ", "sentence": "毎週日曜日にこのテレビ番組を見ています。"},
    {"kanji": "組む", "word": "くむ", "romaji": "kumu", "meaning": "cross, join forces", "reading": "くむ", "sentence": "彼は腕を組んで考え込んでいます。"},
    {"kanji": "組み立てる", "word": "くみたてる", "romaji": "kumitateru", "meaning": "put together", "reading": "くみたてる", "sentence": "買ってきた本棚を自分で組み立てました。"},
    {"kanji": "約束", "word": "やくそく", "romaji": "yakusoku", "meaning": "a promise, an appointment", "reading": "やくそく", "sentence": "明日は友達と映画を見る約束があります。"},
    {"kanji": "～束", "word": "～たば", "romaji": "~taba", "meaning": "a bundle of ～ / a bunch of ～", "reading": "～たば", "sentence": "スーパーでほうれん草を一束買いました。"},
    {"kanji": "花束", "word": "はなたば", "romaji": "hanataba", "meaning": "a bunch of flowers", "reading": "はなたば", "sentence": "母の誕生日にきれいな花束を贈りました。"},
    {"kanji": "授業", "word": "じゅぎょう", "romaji": "jugyou", "meaning": "a class, lessons", "reading": "じゅぎょう", "sentence": "日本語の授業は九時から始まります。"},
    {"kanji": "教授", "word": "きょうじゅ", "romaji": "kyouju", "meaning": "a professor", "reading": "きょうじゅ", "sentence": "大学の教授に論文の相談をしました。"},
    {"kanji": "渡る", "word": "わたる", "romaji": "wataru", "meaning": "cross over", "reading": "わたる", "sentence": "信号が青になってから道を渡ってください。"},
    {"kanji": "渡す", "word": "わたす", "romaji": "watasu", "meaning": "hand over, transfer", "reading": "わたす", "sentence": "友達に誕生日プレゼントを渡しました。"},
    {"kanji": "昔", "word": "むかし", "romaji": "mukashi", "meaning": "the past, long ago", "reading": "むかし", "sentence": "昔、この辺りは静かな森でした。"}
  ],
  "3W1D": [
    {"kanji": "必要(な)", "word": "ひつよう(な)", "romaji": "hitsuyou (na)", "meaning": "necessary", "reading": "ひつよう(な)", "sentence": "旅行に必要なものを準備しました。"},
    {"kanji": "重要(な)", "word": "じゅうよう(な)", "romaji": "juuyou (na)", "meaning": "important", "reading": "じゅうよう(な)", "sentence": "これはとても重要な会議です。"},
    {"kanji": "要る", "word": "いる", "romaji": "iru", "meaning": "need", "reading": "いる", "sentence": "ビザを申請するにはパスポートが要ります。"},
    {"kanji": "冷房", "word": "れいぼう", "romaji": "reibou", "meaning": "air conditioner (cooling)", "reading": "れいぼう", "sentence": "暑いので冷房をつけましょう。"},
    {"kanji": "冷たい", "word": "つめたい", "romaji": "tsumetai", "meaning": "cold", "reading": "つめたい", "sentence": "冷たい水が飲みたいです。"},
    {"kanji": "(~を)冷やす", "word": "ひやす", "romaji": "hiyasu", "meaning": "cool, chill", "reading": "ひやす", "sentence": "ビールを冷蔵庫で冷やしておきました。"},
    {"kanji": "(~が)冷える", "word": "ひえる", "romaji": "hieru", "meaning": "become cold/chilly", "reading": "ひえる", "sentence": "今夜は急に冷えてきましたね。"},
    {"kanji": "(~が)冷める", "word": "さめる", "romaji": "sameru", "meaning": "cool down", "reading": "さめる", "sentence": "スープが冷めないうちに食べてください。"},
    {"kanji": "(~を)冷ます", "word": "さます", "romaji": "samasu", "meaning": "cool something down", "reading": "さます", "sentence": "熱いお茶を少し冷ましてから飲みます。"},
    {"kanji": "冷蔵庫", "word": "れいぞうこ", "romaji": "reizouko", "meaning": "a refrigerator", "reading": "れいぞうこ", "sentence": "牛乳を冷蔵庫に入れてください。"},
    {"kanji": "冷凍庫", "word": "れいとうこ", "romaji": "reitouko", "meaning": "a freezer", "reading": "れいとうこ", "sentence": "アイスクリームは冷凍庫に入っています。"},
    {"kanji": "凍る", "word": "こおる", "romaji": "kooru", "meaning": "freeze", "reading": "こおる", "sentence": "寒すぎて湖の水が凍りました。"},
    {"kanji": "金庫", "word": "きんこ", "romaji": "kinko", "meaning": "a safe, a cash box", "reading": "きんこ", "sentence": "大切な書類は金庫にしまっています。"},
    {"kanji": "車庫", "word": "しゃこ", "romaji": "shako", "meaning": "a garage", "reading": "しゃこ", "sentence": "車を車庫に入れました。"},
    {"kanji": "召し上がる", "word": "めしあがる", "romaji": "meshiagaru", "meaning": "eat (尊敬語)", "reading": "めしあがる", "sentence": "どうぞケーキを召し上がってください。"},
    {"kanji": "保存する", "word": "ほぞんする", "romaji": "hozon suru", "meaning": "preserve", "reading": "ほぞんする", "sentence": "作成したファイルをパソコンに保存しました。"},
    {"kanji": "ご存じです", "word": "ごぞんじです", "romaji": "gozonji desu", "meaning": "know (尊敬語)", "reading": "ごぞんじです", "sentence": "田中先生の連絡先をご存じですか。"},
    {"kanji": "存じません", "word": "ぞんじません", "romaji": "zonjimasen", "meaning": "I don't know (謙譲語)", "reading": "ぞんじません", "sentence": "申し訳ありませんが、その件については存じません。"},
    {"kanji": "必死(に)", "word": "ひっし(に)", "romaji": "hisshi (ni)", "meaning": "desperate(ly)", "reading": "ひっし(に)", "sentence": "試験に合格するために必死に勉強しました。"},
    {"kanji": "必ず", "word": "かならず", "romaji": "kanarazu", "meaning": "always, certainly", "reading": "かならず", "sentence": "明日は必ず時間どおりに来てください。"}
  ],
  "3W2D": [
    {"kanji": "費用", "word": "ひよう", "romaji": "hiyou", "meaning": "an expense, cost", "reading": "ひよう", "sentence": "留学にはかなりの費用がかかります。"},
    {"kanji": "消費者", "word": "しょうひしゃ", "romaji": "shouhisha", "meaning": "consumers", "reading": "しょうひしゃ", "sentence": "消費者の意見を参考にして商品を作りました。"},
    {"kanji": "旅費", "word": "りょひ", "romaji": "ryohi", "meaning": "travelling expenses", "reading": "りょひ", "sentence": "出張の旅費は会社が負担します。"},
    {"kanji": "会費", "word": "かいひ", "romaji": "kaihi", "meaning": "a membership fee", "reading": "かいひ", "sentence": "毎月ジムの会費を払っています。"},
    {"kanji": "期間", "word": "きかん", "romaji": "kikan", "meaning": "a period of time", "reading": "きかん", "sentence": "申し込み期間は今月の末までです。"},
    {"kanji": "定期券", "word": "ていきけん", "romaji": "teikiken", "meaning": "a commuter pass", "reading": "ていきけん", "sentence": "駅で電車の定期券を買いました。"},
    {"kanji": "長期", "word": "ちょうき", "romaji": "chouki", "meaning": "a long period", "reading": "ちょうき", "sentence": "夏に長期の休みを取る予定です。"},
    {"kanji": "短期", "word": "たんき", "romaji": "tanki", "meaning": "a short period", "reading": "たんき", "sentence": "短期のアルバイトを探しています。"},
    {"kanji": "期限", "word": "きげん", "romaji": "kigen", "meaning": "a time limit", "reading": "きげん", "sentence": "レポートの提出期限は金曜日です。"}
  ],
  "3W4D": [
    {"kanji": "ごみ袋", "word": "ごみぶくろ", "romaji": "gomibukuro", "meaning": "a garbage bag", "reading": "ごみぶくろ", "sentence": "スーパーでごみ袋を買ってきました。"},
    {"kanji": "手袋", "word": "てぶくろ", "romaji": "tebukuro", "meaning": "gloves", "reading": "てぶくろ", "sentence": "寒いので手袋をはめて出かけます。"},
    {"kanji": "足袋", "word": "たび", "romaji": "tabi", "meaning": "traditional Japanese socks", "reading": "たび", "sentence": "着物を着るときは白い足袋をはきます。"},
    {"kanji": "混雑", "word": "こんざつ", "romaji": "konzatsu", "meaning": "congestion", "reading": "こんざつ", "sentence": "朝の電車はとても混雑しています。"},
    {"kanji": "混ぜる", "word": "まぜる", "romaji": "mazeru", "meaning": "mix", "reading": "まぜる", "sentence": "ボウルに卵と牛乳を入れてよく混ぜてください。"},
    {"kanji": "混む", "word": "こむ", "romaji": "komu", "meaning": "get crowded", "reading": "こむ", "sentence": "週末は高速道路が混みます。"},
    {"kanji": "(~を)焼く", "word": "やく", "romaji": "yaku", "meaning": "roast, grill", "reading": "やく", "sentence": "毎朝トースターでパンを焼きます。"},
    {"kanji": "(~が)焼ける", "word": "やける", "romaji": "yakeru", "meaning": "be burnt/baked", "reading": "やける", "sentence": "おいしいクッキーが焼けました。"},
    {"kanji": "表", "word": "ひょう", "romaji": "hyou", "meaning": "a table in documents", "reading": "ひょう", "sentence": "アンケートの結果を表にまとめました。"},
    {"kanji": "表面", "word": "ひょうめん", "romaji": "hyoumen", "meaning": "a surface", "reading": "ひょうめん", "sentence": "机の表面に傷がついています。"},
    {"kanji": "発表", "word": "はっぴょう", "romaji": "happyou", "meaning": "an announcement", "reading": "はっぴょう", "sentence": "来週の授業で研究の発表をします。"},
    {"kanji": "代表", "word": "だいひょう", "romaji": "daihyou", "meaning": "a representative", "reading": "だいひょう", "sentence": "クラスの代表としてスピーチをしました。"},
    {"kanji": "表", "word": "おもて", "romaji": "omote", "meaning": "a surface, face", "reading": "おもて", "sentence": "はがきの表に住所と名前を書きます。"},
    {"kanji": "表す", "word": "あらわす", "romaji": "arawasu", "meaning": "show, express", "reading": "あらわす", "sentence": "自分の気持ちを言葉で表すのは難しいです。"},
    {"kanji": "裏", "word": "うら", "romaji": "ura", "meaning": "the reverse/back", "reading": "うら", "sentence": "紙の裏にもメモが書いてあります。"},
    {"kanji": "裏返す", "word": "うらがえす", "romaji": "uragaesu", "meaning": "turn ~ over", "reading": "うらがえす", "sentence": "魚が焼けたら裏返してください。"}
  ],
  "3W5D": [
    {"kanji": "留学", "word": "りゅうがく", "romaji": "ryuugaku", "meaning": "studying abroad", "reading": "りゅうがく", "sentence": "来年、日本へ留学するつもりです。"},
    {"kanji": "保留", "word": "ほりゅう", "romaji": "horyuu", "meaning": "reservation, suspension", "reading": "ほりゅう", "sentence": "その計画はいったん保留になりました。"},
    {"kanji": "留守番", "word": "るすばん", "romaji": "rusuban", "meaning": "staying at home", "reading": "るすばん", "sentence": "両親が買い物に行っている間、私が留守番をします。"},
    {"kanji": "書留", "word": "かきとめ", "romaji": "kakitome", "meaning": "registered mail", "reading": "かきとめ", "sentence": "大切な書類なので書留で送りました。"},
    {"kanji": "守備", "word": "しゅび", "romaji": "shubi", "meaning": "defense", "reading": "しゅび", "sentence": "あのチームは守備がとても強いです。"},
    {"kanji": "留守", "word": "るす", "romaji": "rusu", "meaning": "absence from home", "reading": "るす", "sentence": "電話をかけましたが、留守のようでした。"},
    {"kanji": "守る", "word": "まもる", "romaji": "mamoru", "meaning": "protect", "reading": "まもる", "sentence": "約束やルールはしっかり守りましょう。"},
    {"kanji": "濃い", "word": "こい", "romaji": "koi", "meaning": "dark, dense, thick", "reading": "こい", "sentence": "私は濃いコーヒーが好きです。"},
    {"kanji": "薄い", "word": "うすい", "romaji": "usui", "meaning": "thin, light, weak", "reading": "うすい", "sentence": "このスープは少し味が薄いです。"},
    {"kanji": "部分", "word": "ぶぶん", "romaji": "bubun", "meaning": "part", "reading": "ぶぶん", "sentence": "わからない部分に線を引いてください。"},
    {"kanji": "学部", "word": "がくぶ", "romaji": "gakubu", "meaning": "faculty", "reading": "がくぶ", "sentence": "大学では経済学部に所属しています。"},
    {"kanji": "部長", "word": "ぶちょう", "romaji": "buchou", "meaning": "department head, manager", "reading": "ぶちょう", "sentence": "部長に報告書を提出しました。"},
    {"kanji": "部屋", "word": "へや", "romaji": "heya", "meaning": "a room", "reading": "へや", "sentence": "自分の部屋をきれいに掃除しました。"},
    {"kanji": "数字", "word": "すうじ", "romaji": "suuji", "meaning": "number", "reading": "すうじ", "sentence": "正しい数字を記入してください。"},
    {"kanji": "数学", "word": "すうがく", "romaji": "suugaku", "meaning": "mathematics", "reading": "すうがく", "sentence": "学生のころ、数学が得意でした。"},
    {"kanji": "数", "word": "かず", "romaji": "kazu", "meaning": "a number", "reading": "かず", "sentence": "参加者の数を確認しましょう。"},
    {"kanji": "数える", "word": "かぞえる", "romaji": "kazoeru", "meaning": "count", "reading": "かぞえる", "sentence": "箱の中にあるりんごの数を数えました。"},
    {"kanji": "件名", "word": "けんめい", "romaji": "kenmei", "meaning": "subject", "reading": "けんめい", "sentence": "メールの件名に名前を書いてください。"},
    {"kanji": "事件", "word": "じけん", "romaji": "jiken", "meaning": "an incident, an event", "reading": "じけん", "sentence": "昨日、駅の近くで大きな事件がありました。"},
    {"kanji": "用件", "word": "ようけん", "romaji": "youken", "meaning": "a business matter", "reading": "ようけん", "sentence": "急ぎの用件があるので電話をしました。"},
    {"kanji": "再入国", "word": "さいにゅうこく", "romaji": "sainyuukoku", "meaning": "reentering a country", "reading": "さいにゅうこく", "sentence": "一時帰国の前に再入国の手続きを確認しました。"},
    {"kanji": "再ダイヤル", "word": "さいダイヤル", "romaji": "saidaiyaru", "meaning": "redialing", "reading": "さいダイヤル", "sentence": "話し中だったので、少し待ってから再ダイヤルしました。"},
    {"kanji": "再生", "word": "さいせい", "romaji": "saisei", "meaning": "recycling, play (a DVD etc)", "reading": "さいせい", "sentence": "このボタンを押すと動画が再生されます。"},
    {"kanji": "再来週", "word": "さらいしゅう", "romaji": "saraishuu", "meaning": "the week after next", "reading": "さらいしゅう", "sentence": "再来週の月曜日にテストがあります。"}
  ],
  "3W6D": [
    {"kanji": "接続", "word": "せつぞく", "romaji": "setsuzoku", "meaning": "connection", "reading": "せつぞく", "sentence": "インターネットへの接続が不安定です。"},
    {"kanji": "面接", "word": "めんせつ", "romaji": "mensetsu", "meaning": "an interview", "reading": "めんせつ", "sentence": "明日、アルバイトの面接があります。"},
    {"kanji": "(~が)続く", "word": "つづく", "romaji": "tsuzuku", "meaning": "continue, last", "reading": "つづく", "sentence": "今週はずっと雨の日が続いています。"},
    {"kanji": "(~を)続ける", "word": "つづける", "romaji": "tsuzukeru", "meaning": "continue, repeat", "reading": "つづける", "sentence": "毎日日本語の勉強を続けています。"},
    {"kanji": "表示", "word": "ひょうじ", "romaji": "hyouji", "meaning": "indication, expression", "reading": "ひょうじ", "sentence": "画面にエラーメッセージが表示されました。"},
    {"kanji": "指示", "word": "しじ", "romaji": "shiji", "meaning": "a direction, instruction", "reading": "しじ", "sentence": "係員の指示に従って並んでください。"},
    {"kanji": "示す", "word": "しめす", "romaji": "shimesu", "meaning": "show, point out", "reading": "しめす", "sentence": "地図で場所を示して説明しました。"},
    {"kanji": "(~が)戻る", "word": "もどる", "romaji": "modoru", "meaning": "return, go back", "reading": "もどる", "sentence": "忘れ物を取ったあと、すぐ席に戻りました。"},
    {"kanji": "(~を)戻す", "word": "もどす", "romaji": "modosu", "meaning": "return, put back", "reading": "もどす", "sentence": "読み終わった本を元の棚に戻してください。"},
    {"kanji": "完了", "word": "かんりょう", "romaji": "kanryou", "meaning": "completion", "reading": "かんりょう", "sentence": "手続きが無事に完了しました。"},
    {"kanji": "完全(な)", "word": "かんぜん(な)", "romaji": "kanzen (na)", "meaning": "perfect, complete", "reading": "かんぜん(な)", "sentence": "風邪が完全に治りました。"},
    {"kanji": "了解", "word": "りょうかい", "romaji": "ryoukai", "meaning": "understanding, agreement", "reading": "りょうかい", "sentence": "変更の件、了解しました。"},
    {"kanji": "修了", "word": "しゅうりょう", "romaji": "shuuryou", "meaning": "end, expiration", "reading": "しゅうりょう", "sentence": "日本語コースを修了して証明書をもらいました。"},
    {"kanji": "登録", "word": "とうろく", "romaji": "touroku", "meaning": "registration", "reading": "とうろく", "sentence": "新しいアプリにメールアドレスを登録しました。"},
    {"kanji": "登山", "word": "とざん", "romaji": "tozan", "meaning": "mountain climbing", "reading": "とざん", "sentence": "父の趣味は登山です。"},
    {"kanji": "登る", "word": "のぼる", "romaji": "noboru", "meaning": "climb", "reading": "のぼる", "sentence": "夏休みに富士山に登りました。"},
    {"kanji": "記録", "word": "きろく", "romaji": "kiroku", "meaning": "a record", "reading": "きろく", "sentence": "毎日の運動の記録をつけています。"},
    {"kanji": "録音", "word": "ろくおん", "romaji": "rokuon", "meaning": "recording sound", "reading": "ろくおん", "sentence": "発音を確認するために自分の声を録音しました。"},
    {"kanji": "録画", "word": "ろくが", "romaji": "rokuga", "meaning": "recording video", "reading": "ろくが", "sentence": "好きなドラマを録画しておきました。"}
  ],
  "3W7D": [
    {"kanji": "教育", "word": "きょういく", "romaji": "kyouiku", "meaning": "education", "reading": "きょういく", "sentence": "子どもの教育についてよく話し合っています。"},
    {"kanji": "育つ", "word": "そだつ", "romaji": "sodatsu", "meaning": "grow", "reading": "そだつ", "sentence": "私は自然豊かな町で育ちました。"},
    {"kanji": "育てる", "word": "そだてる", "romaji": "sodateru", "meaning": "raise, bring up", "reading": "そだてる", "sentence": "庭でトマトを育てています。"},
    {"kanji": "種類", "word": "しゅるい", "romaji": "shurui", "meaning": "type, kind", "reading": "しゅるい", "sentence": "この店にはいろいろな種類のパンがあります。"},
    {"kanji": "種", "word": "たね", "romaji": "tane", "meaning": "a seed", "reading": "たね", "sentence": "春になったので花の種をまきました。"},
    {"kanji": "書類", "word": "しょるい", "romaji": "shorui", "meaning": "a document", "reading": "しょるい", "sentence": "必要な書類をすべてそろえました。"},
    {"kanji": "分類", "word": "ぶんるい", "romaji": "bunrui", "meaning": "classification", "reading": "ぶんるい", "sentence": "ごみを燃えるごみと燃えないごみに分類します。"},
    {"kanji": "人類", "word": "じんるい", "romaji": "jinrui", "meaning": "the human race", "reading": "じんるい", "sentence": "環境問題は人類全体の課題です。"},
    {"kanji": "教師", "word": "きょうし", "romaji": "kyoushi", "meaning": "a teacher", "reading": "きょうし", "sentence": "将来は高校の英語の教師になりたいです。"},
    {"kanji": "医師", "word": "いし", "romaji": "ishi", "meaning": "a doctor", "reading": "いし", "sentence": "体調が悪いので医師に相談しました。"},
    {"kanji": "看護師", "word": "かんごし", "romaji": "kangoshi", "meaning": "a nurse", "reading": "かんごし", "sentence": "病院の看護師さんがとても親切でした。"},
    {"kanji": "夫妻", "word": "ふさい", "romaji": "fusai", "meaning": "husband & wife", "reading": "ふさい", "sentence": "山田夫妻をパーティーに招待しました。"},
    {"kanji": "妻", "word": "つま", "romaji": "tsuma", "meaning": "wife", "reading": "つま", "sentence": "週末は妻と一緒に映画を見に行きました。"},
    {"kanji": "乗馬", "word": "じょうば", "romaji": "jouba", "meaning": "horse riding", "reading": "じょうば", "sentence": "牧場で初めて乗馬を体験しました。"},
    {"kanji": "馬", "word": "うま", "romaji": "uma", "meaning": "a horse", "reading": "うま", "sentence": "広い草原を馬が走っています。"},
    {"kanji": "石けん", "word": "せっけん", "romaji": "sekken", "meaning": "soap", "reading": "せっけん", "sentence": "外から帰ったら石けんで手を洗いましょう。"},
    {"kanji": "石", "word": "いし", "romaji": "ishi", "meaning": "stone", "reading": "いし", "sentence": "川辺できれいな丸い石を拾いました。"}
  ],
  "4W1D": [
    {"kanji": "砂糖", "word": "さとう", "romaji": "satou", "meaning": "sugar", "reading": "さとう", "sentence": "コーヒーに砂糖を少し入れました。"},
    {"kanji": "砂", "word": "すな", "romaji": "suna", "meaning": "sand", "reading": "すな", "sentence": "靴の中に砂が入ってしまいました。"},
    {"kanji": "食塩", "word": "しょくえん", "romaji": "shokuen", "meaning": "table salt", "reading": "しょくえん", "sentence": "食塩のとりすぎに気をつけています。"},
    {"kanji": "塩", "word": "しお", "romaji": "shio", "meaning": "salt", "reading": "しお", "sentence": "スープに塩を少し足してください。"},
    {"kanji": "しょう油", "word": "しょうゆ", "romaji": "shouyu", "meaning": "soy sauce", "reading": "しょうゆ", "sentence": "刺身にしょう油をつけて食べます。"},
    {"kanji": "石油", "word": "せきゆ", "romaji": "sekiyu", "meaning": "oil, petroleum", "reading": "せきゆ", "sentence": "日本は多くの石油を輸入しています。"},
    {"kanji": "灯油", "word": "とうゆ", "romaji": "touyu", "meaning": "kerosene", "reading": "とうゆ", "sentence": "冬のためにストーブの灯油を買いました。"},
    {"kanji": "油", "word": "あぶら", "romaji": "abura", "meaning": "oil", "reading": "あぶら", "sentence": "フライパンに油を引いて野菜を炒めます。"},
    {"kanji": "緑茶", "word": "りょくちゃ", "romaji": "ryokucha", "meaning": "green tea", "reading": "りょくちゃ", "sentence": "食後に温かい緑茶を飲みました。"},
    {"kanji": "緑(色)", "word": "みどり(いろ)", "romaji": "midori(iro)", "meaning": "green colour", "reading": "みどり(いろ)", "sentence": "春になると山の緑色がきれいです。"},
    {"kanji": "紅茶", "word": "こうちゃ", "romaji": "koucha", "meaning": "black tea", "reading": "こうちゃ", "sentence": "午後にケーキと紅茶を楽しみました。"},
    {"kanji": "口紅", "word": "くちべに", "romaji": "kuchibeni", "meaning": "lipstick", "reading": "くちべに", "sentence": "姉は新しい赤い口紅を買いました。"},
    {"kanji": "～冊", "word": "～さつ", "romaji": "~satsu", "meaning": "~ copy of book", "reading": "～さつ", "sentence": "図書館で本を三冊借りました。"},
    {"kanji": "冊数", "word": "さっすう", "romaji": "sassuu", "meaning": "the number of books", "reading": "さっすう", "sentence": "借りられる本の冊数は一人十冊までです。"},
    {"kanji": "～個", "word": "～こ", "romaji": "~ko", "meaning": "~ piece of (something)", "reading": "～こ", "sentence": "スーパーでりんごを三個買いました。"},
    {"kanji": "個数", "word": "こすう", "romaji": "kosuu", "meaning": "the number of items", "reading": "こすう", "sentence": "注文する商品の個数を確認してください。"},
    {"kanji": "個人", "word": "こじん", "romaji": "kojin", "meaning": "individual (person)", "reading": "こじん", "sentence": "個人の意見も大切にすべきです。"},
    {"kanji": "団体", "word": "だんたい", "romaji": "dantai", "meaning": "a group (people)", "reading": "だんたい", "sentence": "観光客の団体がバスから降りてきました。"},
    {"kanji": "～枚", "word": "～まい", "romaji": "~mai", "meaning": "~ sheet of (something)", "reading": "～まい", "sentence": "コピー用紙を五枚ください。"},
    {"kanji": "枚数", "word": "まいすう", "romaji": "maisuu", "meaning": "the number of sheets", "reading": "まいすう", "sentence": "必要なチケットの枚数を教えてください。"}
  ],
  "4W2D": [
    {"kanji": "広告", "word": "こうこく", "romaji": "koukoku", "meaning": "an advertisement", "reading": "こうこく", "sentence": "新聞で新しい店の広告を見ました。"},
    {"kanji": "便利(な)", "word": "べんり(な)", "romaji": "benri(na)", "meaning": "convenient", "reading": "べんり(な)", "sentence": "このアプリはとても便利です。"},
    {"kanji": "利用", "word": "りよう", "romaji": "riyou", "meaning": "use", "reading": "りよう", "sentence": "毎日地下鉄を利用して通勤しています。"},
    {"kanji": "(～を)割る", "word": "わる", "romaji": "waru", "meaning": "break (a thin thing), divide", "reading": "わる", "sentence": "うっかりお皿を割ってしまいました。"},
    {"kanji": "(～が)割れる", "word": "われる", "romaji": "wareru", "meaning": "break, crack", "reading": "われる", "sentence": "強い風で窓ガラスが割れました。"},
    {"kanji": "割合", "word": "わりあい", "romaji": "wariai", "meaning": "a ratio, a percentage", "reading": "わりあい", "sentence": "この大学は留学生の割合が高いです。"},
    {"kanji": "割引", "word": "わりびき", "romaji": "waribiki", "meaning": "a discount", "reading": "わりびき", "sentence": "学生証を見せると割引になります。"},
    {"kanji": "～倍", "word": "～ばい", "romaji": "~bai", "meaning": "~ times", "reading": "～ばい", "sentence": "今年の参加者は去年の二倍です。"},
    {"kanji": "倍", "word": "ばい", "romaji": "bai", "meaning": "twice as many", "reading": "ばい", "sentence": "忙しくて普段の倍の時間がかかりました。"},
    {"kanji": "値段", "word": "ねだん", "romaji": "nedan", "meaning": "a price", "reading": "ねだん", "sentence": "このかばんの値段はいくらですか。"},
    {"kanji": "値上げ", "word": "ねあげ", "romaji": "neage", "meaning": "a price increase", "reading": "ねあげ", "sentence": "来月から電気代が値上げされるそうです。"},
    {"kanji": "値下げ", "word": "ねさげ", "romaji": "nesage", "meaning": "a price deduction", "reading": "ねさげ", "sentence": "セールで冬服が大幅に値下げされました。"},
    {"kanji": "商品", "word": "しょうひん", "romaji": "shouhin", "meaning": "goods", "reading": "しょうひん", "sentence": "棚に新しい商品が並んでいます。"},
    {"kanji": "商店", "word": "しょうてん", "romaji": "shouten", "meaning": "a shop", "reading": "しょうてん", "sentence": "駅前の通りには小さな商店が多いです。"},
    {"kanji": "支店", "word": "してん", "romaji": "shiten", "meaning": "a branch", "reading": "してん", "sentence": "来年から大阪の支店で働くことになりました。"},
    {"kanji": "本店", "word": "ほんてん", "romaji": "honten", "meaning": "the main branch of a store", "reading": "ほんてん", "sentence": "このお菓子屋の本店は京都にあります。"},
    {"kanji": "支社", "word": "ししゃ", "romaji": "shisha", "meaning": "a branch office", "reading": "ししゃ", "sentence": "海外の支社とオンラインで会議をしました。"},
    {"kanji": "本社", "word": "ほんしゃ", "romaji": "honsha", "meaning": "the head office", "reading": "ほんしゃ", "sentence": "当社の本社は東京の中心部にあります。"},
    {"kanji": "払う", "word": "はらう", "romaji": "harau", "meaning": "pay", "reading": "はらう", "sentence": "レジでクレジットカードを使って払いました。"},
    {"kanji": "支払い", "word": "しはらい", "romaji": "shiharai", "meaning": "a payment", "reading": "しはらい", "sentence": "お支払いは現金のみとなっております。"}
  ],
  "4W3D": [
    {"kanji": "米国", "word": "べいこく", "romaji": "beikoku", "meaning": "the United States of America", "reading": "べいこく", "sentence": "彼は大学卒業後に米国へ留学しました。"},
    {"kanji": "米", "word": "こめ", "romaji": "kome", "meaning": "rice", "reading": "こめ", "sentence": "スーパーで五キロの米を買いました。"},
    {"kanji": "高級", "word": "こうきゅう", "romaji": "koukyuu", "meaning": "high class/grade", "reading": "こうきゅう", "sentence": "記念日に高級レストランで食事をしました。"},
    {"kanji": "中級", "word": "ちゅうきゅう", "romaji": "chuukyuu", "meaning": "intermediate level", "reading": "ちゅうきゅう", "sentence": "今学期から日本語の中級クラスに入りました。"},
    {"kanji": "上級", "word": "じょうきゅう", "romaji": "joukyuu", "meaning": "advanced level", "reading": "じょうきゅう", "sentence": "上級コースでは専門的な文章を読みます。"},
    {"kanji": "残業", "word": "ざんぎょう", "romaji": "zangyou", "meaning": "overtime work", "reading": "ざんぎょう", "sentence": "今月は忙しくて毎日残業しています。"},
    {"kanji": "残り", "word": "のこり", "romaji": "nokori", "meaning": "the remainder", "reading": "のこり", "sentence": "試験の残り時間はあと十分です。"},
    {"kanji": "(～が)残る", "word": "のこる", "romaji": "nokoru", "meaning": "remain, be left", "reading": "のこる", "sentence": "冷蔵庫に昨日のカレーが少し残っています。"},
    {"kanji": "(～を)残す", "word": "のこす", "romaji": "nokosu", "meaning": "leave", "reading": "のこす", "sentence": "出かける前に家族にメモを残しました。"},
    {"kanji": "大型", "word": "おおがた", "romaji": "oogata", "meaning": "large size", "reading": "おおがた", "sentence": "大型の台風が日本に近づいています。"},
    {"kanji": "小型", "word": "こがた", "romaji": "kogata", "meaning": "small size", "reading": "こがた", "sentence": "持ち運びに便利な小型のパソコンを買いました。"},
    {"kanji": "新型", "word": "しんがた", "romaji": "shingata", "meaning": "new model", "reading": "しんがた", "sentence": "来週、新型のスマートフォンが発売されます。"},
    {"kanji": "消費税", "word": "しょうひぜい", "romaji": "shouhizei", "meaning": "consumption tax", "reading": "しょうひぜい", "sentence": "日本の消費税は現在十パーセントです。"},
    {"kanji": "税金", "word": "ぜいきん", "romaji": "zeikin", "meaning": "a tax", "reading": "ぜいきん", "sentence": "毎年期限までに税金を納めています。"},
    {"kanji": "込む", "word": "こむ", "romaji": "komu", "meaning": "be crowded", "reading": "こむ", "sentence": "朝の通勤電車はとても込みます。"},
    {"kanji": "振り込む", "word": "ふりこむ", "romaji": "furikomu", "meaning": "transfer money to another account", "reading": "ふりこむ", "sentence": "銀行から家賃を振り込みました。"},
    {"kanji": "税込", "word": "ぜいこみ", "romaji": "zeikomi", "meaning": "tax included", "reading": "ぜいこみ", "sentence": "こちらの商品は税込千円です。"},
    {"kanji": "価格", "word": "かかく", "romaji": "kakaku", "meaning": "a price", "reading": "かかく", "sentence": "最近、野菜の価格が上がっています。"},
    {"kanji": "定価", "word": "ていか", "romaji": "teika", "meaning": "a fixed price", "reading": "ていか", "sentence": "この本は定価の半額で買えました。"},
    {"kanji": "合格", "word": "ごうかく", "romaji": "goukaku", "meaning": "pass an exam", "reading": "ごうかく", "sentence": "努力のおかげで試験に合格しました。"},
    {"kanji": "格安", "word": "かくやす", "romaji": "kakuyasu", "meaning": "bargain", "reading": "かくやす", "sentence": "格安の航空券を予約して旅行に行きました。"}
  ],
  "4W4D": [
    {"kanji": "申告", "word": "しんこく", "romaji": "shinkoku", "meaning": "a declaration", "reading": "しんこく", "sentence": "空港の税関で持ち物を申告しました。"},
    {"kanji": "申請", "word": "しんせい", "romaji": "shinsei", "meaning": "application", "reading": "しんせい", "sentence": "市役所でパスポートの申請をしました。"},
    {"kanji": "申し込む", "word": "もうしこむ", "romaji": "moushikomu", "meaning": "apply, propose", "reading": "もうしこむ", "sentence": "インターネットで料理教室に申し込みました。"},
    {"kanji": "申込書", "word": "もうしこみしょ", "romaji": "moushikomisho", "meaning": "an application form", "reading": "もうしこみしょ", "sentence": "申込書に名前と住所を書いて提出してください。"},
    {"kanji": "申す", "word": "もうす", "romaji": "mousu", "meaning": "say (謙譲語Ⅱ)", "reading": "もうす", "sentence": "はじめまして、田中と申します。"},
    {"kanji": "申し上げる", "word": "もうしあげる", "romaji": "moushiageru", "meaning": "say (謙譲語)", "reading": "もうしあげる", "sentence": "心よりお礼申し上げます。"},
    {"kanji": "記入(する)", "word": "きにゅう", "romaji": "kinyuu", "meaning": "fill in", "reading": "きにゅう", "sentence": "こちらの用紙に必要事項を記入してください。"},
    {"kanji": "日記", "word": "にっき", "romaji": "nikki", "meaning": "a diary", "reading": "にっき", "sentence": "毎晩寝る前に日本語で日記を書いています。"},
    {"kanji": "記号", "word": "きごう", "romaji": "kigou", "meaning": "a sign, a symbol", "reading": "きごう", "sentence": "地図の記号の意味を覚えました。"},
    {"kanji": "記事", "word": "きじ", "romaji": "kiji", "meaning": "an article", "reading": "きじ", "sentence": "今朝の新聞で面白い記事を読みました。"},
    {"kanji": "例", "word": "れい", "romaji": "rei", "meaning": "an example", "reading": "れい", "sentence": "分かりやすい例を挙げて説明してください。"},
    {"kanji": "例えば", "word": "たとえば", "romaji": "tatoeba", "meaning": "for example", "reading": "たとえば", "sentence": "果物、例えばりんごやみかんが好きです。"},
    {"kanji": "年齢", "word": "ねんれい", "romaji": "nenrei", "meaning": "age", "reading": "ねんれい", "sentence": "このイベントは年齢に関係なく参加できます。"},
    {"kanji": "高齢", "word": "こうれい", "romaji": "kourei", "meaning": "old age", "reading": "こうれい", "sentence": "祖父は高齢ですが、とても元気です。"},
    {"kanji": "～歳", "word": "～さい", "romaji": "~sai", "meaning": "~ years old", "reading": "～さい", "sentence": "弟は今年で十五歳になります。"},
    {"kanji": "二十歳", "word": "はたち", "romaji": "hatachi", "meaning": "20 years old", "reading": "はたち", "sentence": "日本では二十歳からお酒が飲めます。"},
    {"kanji": "三十歳", "word": "さんじ(ゅ)っさい", "romaji": "sanji(u)ssai", "meaning": "30 years old", "reading": "さんじ(ゅ)っさい", "sentence": "姉は来年三十歳になります。"},
    {"kanji": "性別", "word": "せいべつ", "romaji": "seibetsu", "meaning": "sex, gender", "reading": "せいべつ", "sentence": "アンケートに性別と年齢を記入しました。"},
    {"kanji": "性格", "word": "せいかく", "romaji": "seikaku", "meaning": "personality", "reading": "せいかく", "sentence": "彼はとても明るい性格です。"},
    {"kanji": "女性", "word": "じょせい", "romaji": "josei", "meaning": "female", "reading": "じょせい", "sentence": "このカフェは若い女性に人気があります。"},
    {"kanji": "男性", "word": "だんせい", "romaji": "dansei", "meaning": "male", "reading": "だんせい", "sentence": "受付に親切な男性のスタッフがいました。"},
    {"kanji": "連休", "word": "れんきゅう", "romaji": "renkyuu", "meaning": "consecutive holidays", "reading": "れんきゅう", "sentence": "次の連休に家族で温泉へ行く予定です。"},
    {"kanji": "連れて行く", "word": "つれていく", "romaji": "tsureteiku", "meaning": "take someone to ...", "reading": "つれていく", "sentence": "週末に子どもを動物園へ連れて行きます。"},
    {"kanji": "連れて来る", "word": "つれてくる", "romaji": "tsuretekuru", "meaning": "bring someone to ...", "reading": "つれてくる", "sentence": "パーティーに友達を連れて来てもいいですか。"},
    {"kanji": "連絡", "word": "れんらく", "romaji": "renraku", "meaning": "contact, connection", "reading": "れんらく", "sentence": "駅に着いたら電話で連絡してください。"}
  ],
  "4W5D": [
    {"kanji": "届ける", "word": "とどける", "romaji": "todokeru", "meaning": "deliver", "reading": "とどける", "sentence": "拾った財布を交番に届けました。"},
    {"kanji": "届く", "word": "とどく", "romaji": "todoku", "meaning": "arrive", "reading": "とどく", "sentence": "ネットで買った本が今日届きました。"},
    {"kanji": "自宅", "word": "じたく", "romaji": "jitaku", "meaning": "one's house/home", "reading": "じたく", "sentence": "今日は自宅でリモートワークをしています。"},
    {"kanji": "お宅", "word": "おたく", "romaji": "otaku", "meaning": "house/home (丁寧語)", "reading": "おたく", "sentence": "先生のお宅は駅の近くですか。"},
    {"kanji": "宅配", "word": "たくはい", "romaji": "takuhai", "meaning": "home delivery", "reading": "たくはい", "sentence": "雨の日なので宅配のピザを頼みました。"},
    {"kanji": "配達", "word": "はいたつ", "romaji": "haitatsu", "meaning": "delivery", "reading": "はいたつ", "sentence": "荷物の配達は午後に指定しました。"},
    {"kanji": "配送料", "word": "はいそうりょう", "romaji": "haisouryou", "meaning": "a delivery charge", "reading": "はいそうりょう", "sentence": "五千円以上買うと配送料が無料になります。"},
    {"kanji": "心配", "word": "しんぱい", "romaji": "shinpai", "meaning": "anxiety, worry", "reading": "しんぱい", "sentence": "明日の試験のことが少し心配です。"},
    {"kanji": "配る", "word": "くばる", "romaji": "kubaru", "meaning": "distribute", "reading": "くばる", "sentence": "会議の前に資料を全員に配りました。"},
    {"kanji": "希望", "word": "きぼう", "romaji": "kibou", "meaning": "hope", "reading": "きぼう", "sentence": "将来の希望に向かって毎日勉強しています。"},
    {"kanji": "失望", "word": "しつぼう", "romaji": "shitsubou", "meaning": "disappointment, loss of hope", "reading": "しつぼう", "sentence": "期待していた映画がつまらなくて失望しました。"},
    {"kanji": "望む", "word": "のぞむ", "romaji": "nozomu", "meaning": "want, hope for", "reading": "のぞむ", "sentence": "世界中の人々が平和を望んでいます。"},
    {"kanji": "入荷", "word": "にゅうか", "romaji": "nyuuka", "meaning": "receipt of goods", "reading": "にゅうか", "sentence": "人気の商品が来週入荷する予定です。"},
    {"kanji": "出荷", "word": "しゅっか", "romaji": "shukka", "meaning": "shipment", "reading": "しゅっか", "sentence": "新鮮な野菜を毎朝市場へ出荷しています。"},
    {"kanji": "荷物", "word": "にもつ", "romaji": "nimotsu", "meaning": "luggage", "reading": "にもつ", "sentence": "この荷物はとても重いので運ぶのを手伝ってください。"},
    {"kanji": "手荷物", "word": "てにもつ", "romaji": "tenimotsu", "meaning": "hand luggage", "reading": "てにもつ", "sentence": "飛行機に乗る前に手荷物検査を受けました。"},
    {"kanji": "交換", "word": "こうかん", "romaji": "koukan", "meaning": "an exchange", "reading": "こうかん", "sentence": "サイズが合わなかったので商品を交換しました。"},
    {"kanji": "代金引換", "word": "だいきんひきかえ", "romaji": "daikinhikikae", "meaning": "cash on delivery", "reading": "だいきんひきかえ", "sentence": "支払い方法は代金引換を選びました。"},
    {"kanji": "代引き", "word": "だいびき", "romaji": "daibiki", "meaning": "cash on delivery", "reading": "だいびき", "sentence": "代引きで荷物が届くので現金を用意しました。"},
    {"kanji": "乗り換え", "word": "のりかえ", "romaji": "norikae", "meaning": "changing trains/buses", "reading": "のりかえ", "sentence": "新宿駅は乗り換えが少し複雑です。"},
    {"kanji": "金額", "word": "きんがく", "romaji": "kingaku", "meaning": "an amount of money", "reading": "きんがく", "sentence": "レシートで合計の金額を確かめました。"},
    {"kanji": "半額", "word": "はんがく", "romaji": "hangaku", "meaning": "half price", "reading": "はんがく", "sentence": "夕方になるとお弁当が半額になります。"}
  ],
  "4W6D": [
    {"kanji": "不在", "word": "ふざい", "romaji": "fuzai", "meaning": "absence", "reading": "ふざい", "sentence": "部長は今、出張中で不在です。"},
    {"kanji": "現在", "word": "げんざい", "romaji": "genzai", "meaning": "present (time)", "reading": "げんざい", "sentence": "現在、東京に住んでいます。"},
    {"kanji": "取る", "word": "とる", "romaji": "toru", "meaning": "take", "reading": "とる", "sentence": "テーブルの上の塩を取ってください。"},
    {"kanji": "受け取る", "word": "うけとる", "romaji": "uketoru", "meaning": "receive, take", "reading": "うけとる", "sentence": "郵便局で大切な荷物を受け取りました。"},
    {"kanji": "受取人", "word": "うけとりにん", "romaji": "uketorinin", "meaning": "a recipient", "reading": "うけとりにん", "sentence": "伝票に受取人の名前と電話番号を書きます。"},
    {"kanji": "預金", "word": "よきん", "romaji": "yokin", "meaning": "a money deposit", "reading": "よきん", "sentence": "毎月給料の一部を銀行に預金しています。"},
    {"kanji": "預ける", "word": "あずける", "romaji": "azukeru", "meaning": "entrust", "reading": "あずける", "sentence": "ホテルのフロントにスーツケースを預けました。"},
    {"kanji": "衣類", "word": "いるい", "romaji": "irui", "meaning": "clothing, garments", "reading": "いるい", "sentence": "季節が変わったので冬用の衣類をしまいました。"},
    {"kanji": "衣服", "word": "いふく", "romaji": "ifuku", "meaning": "clothes, dress", "reading": "いふく", "sentence": "汚れた衣服をすぐに洗濯しました。"},
    {"kanji": "参加", "word": "さんか", "romaji": "sanka", "meaning": "participation", "reading": "さんか", "sentence": "地域のボランティア活動に参加しました。"},
    {"kanji": "参考書", "word": "さんこうしょ", "romaji": "sankousho", "meaning": "a reference book", "reading": "さんこうしょ", "sentence": "書店で日本語能力試験の参考書を買いました。"},
    {"kanji": "参る", "word": "まいる", "romaji": "mairu", "meaning": "go/come (謙譲語Ⅱ)", "reading": "まいる", "sentence": "明日の十時に伺いに参ります。"},
    {"kanji": "上達", "word": "じょうたつ", "romaji": "joutatsu", "meaning": "progress, improvement", "reading": "じょうたつ", "sentence": "毎日練習して日本語の会話が上達しました。"},
    {"kanji": "速達", "word": "そくたつ", "romaji": "sokutatsu", "meaning": "an express delivery", "reading": "そくたつ", "sentence": "急ぎの書類なので速達で送りました。"},
    {"kanji": "友達", "word": "ともだち", "romaji": "tomodachi", "meaning": "a friend", "reading": "ともだち", "sentence": "週末に友達と映画を見に行きます。"},
    {"kanji": "通勤", "word": "つうきん", "romaji": "tsuukin", "meaning": "commuting to work", "reading": "つうきん", "sentence": "家から会社まで通勤に一時間かかります。"},
    {"kanji": "勤める", "word": "つとめる", "romaji": "tsutomeru", "meaning": "work, be employed", "reading": "つとめる", "sentence": "兄は自動車会社に勤めています。"},
    {"kanji": "携帯", "word": "けいたい", "romaji": "keitai", "meaning": "a mobile phone, carry", "reading": "けいたい", "sentence": "電車の中では携帯をマナーモードにします。"},
    {"kanji": "時間帯", "word": "じかんたい", "romaji": "jikantai", "meaning": "a time zone, a time slot", "reading": "じかんたい", "sentence": "ご都合の良い時間帯を教えてください。"},
    {"kanji": "帯", "word": "おび", "romaji": "obi", "meaning": "a belt/sash", "reading": "おび", "sentence": "母に着物の帯を結んでもらいました。"}
  ],
  "4W7D": [
    {"kanji": "細い", "word": "ほそい", "romaji": "hosoi", "meaning": "fine, thin", "reading": "ほそい", "sentence": "この細い道を進むと駅に着きます。"},
    {"kanji": "細かい", "word": "こまかい", "romaji": "komakai", "meaning": "fine, small", "reading": "こまかい", "sentence": "細かいお金がないので一万円札で払いました。"},
    {"kanji": "戸", "word": "と", "romaji": "to", "meaning": "a door", "reading": "と", "sentence": "寒いので部屋の戸を閉めてください。"},
    {"kanji": "雨戸", "word": "あまど", "romaji": "amado", "meaning": "a sliding storm door", "reading": "あまど", "sentence": "台風が来る前に雨戸を閉めました。"},
    {"kanji": "戸だな", "word": "とだな", "romaji": "todana", "meaning": "a closet, a cupboard", "reading": "とだな", "sentence": "食器は台所の戸だなにしまってあります。"},
    {"kanji": "～湖", "word": "～こ", "romaji": "~ko", "meaning": "Lake ~", "reading": "～こ", "sentence": "琵琶湖は日本で一番大きい湖です。"},
    {"kanji": "湖", "word": "みずうみ", "romaji": "mizuumi", "meaning": "a lake", "reading": "みずうみ", "sentence": "山のふもとに美しい湖があります。"},
    {"kanji": "風船", "word": "ふうせん", "romaji": "fuusen", "meaning": "a balloon", "reading": "ふうせん", "sentence": "子どもたちが色とりどりの風船を持っています。"},
    {"kanji": "船長", "word": "せんちょう", "romaji": "senchou", "meaning": "a captain", "reading": "せんちょう", "sentence": "船長が乗客に安全について説明しました。"},
    {"kanji": "船", "word": "ふね", "romaji": "fune", "meaning": "a boat", "reading": "ふね", "sentence": "港から島まで船で三十分かかります。"},
    {"kanji": "船便", "word": "ふなびん", "romaji": "funabin", "meaning": "surface, sea mail", "reading": "ふなびん", "sentence": "重い荷物なので安い船便で送りました。"},
    {"kanji": "角度", "word": "かくど", "romaji": "kakudo", "meaning": "an angle", "reading": "かくど", "sentence": "椅子の背もたれの角度を調整しました。"},
    {"kanji": "三角形", "word": "さんかくけい/さんかっけい", "romaji": "sankakukei/sankakkei", "meaning": "a triangle", "reading": "さんかくけい/さんかっけい", "sentence": "紙を折ってきれいな三角形を作りました。"},
    {"kanji": "四角い", "word": "しかくい", "romaji": "shikakui", "meaning": "square, four-cornered", "reading": "しかくい", "sentence": "四角いテーブルの周りにみんな座りました。"},
    {"kanji": "夫妻", "word": "ふさい", "romaji": "fusai", "meaning": "husband & wife", "reading": "ふさい", "sentence": "パーティーに佐藤夫妻をご招待しました。"},
    {"kanji": "夫婦", "word": "ふうふ", "romaji": "fuufu", "meaning": "a married couple", "reading": "ふうふ", "sentence": "あの夫婦はいつも仲良く散歩しています。"},
    {"kanji": "夫", "word": "おっと", "romaji": "otto", "meaning": "a husband", "reading": "おっと", "sentence": "夫は料理が得意でよく夕食を作ってくれます。"},
    {"kanji": "苦しい", "word": "くるしい", "romaji": "kurushii", "meaning": "painful, trying", "reading": "くるしい", "sentence": "急に走ったので息が苦しくなりました。"},
    {"kanji": "苦い", "word": "にがい", "romaji": "nigai", "meaning": "bitter", "reading": "にがい", "sentence": "この薬はとても苦いです。"},
    {"kanji": "苦手(な)", "word": "にがて(な)", "romaji": "nigate(na)", "meaning": "a weak point, be bad at...", "reading": "にがて(な)", "sentence": "私は辛い食べ物が少し苦手です。"}
  ],
  "5W1D": [
    {"kanji": "お礼", "word": "おれい", "romaji": "orei", "meaning": "thanks", "reading": "おれい", "sentence": "手伝ってくれた友達にお礼を言いました。"},
    {"kanji": "伺う", "word": "うかがう", "romaji": "ukagau", "meaning": "visit, ask (謙譲語)", "reading": "うかがう", "sentence": "明日、先生の事務所に伺います。"},
    {"kanji": "遅刻", "word": "ちこく", "romaji": "chikoku", "meaning": "be late for", "reading": "ちこく", "sentence": "寝坊して学校に遅刻しました。"},
    {"kanji": "遅い", "word": "おそい", "romaji": "osoi", "meaning": "slow", "reading": "おそい", "sentence": "このパソコンは動きが遅いです。"},
    {"kanji": "遅れる", "word": "おくれる", "romaji": "okureru", "meaning": "late", "reading": "おくれる", "sentence": "雪の影響で電車が遅れています。"},
    {"kanji": "失礼（な）", "word": "しつれい（な）", "romaji": "shitsurei (na)", "meaning": "impolite", "reading": "しつれい（な）", "sentence": "人の名前を忘れるのは失礼です。"},
    {"kanji": "失礼する", "word": "しつれいする", "romaji": "shitsurei suru", "meaning": "excuse me", "reading": "しつれいする", "sentence": "用事があるので、そろそろ失礼します。"},
    {"kanji": "失敗", "word": "しっぱい", "romaji": "shippai", "meaning": "failure, mistake", "reading": "しっぱい", "sentence": "ケーキ作りに失敗してしまいました。"},
    {"kanji": "汗", "word": "あせ", "romaji": "ase", "meaning": "sweat", "reading": "あせ", "sentence": "タオルで顔の汗を拭きました。"},
    {"kanji": "汗をかく", "word": "あせをかく", "romaji": "ase o kaku", "meaning": "sweat", "reading": "あせをかく", "sentence": "たくさん走ったので、ひどく汗をかきました。"},
    {"kanji": "残念（な）", "word": "ざんねん（な）", "romaji": "zannen (na)", "meaning": "disappointing, regrettable", "reading": "ざんねん（な）", "sentence": "雨で試合が中止になって残念です。"},
    {"kanji": "記念", "word": "きねん", "romaji": "kinen", "meaning": "commemoration", "reading": "きねん", "sentence": "卒業の記念にみんなで写真を撮りました。"},
    {"kanji": "涙", "word": "なみだ", "romaji": "namida", "meaning": "tears", "reading": "なみだ", "sentence": "感動して涙が出ました。"},
    {"kanji": "涙を流す", "word": "なみだをながす", "romaji": "namida o nagasu", "meaning": "weep", "reading": "なみだをながす", "sentence": "悲しい映画を見て涙を流しました。"},
    {"kanji": "笑う", "word": "わらう", "romaji": "warau", "meaning": "laugh, smile", "reading": "わらう", "sentence": "面白い冗談を聞いてみんなで笑いました。"},
    {"kanji": "笑い", "word": "わらい", "romaji": "warai", "meaning": "laughter", "reading": "わらい", "sentence": "部屋の中から楽しい笑いが聞こえます。"},
    {"kanji": "笑顔", "word": "えがお", "romaji": "egao", "meaning": "smile, smiling face", "reading": "えがお", "sentence": "彼女はいつも明るい笑顔で挨拶します。"}
  ],
  "5W2D": [
    {"kanji": "調子", "word": "ちょうし", "romaji": "choushi", "meaning": "a tone/way/manner/condition", "reading": "ちょうし", "sentence": "最近、体の調子があまりよくありません。"},
    {"kanji": "強調", "word": "きょうちょう", "romaji": "kyouchou", "meaning": "emphasis, stress", "reading": "きょうちょう", "sentence": "先生は安全の大切さを強調しました。"},
    {"kanji": "調べる", "word": "しらべる", "romaji": "shiraberu", "meaning": "look up, investigate", "reading": "しらべる", "sentence": "わからない言葉を辞書で調べます。"},
    {"kanji": "調査", "word": "ちょうさ", "romaji": "chousa", "meaning": "an investigation, inquiry", "reading": "ちょうさ", "sentence": "警察が事故の原因を調査しています。"},
    {"kanji": "移動", "word": "いどう", "romaji": "idou", "meaning": "movement, transfer", "reading": "いどう", "sentence": "次の会議室へ移動しましょう。"},
    {"kanji": "（～が）移る", "word": "うつる", "romaji": "utsuru", "meaning": "move, shift", "reading": "うつる", "sentence": "来月、新しいオフィスに移ります。"},
    {"kanji": "（～を）移す", "word": "うつす", "romaji": "utsusu", "meaning": "move, shift", "reading": "うつす", "sentence": "この荷物を隣の部屋に移してください。"},
    {"kanji": "困難（な）", "word": "こんなんな", "romaji": "konnan na", "meaning": "difficult", "reading": "こんなんな", "sentence": "一人でその問題を解決するのは困難です。"},
    {"kanji": "難問", "word": "なんもん", "romaji": "nanmon", "meaning": "a difficult problem", "reading": "なんもん", "sentence": "テストの最後の難問が解けませんでした。"},
    {"kanji": "難しい", "word": "むずかしい", "romaji": "muzukashii", "meaning": "difficult, troublesome", "reading": "むずかしい", "sentence": "日本語の敬語はとても難しいです。"},
    {"kanji": "簡単（な）", "word": "かんたん（な）", "romaji": "kantan (na)", "meaning": "easy", "reading": "かんたん（な）", "sentence": "この料理は誰でも簡単に作れます。"},
    {"kanji": "単語", "word": "たんご", "romaji": "tango", "meaning": "a word, vocabulary", "reading": "たんご", "sentence": "毎日二十個ずつ新しい単語を覚えています。"},
    {"kanji": "単位", "word": "たんい", "romaji": "tan'i", "meaning": "a unit/credit", "reading": "たんい", "sentence": "卒業に必要な単位をすべて取りました。"},
    {"kanji": "感じる", "word": "かんじる", "romaji": "kanjiru", "meaning": "feel", "reading": "かんじる", "sentence": "風が涼しくなり、秋の訪れを感じます。"},
    {"kanji": "感動（する）", "word": "かんどう", "romaji": "kandou", "meaning": "be impressed, be moved", "reading": "かんどう", "sentence": "素晴らしい演奏を聴いて感動しました。"},
    {"kanji": "感想", "word": "かんそう", "romaji": "kansou", "meaning": "impressions, thoughts", "reading": "かんそう", "sentence": "映画を見た感想を教えてください。"},
    {"kanji": "予想（する）", "word": "よそう", "romaji": "yosou", "meaning": "expect, estimate", "reading": "よそう", "sentence": "結果は予想していた通りでした。"}
  ],
  "5W3D": [
    {"kanji": "練習", "word": "れんしゅう", "romaji": "renshuu", "meaning": "practice, training", "reading": "れんしゅう", "sentence": "毎日ピアノの練習をしています。"},
    {"kanji": "最近", "word": "さいきん", "romaji": "saikin", "meaning": "recently", "reading": "さいきん", "sentence": "最近、とても忙しくなりました。"},
    {"kanji": "最初", "word": "さいしょ", "romaji": "saisho", "meaning": "the first/beginning", "reading": "さいしょ", "sentence": "最初は緊張しましたが、すぐ慣れました。"},
    {"kanji": "最後", "word": "さいご", "romaji": "saigo", "meaning": "the last/end", "reading": "さいご", "sentence": "最後まであきらめずに頑張ります。"},
    {"kanji": "最も", "word": "もっとも", "romaji": "mottomo", "meaning": "most", "reading": "もっとも", "sentence": "富士山は日本で最も高い山です。"},
    {"kanji": "適当（な）", "word": "てきとう（な）", "romaji": "tekitou (na)", "meaning": "appropriate, reasonable", "reading": "てきとう（な）", "sentence": "この目的に適当な場所を探しています。"},
    {"kanji": "快適（な）", "word": "かいてき（な）", "romaji": "kaiteki (na)", "meaning": "comfortable", "reading": "かいてき（な）", "sentence": "新しいホテルはとても快適でした。"},
    {"kanji": "選挙", "word": "せんきょ", "romaji": "senkyo", "meaning": "an election", "reading": "せんきょ", "sentence": "今度の日曜日に市長の選挙があります。"}
  ],
  "5W4D": [
    {"kanji": "選手", "word": "せんしゅ", "romaji": "senshu", "meaning": "a player, an athlete", "reading": "せんしゅ", "sentence": "彼は有名なサッカー選手です。"},
    {"kanji": "選ぶ", "word": "えらぶ", "romaji": "erabu", "meaning": "choose", "reading": "えらぶ", "sentence": "好きな色を一つ選んでください。"},
    {"kanji": "違う", "word": "ちがう", "romaji": "chigau", "meaning": "different, wrong", "reading": "ちがう", "sentence": "昨日と今日では天気が全然違います。"},
    {"kanji": "間違う", "word": "まちがう", "romaji": "machigau", "meaning": "make a mistake", "reading": "まちがう", "sentence": "計算を間違ってしまいました。"},
    {"kanji": "間違える", "word": "まちがえる", "romaji": "machigaeru", "meaning": "make a mistake", "reading": "まちがえる", "sentence": "乗る電車を間違えてしまいました。"},
    {"kanji": "間違い", "word": "まちがい", "romaji": "machigai", "meaning": "a mistake", "reading": "まちがい", "sentence": "書類に間違いがないか確認します。"},
    {"kanji": "直線", "word": "ちょくせん", "romaji": "chokusen", "meaning": "a straight line", "reading": "ちょくせん", "sentence": "定規を使って直線を引きました。"},
    {"kanji": "直接", "word": "ちょくせつ", "romaji": "chokusetsu", "meaning": "direct(ly)", "reading": "ちょくせつ", "sentence": "大事な話なので、本人に直接伝えます。"},
    {"kanji": "間接", "word": "かんせつ", "romaji": "kansetsu", "meaning": "indirect(ly)", "reading": "かんせつ", "sentence": "その話は友人から間接的に聞きました。"},
    {"kanji": "直る", "word": "なおる", "romaji": "naoru", "meaning": "be repaired", "reading": "なおる", "sentence": "壊れていた時計がやっと直りました。"},
    {"kanji": "直す", "word": "なおす", "romaji": "naosu", "meaning": "fix", "reading": "なおす", "sentence": "父が自転車のブレーキを直してくれました。"},
    {"kanji": "復習", "word": "ふくしゅう", "romaji": "fukushuu", "meaning": "a review, a revision", "reading": "ふくしゅう", "sentence": "家に帰ったら今日の授業を復習します。"},
    {"kanji": "往復", "word": "おうふく", "romaji": "oufuku", "meaning": "a round trip", "reading": "おうふく", "sentence": "新幹線の往復切符を買いました。"},
    {"kanji": "回復", "word": "かいふく", "romaji": "kaifuku", "meaning": "recovery, recuperation", "reading": "かいふく", "sentence": "ゆっくり休んだおかげで体力が回復しました。"},
    {"kanji": "辞書", "word": "じしょ", "romaji": "jisho", "meaning": "a dictionary", "reading": "じしょ", "sentence": "新しい電子辞書を買いました。"},
    {"kanji": "辞める", "word": "やめる", "romaji": "yameru", "meaning": "resign, retire", "reading": "やめる", "sentence": "先月、長年勤めた会社を辞めました。"},
    {"kanji": "宿題", "word": "しゅくだい", "romaji": "shukudai", "meaning": "a homework", "reading": "しゅくだい", "sentence": "夕食の前に宿題を終わらせます。"},
    {"kanji": "下宿", "word": "げしゅく", "romaji": "geshuku", "meaning": "lodgings", "reading": "げしゅく", "sentence": "大学の近くで下宿しています。"},
    {"kanji": "宿", "word": "やど", "romaji": "yado", "meaning": "an inn, a hotel", "reading": "やど", "sentence": "温泉街の静かな宿に泊まりました。"}
  ],
  "5W5D": [
    {"kanji": "昨日", "word": "さくじつ", "romaji": "sakujitsu", "meaning": "yesterday", "reading": "さくじつ", "sentence": "昨日はお忙しい中ありがとうございました。"},
    {"kanji": "昨日", "word": "きのう", "romaji": "kinou", "meaning": "yesterday", "reading": "きのう", "sentence": "昨日、友達と映画を見に行きました。"},
    {"kanji": "昨夜", "word": "さくや", "romaji": "sakuya", "meaning": "last night", "reading": "さくや", "sentence": "昨夜は強い雨が降っていました。"},
    {"kanji": "昨年", "word": "さくねん", "romaji": "sakunen", "meaning": "last year", "reading": "さくねん", "sentence": "昨年の秋に京都へ旅行しました。"},
    {"kanji": "～君", "word": "～くん", "romaji": "~kun", "meaning": "(Name given primarily to male names)", "reading": "～くん", "sentence": "田中君はクラスで一番足が速いです。"},
    {"kanji": "君", "word": "きみ", "romaji": "kimi", "meaning": "you", "reading": "きみ", "sentence": "君の意見もぜひ聞かせてほしい。"},
    {"kanji": "結構（な）", "word": "けっこう（な）", "romaji": "kekkou (na)", "meaning": "nice, quite", "reading": "けっこう（な）", "sentence": "このレストランの料理は結構おいしいです。"},
    {"kanji": "いいえ、結構です", "word": "いいえ、けっこうです", "romaji": "iie, kekkou desu", "meaning": "No, thank you.", "reading": "いいえ、けっこうです", "sentence": "「コーヒーはいかがですか。」「いいえ、結構です。」"},
    {"kanji": "結局", "word": "けっきょく", "romaji": "kekkyoku", "meaning": "after all", "reading": "けっきょく", "sentence": "いろいろ迷いましたが、結局買いませんでした。"},
    {"kanji": "結ぶ", "word": "むすぶ", "romaji": "musubu", "meaning": "tie, connect", "reading": "むすぶ", "sentence": "靴ひもをしっかり結びました。"},
    {"kanji": "結婚", "word": "けっこん", "romaji": "kekkon", "meaning": "a marriage", "reading": "けっこん", "sentence": "姉は来年の春に結婚します。"},
    {"kanji": "新婚旅行", "word": "しんこんりょこう", "romaji": "shinkon ryokou", "meaning": "a honeymoon", "reading": "しんこんりょこう", "sentence": "二人は新婚旅行でハワイへ行きました。"},
    {"kanji": "婚約", "word": "こんやく", "romaji": "kon'yaku", "meaning": "an engagement", "reading": "こんやく", "sentence": "親友が先月婚約したと報告してくれました。"},
    {"kanji": "祝日", "word": "しゅくじつ", "romaji": "shukujitsu", "meaning": "a national holiday", "reading": "しゅくじつ", "sentence": "来週の月曜日は祝日なので休みです。"},
    {"kanji": "祝う", "word": "いわう", "romaji": "iwau", "meaning": "celebrate", "reading": "いわう", "sentence": "家族みんなで母の誕生日を祝いました。"},
    {"kanji": "お祝い", "word": "おいわい", "romaji": "oiwai", "meaning": "celebration", "reading": "おいわい", "sentence": "合格のお祝いにごちそうを食べました。"},
    {"kanji": "曲", "word": "きょく", "romaji": "kyoku", "meaning": "a piece of music", "reading": "きょく", "sentence": "この曲はとても懐かしいメロディーです。"},
    {"kanji": "曲線", "word": "きょくせん", "romaji": "kyokusen", "meaning": "a curved line", "reading": "きょくせん", "sentence": "この建物は美しい曲線が特徴です。"},
    {"kanji": "（～が）曲がる", "word": "まがる", "romaji": "magaru", "meaning": "bend, curve, turn", "reading": "まがる", "sentence": "次の角を右に曲がってください。"},
    {"kanji": "（～を）曲げる", "word": "まげる", "romaji": "mageru", "meaning": "bend", "reading": "まげる", "sentence": "ひざを軽く曲げてストレッチをします。"},
    {"kanji": "奥さん", "word": "おくさん", "romaji": "okusan", "meaning": "another person's wife", "reading": "おくさん", "sentence": "佐藤さんの奥さんはとても優しい方です。"},
    {"kanji": "奥", "word": "おく", "romaji": "oku", "meaning": "the inner part, behind", "reading": "おく", "sentence": "店の奥に静かな席があります。"},
    {"kanji": "寝る", "word": "ねる", "romaji": "neru", "meaning": "sleep", "reading": "ねる", "sentence": "疲れたので、今夜は早く寝ます。"},
    {"kanji": "寝坊", "word": "ねぼう", "romaji": "nebou", "meaning": "oversleep, a late riser", "reading": "ねぼう", "sentence": "目覚まし時計が鳴らずに寝坊しました。"},
    {"kanji": "昼寝", "word": "ひるね", "romaji": "hirune", "meaning": "a nap", "reading": "ひるね", "sentence": "休日の午後は少し昼寝をするのが好きです。"},
    {"kanji": "頭痛", "word": "ずつう", "romaji": "zutsuu", "meaning": "a headache", "reading": "ずつう", "sentence": "朝からひどい頭痛がして薬を飲みました。"},
    {"kanji": "腹痛", "word": "ふくつう", "romaji": "fukutsuu", "meaning": "a stomachache", "reading": "ふくつう", "sentence": "冷たいものを飲みすぎて腹痛になりました。"},
    {"kanji": "痛い", "word": "いたい", "romaji": "itai", "meaning": "painful, sore", "reading": "いたい", "sentence": "たくさん歩いたので足が痛いです。"},
    {"kanji": "熱", "word": "ねつ", "romaji": "netsu", "meaning": "fever, heat", "reading": "ねつ", "sentence": "風邪を引いて高い熱が出ました。"},
    {"kanji": "熱心（な）", "word": "ねっしん（な）", "romaji": "nesshin (na)", "meaning": "eager, devoted", "reading": "ねっしん（な）", "sentence": "彼はいつも熱心に日本語を勉強しています。"},
    {"kanji": "熱い", "word": "あつい", "romaji": "atsui", "meaning": "(something is) hot", "reading": "あつい", "sentence": "このお茶はとても熱いので気をつけてください。"},
    {"kanji": "虫", "word": "むし", "romaji": "mushi", "meaning": "an insect", "reading": "むし", "sentence": "夏になると公園でいろいろな虫を見かけます。"},
    {"kanji": "歯科", "word": "しか", "romaji": "shika", "meaning": "dentistry", "reading": "しか", "sentence": "駅の前に新しい歯科クリニックができました。"},
    {"kanji": "歯", "word": "は", "romaji": "ha", "meaning": "teeth", "reading": "は", "sentence": "毎食後、丁寧に歯を磨きます。"},
    {"kanji": "歯医者", "word": "はいしゃ", "romaji": "haisha", "meaning": "a dentist", "reading": "はいしゃ", "sentence": "半年に一度、歯医者で定期検診を受けています。"},
    {"kanji": "虫歯", "word": "むしば", "romaji": "mushiba", "meaning": "a decayed tooth", "reading": "むしば", "sentence": "甘いものを食べすぎて虫歯になりました。"},
    {"kanji": "政治", "word": "せいじ", "romaji": "seiji", "meaning": "politics", "reading": "せいじ", "sentence": "新聞で国内外の政治ニュースを読みます。"},
    {"kanji": "治療", "word": "ちりょう", "romaji": "chiryou", "meaning": "a treatment, cure", "reading": "ちりょう", "sentence": "病院でけがの治療を受けました。"},
    {"kanji": "治る", "word": "なおる", "romaji": "naoru", "meaning": "recover, be cured, heal", "reading": "なおる", "sentence": "薬を飲んだら風邪がすっかり治りました。"},
    {"kanji": "治す", "word": "なおす", "romaji": "naosu", "meaning": "cure, heal", "reading": "なおす", "sentence": "早く病気を治して学校に戻りたいです。"},
    {"kanji": "汚い", "word": "きたない", "romaji": "kitanai", "meaning": "dirty", "reading": "きたない", "sentence": "雨の中を歩いたので靴が汚くなりました。"},
    {"kanji": "汚れる", "word": "よごれる", "romaji": "yogoreru", "meaning": "become dirty", "reading": "よごれる", "sentence": "白いシャツにコーヒーがついて汚れました。"},
    {"kanji": "（～が）並ぶ", "word": "ならぶ", "romaji": "narabu", "meaning": "stand in a line", "reading": "ならぶ", "sentence": "人気のあるラーメン屋の前に長い列が並んでいます。"},
    {"kanji": "（～を）並べる", "word": "ならべる", "romaji": "naraberu", "meaning": "line up, set up", "reading": "ならべる", "sentence": "テーブルの上にお皿を並べました。"},
    {"kanji": "歯並び", "word": "はならび", "romaji": "hanarabi", "meaning": "the alignment of one's teeth", "reading": "はならび", "sentence": "彼女は歯並びがとてもきれいです。"},
    {"kanji": "他の", "word": "ほかの", "romaji": "hoka no", "meaning": "other", "reading": "ほかの", "sentence": "他の色も見せていただけますか。"},
    {"kanji": "その他", "word": "そのた", "romaji": "sonota", "meaning": "the others", "reading": "そのた", "sentence": "りんご、みかん、その他の果物を買いました。"},
    {"kanji": "その他", "word": "そのほか", "romaji": "sonohoka", "meaning": "besides", "reading": "そのほか", "sentence": "英語のほかに、その他にフランス語も話せます。"}
  ],
  "5W6D": [
    {"kanji": "身長", "word": "しんちょう", "romaji": "shinchou", "meaning": "(human's) height", "reading": "しんちょう", "sentence": "弟は一年で身長が五センチ伸びました。"},
    {"kanji": "独身（の）", "word": "どくしん（の）", "romaji": "dokushin (no)", "meaning": "single, unmarried", "reading": "どくしん（の）", "sentence": "兄はまだ独身で、一人暮らしをしています。"},
    {"kanji": "身分", "word": "みぶん", "romaji": "mibun", "meaning": "social status", "reading": "みぶん", "sentence": "受付で身分証明書を見せてください。"},
    {"kanji": "刺身", "word": "さしみ", "romaji": "sashimi", "meaning": "sliced raw fish", "reading": "さしみ", "sentence": "新鮮なマグロの刺身を食べました。"},
    {"kanji": "日本酒", "word": "にほんしゅ", "romaji": "nihonshu", "meaning": "sake", "reading": "にほんしゅ", "sentence": "父は魚料理に合う日本酒が好きです。"},
    {"kanji": "料理酒", "word": "りょうりしゅ", "romaji": "ryourishu", "meaning": "cooking sake", "reading": "りょうりしゅ", "sentence": "煮物を作るときに料理酒を少し入れます。"},
    {"kanji": "お酒", "word": "おさけ", "romaji": "osake", "meaning": "alcohol, liquor", "reading": "おさけ", "sentence": "二十歳になるまでお酒は飲めません。"},
    {"kanji": "酒屋", "word": "さかや", "romaji": "sakaya", "meaning": "a liquor store", "reading": "さかや", "sentence": "近所の酒屋でワインを買いました。"},
    {"kanji": "呼吸", "word": "こきゅう", "romaji": "kokyuu", "meaning": "breathing, respiration", "reading": "こきゅう", "sentence": "緊張したときは深く呼吸をすると落ち着きます。"},
    {"kanji": "吸う", "word": "すう", "romaji": "suu", "meaning": "breathe, suck, absorb", "reading": "すう", "sentence": "朝起きて窓を開け、新鮮な空気を吸いました。"},
    {"kanji": "食欲", "word": "しょくよく", "romaji": "shokuyoku", "meaning": "appetite", "reading": "しょくよく", "sentence": "夏バテであまり食欲がありません。"},
    {"kanji": "意欲", "word": "いよく", "romaji": "iyoku", "meaning": "a will, motivation", "reading": "いよく", "sentence": "新しい仕事に対して強い意欲を持っています。"},
    {"kanji": "欲しい", "word": "ほしい", "romaji": "hoshii", "meaning": "want", "reading": "ほしい", "sentence": "誕生日に新しいカメラが欲しいです。"},
    {"kanji": "睡眠", "word": "すいみん", "romaji": "suimin", "meaning": "a sleep", "reading": "すいみん", "sentence": "健康のために毎日十分な睡眠をとっています。"},
    {"kanji": "眠い", "word": "ねむい", "romaji": "nemui", "meaning": "sleepy", "reading": "ねむい", "sentence": "昼ごはんを食べた後、急に眠くなりました。"},
    {"kanji": "眠る", "word": "ねむる", "romaji": "nemuru", "meaning": "sleep", "reading": "ねむる", "sentence": "赤ちゃんがベッドでぐっすり眠っています。"},
    {"kanji": "疲れる", "word": "つかれる", "romaji": "tsukareru", "meaning": "get tired", "reading": "つかれる", "sentence": "一日中働いてとても疲れました。"},
    {"kanji": "息", "word": "いき", "romaji": "iki", "meaning": "a breath", "reading": "いき", "sentence": "寒い朝は吐く息が白くなります。"},
    {"kanji": "息切れ（する）", "word": "いきぎれ", "romaji": "ikigire", "meaning": "be short of breath", "reading": "いきぎれ", "sentence": "階段を急いで上ったら息切れしました。"},
    {"kanji": "息子", "word": "むすこ", "romaji": "musuko", "meaning": "a son", "reading": "むすこ", "sentence": "息子は今年小学校に入学しました。"},
    {"kanji": "呼ぶ", "word": "よぶ", "romaji": "yobu", "meaning": "call", "reading": "よぶ", "sentence": "後ろから誰かに名前を呼ばれました。"}
  ],
  "5W7D": [
    {"kanji": "厚い", "word": "あつい", "romaji": "atsui", "meaning": "thick", "reading": "あつい", "sentence": "寒いので厚いコートを着て出かけました。"},
    {"kanji": "泣く", "word": "なく", "romaji": "naku", "meaning": "cry, weep", "reading": "なく", "sentence": "転んでけがをした子どもが泣いています。"},
    {"kanji": "鳴く", "word": "なく", "romaji": "naku", "meaning": "bark, meow, moo etc (animal makes sounds)", "reading": "なく", "sentence": "朝早くから庭で小鳥が鳴いています。"},
    {"kanji": "鳴る", "word": "なる", "romaji": "naru", "meaning": "sound, ring", "reading": "なる", "sentence": "授業の始まりを知らせるチャイムが鳴りました。"},
    {"kanji": "初級", "word": "しょきゅう", "romaji": "shokyuu", "meaning": "beginning level", "reading": "しょきゅう", "sentence": "先月から日本語の初級クラスに通っています。"},
    {"kanji": "初め", "word": "はじめ", "romaji": "hajime", "meaning": "the beginning", "reading": "はじめ", "sentence": "年の初めに今年の目標を決めました。"},
    {"kanji": "初めて", "word": "はじめて", "romaji": "hajimete", "meaning": "for the first time", "reading": "はじめて", "sentence": "雪を見るのは今日が初めてです。"},
    {"kanji": "宿泊（する）", "word": "しゅくはく", "romaji": "shukuhaku", "meaning": "stay (at an inn)", "reading": "しゅくはく", "sentence": "出張で大阪のホテルに二泊宿泊しました。"},
    {"kanji": "（～が）泊まる", "word": "とまる", "romaji": "tomaru", "meaning": "stay", "reading": "とまる", "sentence": "今夜は友達の家に泊まる予定です。"},
    {"kanji": "（～を）泊まる", "word": "とめる", "romaji": "tomeru", "meaning": "give ~ lodging", "reading": "とめる", "sentence": "終電を逃した友人を家に泊めました。"},
    {"kanji": "紅葉", "word": "こうよう", "romaji": "kouyou", "meaning": "autumn leaves", "reading": "こうよう", "sentence": "秋になると山の紅葉がとても美しいです。"},
    {"kanji": "葉", "word": "は", "romaji": "ha", "meaning": "a leaf", "reading": "は", "sentence": "風に吹かれて木の葉が落ちました。"},
    {"kanji": "言葉", "word": "ことば", "romaji": "kotoba", "meaning": "word, language", "reading": "ことば", "sentence": "優しい言葉をかけてもらってうれしかったです。"}
  ],
  "6W1D": [
    {"kanji": "予報", "word": "よほう", "romaji": "yohou", "meaning": "a forecast", "reading": "よほう", "sentence": "明日の天気予報を見ましたか。"},
    {"kanji": "報告", "word": "ほうこく", "romaji": "houkoku", "meaning": "a report", "reading": "ほうこく", "sentence": "会議の結果を上司に報告しました。"},
    {"kanji": "晴れる", "word": "はれる", "romaji": "hareru", "meaning": "clear (sky)", "reading": "はれる", "sentence": "明日はきっと晴れるでしょう。"},
    {"kanji": "晴れ", "word": "はれ", "romaji": "hare", "meaning": "sunny weather", "reading": "はれ", "sentence": "今日の天気は晴れです。"},
    {"kanji": "雲", "word": "くも", "romaji": "kumo", "meaning": "clouds", "reading": "くも", "sentence": "空に白い雲が浮かんでいます。"},
    {"kanji": "吹く", "word": "ふく", "romaji": "fuku", "meaning": "blow", "reading": "ふく", "sentence": "朝から強い風が吹いています。"},
    {"kanji": "暖房", "word": "だんぼう", "romaji": "danbou", "meaning": "a heater", "reading": "だんぼう", "sentence": "寒いので暖房をつけましょう。"},
    {"kanji": "暖かい", "word": "あたたかい", "romaji": "atatakai", "meaning": "warm", "reading": "あたたかい", "sentence": "春になって暖かくなりました。"},
    {"kanji": "雪", "word": "ゆき", "romaji": "yuki", "meaning": "snow, a snowfall", "reading": "ゆき", "sentence": "昨夜から雪が降り続いています。"},
    {"kanji": "地震", "word": "じしん", "romaji": "jishin", "meaning": "an earthquake", "reading": "じしん", "sentence": "さっき小さな地震がありました。"},
    {"kanji": "震度", "word": "しんど", "romaji": "shindo", "meaning": "a seismic intensity", "reading": "しんど", "sentence": "この地域の震度は3でした。"},
    {"kanji": "電波", "word": "でんぱ", "romaji": "denpa", "meaning": "a radio wave", "reading": "でんぱ", "sentence": "山の中では携帯の電波が届きません。"},
    {"kanji": "波", "word": "なみ", "romaji": "nami", "meaning": "a wave", "reading": "なみ", "sentence": "今日は海の波が高いです。"},
    {"kanji": "津波", "word": "つなみ", "romaji": "tsunami", "meaning": "tsunami", "reading": "つなみ", "sentence": "大きな地震の後は津波に注意してください。"}
  ],
  "6W2D": [
    {"kanji": "要求", "word": "ようきゅう", "romaji": "youkyuu", "meaning": "a demand, request", "reading": "ようきゅう", "sentence": "労働組合が賃上げを要求しました。"},
    {"kanji": "求人", "word": "きゅうじん", "romaji": "kyuujin", "meaning": "the offer of a job", "reading": "きゅうじん", "sentence": "インターネットで求人情報を探しています。"},
    {"kanji": "請求書", "word": "せいきゅうしょ", "romaji": "seikyuusho", "meaning": "a bill, invoice", "reading": "せいきゅうしょ", "sentence": "今月の電気代の請求書が届きました。"},
    {"kanji": "求める", "word": "もとめる", "romaji": "motomeru", "meaning": "demand, request", "reading": "もとめる", "sentence": "困ったときは周りの人に助けを求めてください。"},
    {"kanji": "募集", "word": "ぼしゅう", "romaji": "boshuu", "meaning": "recruitment", "reading": "ぼしゅう", "sentence": "新しいアルバイトを募集しています。"},
    {"kanji": "職場", "word": "しょくば", "romaji": "shokuba", "meaning": "a workplace", "reading": "しょくば", "sentence": "私の職場は駅から歩いて5分です。"},
    {"kanji": "職業", "word": "しょくぎょう", "romaji": "shokugyou", "meaning": "an occupation, profession", "reading": "しょくぎょう", "sentence": "お父さんの職業は何ですか。"},
    {"kanji": "転職", "word": "てんしょく", "romaji": "tenshoku", "meaning": "a change of job", "reading": "てんしょく", "sentence": "来年、IT企業に転職する予定です。"},
    {"kanji": "職員", "word": "しょくいん", "romaji": "shokuin", "meaning": "the staff", "reading": "しょくいん", "sentence": "市役所の職員に手続きを聞きました。"},
    {"kanji": "美容院", "word": "びよういん", "romaji": "biyouin", "meaning": "a beauty salon", "reading": "びよういん", "sentence": "週末に美容院で髪を切りました。"},
    {"kanji": "内容", "word": "ないよう", "romaji": "naiyou", "meaning": "contents, substance", "reading": "ないよう", "sentence": "この本の内容はとても面白いです。"},
    {"kanji": "技術", "word": "ぎじゅつ", "romaji": "gijutsu", "meaning": "technique, technology", "reading": "ぎじゅつ", "sentence": "日本の自動車技術は世界中で評価されています。"},
    {"kanji": "技術者", "word": "ぎじゅつしゃ", "romaji": "gijutsusha", "meaning": "an engineer", "reading": "ぎじゅつしゃ", "sentence": "彼は優秀な技術者として働いています。"},
    {"kanji": "一般", "word": "いっぱん", "romaji": "ippan", "meaning": "general, common", "reading": "いっぱん", "sentence": "この施設は一般の人にも公開されています。"},
    {"kanji": "一般に", "word": "いっぱんに", "romaji": "ippan ni", "meaning": "generally", "reading": "いっぱんに", "sentence": "一般に、冬は乾燥しやすいと言われています。"},
    {"kanji": "事務", "word": "じむ", "romaji": "jimu", "meaning": "office work", "reading": "じむ", "sentence": "姉は会社で事務の仕事をしています。"},
    {"kanji": "公務員", "word": "こうむいん", "romaji": "koumuin", "meaning": "a civil servant, public employee", "reading": "こうむいん", "sentence": "公務員になるために試験の勉強をしています。"},
    {"kanji": "事務所", "word": "じむしょ", "romaji": "jimusho", "meaning": "an office", "reading": "じむしょ", "sentence": "弁護士の事務所に相談に行きました。"},
    {"kanji": "税務署", "word": "ぜいむしょ", "romaji": "zeimusho", "meaning": "tax office", "reading": "ぜいむしょ", "sentence": "確定申告のために税務署へ行きました。"},
    {"kanji": "第1課", "word": "だいいっか", "romaji": "dai ikka", "meaning": "lesson one", "reading": "だいいっか", "sentence": "教科書の第1課から始めましょう。"},
    {"kanji": "課長", "word": "かちょう", "romaji": "kachou", "meaning": "a section chief", "reading": "かちょう", "sentence": "書類を課長に確認してもらいました。"}
  ],
  "6W3D": [
    {"kanji": "地球", "word": "ちきゅう", "romaji": "chikyuu", "meaning": "the earth", "reading": "ちきゅう", "sentence": "地球の環境を守ることが大切です。"},
    {"kanji": "野球", "word": "やきゅう", "romaji": "yakyuu", "meaning": "baseball", "reading": "やきゅう", "sentence": "日曜日に友達と野球をしました。"},
    {"kanji": "電球", "word": "でんきゅう", "romaji": "denkyuu", "meaning": "a light bulb", "reading": "でんきゅう", "sentence": "廊下の電球が切れたので取り替えました。"},
    {"kanji": "決して", "word": "けっして", "romaji": "kesshite", "meaning": "never, by no means", "reading": "けっして", "sentence": "この約束は決して忘れません。"},
    {"kanji": "決定", "word": "けってい", "romaji": "kettei", "meaning": "a decision", "reading": "けってい", "sentence": "最終的な決定は明日発表されます。"},
    {"kanji": "（〜を）決める", "word": "きめる", "romaji": "kimeru", "meaning": "decide", "reading": "きめる", "sentence": "旅行の日程を早く決めましょう。"},
    {"kanji": "（〜が）決まる", "word": "きまる", "romaji": "kimaru", "meaning": "be decided", "reading": "きまる", "sentence": "やっと就職先が決まりました。"},
    {"kanji": "優勝", "word": "ゆうしょう", "romaji": "yuushou", "meaning": "a victory, championship", "reading": "ゆうしょう", "sentence": "私たちのチームが大会で優勝しました。"},
    {"kanji": "決勝", "word": "けっしょう", "romaji": "kesshou", "meaning": "the finals", "reading": "けっしょう", "sentence": "明日の決勝戦をテレビで見ます。"},
    {"kanji": "勝つ", "word": "かつ", "romaji": "katsu", "meaning": "win", "reading": "かつ", "sentence": "次の試合には絶対に勝ちたいです。"},
    {"kanji": "1対2", "word": "いちたいに", "romaji": "ichi tai ni", "meaning": "one to two", "reading": "いちたいに", "sentence": "試合は1対2で惜しくも負けました。"},
    {"kanji": "反対", "word": "はんたい", "romaji": "hantai", "meaning": "the opposite", "reading": "はんたい", "sentence": "その計画に反対する人が多いです。"},
    {"kanji": "（〜が）流れる", "word": "ながれる", "romaji": "nagareru", "meaning": "flow", "reading": "ながれる", "sentence": "町の中心を大きな川が流れています。"},
    {"kanji": "（〜を）流す", "word": "ながす", "romaji": "nagasu", "meaning": "let (liquid) run", "reading": "ながす", "sentence": "映画を見て感動の涙を流しました。"},
    {"kanji": "勝負", "word": "しょうぶ", "romaji": "shoubu", "meaning": "a match, a game, a contest", "reading": "しょうぶ", "sentence": "もう一回将棋で勝負しましょう。"},
    {"kanji": "負ける", "word": "まける", "romaji": "makeru", "meaning": "lose", "reading": "まける", "sentence": "強い相手に負けて悔しいです。"},
    {"kanji": "投手", "word": "とうしゅ", "romaji": "toushu", "meaning": "a pitcher", "reading": "とうしゅ", "sentence": "あの投手はとても速い球を投げます。"},
    {"kanji": "投げる", "word": "なげる", "romaji": "nageru", "meaning": "throw", "reading": "なげる", "sentence": "公園で犬にボールを投げて遊びました。"},
    {"kanji": "結果", "word": "けっか", "romaji": "kekka", "meaning": "a result", "reading": "けっか", "sentence": "試験の結果が来週届きます。"},
    {"kanji": "果物", "word": "くだもの", "romaji": "kudamono", "meaning": "fruit", "reading": "くだもの", "sentence": "毎朝新鮮な果物を食べています。"}
  ],
  "6W4D": [
    {"kanji": "戦後", "word": "せんご", "romaji": "sengo", "meaning": "after the war", "reading": "せんご", "sentence": "戦後、日本の経済は急速に発展しました。"},
    {"kanji": "戦争", "word": "せんそう", "romaji": "sensou", "meaning": "war", "reading": "せんそう", "sentence": "二度と戦争が起きないことを願っています。"},
    {"kanji": "戦う", "word": "たたかう", "romaji": "tatakau", "meaning": "fight", "reading": "たたかう", "sentence": "選手たちは最後まで諦めずに戦いました。"},
    {"kanji": "経験", "word": "けいけん", "romaji": "keiken", "meaning": "an experience", "reading": "けいけん", "sentence": "海外で働いた経験があります。"},
    {"kanji": "経営", "word": "けいえい", "romaji": "keiei", "meaning": "management", "reading": "けいえい", "sentence": "叔父は小さなレストランを経営しています。"},
    {"kanji": "経済", "word": "けいざい", "romaji": "keizai", "meaning": "economy", "reading": "けいざい", "sentence": "大学で経済について学んでいます。"},
    {"kanji": "済む", "word": "すむ", "romaji": "sumu", "meaning": "be finished/over", "reading": "すむ", "sentence": "今日の仕事がやっと済みました。"},
    {"kanji": "成長", "word": "せいちょう", "romaji": "seichou", "meaning": "growth", "reading": "せいちょう", "sentence": "子どもの成長はとても早いです。"},
    {"kanji": "完成（する）", "word": "かんせい", "romaji": "kansei", "meaning": "complete", "reading": "かんせい", "sentence": "新しい橋が来月完成します。"},
    {"kanji": "成功", "word": "せいこう", "romaji": "seikou", "meaning": "success", "reading": "せいこう", "sentence": "プロジェクトは無事に成功しました。"},
    {"kanji": "貿易", "word": "ぼうえき", "romaji": "boueki", "meaning": "foreign trade", "reading": "ぼうえき", "sentence": "彼は貿易会社で働いています。"},
    {"kanji": "易しい", "word": "やさしい", "romaji": "yasashii", "meaning": "easy, plain, simple", "reading": "やさしい", "sentence": "この問題は思ったより易しかったです。"},
    {"kanji": "輸出（する）", "word": "ゆしゅつ", "romaji": "yushutsu", "meaning": "export", "reading": "ゆしゅつ", "sentence": "日本は世界各国に自動車を輸出しています。"},
    {"kanji": "輸入（する）", "word": "ゆにゅう", "romaji": "yunyuu", "meaning": "import", "reading": "ゆにゅう", "sentence": "石油のほとんどを外国から輸入しています。"},
    {"kanji": "輸送", "word": "ゆそう", "romaji": "yusou", "meaning": "transportation", "reading": "ゆそう", "sentence": "トラックで荷物を輸送します。"},
    {"kanji": "相談", "word": "そうだん", "romaji": "soudan", "meaning": "consultation", "reading": "そうだん", "sentence": "進路について先生に相談しました。"},
    {"kanji": "首相", "word": "しゅしょう", "romaji": "shushou", "meaning": "prime minister", "reading": "しゅしょう", "sentence": "首相が記者会見を行いました。"},
    {"kanji": "相手", "word": "あいて", "romaji": "aite", "meaning": "a companion, an opponent", "reading": "あいて", "sentence": "相手の気持ちを考えることが大切です。"}
  ],
  "6W5D": [
    {"kanji": "文化", "word": "ぶんか", "romaji": "bunka", "meaning": "culture", "reading": "ぶんか", "sentence": "日本の伝統文化に興味があります。"},
    {"kanji": "〜化", "word": "〜か", "romaji": "-ka", "meaning": "-ization", "reading": "〜か", "sentence": "近年、社会の国際化が進んでいます。"},
    {"kanji": "化学", "word": "かがく", "romaji": "kagaku", "meaning": "chemistry", "reading": "かがく", "sentence": "高校のとき化学の授業が好きでした。"},
    {"kanji": "化学式", "word": "かがくしき", "romaji": "kagakushiki", "meaning": "chemical formula", "reading": "かがくしき", "sentence": "水の化学式はH2Oです。"},
    {"kanji": "化粧", "word": "けしょう", "romaji": "keshou", "meaning": "makeup", "reading": "けしょう", "sentence": "出かける前に化粧をしました。"},
    {"kanji": "比べる", "word": "くらべる", "romaji": "kuraberu", "meaning": "compare", "reading": "くらべる", "sentence": "二つの製品の値段を比べてみました。"},
    {"kanji": "原料", "word": "げんりょう", "romaji": "genryou", "meaning": "material", "reading": "げんりょう", "sentence": "紙は木を原料にして作られます。"},
    {"kanji": "原因", "word": "げんいん", "romaji": "gen'in", "meaning": "a cause", "reading": "げんいん", "sentence": "事故の原因を調べています。"},
    {"kanji": "国際（的）", "word": "こくさい（てき）", "romaji": "kokusai (teki)", "meaning": "international", "reading": "こくさい（てき）", "sentence": "東京で国際的な会議が開かれました。"},
    {"kanji": "交際", "word": "こうさい", "romaji": "kousai", "meaning": "association", "reading": "こうさい", "sentence": "二人は三年間交際して結婚しました。"},
    {"kanji": "会議", "word": "かいぎ", "romaji": "kaigi", "meaning": "a meeting", "reading": "かいぎ", "sentence": "午後2時から重要な会議があります。"},
    {"kanji": "議員", "word": "ぎいん", "romaji": "giin", "meaning": "a member of a congress", "reading": "ぎいん", "sentence": "市民の代表として議員が選ばれました。"},
    {"kanji": "生活", "word": "せいかつ", "romaji": "seikatsu", "meaning": "life, livelihood", "reading": "せいかつ", "sentence": "日本での生活にもすっかり慣れました。"},
    {"kanji": "活動", "word": "かつどう", "romaji": "katsudou", "meaning": "activity", "reading": "かつどう", "sentence": "休日はボランティア活動をしています。"},
    {"kanji": "大変（な）", "word": "たいへん（な）", "romaji": "taihen (na)", "meaning": "terrible, serious, very", "reading": "たいへん（な）", "sentence": "引っ越しの準備はとても大変でした。"},
    {"kanji": "変化", "word": "へんか", "romaji": "henka", "meaning": "a change", "reading": "へんか", "sentence": "季節の変化を感じます。"},
    {"kanji": "（〜が）変わる", "word": "かわる", "romaji": "kawaru", "meaning": "change", "reading": "かわる", "sentence": "信号が赤から青に変わりました。"},
    {"kanji": "（〜を）変える", "word": "かえる", "romaji": "kaeru", "meaning": "change", "reading": "かえる", "sentence": "会議の予定を来週に変えました。"}
  ],
  "6W6D": [
    {"kanji": "政治家", "word": "せいじか", "romaji": "seijika", "meaning": "a statesman", "reading": "せいじか", "sentence": "あの政治家は若い人に人気があります。"},
    {"kanji": "政府", "word": "せいふ", "romaji": "seifu", "meaning": "the government", "reading": "せいふ", "sentence": "政府が新しい政策を発表しました。"},
    {"kanji": "都道府県", "word": "とどうふけん", "romaji": "todoufuken", "meaning": "prefectures", "reading": "とどうふけん", "sentence": "日本には47の都道府県があります。"},
    {"kanji": "改正", "word": "かいせい", "romaji": "kaisei", "meaning": "revision, reform", "reading": "かいせい", "sentence": "来月から新しい法律に改正されます。"},
    {"kanji": "改札口", "word": "かいさつぐち", "romaji": "kaisatsuguchi", "meaning": "a ticket gate", "reading": "かいさつぐち", "sentence": "駅の改札口の前で待ち合わせましょう。"},
    {"kanji": "改める", "word": "あらためる", "romaji": "aratameru", "meaning": "change, check", "reading": "あらためる", "sentence": "これまでの態度を改める必要があります。"},
    {"kanji": "否定（する）", "word": "ひてい", "romaji": "hitei", "meaning": "deny", "reading": "ひてい", "sentence": "彼はその噂を強く否定しました。"},
    {"kanji": "否定的（な）", "word": "ひていてき（な）", "romaji": "hiteiteki (na)", "meaning": "negative", "reading": "ひていてき（な）", "sentence": "新しい案に対して否定的な意見が多かったです。"},
    {"kanji": "目的", "word": "もくてき", "romaji": "mokuteki", "meaning": "an aim, a purpose", "reading": "もくてき", "sentence": "今回の旅行の目的は温泉に入ることです。"},
    {"kanji": "個人的（な）", "word": "こじんてき（な）", "romaji": "kojinteki (na)", "meaning": "individual, personal", "reading": "こじんてき（な）", "sentence": "それはあくまで個人的な意見です。"},
    {"kanji": "実際に", "word": "じっさいに", "romaji": "jissai ni", "meaning": "actually, really", "reading": "じっさいに", "sentence": "実際にやってみると意外と簡単でした。"},
    {"kanji": "実は", "word": "じつは", "romaji": "jitsu wa", "meaning": "to tell the truth", "reading": "じつは", "sentence": "実は、昨日から少し風邪気味なんです。"},
    {"kanji": "実験", "word": "じっけん", "romaji": "jikken", "meaning": "an experiment", "reading": "じっけん", "sentence": "研究室で毎日実験を行っています。"},
    {"kanji": "欠点", "word": "けってん", "romaji": "ketten", "meaning": "a fault, a shortcoming", "reading": "けってん", "sentence": "自分の欠点を知ることが成長につながります。"},
    {"kanji": "欠席", "word": "けっせき", "romaji": "kesseki", "meaning": "an absence from school", "reading": "けっせき", "sentence": "熱が出たので今日の授業を欠席しました。"},
    {"kanji": "欠ける", "word": "かける", "romaji": "kakeru", "meaning": "chip, lack", "reading": "かける", "sentence": "お皿の端が少し欠けてしまいました。"},
    {"kanji": "専門", "word": "せんもん", "romaji": "senmon", "meaning": "a speciality", "reading": "せんもん", "sentence": "大学での専門は心理学です。"},
    {"kanji": "専門家", "word": "せんもんか", "romaji": "senmonka", "meaning": "an expert, a professional", "reading": "せんもんか", "sentence": "法律の専門家にアドバイスをもらいました。"}
  ],
  "6W7D": [
    {"kanji": "死亡", "word": "しぼう", "romaji": "shibou", "meaning": "death", "reading": "しぼう", "sentence": "交通事故による死亡者数が減少しています。"},
    {"kanji": "亡くなる", "word": "なくなる", "romaji": "nakunaru", "meaning": "die (尊敬語)", "reading": "なくなる", "sentence": "祖父は昨年90歳で亡くなりました。"},
    {"kanji": "多忙（な）", "word": "たぼう（な）", "romaji": "tabou (na)", "meaning": "very busy", "reading": "たぼう（な）", "sentence": "年末は多忙な毎日を送っています。"},
    {"kanji": "忙しい", "word": "いそがしい", "romaji": "isogashii", "meaning": "busy", "reading": "いそがしい", "sentence": "今週は仕事がとても忙しいです。"},
    {"kanji": "忘年会", "word": "ぼうねんかい", "romaji": "bounenkai", "meaning": "a year-end-party", "reading": "ぼうねんかい", "sentence": "今週の金曜日に会社の忘年会があります。"},
    {"kanji": "忘れる", "word": "わすれる", "romaji": "wasureru", "meaning": "forget", "reading": "わすれる", "sentence": "家に傘を忘れてしまいました。"},
    {"kanji": "忘れ物", "word": "わすれもの", "romaji": "wasuremono", "meaning": "a thing left behind, a lost article", "reading": "わすれもの", "sentence": "電車に忘れ物をして駅員に届けました。"},
    {"kanji": "文化祭", "word": "ぶんかさい", "romaji": "bunkasai", "meaning": "a school festival", "reading": "ぶんかさい", "sentence": "来週の文化祭でクラスのみんなと劇をします。"},
    {"kanji": "（お）祭り", "word": "（お）まつり", "romaji": "(o)matsuri", "meaning": "a festival", "reading": "（お）まつり", "sentence": "夏休みに地元のお祭りに行きました。"},
    {"kanji": "苦労", "word": "くろう", "romaji": "kurou", "meaning": "troubles, hardships", "reading": "くろう", "sentence": "若い頃の苦労は良い経験になります。"},
    {"kanji": "労働者", "word": "ろうどうしゃ", "romaji": "roudousha", "meaning": "a labourer", "reading": "ろうどうしゃ", "sentence": "労働者の権利を守ることが重要です。"},
    {"kanji": "参加（する）", "word": "さんか", "romaji": "sanka", "meaning": "participate, join", "reading": "さんか", "sentence": "明日のイベントに私も参加します。"},
    {"kanji": "増加", "word": "ぞうか", "romaji": "zouka", "meaning": "an increase", "reading": "ぞうか", "sentence": "外国人観光客が年々増加しています。"},
    {"kanji": "加える", "word": "くわえる", "romaji": "kuwaeru", "meaning": "add to", "reading": "くわえる", "sentence": "スープに少し塩を加えてください。"},
    {"kanji": "情報", "word": "じょうほう", "romaji": "jouhou", "meaning": "information", "reading": "じょうほう", "sentence": "最新の情報をインターネットで調べました。"},
    {"kanji": "表情", "word": "ひょうじょう", "romaji": "hyoujou", "meaning": "a facial expression", "reading": "ひょうじょう", "sentence": "合格の知らせを聞いて明るい表情になりました。"},
    {"kanji": "事情", "word": "じじょう", "romaji": "jijou", "meaning": "circumstance", "reading": "じじょう", "sentence": "家庭の事情で急に休むことになりました。"},
    {"kanji": "感情", "word": "かんじょう", "romaji": "kanjou", "meaning": "emotions", "reading": "かんじょう", "sentence": "彼女は感情を素直に表現する人です。"}
  ],
  "n3": [
    {"kanji": "駐車", "word": "ちゅうしゃ", "romaji": "chuusha", "meaning": "parking", "reading": "ちゅうしゃ", "sentence": "ここに駐車しないでください。"},
    {"kanji": "駐車場", "word": "ちゅうしゃじょう", "romaji": "chuushajou", "meaning": "a parking lot", "reading": "ちゅうしゃじょう", "sentence": "駅の近くに大きな駐車場があります。"},
    {"kanji": "無休", "word": "むきゅう", "romaji": "mukyuu", "meaning": "have no holiday", "reading": "むきゅう", "sentence": "このコンビニは年中無休で営業しています。"},
    {"kanji": "無料", "word": "むりょう", "romaji": "muryou", "meaning": "free (of charge)", "reading": "むりょう", "sentence": "小学生は入場料が無料です。"},
    {"kanji": "無理(な)", "word": "むり(な)", "romaji": "muri (na)", "meaning": "unreasonable", "reading": "むり(な)", "sentence": "一日で全部終わらせるのは無理です。"},
    {"kanji": "無い", "word": "ない", "romaji": "nai", "meaning": "have no ...", "reading": "ない", "sentence": "時間が無いので急ぎましょう。"},
    {"kanji": "満車", "word": "まんしゃ", "romaji": "mansha", "meaning": "full (of cars)", "reading": "まんしゃ", "sentence": "日曜日は駐車場が満車になりやすいです。"},
    {"kanji": "満員", "word": "まんいん", "romaji": "man'in", "meaning": "full (of people)", "reading": "まんいん", "sentence": "朝の通勤電車は毎日満員です。"},
    {"kanji": "不満(な)", "word": "ふまん(な)", "romaji": "fuman (na)", "meaning": "dissatisfied", "reading": "ふまん(な)", "sentence": "給料に不満がある社員が多いようです。"},
    {"kanji": "方向", "word": "ほうこう", "romaji": "houkou", "meaning": "direction", "reading": "ほうこう", "sentence": "あちらの方向に進むと駅に着きます。"},
    {"kanji": "向こう", "word": "むこう", "romaji": "mukou", "meaning": "over there, beyond", "reading": "むこう", "sentence": "川の向こうに大きな公園が見えます。"},
    {"kanji": "向かう", "word": "むかう", "romaji": "mukau", "meaning": "go forward", "reading": "むかう", "sentence": "これから空港へ向かいます。"},
    {"kanji": "～向き", "word": "～むき", "romaji": "~muki", "meaning": "suitable for ~", "reading": "～むき", "sentence": "この本は初心者向きに書かれています。"},
    {"kanji": "禁止", "word": "きんし", "romaji": "kinshi", "meaning": "prohibition", "reading": "きんし", "sentence": "美術館の中では写真撮影が禁止されています。"},
    {"kanji": "関心", "word": "かんしん", "romaji": "kanshin", "meaning": "interest", "reading": "かんしん", "sentence": "環境問題に強い関心を持っています。"},
    {"kanji": "関する", "word": "かんする", "romaji": "kansuru", "meaning": "of, about", "reading": "かんする", "sentence": "日本の歴史に関する本を読んでいます。"},
    {"kanji": "関係", "word": "かんけい", "romaji": "kankei", "meaning": "relation", "reading": "かんけい", "sentence": "この件は私とは全く関係がありません。"},
    {"kanji": "係", "word": "かかり", "romaji": "kakari", "meaning": "a person in charge", "reading": "かかり", "sentence": "詳しいことは受付の係に聞いてください。"},
    {"kanji": "無断", "word": "むだん", "romaji": "mudan", "meaning": "without permission", "reading": "むだん", "sentence": "無断で会社を休んではいけません。"},
    {"kanji": "断水", "word": "だんすい", "romaji": "dansui", "meaning": "water outage", "reading": "だんすい", "sentence": "工事のため、明日の午後は断水になります。"},
    {"kanji": "断る", "word": "ことわる", "romaji": "kotowaru", "meaning": "refuse", "reading": "ことわる", "sentence": "予定があったので、パーティーの誘いを断りました。"},
    {"kanji": "横断", "word": "おうだん", "romaji": "oudan", "meaning": "a crossing", "reading": "おうだん", "sentence": "この道路は歩行者の横断が禁止されています。"},
    {"kanji": "横断歩道", "word": "おうだんほどう", "romaji": "oudanhodou", "meaning": "a pedestrian crossing", "reading": "おうだんほどう", "sentence": "左右をよく見てから横断歩道を渡ってください。"},
    {"kanji": "横", "word": "よこ", "romaji": "yoko", "meaning": "side", "reading": "よこ", "sentence": "銀行の横に小さなカフェがあります。"},
    {"kanji": "押す", "word": "おす", "romaji": "osu", "meaning": "push", "reading": "おす", "sentence": "エレベーターのボタンを押してください。"},
    {"kanji": "押さえる", "word": "おさえる", "romaji": "osaeru", "meaning": "hold", "reading": "おさえる", "sentence": "風で帽子が飛ばないように手で押さえました。"},
    {"kanji": "押し入れ", "word": "おしいれ", "romaji": "oshiire", "meaning": "closet", "reading": "おしいれ", "sentence": "朝起きたら布団を押し入れにしまいます。"},
    {"kanji": "JILC式", "word": "JILCしき", "romaji": "JILC shiki", "meaning": "JILC style", "reading": "JILCしき", "sentence": "JILC式の勉強法で漢字を覚えています。"},
    {"kanji": "入学式", "word": "にゅうがくしき", "romaji": "nyuugakushiki", "meaning": "an entrance ceremony", "reading": "にゅうがくしき", "sentence": "四月に大学の入学式が行われました。"},
    {"kanji": "数式", "word": "すうしき", "romaji": "suushiki", "meaning": "a numeral formula", "reading": "すうしき", "sentence": "黒板に書かれた数式をノートに写しました。"},
    {"kanji": "送信", "word": "そうしん", "romaji": "soushin", "meaning": "transmission", "reading": "そうしん", "sentence": "確認してからメールを送信してください。"},
    {"kanji": "信じる", "word": "しんじる", "romaji": "shinjiru", "meaning": "believe", "reading": "しんじる", "sentence": "私は彼の言葉を信じています。"},
    {"kanji": "自信", "word": "じしん", "romaji": "jishin", "meaning": "confidence", "reading": "じしん", "sentence": "たくさん練習したので、発表に自信があります。"},
    {"kanji": "信用", "word": "しんよう", "romaji": "shin'you", "meaning": "trust", "reading": "しんよう", "sentence": "約束を守る人は周りから信用されます。"},
    {"kanji": "信号", "word": "しんごう", "romaji": "shingou", "meaning": "traffic lights, a signal", "reading": "しんごう", "sentence": "次の信号を右に曲がってください。"},
    {"kanji": "～号車", "word": "～ごうしゃ", "romaji": "~gousha", "meaning": "coach no. ~", "reading": "～ごうしゃ", "sentence": "私の指定席は五号車にあります。"},
    {"kanji": "正確(な)", "word": "せいかく(な)", "romaji": "seikaku (na)", "meaning": "correct, exact", "reading": "せいかく(な)", "sentence": "正確な時間を教えてください。"},
    {"kanji": "確か(な)", "word": "たしか(な)", "romaji": "tashika (na)", "meaning": "certain, sure", "reading": "たしか(な)", "sentence": "確かな情報がないと判断できません。"},
    {"kanji": "確かめる", "word": "たしかめる", "romaji": "tashikameru", "meaning": "make sure", "reading": "たしかめる", "sentence": "家を出る前に鍵を閉めたか確かめました。"},
    {"kanji": "確認", "word": "かくにん", "romaji": "kakunin", "meaning": "confirmation", "reading": "かくにん", "sentence": "予約の日時をもう一度確認します。"},
    {"kanji": "認める", "word": "みとめる", "romaji": "mitomeru", "meaning": "admit, allow", "reading": "みとめる", "sentence": "彼は自分の間違いを素直に認めました。"},
    {"kanji": "飛行場", "word": "ひこうじょう", "romaji": "hikoujou", "meaning": "an airport", "reading": "ひこうじょう", "sentence": "飛行場までバスで一時間かかります。"},
    {"kanji": "飛ぶ", "word": "とぶ", "romaji": "tobu", "meaning": "fly", "reading": "とぶ", "sentence": "空を鳥が高く飛んでいます。"},
    {"kanji": "非常(の)", "word": "ひじょう(の)", "romaji": "hijou (no)", "meaning": "emergency", "reading": "ひじょう(の)", "sentence": "非常の時はこのボタンを押してください。"},
    {"kanji": "非常に", "word": "ひじょうに", "romaji": "hijou ni", "meaning": "very", "reading": "ひじょうに", "sentence": "今年の冬は非常に寒いです。"},
    {"kanji": "非常口", "word": "ひじょうぐち", "romaji": "hijouguchi", "meaning": "an emergency exit", "reading": "ひじょうぐち", "sentence": "ホテルに着いたらまず非常口の場所を確認します。"},
    {"kanji": "日常(の)", "word": "にちじょう(の)", "romaji": "nichijou (no)", "meaning": "daily, everyday", "reading": "にちじょう(の)", "sentence": "日常の会話なら日本語で問題なくできます。"},
    {"kanji": "正常(な)", "word": "せいじょう(な)", "romaji": "seijou (na)", "meaning": "normal", "reading": "せいじょう(な)", "sentence": "修理が終わって機械は正常に動いています。"},
    {"kanji": "～階", "word": "～かい", "romaji": "~kai", "meaning": "floor", "reading": "～かい", "sentence": "会議室はこのビルの五階にあります。"},
    {"kanji": "階段", "word": "かいだん", "romaji": "kaidan", "meaning": "stairs", "reading": "かいだん", "sentence": "健康のために毎日階段を使っています。"},
    {"kanji": "箱", "word": "はこ", "romaji": "hako", "meaning": "a box", "reading": "はこ", "sentence": "古い本を大きな箱にしまいました。"},
    {"kanji": "ごみ箱", "word": "ごみばこ", "romaji": "gomibako", "meaning": "a garbage can", "reading": "ごみばこ", "sentence": "空き缶は分別してごみ箱に捨ててください。"},
    {"kanji": "危険(な)", "word": "きけん(な)", "romaji": "kiken (na)", "meaning": "danger", "reading": "きけん(な)", "sentence": "台風の日に川に近づくのは大変危険です。"},
    {"kanji": "危ない", "word": "あぶない", "romaji": "abunai", "meaning": "dangerous", "reading": "あぶない", "sentence": "道路に飛び出すと危ないですよ。"},
    {"kanji": "捨てる", "word": "すてる", "romaji": "suteru", "meaning": "throw away, abandon", "reading": "すてる", "sentence": "いらなくなった服を捨てました。"},
    {"kanji": "線", "word": "せん", "romaji": "sen", "meaning": "a line", "reading": "せん", "sentence": "大事なところに赤い線を引いてください。"},
    {"kanji": "～番線", "word": "～ばんせん", "romaji": "~bansen", "meaning": "platform no. ~", "reading": "～ばんせん", "sentence": "東京行きの電車は三番線から発車します。"},
    {"kanji": "全面", "word": "ぜんめん", "romaji": "zenmen", "meaning": "all sides, complete", "reading": "ぜんめん", "sentence": "この建物は全面禁煙になっています。"},
    {"kanji": "画面", "word": "がめん", "romaji": "gamen", "meaning": "a screen", "reading": "がめん", "sentence": "パソコンの画面を長時間見ると目が疲れます。"},
    {"kanji": "～方面", "word": "～ほうめん", "romaji": "~houmen", "meaning": "~ area", "reading": "～ほうめん", "sentence": "新宿方面のバスはあちらから出ます。"},
    {"kanji": "普通(の)", "word": "ふつう(の)", "romaji": "futsuu (no)", "meaning": "usually, ordinary", "reading": "ふつう(の)", "sentence": "今日は普通の平日より人が多いです。"},
    {"kanji": "各駅", "word": "かくえき", "romaji": "kakueki", "meaning": "every station", "reading": "かくえき", "sentence": "この電車は各駅に止まります。"},
    {"kanji": "各国", "word": "かっこく", "romaji": "kakkoku", "meaning": "each country", "reading": "かっこく", "sentence": "世界各国から留学生が集まっています。"},
    {"kanji": "各自", "word": "かくじ", "romaji": "kakuji", "meaning": "each person", "reading": "かくじ", "sentence": "昼ご飯は各自で用意してください。"},
    {"kanji": "目次", "word": "もくじ", "romaji": "mokuji", "meaning": "(a table of) contents", "reading": "もくじ", "sentence": "まず本の目次を見て内容を確認しました。"},
    {"kanji": "次回", "word": "じかい", "romaji": "jikai", "meaning": "next time", "reading": "じかい", "sentence": "次回の会議は来週の月曜日です。"},
    {"kanji": "次", "word": "つぎ", "romaji": "tsugi", "meaning": "next", "reading": "つぎ", "sentence": "次の駅で降りなければなりません。"},
    {"kanji": "快速", "word": "かいそく", "romaji": "kaisoku", "meaning": "a rapid (train)", "reading": "かいそく", "sentence": "快速に乗ると二十分で着きます。"},
    {"kanji": "高速道路", "word": "こうそくどうろ", "romaji": "kousokudouro", "meaning": "an express way", "reading": "こうそくどうろ", "sentence": "休日は高速道路が渋滞することが多いです。"},
    {"kanji": "速度", "word": "そくど", "romaji": "sokudo", "meaning": "speed", "reading": "そくど", "sentence": "雨の日は車の速度を落として運転します。"},
    {"kanji": "速い", "word": "はやい", "romaji": "hayai", "meaning": "fast", "reading": "はやい", "sentence": "新幹線はとても速くて便利です。"},
    {"kanji": "通過(する)", "word": "つうか(する)", "romaji": "tsuuka (suru)", "meaning": "pass, transit", "reading": "つうか(する)", "sentence": "特急列車はこの駅を通過します。"},
    {"kanji": "過去", "word": "かこ", "romaji": "kako", "meaning": "past", "reading": "かこ", "sentence": "過去の失敗から学ぶことが大切です。"},
    {"kanji": "過ぎる", "word": "すぎる", "romaji": "sugiru", "meaning": "pass, exceed", "reading": "すぎる", "sentence": "楽しい時間はあっという間に過ぎます。"},
    {"kanji": "地下鉄", "word": "ちかてつ", "romaji": "chikatetsu", "meaning": "a subway", "reading": "ちかてつ", "sentence": "毎日地下鉄で会社に通っています。"},
    {"kanji": "鉄道", "word": "てつどう", "romaji": "tetsudou", "meaning": "a railway", "reading": "てつどう", "sentence": "日本の鉄道は時間に正確だと知られています。"},
    {"kanji": "鉄", "word": "てつ", "romaji": "tetsu", "meaning": "steel", "reading": "てつ", "sentence": "この橋は丈夫な鉄で作られています。"},
    {"kanji": "指定(する)", "word": "してい(する)", "romaji": "shitei (suru)", "meaning": "designate", "reading": "してい(する)", "sentence": "配達の時間を指定することができます。"},
    {"kanji": "指定席", "word": "していせき", "romaji": "shiteiseki", "meaning": "a reserved seat", "reading": "していせき", "sentence": "あらかじめ新幹線の指定席を予約しました。"},
    {"kanji": "指", "word": "ゆび", "romaji": "yubi", "meaning": "a finger", "reading": "ゆび", "sentence": "料理中にうっかり指を切ってしまいました。"},
    {"kanji": "指輪", "word": "ゆびわ", "romaji": "yubiwa", "meaning": "a (finger) ring", "reading": "ゆびわ", "sentence": "誕生日にきれいな指輪をもらいました。"},
    {"kanji": "定休日", "word": "ていきゅうび", "romaji": "teikyuubi", "meaning": "a regular holiday", "reading": "ていきゅうび", "sentence": "そのレストランの定休日は水曜日です。"},
    {"kanji": "安定(した)", "word": "あんてい(した)", "romaji": "antei (shita)", "meaning": "stable", "reading": "あんてい(した)", "sentence": "安定した仕事に就きたいと考えています。"},
    {"kanji": "席", "word": "せき", "romaji": "seki", "meaning": "a seat", "reading": "せき", "sentence": "どうぞこちらの席にお掛けください。"},
    {"kanji": "出席(する)", "word": "しゅっせき(する)", "romaji": "shusseki (suru)", "meaning": "attend", "reading": "しゅっせき(する)", "sentence": "明日の会議には全員が出席する予定です。"},
    {"kanji": "欠席", "word": "けっせき", "romaji": "kesseki", "meaning": "absence", "reading": "けっせき", "sentence": "風邪をひいて授業を欠席しました。"},
    {"kanji": "自由(な)", "word": "じゆう(な)", "romaji": "jiyuu (na)", "meaning": "free", "reading": "じゆう(な)", "sentence": "午後は自由な時間なので散歩しようと思います。"},
    {"kanji": "理由", "word": "りゆう", "romaji": "riyuu", "meaning": "a reason", "reading": "りゆう", "sentence": "遅刻した理由を先生に説明しました。"},
    {"kanji": "番号", "word": "ばんごう", "romaji": "bangou", "meaning": "a number", "reading": "ばんごう", "sentence": "電話番号をメモに書いておきました。"},
    {"kanji": "～番", "word": "～ばん", "romaji": "~ban", "meaning": "no. ~", "reading": "～ばん", "sentence": "三番の窓口でお待ちください。"},
    {"kanji": "窓", "word": "まど", "romaji": "mado", "meaning": "a window", "reading": "まど", "sentence": "暑いので窓を開けてもいいですか。"},
    {"kanji": "窓口", "word": "まどぐち", "romaji": "madoguchi", "meaning": "a (teller's) window", "reading": "まどぐち", "sentence": "駅の窓口で切符を買いました。"},
    {"kanji": "両側", "word": "りょうがわ", "romaji": "ryougawa", "meaning": "both sides", "reading": "りょうがわ", "sentence": "道の両側に桜の木が並んでいます。"},
    {"kanji": "窓側", "word": "まどがわ", "romaji": "madogawa", "meaning": "the window side", "reading": "まどがわ", "sentence": "飛行機は景色が見える窓側の席が好きです。"},
    {"kanji": "右側", "word": "みぎがわ", "romaji": "migigawa", "meaning": "the right side", "reading": "みぎがわ", "sentence": "駅の右側を歩いていくと郵便局があります。"},
    {"kanji": "通路", "word": "つうろ", "romaji": "tsuuro", "meaning": "an aisle", "reading": "つうろ", "sentence": "通路に荷物を置かないでください。"},
    {"kanji": "道路", "word": "どうろ", "romaji": "douro", "meaning": "a road", "reading": "どうろ", "sentence": "雪で道路がとても滑りやすくなっています。"},
    {"kanji": "線路", "word": "せんろ", "romaji": "senro", "meaning": "a (railway) track", "reading": "せんろ", "sentence": "線路の近くに物を落とさないよう気をつけてください。"},
    {"kanji": "停車(する)", "word": "ていしゃ(する)", "romaji": "teisha (suru)", "meaning": "stop", "reading": "ていしゃ(する)", "sentence": "この電車は次の駅に五分間停車します。"},
    {"kanji": "バス停", "word": "バスてい", "romaji": "basutei", "meaning": "a bus stop", "reading": "バスてい", "sentence": "家のすぐ前にバス停があって便利です。"},
    {"kanji": "整理(する)", "word": "せいり(する)", "romaji": "seiri (suru)", "meaning": "put ~ in order, arrange", "reading": "せいり(する)", "sentence": "週末に机の上の書類を整理しました。"},
    {"kanji": "整理券", "word": "せいりけん", "romaji": "seiriken", "meaning": "a numbered ticket", "reading": "せいりけん", "sentence": "バスに乗る時に整理券を取ってください。"},
    {"kanji": "駐車券", "word": "ちゅうしゃけん", "romaji": "chuushaken", "meaning": "a parking ticket", "reading": "ちゅうしゃけん", "sentence": "買い物をしたらレジで駐車券を見せてください。"},
    {"kanji": "乗車券", "word": "じょうしゃけん", "romaji": "joushaken", "meaning": "a (railway, streetcar) ticket", "reading": "じょうしゃけん", "sentence": "自動券売機で乗車券を購入しました。"},
    {"kanji": "回数券", "word": "かいすうけん", "romaji": "kaisuuken", "meaning": "a book of tickets, coupon tickets", "reading": "かいすうけん", "sentence": "よく利用するのでバスの回数券を買いました。"},
    {"kanji": "現金", "word": "げんきん", "romaji": "genkin", "meaning": "cash", "reading": "げんきん", "sentence": "このお店は現金のみのお支払いです。"},
    {"kanji": "表現(する)", "word": "ひょうげん(する)", "romaji": "hyougen (suru)", "meaning": "express", "reading": "ひょうげん(する)", "sentence": "自分の気持ちを言葉で表現するのは難しいです。"},
    {"kanji": "現れる", "word": "あらわれる", "romaji": "arawareru", "meaning": "appear", "reading": "あらわれる", "sentence": "雲の間から太陽が現れました。"},
    {"kanji": "両親", "word": "りょうしん", "romaji": "ryoushin", "meaning": "parents", "reading": "りょうしん", "sentence": "毎月一回は両親に電話をしています。"},
    {"kanji": "～両", "word": "～りょう", "romaji": "~ryou", "meaning": "~ cars (on a train)", "reading": "～りょう", "sentence": "この電車は十両編成で走っています。"},
    {"kanji": "取り替える", "word": "とりかえる", "romaji": "torikaeru", "meaning": "(ex)change", "reading": "とりかえる", "sentence": "時計の電池を新しいものに取り替えました。"},
    {"kanji": "両替", "word": "りょうがえ", "romaji": "ryougae", "meaning": "change (money)", "reading": "りょうがえ", "sentence": "空港で円をドルに両替しました。"},
    {"kanji": "着替える", "word": "きがえる", "romaji": "kigaeru", "meaning": "change (clothes)", "reading": "きがえる", "sentence": "家に帰ったらすぐに部屋着に着替えます。"},
    {"kanji": "優先席", "word": "ゆうせんせき", "romaji": "yuusenseki", "meaning": "a priority seat", "reading": "ゆうせんせき", "sentence": "優先席はお年寄りや体の不自由な方に譲りましょう。"},
    {"kanji": "俳優", "word": "はいゆう", "romaji": "haiyuu", "meaning": "an actor", "reading": "はいゆう", "sentence": "あの映画に出ている俳優はとても人気があります。"},
    {"kanji": "優しい", "word": "やさしい", "romaji": "yasashii", "meaning": "kind", "reading": "やさしい", "sentence": "先輩はいつも優しく仕事を教えてくれます。"},
    {"kanji": "座席", "word": "ざせき", "romaji": "zaseki", "meaning": "a seat", "reading": "ざせき", "sentence": "コンサートホールの座席はすでに満席でした。"},
    {"kanji": "正座(する)", "word": "せいざ(する)", "romaji": "seiza (suru)", "meaning": "sit erect with one's legs folded under one", "reading": "せいざ(する)", "sentence": "長い間正座をしていたので足がしびれました。"},
    {"kanji": "座る", "word": "すわる", "romaji": "suwaru", "meaning": "sit down", "reading": "すわる", "sentence": "空いているいすに座って待ってください。"},
    {"kanji": "降車口", "word": "こうしゃぐち", "romaji": "koushaguchi", "meaning": "an exit", "reading": "こうしゃぐち", "sentence": "バスの降車口は前方にあります。"},
    {"kanji": "以降", "word": "いこう", "romaji": "ikou", "meaning": "after, since", "reading": "いこう", "sentence": "午後六時以降は家にいます。"},
    {"kanji": "降りる", "word": "おりる", "romaji": "oriru", "meaning": "get off", "reading": "おりる", "sentence": "次のバス停で降ります。"},
    {"kanji": "降る", "word": "ふる", "romaji": "furu", "meaning": "fall", "reading": "ふる", "sentence": "夕方から強い雨が降ってきました。"},
    {"kanji": "未定", "word": "みてい", "romaji": "mitei", "meaning": "undecided", "reading": "みてい", "sentence": "旅行の日程はまだ未定です。"},
    {"kanji": "未来", "word": "みらい", "romaji": "mirai", "meaning": "future", "reading": "みらい", "sentence": "子どもたちの明るい未来を願っています。"},
    {"kanji": "～未満", "word": "～みまん", "romaji": "~miman", "meaning": "less than ~", "reading": "～みまん", "sentence": "六歳未満の子どもは入場無料です。"},
    {"kanji": "週末", "word": "しゅうまつ", "romaji": "shuumatsu", "meaning": "a weekend", "reading": "しゅうまつ", "sentence": "今度の週末に友達と映画を見に行きます。"},
    {"kanji": "月末", "word": "げつまつ", "romaji": "getsumatsu", "meaning": "the end of a month", "reading": "げつまつ", "sentence": "月末までに家賃を振り込まなければなりません。"},
    {"kanji": "年末", "word": "ねんまつ", "romaji": "nenmatsu", "meaning": "the end of a year", "reading": "ねんまつ", "sentence": "年末は実家に帰省する予定です。"},
    {"kanji": "若い", "word": "わかい", "romaji": "wakai", "meaning": "young", "reading": "わかい", "sentence": "彼はまだ若いのにとてもしっかりしています。"},
    {"kanji": "晩", "word": "ばん", "romaji": "ban", "meaning": "night", "reading": "ばん", "sentence": "昨日の晩はよく眠れました。"},
    {"kanji": "今晩", "word": "こんばん", "romaji": "konban", "meaning": "tonight", "reading": "こんばん", "sentence": "今晩はカレーを作ろうと思っています。"},
    {"kanji": "晩ご飯", "word": "ばんごはん", "romaji": "bangohan", "meaning": "dinner", "reading": "ばんごはん", "sentence": "家族みんなで晩ご飯を食べました。"},
    {"kanji": "毎晩", "word": "まいばん", "romaji": "maiban", "meaning": "every night", "reading": "まいばん", "sentence": "毎晩寝る前に少し本を読みます。"},
    {"kanji": "～島", "word": "～とう", "romaji": "~tou", "meaning": "~ Island", "reading": "～とう", "sentence": "夏休みに沖縄本島へ行きました。"},
    {"kanji": "島", "word": "しま", "romaji": "shima", "meaning": "an island", "reading": "しま", "sentence": "船で小さな島へ渡りました。"},
    {"kanji": "皿", "word": "さら", "romaji": "sara", "meaning": "a plate", "reading": "さら", "sentence": "食事の後で皿を洗いました。"},
    {"kanji": "灰皿", "word": "はいざら", "romaji": "haizara", "meaning": "an ashtray", "reading": "はいざら", "sentence": "喫煙所には灰皿が置かれています。"},
    {"kanji": "出血", "word": "しゅっけつ", "romaji": "shukketsu", "meaning": "bleeding", "reading": "しゅっけつ", "sentence": "けがの出血が止まらないので病院へ行きました。"},
    {"kanji": "血", "word": "ち", "romaji": "chi", "meaning": "blood", "reading": "ち", "sentence": "転んでひざから血が出ました。"},
    {"kanji": "救助(する)", "word": "きゅうじょ(する)", "romaji": "kyuujo (suru)", "meaning": "rescue, save", "reading": "きゅうじょ(する)", "sentence": "山で遭難した人が無事に救助されました。"},
    {"kanji": "助ける", "word": "たすける", "romaji": "tasukeru", "meaning": "save, help", "reading": "たすける", "sentence": "困っている人がいたらみんなで助けましょう。"},
    {"kanji": "準備", "word": "じゅんび", "romaji": "junbi", "meaning": "preparation", "reading": "じゅんび", "sentence": "旅行の準備はもう終わりましたか。"},
    {"kanji": "備える", "word": "そなえる", "romaji": "sonaeru", "meaning": "prepare", "reading": "そなえる", "sentence": "地震に備えて水と食料を買っておきました。"},
    {"kanji": "営業", "word": "えいぎょう", "romaji": "eigyou", "meaning": "business, open (for business)", "reading": "えいぎょう", "sentence": "この店は朝十時から営業しています。"},
    {"kanji": "開閉", "word": "かいへい", "romaji": "kaihei", "meaning": "open and shut (a door)", "reading": "かいへい", "sentence": "ドアの開閉にご注意ください。"},
    {"kanji": "閉まる", "word": "しまる", "romaji": "shimaru", "meaning": "shut, close", "reading": "しまる", "sentence": "図書館は午後八時に閉まります。"},
    {"kanji": "閉める", "word": "しめる", "romaji": "shimeru", "meaning": "shut, close (something)", "reading": "しめる", "sentence": "寒いので窓を閉めてください。"},
    {"kanji": "案内", "word": "あんない", "romaji": "annai", "meaning": "guidance, information", "reading": "あんない", "sentence": "友達に京都の有名な場所を案内してもらいました。"},
    {"kanji": "案", "word": "あん", "romaji": "an", "meaning": "plan, proposal, idea", "reading": "あん", "sentence": "会議で新しい案を出しました。"},
    {"kanji": "家内", "word": "かない", "romaji": "kanai", "meaning": "my wife", "reading": "かない", "sentence": "週末は家内と買い物に行く予定です。"},
    {"kanji": "～以内", "word": "～いない", "romaji": "~inai", "meaning": "within ～", "reading": "～いない", "sentence": "レポートは三日以内に提出してください。"},
    {"kanji": "国内（の）", "word": "こくない（の）", "romaji": "kokunai (no)", "meaning": "internal, domestic", "reading": "こくない（の）", "sentence": "今年の夏は国内を旅行するつもりです。"},
    {"kanji": "内側", "word": "うちがわ", "romaji": "uchigawa", "meaning": "the inside", "reading": "うちがわ", "sentence": "黄色い線の内側でお待ちください。"},
    {"kanji": "予定", "word": "よてい", "romaji": "yotei", "meaning": "a plan", "reading": "よてい", "sentence": "日曜日の予定はまだ決まっていません。"},
    {"kanji": "予習", "word": "よしゅう", "romaji": "yoshuu", "meaning": "preparations for lessons", "reading": "よしゅう", "sentence": "明日の授業のために予習をしました。"},
    {"kanji": "予約", "word": "よやく", "romaji": "yoyaku", "meaning": "a reservation, an appointment", "reading": "よやく", "sentence": "レストランを七時に予約しました。"},
    {"kanji": "約～", "word": "やく～", "romaji": "yaku~", "meaning": "about ～", "reading": "やく～", "sentence": "駅から家まで歩いて約十分かかります。"},
    {"kanji": "禁煙", "word": "きんえん", "romaji": "kin'en", "meaning": "no smoking, give up smoking", "reading": "きんえん", "sentence": "このレストランは全席禁煙です。"},
    {"kanji": "煙", "word": "けむり", "romaji": "kemuri", "meaning": "smoke", "reading": "けむり", "sentence": "台所から白い煙が出ています。"},
    {"kanji": "本当", "word": "ほんとう", "romaji": "hontou", "meaning": "truth, true", "reading": "ほんとう", "sentence": "その話は本当ですか。"},
    {"kanji": "当～", "word": "とう～", "romaji": "tou~", "meaning": "this ～, our ～", "reading": "とう～", "sentence": "当ホテルをご利用いただき、ありがとうございます。"},
    {"kanji": "当たる", "word": "あたる", "romaji": "ataru", "meaning": "hit, win", "reading": "あたる", "sentence": "天気予報が当たって、午後から雨が降りました。"},
    {"kanji": "当たり前", "word": "あたりまえ", "romaji": "atarimae", "meaning": "natural, proper, usual", "reading": "あたりまえ", "sentence": "約束を守るのは当たり前のことです。"},
    {"kanji": "全部", "word": "ぜんぶ", "romaji": "zenbu", "meaning": "all, whole", "reading": "ぜんぶ", "sentence": "宿題を全部終わらせました。"},
    {"kanji": "全席", "word": "ぜんせき", "romaji": "zenseki", "meaning": "all seats", "reading": "ぜんせき", "sentence": "この新幹線は全席指定席です。"},
    {"kanji": "安全（な）", "word": "あんぜんな", "romaji": "anzen na", "meaning": "safe", "reading": "あんぜんな", "sentence": "ここは夜でも安全な町です。"},
    {"kanji": "客", "word": "きゃく", "romaji": "kyaku", "meaning": "a customer, guest", "reading": "きゃく", "sentence": "今日はお店にたくさんの客が来ました。"},
    {"kanji": "お客様", "word": "おきゃくさま", "romaji": "okyakusama", "meaning": "our customer", "reading": "おきゃくさま", "sentence": "お客様をお部屋にご案内しました。"},
    {"kanji": "様子", "word": "ようす", "romaji": "yousu", "meaning": "a state, look, sign", "reading": "ようす", "sentence": "彼の様子が少し変だったので心配しました。"},
    {"kanji": "～様", "word": "～さま", "romaji": "~sama", "meaning": "Mr. ～, Ms. ～", "reading": "～さま", "sentence": "田中様からお電話がありました。"},
    {"kanji": "理解", "word": "りかい", "romaji": "rikai", "meaning": "understanding", "reading": "りかい", "sentence": "先生の説明をよく理解できました。"},
    {"kanji": "解答", "word": "かいとう", "romaji": "kaitou", "meaning": "an answer", "reading": "かいとう", "sentence": "問題の解答をノートに書きました。"},
    {"kanji": "解説", "word": "かいせつ", "romaji": "kaisetsu", "meaning": "explanation", "reading": "かいせつ", "sentence": "この本の解説はとても分かりやすいです。"},
    {"kanji": "分解（する）", "word": "ぶんかい（する）", "romaji": "bunkai (suru)", "meaning": "take apart", "reading": "ぶんかい（する）", "sentence": "古い時計を分解して中を見てみました。"},
    {"kanji": "協力", "word": "きょうりょく", "romaji": "kyouryoku", "meaning": "cooperation", "reading": "きょうりょく", "sentence": "皆様のご協力をお願いいたします。"},
    {"kanji": "願う", "word": "ねがう", "romaji": "negau", "meaning": "wish", "reading": "ねがう", "sentence": "家族の健康を願っています。"},
    {"kanji": "観光", "word": "かんこう", "romaji": "kankou", "meaning": "sightseeing", "reading": "かんこう", "sentence": "夏休みに北海道へ観光に行きました。"},
    {"kanji": "観客", "word": "かんきゃく", "romaji": "kankyaku", "meaning": "audience, spectator", "reading": "かんきゃく", "sentence": "スタジアムは多くの観客でいっぱいでした。"},
    {"kanji": "動物園", "word": "どうぶつえん", "romaji": "doubutsuen", "meaning": "a zoo", "reading": "どうぶつえん", "sentence": "子供と一緒に動物園でパンダを見ました。"},
    {"kanji": "空港", "word": "くうこう", "romaji": "kuukou", "meaning": "an airport", "reading": "くうこう", "sentence": "友達を迎えに空港へ行きました。"},
    {"kanji": "～港", "word": "～こう", "romaji": "~kou", "meaning": "～ port", "reading": "～こう", "sentence": "横浜港から大きな船が出発しました。"},
    {"kanji": "港", "word": "みなと", "romaji": "minato", "meaning": "a port", "reading": "みなと", "sentence": "朝早く港で新鮮な魚を買いました。"},
    {"kanji": "遊園地", "word": "ゆうえんち", "romaji": "yuuenchi", "meaning": "an amusement park", "reading": "ゆうえんち", "sentence": "週末は友達と遊園地で遊びました。"},
    {"kanji": "遊ぶ", "word": "あそぶ", "romaji": "asobu", "meaning": "play", "reading": "あそぶ", "sentence": "公園で子供たちが楽しそうに遊んでいます。"},
    {"kanji": "美術館", "word": "びじゅつかん", "romaji": "bijutsukan", "meaning": "an art museum", "reading": "びじゅつかん", "sentence": "日曜日に新しい美術館へ行きました。"},
    {"kanji": "美人", "word": "びじん", "romaji": "bijin", "meaning": "a beautiful woman", "reading": "びじん", "sentence": "あの女優はとても美人ですね。"},
    {"kanji": "美しい", "word": "うつくしい", "romaji": "utsukushii", "meaning": "beautiful", "reading": "うつくしい", "sentence": "山の上から美しい景色が見えました。"},
    {"kanji": "美術", "word": "びじゅつ", "romaji": "bijutsu", "meaning": "(fine) art", "reading": "びじゅつ", "sentence": "大学で日本の美術について勉強しています。"},
    {"kanji": "技術", "word": "ぎじゅつ", "romaji": "gijutsu", "meaning": "technique, technology", "reading": "ぎじゅつ", "sentence": "最近の技術はとても進歩しています。"},
    {"kanji": "手術", "word": "しゅじゅつ", "romaji": "shujutsu", "meaning": "an operation", "reading": "しゅじゅつ", "sentence": "祖父の手術は無事に成功しました。"},
    {"kanji": "神経質（な）", "word": "しんけいしつ（な）", "romaji": "shinkeishitsu (na)", "meaning": "worry about details", "reading": "しんけいしつ（な）", "sentence": "彼は細かいことに少し神経質なところがあります。"},
    {"kanji": "神社", "word": "じんじゃ", "romaji": "jinja", "meaning": "a shrine", "reading": "じんじゃ", "sentence": "お正月に家族と神社へ行きました。"},
    {"kanji": "神様", "word": "かみさま", "romaji": "kamisama", "meaning": "a god", "reading": "かみさま", "sentence": "試験に合格するように神様にお願いしました。"},
    {"kanji": "～寺", "word": "～じ", "romaji": "~ji", "meaning": "～ Temple", "reading": "～じ", "sentence": "京都で金閣寺を見学しました。"},
    {"kanji": "お寺", "word": "おてら", "romaji": "otera", "meaning": "a temple", "reading": "おてら", "sentence": "この町には古いお寺がたくさんあります。"},
    {"kanji": "市役所", "word": "しやくしょ", "romaji": "shiyakusho", "meaning": "the city office", "reading": "しやくしょ", "sentence": "引っ越しの手続きをしに市役所へ行きました。"},
    {"kanji": "役に立つ", "word": "やくにたつ", "romaji": "yaku ni tatsu", "meaning": "useful", "reading": "やくにたつ", "sentence": "この辞書は日本語の勉強にとても役に立ちます。"},
    {"kanji": "役員", "word": "やくいん", "romaji": "yakuin", "meaning": "the board of the directors", "reading": "やくいん", "sentence": "来週、会社の役員会議があります。"},
    {"kanji": "郵便", "word": "ゆうびん", "romaji": "yuubin", "meaning": "mail (service)", "reading": "ゆうびん", "sentence": "書類を郵便で送りました。"},
    {"kanji": "郵便局", "word": "ゆうびんきょく", "romaji": "yuubinkyoku", "meaning": "a post office", "reading": "ゆうびんきょく", "sentence": "郵便局で切手を買いました。"},
    {"kanji": "薬局", "word": "やっきょく", "romaji": "yakkyoku", "meaning": "a drugstore", "reading": "やっきょく", "sentence": "病院の帰りに薬局で薬をもらいました。"},
    {"kanji": "交番", "word": "こうばん", "romaji": "kouban", "meaning": "a police box", "reading": "こうばん", "sentence": "道に迷ったので交番で道を聞きました。"},
    {"kanji": "交通", "word": "こうつう", "romaji": "koutsuu", "meaning": "traffic, transportation", "reading": "こうつう", "sentence": "この辺りは交通が便利です。"},
    {"kanji": "交換", "word": "こうかん", "romaji": "koukan", "meaning": "exchange", "reading": "こうかん", "sentence": "新しい友達と連絡先を交換しました。"},
    {"kanji": "差", "word": "さ", "romaji": "sa", "meaning": "difference", "reading": "さ", "sentence": "二つの商品の値段には大きな差があります。"},
    {"kanji": "差し出す", "word": "さしだす", "romaji": "sashidasu", "meaning": "submit, hold out", "reading": "さしだす", "sentence": "受付でパスポートを差し出しました。"},
    {"kanji": "差出人", "word": "さしだしにん", "romaji": "sashidashinin", "meaning": "the sender", "reading": "さしだしにん", "sentence": "封筒の裏に差出人の住所を書いてください。"},
    {"kanji": "交差点", "word": "こうさてん", "romaji": "kousaten", "meaning": "a crossing, an intersection", "reading": "こうさてん", "sentence": "次の交差点を右に曲がってください。"},
    {"kanji": "点数", "word": "てんすう", "romaji": "tensuu", "meaning": "a score, mark", "reading": "てんすう", "sentence": "今度のテストで良い点数を取りたいです。"},
    {"kanji": "～点", "word": "～てん", "romaji": "~ten", "meaning": "～ points", "reading": "～てん", "sentence": "数学の試験で九十点を取りました。"},
    {"kanji": "歩道橋", "word": "ほどうきょう", "romaji": "hodoukyou", "meaning": "a pedestrian bridge", "reading": "ほどうきょう", "sentence": "歩道橋を渡って向こう側へ行きます。"},
    {"kanji": "橋", "word": "はし", "romaji": "hashi", "meaning": "a bridge", "reading": "はし", "sentence": "川に長い橋がかかっています。"},
    {"kanji": "公園", "word": "こうえん", "romaji": "kouen", "meaning": "a park", "reading": "こうえん", "sentence": "毎朝、近くの公園を散歩しています。"},
    {"kanji": "受信（する）", "word": "じゅしん（する）", "romaji": "jushin (suru)", "meaning": "receive (a message)", "reading": "じゅしん（する）", "sentence": "今朝、会社からのメールを受信しました。"},
    {"kanji": "受験（する）", "word": "じゅけん（する）", "romaji": "juken (suru)", "meaning": "take an exam", "reading": "じゅけん（する）", "sentence": "来年、日本の大学を受験する予定です。"},
    {"kanji": "受ける", "word": "うける", "romaji": "ukeru", "meaning": "receive", "reading": "うける", "sentence": "来月、日本語能力試験を受けます。"},
    {"kanji": "付ける", "word": "つける", "romaji": "tsukeru", "meaning": "put on, join, add", "reading": "つける", "sentence": "パンにバターを付けて食べました。"},
    {"kanji": "受付", "word": "うけつけ", "romaji": "uketsuke", "meaning": "accept, a reception desk", "reading": "うけつけ", "sentence": "病院に着いたら、まず受付で名前を言ってください。"},
    {"kanji": "付く", "word": "つく", "romaji": "tsuku", "meaning": "stick to", "reading": "つく", "sentence": "白いシャツにソースが付いてしまいました。"},
    {"kanji": "科学", "word": "かがく", "romaji": "kagaku", "meaning": "science", "reading": "かがく", "sentence": "弟は科学の本を読むのが好きです。"},
    {"kanji": "外科", "word": "げか", "romaji": "geka", "meaning": "surgery", "reading": "げか", "sentence": "足をけがしたので外科へ行きました。"},
    {"kanji": "内科", "word": "ないか", "romaji": "naika", "meaning": "internal medicine", "reading": "ないか", "sentence": "熱があるので内科で診てもらいました。"},
    {"kanji": "教科書", "word": "きょうかしょ", "romaji": "kyoukasho", "meaning": "a textbook", "reading": "きょうかしょ", "sentence": "教科書の二十ページを開いてください。"},
    {"kanji": "耳鼻科", "word": "じびか", "romaji": "jibika", "meaning": "ear, nose and throat medicine", "reading": "じびか", "sentence": "花粉症がひどいので耳鼻科へ行きました。"},
    {"kanji": "鼻", "word": "はな", "romaji": "hana", "meaning": "a nose", "reading": "はな", "sentence": "風邪をひいて鼻が詰まっています。"},
    {"kanji": "婦人", "word": "ふじん", "romaji": "fujin", "meaning": "a woman", "reading": "ふじん", "sentence": "デパートの三階は婦人服売り場です。"},
    {"kanji": "産婦人科", "word": "さんふじんか", "romaji": "sanfujinka", "meaning": "ob/gyn (子どもを産むための病院)", "reading": "さんふじんか", "sentence": "姉は昨日、産婦人科で元気な赤ちゃんを産みました。"},
    {"kanji": "主婦", "word": "しゅふ", "romaji": "shufu", "meaning": "a housewife", "reading": "しゅふ", "sentence": "母は毎日忙しい主婦です。"},
    {"kanji": "形式", "word": "けいしき", "romaji": "keishiki", "meaning": "form", "reading": "けいしき", "sentence": "試験の形式が今年から変わりました。"},
    {"kanji": "図形", "word": "ずけい", "romaji": "zukei", "meaning": "a figure, diagram", "reading": "ずけい", "sentence": "数学の授業で図形の問題を解きました。"},
    {"kanji": "整形外科", "word": "せいけいげか", "romaji": "seikeigeka", "meaning": "orthopedic surgery", "reading": "せいけいげか", "sentence": "腰が痛いので整形外科に通っています。"},
    {"kanji": "人形", "word": "にんぎょう", "romaji": "ningyou", "meaning": "a doll", "reading": "にんぎょう", "sentence": "お土産にきれいな日本人形を買いました。"},
    {"kanji": "形", "word": "かたち", "romaji": "katachi", "meaning": "a shape, form", "reading": "かたち", "sentence": "この雲は犬の形に見えます。"},
    {"kanji": "骨折（する）", "word": "こっせつ（する）", "romaji": "kossetsu (suru)", "meaning": "break a bone", "reading": "こっせつ（する）", "sentence": "スキーで転んで腕を骨折しました。"},
    {"kanji": "骨", "word": "ほね", "romaji": "hone", "meaning": "a bone", "reading": "ほね", "sentence": "魚の骨を取ってから食べてください。"},
    {"kanji": "右折（する）", "word": "うせつ（する）", "romaji": "usetsu (suru)", "meaning": "turn right", "reading": "うせつ（する）", "sentence": "次の信号を右折してください。"},
    {"kanji": "左折（する）", "word": "させつ（する）", "romaji": "sasetsu (suru)", "meaning": "turn left", "reading": "させつ（する）", "sentence": "この交差点は左折禁止です。"},
    {"kanji": "折る", "word": "おる", "romaji": "oru", "meaning": "fold, break", "reading": "おる", "sentence": "紙を半分に折ってください。"},
    {"kanji": "折り紙", "word": "おりがみ", "romaji": "origami", "meaning": "Origami, folding paper", "reading": "おりがみ", "sentence": "折り紙で鶴を折るのが得意です。"},
    {"kanji": "折れる", "word": "おれる", "romaji": "oreru", "meaning": "be folded, be broken", "reading": "おれる", "sentence": "強い風で木の枝が折れました。"},
    {"kanji": "困る", "word": "こまる", "romaji": "komaru", "meaning": "be in trouble", "reading": "こまる", "sentence": "財布を忘れて困っています。"},
    {"kanji": "消防", "word": "しょうぼう", "romaji": "shoubou", "meaning": "fire fighting", "reading": "しょうぼう", "sentence": "火事が起きて消防車がすぐに来ました。"},
    {"kanji": "消える", "word": "きえる", "romaji": "kieru", "meaning": "go away, disappear", "reading": "きえる", "sentence": "突然、部屋の電気が消えました。"},
    {"kanji": "消す", "word": "けす", "romaji": "kesu", "meaning": "put out, turn off, erase", "reading": "けす", "sentence": "部屋を出るときは電気を消してください。"},
    {"kanji": "消しゴム", "word": "けしゴム", "romaji": "keshigomu", "meaning": "an eraser", "reading": "けしゴム", "sentence": "間違えた字を消しゴムで消しました。"},
    {"kanji": "予防（する）", "word": "よぼう（する）", "romaji": "yobou (suru)", "meaning": "prevent", "reading": "よぼう（する）", "sentence": "手洗いで風邪を予防しましょう。"},
    {"kanji": "防ぐ", "word": "ふせぐ", "romaji": "fusegu", "meaning": "protect, keep away", "reading": "ふせぐ", "sentence": "事故を防ぐためにルールを守りましょう。"},
    {"kanji": "救急車", "word": "きゅうきゅうしゃ", "romaji": "kyuukyuusha", "meaning": "an ambulance", "reading": "きゅうきゅうしゃ", "sentence": "誰かが倒れたので救急車を呼びました。"},
    {"kanji": "救う", "word": "すくう", "romaji": "sukuu", "meaning": "save, rescue, relieve", "reading": "すくう", "sentence": "医者は多くの人の命を救っています。"},
    {"kanji": "警官", "word": "けいかん", "romaji": "keikan", "meaning": "a police officer", "reading": "けいかん", "sentence": "駅の前で警官が道を案内していました。"},
    {"kanji": "警察", "word": "けいさつ", "romaji": "keisatsu", "meaning": "the police", "reading": "けいさつ", "sentence": "自転車を盗まれたので警察に連絡しました。"},
    {"kanji": "警察署", "word": "けいさつしょ", "romaji": "keisatsusho", "meaning": "a police station", "reading": "けいさつしょ", "sentence": "拾った財布を警察署に届けました。"},
    {"kanji": "事故", "word": "じこ", "romaji": "jiko", "meaning": "an accident", "reading": "じこ", "sentence": "事故のために電車が遅れています。"},
    {"kanji": "故障", "word": "こしょう", "romaji": "koshou", "meaning": "a breakdown", "reading": "こしょう", "sentence": "エアコンが故障して動きません。"},
    {"kanji": "故～", "word": "こ～", "romaji": "ko~", "meaning": "the late Mr. / Ms. ～", "reading": "こ～", "sentence": "この絵は故山田先生の作品です。"},
    {"kanji": "伝言", "word": "でんごん", "romaji": "dengon", "meaning": "a message", "reading": "でんごん", "sentence": "鈴木さんからの伝言を預かっています。"},
    {"kanji": "伝える", "word": "つたえる", "romaji": "tsutaeru", "meaning": "tell, give a message", "reading": "つたえる", "sentence": "田中さんによろしくとお伝えください。"},
    {"kanji": "手伝う", "word": "てつだう", "romaji": "tetsudau", "meaning": "help", "reading": "てつだう", "sentence": "母の料理を手伝いました。"},
    {"kanji": "黄色", "word": "きいろ", "romaji": "kiiro", "meaning": "yellow (noun)", "reading": "きいろ", "sentence": "私が一番好きな色は黄色です。"},
    {"kanji": "黄色い", "word": "きいろい", "romaji": "kiiroi", "meaning": "yellow (adjective)", "reading": "きいろい", "sentence": "庭にきれいな黄色い花が咲いています。"},
    {"kanji": "絵画", "word": "かいが", "romaji": "kaiga", "meaning": "a picture, painting", "reading": "かいが", "sentence": "美術館で有名な絵画を見ました。"},
    {"kanji": "絵", "word": "え", "romaji": "e", "meaning": "a picture, painting", "reading": "え", "sentence": "妹は絵を描くのがとても上手です。"},
    {"kanji": "絵本", "word": "えほん", "romaji": "ehon", "meaning": "a picture book", "reading": "えほん", "sentence": "寝る前に子供に絵本を読んであげます。"},
    {"kanji": "～組", "word": "～くみ", "romaji": "~kumi", "meaning": "a pair of ～", "reading": "～くみ", "sentence": "二人一組になって練習してください。"},
    {"kanji": "番組", "word": "ばんぐみ", "romaji": "bangumi", "meaning": "a program", "reading": "ばんぐみ", "sentence": "毎週日曜日にこのテレビ番組を見ています。"},
    {"kanji": "組む", "word": "くむ", "romaji": "kumu", "meaning": "cross, join forces", "reading": "くむ", "sentence": "彼は腕を組んで考え込んでいます。"},
    {"kanji": "組み立てる", "word": "くみたてる", "romaji": "kumitateru", "meaning": "put together", "reading": "くみたてる", "sentence": "買ってきた本棚を自分で組み立てました。"},
    {"kanji": "約束", "word": "やくそく", "romaji": "yakusoku", "meaning": "a promise, an appointment", "reading": "やくそく", "sentence": "明日は友達と映画を見る約束があります。"},
    {"kanji": "～束", "word": "～たば", "romaji": "~taba", "meaning": "a bundle of ～ / a bunch of ～", "reading": "～たば", "sentence": "スーパーでほうれん草を一束買いました。"},
    {"kanji": "花束", "word": "はなたば", "romaji": "hanataba", "meaning": "a bunch of flowers", "reading": "はなたば", "sentence": "母の誕生日にきれいな花束を贈りました。"},
    {"kanji": "授業", "word": "じゅぎょう", "romaji": "jugyou", "meaning": "a class, lessons", "reading": "じゅぎょう", "sentence": "日本語の授業は九時から始まります。"},
    {"kanji": "教授", "word": "きょうじゅ", "romaji": "kyouju", "meaning": "a professor", "reading": "きょうじゅ", "sentence": "大学の教授に論文の相談をしました。"},
    {"kanji": "渡る", "word": "わたる", "romaji": "wataru", "meaning": "cross over", "reading": "わたる", "sentence": "信号が青になってから道を渡ってください。"},
    {"kanji": "渡す", "word": "わたす", "romaji": "watasu", "meaning": "hand over, transfer", "reading": "わたす", "sentence": "友達に誕生日プレゼントを渡しました。"},
    {"kanji": "昔", "word": "むかし", "romaji": "mukashi", "meaning": "the past, long ago", "reading": "むかし", "sentence": "昔、この辺りは静かな森でした。"},
    {"kanji": "必要(な)", "word": "ひつよう(な)", "romaji": "hitsuyou (na)", "meaning": "necessary", "reading": "ひつよう(な)", "sentence": "旅行に必要なものを準備しました。"},
    {"kanji": "重要(な)", "word": "じゅうよう(な)", "romaji": "juuyou (na)", "meaning": "important", "reading": "じゅうよう(な)", "sentence": "これはとても重要な会議です。"},
    {"kanji": "要る", "word": "いる", "romaji": "iru", "meaning": "need", "reading": "いる", "sentence": "ビザを申請するにはパスポートが要ります。"},
    {"kanji": "冷房", "word": "れいぼう", "romaji": "reibou", "meaning": "air conditioner (cooling)", "reading": "れいぼう", "sentence": "暑いので冷房をつけましょう。"},
    {"kanji": "冷たい", "word": "つめたい", "romaji": "tsumetai", "meaning": "cold", "reading": "つめたい", "sentence": "冷たい水が飲みたいです。"},
    {"kanji": "(~を)冷やす", "word": "ひやす", "romaji": "hiyasu", "meaning": "cool, chill", "reading": "ひやす", "sentence": "ビールを冷蔵庫で冷やしておきました。"},
    {"kanji": "(~が)冷える", "word": "ひえる", "romaji": "hieru", "meaning": "become cold/chilly", "reading": "ひえる", "sentence": "今夜は急に冷えてきましたね。"},
    {"kanji": "(~が)冷める", "word": "さめる", "romaji": "sameru", "meaning": "cool down", "reading": "さめる", "sentence": "スープが冷めないうちに食べてください。"},
    {"kanji": "(~を)冷ます", "word": "さます", "romaji": "samasu", "meaning": "cool something down", "reading": "さます", "sentence": "熱いお茶を少し冷ましてから飲みます。"},
    {"kanji": "冷蔵庫", "word": "れいぞうこ", "romaji": "reizouko", "meaning": "a refrigerator", "reading": "れいぞうこ", "sentence": "牛乳を冷蔵庫に入れてください。"},
    {"kanji": "冷凍庫", "word": "れいとうこ", "romaji": "reitouko", "meaning": "a freezer", "reading": "れいとうこ", "sentence": "アイスクリームは冷凍庫に入っています。"},
    {"kanji": "凍る", "word": "こおる", "romaji": "kooru", "meaning": "freeze", "reading": "こおる", "sentence": "寒すぎて湖の水が凍りました。"},
    {"kanji": "金庫", "word": "きんこ", "romaji": "kinko", "meaning": "a safe, a cash box", "reading": "きんこ", "sentence": "大切な書類は金庫にしまっています。"},
    {"kanji": "車庫", "word": "しゃこ", "romaji": "shako", "meaning": "a garage", "reading": "しゃこ", "sentence": "車を車庫に入れました。"},
    {"kanji": "召し上がる", "word": "めしあがる", "romaji": "meshiagaru", "meaning": "eat (尊敬語)", "reading": "めしあがる", "sentence": "どうぞケーキを召し上がってください。"},
    {"kanji": "保存する", "word": "ほぞんする", "romaji": "hozon suru", "meaning": "preserve", "reading": "ほぞんする", "sentence": "作成したファイルをパソコンに保存しました。"},
    {"kanji": "ご存じです", "word": "ごぞんじです", "romaji": "gozonji desu", "meaning": "know (尊敬語)", "reading": "ごぞんじです", "sentence": "田中先生の連絡先をご存じですか。"},
    {"kanji": "存じません", "word": "ぞんじません", "romaji": "zonjimasen", "meaning": "I don't know (謙譲語)", "reading": "ぞんじません", "sentence": "申し訳ありませんが、その件については存じません。"},
    {"kanji": "必死(に)", "word": "ひっし(に)", "romaji": "hisshi (ni)", "meaning": "desperate(ly)", "reading": "ひっし(に)", "sentence": "試験に合格するために必死に勉強しました。"},
    {"kanji": "必ず", "word": "かならず", "romaji": "kanarazu", "meaning": "always, certainly", "reading": "かならず", "sentence": "明日は必ず時間どおりに来てください。"},
    {"kanji": "費用", "word": "ひよう", "romaji": "hiyou", "meaning": "an expense, cost", "reading": "ひよう", "sentence": "留学にはかなりの費用がかかります。"},
    {"kanji": "消費者", "word": "しょうひしゃ", "romaji": "shouhisha", "meaning": "consumers", "reading": "しょうひしゃ", "sentence": "消費者の意見を参考にして商品を作りました。"},
    {"kanji": "旅費", "word": "りょひ", "romaji": "ryohi", "meaning": "travelling expenses", "reading": "りょひ", "sentence": "出張の旅費は会社が負担します。"},
    {"kanji": "会費", "word": "かいひ", "romaji": "kaihi", "meaning": "a membership fee", "reading": "かいひ", "sentence": "毎月ジムの会費を払っています。"},
    {"kanji": "期間", "word": "きかん", "romaji": "kikan", "meaning": "a period of time", "reading": "きかん", "sentence": "申し込み期間は今月の末までです。"},
    {"kanji": "定期券", "word": "ていきけん", "romaji": "teikiken", "meaning": "a commuter pass", "reading": "ていきけん", "sentence": "駅で電車の定期券を買いました。"},
    {"kanji": "長期", "word": "ちょうき", "romaji": "chouki", "meaning": "a long period", "reading": "ちょうき", "sentence": "夏に長期の休みを取る予定です。"},
    {"kanji": "短期", "word": "たんき", "romaji": "tanki", "meaning": "a short period", "reading": "たんき", "sentence": "短期のアルバイトを探しています。"},
    {"kanji": "期限", "word": "きげん", "romaji": "kigen", "meaning": "a time limit", "reading": "きげん", "sentence": "レポートの提出期限は金曜日です。"},
    {"kanji": "ごみ袋", "word": "ごみぶくろ", "romaji": "gomibukuro", "meaning": "a garbage bag", "reading": "ごみぶくろ", "sentence": "スーパーでごみ袋を買ってきました。"},
    {"kanji": "手袋", "word": "てぶくろ", "romaji": "tebukuro", "meaning": "gloves", "reading": "てぶくろ", "sentence": "寒いので手袋をはめて出かけます。"},
    {"kanji": "足袋", "word": "たび", "romaji": "tabi", "meaning": "traditional Japanese socks", "reading": "たび", "sentence": "着物を着るときは白い足袋をはきます。"},
    {"kanji": "混雑", "word": "こんざつ", "romaji": "konzatsu", "meaning": "congestion", "reading": "こんざつ", "sentence": "朝の電車はとても混雑しています。"},
    {"kanji": "混ぜる", "word": "まぜる", "romaji": "mazeru", "meaning": "mix", "reading": "まぜる", "sentence": "ボウルに卵と牛乳を入れてよく混ぜてください。"},
    {"kanji": "混む", "word": "こむ", "romaji": "komu", "meaning": "get crowded", "reading": "こむ", "sentence": "週末は高速道路が混みます。"},
    {"kanji": "(~を)焼く", "word": "やく", "romaji": "yaku", "meaning": "roast, grill", "reading": "やく", "sentence": "毎朝トースターでパンを焼きます。"},
    {"kanji": "(~が)焼ける", "word": "やける", "romaji": "yakeru", "meaning": "be burnt/baked", "reading": "やける", "sentence": "おいしいクッキーが焼けました。"},
    {"kanji": "表", "word": "ひょう", "romaji": "hyou", "meaning": "a table in documents", "reading": "ひょう", "sentence": "アンケートの結果を表にまとめました。"},
    {"kanji": "表面", "word": "ひょうめん", "romaji": "hyoumen", "meaning": "a surface", "reading": "ひょうめん", "sentence": "机の表面に傷がついています。"},
    {"kanji": "発表", "word": "はっぴょう", "romaji": "happyou", "meaning": "an announcement", "reading": "はっぴょう", "sentence": "来週の授業で研究の発表をします。"},
    {"kanji": "代表", "word": "だいひょう", "romaji": "daihyou", "meaning": "a representative", "reading": "だいひょう", "sentence": "クラスの代表としてスピーチをしました。"},
    {"kanji": "表", "word": "おもて", "romaji": "omote", "meaning": "a surface, face", "reading": "おもて", "sentence": "はがきの表に住所と名前を書きます。"},
    {"kanji": "表す", "word": "あらわす", "romaji": "arawasu", "meaning": "show, express", "reading": "あらわす", "sentence": "自分の気持ちを言葉で表すのは難しいです。"},
    {"kanji": "裏", "word": "うら", "romaji": "ura", "meaning": "the reverse/back", "reading": "うら", "sentence": "紙の裏にもメモが書いてあります。"},
    {"kanji": "裏返す", "word": "うらがえす", "romaji": "uragaesu", "meaning": "turn ~ over", "reading": "うらがえす", "sentence": "魚が焼けたら裏返してください。"},
    {"kanji": "留学", "word": "りゅうがく", "romaji": "ryuugaku", "meaning": "studying abroad", "reading": "りゅうがく", "sentence": "来年、日本へ留学するつもりです。"},
    {"kanji": "保留", "word": "ほりゅう", "romaji": "horyuu", "meaning": "reservation, suspension", "reading": "ほりゅう", "sentence": "その計画はいったん保留になりました。"},
    {"kanji": "留守番", "word": "るすばん", "romaji": "rusuban", "meaning": "staying at home", "reading": "るすばん", "sentence": "両親が買い物に行っている間、私が留守番をします。"},
    {"kanji": "書留", "word": "かきとめ", "romaji": "kakitome", "meaning": "registered mail", "reading": "かきとめ", "sentence": "大切な書類なので書留で送りました。"},
    {"kanji": "守備", "word": "しゅび", "romaji": "shubi", "meaning": "defense", "reading": "しゅび", "sentence": "あのチームは守備がとても強いです。"},
    {"kanji": "留守", "word": "るす", "romaji": "rusu", "meaning": "absence from home", "reading": "るす", "sentence": "電話をかけましたが、留守のようでした。"},
    {"kanji": "守る", "word": "まもる", "romaji": "mamoru", "meaning": "protect", "reading": "まもる", "sentence": "約束やルールはしっかり守りましょう。"},
    {"kanji": "濃い", "word": "こい", "romaji": "koi", "meaning": "dark, dense, thick", "reading": "こい", "sentence": "私は濃いコーヒーが好きです。"},
    {"kanji": "薄い", "word": "うすい", "romaji": "usui", "meaning": "thin, light, weak", "reading": "うすい", "sentence": "このスープは少し味が薄いです。"},
    {"kanji": "部分", "word": "ぶぶん", "romaji": "bubun", "meaning": "part", "reading": "ぶぶん", "sentence": "わからない部分に線を引いてください。"},
    {"kanji": "学部", "word": "がくぶ", "romaji": "gakubu", "meaning": "faculty", "reading": "がくぶ", "sentence": "大学では経済学部に所属しています。"},
    {"kanji": "部長", "word": "ぶちょう", "romaji": "buchou", "meaning": "department head, manager", "reading": "ぶちょう", "sentence": "部長に報告書を提出しました。"},
    {"kanji": "部屋", "word": "へや", "romaji": "heya", "meaning": "a room", "reading": "へや", "sentence": "自分の部屋をきれいに掃除しました。"},
    {"kanji": "数字", "word": "すうじ", "romaji": "suuji", "meaning": "number", "reading": "すうじ", "sentence": "正しい数字を記入してください。"},
    {"kanji": "数学", "word": "すうがく", "romaji": "suugaku", "meaning": "mathematics", "reading": "すうがく", "sentence": "学生のころ、数学が得意でした。"},
    {"kanji": "数", "word": "かず", "romaji": "kazu", "meaning": "a number", "reading": "かず", "sentence": "参加者の数を確認しましょう。"},
    {"kanji": "数える", "word": "かぞえる", "romaji": "kazoeru", "meaning": "count", "reading": "かぞえる", "sentence": "箱の中にあるりんごの数を数えました。"},
    {"kanji": "件名", "word": "けんめい", "romaji": "kenmei", "meaning": "subject", "reading": "けんめい", "sentence": "メールの件名に名前を書いてください。"},
    {"kanji": "事件", "word": "じけん", "romaji": "jiken", "meaning": "an incident, an event", "reading": "じけん", "sentence": "昨日、駅の近くで大きな事件がありました。"},
    {"kanji": "用件", "word": "ようけん", "romaji": "youken", "meaning": "a business matter", "reading": "ようけん", "sentence": "急ぎの用件があるので電話をしました。"},
    {"kanji": "再入国", "word": "さいにゅうこく", "romaji": "sainyuukoku", "meaning": "reentering a country", "reading": "さいにゅうこく", "sentence": "一時帰国の前に再入国の手続きを確認しました。"},
    {"kanji": "再ダイヤル", "word": "さいダイヤル", "romaji": "saidaiyaru", "meaning": "redialing", "reading": "さいダイヤル", "sentence": "話し中だったので、少し待ってから再ダイヤルしました。"},
    {"kanji": "再生", "word": "さいせい", "romaji": "saisei", "meaning": "recycling, play (a DVD etc)", "reading": "さいせい", "sentence": "このボタンを押すと動画が再生されます。"},
    {"kanji": "再来週", "word": "さらいしゅう", "romaji": "saraishuu", "meaning": "the week after next", "reading": "さらいしゅう", "sentence": "再来週の月曜日にテストがあります。"},
    {"kanji": "接続", "word": "せつぞく", "romaji": "setsuzoku", "meaning": "connection", "reading": "せつぞく", "sentence": "インターネットへの接続が不安定です。"},
    {"kanji": "面接", "word": "めんせつ", "romaji": "mensetsu", "meaning": "an interview", "reading": "めんせつ", "sentence": "明日、アルバイトの面接があります。"},
    {"kanji": "(~が)続く", "word": "つづく", "romaji": "tsuzuku", "meaning": "continue, last", "reading": "つづく", "sentence": "今週はずっと雨の日が続いています。"},
    {"kanji": "(~を)続ける", "word": "つづける", "romaji": "tsuzukeru", "meaning": "continue, repeat", "reading": "つづける", "sentence": "毎日日本語の勉強を続けています。"},
    {"kanji": "表示", "word": "ひょうじ", "romaji": "hyouji", "meaning": "indication, expression", "reading": "ひょうじ", "sentence": "画面にエラーメッセージが表示されました。"},
    {"kanji": "指示", "word": "しじ", "romaji": "shiji", "meaning": "a direction, instruction", "reading": "しじ", "sentence": "係員の指示に従って並んでください。"},
    {"kanji": "示す", "word": "しめす", "romaji": "shimesu", "meaning": "show, point out", "reading": "しめす", "sentence": "地図で場所を示して説明しました。"},
    {"kanji": "(~が)戻る", "word": "もどる", "romaji": "modoru", "meaning": "return, go back", "reading": "もどる", "sentence": "忘れ物を取ったあと、すぐ席に戻りました。"},
    {"kanji": "(~を)戻す", "word": "もどす", "romaji": "modosu", "meaning": "return, put back", "reading": "もどす", "sentence": "読み終わった本を元の棚に戻してください。"},
    {"kanji": "完了", "word": "かんりょう", "romaji": "kanryou", "meaning": "completion", "reading": "かんりょう", "sentence": "手続きが無事に完了しました。"},
    {"kanji": "完全(な)", "word": "かんぜん(な)", "romaji": "kanzen (na)", "meaning": "perfect, complete", "reading": "かんぜん(な)", "sentence": "風邪が完全に治りました。"},
    {"kanji": "了解", "word": "りょうかい", "romaji": "ryoukai", "meaning": "understanding, agreement", "reading": "りょうかい", "sentence": "変更の件、了解しました。"},
    {"kanji": "修了", "word": "しゅうりょう", "romaji": "shuuryou", "meaning": "end, expiration", "reading": "しゅうりょう", "sentence": "日本語コースを修了して証明書をもらいました。"},
    {"kanji": "登録", "word": "とうろく", "romaji": "touroku", "meaning": "registration", "reading": "とうろく", "sentence": "新しいアプリにメールアドレスを登録しました。"},
    {"kanji": "登山", "word": "とざん", "romaji": "tozan", "meaning": "mountain climbing", "reading": "とざん", "sentence": "父の趣味は登山です。"},
    {"kanji": "登る", "word": "のぼる", "romaji": "noboru", "meaning": "climb", "reading": "のぼる", "sentence": "夏休みに富士山に登りました。"},
    {"kanji": "記録", "word": "きろく", "romaji": "kiroku", "meaning": "a record", "reading": "きろく", "sentence": "毎日の運動の記録をつけています。"},
    {"kanji": "録音", "word": "ろくおん", "romaji": "rokuon", "meaning": "recording sound", "reading": "ろくおん", "sentence": "発音を確認するために自分の声を録音しました。"},
    {"kanji": "録画", "word": "ろくが", "romaji": "rokuga", "meaning": "recording video", "reading": "ろくが", "sentence": "好きなドラマを録画しておきました。"},
    {"kanji": "教育", "word": "きょういく", "romaji": "kyouiku", "meaning": "education", "reading": "きょういく", "sentence": "子どもの教育についてよく話し合っています。"},
    {"kanji": "育つ", "word": "そだつ", "romaji": "sodatsu", "meaning": "grow", "reading": "そだつ", "sentence": "私は自然豊かな町で育ちました。"},
    {"kanji": "育てる", "word": "そだてる", "romaji": "sodateru", "meaning": "raise, bring up", "reading": "そだてる", "sentence": "庭でトマトを育てています。"},
    {"kanji": "種類", "word": "しゅるい", "romaji": "shurui", "meaning": "type, kind", "reading": "しゅるい", "sentence": "この店にはいろいろな種類のパンがあります。"},
    {"kanji": "種", "word": "たね", "romaji": "tane", "meaning": "a seed", "reading": "たね", "sentence": "春になったので花の種をまきました。"},
    {"kanji": "書類", "word": "しょるい", "romaji": "shorui", "meaning": "a document", "reading": "しょるい", "sentence": "必要な書類をすべてそろえました。"},
    {"kanji": "分類", "word": "ぶんるい", "romaji": "bunrui", "meaning": "classification", "reading": "ぶんるい", "sentence": "ごみを燃えるごみと燃えないごみに分類します。"},
    {"kanji": "人類", "word": "じんるい", "romaji": "jinrui", "meaning": "the human race", "reading": "じんるい", "sentence": "環境問題は人類全体の課題です。"},
    {"kanji": "教師", "word": "きょうし", "romaji": "kyoushi", "meaning": "a teacher", "reading": "きょうし", "sentence": "将来は高校の英語の教師になりたいです。"},
    {"kanji": "医師", "word": "いし", "romaji": "ishi", "meaning": "a doctor", "reading": "いし", "sentence": "体調が悪いので医師に相談しました。"},
    {"kanji": "看護師", "word": "かんごし", "romaji": "kangoshi", "meaning": "a nurse", "reading": "かんごし", "sentence": "病院の看護師さんがとても親切でした。"},
    {"kanji": "夫妻", "word": "ふさい", "romaji": "fusai", "meaning": "husband & wife", "reading": "ふさい", "sentence": "山田夫妻をパーティーに招待しました。"},
    {"kanji": "妻", "word": "つま", "romaji": "tsuma", "meaning": "wife", "reading": "つま", "sentence": "週末は妻と一緒に映画を見に行きました。"},
    {"kanji": "乗馬", "word": "じょうば", "romaji": "jouba", "meaning": "horse riding", "reading": "じょうば", "sentence": "牧場で初めて乗馬を体験しました。"},
    {"kanji": "馬", "word": "うま", "romaji": "uma", "meaning": "a horse", "reading": "うま", "sentence": "広い草原を馬が走っています。"},
    {"kanji": "石けん", "word": "せっけん", "romaji": "sekken", "meaning": "soap", "reading": "せっけん", "sentence": "外から帰ったら石けんで手を洗いましょう。"},
    {"kanji": "石", "word": "いし", "romaji": "ishi", "meaning": "stone", "reading": "いし", "sentence": "川辺できれいな丸い石を拾いました。"},
    {"kanji": "砂糖", "word": "さとう", "romaji": "satou", "meaning": "sugar", "reading": "さとう", "sentence": "コーヒーに砂糖を少し入れました。"},
    {"kanji": "砂", "word": "すな", "romaji": "suna", "meaning": "sand", "reading": "すな", "sentence": "靴の中に砂が入ってしまいました。"},
    {"kanji": "食塩", "word": "しょくえん", "romaji": "shokuen", "meaning": "table salt", "reading": "しょくえん", "sentence": "食塩のとりすぎに気をつけています。"},
    {"kanji": "塩", "word": "しお", "romaji": "shio", "meaning": "salt", "reading": "しお", "sentence": "スープに塩を少し足してください。"},
    {"kanji": "しょう油", "word": "しょうゆ", "romaji": "shouyu", "meaning": "soy sauce", "reading": "しょうゆ", "sentence": "刺身にしょう油をつけて食べます。"},
    {"kanji": "石油", "word": "せきゆ", "romaji": "sekiyu", "meaning": "oil, petroleum", "reading": "せきゆ", "sentence": "日本は多くの石油を輸入しています。"},
    {"kanji": "灯油", "word": "とうゆ", "romaji": "touyu", "meaning": "kerosene", "reading": "とうゆ", "sentence": "冬のためにストーブの灯油を買いました。"},
    {"kanji": "油", "word": "あぶら", "romaji": "abura", "meaning": "oil", "reading": "あぶら", "sentence": "フライパンに油を引いて野菜を炒めます。"},
    {"kanji": "緑茶", "word": "りょくちゃ", "romaji": "ryokucha", "meaning": "green tea", "reading": "りょくちゃ", "sentence": "食後に温かい緑茶を飲みました。"},
    {"kanji": "緑(色)", "word": "みどり(いろ)", "romaji": "midori(iro)", "meaning": "green colour", "reading": "みどり(いろ)", "sentence": "春になると山の緑色がきれいです。"},
    {"kanji": "紅茶", "word": "こうちゃ", "romaji": "koucha", "meaning": "black tea", "reading": "こうちゃ", "sentence": "午後にケーキと紅茶を楽しみました。"},
    {"kanji": "口紅", "word": "くちべに", "romaji": "kuchibeni", "meaning": "lipstick", "reading": "くちべに", "sentence": "姉は新しい赤い口紅を買いました。"},
    {"kanji": "～冊", "word": "～さつ", "romaji": "~satsu", "meaning": "~ copy of book", "reading": "～さつ", "sentence": "図書館で本を三冊借りました。"},
    {"kanji": "冊数", "word": "さっすう", "romaji": "sassuu", "meaning": "the number of books", "reading": "さっすう", "sentence": "借りられる本の冊数は一人十冊までです。"},
    {"kanji": "～個", "word": "～こ", "romaji": "~ko", "meaning": "~ piece of (something)", "reading": "～こ", "sentence": "スーパーでりんごを三個買いました。"},
    {"kanji": "個数", "word": "こすう", "romaji": "kosuu", "meaning": "the number of items", "reading": "こすう", "sentence": "注文する商品の個数を確認してください。"},
    {"kanji": "個人", "word": "こじん", "romaji": "kojin", "meaning": "individual (person)", "reading": "こじん", "sentence": "個人の意見も大切にすべきです。"},
    {"kanji": "団体", "word": "だんたい", "romaji": "dantai", "meaning": "a group (people)", "reading": "だんたい", "sentence": "観光客の団体がバスから降りてきました。"},
    {"kanji": "～枚", "word": "～まい", "romaji": "~mai", "meaning": "~ sheet of (something)", "reading": "～まい", "sentence": "コピー用紙を五枚ください。"},
    {"kanji": "枚数", "word": "まいすう", "romaji": "maisuu", "meaning": "the number of sheets", "reading": "まいすう", "sentence": "必要なチケットの枚数を教えてください。"},
    {"kanji": "広告", "word": "こうこく", "romaji": "koukoku", "meaning": "an advertisement", "reading": "こうこく", "sentence": "新聞で新しい店の広告を見ました。"},
    {"kanji": "便利(な)", "word": "べんり(な)", "romaji": "benri(na)", "meaning": "convenient", "reading": "べんり(な)", "sentence": "このアプリはとても便利です。"},
    {"kanji": "利用", "word": "りよう", "romaji": "riyou", "meaning": "use", "reading": "りよう", "sentence": "毎日地下鉄を利用して通勤しています。"},
    {"kanji": "(～を)割る", "word": "わる", "romaji": "waru", "meaning": "break (a thin thing), divide", "reading": "わる", "sentence": "うっかりお皿を割ってしまいました。"},
    {"kanji": "(～が)割れる", "word": "われる", "romaji": "wareru", "meaning": "break, crack", "reading": "われる", "sentence": "強い風で窓ガラスが割れました。"},
    {"kanji": "割合", "word": "わりあい", "romaji": "wariai", "meaning": "a ratio, a percentage", "reading": "わりあい", "sentence": "この大学は留学生の割合が高いです。"},
    {"kanji": "割引", "word": "わりびき", "romaji": "waribiki", "meaning": "a discount", "reading": "わりびき", "sentence": "学生証を見せると割引になります。"},
    {"kanji": "～倍", "word": "～ばい", "romaji": "~bai", "meaning": "~ times", "reading": "～ばい", "sentence": "今年の参加者は去年の二倍です。"},
    {"kanji": "倍", "word": "ばい", "romaji": "bai", "meaning": "twice as many", "reading": "ばい", "sentence": "忙しくて普段の倍の時間がかかりました。"},
    {"kanji": "値段", "word": "ねだん", "romaji": "nedan", "meaning": "a price", "reading": "ねだん", "sentence": "このかばんの値段はいくらですか。"},
    {"kanji": "値上げ", "word": "ねあげ", "romaji": "neage", "meaning": "a price increase", "reading": "ねあげ", "sentence": "来月から電気代が値上げされるそうです。"},
    {"kanji": "値下げ", "word": "ねさげ", "romaji": "nesage", "meaning": "a price deduction", "reading": "ねさげ", "sentence": "セールで冬服が大幅に値下げされました。"},
    {"kanji": "商品", "word": "しょうひん", "romaji": "shouhin", "meaning": "goods", "reading": "しょうひん", "sentence": "棚に新しい商品が並んでいます。"},
    {"kanji": "商店", "word": "しょうてん", "romaji": "shouten", "meaning": "a shop", "reading": "しょうてん", "sentence": "駅前の通りには小さな商店が多いです。"},
    {"kanji": "支店", "word": "してん", "romaji": "shiten", "meaning": "a branch", "reading": "してん", "sentence": "来年から大阪の支店で働くことになりました。"},
    {"kanji": "本店", "word": "ほんてん", "romaji": "honten", "meaning": "the main branch of a store", "reading": "ほんてん", "sentence": "このお菓子屋の本店は京都にあります。"},
    {"kanji": "支社", "word": "ししゃ", "romaji": "shisha", "meaning": "a branch office", "reading": "ししゃ", "sentence": "海外の支社とオンラインで会議をしました。"},
    {"kanji": "本社", "word": "ほんしゃ", "romaji": "honsha", "meaning": "the head office", "reading": "ほんしゃ", "sentence": "当社の本社は東京の中心部にあります。"},
    {"kanji": "払う", "word": "はらう", "romaji": "harau", "meaning": "pay", "reading": "はらう", "sentence": "レジでクレジットカードを使って払いました。"},
    {"kanji": "支払い", "word": "しはらい", "romaji": "shiharai", "meaning": "a payment", "reading": "しはらい", "sentence": "お支払いは現金のみとなっております。"},
    {"kanji": "米国", "word": "べいこく", "romaji": "beikoku", "meaning": "the United States of America", "reading": "べいこく", "sentence": "彼は大学卒業後に米国へ留学しました。"},
    {"kanji": "米", "word": "こめ", "romaji": "kome", "meaning": "rice", "reading": "こめ", "sentence": "スーパーで五キロの米を買いました。"},
    {"kanji": "高級", "word": "こうきゅう", "romaji": "koukyuu", "meaning": "high class/grade", "reading": "こうきゅう", "sentence": "記念日に高級レストランで食事をしました。"},
    {"kanji": "中級", "word": "ちゅうきゅう", "romaji": "chuukyuu", "meaning": "intermediate level", "reading": "ちゅうきゅう", "sentence": "今学期から日本語の中級クラスに入りました。"},
    {"kanji": "上級", "word": "じょうきゅう", "romaji": "joukyuu", "meaning": "advanced level", "reading": "じょうきゅう", "sentence": "上級コースでは専門的な文章を読みます。"},
    {"kanji": "残業", "word": "ざんぎょう", "romaji": "zangyou", "meaning": "overtime work", "reading": "ざんぎょう", "sentence": "今月は忙しくて毎日残業しています。"},
    {"kanji": "残り", "word": "のこり", "romaji": "nokori", "meaning": "the remainder", "reading": "のこり", "sentence": "試験の残り時間はあと十分です。"},
    {"kanji": "(～が)残る", "word": "のこる", "romaji": "nokoru", "meaning": "remain, be left", "reading": "のこる", "sentence": "冷蔵庫に昨日のカレーが少し残っています。"},
    {"kanji": "(～を)残す", "word": "のこす", "romaji": "nokosu", "meaning": "leave", "reading": "のこす", "sentence": "出かける前に家族にメモを残しました。"},
    {"kanji": "大型", "word": "おおがた", "romaji": "oogata", "meaning": "large size", "reading": "おおがた", "sentence": "大型の台風が日本に近づいています。"},
    {"kanji": "小型", "word": "こがた", "romaji": "kogata", "meaning": "small size", "reading": "こがた", "sentence": "持ち運びに便利な小型のパソコンを買いました。"},
    {"kanji": "新型", "word": "しんがた", "romaji": "shingata", "meaning": "new model", "reading": "しんがた", "sentence": "来週、新型のスマートフォンが発売されます。"},
    {"kanji": "消費税", "word": "しょうひぜい", "romaji": "shouhizei", "meaning": "consumption tax", "reading": "しょうひぜい", "sentence": "日本の消費税は現在十パーセントです。"},
    {"kanji": "税金", "word": "ぜいきん", "romaji": "zeikin", "meaning": "a tax", "reading": "ぜいきん", "sentence": "毎年期限までに税金を納めています。"},
    {"kanji": "込む", "word": "こむ", "romaji": "komu", "meaning": "be crowded", "reading": "こむ", "sentence": "朝の通勤電車はとても込みます。"},
    {"kanji": "振り込む", "word": "ふりこむ", "romaji": "furikomu", "meaning": "transfer money to another account", "reading": "ふりこむ", "sentence": "銀行から家賃を振り込みました。"},
    {"kanji": "税込", "word": "ぜいこみ", "romaji": "zeikomi", "meaning": "tax included", "reading": "ぜいこみ", "sentence": "こちらの商品は税込千円です。"},
    {"kanji": "価格", "word": "かかく", "romaji": "kakaku", "meaning": "a price", "reading": "かかく", "sentence": "最近、野菜の価格が上がっています。"},
    {"kanji": "定価", "word": "ていか", "romaji": "teika", "meaning": "a fixed price", "reading": "ていか", "sentence": "この本は定価の半額で買えました。"},
    {"kanji": "合格", "word": "ごうかく", "romaji": "goukaku", "meaning": "pass an exam", "reading": "ごうかく", "sentence": "努力のおかげで試験に合格しました。"},
    {"kanji": "格安", "word": "かくやす", "romaji": "kakuyasu", "meaning": "bargain", "reading": "かくやす", "sentence": "格安の航空券を予約して旅行に行きました。"},
    {"kanji": "申告", "word": "しんこく", "romaji": "shinkoku", "meaning": "a declaration", "reading": "しんこく", "sentence": "空港の税関で持ち物を申告しました。"},
    {"kanji": "申請", "word": "しんせい", "romaji": "shinsei", "meaning": "application", "reading": "しんせい", "sentence": "市役所でパスポートの申請をしました。"},
    {"kanji": "申し込む", "word": "もうしこむ", "romaji": "moushikomu", "meaning": "apply, propose", "reading": "もうしこむ", "sentence": "インターネットで料理教室に申し込みました。"},
    {"kanji": "申込書", "word": "もうしこみしょ", "romaji": "moushikomisho", "meaning": "an application form", "reading": "もうしこみしょ", "sentence": "申込書に名前と住所を書いて提出してください。"},
    {"kanji": "申す", "word": "もうす", "romaji": "mousu", "meaning": "say (謙譲語Ⅱ)", "reading": "もうす", "sentence": "はじめまして、田中と申します。"},
    {"kanji": "申し上げる", "word": "もうしあげる", "romaji": "moushiageru", "meaning": "say (謙譲語)", "reading": "もうしあげる", "sentence": "心よりお礼申し上げます。"},
    {"kanji": "記入(する)", "word": "きにゅう", "romaji": "kinyuu", "meaning": "fill in", "reading": "きにゅう", "sentence": "こちらの用紙に必要事項を記入してください。"},
    {"kanji": "日記", "word": "にっき", "romaji": "nikki", "meaning": "a diary", "reading": "にっき", "sentence": "毎晩寝る前に日本語で日記を書いています。"},
    {"kanji": "記号", "word": "きごう", "romaji": "kigou", "meaning": "a sign, a symbol", "reading": "きごう", "sentence": "地図の記号の意味を覚えました。"},
    {"kanji": "記事", "word": "きじ", "romaji": "kiji", "meaning": "an article", "reading": "きじ", "sentence": "今朝の新聞で面白い記事を読みました。"},
    {"kanji": "例", "word": "れい", "romaji": "rei", "meaning": "an example", "reading": "れい", "sentence": "分かりやすい例を挙げて説明してください。"},
    {"kanji": "例えば", "word": "たとえば", "romaji": "tatoeba", "meaning": "for example", "reading": "たとえば", "sentence": "果物、例えばりんごやみかんが好きです。"},
    {"kanji": "年齢", "word": "ねんれい", "romaji": "nenrei", "meaning": "age", "reading": "ねんれい", "sentence": "このイベントは年齢に関係なく参加できます。"},
    {"kanji": "高齢", "word": "こうれい", "romaji": "kourei", "meaning": "old age", "reading": "こうれい", "sentence": "祖父は高齢ですが、とても元気です。"},
    {"kanji": "～歳", "word": "～さい", "romaji": "~sai", "meaning": "~ years old", "reading": "～さい", "sentence": "弟は今年で十五歳になります。"},
    {"kanji": "二十歳", "word": "はたち", "romaji": "hatachi", "meaning": "20 years old", "reading": "はたち", "sentence": "日本では二十歳からお酒が飲めます。"},
    {"kanji": "三十歳", "word": "さんじ(ゅ)っさい", "romaji": "sanji(u)ssai", "meaning": "30 years old", "reading": "さんじ(ゅ)っさい", "sentence": "姉は来年三十歳になります。"},
    {"kanji": "性別", "word": "せいべつ", "romaji": "seibetsu", "meaning": "sex, gender", "reading": "せいべつ", "sentence": "アンケートに性別と年齢を記入しました。"},
    {"kanji": "性格", "word": "せいかく", "romaji": "seikaku", "meaning": "personality", "reading": "せいかく", "sentence": "彼はとても明るい性格です。"},
    {"kanji": "女性", "word": "じょせい", "romaji": "josei", "meaning": "female", "reading": "じょせい", "sentence": "このカフェは若い女性に人気があります。"},
    {"kanji": "男性", "word": "だんせい", "romaji": "dansei", "meaning": "male", "reading": "だんせい", "sentence": "受付に親切な男性のスタッフがいました。"},
    {"kanji": "連休", "word": "れんきゅう", "romaji": "renkyuu", "meaning": "consecutive holidays", "reading": "れんきゅう", "sentence": "次の連休に家族で温泉へ行く予定です。"},
    {"kanji": "連れて行く", "word": "つれていく", "romaji": "tsureteiku", "meaning": "take someone to ...", "reading": "つれていく", "sentence": "週末に子どもを動物園へ連れて行きます。"},
    {"kanji": "連れて来る", "word": "つれてくる", "romaji": "tsuretekuru", "meaning": "bring someone to ...", "reading": "つれてくる", "sentence": "パーティーに友達を連れて来てもいいですか。"},
    {"kanji": "連絡", "word": "れんらく", "romaji": "renraku", "meaning": "contact, connection", "reading": "れんらく", "sentence": "駅に着いたら電話で連絡してください。"},
    {"kanji": "届ける", "word": "とどける", "romaji": "todokeru", "meaning": "deliver", "reading": "とどける", "sentence": "拾った財布を交番に届けました。"},
    {"kanji": "届く", "word": "とどく", "romaji": "todoku", "meaning": "arrive", "reading": "とどく", "sentence": "ネットで買った本が今日届きました。"},
    {"kanji": "自宅", "word": "じたく", "romaji": "jitaku", "meaning": "one's house/home", "reading": "じたく", "sentence": "今日は自宅でリモートワークをしています。"},
    {"kanji": "お宅", "word": "おたく", "romaji": "otaku", "meaning": "house/home (丁寧語)", "reading": "おたく", "sentence": "先生のお宅は駅の近くですか。"},
    {"kanji": "宅配", "word": "たくはい", "romaji": "takuhai", "meaning": "home delivery", "reading": "たくはい", "sentence": "雨の日なので宅配のピザを頼みました。"},
    {"kanji": "配達", "word": "はいたつ", "romaji": "haitatsu", "meaning": "delivery", "reading": "はいたつ", "sentence": "荷物の配達は午後に指定しました。"},
    {"kanji": "配送料", "word": "はいそうりょう", "romaji": "haisouryou", "meaning": "a delivery charge", "reading": "はいそうりょう", "sentence": "五千円以上買うと配送料が無料になります。"},
    {"kanji": "心配", "word": "しんぱい", "romaji": "shinpai", "meaning": "anxiety, worry", "reading": "しんぱい", "sentence": "明日の試験のことが少し心配です。"},
    {"kanji": "配る", "word": "くばる", "romaji": "kubaru", "meaning": "distribute", "reading": "くばる", "sentence": "会議の前に資料を全員に配りました。"},
    {"kanji": "希望", "word": "きぼう", "romaji": "kibou", "meaning": "hope", "reading": "きぼう", "sentence": "将来の希望に向かって毎日勉強しています。"},
    {"kanji": "失望", "word": "しつぼう", "romaji": "shitsubou", "meaning": "disappointment, loss of hope", "reading": "しつぼう", "sentence": "期待していた映画がつまらなくて失望しました。"},
    {"kanji": "望む", "word": "のぞむ", "romaji": "nozomu", "meaning": "want, hope for", "reading": "のぞむ", "sentence": "世界中の人々が平和を望んでいます。"},
    {"kanji": "入荷", "word": "にゅうか", "romaji": "nyuuka", "meaning": "receipt of goods", "reading": "にゅうか", "sentence": "人気の商品が来週入荷する予定です。"},
    {"kanji": "出荷", "word": "しゅっか", "romaji": "shukka", "meaning": "shipment", "reading": "しゅっか", "sentence": "新鮮な野菜を毎朝市場へ出荷しています。"},
    {"kanji": "荷物", "word": "にもつ", "romaji": "nimotsu", "meaning": "luggage", "reading": "にもつ", "sentence": "この荷物はとても重いので運ぶのを手伝ってください。"},
    {"kanji": "手荷物", "word": "てにもつ", "romaji": "tenimotsu", "meaning": "hand luggage", "reading": "てにもつ", "sentence": "飛行機に乗る前に手荷物検査を受けました。"},
    {"kanji": "交換", "word": "こうかん", "romaji": "koukan", "meaning": "an exchange", "reading": "こうかん", "sentence": "サイズが合わなかったので商品を交換しました。"},
    {"kanji": "代金引換", "word": "だいきんひきかえ", "romaji": "daikinhikikae", "meaning": "cash on delivery", "reading": "だいきんひきかえ", "sentence": "支払い方法は代金引換を選びました。"},
    {"kanji": "代引き", "word": "だいびき", "romaji": "daibiki", "meaning": "cash on delivery", "reading": "だいびき", "sentence": "代引きで荷物が届くので現金を用意しました。"},
    {"kanji": "乗り換え", "word": "のりかえ", "romaji": "norikae", "meaning": "changing trains/buses", "reading": "のりかえ", "sentence": "新宿駅は乗り換えが少し複雑です。"},
    {"kanji": "金額", "word": "きんがく", "romaji": "kingaku", "meaning": "an amount of money", "reading": "きんがく", "sentence": "レシートで合計の金額を確かめました。"},
    {"kanji": "半額", "word": "はんがく", "romaji": "hangaku", "meaning": "half price", "reading": "はんがく", "sentence": "夕方になるとお弁当が半額になります。"},
    {"kanji": "不在", "word": "ふざい", "romaji": "fuzai", "meaning": "absence", "reading": "ふざい", "sentence": "部長は今、出張中で不在です。"},
    {"kanji": "現在", "word": "げんざい", "romaji": "genzai", "meaning": "present (time)", "reading": "げんざい", "sentence": "現在、東京に住んでいます。"},
    {"kanji": "取る", "word": "とる", "romaji": "toru", "meaning": "take", "reading": "とる", "sentence": "テーブルの上の塩を取ってください。"},
    {"kanji": "受け取る", "word": "うけとる", "romaji": "uketoru", "meaning": "receive, take", "reading": "うけとる", "sentence": "郵便局で大切な荷物を受け取りました。"},
    {"kanji": "受取人", "word": "うけとりにん", "romaji": "uketorinin", "meaning": "a recipient", "reading": "うけとりにん", "sentence": "伝票に受取人の名前と電話番号を書きます。"},
    {"kanji": "預金", "word": "よきん", "romaji": "yokin", "meaning": "a money deposit", "reading": "よきん", "sentence": "毎月給料の一部を銀行に預金しています。"},
    {"kanji": "預ける", "word": "あずける", "romaji": "azukeru", "meaning": "entrust", "reading": "あずける", "sentence": "ホテルのフロントにスーツケースを預けました。"},
    {"kanji": "衣類", "word": "いるい", "romaji": "irui", "meaning": "clothing, garments", "reading": "いるい", "sentence": "季節が変わったので冬用の衣類をしまいました。"},
    {"kanji": "衣服", "word": "いふく", "romaji": "ifuku", "meaning": "clothes, dress", "reading": "いふく", "sentence": "汚れた衣服をすぐに洗濯しました。"},
    {"kanji": "参加", "word": "さんか", "romaji": "sanka", "meaning": "participation", "reading": "さんか", "sentence": "地域のボランティア活動に参加しました。"},
    {"kanji": "参考書", "word": "さんこうしょ", "romaji": "sankousho", "meaning": "a reference book", "reading": "さんこうしょ", "sentence": "書店で日本語能力試験の参考書を買いました。"},
    {"kanji": "参る", "word": "まいる", "romaji": "mairu", "meaning": "go/come (謙譲語Ⅱ)", "reading": "まいる", "sentence": "明日の十時に伺いに参ります。"},
    {"kanji": "上達", "word": "じょうたつ", "romaji": "joutatsu", "meaning": "progress, improvement", "reading": "じょうたつ", "sentence": "毎日練習して日本語の会話が上達しました。"},
    {"kanji": "速達", "word": "そくたつ", "romaji": "sokutatsu", "meaning": "an express delivery", "reading": "そくたつ", "sentence": "急ぎの書類なので速達で送りました。"},
    {"kanji": "友達", "word": "ともだち", "romaji": "tomodachi", "meaning": "a friend", "reading": "ともだち", "sentence": "週末に友達と映画を見に行きます。"},
    {"kanji": "通勤", "word": "つうきん", "romaji": "tsuukin", "meaning": "commuting to work", "reading": "つうきん", "sentence": "家から会社まで通勤に一時間かかります。"},
    {"kanji": "勤める", "word": "つとめる", "romaji": "tsutomeru", "meaning": "work, be employed", "reading": "つとめる", "sentence": "兄は自動車会社に勤めています。"},
    {"kanji": "携帯", "word": "けいたい", "romaji": "keitai", "meaning": "a mobile phone, carry", "reading": "けいたい", "sentence": "電車の中では携帯をマナーモードにします。"},
    {"kanji": "時間帯", "word": "じかんたい", "romaji": "jikantai", "meaning": "a time zone, a time slot", "reading": "じかんたい", "sentence": "ご都合の良い時間帯を教えてください。"},
    {"kanji": "帯", "word": "おび", "romaji": "obi", "meaning": "a belt/sash", "reading": "おび", "sentence": "母に着物の帯を結んでもらいました。"},
    {"kanji": "細い", "word": "ほそい", "romaji": "hosoi", "meaning": "fine, thin", "reading": "ほそい", "sentence": "この細い道を進むと駅に着きます。"},
    {"kanji": "細かい", "word": "こまかい", "romaji": "komakai", "meaning": "fine, small", "reading": "こまかい", "sentence": "細かいお金がないので一万円札で払いました。"},
    {"kanji": "戸", "word": "と", "romaji": "to", "meaning": "a door", "reading": "と", "sentence": "寒いので部屋の戸を閉めてください。"},
    {"kanji": "雨戸", "word": "あまど", "romaji": "amado", "meaning": "a sliding storm door", "reading": "あまど", "sentence": "台風が来る前に雨戸を閉めました。"},
    {"kanji": "戸だな", "word": "とだな", "romaji": "todana", "meaning": "a closet, a cupboard", "reading": "とだな", "sentence": "食器は台所の戸だなにしまってあります。"},
    {"kanji": "～湖", "word": "～こ", "romaji": "~ko", "meaning": "Lake ~", "reading": "～こ", "sentence": "琵琶湖は日本で一番大きい湖です。"},
    {"kanji": "湖", "word": "みずうみ", "romaji": "mizuumi", "meaning": "a lake", "reading": "みずうみ", "sentence": "山のふもとに美しい湖があります。"},
    {"kanji": "風船", "word": "ふうせん", "romaji": "fuusen", "meaning": "a balloon", "reading": "ふうせん", "sentence": "子どもたちが色とりどりの風船を持っています。"},
    {"kanji": "船長", "word": "せんちょう", "romaji": "senchou", "meaning": "a captain", "reading": "せんちょう", "sentence": "船長が乗客に安全について説明しました。"},
    {"kanji": "船", "word": "ふね", "romaji": "fune", "meaning": "a boat", "reading": "ふね", "sentence": "港から島まで船で三十分かかります。"},
    {"kanji": "船便", "word": "ふなびん", "romaji": "funabin", "meaning": "surface, sea mail", "reading": "ふなびん", "sentence": "重い荷物なので安い船便で送りました。"},
    {"kanji": "角度", "word": "かくど", "romaji": "kakudo", "meaning": "an angle", "reading": "かくど", "sentence": "椅子の背もたれの角度を調整しました。"},
    {"kanji": "三角形", "word": "さんかくけい/さんかっけい", "romaji": "sankakukei/sankakkei", "meaning": "a triangle", "reading": "さんかくけい/さんかっけい", "sentence": "紙を折ってきれいな三角形を作りました。"},
    {"kanji": "四角い", "word": "しかくい", "romaji": "shikakui", "meaning": "square, four-cornered", "reading": "しかくい", "sentence": "四角いテーブルの周りにみんな座りました。"},
    {"kanji": "夫妻", "word": "ふさい", "romaji": "fusai", "meaning": "husband & wife", "reading": "ふさい", "sentence": "パーティーに佐藤夫妻をご招待しました。"},
    {"kanji": "夫婦", "word": "ふうふ", "romaji": "fuufu", "meaning": "a married couple", "reading": "ふうふ", "sentence": "あの夫婦はいつも仲良く散歩しています。"},
    {"kanji": "夫", "word": "おっと", "romaji": "otto", "meaning": "a husband", "reading": "おっと", "sentence": "夫は料理が得意でよく夕食を作ってくれます。"},
    {"kanji": "苦しい", "word": "くるしい", "romaji": "kurushii", "meaning": "painful, trying", "reading": "くるしい", "sentence": "急に走ったので息が苦しくなりました。"},
    {"kanji": "苦い", "word": "にがい", "romaji": "nigai", "meaning": "bitter", "reading": "にがい", "sentence": "この薬はとても苦いです。"},
    {"kanji": "苦手(な)", "word": "にがて(な)", "romaji": "nigate(na)", "meaning": "a weak point, be bad at...", "reading": "にがて(な)", "sentence": "私は辛い食べ物が少し苦手です。"},
    {"kanji": "お礼", "word": "おれい", "romaji": "orei", "meaning": "thanks", "reading": "おれい", "sentence": "手伝ってくれた友達にお礼を言いました。"},
    {"kanji": "伺う", "word": "うかがう", "romaji": "ukagau", "meaning": "visit, ask (謙譲語)", "reading": "うかがう", "sentence": "明日、先生の事務所に伺います。"},
    {"kanji": "遅刻", "word": "ちこく", "romaji": "chikoku", "meaning": "be late for", "reading": "ちこく", "sentence": "寝坊して学校に遅刻しました。"},
    {"kanji": "遅い", "word": "おそい", "romaji": "osoi", "meaning": "slow", "reading": "おそい", "sentence": "このパソコンは動きが遅いです。"},
    {"kanji": "遅れる", "word": "おくれる", "romaji": "okureru", "meaning": "late", "reading": "おくれる", "sentence": "雪の影響で電車が遅れています。"},
    {"kanji": "失礼（な）", "word": "しつれい（な）", "romaji": "shitsurei (na)", "meaning": "impolite", "reading": "しつれい（な）", "sentence": "人の名前を忘れるのは失礼です。"},
    {"kanji": "失礼する", "word": "しつれいする", "romaji": "shitsurei suru", "meaning": "excuse me", "reading": "しつれいする", "sentence": "用事があるので、そろそろ失礼します。"},
    {"kanji": "失敗", "word": "しっぱい", "romaji": "shippai", "meaning": "failure, mistake", "reading": "しっぱい", "sentence": "ケーキ作りに失敗してしまいました。"},
    {"kanji": "汗", "word": "あせ", "romaji": "ase", "meaning": "sweat", "reading": "あせ", "sentence": "タオルで顔の汗を拭きました。"},
    {"kanji": "汗をかく", "word": "あせをかく", "romaji": "ase o kaku", "meaning": "sweat", "reading": "あせをかく", "sentence": "たくさん走ったので、ひどく汗をかきました。"},
    {"kanji": "残念（な）", "word": "ざんねん（な）", "romaji": "zannen (na)", "meaning": "disappointing, regrettable", "reading": "ざんねん（な）", "sentence": "雨で試合が中止になって残念です。"},
    {"kanji": "記念", "word": "きねん", "romaji": "kinen", "meaning": "commemoration", "reading": "きねん", "sentence": "卒業の記念にみんなで写真を撮りました。"},
    {"kanji": "涙", "word": "なみだ", "romaji": "namida", "meaning": "tears", "reading": "なみだ", "sentence": "感動して涙が出ました。"},
    {"kanji": "涙を流す", "word": "なみだをながす", "romaji": "namida o nagasu", "meaning": "weep", "reading": "なみだをながす", "sentence": "悲しい映画を見て涙を流しました。"},
    {"kanji": "笑う", "word": "わらう", "romaji": "warau", "meaning": "laugh, smile", "reading": "わらう", "sentence": "面白い冗談を聞いてみんなで笑いました。"},
    {"kanji": "笑い", "word": "わらい", "romaji": "warai", "meaning": "laughter", "reading": "わらい", "sentence": "部屋の中から楽しい笑いが聞こえます。"},
    {"kanji": "笑顔", "word": "えがお", "romaji": "egao", "meaning": "smile, smiling face", "reading": "えがお", "sentence": "彼女はいつも明るい笑顔で挨拶します。"},
    {"kanji": "調子", "word": "ちょうし", "romaji": "choushi", "meaning": "a tone/way/manner/condition", "reading": "ちょうし", "sentence": "最近、体の調子があまりよくありません。"},
    {"kanji": "強調", "word": "きょうちょう", "romaji": "kyouchou", "meaning": "emphasis, stress", "reading": "きょうちょう", "sentence": "先生は安全の大切さを強調しました。"},
    {"kanji": "調べる", "word": "しらべる", "romaji": "shiraberu", "meaning": "look up, investigate", "reading": "しらべる", "sentence": "わからない言葉を辞書で調べます。"},
    {"kanji": "調査", "word": "ちょうさ", "romaji": "chousa", "meaning": "an investigation, inquiry", "reading": "ちょうさ", "sentence": "警察が事故の原因を調査しています。"},
    {"kanji": "移動", "word": "いどう", "romaji": "idou", "meaning": "movement, transfer", "reading": "いどう", "sentence": "次の会議室へ移動しましょう。"},
    {"kanji": "（～が）移る", "word": "うつる", "romaji": "utsuru", "meaning": "move, shift", "reading": "うつる", "sentence": "来月、新しいオフィスに移ります。"},
    {"kanji": "（～を）移す", "word": "うつす", "romaji": "utsusu", "meaning": "move, shift", "reading": "うつす", "sentence": "この荷物を隣の部屋に移してください。"},
    {"kanji": "困難（な）", "word": "こんなんな", "romaji": "konnan na", "meaning": "difficult", "reading": "こんなんな", "sentence": "一人でその問題を解決するのは困難です。"},
    {"kanji": "難問", "word": "なんもん", "romaji": "nanmon", "meaning": "a difficult problem", "reading": "なんもん", "sentence": "テストの最後の難問が解けませんでした。"},
    {"kanji": "難しい", "word": "むずかしい", "romaji": "muzukashii", "meaning": "difficult, troublesome", "reading": "むずかしい", "sentence": "日本語の敬語はとても難しいです。"},
    {"kanji": "簡単（な）", "word": "かんたん（な）", "romaji": "kantan (na)", "meaning": "easy", "reading": "かんたん（な）", "sentence": "この料理は誰でも簡単に作れます。"},
    {"kanji": "単語", "word": "たんご", "romaji": "tango", "meaning": "a word, vocabulary", "reading": "たんご", "sentence": "毎日二十個ずつ新しい単語を覚えています。"},
    {"kanji": "単位", "word": "たんい", "romaji": "tan'i", "meaning": "a unit/credit", "reading": "たんい", "sentence": "卒業に必要な単位をすべて取りました。"},
    {"kanji": "感じる", "word": "かんじる", "romaji": "kanjiru", "meaning": "feel", "reading": "かんじる", "sentence": "風が涼しくなり、秋の訪れを感じます。"},
    {"kanji": "感動（する）", "word": "かんどう", "romaji": "kandou", "meaning": "be impressed, be moved", "reading": "かんどう", "sentence": "素晴らしい演奏を聴いて感動しました。"},
    {"kanji": "感想", "word": "かんそう", "romaji": "kansou", "meaning": "impressions, thoughts", "reading": "かんそう", "sentence": "映画を見た感想を教えてください。"},
    {"kanji": "予想（する）", "word": "よそう", "romaji": "yosou", "meaning": "expect, estimate", "reading": "よそう", "sentence": "結果は予想していた通りでした。"},
    {"kanji": "練習", "word": "れんしゅう", "romaji": "renshuu", "meaning": "practice, training", "reading": "れんしゅう", "sentence": "毎日ピアノの練習をしています。"},
    {"kanji": "最近", "word": "さいきん", "romaji": "saikin", "meaning": "recently", "reading": "さいきん", "sentence": "最近、とても忙しくなりました。"},
    {"kanji": "最初", "word": "さいしょ", "romaji": "saisho", "meaning": "the first/beginning", "reading": "さいしょ", "sentence": "最初は緊張しましたが、すぐ慣れました。"},
    {"kanji": "最後", "word": "さいご", "romaji": "saigo", "meaning": "the last/end", "reading": "さいご", "sentence": "最後まであきらめずに頑張ります。"},
    {"kanji": "最も", "word": "もっとも", "romaji": "mottomo", "meaning": "most", "reading": "もっとも", "sentence": "富士山は日本で最も高い山です。"},
    {"kanji": "適当（な）", "word": "てきとう（な）", "romaji": "tekitou (na)", "meaning": "appropriate, reasonable", "reading": "てきとう（な）", "sentence": "この目的に適当な場所を探しています。"},
    {"kanji": "快適（な）", "word": "かいてき（な）", "romaji": "kaiteki (na)", "meaning": "comfortable", "reading": "かいてき（な）", "sentence": "新しいホテルはとても快適でした。"},
    {"kanji": "選挙", "word": "せんきょ", "romaji": "senkyo", "meaning": "an election", "reading": "せんきょ", "sentence": "今度の日曜日に市長の選挙があります。"},
    {"kanji": "選手", "word": "せんしゅ", "romaji": "senshu", "meaning": "a player, an athlete", "reading": "せんしゅ", "sentence": "彼は有名なサッカー選手です。"},
    {"kanji": "選ぶ", "word": "えらぶ", "romaji": "erabu", "meaning": "choose", "reading": "えらぶ", "sentence": "好きな色を一つ選んでください。"},
    {"kanji": "違う", "word": "ちがう", "romaji": "chigau", "meaning": "different, wrong", "reading": "ちがう", "sentence": "昨日と今日では天気が全然違います。"},
    {"kanji": "間違う", "word": "まちがう", "romaji": "machigau", "meaning": "make a mistake", "reading": "まちがう", "sentence": "計算を間違ってしまいました。"},
    {"kanji": "間違える", "word": "まちがえる", "romaji": "machigaeru", "meaning": "make a mistake", "reading": "まちがえる", "sentence": "乗る電車を間違えてしまいました。"},
    {"kanji": "間違い", "word": "まちがい", "romaji": "machigai", "meaning": "a mistake", "reading": "まちがい", "sentence": "書類に間違いがないか確認します。"},
    {"kanji": "直線", "word": "ちょくせん", "romaji": "chokusen", "meaning": "a straight line", "reading": "ちょくせん", "sentence": "定規を使って直線を引きました。"},
    {"kanji": "直接", "word": "ちょくせつ", "romaji": "chokusetsu", "meaning": "direct(ly)", "reading": "ちょくせつ", "sentence": "大事な話なので、本人に直接伝えます。"},
    {"kanji": "間接", "word": "かんせつ", "romaji": "kansetsu", "meaning": "indirect(ly)", "reading": "かんせつ", "sentence": "その話は友人から間接的に聞きました。"},
    {"kanji": "直る", "word": "なおる", "romaji": "naoru", "meaning": "be repaired", "reading": "なおる", "sentence": "壊れていた時計がやっと直りました。"},
    {"kanji": "直す", "word": "なおす", "romaji": "naosu", "meaning": "fix", "reading": "なおす", "sentence": "父が自転車のブレーキを直してくれました。"},
    {"kanji": "復習", "word": "ふくしゅう", "romaji": "fukushuu", "meaning": "a review, a revision", "reading": "ふくしゅう", "sentence": "家に帰ったら今日の授業を復習します。"},
    {"kanji": "往復", "word": "おうふく", "romaji": "oufuku", "meaning": "a round trip", "reading": "おうふく", "sentence": "新幹線の往復切符を買いました。"},
    {"kanji": "回復", "word": "かいふく", "romaji": "kaifuku", "meaning": "recovery, recuperation", "reading": "かいふく", "sentence": "ゆっくり休んだおかげで体力が回復しました。"},
    {"kanji": "辞書", "word": "じしょ", "romaji": "jisho", "meaning": "a dictionary", "reading": "じしょ", "sentence": "新しい電子辞書を買いました。"},
    {"kanji": "辞める", "word": "やめる", "romaji": "yameru", "meaning": "resign, retire", "reading": "やめる", "sentence": "先月、長年勤めた会社を辞めました。"},
    {"kanji": "宿題", "word": "しゅくだい", "romaji": "shukudai", "meaning": "a homework", "reading": "しゅくだい", "sentence": "夕食の前に宿題を終わらせます。"},
    {"kanji": "下宿", "word": "げしゅく", "romaji": "geshuku", "meaning": "lodgings", "reading": "げしゅく", "sentence": "大学の近くで下宿しています。"},
    {"kanji": "宿", "word": "やど", "romaji": "yado", "meaning": "an inn, a hotel", "reading": "やど", "sentence": "温泉街の静かな宿に泊まりました。"},
    {"kanji": "昨日", "word": "さくじつ", "romaji": "sakujitsu", "meaning": "yesterday", "reading": "さくじつ", "sentence": "昨日はお忙しい中ありがとうございました。"},
    {"kanji": "昨日", "word": "きのう", "romaji": "kinou", "meaning": "yesterday", "reading": "きのう", "sentence": "昨日、友達と映画を見に行きました。"},
    {"kanji": "昨夜", "word": "さくや", "romaji": "sakuya", "meaning": "last night", "reading": "さくや", "sentence": "昨夜は強い雨が降っていました。"},
    {"kanji": "昨年", "word": "さくねん", "romaji": "sakunen", "meaning": "last year", "reading": "さくねん", "sentence": "昨年の秋に京都へ旅行しました。"},
    {"kanji": "～君", "word": "～くん", "romaji": "~kun", "meaning": "(Name given primarily to male names)", "reading": "～くん", "sentence": "田中君はクラスで一番足が速いです。"},
    {"kanji": "君", "word": "きみ", "romaji": "kimi", "meaning": "you", "reading": "きみ", "sentence": "君の意見もぜひ聞かせてほしい。"},
    {"kanji": "結構（な）", "word": "けっこう（な）", "romaji": "kekkou (na)", "meaning": "nice, quite", "reading": "けっこう（な）", "sentence": "このレストランの料理は結構おいしいです。"},
    {"kanji": "いいえ、結構です", "word": "いいえ、けっこうです", "romaji": "iie, kekkou desu", "meaning": "No, thank you.", "reading": "いいえ、けっこうです", "sentence": "「コーヒーはいかがですか。」「いいえ、結構です。」"},
    {"kanji": "結局", "word": "けっきょく", "romaji": "kekkyoku", "meaning": "after all", "reading": "けっきょく", "sentence": "いろいろ迷いましたが、結局買いませんでした。"},
    {"kanji": "結ぶ", "word": "むすぶ", "romaji": "musubu", "meaning": "tie, connect", "reading": "むすぶ", "sentence": "靴ひもをしっかり結びました。"},
    {"kanji": "結婚", "word": "けっこん", "romaji": "kekkon", "meaning": "a marriage", "reading": "けっこん", "sentence": "姉は来年の春に結婚します。"},
    {"kanji": "新婚旅行", "word": "しんこんりょこう", "romaji": "shinkon ryokou", "meaning": "a honeymoon", "reading": "しんこんりょこう", "sentence": "二人は新婚旅行でハワイへ行きました。"},
    {"kanji": "婚約", "word": "こんやく", "romaji": "kon'yaku", "meaning": "an engagement", "reading": "こんやく", "sentence": "親友が先月婚約したと報告してくれました。"},
    {"kanji": "祝日", "word": "しゅくじつ", "romaji": "shukujitsu", "meaning": "a national holiday", "reading": "しゅくじつ", "sentence": "来週の月曜日は祝日なので休みです。"},
    {"kanji": "祝う", "word": "いわう", "romaji": "iwau", "meaning": "celebrate", "reading": "いわう", "sentence": "家族みんなで母の誕生日を祝いました。"},
    {"kanji": "お祝い", "word": "おいわい", "romaji": "oiwai", "meaning": "celebration", "reading": "おいわい", "sentence": "合格のお祝いにごちそうを食べました。"},
    {"kanji": "曲", "word": "きょく", "romaji": "kyoku", "meaning": "a piece of music", "reading": "きょく", "sentence": "この曲はとても懐かしいメロディーです。"},
    {"kanji": "曲線", "word": "きょくせん", "romaji": "kyokusen", "meaning": "a curved line", "reading": "きょくせん", "sentence": "この建物は美しい曲線が特徴です。"},
    {"kanji": "（～が）曲がる", "word": "まがる", "romaji": "magaru", "meaning": "bend, curve, turn", "reading": "まがる", "sentence": "次の角を右に曲がってください。"},
    {"kanji": "（～を）曲げる", "word": "まげる", "romaji": "mageru", "meaning": "bend", "reading": "まげる", "sentence": "ひざを軽く曲げてストレッチをします。"},
    {"kanji": "奥さん", "word": "おくさん", "romaji": "okusan", "meaning": "another person's wife", "reading": "おくさん", "sentence": "佐藤さんの奥さんはとても優しい方です。"},
    {"kanji": "奥", "word": "おく", "romaji": "oku", "meaning": "the inner part, behind", "reading": "おく", "sentence": "店の奥に静かな席があります。"},
    {"kanji": "寝る", "word": "ねる", "romaji": "neru", "meaning": "sleep", "reading": "ねる", "sentence": "疲れたので、今夜は早く寝ます。"},
    {"kanji": "寝坊", "word": "ねぼう", "romaji": "nebou", "meaning": "oversleep, a late riser", "reading": "ねぼう", "sentence": "目覚まし時計が鳴らずに寝坊しました。"},
    {"kanji": "昼寝", "word": "ひるね", "romaji": "hirune", "meaning": "a nap", "reading": "ひるね", "sentence": "休日の午後は少し昼寝をするのが好きです。"},
    {"kanji": "頭痛", "word": "ずつう", "romaji": "zutsuu", "meaning": "a headache", "reading": "ずつう", "sentence": "朝からひどい頭痛がして薬を飲みました。"},
    {"kanji": "腹痛", "word": "ふくつう", "romaji": "fukutsuu", "meaning": "a stomachache", "reading": "ふくつう", "sentence": "冷たいものを飲みすぎて腹痛になりました。"},
    {"kanji": "痛い", "word": "いたい", "romaji": "itai", "meaning": "painful, sore", "reading": "いたい", "sentence": "たくさん歩いたので足が痛いです。"},
    {"kanji": "熱", "word": "ねつ", "romaji": "netsu", "meaning": "fever, heat", "reading": "ねつ", "sentence": "風邪を引いて高い熱が出ました。"},
    {"kanji": "熱心（な）", "word": "ねっしん（な）", "romaji": "nesshin (na)", "meaning": "eager, devoted", "reading": "ねっしん（な）", "sentence": "彼はいつも熱心に日本語を勉強しています。"},
    {"kanji": "熱い", "word": "あつい", "romaji": "atsui", "meaning": "(something is) hot", "reading": "あつい", "sentence": "このお茶はとても熱いので気をつけてください。"},
    {"kanji": "虫", "word": "むし", "romaji": "mushi", "meaning": "an insect", "reading": "むし", "sentence": "夏になると公園でいろいろな虫を見かけます。"},
    {"kanji": "歯科", "word": "しか", "romaji": "shika", "meaning": "dentistry", "reading": "しか", "sentence": "駅の前に新しい歯科クリニックができました。"},
    {"kanji": "歯", "word": "は", "romaji": "ha", "meaning": "teeth", "reading": "は", "sentence": "毎食後、丁寧に歯を磨きます。"},
    {"kanji": "歯医者", "word": "はいしゃ", "romaji": "haisha", "meaning": "a dentist", "reading": "はいしゃ", "sentence": "半年に一度、歯医者で定期検診を受けています。"},
    {"kanji": "虫歯", "word": "むしば", "romaji": "mushiba", "meaning": "a decayed tooth", "reading": "むしば", "sentence": "甘いものを食べすぎて虫歯になりました。"},
    {"kanji": "政治", "word": "せいじ", "romaji": "seiji", "meaning": "politics", "reading": "せいじ", "sentence": "新聞で国内外の政治ニュースを読みます。"},
    {"kanji": "治療", "word": "ちりょう", "romaji": "chiryou", "meaning": "a treatment, cure", "reading": "ちりょう", "sentence": "病院でけがの治療を受けました。"},
    {"kanji": "治る", "word": "なおる", "romaji": "naoru", "meaning": "recover, be cured, heal", "reading": "なおる", "sentence": "薬を飲んだら風邪がすっかり治りました。"},
    {"kanji": "治す", "word": "なおす", "romaji": "naosu", "meaning": "cure, heal", "reading": "なおす", "sentence": "早く病気を治して学校に戻りたいです。"},
    {"kanji": "汚い", "word": "きたない", "romaji": "kitanai", "meaning": "dirty", "reading": "きたない", "sentence": "雨の中を歩いたので靴が汚くなりました。"},
    {"kanji": "汚れる", "word": "よごれる", "romaji": "yogoreru", "meaning": "become dirty", "reading": "よごれる", "sentence": "白いシャツにコーヒーがついて汚れました。"},
    {"kanji": "（～が）並ぶ", "word": "ならぶ", "romaji": "narabu", "meaning": "stand in a line", "reading": "ならぶ", "sentence": "人気のあるラーメン屋の前に長い列が並んでいます。"},
    {"kanji": "（～を）並べる", "word": "ならべる", "romaji": "naraberu", "meaning": "line up, set up", "reading": "ならべる", "sentence": "テーブルの上にお皿を並べました。"},
    {"kanji": "歯並び", "word": "はならび", "romaji": "hanarabi", "meaning": "the alignment of one's teeth", "reading": "はならび", "sentence": "彼女は歯並びがとてもきれいです。"},
    {"kanji": "他の", "word": "ほかの", "romaji": "hoka no", "meaning": "other", "reading": "ほかの", "sentence": "他の色も見せていただけますか。"},
    {"kanji": "その他", "word": "そのた", "romaji": "sonota", "meaning": "the others", "reading": "そのた", "sentence": "りんご、みかん、その他の果物を買いました。"},
    {"kanji": "その他", "word": "そのほか", "romaji": "sonohoka", "meaning": "besides", "reading": "そのほか", "sentence": "英語のほかに、その他にフランス語も話せます。"},
    {"kanji": "身長", "word": "しんちょう", "romaji": "shinchou", "meaning": "(human's) height", "reading": "しんちょう", "sentence": "弟は一年で身長が五センチ伸びました。"},
    {"kanji": "独身（の）", "word": "どくしん（の）", "romaji": "dokushin (no)", "meaning": "single, unmarried", "reading": "どくしん（の）", "sentence": "兄はまだ独身で、一人暮らしをしています。"},
    {"kanji": "身分", "word": "みぶん", "romaji": "mibun", "meaning": "social status", "reading": "みぶん", "sentence": "受付で身分証明書を見せてください。"},
    {"kanji": "刺身", "word": "さしみ", "romaji": "sashimi", "meaning": "sliced raw fish", "reading": "さしみ", "sentence": "新鮮なマグロの刺身を食べました。"},
    {"kanji": "日本酒", "word": "にほんしゅ", "romaji": "nihonshu", "meaning": "sake", "reading": "にほんしゅ", "sentence": "父は魚料理に合う日本酒が好きです。"},
    {"kanji": "料理酒", "word": "りょうりしゅ", "romaji": "ryourishu", "meaning": "cooking sake", "reading": "りょうりしゅ", "sentence": "煮物を作るときに料理酒を少し入れます。"},
    {"kanji": "お酒", "word": "おさけ", "romaji": "osake", "meaning": "alcohol, liquor", "reading": "おさけ", "sentence": "二十歳になるまでお酒は飲めません。"},
    {"kanji": "酒屋", "word": "さかや", "romaji": "sakaya", "meaning": "a liquor store", "reading": "さかや", "sentence": "近所の酒屋でワインを買いました。"},
    {"kanji": "呼吸", "word": "こきゅう", "romaji": "kokyuu", "meaning": "breathing, respiration", "reading": "こきゅう", "sentence": "緊張したときは深く呼吸をすると落ち着きます。"},
    {"kanji": "吸う", "word": "すう", "romaji": "suu", "meaning": "breathe, suck, absorb", "reading": "すう", "sentence": "朝起きて窓を開け、新鮮な空気を吸いました。"},
    {"kanji": "食欲", "word": "しょくよく", "romaji": "shokuyoku", "meaning": "appetite", "reading": "しょくよく", "sentence": "夏バテであまり食欲がありません。"},
    {"kanji": "意欲", "word": "いよく", "romaji": "iyoku", "meaning": "a will, motivation", "reading": "いよく", "sentence": "新しい仕事に対して強い意欲を持っています。"},
    {"kanji": "欲しい", "word": "ほしい", "romaji": "hoshii", "meaning": "want", "reading": "ほしい", "sentence": "誕生日に新しいカメラが欲しいです。"},
    {"kanji": "睡眠", "word": "すいみん", "romaji": "suimin", "meaning": "a sleep", "reading": "すいみん", "sentence": "健康のために毎日十分な睡眠をとっています。"},
    {"kanji": "眠い", "word": "ねむい", "romaji": "nemui", "meaning": "sleepy", "reading": "ねむい", "sentence": "昼ごはんを食べた後、急に眠くなりました。"},
    {"kanji": "眠る", "word": "ねむる", "romaji": "nemuru", "meaning": "sleep", "reading": "ねむる", "sentence": "赤ちゃんがベッドでぐっすり眠っています。"},
    {"kanji": "疲れる", "word": "つかれる", "romaji": "tsukareru", "meaning": "get tired", "reading": "つかれる", "sentence": "一日中働いてとても疲れました。"},
    {"kanji": "息", "word": "いき", "romaji": "iki", "meaning": "a breath", "reading": "いき", "sentence": "寒い朝は吐く息が白くなります。"},
    {"kanji": "息切れ（する）", "word": "いきぎれ", "romaji": "ikigire", "meaning": "be short of breath", "reading": "いきぎれ", "sentence": "階段を急いで上ったら息切れしました。"},
    {"kanji": "息子", "word": "むすこ", "romaji": "musuko", "meaning": "a son", "reading": "むすこ", "sentence": "息子は今年小学校に入学しました。"},
    {"kanji": "呼ぶ", "word": "よぶ", "romaji": "yobu", "meaning": "call", "reading": "よぶ", "sentence": "後ろから誰かに名前を呼ばれました。"},
    {"kanji": "厚い", "word": "あつい", "romaji": "atsui", "meaning": "thick", "reading": "あつい", "sentence": "寒いので厚いコートを着て出かけました。"},
    {"kanji": "泣く", "word": "なく", "romaji": "naku", "meaning": "cry, weep", "reading": "なく", "sentence": "転んでけがをした子どもが泣いています。"},
    {"kanji": "鳴く", "word": "なく", "romaji": "naku", "meaning": "bark, meow, moo etc (animal makes sounds)", "reading": "なく", "sentence": "朝早くから庭で小鳥が鳴いています。"},
    {"kanji": "鳴る", "word": "なる", "romaji": "naru", "meaning": "sound, ring", "reading": "なる", "sentence": "授業の始まりを知らせるチャイムが鳴りました。"},
    {"kanji": "初級", "word": "しょきゅう", "romaji": "shokyuu", "meaning": "beginning level", "reading": "しょきゅう", "sentence": "先月から日本語の初級クラスに通っています。"},
    {"kanji": "初め", "word": "はじめ", "romaji": "hajime", "meaning": "the beginning", "reading": "はじめ", "sentence": "年の初めに今年の目標を決めました。"},
    {"kanji": "初めて", "word": "はじめて", "romaji": "hajimete", "meaning": "for the first time", "reading": "はじめて", "sentence": "雪を見るのは今日が初めてです。"},
    {"kanji": "宿泊（する）", "word": "しゅくはく", "romaji": "shukuhaku", "meaning": "stay (at an inn)", "reading": "しゅくはく", "sentence": "出張で大阪のホテルに二泊宿泊しました。"},
    {"kanji": "（～が）泊まる", "word": "とまる", "romaji": "tomaru", "meaning": "stay", "reading": "とまる", "sentence": "今夜は友達の家に泊まる予定です。"},
    {"kanji": "（～を）泊まる", "word": "とめる", "romaji": "tomeru", "meaning": "give ~ lodging", "reading": "とめる", "sentence": "終電を逃した友人を家に泊めました。"},
    {"kanji": "紅葉", "word": "こうよう", "romaji": "kouyou", "meaning": "autumn leaves", "reading": "こうよう", "sentence": "秋になると山の紅葉がとても美しいです。"},
    {"kanji": "葉", "word": "は", "romaji": "ha", "meaning": "a leaf", "reading": "は", "sentence": "風に吹かれて木の葉が落ちました。"},
    {"kanji": "言葉", "word": "ことば", "romaji": "kotoba", "meaning": "word, language", "reading": "ことば", "sentence": "優しい言葉をかけてもらってうれしかったです。"},
    {"kanji": "予報", "word": "よほう", "romaji": "yohou", "meaning": "a forecast", "reading": "よほう", "sentence": "明日の天気予報を見ましたか。"},
    {"kanji": "報告", "word": "ほうこく", "romaji": "houkoku", "meaning": "a report", "reading": "ほうこく", "sentence": "会議の結果を上司に報告しました。"},
    {"kanji": "晴れる", "word": "はれる", "romaji": "hareru", "meaning": "clear (sky)", "reading": "はれる", "sentence": "明日はきっと晴れるでしょう。"},
    {"kanji": "晴れ", "word": "はれ", "romaji": "hare", "meaning": "sunny weather", "reading": "はれ", "sentence": "今日の天気は晴れです。"},
    {"kanji": "雲", "word": "くも", "romaji": "kumo", "meaning": "clouds", "reading": "くも", "sentence": "空に白い雲が浮かんでいます。"},
    {"kanji": "吹く", "word": "ふく", "romaji": "fuku", "meaning": "blow", "reading": "ふく", "sentence": "朝から強い風が吹いています。"},
    {"kanji": "暖房", "word": "だんぼう", "romaji": "danbou", "meaning": "a heater", "reading": "だんぼう", "sentence": "寒いので暖房をつけましょう。"},
    {"kanji": "暖かい", "word": "あたたかい", "romaji": "atatakai", "meaning": "warm", "reading": "あたたかい", "sentence": "春になって暖かくなりました。"},
    {"kanji": "雪", "word": "ゆき", "romaji": "yuki", "meaning": "snow, a snowfall", "reading": "ゆき", "sentence": "昨夜から雪が降り続いています。"},
    {"kanji": "地震", "word": "じしん", "romaji": "jishin", "meaning": "an earthquake", "reading": "じしん", "sentence": "さっき小さな地震がありました。"},
    {"kanji": "震度", "word": "しんど", "romaji": "shindo", "meaning": "a seismic intensity", "reading": "しんど", "sentence": "この地域の震度は3でした。"},
    {"kanji": "電波", "word": "でんぱ", "romaji": "denpa", "meaning": "a radio wave", "reading": "でんぱ", "sentence": "山の中では携帯の電波が届きません。"},
    {"kanji": "波", "word": "なみ", "romaji": "nami", "meaning": "a wave", "reading": "なみ", "sentence": "今日は海の波が高いです。"},
    {"kanji": "津波", "word": "つなみ", "romaji": "tsunami", "meaning": "tsunami", "reading": "つなみ", "sentence": "大きな地震の後は津波に注意してください。"},
    {"kanji": "要求", "word": "ようきゅう", "romaji": "youkyuu", "meaning": "a demand, request", "reading": "ようきゅう", "sentence": "労働組合が賃上げを要求しました。"},
    {"kanji": "求人", "word": "きゅうじん", "romaji": "kyuujin", "meaning": "the offer of a job", "reading": "きゅうじん", "sentence": "インターネットで求人情報を探しています。"},
    {"kanji": "請求書", "word": "せいきゅうしょ", "romaji": "seikyuusho", "meaning": "a bill, invoice", "reading": "せいきゅうしょ", "sentence": "今月の電気代の請求書が届きました。"},
    {"kanji": "求める", "word": "もとめる", "romaji": "motomeru", "meaning": "demand, request", "reading": "もとめる", "sentence": "困ったときは周りの人に助けを求めてください。"},
    {"kanji": "募集", "word": "ぼしゅう", "romaji": "boshuu", "meaning": "recruitment", "reading": "ぼしゅう", "sentence": "新しいアルバイトを募集しています。"},
    {"kanji": "職場", "word": "しょくば", "romaji": "shokuba", "meaning": "a workplace", "reading": "しょくば", "sentence": "私の職場は駅から歩いて5分です。"},
    {"kanji": "職業", "word": "しょくぎょう", "romaji": "shokugyou", "meaning": "an occupation, profession", "reading": "しょくぎょう", "sentence": "お父さんの職業は何ですか。"},
    {"kanji": "転職", "word": "てんしょく", "romaji": "tenshoku", "meaning": "a change of job", "reading": "てんしょく", "sentence": "来年、IT企業に転職する予定です。"},
    {"kanji": "職員", "word": "しょくいん", "romaji": "shokuin", "meaning": "the staff", "reading": "しょくいん", "sentence": "市役所の職員に手続きを聞きました。"},
    {"kanji": "美容院", "word": "びよういん", "romaji": "biyouin", "meaning": "a beauty salon", "reading": "びよういん", "sentence": "週末に美容院で髪を切りました。"},
    {"kanji": "内容", "word": "ないよう", "romaji": "naiyou", "meaning": "contents, substance", "reading": "ないよう", "sentence": "この本の内容はとても面白いです。"},
    {"kanji": "技術", "word": "ぎじゅつ", "romaji": "gijutsu", "meaning": "technique, technology", "reading": "ぎじゅつ", "sentence": "日本の自動車技術は世界中で評価されています。"},
    {"kanji": "技術者", "word": "ぎじゅつしゃ", "romaji": "gijutsusha", "meaning": "an engineer", "reading": "ぎじゅつしゃ", "sentence": "彼は優秀な技術者として働いています。"},
    {"kanji": "一般", "word": "いっぱん", "romaji": "ippan", "meaning": "general, common", "reading": "いっぱん", "sentence": "この施設は一般の人にも公開されています。"},
    {"kanji": "一般に", "word": "いっぱんに", "romaji": "ippan ni", "meaning": "generally", "reading": "いっぱんに", "sentence": "一般に、冬は乾燥しやすいと言われています。"},
    {"kanji": "事務", "word": "じむ", "romaji": "jimu", "meaning": "office work", "reading": "じむ", "sentence": "姉は会社で事務の仕事をしています。"},
    {"kanji": "公務員", "word": "こうむいん", "romaji": "koumuin", "meaning": "a civil servant, public employee", "reading": "こうむいん", "sentence": "公務員になるために試験の勉強をしています。"},
    {"kanji": "事務所", "word": "じむしょ", "romaji": "jimusho", "meaning": "an office", "reading": "じむしょ", "sentence": "弁護士の事務所に相談に行きました。"},
    {"kanji": "税務署", "word": "ぜいむしょ", "romaji": "zeimusho", "meaning": "tax office", "reading": "ぜいむしょ", "sentence": "確定申告のために税務署へ行きました。"},
    {"kanji": "第1課", "word": "だいいっか", "romaji": "dai ikka", "meaning": "lesson one", "reading": "だいいっか", "sentence": "教科書の第1課から始めましょう。"},
    {"kanji": "課長", "word": "かちょう", "romaji": "kachou", "meaning": "a section chief", "reading": "かちょう", "sentence": "書類を課長に確認してもらいました。"},
    {"kanji": "地球", "word": "ちきゅう", "romaji": "chikyuu", "meaning": "the earth", "reading": "ちきゅう", "sentence": "地球の環境を守ることが大切です。"},
    {"kanji": "野球", "word": "やきゅう", "romaji": "yakyuu", "meaning": "baseball", "reading": "やきゅう", "sentence": "日曜日に友達と野球をしました。"},
    {"kanji": "電球", "word": "でんきゅう", "romaji": "denkyuu", "meaning": "a light bulb", "reading": "でんきゅう", "sentence": "廊下の電球が切れたので取り替えました。"},
    {"kanji": "決して", "word": "けっして", "romaji": "kesshite", "meaning": "never, by no means", "reading": "けっして", "sentence": "この約束は決して忘れません。"},
    {"kanji": "決定", "word": "けってい", "romaji": "kettei", "meaning": "a decision", "reading": "けってい", "sentence": "最終的な決定は明日発表されます。"},
    {"kanji": "（〜を）決める", "word": "きめる", "romaji": "kimeru", "meaning": "decide", "reading": "きめる", "sentence": "旅行の日程を早く決めましょう。"},
    {"kanji": "（〜が）決まる", "word": "きまる", "romaji": "kimaru", "meaning": "be decided", "reading": "きまる", "sentence": "やっと就職先が決まりました。"},
    {"kanji": "優勝", "word": "ゆうしょう", "romaji": "yuushou", "meaning": "a victory, championship", "reading": "ゆうしょう", "sentence": "私たちのチームが大会で優勝しました。"},
    {"kanji": "決勝", "word": "けっしょう", "romaji": "kesshou", "meaning": "the finals", "reading": "けっしょう", "sentence": "明日の決勝戦をテレビで見ます。"},
    {"kanji": "勝つ", "word": "かつ", "romaji": "katsu", "meaning": "win", "reading": "かつ", "sentence": "次の試合には絶対に勝ちたいです。"},
    {"kanji": "1対2", "word": "いちたいに", "romaji": "ichi tai ni", "meaning": "one to two", "reading": "いちたいに", "sentence": "試合は1対2で惜しくも負けました。"},
    {"kanji": "反対", "word": "はんたい", "romaji": "hantai", "meaning": "the opposite", "reading": "はんたい", "sentence": "その計画に反対する人が多いです。"},
    {"kanji": "（〜が）流れる", "word": "ながれる", "romaji": "nagareru", "meaning": "flow", "reading": "ながれる", "sentence": "町の中心を大きな川が流れています。"},
    {"kanji": "（〜を）流す", "word": "ながす", "romaji": "nagasu", "meaning": "let (liquid) run", "reading": "ながす", "sentence": "映画を見て感動の涙を流しました。"},
    {"kanji": "勝負", "word": "しょうぶ", "romaji": "shoubu", "meaning": "a match, a game, a contest", "reading": "しょうぶ", "sentence": "もう一回将棋で勝負しましょう。"},
    {"kanji": "負ける", "word": "まける", "romaji": "makeru", "meaning": "lose", "reading": "まける", "sentence": "強い相手に負けて悔しいです。"},
    {"kanji": "投手", "word": "とうしゅ", "romaji": "toushu", "meaning": "a pitcher", "reading": "とうしゅ", "sentence": "あの投手はとても速い球を投げます。"},
    {"kanji": "投げる", "word": "なげる", "romaji": "nageru", "meaning": "throw", "reading": "なげる", "sentence": "公園で犬にボールを投げて遊びました。"},
    {"kanji": "結果", "word": "けっか", "romaji": "kekka", "meaning": "a result", "reading": "けっか", "sentence": "試験の結果が来週届きます。"},
    {"kanji": "果物", "word": "くだもの", "romaji": "kudamono", "meaning": "fruit", "reading": "くだもの", "sentence": "毎朝新鮮な果物を食べています。"},
    {"kanji": "戦後", "word": "せんご", "romaji": "sengo", "meaning": "after the war", "reading": "せんご", "sentence": "戦後、日本の経済は急速に発展しました。"},
    {"kanji": "戦争", "word": "せんそう", "romaji": "sensou", "meaning": "war", "reading": "せんそう", "sentence": "二度と戦争が起きないことを願っています。"},
    {"kanji": "戦う", "word": "たたかう", "romaji": "tatakau", "meaning": "fight", "reading": "たたかう", "sentence": "選手たちは最後まで諦めずに戦いました。"},
    {"kanji": "経験", "word": "けいけん", "romaji": "keiken", "meaning": "an experience", "reading": "けいけん", "sentence": "海外で働いた経験があります。"},
    {"kanji": "経営", "word": "けいえい", "romaji": "keiei", "meaning": "management", "reading": "けいえい", "sentence": "叔父は小さなレストランを経営しています。"},
    {"kanji": "経済", "word": "けいざい", "romaji": "keizai", "meaning": "economy", "reading": "けいざい", "sentence": "大学で経済について学んでいます。"},
    {"kanji": "済む", "word": "すむ", "romaji": "sumu", "meaning": "be finished/over", "reading": "すむ", "sentence": "今日の仕事がやっと済みました。"},
    {"kanji": "成長", "word": "せいちょう", "romaji": "seichou", "meaning": "growth", "reading": "せいちょう", "sentence": "子どもの成長はとても早いです。"},
    {"kanji": "完成（する）", "word": "かんせい", "romaji": "kansei", "meaning": "complete", "reading": "かんせい", "sentence": "新しい橋が来月完成します。"},
    {"kanji": "成功", "word": "せいこう", "romaji": "seikou", "meaning": "success", "reading": "せいこう", "sentence": "プロジェクトは無事に成功しました。"},
    {"kanji": "貿易", "word": "ぼうえき", "romaji": "boueki", "meaning": "foreign trade", "reading": "ぼうえき", "sentence": "彼は貿易会社で働いています。"},
    {"kanji": "易しい", "word": "やさしい", "romaji": "yasashii", "meaning": "easy, plain, simple", "reading": "やさしい", "sentence": "この問題は思ったより易しかったです。"},
    {"kanji": "輸出（する）", "word": "ゆしゅつ", "romaji": "yushutsu", "meaning": "export", "reading": "ゆしゅつ", "sentence": "日本は世界各国に自動車を輸出しています。"},
    {"kanji": "輸入（する）", "word": "ゆにゅう", "romaji": "yunyuu", "meaning": "import", "reading": "ゆにゅう", "sentence": "石油のほとんどを外国から輸入しています。"},
    {"kanji": "輸送", "word": "ゆそう", "romaji": "yusou", "meaning": "transportation", "reading": "ゆそう", "sentence": "トラックで荷物を輸送します。"},
    {"kanji": "相談", "word": "そうだん", "romaji": "soudan", "meaning": "consultation", "reading": "そうだん", "sentence": "進路について先生に相談しました。"},
    {"kanji": "首相", "word": "しゅしょう", "romaji": "shushou", "meaning": "prime minister", "reading": "しゅしょう", "sentence": "首相が記者会見を行いました。"},
    {"kanji": "相手", "word": "あいて", "romaji": "aite", "meaning": "a companion, an opponent", "reading": "あいて", "sentence": "相手の気持ちを考えることが大切です。"},
    {"kanji": "文化", "word": "ぶんか", "romaji": "bunka", "meaning": "culture", "reading": "ぶんか", "sentence": "日本の伝統文化に興味があります。"},
    {"kanji": "〜化", "word": "〜か", "romaji": "-ka", "meaning": "-ization", "reading": "〜か", "sentence": "近年、社会の国際化が進んでいます。"},
    {"kanji": "化学", "word": "かがく", "romaji": "kagaku", "meaning": "chemistry", "reading": "かがく", "sentence": "高校のとき化学の授業が好きでした。"},
    {"kanji": "化学式", "word": "かがくしき", "romaji": "kagakushiki", "meaning": "chemical formula", "reading": "かがくしき", "sentence": "水の化学式はH2Oです。"},
    {"kanji": "化粧", "word": "けしょう", "romaji": "keshou", "meaning": "makeup", "reading": "けしょう", "sentence": "出かける前に化粧をしました。"},
    {"kanji": "比べる", "word": "くらべる", "romaji": "kuraberu", "meaning": "compare", "reading": "くらべる", "sentence": "二つの製品の値段を比べてみました。"},
    {"kanji": "原料", "word": "げんりょう", "romaji": "genryou", "meaning": "material", "reading": "げんりょう", "sentence": "紙は木を原料にして作られます。"},
    {"kanji": "原因", "word": "げんいん", "romaji": "gen'in", "meaning": "a cause", "reading": "げんいん", "sentence": "事故の原因を調べています。"},
    {"kanji": "国際（的）", "word": "こくさい（てき）", "romaji": "kokusai (teki)", "meaning": "international", "reading": "こくさい（てき）", "sentence": "東京で国際的な会議が開かれました。"},
    {"kanji": "交際", "word": "こうさい", "romaji": "kousai", "meaning": "association", "reading": "こうさい", "sentence": "二人は三年間交際して結婚しました。"},
    {"kanji": "会議", "word": "かいぎ", "romaji": "kaigi", "meaning": "a meeting", "reading": "かいぎ", "sentence": "午後2時から重要な会議があります。"},
    {"kanji": "議員", "word": "ぎいん", "romaji": "giin", "meaning": "a member of a congress", "reading": "ぎいん", "sentence": "市民の代表として議員が選ばれました。"},
    {"kanji": "生活", "word": "せいかつ", "romaji": "seikatsu", "meaning": "life, livelihood", "reading": "せいかつ", "sentence": "日本での生活にもすっかり慣れました。"},
    {"kanji": "活動", "word": "かつどう", "romaji": "katsudou", "meaning": "activity", "reading": "かつどう", "sentence": "休日はボランティア活動をしています。"},
    {"kanji": "大変（な）", "word": "たいへん（な）", "romaji": "taihen (na)", "meaning": "terrible, serious, very", "reading": "たいへん（な）", "sentence": "引っ越しの準備はとても大変でした。"},
    {"kanji": "変化", "word": "へんか", "romaji": "henka", "meaning": "a change", "reading": "へんか", "sentence": "季節の変化を感じます。"},
    {"kanji": "（〜が）変わる", "word": "かわる", "romaji": "kawaru", "meaning": "change", "reading": "かわる", "sentence": "信号が赤から青に変わりました。"},
    {"kanji": "（〜を）変える", "word": "かえる", "romaji": "kaeru", "meaning": "change", "reading": "かえる", "sentence": "会議の予定を来週に変えました。"},
    {"kanji": "政治家", "word": "せいじか", "romaji": "seijika", "meaning": "a statesman", "reading": "せいじか", "sentence": "あの政治家は若い人に人気があります。"},
    {"kanji": "政府", "word": "せいふ", "romaji": "seifu", "meaning": "the government", "reading": "せいふ", "sentence": "政府が新しい政策を発表しました。"},
    {"kanji": "都道府県", "word": "とどうふけん", "romaji": "todoufuken", "meaning": "prefectures", "reading": "とどうふけん", "sentence": "日本には47の都道府県があります。"},
    {"kanji": "改正", "word": "かいせい", "romaji": "kaisei", "meaning": "revision, reform", "reading": "かいせい", "sentence": "来月から新しい法律に改正されます。"},
    {"kanji": "改札口", "word": "かいさつぐち", "romaji": "kaisatsuguchi", "meaning": "a ticket gate", "reading": "かいさつぐち", "sentence": "駅の改札口の前で待ち合わせましょう。"},
    {"kanji": "改める", "word": "あらためる", "romaji": "aratameru", "meaning": "change, check", "reading": "あらためる", "sentence": "これまでの態度を改める必要があります。"},
    {"kanji": "否定（する）", "word": "ひてい", "romaji": "hitei", "meaning": "deny", "reading": "ひてい", "sentence": "彼はその噂を強く否定しました。"},
    {"kanji": "否定的（な）", "word": "ひていてき（な）", "romaji": "hiteiteki (na)", "meaning": "negative", "reading": "ひていてき（な）", "sentence": "新しい案に対して否定的な意見が多かったです。"},
    {"kanji": "目的", "word": "もくてき", "romaji": "mokuteki", "meaning": "an aim, a purpose", "reading": "もくてき", "sentence": "今回の旅行の目的は温泉に入ることです。"},
    {"kanji": "個人的（な）", "word": "こじんてき（な）", "romaji": "kojinteki (na)", "meaning": "individual, personal", "reading": "こじんてき（な）", "sentence": "それはあくまで個人的な意見です。"},
    {"kanji": "実際に", "word": "じっさいに", "romaji": "jissai ni", "meaning": "actually, really", "reading": "じっさいに", "sentence": "実際にやってみると意外と簡単でした。"},
    {"kanji": "実は", "word": "じつは", "romaji": "jitsu wa", "meaning": "to tell the truth", "reading": "じつは", "sentence": "実は、昨日から少し風邪気味なんです。"},
    {"kanji": "実験", "word": "じっけん", "romaji": "jikken", "meaning": "an experiment", "reading": "じっけん", "sentence": "研究室で毎日実験を行っています。"},
    {"kanji": "欠点", "word": "けってん", "romaji": "ketten", "meaning": "a fault, a shortcoming", "reading": "けってん", "sentence": "自分の欠点を知ることが成長につながります。"},
    {"kanji": "欠席", "word": "けっせき", "romaji": "kesseki", "meaning": "an absence from school", "reading": "けっせき", "sentence": "熱が出たので今日の授業を欠席しました。"},
    {"kanji": "欠ける", "word": "かける", "romaji": "kakeru", "meaning": "chip, lack", "reading": "かける", "sentence": "お皿の端が少し欠けてしまいました。"},
    {"kanji": "専門", "word": "せんもん", "romaji": "senmon", "meaning": "a speciality", "reading": "せんもん", "sentence": "大学での専門は心理学です。"},
    {"kanji": "専門家", "word": "せんもんか", "romaji": "senmonka", "meaning": "an expert, a professional", "reading": "せんもんか", "sentence": "法律の専門家にアドバイスをもらいました。"},
    {"kanji": "死亡", "word": "しぼう", "romaji": "shibou", "meaning": "death", "reading": "しぼう", "sentence": "交通事故による死亡者数が減少しています。"},
    {"kanji": "亡くなる", "word": "なくなる", "romaji": "nakunaru", "meaning": "die (尊敬語)", "reading": "なくなる", "sentence": "祖父は昨年90歳で亡くなりました。"},
    {"kanji": "多忙（な）", "word": "たぼう（な）", "romaji": "tabou (na)", "meaning": "very busy", "reading": "たぼう（な）", "sentence": "年末は多忙な毎日を送っています。"},
    {"kanji": "忙しい", "word": "いそがしい", "romaji": "isogashii", "meaning": "busy", "reading": "いそがしい", "sentence": "今週は仕事がとても忙しいです。"},
    {"kanji": "忘年会", "word": "ぼうねんかい", "romaji": "bounenkai", "meaning": "a year-end-party", "reading": "ぼうねんかい", "sentence": "今週の金曜日に会社の忘年会があります。"},
    {"kanji": "忘れる", "word": "わすれる", "romaji": "wasureru", "meaning": "forget", "reading": "わすれる", "sentence": "家に傘を忘れてしまいました。"},
    {"kanji": "忘れ物", "word": "わすれもの", "romaji": "wasuremono", "meaning": "a thing left behind, a lost article", "reading": "わすれもの", "sentence": "電車に忘れ物をして駅員に届けました。"},
    {"kanji": "文化祭", "word": "ぶんかさい", "romaji": "bunkasai", "meaning": "a school festival", "reading": "ぶんかさい", "sentence": "来週の文化祭でクラスのみんなと劇をします。"},
    {"kanji": "（お）祭り", "word": "（お）まつり", "romaji": "(o)matsuri", "meaning": "a festival", "reading": "（お）まつり", "sentence": "夏休みに地元のお祭りに行きました。"},
    {"kanji": "苦労", "word": "くろう", "romaji": "kurou", "meaning": "troubles, hardships", "reading": "くろう", "sentence": "若い頃の苦労は良い経験になります。"},
    {"kanji": "労働者", "word": "ろうどうしゃ", "romaji": "roudousha", "meaning": "a labourer", "reading": "ろうどうしゃ", "sentence": "労働者の権利を守ることが重要です。"},
    {"kanji": "参加（する）", "word": "さんか", "romaji": "sanka", "meaning": "participate, join", "reading": "さんか", "sentence": "明日のイベントに私も参加します。"},
    {"kanji": "増加", "word": "ぞうか", "romaji": "zouka", "meaning": "an increase", "reading": "ぞうか", "sentence": "外国人観光客が年々増加しています。"},
    {"kanji": "加える", "word": "くわえる", "romaji": "kuwaeru", "meaning": "add to", "reading": "くわえる", "sentence": "スープに少し塩を加えてください。"},
    {"kanji": "情報", "word": "じょうほう", "romaji": "jouhou", "meaning": "information", "reading": "じょうほう", "sentence": "最新の情報をインターネットで調べました。"},
    {"kanji": "表情", "word": "ひょうじょう", "romaji": "hyoujou", "meaning": "a facial expression", "reading": "ひょうじょう", "sentence": "合格の知らせを聞いて明るい表情になりました。"},
    {"kanji": "事情", "word": "じじょう", "romaji": "jijou", "meaning": "circumstance", "reading": "じじょう", "sentence": "家庭の事情で急に休むことになりました。"},
    {"kanji": "感情", "word": "かんじょう", "romaji": "kanjou", "meaning": "emotions", "reading": "かんじょう", "sentence": "彼女は感情を素直に表現する人です。"}
  ],

};

let currentDeck = [];
let index = 0;
let mode = 'K2M'; 
const radicalStudySetName = "Radicals (214)";
const studySetSelectIds = ["setSelect", "pageStudySetSelect", "mcqSetSelect", "customSetSelect"];
const viewRoutes = {
  searchView: "search",
  radicalsView: "radicals",
  flashcardView: "flashcards",
  pageStudyView: "page-study",
  mcqView: "mcq",
  customPracticeView: "custom-practice"
};
const viewTitles = {
  searchView: "Kanji Search",
  radicalsView: "Radicals",
  flashcardView: "Flashcards",
  pageStudyView: "Page Study",
  mcqView: "MCQ",
  customPracticeView: "Custom Practice"
};

let mcqQuestions = [];
let quizSubmitted = false;
let rtkKanjiEntries = [];
let rtkDataLoadPromise = null;
let radicalEntries = [];
let radicalStudyCards = [];
let radicalLoadError = "";
const confidenceStorageKey = "japaneseStudySensei:flashcardConfidence:v1";
let confidenceRatings = new Map();
let customPracticeCards = null;
let selectedCustomKanji = new Set();
let roundNotice = "";

function shuffleArray(items) {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

async function init() {
  confidenceRatings = loadConfidenceRatings();
  await loadRadicalData();
  studySetSelectIds.forEach(selectId => {
    const select = document.getElementById(selectId);
    Object.keys(allLessons).forEach(lesson => {
      const option = document.createElement("option");
      option.value = lesson;
      option.textContent = lesson;
      select.appendChild(option);
    });
    select.value = "n4";
  });
  syncViewFromRoute();
  loadDeck();
  rtkDataLoadPromise = loadRtkKanjiData();
  renderRadicalsPage();
}

function loadConfidenceRatings() {
  try {
    const stored = JSON.parse(localStorage.getItem(confidenceStorageKey) || "{}");
    if (!stored || Array.isArray(stored) || typeof stored !== "object") {
      throw new Error("Stored confidence ratings have an unexpected format.");
    }
    return new Map(
      Object.entries(stored).filter(([, rating]) => ["solid", "shaky", "hard"].includes(rating))
    );
  } catch (error) {
    console.error("Could not load flashcard confidence ratings:", error);
    return new Map();
  }
}

function saveConfidenceRatings() {
  try {
    localStorage.setItem(confidenceStorageKey, JSON.stringify(Object.fromEntries(confidenceRatings)));
  } catch (error) {
    console.error("Could not save flashcard confidence ratings:", error);
  }
}

async function loadRtkKanjiData() {
  try {
    const response = await fetch("./rtk_all_kanji_stories.json");
    if (!response.ok) throw new Error(`Kanji data request failed (${response.status}).`);
    const entries = await response.json();
    if (!Array.isArray(entries)) throw new Error("Kanji data has an unexpected format.");
    rtkKanjiEntries = entries;
  } catch (error) {
    rtkKanjiEntries = [];
    console.error("Could not load RTK kanji data:", error);
  }
  return rtkKanjiEntries;
}

async function loadRadicalData() {
  try {
    const response = await fetch("./radicals_214.json");
    if (!response.ok) throw new Error(`Radical data request failed (${response.status}).`);
    const entries = await response.json();
    if (!Array.isArray(entries) || entries.length !== 214 ||
        entries.some(entry => typeof entry.radical !== "string" || !entry.radical)) {
      throw new Error("Radical data must contain 214 valid entries.");
    }

    radicalEntries = entries;
    radicalStudyCards = entries.map(entry => ({
      kanji: entry.radical,
      word: entry.hiragana || entry.japanese_name || entry.radical,
      reading: entry.hiragana || entry.japanese_name || "",
      romaji: entry.romaji || "",
      meaning: entry.meaning || "",
      radicalNumber: entry.number,
      radicalStrokes: entry.strokes,
      radicalName: entry.japanese_name || "",
      radicalPosition: entry.position || "",
      radicalVariants: Array.isArray(entry.variants) ? entry.variants : [],
      exampleKanji: Array.isArray(entry.example_kanji) ? entry.example_kanji : []
    }));
    allLessons[radicalStudySetName] = radicalStudyCards;
  } catch (error) {
    radicalEntries = [];
    radicalStudyCards = [];
    radicalLoadError = error.message;
    console.error("Could not load radical data:", error);
  }
}

function setMode(newMode) {
  mode = newMode;
  document.querySelectorAll(".mode-btn").forEach(button => button.classList.remove("active"));
  document.getElementById(`btn-${mode}`).classList.add("active");
  resetCard();
}

function loadDeck() {
  const selectedSet = document.getElementById("setSelect").value;
  const cards = customPracticeCards || allLessons[selectedSet] || [];
  currentDeck = buildReviewDeck(cards, selectedSet);
  index = 0;
  roundNotice = "";
  resetCard();
  renderPageStudy();
  renderCustomPracticePage();
  generateQuiz();
}

function buildReviewDeck(cards, selectedSet) {
  const baseDeck = shuffleArray(cards);
  const roundDeck = [...baseDeck];
  const seenKeys = new Set();
  let insertedCopies = 0;
  baseDeck.forEach((card, baseIndex) => {
    const confidenceKey = getConfidenceKey(card, selectedSet);
    if (seenKeys.has(confidenceKey)) return;
    seenKeys.add(confidenceKey);
    const rating = confidenceRatings.get(confidenceKey);
    const repeatCount = rating === "hard" ? 3 : rating === "shaky" ? 1 : 0;
    for (let repeatIndex = 0; repeatIndex < repeatCount; repeatIndex++) {
      const reviewCopy = {
        ...card
      };
      const insertionIndex = Math.min(
        roundDeck.length,
        baseIndex + insertedCopies + 3 + repeatIndex * 2
      );
      roundDeck.splice(insertionIndex, 0, reviewCopy);
      insertedCopies++;
    }
  });
  return roundDeck;
}

function updateProgress() {
  const total = currentDeck.length;
  const current = total ? index + 1 : 0;
  const percentage = total ? Math.round((current / total) * 100) : 0;
  const notice = roundNotice ? ` · ${roundNotice}` : "";
  document.getElementById("progressText").textContent = `Word ${current} of ${total} (${percentage}%)${notice}`;
  document.getElementById("progressBar").style.width = `${percentage}%`;
}

function resetCard() {
  document.getElementById("strokeSection").style.display = "none";
  ["displaySub", "displayMeaning", "displayRomaji"].forEach(id => {
    document.getElementById(id).classList.remove("visible");
    document.getElementById(id).classList.add("hidden");
  });

  const card = currentDeck[index];
  const main = document.getElementById("displayMain");
  const sub = document.getElementById("displaySub");
  const mean = document.getElementById("displayMeaning");
  const rom = document.getElementById("displayRomaji");
  const confidenceStatus = document.getElementById("confidenceStatus");
  if (!card) {
    main.textContent = "";
    confidenceStatus.textContent = "";
    updateProgress();
    return;
  }

  const confidenceKey = card._confidenceKey || getConfidenceKey(card);
  const rating = confidenceRatings.get(confidenceKey);
  confidenceStatus.textContent = rating
    ? `Last rated ${rating.charAt(0).toUpperCase()}${rating.slice(1)}`
    : "";
  confidenceStatus.dataset.rating = rating || "";
  if (mode === "K2M") {
    main.textContent = card.kanji;
    sub.textContent = card.word;
    mean.textContent = card.meaning;
    rom.textContent = card.romaji || "";
  } else if (mode === "S2MK") {
    main.textContent = card.word;
    sub.textContent = card.kanji;
    mean.textContent = card.meaning;
    rom.textContent = card.romaji || "";
  } else {
    main.textContent = card.meaning;
    sub.textContent = card.kanji;
    mean.textContent = card.word;
    rom.textContent = card.romaji || "";
  }
  updateProgress();
}

function reveal() {
  ["displaySub", "displayMeaning", "displayRomaji"].forEach(id => {
    document.getElementById(id).classList.remove("hidden");
    document.getElementById(id).classList.add("visible");
  });
}

function changeCard(step) {
  if (!currentDeck.length) return;
  roundNotice = "";
  index = (index + step + currentDeck.length) % currentDeck.length;
  resetCard();
}

function getConfidenceKey(card, setName = document.getElementById("setSelect").value) {
  const cardIdentity = [
    card.kanji || "",
    card.word || card.reading || "",
    card.reading || "",
    card.romaji || "",
    card.meaning || ""
  ].join("|");
  return `${setName}::${cardIdentity}`;
}

function rateCurrentCard(rating) {
  const card = currentDeck[index];
  if (!card || !["solid", "shaky", "hard"].includes(rating)) return;

  const selectedSet = document.getElementById("setSelect").value;
  const confidenceKey = getConfidenceKey(card, selectedSet);
  confidenceRatings.set(confidenceKey, rating);
  saveConfidenceRatings();

  roundNotice = "";
  if (index + 1 < currentDeck.length) {
    index++;
  } else {
    const roundCards = customPracticeCards || allLessons[selectedSet] || [];
    currentDeck = buildReviewDeck(roundCards, selectedSet);
    index = 0;
    roundNotice = "New list prepared from your latest ratings";
  }
  resetCard();
}

function renderConfidenceList() {
  const selectedSet = document.getElementById("setSelect").value;
  const title = document.getElementById("confidenceListTitle");
  const content = document.getElementById("confidenceListContent");
  title.textContent = `Confidence list · ${selectedSet}`;
  content.replaceChildren();

  const uniqueCards = new Map();
  (allLessons[selectedSet] || []).forEach(card => {
    const key = getConfidenceKey(card);
    if (!uniqueCards.has(key)) uniqueCards.set(key, card);
  });

  [
    ["solid", "Solid", "Remembered"],
    ["shaky", "Shaky", "Needs another look"],
    ["hard", "Hard", "Needs more practice"]
  ].forEach(([rating, label, description]) => {
    const group = document.createElement("section");
    group.className = `confidence-list-group ${rating}-group`;
    const heading = document.createElement("h3");
    const cards = [...uniqueCards.entries()]
      .filter(([key]) => confidenceRatings.get(key) === rating)
      .map(([, card]) => card);
    heading.textContent = `${label} · ${cards.length}`;
    const subheading = document.createElement("p");
    subheading.textContent = description;
    const list = document.createElement("ul");
    if (cards.length) {
      cards.forEach(card => {
        const item = document.createElement("li");
        const kanji = document.createElement("strong");
        kanji.textContent = card.kanji || card.word || "Untitled card";
        const meaning = document.createElement("span");
        meaning.textContent = [card.word || card.reading, card.meaning].filter(Boolean).join(" · ");
        item.append(kanji, meaning);
        list.appendChild(item);
      });
    } else {
      const item = document.createElement("li");
      item.className = "confidence-empty";
      item.textContent = "No cards in this group yet.";
      list.appendChild(item);
    }
    group.append(heading, subheading, list);
    content.appendChild(group);
  });
}

function setView(viewId, updateRoute = true) {
  const resolvedViewId = viewRoutes[viewId] ? viewId : "searchView";
  document.querySelectorAll(".tool-view").forEach(view => {
    view.classList.toggle("active", view.id === resolvedViewId);
  });
  document.querySelectorAll(".feature-btn").forEach(button => {
    const isActive = button.dataset.view === resolvedViewId;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-current", isActive ? "page" : "false");
  });
  document.body.dataset.currentView = resolvedViewId;
  document.title = `${viewTitles[resolvedViewId]} · Japanese Study Sensei`;
  const route = `#${viewRoutes[resolvedViewId]}`;
  if (updateRoute && window.location.hash !== route) window.location.hash = route;
  if (updateRoute) window.scrollTo({ top: 0, behavior: "smooth" });
}

function getViewFromRoute() {
  const route = window.location.hash.slice(1);
  return Object.entries(viewRoutes).find(([, pageRoute]) => pageRoute === route)?.[0] || "searchView";
}

function syncStudySet(sourceId) {
  const selectedSet = document.getElementById(sourceId).value;
  studySetSelectIds.forEach(selectId => {
    document.getElementById(selectId).value = selectedSet;
  });
  customPracticeCards = null;
  selectedCustomKanji.clear();
  document.getElementById("customPracticeScope").textContent = "";
  loadDeck();
}

function getCustomKanjiCounts(cards) {
  const kanjiCounts = new Map();
  cards.forEach(card => {
    const characters = new Set((card.kanji || "").match(/[一-龯々〆ヶ]/g) || []);
    characters.forEach(character => {
      kanjiCounts.set(character, (kanjiCounts.get(character) || 0) + 1);
    });
  });
  return kanjiCounts;
}

function getCustomWordPool() {
  const selectedSet = document.getElementById("customSetSelect").value;
  return (allLessons[selectedSet] || []).filter(card =>
    [...new Set((card.kanji || "").match(/[一-龯々〆ヶ]/g) || [])]
      .some(character => selectedCustomKanji.has(character))
  );
}

function updateCustomPracticeControls(selectedSet, kanjiCount, syncWordCount = false) {
  const countInput = document.getElementById("customWordCount");
  const startButton = document.getElementById("startCustomPracticeBtn");
  const summary = document.getElementById("customPracticeSummary");
  const matchingWords = getCustomWordPool().length;
  const pageWordCount = (allLessons[selectedSet] || []).length;

  countInput.max = String(matchingWords);
  countInput.value = String(syncWordCount
    ? Math.max(matchingWords, 1)
    : Math.min(Math.max(Number(countInput.value) || 10, 1), matchingWords || 1));
  countInput.disabled = matchingWords === 0;
  startButton.disabled = matchingWords === 0;
  summary.textContent =
    `${selectedSet} · ${pageWordCount} words · ${kanjiCount} kanji · ` +
    `${selectedCustomKanji.size} selected · ${matchingWords} matching words`;
}

function renderCustomPracticePage(syncWordCount = false) {
  const selectedSet = document.getElementById("customSetSelect").value;
  const cards = allLessons[selectedSet] || [];
  const kanjiCounts = getCustomKanjiCounts(cards);
  const list = document.getElementById("customKanjiList");
  const selectedCount = kanjiCounts.size;

  list.replaceChildren();
  kanjiCounts.forEach((wordCount, character) => {
    const item = document.createElement("li");
    item.className = "custom-kanji-option";
    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.value = character;
    checkbox.checked = selectedCustomKanji.has(character);
    checkbox.setAttribute("aria-label", `Select kanji ${character}`);
    const glyph = document.createElement("strong");
    glyph.textContent = character;
    const count = document.createElement("span");
    count.textContent = `${wordCount} ${wordCount === 1 ? "word" : "words"}`;
    label.append(checkbox, glyph, count);
    checkbox.addEventListener("change", () => {
      if (checkbox.checked) selectedCustomKanji.add(character);
      else selectedCustomKanji.delete(character);
      updateCustomPracticeControls(selectedSet, selectedCount, true);
    });
    item.appendChild(label);
    list.appendChild(item);
  });
  if (!kanjiCounts.size) {
    const empty = document.createElement("li");
    empty.className = "custom-kanji-empty";
    empty.textContent = "No kanji are available for this study set.";
    list.appendChild(empty);
  }

  updateCustomPracticeControls(selectedSet, selectedCount, syncWordCount);
}

function renderRadicalCard(entry) {
  const article = document.createElement("article");
  article.className = "radical-card";

  const top = document.createElement("div");
  top.className = "radical-card-top";
  const number = document.createElement("span");
  number.textContent = `RADICAL ${entry.number} · ${entry.strokes} STROKE${entry.strokes === 1 ? "" : "S"}`;
  const glyph = document.createElement("strong");
  glyph.className = "radical-glyph";
  glyph.textContent = entry.radical;
  top.append(number, glyph);

  const meaning = document.createElement("h3");
  meaning.textContent = entry.meaning || "Meaning unavailable";
  const name = document.createElement("p");
  name.className = "radical-reading";
  name.textContent = [entry.japanese_name, entry.romaji].filter(Boolean).join(" · ");
  const position = document.createElement("p");
  position.className = "radical-position";
  position.textContent = `Position: ${entry.position || "Not specified"}`;
  article.append(top, meaning, name, position);

  if (Array.isArray(entry.variants) && entry.variants.length) {
    const variants = document.createElement("p");
    variants.className = "radical-variants";
    variants.textContent = `Variants · ${entry.variants.join(" / ")}`;
    article.appendChild(variants);
  }

  const examplesHeading = document.createElement("h4");
  examplesHeading.textContent = "Example kanji";
  article.appendChild(examplesHeading);
  const examples = document.createElement("div");
  examples.className = "radical-examples";
  (entry.example_kanji || []).forEach(character => {
    const exampleButton = document.createElement("button");
    exampleButton.type = "button";
    exampleButton.className = "radical-example";
    exampleButton.textContent = character;
    exampleButton.setAttribute("aria-label", `View story for example kanji ${character}`);
    exampleButton.addEventListener("click", () => showRadicalExampleStory(character));
    examples.appendChild(exampleButton);
  });
  if (!examples.childElementCount) {
    const noExamples = document.createElement("span");
    noExamples.className = "radical-no-examples";
    noExamples.textContent = "No examples listed";
    examples.appendChild(noExamples);
  }
  article.appendChild(examples);

  const actions = document.createElement("div");
  actions.className = "radical-card-actions";
  const practiceButton = document.createElement("button");
  practiceButton.type = "button";
  practiceButton.className = "action-button";
  practiceButton.textContent = "Practice this radical";
  practiceButton.addEventListener("click", () => startRadicalCard(entry));
  actions.appendChild(practiceButton);
  article.appendChild(actions);
  appendStrokeGuide(article, entry.radical);
  return article;
}

function renderRadicalsPage(query = "") {
  const grid = document.getElementById("radicalGrid");
  const status = document.getElementById("radicalSearchStatus");
  const studyButtons = document.querySelectorAll("[data-radical-mode]");
  grid.replaceChildren();

  if (radicalLoadError) {
    studyButtons.forEach(button => { button.disabled = true; });
    status.textContent = `Radical data unavailable: ${radicalLoadError}`;
    return;
  }
  studyButtons.forEach(button => { button.disabled = false; });

  const normalizedQuery = query.trim().toLocaleLowerCase();
  const matches = radicalEntries.filter(entry => {
    const fields = [
      entry.radical,
      entry.meaning,
      entry.japanese_name,
      entry.hiragana,
      entry.romaji,
      entry.position,
      String(entry.number),
      ...(entry.variants || []),
      ...(entry.example_kanji || [])
    ];
    return !normalizedQuery || fields.some(value =>
      value && value.toLocaleLowerCase().includes(normalizedQuery)
    );
  });
  status.textContent = normalizedQuery
    ? `${matches.length} of ${radicalEntries.length} radicals`
    : `${radicalEntries.length} radicals`;

  matches.forEach(entry => grid.appendChild(renderRadicalCard(entry)));
}

async function showRadicalExampleStory(character) {
  if (rtkDataLoadPromise) await rtkDataLoadPromise;
  const dialog = document.getElementById("radicalStoryDialog");
  const title = document.getElementById("radicalStoryTitle");
  const content = document.getElementById("radicalStoryContent");
  title.textContent = `Story for ${character}`;
  content.replaceChildren();
  const entry = rtkKanjiEntries.find(kanjiEntry => kanjiEntry.kanji === character);
  if (entry) {
    appendKanjiStory(content, entry);
  } else {
    const message = document.createElement("p");
    message.textContent = `No RTK story is available for ${character}.`;
    content.appendChild(message);
  }
  if (!dialog.open) dialog.showModal();
}

function selectRadicalStudySet() {
  studySetSelectIds.forEach(selectId => {
    document.getElementById(selectId).value = radicalStudySetName;
  });
  customPracticeCards = null;
  selectedCustomKanji.clear();
  document.getElementById("customPracticeScope").textContent = "";
}

function openRadicalStudy(viewId) {
  if (!radicalStudyCards.length) return;
  selectRadicalStudySet();
  loadDeck();
  setView(viewId);
}

function startRadicalCard(entry) {
  selectRadicalStudySet();
  const card = radicalStudyCards.find(studyCard => studyCard.radicalNumber === entry.number);
  if (!card) {
    console.error(`Could not find radical ${entry.radical} in the study deck.`);
    return;
  }
  customPracticeCards = [card];
  loadDeck();
  document.getElementById("customPracticeScope").textContent =
    `Custom round · radical ${entry.radical} (${entry.meaning}).`;
  setView("flashcardView");
}

function selectAllCustomKanji() {
  selectedCustomKanji = new Set(getCustomKanjiCounts(
    allLessons[document.getElementById("customSetSelect").value] || []
  ).keys());
  renderCustomPracticePage(true);
}

function clearCustomKanjiSelection() {
  selectedCustomKanji.clear();
  renderCustomPracticePage(true);
}

function startCustomPractice() {
  const selectedSet = document.getElementById("customSetSelect").value;
  const availableCards = getCustomWordPool();
  if (!availableCards.length) return;

  const requestedCount = Number(document.getElementById("customWordCount").value);
  const wordCount = Math.min(
    Math.max(Number.isInteger(requestedCount) ? requestedCount : 1, 1),
    availableCards.length
  );
  document.getElementById("customWordCount").value = String(wordCount);
  customPracticeCards = shuffleArray(availableCards).slice(0, wordCount);
  loadDeck();
  document.getElementById("customPracticeScope").textContent =
    `Custom round · ${wordCount} words selected from ${selectedSet}.`;
  setView("flashcardView");
}

function syncViewFromRoute() {
  const viewId = getViewFromRoute();
  setView(viewId, false);
  if (!Object.values(viewRoutes).includes(window.location.hash.slice(1))) {
    history.replaceState(null, "", "#search");
  }
}

function getQuestionParts(card, direction) {
  const reading = card.word || card.reading || "";
  const parts = {
    K2R: [card.kanji, reading, card.meaning],
    R2K: [reading, card.kanji],
    K2M: [card.kanji, card.meaning],
    M2K: [card.meaning, card.kanji]
  };
  return parts[direction] || parts.K2M;
}

function renderPageStudy() {
  const direction = document.getElementById("pageStudyDirection").value;
  const pageStudyDeck = allLessons[document.getElementById("setSelect").value] || [];
  const grid = document.getElementById("pageStudyGrid");
  grid.replaceChildren();

  pageStudyDeck.forEach((card, indexInPage) => {
    const [prompt, answer] = getQuestionParts(card, direction);
    const article = document.createElement("article");
    article.className = "study-card";
    const promptText = document.createElement("div");
    promptText.className = "study-prompt";
    promptText.textContent = prompt;
    const answerText = document.createElement("p");
    answerText.className = "study-answer";
    answerText.textContent = answer;
    answerText.id = `study-answer-${indexInPage}`;
    const readingText = document.createElement("p");
    readingText.className = "study-detail";
    readingText.textContent = `Reading: ${card.reading || card.word || ""}`;
    const meaningText = document.createElement("p");
    meaningText.className = "study-detail";
    meaningText.textContent = `Meaning: ${card.meaning || "Not available"}`;
    const answerPanel = document.createElement("div");
    answerPanel.className = "study-answer-panel is-hidden";
    answerPanel.id = `study-answer-panel-${indexInPage}`;
    answerPanel.append(answerText, readingText, meaningText);
    const revealButton = document.createElement("button");
    revealButton.type = "button";
    revealButton.className = "action-button";
    revealButton.textContent = "Show answer";
    revealButton.setAttribute("aria-controls", answerPanel.id);
    revealButton.setAttribute("aria-expanded", "false");
    revealButton.addEventListener("click", () => {
      const isHidden = answerPanel.classList.toggle("is-hidden");
      revealButton.textContent = isHidden ? "Show answer" : "Hide answer";
      revealButton.setAttribute("aria-expanded", String(!isHidden));
    });

    const storyButton = document.createElement("button");
    storyButton.type = "button";
    storyButton.className = "action-button";
    storyButton.textContent = "View kanji stories";
    storyButton.setAttribute("aria-controls", "pageStudyStoryDialog");
    storyButton.setAttribute("aria-haspopup", "dialog");
    storyButton.addEventListener("click", async () => {
      if (rtkDataLoadPromise) await rtkDataLoadPromise;
      const dialog = document.getElementById("pageStudyStoryDialog");
      const title = document.getElementById("pageStudyStoryTitle");
      const content = document.getElementById("pageStudyStoryContent");
      title.textContent = card.radicalNumber
        ? `Example kanji stories for radical ${card.kanji}`
        : `Kanji stories for ${card.kanji || card.word || "this card"}`;
      content.replaceChildren();
      const characters = card.radicalNumber && Array.isArray(card.exampleKanji)
        ? card.exampleKanji
        : [...new Set([...(card.kanji || "")].filter(character => /[一-龯]/.test(character)))];
      const entriesByKanji = new Map(rtkKanjiEntries.map(entry => [entry.kanji, entry]));
      const stories = characters.map(character => entriesByKanji.get(character)).filter(Boolean);
      if (stories.length) {
        stories.forEach(entry => appendKanjiStory(content, entry));
      } else {
        const message = document.createElement("p");
        message.textContent = "No RTK stories are available for this card's kanji.";
        content.appendChild(message);
      }
      if (!dialog.open) dialog.showModal();
    });

    const actions = document.createElement("div");
    actions.className = "study-card-actions";
    actions.append(revealButton, storyButton);
    article.append(promptText, answerPanel, actions);
    grid.appendChild(article);
  });
}

function showAllPageStudyAnswers() {
  document.querySelectorAll("#pageStudyGrid .study-card").forEach(article => {
    const answerPanel = article.querySelector(".study-answer-panel");
    const revealButton = article.querySelector(".study-card-actions .action-button");
    answerPanel.classList.remove("is-hidden");
    revealButton.textContent = "Hide answer";
    revealButton.setAttribute("aria-expanded", "true");
  });
}

function generateQuiz() {
  const deck = allLessons[document.getElementById("setSelect").value] || [];
  const direction = document.getElementById("mcqDirection").value;
  const answers = [...new Set(deck.map(card => getQuestionParts(card, direction)[1]).filter(Boolean))];
  mcqQuestions = shuffleArray(deck).map(card => {
    const [prompt, answer] = getQuestionParts(card, direction);
    const distractors = shuffleArray(answers.filter(option => option !== answer)).slice(0, 3);
    return { prompt, answer, options: shuffleArray([answer, ...distractors]) };
  });
  quizSubmitted = false;

  const questions = document.getElementById("mcqQuestions");
  questions.replaceChildren();
  document.getElementById("mcqResult").textContent = "";
  mcqQuestions.forEach((question, questionIndex) => {
    const article = document.createElement("article");
    article.className = "mcq-question";
    article.dataset.questionIndex = String(questionIndex);
    const heading = document.createElement("h3");
    heading.textContent = `${questionIndex + 1}. ${question.prompt}`;
    const options = document.createElement("div");
    options.className = "mcq-options";
    question.options.forEach((option, optionIndex) => {
      const label = document.createElement("label");
      label.className = "mcq-option";
      label.dataset.option = option;
      const input = document.createElement("input");
      input.type = "radio";
      input.name = `question-${questionIndex}`;
      input.value = String(optionIndex);
      const text = document.createElement("span");
      text.textContent = option;
      label.append(input, text);
      options.appendChild(label);
    });
    article.append(heading, options);
    questions.appendChild(article);
  });
}

function submitQuiz(event) {
  event.preventDefault();
  if (quizSubmitted) return;

  let correctCount = 0;
  document.querySelectorAll(".mcq-question").forEach((article, questionIndex) => {
    const question = mcqQuestions[questionIndex];
    const selected = article.querySelector("input:checked");
    const selectedOption = selected ? question.options[Number(selected.value)] : null;
    const isCorrect = selectedOption === question.answer;
    if (isCorrect) correctCount++;
    article.classList.add(isCorrect ? "is-correct" : "is-incorrect");

    article.querySelectorAll(".mcq-option").forEach(label => {
      if (label.dataset.option === question.answer) label.classList.add("is-correct");
      if (selectedOption !== question.answer && label.dataset.option === selectedOption) {
        label.classList.add("is-wrong");
      }
      label.querySelector("input").disabled = true;
    });
  });
  quizSubmitted = true;
  document.getElementById("mcqResult").textContent = `You got ${correctCount} of ${mcqQuestions.length} correct.`;
}

function searchVocabulary(query) {
  const normalizedQuery = query.trim().toLocaleLowerCase();
  if (!normalizedQuery) return [];
  const vocabularyMatches = [];
  Object.entries(allLessons).forEach(([lesson, cards]) => {
    cards.forEach(card => {
      const fields = [card.kanji, card.word, card.reading, card.romaji, card.meaning, card.sentence];
      if (fields.some(value => value && value.toLocaleLowerCase().includes(normalizedQuery))) {
        vocabularyMatches.push({ ...card, lesson });
      }
    });
  });
  const queriedKanji = [...new Set([...query].filter(character => /[一-龯]/.test(character)))];
  const entriesByKanji = new Map(rtkKanjiEntries.map(entry => [entry.kanji, entry]));
  const rtkMatches = queriedKanji.length
    ? queriedKanji.map(character => entriesByKanji.get(character)).filter(Boolean)
    : rtkKanjiEntries.filter(entry => {
      const wordFields = (entry.words || []).flatMap(word => [
        word.word,
        word.hiragana,
        word.romaji,
        word.meaning
      ]);
      const fields = [
        entry.keyword,
        entry.story,
        entry.frame ? String(entry.frame) : "",
        entry.lesson ? String(entry.lesson) : "",
        ...(entry.primitives || []),
        ...wordFields
      ];
      return fields.some(value => value && value.toLocaleLowerCase().includes(normalizedQuery));
    });

  const formattedRtkMatches = rtkMatches.map(entry => ({
    ...entry,
    rtk: true
  }));
  return queriedKanji.length && formattedRtkMatches.length
    ? formattedRtkMatches
    : [...formattedRtkMatches, ...vocabularyMatches];
}

function findWordsContainingKanji(kanji) {
  const words = new Map();
  rtkKanjiEntries.forEach(entry => {
    (entry.words || []).forEach(word => {
      if (!word.word || !word.word.includes(kanji)) return;
      const key = `${word.word}|${word.hiragana || ""}|${word.romaji || ""}`;
      if (!words.has(key)) words.set(key, word);
    });
  });
  return [...words.values()];
}

function appendStrokeGuide(container, kanji, reading = "") {
  const strokeButton = document.createElement("button");
  strokeButton.type = "button";
  strokeButton.className = "action-button";
  strokeButton.textContent = "Show strokes";
  const strokeSection = document.createElement("div");
  strokeSection.className = "stroke-section";
  strokeButton.addEventListener("click", async () => {
    const isOpen = strokeSection.style.display === "block";
    strokeSection.style.display = isOpen ? "none" : "block";
    strokeButton.textContent = isOpen ? "Show strokes" : "Hide strokes";
    if (!isOpen && !strokeSection.dataset.loaded) {
      strokeSection.dataset.loaded = "true";
      await renderStrokeRows({ kanji, reading }, strokeSection);
    }
  });
  container.append(strokeButton, strokeSection);
}

function appendKanjiStory(container, entry, headingTag = "h4") {
  const section = document.createElement("section");
  section.className = "rtk-story";
  const heading = document.createElement(headingTag);
  heading.className = "rtk-story-character";
  heading.textContent = `${entry.kanji}${entry.keyword ? ` — ${entry.keyword}` : ""}`;
  const story = document.createElement("p");
  story.textContent = entry.story || "No story is available for this kanji.";
  section.append(heading, story);
  if (Array.isArray(entry.primitives) && entry.primitives.length) {
    const primitives = document.createElement("p");
    primitives.textContent = `Primitives: ${entry.primitives.join(", ")}`;
    section.appendChild(primitives);
  }
  appendStrokeGuide(section, entry.kanji);
  container.appendChild(section);
}

function renderRtkSearchResult(entry) {
  const article = document.createElement("article");
  article.className = "search-result rtk-result";
  const words = findWordsContainingKanji(entry.kanji);
  const heading = document.createElement("h3");
  heading.textContent = entry.kanji;
  article.appendChild(heading);

  const metadata = document.createElement("p");
  metadata.className = "rtk-meta";
  metadata.textContent = entry.keyword || "Kanji story";
  article.appendChild(metadata);

  const mainStory = document.createElement("section");
  mainStory.className = "rtk-story";
  const storyHeading = document.createElement("h4");
  storyHeading.className = "rtk-story-label";
  storyHeading.textContent = "Kanji story";
  const story = document.createElement("p");
  story.textContent = entry.story || "No story is available for this kanji.";
  mainStory.append(storyHeading, story);
  if (Array.isArray(entry.primitives) && entry.primitives.length) {
    const primitives = document.createElement("p");
    primitives.textContent = `Primitives: ${entry.primitives.join(", ")}`;
    mainStory.appendChild(primitives);
  }
  appendStrokeGuide(mainStory, entry.kanji);
  article.appendChild(mainStory);

  const wordsHeading = document.createElement("h4");
  wordsHeading.textContent = `Vocabulary · ${words.length}`;
  article.appendChild(wordsHeading);
  if (!words.length) {
    const empty = document.createElement("p");
    empty.textContent = "No matching words are available.";
    article.appendChild(empty);
    return article;
  }

  const wordList = document.createElement("div");
  wordList.className = "rtk-word-list";
  wordList.id = `rtk-words-${entry.frame || entry.kanji.codePointAt(0)}`;
  wordList.hidden = true;
  const entriesByKanji = new Map(rtkKanjiEntries.map(kanjiEntry => [kanjiEntry.kanji, kanjiEntry]));
  words.forEach(word => {
    const wordCard = document.createElement("section");
    wordCard.className = "rtk-word";
    const wordHeading = document.createElement("h5");
    wordHeading.textContent = word.word;
    wordCard.appendChild(wordHeading);

    const details = [
      word.hiragana ? `Reading: ${word.hiragana}` : "",
      word.romaji ? `Romaji: ${word.romaji}` : "",
      word.meaning ? `Meaning: ${word.meaning}` : ""
    ].filter(Boolean);
    if (details.length) {
      const detailText = document.createElement("p");
      detailText.textContent = details.join(" · ");
      wordCard.appendChild(detailText);
    }

    const revealButton = document.createElement("button");
    revealButton.type = "button";
    revealButton.className = "action-button";
    revealButton.textContent = "View stories";
    const stories = document.createElement("div");
    stories.className = "rtk-word-stories";
    revealButton.addEventListener("click", () => {
      const isOpen = stories.style.display === "block";
      stories.style.display = isOpen ? "none" : "block";
      revealButton.textContent = isOpen ? "View stories" : "Hide stories";
      if (!isOpen && !stories.dataset.loaded) {
        stories.dataset.loaded = "true";
        const characters = [...new Set([...word.word].filter(character => /[一-龯]/.test(character)))];
        const storyEntries = characters.map(character => entriesByKanji.get(character)).filter(Boolean);
        if (storyEntries.length) {
          storyEntries.forEach(storyEntry => appendKanjiStory(stories, storyEntry));
        } else {
          const message = document.createElement("p");
          message.textContent = "No RTK stories are available for this word's kanji.";
          stories.appendChild(message);
        }
      }
    });
    wordCard.append(revealButton, stories);
    wordList.appendChild(wordCard);
  });

  const toggleWordsButton = document.createElement("button");
  toggleWordsButton.type = "button";
  toggleWordsButton.className = "action-button rtk-toggle-words";
  toggleWordsButton.textContent = `Show vocabulary (${words.length})`;
  toggleWordsButton.setAttribute("aria-controls", wordList.id);
  toggleWordsButton.setAttribute("aria-expanded", "false");
  toggleWordsButton.addEventListener("click", () => {
    wordList.hidden = !wordList.hidden;
    const expanded = !wordList.hidden;
    toggleWordsButton.textContent = expanded ? "Hide vocabulary" : `Show vocabulary (${words.length})`;
    toggleWordsButton.setAttribute("aria-expanded", String(expanded));
  });
  article.appendChild(toggleWordsButton);
  article.appendChild(wordList);
  return article;
}

async function renderSearchResults(query) {
  const results = document.getElementById("searchResults");
  const status = document.getElementById("searchStatus");
  results.replaceChildren();
  if (rtkDataLoadPromise) await rtkDataLoadPromise;
  const matches = searchVocabulary(query);
  if (!matches.length) {
    status.textContent = "No matching vocabulary found.";
    return;
  }

  const visibleMatches = matches.slice(0, 50);
  status.textContent = matches.length > visibleMatches.length
    ? `Showing ${visibleMatches.length} of ${matches.length} matches.`
    : `${matches.length} match${matches.length === 1 ? "" : "es"} found.`;

  visibleMatches.forEach(card => {
    if (card.rtk) {
      results.appendChild(renderRtkSearchResult(card));
      return;
    }
    const article = document.createElement("article");
    article.className = "search-result";
    const heading = document.createElement("h3");
    heading.append(document.createTextNode(card.kanji || card.word || ""));
    const reading = document.createElement("span");
    reading.textContent = card.word || card.reading || "";
    heading.appendChild(reading);
    const meaning = document.createElement("p");
    meaning.textContent = `Meaning: ${card.meaning || "Not available"}`;
    const lesson = document.createElement("p");
    lesson.textContent = `Page: ${card.lesson}`;
    article.append(heading, meaning, lesson);
    if (card.sentence) {
      const sentence = document.createElement("p");
      sentence.textContent = `Example: ${card.sentence}`;
      article.appendChild(sentence);
    }

    appendStrokeGuide(article, card.kanji || card.word || "", card.reading || card.word || "");
    results.appendChild(article);
  });
}

function toggleStrokes() {
  const section = document.getElementById("strokeSection");
  const isOpen = section.style.display === "block";
  section.style.display = isOpen ? "none" : "block";
  if (!isOpen) {
    reveal();
    renderStrokes();
  }
}

async function renderStrokes() {
  const section = document.getElementById("strokeSection");
  section.replaceChildren();
  const heading = document.createElement("div");
  heading.className = "stroke-heading";
  const title = document.createElement("h2");
  title.textContent = "Stroke order guide";
  const description = document.createElement("p");
  description.textContent = "Start with the complete character, then follow each numbered step.";
  heading.append(title, description);
  section.appendChild(heading);
  await renderStrokeRows(currentDeck[index], section);
}

async function renderStrokeRows(card, section) {
  const kanjis = [...new Set((card.kanji || "").split("").filter(character => /[一-龯]/.test(character)))];
  if (!kanjis.length) {
    const message = document.createElement("p");
    message.textContent = "No kanji characters are available for stroke practice.";
    section.appendChild(message);
    return;
  }

  for (const [characterIndex, character] of kanjis.entries()) {
    const codePoint = character.codePointAt(0);
    const hex = codePoint.toString(16).padStart(5, "0");
    const row = document.createElement("div");
    row.className = "kanji-row";
    const info = document.createElement("div");
    info.className = "kanji-info";
    const kanjiCharacter = document.createElement("span");
    kanjiCharacter.className = "kanji-character";
    kanjiCharacter.textContent = character;
    const reading = document.createElement("span");
    reading.className = "kanji-reading";
    const cardReading = Array.isArray(card.readings) ? card.readings[characterIndex] : card.reading;
    reading.textContent = cardReading && cardReading !== "0" ? cardReading : card.word || "";
    const animateButton = document.createElement("button");
    animateButton.type = "button";
    animateButton.className = "btn-animate";
    animateButton.textContent = "Loading strokes…";
    animateButton.disabled = true;
    const area = document.createElement("div");
    area.className = "writing-area";
    info.append(kanjiCharacter, reading, animateButton);
    row.append(info, area);
    section.appendChild(row);

    try {
      const response = await fetch(`https://raw.githubusercontent.com/KanjiVG/kanjivg/master/kanji/${hex}.svg`);
      if (!response.ok) throw new Error(`Stroke data request failed (${response.status}).`);
      const svgText = await response.text();
      const svgDocument = new DOMParser().parseFromString(svgText, "image/svg+xml");
      if (svgDocument.querySelector("parsererror")) throw new Error("Stroke data could not be parsed.");
      const sourceSvg = svgDocument.documentElement;
      sourceSvg.querySelectorAll("script, foreignObject").forEach(element => element.remove());
      sourceSvg.querySelectorAll("*").forEach(element => {
        [...element.attributes].forEach(attribute => {
          if (/^on/i.test(attribute.name) || /^(href|xlink:href)$/i.test(attribute.name)) {
            element.removeAttribute(attribute.name);
          }
        });
      });
      const paths = sourceSvg.querySelectorAll("path");
      if (!paths.length) throw new Error("No stroke paths were found.");

      const animatedBox = document.createElement("div");
      animatedBox.className = "stroke-box current-character";
      animatedBox.dataset.step = "Full character";
      animatedBox.appendChild(sourceSvg.cloneNode(true));
      area.appendChild(animatedBox);
      animateButton.textContent = "Play stroke animation";
      animateButton.disabled = false;
      animateButton.addEventListener("click", () => playAnimation(animatedBox));

      for (let step = 1; step <= paths.length; step++) {
        const stepBox = document.createElement("div");
        stepBox.className = "stroke-box";
        stepBox.dataset.step = `Step ${step}`;
        const stepSvg = sourceSvg.cloneNode(true);
        stepSvg.querySelectorAll("path").forEach((path, pathIndex) => {
          if (pathIndex < step) path.style.stroke = pathIndex === step - 1 ? "#d95d54" : "#344054";
          else path.style.display = "none";
        });
        stepBox.appendChild(stepSvg);
        area.appendChild(stepBox);
      }
    } catch (error) {
      animateButton.textContent = "Stroke guide unavailable";
      const message = document.createElement("p");
      message.textContent = `Stroke guide unavailable for ${character}: ${error.message}`;
      row.appendChild(message);
    }
  }
}

function playAnimation(box) {
  const paths = box.querySelectorAll("path");
  const strokeDuration = 1.1;
  const strokeInterval = 1.25;
  paths.forEach((path, pathIndex) => {
    const length = path.getTotalLength();
    path.style.strokeDasharray = String(length);
    path.style.strokeDashoffset = String(length);
    path.style.animation = "none";
    void path.offsetWidth;
    path.style.animation = `writePath ${strokeDuration}s cubic-bezier(0.45, 0, 0.2, 1) forwards`;
    path.style.animationDelay = `${pathIndex * strokeInterval}s`;
  });
}

studySetSelectIds.forEach(selectId => {
  document.getElementById(selectId).addEventListener("change", () => syncStudySet(selectId));
});
document.getElementById("btn-K2M").addEventListener("click", () => setMode("K2M"));
document.getElementById("btn-S2MK").addEventListener("click", () => setMode("S2MK"));
document.getElementById("btn-M2SK").addEventListener("click", () => setMode("M2SK"));
document.getElementById("revealBtn").addEventListener("click", reveal);
document.getElementById("strokesBtn").addEventListener("click", toggleStrokes);
document.getElementById("previousBtn").addEventListener("click", () => changeCard(-1));
document.getElementById("nextBtn").addEventListener("click", () => changeCard(1));
document.querySelectorAll(".confidence-button").forEach(button => {
  button.addEventListener("click", () => rateCurrentCard(button.dataset.rating));
});
document.getElementById("revealConfidenceListBtn").addEventListener("click", () => {
  renderConfidenceList();
  const dialog = document.getElementById("confidenceListDialog");
  if (!dialog.open) dialog.showModal();
});
document.getElementById("closeConfidenceList").addEventListener("click", () => {
  document.getElementById("confidenceListDialog").close();
});
document.getElementById("confidenceListDialog").addEventListener("click", event => {
  if (event.target === event.currentTarget) event.currentTarget.close();
});
document.querySelectorAll(".feature-btn").forEach(button => {
  button.addEventListener("click", () => setView(button.dataset.view));
});
window.addEventListener("hashchange", syncViewFromRoute);
document.getElementById("pageStudyDirection").addEventListener("change", renderPageStudy);
document.getElementById("showAllPageStudyAnswersBtn").addEventListener("click", showAllPageStudyAnswers);
document.getElementById("closePageStudyStories").addEventListener("click", () => {
  document.getElementById("pageStudyStoryDialog").close();
});
document.getElementById("pageStudyStoryDialog").addEventListener("click", event => {
  if (event.target === event.currentTarget) event.currentTarget.close();
});
document.getElementById("mcqDirection").addEventListener("change", generateQuiz);
document.getElementById("newQuizBtn").addEventListener("click", generateQuiz);
document.getElementById("mcqForm").addEventListener("submit", submitQuiz);
document.getElementById("startCustomPracticeBtn").addEventListener("click", startCustomPractice);
document.getElementById("selectAllCustomKanjiBtn").addEventListener("click", selectAllCustomKanji);
document.getElementById("clearCustomKanjiBtn").addEventListener("click", clearCustomKanjiSelection);
document.getElementById("radicalSearchInput").addEventListener("input", event => {
  renderRadicalsPage(event.currentTarget.value);
});
document.querySelectorAll("[data-radical-mode]").forEach(button => {
  button.addEventListener("click", () => openRadicalStudy(button.dataset.radicalMode));
});
document.getElementById("closeRadicalStories").addEventListener("click", () => {
  document.getElementById("radicalStoryDialog").close();
});
document.getElementById("radicalStoryDialog").addEventListener("click", event => {
  if (event.target === event.currentTarget) event.currentTarget.close();
});
document.getElementById("kanjiSearchForm").addEventListener("submit", event => {
  event.preventDefault();
  renderSearchResults(document.getElementById("kanjiSearchInput").value);
});

init().catch(error => {
  console.error("Could not initialize Japanese Study Sensei:", error);
});

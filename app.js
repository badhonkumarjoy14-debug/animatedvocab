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
]


};

let currentDeck = [];
let index = 0;
let mode = 'K2M'; 

// --- NEW SHUFFLE FUNCTION ---
function shuffleDeck() {
  // Fisher-Yates Shuffle Algorithm
  for (let i = currentDeck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [currentDeck[i], currentDeck[j]] = [currentDeck[j], currentDeck[i]];
  }
  index = 0; // Reset to start of the newly shuffled deck
  resetCard();
}
// ----------------------------

let mcqQuestions = [];
let quizSubmitted = false;

function shuffleArray(items) {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function init() {
  const select = document.getElementById("setSelect");
  Object.keys(allLessons).forEach(lesson => {
    const option = document.createElement("option");
    option.value = lesson;
    option.textContent = lesson;
    select.appendChild(option);
  });
  select.value = "n4";
  loadDeck();
}

function setMode(newMode) {
  mode = newMode;
  document.querySelectorAll(".mode-btn").forEach(button => button.classList.remove("active"));
  document.getElementById(`btn-${mode}`).classList.add("active");
  resetCard();
}

function loadDeck() {
  currentDeck = [...allLessons[document.getElementById("setSelect").value]];
  shuffleDeck();
  index = 0;
  resetCard();
  renderPageStudy();
  generateQuiz();
}

function updateProgress() {
  const total = currentDeck.length;
  const current = total ? index + 1 : 0;
  const percentage = total ? Math.round((current / total) * 100) : 0;
  document.getElementById("progressText").textContent = `Word ${current} of ${total} (${percentage}%)`;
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
  if (!card) {
    main.textContent = "";
    updateProgress();
    return;
  }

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
  index = (index + step + currentDeck.length) % currentDeck.length;
  resetCard();
}

function setView(viewId) {
  document.querySelectorAll(".tool-view").forEach(view => {
    view.classList.toggle("active", view.id === viewId);
  });
  document.querySelectorAll(".feature-btn").forEach(button => {
    const isActive = button.dataset.view === viewId;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-current", isActive ? "page" : "false");
  });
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
  const pageStudyDeck = shuffleArray(allLessons[document.getElementById("setSelect").value] || []);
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
    article.append(promptText, answerPanel, revealButton);
    grid.appendChild(article);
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
  const matches = [];
  Object.entries(allLessons).forEach(([lesson, cards]) => {
    cards.forEach(card => {
      const fields = [card.kanji, card.word, card.reading, card.romaji, card.meaning, card.sentence];
      if (fields.some(value => value && value.toLocaleLowerCase().includes(normalizedQuery))) {
        matches.push({ ...card, lesson });
      }
    });
  });
  return matches;
}

function renderSearchResults(query) {
  const results = document.getElementById("searchResults");
  const status = document.getElementById("searchStatus");
  results.replaceChildren();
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
        await renderStrokeRows(card, strokeSection);
      }
    });
    article.append(strokeButton, strokeSection);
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

document.getElementById("setSelect").addEventListener("change", loadDeck);
document.getElementById("btn-K2M").addEventListener("click", () => setMode("K2M"));
document.getElementById("btn-S2MK").addEventListener("click", () => setMode("S2MK"));
document.getElementById("btn-M2SK").addEventListener("click", () => setMode("M2SK"));
document.getElementById("revealBtn").addEventListener("click", reveal);
document.getElementById("strokesBtn").addEventListener("click", toggleStrokes);
document.getElementById("previousBtn").addEventListener("click", () => changeCard(-1));
document.getElementById("nextBtn").addEventListener("click", () => changeCard(1));
document.querySelectorAll(".feature-btn").forEach(button => {
  button.addEventListener("click", () => setView(button.dataset.view));
});
document.getElementById("pageStudyDirection").addEventListener("change", renderPageStudy);
document.getElementById("shufflePageBtn").addEventListener("click", renderPageStudy);
document.getElementById("mcqDirection").addEventListener("change", generateQuiz);
document.getElementById("newQuizBtn").addEventListener("click", generateQuiz);
document.getElementById("mcqForm").addEventListener("submit", submitQuiz);
document.getElementById("kanjiSearchForm").addEventListener("submit", event => {
  event.preventDefault();
  renderSearchResults(document.getElementById("kanjiSearchInput").value);
});
init();

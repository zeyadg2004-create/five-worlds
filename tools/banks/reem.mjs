import { A_, P, W_, R_, D_, T_ } from "./helpers.mjs";

export const reem = {
  id: "reem",
  nameAr: "REEM — أكاديمية اللانهاية",
  nameEn: "REEM — The Infinity Academy",
  sig: "ZEYAD ♡ REEM",
  pass: "reem2027",
  themeColor: "#4B2E83",
  toAr: "يا ريم",
  toEn: "Reem",
  taglineAr: "أكاديمية اللغات والفضول والاكتشاف — زياد وريم",
  taglineEn: "An academy of languages, curiosity and discovery — Zeyad & Reem",
  introAr: "أكاديمية كاملة: مختبر فرنسي، عالم دارجة مغربية، تحدّي إنجليزي، ورشة إبداع، وجواز سفر للمغامرات. تعلّمي، العبي، واكتشفي.",
  introEn: "A whole academy: a French lab, a Moroccan Darija world, an English challenge, a creativity studio, and an adventure passport. Learn, play, discover.",
  closingAr: "كل لغة تعلّمتيها اليوم هي باب صغير للغد. أكاديمية اللانهاية تبقى مفتوحة.",
  closingEn: "Every language you learn today is a small door to tomorrow. The Infinity Academy stays open.",
  personality: { ar: "أكاديمي مشرق، فضولي، لطيف، يحب الألوان البنفسجية والوردية.", en: "Bright, curious, kind academic with lavender and rose colours." },
  areas: {
    welcome: { ar: "بوابة اللانهاية", en: "Infinity Gate", da: "قوس ضوء بنفسجي يفتح الأكاديمية", de: "A violet light arch opening the academy" },
    map: { ar: "خريطة الرحلة", en: "Journey Map", da: "مدن ونجوم ومحطات تعلم", de: "Cities, stars and learning stops" },
    library: { ar: "المكتبة الرقمية", en: "Digital Library", da: "رسائل وأفكار وحكايات وقصائد", de: "Messages, ideas, stories and poems" },
    academy: { ar: "قاعات الدراسة", en: "Study Halls", da: "دروس واختبارات ومختبرات اللغات", de: "Lessons, quizzes and language labs" },
    games: { ar: "ساحة الألعاب اللغوية", en: "Language Playground", da: "ألغاز وكلمات وتحديات", de: "Riddles, words and challenges" },
    lab: { ar: "ورشة الإبداع", en: "Creativity Studio", da: "مصنع الهدايا ومحرك الحكايات", de: "Gift factory and story studio" },
    story: { ar: "المسرح الرقمي", en: "Digital Theater", da: "مشاهد متحركة وفصول تفاعلية", de: "Animated scenes and interactive chapters" },
    garden: { ar: "الحديقة اللانهائية", en: "Infinity Garden", da: "أوسمة وأمنيات ونجوم", de: "Badges, wishes and stars" },
    calendar: { ar: "بوابة الزمن 2027", en: "Time Portal 2027", da: "رحلة اثني عشر شهرًا", de: "A twelve-month journey" },
    secret: { ar: "الغرفة السرية", en: "Secret Room", da: "أبواب سرية وهمسات", de: "Secret doors and whispers" },
    memories: { ar: "أرشيف الرحلة", en: "Journey Archive", da: "كبسولة زمنية ومتحف صغير", de: "Time capsule and small museum" },
    finale: { ar: "حفل التخرج", en: "Graduation Ceremony", da: "ديسمبر 2027 — شهادة اللانهاية", de: "December 2027 — the Infinity certificate" }
  },
  cats: {
    messages: [{ ar: "صباح", en: "Morning" }, { ar: "مساء", en: "Evening" }, { ar: "تشجيع", en: "Encouragement" }, { ar: "اشتياق", en: "Longing" }, { ar: "امتنان", en: "Gratitude" }, { ar: "فضول", en: "Curiosity" }],
    ideas: [{ ar: "تعلّم", en: "Learning" }, { ar: "لغات", en: "Languages" }, { ar: "إبداع", en: "Creativity" }, { ar: "اكتشاف", en: "Discovery" }],
    challenges: [{ ar: "كلمة اليوم", en: "Word of the day" }, { ar: "سريع", en: "Quick" }, { ar: "معًا", en: "Together" }, { ar: "تأمل", en: "Reflection" }],
    stories: [{ ar: "رحلات", en: "Journeys" }, { ar: "حكايات لغات", en: "Language tales" }, { ar: "خيال", en: "Fantasy" }],
    lessons: [{ ar: "الفرنسية", en: "French" }, { ar: "الدارجة", en: "Darija" }, { ar: "الإنجليزية", en: "English" }, { ar: "المهارات", en: "Skills" }, { ar: "الثقافات", en: "Cultures" }],
    games: [{ ar: "ألعاب لغوية", en: "Language games" }],
    cinematic: [{ ar: "مشاهد", en: "Scenes" }, { ar: "تفاعلي", en: "Interactive" }, { ar: "بطاقات", en: "Cards" }, { ar: "مناجاة", en: "Monologue" }]
  },
  atoms: A_([
    ["كلمة جديدة", "a new word", "كل كلمة جديدة تفتح نافذة صغيرة على عالم.", "Every new word opens a small window onto a world.", "تعلّمي اليوم كلمة واحدة واستخدميها في جملة.", "Learn one word today and use it in a sentence.", "ما أجمل كلمة تعلمتها هذا الأسبوع؟", "What is the loveliest word you learned this week?"],
    ["الدارجة المغربية", "Moroccan Darija", "الدارجة لغة قريبة من القلب وسهلة حين تُسمع كثيرًا.", "Darija is a language close to the heart and easy once heard often.", "ردّدي عبارة مغربية واحدة اليوم مع صاحبتك.", "Repeat one Moroccan phrase today with someone you like.", "أي عبارة مغربية تشعرك بالدفء؟", "Which Moroccan phrase feels warm to you?"],
    ["الفرنسية", "French", "الفرنسية لغة أنيقة تحتاج فقط إلى أذن صبورة.", "French is an elegant language that only needs a patient ear.", "اقرئي جملة فرنسية بصوت هادئ مرتين.", "Read one French sentence quietly twice.", "ما الكلمة الفرنسية التي تحبين نطقها؟", "Which French word do you love to say?"],
    ["الإنجليزية", "English", "الإنجليزية تفتح أبوابًا واسعة، والتدرّب أهم من الكمال.", "English opens wide doors, and practice matters more than perfection.", "استخدمي كلمة إنجليزية جديدة اليوم في جملة كاملة.", "Use one new English word today in a full sentence.", "ما الجملة الإنجليزية التي تتذكرينها دائمًا؟", "Which English sentence do you always remember?"],
    ["أول جملة في محادثة", "the first sentence of a conversation", "أصعب جملة هي الأولى، وبعدها يصبح الكلام أسهل.", "The hardest sentence is the first; after that, talking gets easier.", "ابدئي اليوم محادثة بجملة قصيرة ولطيفة.", "Start one conversation today with a short, kind sentence.", "ما أول جملة تقولينها عادة؟", "What is the first sentence you usually say?"],
    ["الثقة عند الكلام", "confidence in speaking", "الثقة ليست بلا أخطاء، بل أن تتكلمي رغم الخوف.", "Confidence is not having no mistakes, but speaking despite fear.", "قولي جملة بلغة أخرى ولو بكلمة ناقصة.", "Say a sentence in another language even with a word missing.", "متى شعرتِ بثقة كبيرة وأنتِ تتكلمين؟", "When did you feel most confident speaking?"],
    ["الاستماع الجيد", "good listening", "من يستمع جيدًا يتعلم أسرع من من يتكلم كثيرًا.", "Whoever listens well learns faster than whoever talks a lot.", "استمعي اليوم لمقطع قصير وركّزي على اللحن فقط.", "Listen today to a short clip and focus only on the melody.", "ما اللغة التي تحبين الاستماع إليها؟", "Which language do you love to listen to?"],
    ["المفردات الجديدة", "new vocabulary", "المفردات الصغيرة تكفي لتكوين جمل كبيرة.", "Small words are enough to build big sentences.", "اختاري خمس كلمات جديدة وضعيها في دفتر صغير.", "Pick five new words and write them in a small notebook.", "ما أكثر كلمة تنسينها؟", "Which word do you forget the most?"],
    ["النطق", "pronunciation", "النطق مهارة تُبنى بالتكرار الهادئ لا بالاستعجال.", "Pronunciation is a skill built by calm repetition, not rushing.", "اختاري صوتًا واحدًا صعبًا وتدرّبي عليه اليوم.", "Pick one hard sound and practise it today.", "ما الصوت الذي تجدينه صعبًا؟", "Which sound do you find hard?"],
    ["الأخطاء الجميلة", "beautiful mistakes", "الخطأ في لغة جديدة شهادة أنكِ تحاولين.", "A mistake in a new language is proof that you are trying.", "احتفلي بخطأ واحد تعلمتِ منه اليوم.", "Celebrate one mistake you learned from today.", "ما أجمل خطأ تعلمتِ منه؟", "What is the loveliest mistake you learned from?"],
    ["الثقافة المغربية", "Moroccan culture", "المغرب بلد الألوان والضيافة والتفاصيل الجميلة.", "Morocco is a country of colours, hospitality and lovely details.", "تعلّمي اليوم عادة مغربية صغيرة واحدة.", "Learn one small Moroccan custom today.", "ما أكثر شيء تحبينه في المغرب؟", "What do you love most about Morocco?"],
    ["مدن المغرب", "Moroccan cities", "لكل مدينة مغربية صوت ولون ورائحة خاصة.", "Each Moroccan city has its own voice, colour and scent.", "اقرئي اليوم عن مدينة مغربية واحدة لا تعرفينها.", "Read today about one Moroccan city you do not know.", "أي مدينة مغربية تحلمين بزيارتها؟", "Which Moroccan city do you dream of visiting?"],
    ["المطبخ المغربي", "Moroccan food", "الطعام لغة ثانية يكفي أن تتذوقيها.", "Food is a second language; tasting it is enough.", "تعلّمي اليوم اسم طبق مغربي واحد.", "Learn the name of one Moroccan dish today.", "ما الطبق المغربي الذي تودين تجربته؟", "Which Moroccan dish would you like to try?"],
    ["باريس", "Paris", "باريس ليست مكانًا فقط، بل فكرة عن الجمال والضوء.", "Paris is not only a place, but an idea about beauty and light.", "تعلّمي اليوم كلمة فرنسية عن المدينة أو السفر.", "Learn one French word today about city or travel.", "ما الشيء الذي تحبين رؤيته في باريس؟", "What would you love to see in Paris?"],
    ["القراءة", "reading", "قراءة صفحة واحدة يوميًا أقوى من انتظار الوقت المثالي.", "Reading one page a day is stronger than waiting for the perfect time.", "اقرئي اليوم صفحة واحدة عشوائية من المكتبة.", "Read one random page from the library today.", "ما الذي تحبين قراءته أكثر؟", "What do you like reading most?"],
    ["الكتابة", "writing", "الكتابة ترتيب الأفكار على الورق حتى تصبح أخف.", "Writing arranges thoughts on paper until they feel lighter.", "اكتبي ثلاث جمل عن يومكِ بلغتين مختلفتين.", "Write three sentences about your day in two languages.", "ما الجملة التي تحبين كتابتها دائمًا؟", "Which sentence do you love writing most?"],
    ["الترجمة", "translation", "الترجمة الجيدة تنقل الإحساس لا الكلمات فقط.", "Good translation carries the feeling, not just the words.", "ترجمي اليوم جملة مصرية إلى الدارجة.", "Translate one Egyptian sentence into Darija today.", "ما الكلمة التي يصعب ترجمتها؟", "Which word is hard to translate?"],
    ["الرحلة", "the journey", "الرحلة أجمل من الوصول لأنها تخبرك من أنتِ.", "The journey is lovelier than arriving because it tells you who you are.", "خططي اليوم لرحلة صغيرة قريبة.", "Plan one small nearby trip today.", "أين تحبين أن تكونين بعد سنة؟", "Where would you like to be in a year?"],
    ["جواز السفر", "the passport", "جواز السفر ليس ورقة فقط، بل تذكرة إلى تجارب جديدة.", "A passport is not just paper; it is a ticket to new experiences.", "أضيفي اليوم ختمًا جديدًا في جواز سفرك.", "Add one new stamp to your passport today.", "أي ختم جديد تحبين الحصول عليه؟", "Which new stamp would you love to get?"],
    ["الفضول", "curiosity", "الفضول الصغير يوميًا يصنع معرفة كبيرة بعد سنة.", "Daily small curiosity builds big knowledge after a year.", "اسألي اليوم سؤالًا لم تسأليه من قبل.", "Ask one question today you have never asked before.", "ما السؤال الذي يشغل ذهنكِ هذه الأيام؟", "Which question occupies your mind these days?"],
    ["المغامرة", "adventure", "المغامرة ليست السفر البعيد، بل أن تجربي شيئًا للمرة الأولى.", "Adventure is not travelling far; it is trying something for the first time.", "جرّبي اليوم شيئًا لم تفعليه من قبل.", "Try one thing today you have never done before.", "ما آخر مغامرة صغيرة خضتِها؟", "What was your last small adventure?"],
    ["الإبداع", "creativity", "الإبداع خيال يستخدم اليدين اليوم.", "Creativity is imagination using its hands today.", "اصنعي اليوم شيئًا صغيرًا بيدكِ دون هاتف.", "Make one small thing with your hands today, no phone.", "ما الشيء الذي تحبين صناعته؟", "What do you love making?"],
    ["الخيال", "imagination", "الخيال يوسّع الحياة أكثر مما تفعل الأشياء.", "Imagination widens life more than things do.", "تخيّلي اليوم مشهدًا جميلًا واكتبيه في جملتين.", "Imagine one lovely scene today and write it in two lines.", "ما القصة التي تحبين تخيّلها؟", "Which story do you love imagining?"],
    ["الصداقة", "friendship", "اللغة الجميلة هي التي تجعل الناس يشعرون بالأمان.", "The loveliest language is the one that makes people feel safe.", "أرسلي اليوم رسالة لطيفة لشخص لم تتحدثي معه منذ فترة.", "Send a kind message today to someone you have not talked to in a while.", "من صديقكِ الذي يجعلك تضحكين؟", "Which friend makes you laugh?"],
    ["التعلم باللعب", "learning by playing", "اللعب أسرع طريق لحفظ ما يظهر أنه صعب.", "Play is the fastest path to remembering what seemed hard.", "العب اليوم لعبة لغوية واحدة قبل أن تدرسى.", "Play one language game today before you study.", "ما اللعبة التي تحبينها؟", "Which game do you love?"],
    ["الذاكرة", "memory", "الذاكرة تحفظ ما نربطه بشيء جميل.", "Memory keeps what we connect to something beautiful.", "اربطي اليوم كلمة جديدة بشيء تحبينه.", "Link one new word today to something you love.", "ما الكلمة التي تتذكرينها بسبب أغنية؟", "Which word do you remember because of a song?"],
    ["الروتين الصغير", "a small routine", "خمس دقائق يوميًا تخلب خمس سنوات. ", "Five minutes a day steal from five years.", "خصّصي اليوم خمس دقائق للغة تحبينها.", "Give five minutes today to a language you love.", "ما لغة تحبين أن تتقنيها؟", "Which language would you love to master?"],
    ["التشجيع", "encouragement", "كلمة تشجيع واحدة قد تفتح يومًا كاملًا.", "One word of encouragement can open a whole day.", "شجّعي اليوم صديقًا يحاول شيئًا جديدًا.", "Encourage a friend today who is trying something new.", "من الشخص الذي يشجعكِ دائمًا؟", "Who always encourages you?"],
    ["الفخر", "pride", "الفخر أن تنظر إلى ما قطعته من بعيد.", "Pride is looking at how far you have come.", "اكتبي اليوم ثلاث خطوات أنجزتِها هذا العام.", "Write three steps you achieved this year.", "بماذا تشعرين بالفخر اليوم؟", "What are you proud of today?"],
    ["الحلم الكبير", "the big dream", "الحلم الكبير يبدأ من خطوة صغيرة تُكرَّر.", "A big dream begins with one small step repeated.", "اكتبي خطوة صغيرة واحدة اليوم نحو حلمكِ.", "Write one small step today toward your dream.", "ما حلمكِ الكبير هذا العام؟", "What is your big dream this year?"]
  ]),
  words: [
    ...W_("لغات", [["كلمة", "أصغر وحدة في اللغة", "the smallest unit of language"], ["جملة", "كلمات مجتمعة تعطي معنى", "words joined to give meaning"], ["حرف", "جزء من الكلمة", "a part of a word"], ["ترجمة", "تعني لغة بلغة أخرى", "meaning in another language"], ["لغة", "وسيلة الكلام", "a means of speech"]]),
    ...W_("مدن", [["مراكش", "مدينة مغربية حمراء", "a red Moroccan city"], ["الرباط", "عاصمة المغرب", "the capital of Morocco"], ["باريس", "عاصمة فرنسا", "the capital of France"], ["فاس", "مدينة مغربية عريقية", "an ancient Moroccan city"], ["طنجة", "مدينة بين بحرين", "a city between two seas"]]),
    ...W_("طعام", [["طاجين", "طبق مغربي مشهور", "a famous Moroccan dish"], ["كسكس", "طبق شعبي مغربي", "a popular Moroccan dish"], ["أتاي", "شاي مغربي بالنعناع", "Moroccan mint tea"], ["خبز", "طعام أساسي", "a basic food"], ["حلوة", "شيء حلو", "something sweet"]]),
    ...W_("ثقافة", [["زليج", "بلاط مزخرف مغربي", "Moroccan decorative tiles"], ["قفطان", "لباس تقليدي", "a traditional dress"], ["سوق", "مكان بيع وشراء", "a place to buy and sell"], ["قصبة", "قلعة قديمة", "an old fortress"], ["ريح", "هواء يتحرك", "moving air"]]),
    ...W_("رحلة", [["تذكرة", "ورقة السفر", "a travel paper"], ["حقيبة", "تحمل الأشياء في السفر", "carries things on a trip"], ["خريطة", "دليل الطريق", "a guide to the road"], ["مطار", "مكان الطائرات", "where planes are"], ["فندق", "مكان النوم في السفر", "a place to sleep while travelling"]]),
    ...W_("مشاعر", [["فرح", "شعور جميل", "a lovely feeling"], ["فخر", "اعتزاز بما فعلته", "pride in what you did"], ["شجاعة", "قوة القلب", "strength of heart"], ["أمل", "انتظار شيء جميل", "waiting for something good"], ["فضول", "حب المعرفة", "love of knowing"]]),
    ...W_("بحر", [["موج", "حركة الماء", "movement of water"], ["سفينة", "تسير فوق الماء", "travels on water"], ["لؤلؤة", "جوهرة من الصدف", "a gem from a shell"], ["ميناء", "مكان السفن", "where ships stay"], ["شاطئ", "حد البحر", "the edge of the sea"]]),
    ...W_("سماء", [["نجمة", "ضوء في الليل", "a light in the night"], ["قمر", "يظهر ليلًا", "it appears at night"], ["سحاب", "يعطي المطر", "it gives rain"], ["شمس", "ضوء النهار", "the light of day"], ["مطر", "ماء من السماء", "water from the sky"]])
  ],
  wordCats: [
    { id: "لغات", ar: "لغات", en: "Languages" }, { id: "مدن", ar: "مدن", en: "Cities" }, { id: "طعام", ar: "طعام", en: "Food" },
    { id: "ثقافة", ar: "ثقافة", en: "Culture" }, { id: "رحلة", ar: "رحلة", en: "Travel" }, { id: "مشاعر", ar: "مشاعر", en: "Feelings" },
    { id: "بحر", ar: "بحر", en: "Sea" }, { id: "سماء", ar: "سماء", en: "Sky" }
  ],
  riddles: R_([
    ["شيء إذا نطقتَه صحّ، وإذا كتبتَه زاد حرفًا؟", "Say it and it is right; write it and it gains a letter?", "العلم", "Knowledge", "يبدأ بحرف العين", "It starts with a known letter"],
    ["لغة يُحكى بها في المغرب ولا تُكتب كثيرًا، ما هي؟", "A language spoken in Morocco but rarely written. What is it?", "الدارجة", "Darija", "لغة الكلام اليومية", "The everyday spoken tongue"],
    ["مدينة مغربية تُسمى المدينة الحمراء، ما هي؟", "A Moroccan city called the Red City. Which one?", "مراكش", "Marrakech", "في جنوب المغرب", "In southern Morocco"],
    ["شيء يفتح أبوابًا جديدة ولا يُرى، ما هو؟", "It opens new doors and cannot be seen. What is it?", "اللغة", "A language", "نتكلم بها", "We speak it"],
    ["شيء إذا عرفتَه صار كل شيء أسهل، ما هو؟", "Once you know it, everything becomes easier. What is it?", "المعنى", "Meaning", "في الكلمات", "Inside words"],
    ["كتاب بلا ورق ولا غلاف، ما هو؟", "A book with no paper and no cover. What is it?", "الكلمة", "A word", "تُقال", "It is spoken"],
    ["شيء تمر به من بلد إلى بلد بلا جناح، ما هو؟", "It crosses countries without wings. What is it?", "الرسالة", "A letter", "تصل إلى البريد", "It arrives by post"],
    ["شيء له لسان ولا يتكلم، ما هو؟", "It has a tongue but cannot speak. What is it?", "الكتاب", "A book", "تقرأ فيه", "You read it"],
    ["شيء يزيد حين تشاركه، ما هو؟", "It grows when you share it. What is it?", "المعرفة", "Knowledge", "في العقل", "In the mind"],
    ["حرفان يكوّنان لغة كاملة، ما هي؟", "Two letters make a whole language? No — but what is the first Arabic letter?", "الألف", "Alif", "أول الحروف", "The first letter"],
    ["مدينة فرنسية تُعرف ببرجها، ما هي؟", "A French city known for its tower. Which one?", "باريس", "Paris", "عاصمة فرنسا", "Capital of France"],
    ["شيء يكتب ولا يقرأ، ما هو؟", "It writes and cannot read. What is it?", "القلم", "A pen", "في اليد", "In the hand"],
    ["مدرسة بلا جدران، ما هي؟", "A school with no walls. What is it?", "الإنترنت", "The internet", "تتعلم منه", "You learn from it"],
    ["شيء إذا أخذت منه بقي في مكانه، ما هو؟", "Take from it and it stays where it was. What is it?", "الصورة", "A picture", "تراها", "You see it"],
    ["شيء يُقال بلا صوت، ما هو؟", "It is said without a sound. What is it?", "الكتابة", "Writing", "على الورق", "On paper"],
    ["صوتان يجمعان الناس، ما هما؟", "Two sounds bring people together. What are they?", "الكلام والضحك", "Speech and laughter", "في المحادثة", "In conversation"],
    ["بلد فيه صحارى وجبال وبحر في جهة واحدة، ما هو؟", "A country with deserts, mountains and sea. Which one?", "المغرب", "Morocco", "شمال أفريقيا", "North Africa"],
    ["شيء كلما قرأتَه أكثر فهمتَه أكثر، ما هو؟", "The more you read it, the more you understand it. What is it?", "النص", "A text", "على الصفحة", "On the page"],
    ["جملة قصيرة تُقال عند الدخول، ما هي؟", "A short phrase said when entering. What is it?", "مرحبا", "Hello", "تحية", "A greeting"],
    ["شيء يحفظ الكلمات من النسيان، ما هو؟", "It keeps words from being forgotten. What is it?", "الدفتر", "A notebook", "تكتب فيه", "You write in it"],
    ["لغة العالم الأكثر انتشارًا في العلوم، ما هي؟", "The most common language in science. What is it?", "الإنجليزية", "English", "تتحدث بها كثير من الدول", "Spoken in many countries"],
    ["شيء يجعلك تفهم من أمامك دون كلام، ما هو؟", "It lets you understand someone without words. What is it?", "الانتباه", "Attention", "بالعين", "With the eyes"],
    ["شيء يبدأ بحرف ويصير عالمًا، ما هو؟", "It starts with a letter and becomes a world. What is it?", "الكلمة", "A word", "في القاموس", "In the dictionary"],
    ["ساعة بلا عقارب تعلمك الكثير، ما هي؟", "A clock without hands that teaches you much. What is it?", "التجربة", "Experience", "تأتي مع الوقت", "It comes with time"]
  ]),
  duas: D_([
    ["دعاء الصباح", "Morning wish", "صباحكِ خير وبركة، ويومكِ مليء بأشياء جميلة تعلمينها.", "May your morning be good and blessed, and your day full of lovely things to learn."],
    ["دعاء التوفيق", "A wish for success", "ربنا يوفقكِ في دراستكِ ويسهّل لكِ كل صعب.", "May your studies go well and every difficulty become easy."],
    ["دعاء الفرح", "A wish for joy", "أتمنى أن تضحكي كثيرًا اليوم، وأن يفرح قلبكِ بلا سبب.", "I wish you laugh a lot today, and your heart rejoices for no reason."],
    ["دعاء الحفظ", "A wish for protection", "ربنا يحفظكِ في كل مكان تذهبين إليه.", "May you be kept safe everywhere you go."],
    ["دعاء الحلم", "A wish for the dream", "أتمنى أن تتحقق أحلامكِ الكبيرة واحدة بعد واحدة.", "I wish your big dreams come true one after another."],
    ["دعاء الراحة", "A wish for rest", "ربنا يعطيكِ راحة بال وهدوءًا في قلبكِ.", "May you be given peace of mind and calm in your heart."],
    ["دعاء الصديق", "A wish for friendship", "أتمنى أن تجدي دائمًا من يفهمكِ ويقف بجانبكِ.", "I wish you always find someone who understands you and stands by you."],
    ["دعاء الأم", "A wish for your mother", "ربنا يحفظ أمكِ ويمدّ في عمرها على خير.", "May your mother be kept safe and blessed with a long life."],
    ["دعاء السفر", "A wish for travel", "أتمنى أن تزوري كل مدينة في قلبكِ بأمان.", "I wish you visit every city in your heart safely."],
    ["دعاء النجاح", "A wish for success", "ربنا يفتح لكِ أبوابًا لم تكوني تتوقعينها.", "May doors open for you that you never expected."],
    ["دعاء القلب", "A wish for the heart", "أتمنى أن يبقى قلبكِ هادئًا مطمئنًا.", "I wish your heart stays calm and at peace."],
    ["دعاء الغد", "A wish for tomorrow", "أتمنى أن يكون غدكِ أجمل من اليوم.", "I wish tomorrow is lovelier than today."]
  ]),
  frames: {
    openers: P([
      ["صباح الخير يا ريم،", "Good morning, Reem,"], ["مساء الخير يا ريم،", "Good evening, Reem,"],
      ["مرحبًا يا ريم،", "Hello Reem,"], ["رسالة صغيرة من الأكاديمية:", "A small message from the academy:"],
      ["يا ريم،", "Reem,"], ["بعد يوم طويل، كلمة لكِ:", "After a long day, a word for you:"],
      ["صباح اللغات الجميلة،", "Morning of lovely languages,"], ["كلمة من زياد:", "A word from Zeyad:"],
      ["قبل أن تبدئي يومكِ،", "Before you start your day,"], ["مساء هادئ يا ريم:", "A quiet evening, Reem:"]
    ]),
    closers: P([
      ["أتمنى لكِ يومًا مليئًا بالاكتشاف.", "I wish you a day full of discovery."],
      ["تعلّمي شيئًا صغيرًا اليوم وافرحي به.", "Learn one small thing today and enjoy it."],
      ["خذي وقتكِ، أنا فخور بكِ.", "Take your time; I am proud of you."],
      ["كل خطوة صغيرة تحسب.", "Every small step counts."],
      ["لا تنسي أن تضحكي اليوم.", "Do not forget to laugh today."],
      ["الأكاديمية لا تُغلق أبوابها.", "The academy never closes its doors."],
      ["أنا سعيد أنكِ هنا.", "I am glad you are here."],
      ["غدًا كلمة جديدة أيضًا.", "Tomorrow comes another new word."]
    ]),
    ps: P([
      ["ملاحظة: كلمة فرنسية واحدة تكفي اليوم.", "P.S. One French word is enough today."],
      ["ملاحظة صغيرة: اشربي ماء.", "Small note: drink water."],
      ["تكملة: جرّبي نطقها بصوت عالٍ.", "P.S. Try saying it aloud."],
      ["وتذكّري: الخطأ جزء من التعلم.", "And remember: mistakes are part of learning."],
      ["نهاية صغيرة: احتفظي بها في مفضلتك.", "Small ending: keep it in your favourites."],
      ["وأخيرًا: لا تنامي متأخرة.", "Lastly: do not sleep too late."],
      ["مع وعد برسالة أخرى غدًا.", "With a promise of another message tomorrow."],
      ["ومهما كان، لكِ مكانة ثابتة.", "And whatever happens, your place is steady."]
    ]),
    reasonFrames: P([
      ["سبب جميل:", "A lovely reason:"], ["أقدّر فيكِ:", "I appreciate in you:"],
      ["شيء لا يتكرر:", "Something that does not repeat:"], ["لأنكِ ريم:", "Because you are Reem:"]
    ]),
    supportFrames: P([
      ["لو كان اليوم صعبًا، تذكّر:", "If today is hard, remember:"],
      ["اقرأي هذا بهدوء:", "Read this quietly:"], ["خذي نفسًا؛ أنا معكِ:", "Take a breath; I am with you:"],
      ["رسالة أيام صعبة:", "A hard-day message:"]
    ]),
    wishFrames: P([
      ["أتمنى لكِ:", "I wish you:"], ["دعائي اليوم:", "My wish today:"],
      ["أمنية صغيرة لكِ:", "A small wish for you:"], ["لو اخترت لكِ شيئًا:", "If I chose one thing for you:"]
    ]),
    giftFrames: P([
      ["صندوق صغير فيه:", "A small box holding:"], ["افتحي بهدوء:", "Open slowly:"],
      ["بداخل الهدية:", "Inside the gift:"], ["غلاف ورقي ورسالة:", "Paper wrap and a message:"]
    ]),
    doorFrames: P([
      ["خلف الباب:", "Behind the door:"], ["الباب انفتح على:", "The door opened on:"],
      ["لأنكِ وصلتِ إلى هنا:", "Because you reached here:"], ["رسالة الباب:", "Message of the door:"]
    ]),
    whisperFrames: P([
      ["همسة:", "A whisper:"], ["قالت الأكاديمية:", "The academy said:"],
      ["بصوت منخفض:", "In a quiet voice:"], ["سرّ صغير:", "A little secret:"]
    ]),
    huntFrames: P([
      ["ابحثي قرب «{t}».", "Look near “{tEn}”."], ["ستجدينها بين «{t}».", "You will find it among “{tEn}”."],
      ["تلميح: فكّري في «{t}».", "Hint: think of “{tEn}”."], ["هي قريبة من «{t}».", "It is close to “{tEn}”."]
    ]),
    museumFrames: P([
      ["قطعة من «{t}»:", "A piece of “{tEn}”:"], ["في القاعة الأولى:", "In the first hall:"],
      ["جناح صغير لـ«{t}»:", "A small wing for “{tEn}”:"]
    ]),
    futureFrames: P([
      ["إذا قرأتِها لاحقًا، تذكّري:", "If you read this later, remember:"],
      ["رسالة من الحاضر إلى الغد:", "A letter from today to tomorrow:"],
      ["احتفظي بها لهناك:", "Keep it for over there:"]
    ]),
    neverFrames: P([
      ["شيء لم أقله بعد:", "Something I have not said yet:"], ["بصدق:", "Honestly:"],
      ["لم أجد وقتًا لأقول:", "I never found time to say:"], ["أعتذر أنني تأخرت في قول:", "Sorry I was late in saying:"]
    ]),
    pickQuestions: P([
      ["اختر كلمة اليوم:", "Choose today's word:"], ["أيهما أقرب لكِ اليوم؟", "Which is closer to you today?"],
      ["رسالتان واختيار واحد:", "Two messages, one choice:"], ["أيهما تحتاجينه أكثر الآن؟", "Which do you need more right now?"]
    ]),
    apologyPrompts: P([
      ["اكتبي اعتذارًا صادقًا دون مبررات طويلة.", "Write an honest apology without long excuses."],
      ["اذكري شيئًا واحدًا تقدّريه فيها حقًا.", "Name one thing you truly appreciate in them."],
      ["اكتبي ما كنتِ تتمنين قوله منذ زمن.", "Write what you have long wished to say."],
      ["اعترفي بشيء صغير وتعهدي بخطوة.", "Admit one small thing and promise one step."],
      ["اكتبي رسالة تقدير بثلاث جمل فقط.", "Write a thank-you in just three sentences."],
      ["اكتبي اعتذارًا لنفسك أيضًا.", "Write an apology to yourself too."]
    ]),
    activityWeekly: P([["هذا الأسبوع:", "This week:"], ["مهمة الأسبوع:", "This week's mission:"], ["خطوة الأسبوع:", "The week's step:"]]),
    activityMonthly: P([["هذا الشهر:", "This month:"], ["هدف الشهر:", "The month's goal:"], ["مهمة الشهر:", "This month's mission:"]]),
    activityDaily: P([["اليوم:", "Today:"], ["خطوة اليوم:", "Today's step:"], ["مهمة اليوم:", "Today's mission:"]]),
    story: {
      titles: P([
        ["رحلة الكلمة الأولى", "The First Word Journey"], ["لغتان وقلب واحد", "Two Tongues, One Heart"], ["باب اللانهاية", "The Infinity Door"],
        ["قطار الرباط", "The Rabat Train"], ["دفتر باريس", "The Paris Notebook"], ["حكاية الدارجة", "The Darija Tale"],
        ["مفتاح المدينة", "The City Key"], ["ضوء المكتبة", "Library Light"], ["سفر بلا حقيبة", "Travelling Light"],
        ["جملة في المطر", "A Sentence in the Rain"], ["دفتر الأمنيات", "The Wishes Notebook"], ["خريطة النجوم", "The Star Map"],
        ["اللغة الثالثة", "The Third Language"], ["رسالة من البحر", "A Letter from the Sea"], ["حلم الأكاديمية", "The Academy Dream"]
      ]),
      open: P([
        ["في صباح مشرق، بدأت الرحلة من «{t}».", "On a bright morning, the journey began with “{tEn}”."],
        ["كانت الأكاديمية هادئة، إلا من «{t}» التي كانت تنتظر.", "The academy was quiet, except for “{tEn}” waiting there."],
        ["على درج المكتبة، وُجدت ورقة صغيرة عن «{t}».", "On the library steps lay a small paper about “{tEn}”."],
        ["في مدينة بعيدة، فتحت البطاقة على «{t}».", "In a far city, the card opened on “{tEn}”."],
        ["لم يكن في الحقيبة سوى دفتر وقلم و«{t}».", "In the bag there was only a notebook, a pen and “{tEn}”."]
      ]),
      mid: P([
        ["ثم جاءت «{t}» في أبسط صورة.", "Then “{tEn}” arrived in its simplest form."],
        ["بين لغة وأخرى، ظهرت «{t}» كجسر صغير.", "Between one language and another, “{tEn}” appeared like a small bridge."],
        ["في تلك الساعة، صارت «{t}» درسًا يوميًا.", "That hour, “{tEn}” became a daily lesson."],
        ["مع كل خطوة، اقتربت «{t}» أكثر.", "With every step, “{tEn}” came closer."],
        ["كانت «{t}» هي المفتاح الصغير.", "“{tEn}” was the small key."]
      ]),
      turn: P([
        ["وهنا تغيّر كل شيء بسبب «{t}».", "And here everything changed because of “{tEn}”."],
        ["جملة واحدة عن «{t}» فتحت الباب.", "One sentence about “{tEn}” opened the door."],
        ["عندها فهمت أن «{t}» ليست صعبة كما ظنّت.", "Then she understood “{tEn}” was not as hard as she thought."],
        ["صارت «{t}» عادةً صغيرة كل صباح.", "“{tEn}” became a small morning habit."],
        ["في الطريق، كانت «{t}» هي الرفيقة.", "On the road, “{tEn}” was the companion."]
      ]),
      end: P([
        ["وانتهت الرحلة، وبقيت «{t}» في الدفتر.", "The journey ended, and “{tEn}” stayed in the notebook."],
        ["أُغلق الدفتر، وبدأت حكاية جديدة من «{t}».", "The notebook closed, and a new story began from “{tEn}”."],
        ["لم تكن هذه النهاية، كانت أول ختم في الجواز.", "This was not the end; it was the first stamp in the passport."],
        ["وعلى الغلاف كُتب: كل شيء يبدأ من «{t}».", "On the cover it was written: everything starts with “{tEn}”."],
        ["ومن يومها، صار لكل يوم كلمة جديدة.", "From that day, every day had a new word."]
      ])
    },
    cinematicScene: P([
      ["المشهد يفتح على «{t}» في ضوء بنفسجي هادئ.", "The scene opens on “{tEn}” in soft violet light."],
      ["كاميرا بطيئة تمر فوق مكتبة مليئة بـ«{t}».", "A slow camera drifts over a library full of “{tEn}”."],
      ["لقطة قريبة: دفتر مفتوح على «{t}».", "Close-up: an open notebook on “{tEn}”."],
      ["قوس ضوء يُفتح على مساحة اسمها «{t}».", "An arch of light opens on a space named “{tEn}”."]
    ]),
    cinematicCard: P([
      ["بطاقة أكاديمية تحمل:", "An academy card carries:"], ["اكتبها في دفترك:", "Write it in your notebook:"],
      ["احتفظ بها كختم:", "Keep it like a stamp:"]
    ]),
    cinematicMono: P([
      ["بصوت منخفض في قاعة فارغة:", "In a quiet voice in an empty hall:"], ["مناجاة طالبة قبل الامتحان:", "A student's monologue before an exam:"],
      ["كأن أحدهم يشرح بهدوء:", "As if someone explains quietly:"]
    ])
  },
  filmTitle: ["حكاية أول كلمة — فيلم قصير", "The First Word — a short film"],
  certTitle: ["شهادة اللانهاية — أكاديمية ريم", "Infinity Certificate — Reem's Academy"],
  certBody: ["نُمنح هذه الشهادة تقديرًا للرحلة، وللغة الجديدة التي صارت جزءًا من الحكاية.", "Awarded for the journey, and for the new language that became part of the story."],
  closingTitle: ["حفل التخرج", "Graduation Ceremony"],
  closingAr: "كل لغة تعلمتيها هي ختم في جواز سفرك إلى العالم. الأكاديمية تبقى مفتوحة.",
  closingEn: "Every language you learned is a stamp in your passport to the world. The academy stays open.",
  newyearAr: "ليلة رأس السنة 2027 في أكاديمية ريم — بداية عام من اللغات والاكتشاف.",
  newyearEn: "New Year's night 2027 in Reem's Academy — the start of a year of languages and discovery.",
  legend: {
    keyName: ["KEY 02 — مفتاح الاكتشاف", "KEY 02 — The Discovery Key"],
    keyId: "key02",
    keyHint: ["اجمع ثلاث مفاتيح صغيرة في الغرفة السرية، ثم ستفتح قاعة اللانهاية.", "Gather three small keys in the Secret Room, then the Infinity Hall opens."],
    keyReward: ["مفتاح الاكتشاف: يضيف ختمًا ذهبيًا إلى جواز سفرك ويفتح النهاية السرية.", "The Discovery Key adds a gold stamp to your passport and opens the secret ending."],
    universe: {
      nameAr: "الكون السري للأكاديمية", nameEn: "The Academy's Secret Universe",
      rooms: [
        { id: "u1", titleAr: "قاعة اللغات المنسية", titleEn: "Hall of Forgotten Languages", descAr: "أجب صح لتعبر.", descEn: "Answer correctly to pass." },
        { id: "u2", titleAr: "غرفة الكلمة", titleEn: "The Word Room", descAr: "اكتب الكلمة السرية.", descEn: "Type the secret word." },
        { id: "u3", titleAr: "قاعة اللانهاية", titleEn: "The Infinity Hall", descAr: "اختر طريقك الأخير.", descEn: "Choose your last path." }
      ],
      challenges: [
        ["تحدي الختم الأول", "The First Stamp Challenge", "أكمل درسًا واحدًا اليوم.", "Complete one lesson today."],
        ["تحدي الترجمة", "The Translation Challenge", "ترجم جملة من المصرية إلى الدارجة.", "Translate one Egyptian sentence into Darija."],
        ["تحدي الكلمة النادرة", "The Rare Word Challenge", "تعلّم كلمة فرنسية جديدة واكتبها.", "Learn one new French word and write it down."]
      ],
      rare: ["نجمة اللانهاية", "The Infinity Star", "نجمة نادرة تظهر لمن أكمل نصف الرحلة.", "A rare star for those who completed half the journey."],
      ending: ["نهاية سرية: الختم الأخير", "Secret ending: The Last Stamp", "جواز سفرك يحمل ختمًا لا يوجد في أي مكان آخر: «تعلّمتِ لأنك أحببتِ».", "Your passport carries a stamp found nowhere else: “you learned because you loved”."]
    },
    finale: {
      nameAr: "حفل التخرج", nameEn: "The Graduation Ceremony",
      stages: [
        ["الافتتاح", "The Opening", "قاعة ممتلئة بأسماء اللغات التي تعلمتها.", "A hall filled with the names of languages you learned."],
        ["تسليم الجوازات", "Passports", "كل ختم في جواز السفر يقابل درسًا أنجزته.", "Every passport stamp matches a lesson you completed."],
        ["كلمة اللانهاية", "The Infinity Word", "كلمة أخيرة تختارها أنتِ عن الرحلة.", "A last word you choose about the journey."],
        ["الختم الأخير", "The Last Stamp", "الشهادة تبقى معك بعد 2027.", "The certificate stays with you after 2027."]
      ]
    }
  },
  storyStudio: {
    heroes: P([["ريم", "Reem"], ["زياد", "Zeyad"], ["طالبة فضولية", "A curious student"]]),
    places: P([["مكتبة قديمة", "An old library"], ["قطار بين مدينتين", "A train between two cities"], ["مقهى مغربي", "A Moroccan café"]]),
    themes: P([["أول ختم في الجواز", "The first stamp"], ["رسالة بلغة غريبة", "A letter in a strange language"], ["امتحان صعب", "A hard exam"], ["صداقة في سفر", "A friendship on a trip"]])
  },
  langPack: {
    darija: {
      terms: [T_("Salam", "سلام", "A1", "تحية", "Greetings", "سلام / تحية", "Hello / peace", "Salam, labas 3lik?", "سلام، عامل إيه؟", "Hello, how are you?", "أكثر تحية شائعة في المغرب.", "The most common greeting in Morocco."),
        T_("Labas", "لاباس", "A1", "تحية", "Greetings", "كويس / تمام", "Fine / okay", "Labas? Hamdollah labas.", "كويس؟ الحمد لله تمام.", "Okay? Thank God, fine.", "تُستخدم للسؤال عن الحال أو كرد.", "Used to ask about someone or as a reply."),
        T_("Sbah lkhir", "صباح الخير", "A1", "تحية", "Greetings", "صباح الخير", "Good morning", "Sbah lkhir, kifach dert nhar?", "صباح الخير، إزاي كان يومك؟", "Good morning, how was your day?", "تحية الصباح.", "A morning greeting."),
        T_("Msa lkhir", "مساء الخير", "A1", "تحية", "Greetings", "مساء الخير", "Good evening", "Msa lkhir, mrehba bik.", "مساء الخير، أهلًا بك.", "Good evening, welcome.", "تحية المساء.", "An evening greeting."),
        T_("Bslama", "بسلامة", "A1", "تحية", "Greetings", "بسلامة / مع السلامة", "Goodbye", "Bslama, nchoufok ghadda.", "بسلامة، أشوفك بكرة.", "Goodbye, see you tomorrow.", "تحية الوداع.", "A farewell."),
        T_("Choukran", "شكرًا", "A1", "تحية", "Greetings", "شكرًا", "Thank you", "Choukran bzaf 3la lm3awna.", "شكرًا جدًا على المساعدة.", "Thank you very much for the help.", "شكرًا، وتُخفف أحيانًا إلى «chokran» في الكلام.", "Thank you; sometimes shortened in speech."),
        T_("Afak", "أفاك", "A1", "تحية", "Greetings", "من فضلك / لو سمحت", "Please", "Afak, 3tini lktab.", "لو سمحت، ادّيني الكتاب.", "Please, give me the book.", "كلمة تأدب للطلب.", "A polite word for requests."),
        T_("Smah li", "سمح لي", "A1", "تحية", "Greetings", "سامحني / آسف", "Sorry / excuse me", "Smah li, twahacht nt3tl.", "سامحني، وحشتني أتأخر.", "Sorry, I was late.", "اعتذار قصير.", "A short apology."),
        T_("Mrehba", "مرحبا", "A1", "تحية", "Greetings", "أهلًا وسهلًا", "Welcome", "Mrehba bik f dar.", "أهلًا وسهلًا بيك في البيت.", "Welcome to the house.", "للترحيب بالضيف.", "Used to welcome a guest."),
        T_("Kifach", "كيفاش", "A1", "كلام", "Expressions", "إزاي", "How", "Kifach katktab had lktab?", "إزاي بتكتب الكلمة دي؟", "How do you write this word?", "أداة سؤال عن الطريقة.", "A question word for manner."),
        T_("Fin", "فين", "A1", "كلام", "Expressions", "فين", "Where", "Fin kayn souq?", "فين فيه السوق؟", "Where is the market?", "سؤال عن المكان.", "Asking about a place."),
        T_("Chhal", "شحال", "A1", "كلام", "Expressions", "بكام / قد إيه", "How much", "Chhal had lktab?", "بكام الكتاب ده؟", "How much is this book?", "سؤال عن الثمن أو الكمية.", "Asking price or quantity."),
        T_("Daba", "دابا", "A1", "زمن", "Time", "دلوقتي", "Now", "Daba ghadi nmchi.", "دلوقتي هروح.", "I am going now.", "وتعني «الآن» في معظم السياقات.", "Means “now” in most contexts."),
        T_("Ghadda", "غدا", "A1", "زمن", "Time", "بكرة", "Tomorrow", "Ghadda 3ndi l9raya.", "بكرة عندي مذاكرة.", "Tomorrow I have study.", "اليوم التالي.", "The next day."),
        T_("Lberh", "البارح", "A1", "زمن", "Time", "امبارح", "Yesterday", "Lberh mcha lberr.", "امبارح راح البحر.", "Yesterday he went to the sea.", "اليوم السابق.", "The day before."),
        T_("Zwin", "زوين", "A1", "يومي", "Daily", "حلو / جميل", "Beautiful / nice", "Zwin bzaf had lbent.", "جميل جدًا المكان ده.", "This place is very beautiful.", "تُستخدم للشيء أو المكان.", "Used for things and places."),
        T_("Zwin bzaf", "زوين بزاف", "A1", "يومي", "Daily", "حلو جدًا", "Very beautiful", "Zwin bzaf lmandar.", "المنظر حلو جدًا.", "The view is very beautiful.", "زيادة شدة على «زوين».", "Adding emphasis to “zwin”."),
        T_("Iwa", "إيوا", "A1", "كلام", "Expressions", "طيب / ماشي", "Okay / well", "Iwa, ila bghiti.", "طيب، لو عايز.", "Okay, if you want.", "كلمة موافقة أو بدء كلام.", "An agreement word or a filler to start."),
        T_("Wakha", "واخا", "A1", "كلام", "Expressions", "ماشي / حاضر", "Okay / fine", "Wakha, ghadi nji.", "حاضر، هجي.", "Okay, I will come.", "موافقة بسيطة.", "A simple “okay”."),
        T_("Bzaf", "بزاف", "A1", "كلام", "Expressions", "كتير", "A lot / very", "Bghit bzaf.", "عايز كتير.", "I want a lot.", "للكثرة أو للتأكيد.", "For quantity or emphasis."),
        T_("Chwiya", "شوية", "A1", "كلام", "Expressions", "شوية", "A little", "3tini chwiya d lma.", "ادّيني شوية مية.", "Give me a little water.", "للعدد الصغير.", "For a small amount."),
        T_("Mzyan", "مزيان", "A1", "يومي", "Daily", "كويس", "Good", "Mzyan had lktab.", "الكتاب ده كويس.", "This book is good.", "للجودة الجيدة.", "For good quality."),
        T_("Makaynch", "ما كاينش", "A1", "كلام", "Expressions", "مفيش", "There isn't", "Makaynch lhal daba.", "مفيش حل دلوقتي.", "There is no solution now.", "نفي الوجود.", "Negating existence."),
        T_("Kayn", "كاين", "A1", "كلام", "Expressions", "فيه", "There is", "Kayn wahed lktab hna.", "فيه كتاب هنا.", "There is a book here.", "تأكيد الوجود.", "Affirming existence."),
        T_("Bghit", "بغيت", "A1", "يومي", "Daily", "عايز", "I want", "Bghit nchri lktab.", "عايز أشتري الكتاب.", "I want to buy the book.", "فعل الرغبة.", "The verb of wanting."),
        T_("Kanbghik", "كنبغيك", "A1", "مشاعر", "Feelings", "أنا بحبك", "I love you", "Kanbghik bzaf.", "أنا بحبك جدًا.", "I love you very much.", "تعبير محبة جميل.", "A lovely expression of love."),
        T_("Twahachtek", "توحشتك", "A2", "مشاعر", "Feelings", "وحشتني", "I missed you", "Twahachtek bzaf.", "وحشتني جدًا.", "I missed you a lot.", "للغائب العزيز.", "For someone dear who is away."),
        T_("Aji", "آجي", "A1", "يومي", "Daily", "تعالى", "Come", "Aji hna chwiya.", "تعالى هنا شوية.", "Come here a moment.", "دعوة للقرب.", "An invitation to come closer."),
        T_("Sir", "سير", "A1", "يومي", "Daily", "روح", "Go", "Sir l dar daba.", "روح البيت دلوقتي.", "Go home now.", "أمر بالذهاب.", "A command to go."),
        T_("Atay", "أتاي", "A1", "أكل", "Food", "شاي", "Tea", "Atay b n3n3 mzyan.", "الشاي بالنعناع كويس.", "Mint tea is good.", "شاي مغربي بالنعناع.", "Moroccan mint tea."),
        T_("Lhlou", "الحلو", "A1", "أكل", "Food", "الحلو", "Something sweet", "Lhlou zwin bzaf.", "الحلو جميل جدًا.", "The sweet is very nice.", "بعد الأكل.", "For after a meal."),
        T_("Khobz", "خبز", "A1", "أكل", "Food", "عيش", "Bread", "Khobz ddar kayn hna.", "عيش البيت فيه هنا.", "Homemade bread is here.", "طعام أساسي.", "A basic food."),
        T_("Tajine", "طاجين", "A1", "أكل", "Food", "طاجين (طبق مغربي)", "Tagine", "Tajine b lkhodra mzyan.", "الطاجين بالخضار كويس.", "Vegetable tagine is good.", "طبق مغربي في وعاء فخاري.", "A Moroccan dish in a clay pot."),
        T_("Mdina", "المدينة", "A1", "مدينة", "City", "المدينة", "City", "Mdina qdima zwin", "المدينة القديمة جميلة.", "The old city is beautiful.", "خصوصًا المدينة العتيقة.", "Especially the old medina."),
        T_("Souq", "السوق", "A1", "مدينة", "City", "السوق", "Market", "Souq kayn qrib hna.", "السوق قريب من هنا.", "The market is near here.", "مكان البيع والشراء.", "A place to buy and sell."),
        T_("Derb", "الدرب", "A2", "مدينة", "City", "حارة / زقاق", "Alley", "Derb dyek w hdi.", "الزقاق ضيق وهادي.", "The alley is narrow and quiet.", "طريق صغير في المدينة القديمة.", "A small path in the old city."),
        T_("Inshallah", "إن شاء الله", "A1", "كلام", "Expressions", "إن شاء الله", "God willing", "Nchoufok ghadda inshallah.", "أشوفك بكرة إن شاء الله.", "See you tomorrow, God willing.", "تُقال عن المستقبل.", "Said about the future."),
        T_("Hamdollah", "الحمد لله", "A1", "كلام", "Expressions", "الحمد لله", "Praise be to God", "Hamdollah, koulchi mzyan.", "الحمد لله، كل حاجة كويسة.", "Praise be to God, everything is fine.", "شكر وامتنان.", "Thanks and gratitude."),
        T_("Bessaha", "بالصحة", "A1", "كلام", "Expressions", "بالهنا والشفا", "Enjoy / to your health", "Bessaha, kol chwiya.", "بالهنا والشفا، كُل شوية.", "Enjoy, eat a little.", "تُقال لمن يأكل أو يلبس جديدًا.", "Said to someone eating or wearing something new."),
        T_("Yallah", "يلا", "A1", "كلام", "Expressions", "ياللا", "Let's go", "Yallah, nchoufo.", "ياللا، نشوفه.", "Let's go see it.", "للدعوة للتحرك.", "An invitation to move."),
        T_("Wallah", "والله", "A1", "كلام", "Expressions", "والله / بجد", "Really / I swear", "Wallah, hadchi zwin.", "بجد، الحاجة دي حلوة.", "Really, this is lovely.", "تأكيد الكلام.", "Emphasising what is said."),
        T_("Mrehba bik", "مرحبا بيك", "A1", "تحية", "Greetings", "أهلًا وسهلًا بيك", "Welcome to you", "Mrehba bik f lmdina.", "أهلًا وسهلًا بيك في المدينة.", "Welcome to the city.", "ترحيب بالضيف.", "Welcoming a guest.")
      ]
    },
    french: {
      terms: [
        T_("Bonjour", "بونجور", "A1", "تحية", "Greetings", "صباح الخير / مرحبًا", "Hello / good morning", "Bonjour, comment ça va ?", "صباح الخير، إزاي حالك؟", "Hello, how are you?", "تحية النهار الرسمية.", "The standard daytime greeting."),
        T_("Bonsoir", "بونسوار", "A1", "تحية", "Greetings", "مساء الخير", "Good evening", "Bonsoir, bienvenue !", "مساء الخير، أهلًا وسهلًا!", "Good evening, welcome!", "تحية المساء.", "An evening greeting."),
        T_("Merci", "ميرسي", "A1", "تحية", "Greetings", "شكرًا", "Thank you", "Merci beaucoup pour ton aide.", "شكرًا جزيلًا على مساعدتك.", "Thank you very much for your help.", "وتُزوّد بـ«beaucoup» للمبالغة.", "Add “beaucoup” to intensify."),
        T_("S'il vous plaît", "سيل ڤو بليه", "A1", "تحية", "Greetings", "من فضلك", "Please", "Un café, s'il vous plaît.", "قهوة، لو سمحت.", "A coffee, please.", "للطلب بأدب.", "A polite request."),
        T_("Au revoir", "أو ريفوار", "A1", "تحية", "Greetings", "مع السلامة", "Goodbye", "Au revoir, à demain !", "مع السلامة، أراك غدًا!", "Goodbye, see you tomorrow!", "تحية الوداع.", "A farewell."),
        T_("Pardon", "باردون", "A1", "تحية", "Greetings", "آسف / عفوًا", "Sorry / excuse me", "Pardon, je suis en retard.", "آسف، أنا متأخر.", "Sorry, I am late.", "اعتذار أو لفت انتباه.", "Apology or getting attention."),
        T_("Comment ça va ?", "كومون سا ڤا", "A1", "كلام", "Expressions", "إزاي حالك؟", "How are you?", "Comment ça va aujourd'hui ?", "إزاي حالك النهاردة؟", "How are you today?", "سؤال يومي شائع.", "A common everyday question."),
        T_("Je m'appelle...", "جو مابل...", "A1", "كلام", "Expressions", "اسمي...", "My name is...", "Je m'appelle Reem.", "اسمي ريم.", "My name is Reem.", "تقديم النفس.", "Introducing yourself."),
        T_("J'aime", "جيم", "A1", "مشاعر", "Feelings", "أنا أحب", "I like / I love", "J'aime apprendre les langues.", "أحب أتعلم اللغات.", "I love learning languages.", "للتعبير عن المحبة.", "Expressing love or liking."),
        T_("Je voudrais", "جو ڤودريه", "A2", "كلام", "Expressions", "أريد / أود", "I would like", "Je voudrais un livre.", "أود كتابًا.", "I would like a book.", "أدب في الطلب.", "A polite way to ask."),
        T_("Je suis désolé", "جو سوي ديزولي", "A2", "مشاعر", "Feelings", "أنا آسف", "I am sorry", "Je suis désolé pour le retard.", "أنا آسف على التأخير.", "I am sorry for the delay.", "اعتذار صادق.", "A sincere apology."),
        T_("Aujourd'hui", "أوجوردوي", "A1", "زمن", "Time", "النهاردة", "Today", "Aujourd'hui, il fait beau.", "النهاردة الجو جميل.", "Today the weather is lovely.", "اليوم الحالي.", "The current day."),
        T_("Demain", "دومان", "A1", "زمن", "Time", "بكرة", "Tomorrow", "À demain !", "أراك بكرة!", "See you tomorrow!", "اليوم التالي.", "The next day."),
        T_("Toujours", "توجور", "A1", "زمن", "Time", "دايمًا", "Always", "Tu es toujours gentille.", "أنت دايمًا لطيفة.", "You are always kind.", "للأبد أو الدوام.", "For always."),
        T_("Peut-être", "بو تيتر", "A1", "كلام", "Expressions", "يمكن", "Maybe", "Peut-être demain.", "يمكن بكرة.", "Maybe tomorrow.", "احتمال غير مؤكد.", "An uncertain possibility."),
        T_("Beaucoup", "بوكو", "A1", "كلام", "Expressions", "كتير", "A lot", "Merci beaucoup.", "شكرًا كتير.", "Thank you very much.", "للكثرة.", "For quantity."),
        T_("Un peu", "أن بو", "A1", "كلام", "Expressions", "شوية", "A little", "Un peu de thé, merci.", "شوية شاي، شكرًا.", "A little tea, thank you.", "للقليل.", "For a small amount."),
        T_("Le bonheur", "لو بونير", "A2", "مشاعر", "Feelings", "السعادة", "Happiness", "Le bonheur est dans les détails.", "السعادة في التفاصيل.", "Happiness is in the details.", "اسم معنى.", "An abstract noun."),
        T_("Le souvenir", "لو سوڤنير", "A2", "مشاعر", "Feelings", "الذكرى", "Memory", "Un beau souvenir reste.", "الذكرى الجميلة تبقى.", "A lovely memory stays.", "ما يبقى في الذهن.", "What stays in the mind."),
        T_("L'espoir", "ليسپوار", "A2", "مشاعر", "Feelings", "الأمل", "Hope", "L'espoir donne du courage.", "الأمل بيدّي شجاعة.", "Hope gives courage.", "اسم معنى.", "An abstract noun."),
        T_("La confiance", "لا كونفيانس", "B1", "مشاعر", "Feelings", "الثقة", "Trust / confidence", "La confiance se construit.", "الثقة بتتبني.", "Trust is built.", "اسم مؤنث.", "A feminine noun."),
        T_("La patience", "لا باسيانس", "B1", "مشاعر", "Feelings", "الصبر", "Patience", "La patience est une force.", "الصبر قوة.", "Patience is strength.", "اسم مؤنث.", "A feminine noun."),
        T_("Le courage", "لو كوراج", "A2", "مشاعر", "Feelings", "الشجاعة", "Courage", "Le courage vient petit à petit.", "الشجاعة بتيجي شوية بشوية.", "Courage comes little by little.", "اسم مذكر.", "A masculine noun."),
        T_("La liberté", "لا ليبرتيه", "A2", "مشاعر", "Feelings", "الحرية", "Freedom", "La liberté est précieuse.", "الحرية غالية.", "Freedom is precious.", "اسم مؤنث.", "A feminine noun."),
        T_("Apprendre", "أپروندغ", "A1", "أفعال", "Verbs", "يتعلم", "To learn", "J'aime apprendre le français.", "بحب أتعلم الفرنسية.", "I love learning French.", "فعل مجموعة أولى.", "A first-group verb."),
        T_("Comprendre", "كومپروندغ", "A1", "أفعال", "Verbs", "يفهم", "To understand", "Je comprends un peu.", "أفهم شوية.", "I understand a little.", "فعل مجموعة ثالثة.", "A third-group verb."),
        T_("Découvrir", "ديكوڤرير", "B1", "أفعال", "Verbs", "يكتشف", "To discover", "J'aime découvrir des villes.", "بحب أكتشف مدن.", "I love discovering cities.", "فعل مجموعة ثالثة.", "A third-group verb."),
        T_("Imaginer", "إيماجينيه", "B1", "أفعال", "Verbs", "يتخيل", "To imagine", "Imagine un beau voyage.", "تخيل رحلة جميلة.", "Imagine a lovely trip.", "فعل مجموعة أولى.", "A first-group verb."),
        T_("Rêver", "ريفيه", "A2", "أفعال", "Verbs", "يحلم", "To dream", "Je rêve de Paris.", "بحلم بباريس.", "I dream of Paris.", "يُتبع بـ«de».", "Followed by “de”."),
        T_("Sourire", "سورير", "A1", "أفعال", "Verbs", "يبتسم", "To smile", "Sourire ouvre les portes.", "الابتسامة بتفتح أبواب.", "A smile opens doors.", "فعل مجموعة ثالثة.", "A third-group verb."),
        T_("La langue", "لا لانغ", "A1", "لغات", "Languages", "اللغة / اللسان", "Language / tongue", "La langue française est belle.", "اللغة الفرنسية جميلة.", "The French language is beautiful.", "اسم مؤنث.", "A feminine noun."),
        T_("Le voyage", "لو ڤواياج", "A1", "سفر", "Travel", "السفر / الرحلة", "The trip", "Le voyage commence demain.", "الرحلة بتبدأ بكرة.", "The trip starts tomorrow.", "اسم مذكر.", "A masculine noun."),
        T_("La ville", "لا فيل", "A1", "سفر", "Travel", "المدينة", "The city", "La ville est calme.", "المدينة هادية.", "The city is calm.", "اسم مؤنث.", "A feminine noun."),
        T_("La mer", "لا مير", "A1", "سفر", "Travel", "البحر", "The sea", "La mer est bleue.", "البحر أزرق.", "The sea is blue.", "اسم مؤنث.", "A feminine noun."),
        T_("Le livre", "لو ليڤر", "A1", "قراءة", "Reading", "الكتاب", "The book", "Le livre est ouvert.", "الكتاب مفتوح.", "The book is open.", "اسم مذكر.", "A masculine noun."),
        T_("La page", "لا باج", "A1", "قراءة", "Reading", "الصفحة", "The page", "La page est blanche.", "الصفحة بيضا.", "The page is white.", "اسم مؤنث.", "A feminine noun."),
        T_("L'école", "ليكول", "A1", "دراسة", "Study", "المدرسة", "The school", "L'école commence à huit heures.", "المدرسة بتبدأ الساعة تمانية.", "School starts at eight.", "اسم مؤنث.", "A feminine noun.")
      ]
    }
  }
};

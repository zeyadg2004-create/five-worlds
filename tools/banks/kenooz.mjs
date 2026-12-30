import { A_, P, W_, R_, D_ } from "./helpers.mjs";

export const kenooz = {
  id: "kenooz",
  nameAr: "KENOOZ — عالم الحب والذكريات",
  nameEn: "KENOOZ — The Love Universe",
  sig: "ZEZO ♡ KOKY",
  pass: "koky2027",
  themeColor: "#641D35",
  toAr: "يا كنوز",
  toEn: "Kenooz",
  taglineAr: "الكون الرومانسي السينمائي — زياد وكنوز",
  taglineEn: "A cinematic romantic universe — Zeyad & Kenooz",
  introAr: "عالم كامل من الحب والتفاصيل الصغيرة، مبني ببطء وبإتقان: رسائل، مشاهد، ألعاب، أسئلة، ونجوم تحمل اسمكِ.",
  introEn: "A whole world of love and small details, built slowly and carefully: messages, scenes, games, questions, and stars carrying your name.",
  closingAr: "كل الطرق في هذا العالم تؤدي إلى شيء واحد: أنكِ أحبّ التفاصيل كلها. شكرًا لأنكِ هنا.",
  closingEn: "Every road in this world leads to one thing: you are the loveliest of all details. Thank you for being here.",
  personality: { ar: "سينمائي، دافئ، هادئ، رومانسي بلا مبالغة.", en: "Cinematic, warm, calm, romantic without exaggeration." },
  areas: {
    welcome: { ar: "بوابة الحب", en: "Love Gate", da: "ستارة تفتح على مشهد أول", de: "A curtain opening on scene one" },
    map: { ar: "خريطة الكون", en: "Universe Map", da: "طرق مضاءة بين نجومكِ", de: "Lit roads between your stars" },
    library: { ar: "مكتبة الحب", en: "Love Library", da: "365 رسالة و300 فكرة و150 حكاية", de: "365 messages, 300 ideas, 150 stories" },
    academy: { ar: "أكاديمية القلوب", en: "Hearts Academy", da: "دروس في الحب والتواصل", de: "Lessons in love and communication" },
    games: { ar: "ملاهي الليل", en: "Midnight Arcade", da: "ألعاب لشخصين وألغاز ومفاجآت", de: "Two-player games, riddles, surprises" },
    lab: { ar: "مختبر الحب", en: "Love Lab", da: "مصنع الهدايا ومحرك الحكايات", de: "Gift factory and story studio" },
    story: { ar: "قاعة السينما", en: "Love Cinema", da: "مشاهد تفاعلية وعدة نهايات", de: "Interactive scenes and multiple endings" },
    garden: { ar: "حديقة الأماني", en: "Wish Garden", da: "شجرة الأمنيات والأوسمة", de: "Wish tree and achievements" },
    calendar: { ar: "بوابة الزمن 2027", en: "Time Portal 2027", da: "اثنا عشر شهرًا من الحكاية", de: "Twelve months of story" },
    secret: { ar: "الغرفة السرية", en: "Secret Room", da: "أبواب بكلمات سر وهمسات", de: "Doors with passcodes and whispers" },
    memories: { ar: "متحف الذكريات", en: "Memory Museum", da: "كبسولة زمن ومغلّفات مؤجلة", de: "Time capsule and delayed envelopes" },
    finale: { ar: "النهاية الكبرى", en: "Grand Finale", da: "الحفل الختامي — ديسمبر 2027", de: "Closing ceremony — December 2027" }
  },
  cats: {
    messages: [{ ar: "صباح", en: "Morning" }, { ar: "مساء", en: "Evening" }, { ar: "بعد منتصف الليل", en: "After Midnight" }, { ar: "اشتياق", en: "Longing" }, { ar: "امتنان", en: "Gratitude" }, { ar: "دلع", en: "Playful" }],
    ideas: [{ ar: "أفكار يومية", en: "Daily ideas" }, { ar: "لحظات صغيرة", en: "Small moments" }, { ar: "كلمات", en: "Words" }, { ar: "مفاجآت", en: "Surprises" }],
    challenges: [{ ar: "خفيف", en: "Light" }, { ar: "سريع", en: "Quick" }, { ar: "معًا", en: "Together" }, { ar: "تأمل", en: "Reflection" }],
    stories: [{ ar: "حكايات سينمائية", en: "Cinematic tales" }, { ar: "خيال رومانسي", en: "Romantic fantasy" }, { ar: "حكايات قصيرة", en: "Short tales" }],
    lessons: [{ ar: "لغة الحب", en: "Love language" }, { ar: "التواصل", en: "Communication" }, { ar: "الثقة", en: "Trust" }, { ar: "الإصغاء", en: "Listening" }, { ar: "السكينة", en: "Calm" }],
    games: [{ ar: "ألعاب الحب والليل", en: "Love & night games" }],
    cinematic: [{ ar: "مشاهد", en: "Scenes" }, { ar: "تفاعلي", en: "Interactive" }, { ar: "بطاقات", en: "Cards" }, { ar: "مناجاة", en: "Monologue" }]
  },
  atoms: A_([
    ["ضحكتك", "your laugh", "ضحكتك صوت يغيّر مزاج اليوم كله.", "Your laugh is a sound that changes the mood of the whole day.", "احكِ لي اليوم شيئًا صغيرًا أضحكك.", "Tell me one small thing that made you laugh today.", "متى كانت آخر مرة ضحكتِ حتى تعبتِ؟", "When did you last laugh until you were tired?"],
    ["طريقتك في الاهتمام", "the way you care", "اهتمامك بالتفاصيل الصغيرة يشبه ضوءًا هادئًا في غرفة.", "The way you notice small details is like a quiet light in a room.", "اسألي عن تفصيلة صغيرة في يوم أحد تحبينه.", "Ask someone you love about one small detail of their day.", "ما أجمل شيء لاحظتِه اليوم ولم يلاحظه غيركِ؟", "What is the loveliest thing you noticed today that no one else did?"],
    ["صوتك في الصباح", "your morning voice", "صوتك في الصباح يجعل أول دقائق اليوم أخف.", "Your morning voice makes the first minutes of the day lighter.", "ابدئي يومكِ بجملة واحدة تقولينها لنفسكِ.", "Start your day with one sentence you say to yourself.", "ما أول شيء تحبين سماعه عند الاستيقاظ؟", "What is the first thing you love to hear when you wake up?"],
    ["نظرتك القادرة على الطمأنة", "your calming look", "نظرتك وحدها تقول: كل شيء سيكون بخير.", "Your look alone says: everything will be fine.", "حافظي على لحظة صمت جميلة اليوم دون أن تملئيها.", "Keep one lovely moment of silence today without filling it.", "متى شعرتِ أخيرًا أنكِ في أمان؟", "When did you last feel completely safe?"],
    ["قلبك الكبير", "your big heart", "قلبك يتسع لأشياء كثيرة ولا يطلب مقابلاً.", "Your heart makes room for so many things and asks for nothing back.", "افعلي شيئًا صغيرًا لطيفًا لشخص لا يعلم به أحد.", "Do one small kind thing for someone without anyone knowing.", "من آخر شخص شعرتِ نحوه بامتنان صامت؟", "Who is the last person you felt quiet gratitude toward?"],
    ["طريقتك في الحكي", "the way you tell a story", "طريقتك في الحكي تجعل أبسط خبر حكاية نسمعها مرتين.", "The way you tell a story turns the smallest news into a tale worth hearing twice.", "احكِ لي خبرًا عاديًا من يومكِ وكأنه مشهد فيلم.", "Tell me an ordinary piece of your day like a film scene.", "ما القصة التي تحبين إعادتها دائمًا؟", "Which story do you always love to tell again?"],
    ["عيونك", "your eyes", "في عيونك هدوء يشبه نهاية يوم طويل.", "In your eyes there is a calm like the end of a long day.", "انظري لشيء جميل دقيقة كاملة دون هاتف.", "Look at something beautiful for a whole minute without your phone.", "ما اللون الذي يشبه مزاجكِ اليوم؟", "Which colour matches your mood today?"],
    ["اسمك على لساني", "your name on my tongue", "اسمك أجمل كلمة أقولها في اليوم.", "Your name is the loveliest word I say all day.", "اكتبي اسمكِ بخط جميل على ورقة صغيرة واحتفظي بها.", "Write your name in lovely handwriting on a small paper and keep it.", "هل تحبين اسمك؟ ولماذا؟", "Do you like your name? Why?"],
    ["طريقتك في قول صباح الخير", "the way you say good morning", "صباحك يبدأ بجملة تجعل الصباح يستحق الانتظار.", "Your good morning is a sentence that makes the morning worth waiting for.", "أرسلي صباح الخير لشخص واحد قبل أن يرسلها لكِ.", "Send good morning to one person before they send it to you.", "ما أجمل صباح تتذكرينه في خيالك؟", "What is the loveliest morning you can picture?"],
    ["طريقتك في الاعتذار", "the way you apologise", "اعتذارك صادق ولا يجرح، وهذا شيء نادر.", "Your apology is honest and never wounds; that is rare.", "إذا كان في قلبك شيء صغير، قوليه بهدوء اليوم.", "If something small sits in your heart, say it calmly today.", "ما الذي يجعلكِ تصالحين بسرعة؟", "What makes you forgive quickly?"],
    ["رقّتك مع الجميع", "your gentleness with everyone", "رقّتك مع الناس تقول عنكِ أكثر من أي كلمة.", "Your gentleness with people says more about you than any word.", "اشكري اليوم شخصًا عادةً لا يشكره أحد.", "Thank someone today whom nobody usually thanks.", "من الشخص الذي يستحق شكرًا لم تقوله بعد؟", "Who deserves a thank-you you have not said yet?"],
    ["طريقتك في الفرح", "the way you celebrate joy", "فرحك يشبه الضوء: ينتقل لمن حولك بسرعة.", "Your joy is like light: it reaches everyone nearby quickly.", "احتفلي بشيء صغير اليوم ولو بكوب شاي.", "Celebrate one small thing today, even with a cup of tea.", "ما أصغر شيء أفرحكِ مؤخرًا؟", "What is the smallest thing that made you happy lately?"],
    ["طريقتك في الحلم", "the way you dream", "أحلامك جميلة وهادئة، وتستحق أن تُكتب.", "Your dreams are beautiful and calm, and deserve to be written down.", "اكتبي حلمًا صغيرًا واحدًا لهذا العام.", "Write down one small dream for this year.", "ما الحلم الذي يزوركِ كثيرًا؟", "Which dream visits you often?"],
    ["طريقتك في الإنصات", "the way you listen", "أنتِ تسمعين أكثر مما تتكلمين، وهذا نادر وجميل.", "You listen more than you speak, and that is rare and beautiful.", "اسألي اليوم سؤالًا واحدًا ثم اسكتي واسمعي.", "Ask one question today, then stay quiet and listen.", "من آخر شخص شعرتِ أنه يسمعكِ حقًا؟", "Who last made you feel truly heard?"],
    ["طريقتك في النوم", "the way you fall asleep", "هدوءك قبل النوم يشبه نهاية فيلم جميل.", "Your calm before sleep is like the end of a lovely film.", "جهّزي سريركِ مبكرًا بدقيقة إضافية من الهدوء.", "Get your bed ready a minute earlier for extra calm.", "ما الشيء الذي يساعدكِ على النوم؟", "What helps you fall asleep?"],
    ["طريقتك في الحنين", "the way you miss things", "حنينك صادق، يحفظ الأشياء الجميلة كما هي.", "Your longing is honest; it keeps lovely things just as they are.", "تذكّري شيئًا جميلًا واحدًا من الأمس دون حزن.", "Recall one lovely thing from yesterday without sadness.", "ما الشيء الذي تشتاقين إليه كثيرًا؟", "What do you miss the most?"],
    ["طريقتك في القهوة أو الشاي", "your coffee or tea ritual", "فنجانك الصغير له طقس خاص يشبهكِ.", "Your little cup has its own ritual that looks like you.", "اصنعي مشروبكِ المفضل اليوم ببطء أكثر.", "Make your favourite drink today a little more slowly.", "ما المشروب الذي يشبه مزاجكِ؟", "Which drink feels like your mood?"],
    ["طريقتك في اختيار الكلمات", "the way you choose words", "تختارين كلماتكِ بهدوء، فتصبح الجملة أجمل.", "You choose your words calmly, and the sentence turns lovelier.", "اكتبي جملة واحدة اليوم تقولين فيها شيئًا صادقًا.", "Write one sentence today that says something honest.", "ما الجملة التي تحبين سماعها كل يوم؟", "Which sentence would you love to hear every day?"],
    ["طريقتك في الغضب", "the way you get upset", "حتى في ضيقكِ تحافظين على لطفكِ.", "Even when upset, you keep your kindness.", "خذي خمس دقائق هدوء قبل أن تردّي على أي شيء اليوم.", "Take five quiet minutes before answering anything today.", "ما الذي يهدّئكِ بسرعة؟", "What calms you quickly?"],
    ["طريقتك في الدعاء", "the way you pray", "دعاؤكِ هادئ وواثق، وكأنكِ تحدثين صديقًا قديمًا.", "Your prayers are calm and certain, like talking to an old friend.", "ادعي اليوم بشيء صغير لنفسكِ ولشخص تحبينه.", "Pray today for one small thing for yourself and someone you love.", "ما الدعاء الذي تكررينه كثيرًا؟", "Which prayer do you repeat most?"],
    ["طريقتك في الاعتناء بنفسك", "the way you care for yourself", "اعتناؤكِ بنفسكِ ليس رفاهية، بل جزء من جمالكِ.", "Caring for yourself is not luxury; it is part of your beauty.", "خصصي عشر دقائق اليوم لشيء تحبينه فقط.", "Set aside ten minutes today for something only you love.", "ما الشيء الصغير الذي يريحكِ فورًا؟", "What small thing comforts you instantly?"],
    ["طريقتك في ارتداء الألوان", "the colours you wear", "كل لون تختارينه يشبه فصلًا منكِ.", "Every colour you choose looks like a season of you.", "البسي اليوم لونًا يفرحكِ دون مناسبة.", "Wear a colour that makes you happy today, for no occasion.", "ما لونكِ المفضل هذا العام؟", "What is your favourite colour this year?"],
    ["طريقتك في قراءة الرسائل", "the way you read messages", "تقرأين الرسائل كأنها رسائل ورقية، وهذا لطيف.", "You read messages as if they were paper letters; that is lovely.", "أرسلي رسالة طويلة اليوم بدلًا من رسالة قصيرة.", "Send one long message today instead of a short one.", "ما الرسالة التي قرأتِها أكثر من مرة؟", "Which message have you read more than once?"],
    ["طريقتك في مسامحة نفسك", "the way you forgive yourself", "أنتِ لطيفة مع نفسكِ أكثر مما تظنين، وهذا مهم.", "You are kinder to yourself than you think, and that matters.", "قولي لنفسكِ اليوم: «لا بأس، أنتِ تحاولين».", "Tell yourself today: “It's okay, you are trying.”", "ما الذي تحتاجين أن تغفري لنفسكِ عنه؟", "What do you need to forgive yourself for?"],
    ["طريقتك في انتظار الأشياء الجميلة", "the way you wait for lovely things", "انتظاركِ للأشياء الجميلة يشبه زرع شيء ينمو ببطء.", "Waiting for lovely things is like planting something that grows slowly.", "انتظري شيئًا جميلًا هذا الأسبوع بلا استعجال.", "Wait for one lovely thing this week without rushing it.", "ما الشيء الذي تنتظرينه بفرح؟", "What are you joyfully waiting for?"],
    ["طريقتك في شكر الناس", "the way you thank people", "شكركِ يترك أثرًا طويلًا في الناس.", "Your thank-you leaves a long trace in people.", "اشكري شخصًا اليوم بكلمة تفصيلية لا عامة.", "Thank someone today with a specific word, not a generic one.", "ما أكمل شكر وصلكِ مؤخرًا؟", "What is the most complete thank-you you received lately?"],
    ["طريقتك في البكاء من الفرح", "the way you cry from joy", "حتى دموعكِ من الفرح جميلة.", "Even your tears of joy are beautiful.", "دعي نفسكِ تفرحين بشيء صغير اليوم دون خجل.", "Let yourself enjoy one small thing today without shyness.", "متى كانت آخر مرة دمعت عيناكِ من الفرح؟", "When did your eyes last tear up from joy?"],
    ["طريقتك في الاشتياق للبيت", "the way you miss home", "حبكِ للبيت يقول إنكِ تعرفين أين يرتاح القلب.", "Your love of home says you know where the heart rests.", "أضيفي لمسة صغيرة تجعل مكانكِ أجمل اليوم.", "Add one small touch that makes your place lovelier today.", "ما تفصيلة البيت التي تحبينها أكثر؟", "Which detail of home do you love most?"],
    ["طريقتك في قول «أحبك»", "the way you say “I love you”", "«أحبك» منكِ لا تحتاج مناسبة.", "“I love you” from you needs no occasion.", "قولي «أحبك» اليوم لشخص لم يسمعها منذ فترة.", "Say “I love you” today to someone who has not heard it in a while.", "ما آخر مرة سمعتِ فيها «أحبك»؟", "When did you last hear “I love you”?"],
    ["طريقتك في التفاصيل الصغيرة", "the way you notice small details", "تفاصيلكِ الصغيرة هي التي تصنع قلبي.", "Your small details are what make my heart.", "دوّني اليوم ثلاثة أشياء صغيرة أسعدتكِ.", "Write down three small things that made you happy today.", "ما أجمل تفصيلة صغيرة مرّت عليكِ اليوم؟", "What is the loveliest small detail of your day?"]
  ]),
  words: [
    ...W_("رومانسية", [["قلب", "المكان الذي تعيش فيه مشاعرك", "the place where your feelings live"], ["همسة", "كلمة تُقال بصوت منخفض جدًا", "a word said very quietly"], ["وعد", "كلام يُقال ليُحفظ", "a word spoken to be kept"], ["حنين", "شوق لشيء جميل مضى", "a longing for something lovely that passed"], ["غرام", "حب عميق هادئ", "deep, quiet love"]]),
    ...W_("مشاهد", [["ستارة", "تُفتح عند بدء المسرح", "opens when a show begins"], ["لقطة", "مشهد قصير من الفيلم", "a short scene in a film"], ["نهاية", "آخر فصل من الحكاية", "the last chapter of a story"], ["أغنية", "لحن مع كلمات", "a melody with words"], ["تذكرة", "ورقة تدخلك إلى عرض", "a paper that lets you into a show"]]),
    ...W_("ألوان", [["نبيتي", "لون عميق يشبه الليل", "a deep colour like the night"], ["زهري", "لون هادئ يشبه الورد", "a soft colour like roses"], ["ذهبي", "لون يشبه الضوء القديم", "a colour like old light"], ["قرمزي", "أحمر عميق دافئ", "a warm deep red"], ["عاجي", "أبيض دافئ يشبه الورق", "a warm white like paper"]]),
    ...W_("أوقات", [["فجر", "أول الضوء في اليوم", "the first light of the day"], ["منتصف الليل", "منتصف الزمن بين يومين", "the middle point between two days"], ["لقاء", "موعد يجمع شخصين", "a meeting that brings two together"], ["انتظار", "وقت جميل قبل الشيء المحبوب", "lovely time before something you love"], ["ذكرى", "شيء يبقى في القلب", "something that stays in the heart"]]),
    ...W_("أشياء", [["رسالة", "كلمات تصل إلى شخص", "words that reach someone"], ["وردة", "زهرة لها رائحة جميلة", "a flower with a lovely scent"], ["مرآة", "تعكس صورتك", "it reflects your face"], ["شمعة", "تضيء وتذوب بهدوء", "it glows and melts quietly"], ["مفتاح", "يفتح بابًا صغيرًا", "it opens a small door"]]),
    ...W_("أماكن", [["حديقة", "مكان فيه نباتات وورود", "a place with plants and roses"], ["بحر", "مساحة ماء واسعة", "a wide stretch of water"], ["مقهى", "مكان للجلسة والحديث", "a place to sit and talk"], ["متحف", "مكان لحفظ الأشياء الجميلة", "a place that keeps lovely things"], ["طريق", "مكان يمر منه الناس", "a place people pass through"]]),
    ...W_("كلمات", [["شكرًا", "كلمة امتنان", "a word of thanks"], ["آسف", "كلمة اعتذار", "a word of apology"], ["أحبك", "كلمة لا تحتاج مناسبة", "a word that needs no occasion"], ["تشتاق", "تشعر بالحنين", "to feel longing"], ["تطمئن", "ترتاح عند رؤية شيء", "to feel calm at seeing something"]]),
    ...W_("طعام", [["حلاة", "حلوى صغيرة بعد الطعام", "a small sweet after a meal"], ["شاي", "مشروب دافئ", "a warm drink"], ["قهوة", "مشروب صباحي", "a morning drink"], ["فاكهة", "طعام طازج حلو", "sweet fresh food"], ["خبز", "طعام أساسي على المائدة", "a basic food on the table"]])
  ],
  wordCats: [
    { id: "رومانسية", ar: "رومانسية", en: "Romantic" },
    { id: "مشاهد", ar: "سينما ومشاهد", en: "Cinema & scenes" },
    { id: "ألوان", ar: "ألوان", en: "Colours" },
    { id: "أوقات", ar: "أوقات", en: "Times" },
    { id: "أماكن", ar: "أماكن", en: "Places" },
    { id: "كلمات", ar: "كلمات", en: "Words" },
    { id: "طعام", ar: "طعام", en: "Food" },
    { id: "أشياء", ar: "أشياء", en: "Things" }
  ],
  riddles: R_([
    ["شيء إذا أخذتَ منه كبر، ما هو؟", "Something grows the more you take from it. What is it?", "حفرة", "A hole", "يوجد في الأرض", "It is in the ground"],
    ["شيء يسمعه الناس ولا يرونه، ما هو؟", "People hear it but never see it. What is it?", "الصوت", "Sound", "يصل إلى الأذن", "It reaches the ear"],
    ["بيت بلا أبواب ولا نوافذ، ما هو؟", "A house with no doors or windows. What is it?", "بيت الشعر", "A poem (a house of lines)", "من الكلمات", "Made of words"],
    ["شيء كلما زاد نقص، ما هو؟", "The more there is of it, the less there is. What is it?", "العمر", "Age", "يمشي مع الأيام", "It moves with the days"],
    ["يمشي بلا قدمين، ما هو؟", "It walks without feet. What is it?", "الزمن", "Time", "لا يعود", "It never returns"],
    ["تراه في السماء ليلًا وتعدّه، ما هو؟", "You count it in the night sky. What is it?", "النجوم", "Stars", "تلمع", "They shine"],
    ["شيء يحمل كلام الناس، ما هو؟", "It carries people's words. What is it?", "الرسالة", "A letter", "تصل إلى البيت", "It arrives at home"],
    ["يولد صغيرًا ويكبر معك، ما هو؟", "It is born small and grows with you. What is it?", "الاسم", "A name", "يقولونه الناس عنك", "People call you by it"],
    ["له أجنحة ولا يطير، ما هو؟", "It has wings and does not fly. What is it?", "الطائرة الورقية", "A kite", "يلعب بها الأطفال", "Children play with it"],
    ["كلمة تكسر الصمت، ما هي؟", "A word that breaks silence. What is it?", "الصوت", "A sound", "أول ما نسمعه", "The first thing we hear"],
    ["شيء إذا أهديتَه لا ينقص عندك، ما هو؟", "Something that does not shrink when you give it away. What is it?", "الكلام الطيب", "A kind word", "يُقال", "It is spoken"],
    ["طويل حين يكون جديدًا وقصير حين يُستخدم، ما هو؟", "Long when new, short when used. What is it?", "القلم", "A pencil", "يكتب", "It writes"],
    ["فصل من الفصول لا يبرد ولا يشتد حرّه، ما هو؟", "A season that is neither cold nor hot. What is it?", "الربيع", "Spring", "تتفتح فيه الورود", "Flowers bloom in it"],
    ["شيء يتبعك في الشمس ولا تتخلص منه، ما هو؟", "It follows you in the sun and never leaves. What is it?", "ظلك", "Your shadow", "على الأرض", "On the ground"],
    ["له عين ولا يرى، ما هو؟", "It has an eye but cannot see. What is it?", "الإبرة", "A needle", "نخيط بها", "We sew with it"],
    ["صفحات بيضاء تنتظر كلامك، ما هو؟", "White pages waiting for your words. What is it?", "الدفتر", "A notebook", "تكتب فيه", "You write in it"],
    ["شيء إذا نسيته فرحت بوجوده، ما هو؟", "You are happy to find it when you forget it. What is it?", "المفتاح", "A key", "يفتح الباب", "It opens a door"],
    ["قطرة تسبق المطر دائمًا، ما هي؟", "A drop that always comes before rain. What is it?", "الدمعة", "A tear", "من العين", "From the eye"],
    ["بيت صغير مليء بالنور، ما هو؟", "A small house full of light. What is it?", "الفانوس", "A lantern", "يضيء الليل", "It lights the night"],
    ["شيء يزداد جمالًا كلما مرّ عليه الوقت، ما هو؟", "Something that grows lovelier with time. What is it?", "الذكرى", "A memory", "في القلب", "In the heart"],
    ["طائر جميل الألوان يبدأ حياته دودة، ما هو؟", "A colourful flyer that starts life as a caterpillar. What is it?", "الفراشة", "A butterfly", "تطير بين الزهور", "It flies among flowers"],
    ["شيء له قلب ولا ينبض، ما هو؟", "It has a heart but no pulse. What is it?", "الساعة", "A clock", "تحسب الوقت", "It counts time"],
    ["أخضر في الأرض وذهبي في البيت، ما هو؟", "Green in the field, gold at home. What is it?", "السنبلة", "A wheat ear", "منها الخبز", "Bread comes from it"],
    ["شيء يبقى حين يختفي صاحبه، ما هو؟", "It stays when its owner leaves. What is it?", "الأثر", "A trace", "يدل على المكان", "It shows where someone was"]
  ]),
  duas: D_([
    ["دعاء الصباح", "Morning wish", "ربنا يجعل صباحكِ خفيفًا، ويرزقكِ سببًا صغيرًا يفرّح قلبكِ اليوم.", "May your morning be light, and may something small make your heart happy today."],
    ["دعاء الراحة", "A wish for rest", "أتمنى لكِ نومًا هادئًا بلا قلق، وصباحًا يبدأ بابتسامة.", "I wish you calm sleep without worry, and a morning that starts with a smile."],
    ["دعاء القوة", "A wish for strength", "ربنا يقويكِ على كل شيء ثقيل، ويمدّكِ بهدوء من عنده.", "May you be given strength for everything heavy, and calm from above."],
    ["دعاء الفرح", "A wish for joy", "أتمنى أن تضحكي أكثر مما تقلقين، وأن يكبر فرحكِ كل يوم.", "I wish you laugh more than you worry, and that your joy grows each day."],
    ["دعاء الحفظ", "A wish for protection", "ربنا يحفظكِ في كل طريق تمشينه، وفي كل مكان تكونين فيه.", "May you be kept safe on every road you walk and wherever you are."],
    ["دعاء الرزق", "A wish for provision", "أتمنى أن يأتيكِ رزق حلال واسع بلا تعب كبير.", "I wish you wide, honest provision without heavy exhaustion."],
    ["دعاء القلب", "A wish for the heart", "ربنا يطمئن قلبكِ، ويبعد عنكِ كل ما يزعج سكينتكِ.", "May your heart be at peace, and may everything that disturbs your calm stay far away."],
    ["دعاء النجاح", "A wish for success", "أتمنى أن تنجحي في كل ما تحبينه، وأن يكون الطريق إليه لطيفًا.", "I wish you succeed in everything you love, and that the road there is kind."],
    ["دعاء الأم", "A wish for your mother", "ربنا يحفظ أمكِ ويطيل عمرها على راحتها.", "May your mother be kept safe and live long in comfort."],
    ["دعاء الأصدقاء", "A wish for your people", "أتمنى أن يبقى حولكِ أناس يحبونكِ كما أنتِ.", "I wish the people around you keep loving you exactly as you are."],
    ["دعاء السكينة", "A wish for stillness", "ربنا ينزّل على قلبكِ سكينة تشبه هدوء الليل.", "May stillness like the calm of night settle on your heart."],
    ["دعاء الحلم", "A wish for the dream", "أتمنى أن يتحقق حلمكِ الجميل في وقته، ولو تأخر قليلًا.", "I wish your lovely dream comes true in its time, even if it is a little late."]
  ]),
  frames: {
    openers: P([
      ["صباح الخير يا كنوز،", "Good morning, Kenooz,"], ["مساء الورد يا كنوز،", "Good evening, rose,"],
      ["يا أجمل ما في يومي،", "You, the loveliest part of my day,"], ["رسالة صغيرة قبل أن نكبر أكثر،", "A small message before we grow older,"],
      ["مساء هادئ يا كنوز،", "A quiet evening, Kenooz,"], ["حين جاء اسمكِ على بالي كتبت لكِ هذا:", "When your name crossed my mind, I wrote this:"],
      ["صباح بلا عجلة يا كنوز،", "A morning with no hurry, Kenooz,"], ["يا كنوز،", "Kenooz,"],
      ["كلمة صغيرة من زياد:", "A small word from Zeyad:"], ["رسالة من بعد منتصف الليل:", "A message from after midnight:"]
    ]),
    closers: P([
      ["أتمنى لكِ يومًا يليق بقلبكِ.", "I wish you a day worthy of your heart."],
      ["ادعي لي أن أكون سببًا في ضحكتكِ اليوم.", "Wish that I be a reason for your smile today."],
      ["خذي الأمر بهدوء، أنا هنا.", "Take it easy; I am here."],
      ["لا تنسي أنكِ أجمل تفصيلة في الحكاية.", "Do not forget you are the loveliest detail of the story."],
      ["احتفظي بهذه الرسالة لوقت تحتاجينها.", "Keep this message for a time you need it."],
      ["وإن كان اليوم ثقيلًا، تذكّري أن غدًا أخف.", "And if today is heavy, remember tomorrow is lighter."],
      ["أنا سعيد أنكِ هنا.", "I am glad you are here."],
      ["باقية على وعدي: كل يوم كلمة أجمل.", "My promise stands: a lovelier word every day."]
    ]),
    ps: P([
      ["ملاحظة: ابتسمي مرة إضافية اليوم.", "P.S. Smile one extra time today."],
      ["ملاحظة صغيرة: اشربي ماء وارتاحي.", "Small note: drink water and rest."],
      ["تكملة: احتفظي بها في مفضلتك.", "P.S. Keep it in your favourites."],
      ["وتذكّري أنكِ تُبدعين حتى في الأيام العادية.", "And remember you are lovely even on ordinary days."],
      ["نهاية صغيرة: أنا فخور بكِ.", "Small ending: I am proud of you."],
      ["وأخيرًا: لا تنامي متأخرة كثيرًا.", "Lastly: do not sleep too late."],
      ["مع وعد برسالة أخرى غدًا.", "With a promise of another message tomorrow."],
      ["ومهما كان، لكِ مكانة لا تتغير.", "And whatever happens, your place does not change."]
    ]),
    reasonFrames: P([
      ["سبب يستحق أن يُكتب:", "A reason worth writing down:"], ["أحبّ فيكِ:", "I love in you:"],
      ["شيء لا يتكرر:", "Something that does not repeat:"], ["لأنكِ كنوز:", "Because you are Kenooz:"]
    ]),
    supportFrames: P([
      ["لو كان اليوم ثقيلًا، تذكّر:", "If today is heavy, remember:"],
      ["اقرأ هذا بهدوء:", "Read this slowly:"], ["خذ نفسًا؛ أنا معك:", "Take a breath; I am with you:"],
      ["رسالة أيام صعبة:", "A hard-day message:"]
    ]),
    wishFrames: P([
      ["أتمنى لكِ:", "I wish you:"], ["دعائي اليوم:", "My wish today:"],
      ["أمنية صغيرة لكِ:", "A small wish for you:"], ["لو اخترت لكِ شيئًا:", "If I chose one thing for you:"]
    ]),
    giftFrames: P([
      ["صندوق صغير فيه:", "A small box holding:"], ["افتح بهدوء:", "Open slowly:"],
      ["بداخل الهدية:", "Inside the gift:"], ["غلاف ورقي ورسالة:", "Paper wrap and a message:"]
    ]),
    doorFrames: P([
      ["خلف الباب:", "Behind the door:"], ["الباب انفتح على:", "The door opened on:"],
      ["لأنكِ وصلتِ إلى هنا:", "Because you reached here:"], ["رسالة الباب:", "Message of the door:"]
    ]),
    whisperFrames: P([
      ["همسة من زياد:", "A whisper from Zeyad:"], ["قالت النجوم:", "The stars said:"],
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
      ["اختر رسالة لقلبكِ اليوم:", "Choose a message for your heart today:"],
      ["أيهما أقرب لكِ اليوم؟", "Which is closer to you today?"],
      ["رسالتان واختيار واحد:", "Two messages, one choice:"],
      ["أيهما تحتاجينه أكثر الآن؟", "Which do you need more right now?"]
    ]),
    apologyPrompts: P([
      ["اكتب اعتذارًا صادقًا دون مبررات طويلة.", "Write an honest apology without long excuses."],
      ["اذكر شيئًا واحدًا تقدّره فيها حقًا.", "Name one thing you truly appreciate in them."],
      ["اكتب ما كنت تتمنى قوله منذ زمن.", "Write what you have long wished to say."],
      ["اعترف بشيء صغير وتعهد بخطوة.", "Admit one small thing and promise one step."],
      ["اكتب رسالة تقدير بثلاث جمل فقط.", "Write a thank-you in just three sentences."],
      ["اكتب اعتذارًا لنفسك أيضًا.", "Write an apology to yourself too."]
    ]),
    activityWeekly: P([["هذا الأسبوع:", "This week:"], ["مهمة الأسبوع:", "This week's mission:"], ["خطوة الأسبوع:", "The week's step:"]]),
    activityMonthly: P([["هذا الشهر:", "This month:"], ["هدف الشهر:", "The month's goal:"], ["مهمة الشهر:", "This month's mission:"]]),
    activityDaily: P([["اليوم:", "Today:"], ["خطوة اليوم:", "Today's step:"], ["مهمة اليوم:", "Today's mission:"]]),
    story: {
      titles: P([
        ["حكاية الستارة", "The Curtain Tale"], ["ليلة النبيذ والنجوم", "A Night of Wine and Stars"], ["الرسالة الأخيرة", "The Last Letter"],
        ["سينما بلا نهاية", "Cinema Without End"], ["قلب في نافذة", "A Heart in a Window"], ["حكاية اللقاء", "The Story of the Meeting"],
        ["ضوء في القاعة", "Light in the Hall"], ["الحكاية التي بقيت", "The Tale That Stayed"], ["تذكرة إلى القمر", "A Ticket to the Moon"],
        ["وعد صغير", "A Small Promise"], ["الممر الطويل", "The Long Corridor"], ["صوت من الشرفة", "A Voice from the Balcony"],
        ["الفيلم الذي لم يُعرض", "The Film Never Shown"], ["بين نجمتين", "Between Two Stars"], ["نهاية سعيدة", "A Happy Ending"]
      ]),
      open: P([
        ["في قاعة سينما هادئة، بدأ العرض من «{t}».", "In a quiet cinema hall, the show began with “{tEn}”."],
        ["لم تكن هناك كاميرا، فقط عينان تنتبهان إلى «{t}».", "There was no camera, only two eyes noticing “{tEn}”."],
        ["فتحت الستارة على «{t}» في ضوء خافت.", "The curtain opened on “{tEn}” in dim light."],
        ["في ليلة باردة، كان «{t}» سبب الحكاية.", "On a cold night, “{tEn}” was the reason for the story."],
        ["في زاوية هادئة، جلست الحكاية تنتظر «{t}».", "In a quiet corner, the story sat waiting for “{tEn}”."]
      ]),
      mid: P([
        ["ثم ظهرت «{t}» في أبسط مشهد.", "Then “{tEn}” appeared in the simplest scene."],
        ["ومع مرور الدقائق، صار «{t}» واضحًا.", "As the minutes passed, “{tEn}” became clear."],
        ["كان «{t}» كافيًا لتغيير اللقطة.", "“{tEn}” was enough to change the frame."],
        ["بين مشهد وآخر، اقترب القلب من «{t}».", "Scene after scene, the heart drew closer to “{tEn}”."],
        ["لم يحدث شيء كبير، فقط «{t}» ظهرت في الوقت المناسب.", "Nothing big happened; “{tEn}” simply appeared at the right time."]
      ]),
      turn: P([
        ["وهنا تغيّر المشهد كله بسبب «{t}».", "And here the whole scene changed because of “{tEn}”."],
        ["بضع كلمات عن «{t}» كانت كافية.", "A few words about “{tEn}” were enough."],
        ["عندها صار القرار واضحًا: أن تبقى «{t}» في الحكاية.", "Then the choice was clear: keep “{tEn}” in the story."],
        ["كانت «{t}» هي اللقطة التي لا تُنسى.", "“{tEn}” was the frame no one forgets."],
        ["في تلك الليلة، أضاءت «{t}» القاعة كلها.", "That night, “{tEn}” lit the whole hall."]
      ]),
      end: P([
        ["وانتهى الفيلم، وبقيت «{t}» في القلب.", "The film ended, and “{tEn}” stayed in the heart."],
        ["أُضيئت الأنوار، والحكاية ما زالت تعيش في «{t}».", "The lights came on, and the story still lives in “{tEn}”."],
        ["لم تكن النهاية نهاية، كانت بداية لـ«{t}».", "It was not an end; it was a beginning for “{tEn}”."],
        ["خفت الضوء، وبقيت «{t}» وحدها تلمع.", "The light dimmed, and “{tEn}” alone kept shining."],
        ["وعد صغير: ستبقى «{t}» في كل عرض جديد.", "A small promise: “{tEn}” stays in every new show."]
      ])
    },
    cinematicScene: P([
      ["المشهد يفتح على «{t}» في ضوء نبيتي هادئ.", "The scene opens on “{tEn}” in soft burgundy light."],
      ["كاميرا بطيئة تمر فوق «{t}» تحت النجوم.", "A slow camera drifts over “{tEn}” under the stars."],
      ["لقطة قريبة: «{t}» في أصدق تفاصيلها.", "Close-up: “{tEn}” in its truest detail."],
      ["ستارة حمراء تُفتح على مساحة اسمها «{t}».", "A red curtain opens on a space named “{tEn}”."]
    ]),
    cinematicCard: P([
      ["بطاقة سينمائية تحمل:", "A cinematic card carries:"], ["اكتبها على تذكرة صغيرة:", "Write it on a small ticket:"],
      ["احتفظ بها في جيبك:", "Keep it in your pocket:"]
    ]),
    cinematicMono: P([
      ["بصوت منخفض في قاعة فارغة:", "In a quiet voice in an empty hall:"], ["مناجاة من وراء الستارة:", "A monologue from behind the curtain:"],
      ["كأن أحدهم يهمس في الظلام:", "As if someone whispers in the dark:"]
    ])
  },
  filmTitle: ["حكاية الستارة — فيلم قصير", "The Curtain Tale — a short film"],
  certTitle: ["شهادة تقدير — عالم كنوز", "Certificate of Appreciation — Kenooz's World"],
  certBody: ["نُمنح هذه الشهادة لصاحبة القلب الذي أضاء هذا العالم، تقديرًا لكل تفصيلة جميلة.", "Awarded to the owner of the heart that lit this world, in appreciation of every lovely detail."],
  closingTitle: ["النهاية الكبرى", "The Grand Finale"],
  closingAr: "حين تنتهي هذه الصفحة لن تنتهي الحكاية: الحب يبدأ من جديد كل صباح.",
  closingEn: "When this page ends the story does not: love begins again every morning.",
  newyearAr: "ليلة رأس السنة 2027 في عالم كنوز — ستارة تُفتح على عام كامل من الحب.",
  newyearEn: "New Year's night 2027 in Kenooz's world — a curtain opening on a whole year of love.",
  legend: {
    keyName: ["KEY 01 — مفتاح الحب", "KEY 01 — The Love Key"],
    keyId: "key01",
    keyHint: ["اجمع مفاتيح الاكتشاف الثلاثة داخل الغرفة السرية، ثم سيفتح القلب الباب الأخير.", "Gather the three discovery keys inside the Secret Room, then the heart opens the last door."],
    keyReward: ["مفتاح الحب: تفتح به النهاية السرية وعرضًا خاصًا في السينما.", "The Love Key opens the secret ending and a private screening in the cinema."],
    universe: {
      nameAr: "الكون السري لكِنوز", nameEn: "Kenooz's Secret Universe",
      rooms: [
        { id: "u1", titleAr: "غرفة الستارة", titleEn: "The Curtain Room", descAr: "اختر اللقطة الصحيحة لترفع الستارة.", descEn: "Choose the right frame to lift the curtain." },
        { id: "u2", titleAr: "غرفة الكلمة", titleEn: "The Word Room", descAr: "اكتب الكلمة السرية ليفتح الباب.", descEn: "Type the secret word to open the door." },
        { id: "u3", titleAr: "غرفة النهاية", titleEn: "The Ending Room", descAr: "اختر نهاية من عدة نهايات.", descEn: "Choose one of several endings." }
      ],
      challenges: [
        ["تحدي المشهد الواحد", "The One-Scene Challenge", "شاهد مشهدًا من السينما واختر اللقطة الأقرب لقلبك.", "Watch one cinema scene and pick the frame closest to your heart."],
        ["تحدي الكلمة المفقودة", "The Missing Word Challenge", "ابحث في المكتبة عن كلمة تحبينها وأضفها إلى قاموسك.", "Find a word you love in the library and add it to your dictionary."],
        ["تحدي الهمسة", "The Whisper Challenge", "افتح همسة من الغرفة السرية واقرأها بصوت منخفض.", "Open one whisper in the Secret Room and read it quietly."]
      ],
      rare: ["النجمة النبيذية", "The Burgundy Star", "نجمة نادرة ظهرت فقط لمن وصل إلى هذا العمق.", "A rare star that appears only to those who reached this depth."],
      ending: ["نهاية سرية: الستارة لا تُغلق", "Secret ending: The curtain never closes", "في النهاية السرية تبقى الستارة مفتوحة والقلب يكرر المشهد الأجمل.", "In the secret ending the curtain stays open and the heart replays the loveliest scene."]
    },
    finale: {
      nameAr: "الرحلة السينمائية", nameEn: "The Cinematic Journey",
      stages: [
        ["المشهد الأول: الافتتاح", "Act One: The Opening", "تُضاء القاعة وتُعرض رسائل السنة كلها في شريط واحد.", "The hall lights up and the year's messages roll in one reel."],
        ["المشهد الثاني: اللقطات المحفوظة", "Act Two: Saved Frames", "كل مشهد فتحته في 2027 يعود إلى الشاشة.", "Every scene you opened in 2027 returns to the screen."],
        ["المشهد الثالث: الاختيار الأخير", "Act Three: The Last Choice", "قرار صغير يحدد النهاية التي ستُعرض.", "One small choice decides which ending screens."],
        ["المشهد الرابع: الستارة", "Act Four: The Curtain", "تذكرة دائمة: الحكاية تستمر بعد 2027.", "A permanent ticket: the story continues after 2027."]
      ]
    }
  },
  storyStudio: {
    heroes: P([["زياد", "Zeyad"], ["كنوز", "Kenooz"], ["قلب صغير", "A small heart"]]),
    places: P([["قاعة سينما قديمة", "An old cinema hall"], ["شرفة تطل على البحر", "A balcony over the sea"], ["حديقة ليلًا", "A garden at night"]]),
    themes: P([["رسالة وصلت متأخرة", "A message that arrived late"], ["لقاء في المطر", "A meeting in the rain"], ["وعد صغير", "A small promise"], ["فيلم لم يُعرض", "A film never shown"]])
  }
};

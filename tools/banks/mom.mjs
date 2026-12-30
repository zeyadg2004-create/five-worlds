import { A_, P, W_, R_, D_ } from "./helpers.mjs";

export const mom = {
  id: "mom",
  nameAr: "MOM — الحديقة الأبدية",
  nameEn: "MOM — The Eternal Garden",
  sig: "ZEYAD",
  pass: "mom2027",
  themeColor: "#2F6B4F",
  toAr: "يا أمي",
  toEn: "Mum",
  taglineAr: "حديقة دائمة من الدعاء والامتنان والحب — من زياد",
  taglineEn: "An eternal garden of prayer, gratitude and love — from Zeyad",
  introAr: "حديقة هادئة للأم: شجرة امتنان، دعوات، مكتبة عائلية، تقويم سعادة، ومساحات تقدير. من ابنكِ زياد، بكل الحب.",
  introEn: "A quiet garden for Mum: a gratitude tree, prayers, a family library, a happiness calendar and spaces of appreciation. From your son Zeyad, with love.",
  closingAr: "الحديقة لا تذبل لأنها تسقى بالدعاء والامتنان. تبقى مفتوحة بعد 2027.",
  closingEn: "The garden never wilts because it is watered with prayer and gratitude. It stays open after 2027.",
  personality: { ar: "هادئ، دافئ، محترم، ممتن، يحب الدعاء والتفاصيل.", en: "Calm, warm, respectful, grateful; loves prayer and small details." },
  areas: {
    welcome: { ar: "بوابة الحديقة", en: "Garden Gate", da: "بوابة خشبية تفتح على حديقة", de: "A wooden gate opening on a garden" },
    map: { ar: "خريطة الحديقة", en: "Garden Map", da: "أشجار وأزهار ومحطات", de: "Trees, flowers and stops" },
    library: { ar: "المكتبة العائلية", en: "Family Library", da: "رسائل وأفكار وحكايات", de: "Messages, ideas and stories" },
    academy: { ar: "قاعة الحكمة", en: "Wisdom Hall", da: "دروس واختبارات وتراث العائلة", de: "Lessons, quizzes and family legacy" },
    games: { ar: "ساحة الألعاب", en: "Garden Play", da: "ألغاز وألعاب لطيفة", de: "Riddles and gentle games" },
    lab: { ar: "ورشة الامتنان", en: "Gratitude Workshop", da: "مصنع الهدايا ومحرك الحكايات", de: "Gift factory and story studio" },
    story: { ar: "مسرح الحديقة", en: "Garden Theater", da: "مشاهد ومقتطفات", de: "Scenes and excerpts" },
    garden: { ar: "شجرة الامتنان", en: "Gratitude Tree", da: "شجرة الأمنيات والأوسمة", de: "Wish tree and achievements" },
    calendar: { ar: "بوابة الزمن 2027", en: "Time Portal 2027", da: "تقويم السعادة لكل شهر", de: "A happiness calendar for each month" },
    secret: { ar: "الغرفة السرية", en: "Secret Room", da: "أبواب سرية وهمسات", de: "Secret doors and whispers" },
    memories: { ar: "متحف العائلة", en: "Family Museum", da: "كبسولة زمن ومتحف", de: "Time capsule and museum" },
    finale: { ar: "احتفال الامتنان", en: "Gratitude Celebration", da: "ديسمبر 2027 — احتفال الحديقة", de: "December 2027 — the garden celebration" }
  },
  cats: {
    messages: [{ ar: "صباح", en: "Morning" }, { ar: "مساء", en: "Evening" }, { ar: "دعاء", en: "Prayer" }, { ar: "امتنان", en: "Gratitude" }, { ar: "اعتذار", en: "Apology" }, { ar: "تذكير", en: "Reminder" }],
    ideas: [{ ar: "بر", en: "Kindness" }, { ar: "دعاء", en: "Prayer" }, { ar: "بيت", en: "Home" }, { ar: "امتنان", en: "Gratitude" }],
    challenges: [{ ar: "خفيف", en: "Light" }, { ar: "بيت", en: "At home" }, { ar: "معًا", en: "Together" }, { ar: "تأمل", en: "Reflection" }],
    stories: [{ ar: "حديقة", en: "Garden" }, { ar: "بيت", en: "Home" }, { ar: "حكايات قصيرة", en: "Short tales" }],
    lessons: [{ ar: "بر", en: "Filial care" }, { ar: "دعاء", en: "Prayer" }, { ar: "حكمة", en: "Wisdom" }, { ar: "بيت", en: "Home" }, { ar: "امتنان", en: "Gratitude" }],
    games: [{ ar: "ألعاب الحديقة", en: "Garden games" }],
    cinematic: [{ ar: "مشاهد", en: "Scenes" }, { ar: "تفاعلي", en: "Interactive" }, { ar: "بطاقات", en: "Cards" }, { ar: "مناجاة", en: "Monologue" }]
  },
  atoms: A_([
    ["دعاء الصباح", "the morning prayer", "دعوة صغيرة في الصباح تكفي لتبدأ الأم يومها بالخير.", "A small prayer in the morning is enough for a mother to start her day with good.", "ادعُ اليوم في سرك بظهر الغيب لشخص تحبه.", "Pray today quietly for someone you love.", "ما الدعاء الذي تقوله دائمًا في الصباح؟", "What prayer do you always say in the morning?"],
    ["برّ الوالدين", "caring for parents", "البر ليس مالًا فقط، بل حضورًا وكلمة طيبة واتصالًا.", "Kindness to parents is not money only; it is presence, a kind word and a call.", "اتصل أو أرسل رسالة اليوم لمن يفرح بصوتك.", "Call or message someone today who is happy to hear your voice.", "ما أبسط شيء يفرّح أمكِ؟", "What is the simplest thing that makes your mother happy?"],
    ["شكر الأم", "thanking a mother", "الشكر لا يحتاج مناسبة، فقط قلبًا منتبهًا.", "Thanks needs no occasion, only an attentive heart.", "اشكر اليوم أمكِ على شيء صغير محدد.", "Thank your mother today for one specific small thing.", "على أي تفصيلة صغيرة تشكر أمكِ اليوم؟", "Which small detail do you thank your mother for today?"],
    ["الحديقة", "the garden", "الحديقة تشبه الأم: تعطي دون أن تطلب.", "A garden is like a mother: it gives without asking.", "اسقِ اليوم نبتة أو أزل غبارًا عن نافذة.", "Water a plant today or wipe dust off a window.", "ما النبتة التي تحبينها في البيت؟", "Which plant at home do you love?"],
    ["الرضا", "contentment", "الرضا راحة تشبه ظل شجرة في يوم صيف.", "Contentment is a rest like a tree's shade on a summer day.", "اشكري اليوم على شيء واحد كان موجودًا ولم تنتبهي له.", "Give thanks today for one thing that was always there unnoticed.", "ما الشيء الذي تعتبرينه نعمة كل يوم؟", "What do you count as a blessing every day?"],
    ["الصبر", "patience", "صبر الأم هادئ، لا يعلو صوته لكنه يحمل البيت.", "A mother's patience is quiet; it does not raise its voice yet carries the home.", "اصبري اليوم عشر ثوانٍ قبل الرد على أي شيء.", "Wait ten seconds today before answering anything.", "من الذي يعلّمكِ الصبر في البيت؟", "Who teaches you patience at home?"],
    ["الطعام", "food", "أبسط أطباق البيت لها طعم لا يشبه أي مطعم.", "The simplest home dishes taste like no restaurant.", "ساعدي اليوم في تحضير وجبة أو ترتيب المائدة.", "Help today with a meal or setting the table.", "ما الطبق الذي تحبينه في البيت أكثر؟", "Which home dish do you love most?"],
    ["الصوت الحنون", "the gentle voice", "الصوت الحنون يهدّئ القلب من مسافة بعيدة.", "A gentle voice calms the heart from far away.", "تكلم اليوم بصوت أهدأ مع من حولك.", "Speak today in a calmer voice with those around you.", "ما الجملة التي تحبين سماعها بصوت أمكِ؟", "Which sentence do you love hearing in your mother's voice?"],
    ["البيت", "home", "البيت ليس جدرانًا، بل من ينتظرك فيه.", "Home is not walls; it is who waits for you inside.", "رتّبي اليوم ركنًا صغيرًا في البيت.", "Tidy one small corner at home today.", "ما أكثر ركن تحبينه في البيت؟", "Which corner of home do you love most?"],
    ["العيد", "the feast", "العيد يصبح أجمل حين يجتمع أهل البيت على مائدة واحدة.", "A feast becomes lovelier when the family gathers at one table.", "خططي اليوم لشيء صغير يجمع العائلة.", "Plan one small thing today that gathers the family.", "ما أجمل شيء في العيد عندك؟", "What is the loveliest thing about the feast for you?"],
    ["الراحة", "rest", "راحة الأم ليست رفاهية؛ هي حقها الجميل.", "A mother's rest is not luxury; it is her fair right.", "ساعدي اليوم في مهمة كانت ستأخذ من وقتها.", "Help today with a chore that would take her time.", "ما الشيء الذي يريح أمكِ فعلًا؟", "What truly rests your mother?"],
    ["الدعاء لها", "praying for her", "من دعا لأمه بظهر الغيب أحبته الملائكة.", "Who prays for their mother in secret is loved by angels.", "ادعُ اليوم لأمكِ في صلاتك أو قبل نومك.", "Pray for your mother today in your prayer or before sleep.", "ما الدعاء الذي تحب أن تقوله لأمكِ؟", "What prayer do you love to say for your mother?"],
    ["الذكر", "remembrance", "ذكر الله يطمئن القلب ويجعل البيت أهدأ.", "Remembrance of God calms the heart and makes the home quieter.", "ردّد اليوم «الحمد لله» عشر مرات بهدوء.", "Repeat “Alhamdulillah” ten times quietly today.", "ما الذكر الذي تحبه أمكِ أكثر؟", "Which remembrance does your mother love most?"],
    ["الصحة", "health", "الصحة تاج لا يراه إلا المريض.", "Health is a crown only the sick can see.", "ذكّر اليوم من تحب بشرب الماء والراحة.", "Remind someone you love today to drink water and rest.", "ما الشيء الصحي الذي تحرص عليه أمكِ؟", "Which healthy habit does your mother keep?"],
    ["الضحكة", "the laugh", "ضحكة الأم تجعل البيت أخف.", "A mother's laugh makes the home lighter.", "احكِ اليوم شيئًا مضحكًا في البيت.", "Tell something funny at home today.", "ما أكثر شيء يضحك أمكِ؟", "What makes your mother laugh most?"],
    ["الحكاية", "the story", "لكل أم حكاية لا يعرفها إلا من جلس قريبًا.", "Every mother has a story only those who sit close know.", "اسألي أمكِ اليوم عن ذكرى قديمة تحبها.", "Ask your mother today about an old memory she loves.", "ما الحكاية التي تعيد أمكِ ذكرها دائمًا؟", "Which story does your mother always tell again?"],
    ["الحكمة", "wisdom", "كلام الأم قليل لكنه يبقى سنوات.", "A mother's words are few but stay for years.", "اكتبي اليوم نصيحة من أمكِ تذكرينها دائمًا.", "Write down one piece of your mother's advice you always remember.", "ما النصيحة التي لا تنسيها من أمكِ؟", "Which advice from your mother do you never forget?"],
    ["الصلة", "staying in touch", "الاتصال القصير يساوي كثيرًا لمن ينتظر.", "A short call means a lot to someone waiting.", "أرسل اليوم رسالة صوتية أو نصية قصيرة.", "Send a short voice or text message today.", "من الشخص الذي يفرح باتصالك اليوم؟", "Who is happy to hear from you today?"],
    ["البيت والأمان", "home and safety", "الأمان أن تعرف أن الباب مفتوح دائمًا.", "Safety is knowing the door is always open.", "قولي اليوم كلمة طيبة تجعل البيت أكثر أمانًا.", "Say one kind word today that makes home safer.", "ما الشيء الذي يشعركِ بالأمان في البيت؟", "What makes you feel safe at home?"],
    ["الشاي", "tea", "فنجان شاي صغير قد يكون سبب اعتذار أو صلة.", "A small cup of tea can be a reason for apology or connection.", "اصنعي اليوم شايًا لشخص في البيت.", "Make tea today for someone at home.", "ما المشروب الذي يجمع أهل البيت؟", "Which drink gathers the family?"],
    ["الاعتذار", "apology", "الاعتذار للأم لا ينقص من قدرك، بل يزيده.", "Apologising to your mother does not lower you; it raises you.", "إذا كان في قلبك شيء صغير، قوله اليوم بهدوء.", "If something small sits in your heart, say it calmly today.", "ما الشيء الذي تحب أن تعتذر عنه لأمكِ؟", "What would you love to apologise to your mother for?"],
    ["الامتنان", "gratitude", "الامتنان يجعل العادي يبدو هدية.", "Gratitude makes the ordinary look like a gift.", "اكتبي اليوم ثلاثة أشياء تشكرين عليها في بيتكِ.", "Write three things you are grateful for at home today.", "ما الشيء الذي تشكر عليه أمكِ اليوم؟", "What do you thank your mother for today?"],
    ["الوقت", "time", "الوقت مع الأم لا يُشترى ولا يعود.", "Time with a mother cannot be bought and does not return.", "اجلسي اليوم عشر دقائق مع أمكِ بلا هاتف.", "Sit with your mother for ten minutes today, no phone.", "متى آخر مرة جلستِ مع أمكِ بهدوء؟", "When did you last sit quietly with your mother?"],
    ["الأعمال الصغيرة", "small chores", "المهمة الصغيرة التي تقوم بها تخفف أكثر مما تظن.", "The small chore you do lightens more than you think.", "اختاري اليوم مهمة صغيرة وافعليها دون أن يطلبها أحد.", "Pick one small chore today and do it without being asked.", "ما المهمة التي تحب أن تفعلها لأمكِ؟", "Which chore would you love to do for your mother?"],
    ["الوالد", "father", "دعاء الولد لوالديه من أجمل ما يتركه.", "A child's prayer for their parents is among the loveliest traces.", "ادعُ اليوم لوالديكِ في سرك.", "Pray for your parents quietly today.", "ما الشيء الذي تتعلمه من والدتكِ؟", "What do you learn from your mother?"],
    ["الدفء", "warmth", "دفء البيت شعور لا يوصف لكنه يُعرف.", "The warmth of home is a feeling hard to describe but recognisable.", "أضيفي اليوم لمسة دفء صغيرة إلى البيت.", "Add one small touch of warmth to the home today.", "ما الشيء الذي يجعل البيت دافئًا؟", "What makes home warm?"],
    ["الرسالة", "the message", "رسالة واحدة قد تبقى في القلب سنوات.", "One message can stay in the heart for years.", "اكتبي اليوم رسالة قصيرة لأمكِ واقرئيها لها.", "Write a short message to your mother today and read it to her.", "ما الرسالة التي تحب أن تسمعها أمكِ؟", "What message would you love your mother to hear?"],
    ["الصورة الذهنية", "the memory picture", "أجمل الصور ليست في الهاتف، بل في القلب.", "The loveliest pictures are not on a phone but in the heart.", "تذكّر اليوم مشهدًا دافئًا من البيت واكتب عنه جملة.", "Recall a warm home scene today and write a sentence about it.", "ما المشهد الذي يدفئ قلبكِ؟", "Which scene warms your heart?"],
    ["العطاء", "giving", "العطاء لا ينقص، بل يزيد صاحبه.", "Giving does not decrease; it increases its giver.", "أعطِ اليوم شيئًا صغيرًا دون مقابل.", "Give one small thing today with no return.", "ما أعطتك أمكِ أكثر من غيرها؟", "What has your mother given you most?"],
    ["السلام", "peace", "السلام الداخلي هدية من الله، ومن البيت نصيب.", "Inner peace is a gift from God, and home has a share of it.", "خذي اليوم خمس دقائق صمت وذكر.", "Take five quiet minutes of remembrance today.", "ما الشيء الذي يجلب السلام لقلبكِ؟", "What brings peace to your heart?"]
  ]),
  words: [
    ...W_("عائلة", [["أم", "أعظم كلمة في البيت", "the greatest word in a home"], ["ابن", "جزء من العائلة", "part of the family"], ["أخ", "رفيق الطريق", "a road companion"], ["أخت", "صديقة الطفولة", "a childhood friend"], ["بيت", "مكان من تحب", "where those you love are"]]),
    ...W_("دعاء", [["دعاء", "كلام مع الله", "words to God"], ["حمد", "شكر الله", "thanking God"], ["صبر", "احتمال بلا جزع", "bearing without despair"], ["بركة", "خير يزيد", "good that grows"], ["رحمة", "لطف وحنان", "kindness and tenderness"]]),
    ...W_("طبيعة", [["شجرة", "نبات كبير", "a large plant"], ["وردة", "زهرة جميلة", "a lovely flower"], ["شمس", "ضوء النهار", "day light"], ["مطر", "ماء من السماء", "water from the sky"], ["تراب", "أرض نزرع فيها", "soil we plant in"]]),
    ...W_("بيت", [["مطبخ", "مكان الطعام", "where food is made"], ["صالة", "مكان الجلوس", "a sitting place"], ["شرفة", "نافذة واسعة", "a wide window"], ["باب", "مدخل البيت", "the home's entrance"], ["نافذة", "تطل على الخارج", "looks outside"]]),
    ...W_("مشاعر", [["حب", "شعور كبير", "a big feeling"], ["امتنان", "شكر من القلب", "heartfelt thanks"], ["حنان", "لطف دافئ", "warm tenderness"], ["طمأنينة", "راحة القلب", "rest of the heart"], ["فرح", "سرور", "joy"]]),
    ...W_("وقت", [["صباح", "بداية اليوم", "start of the day"], ["مساء", "نهاية النهار", "end of the day"], ["عيد", "يوم فرح", "a day of joy"], ["ذكرى", "شيء نحمله في القلب", "something carried in the heart"], ["سنة", "اثنا عشر شهرًا", "twelve months"]]),
    ...W_("طعام", [["شاي", "مشروب دافئ", "a warm drink"], ["خبز", "طعام أساسي", "basic food"], ["ملح", "يعطي طعمًا", "gives taste"], ["حلو", "طعم السكر", "sweet taste"], ["ماء", "حياة", "life"]]),
    ...W_("أشياء", [["فنجان", "وعاء شاي", "a tea cup"], ["سجادة", "تفرش على الأرض", "laid on the floor"], ["صورة", "تحفظ المشهد", "keeps a scene"], ["رسالة", "كلمات نكتبها", "words we write"], ["مفتاح", "يفتح البيت", "opens the home"]])
  ],
  wordCats: [
    { id: "عائلة", ar: "عائلة", en: "Family" }, { id: "دعاء", ar: "دعاء", en: "Prayer" }, { id: "طبيعة", ar: "طبيعة", en: "Nature" },
    { id: "بيت", ar: "بيت", en: "Home" }, { id: "مشاعر", ar: "مشاعر", en: "Feelings" }, { id: "وقت", ar: "وقت", en: "Time" },
    { id: "طعام", ar: "طعام", en: "Food" }, { id: "أشياء", ar: "أشياء", en: "Things" }
  ],
  riddles: R_([
    ["شيء إذا أخذت منه كبر، ما هو؟", "It grows the more you take from it. What is it?", "حفرة", "A hole", "في الأرض", "In the ground"],
    ["شيء يبقى حين يختفي صاحبه، ما هو؟", "It stays when its owner leaves. What is it?", "الأثر", "A trace", "يدل على المكان", "It shows someone was there"],
    ["بيت صغير من خشب يحفظ الماء، ما هو؟", "A small wooden house that holds water. What is it?", "الفنجان", "A cup", "للشاي", "For tea"],
    ["شيء يغسل ولا يبتل، ما هو؟", "It washes and never gets wet. What is it?", "التراب", "Soil", "الأرض", "The ground"],
    ["يمشي بلا قدمين، ما هو؟", "It walks without feet. What is it?", "الزمن", "Time", "لا يعود", "It never returns"],
    ["له أوراق وليس شجرة، ما هو؟", "It has leaves and is not a tree. What is it?", "الكتاب", "A book", "تقرأه", "You read it"],
    ["شيء إذا نسيته وجدتَه في مكانه، ما هو؟", "If you forget it, it stays where it was. What is it?", "المفتاح", "A key", "يفتح الباب", "It opens a door"],
    ["صوت بلا فم، ما هو؟", "A voice with no mouth. What is it?", "الصوت", "A sound", "في الأذن", "In the ear"],
    ["شيء ينزل من السماء ويفرح به الزرع، ما هو؟", "It falls from the sky and crops rejoice. What is it?", "المطر", "Rain", "ماء", "Water"],
    ["شيء يطير بلا جناح، ما هو؟", "It flies without wings. What is it?", "الوقت", "Time", "سريع", "Fast"],
    ["نجمة تراها في النهار، ما هي؟", "A star you see in the day. What is it?", "الشمس", "The sun", "في السماء", "In the sky"],
    ["شيء كلما أعطيتَه زاد عندك، ما هو؟", "The more you give it, the more you have. What is it?", "الدعاء", "Prayer", "كلام مع الله", "Words to God"],
    ["شيء يجمع الناس على مائدة، ما هو؟", "It gathers people around one table. What is it?", "الطعام", "Food", "وجبة", "A meal"],
    ["شيء يفرح القلب دون أن تراه، ما هو؟", "It makes the heart happy without being seen. What is it?", "الخبر الحلو", "Good news", "يُقال", "It is told"],
    ["شيء يفتح البيت لصاحبه، ما هو؟", "It opens the home to its owner. What is it?", "المفتاح", "A key", "في الجيب", "In the pocket"],
    ["شيء إذا زرعتَه حصدتَ منه، ما هو؟", "Plant it and you harvest from it. What is it?", "الخير", "Goodness", "يُعطى", "It is given"],
    ["شيء يهدّئ الطفل ويعيده للبيت، ما هو؟", "It calms a child and brings them home. What is it?", "صوت الأم", "A mother's voice", "حنون", "Gentle"],
    ["شيء يبقى في الذاكرة من الأيام الحلوة، ما هو؟", "It stays in memory from sweet days. What is it?", "الذكرى", "A memory", "في القلب", "In the heart"],
    ["بيت بلا أبواب، ما هو؟", "A house with no doors. What is it?", "بيت الشعر", "A poem", "كلمات", "Words"],
    ["شيء يبرد الجوّ في الصيف، ما هو؟", "It cools the air in summer. What is it?", "الظل", "Shade", "تحت الشجرة", "Under a tree"],
    ["شيء إذا وضعتَه في الماء ذاب، ما هو؟", "Put it in water and it dissolves. What is it?", "السكر", "Sugar", "في المطبخ", "In the kitchen"],
    ["شيء يضيء الليل الصغير، ما هو؟", "It lights the small night. What is it?", "الفانوس", "A lantern", "ضوء", "A light"],
    ["شيء إذا قلتِه فرح به من سمعك، ما هو؟", "Say it and whoever hears rejoices. What is it?", "كلمة طيبة", "A kind word", "لطيف", "Kind"],
    ["شيء لا ينتهي مهما أعطيتَ منه، ما هو؟", "It never ends however much you give. What is it?", "الحب", "Love", "في القلب", "In the heart"]
  ]),
  duas: D_([
    ["دعاء الصباح", "Morning prayer", "اللهم اجعل صباحكِ خيرًا وبركة، وارزقكِ راحة البال.", "May your morning be good and blessed, and may you have peace of mind."],
    ["دعاء الصحة", "Prayer for health", "اللهم احفظكِ من كل مرض، وأدم عليكِ الصحة والعافية.", "May God protect you from every illness and keep you in health."],
    ["دعاء الراحة", "Prayer for rest", "اللهم ارزقكِ نومًا هادئًا وراحة لا تنقطع.", "May you be granted calm sleep and unending rest."],
    ["دعاء الفرح", "Prayer for joy", "اللهم أسعد قلبكِ كما أسعدتِنا، واجعل أيامكِ كلها فرحًا.", "May your heart be made happy as you made us happy, and may all your days be joy."],
    ["دعاء العمر", "Prayer for long life", "اللهم أطل عمركِ في صحة وطاعة وخير.", "May your life be long in health, faith and goodness."],
    ["دعاء الرحمة", "Prayer for mercy", "اللهم ارحمكِ برحمتك الواسعة، واغفر لكِ.", "May God encompass you in His vast mercy and forgive you."],
    ["دعاء البركة", "Prayer for blessing", "اللهم بارك في عمركِ وصحتكِ وأهل بيتكِ.", "May your life, health and household be blessed."],
    ["دعاء التوفيق", "Prayer for success", "اللهم وفّقكِ لكل خير، ويسّر لكِ كل صعب.", "May you be guided to all good and every difficulty made easy."],
    ["دعاء القلب", "Prayer for the heart", "اللهم اطمئن قلبكِ، وامسح عنكِ كل همّ.", "May your heart be at peace and every worry erased."],
    ["دعاء العائلة", "Prayer for the family", "اللهم اجمعنا بكِ على خير، واحفظ أهل بيتكِ.", "May we be gathered with you in goodness, and may your household be kept safe."],
    ["دعاء الحج", "Prayer for a wish", "اللهم حقّق لكِ ما تتمنين، واكتب لكِ الخير حيث كان.", "May your wishes come true and good be written for you wherever it is."],
    ["دعاء الآخرة", "Prayer for the hereafter", "اللهم اجعل خير أيامكِ أطولها، وخير أعمالكِ خواتيمها.", "May the best of your days be the longest, and the best of your deeds their endings."]
  ]),
  frames: {
    openers: P([
      ["صباح الخير يا أمي،", "Good morning Mum,"], ["مساء الخير يا أمي،", "Good evening Mum,"],
      ["رسالة من ابنكِ زياد:", "A message from your son Zeyad:"], ["يا أمي،", "Mum,"],
      ["دعاء صغير لكِ:", "A small prayer for you:"], ["كلمة من القلب يا أمي:", "A word from the heart, Mum:"],
      ["صباح الطمأنينة يا أمي،", "A morning of calm, Mum,"], ["قبل أن تبدئي يومكِ،", "Before you start your day,"],
      ["مساء الحمد لله يا أمي،", "An evening of gratitude, Mum,"], ["رسالة من الحديقة:", "A message from the garden:"]
    ]),
    closers: P([
      ["ربنا يحفظكِ ويطيل عمركِ.", "May God keep you and grant you a long life."],
      ["أنا ممتن لكل شيء فعلتِه.", "I am grateful for everything you did."],
      ["ادعي لي، وأنا أدعو لكِ دائمًا.", "Pray for me, and I always pray for you."],
      ["خذي راحتكِ ولا تتعبي نفسكِ.", "Take your rest and do not tire yourself."],
      ["وجودكِ يجعل البيت أجمل.", "Your presence makes home lovelier."],
      ["إن شاء الله تكون أيامكِ كلها خير.", "May all your days be good, God willing."],
      ["أنا فخور أنكِ أمي.", "I am proud that you are my mother."],
      ["تبقين في قلبي دائمًا.", "You stay in my heart always."]
    ]),
    ps: P([
      ["ملاحظة: اشربي ماء وارتاحي اليوم.", "P.S. Drink water and rest today."],
      ["ملاحظة صغيرة: لا تتأخري في النوم.", "Small note: do not sleep late."],
      ["تكملة: ادعي لي بالخير.", "P.S. Pray for good for me."],
      ["وتذكّري أننا دائمًا معكِ.", "And remember we are always with you."],
      ["نهاية صغيرة: احفظيها في قلبكِ.", "Small ending: keep it in your heart."],
      ["وأخيرًا: ابتسمي اليوم.", "Lastly: smile today."],
      ["مع وعد برسالة أخرى غدًا.", "With a promise of another message tomorrow."],
      ["ومهما كان، أنتِ أغلى ما عندي.", "And whatever happens, you are my dearest."]
    ]),
    reasonFrames: P([
      ["سبب يستحق الدعاء:", "A reason worth praying for:"], ["أشكر الله على:", "I thank God for:"],
      ["شيء لا أنساه:", "Something I never forget:"], ["لأنكِ أمي:", "Because you are my mother:"]
    ]),
    supportFrames: P([
      ["لو كان اليوم ثقيلًا، تذكّري:", "If today is heavy, remember:"],
      ["اقرئي هذا بهدوء:", "Read this quietly:"], ["خذي نفسًا؛ نحن معكِ:", "Take a breath; we are with you:"],
      ["رسالة أيام صعبة:", "A hard-day message:"]
    ]),
    wishFrames: P([
      ["أدعو الله لكِ:", "I pray to God for you:"], ["دعائي اليوم:", "My prayer today:"],
      ["أمنية صغيرة لكِ:", "A small wish for you:"], ["لو اخترت لكِ شيئًا:", "If I chose one thing for you:"]
    ]),
    giftFrames: P([
      ["هدية صغيرة فيها:", "A small gift holding:"], ["افتحي بهدوء:", "Open slowly:"],
      ["بداخل الغلاف:", "Inside the wrap:"], ["مع رسالة قصيرة:", "With a short message:"]
    ]),
    doorFrames: P([
      ["خلف الباب:", "Behind the door:"], ["الباب انفتح على:", "The door opened on:"],
      ["لأنكِ وصلتِ إلى هنا:", "Because you reached here:"], ["رسالة الباب:", "Message of the door:"]
    ]),
    whisperFrames: P([
      ["همسة:", "A whisper:"], ["قالت الحديقة:", "The garden said:"],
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
      ["اختر دعاءً لكِ اليوم:", "Choose a prayer for you today:"], ["أيهما أقرب لقلبكِ اليوم؟", "Which is closer to your heart today?"],
      ["دعاءان واختيار واحد:", "Two prayers, one choice:"], ["أيهما تحتاجينه أكثر الآن؟", "Which do you need more right now?"]
    ]),
    apologyPrompts: P([
      ["اكتب اعتذارًا صادقًا دون مبررات طويلة.", "Write an honest apology without long excuses."],
      ["اذكر شيئًا واحدًا تقدّره حقًا.", "Name one thing you truly appreciate."],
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
        ["حديقة البيت", "The Home Garden"], ["شجرة الامتنان", "The Gratitude Tree"], ["فنجان الشاي", "The Cup of Tea"],
        ["نافذة الصباح", "The Morning Window"], ["دعاء قبل النوم", "A Prayer Before Sleep"], ["حكاية الطبق", "The Dish's Tale"],
        ["المفتاح القديم", "The Old Key"], ["ظل الشجرة", "The Tree's Shade"], ["رسالة في الدرج", "A Letter in the Drawer"],
        ["صوت من المطبخ", "A Voice from the Kitchen"], ["العيد يجمعنا", "The Feast Gathers Us"], ["سجادة قديمة", "An Old Rug"],
        ["ضوء الشرفة", "Balcony Light"], ["بركة البيت", "The Home's Blessing"], ["حديقة لا تذبل", "A Garden That Never Wilts"]
      ]),
      open: P([
        ["في صباح هادئ، بدأت الحكاية من «{t}».", "On a quiet morning, the story began with “{tEn}”."],
        ["عند باب الحديقة، كانت «{t}» أول شيء يلفت القلب.", "At the garden gate, “{tEn}” was the first thing to catch the heart."],
        ["في البيت القديم، كانت «{t}» في مكانها المعتاد.", "In the old home, “{tEn}” was in its usual place."],
        ["مع أول ضوء، ظهرت «{t}» بهدوء.", "With the first light, “{tEn}” appeared quietly."],
        ["في زاوية دافئة، كانت «{t}» تنتظر.", "In a warm corner, “{tEn}” was waiting."]
      ]),
      mid: P([
        ["ثم جاءت «{t}» في أبسط صورة.", "Then “{tEn}” came in its simplest form."],
        ["بين يدين حانوتين، صارت «{t}» عادة صغيرة.", "Between two gentle hands, “{tEn}” became a small habit."],
        ["في تلك اللحظة، صار «{t}» جزءًا من البيت.", "In that moment, “{tEn}” became part of the home."],
        ["مع كل صباح، كانت «{t}» تزيد البيت دفئًا.", "Every morning, “{tEn}” added warmth to the home."],
        ["كانت «{t}» هي الهدية الصغيرة.", "“{tEn}” was the small gift."]
      ]),
      turn: P([
        ["وهنا تغيّر شيء هادئ بسبب «{t}».", "And here something quiet changed because of “{tEn}”."],
        ["كلمة صغيرة عن «{t}» فتحت قلبًا.", "One small word about “{tEn}” opened a heart."],
        ["عندها فهم الابن أن «{t}» لا تُقدّر بثمن.", "Then the son understood “{tEn}” is priceless."],
        ["صارت «{t}» ذكرى جميلة تُروى كل سنة.", "“{tEn}” became a lovely memory told every year."],
        ["في الطريق إلى البيت، كانت «{t}» هي البوصلة.", "On the way home, “{tEn}” was the compass."]
      ]),
      end: P([
        ["وأُغلقت الحكاية بهدوء، وبقيت «{t}» في القلب.", "The story closed quietly, and “{tEn}” stayed in the heart."],
        ["لم تنتهِ الحكاية؛ فقط صارت جزءًا من البيت.", "The story did not end; it simply became part of the home."],
        ["ومن يومها، صار لكل صباح دعاء صغير.", "From that day, every morning had a small prayer."],
        ["على نافذة الحديقة كُتب: كل شيء يبدأ من «{t}».", "On the garden window it was written: everything starts with “{tEn}”."],
        ["وبقيت «{t}» نورًا هادئًا في البيت.", "And “{tEn}” stayed a quiet light in the home."]
      ])
    },
    cinematicScene: P([
      ["المشهد يفتح على «{t}» في ضوء أخضر دافئ.", "The scene opens on “{tEn}” in warm green light."],
      ["كاميرا بطيئة تمر فوق حديقة فيها «{t}».", "A slow camera drifts over a garden holding “{tEn}”."],
      ["لقطة قريبة: «{t}» في هدوء البيت.", "Close-up: “{tEn}” in the quiet of home."],
      ["شرفة تطل على «{t}» مع شمس الصباح.", "A balcony opens onto “{tEn}” in the morning sun."]
    ]),
    cinematicCard: P([
      ["بطاقة دعاء تحمل:", "A prayer card carries:"], ["اكتبها على ورقة صغيرة:", "Write it on a small paper:"],
      ["ضعها قرب نافذتكِ:", "Place it by your window:"]
    ]),
    cinematicMono: P([
      ["بصوت منخفض في حديقة هادئة:", "In a quiet voice in a calm garden:"], ["مناجاة ابن:", "A son's monologue:"],
      ["كأن أحدهم يدعو بهدوء:", "As if someone prays quietly:"]
    ])
  },
  filmTitle: ["حديقة لا تذبل — فيلم قصير", "A Garden That Never Wilts — a short film"],
  certTitle: ["شهادة تقدير — الحديقة الأبدية", "Certificate of Appreciation — The Eternal Garden"],
  certBody: ["نُمنح هذه الشهادة لأعظم قلب في البيت، تقديرًا لكل دعاء وصبر وحب.", "Awarded to the greatest heart in the home, in appreciation of every prayer, patience and love."],
  closingTitle: ["احتفال الامتنان", "The Gratitude Celebration"],
  closingAr: "كل دعوة في هذه الحديقة تبقى لكِ. الحديقة لا تُغلق بعد 2027.",
  closingEn: "Every prayer in this garden stays yours. The garden does not close after 2027.",
  newyearAr: "ليلة رأس السنة 2027 مع أمي — دعاء وامتنان وحديقة دائمة.",
  newyearEn: "New Year's night 2027 with Mum — prayer, gratitude and an eternal garden.",
  legend: {
    keyName: ["KEY 05 — مفتاح الامتنان", "KEY 05 — The Gratitude Key"],
    keyId: "key05",
    keyHint: ["ثلاث خطوات في الغرفة السرية تفتح مفتاح الامتنان.", "Three steps in the Secret Room open the Gratitude Key."],
    keyReward: ["مفتاح الامتنان: يفتح الحديقة السرية ونهاية خاصة.", "The Gratitude Key opens the secret garden and a special ending."],
    universe: {
      nameAr: "الحديقة السرية", nameEn: "The Secret Garden",
      rooms: [
        { id: "u1", titleAr: "غرفة الدعاء", titleEn: "The Prayer Room", descAr: "أجب صح لتفتح.", descEn: "Answer correctly to open." },
        { id: "u2", titleAr: "غرفة الكلمة", titleEn: "The Word Room", descAr: "اكتب الكلمة السرية.", descEn: "Type the secret word." },
        { id: "u3", titleAr: "غرفة الامتنان", titleEn: "The Gratitude Room", descAr: "اختر الطريق الأدفأ.", descEn: "Choose the warmer path." }
      ],
      challenges: [
        ["تحدي الدعاء", "The Prayer Challenge", "ادعُ اليوم لأمكِ في سرك.", "Pray for your mother quietly today."],
        ["تحدي المساعدة", "The Help Challenge", "ساعد في مهمة صغيرة دون أن يطلبها أحد.", "Help with one small chore without being asked."],
        ["تحدي الاتصال", "The Call Challenge", "أرسل رسالة قصيرة لشخص في العائلة.", "Send a short message to a family member."]
      ],
      rare: ["زهرة الامتنان", "The Gratitude Flower", "زهرة نادرة تظهر لمن شكر من القلب.", "A rare flower that appears to those who thanked from the heart."],
      ending: ["نهاية سرية: الحديقة الأبدية", "Secret ending: The Eternal Garden", "في النهاية السرية تكبر الحديقة بكل دعوة قلتِها.", "In the secret ending the garden grows with every prayer you said."]
    },
    finale: {
      nameAr: "احتفال الامتنان", nameEn: "The Gratitude Celebration",
      stages: [
        ["الافتتاح", "The Opening", "الحديقة تتزين بأوراق السنة كلها.", "The garden decorates itself with the year's leaves."],
        ["شجرة الامتنان", "The Gratitude Tree", "كل كلمة شكر صارت ورقة على الشجرة.", "Every thank-you became a leaf on the tree."],
        ["دعاء الجميع", "Everyone's Prayer", "أجمل الدعوات التي كتبتها هذه السنة.", "The loveliest prayers you wrote this year."],
        ["الوردة الأخيرة", "The Last Flower", "الحديقة تبقى معكِ بعد 2027.", "The garden stays with you after 2027."]
      ]
    }
  },
  storyStudio: {
    heroes: P([["زياد", "Zeyad"], ["أمي", "Mum"], ["ابن صغير", "A young son"]]),
    places: P([["حديقة البيت", "The home garden"], ["مطبخ دافئ", "A warm kitchen"], ["شرفة الصباح", "The morning balcony"]]),
    themes: P([["فنجان الشاي", "A cup of tea"], ["دعاء قبل النوم", "A prayer before sleep"], ["ضوء الشرفة", "Balcony light"], ["العيد يجمعنا", "The feast gathers us"]])
  }
};

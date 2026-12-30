import { A_, P, W_, R_, D_ } from "./helpers.mjs";

export const fatima = {
  id: "fatima",
  nameAr: "FATIMA — مملكة المغامرة",
  nameEn: "FATIMA — The Adventure Kingdom",
  sig: "ZEYAD ♡ FATIMA",
  pass: "fatima2027",
  themeColor: "#14624A",
  toAr: "يا فاطيما",
  toEn: "Fatima",
  taglineAr: "مملكة ألعاب وألغاز ومغامرات وضحك — أخ وأخته",
  taglineEn: "A kingdom of games, puzzles, adventures and laughter — brother and sister",
  introAr: "مملكة كاملة للمرح والمغامرة: كنوز مخفية، ألغاز، ألعاب لشخصين، بطولات، وخريطة أماكن تُفتح واحدًا بعد الآخر. أخوّة فقط.",
  introEn: "A whole kingdom of fun and adventure: hidden treasures, puzzles, two-player games, championships, and a map of places opening one by one. Siblings only.",
  closingAr: "المغامرة الحقيقية ليست الكنز، بل من يضحك معك في الطريق. المملكة تبقى مفتوحة بعد 2027.",
  closingEn: "The real adventure is not the treasure, but who laughs with you on the way. The kingdom stays open after 2027.",
  personality: { ar: "مرح، حماسي، يحب الألغاز والتحديات والضحك.", en: "Playful, energetic; loves puzzles, challenges and laughter." },
  areas: {
    welcome: { ar: "بوابة المملكة", en: "Kingdom Gate", da: "بوابة زمردية تفتح على المغامرة", de: "An emerald gate opening on adventure" },
    map: { ar: "خريطة المغامرة", en: "Adventure Map", da: "أماكن تُفتح مع كل إنجاز", de: "Places unlocking with every achievement" },
    library: { ar: "مكتبة الحكايات", en: "Story Library", da: "رسائل وأفكار وحكايات", de: "Messages, ideas and stories" },
    academy: { ar: "قاعة الأبطال", en: "Heroes Hall", da: "دروس وأسئلة ومسابقات", de: "Lessons, quizzes and trivia" },
    games: { ar: "ساحة الألعاب", en: "Game Arena", da: "ألغاز وألعاب ومملكة لشخصين", de: "Puzzles, games and the two-player kingdom" },
    lab: { ar: "ورشة المغامرة", en: "Adventure Workshop", da: "مصنع الهدايا ومحرك الحكايات", de: "Gift factory and story studio" },
    story: { ar: "مسرح الحكايات", en: "Story Theater", da: "مشاهد وسينما متحركة", de: "Animated scenes and cinema" },
    garden: { ar: "حديقة الأوسمة", en: "Badge Garden", da: "أوسمة وأمنيات ونجوم", de: "Badges, wishes and stars" },
    calendar: { ar: "بوابة الزمن 2027", en: "Time Portal 2027", da: "مغامرة كل أسبوع وشهر", de: "A weekly and monthly adventure" },
    secret: { ar: "الغرفة السرية", en: "Secret Room", da: "أبواب وألغاز سرية", de: "Secret doors and puzzles" },
    memories: { ar: "متحف المغامرات", en: "Adventure Museum", da: "كبسولة زمن وهدايا", de: "Time capsule and treasures" },
    finale: { ar: "بطولة المغامرة", en: "Adventure Championship", da: "ديسمبر 2027 — البطولة الكبرى", de: "December 2027 — the grand championship" }
  },
  cats: {
    messages: [{ ar: "صباح", en: "Morning" }, { ar: "مساء", en: "Evening" }, { ar: "تشجيع", en: "Encouragement" }, { ar: "مرح", en: "Fun" }, { ar: "فخر", en: "Pride" }, { ar: "تحدي", en: "Challenge" }],
    ideas: [{ ar: "ألعاب", en: "Games" }, { ar: "مغامرات", en: "Adventures" }, { ar: "ألغاز", en: "Puzzles" }, { ar: "ضحك", en: "Laughter" }],
    challenges: [{ ar: "سريع", en: "Quick" }, { ar: "غرفة", en: "At home" }, { ar: "معًا", en: "Together" }, { ar: "خارج", en: "Outdoor" }],
    stories: [{ ar: "مملكة", en: "Kingdom" }, { ar: "خريطة", en: "Map" }, { ar: "حكايات قصيرة", en: "Short tales" }],
    lessons: [{ ar: "مغامرة", en: "Adventure" }, { ar: "ألغاز", en: "Puzzles" }, { ar: "معلومة", en: "Trivia" }, { ar: "فريق", en: "Teamwork" }, { ar: "شجاعة", en: "Courage" }],
    games: [{ ar: "ألعاب المملكة", en: "Kingdom games" }],
    cinematic: [{ ar: "مشاهد", en: "Scenes" }, { ar: "تفاعلي", en: "Interactive" }, { ar: "بطاقات", en: "Cards" }, { ar: "مناجاة", en: "Monologue" }]
  },
  atoms: A_([
    ["الكنز المخفي", "the hidden treasure", "الكنز الحقيقي ليس في الصندوق، بل في الطريق إليه.", "The real treasure is not in the box, but on the way to it.", "اخفِ اليوم شيئًا صغيرًا لشخص في البيت واكتب له تلميحًا.", "Hide a small thing today for someone at home and write a clue.", "ما أكثر مكان تحبين أن تخبئي فيه كنزًا؟", "Where do you love hiding a treasure?"],
    ["الخريطة", "the map", "الخريطة الجيدة لا تعطي كل الطريق، بل تعطي أول خطوة.", "A good map does not show the whole road, only the first step.", "ارسمي اليوم خريطة صغيرة لبيتك أو حيكِ.", "Draw a small map of your home or street today.", "أي مكان تحبين أن تضعي عليه علامة X؟", "Which place would you mark with an X?"],
    ["اللغز", "the riddle", "اللغز الجميل يجعلك تضحك حين تعرف الجواب.", "A lovely riddle makes you laugh when you hear the answer.", "الغي اليوم لغزًا لشخص في البيت.", "Riddle someone at home today.", "ما أغرب لغز سمعتِه؟", "What is the strangest riddle you heard?"],
    ["البوصلة", "the compass", "البوصلة تعلمك أن الاتجاه أهم من السرعة.", "A compass teaches you that direction matters more than speed.", "اختاري اليوم طريقًا مختلفًا في نزهة صغيرة.", "Take a different route on a small walk today.", "إلى أي اتجاه تحبين أن تسافري؟", "Which direction would you love to travel?"],
    ["القلعة", "the castle", "لكل أخ وأخت قلعة صغيرة في الخيال لا يدخلها إلا من يضحك.", "Every brother and sister have a small imagined castle only laughter enters.", "ابنيا اليوم قلعة من وسائد أو كراسي.", "Build a castle today from cushions or chairs.", "ما اسم قلعتكِ لو كانت لكِ واحدة؟", "What would your castle be called?"],
    ["المهمة السرية", "the secret mission", "المهمة السرية ممتعة أكثر حين تكون صغيرة وممكنة.", "A secret mission is more fun when it is small and doable.", "أرسلي اليوم مهمة سرية لشخص في البيت.", "Send a secret mission to someone at home today.", "ما المهمة السرية التي تحبين تنفيذها؟", "Which secret mission would you love to do?"],
    ["الفريق", "the team", "الفريق الجيد يفوز بالضحك قبل الفوز باللعبة.", "A good team wins by laughter before winning the game.", "العبوا اليوم لعبة جماعية في البيت.", "Play a group game at home today.", "من عضو الفريق الذي لا يمكن الاستغناء عنه؟", "Which teammate is irreplaceable?"],
    ["الفخ الصغير", "the little trap", "الفخ في الألعاب ليس خداعًا، بل مفاجأة.", "A trap in a game is not cheating, just a surprise.", "اصنعي اليوم فخًا مضحكًا في لعبة عائلية.", "Set a funny trap in a family game today.", "ما أفشل فخ وقعتِ فيه؟", "What is the funniest trap you fell into?"],
    ["المفتاح الذهبي", "the golden key", "المفتاح الذهبي لا يفتح بابًا واحدًا، بل بابًا يليق بكِ.", "A golden key opens not one door, but a door worthy of you.", "ابحثي اليوم عن «مفتاح» في البيت واستخدميه في لعبة.", "Find a “key” at home today and use it in a game.", "ما الباب الذي تتمنين فتحه؟", "Which door do you wish to open?"],
    ["المصباح السحري", "the magic lamp", "كل مصباح سحري يحتاج صاحبًا يعرف ماذا يتمنى.", "Every magic lamp needs an owner who knows what to wish.", "اكتبي اليوم ثلاث أمنيات لو كان لكِ مصباح سحري.", "Write three wishes today if you had a magic lamp.", "ما أمنيتكِ الأولى؟", "What is your first wish?"],
    ["الجزيرة المهجورة", "the deserted island", "على الجزيرة المهجورة تكتشفين من أنتِ حقًا.", "On a deserted island you discover who you really are.", "تخيّلي اليوم جزيرة واكتبي خمسة أشياء تأخذينها.", "Imagine an island today and write five things you would take.", "ما أول شيء تأخذينه معكِ؟", "What is the first thing you would take?"],
    ["التنين الودود", "the friendly dragon", "أحيانًا يكون التنين صديقًا فقط يحتاج من يلعب معه.", "Sometimes the dragon is a friend who only needs someone to play.", "اخترعي اليوم شخصية خيالية مضحكة وسماها.", "Invent a funny fantasy character today and name it.", "ما اسم شخصيتكِ الخيالية؟", "What is your fantasy character called?"],
    ["الجسر الخشبي", "the wooden bridge", "أصعب خطوة على الجسر هي الأولى، وبعدها تصبح مغامرة.", "The hardest step on the bridge is the first; then it becomes adventure.", "جرّبي اليوم شيئًا جديدًا ولو صغيرًا.", "Try something new today, even small.", "ما أول خطوة في مغامرتكِ القادمة؟", "What is the first step of your next adventure?"],
    ["المخزن السري", "the secret vault", "لكل بيت مخزن سري فيه أشياء لا يعرفها إلا أهله.", "Every home has a secret vault with things only its family knows.", "ابحثي اليوم عن شيء قديم في البيت واحكِ قصته.", "Find one old thing at home today and tell its story.", "ما الشيء القديم الذي تحبينه في البيت؟", "Which old thing at home do you love?"],
    ["النجمة المرشدة", "the guiding star", "في كل مغامرة نجمة تذكّرك بالطريق إلى البيت.", "In every adventure a star reminds you of the way home.", "انظري الليلة إلى السماء وسمّي نجمة باسمكِ.", "Look at the sky tonight and name a star after you.", "ما اسم النجمتك؟", "What is your star's name?"],
    ["المخطوطة القديمة", "the old scroll", "المخطوطة القديمة تحمل خريطة، والخريطة تحمل حكاية.", "An old scroll holds a map, and a map holds a story.", "اكتبي اليوم خريطة على ورقة yellowish واطويها.", "Write a map today on a yellowish paper and fold it.", "ما الحكاية التي تكتبينها على مخطوطتكِ؟", "What story would you write on your scroll?"],
    ["العقبة", "the obstacle", "العقبة في اللعبة ليست لتخيفك، بل لتضحكا معًا بعدها.", "An obstacle in a game is not there to scare you, but to make you laugh after.", "اصنعي اليوم مسار عقبات صغيرًا في البيت.", "Build a small obstacle course at home today.", "ما أصعب لعبة نجحتِ فيها؟", "What is the hardest game you won?"],
    ["العد التنازلي", "the countdown", "العد التنازلي يجعل القلب يدق بفرح.", "A countdown makes the heart beat with joy.", "جرّبي اليوم تحديًا خلال دقيقة واحدة فقط.", "Try a one-minute challenge today.", "ما أجمل شيء يبدأ بعد عدّ تنازلي؟", "What lovely thing starts after a countdown?"],
    ["الدرع", "the shield", "الدرع الحقيقي أن يكون معكِ من يدافع عنكِ بالضحك.", "The real shield is having someone who defends you with laughter.", "أهدِ اليوم شخصًا في البيت «درعًا» من الكرتون.", "Give someone at home a cardboard “shield” today.", "من الدرع الذي يحميكِ دائمًا؟", "Who is the shield that always protects you?"],
    ["الخريطة المقلوبة", "the upside-down map", "أحيانًا الحل أن تنظري إلى الخريطة مقلوبة.", "Sometimes the answer is looking at the map upside down.", "جرّبي اليوم حل لغز بطريقة مختلفة.", "Solve a puzzle today in a different way.", "ما اللغز الذي حليتِه بطريقة غريبة؟", "Which puzzle did you solve strangely?"],
    ["الصندوق المقفل", "the locked box", "ليس كل صندوق يحتاج مفتاحًا؛ بعضها يحتاج فكرة.", "Not every box needs a key; some need an idea.", "اصنعي اليوم صندوقًا من ورقة وضعي فيه مفاجأة.", "Make a paper box today and put a surprise inside.", "ما الشيء الذي تحبين وضعه في صندوقكِ؟", "What would you put in your box?"],
    ["المغامرة الصغيرة", "the small adventure", "المغامرة الصغيرة هي التي تعلمك أن تستمتعي بالطريق.", "Small adventures teach you to enjoy the road.", "خططي اليوم مغامرة صغيرة قريبة جدًا.", "Plan a very nearby small adventure today.", "ما أصغر مكان تحبين استكشافه؟", "What is the smallest place you love exploring?"],
    ["الرفيق", "the companion", "أفضل مغامرة هي مع رفيق يضحك على نفس الأشياء.", "The best adventure is with a companion who laughs at the same things.", "شاركي اليوم شخصًا في البيت لعبة أو نزهة.", "Share a game or a walk with someone at home today.", "من رفيق مغامراتكِ المفضل؟", "Who is your favourite adventure companion?"],
    ["العملة الذهبية", "the gold coin", "العملة الذهبية في المملكة تُكسب بالمرح لا بالجدية.", "In the kingdom, gold coins are earned by fun, not by seriousness.", "اجمعي اليوم خمس نقاط في أي لعبة عائلية.", "Score five points in any family game today.", "ما اللعبة التي تفوزين فيها دائمًا؟", "Which game do you always win?"],
    ["برج المراقبة", "the watchtower", "من أعلى البرج ترى أن العقبة كانت صغيرة.", "From the top of the tower you see the obstacle was small.", "انظري اليوم إلى مشكلة من بعيد واكتبي حلها.", "Look at one problem today from far away and write its solution.", "ما المشكلة التي بدت أصغر مما ظننتِه؟", "What problem turned out smaller than you thought?"],
    ["الراية", "the flag", "لكل مغامرة راية ترفع في النهاية.", "Every adventure has a flag raised at the end.", "اصنعي اليوم راية صغيرة لفريقكِ.", "Make a small flag for your team today.", "ما رمز رايتكِ؟", "What is your flag's symbol?"],
    ["الطائرة الورقية", "the kite", "الطائرة الورقية تعلّم أن الفرح يحتاج هواءً وقليلًا من الجري.", "A kite teaches that joy needs wind and a little running.", "اصنعي اليوم طائرة ورقية أو ورقة تطير.", "Make a paper kite or a flying paper today.", "ما ألوان طائرتكِ الورقية؟", "What colours is your kite?"],
    ["المخبأ", "the hideout", "المخبأ المكان الذي يبدو فيه العالم أجمل.", "A hideout is the place where the world looks lovelier.", "اصنعي اليوم مخبأ صغيرًا من بطانية.", "Build a tiny blanket hideout today.", "أي مكان تحبين أن يكون مخبأكِ؟", "Which place would you love as your hideout?"],
    ["اللغز المكسور", "the broken riddle", "بعض الألغاز تحتاج أن تجمعي الأجزاء أولًا.", "Some riddles need you to gather the pieces first.", "اكتبي اليوم لغزًا على ورق وقطّعيه واطلبي الحل.", "Write a riddle on paper today, cut it up and ask for the answer.", "ما اللغز الذي تحتاجين لمن يساعدكِ فيه؟", "Which riddle do you need help solving?"],
    ["النهاية السعيدة", "the happy ending", "المملكة لا تنتهي، كل نهاية فيها باب لمغامرة جديدة.", "The kingdom never ends; every ending has a door to a new adventure.", "اخترعي اليوم نهاية جديدة لحكاية قديمة.", "Invent a new ending today for an old story.", "ما الحكاية التي تحبين تغيير نهايتها؟", "Which story would you love to change the ending of?"]
  ]),
  words: [
    ...W_("مملكة", [["قلعة", "بيت كبير محصّن", "a big fortified house"], ["تاج", "يعتليه الملك", "worn by a king"], ["عرش", "مقعد الملك", "the king's seat"], ["راية", "علم الفريق", "a team's flag"], ["بوابة", "مدخل المملكة", "the kingdom's entrance"]]),
    ...W_("كنز", [["صندوق", "يحفظ الأشياء الثمينة", "keeps precious things"], ["مفتاح", "يفتح القفل", "opens the lock"], ["خريطة", "دليل الأماكن", "a guide to places"], ["لؤلؤة", "جوهرة من البحر", "a gem from the sea"], ["عملة", "نقود معدنية", "metal money"]]),
    ...W_("ألغاز", [["لغز", "سؤال يحتاج ذكاءً", "a question needing wit"], ["تلميح", "مساعدة صغيرة", "a small help"], ["جواب", "حل اللغز", "the puzzle's solution"], ["شفرة", "كلام مخفي", "hidden words"], ["مفتاح السر", "كلمة تفتح", "a word that opens"]]),
    ...W_("مغامرة", [["جزيرة", "أرض وسط الماء", "land in the water"], ["كهف", "تجويف في الجبل", "a hollow in the mountain"], ["جسر", "يربط طرفين", "it links two sides"], ["نهر", "ماء جارٍ", "running water"], ["غابة", "أشجار كثيرة", "many trees"]]),
    ...W_("مرح", [["ضحكة", "صوت الفرح", "the sound of joy"], ["لعبة", "نشاط للمتعة", "an activity for fun"], ["مقلب", "خدعة مضحكة", "a funny trick"], ["فريق", "مجموعة تلعب معًا", "a group playing together"], ["جائزة", "مكافأة الفوز", "a prize for winning"]]),
    ...W_("سماء", [["نجمة", "ضوء الليل", "night light"], ["قمر", "يظهر ليلًا", "appears at night"], ["شمس", "ضوء النهار", "day light"], ["سحابة", "تحمل المطر", "carries rain"], ["رعد", "صوت في السماء", "a sky sound"]]),
    ...W_("أدوات", [["بوصلة", "تحدد الاتجاه", "shows direction"], ["حبل", "أداة ربط", "a tying tool"], ["فانوس", "يضيء الطريق", "lights the way"], ["حقيبة", "تحمل الأشياء", "carries things"], ["خيمة", "بيت مؤقت", "a temporary home"]]),
    ...W_("حيوانات", [["أسد", "ملك الغابة", "king of the forest"], ["ثعلب", "حيوان ماكر", "a clever animal"], ["ببغاء", "طائر يكرر الكلام", "a bird that repeats"], ["سلحفاة", "حيوان بطيء", "a slow animal"], ["فراشة", "حشرة جميلة", "a lovely insect"]])
  ],
  wordCats: [
    { id: "مملكة", ar: "مملكة", en: "Kingdom" }, { id: "كنز", ar: "كنز", en: "Treasure" }, { id: "ألغاز", ar: "ألغاز", en: "Puzzles" },
    { id: "مغامرة", ar: "مغامرة", en: "Adventure" }, { id: "مرح", ar: "مرح", en: "Fun" }, { id: "سماء", ar: "سماء", en: "Sky" },
    { id: "أدوات", ar: "أدوات", en: "Tools" }, { id: "حيوانات", ar: "حيوانات", en: "Animals" }
  ],
  riddles: R_([
    ["شيء إذا أخذت منه كبر، ما هو؟", "It grows the more you take from it. What is it?", "حفرة", "A hole", "في الأرض", "In the ground"],
    ["بيت بلا أبواب، ما هو؟", "A house with no doors. What is it?", "بيت الشعر", "A poem", "كلمات", "Words"],
    ["يمشي بلا قدمين، ما هو؟", "It walks without feet. What is it?", "الزمن", "Time", "لا يعود", "Never returns"],
    ["شيء يسمع بلا أذن، ما هو؟", "It hears without ears. What is it?", "الهاتف", "A phone", "في الجيب", "In the pocket"],
    ["له أسنان ولا يعض، ما هو؟", "It has teeth and does not bite. What is it?", "المشط", "A comb", "للشعر", "For hair"],
    ["كلما زاد نقص، ما هو؟", "The more it grows, the less it is. What is it?", "العمر", "Age", "مع الأيام", "With days"],
    ["له عين ولا يرى، ما هو؟", "It has an eye but cannot see. What is it?", "الإبرة", "A needle", "للخياطة", "For sewing"],
    ["شيء يطير بلا جناح، ما هو؟", "It flies without wings. What is it?", "الوقت", "Time", "سريع", "It is fast"],
    ["له رقبة بلا رأس، ما هو؟", "It has a neck and no head. What is it?", "الزجاجة", "A bottle", "في المطبخ", "In the kitchen"],
    ["يبيض ولا يولد، ما هو؟", "It lays eggs and is not born? No — what is a hen?", "الدجاجة", "A hen", "في المزرعة", "On the farm"],
    ["شيء إذا دخل الماء لم يبتل، ما هو؟", "It does not get wet in water. What is it?", "الظل", "A shadow", "على الأرض", "On the ground"],
    ["تراه في المرآة ولا تمسكه، ما هو؟", "You see it in the mirror and cannot hold it. What is it?", "الانعكاس", "A reflection", "صورتك", "Your image"],
    ["بيت صغير فيه ماء، ما هو؟", "A tiny house holding water. What is it?", "جوز الهند", "A coconut", "فاكهة", "A fruit"],
    ["شيء يتبعك في الشمس، ما هو؟", "It follows you in the sun. What is it?", "ظلك", "Your shadow", "خلفك", "Behind you"],
    ["أخضر في الأرض، أصفر في السوق، ما هو؟", "Green in the field, yellow at the market. What is it?", "الموز", "A banana", "فاكهة", "A fruit"],
    ["طائر لا يطير ويعيش في الماء، ما هو؟", "A bird that cannot fly and lives in water. What is it?", "البطريق", "A penguin", "القطب", "The pole"],
    ["شيء له أوراق وليس شجرة، ما هو؟", "It has leaves and is not a tree. What is it?", "الكتاب", "A book", "تقرأه", "You read it"],
    ["شيء يفتح ويغلق ويتكلم بلا فم، ما هو؟", "It opens, closes and speaks with no mouth. What is it?", "الكتاب", "A book", "صفحات", "Pages"],
    ["دائرة بلا بداية ولا نهاية، ما هي؟", "A circle with no start and no end. What is it?", "الخاتم", "A ring", "في الإصبع", "On the finger"],
    ["شيء يزيد بالكلام، ما هو؟", "It grows with talking. What is it?", "الثرثرة", "Chatter", "كلام كثير", "Many words"],
    ["سرير بلا غطاء، ما هو؟", "A bed with no cover. What is it?", "النهر", "A river", "ماء", "Water"],
    ["شيء يخاف من المطر ويسعد بالأيام، ما هو؟", "It fears rain and loves sunny days. What is it?", "المظلة المنسية", "A forgotten umbrella", "في البيت", "At home"],
    ["بيضة كلما كسرتها زاد عددها، ما هي؟", "Break it and its count grows? No — what has many tiny pieces?", "البيضة", "An egg", "في المطبخ", "In the kitchen"],
    ["شيء ينام في الليل ويستيقظ في النهار، ما هو؟", "It sleeps at night and wakes by day. What is it?", "الشمس", "The sun", "في السماء", "In the sky"]
  ]),
  duas: D_([
    ["دعاء الصباح", "Morning wish", "صباحكِ ضحك وبركة، ويومكِ مليء بالأشياء الحلوة.", "May your morning be full of laughter and blessing, and your day full of sweet things."],
    ["دعاء التوفيق", "A wish for success", "ربنا يوفقكِ في دراستكِ ويفرح قلبكِ.", "May your studies go well and your heart be happy."],
    ["دعاء الفرح", "A wish for joy", "أتمنى أن تضحكي اليوم حتى تعبتِ من الضحك.", "I wish you laugh today until you are tired of laughing."],
    ["دعاء الحفظ", "A wish for protection", "ربنا يحفظكِ في كل مكان تذهبين إليه.", "May you be kept safe wherever you go."],
    ["دعاء العائلة", "A wish for family", "ربنا يحفظ أهلنا كلهم ويجمعنا على خير.", "May our whole family be kept safe and gathered in goodness."],
    ["دعاء الراحة", "A wish for rest", "أتمنى لكِ نومًا هادئًا وأحلامًا جميلة.", "I wish you calm sleep and lovely dreams."],
    ["دعاء الأم", "A wish for your mother", "ربنا يحفظ أمكِ ويطيل عمرها على خير.", "May your mother be kept safe and blessed with a long life."],
    ["دعاء الشجاعة", "A wish for courage", "ربنا يعطيكِ شجاعة تجربي كل شيء جديد.", "May you be given courage to try everything new."],
    ["دعاء النجاح", "A wish for success", "أتمنى أن تنجحي في كل ما تحبينه.", "I wish you succeed in everything you love."],
    ["دعاء القلب", "A wish for the heart", "ربنا يطمئن قلبكِ ويبعد عنكِ كل حزن.", "May your heart be at peace and every sadness stay far."],
    ["دعاء الصحبة", "A wish for good company", "أتمنى أن يبقى حولكِ من يحبكِ ويضحك معكِ.", "I wish you stay surrounded by people who love you and laugh with you."],
    ["دعاء الغد", "A wish for tomorrow", "أتمنى أن يكون غدكِ أجمل من اليوم.", "I wish tomorrow is lovelier than today."]
  ]),
  frames: {
    openers: P([
      ["صباح الخير يا فاطيما،", "Good morning, Fatima,"], ["مساء الخير يا فاطيما،", "Good evening, Fatima,"],
      ["مرحبًا يا فاطيما،", "Hello Fatima,"], ["مهمة صغيرة لكِ:", "A small mission for you:"],
      ["يا فاطيما،", "Fatima,"], ["رسالة من المملكة:", "A message from the kingdom:"],
      ["صباح الضحك يا فاطيما،", "A morning of laughter, Fatima,"], ["قبل أن تبدئي المغامرة،", "Before you start the adventure,"],
      ["مساء الألغاز يا فاطيما،", "An evening of riddles, Fatima,"], ["رسالة من أخيكِ الأكبر:", "A message from your older brother:"]
    ]),
    closers: P([
      ["أتمنى لكِ يومًا مليئًا بالضحك.", "I wish you a day full of laughter."],
      ["العبي اليوم شيئًا ممتعًا ولو دقائق.", "Play something fun today, even for minutes."],
      ["أنا فخور بكِ يا بطلة.", "I am proud of you, champion."],
      ["لا تنسي أن تفرحي بأصغر شيء.", "Do not forget to enjoy the smallest thing."],
      ["الفريق دايمًا أحسن من اللعب لوحدكِ.", "A team is always better than playing alone."],
      ["خذي راحة صغيرة ولا تتعبي.", "Take a small rest and do not tire yourself."],
      ["أنا سعيد أنكِ هنا.", "I am glad you are here."],
      ["غدًا مغامرة جديدة أيضًا.", "Tomorrow comes another new adventure."]
    ]),
    ps: P([
      ["ملاحظة: اضحكي اليوم مرة زيادة.", "P.S. Laugh one extra time today."],
      ["ملاحظة صغيرة: اشربي ماء.", "Small note: drink water."],
      ["تكملة: جرّبي لغزًا واحدًا اليوم.", "P.S. Try one riddle today."],
      ["وتذكّري: الخسارة في اللعبة ليست مشكلة.", "And remember: losing a game is not a problem."],
      ["نهاية صغيرة: احتفظي بها في مفضلتك.", "Small ending: keep it in your favourites."],
      ["وأخيرًا: لا تنامي متأخرة.", "Lastly: do not sleep too late."],
      ["مع وعد بمهمة جديدة غدًا.", "With a promise of a new mission tomorrow."],
      ["ومهما كان، أنتِ أفضل أخت.", "And whatever happens, you are the best sister."]
    ]),
    reasonFrames: P([
      ["سبب جميل:", "A lovely reason:"], ["أفخر بيكِ في:", "I am proud of you for:"],
      ["شيء مضحك ومميز:", "Something funny and special:"], ["لأنكِ فاطيما:", "Because you are Fatima:"]
    ]),
    supportFrames: P([
      ["لو كان اليوم صعبًا، تذكّر:", "If today is hard, remember:"],
      ["اقرئي هذا بهدوء:", "Read this quietly:"], ["خذي نفسًا؛ أخوكِ معكِ:", "Take a breath; your brother is with you:"],
      ["رسالة أيام صعبة:", "A hard-day message:"]
    ]),
    wishFrames: P([
      ["أتمنى لكِ:", "I wish you:"], ["دعائي اليوم:", "My wish today:"],
      ["أمنية صغيرة لكِ:", "A small wish for you:"], ["لو اخترت لكِ شيئًا:", "If I chose one thing for you:"]
    ]),
    giftFrames: P([
      ["صندوق كنز فيه:", "A treasure box holding:"], ["افتحي بهدوء:", "Open slowly:"],
      ["بداخل الهدية:", "Inside the gift:"], ["غلاف ورقي ورسالة:", "Paper wrap and a message:"]
    ]),
    doorFrames: P([
      ["خلف الباب:", "Behind the door:"], ["الباب انفتح على:", "The door opened on:"],
      ["لأنكِ وصلتِ إلى هنا:", "Because you reached here:"], ["رسالة الباب:", "Message of the door:"]
    ]),
    whisperFrames: P([
      ["همسة:", "A whisper:"], ["قالت المملكة:", "The kingdom said:"],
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
      ["اختر مغامرة اليوم:", "Choose today's adventure:"], ["أيهما أقرب لكِ اليوم؟", "Which is closer to you today?"],
      ["مغامرتان واختيار واحد:", "Two adventures, one choice:"], ["أيهما تحتاجينه أكثر الآن؟", "Which do you need more right now?"]
    ]),
    apologyPrompts: P([
      ["اكتبي اعتذارًا صادقًا دون مبررات طويلة.", "Write an honest apology without long excuses."],
      ["اذكري شيئًا واحدًا تقدّرينه حقًا.", "Name one thing you truly appreciate."],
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
        ["كنز الجزيرة", "The Island Treasure"], ["مفتاح القلعة", "The Castle Key"], ["لغز الليل", "The Night Riddle"],
        ["خريطة الجد", "The Old Map"], ["مغامرة القطار", "The Train Adventure"], ["سيف الخشب", "The Wooden Sword"],
        ["بوابة الزمرد", "The Emerald Gate"], ["دائرة الأصدقاء", "The Circle of Friends"], ["برج النجوم", "The Star Tower"],
        ["حكاية الفانوس", "The Lantern Tale"], ["نهاية الخريطة", "The Map's End"], ["سرّ الصندوق", "The Box's Secret"],
        ["فريق الأبطال", "The Heroes' Team"], ["طريق الغابة", "The Forest Path"], ["تاج الورق", "The Paper Crown"]
      ]),
      open: P([
        ["في صباح مشمس، بدأت المغامرة من «{t}».", "On a sunny morning, the adventure began with “{tEn}”."],
        ["عند بوابة المملكة، كانت «{t}» أول لغز.", "At the kingdom gate, “{tEn}” was the first riddle."],
        ["على الخريطة القديمة، ظهرت علامة عند «{t}».", "On the old map, a mark appeared at “{tEn}”."],
        ["في الحقيبة الصغيرة، كان هناك قلم وخريطة و«{t}».", "In the small bag there was a pen, a map and “{tEn}”."],
        ["مع أول خطوة في الغابة، ظهرت «{t}».", "With the first step into the forest, “{tEn}” appeared."]
      ]),
      mid: P([
        ["ثم ظهرت «{t}» في أبسط مكان.", "Then “{tEn}” appeared in the simplest place."],
        ["بين لغز وآخر، اقترب الفريق من «{t}».", "Riddle after riddle, the team came closer to “{tEn}”."],
        ["في تلك اللحظة، صارت «{t}» خطوة مهمة.", "In that moment, “{tEn}” became an important step."],
        ["مع كل ضحكة، كان «{t}» أقرب.", "With every laugh, “{tEn}” was closer."],
        ["كانت «{t}» هي الخريطة الصغيرة.", "“{tEn}” was the small map."]
      ]),
      turn: P([
        ["وهنا انقلبت اللعبة بسبب «{t}».", "And here the game turned because of “{tEn}”."],
        ["لغز واحد عن «{t}» فتح الباب.", "One riddle about “{tEn}” opened the door."],
        ["عندها فهم الفريق أن «{t}» أجمل مما ظنّ.", "Then the team understood “{tEn}” was lovelier than they thought."],
        ["صارت «{t}» مهمة سرية ممتعة.", "“{tEn}” became a fun secret mission."],
        ["في الطريق، كانت «{t}» هي الرفيقة.", "On the road, “{tEn}” was the companion."]
      ]),
      end: P([
        ["وأُغلق الصندوق، وبقيت «{t}» في القلب.", "The box closed, and “{tEn}” stayed in the heart."],
        ["لم تكن النهاية نهاية؛ كانت بابًا لمغامرة جديدة.", "It was not an end; it was a door to a new adventure."],
        ["ومن يومها، صار لكل يوم كنز صغير.", "From that day, every day had a small treasure."],
        ["على الراية كُتب: كل شيء يبدأ من «{t}».", "On the flag it was written: everything starts with “{tEn}”."],
        ["وبقيت «{t}» حكاية تُروى في المملكة.", "And “{tEn}” stayed a tale told in the kingdom."]
      ])
    },
    cinematicScene: P([
      ["المشهد يفتح على «{t}» في ضوء زمردي.", "The scene opens on “{tEn}” in emerald light."],
      ["كاميرا سريعة تمر فوق قلعة فيها «{t}».", "A quick camera sweeps over a castle holding “{tEn}”."],
      ["لقطة قريبة: خريطة عليها علامة عند «{t}».", "Close-up: a map marked at “{tEn}”."],
      ["بوابة كبيرة تُفتح على «{t}».", "A big gate opens onto “{tEn}”."]
    ]),
    cinematicCard: P([
      ["بطاقة مهمة تحمل:", "A mission card carries:"], ["اكتبها على خريطة صغيرة:", "Write it on a small map:"],
      ["احتفظ بها كتذكرة:", "Keep it as a ticket:"]
    ]),
    cinematicMono: P([
      ["بصوت منخفض في قاعة القلعة:", "In a quiet voice in the castle hall:"], ["مناجاة بطل صغير:", "A little hero's monologue:"],
      ["كأن أحدهم يهمس في الغابة:", "As if someone whispers in the forest:"]
    ])
  },
  filmTitle: ["كنز الجزيرة — فيلم قصير", "The Island Treasure — a short film"],
  certTitle: ["شهادة بطولة المغامرة — مملكة فاطيما", "Adventure Championship Certificate — Fatima's Kingdom"],
  certBody: ["نُمنح هذه الشهادة للبطلة الأشجع والأكثر ضحكًا في المملكة.", "Awarded to the bravest, most laughing champion in the kingdom."],
  closingTitle: ["بطولة المغامرة", "The Adventure Championship"],
  closingAr: "المملكة تكبر كلما لعبتِ فيها. البطولة تبقى مفتوحة بعد 2027.",
  closingEn: "The kingdom grows every time you play in it. The championship stays open after 2027.",
  newyearAr: "ليلة رأس السنة 2027 في مملكة فاطيما — بداية عام من المغامرات.",
  newyearEn: "New Year's night 2027 in Fatima's Kingdom — the start of a year of adventures.",
  legend: {
    keyName: ["KEY 04 — مفتاح المغامرة", "KEY 04 — The Adventure Key"],
    keyId: "key04",
    keyHint: ["ثلاث أبواب في الغرفة السرية تقود إلى مفتاح المغامرة.", "Three doors in the Secret Room lead to the Adventure Key."],
    keyReward: ["مفتاح المغامرة: يفتح النهاية السرية وقاعة الأبطال الخاصة.", "The Adventure Key opens the secret ending and the private heroes' hall."],
    universe: {
      nameAr: "الكون السري للمملكة", nameEn: "The Kingdom's Secret Universe",
      rooms: [
        { id: "u1", titleAr: "غرفة الألغاز", titleEn: "The Riddle Room", descAr: "حل اللغز لتفتح.", descEn: "Solve the riddle to open." },
        { id: "u2", titleAr: "غرفة المفتاح", titleEn: "The Key Room", descAr: "اكتب الكلمة السرية.", descEn: "Type the secret word." },
        { id: "u3", titleAr: "قاعة الأبطال", titleEn: "The Heroes Hall", descAr: "اختر طريق البطل.", descEn: "Choose the hero's path." }
      ],
      challenges: [
        ["تحدي الكنز الصغير", "The Tiny Treasure Challenge", "اخفِ شيئًا صغيرًا واكتب تلميحًا.", "Hide a small thing and write one clue."],
        ["تحدي اللغز السريع", "The Quick Riddle Challenge", "حل لغزًا واحدًا في أقل من دقيقة.", "Solve one riddle in under a minute."],
        ["تحدي الفريق", "The Team Challenge", "العب لعبة جماعية مع شخص في البيت.", "Play a group game with someone at home."]
      ],
      rare: ["النجمة الزمردية", "The Emerald Star", "نجمة نادرة ظهرت لأبطال المملكة.", "A rare star that appears to the kingdom's heroes."],
      ending: ["نهاية سرية: الكنز الحقيقي", "Secret ending: The Real Treasure", "في النهاية السرية يُكتشف أن الكنز كان الضحك في الطريق.", "In the secret ending the treasure turns out to be the laughter on the road."]
    },
    finale: {
      nameAr: "بطولة المغامرة", nameEn: "The Adventure Championship",
      stages: [
        ["الافتتاح", "The Opening", "ساحة كبيرة وأعلام ملونة.", "A big arena and colourful flags."],
        ["دوري الألغاز", "The Riddle League", "ألغز السنة كلها تعود للمنافسة.", "The year's riddles return to compete."],
        ["دوري الألعاب", "The Games League", "ألعاب لشخصين ونتائج محفوظة.", "Two-player games and saved scores."],
        ["التتويج", "The Crowning", "وسام البطولة يبقى معكِ بعد 2027.", "The championship medal stays with you after 2027."]
      ]
    }
  },
  storyStudio: {
    heroes: P([["فاطيما", "Fatima"], ["زياد", "Zeyad"], ["فارس صغير", "A little knight"]]),
    places: P([["قلعة زمردية", "An emerald castle"], ["غابة الألغاز", "The riddle forest"], ["جزيرة الكنز", "Treasure island"]]),
    themes: P([["خريطة ناقصة", "A missing map"], ["لغز الباب", "The door riddle"], ["مهمة سرية", "A secret mission"], ["سباق الأبطال", "The heroes' race"]])
  }
};

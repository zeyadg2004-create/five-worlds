import { A_, P, W_, R_, D_, T_ } from "./helpers.mjs";

export const amima = {
  id: "amima",
  nameAr: "AMIMA — عالم الاكتشاف",
  nameEn: "AMIMA — The Discovery World",
  sig: "ZEYAD ♡ AMIMA",
  pass: "amima2027",
  themeColor: "#244A3D",
  toAr: "يا أميمة",
  toEn: "Amima",
  taglineAr: "عالم اكتشاف هادئ: معرفة، شخصية، ثقافة، قراءة ومهارات",
  taglineEn: "A calm discovery world: knowledge, personality, culture, reading and skills",
  introAr: "عالم مخصص لاكتشاف نفسك والعالم: أسئلة شخصية، معرفة مبسطة، لغات، قراءة، وتحديات أسبوعية. تقدير واحترام فقط.",
  introEn: "A world made for discovering yourself and the world: personality questions, simple knowledge, languages, reading and weekly challenges. Appreciation and respect only.",
  closingAr: "الفضول أجمل شيء في الإنسان. استمري في الاكتشاف بهدوء، فكل يوم يحمل شيئًا جديدًا.",
  closingEn: "Curiosity is the loveliest human thing. Keep discovering calmly; every day carries something new.",
  personality: { ar: "هادئ، متأمل، مشجّع، يحب المعرفة والتفاصيل.", en: "Calm, reflective, encouraging; loves knowledge and details." },
  areas: {
    welcome: { ar: "بوابة الاكتشاف", en: "Discovery Gate", da: "ضوء أخضر هادئ يفتح العالم", de: "A soft sage light opening the world" },
    map: { ar: "خريطة المعرفة", en: "Knowledge Map", da: "محطات اكتشاف ونجوم تعليم", de: "Discovery stops and learning stars" },
    library: { ar: "المكتبة الهادئة", en: "Quiet Library", da: "رسائل وأفكار وحكايات ودروس", de: "Messages, ideas, stories and lessons" },
    academy: { ar: "قاعة العقل", en: "Mind Hall", da: "دروس واختبارات وعالم العقل", de: "Lessons, quizzes and the Mind Universe" },
    games: { ar: "ساحة الألغاز", en: "Puzzle Yard", da: "ألغاز وكلمات وتحديات ذهنية", de: "Riddles, words and brain challenges" },
    lab: { ar: "ورشة الاكتشاف", en: "Discovery Lab", da: "مصنع الهدايا ومحرك الحكايات", de: "Gift factory and story studio" },
    story: { ar: "المسرح الهادئ", en: "Quiet Theater", da: "مشاهد ومقتطفات متحركة", de: "Scenes and animated excerpts" },
    garden: { ar: "حديقة الحكمة", en: "Wisdom Garden", da: "أوسمة وأمنيات ونجوم", de: "Achievements, wishes and stars" },
    calendar: { ar: "بوابة الزمن 2027", en: "Time Portal 2027", da: "تحدي كل شهر واكتشاف", de: "A monthly discovery challenge" },
    secret: { ar: "الغرفة السرية", en: "Secret Room", da: "أبواب سرية وهمسات", de: "Secret doors and whispers" },
    memories: { ar: "متحف الاكتشاف", en: "Discovery Museum", da: "كبسولة زمنية ومتحف صغير", de: "Time capsule and small museum" },
    finale: { ar: "معرض الاكتشاف", en: "Discovery Exhibition", da: "ديسمبر 2027 — معرض الأعمال", de: "December 2027 — the exhibition" }
  },
  cats: {
    messages: [{ ar: "صباح", en: "Morning" }, { ar: "مساء", en: "Evening" }, { ar: "تشجيع", en: "Encouragement" }, { ar: "امتنان", en: "Gratitude" }, { ar: "قراءة", en: "Reading" }, { ar: "تأمل", en: "Reflection" }],
    ideas: [{ ar: "معرفة", en: "Knowledge" }, { ar: "شخصية", en: "Personality" }, { ar: "ثقافة", en: "Culture" }, { ar: "مهارات", en: "Skills" }],
    challenges: [{ ar: "أسبوعي", en: "Weekly" }, { ar: "سريع", en: "Quick" }, { ar: "معًا", en: "Together" }, { ar: "تأمل", en: "Reflection" }],
    stories: [{ ar: "حكايات معرفة", en: "Knowledge tales" }, { ar: "خيال هادئ", en: "Quiet fantasy" }, { ar: "قصص قصيرة", en: "Short stories" }],
    lessons: [{ ar: "معرفة", en: "Knowledge" }, { ar: "شخصية", en: "Personality" }, { ar: "ثقافة", en: "Culture" }, { ar: "قراءة", en: "Reading" }, { ar: "مهارات", en: "Skills" }],
    games: [{ ar: "ألعاب ذهنية", en: "Mind games" }],
    cinematic: [{ ar: "مشاهد", en: "Scenes" }, { ar: "تفاعلي", en: "Interactive" }, { ar: "بطاقات", en: "Cards" }, { ar: "مناجاة", en: "Monologue" }]
  },
  atoms: A_([
    ["سؤال جيد", "a good question", "السؤال الجيد أجمل من الجواب السريع؛ لأنه يفتح باب التفكير.", "A good question is lovelier than a fast answer; it opens the door to thinking.", "اسألي اليوم سؤالًا واحدًا لم تفكري فيه من قبل.", "Ask one question today you have never thought about.", "ما السؤال الذي يشغل بالكِ هذه الأيام؟", "What question occupies your mind these days?"],
    ["القراءة الهادئة", "quiet reading", "صفحة واحدة يوميًا تكفي لتغيير طريقة رؤيتك للعالم.", "One page a day is enough to change how you see the world.", "اقرئي اليوم صفحة من كتاب تحبينه بصوت هادئ.", "Read one page of a book you love in a quiet voice today.", "ما الكتاب الذي تحبين العودة إليه؟", "Which book do you love returning to?"],
    ["الفضول", "curiosity", "الفضول هادئ وذكي؛ يسأل ثم ينتظر الجواب بصبر.", "Curiosity is quiet and smart; it asks, then waits for the answer patiently.", "تعلّمي اليوم معلومة جديدة واحدة عن شيء تحبينه.", "Learn one new fact today about something you love.", "ما الذي تحبين معرفة المزيد عنه؟", "What would you love to know more about?"],
    ["التفكير النقدي", "critical thinking", "التفكير النقدي يعني أن تسألي: هل هذا صحيح؟ ولماذا؟", "Critical thinking means asking: is this true? And why?", "خذي معلومة سمعتِها اليوم وتحقّقي منها.", "Take one thing you heard today and check it.", "ما المعلومة التي اكتشفتِ أنها غير صحيحة؟", "What fact did you discover was wrong?"],
    ["شخصيتك الهادئة", "your calm personality", "هدوءكِ ليس ضعفًا، بل قوة تعرف متى تتكلم ومتى تصمت.", "Your calm is not weakness; it is a strength that knows when to speak and when to be quiet.", "خذي عشر دقائق صمت اليوم وسمّي ما تشعرين به.", "Take ten quiet minutes today and name what you feel.", "متى يكون صمتكِ أقوى من كلامكِ؟", "When is your silence stronger than your words?"],
    ["الثقة بالنفس", "self-confidence", "الثقة أن تعرفي قيمتكِ دون أن تحتاجي تصفيقًا.", "Confidence is knowing your worth without needing applause.", "اكتبي اليوم ثلاثة أشياء تجيدينها.", "Write down three things you are good at today.", "ما الشيء الذي تفتخرين به في نفسكِ؟", "What do you take pride in about yourself?"],
    ["الانتباه للتفاصيل", "noticing details", "من تنتبه للتفاصيل ترى ما يفوته كثيرون.", "Whoever notices details sees what many miss.", "لاحظي اليوم ثلاثة أشياء صغيرة حولكِ لم تلاحظيها قبلًا.", "Notice three small things around you today you never noticed before.", "ما أجمل تفصيلة لاحظتِها اليوم؟", "What is the loveliest detail you noticed today?"],
    ["الذاكرة", "memory", "الذاكرة تحب الربط: كل معلومة جديدة بأخرى قديمة تبقى أطول.", "Memory loves links: each new fact tied to an old one stays longer.", "اربطي اليوم معلومة جديدة بشيء تعرفينه." , "Link one new fact today to something you already know.", "ما المعلومة التي تتذكرينها من طفولتك؟", "Which fact do you remember from childhood?"],
    ["التركيز", "focus", "التركيز مهارة تُبنى بدقائق قليلة بلا هاتف.", "Focus is a skill built by a few minutes without a phone.", "جرّبي اليوم عشر دقائق تركيز كامل على شيء واحد.", "Try ten minutes of full focus on one thing today.", "ما الشيء الذي يشتّت انتباهكِ أكثر؟", "What distracts you the most?"],
    ["اللغات", "languages", "كل لغة جديدة نافذة إضافية ترى منها العالم.", "Each new language is another window onto the world.", "تعلّمي اليوم كلمة واحدة بلغة جديدة.", "Learn one word today in a new language.", "ما اللغة التي تحبين تعلمها؟", "Which language would you love to learn?"],
    ["الثقافة", "culture", "الثقافة ليست كتبًا فقط، بل عادات وأطعمة وأماكن.", "Culture is not only books; it is habits, food and places.", "تعلّمي اليوم عادة جميلة من بلد آخر.", "Learn one lovely habit from another country today.", "ما البلد الذي تحبين معرفة المزيد عنه؟", "Which country would you love to know more about?"],
    ["المتاحف", "museums", "المتحف مكان يحفظ الذاكرة الإنسانية بهدوء.", "A museum quietly keeps human memory.", "تخيّلي اليوم قطعة أثرية واحدة واكتبي عنها جملة.", "Imagine one artifact today and write a sentence about it.", "ما المتحف الذي تحبين زيارته؟", "Which museum would you love to visit?"],
    ["الكلمات الجديدة", "new words", "الكلمة الجديدة هدية صغيرة تبقى معكِ.", "A new word is a small gift that stays with you.", "دوّني اليوم ثلاث كلمات جديدة ومعانيها.", "Write down three new words and their meanings today.", "ما الكلمة التي تحبين استخدامها كثيرًا؟", "Which word do you love using often?"],
    ["الكتابة الحرة", "free writing", "الكتابة بلا تصحيح تفتح أفكارًا كنتِ تخافين كتابتها.", "Writing without correction opens thoughts you feared to write.", "اكتبي اليوم خمس دقائق بلا توقف.", "Write for five minutes today without stopping.", "ما الذي تحبين كتابته أكثر: قصص أم أفكار؟", "What do you prefer writing: stories or thoughts?"],
    ["الملاحظة", "observation", "الملاحظة الجيدة نصف المعرفة.", "Good observation is half of knowledge.", "راقبي اليوم شيئًا واحدًا في الطبيعة بدقة.", "Watch one thing in nature carefully today.", "ما الشيء الذي تحبين التأمل فيه؟", "What do you love contemplating?"],
    ["الاستماع", "listening", "الاستماع الجيد يجعل الناس يشعرون أنهم مرئيون.", "Good listening makes people feel seen.", "اسمعي اليوم شخصًا حتى النهاية دون مقاطعته.", "Listen to someone today until the end without interrupting.", "من تشعرين أنه يسمعكِ حقًا؟", "Who makes you feel truly heard?"],
    ["اللطف", "kindness", "اللطف الصغير يترك أثرًا أطول مما تتوقعين.", "Small kindness leaves a longer trace than you expect.", "افعلي اليوم شيئًا لطيفًا لشخص في البيت.", "Do one kind thing today for someone at home.", "ما أجمل عمل لطيف قام به أحد معكِ؟", "What is the loveliest kind act someone did for you?"],
    ["الصبر", "patience", "الصبر ليس انتظارًا فقط، بل عمل هادئ أثناء الانتظار.", "Patience is not just waiting; it is calm work while waiting.", "اصبري اليوم دقيقة قبل أن تردّي على أي شيء.", "Wait one minute today before replying to anything.", "في أي شيء أنتِ صبورة؟", "In what are you patient?"],
    ["الشجاعة", "courage", "الشجاعة أن تجرّبي رغم أنكِ خائفة قليلًا.", "Courage is trying even when you are a little afraid.", "جرّبي اليوم شيئًا صغيرًا كنتِ تتجنبينه.", "Try one small thing today you have been avoiding.", "ما الشيء الذي تجرّبتِه رغم الخوف؟", "What did you try despite fear?"],
    ["الإبداع", "creativity", "الإبداع أن ترى الشيء نفسه بشكل مختلف.", "Creativity is seeing the same thing differently.", "اصنعي اليوم شيئًا صغيرًا بيدكِ.", "Make one small thing with your hands today.", "ما الشيء الذي تحبين صناعته؟", "What do you love making?"],
    ["التنظيم", "organisation", "ترتيب صغير للمكان يريّح ترتيبًا كبيرًا للعقل.", "A small order in the place calms a big order in the mind.", "رتّبي اليوم ركنًا صغيرًا واحدًا فقط.", "Tidy one small corner today.", "ما المكان الذي تحبين ترتيبه؟", "Which place do you love to tidy?"],
    ["الوقت", "time", "الوقت أثمن من المال؛ لأنه لا يعود.", "Time is more precious than money; it does not return.", "خصّصي اليوم عشر دقائق لشيء تحبينه.", "Set aside ten minutes today for something you love.", "كيف تحبين قضاء وقتكِ الهادئ؟", "How do you like spending quiet time?"],
    ["الأهداف الصغيرة", "small goals", "الهدف الصغير الواضح أفضل من الحلم الكبير الغامض.", "A clear small goal is better than a vague big dream.", "اختاري اليوم هدفًا صغيرًا واحدًا وأنجزيه.", "Pick one small goal today and finish it.", "ما هدفكِ الصغير لهذا الأسبوع؟", "What is your small goal for this week?"],
    ["التجربة", "experiment", "جرّبي بلا خوف من النتيجة؛ فالتجربة نفسها معرفة.", "Try without fear of the result; the experiment itself is knowledge.", "جرّبي اليوم طريقة جديدة لشيء تعملينه كل يوم.", "Try a new way of doing something you do daily.", "ما آخر شيء جديد جرّبتِه؟", "What new thing did you last try?"],
    ["الطبيعة", "nature", "الطبيعة أشبه بكتاب مفتوح يعلّمكِ بهدوء.", "Nature is like an open book teaching you quietly.", "لاحظي اليوم شيئًا في السماء أو الشجر لم تلاحظيه قبلًا.", "Notice something today in the sky or trees you never noticed before.", "ما الفصل الذي تحبينه أكثر؟", "Which season do you love most?"],
    ["الأصوات", "sounds", "في كل مكان أصوات جميلة تنتظر من يستمع.", "Everywhere there are lovely sounds waiting to be heard.", "أغمضي عينيكِ اليوم دقيقة واسمعي ما حولكِ.", "Close your eyes for a minute today and listen around you.", "ما الصوت الذي يريحكِ؟", "Which sound calms you?"],
    ["الرسم والتصور", "drawing and picturing", "أن تتخيلي شيئًا يعني أن ترسميه في عقلكِ أولًا.", "To imagine something is to draw it in your mind first.", "تخيّلي اليوم مكانًا جميلًا واكتبي عنه ثلاث جمل.", "Picture a lovely place today and write three sentences about it.", "أي مكان تتخيلينه كثيرًا؟", "Which place do you picture often?"],
    ["التشجيع", "encouragement", "كلمة تشجيع واحدة قد تغيّر يوم شخص بالكامل.", "One word of encouragement can change someone's whole day.", "شجّعي اليوم شخصًا في البيت بجملة صادقة.", "Encourage someone at home today with one honest sentence.", "من الشخص الذي يشجعكِ دائمًا؟", "Who always encourages you?"],
    ["الفهم قبل الحكم", "understanding before judging", "حاولي أن تفهمي أولًا قبل أن تقرري.", "Try to understand first before you decide.", "اسألي اليوم «لماذا؟» مرة إضافية قبل أن تحكمي.", "Ask “why?” one extra time today before judging.", "متى غيّرتَِ رأيكِ بعد أن فهمتِ أكثر؟", "When did you change your mind after understanding more?"],
    ["الامتنان", "gratitude", "الامتنان يجعل العين ترى ما كان موجودًا دائمًا.", "Gratitude lets the eye see what was always there.", "اكتبي اليوم ثلاثة أشياء تشكرين عليها.", "Write down three things you are grateful for today.", "ما الشيء الصغير الذي تشكرين عليه اليوم؟", "What small thing are you grateful for today?"]
  ]),
  words: [
    ...W_("معرفة", [["معلومة", "حقيقة صغيرة تعرفينها", "a small fact you know"], ["مصدر", "من أين تأتي المعلومة", "where a fact comes from"], ["كتاب", "صفحات تحمل أفكارًا", "pages carrying ideas"], ["بحث", "محاولة للوصول إلى جواب", "trying to reach an answer"], ["سؤال", "بداية كل معرفة", "the start of knowledge"]]),
    ...W_("شخصية", [["هدوء", "طمأنينة وتعقل", "calm and steadiness"], ["ثقة", "إيمان بقدرتك", "belief in your ability"], ["صبر", "احتمال بلا ضيق", "bearing without anger"], ["صدق", "قول الحق", "saying what is true"], ["تواضع", "احترام دون تكبّر", "respect without arrogance"]]),
    ...W_("ثقافة", [["لغة", "وسيلة تواصل", "a means of communication"], ["عادة", "شيء يتكرر بانتظام", "something repeated regularly"], ["متحف", "مكان حفظ الآثار", "a place that keeps artifacts"], ["موسيقى", "فن الأصوات الجميلة", "the art of lovely sounds"], ["رسم", "فن الخطوط والألوان", "the art of lines and colour"]]),
    ...W_("علوم", [["نجم", "جسم مضيء في السماء", "a bright body in the sky"], ["كوكب", "يدور حول نجم", "it orbits a star"], ["ماء", "عنصر أساسي للحياة", "basic to life"], ["ضوء", "يجعل الرؤية ممكنة", "makes seeing possible"], ["خلية", "أصغر وحدة في الكائن الحي", "the smallest unit of a living being"]]),
    ...W_("قراءة", [["صفحة", "جزء من الكتاب", "part of a book"], ["قصة", "أحداث متتالية", "a chain of events"], ["شعر", "كلام موزون", "rhythmic words"], ["معنى", "ما يقصده الكلام", "what words intend"], ["فكرة", "ما يدور في العقل", "what runs in the mind"]]),
    ...W_("أماكن", [["مكتبة", "مكان الكتب", "where books are"], ["مدرسة", "مكان التعلم", "where learning happens"], ["حديقة", "مكان فيه نباتات", "a place with plants"], ["مدينة", "مكان كبير للعيش", "a large place to live"], ["قرية", "مكان صغير هادئ", "a small quiet place"]]),
    ...W_("طبيعة", [["شمس", "تضيء النهار", "lights the day"], ["قمر", "يظهر ليلًا", "appears at night"], ["شجرة", "نبات كبير", "a large plant"], ["زهرة", "جزء جميل من النبات", "a lovely part of a plant"], ["مطر", "ماء ينزل من السماء", "water falling from the sky"]]),
    ...W_("مهارات", [["ترتيب", "وضع الشيء في مكانه", "putting things in place"], ["تخطيط", "تفكير قبل العمل", "thinking before acting"], ["ملاحظة", "انتباه دقيق", "careful attention"], ["تجربة", "محاولة لمعرفة النتيجة", "trying to know the result"], ["حفظ", "الاحتفاظ في الذاكرة", "keeping in memory"]])
  ],
  wordCats: [
    { id: "معرفة", ar: "معرفة", en: "Knowledge" }, { id: "شخصية", ar: "شخصية", en: "Personality" }, { id: "ثقافة", ar: "ثقافة", en: "Culture" },
    { id: "علوم", ar: "علوم", en: "Science" }, { id: "قراءة", ar: "قراءة", en: "Reading" }, { id: "أماكن", ar: "أماكن", en: "Places" },
    { id: "طبيعة", ar: "طبيعة", en: "Nature" }, { id: "مهارات", ar: "مهارات", en: "Skills" }
  ],
  riddles: R_([
    ["شيء إذا عرفتَه زاد جهلك به، ما هو؟", "The more you know of it, the more you know you do not know. What is it?", "العلم", "Knowledge", "كلما زاد زاد التواضع", "It grows with humility"],
    ["شيء يفتح العقل ولا يُرى، ما هو؟", "It opens the mind and cannot be seen. What is it?", "السؤال", "A question", "يبدأ بكلمة", "It starts with a word"],
    ["بيت فيه آلاف الأبواب، ما هو؟", "A house with thousands of doors. What is it?", "الكتاب", "A book", "تقرأ فيه", "You read it"],
    ["شيء يزيد حين تقسّمه، ما هو؟", "It grows when you divide it. What is it?", "المعرفة", "Knowledge", "تُشارك", "You share it"],
    ["تراها ليلًا ولا تمسكها، ما هي؟", "You see it at night but cannot hold it. What is it?", "النجوم", "Stars", "في السماء", "In the sky"],
    ["شيء يدور حول نفسه دائمًا، ما هو؟", "It always spins around itself. What is it?", "الكوكب", "A planet", "الأرض واحدة منه", "Earth is one"],
    ["شيء يجعلك ترى دون أن يكون له عين، ما هو؟", "It lets you see without having an eye. What is it?", "الضوء", "Light", "في الصباح", "In the morning"],
    ["محل بلا ثمن ولا بضاعة، ما هو؟", "A place with no price and no goods. What is it?", "المكتبة", "A library", "فيه كتب", "It has books"],
    ["شيء كلما أخذتَ منه أعطاك أكثر، ما هو؟", "The more you take from it, the more it gives. What is it?", "التعلم", "Learning", "يحدث كل يوم", "It happens daily"],
    ["كلمة قصيرة تفتح أبوابًا كثيرة، ما هي؟", "A short word opening many doors. What is it?", "من فضلك", "Please", "أدب", "Politeness"],
    ["شيء يبقى بعد أن تنطفئ الشمعة، ما هو؟", "It stays after the candle goes out. What is it?", "الرائحة", "The scent", "في الهواء", "In the air"],
    ["شيء إذا وضعتَه في الماء ذاب دون صوت، ما هو؟", "Put in water it dissolves without a sound. What is it?", "الملح", "Salt", "في المطبخ", "In the kitchen"],
    ["صفحات بيضاء تنقص كلما كتبتَ فيها، ما هي؟", "White pages that shrink as you write. What is it?", "الدفتر", "A notebook", "تكتب", "You write"],
    ["شيء يخبرك بالوقت ولا يتكلم، ما هو؟", "It tells the time without speaking. What is it?", "الساعة", "A clock", "عقارب", "Hands"],
    ["شيء يحفظ الكلام من الضياع، ما هو؟", "It keeps words from getting lost. What is it?", "الكتابة", "Writing", "على الورق", "On paper"],
    ["شيء يبدو قريبًا في المرآة ولا يمكن لمسه، ما هو؟", "It looks close in the mirror but cannot be touched. What is it?", "الانعكاس", "A reflection", "في المرآة", "In the mirror"],
    ["شيء إذا نسيته وجدتَه في مكانه، ما هو؟", "If you forget it, it stays where it was. What is it?", "الكتاب", "A book", "على الرف", "On the shelf"],
    ["شيء يهبط من السماء ولا يتأذى، ما هو؟", "It falls from the sky and is not hurt. What is it?", "المطر", "Rain", "يبلل الأرض", "It wets the ground"],
    ["شيء يبقى صغيرًا ثم يكبر، ما هو؟", "It starts small and grows. What is it?", "العلم", "Knowledge", "في العقل", "In the mind"],
    ["نبتة لها وجه تتبع الشمس، ما هي؟", "A plant with a face that follows the sun. What is it?", "عبّاد الشمس", "Sunflower", "زهرة صفراء", "A yellow flower"],
    ["شيء يجعلك تفهم من غير كلام، ما هو؟", "It lets you understand without words. What is it?", "الابتسامة", "A smile", "على الوجه", "On the face"],
    ["سؤال بلا جواب واضح بعد، ما هو؟", "A question with no clear answer yet. What is it?", "الفضول", "Curiosity", "في العقل", "In the mind"],
    ["شيء يستحق أن يُحفظ ولا يُشترى، ما هو؟", "Worth keeping and cannot be bought. What is it?", "الوقت", "Time", "لا يعود", "It does not return"],
    ["شيء إذا أضفتَه إلى كلمة صار لها معنى جديد، ما هو؟", "Add it to a word and it gains a new meaning. What is it?", "الحرف", "A letter", "في الأبجدية", "In the alphabet"]
  ]),
  duas: D_([
    ["دعاء الصباح", "Morning wish", "صباحكِ هدوء وبركة، ويومكِ مليء بمعرفة جميلة.", "May your morning be calm and blessed, and your day full of lovely knowledge."],
    ["دعاء التوفيق", "A wish for success", "ربنا يوفقكِ في دراستكِ وييسّر لكِ كل خطوة.", "May your studies go well and every step be made easy."],
    ["دعاء الفرح", "A wish for joy", "أتمنى أن يفرح قلبكِ بشيء صغير اليوم.", "I wish your heart rejoices over something small today."],
    ["دعاء الحفظ", "A wish for protection", "ربنا يحفظكِ في كل مكان تذهبين إليه.", "May you be kept safe wherever you go."],
    ["دعاء العقل", "A wish for the mind", "ربنا يزيدكِ فهمًا وعلمًا وحكمة.", "May you be given more understanding, knowledge and wisdom."],
    ["دعاء الراحة", "A wish for rest", "أتمنى لكِ ليلة هادئة ونومًا مريحًا.", "I wish you a quiet night and restful sleep."],
    ["دعاء الأم", "A wish for your mother", "ربنا يحفظ أمكِ ويطيل عمرها على خير.", "May your mother be kept safe and blessed with a long life."],
    ["دعاء الصحبة", "A wish for good company", "أتمنى أن يبقى حولكِ من يحبكِ ويحترمكِ.", "I wish you stay surrounded by people who love and respect you."],
    ["دعاء الشجاعة", "A wish for courage", "ربنا يعطيكِ شجاعة تجربي كل شيء جديد.", "May you be given courage to try everything new."],
    ["دعاء النجاح", "A wish for success", "أتمنى أن تنجحي في كل ما تحبينه.", "I wish you succeed in everything you love."],
    ["دعاء القلب", "A wish for the heart", "ربنا يطمئن قلبكِ ويبعد عنكِ كل ضيق.", "May your heart be at peace and every worry stay far."],
    ["دعاء الغد", "A wish for tomorrow", "أتمنى أن يكون غدكِ أجمل من اليوم.", "I wish tomorrow is lovelier than today."]
  ]),
  frames: {
    openers: P([
      ["صباح الخير يا أميمة،", "Good morning, Amima,"], ["مساء الخير يا أميمة،", "Good evening, Amima,"],
      ["مرحبًا يا أميمة،", "Hello Amima,"], ["رسالة صغيرة لكِ:", "A small message for you:"],
      ["يا أميمة،", "Amima,"], ["كلمة تقدير من أخيكِ:", "A word of appreciation from your brother:"],
      ["صباح هادئ يا أميمة،", "A quiet morning, Amima,"], ["قبل أن تبدئي يومكِ،", "Before you start your day,"],
      ["مساء الطمأنينة يا أميمة،", "An evening of calm, Amima,"], ["رسالة من دفتر الاكتشاف:", "A message from the discovery notebook:"]
    ]),
    closers: P([
      ["أتمنى لكِ يومًا هادئًا وجميلًا.", "I wish you a calm, lovely day."],
      ["استمري بهدوء، أنتِ على الطريق الصحيح.", "Keep going calmly; you are on the right path."],
      ["أنا فخور بكِ وبكل خطوة صغيرة.", "I am proud of you and every small step."],
      ["خذي وقتكِ، لا شيء يستعجل النمو.", "Take your time; nothing rushes growth."],
      ["لا تنسي أن ترتاحي اليوم.", "Do not forget to rest today."],
      ["كل اكتشاف صغير يستحق الاحتفال.", "Every small discovery deserves a celebration."],
      ["أنا سعيد أنكِ هنا.", "I am glad you are here."],
      ["غدًا معلومة جديدة أيضًا.", "Tomorrow comes another new fact."]
    ]),
    ps: P([
      ["ملاحظة: اقرئي صفحة واحدة اليوم.", "P.S. Read one page today."],
      ["ملاحظة صغيرة: اشربي ماء.", "Small note: drink water."],
      ["تكملة: اسألي سؤالًا جيدًا اليوم.", "P.S. Ask one good question today."],
      ["وتذكّري: الفهم أجمل من الحفظ.", "And remember: understanding is lovelier than memorising."],
      ["نهاية صغيرة: احتفظي بها في مفضلتك.", "Small ending: keep it in your favourites."],
      ["وأخيرًا: لا تنامي متأخرة.", "Lastly: do not sleep too late."],
      ["مع وعد برسالة أخرى غدًا.", "With a promise of another message tomorrow."],
      ["ومهما كان، أنتِ تستحقين التقدير.", "And whatever happens, you deserve appreciation."]
    ]),
    reasonFrames: P([
      ["سبب جميل:", "A lovely reason:"], ["أقدّر فيكِ:", "I appreciate in you:"],
      ["شيء يستحق الذكر:", "Something worth mentioning:"], ["لأنكِ أميمة:", "Because you are Amima:"]
    ]),
    supportFrames: P([
      ["لو كان اليوم صعبًا، تذكّر:", "If today is hard, remember:"],
      ["اقرئي هذا بهدوء:", "Read this quietly:"], ["خذي نفسًا؛ أنا معكِ:", "Take a breath; I am with you:"],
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
      ["همسة:", "A whisper:"], ["قالت المكتبة:", "The library said:"],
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
      ["اختر ما يشبهكِ اليوم:", "Choose what feels like you today:"],
      ["أيهما أقرب لكِ اليوم؟", "Which is closer to you today?"],
      ["فكرتان واختيار واحد:", "Two thoughts, one choice:"],
      ["أيهما تحتاجينه أكثر الآن؟", "Which do you need more right now?"]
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
        ["دفتر الأسئلة", "The Question Notebook"], ["مصباح المكتبة", "The Library Lamp"], ["رحلة إلى متحف", "A Trip to the Museum"],
        ["كوكب صغير", "A Small Planet"], ["خريطة النجوم", "The Star Map"], ["صفحة لم تُقرأ", "An Unread Page"],
        ["نافذة المعرفة", "The Knowledge Window"], ["حكاية لغة", "The Tale of a Language"], ["ضوء الفجر", "Dawn Light"],
        ["الحديقة الهادئة", "The Quiet Garden"], ["سؤال في الظلام", "A Question in the Dark"], ["دفتر الألوان", "The Colour Notebook"],
        ["رحلة العقل", "The Mind's Journey"], ["برج الكتب", "The Tower of Books"], ["اكتشاف صغير", "A Small Discovery"]
      ]),
      open: P([
        ["في صباح هادئ، بدأ الاكتشاف من «{t}».", "On a quiet morning, discovery began with “{tEn}”."],
        ["كانت المكتبة فارغة إلا من «{t}» على الطاولة.", "The library was empty except for “{tEn}” on the table."],
        ["في دفتر قديم، كانت أول صفحة عن «{t}».", "In an old notebook, the first page was about “{tEn}”."],
        ["لم يكن في الحقيبة سوى قلم وورقة و«{t}».", "In the bag there was only a pen, a paper and “{tEn}”."],
        ["عند نافذة تطل على الحديقة، ظهرت «{t}».", "At a window over the garden, “{tEn}” appeared."]
      ]),
      mid: P([
        ["ثم جاءت «{t}» في أبسط صورة.", "Then “{tEn}” came in its simplest form."],
        ["بين سؤال وجواب، اتضحت «{t}».", "Between question and answer, “{tEn}” became clear."],
        ["في تلك اللحظة، صارت «{t}» عادة صغيرة.", "In that moment, “{tEn}” became a small habit."],
        ["مع كل صفحة، اقتربت «{t}» أكثر.", "With each page, “{tEn}” came closer."],
        ["كانت «{t}» هي المفتاح الصغير.", "“{tEn}” was the small key."]
      ]),
      turn: P([
        ["وهنا تغيّر الفهم بسبب «{t}».", "And here understanding changed because of “{tEn}”."],
        ["جملة واحدة عن «{t}» فتحت بابًا.", "One sentence about “{tEn}” opened a door."],
        ["عندها أدركت أن «{t}» تحتاج وقتًا لا خوفًا.", "Then she realised “{tEn}” needed time, not fear."],
        ["صارت «{t}» جزءًا من الروتين الهادئ.", "“{tEn}” became part of the calm routine."],
        ["في الطريق، كانت «{t}» هي الرفيقة.", "On the road, “{tEn}” was the companion."]
      ]),
      end: P([
        ["وأُغلق الدفتر، وبقيت «{t}» فيه.", "The notebook closed, and “{tEn}” stayed inside."],
        ["لم تكن النهاية نهاية؛ كانت بداية اكتشاف.", "It was not an end; it was the start of a discovery."],
        ["ومن يومها، صار لكل يوم سؤال جديد.", "From that day, every day had a new question."],
        ["على الغلاف كُتب: كل شيء يبدأ من «{t}».", "On the cover it was written: everything starts with “{tEn}”."],
        ["وبقيت «{t}» ذكرى جميلة في المكتبة.", "And “{tEn}” stayed a lovely memory in the library."]
      ])
    },
    cinematicScene: P([
      ["المشهد يفتح على «{t}» في ضوء أخضر هادئ.", "The scene opens on “{tEn}” in soft sage light."],
      ["كاميرا بطيئة تمر فوق مكتبة فيها «{t}».", "A slow camera drifts over a library holding “{tEn}”."],
      ["لقطة قريبة: صفحة مفتوحة عن «{t}».", "Close-up: an open page about “{tEn}”."],
      ["نافذة كبيرة تُطل على «{t}».", "A large window opens onto “{tEn}”."]
    ]),
    cinematicCard: P([
      ["بطاقة معرفة تحمل:", "A knowledge card carries:"], ["اكتبها في دفترك:", "Write it in your notebook:"],
      ["احتفظ بها كعلامة:", "Keep it as a bookmark:"]
    ]),
    cinematicMono: P([
      ["بصوت منخفض في مكتبة فارغة:", "In a quiet voice in an empty library:"], ["مناجاة قارئة:", "A reader's monologue:"],
      ["كأن أحدهم يشرح بهدوء:", "As if someone explains quietly:"]
    ])
  },
  filmTitle: ["دفتر الأسئلة — فيلم قصير", "The Question Notebook — a short film"],
  certTitle: ["شهادة الاكتشاف — عالم أميمة", "Certificate of Discovery — Amima's World"],
  certBody: ["نُمنح هذه الشهادة تقديرًا لفضولكِ الهادئ وكل اكتشاف صغير أضفتِه إلى عالمكِ.", "Awarded in appreciation of your quiet curiosity and every small discovery you added to your world."],
  closingTitle: ["معرض الاكتشاف", "The Discovery Exhibition"],
  closingAr: "كل صفحة قرأتِها وكل سؤال سألتِه صار جزءًا منكِ. المعرض يبقى مفتوحًا بعد 2027.",
  closingEn: "Every page you read and every question you asked became part of you. The exhibition stays open after 2027.",
  newyearAr: "ليلة رأس السنة 2027 في عالم أميمة — بداية عام من الاكتشاف الهادئ.",
  newyearEn: "New Year's night 2027 in Amima's world — the start of a year of quiet discovery.",
  legend: {
    keyName: ["KEY 03 — مفتاح الحكمة", "KEY 03 — The Wisdom Key"],
    keyId: "key03",
    keyHint: ["ثلاث خطوات في الغرفة السرية تفتح مفتاح الحكمة.", "Three steps in the Secret Room open the Wisdom Key."],
    keyReward: ["مفتاح الحكمة: يفتح نهاية سرية ومعرضًا خاصًا لأعمالكِ.", "The Wisdom Key opens a secret ending and a private exhibition of your work."],
    universe: {
      nameAr: "الكون السري للاكتشاف", nameEn: "The Secret Discovery Universe",
      rooms: [
        { id: "u1", titleAr: "غرفة الأسئلة", titleEn: "The Question Room", descAr: "أجيبي صح لتفتح الحجرة.", descEn: "Answer correctly to open the room." },
        { id: "u2", titleAr: "غرفة الكلمة", titleEn: "The Word Room", descAr: "اكتبي الكلمة السرية.", descEn: "Type the secret word." },
        { id: "u3", titleAr: "غرفة الحكمة", titleEn: "The Wisdom Room", descAr: "اختاري الطريق الأهدأ.", descEn: "Choose the calmer path." }
      ],
      challenges: [
        ["تحدي السؤال الجيد", "The Good Question Challenge", "اسألي اليوم سؤالًا واحدًا لم تسأليه قبلًا.", "Ask one question today you have never asked before."],
        ["تحدي الصفحة", "The Page Challenge", "اقرئي صفحة كاملة دون هاتف.", "Read a full page without your phone."],
        ["تحدي الملاحظة", "The Observation Challenge", "لاحظي خمسة أشياء صغيرة حولكِ.", "Notice five small things around you."]
      ],
      rare: ["نجمة الحكمة", "The Wisdom Star", "نجمة نادرة ظهرت لمن فكّر بهدوء.", "A rare star that appears to those who thought calmly."],
      ending: ["نهاية سرية: المعرض الصغير", "Secret ending: The Small Exhibition", "في النهاية السرية تُعرض كل الأسئلة التي سألتِها كأنها لوحات في معرض.", "In the secret ending every question you asked hangs like a painting in an exhibition."]
    },
    finale: {
      nameAr: "معرض الاكتشاف", nameEn: "The Discovery Exhibition",
      stages: [
        ["الافتتاح", "The Opening", "قاعة هادئة فيها كل ما تعلمتِه هذه السنة.", "A quiet hall holding everything you learned this year."],
        ["قاعة الأسئلة", "The Question Hall", "أجمل خمسة أسئلة سألتِها في 2027.", "The five loveliest questions you asked in 2027."],
        ["قاعة الأعمال", "The Works Hall", "رسائلكِ وهداياكِ وحكاياتكِ المفضلة.", "Your favourite messages, gifts and stories."],
        ["الختم الأخير", "The Last Seal", "شهادة الاكتشاف تبقى معكِ للأبد.", "The Discovery certificate stays with you forever."]
      ]
    }
  },
  storyStudio: {
    heroes: P([["أميمة", "Amima"], ["زياد", "Zeyad"], ["قارئة صغيرة", "A young reader"]]),
    places: P([["مكتبة هادئة", "A quiet library"], ["متحف قديم", "An old museum"], ["حديقة الصباح", "A morning garden"]]),
    themes: P([["سؤال بلا جواب", "A question with no answer"], ["خريطة قديمة", "An old map"], ["تجربة علمية", "A science experiment"], ["كتاب نادر", "A rare book"]])
  },
  langPack: {
    darija: {
      terms: [
        T_("Lwalida", "الوالدي", "A1", "العائلة", "Family", "الأم / ماما", "Mother / mum", "Lwalida f dar.", "الوالدة في البيت.", "Mum is at home.", "كلمة محترمة للأم.", "A respectful word for mother."),
        T_("Lkhou", "الخو", "A1", "العائلة", "Family", "الأخ", "Brother", "Lkhou kayqra.", "الأخ بيذاكر.", "The brother studies.", "أخوكِ.", "Your brother."),
        T_("Lokht", "الأخت", "A1", "العائلة", "Family", "الأخت", "Sister", "Lokht zwin bzaf.", "الأخت حلوة جدًا.", "The sister is very lovely.", "أختكِ.", "Your sister."),
        T_("Dar", "الدار", "A1", "العائلة", "Family", "البيت", "Home", "Dar dafiya.", "البيت دافي.", "Home is warm.", "البيت في الدارجة.", "Home in Darija."),
        T_("Ahl", "الأهل", "A1", "العائلة", "Family", "الأهل", "Family", "Ahl kaynin hna.", "الأهل موجودين هنا.", "The family is here.", "العائلة.", "Family."),
        T_("Sahbi", "الصحبي", "A1", "العائلة", "Family", "صاحبي", "My friend", "Sahbi kayqra m3aya.", "صاحبي بيذاكر معايا.", "My friend studies with me.", "صديق.", "A friend."),
        T_("Mdarissa", "المدرسة", "A1", "دراسة", "Study", "المدرسة", "School", "Mdarissa qriba.", "المدرسة قريبة.", "The school is near.", "مكان التعلم.", "The place of learning."),
        T_("Lqraya", "القراية", "A1", "دراسة", "Study", "المذاكرة / الدراسة", "Study", "Lqraya mzyana.", "المذاكرة كويسة.", "Studying is good.", "فعل القراءة والدراسة.", "Reading and studying."),
        T_("Lm3alim", "المعلم", "A1", "دراسة", "Study", "المعلم", "Teacher", "Lm3alim kaycharah.", "المعلم بيشرح.", "The teacher explains.", "من يعلّم.", "The one who teaches."),
        T_("Ktab", "الكتاب", "A1", "دراسة", "Study", "الكتاب", "Book", "Ktab zwin.", "الكتاب جميل.", "The book is lovely.", "صفحات للقراءة.", "Pages to read."),
        T_("Qalam", "القلم", "A1", "دراسة", "Study", "القلم", "Pen", "Qalam 3la ttabla.", "القلم على الطرابيزة.", "The pen is on the table.", "أداة الكتابة.", "A writing tool."),
        T_("Chams", "الشمس", "A1", "طبيعة", "Nature", "الشمس", "The sun", "Chams dafiya.", "الشمس دافية.", "The sun is warm.", "في النهار.", "In the day."),
        T_("Qmar", "القمر", "A1", "طبيعة", "Nature", "القمر", "The moon", "Qmar bayn.", "القمر باين.", "The moon is visible.", "في الليل.", "At night."),
        T_("Nhar", "النهار", "A1", "زمن", "Time", "النهار", "Day", "Nhar zwin.", "النهار جميل.", "The day is lovely.", "وقت الضوء.", "Time of light."),
        T_("Lil", "الليل", "A1", "زمن", "Time", "الليل", "Night", "Lil hdi.", "الليل هادي.", "The night is quiet.", "وقت الظلام.", "Time of dark."),
        T_("Rbah", "الربح", "A2", "دراسة", "Study", "المكسب", "Gain", "Rbah m3a lqraya.", "المكسب مع المذاكرة.", "Gain comes with study.", "نتيجة جيدة.", "A good result."),
        T_("Khdma", "الخدمة", "A1", "يومي", "Daily", "الشغل", "Work", "Khdma bzaf.", "الشغل كتير.", "Work is a lot.", "العمل.", "Work."),
        T_("Flous", "الفلوس", "A1", "يومي", "Daily", "الفلوس", "Money", "Flous chwiya.", "فلوس شوية.", "A little money.", "المال.", "Money."),
        T_("Lqalam", "القلم", "A1", "دراسة", "Study", "القلم", "The pen", "Lqalam mzyan.", "القلم كويس.", "The pen is good.", "أداة الكتابة.", "A writing tool."),
        T_("Tariq", "الطريق", "A1", "أماكن", "Places", "الطريق", "The road", "Tariq twil.", "الطريق طويل.", "The road is long.", "طريق السير.", "The path."),
        T_("Jardin", "الحديقة", "A1", "أماكن", "Places", "الحديقة", "Garden", "Jardin zwin.", "الحديقة جميلة.", "The garden is lovely.", "مكان النباتات.", "A place with plants."),
        T_("Bab", "الباب", "A1", "أماكن", "Places", "الباب", "Door", "Bab lkts." , "الباب مفتوح.", "The door is open.", "مدخل المكان.", "The entrance."),
        T_("Homa", "الحومة", "A2", "أماكن", "Places", "الحارة / الحي", "Neighbourhood", "Homa hadiya.", "الحومة هادية.", "The neighbourhood is quiet.", "المكان الذي تسكن فيه.", "Where you live."),
        T_("Sahbi lkbir", "الصحبي الكبير", "A2", "العائلة", "Family", "صاحبي الكبير", "Older friend", "Sahbi lkbir mzyan.", "صاحبي الكبير كويس.", "My older friend is good.", "صديق أكبر سنًا.", "An older friend."),
        T_("Ma3ana", "معانا", "A1", "كلام", "Expressions", "معانا", "With us", "Ma3ana lktab.", "معانا الكتاب.", "We have the book.", "مع المتكلم وجماعته.", "With us."),
        T_("3ndna", "عندنا", "A1", "كلام", "Expressions", "عندنا", "We have", "3ndna waqt.", "عندنا وقت.", "We have time.", "ملك لنا.", "Belonging to us."),
        T_("Bghina", "بغينا", "A1", "كلام", "Expressions", "عايزين", "We want", "Bghina nqraw.", "عايزين نقرأ.", "We want to read.", "رغبة الجمع.", "Group desire."),
        T_("Nqra", "نقرا", "A1", "دراسة", "Study", "نقرأ", "To read", "Nqra ktab kol nhar.", "نقرأ كتاب كل يوم.", "We read a book every day.", "فعل القراءة.", "The verb to read.")
      ]
    },
    french: {
      terms: [
        T_("La famille", "لا فامي", "A1", "العائلة", "Family", "العائلة", "The family", "La famille est importante.", "العائلة مهمة.", "Family is important.", "اسم مؤنث.", "A feminine noun."),
        T_("Un ami", "أن أمي", "A1", "العائلة", "Family", "صديق", "A friend", "Un ami fidèle.", "صديق مخلص.", "A faithful friend.", "اسم مذكر.", "A masculine noun."),
        T_("Le collège", "لو كوليج", "A1", "دراسة", "Study", "المدرسة الإعدادية", "Middle school", "Le collège ouvre demain.", "المدرسة تفتح بكرة.", "The school opens tomorrow.", "اسم مذكر.", "A masculine noun."),
        T_("Le carnet", "لو كارنيه", "A1", "قراءة", "Reading", "الدفتر", "The notebook", "Le carnet est intéressant.", "الدفتر ممتع.", "The notebook is interesting.", "اسم مذكر.", "A masculine noun."),
        T_("Une idée", "أون إيدي", "A1", "فكر", "Ideas", "فكرة", "An idea", "Une bonne idée.", "فكرة كويسة.", "A good idea.", "اسم مؤنث.", "A feminine noun."),
        T_("Une question", "أون كيستيون", "A1", "فكر", "Ideas", "سؤال", "A question", "Une question claire.", "سؤال واضح.", "A clear question.", "اسم مؤنث.", "A feminine noun."),
        T_("Une réponse", "أون ريپونس", "A1", "فكر", "Ideas", "جواب", "An answer", "La réponse est simple.", "الجواب بسيط.", "The answer is simple.", "اسم مؤنث.", "A feminine noun."),
        T_("Le monde", "لو موند", "A1", "عالم", "World", "العالم", "The world", "Le monde est grand.", "العالم كبير.", "The world is big.", "اسم مذكر.", "A masculine noun."),
        T_("La culture", "لا كولتير", "A2", "عالم", "World", "الثقافة", "Culture", "La culture se partage.", "الثقافة بتتشارك.", "Culture is shared.", "اسم مؤنث.", "A feminine noun."),
        T_("La nature", "لا ناتير", "A1", "طبيعة", "Nature", "الطبيعة", "Nature", "La nature est belle.", "الطبيعة جميلة.", "Nature is beautiful.", "اسم مؤنث.", "A feminine noun."),
        T_("Écouter", "إيكوتيه", "A1", "أفعال", "Verbs", "يستمع", "To listen", "J'aime écouter.", "بحب أستمع.", "I love to listen.", "فعل مجموعة أولى.", "A first-group verb."),
        T_("Aider", "إيديه", "A1", "أفعال", "Verbs", "يساعد", "To help", "Aider les autres.", "مساعدة الآخرين.", "To help others.", "فعل مجموعة أولى.", "A first-group verb."),
        T_("Partager", "بارتاجيه", "A1", "أفعال", "Verbs", "يشارك", "To share", "Partager une idée.", "مشاركة فكرة.", "To share an idea.", "فعل مجموعة أولى.", "A first-group verb."),
        T_("Bon courage", "بون كوراج", "A1", "عبارات", "Phrases", "شد حيلك / بالتوفيق", "Good luck / keep going", "Bon courage pour l'examen !", "بالتوفيق في الامتحان!", "Good luck with the exam!", "تشجيع شائع.", "A common encouragement."),
        T_("À bientôt", "آ بيانتو", "A1", "عبارات", "Phrases", "أراك قريبًا", "See you soon", "À bientôt, mon ami.", "أراك قريبًا يا صاحبي.", "See you soon, my friend.", "وداع قصير.", "A short goodbye."),
        T_("Bien sûr", "بيان سور", "A1", "عبارات", "Phrases", "طبعًا", "Of course", "Bien sûr, avec plaisir.", "طبعًا، بكل سرور.", "Of course, with pleasure.", "موافقة.", "An agreement."),
        T_("Ensemble", "أنسانبل", "A1", "عبارات", "Phrases", "معًا", "Together", "Apprendre ensemble.", "نتعلم معًا.", "Learning together.", "ظرف.", "An adverb."),
        T_("Différent", "ديفيران", "A2", "صفات", "Adjectives", "مختلف", "Different", "Chaque livre est différent.", "كل كتاب مختلف.", "Every book is different.", "صفة.", "An adjective."),
        T_("Curieux", "كورييه", "A2", "صفات", "Adjectives", "فضولي", "Curious", "Un esprit curieux.", "عقل فضولي.", "A curious mind.", "صفة.", "An adjective."),
        T_("La découverte", "لا ديكوڤيرت", "B1", "عالم", "World", "الاكتشاف", "Discovery", "La découverte prend du temps.", "الاكتشاف بياخد وقت.", "Discovery takes time.", "اسم مؤنث.", "A feminine noun."),
        T_("Le savoir", "لو ساڤوار", "B1", "معرفة", "Knowledge", "المعرفة", "Knowledge", "Le savoir éclaire.", "المعرفة بتنوّر.", "Knowledge lights the way.", "اسم مذكر.", "A masculine noun."),
        T_("La pensée", "لا بونسيه", "B1", "فكر", "Ideas", "التفكير", "Thinking", "La pensée critique est utile.", "التفكير النقدي مفيد.", "Critical thinking is useful.", "اسم مؤنث.", "A feminine noun."),
        T_("La créativité", "لا كرياتيفيتيه", "B1", "فكر", "Ideas", "الإبداع", "Creativity", "La créativité se pratique.", "الإبداع بيتدرب عليه.", "Creativity is practised.", "اسم مؤنث.", "A feminine noun."),
        T_("Le respect", "لو ريسبيه", "A2", "قيم", "Values", "الاحترام", "Respect", "Le respect est essentiel.", "الاحترام أساسي.", "Respect is essential.", "اسم مذكر.", "A masculine noun."),
        T_("La gentillesse", "لا جانتيس", "A2", "قيم", "Values", "اللطف", "Kindness", "La gentillesse est précieuse.", "اللطف غالي.", "Kindness is precious.", "اسم مؤنث.", "A feminine noun."),
        T_("L'avenir", "لاڤنير", "A2", "زمن", "Time", "المستقبل", "The future", "L'avenir est ouvert.", "المستقبل مفتوح.", "The future is open.", "اسم مذكر.", "A masculine noun."),
        T_("Étudier", "إيتوديـه", "A1", "أفعال", "Verbs", "يدرس", "To study", "Étudier chaque jour.", "نذاكر كل يوم.", "To study every day.", "فعل مجموعة أولى.", "A first-group verb."),
        T_("Réfléchir", "ريفليشير", "A1", "أفعال", "Verbs", "يفكر", "To think", "Réfléchir à une idée.", "التفكير في فكرة.", "To think about an idea.", "فعل مجموعة ثانية.", "A second-group verb."),
        T_("Un musée", "أن ميـزي", "A1", "أماكن", "Places", "متحف", "A museum", "Le musée est calme.", "المتحف هادي.", "The museum is calm.", "اسم مذكر.", "A masculine noun."),
        T_("Une bibliothèque", "أون بيبليوتيك", "A1", "أماكن", "Places", "مكتبة", "A library", "La bibliothèque est grande.", "المكتبة كبيرة.", "The library is big.", "اسم مؤنث.", "A feminine noun.")
      ]
    }
  }
};

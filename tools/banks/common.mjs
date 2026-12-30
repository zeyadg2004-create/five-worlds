// Shared structural frames (bilingual [ar, en]) for the Five Worlds content engine.
// Each world bank overrides the tone-carrying frames; these are safe defaults.

export const COMMON = {
  months: [
    { m: 1, ar: "البداية", en: "The Beginning" },
    { m: 2, ar: "الجذور والدفء", en: "Roots & Warmth" },
    { m: 3, ar: "الفضول", en: "Curiosity" },
    { m: 4, ar: "الإزهار", en: "Bloom" },
    { m: 5, ar: "الشجاعة", en: "Courage" },
    { m: 6, ar: "الضوء والضحك", en: "Light & Laughter" },
    { m: 7, ar: "المغامرة", en: "Adventure" },
    { m: 8, ar: "السكينة", en: "Stillness" },
    { m: 9, ar: "الاكتشاف", en: "Discovery" },
    { m: 10, ar: "الامتنان", en: "Gratitude" },
    { m: 11, ar: "الذاكرة", en: "Memory" },
    { m: 12, ar: "الختام الكبير", en: "The Grand Finale" }
  ],
  ideaLeads: [
    ["فكرة صغيرة:", "A small idea:"], ["اقتراح لطيف:", "A gentle suggestion:"], ["جرّب هذا:", "Try this:"],
    ["شيء يستحق التجربة:", "Something worth trying:"], ["خطوة بسيطة:", "A simple step:"], ["خيار جميل:", "A lovely option:"]
  ],
  ideaTails: [
    ["وستشعر بالفرق في نفس اليوم.", "And you will feel the difference the same day."],
    ["لا تحتاج إلى وقت طويل.", "It does not need much time."],
    ["وحدها تكفي لتغيير المزاج.", "That alone can change the mood."],
    ["ابدأ بها صغيرًا ثم وسّعها.", "Start small, then widen it."],
    ["وستصبح ذكرى جميلة.", "And it will become a lovely memory."],
    ["بسيطة لكنها تبقى.", "Simple, but it stays."]
  ],
  challengeFrames: [
    ["تحدي اليوم:", "Today's challenge:"], ["تحدٍّ خفيف:", "A light challenge:"],
    ["جرّب خلال ٢٤ ساعة:", "Try within 24 hours:"], ["مهمة صغيرة:", "A small mission:"], ["تحدٍّ ممتع:", "A fun challenge:"]
  ],
  challengeRewards: [
    ["بعد الانتهاء سجّل إنجازك هنا.", "When done, log it here."],
    ["خذ دقيقة للاحتفال بها.", "Take a minute to celebrate it."],
    ["ستشعر أن اليوم أخف.", "The day will feel lighter."],
    ["واحتفظ بملاحظة عما شعرت به.", "Keep a note of how it felt."],
    ["وكرّرها إن أعجبتك.", "Repeat it if you like it."]
  ],
  lessonSuffix: [
    ["", ""], [" — التطبيق", " — Practice"], [" — لماذا تهم", " — Why it matters"], [" — سؤال للتأمل", " — A question"],
    [" — خلاصة", " — Summary"], [" — تمرين سريع", " — Quick exercise"], [" — ملاحظة", " — Note"], [" — مثال", " — Example"],
    [" — تذكير", " — Reminder"], [" — خطوة صغيرة", " — One small step"], [" — في العمق", " — In depth"], [" — في سطرين", " — In two lines"]
  ],
  lessonWhyFrames: [
    ["لأن «{t}» يصنع فرقًا هادئًا في يوم عادي.", "Because {t} makes a quiet difference on an ordinary day."],
    ["لأن الانتباه إلى «{t}» يغيّر جودة الوقت كله.", "Because paying attention to {t} changes the quality of all our time."],
    ["لأن الأشياء الصغيرة التي تخص «{t}» هي ما يبقى.", "Because the small things around {t} are what remain."]
  ],
  quizFrames: [
    ["ما الفكرة التي تعبّر عنها «{t}»؟", "Which idea does “{t}” express?"],
    ["كيف نترجم «{t}» إلى خطوة عملية؟", "How do we turn “{t}” into a practical step?"],
    ["أي سؤال يساعد على التعبير عن «{t}»؟", "Which question helps express “{t}”?"],
    ["أي عبارة تصف «{t}» بأمانة؟", "Which statement describes “{t}” honestly?"],
    ["ما أفضل بداية عملية لـ«{t}»؟", "What is the best practical start for “{t}”?"],
    ["«{t}» — اختر المعنى الأقرب:", "“{t}” — choose the closest meaning:"],
    ["أي جملة تلخّص «{t}»؟", "Which sentence sums up “{t}”?"],
    ["ما الذي يتذكره القلب عن «{t}»؟", "What does the heart remember about “{t}”?"]
  ],
  desc: {
    messages: [["رسالة قصيرة عن «{t}» بإحساس «{toneAr}».", "A short message about “{tEn}” with a {toneEn} feeling."]],
    ideas: [["فكرة عملية عن «{t}» يمكن تجربتها بسهولة.", "A practical idea about “{tEn}” that is easy to try."]],
    challenges: [["تحدٍّ من نوع «{toneAr}» يدور حول «{t}».", "A challenge of the “{toneEn}” kind, centred on “{tEn}”."]],
    games: [["لعبة قصيرة (نوع {gtype}).", "A short game ({gtype})."]],
    stories: [["قصة قصيرة بعنوان «{title}» تدور حول «{t}».", "A short story titled “{titleEn}”, built around “{tEn}”."]],
    lessons: [["درس قصير حول «{t}» مع خلاصة وخطوة عملية.", "A short lesson on “{tEn}” with a takeaway and a practical step."]],
    quizzes: [["سؤال اختبار حول «{t}» بأربعة خيارات وشرح.", "A quiz question on “{tEn}” with four choices and an explanation."]],
    activities: [["نشاط مؤرّخ بتاريخ {date} يدور حول «{t}».", "A dated activity for {date}, centred on “{tEn}”."]],
    secrets: [["سرّ صغير يُكتشف بالبحث أو بكلمة سر.", "A small secret found by searching or with a passcode."]],
    cinematic: [["مشهد {kind} يستلهم «{t}».", "A {kind} piece inspired by “{tEn}”."]],
    darija: [["محتوى بالدارجة المغربية.", "A Moroccan Darija item."]],
    french: [["محتوى باللغة الفرنسية.", "A French item."]]
  },
  how: {
    messages: [["اقرأها بهدوء، أو انسخها وأرسلها لمن تحب.", "Read it calmly, or copy it and send it to someone you care about."]],
    ideas: [["اختر فكرة ونفّذها اليوم دون تأجيل.", "Pick one idea and do it today without delay."]],
    challenges: [["اقبل التحدي وسجّل إنجازك بعد الانتهاء.", "Accept the challenge and log it when you finish."]],
    games: [["العب مرة واحدة على الأقل وحاول تحسين نتيجتك.", "Play at least once and try to beat your result."]],
    stories: [["اقرأ القصة بهدوء وتخيّل المشاهد.", "Read the story slowly and picture the scenes."]],
    lessons: [["اقرأ الدرس وطبّق الخطوة العملية بعده.", "Read the lesson and apply the practical step after it."]],
    quizzes: [["أجب عن السؤال ثم اقرأ الشرح.", "Answer the question, then read the explanation."]],
    activities: [["نفّذ النشاط في تاريخه أو لاحقًا؛ يبقى متاحًا بعد فتحه.", "Do the activity on its date or later; it stays open once unlocked."]],
    secrets: [["ابحث عنه أو استخدم كلمة السر.", "Search for it or use the passcode."]],
    cinematic: [["افتح المشهد واضغط «التالي» للتنقل بين اللقطات.", "Open the piece and press Next to move through the beats."]],
    darija: [["اقرأ الكلمة والجملة، ثم ردّد الجملة بصوت هادئ.", "Read the word and sentence, then repeat the sentence softly."]],
    french: [["اقرأ الكلمة والجملة، ثم أعد النطق مرتين.", "Read the word and sentence, then say it twice."]]
  },
  lessonPrefix: {
    exercise: ["تمرين سريع:", "Quick exercise:"],
    note: ["ملاحظة لطيفة:", "A gentle note:"],
    example: ["مثال:", "Example:"],
    reminder: ["تذكير:", "Reminder:"]
  },
  reasonFrames: [
    ["سبب جميل:", "A lovely reason:"], ["شيء يستحق التقدير:", "Something worth appreciating:"],
    ["لأنك كذلك:", "Because that is who you are:"], ["سبب آخر:", "One more reason:"]
  ],
  supportFrames: [
    ["لو كان اليوم صعبًا، تذكّر:", "If the day is hard, remember:"],
    ["خذ نفسًا واقرأ:", "Take a breath and read:"],
    ["أنت لست وحدك في هذا:", "You are not alone in this:"],
    ["كلمة صغيرة لدعمك:", "A small word to hold on to:"]
  ],
  wishFrames: [
    ["أتمنى لك:", "I wish you:"], ["دعائي اليوم:", "My wish today:"],
    ["أمنية صغيرة:", "A small wish:"], ["على راحتك:", "At your own pace:"]
  ],
  giftFrames: [
    ["صندوق صغير فيه:", "A small box holding:"], ["هدية بلا غلاف:", "A gift without wrapping:"],
    ["افتح بهدوء:", "Open it slowly:"], ["بداخل الصندوق:", "Inside the box:"]
  ],
  doorFrames: [
    ["خلف الباب رسالة:", "Behind the door is a message:"], ["الباب انفتح على:", "The door opened on:"],
    ["لأنك وصلت إلى هنا:", "Because you made it here:"], ["رسالة الباب:", "The message of the door:"]
  ],
  whisperFrames: [
    ["همسة:", "A whisper:"], ["قالت النجوم:", "The stars said:"],
    ["بصوت منخفض:", "In a quiet voice:"], ["سرّ صغير:", "A little secret:"]
  ],
  huntFrames: [
    ["ابحث قرب «{t}».", "Look near “{tEn}”."], ["تخيلها مخبأة بين «{t}».", "Picture it hidden among “{tEn}”."],
    ["ستجدها حيث تبدأ «{t}».", "You will find it where “{tEn}” begins."], ["تلميح: فكّر في «{t}».", "Hint: think of “{tEn}”."]
  ],
  museumFrames: [
    ["قطعة من «{t}»:", "A piece of “{tEn}”:"], ["في القاعة الأولى:", "In the first hall:"],
    ["جناح صغير مخصص لـ«{t}»:", "A small wing dedicated to “{tEn}”:"]
  ],
  futureFrames: [
    ["إذا قرأتِ هذه الرسالة لاحقًا، تذكّري:", "If you read this later, remember:"],
    ["رسالة من الحاضر إلى الغد:", "A letter from today to tomorrow:"],
    ["احتفظ بها لهناك:", "Keep this for over there:"]
  ],
  neverFrames: [
    ["شيء لم يُقَل بعد:", "Something not said yet:"], ["لم أجد الوقت لأقول:", "I never found the time to say:"],
    ["أعتذر أنني تأخرت في قول:", "Sorry I was late in saying:"], ["بصدق:", "Honestly:"]
  ],
  pickQuestions: [
    ["اختر ما يريح قلبك اليوم:", "Choose what comforts your heart today:"],
    ["أيهما أقرب لك اليوم؟", "Which feels closer today?"],
    ["اختر رسالة واحدة لليوم:", "Pick one message for today:"],
    ["أيهما تحتاجه أكثر الآن؟", "Which do you need more right now?"]
  ],
  apologyPrompts: [
    ["اكتب اعتذارًا صادقًا دون مبررات طويلة.", "Write an honest apology without long excuses."],
    ["اذكر شيئًا واحدًا تقدّره حقًا.", "Name one thing you truly appreciate."],
    ["اكتب ما كنت تتمنى قوله منذ زمن.", "Write what you have long wished to say."],
    ["اعترف بشيء صغير وتعهد بخطوة.", "Admit one small thing and promise one step."]
  ],
  activityWeekly: [["هذا الأسبوع:", "This week:"], ["مهمة الأسبوع:", "This week's mission:"], ["خطوة الأسبوع:", "The week's step:"]],
  activityMonthly: [["هذا الشهر:", "This month:"], ["هدف الشهر:", "The month's goal:"], ["مهمة الشهر:", "This month's mission:"]],
  activityDaily: [["اليوم:", "Today:"], ["خطوة اليوم:", "Today's step:"], ["مهمة اليوم:", "Today's mission:"]],
  story: {
    titles: [["حكاية صغيرة", "A Small Tale"], ["ضوء في التفاصيل", "Light in the Details"], ["الطريق الأخف", "The Lighter Road"],
      ["شيء يشبه الأمل", "Something Like Hope"], ["الهدية الأخيرة", "The Last Gift"], ["في المكان الصحيح", "In the Right Place"],
      ["صوت الخطوة الأولى", "The Sound of the First Step"], ["بين صفحتين", "Between Two Pages"]],
    open: [
      ["في صباح هادئ لا يعرفه إلا القليل، بدأت الحكاية من شيء صغير اسمه «{t}».", "On a quiet morning few know, the story began with one small thing: “{tEn}”."],
      ["لم يكن هناك حدث عظيم؛ فقط لحظة عادية انتبه فيها القلب إلى «{t}».", "Nothing grand happened; just an ordinary moment when the heart noticed “{tEn}”."],
      ["كان الطريق قصيرًا، لكنه كان كافيًا ليكتشف البطل «{t}».", "The road was short, yet long enough for the hero to discover “{tEn}”."],
      ["في دفتر قديم، وُجدت صفحة واحدة تتحدث عن «{t}».", "In an old notebook, one page spoke about “{tEn}”."]
    ],
    mid: [
      ["ثم جاء يوم لم تكن فيه خطة، فظهر «{t}» في أبسط صورة.", "Then came a day with no plan, and “{tEn}” showed up in its simplest form."],
      ["كل شيء بدا عاديًا حتى التفت البطل مرة أخرى إلى «{t}».", "Everything looked ordinary until the hero looked again at “{tEn}”."],
      ["بين سؤال وآخر، اتضح أن «{t}» ليس تفصيلًا صغيرًا كما ظنّ.", "Between one question and the next, it became clear that “{tEn}” was no small detail."]
    ],
    turn: [
      ["عندها تغيّر شيء بسيط: صار الانتباه لـ«{t}» عادةً صغيرة.", "Then one small thing changed: paying attention to “{tEn}” became a small habit."],
      ["لم يحتج البطل لمعجزة؛ فقط خطوة صادقة نحو «{t}».", "The hero needed no miracle; only one honest step toward “{tEn}”."],
      ["ومع الوقت، صار «{t}» بابًا لا تفصيلًا عابرًا.", "With time, “{tEn}” became a doorway, not a passing detail."]
    ],
    end: [
      ["ومن يومها، بقي الدرس هادئًا وبسيطًا: الأشياء الصغيرة تكفي.", "From that day the lesson stayed quiet and simple: small things are enough."],
      ["أُغلقت الحكاية بهدوء، وبقيت «{t}» في القلب.", "The tale closed quietly, and “{tEn}” stayed in the heart."],
      ["لم تنتهِ الحكاية؛ فقط صارت جزءًا من يوم عادي جميل.", "The story did not end; it simply became part of a lovely ordinary day."]
    ]
  },
  cinematicScene: [
    ["المشهد يفتح على «{t}» في ضوء هادئ.", "The scene opens on “{tEn}” in soft light."],
    ["كاميرا بطيئة تمرّ من فوق «{t}».", "A slow camera drifts over “{tEn}”."],
    ["لقطة قريبة: «{t}» في تفصيلها الأصدق.", "Close-up: “{tEn}” in its truest detail."],
    ["ستارة تُفتح على مساحة مضاءة اسمُها «{t}».", "A curtain opens on a lit space named “{tEn}”."]
  ],
  cinematicInteract: [
    ["ماذا تفعل عند هذه اللقطة؟", "What do you do at this frame?"],
    ["أمامك طرق قصيرة — اختر:", "Short paths lie ahead — choose:"],
    ["الضوء ينتظر قرارك:", "The light waits for your call:"]
  ],
  cinematicCard: [["بطاقة تحمل:", "A card that carries:"], ["اكتبها على ورقة صغيرة:", "Write it on a small paper:"], ["احتفظ بها في جيبك:", "Keep it in your pocket:"]],
  cinematicMono: [["بصوت منخفض:", "In a quiet voice:"], ["مناجاة قصيرة:", "A short monologue:"], ["كأن أحدهم يهمس:", "As if someone whispers:"]]
};

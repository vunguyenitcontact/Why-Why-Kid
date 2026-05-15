import type { Question } from "@/types/question";

export const humanBodyQuestions: Question[] = [
  {
    id: "q-human-body-001",
    topicSlug: "human-body",
    question: { vi: "Tại sao chúng ta phải ngủ?", en: "Why do we need to sleep?" },
    explanation: {
      vi: "Khi bạn ngủ, cơ thể làm rất nhiều việc quan trọng! Não bộ sắp xếp lại những gì bạn đã học trong ngày, cơ bắp được sửa chữa và phát triển, và cơ thể tạo ra năng lượng mới. Giấc ngủ giống như sạc pin cho cơ thể vậy!",
      en: "When you sleep, your body does lots of important work! Your brain organizes everything you learned during the day, your muscles get repaired and grow, and your body makes new energy. Sleep is like charging a battery for your body!",
    },
    story: {
      vi: "Hãy tưởng tượng điện thoại hết pin. Nếu không sạc, điện thoại sẽ tắt. Cơ thể bạn cũng vậy — giấc ngủ chính là cách cơ thể 'sạc pin' để sáng hôm sau bạn có đủ năng lượng chạy nhảy và học hỏi!",
      en: "Imagine a phone with no battery left. Without charging, it shuts down. Your body works the same way — sleep is how your body 'recharges' so the next morning you have enough energy to run, play, and learn!",
    },
    funFact: {
      vi: "Trẻ em cần ngủ khoảng 10–12 giờ mỗi đêm, nhiều hơn người lớn gần gấp đôi! Vì cơ thể các bạn đang lớn rất nhanh!",
      en: "Kids need about 10–12 hours of sleep each night, almost twice as much as adults! That's because your body is growing really fast!",
    },
    vocabulary: [
      { id: "vocab-brain", word: { vi: "não bộ", en: "brain" }, definition: { vi: "Bộ phận trong đầu điều khiển mọi hoạt động của cơ thể.", en: "The part inside your head that controls everything your body does." }, example: { vi: "Não bộ giúp bạn suy nghĩ và nhớ mọi thứ.", en: "Your brain helps you think and remember things." } },
      { id: "vocab-energy", word: { vi: "năng lượng", en: "energy" }, definition: { vi: "Sức mạnh giúp bạn hoạt động và làm mọi việc.", en: "The power that helps you move and do things." }, example: { vi: "Ăn sáng giúp bạn có năng lượng cho cả ngày.", en: "Eating breakfast gives you energy for the whole day." } },
      { id: "vocab-muscle", word: { vi: "cơ bắp", en: "muscle" }, definition: { vi: "Phần mềm trong cơ thể giúp bạn cử động.", en: "Soft parts in your body that help you move." }, example: { vi: "Cơ bắp giúp bạn chạy và nhảy.", en: "Muscles help you run and jump." } },
    ],
    illustration: { src: "/images/placeholders/placeholder-human-body.svg", alt: { vi: "Trẻ em đang ngủ ngon", en: "Child sleeping peacefully" }, width: 600, height: 400 },
    ageRange: { min: 4, max: 10 },
    difficulty: "easy",
    tags: ["sleep", "ngủ", "brain", "energy"],
    relatedQuestionIds: ["q-human-body-002", "q-human-body-003"],
    status: "published",
    order: 1,
  },
  {
    id: "q-human-body-002",
    topicSlug: "human-body",
    question: { vi: "Tại sao tim đập liên tục?", en: "Why does the heart keep beating?" },
    explanation: {
      vi: "Tim là một cơ rất khỏe, hoạt động không ngừng nghỉ. Mỗi lần tim đập, nó bơm máu đi khắp cơ thể. Máu mang theo oxy và chất dinh dưỡng đến mọi bộ phận, giống như xe tải giao hàng vậy!",
      en: "Your heart is a very strong muscle that never stops working. Every time it beats, it pumps blood all around your body. Blood carries oxygen and nutrients to every part, just like delivery trucks bringing supplies!",
    },
    story: {
      vi: "Đặt tay lên ngực trái và cảm nhận. Bùm bùm, bùm bùm — đó là trái tim bạn đang làm việc! Nó đập khoảng 100.000 lần mỗi ngày để giao 'hàng hóa' (oxy) đến khắp cơ thể.",
      en: "Put your hand on the left side of your chest and feel it. Thump thump, thump thump — that's your heart working! It beats about 100,000 times every day to deliver 'packages' (oxygen) all around your body.",
    },
    funFact: {
      vi: "Trong cả cuộc đời, trái tim bạn sẽ đập khoảng 2,5 tỷ lần! Và nó không bao giờ nghỉ phép!",
      en: "In your whole lifetime, your heart will beat about 2.5 billion times! And it never takes a vacation!",
    },
    vocabulary: [
      { id: "vocab-heart", word: { vi: "trái tim", en: "heart" }, definition: { vi: "Cơ quan bơm máu đi khắp cơ thể.", en: "The organ that pumps blood through your body." }, example: { vi: "Trái tim đập nhanh hơn khi bạn chạy.", en: "Your heart beats faster when you run." } },
      { id: "vocab-blood", word: { vi: "máu", en: "blood" }, definition: { vi: "Chất lỏng đỏ chảy trong cơ thể.", en: "The red liquid that flows through your body." }, example: { vi: "Máu mang oxy đến mọi nơi trong cơ thể.", en: "Blood carries oxygen everywhere in your body." } },
      { id: "vocab-oxygen", word: { vi: "oxy", en: "oxygen" }, definition: { vi: "Chất khí trong không khí mà chúng ta cần để thở.", en: "A gas in the air that we need to breathe." }, example: { vi: "Cây xanh tạo ra oxy cho chúng ta thở.", en: "Trees make oxygen for us to breathe." } },
    ],
    experiment: {
      title: { vi: "Thí nghiệm: Đếm nhịp tim!", en: "Experiment: Count your heartbeat!" },
      materials: [{ vi: "Đồng hồ hoặc điện thoại có bấm giờ", en: "A clock or phone with a timer" }],
      steps: [
        { vi: "Ngồi yên 1 phút để tim bình thường.", en: "Sit still for 1 minute so your heart calms down." },
        { vi: "Đặt hai ngón tay lên cổ tay, cảm nhận nhịp đập.", en: "Put two fingers on your wrist and feel the beating." },
        { vi: "Đếm số nhịp đập trong 15 giây, rồi nhân 4.", en: "Count the beats in 15 seconds, then multiply by 4." },
        { vi: "Bây giờ nhảy tại chỗ 30 giây rồi đếm lại. Nhịp tim có nhanh hơn không?", en: "Now jump in place for 30 seconds and count again. Is your heart faster?" },
      ],
      safetyNote: { vi: "Thí nghiệm này rất an toàn! Nhờ bố mẹ giúp bạn bấm giờ nhé.", en: "This experiment is very safe! Ask a grown-up to help you time it." },
      whatHappens: { vi: "Khi bạn vận động, cơ thể cần nhiều oxy hơn, nên tim phải đập nhanh hơn để bơm máu!", en: "When you exercise, your body needs more oxygen, so your heart beats faster to pump more blood!" },
      estimatedMinutes: 5,
      requiresSupervision: true,
    },
    illustration: { src: "/images/placeholders/placeholder-human-body.svg", alt: { vi: "Trái tim đang đập", en: "Heart beating" }, width: 600, height: 400 },
    ageRange: { min: 5, max: 10 },
    difficulty: "medium",
    tags: ["heart", "tim", "blood", "oxygen"],
    relatedQuestionIds: ["q-human-body-001", "q-human-body-003"],
    status: "published",
    order: 2,
  },
  {
    id: "q-human-body-003",
    topicSlug: "human-body",
    question: { vi: "Tại sao chúng ta bị nấc cụt?", en: "Why do we get hiccups?" },
    explanation: {
      vi: "Nấc cụt xảy ra khi cơ hoành — một cơ lớn dưới phổi — bị co thắt bất ngờ. Khi cơ hoành co lại, không khí bị hút vào nhanh và dây thanh quản đóng lại, tạo ra tiếng 'hic'! Thường nấc cụt sẽ tự hết sau vài phút.",
      en: "Hiccups happen when the diaphragm — a big muscle under your lungs — suddenly squeezes. When it squeezes, air rushes in fast and your vocal cords snap shut, making the 'hic' sound! Usually hiccups go away on their own after a few minutes.",
    },
    story: {
      vi: "Bạn đang ăn cơm thì bỗng 'hic!' — một tiếng nấc bật ra. Rồi 'hic!' lại thêm tiếng nữa. Đó là cơ hoành của bạn đang chơi trò nghịch ngợm — nó co lại bất ngờ và bạn không kiểm soát được!",
      en: "You're eating lunch when suddenly 'hic!' — a hiccup pops out. Then 'hic!' another one. That's your diaphragm playing a little prank — it squeezes suddenly and you can't control it!",
    },
    funFact: {
      vi: "Kỷ lục nấc cụt lâu nhất thế giới là 68 năm! Một người đàn ông đã nấc cụt liên tục từ năm 1922 đến năm 1990!",
      en: "The world record for the longest hiccups is 68 years! A man hiccupped non-stop from 1922 to 1990!",
    },
    vocabulary: [
      { id: "vocab-hiccup", word: { vi: "nấc cụt", en: "hiccup" }, definition: { vi: "Tiếng 'hic' bất ngờ khi cơ hoành co lại.", en: "A sudden 'hic' sound when your diaphragm squeezes." }, example: { vi: "Em bé bị nấc cụt sau khi uống sữa.", en: "The baby got hiccups after drinking milk." } },
      { id: "vocab-diaphragm", word: { vi: "cơ hoành", en: "diaphragm" }, definition: { vi: "Cơ lớn nằm dưới phổi giúp bạn thở.", en: "A big muscle under your lungs that helps you breathe." }, example: { vi: "Cơ hoành di chuyển lên xuống khi bạn thở.", en: "Your diaphragm moves up and down when you breathe." } },
      { id: "vocab-lungs", word: { vi: "phổi", en: "lungs" }, definition: { vi: "Hai bộ phận trong ngực giúp bạn hít thở.", en: "Two parts in your chest that help you breathe." }, example: { vi: "Khi hít vào, phổi chứa đầy không khí.", en: "When you breathe in, your lungs fill with air." } },
    ],
    illustration: { src: "/images/placeholders/placeholder-human-body.svg", alt: { vi: "Người bị nấc cụt", en: "Person hiccupping" }, width: 600, height: 400 },
    ageRange: { min: 4, max: 10 },
    difficulty: "easy",
    tags: ["hiccup", "nấc cụt", "diaphragm", "breathing"],
    relatedQuestionIds: ["q-human-body-001", "q-human-body-002"],
    status: "published",
    order: 3,
  },
];

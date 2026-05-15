import type { Question } from "@/types/question";

export const spaceQuestions: Question[] = [
  {
    id: "q-space-001",
    topicSlug: "space",
    question: { vi: "Tại sao bầu trời có màu xanh?", en: "Why is the sky blue?" },
    explanation: {
      vi: "Ánh sáng mặt trời trông có vẻ trắng, nhưng thật ra nó có rất nhiều màu! Khi ánh sáng đi qua bầu khí quyển, màu xanh bị tán xạ khắp nơi vì sóng ánh sáng xanh ngắn và hay va chạm. Đó là lý do bầu trời xanh!",
      en: "Sunlight looks white, but it actually has many colors! When light travels through the atmosphere, blue gets scattered everywhere because blue light waves are short and bump into things a lot. That's why the sky looks blue!",
    },
    story: {
      vi: "Hãy tưởng tượng bạn tung một nắm bóng nhiều màu vào một căn phòng đầy cột trụ. Những quả bóng nhỏ (màu xanh) sẽ va chạm nhiều hơn và bay khắp nơi, còn quả bóng lớn (màu đỏ) bay thẳng qua. Ánh sáng xanh cũng giống vậy!",
      en: "Imagine throwing a bunch of colorful balls into a room full of pillars. The small balls (blue) bounce around everywhere, while the big balls (red) fly straight through. Blue light works the same way!",
    },
    funFact: {
      vi: "Trên sao Hỏa, bầu trời lại có màu đỏ cam vì bụi trong khí quyển khác với Trái Đất!",
      en: "On Mars, the sky is red-orange because the dust in its atmosphere is different from Earth's!",
    },
    vocabulary: [
      { id: "vocab-atmosphere", word: { vi: "khí quyển", en: "atmosphere" }, definition: { vi: "Lớp không khí bao quanh Trái Đất.", en: "The layer of air surrounding Earth." }, example: { vi: "Khí quyển bảo vệ chúng ta khỏi tia nắng mạnh.", en: "The atmosphere protects us from strong sunlight." } },
      { id: "vocab-scatter", word: { vi: "tán xạ", en: "scatter" }, definition: { vi: "Lan ra nhiều hướng khác nhau.", en: "To spread out in many directions." }, example: { vi: "Ánh sáng xanh bị tán xạ khắp bầu trời.", en: "Blue light scatters across the sky." } },
      { id: "vocab-sunlight", word: { vi: "ánh sáng mặt trời", en: "sunlight" }, definition: { vi: "Ánh sáng đến từ Mặt Trời.", en: "Light that comes from the Sun." }, example: { vi: "Ánh sáng mặt trời giúp cây xanh lớn lên.", en: "Sunlight helps plants grow." } },
    ],
    quiz: {
      id: "quiz-space-001",
      question: { vi: "Tại sao bầu trời có màu xanh?", en: "Why is the sky blue?" },
      options: [
        { text: { vi: "Vì nước biển phản chiếu lên", en: "Because ocean water reflects up" }, isCorrect: false },
        { text: { vi: "Vì ánh sáng xanh bị tán xạ khắp nơi", en: "Because blue light scatters everywhere" }, isCorrect: true },
        { text: { vi: "Vì Mặt Trời màu xanh", en: "Because the Sun is blue" }, isCorrect: false },
      ],
      explanation: { vi: "Ánh sáng xanh bị tán xạ nhiều nhất vì sóng ngắn và hay va chạm!", en: "Blue light scatters the most because its waves are short and bump into things a lot!" },
    },
    illustration: { src: "/images/placeholders/placeholder-space.svg", alt: { vi: "Bầu trời xanh với tia sáng", en: "Blue sky with light rays" }, width: 600, height: 400 },
    ageRange: { min: 5, max: 10 },
    difficulty: "medium",
    tags: ["sky", "bầu trời", "light", "color"],
    relatedQuestionIds: ["q-space-002", "q-weather-001"],
    status: "published",
    order: 1,
  },
  {
    id: "q-space-002",
    topicSlug: "space",
    question: { vi: "Tại sao Mặt Trăng thay đổi hình dạng?", en: "Why does the Moon change shape?" },
    explanation: {
      vi: "Mặt Trăng không thật sự thay đổi hình dạng! Nó luôn tròn. Nhưng khi Mặt Trăng di chuyển quanh Trái Đất, chúng ta chỉ nhìn thấy phần được Mặt Trời chiếu sáng. Đó là lý do có lúc ta thấy trăng tròn, có lúc thấy trăng lưỡi liềm!",
      en: "The Moon doesn't really change shape! It's always round. But as the Moon moves around Earth, we only see the part lit up by the Sun. That's why sometimes we see a full moon, and sometimes just a crescent!",
    },
    story: {
      vi: "Lấy một quả bóng và đèn pin. Chiếu đèn vào quả bóng, rồi đi vòng quanh. Bạn sẽ thấy phần sáng của quả bóng thay đổi — giống hệt Mặt Trăng!",
      en: "Take a ball and a flashlight. Shine the light on the ball, then walk around it. You'll see the bright part of the ball change — just like the Moon!",
    },
    funFact: {
      vi: "Mặt Trăng mất khoảng 29 ngày để đi hết một vòng quanh Trái Đất. Đó là lý do chúng ta có khoảng một tháng giữa hai lần trăng tròn!",
      en: "The Moon takes about 29 days to go around Earth once. That's why there's about one month between full moons!",
    },
    vocabulary: [
      { id: "vocab-crescent", word: { vi: "trăng lưỡi liềm", en: "crescent moon" }, definition: { vi: "Mặt Trăng khi chỉ thấy phần nhỏ hình cong.", en: "The Moon when only a small curved part is visible." }, example: { vi: "Tối nay có trăng lưỡi liềm rất đẹp.", en: "There's a beautiful crescent moon tonight." } },
      { id: "vocab-orbit", word: { vi: "quỹ đạo", en: "orbit" }, definition: { vi: "Đường đi vòng quanh một vật thể trong vũ trụ.", en: "The path something takes around another object in space." }, example: { vi: "Mặt Trăng di chuyển theo quỹ đạo quanh Trái Đất.", en: "The Moon travels in an orbit around Earth." } },
    ],
    illustration: { src: "/images/placeholders/placeholder-space.svg", alt: { vi: "Các hình dạng Mặt Trăng", en: "Moon phases" }, width: 600, height: 400 },
    ageRange: { min: 5, max: 10 },
    difficulty: "medium",
    tags: ["moon", "mặt trăng", "phases", "orbit"],
    relatedQuestionIds: ["q-space-001", "q-space-003"],
    status: "published",
    order: 2,
  },
  {
    id: "q-space-003",
    topicSlug: "space",
    question: { vi: "Tại sao có ngày và đêm?", en: "Why do we have day and night?" },
    explanation: {
      vi: "Trái Đất quay tròn như một con quay! Phần quay về phía Mặt Trời thì có ngày, phần quay đi thì có đêm. Trái Đất mất 24 giờ để quay hết một vòng — đó là lý do một ngày có 24 giờ!",
      en: "Earth spins like a top! The side facing the Sun has daytime, and the side facing away has nighttime. Earth takes 24 hours to spin once — that's why a day is 24 hours long!",
    },
    story: {
      vi: "Hãy cầm một quả cam và đèn pin. Chiếu đèn vào quả cam rồi xoay nó. Bạn thấy không? Một bên sáng (ngày), một bên tối (đêm). Trái Đất quay giống như vậy!",
      en: "Hold an orange and a flashlight. Shine the light on the orange and spin it. See? One side is bright (day), one side is dark (night). Earth spins just like that!",
    },
    funFact: {
      vi: "Trên sao Mộc, một ngày chỉ có 10 giờ vì sao Mộc quay rất nhanh — dù nó là hành tinh lớn nhất!",
      en: "On Jupiter, a day is only 10 hours long because Jupiter spins very fast — even though it's the biggest planet!",
    },
    vocabulary: [
      { id: "vocab-spin", word: { vi: "quay", en: "spin" }, definition: { vi: "Xoay tròn quanh một trục.", en: "To turn around in a circle." }, example: { vi: "Trái Đất quay quanh trục mỗi 24 giờ.", en: "Earth spins around its axis every 24 hours." } },
      { id: "vocab-rotate", word: { vi: "tự quay", en: "rotate" }, definition: { vi: "Quay quanh chính mình.", en: "To turn around yourself." }, example: { vi: "Trái Đất tự quay mỗi ngày.", en: "Earth rotates once each day." } },
    ],
    quiz: {
      id: "quiz-space-003",
      question: { vi: "Trái Đất mất bao lâu để quay một vòng?", en: "How long does Earth take to spin once?" },
      options: [
        { text: { vi: "12 giờ", en: "12 hours" }, isCorrect: false },
        { text: { vi: "24 giờ", en: "24 hours" }, isCorrect: true },
        { text: { vi: "7 ngày", en: "7 days" }, isCorrect: false },
      ],
      explanation: { vi: "Trái Đất mất 24 giờ để quay hết một vòng — đó là lý do một ngày có 24 giờ!", en: "Earth takes 24 hours to spin once — that's why a day is 24 hours long!" },
    },
    illustration: { src: "/images/placeholders/placeholder-space.svg", alt: { vi: "Ngày và đêm trên Trái Đất", en: "Day and night on Earth" }, width: 600, height: 400 },
    ageRange: { min: 4, max: 10 },
    difficulty: "easy",
    tags: ["earth", "trái đất", "day", "night", "rotation"],
    relatedQuestionIds: ["q-space-002", "q-space-004"],
    status: "published",
    order: 3,
  },
  {
    id: "q-space-004",
    topicSlug: "space",
    question: { vi: "Tại sao ngôi sao lấp lánh?", en: "Why do stars twinkle?" },
    explanation: {
      vi: "Ngôi sao không thực sự lấp lánh! Ánh sáng từ ngôi sao phải đi qua bầu khí quyển của Trái Đất. Không khí di chuyển và làm ánh sáng bị uốn cong qua lại, khiến ta thấy ngôi sao nhấp nháy!",
      en: "Stars don't actually twinkle! Light from stars has to travel through Earth's atmosphere. The moving air bends the light back and forth, making stars look like they're flickering!",
    },
    story: {
      vi: "Bạn đã thử nhìn qua ly nước chưa? Mọi thứ phía sau trông lung linh và méo mó. Ánh sáng sao đi qua khí quyển cũng giống vậy — không khí làm ánh sáng uốn éo!",
      en: "Have you looked through a glass of water? Everything behind it looks wavy and wobbly. Starlight going through the atmosphere works the same way — the air makes the light wiggle!",
    },
    funFact: {
      vi: "Nếu bạn ở ngoài vũ trụ, ngôi sao sẽ không lấp lánh vì không có khí quyển!",
      en: "If you were in outer space, stars wouldn't twinkle because there's no atmosphere!",
    },
    vocabulary: [
      { id: "vocab-twinkle", word: { vi: "lấp lánh", en: "twinkle" }, definition: { vi: "Sáng nhấp nháy liên tục.", en: "To shine with a light that flickers on and off." }, example: { vi: "Ngôi sao lấp lánh trên bầu trời đêm.", en: "Stars twinkle in the night sky." } },
      { id: "vocab-bend", word: { vi: "uốn cong", en: "bend" }, definition: { vi: "Làm cong, không thẳng nữa.", en: "To make something curved instead of straight." }, example: { vi: "Không khí uốn cong ánh sáng từ ngôi sao.", en: "Air bends the light from stars." } },
    ],
    illustration: { src: "/images/placeholders/placeholder-space.svg", alt: { vi: "Ngôi sao lấp lánh", en: "Twinkling stars" }, width: 600, height: 400 },
    ageRange: { min: 4, max: 10 },
    difficulty: "easy",
    tags: ["stars", "ngôi sao", "light", "atmosphere"],
    relatedQuestionIds: ["q-space-001", "q-space-005"],
    status: "published",
    order: 4,
  },
  {
    id: "q-space-005",
    topicSlug: "space",
    question: { vi: "Mặt Trời to cỡ nào?", en: "How big is the Sun?" },
    explanation: {
      vi: "Mặt Trời cực kỳ to! Nó lớn đến mức có thể chứa hơn 1 triệu Trái Đất bên trong! Mặt Trời trông nhỏ trên bầu trời vì nó ở rất xa — khoảng 150 triệu km!",
      en: "The Sun is incredibly huge! It's so big that more than 1 million Earths could fit inside it! The Sun looks small in the sky because it's very far away — about 150 million km!",
    },
    story: {
      vi: "Đặt một quả bóng rổ giữa sân. Nếu Mặt Trời to bằng quả bóng rổ, thì Trái Đất sẽ nhỏ bằng hạt tiêu! Bạn có tưởng tượng được không?",
      en: "Put a basketball in the middle of a field. If the Sun were the size of that basketball, Earth would be as small as a peppercorn! Can you imagine that?",
    },
    funFact: {
      vi: "Ánh sáng từ Mặt Trời mất hơn 8 phút để đến Trái Đất. Vậy khi bạn nhìn Mặt Trời, bạn đang nhìn thấy nó 8 phút trước!",
      en: "Light from the Sun takes over 8 minutes to reach Earth. So when you look at the Sun, you're seeing it as it was 8 minutes ago!",
    },
    vocabulary: [
      { id: "vocab-million", word: { vi: "triệu", en: "million" }, definition: { vi: "Số một nghìn lần một nghìn (1.000.000).", en: "A thousand times a thousand (1,000,000)." }, example: { vi: "Hơn 1 triệu Trái Đất có thể nằm trong Mặt Trời.", en: "Over 1 million Earths could fit inside the Sun." } },
      { id: "vocab-distance", word: { vi: "khoảng cách", en: "distance" }, definition: { vi: "Bao xa giữa hai nơi.", en: "How far apart two places are." }, example: { vi: "Khoảng cách từ Trái Đất đến Mặt Trời rất lớn.", en: "The distance from Earth to the Sun is very big." } },
    ],
    illustration: { src: "/images/placeholders/placeholder-space.svg", alt: { vi: "So sánh Mặt Trời và Trái Đất", en: "Sun and Earth size comparison" }, width: 600, height: 400 },
    ageRange: { min: 5, max: 10 },
    difficulty: "medium",
    tags: ["sun", "mặt trời", "size", "distance"],
    relatedQuestionIds: ["q-space-003", "q-space-004"],
    status: "published",
    order: 5,
  },
];

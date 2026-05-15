import type { Question } from "@/types/question";

export const weatherQuestions: Question[] = [
  {
    id: "q-weather-001",
    topicSlug: "weather",
    question: { vi: "Tại sao trời mưa?", en: "Why does it rain?" },
    explanation: {
      vi: "Mặt Trời làm nóng nước ở sông, hồ và biển. Nước bốc hơi lên trời và biến thành những đám mây. Khi mây chứa quá nhiều nước, nước rơi xuống thành mưa! Đây gọi là vòng tuần hoàn nước — nước cứ đi lên rồi lại đi xuống mãi!",
      en: "The Sun heats up water in rivers, lakes, and oceans. Water evaporates up into the sky and turns into clouds. When clouds get too full of water, it falls back down as rain! This is called the water cycle — water keeps going up and coming back down!",
    },
    story: {
      vi: "Hãy tưởng tượng đám mây là một miếng bọt biển khổng lồ trên trời. Nước bay lên và thấm vào bọt biển. Khi bọt biển đầy ắp, nước bắt đầu nhỏ giọt xuống — đó chính là mưa!",
      en: "Imagine a cloud is a giant sponge in the sky. Water floats up and soaks into the sponge. When the sponge is completely full, water starts dripping down — that's rain!",
    },
    funFact: {
      vi: "Một giọt nước mưa rơi xuống từ độ cao khoảng 2 km và mất khoảng 2 phút để chạm đất!",
      en: "A raindrop falls from about 2 km high and takes about 2 minutes to reach the ground!",
    },
    vocabulary: [
      { id: "vocab-evaporate", word: { vi: "bốc hơi", en: "evaporate" }, definition: { vi: "Khi nước biến thành hơi nước và bay lên.", en: "When water turns into water vapor and floats up." }, example: { vi: "Nước trong vũng bốc hơi dưới ánh nắng.", en: "Water in puddles evaporates in the sunlight." } },
      { id: "vocab-cloud", word: { vi: "đám mây", en: "cloud" }, definition: { vi: "Khối hơi nước trắng bay trên bầu trời.", en: "A white mass of water vapor floating in the sky." }, example: { vi: "Đám mây đen nghĩa là sắp mưa.", en: "Dark clouds mean it's going to rain." } },
      { id: "vocab-water-cycle", word: { vi: "vòng tuần hoàn nước", en: "water cycle" }, definition: { vi: "Quá trình nước di chuyển từ đất lên trời rồi lại xuống.", en: "The process of water moving from the ground to the sky and back." }, example: { vi: "Vòng tuần hoàn nước giúp Trái Đất luôn có nước sạch.", en: "The water cycle helps Earth always have fresh water." } },
    ],
    illustration: { src: "/images/placeholders/placeholder-weather.svg", alt: { vi: "Mưa rơi từ đám mây", en: "Rain falling from clouds" }, width: 600, height: 400 },
    ageRange: { min: 4, max: 10 },
    difficulty: "easy",
    tags: ["rain", "mưa", "water cycle", "clouds"],
    relatedQuestionIds: ["q-weather-002", "q-weather-003"],
    status: "published",
    order: 1,
  },
  {
    id: "q-weather-002",
    topicSlug: "weather",
    question: { vi: "Cầu vồng từ đâu đến?", en: "Where do rainbows come from?" },
    explanation: {
      vi: "Cầu vồng xuất hiện khi ánh sáng mặt trời đi qua những giọt mưa trong không khí. Giọt mưa tách ánh sáng trắng ra thành 7 màu: đỏ, cam, vàng, xanh lá, xanh dương, chàm, tím. Mỗi giọt mưa là một lăng kính nhỏ xíu!",
      en: "Rainbows appear when sunlight passes through raindrops in the air. The raindrops split white light into 7 colors: red, orange, yellow, green, blue, indigo, and violet. Each raindrop is a tiny prism!",
    },
    story: {
      vi: "Sau cơn mưa, Mặt Trời chiếu vào hàng triệu giọt nước nhỏ xíu còn lơ lửng trong không khí. Mỗi giọt nước hoạt động như một viên pha lê ma thuật, biến ánh sáng trắng thành bảy sắc cầu vồng rực rỡ!",
      en: "After a rain shower, the Sun shines into millions of tiny water drops still floating in the air. Each drop works like a magical crystal, turning white light into seven beautiful rainbow colors!",
    },
    funFact: {
      vi: "Nếu nhìn từ máy bay, bạn có thể thấy cầu vồng hình tròn hoàn chỉnh! Trên mặt đất, chúng ta chỉ thấy nửa vòng cung.",
      en: "If you look from an airplane, you can see a complete circle rainbow! On the ground, we only see a half arc.",
    },
    vocabulary: [
      { id: "vocab-rainbow", word: { vi: "cầu vồng", en: "rainbow" }, definition: { vi: "Dải bảy màu hình cung xuất hiện trên trời sau mưa.", en: "An arc of seven colors that appears in the sky after rain." }, example: { vi: "Sau cơn mưa, một cầu vồng đẹp hiện ra.", en: "After the rain, a beautiful rainbow appeared." } },
      { id: "vocab-prism", word: { vi: "lăng kính", en: "prism" }, definition: { vi: "Vật trong suốt có thể tách ánh sáng trắng thành nhiều màu.", en: "A clear object that can split white light into many colors." }, example: { vi: "Giọt mưa hoạt động như lăng kính nhỏ.", en: "Raindrops work like tiny prisms." } },
    ],
    illustration: { src: "/images/placeholders/placeholder-weather.svg", alt: { vi: "Cầu vồng trên bầu trời", en: "Rainbow in the sky" }, width: 600, height: 400 },
    ageRange: { min: 4, max: 10 },
    difficulty: "easy",
    tags: ["rainbow", "cầu vồng", "light", "colors"],
    relatedQuestionIds: ["q-weather-001", "q-weather-003"],
    status: "published",
    order: 2,
  },
  {
    id: "q-weather-003",
    topicSlug: "weather",
    question: { vi: "Tại sao có sấm sét?", en: "Why is there thunder and lightning?" },
    explanation: {
      vi: "Bên trong những đám mây giông lớn, các hạt nước đá va chạm nhau và tạo ra điện. Khi lượng điện quá lớn, nó phóng ra thành tia chớp sáng rực! Tia chớp làm nóng không khí xung quanh rất nhanh, tạo ra tiếng nổ lớn — đó là tiếng sấm!",
      en: "Inside big storm clouds, tiny ice particles bump into each other and create electricity. When there's too much electricity, it shoots out as a bright flash of lightning! Lightning heats the air around it super fast, making a big booming sound — that's thunder!",
    },
    story: {
      vi: "Bên trong đám mây, hàng triệu hạt băng nhỏ xíu chơi trò đụng nhau. Mỗi lần đụng, chúng tạo ra một tí điện. Khi có quá nhiều điện, nó phóng xuống đất thành tia chớp lấp loáng. Rồi BÙM — tiếng sấm vang lên vì không khí bị nóng quá nhanh!",
      en: "Inside a cloud, millions of tiny ice bits play bumper cars. Each bump creates a little bit of electricity. When there's way too much, it zaps down as a flash of lightning. Then BOOM — thunder rumbles because the air gets heated up so fast!",
    },
    funFact: {
      vi: "Tia chớp nóng gấp 5 lần bề mặt Mặt Trời! Nhưng nó chỉ kéo dài chưa đến 1 giây!",
      en: "Lightning is 5 times hotter than the surface of the Sun! But it lasts less than 1 second!",
    },
    vocabulary: [
      { id: "vocab-lightning", word: { vi: "tia chớp", en: "lightning" }, definition: { vi: "Tia sáng rất mạnh phóng từ mây xuống đất hoặc giữa các đám mây.", en: "A very bright flash of light that shoots from clouds to the ground or between clouds." }, example: { vi: "Tia chớp chiếu sáng cả bầu trời trong đêm.", en: "Lightning lit up the entire night sky." } },
      { id: "vocab-thunder", word: { vi: "sấm", en: "thunder" }, definition: { vi: "Tiếng nổ lớn nghe thấy sau khi có tia chớp.", en: "The loud booming sound you hear after lightning." }, example: { vi: "Tiếng sấm làm em bé giật mình.", en: "The thunder startled the baby." } },
      { id: "vocab-electricity", word: { vi: "điện", en: "electricity" }, definition: { vi: "Năng lượng giúp đèn sáng, quạt quay.", en: "Energy that makes lights shine and fans spin." }, example: { vi: "Tia chớp là một dạng điện rất mạnh.", en: "Lightning is a very powerful form of electricity." } },
    ],
    illustration: { src: "/images/placeholders/placeholder-weather.svg", alt: { vi: "Sấm sét trên bầu trời", en: "Thunder and lightning in the sky" }, width: 600, height: 400 },
    ageRange: { min: 5, max: 10 },
    difficulty: "medium",
    tags: ["thunder", "sấm", "lightning", "storm"],
    relatedQuestionIds: ["q-weather-001", "q-weather-002"],
    status: "published",
    order: 3,
  },
];

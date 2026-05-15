import type { Question } from "@/types/question";

export const dailyLifeQuestions: Question[] = [
  {
    id: "q-daily-life-001",
    topicSlug: "daily-life",
    question: { vi: "Tại sao chúng ta phải đánh răng?", en: "Why do we need to brush our teeth?" },
    explanation: {
      vi: "Sau khi ăn, thức ăn thừa dính trên răng tạo thành một lớp mỏng gọi là mảng bám. Vi khuẩn trong miệng ăn thức ăn thừa và tạo ra axit làm hỏng răng. Đánh răng giúp loại bỏ mảng bám và vi khuẩn, giữ cho răng chắc khỏe và sáng bóng!",
      en: "After eating, leftover food sticks to your teeth and forms a thin layer called plaque. Bacteria in your mouth eat the leftover food and make acid that damages teeth. Brushing removes plaque and bacteria, keeping your teeth strong and shiny!",
    },
    story: {
      vi: "Hãy tưởng tượng răng bạn là một lâu đài trắng sáng. Mỗi khi bạn ăn, những 'quái vật nhỏ' (vi khuẩn) ùa đến ăn thức ăn thừa. Bàn chải đánh răng giống như đội quân bảo vệ, quét sạch quái vật ra khỏi lâu đài mỗi sáng và tối!",
      en: "Imagine your teeth are a bright white castle. Every time you eat, tiny 'monsters' (bacteria) rush in to eat leftovers. Your toothbrush is like a cleaning army, sweeping the monsters out of the castle every morning and night!",
    },
    funFact: {
      vi: "Nếu xếp tất cả thời gian bạn đánh răng trong đời, tổng cộng sẽ là khoảng 38 ngày! Gần 6 tuần chỉ để đánh răng!",
      en: "If you add up all the time you spend brushing teeth in your life, it totals about 38 days! Almost 6 weeks just brushing teeth!",
    },
    vocabulary: [
      { id: "vocab-bacteria", word: { vi: "vi khuẩn", en: "bacteria" }, definition: { vi: "Sinh vật rất nhỏ mà mắt thường không nhìn thấy.", en: "Very tiny living things that you can't see with your eyes." }, example: { vi: "Vi khuẩn trong miệng có thể gây sâu răng.", en: "Bacteria in your mouth can cause cavities." } },
      { id: "vocab-plaque", word: { vi: "mảng bám", en: "plaque" }, definition: { vi: "Lớp mỏng dính trên răng chứa vi khuẩn.", en: "A thin sticky layer on teeth that contains bacteria." }, example: { vi: "Đánh răng giúp loại bỏ mảng bám.", en: "Brushing helps remove plaque." } },
      { id: "vocab-cavity", word: { vi: "sâu răng", en: "cavity" }, definition: { vi: "Lỗ nhỏ trên răng do vi khuẩn gây ra.", en: "A small hole in a tooth caused by bacteria." }, example: { vi: "Đánh răng đều đặn giúp tránh sâu răng.", en: "Regular brushing helps prevent cavities." } },
    ],
    illustration: { src: "/images/placeholders/placeholder-daily-life.svg", alt: { vi: "Trẻ em đánh răng", en: "Child brushing teeth" }, width: 600, height: 400 },
    ageRange: { min: 4, max: 10 },
    difficulty: "easy",
    tags: ["teeth", "răng", "brushing", "hygiene"],
    relatedQuestionIds: ["q-daily-life-002", "q-daily-life-003"],
    status: "published",
    order: 1,
  },
  {
    id: "q-daily-life-002",
    topicSlug: "daily-life",
    question: { vi: "Tại sao xà phòng làm sạch tay?", en: "Why does soap clean your hands?" },
    explanation: {
      vi: "Bụi bẩn và vi khuẩn thường dính vào tay bằng dầu mỡ. Nước thường không rửa được dầu mỡ. Xà phòng đặc biệt ở chỗ một đầu thích nước, đầu kia thích dầu. Nó bám vào dầu bẩn và kéo chúng theo nước trôi đi. Giống như xà phòng là 'cầu nối' giữa nước và bẩn!",
      en: "Dirt and germs usually stick to your hands with oil. Plain water can't wash off oil. Soap is special because one end likes water and the other end likes oil. It grabs onto the dirty oil and pulls it away with the water. Soap is like a 'bridge' between water and dirt!",
    },
    story: {
      vi: "Hãy tưởng tượng xà phòng là một đội cứu hộ. Mỗi phân tử xà phòng có một tay nắm bẩn và một tay nắm nước. Nó bám vào vết bẩn, rồi khi bạn xả nước, nó kéo bẩn đi theo. Sạch bong!",
      en: "Imagine soap is a rescue team. Each soap molecule has one hand that grabs dirt and one hand that grabs water. It holds onto the dirt, then when you rinse, it pulls the dirt away. Squeaky clean!",
    },
    funFact: {
      vi: "Rửa tay bằng xà phòng trong 20 giây có thể loại bỏ đến 99% vi khuẩn! Hãy hát bài 'Happy Birthday' hai lần để đủ 20 giây nhé!",
      en: "Washing hands with soap for 20 seconds can remove up to 99% of germs! Try singing 'Happy Birthday' twice to time the full 20 seconds!",
    },
    vocabulary: [
      { id: "vocab-soap", word: { vi: "xà phòng", en: "soap" }, definition: { vi: "Chất dùng để rửa sạch bẩn và vi khuẩn.", en: "A substance used to wash away dirt and germs." }, example: { vi: "Nhớ rửa tay bằng xà phòng trước khi ăn.", en: "Remember to wash your hands with soap before eating." } },
      { id: "vocab-germ", word: { vi: "vi trùng", en: "germ" }, definition: { vi: "Sinh vật rất nhỏ có thể gây bệnh.", en: "Very tiny things that can make you sick." }, example: { vi: "Xà phòng giúp loại bỏ vi trùng.", en: "Soap helps get rid of germs." } },
      { id: "vocab-molecule", word: { vi: "phân tử", en: "molecule" }, definition: { vi: "Hạt rất nhỏ tạo nên mọi thứ xung quanh ta.", en: "A very tiny piece that everything around us is made of." }, example: { vi: "Phân tử xà phòng có hai đầu khác nhau.", en: "A soap molecule has two different ends." } },
    ],
    experiment: {
      title: { vi: "Thí nghiệm: Xà phòng đuổi tiêu!", en: "Experiment: Soap chases pepper!" },
      materials: [{ vi: "Một đĩa nước", en: "A plate of water" }, { vi: "Tiêu bột", en: "Ground pepper" }, { vi: "Xà phòng nước hoặc nước rửa chén", en: "Liquid soap or dish soap" }],
      steps: [
        { vi: "Đổ nước vào đĩa phẳng.", en: "Pour water into a flat plate." },
        { vi: "Rắc tiêu bột lên mặt nước.", en: "Sprinkle pepper on the water surface." },
        { vi: "Nhúng đầu ngón tay vào xà phòng.", en: "Dip your fingertip in soap." },
        { vi: "Chạm ngón tay vào giữa đĩa nước. Xem tiêu chạy ra xa!", en: "Touch the center of the water with your finger. Watch the pepper run away!" },
      ],
      safetyNote: { vi: "Nhờ bố mẹ giúp bạn chuẩn bị nhé! Không ăn tiêu bột.", en: "Ask a grown-up to help you set up! Don't eat the ground pepper." },
      whatHappens: { vi: "Xà phòng phá vỡ sức căng bề mặt nước, đẩy tiêu ra xa — giống như cách nó đẩy vi khuẩn ra khỏi tay bạn!", en: "Soap breaks the surface tension of water, pushing pepper away — just like how it pushes germs off your hands!" },
      estimatedMinutes: 5,
      requiresSupervision: true,
    },
    illustration: { src: "/images/placeholders/placeholder-daily-life.svg", alt: { vi: "Rửa tay bằng xà phòng", en: "Washing hands with soap" }, width: 600, height: 400 },
    ageRange: { min: 4, max: 10 },
    difficulty: "easy",
    tags: ["soap", "xà phòng", "clean", "hygiene"],
    relatedQuestionIds: ["q-daily-life-001", "q-daily-life-003"],
    status: "published",
    order: 2,
  },
  {
    id: "q-daily-life-003",
    topicSlug: "daily-life",
    question: { vi: "Tại sao bầu trời tối vào ban đêm?", en: "Why is the sky dark at night?" },
    explanation: {
      vi: "Ban đêm, phần Trái Đất nơi bạn sống quay đi khỏi Mặt Trời. Không có ánh sáng mặt trời chiếu vào, nên bầu trời trở nên tối. Nhưng bạn vẫn thấy những ngôi sao — đó là những 'mặt trời' rất xa đang tỏa sáng!",
      en: "At night, the part of Earth where you live turns away from the Sun. Without sunlight shining on it, the sky becomes dark. But you can still see stars — those are other 'suns' very far away that are shining brightly!",
    },
    story: {
      vi: "Hãy tưởng tượng bạn cầm đèn pin trong phòng tối. Bên nào đèn chiếu vào thì sáng (ban ngày), bên kia tối (ban đêm). Khi Trái Đất quay, lượt bạn ở 'bên tối' — và đó là lúc bạn đi ngủ!",
      en: "Imagine holding a flashlight in a dark room. The side the light shines on is bright (daytime), the other side is dark (nighttime). As Earth spins, your turn comes to be on the 'dark side' — and that's when you go to sleep!",
    },
    funFact: {
      vi: "Ở Bắc Cực, có những ngày Mặt Trời không bao giờ lặn suốt 24 giờ! Và cũng có những ngày hoàn toàn tối suốt 24 giờ!",
      en: "At the North Pole, there are days when the Sun never sets for 24 hours! And also days when it's completely dark for 24 hours!",
    },
    vocabulary: [
      { id: "vocab-nighttime", word: { vi: "ban đêm", en: "nighttime" }, definition: { vi: "Khoảng thời gian trời tối, từ khi Mặt Trời lặn đến khi mọc.", en: "The time when it's dark, from sunset to sunrise." }, example: { vi: "Ban đêm, chúng ta nhìn thấy ngôi sao.", en: "At nighttime, we can see stars." } },
      { id: "vocab-star-sky", word: { vi: "ngôi sao", en: "star" }, definition: { vi: "Quả cầu lửa khổng lồ rất xa tỏa sáng trên bầu trời đêm.", en: "A giant ball of fire very far away that shines in the night sky." }, example: { vi: "Bầu trời đêm đầy ngôi sao lấp lánh.", en: "The night sky is full of twinkling stars." } },
    ],
    illustration: { src: "/images/placeholders/placeholder-daily-life.svg", alt: { vi: "Bầu trời đêm đầy sao", en: "Night sky full of stars" }, width: 600, height: 400 },
    ageRange: { min: 4, max: 10 },
    difficulty: "easy",
    tags: ["night", "đêm", "sky", "stars", "earth"],
    relatedQuestionIds: ["q-daily-life-001", "q-daily-life-002"],
    status: "published",
    order: 3,
  },
];

import type { Question } from "@/types/question";

export const foodQuestions: Question[] = [
  {
    id: "q-food-001",
    topicSlug: "food",
    question: { vi: "Tại sao hành làm chảy nước mắt?", en: "Why do onions make us cry?" },
    explanation: {
      vi: "Khi bạn cắt hành, hành giải phóng một chất khí đặc biệt bay lên. Chất khí này chạm vào mắt bạn và gây kích ứng. Mắt bạn tự bảo vệ bằng cách chảy nước mắt để rửa trôi chất đó. Nên bạn khóc nhưng không phải vì buồn!",
      en: "When you cut an onion, it releases a special gas that floats up. This gas touches your eyes and irritates them. Your eyes protect themselves by making tears to wash the gas away. So you cry, but not because you're sad!",
    },
    story: {
      vi: "Mẹ đang cắt hành trong bếp. Bỗng mắt mẹ đỏ hoe và chảy nước mắt. 'Mẹ buồn à?' — 'Không đâu con, hành nghịch ngợm đang xịt khí vào mắt mẹ đấy!' Hành có một 'vũ khí' bí mật để tự bảo vệ mình khi bị cắt!",
      en: "Mom is cutting onions in the kitchen. Suddenly her eyes turn red and tears flow. 'Are you sad, Mom?' — 'No sweetie, the naughty onion is spraying gas into my eyes!' Onions have a secret 'weapon' to protect themselves when they get cut!",
    },
    funFact: {
      vi: "Nếu đặt hành vào tủ lạnh 30 phút trước khi cắt, bạn sẽ ít bị chảy nước mắt hơn! Vì khí hành bay chậm hơn khi lạnh!",
      en: "If you put an onion in the fridge for 30 minutes before cutting it, you'll cry less! That's because the onion gas moves slower when it's cold!",
    },
    vocabulary: [
      { id: "vocab-tear", word: { vi: "nước mắt", en: "tear" }, definition: { vi: "Giọt nước chảy ra từ mắt.", en: "A drop of water that comes from your eye." }, example: { vi: "Hành làm nước mắt chảy ra.", en: "Onions make tears come out." } },
      { id: "vocab-irritate", word: { vi: "kích ứng", en: "irritate" }, definition: { vi: "Làm khó chịu, gây đau nhẹ.", en: "To make something uncomfortable or slightly sore." }, example: { vi: "Khí hành kích ứng mắt.", en: "Onion gas irritates the eyes." } },
      { id: "vocab-gas", word: { vi: "chất khí", en: "gas" }, definition: { vi: "Chất vô hình bay trong không khí, không phải chất lỏng hay chất rắn.", en: "An invisible substance that floats in the air, not a liquid or solid." }, example: { vi: "Hành giải phóng chất khí khi bị cắt.", en: "Onions release gas when cut." } },
    ],
    illustration: { src: "/images/placeholders/placeholder-food.svg", alt: { vi: "Hành và nước mắt", en: "Onion and tears" }, width: 600, height: 400 },
    ageRange: { min: 4, max: 10 },
    difficulty: "easy",
    tags: ["onion", "hành", "tears", "food"],
    relatedQuestionIds: ["q-food-002", "q-food-003"],
    status: "published",
    order: 1,
  },
  {
    id: "q-food-002",
    topicSlug: "food",
    question: { vi: "Tại sao đường lại ngọt?", en: "Why does sugar taste sweet?" },
    explanation: {
      vi: "Trên lưỡi của bạn có hàng nghìn nụ vị giác — những 'cảm biến' nhỏ xíu giúp bạn nếm thức ăn. Khi đường chạm vào lưỡi, các nụ vị giác nhận ra và gửi tín hiệu lên não: 'Ngọt!' Đường ngọt vì nó kích hoạt đúng 'nút ngọt' trên lưỡi bạn!",
      en: "On your tongue there are thousands of taste buds — tiny 'sensors' that help you taste food. When sugar touches your tongue, taste buds recognize it and send a signal to your brain: 'Sweet!' Sugar tastes sweet because it activates the right 'sweet button' on your tongue!",
    },
    story: {
      vi: "Lưỡi bạn giống như một bàn phím đặc biệt với nhiều nút: nút ngọt, nút chua, nút mặn, nút đắng. Khi bạn ăn kẹo, đường nhấn đúng 'nút ngọt', và não bạn nói: 'Mmm, ngon quá!'",
      en: "Your tongue is like a special keyboard with many buttons: a sweet button, a sour button, a salty button, and a bitter button. When you eat candy, sugar presses the 'sweet button,' and your brain says: 'Mmm, yummy!'",
    },
    funFact: {
      vi: "Bạn có khoảng 10.000 nụ vị giác trên lưỡi! Nhưng khi lớn lên, số lượng sẽ giảm — đó là lý do trẻ em thường thấy vị mạnh hơn người lớn!",
      en: "You have about 10,000 taste buds on your tongue! But as you grow up, the number decreases — that's why kids often taste things more strongly than adults!",
    },
    vocabulary: [
      { id: "vocab-taste-bud", word: { vi: "nụ vị giác", en: "taste bud" }, definition: { vi: "Cảm biến nhỏ trên lưỡi giúp bạn nếm thức ăn.", en: "Tiny sensors on your tongue that help you taste food." }, example: { vi: "Nụ vị giác cho não biết thức ăn ngọt hay mặn.", en: "Taste buds tell your brain if food is sweet or salty." } },
      { id: "vocab-tongue", word: { vi: "lưỡi", en: "tongue" }, definition: { vi: "Bộ phận mềm trong miệng giúp bạn nếm và nói.", en: "The soft part in your mouth that helps you taste and talk." }, example: { vi: "Bạn nếm thức ăn bằng lưỡi.", en: "You taste food with your tongue." } },
      { id: "vocab-signal", word: { vi: "tín hiệu", en: "signal" }, definition: { vi: "Thông điệp được gửi đi để truyền thông tin.", en: "A message sent to share information." }, example: { vi: "Nụ vị giác gửi tín hiệu lên não.", en: "Taste buds send signals to the brain." } },
    ],
    illustration: { src: "/images/placeholders/placeholder-food.svg", alt: { vi: "Lưỡi và vị ngọt", en: "Tongue and sweet taste" }, width: 600, height: 400 },
    ageRange: { min: 5, max: 10 },
    difficulty: "medium",
    tags: ["sugar", "đường", "taste", "tongue"],
    relatedQuestionIds: ["q-food-001", "q-food-003"],
    status: "published",
    order: 2,
  },
  {
    id: "q-food-003",
    topicSlug: "food",
    question: { vi: "Tại sao bụng kêu khi đói?", en: "Why does your tummy rumble when you're hungry?" },
    explanation: {
      vi: "Dạ dày và ruột của bạn luôn co bóp để tiêu hóa thức ăn. Khi không có thức ăn, chúng vẫn co bóp nhưng chỉ có không khí bên trong. Không khí bị đẩy qua lại tạo ra tiếng 'ùng ục' — đó là bụng đang nhắc bạn: 'Cho mình ăn đi!'",
      en: "Your stomach and intestines are always squeezing to digest food. When there's no food, they still squeeze but there's only air inside. The air gets pushed around and makes a rumbling sound — that's your tummy reminding you: 'Feed me!'",
    },
    story: {
      vi: "Giữa giờ học, bụng bạn bỗng kêu 'ùng ục'. Cả lớp cười. Đừng ngại nhé — đó là dạ dày đang 'dọn dẹp' và chuẩn bị cho bữa ăn tiếp theo, giống như máy giặt đang vắt đồ khi không còn quần áo bên trong!",
      en: "In the middle of class, your tummy suddenly goes 'grrrrumble.' Everyone laughs. Don't be embarrassed — your stomach is just 'cleaning up' and getting ready for the next meal, like a washing machine spinning with nothing inside!",
    },
    funFact: {
      vi: "Tiếng bụng kêu có tên khoa học là 'borborygmi'. Và bụng bạn kêu cả khi no, chỉ là lúc đó tiếng nhỏ hơn vì thức ăn 'hấp thụ' âm thanh!",
      en: "The sound of a rumbling tummy has a scientific name: 'borborygmi.' And your tummy rumbles even when you're full, it's just quieter because the food absorbs the sound!",
    },
    vocabulary: [
      { id: "vocab-stomach", word: { vi: "dạ dày", en: "stomach" }, definition: { vi: "Bộ phận trong bụng nơi thức ăn được tiêu hóa.", en: "The part in your belly where food gets digested." }, example: { vi: "Dạ dày co bóp để nghiền thức ăn.", en: "The stomach squeezes to break down food." } },
      { id: "vocab-digest", word: { vi: "tiêu hóa", en: "digest" }, definition: { vi: "Quá trình cơ thể phân nhỏ thức ăn để lấy chất dinh dưỡng.", en: "The process of breaking down food to get nutrients." }, example: { vi: "Dạ dày mất 2–4 giờ để tiêu hóa bữa ăn.", en: "Your stomach takes 2–4 hours to digest a meal." } },
    ],
    illustration: { src: "/images/placeholders/placeholder-food.svg", alt: { vi: "Bụng kêu khi đói", en: "Tummy rumbling when hungry" }, width: 600, height: 400 },
    ageRange: { min: 4, max: 10 },
    difficulty: "easy",
    tags: ["stomach", "bụng", "hungry", "digestion"],
    relatedQuestionIds: ["q-food-001", "q-food-002"],
    status: "published",
    order: 3,
  },
];

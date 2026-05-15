import type { Question } from "@/types/question";

export const emotionsQuestions: Question[] = [
  {
    id: "q-emotions-001",
    topicSlug: "emotions",
    question: { vi: "Tại sao chúng ta cười?", en: "Why do we laugh?" },
    explanation: {
      vi: "Cười là cách cơ thể phản ứng khi gặp điều vui hoặc bất ngờ! Khi não nhận ra điều gì đó hài hước, nó gửi tín hiệu đến các cơ mặt và bụng, tạo ra tiếng cười. Cười giúp bạn cảm thấy vui hơn và còn giúp cơ thể khỏe mạnh nữa!",
      en: "Laughing is your body's way of reacting to something funny or surprising! When your brain recognizes something humorous, it sends signals to muscles in your face and belly, making you laugh. Laughing makes you feel happier and even helps your body stay healthy!",
    },
    story: {
      vi: "Bạn thân của bạn kể một câu chuyện cười. Lúc đầu bạn chỉ mỉm cười, rồi khúc khích, rồi cười to thành tiếng. Bạn bè xung quanh cũng cười theo — vì tiếng cười rất dễ lây lan!",
      en: "Your best friend tells a funny joke. First you just smile, then giggle, then laugh out loud. Friends around you start laughing too — because laughter is very contagious!",
    },
    funFact: {
      vi: "Trẻ em cười trung bình 300 lần mỗi ngày, trong khi người lớn chỉ cười khoảng 15 lần! Các bạn nhỏ vui hơn nhiều!",
      en: "Kids laugh an average of 300 times a day, while adults only laugh about 15 times! Kids are much happier!",
    },
    vocabulary: [
      { id: "vocab-laugh", word: { vi: "cười", en: "laugh" }, definition: { vi: "Phát ra âm thanh vui khi gặp điều hài hước.", en: "To make happy sounds when something is funny." }, example: { vi: "Chúng tôi cười khi xem phim hoạt hình.", en: "We laughed while watching cartoons." } },
      { id: "vocab-humor", word: { vi: "hài hước", en: "humor" }, definition: { vi: "Sự vui nhộn, điều gì đó làm bạn cười.", en: "Something funny that makes you laugh." }, example: { vi: "Câu chuyện đó rất hài hước.", en: "That story was very humorous." } },
      { id: "vocab-contagious", word: { vi: "dễ lây", en: "contagious" }, definition: { vi: "Dễ lan từ người này sang người khác.", en: "Easy to spread from one person to another." }, example: { vi: "Tiếng cười rất dễ lây — khi một người cười, mọi người đều cười theo!", en: "Laughter is very contagious — when one person laughs, everyone laughs!" } },
    ],
    illustration: { src: "/images/placeholders/placeholder-emotions.svg", alt: { vi: "Trẻ em đang cười vui", en: "Children laughing happily" }, width: 600, height: 400 },
    ageRange: { min: 4, max: 10 },
    difficulty: "easy",
    tags: ["laugh", "cười", "happy", "emotions"],
    relatedQuestionIds: ["q-emotions-002", "q-emotions-003"],
    status: "published",
    order: 1,
  },
  {
    id: "q-emotions-002",
    topicSlug: "emotions",
    question: { vi: "Tại sao đôi khi chúng ta cảm thấy sợ?", en: "Why do we sometimes feel scared?" },
    explanation: {
      vi: "Sợ hãi là cách cơ thể bảo vệ bạn! Khi não nhận ra điều gì đó có thể nguy hiểm, nó nói với cơ thể: 'Cẩn thận!' Tim đập nhanh hơn, mắt mở to hơn, cơ thể sẵn sàng chạy hoặc trốn. Cảm giác sợ giúp bạn an toàn!",
      en: "Fear is your body's way of protecting you! When your brain senses something might be dangerous, it tells your body: 'Be careful!' Your heart beats faster, your eyes open wider, your body gets ready to run or hide. Feeling scared helps keep you safe!",
    },
    story: {
      vi: "Bạn nghe thấy tiếng động lạ trong đêm. Tim đập nhanh, bạn kéo chăn lên. Não bạn đang 'bật chế độ bảo vệ' — nhưng rồi bạn nhận ra đó chỉ là gió thổi cửa sổ. Phù, an toàn rồi! Não tắt chế độ bảo vệ.",
      en: "You hear a strange noise at night. Your heart beats fast, you pull the blanket up. Your brain turned on 'protection mode' — but then you realize it's just the wind blowing the window. Phew, safe! Brain turns off protection mode.",
    },
    funFact: {
      vi: "Khi sợ, cơ thể tiết ra một chất gọi là adrenaline. Chất này giúp bạn mạnh hơn và nhanh hơn bình thường trong vài giây!",
      en: "When you're scared, your body releases a substance called adrenaline. It makes you stronger and faster than normal for a few seconds!",
    },
    vocabulary: [
      { id: "vocab-fear", word: { vi: "sợ hãi", en: "fear" }, definition: { vi: "Cảm giác lo lắng khi gặp điều nguy hiểm hoặc lạ.", en: "A feeling of worry when facing something dangerous or strange." }, example: { vi: "Sợ hãi giúp chúng ta tránh nguy hiểm.", en: "Fear helps us avoid danger." } },
      { id: "vocab-protect", word: { vi: "bảo vệ", en: "protect" }, definition: { vi: "Giữ cho ai đó an toàn khỏi nguy hiểm.", en: "To keep someone safe from danger." }, example: { vi: "Cơ thể bảo vệ bạn bằng cách cảm thấy sợ.", en: "Your body protects you by making you feel scared." } },
      { id: "vocab-brave", word: { vi: "dũng cảm", en: "brave" }, definition: { vi: "Dám làm điều đúng dù đang sợ.", en: "Being willing to do the right thing even when scared." }, example: { vi: "Bạn rất dũng cảm khi nói với cô giáo về điều đó.", en: "You were very brave to tell the teacher about that." } },
    ],
    illustration: { src: "/images/placeholders/placeholder-emotions.svg", alt: { vi: "Trẻ em cảm thấy dũng cảm", en: "Child feeling brave" }, width: 600, height: 400 },
    ageRange: { min: 4, max: 10 },
    difficulty: "easy",
    tags: ["fear", "sợ", "brave", "feelings"],
    relatedQuestionIds: ["q-emotions-001", "q-emotions-003"],
    status: "published",
    order: 2,
  },
  {
    id: "q-emotions-003",
    topicSlug: "emotions",
    question: { vi: "Tại sao chúng ta khóc khi buồn?", en: "Why do we cry when we're sad?" },
    explanation: {
      vi: "Khóc là cách cơ thể giải tỏa cảm xúc mạnh! Khi bạn buồn, não tiết ra chất hóa học gây căng thẳng. Nước mắt giúp đẩy những chất đó ra ngoài, giống như xả nước trong bồn rửa. Sau khi khóc, bạn thường cảm thấy nhẹ nhõm hơn!",
      en: "Crying is your body's way of releasing strong feelings! When you're sad, your brain produces stress chemicals. Tears help flush those chemicals out, like draining water from a sink. After crying, you usually feel lighter and better!",
    },
    story: {
      vi: "Bạn bị mất món đồ chơi yêu thích. Bạn cảm thấy buồn và nước mắt chảy ra. Bố mẹ ôm bạn và nói: 'Không sao, khóc ra cho nhẹ lòng nhé.' Sau khi khóc, bạn cảm thấy bình tĩnh hơn và sẵn sàng tìm giải pháp!",
      en: "You lost your favorite toy. You feel sad and tears come out. Your parents hug you and say: 'It's okay, let it out.' After crying, you feel calmer and ready to find a solution!",
    },
    funFact: {
      vi: "Có ba loại nước mắt: nước mắt phản xạ (khi cắt hành), nước mắt bôi trơn (giữ mắt ẩm), và nước mắt cảm xúc (khi buồn hoặc vui). Chỉ con người mới khóc vì cảm xúc!",
      en: "There are three types of tears: reflex tears (from cutting onions), lubrication tears (to keep eyes moist), and emotional tears (when sad or happy). Only humans cry because of emotions!",
    },
    vocabulary: [
      { id: "vocab-cry", word: { vi: "khóc", en: "cry" }, definition: { vi: "Chảy nước mắt khi cảm thấy buồn, đau hoặc rất vui.", en: "To shed tears when feeling sad, hurt, or very happy." }, example: { vi: "Không sao khi khóc — đó là điều tự nhiên.", en: "It's okay to cry — it's natural." } },
      { id: "vocab-calm", word: { vi: "bình tĩnh", en: "calm" }, definition: { vi: "Cảm thấy yên ổn, không lo lắng.", en: "Feeling peaceful and not worried." }, example: { vi: "Hít thở sâu giúp bạn bình tĩnh hơn.", en: "Deep breathing helps you feel calm." } },
      { id: "vocab-feeling", word: { vi: "cảm xúc", en: "feeling" }, definition: { vi: "Điều bạn cảm thấy bên trong, như vui, buồn, sợ.", en: "What you feel inside, like happy, sad, or scared." }, example: { vi: "Mọi cảm xúc đều bình thường và quan trọng.", en: "All feelings are normal and important." } },
    ],
    illustration: { src: "/images/placeholders/placeholder-emotions.svg", alt: { vi: "Trẻ em được an ủi", en: "Child being comforted" }, width: 600, height: 400 },
    ageRange: { min: 4, max: 10 },
    difficulty: "easy",
    tags: ["cry", "khóc", "sad", "tears", "feelings"],
    relatedQuestionIds: ["q-emotions-001", "q-emotions-002"],
    status: "published",
    order: 3,
  },
];

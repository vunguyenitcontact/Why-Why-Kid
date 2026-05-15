import type { Question } from "@/types/question";

export const natureQuestions: Question[] = [
  {
    id: "q-nature-001",
    topicSlug: "nature",
    question: { vi: "Tại sao lá cây có màu xanh?", en: "Why are leaves green?" },
    explanation: {
      vi: "Lá cây có chứa một chất đặc biệt gọi là chất diệp lục. Chất này có màu xanh lá và giúp cây hấp thụ ánh sáng mặt trời để tạo thức ăn. Cây dùng ánh sáng, nước và khí carbon dioxide để tự nấu ăn cho mình!",
      en: "Leaves contain a special substance called chlorophyll. It's green and helps plants absorb sunlight to make food. Plants use light, water, and carbon dioxide to cook their own food!",
    },
    story: {
      vi: "Hãy tưởng tượng cây là một đầu bếp tài ba. Nhà bếp của cây chính là lá cây! Chất diệp lục giống như chiếc bếp — nó dùng ánh sáng mặt trời làm 'lửa' để nấu thức ăn từ nước và không khí!",
      en: "Imagine a tree is a talented chef. The tree's kitchen is its leaves! Chlorophyll is like a stove — it uses sunlight as 'fire' to cook food from water and air!",
    },
    funFact: {
      vi: "Vào mùa thu, lá cây đổi màu vì chất diệp lục mất đi, để lộ ra những màu vàng, cam, đỏ vốn đã ẩn bên trong!",
      en: "In autumn, leaves change color because chlorophyll breaks down, revealing yellow, orange, and red colors that were hidden inside all along!",
    },
    vocabulary: [
      { id: "vocab-chlorophyll", word: { vi: "chất diệp lục", en: "chlorophyll" }, definition: { vi: "Chất xanh trong lá cây giúp cây tạo thức ăn.", en: "The green substance in leaves that helps plants make food." }, example: { vi: "Chất diệp lục làm cho lá có màu xanh.", en: "Chlorophyll makes leaves look green." } },
      { id: "vocab-absorb", word: { vi: "hấp thụ", en: "absorb" }, definition: { vi: "Hút vào bên trong.", en: "To soak up or take in." }, example: { vi: "Lá cây hấp thụ ánh sáng mặt trời.", en: "Leaves absorb sunlight." } },
      { id: "vocab-photosynthesis", word: { vi: "quang hợp", en: "photosynthesis" }, definition: { vi: "Cách cây dùng ánh sáng để tạo thức ăn.", en: "How plants use light to make food." }, example: { vi: "Nhờ quang hợp, cây tạo ra oxy cho chúng ta thở.", en: "Through photosynthesis, plants make oxygen for us to breathe." } },
    ],
    experiment: {
      title: { vi: "Thí nghiệm: Cây có cần ánh sáng không?", en: "Experiment: Do plants need light?" },
      materials: [{ vi: "Hai cái ly nhỏ", en: "Two small cups" }, { vi: "Bông gòn", en: "Cotton balls" }, { vi: "Hạt đậu xanh", en: "Mung bean seeds" }, { vi: "Nước", en: "Water" }],
      steps: [
        { vi: "Đặt bông gòn ẩm vào hai ly, đặt vài hạt đậu lên trên.", en: "Put damp cotton balls in both cups, place some seeds on top." },
        { vi: "Đặt một ly bên cửa sổ có ánh sáng.", en: "Put one cup by a sunny window." },
        { vi: "Đặt ly còn lại trong tủ tối.", en: "Put the other cup in a dark cabinet." },
        { vi: "Quan sát mỗi ngày trong 5–7 ngày. Cây nào xanh hơn?", en: "Watch them every day for 5–7 days. Which plant is greener?" },
      ],
      safetyNote: { vi: "Nhờ bố mẹ giúp bạn tưới nước mỗi ngày nhé!", en: "Ask a grown-up to help you water them every day!" },
      whatHappens: { vi: "Cây ở cửa sổ sẽ xanh tốt vì có ánh sáng để tạo chất diệp lục. Cây trong tủ tối sẽ yếu và vàng!", en: "The plant by the window will be green and healthy because it has light to make chlorophyll. The plant in the dark will be weak and yellow!" },
      estimatedMinutes: 5,
      requiresSupervision: true,
    },
    illustration: { src: "/images/placeholders/placeholder-nature.svg", alt: { vi: "Lá cây xanh hấp thụ ánh sáng", en: "Green leaf absorbing sunlight" }, width: 600, height: 400 },
    ageRange: { min: 5, max: 10 },
    difficulty: "medium",
    tags: ["leaf", "lá", "green", "photosynthesis"],
    relatedQuestionIds: ["q-nature-002", "q-nature-003"],
    status: "published",
    order: 1,
  },
  {
    id: "q-nature-002",
    topicSlug: "nature",
    question: { vi: "Tại sao hoa có nhiều màu sắc?", en: "Why do flowers have so many colors?" },
    explanation: {
      vi: "Hoa có nhiều màu để thu hút côn trùng như ong và bướm! Khi ong đến hút mật, chúng mang phấn hoa từ hoa này sang hoa khác, giúp cây tạo ra hạt giống mới. Màu sắc rực rỡ giống như biển quảng cáo 'Mật ong miễn phí!' cho ong vậy!",
      en: "Flowers have many colors to attract insects like bees and butterflies! When bees come for nectar, they carry pollen from one flower to another, helping plants make new seeds. Bright colors are like a sign saying 'Free honey here!' for bees!",
    },
    story: {
      vi: "Bạn đi dạo trong vườn và thấy hoa hồng đỏ, hoa cúc vàng, hoa oải hương tím. Mỗi màu là một 'lời mời' khác nhau cho ong và bướm: 'Hãy đến đây, mình có mật ngon lắm!'",
      en: "You walk through a garden and see red roses, yellow daisies, purple lavender. Each color is a different 'invitation' for bees and butterflies: 'Come here, I have yummy nectar!'",
    },
    funFact: {
      vi: "Ong không nhìn thấy màu đỏ! Nhưng chúng nhìn thấy tia cực tím mà mắt người không thấy. Nên nhiều bông hoa có hoa văn bí mật chỉ ong mới nhìn thấy!",
      en: "Bees can't see the color red! But they can see ultraviolet light that humans can't. So many flowers have secret patterns that only bees can see!",
    },
    vocabulary: [
      { id: "vocab-pollen", word: { vi: "phấn hoa", en: "pollen" }, definition: { vi: "Bột vàng nhỏ xíu trong hoa giúp tạo hạt giống.", en: "Tiny yellow powder in flowers that helps make seeds." }, example: { vi: "Ong mang phấn hoa từ bông này sang bông khác.", en: "Bees carry pollen from one flower to another." } },
      { id: "vocab-nectar", word: { vi: "mật hoa", en: "nectar" }, definition: { vi: "Chất ngọt trong hoa mà ong thích uống.", en: "Sweet liquid inside flowers that bees like to drink." }, example: { vi: "Ong hút mật hoa để làm mật ong.", en: "Bees collect nectar to make honey." } },
      { id: "vocab-insect", word: { vi: "côn trùng", en: "insect" }, definition: { vi: "Sinh vật nhỏ có sáu chân, như ong, bướm, kiến.", en: "Small creatures with six legs, like bees, butterflies, ants." }, example: { vi: "Nhiều côn trùng giúp hoa thụ phấn.", en: "Many insects help flowers get pollinated." } },
    ],
    illustration: { src: "/images/placeholders/placeholder-nature.svg", alt: { vi: "Hoa nhiều màu sắc với ong", en: "Colorful flowers with bees" }, width: 600, height: 400 },
    ageRange: { min: 4, max: 10 },
    difficulty: "easy",
    tags: ["flower", "hoa", "color", "bees"],
    relatedQuestionIds: ["q-nature-001", "q-nature-003"],
    status: "published",
    order: 2,
  },
  {
    id: "q-nature-003",
    topicSlug: "nature",
    question: { vi: "Tại sao cây cần nước?", en: "Why do trees need water?" },
    explanation: {
      vi: "Cây cần nước giống như bạn cần uống nước vậy! Nước giúp cây vận chuyển chất dinh dưỡng từ rễ lên lá. Cây cũng dùng nước cùng với ánh sáng để tạo thức ăn. Nếu không có nước, cây sẽ héo và không thể sống được!",
      en: "Trees need water just like you need to drink water! Water helps trees carry nutrients from roots up to leaves. Trees also use water together with sunlight to make food. Without water, trees would wilt and couldn't survive!",
    },
    story: {
      vi: "Hãy nghĩ về cây như một tòa nhà cao. Rễ cây giống như đường ống nước ở tầng trệt, hút nước từ đất. Nước đi lên thân cây giống như thang máy, mang 'đồ ăn' lên tận ngọn cây cao nhất!",
      en: "Think of a tree like a tall building. The roots are like water pipes on the ground floor, sucking up water from the soil. Water travels up the trunk like an elevator, bringing 'food' all the way up to the highest branches!",
    },
    funFact: {
      vi: "Một cây sồi lớn có thể hút lên đến 400 lít nước mỗi ngày! Nhiều hơn cả một bồn tắm đầy nước!",
      en: "A big oak tree can absorb up to 400 liters of water every day! That's more than a full bathtub!",
    },
    vocabulary: [
      { id: "vocab-root", word: { vi: "rễ", en: "root" }, definition: { vi: "Phần của cây nằm dưới đất, hút nước và chất dinh dưỡng.", en: "The part of a tree underground that absorbs water and nutrients." }, example: { vi: "Rễ cây mọc sâu trong đất.", en: "Tree roots grow deep into the soil." } },
      { id: "vocab-nutrient", word: { vi: "chất dinh dưỡng", en: "nutrient" }, definition: { vi: "Chất tốt giúp cơ thể hoặc cây phát triển.", en: "Good stuff that helps a body or plant grow." }, example: { vi: "Đất có nhiều chất dinh dưỡng cho cây.", en: "Soil has lots of nutrients for plants." } },
      { id: "vocab-wilt", word: { vi: "héo", en: "wilt" }, definition: { vi: "Khi cây yếu và lá rũ xuống vì thiếu nước.", en: "When a plant gets weak and its leaves droop because of no water." }, example: { vi: "Hoa héo vì lâu không được tưới.", en: "The flower wilted because it wasn't watered." } },
    ],
    illustration: { src: "/images/placeholders/placeholder-nature.svg", alt: { vi: "Cây hút nước từ đất", en: "Tree absorbing water from soil" }, width: 600, height: 400 },
    ageRange: { min: 4, max: 10 },
    difficulty: "easy",
    tags: ["tree", "cây", "water", "roots"],
    relatedQuestionIds: ["q-nature-001", "q-nature-002"],
    status: "published",
    order: 3,
  },
];

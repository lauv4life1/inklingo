// 墨趣英语 - 情景阅读数据

export const LEVELS = [
  { level: 1, title: 'Word Rookie', xpRequired: 0, icon: '🌱' },
  { level: 2, title: 'Phrase Explorer', xpRequired: 100, icon: '🌿' },
  { level: 3, title: 'Sentence Crafter', xpRequired: 300, icon: '🌲' },
  { level: 4, title: 'Grammar Knight', xpRequired: 600, icon: '⚔️' },
  { level: 5, title: 'Dialogue Master', xpRequired: 1000, icon: '🎭' },
  { level: 6, title: 'Story Sage', xpRequired: 1500, icon: '📖' },
  { level: 7, title: 'English Champion', xpRequired: 2200, icon: '👑' },
  { level: 8, title: 'Lingo Legend', xpRequired: 3000, icon: '🏆' },
];

export const BADGES = [
  { id: 'first_read', name: 'First Step', desc: '完成第一篇阅读', icon: '🎯', condition: (stats) => stats.totalReads >= 1 },
  { id: 'read_5', name: 'Bookworm', desc: '完成5篇阅读', icon: '📚', condition: (stats) => stats.totalReads >= 5 },
  { id: 'read_10', name: 'Story Collector', desc: '完成10篇阅读', icon: '🏅', condition: (stats) => stats.totalReads >= 10 },
  { id: 'streak_3', name: 'On Fire', desc: '连续打卡3天', icon: '🔥', condition: (stats) => stats.streak >= 3 },
  { id: 'streak_7', name: 'Weekly Warrior', desc: '连续打卡7天', icon: '⚡', condition: (stats) => stats.streak >= 7 },
  { id: 'vocab_20', name: 'Word Bank', desc: '收集20个生词', icon: '💎', condition: (stats) => stats.totalVocab >= 20 },
  { id: 'vocab_50', name: 'Lexicon Lord', desc: '收集50个生词', icon: '👑', condition: (stats) => stats.totalVocab >= 50 },
  { id: 'perfect_quiz', name: 'Perfectionist', desc: '练习全对一次', icon: '✨', condition: (stats) => stats.perfectQuizzes >= 1 },
  { id: 'xp_500', name: 'Half Grand', desc: '累计获得500 XP', icon: '💰', condition: (stats) => stats.totalXp >= 500 },
  { id: 'xp_1000', name: 'XP Master', desc: '累计获得1000 XP', icon: '🌟', condition: (stats) => stats.totalXp >= 1000 },
];

export const DAILY_TASKS = [
  { id: 'daily_read', name: '阅读一篇情景短文', xp: 30, icon: '📖' },
  { id: 'daily_practice', name: '完成一组练习题', xp: 20, icon: '✏️' },
  { id: 'daily_vocab', name: '复习5个生词', xp: 15, icon: '📝' },
  { id: 'daily_streak', name: '今日打卡', xp: 10, icon: '🔥' },
];

export const SCENARIOS = [
  {
    id: 'cafe_order',
    title: 'At the Coffee Shop',
    titleCn: '在咖啡店',
    icon: '☕',
    difficulty: 1,
    category: 'Daily Life',
    description: 'Learn how to order coffee and pastries in English.',
    passage: `Sarah walked into the cozy coffee shop on the corner. The aroma of freshly brewed coffee filled the air. She approached the counter where a friendly barista greeted her.

"Good morning! What can I get for you today?" the barista asked with a warm smile.

Sarah looked at the menu board. "Hi! I'd like a medium latte, please. And could I also get a blueberry muffin?"

"Sure! Would you like that latte hot or iced?"

"I'll have it hot, please. And could I get oat milk instead of regular milk?"

"Of course! That'll be $6.50. Can I get a name for the order?"

"Sarah, S-A-R-A-H."

"Great! Your order will be ready in just a few minutes. You can wait by the pickup counter."

Sarah paid with her phone and sat down at a small table by the window, watching the people walk by on the busy street outside.`,
    vocabulary: [
      { word: 'cozy', definition: '温暖舒适的', phonetic: '/ˈkoʊzi/', example: 'The cozy coffee shop felt like home.' },
      { word: 'aroma', definition: '香气，芳香', phonetic: '/əˈroʊmə/', example: 'The aroma of freshly baked bread filled the kitchen.' },
      { word: 'brew', definition: '冲泡（咖啡/茶）', phonetic: '/bruː/', example: 'She brewed a pot of tea for her guests.' },
      { word: 'barista', definition: '咖啡师', phonetic: '/bəˈriːstə/', example: 'The barista made a beautiful latte art.' },
      { word: 'greet', definition: '问候，打招呼', phonetic: '/ɡriːt/', example: 'He greeted everyone with a big smile.' },
      { word: 'medium', definition: '中杯（中等大小）', phonetic: '/ˈmiːdiəm/', example: 'I would like a medium coffee, please.' },
      { word: 'muffin', definition: '松饼', phonetic: '/ˈmʌfɪn/', example: 'She ordered a chocolate chip muffin.' },
    ],
    exercises: [
      {
        type: 'fill_blank',
        question: 'The __________ of freshly brewed coffee filled the air.',
        options: ['aroma', 'muffin', 'barista', 'cozy'],
        answer: 'aroma',
        explanation: 'aroma 意思是"香气"，用来描述咖啡弥漫在空气中的香味。',
      },
      {
        type: 'fill_blank',
        question: 'Could I get oat milk __________ of regular milk?',
        options: ['instead', 'because', 'however', 'although'],
        answer: 'instead',
        explanation: 'instead of 表示"代替"，用于请求用一种东西替代另一种。',
      },
      {
        type: 'ordering',
        question: 'Arrange the dialogue in correct order:',
        items: [
          { id: 'a', text: '"Good morning! What can I get for you?"' },
          { id: 'b', text: '"I\'d like a medium latte, please."' },
          { id: 'c', text: '"Would you like that hot or iced?"' },
          { id: 'd', text: '"I\'ll have it hot, please."' },
        ],
        correctOrder: ['a', 'b', 'c', 'd'],
      },
      {
        type: 'choice',
        question: 'How did Sarah pay for her order?',
        options: ['With cash', 'With a credit card', 'With her phone', 'With a gift card'],
        answer: 'With her phone',
        explanation: '文中说 "Sarah paid with her phone"（Sarah 用手机付款）。',
      },
    ],
  },
  {
    id: 'airport',
    title: 'At the Airport',
    titleCn: '在机场',
    icon: '✈️',
    difficulty: 2,
    category: 'Travel',
    description: 'Navigate airport check-in, security, and boarding in English.',
    passage: `David arrived at the airport two hours before his international flight. He pulled his suitcase to the airline counter for check-in.

"Hello, I have a flight to London. Here's my passport," David said, handing over his blue passport.

The agent scanned it and said, "I see you have a window seat on flight BA2490, departing at 3:15 PM from Gate C12. Would you like to check any luggage?"

"Just this one suitcase, please."

"Alright, place it on the scale... 22 kilograms, that's within the limit. Here's your boarding pass. Security is straight ahead, then follow signs to Gate C12."

After going through security, David found his gate and grabbed a sandwich from a nearby café. He kept checking the departure board for any delays.

"Attention passengers: Flight BA2490 to London is now boarding at Gate C12. Please have your boarding pass and passport ready."

David joined the queue, showed his documents, and walked down the jet bridge onto the plane.`,
    vocabulary: [
      { word: 'check-in', definition: '值机，办理登机手续', phonetic: '/ˈtʃek ɪn/', example: 'Please arrive early for check-in.' },
      { word: 'suitcase', definition: '手提箱，行李箱', phonetic: '/ˈsuːtkeɪs/', example: 'She packed her clothes into a large suitcase.' },
      { word: 'passport', definition: '护照', phonetic: '/ˈpæspɔːrt/', example: 'Don\'t forget to bring your passport.' },
      { word: 'departure', definition: '出发，起飞', phonetic: '/dɪˈpɑːrtʃər/', example: 'The departure time has been delayed by one hour.' },
      { word: 'boarding pass', definition: '登机牌', phonetic: '/ˈbɔːrdɪŋ pæs/', example: 'You need a boarding pass to get on the plane.' },
      { word: 'luggage', definition: '行李', phonetic: '/ˈlʌɡɪdʒ/', example: 'Please do not leave your luggage unattended.' },
      { word: 'gate', definition: '登机口', phonetic: '/ɡeɪt/', example: 'Our flight departs from Gate C12.' },
      { word: 'queue', definition: '队伍，排队', phonetic: '/kjuː/', example: 'There was a long queue at the security checkpoint.' },
    ],
    exercises: [
      {
        type: 'fill_blank',
        question: 'Please place your suitcase on the __________ to weigh it.',
        options: ['scale', 'counter', 'gate', 'bridge'],
        answer: 'scale',
        explanation: 'scale 在这里是"秤"的意思，用于称量行李重量。',
      },
      {
        type: 'fill_blank',
        question: 'The flight is __________ at 3:15 PM from Gate C12.',
        options: ['arriving', 'departing', 'boarding', 'landing'],
        answer: 'departing',
        explanation: 'departing 表示"出发/起飞"，描述航班离开的时间。',
      },
      {
        type: 'choice',
        question: 'How heavy was David\'s suitcase?',
        options: ['20 kilograms', '22 kilograms', '25 kilograms', '30 kilograms'],
        answer: '22 kilograms',
        explanation: '文中说 "22 kilograms, that\'s within the limit"。',
      },
      {
        type: 'ordering',
        question: 'Put David\'s airport journey in order:',
        items: [
          { id: 'a', text: 'Check in at the airline counter' },
          { id: 'b', text: 'Go through security' },
          { id: 'c', text: 'Grab a sandwich at a café' },
          { id: 'd', text: 'Board the plane at Gate C12' },
        ],
        correctOrder: ['a', 'b', 'c', 'd'],
      },
    ],
  },
  {
    id: 'job_interview',
    title: 'A Job Interview',
    titleCn: '求职面试',
    icon: '💼',
    difficulty: 3,
    category: 'Career',
    description: 'Practice common job interview questions and professional vocabulary.',
    passage: `Lisa sat nervously in the waiting room of a tech startup. She was interviewing for a marketing coordinator position. The interviewer, Mr. Chen, opened the door and extended his hand.

"Lisa? Nice to meet you. I'm James Chen, the marketing director. Come on in."

"Thank you for having me, Mr. Chen. I'm really excited about this opportunity," Lisa replied as they walked into a bright meeting room.

"So, tell me a little about yourself and why you're interested in this role."

"Well, I graduated from Beijing University with a degree in Communications. For the past two years, I've been working at a digital agency where I managed social media campaigns for several major brands. I'm passionate about storytelling through digital channels, and I believe my experience in content creation and data analysis would be valuable for your team."

"That sounds great. Can you tell me about a challenging project you handled?"

"Last year, I led a campaign for a new product launch. We had a tight deadline and a limited budget, but by focusing on influencer partnerships and user-generated content, we exceeded our engagement targets by 150%."

"Very impressive. Do you have any questions for us?"

"Yes — what does a typical career growth path look like for someone in this position?"`,
    vocabulary: [
      { word: 'interview', definition: '面试，采访', phonetic: '/ˈɪntərvjuː/', example: 'She prepared thoroughly for the job interview.' },
      { word: 'position', definition: '职位', phonetic: '/pəˈzɪʃən/', example: 'We have an open position for a software engineer.' },
      { word: 'opportunity', definition: '机会', phonetic: '/ˌɑːpərˈtuːnəti/', example: 'This is a great opportunity to grow your career.' },
      { word: 'graduate', definition: '毕业', phonetic: '/ˈɡrædʒuːeɪt/', example: 'He graduated from college last year.' },
      { word: 'campaign', definition: '活动，宣传计划', phonetic: '/kæmˈpeɪn/', example: 'The marketing campaign was a huge success.' },
      { word: 'deadline', definition: '截止日期', phonetic: '/ˈdedlaɪn/', example: 'We need to finish this project before the deadline.' },
      { word: 'partnership', definition: '合作关系，合伙', phonetic: '/ˈpɑːrtnərʃɪp/', example: 'They formed a partnership with a local company.' },
      { word: 'exceed', definition: '超过，超出', phonetic: '/ɪkˈsiːd/', example: 'Our sales exceeded expectations this quarter.' },
      { word: 'growth', definition: '成长，增长', phonetic: '/ɡroʊθ/', example: 'The company has seen rapid growth this year.' },
    ],
    exercises: [
      {
        type: 'fill_blank',
        question: 'I\'m really excited about this __________ to join your team.',
        options: ['opportunity', 'deadline', 'partnership', 'position'],
        answer: 'opportunity',
        explanation: 'opportunity 意思是"机会"，常用于面试中表达对职位的期待。',
      },
      {
        type: 'fill_blank',
        question: 'We had a tight __________ but still delivered the project on time.',
        options: ['campaign', 'deadline', 'growth', 'interview'],
        answer: 'deadline',
        explanation: 'tight deadline 表示"紧迫的截止日期"，是职场常用搭配。',
      },
      {
        type: 'choice',
        question: 'Where did Lisa work before the interview?',
        options: ['A tech startup', 'A university', 'A digital agency', 'A marketing firm'],
        answer: 'A digital agency',
        explanation: 'Lisa 说 "I\'ve been working at a digital agency"（我在一家数字营销公司工作）。',
      },
      {
        type: 'choice',
        question: 'By how much did Lisa\'s campaign exceed engagement targets?',
        options: ['50%', '100%', '150%', '200%'],
        answer: '150%',
        explanation: '文中说 "we exceeded our engagement targets by 150%"。',
      },
    ],
  },
  {
    id: 'doctor_visit',
    title: 'Visiting the Doctor',
    titleCn: '看医生',
    icon: '🏥',
    difficulty: 2,
    category: 'Health',
    description: 'Learn medical vocabulary and how to describe symptoms in English.',
    passage: `Tom hadn't been feeling well for three days. He made an appointment at the local clinic and was now sitting in the doctor's office.

"What seems to be the problem?" Dr. Wang asked.

"I've had a sore throat and a runny nose since Monday. I also feel a bit dizzy sometimes, and I've been coughing at night," Tom described his symptoms.

Dr. Wang nodded. "Let me take your temperature... 38.2 degrees, so you do have a mild fever. Let me check your throat — say 'ahh.' It looks a bit red and swollen. Any allergies I should know about?"

"I'm allergic to penicillin," Tom replied.

"Good to know. I'll prescribe some throat lozenges for the soreness and a nasal spray for the congestion. I'd also recommend getting plenty of rest and drinking warm fluids. If your symptoms don't improve in three days, please come back for a follow-up."

"Should I take any time off work?"

"I'd suggest staying home for at least two days. You're probably contagious, and rest will help you recover faster. I'll write you a sick note."

"Thank you, doctor. I appreciate it."`,
    vocabulary: [
      { word: 'appointment', definition: '预约，约会', phonetic: '/əˈpɔɪntmənt/', example: 'I made an appointment with the dentist.' },
      { word: 'symptom', definition: '症状', phonetic: '/ˈsɪmptəm/', example: 'Fever and cough are common symptoms of the flu.' },
      { word: 'sore throat', definition: '喉咙痛', phonetic: '/sɔːr θroʊt/', example: 'I have a sore throat and can barely speak.' },
      { word: 'dizzy', definition: '头晕的', phonetic: '/ˈdɪzi/', example: 'Standing up too quickly made her feel dizzy.' },
      { word: 'swollen', definition: '肿胀的', phonetic: '/ˈswoʊlən/', example: 'My ankle is swollen after twisting it.' },
      { word: 'allergic', definition: '过敏的', phonetic: '/əˈlɜːrdʒɪk/', example: 'She is allergic to peanuts.' },
      { word: 'prescribe', definition: '开处方', phonetic: '/prɪˈskraɪb/', example: 'The doctor prescribed some medication for the pain.' },
      { word: 'contagious', definition: '有传染性的', phonetic: '/kənˈteɪdʒəs/', example: 'The flu is very contagious — wash your hands frequently.' },
    ],
    exercises: [
      {
        type: 'fill_blank',
        question: 'I\'ve had a __________ throat since Monday.',
        options: ['sore', 'swollen', 'dizzy', 'mild'],
        answer: 'sore',
        explanation: 'sore throat 是固定搭配，意思是"喉咙痛"。',
      },
      {
        type: 'fill_blank',
        question: 'The doctor will __________ some medicine for your symptoms.',
        options: ['prescribe', 'describe', 'subscribe', 'allergic'],
        answer: 'prescribe',
        explanation: 'prescribe 意思是"开处方"，医生给病人开药时使用。',
      },
      {
        type: 'choice',
        question: 'What is Tom allergic to?',
        options: ['Aspirin', 'Penicillin', 'Peanuts', 'Dust'],
        answer: 'Penicillin',
        explanation: 'Tom 说 "I\'m allergic to penicillin"。',
      },
      {
        type: 'ordering',
        question: 'Put the doctor\'s examination steps in order:',
        items: [
          { id: 'a', text: 'Ask about the problem' },
          { id: 'b', text: 'Take temperature' },
          { id: 'c', text: 'Check the throat' },
          { id: 'd', text: 'Ask about allergies' },
        ],
        correctOrder: ['a', 'b', 'c', 'd'],
      },
    ],
  },
  {
    id: 'shopping',
    title: 'Shopping for Clothes',
    titleCn: '买衣服',
    icon: '👕',
    difficulty: 1,
    category: 'Daily Life',
    description: 'Learn how to ask about sizes, try on clothes, and make purchases.',
    passage: `Emma walked into a clothing store looking for a new jacket for the upcoming winter season. A sales assistant approached her.

"Hi there! Are you looking for anything specific?"

"Yes, I'm looking for a warm winter jacket. Something not too bulky," Emma replied.

"Sure! We have some great new arrivals. What size are you?"

"I'm usually a medium, but it depends on the brand."

"Let me show you our most popular styles. This one is water-resistant and comes in three colors — black, navy, and olive green. The fitting rooms are over there if you'd like to try it on."

Emma tried on the olive green one. "I like the color, but do you have this in a slightly larger size? It's a bit tight around the shoulders."

"Let me check... Yes! Here's a size large. How does that feel?"

"Much better! It's really comfortable. How much is it?"

"It's $129, but we have a 20% off promotion this week, so it would be $103.20."

"That's a great deal. I'll take it!"

"Would you like a gift receipt?"

"No thanks, just the regular receipt please."`,
    vocabulary: [
      { word: 'bulky', definition: '笨重的，体积大的', phonetic: '/ˈbʌlki/', example: 'I don\'t want a bulky coat for traveling.' },
      { word: 'water-resistant', definition: '防水的', phonetic: '/ˈwɔːtər rɪˈzɪstənt/', example: 'This water-resistant jacket is perfect for rainy days.' },
      { word: 'fitting room', definition: '试衣间', phonetic: '/ˈfɪtɪŋ ruːm/', example: 'The fitting rooms are at the back of the store.' },
      { word: 'try on', definition: '试穿', phonetic: '/traɪ ɒn/', example: 'Can I try on this dress in a size small?' },
      { word: 'tight', definition: '紧的', phonetic: '/taɪt/', example: 'These shoes are too tight — I need a bigger size.' },
      { word: 'comfortable', definition: '舒适的', phonetic: '/ˈkʌmftərbl/', example: 'This chair is very comfortable.' },
      { word: 'promotion', definition: '促销活动', phonetic: '/prəˈmoʊʃən/', example: 'The store is having a special promotion this weekend.' },
    ],
    exercises: [
      {
        type: 'fill_blank',
        question: 'This jacket is __________ and comes in three colors.',
        options: ['water-resistant', 'tight', 'bulky', 'comfortable'],
        answer: 'water-resistant',
        explanation: 'water-resistant 意思是"防水的"，描述外套的功能特点。',
      },
      {
        type: 'fill_blank',
        question: 'It\'s a bit __________ around the shoulders. Can I try a larger size?',
        options: ['comfortable', 'tight', 'water-resistant', 'bulky'],
        answer: 'tight',
        explanation: 'tight 表示"紧的"，描述衣服穿起来太紧。',
      },
      {
        type: 'choice',
        question: 'How much did Emma pay for the jacket after the discount?',
        options: ['$129', '$103.20', '$89', '$99'],
        answer: '$103.20',
        explanation: '原价 $129 打八折 = $103.20。',
      },
      {
        type: 'choice',
        question: 'What color jacket did Emma buy?',
        options: ['Black', 'Navy', 'Olive green', 'Brown'],
        answer: 'Olive green',
        explanation: 'Emma 试穿了 olive green（橄榄绿）的那件，最终买了下来。',
      },
    ],
  },
  {
    id: 'restaurant',
    title: 'Dinner at a Restaurant',
    titleCn: '餐厅用餐',
    icon: '🍽️',
    difficulty: 1,
    category: 'Daily Life',
    description: 'Master the art of ordering food and handling restaurant situations.',
    passage: `The Zhang family went to a nice Italian restaurant to celebrate their daughter's birthday. The waiter seated them at a table near the window.

"Good evening! Welcome to Bella Italia. Here are your menus. Can I start you off with some drinks?"

Mr. Zhang looked at the menu. "Could we have a bottle of sparkling water and a glass of house red wine, please?"

"Of course. Are you ready to order, or would you like a few minutes?"

Mrs. Zhang said, "We need a few minutes, please. It all looks so good!"

After a few minutes, the waiter returned. "Have you decided?"

"Yes, I'd like the grilled salmon with vegetables," said Mr. Zhang.

"I'll have the mushroom risotto," said Mrs. Zhang. "And could we get a side of garlic bread for the table?"

"Absolutely. And for the birthday girl?"

Their daughter smiled. "Can I have the margherita pizza, please? And could I get extra cheese on it?"

"Great choice! Would you like any dessert? We have a special tiramisu tonight."

"Yes please! But could you bring it with a candle? It's my birthday."

"Of course! We'll make it special."`,
    vocabulary: [
      { word: 'seat', definition: '领座，安排座位', phonetic: '/siːt/', example: 'The hostess seated us by the window.' },
      { word: 'sparkling water', definition: '气泡水', phonetic: '/ˈspɑːrklɪŋ ˈwɔːtər/', example: 'Would you prefer still or sparkling water?' },
      { word: 'house wine', definition: '店酒（餐厅自选酒）', phonetic: '/haʊs waɪn/', example: 'The house wine here is surprisingly good.' },
      { word: 'grilled', definition: '烤的', phonetic: '/ɡrɪld/', example: 'I love grilled chicken with herbs.' },
      { word: 'risotto', definition: '意大利调味饭', phonetic: '/rɪˈzɑːtoʊ/', example: 'The mushroom risotto is our most popular dish.' },
      { word: 'side', definition: '配菜', phonetic: '/saɪd/', example: 'Would you like a side of fries with that?' },
      { word: 'dessert', definition: '甜点', phonetic: '/dɪˈzɜːrt/', example: 'The chocolate cake is the best dessert on the menu.' },
    ],
    exercises: [
      {
        type: 'fill_blank',
        question: 'Could we get a __________ of garlic bread for the table?',
        options: ['side', 'glass', 'bottle', 'piece'],
        answer: 'side',
        explanation: 'a side of... 表示"一份配菜"，餐厅常用表达。',
      },
      {
        type: 'fill_blank',
        question: 'We\'ll make it __________ for the birthday girl!',
        options: ['special', 'delicious', 'expensive', 'ordinary'],
        answer: 'special',
        explanation: 'make it special 意思是"让它变得特别"，常用于庆祝场合。',
      },
      {
        type: 'choice',
        question: 'What did the daughter order?',
        options: ['Grilled salmon', 'Mushroom risotto', 'Margherita pizza', 'Tiramisu'],
        answer: 'Margherita pizza',
        explanation: '女儿说 "Can I have the margherita pizza, please?"',
      },
      {
        type: 'ordering',
        question: 'Put the restaurant experience in order:',
        items: [
          { id: 'a', text: 'Waiter brings menus and takes drink orders' },
          { id: 'b', text: 'Family looks at the menu' },
          { id: 'c', text: 'Waiter takes food orders' },
          { id: 'd', text: 'Order dessert with a candle' },
        ],
        correctOrder: ['a', 'b', 'c', 'd'],
      },
    ],
  },
];

// 获取等级信息
export function getLevelInfo(xp) {
  let currentLevel = LEVELS[0];
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (xp >= LEVELS[i].xpRequired) {
      currentLevel = LEVELS[i];
      break;
    }
  }
  const nextLevel = LEVELS.find(l => l.xpRequired > xp) || null;
  const progress = nextLevel
    ? ((xp - currentLevel.xpRequired) / (nextLevel.xpRequired - currentLevel.xpRequired)) * 100
    : 100;
  return { currentLevel, nextLevel, progress };
}

// 获取今日日期字符串
export function getTodayStr() {
  return new Date().toISOString().split('T')[0];
}

// 检查连续打卡
export function checkStreak(lastDate) {
  if (!lastDate) return 0;
  const today = new Date();
  const last = new Date(lastDate);
  const diffDays = Math.floor((today - last) / (1000 * 60 * 60 * 24));
  if (diffDays <= 1) return diffDays;
  return 0; // 断签
}

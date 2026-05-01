import { Unit, QuestionType, Question } from './types';

export const SYLLABUS: Unit[] = [
  {
    id: 'unit-9',
    number: 9,
    title: 'Unit 9: Oo',
    description: 'Học về âm O và các từ liên quan đến đồ vật trang trí.',
    icon: '⌚',
    vocabulary: [
      { word: 'clocks', meaning: 'những cái đồng hồ', imageUrl: 'https://images.unsplash.com/photo-1508962914676-139429e56988?auto=format&fit=crop&q=80&w=200' },
      { word: 'locks', meaning: 'những cái ổ khóa', imageUrl: 'https://images.unsplash.com/photo-1510255562143-6c70308d986e?auto=format&fit=crop&q=80&w=200' },
      { word: 'mops', meaning: 'những cái chổi lau nhà', imageUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=200' },
      { word: 'pots', meaning: 'những cái nồi', imageUrl: 'https://images.unsplash.com/photo-1584281722572-96cd1808465d?auto=format&fit=crop&q=80&w=200' },
    ],
    sentences: [
      { english: 'How many clocks?', vietnamese: 'Có bao nhiêu cái đồng hồ?' },
    ],
  },
  {
    id: 'unit-10',
    number: 10,
    title: 'Unit 10: Mm',
    description: 'Khám phá loài vật và trái cây với âm M.',
    icon: '🐒',
    vocabulary: [
      { word: 'mango', meaning: 'quả xoài', imageUrl: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&q=80&w=200' },
      { word: 'mother', meaning: 'mẹ', imageUrl: 'https://images.unsplash.com/photo-1536640712247-c575393a86ac?auto=format&fit=crop&q=80&w=200' },
      { word: 'mouse', meaning: 'con chuột', imageUrl: 'https://images.unsplash.com/photo-1425082661705-1834bfd09dca?auto=format&fit=crop&q=80&w=200' },
      { word: 'monkey', meaning: 'con khỉ', imageUrl: 'https://images.unsplash.com/photo-1540573133985-87b6da6d54a9?auto=format&fit=crop&q=80&w=200' },
    ],
    sentences: [
      { english: "That's a mango.", vietnamese: 'Kia là một quả xoài.' },
    ],
  },
  {
    id: 'unit-11',
    number: 11,
    title: 'Unit 11: Uu',
    description: 'Tìm hiểu về phương tiện và hoạt động ban ngày.',
    icon: '☀️',
    vocabulary: [
      { word: 'sun', meaning: 'mặt trời', imageUrl: 'https://images.unsplash.com/photo-1485244126166-398fe9f4cb77?auto=format&fit=crop&q=80&w=200' },
      { word: 'truck', meaning: 'xe tải', imageUrl: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=200' },
      { word: 'bus', meaning: 'xe buýt', imageUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=200' },
      { word: 'running', meaning: 'đang chạy', imageUrl: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&q=80&w=200' },
    ],
    sentences: [
      { english: "He's running.", vietnamese: 'Anh ấy đang chạy.' },
      { english: "She's running.", vietnamese: 'Chị ấy đang chạy.' },
    ],
  },
  {
    id: 'unit-12',
    number: 12,
    title: 'Unit 12: Ll',
    description: 'Thiên nhiên tươi đẹp với âm L.',
    icon: '🍃',
    vocabulary: [
      { word: 'lake', meaning: 'cái hồ', imageUrl: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=200' },
      { word: 'leaf', meaning: 'chiếc lá', imageUrl: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=200' },
      { word: 'lemons', meaning: 'những quả chanh', imageUrl: 'https://images.unsplash.com/photo-1568569350062-ebad05c90fe3?auto=format&fit=crop&q=80&w=200' },
      { word: 'Lucy', meaning: 'Bạn Lucy', imageUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200' },
    ],
    sentences: [
      { english: 'Look at Lucy.', vietnamese: 'Hãy nhìn Lucy.' },
      { english: 'Look at the leaf.', vietnamese: 'Hãy nhìn chiếc lá.' },
    ],
  },
  {
    id: 'unit-13',
    number: 13,
    title: 'Unit 13: Nn',
    description: 'Thức ăn ngon lành với âm N.',
    icon: '🍜',
    vocabulary: [
      { word: 'nuts', meaning: 'những hạt đậu', imageUrl: 'https://images.unsplash.com/photo-1533630666245-564593457585?auto=format&fit=crop&q=80&w=200' },
      { word: 'noodle', meaning: 'mì tôm', imageUrl: 'https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&q=80&w=200' },
      { word: 'bananas', meaning: 'những quả chuối', imageUrl: 'https://images.unsplash.com/photo-1481349518771-20055b2a7b24?auto=format&fit=crop&q=80&w=200' },
      { word: 'Nick', meaning: 'Bạn Nick', imageUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200' },
    ],
    sentences: [
      { english: "He's having nuts.", vietnamese: 'Anh ấy đang ăn những hạt đậu.' },
      { english: "She's having noodles.", vietnamese: 'Chị ấy đang ăn mì tôm.' },
    ],
  },
  {
    id: 'unit-14',
    number: 14,
    title: 'Unit 14: Tt',
    description: 'Đồ chơi và muôn thú với âm T.',
    icon: '🧸',
    vocabulary: [
      { word: 'teddy bear', meaning: 'gấu bông', imageUrl: 'https://images.unsplash.com/photo-1559454403-b8fb88521f11?auto=format&fit=crop&q=80&w=200' },
      { word: 'tiger', meaning: 'con hổ', imageUrl: 'https://images.unsplash.com/photo-1508051390432-671c6dd65f12?auto=format&fit=crop&q=80&w=200' },
      { word: 'top', meaning: 'con quay', imageUrl: 'https://images.unsplash.com/photo-1611604543598-f2913e2bb97f?auto=format&fit=crop&q=80&w=200' },
      { word: 'turtle', meaning: 'con rùa', imageUrl: 'https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?auto=format&fit=crop&q=80&w=200' },
    ],
    sentences: [
      { english: 'I can see a teddy bear.', vietnamese: 'Mình có thể nhìn thấy một con gấu bông.' },
    ],
  },
  {
    id: 'unit-15',
    number: 15,
    title: 'Unit 15: Ff',
    description: 'Gia đình và cơ thể với âm F.',
    icon: '🦶',
    vocabulary: [
      { word: 'foot', meaning: 'bàn chân', imageUrl: 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&q=80&w=200' },
      { word: 'face', meaning: 'khuôn mặt', imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200' },
      { word: 'football', meaning: 'quả bóng đá', imageUrl: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=200' },
      { word: 'father', meaning: 'bố', imageUrl: 'https://images.unsplash.com/photo-1491013516836-7ad643ee175e?auto=format&fit=crop&q=80&w=200' },
    ],
    sentences: [
      { english: 'Point to your foot.', vietnamese: 'Hãy chỉ vào bàn chân của bạn.' },
    ],
  },
  {
    id: 'unit-16',
    number: 16,
    title: 'Unit 16: Ww',
    description: 'Thế giới quanh ta với âm W.',
    icon: '🪟',
    vocabulary: [
      { word: 'window', meaning: 'cửa sổ', imageUrl: 'https://images.unsplash.com/photo-1503708928676-1cb796a0891e?auto=format&fit=crop&q=80&w=200' },
      { word: 'washing', meaning: 'đang rửa/giặt', imageUrl: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&q=80&w=200' },
      { word: 'water', meaning: 'nước', imageUrl: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&q=80&w=200' },
      { word: 'Wendy', meaning: 'Bạn Wendy', imageUrl: 'https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&q=80&w=200' },
    ],
    sentences: [
      { english: 'How many windows can you see?', vietnamese: 'Bạn có thể nhìn thấy bao nhiêu cái cửa sổ?' },
      { english: 'I can see six.', vietnamese: 'Mình có thể nhìn thấy 6 cái.' },
    ],
  },
];

export const DEMO_QUESTIONS: Question[] = SYLLABUS.flatMap(unit => [
  {
    id: `q-${unit.id}-1`,
    unitId: unit.id,
    type: QuestionType.IMAGE_MATCHING,
    prompt: `Đâu là từ đúng cho hình ảnh này: ${unit.vocabulary[0].meaning}?`,
    content: unit.vocabulary[0].imageUrl,
    options: unit.vocabulary.map(v => ({ id: v.word, text: v.word })),
    correctAnswer: unit.vocabulary[0].word,
    explanation: `${unit.vocabulary[0].word} có nghĩa là ${unit.vocabulary[0].meaning}.`,
    difficulty: 'easy',
  },
  {
    id: `q-${unit.id}-2`,
    unitId: unit.id,
    type: QuestionType.MULTIPLE_CHOICE,
    prompt: `Chọn nghĩa của từ "${unit.vocabulary[1].word}":`,
    options: unit.vocabulary.map(v => ({ id: v.meaning, text: v.meaning })),
    correctAnswer: unit.vocabulary[1].meaning,
    explanation: `Chính xác! ${unit.vocabulary[1].word} nghĩa là ${unit.vocabulary[1].meaning}.`,
    difficulty: 'medium',
  }
]);

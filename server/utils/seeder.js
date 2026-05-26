require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const Student = require('../models/Student');
const Teacher = require('../models/Teacher');
const Subject = require('../models/Subject');
const Level = require('../models/Level');
const Question = require('../models/Question');
const Progress = require('../models/Progress');

const connectDB = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('✅ MongoDB connected for seeding');
};

// ─── Subject Data ─────────────────────────────────────────────────────────────
const subjectsData = [
  {
    name: 'Maths',
    nameHindi: 'गणित',
    slug: 'maths',
    description: 'Numbers, arithmetic, shapes and patterns',
    descriptionHindi: 'संख्याएं, अंकगणित, आकृतियां और पैटर्न',
    icon: '🔢',
    color: '#f59e0b',
    colorLight: '#fef3c7',
  },
  {
    name: 'Science',
    nameHindi: 'विज्ञान',
    slug: 'science',
    description: 'Plants, animals, earth and space',
    descriptionHindi: 'पौधे, जानवर, पृथ्वी और अंतरिक्ष',
    icon: '🔬',
    color: '#10b981',
    colorLight: '#d1fae5',
  },
  {
    name: 'English',
    nameHindi: 'अंग्रेज़ी',
    slug: 'english',
    description: 'Words, letters, reading and writing',
    descriptionHindi: 'शब्द, अक्षर, पढ़ना और लिखना',
    icon: '📖',
    color: '#6366f1',
    colorLight: '#e0e7ff',
  },
  {
    name: 'Social Science',
    nameHindi: 'सामाजिक विज्ञान',
    slug: 'social-science',
    description: 'History, geography and civics',
    descriptionHindi: 'इतिहास, भूगोल और नागरिक शास्त्र',
    icon: '🗺️',
    color: '#ec4899',
    colorLight: '#fce7f3',
  },
];

// ─── Question Generator ────────────────────────────────────────────────────────
const generateMathsQuestions = (classLevel, levelNumber) => {
  const questions = [];
  
  if (classLevel <= 2) {
    const nums = [
      { a: 2, b: 3, type: 'mcq' },
      { a: 5, b: 4, type: 'fill-blank' },
      { a: 7, b: 2, type: 'mcq' },
      { a: 4, b: 6, type: 'drag-drop' },
      { a: 3, b: 8, type: 'fill-blank' },
    ];
    nums.forEach((n, i) => {
      const ans = levelNumber % 2 === 0 ? n.a * n.b : n.a + n.b;
      const op = levelNumber % 2 === 0 ? '×' : '+';
      questions.push({
        type: n.type,
        content: `${n.a} ${op} ${n.b} = ?`,
        contentHindi: `${n.a} ${op} ${n.b} = ?`,
        options: n.type === 'mcq' ? [
          { id: 'a', text: String(ans), textHindi: String(ans) },
          { id: 'b', text: String(ans + 1), textHindi: String(ans + 1) },
          { id: 'c', text: String(ans - 1), textHindi: String(ans - 1) },
          { id: 'd', text: String(ans + 2), textHindi: String(ans + 2) },
        ] : n.type === 'drag-drop' ? [
          { id: '1', text: String(ans) },
          { id: '2', text: String(n.a) },
          { id: '3', text: String(n.b) },
          { id: '4', text: String(ans + 3) },
        ] : [],
        correctAnswer: n.type === 'drag-drop' ? '1' : String(ans),
        difficulty: classLevel <= 1 ? 'easy' : 'medium',
        points: 10,
        orderIndex: i,
      });
    });
  } else {
    const base = classLevel * levelNumber;
    const questionsRaw = [
      { content: `${base + 5} × ${classLevel} = ?`, answer: String((base + 5) * classLevel) },
      { content: `${base * 2} ÷ ${classLevel} = ?`, answer: String(base * 2 / classLevel) },
      { content: `What is the area of a rectangle ${classLevel}cm × ${levelNumber + 2}cm?`, answer: String(classLevel * (levelNumber + 2)) + ' sq cm' },
      { content: `${base + 10} - ${levelNumber * 3} = ?`, answer: String(base + 10 - levelNumber * 3) },
      { content: `If you have ${base} apples and eat ${levelNumber}, how many remain?`, answer: String(base - levelNumber) },
    ];
    questionsRaw.forEach((q, i) => {
      const correctAns = q.answer;
      const fakeAns = [String(parseInt(correctAns) + 5), String(parseInt(correctAns) - 3), String(parseInt(correctAns) + 10)];
      questions.push({
        type: i % 2 === 0 ? 'mcq' : 'fill-blank',
        content: q.content,
        contentHindi: q.content,
        options: i % 2 === 0 ? [
          { id: 'a', text: correctAns, textHindi: correctAns },
          { id: 'b', text: fakeAns[0], textHindi: fakeAns[0] },
          { id: 'c', text: fakeAns[1], textHindi: fakeAns[1] },
          { id: 'd', text: fakeAns[2], textHindi: fakeAns[2] },
        ] : [],
        correctAnswer: correctAns,
        difficulty: classLevel <= 4 ? 'easy' : classLevel <= 6 ? 'medium' : 'hard',
        points: 10 * classLevel,
        orderIndex: i,
      });
    });
  }
  return questions;
};

const generateScienceQuestions = (classLevel, levelNumber) => {
  const allQuestions = [
    {
      content: 'Which part of a plant makes food using sunlight?',
      contentHindi: 'पौधे का कौन सा भाग सूर्य की रोशनी से भोजन बनाता है?',
      options: [
        { id: 'a', text: 'Leaves', textHindi: 'पत्तियां' },
        { id: 'b', text: 'Roots', textHindi: 'जड़ें' },
        { id: 'c', text: 'Stem', textHindi: 'तना' },
        { id: 'd', text: 'Flowers', textHindi: 'फूल' },
      ],
      correctAnswer: 'a',
    },
    {
      content: 'Which animal gives us milk?',
      contentHindi: 'कौन सा जानवर हमें दूध देता है?',
      options: [
        { id: 'a', text: 'Dog', textHindi: 'कुत्ता' },
        { id: 'b', text: 'Cow', textHindi: 'गाय' },
        { id: 'c', text: 'Eagle', textHindi: 'बाज़' },
        { id: 'd', text: 'Fish', textHindi: 'मछली' },
      ],
      correctAnswer: 'b',
    },
    {
      content: 'What do plants need to make their own food?',
      contentHindi: 'पौधों को अपना भोजन बनाने के लिए क्या चाहिए?',
      options: [
        { id: 'a', text: 'Sunlight, water, and carbon dioxide', textHindi: 'सूर्य प्रकाश, पानी और कार्बन डाइऑक्साइड' },
        { id: 'b', text: 'Only water', textHindi: 'केवल पानी' },
        { id: 'c', text: 'Milk and sugar', textHindi: 'दूध और चीनी' },
        { id: 'd', text: 'Sand and salt', textHindi: 'रेत और नमक' },
      ],
      correctAnswer: 'a',
    },
    {
      content: 'How many bones are in the human body?',
      contentHindi: 'मानव शरीर में कितनी हड्डियां होती हैं?',
      options: [
        { id: 'a', text: '100', textHindi: '100' },
        { id: 'b', text: '206', textHindi: '206' },
        { id: 'c', text: '350', textHindi: '350' },
        { id: 'd', text: '500', textHindi: '500' },
      ],
      correctAnswer: 'b',
    },
    {
      content: 'The Sun is a...',
      contentHindi: 'सूर्य एक है...',
      options: [
        { id: 'a', text: 'Planet', textHindi: 'ग्रह' },
        { id: 'b', text: 'Moon', textHindi: 'चंद्रमा' },
        { id: 'c', text: 'Star', textHindi: 'तारा' },
        { id: 'd', text: 'Comet', textHindi: 'धूमकेतु' },
      ],
      correctAnswer: 'c',
    },
  ];

  return allQuestions.map((q, i) => ({
    ...q,
    type: 'mcq',
    difficulty: classLevel <= 3 ? 'easy' : 'medium',
    points: 10,
    orderIndex: i,
  }));
};

const generateEnglishQuestions = (classLevel, levelNumber) => {
  const questions = [
    {
      type: 'match',
      content: 'Match the word with its meaning: "Happy"',
      contentHindi: '"Happy" शब्द का अर्थ मिलाएं',
      options: [
        { id: 'a', text: 'Joyful', textHindi: 'प्रसन्न' },
        { id: 'b', text: 'Sad', textHindi: 'दुखी' },
        { id: 'c', text: 'Angry', textHindi: 'गुस्सा' },
        { id: 'd', text: 'Tired', textHindi: 'थका हुआ' },
      ],
      correctAnswer: 'a',
      difficulty: 'easy',
      points: 10,
      orderIndex: 0,
    },
    {
      type: 'fill-blank',
      content: 'The cat sat on the ___.',
      contentHindi: 'बिल्ली ___ पर बैठी।',
      options: [
        { id: 'a', text: 'mat', textHindi: 'चटाई' },
        { id: 'b', text: 'sky', textHindi: 'आकाश' },
        { id: 'c', text: 'fish', textHindi: 'मछली' },
        { id: 'd', text: 'tree', textHindi: 'पेड़' },
      ],
      correctAnswer: 'a',
      difficulty: 'easy',
      points: 10,
      orderIndex: 1,
    },
    {
      type: 'mcq',
      content: 'Which of these is a verb (action word)?',
      contentHindi: 'इनमें से कौन सा क्रिया (कार्य शब्द) है?',
      options: [
        { id: 'a', text: 'Run', textHindi: 'दौड़ना' },
        { id: 'b', text: 'Apple', textHindi: 'सेब' },
        { id: 'c', text: 'Blue', textHindi: 'नीला' },
        { id: 'd', text: 'House', textHindi: 'घर' },
      ],
      correctAnswer: 'a',
      difficulty: 'easy',
      points: 10,
      orderIndex: 2,
    },
    {
      type: 'fill-blank',
      content: 'Complete the word: B _ _ K (a thing we read)',
      contentHindi: 'शब्द पूरा करें: B _ _ K (एक चीज़ जो हम पढ़ते हैं)',
      options: [],
      correctAnswer: 'BOOK',
      difficulty: classLevel <= 3 ? 'easy' : 'medium',
      points: 10,
      orderIndex: 3,
    },
    {
      type: 'match',
      content: 'Match: Opposite of "Big"',
      contentHindi: '"Big" का विपरीत मिलाएं',
      options: [
        { id: 'a', text: 'Small', textHindi: 'छोटा' },
        { id: 'b', text: 'Huge', textHindi: 'विशाल' },
        { id: 'c', text: 'Tall', textHindi: 'लंबा' },
        { id: 'd', text: 'Wide', textHindi: 'चौड़ा' },
      ],
      correctAnswer: 'a',
      difficulty: 'easy',
      points: 10,
      orderIndex: 4,
    },
  ];
  return questions;
};

const generateSocialScienceQuestions = (classLevel, levelNumber) => {
  const questions = [
    {
      type: 'true-false',
      content: 'India is the largest country in the world.',
      contentHindi: 'भारत दुनिया का सबसे बड़ा देश है।',
      options: [
        { id: 'true', text: 'True', textHindi: 'सच' },
        { id: 'false', text: 'False', textHindi: 'झूठ' },
      ],
      correctAnswer: 'false',
      difficulty: 'easy',
      points: 10,
      orderIndex: 0,
    },
    {
      type: 'mcq',
      content: 'What is the national bird of India?',
      contentHindi: 'भारत का राष्ट्रीय पक्षी क्या है?',
      options: [
        { id: 'a', text: 'Sparrow', textHindi: 'गौरैया' },
        { id: 'b', text: 'Eagle', textHindi: 'बाज' },
        { id: 'c', text: 'Peacock', textHindi: 'मोर' },
        { id: 'd', text: 'Parrot', textHindi: 'तोता' },
      ],
      correctAnswer: 'c',
      difficulty: 'easy',
      points: 10,
      orderIndex: 1,
    },
    {
      type: 'mcq',
      content: 'Which is the capital of India?',
      contentHindi: 'भारत की राजधानी कौन सी है?',
      options: [
        { id: 'a', text: 'Mumbai', textHindi: 'मुंबई' },
        { id: 'b', text: 'New Delhi', textHindi: 'नई दिल्ली' },
        { id: 'c', text: 'Kolkata', textHindi: 'कोलकाता' },
        { id: 'd', text: 'Chennai', textHindi: 'चेन्नई' },
      ],
      correctAnswer: 'b',
      difficulty: 'easy',
      points: 10,
      orderIndex: 2,
    },
    {
      type: 'true-false',
      content: 'The Ganga is a river in India.',
      contentHindi: 'गंगा भारत में एक नदी है।',
      options: [
        { id: 'true', text: 'True', textHindi: 'सच' },
        { id: 'false', text: 'False', textHindi: 'झूठ' },
      ],
      correctAnswer: 'true',
      difficulty: 'easy',
      points: 10,
      orderIndex: 3,
    },
    {
      type: 'mcq',
      content: 'Who was the first Prime Minister of India?',
      contentHindi: 'भारत के पहले प्रधानमंत्री कौन थे?',
      options: [
        { id: 'a', text: 'Mahatma Gandhi', textHindi: 'महात्मा गांधी' },
        { id: 'b', text: 'Sardar Patel', textHindi: 'सरदार पटेल' },
        { id: 'c', text: 'Jawaharlal Nehru', textHindi: 'जवाहरलाल नेहरू' },
        { id: 'd', text: 'B.R. Ambedkar', textHindi: 'भीमराव अंबेडकर' },
      ],
      correctAnswer: 'c',
      difficulty: 'easy',
      points: 10,
      orderIndex: 4,
    },
  ];
  return questions;
};

const getQuestionGenerator = (subjectName) => {
  switch (subjectName) {
    case 'Maths': return generateMathsQuestions;
    case 'Science': return generateScienceQuestions;
    case 'English': return generateEnglishQuestions;
    case 'Social Science': return generateSocialScienceQuestions;
    default: return generateScienceQuestions;
  }
};

const levelTitles = {
  Maths: [
    { en: 'Number World', hi: 'संख्या की दुनिया' },
    { en: 'Count and Calculate', hi: 'गिनो और हिसाब करो' },
    { en: 'Shapes and Patterns', hi: 'आकृतियां और पैटर्न' },
  ],
  Science: [
    { en: 'World of Plants', hi: 'पौधों की दुनिया' },
    { en: 'Amazing Animals', hi: 'अद्भुत जानवर' },
    { en: 'Our Earth', hi: 'हमारी धरती' },
  ],
  English: [
    { en: 'Letter Land', hi: 'अक्षरों की भूमि' },
    { en: 'Word Magic', hi: 'शब्द जादू' },
    { en: 'Story Time', hi: 'कहानी का समय' },
  ],
  'Social Science': [
    { en: 'My Country India', hi: 'मेरा देश भारत' },
    { en: 'Our Heroes', hi: 'हमारे नायक' },
    { en: 'Maps and Places', hi: 'नक्शे और स्थान' },
  ],
};

// ─── Main Seed Function ────────────────────────────────────────────────────────
const seed = async () => {
  await connectDB();
  
  // Clear all collections
  await Promise.all([
    Student.deleteMany({}),
    Teacher.deleteMany({}),
    Subject.deleteMany({}),
    Level.deleteMany({}),
    Question.deleteMany({}),
    Progress.deleteMany({}),
  ]);
  console.log('🗑️  Cleared existing data');

  // Create subjects
  const subjects = await Subject.insertMany(subjectsData);
  console.log(`✅ Created ${subjects.length} subjects`);

  // Create levels and questions for each subject and class
  const CLASSES = [1, 2, 3, 4, 5, 6, 7, 8];
  const LEVELS_PER_CLASS = 3;

  let totalLevels = 0;
  let totalQuestions = 0;

  for (const subject of subjects) {
    const generateQs = getQuestionGenerator(subject.name);
    const titles = levelTitles[subject.name] || levelTitles['Science'];

    for (const classLevel of CLASSES) {
      let previousLevelId = null;

      for (let ln = 1; ln <= LEVELS_PER_CLASS; ln++) {
        const titleData = titles[(ln - 1) % titles.length];
        const level = await Level.create({
          subject: subject.name,
          subjectId: subject._id,
          classLevel,
          levelNumber: ln,
          title: `${titleData.en} ${ln}`,
          titleHindi: `${titleData.hi} ${ln}`,
          description: `Level ${ln} of ${subject.name} for Class ${classLevel}`,
          descriptionHindi: `कक्षा ${classLevel} के लिए ${subject.nameHindi} का स्तर ${ln}`,
          unlockCondition: {
            minStarsRequired: ln === 1 ? 0 : 1,
            previousLevelId: previousLevelId,
          },
          xpReward: 50 * ln * classLevel,
          questionCount: 5,
          gameType: subject.name === 'Maths' ? (ln % 2 === 0 ? 'fill-blank' : 'drag-drop') :
                    subject.name === 'Science' ? 'mcq' :
                    subject.name === 'English' ? 'match' : 'true-false',
        });

        previousLevelId = level._id;
        totalLevels++;

        const questionsData = generateQs(classLevel, ln);
        const questionsToInsert = questionsData.map(q => ({
          ...q,
          levelId: level._id,
          subject: subject.name,
          classLevel,
        }));

        await Question.insertMany(questionsToInsert);
        totalQuestions += questionsToInsert.length;
      }

      // Update subject's totalLevels
      await Subject.findByIdAndUpdate(subject._id, {
        $inc: { totalLevels: LEVELS_PER_CLASS },
      });
    }
  }

  console.log(`✅ Created ${totalLevels} levels with ${totalQuestions} questions`);

  // Create demo teacher
  const teacher = await Teacher.create({
    name: 'Demo Teacher',
    email: 'teacher@gyanplay.in',
    password: 'teacher123',
    assignedClasses: [1, 2, 3, 4, 5],
    isAdmin: true,
  });
  console.log(`✅ Created teacher: ${teacher.email} / password: teacher123`);

  // Create demo students
  const demoStudents = [
    { name: 'Arjun', pin: '1234', classLevel: 3, xp: 450, streak: 5, totalStars: 9 },
    { name: 'Priya', pin: '2345', classLevel: 3, xp: 380, streak: 3, totalStars: 7 },
    { name: 'Ravi', pin: '3456', classLevel: 3, xp: 320, streak: 2, totalStars: 6 },
    { name: 'Meena', pin: '4567', classLevel: 3, xp: 280, streak: 1, totalStars: 5 },
    { name: 'Suresh', pin: '5678', classLevel: 5, xp: 600, streak: 7, totalStars: 12 },
    { name: 'Kavitha', pin: '6789', classLevel: 5, xp: 520, streak: 4, totalStars: 10 },
    { name: 'Amit', pin: '1111', classLevel: 1, xp: 100, streak: 1, totalStars: 2 },
    { name: 'Demo Student', pin: '0000', classLevel: 3, xp: 200, streak: 2, totalStars: 4 },
  ];

  // Hash PINs manually before bulk insert (pre-save hook not called on insertMany)
  for (const s of demoStudents) {
    const student = new Student(s);
    await student.save(); // This triggers the pre-save hook
  }
  
  console.log(`✅ Created ${demoStudents.length} demo students`);
  console.log('\n📌 Demo Login Credentials:');
  console.log('   Student: Name="Demo Student", Class=3, PIN=0000');
  console.log('   Teacher: teacher@gyanplay.in / teacher123');
  console.log('\n🎉 Database seeded successfully!');
  
  await mongoose.connection.close();
  process.exit(0);
};

seed().catch((err) => {
  console.error('❌ Seed failed:', err);
  process.exit(1);
});

// Quiz data: 5 questions for each subject in 6 languages
const quizData = {
  mathematics: {
    en: [
      {
        question: "What is the value of π (pi) up to 2 decimal places?",
        options: ["3.14", "3.16", "3.12", "3.18"],
        answer: 0,
      },
      {
        question: "What is 15% of 200?",
        options: ["25", "30", "35", "40"],
        answer: 1,
      },
      {
        question: "What is the square root of 144?",
        options: ["10", "11", "12", "13"],
        answer: 2,
      },
      {
        question: "What is the sum of angles in a triangle?",
        options: ["90 degrees", "180 degrees", "270 degrees", "360 degrees"],
        answer: 1,
      },
      {
        question: "What is 7 × 8?",
        options: ["54", "56", "58", "64"],
        answer: 1,
      },
    ],
    kn: [
      {
        question: "π (ಪೈ) ನ ಬೆಲೆ 2 ದಶಮಾಂಶ ಸ್ಥಾನಗಳವರೆಗೆ ಎಷ್ಟು?",
        options: ["3.14", "3.16", "3.12", "3.18"],
        answer: 0,
      },
      {
        question: "200 ರಲ್ಲಿ 15% ಎಷ್ಟು?",
        options: ["25", "30", "35", "40"],
        answer: 1,
      },
      {
        question: "144 ರ ವರ್ಗಮೂಲ ಎಷ್ಟು?",
        options: ["10", "11", "12", "13"],
        answer: 2,
      },
      {
        question: "ತ್ರಿಕೋನದ ಕೋನಗಳ ಮೊತ್ತ ಎಷ್ಟು?",
        options: ["90 ಡಿಗ್ರಿ", "180 ಡಿಗ್ರಿ", "270 ಡಿಗ್ರಿ", "360 ಡಿಗ್ರಿ"],
        answer: 1,
      },
      {
        question: "7 × 8 ಎಷ್ಟು?",
        options: ["54", "56", "58", "64"],
        answer: 1,
      },
    ],
    te: {
      question: "π (పై) విలువ 2 దశాంశ స్థానాల వరకు ఎంత?",
      options: ["3.14", "3.16", "3.12", "3.18"],
      answer: 0,
    },
    ta: {
      question: "π (பை) இன் மதிப்பு 2 தசம இடங்கள் வரை என்ன?",
      options: ["3.14", "3.16", "3.12", "3.18"],
      answer: 0,
    },
    hi: {
      question: "π (पाई) का मान 2 दशमलव स्थानों तक क्या है?",
      options: ["3.14", "3.16", "3.12", "3.18"],
      answer: 0,
    },
    ml: {
      question: "π (പൈ) ന്റെ മൂല്യം 2 ദശാംശ സ്ഥാനങ്ങൾ വരെ എത്ര?",
      options: ["3.14", "3.16", "3.12", "3.18"],
      answer: 0,
    },
  },
  science: {
    en: [
      {
        question: "What is the chemical symbol for water?",
        options: ["H2O", "CO2", "O2", "NaCl"],
        answer: 0,
      },
      {
        question: "Which planet is known as the Red Planet?",
        options: ["Venus", "Mars", "Jupiter", "Saturn"],
        answer: 1,
      },
      {
        question: "What is the powerhouse of the cell?",
        options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi body"],
        answer: 2,
      },
      {
        question: "What gas do plants absorb from the atmosphere?",
        options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
        answer: 2,
      },
      {
        question: "What is the speed of light approximately?",
        options: ["300,000 km/s", "150,000 km/s", "500,000 km/s", "100,000 km/s"],
        answer: 0,
      },
    ],
    kn: [
      {
        question: "ನೀರಿನ ರಾಸಾಯನಿಕ ಸಂಕೇತ ಯಾವುದು?",
        options: ["H2O", "CO2", "O2", "NaCl"],
        answer: 0,
      },
      {
        question: "ಯಾವ ಗ್ರಹವನ್ನು ಕೆಂಪು ಗ್ರಹ ಎಂದು ಕರೆಯುತ್ತಾರೆ?",
        options: ["ಶುಕ್ರ", "ಮಂಗಳ", "ಗುರು", "ಶನಿ"],
        answer: 1,
      },
      {
        question: "ಜೀವಕೋಶದ ಶಕ್ತಿ ಕೇಂದ್ರ ಯಾವುದು?",
        options: ["ನ್ಯೂಕ್ಲಿಯಸ್", "ರೈಬೋಸೋಮ್", "ಮೈಟೋಕಾಂಡ್ರಿಯಾ", "ಗಾಲ್ಗಿ ದೇಹ"],
        answer: 2,
      },
      {
        question: "ಸಸ್ಯಗಳು ವಾತಾವರಣದಿಂದ ಯಾವ ಅನಿಲವನ್ನು ಹೀರಿಕೊಳ್ಳುತ್ತವೆ?",
        options: ["ಆಮ್ಲಜನಕ", "ಸಾರಜನಕ", "ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್", "ಹೈಡ್ರೋಜನ್"],
        answer: 2,
      },
      {
        question: "ಬೆಳಕಿನ ವೇಗ ಸರಿಸುಮಾರು ಎಷ್ಟು?",
        options: ["300,000 km/s", "150,000 km/s", "500,000 km/s", "100,000 km/s"],
        answer: 0,
      },
    ],
    te: {
      question: "నీటి రసాయన చిహ్నం ఏమిటి?",
      options: ["H2O", "CO2", "O2", "NaCl"],
      answer: 0,
    },
    ta: {
      question: "நீரின் வேதியியல் குறியீடு என்ன?",
      options: ["H2O", "CO2", "O2", "NaCl"],
      answer: 0,
    },
    hi: {
      question: "पानी का रासायनिक प्रतीक क्या है?",
      options: ["H2O", "CO2", "O2", "NaCl"],
      answer: 0,
    },
    ml: {
      question: "ജലത്തിന്റെ രാസ ചിഹ്നം എന്താണ്?",
      options: ["H2O", "CO2", "O2", "NaCl"],
      answer: 0,
    },
  },
  english: {
    en: [
      {
        question: "Which word is a synonym for 'happy'?",
        options: ["Sad", "Joyful", "Angry", "Tired"],
        answer: 1,
      },
      {
        question: "What is the plural form of 'child'?",
        options: ["Childs", "Childes", "Children", "Child"],
        answer: 2,
      },
      {
        question: "Which sentence is grammatically correct?",
        options: [
          "She go to school",
          "She goes to school",
          "She going to school",
          "She gone to school",
        ],
        answer: 1,
      },
      {
        question: "What is the opposite of 'ancient'?",
        options: ["Old", "Modern", "Historic", "Antique"],
        answer: 1,
      },
      {
        question: "Which word is a noun?",
        options: ["Run", "Beautiful", "Book", "Quickly"],
        answer: 2,
      },
    ],
    kn: [
      {
        question: "'happy' ಗೆ ಸಮಾನಾರ್ಥಕ ಪದ ಯಾವುದು?",
        options: ["ದುಃಖ", "ಸಂತೋಷ", "ಕೋಪ", "ದಣಿವು"],
        answer: 1,
      },
      {
        question: "'child' ನ ಬಹುವಚನ ರೂಪ ಯಾವುದು?",
        options: ["Childs", "Childes", "Children", "Child"],
        answer: 2,
      },
      {
        question: "ಯಾವ ವಾಕ್ಯ ವ್ಯಾಕರಣದ ಪ್ರಕಾರ ಸರಿಯಾಗಿದೆ?",
        options: [
          "She go to school",
          "She goes to school",
          "She going to school",
          "She gone to school",
        ],
        answer: 1,
      },
      {
        question: "'ancient' ನ ವಿರುದ್ಧ ಪದ ಯಾವುದು?",
        options: ["ಹಳೆಯ", "ಆಧುನಿಕ", "ಐತಿಹಾಸಿಕ", "ಪ್ರಾಚೀನ"],
        answer: 1,
      },
      {
        question: "ಯಾವ ಪದ ನಾಮಪದವಾಗಿದೆ?",
        options: ["ಓಡು", "ಸುಂದರ", "ಪುಸ್ತಕ", "ವೇಗವಾಗಿ"],
        answer: 2,
      },
    ],
    te: {
      question: "'happy' కి పర్యాయపదం ఏది?",
      options: ["విచారం", "ఆనందం", "కోపం", "అలసట"],
      answer: 1,
    },
    ta: {
      question: "'happy' என்பதற்கு ஒத்த சொல் எது?",
      options: ["சோகம்", "மகிழ்ச்சி", "கோபம்", "சோர்வு"],
      answer: 1,
    },
    hi: {
      question: "'happy' का पर्यायवाची शब्द कौन सा है?",
      options: ["उदास", "खुश", "गुस्सा", "थका हुआ"],
      answer: 1,
    },
    ml: {
      question: "'happy' എന്നതിന്റെ പര്യായപദം ഏതാണ്?",
      options: ["ദുഃഖം", "സന്തോഷം", "കോപം", "ക്ഷീണം"],
      answer: 1,
    },
  },
  computerScience: {
    en: [
      {
        question: "What does CPU stand for?",
        options: [
          "Central Processing Unit",
          "Computer Personal Unit",
          "Central Program Utility",
          "Computer Processing Utility",
        ],
        answer: 0,
      },
      {
        question: "Which of these is an operating system?",
        options: ["Microsoft Word", "Windows", "Google Chrome", "Photoshop"],
        answer: 1,
      },
      {
        question: "What does HTML stand for?",
        options: [
          "Hyper Text Markup Language",
          "High Tech Modern Language",
          "Hyper Transfer Markup Language",
          "Home Tool Markup Language",
        ],
        answer: 0,
      },
      {
        question: "Which language is used to style web pages?",
        options: ["HTML", "CSS", "Python", "Java"],
        answer: 1,
      },
      {
        question: "What is the brain of the computer?",
        options: ["RAM", "Hard Drive", "CPU", "Monitor"],
        answer: 2,
      },
    ],
    kn: [
      {
        question: "CPU ಎಂದರೆ ಏನು?",
        options: [
          "ಸೆಂಟ್ರಲ್ ಪ್ರೊಸೆಸಿಂಗ್ ಯುನಿಟ್",
          "ಕಂಪ್ಯೂಟರ್ ಪರ್ಸನಲ್ ಯುನಿಟ್",
          "ಸೆಂಟ್ರಲ್ ಪ್ರೋಗ್ರಾಂ ಯುಟಿಲಿಟಿ",
          "ಕಂಪ್ಯೂಟರ್ ಪ್ರೊಸೆಸಿಂಗ್ ಯುಟಿಲಿಟಿ",
        ],
        answer: 0,
      },
      {
        question: "ಇವುಗಳಲ್ಲಿ ಯಾವುದು ಆಪರೇಟಿಂಗ್ ಸಿಸ್ಟಮ್?",
        options: ["ಮೈಕ್ರೋಸಾಫ್ಟ್ ವರ್ಡ್", "ವಿಂಡೋಸ್", "ಗೂಗಲ್ ಕ್ರೋಮ್", "ಫೋಟೋಶಾಪ್"],
        answer: 1,
      },
      {
        question: "HTML ಎಂದರೆ ಏನು?",
        options: [
          "ಹೈಪರ್ ಟೆಕ್ಸ್ಟ್ ಮಾರ್ಕಪ್ ಲಾಂಗ್ವೇಜ್",
          "ಹೈ ಟೆಕ್ ಮಾಡರ್ನ್ ಲಾಂಗ್ವೇಜ್",
          "ಹೈಪರ್ ಟ್ರಾನ್ಸ್ಫರ್ ಮಾರ್ಕಪ್ ಲಾಂಗ್ವೇಜ್",
          "ಹೋಮ್ ಟೂಲ್ ಮಾರ್ಕಪ್ ಲಾಂಗ್ವೇಜ್",
        ],
        answer: 0,
      },
      {
        question: "ವೆಬ್ ಪುಟಗಳನ್ನು ಸ್ಟೈಲ್ ಮಾಡಲು ಯಾವ ಭಾಷೆಯನ್ನು ಬಳಸಲಾಗುತ್ತದೆ?",
        options: ["HTML", "CSS", "ಪೈಥಾನ್", "ಜಾವಾ"],
        answer: 1,
      },
      {
        question: "ಕಂಪ್ಯೂಟರ್ನ ಮೆದುಳು ಯಾವುದು?",
        options: ["RAM", "ಹಾರ್ಡ್ ಡ್ರೈವ್", "CPU", "ಮಾನಿಟರ್"],
        answer: 2,
      },
    ],
    te: {
      question: "CPU అంటే ఏమిటి?",
      options: [
        "సెంట్రల్ ప్రాసెసింగ్ యూనిట్",
        "కంప్యూటర్ పర్సనల్ యూనిట్",
        "సెంట్రల్ ప్రోగ్రామ్ యుటిలిటీ",
        "కంప్యూటర్ ప్రాసెసింగ్ యుటిలిటీ",
      ],
      answer: 0,
    },
    ta: {
      question: "CPU என்பதன் விரிவாக்கம் என்ன?",
      options: [
        "மத்திய செயலாக்க அலகு",
        "கணினி தனிப்பட்ட அலகு",
        "மத்திய நிரல் பயன்பாடு",
        "கணினி செயலாக்க பயன்பாடு",
      ],
      answer: 0,
    },
    hi: {
      question: "CPU का पूरा नाम क्या है?",
      options: [
        "सेंट्रल प्रोसेसिंग यूनिट",
        "कंप्यूटर पर्सनल यूनिट",
        "सेंट्रल प्रोग्राम यूटिलिटी",
        "कंप्यूटर प्रोसेसिंग यूटिलिटी",
      ],
      answer: 0,
    },
    ml: {
      question: "CPU എന്നതിന്റെ പൂർണ്ണരൂപം എന്താണ്?",
      options: [
        "സെൻട്രൽ പ്രോസസ്സിംഗ് യൂണിറ്റ്",
        "കമ്പ്യൂട്ടർ പേഴ്സണൽ യൂണിറ്റ്",
        "സെൻട്രൽ പ്രോഗ്രാം യൂട്ടിലിറ്റി",
        "കമ്പ്യൂട്ടർ പ്രോസസ്സിംഗ് യൂട്ടിലിറ്റി",
      ],
      answer: 0,
    },
  },
  socialScience: {
    en: [
      {
        question: "Which is the largest democracy in the world?",
        options: ["India", "Japan", "Australia", "Canada"],
        answer: 0,
      },
      {
        question: "Who was the first President of India?",
        options: [
          "Jawaharlal Nehru",
          "Dr. Rajendra Prasad",
          "Mahatma Gandhi",
          "Sardar Patel",
        ],
        answer: 1,
      },
      {
        question: "Which river is known as the Ganga of the South?",
        options: ["Godavari", "Krishna", "Kaveri", "Narmada"],
        answer: 2,
      },
      {
        question: "In which year did India get independence?",
        options: ["1945", "1947", "1950", "1942"],
        answer: 1,
      },
      {
        question: "What is the capital of India?",
        options: ["Mumbai", "New Delhi", "Kolkata", "Chennai"],
        answer: 1,
      },
    ],
    kn: [
      {
        question: "ವಿಶ್ವದ ಅತಿದೊಡ್ಡ ಪ್ರಜಾಪ್ರಭುತ್ವ ಯಾವುದು?",
        options: ["ಭಾರತ", "ಜಪಾನ್", "ಆಸ್ಟ್ರೇಲಿಯಾ", "ಕೆನಡಾ"],
        answer: 0,
      },
      {
        question: "ಭಾರತದ ಮೊದಲ ರಾಷ್ಟ್ರಪತಿ ಯಾರು?",
        options: [
          "ಜವಾಹರಲಾಲ್ ನೆಹರು",
          "ಡಾ. ರಾಜೇಂದ್ರ ಪ್ರಸಾದ್",
          "ಮಹಾತ್ಮ ಗಾಂಧಿ",
          "ಸರ್ದಾರ್ ಪಟೇಲ್",
        ],
        answer: 1,
      },
      {
        question: "ದಕ್ಷಿಣದ ಗಂಗಾ ಎಂದು ಯಾವ ನದಿಯನ್ನು ಕರೆಯುತ್ತಾರೆ?",
        options: ["ಗೋದಾವರಿ", "ಕೃಷ್ಣಾ", "ಕಾವೇರಿ", "ನರ್ಮದಾ"],
        answer: 2,
      },
      {
        question: "ಭಾರತಕ್ಕೆ ಯಾವ ವರ್ಷದಲ್ಲಿ ಸ್ವಾತಂತ್ರ್ಯ ಸಿಕ್ಕಿತು?",
        options: ["1945", "1947", "1950", "1942"],
        answer: 1,
      },
      {
        question: "ಭಾರತದ ರಾಜಧಾನಿ ಯಾವುದು?",
        options: ["ಮುಂಬೈ", "ನವದೆಹಲಿ", "ಕೋಲ್ಕತ್ತಾ", "ಚೆನ್ನೈ"],
        answer: 1,
      },
    ],
    te: {
      question: "ప్రపంచంలో అతిపెద్ద ప్రజాస్వామ్యం ఏది?",
      options: ["భారతదేశం", "జపాన్", "ఆస్ట్రేలియా", "కెనడా"],
      answer: 0,
    },
    ta: {
      question: "உலகின் மிகப்பெரிய ஜனநாயகம் எது?",
      options: ["இந்தியா", "ஜப்பான்", "ஆஸ்திரேலியா", "கனடா"],
      answer: 0,
    },
    hi: {
      question: "विश्व का सबसे बड़ा लोकतंत्र कौन सा है?",
      options: ["भारत", "जापान", "ऑस्ट्रेलिया", "कनाडा"],
      answer: 0,
    },
    ml: {
      question: "ലോകത്തിലെ ഏറ്റവും വലിയ ജനാധിപത്യം ഏതാണ്?",
      options: ["ഇന്ത്യ", "ജപ്പാൻ", "ഓസ്‌ട്രേലിയ", "കാനഡ"],
      answer: 0,
    },
  },
};

// Helper to get full quiz data for a language (fills missing translations with English)
function getQuizDataForLanguage(language) {
  const result = {};
  for (const subject of Object.keys(quizData)) {
    const subjectData = quizData[subject];
    const langData = subjectData[language];
    if (langData && Array.isArray(langData)) {
      result[subject] = langData;
    } else if (langData && !Array.isArray(langData)) {
      // Single question fallback - build 5 questions from English + this one
      const enData = subjectData.en;
      result[subject] = [langData, ...enData.slice(1, 5)];
    } else {
      result[subject] = subjectData.en;
    }
  }
  return result;
}

module.exports = { quizData, getQuizDataForLanguage };
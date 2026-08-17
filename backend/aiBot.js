// AI Bot knowledge base - answers questions in multiple languages
const knowledgeBase = {
  en: {
    greetings: [
      "Hello! 👋 I'm your AI learning assistant. How can I help you today?",
      "Hi there! What would you like to learn about?",
    ],
    cpu: "CPU stands for Central Processing Unit. It is the brain of the computer that executes instructions and processes data.",
    computer: "A computer is an electronic device that processes data and performs calculations according to instructions. It consists of hardware and software.",
    html: "HTML stands for Hyper Text Markup Language. It is the standard language used to create web pages and structure content on the web.",
    css: "CSS stands for Cascading Style Sheets. It is used to style and layout web pages, controlling colors, fonts, spacing, and responsive design.",
    javascript: "JavaScript is a programming language used to make web pages interactive. It runs in the browser and can also be used on servers with Node.js.",
    python: "Python is a popular programming language known for its simplicity and readability. It is widely used for web development, data science, AI, and automation.",
    math: "Mathematics is the study of numbers, quantities, shapes, and patterns. It includes topics like algebra, geometry, calculus, and statistics.",
    pi: "Pi (π) is a mathematical constant approximately equal to 3.14159. It represents the ratio of a circle's circumference to its diameter.",
    science: "Science is the systematic study of the natural world through observation and experimentation. It includes physics, chemistry, biology, and more.",
    water: "The chemical symbol for water is H2O, meaning it has 2 hydrogen atoms and 1 oxygen atom.",
    photosynthesis: "Photosynthesis is the process by which green plants use sunlight, water, and carbon dioxide to make their own food (glucose) and release oxygen.",
    gravity: "Gravity is a natural force that attracts objects with mass toward each other. It keeps planets in orbit and pulls objects toward the Earth.",
    english: "English is a global language used for communication, education, and business. It has a rich vocabulary and grammar system.",
    grammar: "Grammar is the set of rules that govern how words are arranged to form meaningful sentences in a language.",
    india: "India is the world's largest democracy and the second most populous country. It gained independence on August 15, 1947.",
    history: "History is the study of past events, people, and societies. It helps us understand how the present world came to be.",
    geography: "Geography is the study of the Earth's physical features, climate, and human populations. It includes maps, landforms, and ecosystems.",
    default: "That's a great question! I'm still learning about this topic. Try asking me about subjects like Computer Science, Mathematics, Science, English, or Social Science.",
  },
  kn: {
    greetings: [
      "ನಮಸ್ಕಾರ! 👋 ನಾನು ನಿಮ್ಮ AI ಕಲಿಕಾ ಸಹಾಯಕ. ಇಂದು ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?",
      "ಹಲೋ! ನೀವು ಏನು ಕಲಿಯಲು ಬಯಸುತ್ತೀರಿ?",
    ],
    cpu: "CPU ಎಂದರೆ ಸೆಂಟ್ರಲ್ ಪ್ರೊಸೆಸಿಂಗ್ ಯುನಿಟ್. ಇದು ಕಂಪ್ಯೂಟರ್ನ ಮೆದುಳು, ಇದು ಸೂಚನೆಗಳನ್ನು ಕಾರ್ಯಗತಗೊಳಿಸುತ್ತದೆ ಮತ್ತು ಡೇಟಾವನ್ನು ಪ್ರಕ್ರಿಯೆಗೊಳಿಸುತ್ತದೆ.",
    computer: "ಕಂಪ್ಯೂಟರ್ ಎನ್ನುವುದು ಎಲೆಕ್ಟ್ರಾನಿಕ್ ಸಾಧನವಾಗಿದ್ದು, ಸೂಚನೆಗಳ ಪ್ರಕಾರ ಡೇಟಾವನ್ನು ಪ್ರಕ್ರಿಯೆಗೊಳಿಸುತ್ತದೆ ಮತ್ತು ಲೆಕ್ಕಾಚಾರಗಳನ್ನು ನಿರ್ವಹಿಸುತ್ತದೆ.",
    html: "HTML ಎಂದರೆ ಹೈಪರ್ ಟೆಕ್ಸ್ಟ್ ಮಾರ್ಕಪ್ ಲಾಂಗ್ವೇಜ್. ಇದು ವೆಬ್ ಪುಟಗಳನ್ನು ರಚಿಸಲು ಬಳಸುವ ಪ್ರಮಾಣಿತ ಭಾಷೆಯಾಗಿದೆ.",
    css: "CSS ಎಂದರೆ ಕ್ಯಾಸ್ಕೇಡಿಂಗ್ ಸ್ಟೈಲ್ ಶೀಟ್ಸ್. ಇದನ್ನು ವೆಬ್ ಪುಟಗಳನ್ನು ಸ್ಟೈಲ್ ಮಾಡಲು ಮತ್ತು ವಿನ್ಯಾಸಗೊಳಿಸಲು ಬಳಸಲಾಗುತ್ತದೆ.",
    javascript: "ಜಾವಾಸ್ಕ್ರಿಪ್ಟ್ ವೆಬ್ ಪುಟಗಳನ್ನು ಸಂವಾದಾತ್ಮಕವಾಗಿಸಲು ಬಳಸುವ ಪ್ರೋಗ್ರಾಮಿಂಗ್ ಭಾಷೆಯಾಗಿದೆ.",
    python: "ಪೈಥಾನ್ ಅದರ ಸರಳತೆ ಮತ್ತು ಓದುವಿಕೆಗೆ ಹೆಸರುವಾಸಿಯಾದ ಜನಪ್ರಿಯ ಪ್ರೋಗ್ರಾಮಿಂಗ್ ಭಾಷೆಯಾಗಿದೆ.",
    math: "ಗಣಿತವು ಸಂಖ್ಯೆಗಳು, ಪ್ರಮಾಣಗಳು, ಆಕಾರಗಳು ಮತ್ತು ಮಾದರಿಗಳ ಅಧ್ಯಯನವಾಗಿದೆ.",
    pi: "ಪೈ (π) ಸರಿಸುಮಾರು 3.14159 ಗೆ ಸಮಾನವಾದ ಗಣಿತದ ಸ್ಥಿರಾಂಕವಾಗಿದೆ.",
    science: "ವಿಜ್ಞಾನವು ವೀಕ್ಷಣೆ ಮತ್ತು ಪ್ರಯೋಗದ ಮೂಲಕ ನೈಸರ್ಗಿಕ ಪ್ರಪಂಚದ ವ್ಯವಸ್ಥಿತ ಅಧ್ಯಯನವಾಗಿದೆ.",
    water: "ನೀರಿನ ರಾಸಾಯನಿಕ ಸಂಕೇತ H2O, ಅಂದರೆ ಇದು 2 ಹೈಡ್ರೋಜನ್ ಪರಮಾಣುಗಳು ಮತ್ತು 1 ಆಮ್ಲಜನಕ ಪರಮಾಣುವನ್ನು ಹೊಂದಿದೆ.",
    photosynthesis: "ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆಯು ಹಸಿರು ಸಸ್ಯಗಳು ಸೂರ್ಯನ ಬೆಳಕು, ನೀರು ಮತ್ತು ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್ ಅನ್ನು ಬಳಸಿ ತಮ್ಮ ಆಹಾರವನ್ನು ತಯಾರಿಸುವ ಪ್ರಕ್ರಿಯೆಯಾಗಿದೆ.",
    gravity: "ಗುರುತ್ವಾಕರ್ಷಣೆಯು ದ್ರವ್ಯರಾಶಿಯನ್ನು ಹೊಂದಿರುವ ವಸ್ತುಗಳನ್ನು ಪರಸ್ಪರ ಆಕರ್ಷಿಸುವ ನೈಸರ್ಗಿಕ ಶಕ್ತಿಯಾಗಿದೆ.",
    english: "ಇಂಗ್ಲಿಷ್ ಸಂವಹನ, ಶಿಕ್ಷಣ ಮತ್ತು ವ್ಯಾಪಾರಕ್ಕಾಗಿ ಬಳಸುವ ಜಾಗತಿಕ ಭಾಷೆಯಾಗಿದೆ.",
    grammar: "ವ್ಯಾಕರಣವು ಒಂದು ಭಾಷೆಯಲ್ಲಿ ಅರ್ಥಪೂರ್ಣ ವಾಕ್ಯಗಳನ್ನು ರೂಪಿಸಲು ಪದಗಳನ್ನು ಜೋಡಿಸುವ ನಿಯಮಗಳ ಗುಂಪಾಗಿದೆ.",
    india: "ಭಾರತವು ವಿಶ್ವದ ಅತಿದೊಡ್ಡ ಪ್ರಜಾಪ್ರಭುತ್ವವಾಗಿದೆ. ಇದು ಆಗಸ್ಟ್ 15, 1947 ರಂದು ಸ್ವಾತಂತ್ರ್ಯ ಪಡೆಯಿತು.",
    history: "ಇತಿಹಾಸವು ಹಿಂದಿನ ಘಟನೆಗಳು, ಜನರು ಮತ್ತು ಸಮಾಜಗಳ ಅಧ್ಯಯನವಾಗಿದೆ.",
    geography: "ಭೂಗೋಳವು ಭೂಮಿಯ ಭೌತಿಕ ಲಕ್ಷಣಗಳು, ಹವಾಮಾನ ಮತ್ತು ಮಾನವ ಜನಸಂಖ್ಯೆಯ ಅಧ್ಯಯನವಾಗಿದೆ.",
    default: "ಅದು ಉತ್ತಮ ಪ್ರಶ್ನೆ! ಈ ವಿಷಯದ ಬಗ್ಗೆ ನಾನು ಇನ್ನೂ ಕಲಿಯುತ್ತಿದ್ದೇನೆ. ಕಂಪ್ಯೂಟರ್ ಸೈನ್ಸ್, ಗಣಿತ, ವಿಜ್ಞಾನ, ಇಂಗ್ಲಿಷ್ ಅಥವಾ ಸಾಮಾಜಿಕ ವಿಜ್ಞಾನದ ಬಗ್ಗೆ ಕೇಳಿ.",
  },
  te: {
    greetings: [
      "హలో! 👋 నేను మీ AI అభ్యాస సహాయకుడిని. ఈరోజు నేను మీకు ఎలా సహాయం చేయగలను?",
      "హాయ్! మీరు ఏమి నేర్చుకోవాలనుకుంటున్నారు?",
    ],
    cpu: "CPU అంటే సెంట్రల్ ప్రాసెసింగ్ యూనిట్. ఇది కంప్యూటర్ యొక్క మెదడు, ఇది సూచనలను అమలు చేస్తుంది మరియు డేటాను ప్రాసెస్ చేస్తుంది.",
    computer: "కంప్యూటర్ అనేది సూచనల ప్రకారం డేటాను ప్రాసెస్ చేసే మరియు లెక్కలను నిర్వహించే ఎలక్ట్రానిక్ పరికరం.",
    html: "HTML అంటే హైపర్ టెక్స్ట్ మార్కప్ లాంగ్వేజ్. ఇది వెబ్ పేజీలను సృష్టించడానికి ఉపయోగించే ప్రామాణిక భాష.",
    css: "CSS అంటే క్యాస్కేడింగ్ స్టైల్ షీట్స్. ఇది వెబ్ పేజీలను స్టైల్ చేయడానికి ఉపయోగించబడుతుంది.",
    javascript: "జావాస్క్రిప్ట్ వెబ్ పేజీలను ఇంటరాక్టివ్ చేయడానికి ఉపయోగించే ప్రోగ్రామింగ్ భాష.",
    python: "పైథాన్ దాని సరళత మరియు చదవగలిగే సామర్థ్యానికి ప్రసిద్ధి చెందిన ప్రోగ్రామింగ్ భాష.",
    math: "గణితం అనేది సంఖ్యలు, పరిమాణాలు, ఆకారాలు మరియు నమూనాల అధ్యయనం.",
    pi: "పై (π) అనేది సుమారు 3.14159కి సమానమైన గణిత స్థిరాంకం.",
    science: "సైన్స్ అనేది పరిశీలన మరియు ప్రయోగం ద్వారా సహజ ప్రపంచం యొక్క క్రమబద్ధమైన అధ్యయనం.",
    water: "నీటి రసాయన చిహ్నం H2O, అంటే దీనికి 2 హైడ్రోజన్ అణువులు మరియు 1 ఆక్సిజన్ అణువు ఉన్నాయి.",
    photosynthesis: "కిరణజన్య సంయోగక్రియ అనేది ఆకుపచ్చ మొక్కలు సూర్యకాంతి, నీరు మరియు కార్బన్ డయాక్సైడ్ ఉపయోగించి తమ ఆహారాన్ని తయారు చేసే ప్రక్రియ.",
    gravity: "గురుత్వాకర్షణ అనేది ద్రవ్యరాశి ఉన్న వస్తువులను ఒకదానికొకటి ఆకర్షించే సహజ శక్తి.",
    english: "ఇంగ్లీష్ అనేది కమ్యూనికేషన్, విద్య మరియు వ్యాపారం కోసం ఉపయోగించే ప్రపంచ భాష.",
    grammar: "వ్యాకరణం అనేది ఒక భాషలో అర్థవంతమైన వాక్యాలను రూపొందించడానికి పదాలను అమర్చే నియమాల సమితి.",
    india: "భారతదేశం ప్రపంచంలో అతిపెద్ద ప్రజాస్వామ్యం. ఇది ఆగస్టు 15, 1947న స్వాతంత్ర్యం పొందింది.",
    history: "చరిత్ర అనేది గత సంఘటనలు, ప్రజలు మరియు సమాజాల అధ్యయనం.",
    geography: "భూగోళశాస్త్రం అనేది భూమి యొక్క భౌతిక లక్షణాలు, వాతావరణం మరియు మానవ జనాభా అధ్యయనం.",
    default: "అది మంచి ప్రశ్న! ఈ అంశం గురించి నేను ఇంకా నేర్చుకుంటున్నాను. కంప్యూటర్ సైన్స్, గణితం, సైన్స్, ఇంగ్లీష్ లేదా సోషల్ సైన్స్ గురించి అడగండి.",
  },
  ta: {
    greetings: [
      "வணக்கம்! 👋 நான் உங்கள் AI கற்றல் உதவியாளர். இன்று நான் உங்களுக்கு எப்படி உதவ முடியும்?",
      "ஹாய்! நீங்கள் என்ன கற்றுக்கொள்ள விரும்புகிறீர்கள்?",
    ],
    cpu: "CPU என்பது மத்திய செயலாக்க அலகு. இது கணினியின் மூளை, இது வழிமுறைகளை செயல்படுத்துகிறது மற்றும் தரவை செயலாக்குகிறது.",
    computer: "கணினி என்பது வழிமுறைகளின்படி தரவை செயலாக்கும் மற்றும் கணக்கீடுகளை செய்யும் மின்னணு சாதனம்.",
    html: "HTML என்பது ஹைப்பர் டெக்ஸ்ட் மார்க்அப் மொழி. இது வலைப்பக்கங்களை உருவாக்க பயன்படும் நிலையான மொழி.",
    css: "CSS என்பது கேஸ்கேடிங் ஸ்டைல் ஷீட்ஸ். இது வலைப்பக்கங்களை வடிவமைக்க பயன்படுகிறது.",
    javascript: "ஜாவாஸ்கிரிப்ட் வலைப்பக்கங்களை ஊடாடும் வகையில் மாற்ற பயன்படும் நிரலாக்க மொழி.",
    python: "பைதான் அதன் எளிமை மற்றும் படிக்கக்கூடிய தன்மைக்கு பெயர் பெற்ற பிரபலமான நிரலாக்க மொழி.",
    math: "கணிதம் என்பது எண்கள், அளவுகள், வடிவங்கள் மற்றும் வடிவங்களின் ஆய்வு.",
    pi: "பை (π) என்பது தோராயமாக 3.14159 க்கு சமமான கணித மாறிலி.",
    science: "அறிவியல் என்பது கவனிப்பு மற்றும் பரிசோதனை மூலம் இயற்கை உலகின் முறையான ஆய்வு.",
    water: "நீரின் வேதியியல் குறியீடு H2O, அதாவது இதில் 2 ஹைட்ரஜன் அணுக்கள் மற்றும் 1 ஆக்ஸிஜன் அணு உள்ளது.",
    photosynthesis: "ஒளிச்சேர்க்கை என்பது பச்சை தாவரங்கள் சூரிய ஒளி, நீர் மற்றும் கார்பன் டை ஆக்சைடைப் பயன்படுத்தி தங்கள் உணவை உருவாக்கும் செயல்முறை.",
    gravity: "ஈர்ப்பு என்பது நிறை கொண்ட பொருட்களை ஒன்றையொன்று ஈர்க்கும் இயற்கை சக்தி.",
    english: "ஆங்கிலம் என்பது தொடர்பு, கல்வி மற்றும் வணிகத்திற்காக பயன்படுத்தப்படும் உலகளாவிய மொழி.",
    grammar: "இலக்கணம் என்பது ஒரு மொழியில் அர்த்தமுள்ள வாக்கியங்களை உருவாக்க சொற்களை அமைக்கும் விதிகளின் தொகுப்பு.",
    india: "இந்தியா உலகின் மிகப்பெரிய ஜனநாயகம். இது ஆகஸ்ட் 15, 1947 அன்று சுதந்திரம் பெற்றது.",
    history: "வரலாறு என்பது கடந்த கால நிகழ்வுகள், மக்கள் மற்றும் சமூகங்களின் ஆய்வு.",
    geography: "புவியியல் என்பது பூமியின் இயற்பியல் அம்சங்கள், காலநிலை மற்றும் மனித மக்கள்தொகை பற்றிய ஆய்வு.",
    default: "அது ஒரு சிறந்த கேள்வி! இந்த தலைப்பைப் பற்றி நான் இன்னும் கற்றுக்கொண்டிருக்கிறேன். கணினி அறிவியல், கணிதம், அறிவியல், ஆங்கிலம் அல்லது சமூக அறிவியல் பற்றி கேளுங்கள்.",
  },
  hi: {
    greetings: [
      "नमस्ते! 👋 मैं आपका AI शिक्षण सहायक हूँ। आज मैं आपकी कैसे मदद कर सकता हूँ?",
      "हाय! आप क्या सीखना चाहते हैं?",
    ],
    cpu: "CPU का मतलब सेंट्रल प्रोसेसिंग यूनिट है। यह कंप्यूटर का मस्तिष्क है, जो निर्देशों को निष्पादित करता है और डेटा को संसाधित करता है।",
    computer: "कंप्यूटर एक इलेक्ट्रॉनिक उपकरण है जो निर्देशों के अनुसार डेटा को संसाधित करता है और गणना करता है।",
    html: "HTML का मतलब हाइपर टेक्स्ट मार्कअप लैंग्वेज है। यह वेब पेज बनाने के लिए उपयोग की जाने वाली मानक भाषा है।",
    css: "CSS का मतलब कैस्केडिंग स्टाइल शीट्स है। इसका उपयोग वेब पेजों को स्टाइल करने के लिए किया जाता है।",
    javascript: "जावास्क्रिप्ट एक प्रोग्रामिंग भाषा है जिसका उपयोग वेब पेजों को इंटरैक्टिव बनाने के लिए किया जाता है।",
    python: "पायथन अपनी सरलता और पठनीयता के लिए प्रसिद्ध एक लोकप्रिय प्रोग्रामिंग भाषा है।",
    math: "गणित संख्याओं, मात्राओं, आकृतियों और पैटर्न का अध्ययन है।",
    pi: "पाई (π) एक गणितीय स्थिरांक है जो लगभग 3.14159 के बराबर है।",
    science: "विज्ञान अवलोकन और प्रयोग के माध्यम से प्राकृतिक दुनिया का व्यवस्थित अध्ययन है।",
    water: "पानी का रासायनिक प्रतीक H2O है, जिसका अर्थ है इसमें 2 हाइड्रोजन परमाणु और 1 ऑक्सीजन परमाणु है।",
    photosynthesis: "प्रकाश संश्लेषण वह प्रक्रिया है जिसमें हरे पौधे सूर्य के प्रकाश, पानी और कार्बन डाइऑक्साइड का उपयोग करके अपना भोजन बनाते हैं।",
    gravity: "गुरुत्वाकर्षण एक प्राकृतिक बल है जो द्रव्यमान वाली वस्तुओं को एक दूसरे की ओर आकर्षित करता है।",
    english: "अंग्रेज़ी संचार, शिक्षा और व्यवसाय के लिए उपयोग की जाने वाली वैश्विक भाषा है।",
    grammar: "व्याकरण नियमों का एक समूह है जो एक भाषा में सार्थक वाक्य बनाने के लिए शब्दों को व्यवस्थित करता है।",
    india: "भारत दुनिया का सबसे बड़ा लोकतंत्र है। इसे 15 अगस्त 1947 को स्वतंत्रता मिली।",
    history: "इतिहास अतीत की घटनाओं, लोगों और समाजों का अध्ययन है।",
    geography: "भूगोल पृथ्वी की भौतिक विशेषताओं, जलवायु और मानव आबादी का अध्ययन है।",
    default: "यह एक अच्छा प्रश्न है! मैं अभी भी इस विषय के बारे में सीख रहा हूँ। कंप्यूटर विज्ञान, गणित, विज्ञान, अंग्रेज़ी या सामाजिक विज्ञान के बारे में पूछें।",
  },
  ml: {
    greetings: [
      "ഹലോ! 👋 ഞാൻ നിങ്ങളുടെ AI പഠന സഹായി ആണ്. ഇന്ന് എനിക്ക് നിങ്ങളെ എങ്ങനെ സഹായിക്കാനാകും?",
      "ഹായ്! നിങ്ങൾ എന്താണ് പഠിക്കാൻ ആഗ്രഹിക്കുന്നത്?",
    ],
    cpu: "CPU എന്നാൽ സെൻട്രൽ പ്രോസസ്സിംഗ് യൂണിറ്റ്. ഇത് കമ്പ്യൂട്ടറിന്റെ തലച്ചോറാണ്, ഇത് നിർദ്ദേശങ്ങൾ നടപ്പിലാക്കുകയും ഡാറ്റ പ്രോസസ്സ് ചെയ്യുകയും ചെയ്യുന്നു.",
    computer: "കമ്പ്യൂട്ടർ എന്നത് നിർദ്ദേശങ്ങൾ അനുസരിച്ച് ഡാറ്റ പ്രോസസ്സ് ചെയ്യുകയും കണക്കുകൂട്ടലുകൾ നടത്തുകയും ചെയ്യുന്ന ഒരു ഇലക്ട്രോണിക് ഉപകരണമാണ്.",
    html: "HTML എന്നാൽ ഹൈപ്പർ ടെക്സ്റ്റ് മാർക്ക്അപ്പ് ലാംഗ്വേജ്. വെബ് പേജുകൾ സൃഷ്ടിക്കാൻ ഉപയോഗിക്കുന്ന സ്റ്റാൻഡേർഡ് ഭാഷയാണിത്.",
    css: "CSS എന്നാൽ കാസ്കേഡിംഗ് സ്റ്റൈൽ ഷീറ്റുകൾ. വെബ് പേജുകൾ സ്റ്റൈൽ ചെയ്യാൻ ഇത് ഉപയോഗിക്കുന്നു.",
    javascript: "വെബ് പേജുകൾ സംവേദനാത്മകമാക്കാൻ ഉപയോഗിക്കുന്ന പ്രോഗ്രാമിംഗ് ഭാഷയാണ് ജാവാസ്ക്രിപ്റ്റ്.",
    python: "ലാളിത്യത്തിനും വായനാക്ഷമതയ്ക്കും പേരുകേട്ട ജനപ്രിയ പ്രോഗ്രാമിംഗ് ഭാഷയാണ് പൈത്തൺ.",
    math: "സംഖ്യകൾ, അളവുകൾ, രൂപങ്ങൾ, പാറ്റേണുകൾ എന്നിവയുടെ പഠനമാണ് ഗണിതം.",
    pi: "പൈ (π) ഏകദേശം 3.14159 ന് തുല്യമായ ഒരു ഗണിത സ്ഥിരാങ്കമാണ്.",
    science: "നിരീക്ഷണത്തിലൂടെയും പരീക്ഷണത്തിലൂടെയും പ്രകൃതി ലോകത്തെ വ്യവസ്ഥാപിതമായി പഠിക്കുന്നതാണ് ശാസ്ത്രം.",
    water: "ജലത്തിന്റെ രാസ ചിഹ്നം H2O ആണ്, അതായത് ഇതിൽ 2 ഹൈഡ്രജൻ ആറ്റങ്ങളും 1 ഓക്സിജൻ ആറ്റവും അടങ്ങിയിരിക്കുന്നു.",
    photosynthesis: "പച്ച സസ്യങ്ങൾ സൂര്യപ്രകാശം, വെള്ളം, കാർബൺ ഡൈ ഓക്സൈഡ് എന്നിവ ഉപയോഗിച്ച് സ്വന്തം ഭക്ഷണം ഉണ്ടാക്കുന്ന പ്രക്രിയയാണ് ഫോട്ടോസിന്തസിസ്.",
    gravity: "പിണ്ഡമുള്ള വസ്തുക്കളെ പരസ്പരം ആകർഷിക്കുന്ന സ്വാഭാവിക ശക്തിയാണ് ഗുരുത്വാകർഷണം.",
    english: "ആശയവിനിമയം, വിദ്യാഭ്യാസം, ബിസിനസ്സ് എന്നിവയ്ക്കായി ഉപയോഗിക്കുന്ന ആഗോള ഭാഷയാണ് ഇംഗ്ലീഷ്.",
    grammar: "ഒരു ഭാഷയിൽ അർത്ഥവത്തായ വാക്യങ്ങൾ രൂപപ്പെടുത്തുന്നതിന് വാക്കുകൾ ക്രമീകരിക്കുന്ന നിയമങ്ങളുടെ കൂട്ടമാണ് വ്യാകരണം.",
    india: "ലോകത്തിലെ ഏറ്റവും വലിയ ജനാധിപത്യ രാജ്യമാണ് ഇന്ത്യ. 1947 ഓഗസ്റ്റ് 15 ന് ഇതിന് സ്വാതന്ത്ര്യം ലഭിച്ചു.",
    history: "ഭൂതകാല സംഭവങ്ങൾ, ആളുകൾ, സമൂഹങ്ങൾ എന്നിവയുടെ പഠനമാണ് ചരിത്രം.",
    geography: "ഭൂമിയുടെ ഭൗതിക സവിശേഷതകൾ, കാലാവസ്ഥ, മനുഷ്യ ജനസംഖ്യ എന്നിവയുടെ പഠനമാണ് ഭൂമിശാസ്ത്രം.",
    default: "അത് ഒരു നല്ല ചോദ്യമാണ്! ഈ വിഷയത്തെക്കുറിച്ച് ഞാൻ ഇപ്പോഴും പഠിച്ചുകൊണ്ടിരിക്കുകയാണ്. കമ്പ്യൂട്ടർ സയൻസ്, ഗണിതം, ശാസ്ത്രം, ഇംഗ്ലീഷ് അല്ലെങ്കിൽ സോഷ്യൽ സയൻസ് എന്നിവയെക്കുറിച്ച് ചോദിക്കുക.",
  },
};

// Keyword patterns to match questions to answers
const keywordPatterns = [
  { keywords: ["cpu", "processor", "central processing"], key: "cpu" },
  { keywords: ["computer", "pc", "laptop"], key: "computer" },
  { keywords: ["html", "hyper text"], key: "html" },
  { keywords: ["css", "cascading", "style sheet"], key: "css" },
  { keywords: ["javascript", "js"], key: "javascript" },
  { keywords: ["python"], key: "python" },
  { keywords: ["math", "mathematics", "algebra", "geometry", "calculus"], key: "math" },
  { keywords: ["pi", "π", "3.14"], key: "pi" },
  { keywords: ["science", "physics", "chemistry", "biology"], key: "science" },
  { keywords: ["water", "h2o"], key: "water" },
  { keywords: ["photosynthesis", "plant"], key: "photosynthesis" },
  { keywords: ["gravity", "gravitational"], key: "gravity" },
  { keywords: ["english", "language"], key: "english" },
  { keywords: ["grammar", "sentence"], key: "grammar" },
  { keywords: ["india", "indian", "democracy"], key: "india" },
  { keywords: ["history", "past", "ancient"], key: "history" },
  { keywords: ["geography", "map", "river", "mountain"], key: "geography" },
];

// Greeting patterns
const greetingPatterns = ["hello", "hi", "hey", "namaste", "good morning", "good afternoon", "good evening", "hola"];

function getBotResponse(message, language = "en") {
  const lang = knowledgeBase[language] ? language : "en";
  const kb = knowledgeBase[lang];
  const normalized = message.toLowerCase().trim();

  // Check for greetings
  for (const greeting of greetingPatterns) {
    if (normalized.includes(greeting)) {
      return kb.greetings[Math.floor(Math.random() * kb.greetings.length)];
    }
  }

  // Check keyword patterns
  for (const pattern of keywordPatterns) {
    for (const keyword of pattern.keywords) {
      if (normalized.includes(keyword)) {
        return kb[pattern.key];
    }
    }
  }

  return kb.default;
}

module.exports = { getBotResponse };
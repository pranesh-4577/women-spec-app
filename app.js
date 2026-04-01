// ===== DATA CONSTANTS =====
const PATIENT_DATA = {
  name: "Priya Sharma",
  age: 45,
  cancerType: "Breast Cancer",
  stage: "II",
  doctor: "Dr. Meena"
};

const HEALTH_METRICS = {
  heartRate:     { value: 78,       unit: "bpm" },
  bloodPressure: { value: "120/80", unit: "mmHg" },
  spO2:          { value: 98,       unit: "%" },
  temperature:   { value: 98.6,     unit: "°F" }
};

const CHART_DATA = {
  labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  heartRate:   [76, 78, 80, 77, 79, 78, 78],
  spO2:        [97, 98, 98, 99, 98, 97, 98],
  temperature: [98.4, 98.6, 98.7, 98.5, 98.6, 98.8, 98.6]
};

const TREATMENT_DATA = [
  { name: "Chemotherapy Cycle 3", status: "completed",   date: "2024-05-10" },
  { name: "Radiation Session 5",  status: "in-progress", date: "2024-06-01" },
  { name: "Follow-up Scan",       status: "upcoming",    date: "2024-07-15" }
];

const APPOINTMENTS_DATA = [
  { date: "2024-06-20", time: "10:00 AM", doctor: "Dr. Meena", purpose: "Oncology Review" },
  { date: "2024-07-05", time: "02:30 PM", doctor: "Dr. Rao",   purpose: "Radiology Check" }
];

// ===== TRANSLATIONS =====
const TRANSLATIONS = {
  en: {
    "nav.brand": "🎗️ WomenCare",
    "nav.home": "Home", "nav.about": "About", "nav.monitoring": "Monitoring",
    "nav.services": "Services", "nav.statistics": "Statistics",
    "nav.faq": "FAQ", "nav.contact": "Contact",
    "home.title": "Women Cancer Patient Monitoring System",
    "home.intro": "A compassionate platform for monitoring, awareness, and support for women battling cancer. Track health metrics, access resources, and stay connected with your care team.",
    "home.btn1": "Start Monitoring", "home.btn2": "View Dashboard",
    "about.title": "About Women's Cancer",
    "about.subtitle": "Cancer affects millions of women worldwide. Understanding the types and importance of early detection can save lives.",
    "about.early": "Early Detection:",
    "about.breast.title": "Breast Cancer",
    "about.breast.desc": "The most common cancer among women globally. It forms in the cells of the breasts and can spread to other parts of the body if not detected early.",
    "about.breast.early": " Monthly self-exams, annual mammograms after age 40, and clinical breast exams significantly improve survival rates.",
    "about.cervical.title": "Cervical Cancer",
    "about.cervical.desc": "Caused primarily by the human papillomavirus (HPV), cervical cancer develops in the cells of the cervix. It is highly preventable with vaccination and screening.",
    "about.cervical.early": " Regular Pap smears and HPV tests every 3–5 years starting at age 21 are the most effective screening methods.",
    "about.lung.title": "Lung Cancer",
    "about.lung.desc": "Lung cancer is the leading cause of cancer death in women. Smoking is the primary risk factor, but non-smokers can also develop it due to radon, pollution, or genetics.",
    "about.lung.early": " Annual low-dose CT scans are recommended for high-risk individuals aged 50–80 with a significant smoking history.",
    "about.ovarian.title": "Ovarian Cancer",
    "about.ovarian.desc": "Often called the \"silent killer,\" ovarian cancer symptoms are subtle and easily overlooked. It originates in the ovaries and can spread rapidly if undetected.",
    "about.ovarian.early": " Transvaginal ultrasound and CA-125 blood tests, combined with awareness of symptoms like bloating and pelvic pain, aid early diagnosis.",
    "monitoring.title": "Patient Monitoring Dashboard",
    "monitoring.patient": "Patient Details", "monitoring.metrics": "Health Metrics",
    "monitoring.trends": "Health Trends (7-Day)", "monitoring.treatment": "Treatment Tracker",
    "monitoring.appointments": "Upcoming Appointments",
    "monitoring.name": "Name", "monitoring.age": "Age", "monitoring.cancer": "Cancer Type",
    "monitoring.stage": "Stage", "monitoring.doctor": "Doctor",
    "monitoring.heartRate": "Heart Rate", "monitoring.bp": "Blood Pressure",
    "monitoring.spo2": "SpO2", "monitoring.temp": "Temperature",
    "monitoring.date": "Date", "monitoring.time": "Time", "monitoring.purpose": "Purpose",
    "services.title": "Our Services", "services.book": "Book an Appointment",
    "services.patientName": "Patient Name", "services.phone": "Contact Number",
    "services.date": "Preferred Date", "services.selectDoctor": "Select Doctor",
    "services.bookBtn": "Book Appointment",
    "services.edu": "Educational Resources",
    "services.edu1": "Understanding Breast Cancer Stages",
    "services.edu2": "Early Detection Video Guide",
    "services.edu3": "Nutrition During Chemotherapy",
    "services.edu4": "Managing Treatment Side Effects",
    "services.edu5": "Mental Wellness for Cancer Patients",
    "services.support": "Support Groups",
    "services.supportDesc": "You are not alone. Join our community of survivors and fighters who share strength, hope, and guidance.",
    "services.sg1": "Breast Cancer Warriors", "services.sg2": "Survivors Circle", "services.sg3": "Caregiver Connect",
    "services.joinBtn": "Join a Group",
    "services.chat": "Need Help?",
    "services.chatDesc": "Our care team is available 24/7 to answer your questions and provide guidance.",
    "services.chatBtn": "💬 Start Chat", "services.chatTitle": "WomenCare Support", "services.send": "Send",
    "stats.title": "Cancer Statistics",
    "stats.subtitle": "Understanding the scale helps us act with urgency and compassion.",
    "stats.s1": "New breast cancer cases diagnosed globally each year — making it the most common cancer among women.",
    "stats.s2": "5-year survival rate for breast cancer when detected at Stage I — early detection truly saves lives.",
    "stats.s3": "Women living with cancer globally. Awareness, screening, and support can change these numbers.",
    "stats.s4": "Cervical cancer cases annually — almost entirely preventable with HPV vaccination and regular screening.",
    "stats.s5": "Breast cancer survivors in the US alone — a testament to the power of early detection and modern treatment.",
    "stats.s6": "Of cancer deaths could be prevented through early screening, lifestyle changes, and timely treatment.",
    "faq.title": "Frequently Asked Questions",
    "faq.symptoms": "🩺 Symptoms", "faq.prevention": "🛡️ Prevention", "faq.screening": "🔬 Screening",
    "faq.s1q": "What are the early signs of breast cancer?",
    "faq.s1a": "Early signs include a lump in the breast or underarm, changes in breast size or shape, nipple discharge, skin dimpling, or redness. Many early-stage cancers have no symptoms, which is why regular screening is vital.",
    "faq.s2q": "What symptoms should prompt an immediate doctor visit?",
    "faq.s2a": "Unexplained weight loss, persistent fatigue, unusual bleeding, a lump that grows quickly, or pain that doesn't go away should all prompt an immediate medical consultation.",
    "faq.s3q": "Are ovarian cancer symptoms easy to recognize?",
    "faq.s3a": "Ovarian cancer symptoms are often subtle — bloating, pelvic pain, feeling full quickly, and frequent urination. Because these mimic common conditions, it's often diagnosed late. Persistent symptoms lasting more than 2 weeks warrant a doctor visit.",
    "faq.p1q": "Can lifestyle changes reduce cancer risk?",
    "faq.p1a": "Yes. Maintaining a healthy weight, exercising regularly, limiting alcohol, avoiding smoking, eating a balanced diet rich in fruits and vegetables, and breastfeeding (if possible) can all reduce cancer risk.",
    "faq.p2q": "Does the HPV vaccine prevent cervical cancer?",
    "faq.p2a": "Yes. The HPV vaccine is highly effective at preventing the strains of HPV that cause most cervical cancers. It is recommended for girls and boys aged 9–12, and can be given up to age 26 (or 45 in some cases).",
    "faq.p3q": "Is there a genetic test for cancer risk?",
    "faq.p3a": "Yes. BRCA1 and BRCA2 gene tests can identify elevated risk for breast and ovarian cancer. If you have a family history of these cancers, speak with a genetic counselor about testing options.",
    "faq.sc1q": "When should I start getting mammograms?",
    "faq.sc1a": "Most guidelines recommend annual mammograms starting at age 40–45 for average-risk women. Women with a family history or genetic risk factors may need to start earlier. Consult your doctor for a personalized plan.",
    "faq.sc2q": "How often should I get a Pap smear?",
    "faq.sc2a": "Women aged 21–65 should get a Pap smear every 3 years, or every 5 years if combined with an HPV test. After age 65, screening may no longer be needed if previous results were normal.",
    "faq.sc3q": "Are screening tests painful?",
    "faq.sc3a": "Most screening tests cause minimal discomfort. Mammograms involve brief pressure, Pap smears may cause mild cramping, and blood tests are quick. Any temporary discomfort is far outweighed by the life-saving benefits of early detection.",
    "contact.title": "Contact Us", "contact.sendMsg": "Send a Message",
    "contact.name": "Name", "contact.email": "Email", "contact.message": "Message",
    "contact.sendBtn": "Send Message", "contact.helpline": "Helpline",
    "contact.toll": "Toll-Free Helpline", "contact.emailLabel": "Email Support",
    "contact.hours": "Available", "contact.hoursVal": "24 hours, 7 days a week",
    "contact.address": "Address", "contact.addressVal": "123 Care Street, Chennai, Tamil Nadu",
    "footer.text": "© 2024 Women Cancer Patient Monitoring System. Made with 💗 for awareness and care."
  }
};

// Tamil translations
TRANSLATIONS.ta = {
  "nav.brand": "🎗️ மகளிர் கவலை",
  "nav.home": "முகப்பு", "nav.about": "பற்றி", "nav.monitoring": "கண்காணிப்பு",
  "nav.services": "சேவைகள்", "nav.statistics": "புள்ளிவிவரங்கள்",
  "nav.faq": "அடிக்கடி கேட்கப்படும் கேள்விகள்", "nav.contact": "தொடர்பு",
  "home.title": "மகளிர் புற்றுநோய் நோயாளி கண்காணிப்பு அமைப்பு",
  "home.intro": "புற்றுநோயை எதிர்த்துப் போராடும் பெண்களுக்கான கண்காணிப்பு, விழிப்புணர்வு மற்றும் ஆதரவுக்கான இயக்கம்.",
  "home.btn1": "கண்காணிப்பை தொடங்கு", "home.btn2": "டாஷ்போர்டு பார்க்க",
  "about.title": "மகளிர் புற்றுநோய் பற்றி",
  "about.subtitle": "புற்றுநோய் உலகெங்கும் மில்லியன் கணக்கான பெண்களை பாதிக்கிறது.",
  "about.early": "ஆரம்ப கண்டறிதல்:",
  "about.breast.title": "மார்பக புற்றுநோய்",
  "about.breast.desc": "உலகளவில் பெண்களிடையே மிகவும் பொதுவான புற்றுநோய்.",
  "about.breast.early": " மாதாந்திர சுய பரிசோதனை மற்றும் மேமோகிராம் உதவும்.",
  "about.cervical.title": "கர்ப்பப்பை வாய் புற்றுநோய்",
  "about.cervical.desc": "HPV வைரஸால் ஏற்படும் இந்த புற்றுநோய் தடுப்பூசி மூலம் தடுக்கலாம்.",
  "about.cervical.early": " பாப் ஸ்மியர் மற்றும் HPV சோதனை பரிந்துரைக்கப்படுகிறது.",
  "about.lung.title": "நுரையீரல் புற்றுநோய்",
  "about.lung.desc": "பெண்களில் புற்றுநோய் மரணத்திற்கு முக்கிய காரணம்.",
  "about.lung.early": " ஆண்டுதோறும் CT ஸ்கேன் பரிந்துரைக்கப்படுகிறது.",
  "about.ovarian.title": "கருப்பை புற்றுநோய்",
  "about.ovarian.desc": "அமைதியான கொலையாளி என்று அழைக்கப்படும் இந்த புற்றுநோய் அறிகுறிகள் மிகவும் நுட்பமானவை.",
  "about.ovarian.early": " அல்ட்ராசவுண்ட் மற்றும் CA-125 இரத்த சோதனை உதவும்.",
  "monitoring.title": "நோயாளி கண்காணிப்பு டாஷ்போர்டு",
  "monitoring.patient": "நோயாளி விவரங்கள்", "monitoring.metrics": "உடல்நல அளவீடுகள்",
  "monitoring.trends": "உடல்நல போக்குகள் (7 நாட்கள்)", "monitoring.treatment": "சிகிச்சை கண்காணிப்பு",
  "monitoring.appointments": "வரவிருக்கும் சந்திப்புகள்",
  "monitoring.name": "பெயர்", "monitoring.age": "வயது", "monitoring.cancer": "புற்றுநோய் வகை",
  "monitoring.stage": "நிலை", "monitoring.doctor": "மருத்துவர்",
  "monitoring.heartRate": "இதய துடிப்பு", "monitoring.bp": "இரத்த அழுத்தம்",
  "monitoring.spo2": "ஆக்சிஜன் அளவு", "monitoring.temp": "வெப்பநிலை",
  "monitoring.date": "தேதி", "monitoring.time": "நேரம்", "monitoring.purpose": "நோக்கம்",
  "services.title": "எங்கள் சேவைகள்", "services.book": "சந்திப்பு பதிவு செய்யுங்கள்",
  "services.patientName": "நோயாளி பெயர்", "services.phone": "தொலைபேசி எண்",
  "services.date": "விரும்பிய தேதி", "services.selectDoctor": "மருத்துவரை தேர்ந்தெடுக்கவும்",
  "services.bookBtn": "சந்திப்பு பதிவு",
  "services.edu": "கல்வி வளங்கள்",
  "services.edu1": "மார்பக புற்றுநோய் நிலைகளை புரிந்துகொள்ளுதல்",
  "services.edu2": "ஆரம்ப கண்டறிதல் வீடியோ வழிகாட்டி",
  "services.edu3": "கீமோதெரபி போது ஊட்டச்சத்து",
  "services.edu4": "சிகிச்சை பக்க விளைவுகளை நிர்வகித்தல்",
  "services.edu5": "புற்றுநோய் நோயாளிகளுக்கான மன ஆரோக்கியம்",
  "services.support": "ஆதரவு குழுக்கள்",
  "services.supportDesc": "நீங்கள் தனியாக இல்லை. எங்கள் சமூகத்தில் சேருங்கள்.",
  "services.sg1": "மார்பக புற்றுநோய் போராளிகள்", "services.sg2": "உயிர்பிழைத்தவர்கள் வட்டம்", "services.sg3": "பராமரிப்பாளர் இணைப்பு",
  "services.joinBtn": "குழுவில் சேருங்கள்",
  "services.chat": "உதவி வேண்டுமா?",
  "services.chatDesc": "எங்கள் குழு 24/7 உங்களுக்கு உதவ தயாராக உள்ளது.",
  "services.chatBtn": "💬 அரட்டை தொடங்கு", "services.chatTitle": "மகளிர் கவலை ஆதரவு", "services.send": "அனுப்பு",
  "stats.title": "புற்றுநோய் புள்ளிவிவரங்கள்",
  "stats.subtitle": "அளவை புரிந்துகொள்வது அவசரத்துடன் செயல்பட உதவுகிறது.",
  "stats.s1": "ஆண்டுதோறும் உலகளவில் புதிய மார்பக புற்றுநோய் வழக்குகள் — பெண்களிடையே மிகவும் பொதுவான புற்றுநோய்.",
  "stats.s2": "நிலை I இல் கண்டறியப்படும்போது மார்பக புற்றுநோய்க்கான 5 ஆண்டு உயிர்வாழ்வு விகிதம்.",
  "stats.s3": "உலகளவில் புற்றுநோயுடன் வாழும் பெண்கள்.",
  "stats.s4": "ஆண்டுதோறும் கர்ப்பப்பை வாய் புற்றுநோய் வழக்குகள்.",
  "stats.s5": "அமெரிக்காவில் மட்டும் மார்பக புற்றுநோய் உயிர்பிழைத்தவர்கள்.",
  "stats.s6": "புற்றுநோய் மரணங்களை ஆரம்ப திரையிடல் மூலம் தடுக்கலாம்.",
  "faq.title": "அடிக்கடி கேட்கப்படும் கேள்விகள்",
  "faq.symptoms": "🩺 அறிகுறிகள்", "faq.prevention": "🛡️ தடுப்பு", "faq.screening": "🔬 திரையிடல்",
  "faq.s1q": "மார்பக புற்றுநோயின் ஆரம்ப அறிகுறிகள் என்ன?",
  "faq.s1a": "மார்பில் கட்டி, அளவு மாற்றங்கள், முலைக்காம்பு வெளியேற்றம் ஆகியவை ஆரம்ப அறிகுறிகள்.",
  "faq.s2q": "உடனடி மருத்துவ ஆலோசனை தேவைப்படும் அறிகுறிகள் என்ன?",
  "faq.s2a": "விவரிக்க முடியாத எடை இழப்பு, தொடர்ந்த சோர்வு, அசாதாரண இரத்தப்போக்கு.",
  "faq.s3q": "கருப்பை புற்றுநோய் அறிகுறிகளை எளிதில் அடையாளம் காண முடியுமா?",
  "faq.s3a": "வீக்கம், இடுப்பு வலி, விரைவாக நிரம்பும் உணர்வு ஆகியவை நுட்பமான அறிகுறிகள்.",
  "faq.p1q": "வாழ்க்கை முறை மாற்றங்கள் புற்றுநோய் அபாயத்தை குறைக்குமா?",
  "faq.p1a": "ஆம். ஆரோக்கியமான எடை, உடற்பயிற்சி, மது குறைத்தல், புகைபிடிக்காமல் இருத்தல் உதவும்.",
  "faq.p2q": "HPV தடுப்பூசி கர்ப்பப்பை வாய் புற்றுநோயை தடுக்குமா?",
  "faq.p2a": "ஆம். HPV தடுப்பூசி மிகவும் பயனுள்ளது. 9-12 வயதில் பரிந்துரைக்கப்படுகிறது.",
  "faq.p3q": "புற்றுநோய் அபாயத்திற்கு மரபணு சோதனை உள்ளதா?",
  "faq.p3a": "ஆம். BRCA1 மற்றும் BRCA2 மரபணு சோதனைகள் கிடைக்கின்றன.",
  "faq.sc1q": "மேமோகிராம் எப்போது தொடங்க வேண்டும்?",
  "faq.sc1a": "40-45 வயதில் ஆண்டுதோறும் மேமோகிராம் பரிந்துரைக்கப்படுகிறது.",
  "faq.sc2q": "பாப் ஸ்மியர் எவ்வளவு அடிக்கடி செய்ய வேண்டும்?",
  "faq.sc2a": "21-65 வயது பெண்கள் 3 ஆண்டுகளுக்கு ஒருமுறை பாப் ஸ்மியர் செய்ய வேண்டும்.",
  "faq.sc3q": "திரையிடல் சோதனைகள் வலிக்குமா?",
  "faq.sc3a": "பெரும்பாலான சோதனைகள் குறைந்த அசௌகரியத்தை ஏற்படுத்துகின்றன.",
  "contact.title": "தொடர்பு கொள்ளுங்கள்", "contact.sendMsg": "செய்தி அனுப்புங்கள்",
  "contact.name": "பெயர்", "contact.email": "மின்னஞ்சல்", "contact.message": "செய்தி",
  "contact.sendBtn": "செய்தி அனுப்பு", "contact.helpline": "உதவி எண்",
  "contact.toll": "இலவச உதவி எண்", "contact.emailLabel": "மின்னஞ்சல் ஆதரவு",
  "contact.hours": "கிடைக்கும் நேரம்", "contact.hoursVal": "24 மணி நேரமும், வாரம் 7 நாட்களும்",
  "contact.address": "முகவரி", "contact.addressVal": "123 கவலை தெரு, சென்னை, தமிழ்நாடு",
  "footer.text": "© 2024 மகளிர் புற்றுநோய் நோயாளி கண்காணிப்பு அமைப்பு. விழிப்புணர்வுக்காக 💗 உடன் செய்யப்பட்டது."
};

// Hindi translations
TRANSLATIONS.hi = {
  "nav.brand": "🎗️ महिला देखभाल",
  "nav.home": "होम", "nav.about": "के बारे में", "nav.monitoring": "निगरानी",
  "nav.services": "सेवाएं", "nav.statistics": "आंकड़े",
  "nav.faq": "सामान्य प्रश्न", "nav.contact": "संपर्क",
  "home.title": "महिला कैंसर रोगी निगरानी प्रणाली",
  "home.intro": "कैंसर से लड़ रही महिलाओं के लिए निगरानी, जागरूकता और सहायता का एक करुणामय मंच।",
  "home.btn1": "निगरानी शुरू करें", "home.btn2": "डैशबोर्ड देखें",
  "about.title": "महिलाओं के कैंसर के बारे में",
  "about.subtitle": "कैंसर दुनिया भर में लाखों महिलाओं को प्रभावित करता है।",
  "about.early": "प्रारंभिक पहचान:",
  "about.breast.title": "स्तन कैंसर",
  "about.breast.desc": "दुनिया भर में महिलाओं में सबसे आम कैंसर।",
  "about.breast.early": " मासिक स्व-परीक्षण और मैमोग्राम से जीवित रहने की दर बढ़ती है।",
  "about.cervical.title": "गर्भाशय ग्रीवा कैंसर",
  "about.cervical.desc": "HPV वायरस के कारण होने वाला यह कैंसर टीकाकरण से रोका जा सकता है।",
  "about.cervical.early": " नियमित पैप स्मीयर और HPV परीक्षण की सिफारिश की जाती है।",
  "about.lung.title": "फेफड़े का कैंसर",
  "about.lung.desc": "महिलाओं में कैंसर से मृत्यु का प्रमुख कारण।",
  "about.lung.early": " उच्च जोखिम वाले व्यक्तियों के लिए वार्षिक CT स्कैन की सिफारिश की जाती है।",
  "about.ovarian.title": "डिम्बग्रंथि कैंसर",
  "about.ovarian.desc": "अक्सर 'मूक हत्यारा' कहा जाता है, इसके लक्षण सूक्ष्म होते हैं।",
  "about.ovarian.early": " अल्ट्रासाउंड और CA-125 रक्त परीक्षण प्रारंभिक निदान में मदद करते हैं।",
  "monitoring.title": "रोगी निगरानी डैशबोर्ड",
  "monitoring.patient": "रोगी विवरण", "monitoring.metrics": "स्वास्थ्य मेट्रिक्स",
  "monitoring.trends": "स्वास्थ्य रुझान (7 दिन)", "monitoring.treatment": "उपचार ट्रैकर",
  "monitoring.appointments": "आगामी अपॉइंटमेंट",
  "monitoring.name": "नाम", "monitoring.age": "आयु", "monitoring.cancer": "कैंसर प्रकार",
  "monitoring.stage": "चरण", "monitoring.doctor": "डॉक्टर",
  "monitoring.heartRate": "हृदय गति", "monitoring.bp": "रक्तचाप",
  "monitoring.spo2": "SpO2", "monitoring.temp": "तापमान",
  "monitoring.date": "तारीख", "monitoring.time": "समय", "monitoring.purpose": "उद्देश्य",
  "services.title": "हमारी सेवाएं", "services.book": "अपॉइंटमेंट बुक करें",
  "services.patientName": "रोगी का नाम", "services.phone": "संपर्क नंबर",
  "services.date": "पसंदीदा तारीख", "services.selectDoctor": "डॉक्टर चुनें",
  "services.bookBtn": "अपॉइंटमेंट बुक करें",
  "services.edu": "शैक्षिक संसाधन",
  "services.edu1": "स्तन कैंसर के चरणों को समझना",
  "services.edu2": "प्रारंभिक पहचान वीडियो गाइड",
  "services.edu3": "कीमोथेरेपी के दौरान पोषण",
  "services.edu4": "उपचार के दुष्प्रभावों का प्रबंधन",
  "services.edu5": "कैंसर रोगियों के लिए मानसिक स्वास्थ्य",
  "services.support": "सहायता समूह",
  "services.supportDesc": "आप अकेले नहीं हैं। हमारे समुदाय से जुड़ें।",
  "services.sg1": "स्तन कैंसर योद्धा", "services.sg2": "उत्तरजीवी मंडल", "services.sg3": "देखभालकर्ता कनेक्ट",
  "services.joinBtn": "समूह में शामिल हों",
  "services.chat": "मदद चाहिए?",
  "services.chatDesc": "हमारी टीम 24/7 आपकी मदद के लिए उपलब्ध है।",
  "services.chatBtn": "💬 चैट शुरू करें", "services.chatTitle": "महिला देखभाल सहायता", "services.send": "भेजें",
  "stats.title": "कैंसर आंकड़े",
  "stats.subtitle": "पैमाने को समझना हमें तत्परता से कार्य करने में मदद करता है।",
  "stats.s1": "हर साल वैश्विक स्तर पर नए स्तन कैंसर के मामले — महिलाओं में सबसे आम कैंसर।",
  "stats.s2": "चरण I में पता चलने पर स्तन कैंसर के लिए 5 साल की जीवित रहने की दर।",
  "stats.s3": "दुनिया भर में कैंसर के साथ जी रही महिलाएं।",
  "stats.s4": "वार्षिक गर्भाशय ग्रीवा कैंसर के मामले।",
  "stats.s5": "अकेले अमेरिका में स्तन कैंसर से बचे लोग।",
  "stats.s6": "कैंसर से होने वाली मौतों को प्रारंभिक जांच से रोका जा सकता है।",
  "faq.title": "सामान्य प्रश्न",
  "faq.symptoms": "🩺 लक्षण", "faq.prevention": "🛡️ रोकथाम", "faq.screening": "🔬 जांच",
  "faq.s1q": "स्तन कैंसर के शुरुआती लक्षण क्या हैं?",
  "faq.s1a": "स्तन में गांठ, आकार में बदलाव, निप्पल से स्राव शुरुआती लक्षण हैं।",
  "faq.s2q": "किन लक्षणों पर तुरंत डॉक्टर से मिलना चाहिए?",
  "faq.s2a": "अस्पष्ट वजन घटना, लगातार थकान, असामान्य रक्तस्राव।",
  "faq.s3q": "क्या डिम्बग्रंथि कैंसर के लक्षण आसानी से पहचाने जा सकते हैं?",
  "faq.s3a": "सूजन, श्रोणि दर्द, जल्दी भरा हुआ महसूस करना सूक्ष्म लक्षण हैं।",
  "faq.p1q": "क्या जीवनशैली में बदलाव कैंसर के जोखिम को कम कर सकते हैं?",
  "faq.p1a": "हां। स्वस्थ वजन, व्यायाम, शराब सीमित करना, धूम्रपान न करना मदद करता है।",
  "faq.p2q": "क्या HPV वैक्सीन गर्भाशय ग्रीवा कैंसर को रोकती है?",
  "faq.p2a": "हां। HPV वैक्सीन बहुत प्रभावी है। 9-12 साल की उम्र में अनुशंसित।",
  "faq.p3q": "क्या कैंसर जोखिम के लिए आनुवंशिक परीक्षण है?",
  "faq.p3a": "हां। BRCA1 और BRCA2 जीन परीक्षण उपलब्ध हैं।",
  "faq.sc1q": "मैमोग्राम कब शुरू करना चाहिए?",
  "faq.sc1a": "40-45 साल की उम्र से वार्षिक मैमोग्राम की सिफारिश की जाती है।",
  "faq.sc2q": "पैप स्मीयर कितनी बार करवाना चाहिए?",
  "faq.sc2a": "21-65 साल की महिलाओं को हर 3 साल में पैप स्मीयर करवाना चाहिए।",
  "faq.sc3q": "क्या जांच परीक्षण दर्दनाक होते हैं?",
  "faq.sc3a": "अधिकांश परीक्षणों में न्यूनतम असुविधा होती है।",
  "contact.title": "संपर्क करें", "contact.sendMsg": "संदेश भेजें",
  "contact.name": "नाम", "contact.email": "ईमेल", "contact.message": "संदेश",
  "contact.sendBtn": "संदेश भेजें", "contact.helpline": "हेल्पलाइन",
  "contact.toll": "टोल-फ्री हेल्पलाइन", "contact.emailLabel": "ईमेल सहायता",
  "contact.hours": "उपलब्ध", "contact.hoursVal": "24 घंटे, सप्ताह के 7 दिन",
  "contact.address": "पता", "contact.addressVal": "123 केयर स्ट्रीट, चेन्नई, तमिलनाडु",
  "footer.text": "© 2024 महिला कैंसर रोगी निगरानी प्रणाली। जागरूकता के लिए 💗 के साथ बनाया गया।"
};

// ===== CONTROLLERS =====

// --- NavController ---
const NavController = {
  init() {
    const toggle = document.getElementById('navToggle');
    const links = document.getElementById('navLinks');
    toggle.addEventListener('click', () => links.classList.toggle('open'));
    links.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', e => {
        e.preventDefault();
        links.classList.remove('open');
        const id = a.getAttribute('href').slice(1);
        scrollToSection(id);
      });
    });
  }
};

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

// --- DashboardController ---
const DashboardController = {
  renderPatientDetails(data) {
    document.getElementById('p-name').textContent   = data.name;
    document.getElementById('p-age').textContent    = data.age + ' years';
    document.getElementById('p-cancer').textContent = data.cancerType;
    document.getElementById('p-stage').textContent  = 'Stage ' + data.stage;
    document.getElementById('p-doctor').textContent = data.doctor;
  },
  renderHealthMetrics(metrics) {
    document.getElementById('m-heart').textContent = metrics.heartRate.value + ' ' + metrics.heartRate.unit;
    document.getElementById('m-bp').textContent    = metrics.bloodPressure.value + ' ' + metrics.bloodPressure.unit;
    document.getElementById('m-spo2').textContent  = metrics.spO2.value + metrics.spO2.unit;
    document.getElementById('m-temp').textContent  = metrics.temperature.value + metrics.temperature.unit;
  },
  renderTreatmentTracker(data) {
    const list = document.getElementById('treatmentList');
    list.innerHTML = data.map(t => `
      <li class="treatment-item">
        <span class="treatment-status status-${t.status}">${t.status.replace('-', ' ')}</span>
        <span>${t.name}</span>
        <span style="margin-left:auto;font-size:0.8rem;color:var(--color-text-muted)">${t.date}</span>
      </li>`).join('');
  },
  renderAppointmentTracker(data) {
    const tbody = document.getElementById('appointmentBody');
    tbody.innerHTML = data.map(a => `
      <tr>
        <td>${a.date}</td>
        <td>${a.time}</td>
        <td>${a.doctor}</td>
        <td>${a.purpose}</td>
      </tr>`).join('');
  },
  initChart(chartData) {
    if (typeof Chart === 'undefined') return;
    const ctx = document.getElementById('healthChart');
    if (!ctx) return;
    new Chart(ctx, {
      type: 'line',
      data: {
        labels: chartData.labels,
        datasets: [
          {
            label: 'Heart Rate (bpm)',
            data: chartData.heartRate,
            borderColor: '#e91e8c',
            backgroundColor: 'rgba(233,30,140,0.08)',
            tension: 0.4, fill: true, pointRadius: 4
          },
          {
            label: 'SpO2 (%)',
            data: chartData.spO2,
            borderColor: '#9c27b0',
            backgroundColor: 'rgba(156,39,176,0.08)',
            tension: 0.4, fill: true, pointRadius: 4
          },
          {
            label: 'Temperature (°F)',
            data: chartData.temperature,
            borderColor: '#ff7043',
            backgroundColor: 'rgba(255,112,67,0.08)',
            tension: 0.4, fill: true, pointRadius: 4
          }
        ]
      },
      options: {
        responsive: true,
        plugins: { legend: { position: 'top' } },
        scales: { y: { beginAtZero: false } }
      }
    });
  },
  init() {
    this.renderPatientDetails(PATIENT_DATA);
    this.renderHealthMetrics(HEALTH_METRICS);
    this.renderTreatmentTracker(TREATMENT_DATA);
    this.renderAppointmentTracker(APPOINTMENTS_DATA);
    this.initChart(CHART_DATA);
    // Entrance animation via IntersectionObserver
    const metricsCard = document.querySelector('.metrics-card');
    if (metricsCard) {
      const obs = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.querySelectorAll('.metric-value').forEach((el, i) => {
              el.style.transition = `opacity 0.5s ease ${i * 0.15}s, transform 0.5s ease ${i * 0.15}s`;
              el.style.opacity = '0'; el.style.transform = 'translateY(10px)';
              setTimeout(() => { el.style.opacity = '1'; el.style.transform = 'translateY(0)'; }, 50);
            });
            obs.unobserve(e.target);
          }
        });
      }, { threshold: 0.3 });
      obs.observe(metricsCard);
    }
  }
};

// --- FormValidator ---
const FormValidator = {
  validateAppointmentForm(formEl) {
    const name   = formEl.querySelector('#appt-name');
    const phone  = formEl.querySelector('#appt-phone');
    const date   = formEl.querySelector('#appt-date');
    const doctor = formEl.querySelector('#appt-doctor');
    const errors = {};
    [name, phone, date, doctor].forEach(el => { el.classList.remove('invalid'); });

    if (!name.value.trim())   { errors.name   = 'Patient name is required.';   name.classList.add('invalid'); }
    if (!phone.value.trim())  { errors.phone  = 'Contact number is required.'; phone.classList.add('invalid'); }
    else if (!/^\+?[\d\s\-]{7,15}$/.test(phone.value.trim())) { errors.phone = 'Enter a valid phone number.'; phone.classList.add('invalid'); }
    if (!date.value)          { errors.date   = 'Please select a date.';       date.classList.add('invalid'); }
    if (!doctor.value)        { errors.doctor = 'Please select a doctor.';     doctor.classList.add('invalid'); }

    document.getElementById('err-appt-name').textContent   = errors.name   || '';
    document.getElementById('err-appt-phone').textContent  = errors.phone  || '';
    document.getElementById('err-appt-date').textContent   = errors.date   || '';
    document.getElementById('err-appt-doctor').textContent = errors.doctor || '';

    return { valid: Object.keys(errors).length === 0, errors };
  },
  validateContactForm(formEl) {
    const name    = formEl.querySelector('#c-name');
    const email   = formEl.querySelector('#c-email');
    const message = formEl.querySelector('#c-message');
    const errors  = {};
    [name, email, message].forEach(el => el.classList.remove('invalid'));

    if (!name.value.trim())    { errors.name    = 'Name is required.';           name.classList.add('invalid'); }
    if (!email.value.trim())   { errors.email   = 'Email is required.';          email.classList.add('invalid'); }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) { errors.email = 'Enter a valid email address.'; email.classList.add('invalid'); }
    if (!message.value.trim()) { errors.message = 'Message cannot be empty.';    message.classList.add('invalid'); }

    document.getElementById('err-c-name').textContent    = errors.name    || '';
    document.getElementById('err-c-email').textContent   = errors.email   || '';
    document.getElementById('err-c-message').textContent = errors.message || '';

    return { valid: Object.keys(errors).length === 0, errors };
  }
};

// --- ThemeController ---
const ThemeController = {
  toggle() {
    const isDark = document.body.classList.toggle('dark-mode');
    this.persist(isDark ? 'dark' : 'light');
    document.getElementById('themeToggle').textContent = isDark ? '☀️' : '🌙';
  },
  persist(value) {
    try { localStorage.setItem('theme', value); } catch(e) {}
  },
  init() {
    let theme = 'light';
    try { theme = localStorage.getItem('theme') || 'light'; } catch(e) {}
    if (theme === 'dark') {
      document.body.classList.add('dark-mode');
      document.getElementById('themeToggle').textContent = '☀️';
    }
    document.getElementById('themeToggle').addEventListener('click', () => this.toggle());
  }
};

// --- LanguageController ---
const LanguageController = {
  setLanguage(code) {
    const t = TRANSLATIONS[code] || TRANSLATIONS.en;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const val = t[key] !== undefined ? t[key] : (TRANSLATIONS.en[key] || '');
      el.textContent = val;
    });
    document.documentElement.lang = code;
  },
  persist(code) {
    try { localStorage.setItem('lang', code); } catch(e) {}
  },
  init() {
    let lang = 'en';
    try { lang = localStorage.getItem('lang') || 'en'; } catch(e) {}
    const sel = document.getElementById('langSelect');
    sel.value = lang;
    this.setLanguage(lang);
    sel.addEventListener('change', () => {
      this.setLanguage(sel.value);
      this.persist(sel.value);
    });
  }
};

// --- AccessibilityController ---
const AccessibilityController = {
  toggle() {
    const isLarge = document.body.classList.toggle('large-text');
    this.persist(isLarge ? 'large' : 'normal');
  },
  persist(value) {
    try { localStorage.setItem('largeText', value); } catch(e) {}
  },
  init() {
    let pref = 'normal';
    try { pref = localStorage.getItem('largeText') || 'normal'; } catch(e) {}
    if (pref === 'large') document.body.classList.add('large-text');
    document.getElementById('accessToggle').addEventListener('click', () => this.toggle());
  }
};

// --- AnimationController ---
const AnimationController = {
  init() {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.15 });
    document.querySelectorAll('.animate-on-scroll').forEach(el => obs.observe(el));
  }
};

// --- FAQController ---
const FAQController = {
  init() {
    document.querySelectorAll('.faq-question').forEach(btn => {
      btn.addEventListener('click', () => {
        const answer = btn.nextElementSibling;
        const isOpen = answer.classList.contains('open');
        // Close all
        document.querySelectorAll('.faq-answer').forEach(a => a.classList.remove('open'));
        document.querySelectorAll('.faq-question').forEach(b => b.classList.remove('open'));
        // Open clicked if it was closed
        if (!isOpen) {
          answer.classList.add('open');
          btn.classList.add('open');
        }
      });
    });
  }
};

// --- Chat ---
function sendChat() {
  const input = document.getElementById('chatInput');
  const msgs  = document.querySelector('.chat-messages');
  const text  = input.value.trim();
  if (!text) return;
  msgs.innerHTML += `<div class="chat-msg user">${text}</div>`;
  input.value = '';
  setTimeout(() => {
    msgs.innerHTML += `<div class="chat-msg bot">Thank you for reaching out. A care coordinator will respond shortly. 💗</div>`;
    msgs.scrollTop = msgs.scrollHeight;
  }, 800);
  msgs.scrollTop = msgs.scrollHeight;
}

document.getElementById('chatBtn').addEventListener('click', () => {
  document.getElementById('chatWidget').classList.toggle('open');
});

document.getElementById('chatInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') sendChat();
});

// --- Form submissions ---
document.getElementById('appointmentForm').addEventListener('submit', e => {
  e.preventDefault();
  const result = FormValidator.validateAppointmentForm(e.target);
  const success = document.getElementById('appt-success');
  if (result.valid) {
    success.textContent = '✅ Appointment booked successfully! We will confirm via SMS.';
    e.target.reset();
  } else {
    success.textContent = '';
  }
});

document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const result = FormValidator.validateContactForm(e.target);
  const success = document.getElementById('contact-success');
  if (result.valid) {
    success.textContent = '✅ Message sent! Our team will get back to you within 24 hours.';
    e.target.reset();
  } else {
    success.textContent = '';
  }
});

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  NavController.init();
  DashboardController.init();
  ThemeController.init();
  LanguageController.init();
  AccessibilityController.init();
  AnimationController.init();
  FAQController.init();
});

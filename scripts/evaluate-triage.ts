import "dotenv/config";
import { classifyGrievanceText } from "../src/utils/triageClassifier";
import type { DepartmentType } from "../src/types";

type BenchmarkLanguage =
  | "English"
  | "Hinglish"
  | "Hindi (Devanagari)"
  | "Marathi"
  | "Bengali"
  | "Tamil"
  | "Telugu"
  | "Kannada"
  | "Gujarati"
  | "Punjabi"
  | "Malayalam";

interface BenchmarkCase {
  id: string;
  language: BenchmarkLanguage;
  split?: "standard" | "unseen-zero-shot";
  text: string;
  expected: DepartmentType;
  note?: string;
}

const DEPARTMENTS: DepartmentType[] = [
  "Power & Electricity",
  "Water Resources",
  "Roads & Infrastructure",
  "Public Health & Sanitation",
];

/**
 * Balanced 60-sample multi-lingual civic grievance benchmark (15 per department).
 * Includes English, Hinglish, Devanagari Hindi, and tricky boundary cases.
 */
export const BENCHMARK_DATASET: BenchmarkCase[] = [
  // =========================================================================
  // 1. Power & Electricity (15 samples)
  // =========================================================================
  {
    id: "PWR-01",
    language: "Hinglish",
    text: "mere area pichle 2 din se light nhi aayi h",
    expected: "Power & Electricity",
    note: "Colloquial power outage (original reported bug)",
  },
  {
    id: "PWR-02",
    language: "Hinglish",
    text: "Sector 18 market ke main transformer se continuous sparks aur blast jaisi aawaz aa rahi hai",
    expected: "Power & Electricity",
  },
  {
    id: "PWR-03",
    language: "English",
    text: "High voltage 11kV cable snapped and is hanging near the school gate with active sparking",
    expected: "Power & Electricity",
  },
  {
    id: "PWR-04",
    language: "English",
    text: "Frequent load shedding and voltage fluctuations damaging home appliances in Block C",
    expected: "Power & Electricity",
  },
  {
    id: "PWR-05",
    language: "Hinglish",
    text: "gali ke pole par street light 1 hafte se kharab hai aur raat ko poora andhera rehta hai",
    expected: "Power & Electricity",
  },
  {
    id: "PWR-06",
    language: "Hinglish",
    text: "ghar ke bahar bijli ka meter jal gaya hai aur taar me current aa raha hai",
    expected: "Power & Electricity",
  },
  {
    id: "PWR-07",
    language: "Hindi (Devanagari)",
    text: "हमारे मोहल्ले में पिछले तीन दिन से बिजली नहीं आ रही है और ट्रांसफार्मर से धुआं निकल रहा है",
    expected: "Power & Electricity",
  },
  {
    id: "PWR-08",
    language: "Hindi (Devanagari)",
    text: "मुख्य बाजार में खंभे का बिजली का तार टूट कर नीचे गिर गया है जिससे करंट लगने का खतरा है",
    expected: "Power & Electricity",
  },
  {
    id: "PWR-09",
    language: "English",
    text: "Complete blackout in Ward 12 since midnight after substation feeder tripped",
    expected: "Power & Electricity",
  },
  {
    id: "PWR-10",
    language: "Hinglish",
    text: "subah se phase ud gaya hai, inverter bhi discharge ho gaya batti gul hai",
    expected: "Power & Electricity",
  },
  {
    id: "PWR-11",
    language: "English",
    text: "Electricity supply disconnected despite bill payment, meter box sparking during rain",
    expected: "Power & Electricity",
  },
  {
    id: "PWR-12",
    language: "Hinglish",
    text: "hamare ward me roz shaam ko 4 ghante power cut hota hai aur dim light aati hai",
    expected: "Power & Electricity",
  },
  {
    id: "PWR-13",
    language: "Hindi (Devanagari)",
    text: "गली नंबर 4 की स्ट्रीट लाइट बंद पड़ी है और रात में अंधेरा रहता है",
    expected: "Power & Electricity",
  },
  {
    id: "PWR-14",
    language: "English",
    text: "Short circuit on overhead distribution pole causing sparks near residential balcony",
    expected: "Power & Electricity",
  },
  {
    id: "PWR-15",
    language: "Hinglish",
    text: "electric shock lag raha hai khambe ko chhune par, earthing check karwayein",
    expected: "Power & Electricity",
  },

  // =========================================================================
  // 2. Water Resources (15 samples)
  // =========================================================================
  {
    id: "WTR-01",
    language: "Hinglish",
    text: "peene ka paani nahi aa raha hai pichle 3 din se hamare sector mein",
    expected: "Water Resources",
  },
  {
    id: "WTR-02",
    language: "Hinglish",
    text: "nal me bilkul kaala aur ganda paani aa raha hai, baccho ko bimari ho rahi hai",
    expected: "Water Resources",
  },
  {
    id: "WTR-03",
    language: "English",
    text: "Main drinking water pipeline burst near Sector 9 junction wasting thousands of liters",
    expected: "Water Resources",
  },
  {
    id: "WTR-04",
    language: "Hindi (Devanagari)",
    text: "ग्राम सुजानपुर में मुख्य सिंचाई नहर का तटबंध टूटने से कुएं में गंदा पानी भर गया है और 200 घरों में पीने का पानी बंद है",
    expected: "Water Resources",
  },
  {
    id: "WTR-05",
    language: "Hindi (Devanagari)",
    text: "पिछले चार दिनों से नल में पानी नहीं आ रहा है, जल विभाग से टैंकर भिजवाने की कृपा करें",
    expected: "Water Resources",
  },
  {
    id: "WTR-06",
    language: "English",
    text: "No water supply in Ward 5 taps for 48 hours, residents forced to buy private tankers",
    expected: "Water Resources",
  },
  {
    id: "WTR-07",
    language: "Hinglish",
    text: "colony ka borewell aur submersible motor kharab ho gayi hai tanki khali padi hai",
    expected: "Water Resources",
  },
  {
    id: "WTR-08",
    language: "English",
    text: "Severe water leakage from underground municipal supply line flooding basement parking",
    expected: "Water Resources",
  },
  {
    id: "WTR-09",
    language: "Hinglish",
    text: "handpump kharab pada hai aur subah se paani bilkul band hai",
    expected: "Water Resources",
  },
  {
    id: "WTR-10",
    language: "English",
    text: "Tap water smells foul and looks yellowish indicating pipeline contamination",
    expected: "Water Resources",
    note: "Tricky: contains 'smell' (sanitation) alongside tap water contamination",
  },
  {
    id: "WTR-11",
    language: "Hindi (Devanagari)",
    text: "मोहल्ले की पानी की टंकी की सप्लाई बंद है और हैण्डपम्प भी सूखा पड़ा है",
    expected: "Water Resources",
  },
  {
    id: "WTR-12",
    language: "Hinglish",
    text: "jal board ke pipe line me darar aa gayi hai aur peela paani supply ho raha hai",
    expected: "Water Resources",
  },
  {
    id: "WTR-13",
    language: "English",
    text: "Dry taps across entire apartment block due to municipal booster pump failure",
    expected: "Water Resources",
  },
  {
    id: "WTR-14",
    language: "Hinglish",
    text: "nehar ka bandh tootne wala hai aur paani khet aur kuan me ghus raha hai",
    expected: "Water Resources",
  },
  {
    id: "WTR-15",
    language: "English",
    text: "Drinking water pressure is extremely low on upper floors despite scheduled supply hours",
    expected: "Water Resources",
  },

  // =========================================================================
  // 3. Roads & Infrastructure (15 samples)
  // =========================================================================
  {
    id: "RDS-01",
    language: "Hinglish",
    text: "sadak par bohot bada gaddha hai aur roz bike wale gir kar accident ho raha hai",
    expected: "Roads & Infrastructure",
  },
  {
    id: "RDS-02",
    language: "English",
    text: "Deep potholes on the main service road near Sector 4 roundabout causing skidding",
    expected: "Roads & Infrastructure",
  },
  {
    id: "RDS-03",
    language: "English",
    text: "Road caved in forming a 3 meter sinkhole on MG Road flyover approach",
    expected: "Roads & Infrastructure",
  },
  {
    id: "RDS-04",
    language: "Hinglish",
    text: "main road par khula manhole hai aur manhole ka dhakkan gayab hai",
    expected: "Roads & Infrastructure",
  },
  {
    id: "RDS-05",
    language: "Hindi (Devanagari)",
    text: "मुख्य सड़क पूरी तरह टूट चुकी है और बड़े-बड़े गड्ढे हो गए हैं जिससे दुर्घटना का डर है",
    expected: "Roads & Infrastructure",
  },
  {
    id: "RDS-06",
    language: "Hindi (Devanagari)",
    text: "चौराहे का ट्रैफिक सिग्नल खराब है और सड़क का डिवाइडर भी टूटा पड़ा है",
    expected: "Roads & Infrastructure",
  },
  {
    id: "RDS-07",
    language: "English",
    text: "Traffic light at central intersection has been non-functional for three days",
    expected: "Roads & Infrastructure",
    note: "Tricky: contains 'light' (power) inside 'traffic light'",
  },
  {
    id: "RDS-08",
    language: "Hinglish",
    text: "footpath aur divider toot gaya hai, PWD ko turant repair karwana chahiye",
    expected: "Roads & Infrastructure",
  },
  {
    id: "RDS-09",
    language: "English",
    text: "Bridge guardrail damaged after truck collision posing severe fall hazard",
    expected: "Roads & Infrastructure",
  },
  {
    id: "RDS-10",
    language: "Hinglish",
    text: "barish ke baad poori sadak ukhad gayi hai aur rasta band ho gaya hai",
    expected: "Roads & Infrastructure",
  },
  {
    id: "RDS-11",
    language: "English",
    text: "Missing manhole cover in middle of asphalt carriageway near bus stand",
    expected: "Roads & Infrastructure",
  },
  {
    id: "RDS-12",
    language: "Hinglish",
    text: "speed breaker bina marking ke bana diya hai aur zebra crossing bhi mit gayi hai",
    expected: "Roads & Infrastructure",
  },
  {
    id: "RDS-13",
    language: "Hindi (Devanagari)",
    text: "फ्लाईओवर के नीचे फुटपाथ धंस गया है और सड़क पर बड़ा खड्डा बन गया है",
    expected: "Roads & Infrastructure",
  },
  {
    id: "RDS-14",
    language: "English",
    text: "Culvert slab collapsed on link road blocking emergency ambulance movement",
    expected: "Roads & Infrastructure",
  },
  {
    id: "RDS-15",
    language: "Hinglish",
    text: "gali ka rasta kharab hai aur sadak dhas gayi hai",
    expected: "Roads & Infrastructure",
  },

  // =========================================================================
  // 4. Public Health & Sanitation (15 samples)
  // =========================================================================
  {
    id: "SAN-01",
    language: "Hinglish",
    text: "kooda pichle 4 din se nahi uthaya gaya hai aur bohot badboo aa rahi hai",
    expected: "Public Health & Sanitation",
  },
  {
    id: "SAN-02",
    language: "Hinglish",
    text: "hamari colony ki naali jaam hai aur gutter overflow ho raha hai, machhar badh gaye hain",
    expected: "Public Health & Sanitation",
  },
  {
    id: "SAN-03",
    language: "English",
    text: "Illegal dumping of hospital biomedical waste and syringes near primary school",
    expected: "Public Health & Sanitation",
  },
  {
    id: "SAN-04",
    language: "English",
    text: "Uncollected garbage piling up on street corner attracting stray dogs and severe stink",
    expected: "Public Health & Sanitation",
  },
  {
    id: "SAN-05",
    language: "Hindi (Devanagari)",
    text: "मोहल्ले में कई दिनों से कूड़ा नहीं उठाया गया है और नाली ओवरफ्लो होकर गंदगी फैल रही है",
    expected: "Public Health & Sanitation",
  },
  {
    id: "SAN-06",
    language: "Hindi (Devanagari)",
    text: "सार्वजनिक शौचालय में सफाई नहीं हो रही है और मच्छरों से डेंगू फैलने का खतरा है",
    expected: "Public Health & Sanitation",
  },
  {
    id: "SAN-07",
    language: "Hinglish",
    text: "kachre ka dher laga hai aur safai karmi pichle hafte se nahi aaya",
    expected: "Public Health & Sanitation",
  },
  {
    id: "SAN-08",
    language: "English",
    text: "Dead animal carcass lying near community park gate causing unbearable odor",
    expected: "Public Health & Sanitation",
  },
  {
    id: "SAN-09",
    language: "Hinglish",
    text: "ganda naala overflow kar raha hai aur dengue malaria ke machhar paida ho rahe hain",
    expected: "Public Health & Sanitation",
  },
  {
    id: "SAN-10",
    language: "English",
    text: "Public toilet and urinal block at market complex is completely choked and unhygienic",
    expected: "Public Health & Sanitation",
  },
  {
    id: "SAN-11",
    language: "Hinglish",
    text: "safai nahi hui hai aur har jagah kachra aur gandagi phaili hui hai",
    expected: "Public Health & Sanitation",
  },
  {
    id: "SAN-12",
    language: "English",
    text: "Blocked stormwater drainage line overflowing with raw sewage behind residential lane",
    expected: "Public Health & Sanitation",
  },
  {
    id: "SAN-13",
    language: "Hindi (Devanagari)",
    text: "बाजार के पास कचरे का ढेर लगा हुआ है जिससे भयंकर बदबू आ रही है",
    expected: "Public Health & Sanitation",
  },
  {
    id: "SAN-14",
    language: "Hinglish",
    text: "road ke kinare mara hua janwar pada hai aur bohot durgandh aa rahi hai",
    expected: "Public Health & Sanitation",
    note: "Tricky: mentions 'road ke kinare' (road) while the issue is dead animal carcass / sanitation",
  },
  {
    id: "SAN-15",
    language: "English",
    text: "Municipal sweeper has not visited Ward 8 for a week and trash bins are overflowing",
    expected: "Public Health & Sanitation",
  },

  // =========================================================================
  // 5. Regional Indic Languages (16 samples: 8 languages x 2, 4 per dept)
  // =========================================================================
  {
    id: "REG-MR-01",
    language: "Marathi",
    text: "मुख्य रस्त्यावरील ट्रान्सफॉर्मरमधून ठिणग्या उडत असून ११ केव्ही वीज तार खाली पडली आहे. कृपया त्वरित वीज पुरवठा खंडित करा.",
    expected: "Power & Electricity",
    note: "From OperationsPage mr-IN sample; mentions road context alongside transformer sparks",
  },
  {
    id: "REG-MR-02",
    language: "Marathi",
    text: "आमच्या भागात गेल्या तीन दिवसांपासून पिण्याचे पाणी येत नाही आणि नळ कोरडे पडले आहेत.",
    expected: "Water Resources",
  },
  {
    id: "REG-BN-01",
    language: "Bengali",
    text: "সেক্টর ১৮ মার্কেটের কাছে প্রধান ট্রান্সফরমার থেকে স্ফুলিঙ্গ বের হচ্ছে এবং ১১ কেভি তার রাস্তায় ঝুলে আছে। দ্রুত বিদ্যুৎ সংযোগ বিচ্ছিন্ন করুন।",
    expected: "Power & Electricity",
    note: "From OperationsPage bn-IN sample",
  },
  {
    id: "REG-BN-02",
    language: "Bengali",
    text: "রাস্তার উপর বড় গর্ত হয়ে গেছে এবং ফুটপাথ ভেঙে যাওয়ায় দুর্ঘটনা ঘটছে।",
    expected: "Roads & Infrastructure",
  },
  {
    id: "REG-TA-01",
    language: "Tamil",
    text: "செக்டார் 18 மெயின் டிரான்ஸ்பார்மரில் தீப்பொறிகள் பறக்கின்றன, 11kV மின்கம்பி சாலையில் விழுந்துள்ளது. உடனடியாக மின்சாரத்தை துண்டிக்கவும்.",
    expected: "Power & Electricity",
    note: "From OperationsPage ta-IN sample",
  },
  {
    id: "REG-TA-02",
    language: "Tamil",
    text: "தெருவில் குப்பை அள்ளப்படவில்லை, சாக்கடை நிரம்பி துர்நாற்றம் மற்றும் கொசு தொல்லை அதிகமாக உள்ளது.",
    expected: "Public Health & Sanitation",
  },
  {
    id: "REG-TE-01",
    language: "Telugu",
    text: "సెక్టార్ 18 మార్కెట్ వద్ద ట్రాన్స్‌ఫార్మర్ నుండి నిప్పురవ్వలు వస్తున్నాయి మరియు 11kV వైర్ రోడ్డుపై పడి ఉంది. వెంటనే పవర్ కట్ చేయండి.",
    expected: "Power & Electricity",
    note: "From OperationsPage te-IN sample",
  },
  {
    id: "REG-TE-02",
    language: "Telugu",
    text: "కాలనీలో మంచినీరు రావడం లేదు మరియు కుళాయి పైపు పగిలి నీరు వృధా అవుతోంది.",
    expected: "Water Resources",
  },
  {
    id: "REG-KN-01",
    language: "Kannada",
    text: "ಮುಖ್ಯ ರಸ್ತೆಯಲ್ಲಿ ದೊಡ್ಡ ಗುಂಡಿ ಬಿದ್ದಿದ್ದು ವಾಹನ ಸವಾರರಿಗೆ ಅಪಾಯವಾಗಿದೆ, ಫುಟ್‌ಪಾತ್ ಸಹ ಹಾಳಾಗಿದೆ.",
    expected: "Roads & Infrastructure",
  },
  {
    id: "REG-KN-02",
    language: "Kannada",
    text: "ಬಡಾವಣೆಯಲ್ಲಿ ಕಸ ವಿಲೇವಾರಿ ಆಗುತ್ತಿಲ್ಲ ಮತ್ತು ಚರಂಡಿ ತುಂಬಿ ದುರ್ವಾಸನೆ ಬರುತ್ತಿದೆ.",
    expected: "Public Health & Sanitation",
  },
  {
    id: "REG-GU-01",
    language: "Gujarati",
    text: "અમારા વિસ્તારમાં પીવાનું પાણી બે દિવસથી આવતું નથી અને નળની પાઇપલાઇન તૂટી ગઈ છે.",
    expected: "Water Resources",
  },
  {
    id: "REG-GU-02",
    language: "Gujarati",
    text: "મુખ્ય રસ્તા પર મોટા ખાડા પડી ગયા છે અને ફ્લાયઓવર પાસે રસ્તો તૂટી ગયો છે.",
    expected: "Roads & Infrastructure",
  },
  {
    id: "REG-PA-01",
    language: "Punjabi",
    text: "ਸਾਡੇ ਮੁਹੱਲੇ ਵਿੱਚ ਪੀਣ ਵਾਲਾ ਪਾਣੀ ਨਹੀਂ ਆ ਰਿਹਾ ਅਤੇ ਟੂਟੀ ਸੁੱਕੀ ਪਈ ਹੈ।",
    expected: "Water Resources",
  },
  {
    id: "REG-PA-02",
    language: "Punjabi",
    text: "ਗਲੀ ਵਿੱਚ ਕੂੜਾ ਨਹੀਂ ਚੁੱਕਿਆ ਗਿਆ ਅਤੇ ਨਾਲੀ ਭਰਨ ਕਰਕੇ ਬਦਬੂ ਅਤੇ ਮੱਛਰ ਫੈਲ ਰਹੇ ਹਨ।",
    expected: "Public Health & Sanitation",
  },
  {
    id: "REG-ML-01",
    language: "Malayalam",
    text: "പ്രധാന റോഡിൽ വലിയ കുഴി രൂപപ്പെട്ടിട്ടുണ്ട്, നടപ്പാത തകർന്ന നിലയിലാണ്.",
    expected: "Roads & Infrastructure",
  },
  {
    id: "REG-ML-02",
    language: "Malayalam",
    text: "തെരുവിൽ മാലിന്യം നിറഞ്ഞിരിക്കുകയാണ്, ഓട നിറഞ്ഞൊഴുകി ദുർഗന്ധവും കൊതുകും വർദ്ധിച്ചു.",
    expected: "Public Health & Sanitation",
  },

  // =========================================================================
  // 5. Unseen Zero-Shot Paraphrases (12 samples: 3 per department)
  // Tests semantic generalization without exact high-frequency keywords
  // =========================================================================
  {
    id: "ZS-PWR-01",
    language: "English",
    split: "unseen-zero-shot",
    text: "Our neighborhood inverter backup is completely exhausted after 14 hours of grid failure",
    expected: "Power & Electricity",
    note: "Unseen synonym phrasing ('grid failure', 'inverter backup')",
  },
  {
    id: "ZS-PWR-02",
    language: "Hinglish",
    split: "unseen-zero-shot",
    text: "raat se AC aur pankha kuch nahi chal raha, colony me bilkul andhera chhaya hai",
    expected: "Power & Electricity",
    note: "Indirect appliance + darkness cue",
  },
  {
    id: "ZS-PWR-03",
    language: "English",
    split: "unseen-zero-shot",
    text: "Overhead supply line sparks violently whenever wind blows near apartment terrace",
    expected: "Power & Electricity",
  },
  {
    id: "ZS-WTR-01",
    language: "English",
    split: "unseen-zero-shot",
    text: "Kitchen faucet has been completely dry since yesterday morning and overhead cistern is empty",
    expected: "Water Resources",
    note: "Unseen synonym phrasing ('faucet', 'cistern')",
  },
  {
    id: "ZS-WTR-02",
    language: "Hinglish",
    split: "unseen-zero-shot",
    text: "subah nahane aur peene ke liye ek boond nahi aa rahi, poori tanki sookh gayi hai",
    expected: "Water Resources",
    note: "Indirect cue without literal 'paani'",
  },
  {
    id: "ZS-WTR-03",
    language: "English",
    split: "unseen-zero-shot",
    text: "Muddy sediment and turbid liquid coming out of municipal supply line",
    expected: "Water Resources",
  },
  {
    id: "ZS-RDS-01",
    language: "English",
    split: "unseen-zero-shot",
    text: "Car axle broke on uneven highway lane where tarmac peeled away",
    expected: "Roads & Infrastructure",
    note: "Unseen synonym phrasing ('highway lane', 'tarmac')",
  },
  {
    id: "ZS-RDS-02",
    language: "Hinglish",
    split: "unseen-zero-shot",
    text: "subah school van ka chakka bade khadde me phas gaya, aage aana jaana mushkil hai",
    expected: "Roads & Infrastructure",
  },
  {
    id: "ZS-RDS-03",
    language: "English",
    split: "unseen-zero-shot",
    text: "Pedestrian sidewalk tiles have caved into storm trench near metro pillar 42",
    expected: "Roads & Infrastructure",
  },
  {
    id: "ZS-SAN-01",
    language: "English",
    split: "unseen-zero-shot",
    text: "Rotting stench and swarms of flies behind the vegetable market compost pit",
    expected: "Public Health & Sanitation",
    note: "Unseen synonym phrasing ('stench', 'flies', 'compost pit')",
  },
  {
    id: "ZS-SAN-02",
    language: "Hinglish",
    split: "unseen-zero-shot",
    text: "subzi mandi ke peeche sadi hui sabzi aur badboo se saans lena mushkil ho gaya hai",
    expected: "Public Health & Sanitation",
  },
  {
    id: "ZS-SAN-03",
    language: "English",
    split: "unseen-zero-shot",
    text: "Stray pigs and flies infesting stagnant filth next to ward dispensary",
    expected: "Public Health & Sanitation",
  },
];

async function predictDepartment(
  sample: BenchmarkCase,
  useLiveApi: boolean
): Promise<{
  predicted: DepartmentType;
  scores: Record<DepartmentType, number>;
  source: "local" | "gemini-live";
}> {
  if (!useLiveApi) {
    const res = classifyGrievanceText(sample.text);
    return { predicted: res.assignedDepartment, scores: res.scores, source: "local" };
  }

  const form = new URLSearchParams({
    submission_type: "text",
    direct_text: sample.text,
  });
  const resp = await fetch("http://localhost:3000/api/v1/analyze-grievance", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: form.toString(),
  });
  if (!resp.ok) {
    const errText = await resp.text();
    throw new Error(`Live API failed (${resp.status}): ${errText}`);
  }
  const data = (await resp.json()) as { assigned_department?: DepartmentType };
  const local = classifyGrievanceText(sample.text);
  return {
    predicted: data.assigned_department || local.assignedDepartment,
    scores: local.scores,
    source: "gemini-live",
  };
}

async function evaluateDataset() {
  const useLiveApi = process.argv.includes("--live-api");

  if (useLiveApi && !process.env.GEMINI_API_KEY) {
    console.error("ERROR: --live-api requires GEMINI_API_KEY in environment or .env");
    process.exit(1);
  }

  const confusion: Record<DepartmentType, Record<DepartmentType, number>> = {
    "Power & Electricity": {
      "Power & Electricity": 0,
      "Water Resources": 0,
      "Roads & Infrastructure": 0,
      "Public Health & Sanitation": 0,
    },
    "Water Resources": {
      "Power & Electricity": 0,
      "Water Resources": 0,
      "Roads & Infrastructure": 0,
      "Public Health & Sanitation": 0,
    },
    "Roads & Infrastructure": {
      "Power & Electricity": 0,
      "Water Resources": 0,
      "Roads & Infrastructure": 0,
      "Public Health & Sanitation": 0,
    },
    "Public Health & Sanitation": {
      "Power & Electricity": 0,
      "Water Resources": 0,
      "Roads & Infrastructure": 0,
      "Public Health & Sanitation": 0,
    },
  };

  let correct = 0;
  let stdCorrect = 0;
  let stdTotal = 0;
  let zsCorrect = 0;
  let zsTotal = 0;

  const failures: Array<{
    sample: BenchmarkCase;
    predicted: DepartmentType;
    scores: Record<DepartmentType, number>;
  }> = [];

  for (const sample of BENCHMARK_DATASET) {
    const result = await predictDepartment(sample, useLiveApi);
    confusion[sample.expected][result.predicted]++;
    const isHit = result.predicted === sample.expected;
    if (isHit) {
      correct++;
    } else {
      failures.push({
        sample,
        predicted: result.predicted,
        scores: result.scores,
      });
    }

    if (sample.split === "unseen-zero-shot") {
      zsTotal++;
      if (isHit) zsCorrect++;
    } else {
      stdTotal++;
      if (isHit) stdCorrect++;
    }
  }

  const total = BENCHMARK_DATASET.length;
  const accuracy = (correct / total) * 100;

  console.log("\n======================================================================");
  console.log("  JAN PRAYAS — INDIC CIVIC TRIAGE CLASSIFIER EVALUATION REPORT");
  console.log("======================================================================");
  console.log(`Evaluation Mode  : ${useLiveApi ? "Live Gemini Zero-Shot + Safety Verification" : "Local Deterministic Indic Classifier"}`);
  console.log(`Dataset Size     : ${total} labeled grievances (${DEPARTMENTS.length} departments x ${total / 4})`);
  console.log(`Languages        : 11 (English, Hinglish, Hindi, Marathi, Bengali, Tamil, Telugu, Kannada, Gujarati, Punjabi, Malayalam)`);
  console.log(`Overall Accuracy : ${correct}/${total} (${accuracy.toFixed(2)}%)`);
  console.log(`  - Standard Split         : ${stdCorrect}/${stdTotal} (${((stdCorrect / stdTotal) * 100).toFixed(2)}%)`);
  console.log(`  - Unseen Zero-Shot Split : ${zsCorrect}/${zsTotal} (${((zsCorrect / zsTotal) * 100).toFixed(2)}%)\n`);

  let f1Sum = 0;
  let precSum = 0;
  let recSum = 0;

  console.log("Per-Department Metrics:");
  console.log("----------------------------------------------------------------------");
  console.log(
    "Department".padEnd(28) +
      "Precision".padEnd(11) +
      "Recall".padEnd(11) +
      "F1-Score".padEnd(11) +
      "Support"
  );
  console.log("----------------------------------------------------------------------");

  for (const dept of DEPARTMENTS) {
    const tp = confusion[dept][dept];
    const fn = DEPARTMENTS.reduce((sum, pred) => (pred !== dept ? sum + confusion[dept][pred] : sum), 0);
    const fp = DEPARTMENTS.reduce((sum, actual) => (actual !== dept ? sum + confusion[actual][dept] : sum), 0);

    const precision = tp + fp > 0 ? tp / (tp + fp) : 0;
    const recall = tp + fn > 0 ? tp / (tp + fn) : 0;
    const f1 = precision + recall > 0 ? (2 * precision * recall) / (precision + recall) : 0;
    const support = tp + fn;

    precSum += precision;
    recSum += recall;
    f1Sum += f1;

    console.log(
      dept.padEnd(28) +
        `${(precision * 100).toFixed(1)}%`.padEnd(11) +
        `${(recall * 100).toFixed(1)}%`.padEnd(11) +
        `${(f1 * 100).toFixed(1)}%`.padEnd(11) +
        String(support)
    );
  }

  console.log("----------------------------------------------------------------------");
  console.log(
    "Macro Average".padEnd(28) +
      `${((precSum / DEPARTMENTS.length) * 100).toFixed(1)}%`.padEnd(11) +
      `${((recSum / DEPARTMENTS.length) * 100).toFixed(1)}%`.padEnd(11) +
      `${((f1Sum / DEPARTMENTS.length) * 100).toFixed(1)}%`.padEnd(11) +
      String(total)
  );

  // Breakdown by language
  console.log("\nAccuracy by Language:");
  console.log("----------------------------------------------------------------------");
  const allLanguages: BenchmarkLanguage[] = [
    "English",
    "Hinglish",
    "Hindi (Devanagari)",
    "Marathi",
    "Bengali",
    "Tamil",
    "Telugu",
    "Kannada",
    "Gujarati",
    "Punjabi",
    "Malayalam",
  ];
  for (const lang of allLanguages) {
    const subset = BENCHMARK_DATASET.filter((s) => s.language === lang);
    const langCorrect = subset.filter(
      (s) => !failures.some((f) => f.sample.id === s.id)
    ).length;
    console.log(
      `${lang.padEnd(24)}: ${langCorrect}/${subset.length} (${((langCorrect / subset.length) * 100).toFixed(1)}%)`
    );
  }

  // Confusion Matrix
  console.log("\nConfusion Matrix (Rows = Actual, Cols = Predicted):");
  const shortLabel: Record<DepartmentType, string> = {
    "Power & Electricity": "Power",
    "Water Resources": "Water",
    "Roads & Infrastructure": "Roads",
    "Public Health & Sanitation": "Sanit.",
  };
  console.log("".padEnd(28) + DEPARTMENTS.map((d) => shortLabel[d].padStart(8)).join(""));
  for (const actual of DEPARTMENTS) {
    const row = DEPARTMENTS.map((pred) => String(confusion[actual][pred]).padStart(8)).join("");
    console.log(actual.padEnd(28) + row);
  }

  if (failures.length > 0) {
    console.log(`\nMisclassified Samples (${failures.length}):`);
    console.log("----------------------------------------------------------------------");
    for (const f of failures) {
      console.log(`[${f.sample.id} | ${f.sample.language}] "${f.sample.text}"`);
      console.log(`   Expected : ${f.sample.expected}`);
      console.log(`   Predicted: ${f.predicted}`);
      console.log(`   Scores   : ${JSON.stringify(f.scores)}`);
    }
  } else {
    console.log(`\nAll ${total} samples classified accurately (0 errors)!`);
  }
  console.log("======================================================================\n");
}

evaluateDataset();

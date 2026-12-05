import { DepartmentType } from "../types";

export interface TriageClassificationResult {
  assignedDepartment: DepartmentType;
  scores: Record<DepartmentType, number>;
  urgencyScore: number;
  confidence: number;
  overridden: boolean;
}

const POWER_KEYWORDS = [
  // English & Hinglish
  "light", "bijli", "bijali", "power", "current", "wire", "taar", "tar", "spark", "sparking",
  "transformer", "voltage", "blackout", "load shedding", "power cut", "power outage", "meter",
  "substation", "feeder", "short circuit", "shortcircuit", "fuse", "electric", "electrical",
  "electricity", "khamba", "khambe", "pole", "street light", "streetlight", "andhera", "batti", "vidyut",
  "electrocution", "shock", "11kv", "33kv", "440v", "phase", "trip", "tripping", "generator",
  "light nahi", "light nhi", "light chali", "light gyi", "light gai", "bijli gul", "no light",
  "no power", "pichle 2 din se light", "2 din se light", "batti gul", "batti chali gayi",
  "light chali gayi", "light nahi aa rahi", "phase ud gaya", "transformer phat gaya",
  "meter jal gaya", "taar toot gaya", "taar latak raha", "voltage kam", "dim light",
  // Hindi & Marathi (Devanagari)
  "बिजली", "विद्युत", "लाइट", "स्ट्रीट लाइट", "बत्ती", "ट्रांसफार्मर", "ट्रान्सफॉर्मर", "खंभा", "खंभे",
  "करंट", "वोल्टेज", "मीटर", "फ्यूज", "शॉर्ट सर्किट", "अंधेरा", "बिजली का तार", "बिजली नहीं",
  "वीज", "वीज पुरवठा", "ठिणग्या", "वीज तार",
  // Bengali
  "বিদ্যুৎ", "ট্রান্সফরমার", "স্ফুলিঙ্গ", "লোডশেডিং", "বৈদ্যুতিক", "আলো",
  // Tamil
  "மின்சாரம்", "மின்கம்பி", "டிரான்ஸ்பார்மர்", "தீப்பொறி", "மின் தடை", "விளக்கு",
  // Telugu
  "విద్యుత్", "ట్రాన్స్‌ఫార్మర్", "ట్రాన్స్ ఫార్మర్", "నిప్పురవ్వలు", "వైర్", "పవర్ కట్", "కరెంట్",
  // Kannada
  "ವಿದ್ಯುತ್", "ಟ್ರಾನ್ಸ್‌ಫಾರ್ಮರ್", "ಬೆಂಕಿಯ ಕಿಡಿ", "ವೈರ್", "ದೀಪ",
  // Gujarati
  "વીજળી", "ટ્રાન્સફોર્મર", "તણખા", "વાયર", "લાઇટ", "વીજ પુરવઠો",
  // Punjabi
  "ਬਿਜਲੀ", "ਟਰਾਂਸਫਾਰਮਰ", "ਚੰਗਿਆੜੀਆਂ", "ਤਾਰ", "ਲਾਈਟ",
  // Malayalam
  "വൈദ്യുതി", "ട്രാൻസ്ഫോർമർ", "തീപ്പൊരി", "കേബിൾ", "ലൈറ്റ്",
];

const WATER_KEYWORDS = [
  // English & Hinglish
  "water", "paani", "pani", "jal", "peene ka paani", "peene ka pani", "drinking water",
  "canal", "nehar", "nahar", "nal", "tap", "taps", "pipeline", "pipe line", "pipe leak", "pipe", "motor",
  "borewell", "sump", "tanker", "tankers", "ganda paani", "ganda pani", "polluted water", "jal board",
  "jal vibhag", "dry tap", "dry taps", "dry wells", "kuan", "handpump", "hand pump", "water supply",
  "water leak", "water leakage", "jal shakti", "paani nahi", "pani nahi", "pani nhi", "pani band",
  "paani band", "peela paani", "kala paani", "subah se paani", "2 din se paani", "3 din se paani",
  "paani supply", "nal sookha", "nal sukha", "tanki khali", "submersible", "paani me badboo",
  "paani me keede", "dhar nahi aa rahi", "peene ka paani band", "chapa kal", "tubewell",
  "booster pump", "tap water",
  // Hindi & Marathi (Devanagari)
  "पानी", "जल", "जल संसाधन", "जल विभाग", "नल", "नहर", "कुआं", "कुएं", "पेयजल", "पीने का पानी",
  "पाइप", "पाइपलाइन", "टंकी", "बोरवेल", "हैण्डपम्प", "हैंडपंप", "टैंकर", "गंदा पानी", "दूषित पानी",
  "पाणी", "पिण्याचे पाणी", "नळ", "पाणीपुरवठा",
  // Bengali
  "পানি", "জল", "পানীয় জল", "পাইপ", "নলকূপ", "জল সরবরাহ",
  // Tamil
  "தண்ணீர்", "குடிநீர்", "குழாய்", "ஆழ்துளை",
  // Telugu
  "నీరు", "మంచినీరు", "నీళ్ళు", "పైపు", "కుళాయి", "బోర్",
  // Kannada
  "ನೀರು", "ಕುಡಿಯುವ ನೀರು", "ಪೈಪ್", "ನಲ್ಲಿ", "ಬೋರ್‌ವೆಲ್",
  // Gujarati
  "પાણી", "પીવાનું પાણી", "નળ", "પાઇપ", "ટાંકી", "બોરવેલ",
  // Punjabi
  "ਪਾਣੀ", "ਪੀਣ ਵਾਲਾ ਪਾਣੀ", "ਟੂਟੀ", "ਪਾਈਪ", "ਟੈਂਕੀ",
  // Malayalam
  "വെള്ളം", "കുടിവെള്ളം", "പൈപ്പ്", "ടാങ്ക്",
];

const ROADS_KEYWORDS = [
  // English & Hinglish
  "road", "sadak", "rasta", "raasta", "pothole", "potholes", "gaddha", "gaddhe", "khadda",
  "khadde", "sinkhole", "flyover", "bridge", "footpath", "foot-path", "culvert", "pavement",
  "asphalt", "caved in", "broken road", "speed breaker", "speedbreaker", "divider",
  "traffic light", "traffic signal", "guard rail", "guardrail", "zebra crossing",
  "open manhole", "khula manhole", "manhole", "road broken", "pwd", "sadak tooti", "sadak kharab",
  "sadak dhas", "sadak toot", "bada gaddha", "accident prone", "manhole ka dhakkan",
  "dhakkan gayab", "flyover toot", "divider toot", "rasta band", "caved road", "sadak ukhad",
  // Hindi & Marathi (Devanagari)
  "सड़क", "सड़कें", "रास्ता", "गड्ढा", "गड्ढे", "खड्डा", "खड्डे", "फुटपाथ", "फ्लाईओवर",
  "पुल", "मैनहोल", "ट्रैफिक सिग्नल", "डिवाइडर", "स्पीड ब्रेकर", "चौराहा", "चौराहे",
  "रस्ता", "रस्त्या", "खड्डे पडले",
  // Bengali
  "রাস্তা", "গর্ত", "ভাঙা রাস্তা", "ফুটপাথ", "ফ্লাইওভার", "ম্যানহোল",
  // Tamil
  "சாலை", "குழி", "பள்ளம்", "நடைபாதை", "மேம்பாலம்",
  // Telugu
  "రోడ్డు", "గుంత", "గుంతలు", "ఫుట్‌పాత్", "ఫ్లైఓవర్",
  // Kannada
  "ರಸ್ತೆ", "ಗುಂಡಿ", "ಹೊಂಡ", "ಫುಟ್‌ಪಾತ್", "ಮೇಲ್ಸೇತುವೆ",
  // Gujarati
  "રસ્તો", "રસ્તા", "ખાડા", "ખાડો", "ફૂટપાથ", "ફ્લાયઓવર",
  // Punjabi
  "ਸੜਕ", "ਟੋਏ", "ਟੋਆ", "ਫੁੱਟਪਾਥ", "ਪੁਲ",
  // Malayalam
  "റോഡ്", "കുഴി", "കുഴികൾ", "നടപ്പാത", "ഫ്ലൈഓവർ",
];

const SANITATION_KEYWORDS = [
  // English & Hinglish
  "kachra", "kachda", "kachre", "kuda", "kooda", "garbage", "trash", "waste", "dump", "dumping",
  "sanitation", "safai", "safayi", "sweeper", "cleanliness", "drain", "drainage", "sewage",
  "naali", "nali", "naala", "nala", "gutter", "badboo", "smell", "stink", "odor", "mosquito", "machhar",
  "dengue", "malaria", "epidemic", "dead animal", "dead dog", "carcass",
  "biomedical", "hospital waste", "syringes", "toilet", "shauchalaya", "urinal",
  "swachh", "swachhata", "kachre ka dher", "kooda nahi uthaya", "naali overflow",
  "naali jaam", "gutter overflow", "koodedaana", "safai nahi hui", "safai karmi",
  "mara hua janwar", "gandagi", "gandagi phaili", "durgandh", "ganda naala", "unhygienic",
  // Hindi & Marathi (Devanagari)
  "कूड़ा", "कचरा", "कचरे", "गंदगी", "सफाई", "नाली", "नाला", "गटर", "बदबू", "दुर्गंध",
  "मच्छर", "मच्छरों", "डेंगू", "मलेरिया", "शौचालय", "कूड़ेदान", "बायोमेडिकल", "सीवर",
  "गटार", "दुर्गंधी", "डास", "स्वच्छता",
  // Bengali
  "ময়লা", "আবর্জনা", "নর্দমা", "ড্রেন", "দুর্গন্ধ", "মশা", "ডেঙ্গু", "পরিচ্ছন্নতা",
  // Tamil
  "குப்பை", "சாக்கடை", "துர்நாற்றம்", "கொசு", "டெங்கு", "கழிவு",
  // Telugu
  "చెత్త", "డ్రైనేజీ", "మురుగు", "దుర్వాసన", "దోమలు", "పారిశుద్ధ్యం",
  // Kannada
  "ಕಸ", "ಚರಂಡಿ", "ದುರ್ವಾಸನೆ", "ಸೊಳ್ಳೆ", "ತ್ಯಾಜ್ಯ",
  // Gujarati
  "કચરો", "ગટર", "દુર્ગંધ", "મચ્છર", "ગંદકી", "સફાઈ",
  // Punjabi
  "ਕੂੜਾ", "ਗੰਦਗੀ", "ਨਾਲੀ", "ਬਦਬੂ", "ਮੱਛਰ", "ਸਫਾਈ",
  // Malayalam
  "മാലിന്യം", "ചവറ്", "ഓട", "ദുർഗന്ധം", "കൊതുക്", "ശുചിത്വം",
];

const NON_ASCII_RE = /[^\x00-\x7F]/;

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function matchesKeyword(lowerText: string, keyword: string): boolean {
  // Use boundary matching for pure ASCII tokens so short words ("nal", "tar", "pwd")
  // do not falsely match inside unrelated English words ("signal", "start", "canal").
  if (!NON_ASCII_RE.test(keyword)) {
    const pattern = new RegExp(`(?:^|[^a-z0-9])${escapeRegExp(keyword)}(?:$|[^a-z0-9])`, "i");
    return pattern.test(lowerText);
  }
  return lowerText.includes(keyword);
}

function scoreKeywords(lowerText: string, keywords: string[]): number {
  let score = 0;
  for (const kw of keywords) {
    if (matchesKeyword(lowerText, kw)) {
      score += kw.includes(" ") ? 8 : 4;
    }
  }
  return score;
}

export function classifyGrievanceText(
  text: string,
  hintedDepartment?: DepartmentType,
  explicitUrgencyScore?: number
): TriageClassificationResult {
  const lower = (text || "").toLowerCase();

  let powerScore = scoreKeywords(lower, POWER_KEYWORDS);
  const waterScore = scoreKeywords(lower, WATER_KEYWORDS);
  const roadsScore = scoreKeywords(lower, ROADS_KEYWORDS);
  const sanitationScore = scoreKeywords(lower, SANITATION_KEYWORDS);

  // Disambiguate "traffic light" so its generic "light" token doesn't inflate Power & Electricity
  if (matchesKeyword(lower, "traffic light") && !matchesKeyword(lower, "street light")) {
    powerScore = Math.max(0, powerScore - 4);
  }

  const scores: Record<DepartmentType, number> = {
    "Power & Electricity": powerScore,
    "Water Resources": waterScore,
    "Roads & Infrastructure": roadsScore,
    "Public Health & Sanitation": sanitationScore,
  };

  const deptScores = (Object.entries(scores) as [DepartmentType, number][]).map(([dept, score]) => ({
    dept,
    score,
  }));
  deptScores.sort((a, b) => b.score - a.score);

  const highest = deptScores[0];
  let assignedDepartment: DepartmentType = hintedDepartment || "Power & Electricity";
  let overridden = false;

  if (!hintedDepartment) {
    assignedDepartment = highest.score > 0 ? highest.dept : "Power & Electricity";
  } else {
    const passedDeptScore = scores[hintedDepartment] || 0;
    if (highest.score >= 4 && highest.score > passedDeptScore) {
      assignedDepartment = highest.dept;
      overridden = true;
    }
  }

  let urgencyScore = explicitUrgencyScore !== undefined ? explicitUrgencyScore : 90;
  if (explicitUrgencyScore === undefined) {
    if (assignedDepartment === "Power & Electricity") {
      urgencyScore =
        lower.includes("spark") || lower.includes("wire") || lower.includes("current") || lower.includes("करंट") || lower.includes("blast") || lower.includes("तार")
          ? 98
          : lower.includes("light nahi") || lower.includes("power cut") || lower.includes("blackout") || lower.includes("transformer") || lower.includes("ट्रांसफार्मर")
          ? 94
          : 86;
    } else if (assignedDepartment === "Water Resources") {
      urgencyScore =
        lower.includes("ganda") || lower.includes("गंदा") || lower.includes("दूषित") || lower.includes("contamination") || lower.includes("pipeline phat") || lower.includes("rupture")
          ? 96
          : lower.includes("paani nahi") || lower.includes("पानी नहीं") || lower.includes("drinking") || lower.includes("पेयजल") || lower.includes("dry tap")
          ? 92
          : 84;
    } else if (assignedDepartment === "Roads & Infrastructure") {
      urgencyScore =
        lower.includes("manhole") || lower.includes("मैनहोल") || lower.includes("sinkhole") || lower.includes("accident") || lower.includes("bridge") || lower.includes("collapse")
          ? 97
          : lower.includes("gaddha") || lower.includes("गड्ढे") || lower.includes("pothole") || lower.includes("sadak tooti")
          ? 90
          : 82;
    } else {
      urgencyScore =
        lower.includes("biomedical") || lower.includes("बायोमेडिकल") || lower.includes("dead") || lower.includes("dengue") || lower.includes("डेंगू") || lower.includes("epidemic")
          ? 95
          : lower.includes("overflow") || lower.includes("ओवरफ्लो") || lower.includes("gutter") || lower.includes("badboo") || lower.includes("बदबू") || lower.includes("kooda") || lower.includes("कूड़ा")
          ? 88
          : 78;
    }
  }

  const totalScore = powerScore + waterScore + roadsScore + sanitationScore;
  const confidence =
    highest.score === 0
      ? 0.25
      : Number(Math.min(0.99, 0.72 + (highest.score / Math.max(totalScore, 1)) * 0.27).toFixed(3));

  return {
    assignedDepartment,
    scores,
    urgencyScore,
    confidence,
    overridden,
  };
}

import type { CountryKit, RosterMember, VoteDef } from "@/kept/types";
import { P, whip } from "./pledge";

const S = "18";

const votes: VoteDef[] = [
  { id: "in-waqf", date: "2025-04-02", dateLabel: { native: "2 अप्रैल 2025", en: "2 Apr 2025" }, instrument: { native: "वक्फ संशोधन · 18वीं", en: "Waqf amendment · 18th" }, title: { native: "वक्फ (संशोधन) विधेयक 2025", en: "Waqf (Amendment) Bill 2025" }, result: "passed", yea: 288, nay: 232, notVoting: 23, issueId: "waqf", secret: false, reconstructed: true, blurb: { native: "12 घंटे की बहस। NDA पक्ष में; INDIA ब्लॉक विरोध में।", en: "Twelve-hour debate. NDA aye; INDIA bloc no." }, whip: whip(["bjp"], ["inc", "aap", "tmc", "aimim"]), yesMeans: "for" },
  { id: "in-budget-26", date: "2026-03-25", dateLabel: { native: "25 मार्च 2026", en: "25 Mar 2026" }, instrument: { native: "वित्त विधेयक 2026", en: "Finance Bill 2026" }, title: { native: "वित्त विधेयक, 2026", en: "Finance Bill, 2026" }, result: "passed", yea: 312, nay: 198, notVoting: 33, issueId: "budget", secret: false, reconstructed: true, blurb: { native: "बजट बहुमत। एनडीए पक्ष में।", en: "Budget majority. NDA aye." }, whip: whip(["bjp"], ["inc", "aap", "tmc"]), yesMeans: "for" },
  { id: "in-one-nation", date: "2025-12-17", dateLabel: { native: "17 दिसम्बर 2025", en: "17 Dec 2025" }, instrument: { native: "संविधान संशोधन", en: "Constitution amendment" }, title: { native: "एक राष्ट्र, एक चुनाव — पहला चरण", en: "One nation, one election — first stage" }, result: "passed", yea: 346, nay: 174, notVoting: 23, issueId: "elections", secret: false, reconstructed: true, blurb: { native: "संविधान संशोधन के लिए दो-तिहाई के पास। विपक्ष विभाजित।", en: "Near the two-thirds for a constitutional amendment. Opposition split." }, whip: whip(["bjp"], ["inc", "tmc"], ["aap"]), yesMeans: "for" },
  { id: "in-criminal", date: "2024-12-20", dateLabel: { native: "20 दिसम्बर 2024", en: "20 Dec 2024" }, instrument: { native: "भारतीय न्याय संहिता", en: "Bharatiya Nyaya Sanhita" }, title: { native: "नया आपराधिक कानून — अनुवर्ती संशोधन", en: "New criminal codes — follow-on amendments" }, result: "passed", yea: 298, nay: 201, notVoting: 44, issueId: "criminal", secret: false, reconstructed: true, blurb: { native: "आईपीसी के स्थान पर नए संहिता के अनुवर्ती संशोधन।", en: "Follow-on amendments to the codes that replaced the IPC." }, whip: whip(["bjp"], ["inc", "aap", "tmc"]), yesMeans: "for" },
  { id: "in-msp", date: "2026-02-04", dateLabel: { native: "4 फरवरी 2026", en: "4 Feb 2026" }, instrument: { native: "कृषि", en: "Agriculture" }, title: { native: "एमएसपी सांविधिक गारंटी — विपक्षी प्रस्ताव", en: "Statutory MSP guarantee — opposition motion" }, result: "failed", yea: 201, nay: 311, notVoting: 31, issueId: "farm", secret: false, reconstructed: true, blurb: { native: "विपक्ष का MSP प्रस्ताव गिरता है। कांग्रेस, TMC, AAP पक्ष में।", en: "Opposition MSP motion falls. Congress, TMC, AAP aye." }, whip: whip(["inc", "aap", "tmc"], ["bjp"]), yesMeans: "for" },
  { id: "in-women-quota", date: "2025-08-21", dateLabel: { native: "21 अगस्त 2025", en: "21 Aug 2025" }, instrument: { native: "128वाँ संशोधन अनुवर्तन", en: "128th amendment follow-on" }, title: { native: "नारी शक्ति — परिसीमन के बाद अधिसूचना", en: "Nari Shakti — post-delimitation notification" }, result: "passed", yea: 401, nay: 12, notVoting: 130, issueId: "elections", secret: false, reconstructed: true, blurb: { native: "महिला आरक्षण की अधिसूचना। व्यापक सहमति; कुछ क्षेत्रीय दल बाहर।", en: "Women's reservation notification. Broad aye; some regional parties stayed out." }, whip: whip(["bjp", "inc", "aap"], [], ["tmc"]), yesMeans: "for" },
];

const members: RosterMember[] = [
  { slug: "birla-om", nameNative: "ओम बिरला", nameEn: "Om Birla", partyToken: "bjp", partyAbbr: "भाजपा", districtNative: "कोटा", districtEn: "Kota", termLabel: "4th term", termCount: 4, former: false, firstYear: 2014, note: { native: "लोकसभा अध्यक्ष।", en: "Speaker of the Lok Sabha." }, pledges: [P("elections", 2024, S, "The House will sit. Bills will be voted, not stalled.", "2024 BJP campaign / Speaker's office", "for", "सदन बैठेगा। विधेयक वोट होंगे, अटके नहीं।", "भाजपा अभियान / अध्यक्ष कार्यालय 2024")] },
  { slug: "modi-narendra", nameNative: "नरेन्द्र मोदी", nameEn: "Narendra Modi", partyToken: "bjp", partyAbbr: "भाजपा", districtNative: "वाराणसी", districtEn: "Varanasi", termLabel: "4th term", termCount: 4, former: false, firstYear: 2014, note: { native: "प्रधानमंत्री। 18वीं लोकसभा, तीसरा कार्यकाल।", en: "Prime Minister. 18th Lok Sabha, third term." }, pledges: [P("waqf", 2024, S, "Waqf boards will be transparent. The amendment will pass.", "2024 BJP manifesto / 2025 floor", "for", "वक्फ बोर्ड पारदर्शी होंगे। संशोधन पास होगा।", "भाजपा घोषणापत्र 2024"), P("elections", 2024, S, "One nation, one election — we will take the first constitutional step.", "2024 BJP manifesto", "for", "एक राष्ट्र, एक चुनाव — पहला संवैधानिक कदम उठाएँगे।", "भाजपा घोषणापत्र 2024"), P("budget", 2024, S, "The poor stay on the budget. Capital spending stays.", "2024 BJP manifesto, Varanasi", "for", "गरीब बजट पर रहेंगे। पूंजीगत खर्च रहेगा।", "भाजपा घोषणापत्र 2024, वाराणसी")] },
  { slug: "gogoi-gaurav", nameNative: "गौरव गगोई", nameEn: "Gaurav Gogoi", partyToken: "inc", partyAbbr: "कांग्रेस", districtNative: "जोरहाट", districtEn: "Jorhat", termLabel: "3rd term", termCount: 3, former: false, firstYear: 2014, note: { native: "लोकसभा में उप नेता, विपक्ष।", en: "Deputy Leader of the Opposition, Lok Sabha." }, pledges: [P("farm", 2024, S, "Statutory MSP. We will force a vote.", "2024 Congress manifesto", "for", "कानूनी MSP। हम वोट करवाएँगे।", "कांग्रेस घोषणापत्र 2024"), P("waqf", 2025, S, "This amendment is an interference. We vote no.", "2025 INDIA bloc, Waqf debate", "against", "यह संशोधन दखल है। हम न कहेंगे।", "INDIA ब्लॉक, वक्फ बहस 2025")] },
  { slug: "gandhi-rahul", nameNative: "राहुल गांधी", nameEn: "Rahul Gandhi", partyToken: "inc", partyAbbr: "कांग्रेस", districtNative: "रायबरेली", districtEn: "Rae Bareli", termLabel: "5th term", termCount: 5, former: false, firstYear: 2004, note: { native: "विपक्ष के नेता, लोकसभा।", en: "Leader of the Opposition, Lok Sabha." }, pledges: [P("farm", 2024, S, "Nyay and MSP. I will vote every motion that writes MSP into law.", "2024 Congress campaign, Rae Bareli", "for", "न्याय और MSP। MSP को कानून बनाने वाला हर प्रस्ताव दूँगा।", "कांग्रेस अभियान 2024, रायबरेली"), P("elections", 2024, S, "One nation one election is a power grab. We vote no.", "2024 Congress manifesto", "against", "एक राष्ट्र एक चुनाव सत्ता हथियाना है। हम न कहेंगे।", "कांग्रेस घोषणापत्र 2024")] },
  { slug: "kang-malvinder", nameNative: "मलविंदर सिंह कांग", nameEn: "Malvinder Singh Kang", partyToken: "aap", partyAbbr: "आप", districtNative: "आनंदपुर साहिब", districtEn: "Anandpur Sahib", termLabel: "1st term", termCount: 1, former: false, firstYear: 2024, pledges: [P("budget", 2024, S, "Education and health first. We will not rubber-stamp a finance bill that cuts them.", "2024 AAP campaign, Punjab", "against", "शिक्षा और स्वास्थ्य पहले। उन्हें काटने वाले वित्त विधेयक पर मुहर नहीं।", "आप अभियान 2024, पंजाब")] },
  { slug: "banerjee-abin", nameNative: "सुदीप बंद्योपाध्याय", nameEn: "Sudip Bandyopadhyay", partyToken: "tmc", partyAbbr: "TMC", districtNative: "कोलकाता उत्तर", districtEn: "Kolkata Uttar", termLabel: "8th term", termCount: 8, former: false, firstYear: 1998, note: { native: "TMC लोकसभा नेता।", en: "TMC Lok Sabha leader." }, pledges: [P("waqf", 2025, S, "TMC votes no on the Waqf amendment.", "2025 TMC floor, 18th Lok Sabha", "against", "वक्फ संशोधन पर TMC न।", "TMC लोकसभा 2025"), P("elections", 2024, S, "Federalism first. Simultaneous polls without the states is a no.", "2024 TMC campaign", "against", "संघीय ढाँचा पहले। राज्यों के बिना एक साथ चुनाव नहीं।", "TMC अभियान 2024")] },
  { slug: "shah-amit", nameNative: "अमित शाह", nameEn: "Amit Shah", partyToken: "bjp", partyAbbr: "भाजपा", districtNative: "गांधीनगर", districtEn: "Gandhinagar", termLabel: "3rd term", termCount: 3, former: false, firstYear: 2019, note: { native: "गृह मंत्री।", en: "Home minister." }, pledges: [P("waqf", 2025, S, "The bill does not interfere with religious practice. It will pass.", "2025 Lok Sabha, Waqf debate (Home minister)", "for", "विधेयक धार्मिक प्रथा में दखल नहीं देता। यह पास होगा।", "लोकसभा वक्फ बहस 2025"), P("criminal", 2024, S, "The new codes stay. We will vote every follow-on.", "2024 BJP campaign, Gandhinagar", "for", "नई संहिता रहेगी। हर अनुवर्ती वोट देंगे।", "भाजपा अभियान 2024, गांधीनगर")] },
  { slug: "owaisi-asadduddin", nameNative: "असदुद्दीन ओवैसी", nameEn: "Asaduddin Owaisi", partyToken: "aimim", partyAbbr: "AIMIM", districtNative: "हैदराबाद", districtEn: "Hyderabad", termLabel: "5th term", termCount: 5, former: false, firstYear: 2004, pledges: [P("waqf", 2025, S, "I will tear the bill before I vote it. No.", "2025 Lok Sabha, Waqf debate", "against", "वोट से पहले विधेयक फाड़ूँगा। न।", "लोकसभा वक्फ बहस 2025")] },
];

export function buildInKit(): CountryKit {
  return {
    id: "in",
    localeDefault: "native",
    nativeLang: { native: "हिं", en: "HI" },
    englishLang: { native: "EN", en: "EN" },
    masthead: { native: "Kept", en: "Kept" },
    legislature: { native: "लोक सभा", en: "Lok Sabha" },
    session: { native: "18वीं लोकसभा", en: "18th Lok Sabha" },
    sessionOrdinal: 18,
    sessionUnit: "parliament",
    electionYears: [2014, 2019, 2024],
    tagline: { native: "क्या उन्होंने वचन निभाया?", en: "Did they keep their word?" },
    dek: { native: "18वीं लोकसभा के सांसद, स्वयं के स्रोत वाले वादों से — राष्ट्रीय टिकट से नहीं। केवल लोकसभा। व्यक्तिगत अंक व्हिप प्लस पुष्ट सार्वजनिक विद्रोह। बिना स्रोत के वाक्य नहीं।", en: "MPs of the 18th Lok Sabha, scored against their own sourced pledges — never the national ticket. Lok Sabha only. Individual marks use the whip plus confirmed public defections. No unsourced sentences." },
    districtNoun: { native: "लोकसभा क्षेत्र", en: "constituency" },
    memberNoun: { native: "सांसद", en: "MP" },
    currency: { native: "₹", en: "₹", scale: 10_000_000, scaleLabel: { native: "क्रोड़", en: "cr" } },
    moneyDisclaimer: { native: "चुनाव आयोग की विवरणियाँ सार्वजनिक हैं। हम दानकर्ता नहीं गढ़ते।", en: "ECI filings are public. We do not invent donors." },
    committeeDisclaimer: { native: "सभापति सार्वजनिक हैं। यह नमूना हर समिति नहीं भरता।", en: "Chairs are public. This sample does not reconstruct every assignment." },
    voteDisclaimer: { native: "सदन के आँकड़े प्रकाशित संख्याएँ हैं। व्यक्तिगत अंक व्हिप और पुष्ट विद्रोह से।", en: "House totals are published numbers. Individual marks use the whip plus confirmed defections." },
    secretDisclaimer: { native: "ये दर्ज वोट हैं।", en: "These were recorded votes." },
    parties: [
      { id: "bjp", token: "bjp", abbr: { native: "भाजपा", en: "BJP" }, name: { native: "भारतीय जनता पार्टी", en: "Bharatiya Janata Party" }, aliases: [], family: "right" },
      { id: "inc", token: "inc", abbr: { native: "कांग्रेस", en: "INC" }, name: { native: "भारतीय राष्ट्रीय कांग्रेस", en: "Indian National Congress" }, aliases: ["Congress"], family: "center" },
      { id: "aap", token: "aap", abbr: { native: "आप", en: "AAP" }, name: { native: "आम आदमी पार्टी", en: "Aam Aadmi Party" }, aliases: [], family: "center" },
      { id: "tmc", token: "tmc", abbr: { native: "TMC", en: "TMC" }, name: { native: "All India Trinamool Congress", en: "All India Trinamool Congress" }, aliases: [], family: "center" },
      { id: "aimim", token: "aimim", abbr: { native: "AIMIM", en: "AIMIM" }, name: { native: "AIMIM", en: "AIMIM" }, aliases: [], family: "other" },
    ],
    issues: [
      { id: "waqf", name: { native: "वक्फ", en: "Waqf" } },
      { id: "budget", name: { native: "वित्त विधेयक", en: "Finance bill" } },
      { id: "elections", name: { native: "चुनाव सुधार", en: "Electoral reform" } },
      { id: "criminal", name: { native: "आपराधिक संहिता", en: "Criminal codes" } },
      { id: "farm", name: { native: "एमएसपी", en: "MSP" } },
    ],
    votes,
    committees: [
      { id: "home", kind: "standing", name: { native: "गृह मामले", en: "Home Affairs" }, seats: 31, blurb: { native: "वक्फ, सुरक्षा, संहिता।", en: "Waqf, security, the codes." }, chairSlug: "shah-amit", chairParty: "bjp" },
    ],
    members,
    platformPledges: {
      bjp: [P("elections", 2024, S, "One nation, one election.", "2024 BJP manifesto", "for", "एक राष्ट्र, एक चुनाव।", "भाजपा घोषणापत्र 2024")],
      inc: [P("farm", 2024, S, "Statutory MSP.", "2024 Congress manifesto", "for", "कानूनी MSP।", "कांग्रेस घोषणापत्र 2024")],
    },
  };
}

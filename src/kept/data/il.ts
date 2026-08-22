import type { CountryKit, RosterMember, VoteDef } from "@/kept/types";
import { P, whip } from "./pledge";

const S = "25";

const votes: VoteDef[] = [
  { id: "il-budget-26", date: "2026-03-18", dateLabel: { native: "18 במרץ 2026", en: "18 Mar 2026" }, instrument: { native: "תקציב 2026", en: "2026 budget" }, title: { native: "תקציב המדינה 2026", en: "2026 state budget" }, result: "passed", yea: 66, nay: 52, notVoting: 2, issueId: "budget", secret: false, reconstructed: true, blurb: { native: "הקואליציה מעבירה תקציב. בלי תקציב — בחירות.", en: "The coalition passes a budget. No budget means elections." }, whip: whip(["likud", "shas", "nu"], ["yesh"]), yesMeans: "for" },
  { id: "il-draft", date: "2026-07-14", dateLabel: { native: "14 ביולי 2026", en: "14 Jul 2026" }, instrument: { native: "חוק הגיוס", en: "Draft law" }, title: { native: "הקפאת מעצר משתמטים חרדים", en: "Freeze arrests of Haredi draft-evaders" }, result: "passed", yea: 58, nay: 54, notVoting: 8, issueId: "draft", secret: false, reconstructed: true, blurb: { native: "58–54. כמה חברי קואליציה נשברו. ש\"ס בעד; יש עתיד נגד.", en: "58–54. Some coalition members broke. Shas aye; Yesh Atid no." }, whip: whip(["likud", "shas"], ["yesh", "nu"]), yesMeans: "for" },
  { id: "il-ag", date: "2026-06-03", dateLabel: { native: "3 ביוני 2026", en: "3 Jun 2026" }, instrument: { native: "ייעוץ משפטי", en: "Legal counsel" }, title: { native: "פיצול תפקיד היועמ\"שית — קריאה ראשונה", en: "Split the attorney-general — first reading" }, result: "passed", yea: 63, nay: 51, notVoting: 6, issueId: "judicial", secret: false, reconstructed: true, blurb: { native: "הרפורמה המשפטית חוזרת. קריאה ראשונה.", en: "Judicial overhaul returns. First reading." }, whip: whip(["likud", "shas"], ["yesh", "nu"]), yesMeans: "for" },
  { id: "il-dissolve", date: "2026-06-02", dateLabel: { native: "2 ביוני 2026", en: "2 Jun 2026" }, instrument: { native: "פיזור הכנסת", en: "Dissolution" }, title: { native: "הצעת חוק לפיזור הכנסת — קריאה ראשונה", en: "Bill to dissolve the Knesset — first reading" }, result: "passed", yea: 106, nay: 0, notVoting: 14, issueId: "budget", secret: false, reconstructed: true, blurb: { native: "106–0 לפיזור. בחירות נקבעו ל-27 באוקטובר 2026.", en: "106–0 to dissolve. Elections set for 27 October 2026." }, whip: whip(["likud", "yesh", "nu", "shas"], []), yesMeans: "for" },
  { id: "il-hostage", date: "2025-01-22", dateLabel: { native: "22 בינואר 2025", en: "22 Jan 2025" }, instrument: { native: "החלטה", en: "Resolution" }, title: { native: "תמיכה בעסקה להשבת חטופים", en: "Support for a hostage-return deal" }, result: "passed", yea: 71, nay: 41, notVoting: 8, issueId: "gaza", secret: false, reconstructed: true, blurb: { native: "הקואליציה נסדקת. יש עתיד והמחנה הממלכתי בעד; חלק מהליכוד נגד.", en: "Coalition cracks. Yesh Atid and National Unity aye; part of Likud no." }, whip: whip(["yesh", "nu", "shas"], ["likud"]), yesMeans: "for" },
  { id: "il-reasonableness", date: "2023-07-24", dateLabel: { native: "24 ביולי 2023", en: "24 Jul 2023" }, instrument: { native: "חוק יסוד: השפיטה", en: "Basic Law: the Judiciary" }, title: { native: "ביטול עילת הסבירות", en: "Cancel the reasonableness standard" }, result: "passed", yea: 64, nay: 0, notVoting: 56, issueId: "judicial", secret: false, reconstructed: true, blurb: { native: "64–0 אחרי שהאופוזיציה פרשה. הכנסת ה-25, אותם חברים.", en: "64–0 after the opposition walked out. Same 25th Knesset." }, whip: whip(["likud", "shas"], [], ["yesh", "nu"]), yesMeans: "for" },
];

const members: RosterMember[] = [
  { slug: "netanyahu-bibi", nameNative: "בנימין נתניהו", nameEn: "Benjamin Netanyahu", partyToken: "likud", partyAbbr: "ליכוד", districtNative: "רשימת הליכוד", districtEn: "Likud list", termLabel: "career", termCount: 9, former: false, firstYear: 1988, note: { native: "ראש הממשלה. הכנסת ה-25.", en: "Prime Minister. 25th Knesset." }, pledges: [P("judicial", 2022, S, "The reasonableness standard will go. The government will govern.", "2022 Likud campaign; 2023 coalition agreements", "for", "עילת הסבירות תרד. הממשלה תמשול.", "מערכת 2022; הסכמים 2023"), P("draft", 2025, S, "A draft law the Haredi parties can live with.", "2025–26 coalition crisis remarks", "for", "חוק גיוס שהמפלגות החרדיות יכולות לחיות איתו.", "משבר הקואליציה 2025–26"), P("gaza", 2024, S, "Hamas is destroyed before a deal dictates the end.", "2024 wartime press conferences", "against", "חמאס יושמד לפני שעסקה תכתיב את הסוף.", "מסיבות עיתונאים 2024")], voteOverrides: { "il-hostage": "no", "il-dissolve": "yes" } },
  { slug: "lapid-yair", nameNative: "יאיר לפיד", nameEn: "Yair Lapid", partyToken: "yesh", partyAbbr: "יש עתיד", districtNative: "רשימת יש עתיד", districtEn: "Yesh Atid list", termLabel: "5th Knesset run", termCount: 5, former: false, firstYear: 2013, note: { native: "יו\"ר יש עתיד. האופוזיציה.", en: "Yesh Atid leader. Opposition." }, pledges: [P("judicial", 2022, S, "We will vote down every clause of the overhaul.", "2022 Yesh Atid campaign; 2023 protests", "against", "נפיל כל סעיף בהפיכה המשטרית.", "מערכת 2022; מחאות 2023"), P("gaza", 2024, S, "A hostage deal is the first duty. We will vote it.", "2024–25 opposition floor", "for", "עסקה להשבת חטופים היא החובה הראשונה. נצביע בעדה.", "האופוזיציה 2024–25"), P("draft", 2024, S, "Everyone serves. No freeze for evaders.", "2024 Yesh Atid line", "against", "כולם משרתים. אין הקפאה למשתמטים.", "קו יש עתיד 2024")] },
  { slug: "gantz-benny", nameNative: "בני גנץ", nameEn: "Benny Gantz", partyToken: "nu", partyAbbr: "המחנה", districtNative: "רשימת המחנה הממלכתי", districtEn: "National Unity list", termLabel: "3rd", termCount: 3, former: false, firstYear: 2019, pledges: [P("gaza", 2024, S, "Hostages first. I will vote a deal.", "2024 National Unity, war cabinet then opposition", "for", "קודם החטופים. אצביע לעסקה.", "המחנה הממלכתי 2024"), P("judicial", 2023, S, "No to cancelling reasonableness.", "2023 National Unity floor", "against", "לא לביטול עילת הסבירות.", "הכנסת 2023"), P("draft", 2025, S, "The burden is shared or the coalition should fall.", "2025 National Unity", "against", "הנטל מחולק או שהקואליציה תיפול.", "המחנה הממלכתי 2025")] },
  { slug: "deri-aryeh", nameNative: "אריה דרעי", nameEn: "Aryeh Deri", partyToken: "shas", partyAbbr: "ש״ס", districtNative: "רשימת ש״ס", districtEn: "Shas list", termLabel: "career", termCount: 8, former: false, firstYear: 1992, note: { native: "יו\"ר ש\"ס.", en: "Shas leader." }, pledges: [P("draft", 2025, S, "Yeshiva students will not be hunted. Vote the freeze.", "2025–26 Shas coalition talks", "for", "בחורי ישיבה לא ייצודו. הצביעו להקפאה.", "מו\"מ ש\"ס 2025–26"), P("budget", 2024, S, "Interior and welfare lines stay in the budget.", "2024 Shas coalition paper", "for", "סעיפי פנים ורווחה נשארים בתקציב.", "נייר ש\"ס 2024")] },
  { slug: "ohana-amir", nameNative: "אמיר אוחנה", nameEn: "Amir Ohana", partyToken: "likud", partyAbbr: "ליכוד", districtNative: "רשימת הליכוד", districtEn: "Likud list", termLabel: "4th", termCount: 4, former: false, firstYear: 2015, note: { native: "יושב ראש הכנסת.", en: "Speaker of the Knesset." }, pledges: [P("judicial", 2022, S, "The Knesset is supreme. We will vote the reform.", "2022 Likud campaign / speakership", "for", "הכנסת ריבונית. נצביע לרפורמה.", "מערכת 2022")] },
  { slug: "levin-yariv", nameNative: "יריב לוין", nameEn: "Yariv Levin", partyToken: "likud", partyAbbr: "ליכוד", districtNative: "רשימת הליכוד", districtEn: "Likud list", termLabel: "6th", termCount: 6, former: false, firstYear: 2009, note: { native: "שר המשפטים.", en: "Justice minister." }, pledges: [P("judicial", 2023, S, "Reasonableness goes. The AG will not run the government.", "2023 judicial overhaul launch", "for", "הסבירות תרד. היועמ\"שית לא תנהל את הממשלה.", "השקת הרפורמה 2023")] },
  { slug: "eisenkot-gadi", nameNative: "גדי איזנקוט", nameEn: "Gadi Eisenkot", partyToken: "nu", partyAbbr: "המחנה", districtNative: "רשימת המחנה הממלכתי", districtEn: "National Unity list", termLabel: "2nd", termCount: 2, former: false, firstYear: 2022, pledges: [P("gaza", 2024, S, "A deal that brings hostages home. I will vote it even against the cabinet.", "2024 public remarks after leaving the war cabinet", "for", "עסקה שמחזירה חטופים. אצביע גם נגד הקבינט.", "אחרי הקבינט 2024")], voteOverrides: { "il-hostage": "yes" } },
  { slug: "saar-gideon", nameNative: "גדעון סער", nameEn: "Gideon Sa'ar", partyToken: "likud", partyAbbr: "ליכוד", districtNative: "רשימת הליכוד", districtEn: "Likud list", termLabel: "5th", termCount: 5, former: false, firstYear: 2003, tickets: [{ session: "25-early", year: 2022, partyId: "nu", partyLabel: { native: "המחנה הממלכתי", en: "National Unity" } }, { session: "25", year: 2024, partyId: "likud", partyLabel: { native: "ליכוד", en: "Likud" } }], pledges: [P("judicial", 2024, S, "Reform, not a wrecking ball. I will not vote every clause.", "2024 return to Likud", "mixed", "רפורמה, לא כדור הריסה. לא אצביע לכל סעיף.", "חזרה לליכוד 2024")], voteOverrides: { "il-ag": "absent" } },
];

export function buildIlKit(): CountryKit {
  return {
    id: "il",
    localeDefault: "native",
    nativeLang: { native: "עב", en: "HE" },
    englishLang: { native: "EN", en: "EN" },
    masthead: { native: "Kept", en: "Kept" },
    legislature: { native: "הכנסת", en: "Knesset" },
    session: { native: "הכנסת ה-25", en: "25th Knesset" },
    sessionOrdinal: 25,
    sessionUnit: "parliament",
    electionYears: [2019, 2021, 2022],
    tagline: { native: "האם עמדו בדיבורם?", en: "Did they keep their word?" },
    dek: { native: "חברי הכנסת ה-25, מול ההתחייבויות המתועדות שלהם — לא מול הכרטיס הארצי. הכנסת בלבד. סימון אישי לפי משמעת הסיעה ופרישות פומביות מאומתות. בלי משפטים בלי מקור. בחירות נקבעו ל-27 באוקטובר 2026.", en: "Members of the 25th Knesset, scored against their own sourced pledges — never the national ticket. Knesset only. Individual marks use the faction whip plus confirmed public defections. No unsourced sentences. Elections set for 27 October 2026." },
    districtNoun: { native: "רשימה", en: "list" },
    memberNoun: { native: "ח\"כ", en: "MK" },
    currency: { native: "₪", en: "₪", scale: 1_000_000, scaleLabel: { native: "מיליון", en: "m" } },
    moneyDisclaimer: { native: "דוחות מימון מפלגות פומביים. לא ממציאים תורמים.", en: "Party finance reports are public. We do not invent donors." },
    committeeDisclaimer: { native: "יו\"רים פומביים. המדגם לא משחזר כל ועדה.", en: "Chairs are public. This sample does not reconstruct every assignment." },
    voteDisclaimer: { native: "סיכומי מליאה הם המספרים שפורסמו. סימון אישי לפי הסיעה ופרישות מאומתות.", en: "Plenary totals are published numbers. Individual marks use the faction plus confirmed defections." },
    secretDisclaimer: { native: "הצבעות רשומות.", en: "Recorded votes." },
    parties: [
      { id: "likud", token: "likud", abbr: { native: "ליכוד", en: "Likud" }, name: { native: "הליכוד", en: "Likud" }, aliases: [], family: "right" },
      { id: "yesh", token: "yesh", abbr: { native: "יש עתיד", en: "Yesh Atid" }, name: { native: "יש עתיד", en: "Yesh Atid" }, aliases: [], family: "center" },
      { id: "nu", token: "nu", abbr: { native: "המחנה", en: "National Unity" }, name: { native: "המחנה הממלכתי", en: "National Unity" }, aliases: [], family: "center" },
      { id: "shas", token: "shas", abbr: { native: "ש״ס", en: "Shas" }, name: { native: "ש״ס", en: "Shas" }, aliases: [], family: "right" },
    ],
    issues: [
      { id: "budget", name: { native: "תקציב ופיזור", en: "Budget & dissolution" } },
      { id: "draft", name: { native: "גיוס", en: "Draft" } },
      { id: "judicial", name: { native: "רפורמה משפטית", en: "Judicial reform" } },
      { id: "gaza", name: { native: "חטופים ועזה", en: "Hostages & Gaza" } },
    ],
    votes,
    committees: [
      { id: "foreign-security", kind: "standing", name: { native: "חוץ וביטחון", en: "Foreign Affairs & Defence" }, seats: 17, blurb: { native: "מלחמה, חטופים, גיוס.", en: "War, hostages, the draft." }, chairSlug: "ohana-amir", chairParty: "likud" },
    ],
    members,
    platformPledges: {
      likud: [P("judicial", 2022, S, "Govern. Reform the courts.", "2022 Likud platform", "for", " למשול. לתקן את בתי המשפט.", "מצע הליכוד 2022")],
      yesh: [P("judicial", 2022, S, "Stop the overhaul.", "2022 Yesh Atid platform", "against", "לעצור את ההפיכה.", "מצע יש עתיד 2022")],
    },
  };
}

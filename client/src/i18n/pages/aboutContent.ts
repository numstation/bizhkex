import type { Locale } from "../types";

type AboutContent = {
  title: string;
  intro: string;
  missionTitle: string;
  missionP1: string;
  missionP2: string;
  valuesTitle: string;
  values: Array<{ title: string; description: string }>;
  whyTitle: string;
  whyItems: string[];
  teamTitle: string;
  teamP1: string;
  teamP2: string;
  contactTitle: string;
  contactSubtitle: string;
  ctaTitle: string;
  ctaBrowse: string;
  ctaProvider: string;
};

const CONTENT: Record<Locale, AboutContent> = {
  zh: {
    title: "關於 BizHKEx",
    intro:
      "BizHKEx 是專注香港市場的商業空間配對及企業轉讓平台，致力協助中小企及創業者以更高透明度、更低成本找到合適的服務式辦公室，並為實盤生意買賣提供保密對接服務。",
    missionTitle: "我們的使命",
    missionP1: "讓香港企業不再被繁瑣的傳統寫字樓租務及不透明的頂讓市場困擾，透過數據估算與專人顧問，縮短決策時間。",
    missionP2: "同時，我們為商務中心營運商及生意東主提供零前期風險的數碼獲客渠道，只於成功配對交易後方收取合理佣金。",
    valuesTitle: "核心價值",
    values: [
      { title: "雙向共贏", description: "租客 0% 佣金輕鬆搵盤，營運商與業主按實際成交付費，建立長期互信的合作生態。" },
      { title: "透明核實", description: "所有公開盤源均經團隊覆核基本資料與條款，讓企業能安心比較不同商業區的真實選擇。" },
      { title: "保密專業", description: "生意頂讓採用匿名保護機制，先核實買家意向再對接財務細節，保障賣家日常營運。" },
    ],
    whyTitle: "為何選擇 BizHKEx？",
    whyItems: [
      "覆蓋中環、金鐘、灣仔、尖沙咀及觀塘等香港核心商業區精選商務中心",
      "寫字樓配對租客 0% 佣金，免費提供市場租金對比及睇樓安排",
      "內置傳統租約 vs 商務中心成本估算機，30 秒掌握實際開支差距",
      "生意頂讓項目附設營收、利潤及回本期摘要，並設專人保密對接",
      "商務中心及生意賣家可免費提交盤源，經覆核後即可接觸高意向客戶",
      "辦公時間內 WhatsApp 專人即時跟進，回覆快速直接",
    ],
    teamTitle: "我們的團隊",
    teamP1: "BizHKEx 由具備香港商業地產營運、企業併購及金融科技背景的團隊創立，深明本地中小企與商務中心營運商的實際痛點。",
    teamP2: "我們持續優化智能配對工具與知識庫內容，務求為香港商業社群提供更高效、可靠的交易體驗。",
    contactTitle: "聯絡我們",
    contactSubtitle: "歡迎查詢租務配對、生意頂讓或商務中心上架合作。",
    ctaTitle: "準備好開始了嗎？",
    ctaBrowse: "瀏覽精選盤源",
    ctaProvider: "商戶 / 業主上架",
  },
  en: {
    title: "About BizHKEx",
    intro:
      "BizHKEx is a Hong Kong workspace matching and business transfer platform built to help SMEs and founders secure flexible offices faster and connect confidentially on verified business acquisitions.",
    missionTitle: "Our Mission",
    missionP1:
      "To replace fragmented office hunting and opaque business brokerage with clear cost comparisons, verified listings and responsive human advisory.",
    missionP2:
      "For workspace operators and business owners, we provide a zero-upfront-cost distribution channel where fees apply only upon a completed transaction.",
    valuesTitle: "Core Values",
    values: [
      { title: "Aligned Incentives", description: "Office tenants pay 0% commission while operators pay only on signed leases — creating a transparent, win-win marketplace." },
      { title: "Verified Quality", description: "Every centre and business submission is reviewed by our team before publication so clients can compare options with confidence." },
      { title: "Strict Confidentiality", description: "Business transfers are matched discreetly, protecting seller operations and staff until buyer intent is vetted." },
    ],
    whyTitle: "Why BizHKEx?",
    whyItems: [
      "Curated serviced offices across Central, Admiralty, Wan Chai, Tsim Sha Tsui and Kwun Tong",
      "0% commission for office tenants, with free comparable quotes and viewing coordination",
      "Built-in lease vs. serviced office savings estimator to benchmark real monthly overhead",
      "Business transfer listings with revenue, profit and payback summaries plus vetted buyer introductions",
      "Free listing submission for centre operators and business owners — pay only on success",
      "Responsive 1-on-1 WhatsApp advisory during Hong Kong office hours",
    ],
    teamTitle: "Our Team",
    teamP1:
      "Founded by professionals with hands-on experience in Hong Kong commercial property operations, SME advisory and PropTech.",
    teamP2: "We continuously refine our matching tools and market guides to help Hong Kong businesses move and grow with confidence.",
    contactTitle: "Contact Us",
    contactSubtitle: "Questions about office matching, business transfers or listing your space? Reach out anytime.",
    ctaTitle: "Ready to find your ideal space or next venture?",
    ctaBrowse: "Browse offices",
    ctaProvider: "List with us",
  },
};

export function getAboutContent(locale: Locale): AboutContent {
  return CONTENT[locale];
}

import type { Locale } from "../types";

export type ProviderPitchContent = {
  kicker: string;
  title: string;
  subtitle: string;
  commission: string;
  primaryCta: string;
  secondaryCta: string;
  stepsTitle: string;
  steps: Array<{ title: string; body: string }>;
  pointsTitle: string;
  points: string[];
  reviewTitle: string;
  reviewBody: string;
  contact: string;
};

const CONTENT: Record<Locale, ProviderPitchContent> = {
  zh: {
    kicker: "商務中心及生意放盤合作",
    title: "免費上架至 BizHKEx，直接對接高意向租客與買家",
    subtitle:
      "無論你是香港商務中心營運商、寫字樓業主，還是有意轉讓業務的東主，BizHKEx 幫你節省前期廣告開支。提交資料後由專人覆核上架，為你精準配對已篩選的企業租客或實盤買家。",
    commission:
      "零前期上架費或廣告費。寫字樓配對僅於成功簽約後向營運商／業主收取約 5–10% 佣金（租客 0%）；生意頂讓則於成交後方按約定收取服務費。",
    primaryCta: "立即免費申請上架",
    secondaryCta: "WhatsApp 專人查詢",
    stepsTitle: "三步完成上架",
    steps: [
      {
        title: "1. 提交中心或業務基本資料（約 2 分鐘）",
        body: "填寫地區、簡介及聯絡方式，可選擇上載相片。系統會即時為你生成專業放盤草稿作預覽，草稿不會對外公開。",
      },
      {
        title: "2. 專人覆核與保密把關",
        body: "團隊會於 1–2 個工作天內核實盤源真實性及租金／財務摘要。生意頂讓項目預設採用匿名展示，保障現有營運及員工私隱。",
      },
      {
        title: "3. 正式上架・接收已篩選查詢",
        body: "核准後盤源即進入公開列表，我們會先篩選租客或買家的預算及入伙／收購意向，再轉介給你安排睇樓或洽談。未成交絕不收費。",
      },
    ],
    pointsTitle: "成為 BizHKEx 合作夥伴的優勢",
    points: [
      "零前期廣告成本：毋須自行投放 Google 或社交媒體廣告，直接獲取高意向查詢",
      "按結果付費：寫字樓僅於成功簽約後收取約 5–10% 成功佣金，租客 0% 收費",
      "生意賣家專屬保密機制：隱藏商號及精確地址，只對接經初步核實的買家",
      "免費整理專業文案與估算摘要：節省編寫中英文盤源介紹的時間",
    ],
    reviewTitle: "為何採用先審核後上架機制？",
    reviewBody:
      "嚴格把關能確保平台上每個盤源及財務摘要均屬真實可靠，大幅提升租客與買家的信任度及查詢轉化率，避免無效或低質素查詢浪費你的時間。",
    contact: "想先了解合作詳情或批量上架？歡迎 WhatsApp +852 3565 3138 或電郵 info@bizhkex.com。",
  },
  en: {
    kicker: "Partner With BizHKEx",
    title: "List Your Serviced Centre or Business for Free",
    subtitle:
      "Whether you operate a Hong Kong serviced office, own commercial space, or are looking to exit an existing business, BizHKEx connects you directly with pre-qualified tenants and vetted buyers — with zero upfront marketing cost.",
    commission:
      "No listing fees and no upfront ad spend. Serviced-office deals carry a 5–10% success fee paid by the operator/landlord only upon lease signing (0% for tenants). Business transfers charge success commission only upon closing.",
    primaryCta: "Submit Your Listing",
    secondaryCta: "WhatsApp Our Team",
    stepsTitle: "How Onboarding Works",
    steps: [
      {
        title: "1. Submit basic details in 2 minutes",
        body: "Enter your district, summary and contact info, plus optional photos. Our tool prepares a structured draft preview for you — nothing is published publicly yet.",
      },
      {
        title: "2. Verification & confidentiality check",
        body: "Our team reviews centre pricing or business financials within 1–2 working days. Business transfers are listed anonymously by default to protect your staff, customers and operations.",
      },
      {
        title: "3. Go live & receive qualified leads",
        body: "Once approved, we screen enquiries by budget, headcount and timeline before connecting them to you for viewings or confidential discussions. No deal, no fee.",
      },
    ],
    pointsTitle: "Why Operators & Owners List on BizHKEx",
    points: [
      "Zero upfront ad spend — capture high-intent SME enquiries without managing your own campaigns",
      "Pure pay-on-success model: 5–10% fee only when a lease signs (0% for office tenants)",
      "Strict confidentiality for business sellers — brand name and exact unit stay hidden until buyer vetting",
      "Bilingual EN/ZH listing copy prepared for you, saving time across multiple units",
    ],
    reviewTitle: "Why we review every submission before publishing",
    reviewBody:
      "Keeping unverified drafts off the public marketplace protects listing quality and ensures tenants and buyers trust the figures they see — resulting in higher-quality enquiries for your team.",
    contact: "Have multiple locations or want to discuss a partnership? WhatsApp +852 3565 3138 or email info@bizhkex.com.",
  },
};

export function getProviderPitchContent(locale: Locale): ProviderPitchContent {
  return CONTENT[locale];
}

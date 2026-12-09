import { Building2, TrendingUp, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/contexts/LocaleContext";
import { usePublicTheme } from "@/hooks/usePublicTheme";
import { useWhatsApp } from "@/contexts/WhatsAppContext";

interface DistrictBenchmark {
  id: string;
  zh: {
    district: string;
    mtr: string;
    bestFor: string;
    traditionalPsf: string;
  };
  en: {
    district: string;
    mtr: string;
    bestFor: string;
    traditionalPsf: string;
  };
  deskMedian: string;
  deskRange: string;
}

/**
 * Real 2026 Hong Kong commercial office & serviced-office market benchmarks:
 * - Serviced office medians & averages: Office Hub (Nov 2026), NextSpace (Jul 2026, 3,650 quotes), MatchOffice (Oct 2026)
 * - Traditional office psf medians & Grade A benchmarks: RentOfficeHK (Q3 2026), JLL HK Office Monitor (2026), HK RVD
 */
const BENCHMARKS: DistrictBenchmark[] = [
  {
    id: "central",
    zh: {
      district: "中環 / 金鐘",
      mtr: "中環站・香港站・金鐘站",
      bestFor: "金融機構、家辦、律所、跨境總部",
      traditionalPsf: "中位數 HK$52–55 / 呎（頂級甲廈達 HK$130+）",
    },
    en: {
      district: "Central / Admiralty",
      mtr: "Central · Hong Kong · Admiralty",
      bestFor: "Finance, Family Offices, Legal, HQ",
      traditionalPsf: "Median HK$52–55 / sq ft (Prime A1 HK$130+)",
    },
    deskMedian: "HK$5,350 – $6,750",
    deskRange: "HK$4,050 – $10,000+",
  },
  {
    id: "sheung-wan",
    zh: {
      district: "上環",
      mtr: "上環站・港澳碼頭",
      bestFor: "金融科技、專業顧問、貿易公司",
      traditionalPsf: "HK$35 – $55 / 呎",
    },
    en: {
      district: "Sheung Wan",
      mtr: "Sheung Wan · Macau Ferry",
      bestFor: "FinTech, Advisory, Trading",
      traditionalPsf: "HK$35 – $55 / sq ft",
    },
    deskMedian: "~HK$5,385",
    deskRange: "HK$3,200 – $6,500",
  },
  {
    id: "wanchai-cwb",
    zh: {
      district: "灣仔 / 銅鑼灣",
      mtr: "灣仔站・會展站・銅鑼灣站",
      bestFor: "顧問公司、教育培訓、設計及品牌團隊",
      traditionalPsf: "灣仔中位數 HK$33 / 呎・銅鑼灣 HK$45 / 呎",
    },
    en: {
      district: "Wan Chai / Causeway Bay",
      mtr: "Wan Chai · Exhibition · CWB",
      bestFor: "Consulting, Education, Creative",
      traditionalPsf: "Median HK$33 (Wan Chai) · HK$45 (CWB) / sq ft",
    },
    deskMedian: "HK$3,040 – $4,500",
    deskRange: "HK$2,800 – $6,200",
  },
  {
    id: "tst",
    zh: {
      district: "尖沙咀",
      mtr: "尖沙咀站・高鐵西九龍站",
      bestFor: "跨境電商、美容醫療、旅遊及貿易",
      traditionalPsf: "中位數 HK$35.1 / 呎（核心區空置率最低之一）",
    },
    en: {
      district: "Tsim Sha Tsui",
      mtr: "TST · West Kowloon High Speed",
      bestFor: "Cross-border E-com, Medical, Trade",
      traditionalPsf: "Median HK$35.1 / sq ft (tightest core vacancy)",
    },
    deskMedian: "~HK$5,000",
    deskRange: "HK$3,100 – $6,500",
  },
  {
    id: "kwuntong",
    zh: {
      district: "觀塘 / 九龍灣",
      mtr: "觀塘站・牛頭角站・九龍灣站",
      bestFor: "科技初創、電商營運、高性價比擴張（比中環平約 55%）",
      traditionalPsf: "HK$22 – $35 / 呎",
    },
    en: {
      district: "Kwun Tong / Kowloon Bay",
      mtr: "Kwun Tong · Ngau Tau Kok · KLB",
      bestFor: "Tech Startups, Ops, Cost-effective (~55% below Central)",
      traditionalPsf: "HK$22 – $35 / sq ft",
    },
    deskMedian: "HK$2,970 – $3,420",
    deskRange: "HK$1,800 – $4,300",
  },
  {
    id: "quarry-bay",
    zh: {
      district: "北角 / 鰂魚涌 / 太古",
      mtr: "北角站・鰂魚涌站・太古站",
      bestFor: "媒體科技、跨國企業後勤部門",
      traditionalPsf: "差餉物業估價署甲廈均價約 HK$35 / 呎",
    },
    en: {
      district: "North Point / Quarry Bay / Taikoo",
      mtr: "North Point · Quarry Bay · Tai Koo",
      bestFor: "Media, Tech, Corporate Back-office",
      traditionalPsf: "HK RVD Grade A avg ~HK$35 / sq ft",
    },
    deskMedian: "HK$3,200 – $4,800",
    deskRange: "HK$2,600 – $5,800",
  },
];

export default function MarketBenchmarks() {
  const { locale } = useLocale();
  const theme = usePublicTheme();
  const { openWhatsApp } = useWhatsApp();
  const isZh = locale === "zh";

  const copy = isZh
    ? {
        kicker: "2026 香港商業地產市場數據",
        title: "香港各區商務中心及寫字樓租金行情參考",
        subtitle:
          "綜合 2026 年香港公開市場研究及差餉物業估價署數據（全港商務中心平均約 HK$5,000/位/月），助你比較各區服務式辦公室與傳統寫字樓呎價。",
        colDistrict: "商業區 / 港鐵",
        colMedian: "商務中心中位數 (每位/月)",
        colRange: "常見市場區間 (每位/月)",
        colTraditional: "傳統寫字樓參考呎租",
        colBestFor: "常見進駐行業 / 特點",
        colAction: "實盤查詢",
        cta: "索取此區報價",
        note: "數據來源：Office Hub（2026年11月研究）、NextSpace（2026年香港報價統計）、MatchOffice（2026年10月觀塘統計）、RentOfficeHK（2026 Q3）、JLL 及差餉物業估價署公開報告。實際租金視乎大廈級數、租期及即時優惠而定。",
      }
    : {
        kicker: "2026 Hong Kong Market Data",
        title: "Hong Kong Serviced Office & Grade A/B Rent Benchmarks",
        subtitle:
          "Compiled from 2026 Hong Kong workspace pricing research and official RVD / brokerage reports (citywide serviced desk average ~HK$5,000/desk/month).",
        colDistrict: "District / MTR",
        colMedian: "Serviced Median (/desk/mo)",
        colRange: "Typical Market Range",
        colTraditional: "Traditional Office (psf/mo)",
        colBestFor: "Typical Tenants & Notes",
        colAction: "Live Quotes",
        cta: "Get quotes",
        note: "Sources: Office Hub (Nov 2026 HK pricing research), NextSpace (2026 HK quote dataset), MatchOffice (Oct 2026 Kwun Tong stats), RentOfficeHK (Q3 2026), JLL & HK Rating and Valuation Department. Actual rates vary by building grade, term and availability.",
      };

  return (
    <div className={`${theme.glass} p-6 md:p-8 mt-12`}>
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 text-primary text-xs font-medium tracking-[0.14em] uppercase mb-2">
            <TrendingUp className="w-4 h-4" />
            <span>{copy.kicker}</span>
          </div>
          <h2 className={`text-xl md:text-2xl font-semibold ${theme.heading}`}>{copy.title}</h2>
          <p className={`${theme.muted} text-sm mt-2 max-w-3xl`}>{copy.subtitle}</p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[760px]">
          <thead>
            <tr className="border-b border-border text-xs uppercase tracking-wider text-muted-foreground">
              <th className="py-3 pr-4 font-medium">{copy.colDistrict}</th>
              <th className="py-3 px-4 font-medium">{copy.colMedian}</th>
              <th className="py-3 px-4 font-medium">{copy.colRange}</th>
              <th className="py-3 px-4 font-medium">{copy.colTraditional}</th>
              <th className="py-3 px-4 font-medium">{copy.colBestFor}</th>
              <th className="py-3 pl-4 font-medium text-right">{copy.colAction}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border text-sm">
            {BENCHMARKS.map((row) => {
              const info = isZh ? row.zh : row.en;
              return (
                <tr key={row.id} className="hover:bg-muted/40 transition-colors">
                  <td className="py-4 pr-4">
                    <div className="flex items-start gap-2">
                      <Building2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <div>
                        <p className={`font-medium ${theme.heading}`}>{info.district}</p>
                        <p className={`text-xs ${theme.subtle}`}>{info.mtr}</p>
                      </div>
                    </div>
                  </td>
                  <td className={`py-4 px-4 font-medium tabular-nums ${theme.heading}`}>
                    {row.deskMedian}
                  </td>
                  <td className={`py-4 px-4 tabular-nums ${theme.muted}`}>{row.deskRange}</td>
                  <td className={`py-4 px-4 tabular-nums ${theme.muted}`}>{info.traditionalPsf}</td>
                  <td className={`py-4 px-4 ${theme.muted}`}>{info.bestFor}</td>
                  <td className="py-4 pl-4 text-right">
                    <Button
                      size="sm"
                      variant="outline"
                      className={theme.outlineBtn}
                      onClick={() =>
                        openWhatsApp(
                          isZh
                            ? `你好，我想查詢【${info.district}】商務中心的最新實盤報價及空缺。`
                            : `Hi BizHKEx — I'd like to request live serviced office quotes in ${info.district}.`
                        )
                      }
                    >
                      {copy.cta}
                      <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
                    </Button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <p className={`text-xs ${theme.subtle} mt-4 leading-relaxed`}>{copy.note}</p>
    </div>
  );
}

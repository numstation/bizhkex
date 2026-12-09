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
  deskRange: string;
  suite2to4Range: string;
}

const BENCHMARKS: DistrictBenchmark[] = [
  {
    id: "central",
    zh: {
      district: "中環 / 金鐘",
      mtr: "中環站・香港站・金鐘站",
      bestFor: "金融機構、律所、跨境總部",
      traditionalPsf: "HK$55 – $110 / 呎",
    },
    en: {
      district: "Central / Admiralty",
      mtr: "Central · Hong Kong · Admiralty",
      bestFor: "Finance, Legal, Regional HQ",
      traditionalPsf: "HK$55 – $110 / sq ft",
    },
    deskRange: "HK$4,800 – $9,500",
    suite2to4Range: "HK$14,000 – $32,000",
  },
  {
    id: "sheung-wan",
    zh: {
      district: "上環",
      mtr: "上環站・港澳碼頭",
      bestFor: "金融科技、專業服務、貿易公司",
      traditionalPsf: "HK$38 – $62 / 呎",
    },
    en: {
      district: "Sheung Wan",
      mtr: "Sheung Wan · Macau Ferry",
      bestFor: "FinTech, Advisory, Trading",
      traditionalPsf: "HK$38 – $62 / sq ft",
    },
    deskRange: "HK$3,500 – $6,200",
    suite2to4Range: "HK$10,500 – $20,000",
  },
  {
    id: "wanchai-cwb",
    zh: {
      district: "灣仔 / 銅鑼灣",
      mtr: "灣仔站・會展站・銅鑼灣站",
      bestFor: "顧問公司、教育、設計及品牌團隊",
      traditionalPsf: "HK$36 – $68 / 呎",
    },
    en: {
      district: "Wan Chai / Causeway Bay",
      mtr: "Wan Chai · Exhibition · CWB",
      bestFor: "Consulting, Education, Creative",
      traditionalPsf: "HK$36 – $68 / sq ft",
    },
    deskRange: "HK$3,400 – $6,500",
    suite2to4Range: "HK$10,000 – $21,000",
  },
  {
    id: "tst",
    zh: {
      district: "尖沙咀",
      mtr: "尖沙咀站・高鐵西九龍站",
      bestFor: "跨境電商、美容醫療、旅遊及貿易",
      traditionalPsf: "HK$35 – $65 / 呎",
    },
    en: {
      district: "Tsim Sha Tsui",
      mtr: "TST · West Kowloon High Speed",
      bestFor: "Cross-border E-com, Medical, Trade",
      traditionalPsf: "HK$35 – $65 / sq ft",
    },
    deskRange: "HK$3,200 – $6,000",
    suite2to4Range: "HK$9,500 – $19,500",
  },
  {
    id: "kwuntong",
    zh: {
      district: "觀塘 / 九龍灣",
      mtr: "觀塘站・牛頭角站・九龍灣站",
      bestFor: "科技初創、電商營運、高性價比擴張",
      traditionalPsf: "HK$22 – $36 / 呎",
    },
    en: {
      district: "Kwun Tong / Kowloon Bay",
      mtr: "Kwun Tong · Ngau Tau Kok · KLB",
      bestFor: "Tech Startups, Ops, Cost-effective HQ",
      traditionalPsf: "HK$22 – $36 / sq ft",
    },
    deskRange: "HK$2,200 – $4,200",
    suite2to4Range: "HK$6,800 – $13,500",
  },
  {
    id: "quarry-bay",
    zh: {
      district: "鰂魚涌 / 太古",
      mtr: "鰂魚涌站・太古站",
      bestFor: "媒體科技、跨國企業後勤部門",
      traditionalPsf: "HK$34 – $55 / 呎",
    },
    en: {
      district: "Quarry Bay / Taikoo",
      mtr: "Quarry Bay · Tai Koo",
      bestFor: "Media, Tech, Corporate Back-office",
      traditionalPsf: "HK$34 – $55 / sq ft",
    },
    deskRange: "HK$3,300 – $5,500",
    suite2to4Range: "HK$9,800 – $18,000",
  },
  {
    id: "nt",
    zh: {
      district: "沙田 / 荃灣",
      mtr: "沙田站・荃灣站・荃灣西站",
      bestFor: "區域辦公室、物流貿易、本地中小企",
      traditionalPsf: "HK$18 – $30 / 呎",
    },
    en: {
      district: "Sha Tin / Tsuen Wan",
      mtr: "Sha Tin · Tsuen Wan · TW West",
      bestFor: "Regional Offices, Logistics, SMEs",
      traditionalPsf: "HK$18 – $30 / sq ft",
    },
    deskRange: "HK$1,800 – $3,400",
    suite2to4Range: "HK$5,500 – $11,000",
  },
];

export default function MarketBenchmarks() {
  const { locale } = useLocale();
  const theme = usePublicTheme();
  const { openWhatsApp } = useWhatsApp();
  const isZh = locale === "zh";

  const copy = isZh
    ? {
        kicker: "香港商業地產市場數據",
        title: "香港各區商務中心及寫字樓租金行情參考",
        subtitle:
          "整合全港七大核心商業區服務式辦公室（全包水電、管理費及網絡）與傳統寫字樓呎價對比，助你快速掌握預算並鎖定心水地段。",
        colDistrict: "商業區 / 港鐵",
        colDesk: "商務中心 (每位/月)",
        colSuite: "2–4 人獨立房 (每月)",
        colTraditional: "傳統寫字樓參考呎租",
        colBestFor: "常見進駐行業",
        colAction: "實盤查詢",
        cta: "索取此區報價",
        note: "註：以上為香港商業區市場參考區間，實際月租會因應樓宇級數、窗景、租期長短及即時優惠而有所調整。",
      }
    : {
        kicker: "Hong Kong Market Benchmarks",
        title: "Hong Kong Serviced Office & Grade A/B Rent Guide",
        subtitle:
          "Compare all-inclusive serviced office rates (including utilities, management fees and WiFi) against traditional lease psf benchmarks across seven core Hong Kong business districts.",
        colDistrict: "District / MTR",
        colDesk: "Serviced Desk (/mo)",
        colSuite: "2–4 Pax Suite (/mo)",
        colTraditional: "Traditional Lease (psf)",
        colBestFor: "Typical Tenants",
        colAction: "Live Quotes",
        cta: "Get quotes",
        note: "Note: Ranges reflect typical Hong Kong market benchmarks. Exact monthly rates vary by building grade, window view, lease term and seasonal promotions.",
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
        <table className="w-full text-left border-collapse min-w-[720px]">
          <thead>
            <tr className="border-b border-border text-xs uppercase tracking-wider text-muted-foreground">
              <th className="py-3 pr-4 font-medium">{copy.colDistrict}</th>
              <th className="py-3 px-4 font-medium">{copy.colDesk}</th>
              <th className="py-3 px-4 font-medium">{copy.colSuite}</th>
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
                    {row.deskRange}
                  </td>
                  <td className={`py-4 px-4 tabular-nums ${theme.muted}`}>{row.suite2to4Range}</td>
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

      <p className={`text-xs ${theme.subtle} mt-4`}>{copy.note}</p>
    </div>
  );
}

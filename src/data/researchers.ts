// Schema kept identical to the ranking-site template.
// Semantic relabels (in i18n.ts):
//   h_index   → Overall Value Score (0-100; weighted composite, value-tilted)
//   citations → Performance (×10)
//   papers    → User Reviews (×10)
//   field     → Specs / standout feature
//   native_province_*  → Product category (group axis)
//   notable_work → Sub-scores (price/build/brand/battery/support) + pros/cons + target user
//
// Weighting scheme (value-for-money emphasis):
//   Price (lower = higher score) : 22%   ← highest weight
//   Performance                  : 18%
//   Battery / durability         : 15%
//   User reviews                 : 15%
//   Build quality                : 12%
//   After-sales service          : 10%
//   Brand reputation             :  8%
//
// Snapshot of consumer tech hardware market, April 2026.
// Prices are USD MSRP at launch (street prices vary). Scores reflect a mix of
// vendor specs, third-party reviews (DXOMARK / Notebookcheck / Wirecutter / RTINGS),
// and user-survey data. Treat as descriptive, not endorsement.

export interface Researcher {
  id: number;
  name_en: string;
  name_zh: string;
  affiliation_en: string;
  affiliation_zh: string;
  field_en: string;
  field_zh: string;
  h_index: number;     // Overall Value Score
  citations: number;   // Performance ×10
  papers: number;      // User Reviews ×10
  notable_work_en: string;
  notable_work_zh: string;
  country: string;
  native_province_en: string;
  native_province_zh: string;
  homepage?: string;
}

export interface ProvinceStats {
  province_en: string;
  province_zh: string;
  count: number;
  researchers: Researcher[];
  avg_h_index: number;
  total_citations: number;
}

export function getProvinceStats(data: Researcher[]): ProvinceStats[] {
  const map = new Map<string, Researcher[]>();
  for (const r of data) {
    const key = r.native_province_en;
    if (!map.has(key)) map.set(key, []);
    map.get(key)!.push(r);
  }
  const stats: ProvinceStats[] = [];
  for (const [province_en, rs] of map) {
    stats.push({
      province_en,
      province_zh: rs[0].native_province_zh,
      count: rs.length,
      researchers: rs.sort((a, b) => b.h_index - a.h_index),
      avg_h_index: Math.round(rs.reduce((s, r) => s + r.h_index, 0) / rs.length),
      total_citations: rs.reduce((s, r) => s + r.citations, 0),
    });
  }
  return stats.sort((a, b) => b.count - a.count || b.avg_h_index - a.avg_h_index);
}

type _R = {
  n: string; z: string;
  a: string; az: string;
  f: string; fz: string;
  h: number; c: number; p: number;
  w: string; wz: string;
  g: string;
  pn: string; pz: string;
  hp?: string;
};

const _data: _R[] = [
  // === FLAGSHIP PHONES ===
  {n:"iPhone 17 Pro Max",z:"iPhone 17 Pro Max",a:"Apple",az:"苹果",f:"A19 Pro · 6.9\" ProMotion · titanium · 5x periscope",fz:"A19 Pro · 6.9 寸 ProMotion · 钛合金 · 5 倍潜望",h:78,c:100,p:95,w:"$1199-1799 (Price 4)·Build 10·Brand 10·Battery 9·After 10. Pros: best CPU, top resale value, longest software support. Cons: most expensive flagship, heavy. For: pros who keep phones 4+ years.",wz:"$1199-1799 (定价 4) · 做工 10 · 品牌 10 · 续航 9 · 售后 10。优点：处理器最强，二手保值，软件支持最长；缺点：旗舰最贵，偏重。适合：保留 4 年以上的专业用户。",g:"🇺🇸",pn:"Flagship Phone",pz:"旗舰手机"},
  {n:"Samsung Galaxy S26 Ultra",z:"三星 Galaxy S26 Ultra",a:"Samsung",az:"三星",f:"Snapdragon 8 Elite Gen 4 · 6.9\" QHD+ · S Pen · 200MP",fz:"骁龙 8 Elite Gen 4 · 6.9 寸 QHD+ · S Pen · 2 亿像素",h:79,c:100,p:90,w:"$1299 (Price 4)·Build 10·Brand 9·Battery 9·After 9. Pros: best display, S Pen, 7 years of OS updates. Cons: bloatware out of box, expensive. For: power users who write/draw.",wz:"$1299 (定价 4) · 做工 10 · 品牌 9 · 续航 9 · 售后 9。优点：屏幕最强，S Pen，7 年系统更新；缺点：自带 bloatware，贵。适合：经常手写/绘画的高级用户。",g:"🇰🇷",pn:"Flagship Phone",pz:"旗舰手机"},
  {n:"Google Pixel 10 Pro",z:"Google Pixel 10 Pro",a:"Google",az:"谷歌",f:"Tensor G5 · Gemini-native · 6.7\" LTPO · best camera AI",fz:"Tensor G5 · 原生 Gemini · 6.7 寸 LTPO · 相机 AI 最强",h:82,c:90,p:95,w:"$999 (Price 5)·Build 9·Brand 8·Battery 8·After 8. Pros: best camera (computational), Gemini deep integration, clean Android, 7 years updates. Cons: Tensor lags Snapdragon raw perf, modem heat. For: photographers, AI-curious users.",wz:"$999 (定价 5) · 做工 9 · 品牌 8 · 续航 8 · 售后 8。优点：相机最强（计算摄影），原生 Gemini，原生 Android，7 年更新；缺点：Tensor 性能不及骁龙，基带发热。适合：摄影爱好者、AI 尝鲜者。",g:"🇺🇸",pn:"Flagship Phone",pz:"旗舰手机"},
  {n:"Xiaomi 16 Pro",z:"小米 16 Pro",a:"Xiaomi",az:"小米",f:"Snapdragon 8 Elite Gen 4 · Leica · 6500mAh · 100W",fz:"骁龙 8 Elite Gen 4 · 徕卡 · 6500mAh · 100W",h:88,c:95,p:90,w:"$899 (Price 6)·Build 9·Brand 7·Battery 10·After 7. Pros: huge battery, Leica camera tuning, 100W fast charge, much cheaper than iPhone/Galaxy. Cons: HyperOS ads (China ROM), spotty international support. For: value-seeking power users.",wz:"$899 (定价 6) · 做工 9 · 品牌 7 · 续航 10 · 售后 7。优点：超大电池，徕卡调色，100W 快充，比 iPhone/三星便宜很多；缺点：HyperOS 国行有广告，国际版支持参差。适合：追求性价比的重度用户。",g:"🇨🇳",pn:"Flagship Phone",pz:"旗舰手机",hp:"https://mi.com"},
  {n:"OnePlus 14 Pro",z:"一加 14 Pro",a:"OnePlus",az:"一加",f:"Snapdragon 8 Elite Gen 4 · Hasselblad · 5500mAh · 100W SuperVOOC",fz:"骁龙 8 Elite Gen 4 · 哈苏 · 5500mAh · 100W SuperVOOC",h:86,c:95,p:88,w:"$899 (Price 6)·Build 9·Brand 7·Battery 9·After 7. Pros: fastest charging, Hasselblad cameras, alert slider, OxygenOS clean. Cons: HQ pulled out of some markets, OxygenOS = ColorOS now. For: enthusiast power users.",wz:"$899 (定价 6) · 做工 9 · 品牌 7 · 续航 9 · 售后 7。优点：充电最快，哈苏相机，三段式静音键，OxygenOS 干净；缺点：部分市场撤出，OxygenOS 已等于 ColorOS。适合：发烧友。",g:"🇨🇳",pn:"Flagship Phone",pz:"旗舰手机"},
  {n:"Huawei Pura 80 Pro",z:"华为 Pura 80 Pro",a:"Huawei",az:"华为",f:"Kirin 9020 · XMAGE · 5170mAh · HarmonyOS NEXT",fz:"麒麟 9020 · XMAGE · 5170mAh · 鸿蒙 NEXT",h:74,c:80,p:85,w:"$1099 (Price 5)·Build 10·Brand 8·Battery 9·After 6 (no Google in West). Pros: stunning camera, premium build, satellite messaging. Cons: no Google services outside China, US sanctions limit chips. For: China users, photographers.",wz:"$1099 (定价 5) · 做工 10 · 品牌 8 · 续航 9 · 售后 6 (海外无 Google)。优点：相机惊艳，做工高级，卫星消息；缺点：海外无 Google 服务，美国制裁限制芯片。适合：国内用户、摄影爱好者。",g:"🇨🇳",pn:"Flagship Phone",pz:"旗舰手机"},
  {n:"Vivo X300 Pro",z:"vivo X300 Pro",a:"Vivo",az:"vivo",f:"MediaTek Dimensity 9500 · ZEISS · 200MP periscope · 6000mAh",fz:"天玑 9500 · 蔡司 · 2 亿像素潜望 · 6000mAh",h:84,c:90,p:88,w:"$899 (Price 6)·Build 9·Brand 7·Battery 10·After 7. Pros: best phone camera in China benchmarks, ZEISS optics, huge battery. Cons: bulky, OriginOS still polarising. For: serious mobile photographers.",wz:"$899 (定价 6) · 做工 9 · 品牌 7 · 续航 10 · 售后 7。优点：国内拍照排名第一，蔡司光学，超大电池；缺点：偏厚，OriginOS 评价两极。适合：认真的手机摄影者。",g:"🇨🇳",pn:"Flagship Phone",pz:"旗舰手机"},
  {n:"Honor Magic 7 Pro",z:"荣耀 Magic 7 Pro",a:"Honor",az:"荣耀",f:"Snapdragon 8 Elite · 5850mAh silicon-carbon · falcon camera",fz:"骁龙 8 Elite · 5850mAh 硅碳 · 鹰眼相机",h:81,c:90,p:85,w:"$899 (Price 6)·Build 9·Brand 6·Battery 10·After 7. Pros: silicon-carbon battery breakthrough, AI deepfake defender, slim. Cons: brand still rebuilding outside China. For: value-conscious flagship buyers.",wz:"$899 (定价 6) · 做工 9 · 品牌 6 · 续航 10 · 售后 7。优点：硅碳电池突破，AI 防深伪，机身轻薄；缺点：海外品牌仍在重建。适合：价格敏感的旗舰用户。",g:"🇨🇳",pn:"Flagship Phone",pz:"旗舰手机"},
  {n:"Oppo Find X8 Pro",z:"OPPO Find X8 Pro",a:"Oppo",az:"OPPO",f:"Dimensity 9500 · Hasselblad · dual periscope · 5910mAh",fz:"天玑 9500 · 哈苏 · 双潜望 · 5910mAh",h:82,c:90,p:88,w:"$1099 (Price 5)·Build 9·Brand 7·Battery 9·After 7. Pros: dual telephoto cameras, AI Studio features, Hasselblad partnership. Cons: ColorOS quirks, pricey vs sibling brands. For: dual-zoom photographers.",wz:"$1099 (定价 5) · 做工 9 · 品牌 7 · 续航 9 · 售后 7。优点：双长焦相机，AI Studio 功能，哈苏合作；缺点：ColorOS 怪癖，相比兄弟品牌略贵。适合：双焦段摄影者。",g:"🇨🇳",pn:"Flagship Phone",pz:"旗舰手机"},
  {n:"ASUS ROG Phone 9",z:"华硕 ROG Phone 9",a:"ASUS",az:"华硕",f:"Snapdragon 8 Elite · 6000mAh · 165Hz AMOLED · AirTrigger",fz:"骁龙 8 Elite · 6000mAh · 165Hz AMOLED · AirTrigger",h:78,c:95,p:80,w:"$1099 (Price 5)·Build 9·Brand 7·Battery 10·After 7. Pros: gaming-tuned cooling, shoulder triggers, accessory ecosystem. Cons: chunky, gamer aesthetics not for everyone. For: mobile gamers, emulator users.",wz:"$1099 (定价 5) · 做工 9 · 品牌 7 · 续航 10 · 售后 7。优点：游戏散热调校，肩键，配件生态丰富；缺点：偏厚，电竞外观非人人爱。适合：手游玩家、模拟器用户。",g:"🇹🇼",pn:"Flagship Phone",pz:"旗舰手机"},

  // === MID-RANGE PHONES ===
  {n:"iPhone 17",z:"iPhone 17",a:"Apple",az:"苹果",f:"A19 · 6.1\" 120Hz · 48MP · 5G",fz:"A19 · 6.1 寸 120Hz · 4800 万像素 · 5G",h:84,c:90,p:90,w:"$799 (Price 7)·Build 10·Brand 10·Battery 8·After 10. Pros: same chip as Pro, 6+ years of updates, best app ecosystem. Cons: 60Hz still on entry tier, $799 isn't 'mid' anymore. For: most iPhone buyers.",wz:"$799 (定价 7) · 做工 10 · 品牌 10 · 续航 8 · 售后 10。优点：与 Pro 同芯，6+ 年系统更新，App 生态最强；缺点：基础型 60Hz，$799 已不算'中端'。适合：大多数 iPhone 用户。",g:"🇺🇸",pn:"Mid-Range Phone",pz:"中端手机"},
  {n:"Google Pixel 10a",z:"Google Pixel 10a",a:"Google",az:"谷歌",f:"Tensor G5 · 6.1\" 120Hz · best mid-range camera",fz:"Tensor G5 · 6.1 寸 120Hz · 中端相机最强",h:88,c:80,p:90,w:"$499 (Price 9)·Build 8·Brand 8·Battery 8·After 8. Pros: Pixel camera at half the price, Gemini Nano, 7 years of updates. Cons: plastic back, slower charging, no telephoto. For: budget-conscious photo lovers.",wz:"$499 (定价 9) · 做工 8 · 品牌 8 · 续航 8 · 售后 8。优点：一半价格享 Pixel 相机，Gemini Nano，7 年系统更新；缺点：塑料背板，充电慢，无长焦。适合：预算有限的拍照爱好者。",g:"🇺🇸",pn:"Mid-Range Phone",pz:"中端手机"},
  {n:"Samsung Galaxy A56",z:"三星 Galaxy A56",a:"Samsung",az:"三星",f:"Exynos 1580 · 6.7\" Super AMOLED · 5000mAh · 6 yrs OS",fz:"Exynos 1580 · 6.7 寸 Super AMOLED · 5000mAh · 6 年系统",h:84,c:75,p:85,w:"$499 (Price 9)·Build 8·Brand 9·Battery 9·After 9. Pros: 6 years of OS updates, AMOLED display, OneUI features trickle down. Cons: Exynos performance OK not great. For: students, long-haul mid-range buyers.",wz:"$499 (定价 9) · 做工 8 · 品牌 9 · 续航 9 · 售后 9。优点：6 年系统更新，AMOLED 屏，OneUI 功能下放；缺点：Exynos 性能尚可不强。适合：学生、长持机的中端用户。",g:"🇰🇷",pn:"Mid-Range Phone",pz:"中端手机"},
  {n:"OnePlus Nord 5",z:"一加 Nord 5",a:"OnePlus",az:"一加",f:"Snapdragon 7+ Gen 4 · 6.77\" 144Hz AMOLED · 5200mAh",fz:"骁龙 7+ Gen 4 · 6.77 寸 144Hz AMOLED · 5200mAh",h:85,c:85,p:85,w:"$449 (Price 9)·Build 8·Brand 7·Battery 9·After 7. Pros: flagship-tier perf at mid-range price, 80W charging, 144Hz. Cons: cameras OK not great, OxygenOS bloat creeping in. For: gamers on a budget.",wz:"$449 (定价 9) · 做工 8 · 品牌 7 · 续航 9 · 售后 7。优点：中端价享旗舰性能，80W 快充，144Hz 屏；缺点：相机一般，OxygenOS 略臃肿。适合：预算有限的游戏玩家。",g:"🇨🇳",pn:"Mid-Range Phone",pz:"中端手机"},
  {n:"Nothing Phone (3)",z:"Nothing Phone (3)",a:"Nothing",az:"Nothing",f:"Snapdragon 8s Gen 4 · Glyph Interface · 5500mAh",fz:"骁龙 8s Gen 4 · Glyph 灯效界面 · 5500mAh",h:80,c:85,p:85,w:"$799 (Price 7)·Build 8·Brand 7·Battery 8·After 7. Pros: distinctive design, NothingOS clean, growing community. Cons: cameras still catching up, US warranty limited. For: design-conscious early adopters.",wz:"$799 (定价 7) · 做工 8 · 品牌 7 · 续航 8 · 售后 7。优点：设计独特，NothingOS 简洁，社区快速壮大；缺点：相机仍在追赶，美国保修有限。适合：在意设计的早期用户。",g:"🇬🇧",pn:"Mid-Range Phone",pz:"中端手机"},
  {n:"Redmi Note 14 Pro+",z:"红米 Note 14 Pro+",a:"Xiaomi",az:"小米",f:"MediaTek 7300 Ultra · 6.67\" 1.5K AMOLED · 6200mAh · 90W",fz:"天玑 7300 Ultra · 6.67 寸 1.5K AMOLED · 6200mAh · 90W",h:90,c:75,p:90,w:"$349 (Price 9)·Build 8·Brand 7·Battery 10·After 7. Pros: $349 with flagship-grade screen + battery, IP68. Cons: HyperOS ads, slower CPU than Snapdragon. For: students, value seekers.",wz:"$349 (定价 9) · 做工 8 · 品牌 7 · 续航 10 · 售后 7。优点：$349 享旗舰级屏幕与电池，IP68；缺点：HyperOS 有广告，CPU 不及骁龙。适合：学生、性价比党。",g:"🇨🇳",pn:"Mid-Range Phone",pz:"中端手机"},
  {n:"Honor 200 Pro",z:"荣耀 200 Pro",a:"Honor",az:"荣耀",f:"Snapdragon 8s Gen 3 · Studio Harcourt portraits · 5200mAh",fz:"骁龙 8s Gen 3 · Studio Harcourt 人像 · 5200mAh",h:83,c:80,p:85,w:"$549 (Price 8)·Build 8·Brand 7·Battery 9·After 7. Pros: portrait photography is best-in-class, French Harcourt studio collab. Cons: brand recognition still building globally. For: portrait photographers.",wz:"$549 (定价 8) · 做工 8 · 品牌 7 · 续航 9 · 售后 7。优点：人像摄影一绝，法国 Harcourt 工作室合作；缺点：海外品牌认知仍在建设。适合：人像摄影者。",g:"🇨🇳",pn:"Mid-Range Phone",pz:"中端手机"},

  // === BUDGET PHONES ===
  {n:"Redmi 14 Pro",z:"红米 14 Pro",a:"Xiaomi",az:"小米",f:"Dimensity 7300 · 6.67\" AMOLED · 5500mAh",fz:"天玑 7300 · 6.67 寸 AMOLED · 5500mAh",h:88,c:65,p:85,w:"$229 (Price 10)·Build 7·Brand 7·Battery 9·After 7. Pros: $229 with AMOLED 120Hz, 50MP camera, 90W charge. Cons: plastic, basic camera in low light. For: students, second phones.",wz:"$229 (定价 10) · 做工 7 · 品牌 7 · 续航 9 · 售后 7。优点：$229 享 120Hz AMOLED、5000 万像素、90W 充电；缺点：塑料外壳，弱光相机一般。适合：学生、备用机。",g:"🇨🇳",pn:"Budget Phone",pz:"千元机"},
  {n:"Realme 14 Pro+",z:"Realme 14 Pro+",a:"Realme",az:"Realme",f:"Snapdragon 7s Gen 3 · 6.83\" AMOLED · IP69 · 6000mAh",fz:"骁龙 7s Gen 3 · 6.83 寸 AMOLED · IP69 · 6000mAh",h:84,c:75,p:80,w:"$329 (Price 9)·Build 8·Brand 6·Battery 10·After 6. Pros: IP69 (rare at this price), 6000mAh, 120W charge. Cons: brand reputation moderate, regional availability. For: outdoor users on a budget.",wz:"$329 (定价 9) · 做工 8 · 品牌 6 · 续航 10 · 售后 6。优点：IP69 (此价位少见)，6000mAh，120W 充电；缺点：品牌评价中等，地区供货参差。适合：预算有限的户外用户。",g:"🇨🇳",pn:"Budget Phone",pz:"千元机"},
  {n:"Samsung Galaxy A26",z:"三星 Galaxy A26",a:"Samsung",az:"三星",f:"Exynos 1380 · 6.7\" AMOLED · 5000mAh · 6 yrs OS",fz:"Exynos 1380 · 6.7 寸 AMOLED · 5000mAh · 6 年系统",h:80,c:60,p:80,w:"$249 (Price 10)·Build 7·Brand 9·Battery 8·After 9. Pros: 6 years of OS updates at $249, Samsung warranty network. Cons: slow chip, 25W charging. For: long-haul budget buyers.",wz:"$249 (定价 10) · 做工 7 · 品牌 9 · 续航 8 · 售后 9。优点：$249 享 6 年系统更新，三星售后网络；缺点：芯片慢，25W 充电。适合：长持机的预算用户。",g:"🇰🇷",pn:"Budget Phone",pz:"千元机"},

  // === PREMIUM LAPTOPS ===
  {n:"MacBook Pro 16\" M4 Max",z:"MacBook Pro 16 寸 M4 Max",a:"Apple",az:"苹果",f:"M4 Max · 36-128GB unified · 22h battery · mini-LED",fz:"M4 Max · 36-128GB 统一内存 · 22 小时续航 · mini-LED",h:78,c:100,p:95,w:"$3499 (Price 2)·Build 10·Brand 10·Battery 10·After 10. Pros: best perf-per-watt, mini-LED, 22h real battery. Cons: $3499+ stings, no upgradability. For: video editors, ML researchers, CXOs.",wz:"$3499 (定价 2) · 做工 10 · 品牌 10 · 续航 10 · 售后 10。优点：能效比最佳，mini-LED 屏，22 小时实际续航；缺点：$3499+ 太贵，不可升级。适合：视频剪辑、ML 研究者、高管。",g:"🇺🇸",pn:"Premium Laptop",pz:"高端笔记本"},
  {n:"MacBook Pro 14\" M4 Pro",z:"MacBook Pro 14 寸 M4 Pro",a:"Apple",az:"苹果",f:"M4 Pro · 24-48GB · 17h battery · mini-LED",fz:"M4 Pro · 24-48GB · 17 小时续航 · mini-LED",h:84,c:95,p:95,w:"$1999 (Price 3)·Build 10·Brand 10·Battery 10·After 10. Pros: portable + powerful sweet spot, 14 cores, ProMotion. Cons: still expensive vs Windows alternatives. For: developers, designers, content creators.",wz:"$1999 (定价 3) · 做工 10 · 品牌 10 · 续航 10 · 售后 10。优点：便携与性能甜点，14 核，ProMotion；缺点：相比 Windows 仍贵。适合：开发者、设计师、内容创作者。",g:"🇺🇸",pn:"Premium Laptop",pz:"高端笔记本"},
  {n:"Dell XPS 16",z:"戴尔 XPS 16",a:"Dell",az:"戴尔",f:"Intel Core Ultra 9 · RTX 5070 · OLED 16.3\"",fz:"Intel Core Ultra 9 · RTX 5070 · OLED 16.3 寸",h:74,c:95,p:80,w:"$2799 (Price 2)·Build 9·Brand 8·Battery 6·After 8. Pros: stunning OLED, premium build, capable GPU. Cons: battery life dies fast on perf load, controversial keyboard. For: Windows pros who need both perf and beauty.",wz:"$2799 (定价 2) · 做工 9 · 品牌 8 · 续航 6 · 售后 8。优点：OLED 屏惊艳，做工高级，GPU 性能强；缺点：性能负载下电池掉得快，键盘评价两极。适合：兼顾性能与外观的 Windows 专业用户。",g:"🇺🇸",pn:"Premium Laptop",pz:"高端笔记本"},
  {n:"Razer Blade 18",z:"雷蛇 Blade 18",a:"Razer",az:"雷蛇",f:"Core Ultra 9 HX · RTX 5090 · 18\" QHD+ 240Hz",fz:"Core Ultra 9 HX · RTX 5090 · 18 寸 QHD+ 240Hz",h:69,c:100,p:75,w:"$4499 (Price 1)·Build 10·Brand 8·Battery 5·After 7. Pros: desktop-class GPU in a laptop, premium build. Cons: very expensive, heavy, fan noise. For: hardcore gamers, mobile content creators.",wz:"$4499 (定价 1) · 做工 10 · 品牌 8 · 续航 5 · 售后 7。优点：笔记本中的桌面级 GPU，做工高级；缺点：极贵，重，风扇噪音；适合：硬核玩家、移动内容创作者。",g:"🇺🇸",pn:"Premium Laptop",pz:"高端笔记本"},

  // === PRODUCTIVITY LAPTOPS ===
  {n:"MacBook Air 15\" M4",z:"MacBook Air 15 寸 M4",a:"Apple",az:"苹果",f:"M4 · 16-32GB · fanless · 18h battery · 15.3\"",fz:"M4 · 16-32GB · 无风扇 · 18 小时续航 · 15.3 寸",h:91,c:90,p:95,w:"$1299 (Price 5)·Build 10·Brand 10·Battery 10·After 10. Pros: fanless silent, big screen, day-long battery, sub-3 lb. Cons: 60Hz display, only 2 USB-C. For: students, writers, most office workers.",wz:"$1299 (定价 5) · 做工 10 · 品牌 10 · 续航 10 · 售后 10。优点：无风扇静音，大屏，全天续航，1.3 公斤；缺点：60Hz 屏，仅 2 个 USB-C；适合：学生、写作者、绝大多数办公人员。",g:"🇺🇸",pn:"Productivity Laptop",pz:"办公笔记本",hp:"https://apple.com/macbook-air"},
  {n:"MacBook Air 13\" M4",z:"MacBook Air 13 寸 M4",a:"Apple",az:"苹果",f:"M4 · 16-32GB · fanless · 18h battery · 13.6\"",fz:"M4 · 16-32GB · 无风扇 · 18 小时续航 · 13.6 寸",h:92,c:88,p:95,w:"$1099 (Price 6)·Build 10·Brand 10·Battery 10·After 10. Pros: best laptop value Apple makes, perfect portability. Cons: 60Hz, sub-13\" might be too small for some. For: students, travelers.",wz:"$1099 (定价 6) · 做工 10 · 品牌 10 · 续航 10 · 售后 10。优点：苹果性价比最高的本，便携完美；缺点：60Hz，小于 13 寸有人嫌小；适合：学生、差旅党。",g:"🇺🇸",pn:"Productivity Laptop",pz:"办公笔记本"},
  {n:"ThinkPad X1 Carbon Gen 13",z:"ThinkPad X1 Carbon Gen 13",a:"Lenovo",az:"联想",f:"Core Ultra 7 · 14\" OLED · 1.09 kg · MIL-STD",fz:"Core Ultra 7 · 14 寸 OLED · 1.09 公斤 · 军标",h:82,c:80,p:90,w:"$1599 (Price 4)·Build 10·Brand 9·Battery 8·After 9. Pros: best laptop keyboard, MIL-STD durability, IT-friendly. Cons: pricey, soldered RAM. For: business professionals, road warriors.",wz:"$1599 (定价 4) · 做工 10 · 品牌 9 · 续航 8 · 售后 9。优点：键盘最佳，军标耐用，IT 友好；缺点：偏贵，内存焊死；适合：商务人士、出差党。",g:"🇨🇳",pn:"Productivity Laptop",pz:"办公笔记本"},
  {n:"ThinkPad T14 Gen 6",z:"ThinkPad T14 Gen 6",a:"Lenovo",az:"联想",f:"Core Ultra 7 / Snapdragon X · 14\" · upgradable RAM",fz:"Core Ultra 7 / 骁龙 X · 14 寸 · 内存可升级",h:84,c:78,p:88,w:"$1299 (Price 5)·Build 9·Brand 9·Battery 8·After 9. Pros: upgradable RAM/SSD (rare), legendary keyboard, ports galore. Cons: not as thin as X1. For: pragmatic enterprise/dev users.",wz:"$1299 (定价 5) · 做工 9 · 品牌 9 · 续航 8 · 售后 9。优点：内存/SSD 可升级 (稀有)，传奇键盘，接口丰富；缺点：不及 X1 轻薄；适合：务实的企业/开发者用户。",g:"🇨🇳",pn:"Productivity Laptop",pz:"办公笔记本"},
  {n:"Dell XPS 13",z:"戴尔 XPS 13",a:"Dell",az:"戴尔",f:"Core Ultra 7 · 13.4\" · 1.18 kg",fz:"Core Ultra 7 · 13.4 寸 · 1.18 公斤",h:80,c:80,p:80,w:"$1199 (Price 5)·Build 9·Brand 8·Battery 8·After 8. Pros: stunning aluminium build, edge-to-edge display, lightweight. Cons: invisible-row touch keyboard polarising, port-starved. For: design-conscious office users.",wz:"$1199 (定价 5) · 做工 9 · 品牌 8 · 续航 8 · 售后 8。优点：铝合金做工惊艳，边到边屏幕，轻巧；缺点：触摸功能行评价两极，接口少；适合：在意外观的办公用户。",g:"🇺🇸",pn:"Productivity Laptop",pz:"办公笔记本"},
  {n:"Microsoft Surface Laptop 7",z:"微软 Surface Laptop 7",a:"Microsoft",az:"微软",f:"Snapdragon X Elite · 13.8/15\" · Copilot+ PC · 22h",fz:"骁龙 X Elite · 13.8/15 寸 · Copilot+ PC · 22 小时续航",h:80,c:80,p:85,w:"$999 (Price 6)·Build 9·Brand 8·Battery 10·After 8. Pros: Apple Silicon-rivaling battery on Windows, Copilot+ AI features, beautiful screen. Cons: ARM compat issues with some Windows apps. For: Windows productivity users.",wz:"$999 (定价 6) · 做工 9 · 品牌 8 · 续航 10 · 售后 8。优点：Windows 端可比 Apple Silicon 的续航，Copilot+ AI 功能，屏幕漂亮；缺点：ARM 与部分 Windows 应用兼容性问题；适合：Windows 办公用户。",g:"🇺🇸",pn:"Productivity Laptop",pz:"办公笔记本"},

  // === GAMING LAPTOPS ===
  {n:"ASUS ROG Strix G16",z:"华硕 ROG 魔霸 G16",a:"ASUS",az:"华硕",f:"Core i9 HX · RTX 5070 Ti · 16\" QHD 240Hz",fz:"Core i9 HX · RTX 5070 Ti · 16 寸 QHD 240Hz",h:84,c:95,p:85,w:"$1999 (Price 3)·Build 8·Brand 8·Battery 5·After 8. Pros: strong perf-to-price, full-RGB keyboard, ScreenPad option. Cons: noisy fans, weighs 2.5 kg. For: serious PC gamers.",wz:"$1999 (定价 3) · 做工 8 · 品牌 8 · 续航 5 · 售后 8。优点：性能价格比强，全 RGB 键盘，可选 ScreenPad；缺点：风扇响，2.5 公斤；适合：硬核 PC 玩家。",g:"🇹🇼",pn:"Gaming Laptop",pz:"游戏本"},
  {n:"Lenovo Legion Pro 7i",z:"联想拯救者 Legion Pro 7i",a:"Lenovo",az:"联想",f:"Core i9 HX · RTX 5080 · 16\" Mini-LED 240Hz",fz:"Core i9 HX · RTX 5080 · 16 寸 Mini-LED 240Hz",h:82,c:95,p:88,w:"$2499 (Price 3)·Build 9·Brand 8·Battery 5·After 9. Pros: best gaming laptop screen at price point, dual-fan cooling. Cons: heavy, expensive. For: pro gamers, streamers.",wz:"$2499 (定价 3) · 做工 9 · 品牌 8 · 续航 5 · 售后 9。优点：此价位游戏屏最佳，双风扇散热；缺点：重，贵；适合：职业玩家、主播。",g:"🇨🇳",pn:"Gaming Laptop",pz:"游戏本"},
  {n:"MSI Raider GE78",z:"微星 Raider GE78",a:"MSI",az:"微星",f:"Core i9 HX · RTX 5090 · 18\" QHD+ 240Hz",fz:"Core i9 HX · RTX 5090 · 18 寸 QHD+ 240Hz",h:75,c:100,p:78,w:"$3499 (Price 2)·Build 8·Brand 7·Battery 4·After 7. Pros: top-shelf perf, big bright screen, great cooling. Cons: very expensive, MSI support uneven, 3 kg. For: enthusiasts who want desktop replacement.",wz:"$3499 (定价 2) · 做工 8 · 品牌 7 · 续航 4 · 售后 7。优点：旗舰性能，大屏明亮，散热好；缺点：极贵，MSI 售后参差，3 公斤；适合：想替代桌面机的发烧友。",g:"🇹🇼",pn:"Gaming Laptop",pz:"游戏本"},

  // === BUDGET LAPTOPS ===
  {n:"Lenovo IdeaPad Slim 5",z:"联想小新 IdeaPad Slim 5",a:"Lenovo",az:"联想",f:"AMD Ryzen 7 8845HS · 16GB · 14\" OLED",fz:"AMD Ryzen 7 8845HS · 16GB · 14 寸 OLED",h:88,c:78,p:85,w:"$649 (Price 8)·Build 8·Brand 8·Battery 8·After 8. Pros: OLED at $649, AMD perf, decent battery. Cons: basic chassis, no Thunderbolt. For: students.",wz:"$649 (定价 8) · 做工 8 · 品牌 8 · 续航 8 · 售后 8。优点：$649 享 OLED，AMD 性能，续航尚可；缺点：机身基础，无 Thunderbolt；适合：学生。",g:"🇨🇳",pn:"Budget Laptop",pz:"入门笔记本"},
  {n:"Acer Aspire 5 (2026)",z:"宏碁 Aspire 5 (2026)",a:"Acer",az:"宏碁",f:"Core Ultra 5 · 16GB · 15.6\" IPS",fz:"Core Ultra 5 · 16GB · 15.6 寸 IPS",h:80,c:65,p:75,w:"$549 (Price 8)·Build 7·Brand 7·Battery 7·After 7. Pros: solid all-rounder under $600, full ports. Cons: plastic, dull screen, mediocre speakers. For: home office, students on tight budgets.",wz:"$549 (定价 8) · 做工 7 · 品牌 7 · 续航 7 · 售后 7。优点：$600 内全能机，接口全；缺点：塑料，屏幕一般，扬声器一般；适合：家庭办公、紧预算学生。",g:"🇹🇼",pn:"Budget Laptop",pz:"入门笔记本"},
  {n:"Framework Laptop 13",z:"Framework Laptop 13",a:"Framework",az:"Framework",f:"Core Ultra 7 / Ryzen AI 9 · modular · DIY",fz:"Core Ultra 7 / Ryzen AI 9 · 模块化 · 可 DIY",h:81,c:78,p:88,w:"$1099 base / $899 DIY (Price 6)·Build 8·Brand 7·Battery 7·After 9. Pros: every part user-replaceable, swap CPU mainboard, expansion cards. Cons: limited GPU, premium for the modularity. For: tinkerers, repair-conscious buyers.",wz:"$1099 整机 / $899 DIY (定价 6) · 做工 8 · 品牌 7 · 续航 7 · 售后 9。优点：每个部件可更换，可换 CPU 主板，扩展卡；缺点：GPU 有限，模块化有溢价；适合：折腾党、可修党。",g:"🇨🇦",pn:"Budget Laptop",pz:"入门笔记本",hp:"https://frame.work"},
  {n:"Honor MagicBook 14",z:"荣耀 MagicBook 14",a:"Honor",az:"荣耀",f:"Core Ultra 5 · 16GB · 14\" 2.5K · 1.4 kg",fz:"Core Ultra 5 · 16GB · 14 寸 2.5K · 1.4 公斤",h:84,c:72,p:78,w:"$649 (Price 8)·Build 8·Brand 7·Battery 8·After 7. Pros: 2.5K display at $649, magic-link with phone, 14 hr battery. Cons: limited outside China. For: China-market value buyers.",wz:"$649 (定价 8) · 做工 8 · 品牌 7 · 续航 8 · 售后 7。优点：$649 享 2.5K 屏，与手机魔法互联，14 小时续航；缺点：海外受限。适合：国内性价比用户。",g:"🇨🇳",pn:"Budget Laptop",pz:"入门笔记本"},
  {n:"Xiaomi RedmiBook Pro 16",z:"小米 RedmiBook Pro 16",a:"Xiaomi",az:"小米",f:"Core Ultra 7 · 32GB · 16\" 2.5K 165Hz",fz:"Core Ultra 7 · 32GB · 16 寸 2.5K 165Hz",h:86,c:80,p:80,w:"$799 (Price 7)·Build 8·Brand 7·Battery 7·After 7. Pros: 2.5K 165Hz at $799, 32GB RAM, premium build. Cons: limited international warranty. For: students/devs needing screen real estate cheaply.",wz:"$799 (定价 7) · 做工 8 · 品牌 7 · 续航 7 · 售后 7。优点：$799 享 2.5K 165Hz，32GB 内存，做工高级；缺点：海外保修有限。适合：要大屏的学生/开发者。",g:"🇨🇳",pn:"Budget Laptop",pz:"入门笔记本"},

  // === TABLETS ===
  {n:"iPad Pro 13\" M4",z:"iPad Pro 13 寸 M4",a:"Apple",az:"苹果",f:"M4 · tandem OLED · 5.1mm · Apple Pencil Pro",fz:"M4 · 双层 OLED · 5.1mm · Apple Pencil Pro",h:78,c:100,p:90,w:"$1299 (Price 5)·Build 10·Brand 10·Battery 9·After 10. Pros: tandem OLED is mind-blowing, M4 perf, thinnest Apple device. Cons: iPadOS still limits 'pro' work, $1299+ + accessories. For: digital artists, video editors on the go.",wz:"$1299 (定价 5) · 做工 10 · 品牌 10 · 续航 9 · 售后 10。优点：双层 OLED 惊艳，M4 性能，苹果最薄设备；缺点：iPadOS 仍限制专业工作流，$1299+ 配件还要加钱；适合：数字艺术家、移动视频剪辑者。",g:"🇺🇸",pn:"Tablet",pz:"平板"},
  {n:"iPad Air M3",z:"iPad Air M3",a:"Apple",az:"苹果",f:"M3 · 11/13\" · Pencil Pro · LiquidRetina",fz:"M3 · 11/13 寸 · Pencil Pro · LiquidRetina",h:88,c:88,p:92,w:"$599 (Price 8)·Build 9·Brand 10·Battery 9·After 10. Pros: M3 power at $599, Pencil Pro support, the new sweet-spot iPad. Cons: 60Hz, no ProMotion. For: students, casual creators.",wz:"$599 (定价 8) · 做工 9 · 品牌 10 · 续航 9 · 售后 10。优点：$599 享 M3 性能，支持 Pencil Pro，新一代甜点 iPad；缺点：60Hz，无 ProMotion。适合：学生、轻度创作者。",g:"🇺🇸",pn:"Tablet",pz:"平板"},
  {n:"iPad (11th gen)",z:"iPad (第 11 代)",a:"Apple",az:"苹果",f:"A18 · 10.9\" · base iPad · Pencil USB-C",fz:"A18 · 10.9 寸 · 基础款 iPad · Pencil USB-C",h:90,c:75,p:90,w:"$349 (Price 9)·Build 8·Brand 10·Battery 9·After 10. Pros: best tablet under $400, A18 chip, 5+ years of updates. Cons: 60Hz, basic display. For: most home tablet buyers.",wz:"$349 (定价 9) · 做工 8 · 品牌 10 · 续航 9 · 售后 10。优点：$400 内最佳平板，A18 芯片，5+ 年系统更新；缺点：60Hz，屏幕基础。适合：大多数家用平板用户。",g:"🇺🇸",pn:"Tablet",pz:"平板"},
  {n:"Samsung Galaxy Tab S10 Ultra",z:"三星 Galaxy Tab S10 Ultra",a:"Samsung",az:"三星",f:"Dimensity 9300+ · 14.6\" AMOLED · S Pen incl. · DeX",fz:"天玑 9300+ · 14.6 寸 AMOLED · 含 S Pen · DeX",h:75,c:90,p:80,w:"$1199 (Price 5)·Build 9·Brand 8·Battery 8·After 8. Pros: huge AMOLED, free S Pen, DeX desktop mode. Cons: Android tablet apps still uneven. For: Android-first power users, artists.",wz:"$1199 (定价 5) · 做工 9 · 品牌 8 · 续航 8 · 售后 8。优点：超大 AMOLED，附 S Pen，DeX 桌面模式；缺点：Android 平板应用仍参差。适合：Android 优先的高级用户、艺术家。",g:"🇰🇷",pn:"Tablet",pz:"平板"},
  {n:"Xiaomi Pad 7 Pro",z:"小米 Pad 7 Pro",a:"Xiaomi",az:"小米",f:"Snapdragon 8s Gen 3 · 11.2\" 144Hz · 8850mAh",fz:"骁龙 8s Gen 3 · 11.2 寸 144Hz · 8850mAh",h:88,c:85,p:85,w:"$449 (Price 9)·Build 8·Brand 7·Battery 9·After 7. Pros: 144Hz screen, big battery, accessory ecosystem at half iPad Pro price. Cons: HyperOS quirks, weak iPadOS-equivalent app polish. For: media consumers, casual creators.",wz:"$449 (定价 9) · 做工 8 · 品牌 7 · 续航 9 · 售后 7。优点：144Hz 屏，大电池，配件生态，价格仅 iPad Pro 一半；缺点：HyperOS 怪癖，应用打磨不及 iPadOS。适合：娱乐党、轻度创作者。",g:"🇨🇳",pn:"Tablet",pz:"平板"},

  // === AUDIO ===
  {n:"AirPods Pro 3",z:"AirPods Pro 3",a:"Apple",az:"苹果",f:"H3 chip · health sensors · adaptive audio · USB-C",fz:"H3 芯片 · 健康传感器 · 自适应音频 · USB-C",h:88,c:90,p:95,w:"$249 (Price 9)·Build 9·Brand 10·Battery 8·After 10. Pros: best ANC under $300, instant pairing in Apple ecosystem, hearing-aid mode. Cons: only shines with Apple devices. For: iPhone users, podcast listeners.",wz:"$249 (定价 9) · 做工 9 · 品牌 10 · 续航 8 · 售后 10。优点：$300 内最佳降噪，苹果生态秒配对，助听模式；缺点：苹果设备外发挥受限。适合：iPhone 用户、播客听众。",g:"🇺🇸",pn:"Audio",pz:"音频"},
  {n:"Sony WH-1000XM6",z:"索尼 WH-1000XM6",a:"Sony",az:"索尼",f:"Over-ear · best ANC · LDAC · 30h battery",fz:"头戴式 · 业界最强 ANC · LDAC · 30 小时续航",h:85,c:95,p:95,w:"$399 (Price 8)·Build 9·Brand 10·Battery 9·After 9. Pros: best ANC industry-wide, LDAC hi-res, foldable. Cons: pricey, comfort only OK on long sessions. For: travelers, audiophiles on the go.",wz:"$399 (定价 8) · 做工 9 · 品牌 10 · 续航 9 · 售后 9。优点：业界最强 ANC，LDAC 高清，可折叠；缺点：偏贵，长时间佩戴舒适度一般。适合：差旅党、移动发烧友。",g:"🇯🇵",pn:"Audio",pz:"音频"},
  {n:"Bose QC Ultra 2",z:"Bose QC Ultra 2",a:"Bose",az:"Bose",f:"Over-ear · Immersive Audio · best comfort",fz:"头戴式 · 沉浸式音频 · 佩戴最舒适",h:82,c:90,p:90,w:"$429 (Price 7)·Build 9·Brand 10·Battery 8·After 9. Pros: most comfortable, Immersive Audio spatial, lighter than Sony. Cons: not quite Sony ANC, app fiddly. For: long-haul travelers, office wearers.",wz:"$429 (定价 7) · 做工 9 · 品牌 10 · 续航 8 · 售后 9。优点：佩戴最舒适，沉浸式音频，比索尼轻；缺点：ANC 略逊索尼，App 体验一般。适合：长途差旅、办公佩戴者。",g:"🇺🇸",pn:"Audio",pz:"音频"},
  {n:"Sennheiser Momentum 5 Wireless",z:"森海塞尔 Momentum 5 无线",a:"Sennheiser",az:"森海塞尔",f:"Over-ear · audiophile-grade tuning · 60h",fz:"头戴式 · 发烧友级调音 · 60 小时续航",h:78,c:85,p:88,w:"$449 (Price 7)·Build 9·Brand 9·Battery 10·After 8. Pros: best sound for music listening, 60-hour battery, audiophile DAC. Cons: ANC not class-leading, app limited. For: music lovers prioritising sound over ANC.",wz:"$449 (定价 7) · 做工 9 · 品牌 9 · 续航 10 · 售后 8。优点：音乐听感最佳，60 小时续航，发烧级 DAC；缺点：ANC 非顶级，App 功能有限。适合：重音质的音乐爱好者。",g:"🇩🇪",pn:"Audio",pz:"音频"},
  {n:"Apple AirPods Max (USB-C)",z:"AirPods Max (USB-C)",a:"Apple",az:"苹果",f:"Over-ear · H1 · spatial audio · USB-C",fz:"头戴式 · H1 · 空间音频 · USB-C",h:65,c:88,p:80,w:"$549 (Price 5)·Build 10·Brand 10·Battery 7·After 10. Pros: stunning build, spatial audio with iPhone, lossless via USB-C. Cons: heavy, no auto power-off case, expensive vs Sony. For: deeply integrated Apple users.",wz:"$549 (定价 5) · 做工 10 · 品牌 10 · 续航 7 · 售后 10。优点：做工惊艳，与 iPhone 空间音频，USB-C 无损；缺点：重，收纳套不能自动断电，比 Sony 贵。适合：深度苹果用户。",g:"🇺🇸",pn:"Audio",pz:"音频"},

  // === WEARABLES ===
  {n:"Apple Watch Series 11",z:"Apple Watch Series 11",a:"Apple",az:"苹果",f:"S11 chip · always-on · health sensors · 24h battery",fz:"S11 芯片 · 常亮 · 健康传感器 · 24 小时续航",h:84,c:90,p:90,w:"$429 (Price 7)·Build 9·Brand 10·Battery 6·After 10. Pros: best smartwatch ecosystem, robust health features, fast charging. Cons: 1-day battery, requires iPhone. For: iPhone users.",wz:"$429 (定价 7) · 做工 9 · 品牌 10 · 续航 6 · 售后 10。优点：智能手表生态最强，健康功能完整，快充；缺点：1 天续航，需 iPhone 配套。适合：iPhone 用户。",g:"🇺🇸",pn:"Wearable",pz:"穿戴"},
  {n:"Apple Watch Ultra 3",z:"Apple Watch Ultra 3",a:"Apple",az:"苹果",f:"49mm titanium · 36h battery · diving · cellular",fz:"49mm 钛金属 · 36 小时续航 · 潜水 · 蜂窝",h:75,c:95,p:88,w:"$799 (Price 5)·Build 10·Brand 10·Battery 8·After 10. Pros: rugged titanium, longer battery than regular Watch, diving mode. Cons: large for small wrists, expensive. For: outdoor athletes, divers.",wz:"$799 (定价 5) · 做工 10 · 品牌 10 · 续航 8 · 售后 10。优点：钛金属耐用，续航比普通 Watch 长，潜水模式；缺点：小手腕嫌大，贵。适合：户外运动员、潜水者。",g:"🇺🇸",pn:"Wearable",pz:"穿戴"},
  {n:"Garmin Fenix 8",z:"Garmin Fenix 8",a:"Garmin",az:"Garmin",f:"Multi-sport · 16-day battery · solar · AMOLED",fz:"多运动 · 16 天续航 · 太阳能 · AMOLED",h:84,c:90,p:95,w:"$899 (Price 5)·Build 10·Brand 9·Battery 10·After 9. Pros: 16-day battery (28 with solar), sport tracking gold standard, no subscriptions. Cons: clunky UI, expensive. For: serious athletes, expedition users.",wz:"$899 (定价 5) · 做工 10 · 品牌 9 · 续航 10 · 售后 9。优点：16 天续航 (太阳能 28 天)，运动追踪黄金标准，无订阅；缺点：UI 不流畅，贵。适合：认真的运动员、探险用户。",g:"🇺🇸",pn:"Wearable",pz:"穿戴"},
  {n:"Samsung Galaxy Watch 7",z:"三星 Galaxy Watch 7",a:"Samsung",az:"三星",f:"Wear OS · BioActive sensor · 40h battery",fz:"Wear OS · BioActive 传感器 · 40 小时续航",h:78,c:80,p:80,w:"$299 (Price 9)·Build 8·Brand 9·Battery 8·After 8. Pros: best non-Apple Wear OS watch, sleep apnea detection, slim. Cons: Wear OS apps still patchy vs Apple. For: Android users.",wz:"$299 (定价 9) · 做工 8 · 品牌 9 · 续航 8 · 售后 8。优点：非苹果阵营最佳 Wear OS，睡眠呼吸暂停检测，轻薄；缺点：Wear OS 应用相比 Apple 仍参差。适合：Android 用户。",g:"🇰🇷",pn:"Wearable",pz:"穿戴"},
];

export const researchers: Researcher[] = _data.map((d, i) => ({
  id: i + 1,
  name_en: d.n, name_zh: d.z,
  affiliation_en: d.a, affiliation_zh: d.az,
  field_en: d.f, field_zh: d.fz,
  h_index: d.h, citations: d.c, papers: d.p,
  notable_work_en: d.w, notable_work_zh: d.wz,
  country: d.g,
  native_province_en: d.pn, native_province_zh: d.pz,
  homepage: d.hp,
}));

export type SortKey = "h_index" | "citations" | "papers";

export function sortResearchers(data: Researcher[], key: SortKey): Researcher[] {
  return [...data].sort((a, b) => (b[key] as number) - (a[key] as number));
}

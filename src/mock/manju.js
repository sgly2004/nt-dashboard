/**
 * 漫剧综合看板 · 演示数据层（Deterministic Mock）
 *
 * 数据口径全部来自 README 第二节的产业调研（公开信息 + 内部场景假设）：
 *  - 六城：湖州 / 北京 / 南通 / 杭州 / 西安 / 长沙
 *  - 承制侧：团队规模、月产能、在制集数、瓶颈
 *  - 分发侧：平台（红果/抖音/快手/视频号/咪咕/TikTok）、上线表现
 *
 * 同日同刻结果一致：所有抖动走 hash + mulberry32，不用 Math.random()。
 */

export const CITIES = [
  { name: '湖州', coord: [120.0, 30.87], role: '承制', teams: 3, monthly: 42, active: 68, heat: 92, tag: 'AI 漫剧创作之都' },
  { name: '北京', coord: [116.405, 39.905], role: '承制+分发', teams: 4, monthly: 58, active: 94, heat: 98, tag: '发行实力第一' },
  { name: '南通', coord: [120.894, 32.016], role: '承制+分发', teams: 2, monthly: 26, active: 41, heat: 74, tag: '总部 · AIGC 产业园' },
  { name: '杭州', coord: [120.153, 30.287], role: '承制', teams: 5, monthly: 71, active: 112, heat: 96, tag: '制作实力第一' },
  { name: '西安', coord: [108.948, 34.263], role: '承制', teams: 3, monthly: 37, active: 59, heat: 85, tag: '制作实力第二' },
  { name: '长沙', coord: [112.982, 28.194], role: '承制+分发', teams: 4, monthly: 49, active: 83, heat: 88, tag: '出海矩阵' }
];

/** 承制阶段字典（6 段） */
export const PRODUCTION_STAGES = [
  { key: 'script', label: '剧本', color: '#00f0ff' },
  { key: 'storyboard', label: '分镜', color: '#38bdf8' },
  { key: 'assets', label: '美术资产', color: '#a855f7' },
  { key: 'render', label: '渲染制作', color: '#ff2d95' },
  { key: 'review', label: '审核合规', color: '#fbbf24' },
  { key: 'delivery', label: '交付上线', color: '#22c55e' }
];

/** 分发阶段字典（4 段） */
export const DISTRIBUTION_STAGES = [
  { key: 'listing', label: '上架', color: '#00f0ff' },
  { key: 'traffic', label: '投放', color: '#a855f7' },
  { key: 'launch', label: '首发', color: '#ff2d95' },
  { key: 'longtail', label: '长尾运营', color: '#22c55e' }
];

/** 承制团队矩阵 */
export const PRODUCTION_TEAMS = [
  { city: '杭州', name: '灵矩动漫', genre: '玄幻', headcount: 62, monthly: 18, active: 26, progress: 68, status: '正常', compute: '自有集群' },
  { city: '杭州', name: '爱看互动', genre: '都市', headcount: 48, monthly: 14, active: 21, progress: 74, status: '正常', compute: '阿里云' },
  { city: '杭州', name: '云繁工作室', genre: '悬疑', headcount: 35, monthly: 11, active: 17, progress: 52, status: '预警', compute: '混合' },
  { city: '北京', name: '枫叶互动', genre: '科幻', headcount: 71, monthly: 21, active: 33, progress: 71, status: '正常', compute: '火山引擎' },
  { city: '北京', name: '听花岛', genre: '都市', headcount: 54, monthly: 16, active: 25, progress: 66, status: '正常', compute: '字节跳动' },
  { city: '北京', name: '中文在线', genre: '古风', headcount: 40, monthly: 12, active: 19, progress: 58, status: '正常', compute: '腾讯云' },
  { city: '北京', name: '掌阅科技', genre: '悬疑', headcount: 33, monthly: 9, active: 14, progress: 45, status: '正常', compute: '混合' },
  { city: '湖州', name: '漫格动漫', genre: '国风', headcount: 80, monthly: 20, active: 28, progress: 81, status: '正常', compute: '自有集群' },
  { city: '湖州', name: '爱优腾影业', genre: '古风', headcount: 58, monthly: 14, active: 22, progress: 63, status: '预警', compute: '自有集群' },
  { city: '湖州', name: '现在娱乐', genre: '都市', headcount: 46, monthly: 12, active: 18, progress: 77, status: '正常', compute: '腾讯云' },
  { city: '西安', name: '灵犀影业', genre: '仿真人', headcount: 52, monthly: 15, active: 24, progress: 70, status: '正常', compute: '火山引擎' },
  { city: '西安', name: '星火动漫', genre: '玄幻', headcount: 38, monthly: 11, active: 17, progress: 49, status: '预警', compute: '阿里云' },
  { city: '西安', name: '西影制作中心', genre: '年代', headcount: 29, monthly: 8, active: 13, progress: 61, status: '正常', compute: '混合' },
  { city: '长沙', name: '秦九网络', genre: '出海', headcount: 66, monthly: 19, active: 30, progress: 83, status: '正常', compute: '火山引擎' },
  { city: '长沙', name: '万兴剧厂', genre: '科幻', headcount: 44, monthly: 13, active: 20, progress: 72, status: '正常', compute: 'Vidu Q3' },
  { city: '长沙', name: '灵漫快创', genre: '都市', headcount: 31, monthly: 9, active: 15, progress: 64, status: '正常', compute: '混合' },
  { city: '长沙', name: '星火剧能', genre: '玄幻', headcount: 26, monthly: 8, active: 12, progress: 55, status: '正常', compute: '阿里云' },
  { city: '南通', name: '顺景文化', genre: '国风', headcount: 42, monthly: 12, active: 19, progress: 69, status: '正常', compute: '中国移动' },
  { city: '南通', name: '星辰数影', genre: '出海', headcount: 36, monthly: 10, active: 16, progress: 76, status: '正常', compute: '中国移动' },
  { city: '南通', name: '创造惊喜', genre: 'IP 改编', headcount: 24, monthly: 7, active: 11, progress: 57, status: '预警', compute: '混合' }
];

/** 在制剧目矩阵（承制进度） */
export const TITLES = [
  { name: '假西天封不了我真大圣', city: '湖州', team: '漫格动漫', genre: '国风', eps: 96, stage: 'render', progress: 82, eta: '12-18', platform: '红果', heat: 6340 },
  { name: '新九州牧云录', city: '湖州', team: '漫格动漫', genre: '国风', eps: 72, stage: 'delivery', progress: 94, eta: '12-08', platform: '腾讯视频', heat: 5810 },
  { name: '财神天降，送我上青云', city: '西安', team: '灵犀影业', genre: '仿真人', eps: 80, stage: 'delivery', progress: 97, eta: '12-06', platform: '抖音', heat: 7120 },
  { name: '气运三角洲', city: '长沙', team: '万兴剧厂', genre: '科幻', eps: 60, stage: 'delivery', progress: 99, eta: '12-05', platform: 'TikTok', heat: 8940 },
  { name: '从赖皮蛇开始吞噬进化', city: '深圳', team: '漫森文化', genre: '玄幻', eps: 88, stage: 'longtail', progress: 100, eta: '已上线', platform: '抖音', heat: 7860 },
  { name: '良渚遗孤', city: '湖州', team: '爱优腾影业', genre: '古风', eps: 54, stage: 'review', progress: 86, eta: '12-15', platform: '红果', heat: 4420 },
  { name: '烈火之路，穿越无人区', city: '郑州', team: '一源万相', genre: '写实', eps: 76, stage: 'traffic', progress: 91, eta: '12-10', platform: '抖音', heat: 5230 },
  { name: '装穷回家，亲戚悔青肠子', city: '西安', team: '星火动漫', genre: '都市', eps: 68, stage: 'assets', progress: 48, eta: '12-28', platform: '红果', heat: 3160 },
  { name: '死亡回执', city: '南通', team: '顺景文化', genre: '悬疑', eps: 52, stage: 'render', progress: 73, eta: '12-22', platform: 'YouTube', heat: 2640 },
  { name: '聚宝仙盆之杂灵根才是真BOSS', city: '北京', team: '掌阅科技', genre: '玄幻', eps: 120, stage: 'longtail', progress: 100, eta: '已上线', platform: '红果', height: 0, heat: 4160 },
  { name: '南岭诡事', city: '长沙', team: '秦九网络', genre: '悬疑', eps: 64, stage: 'storyboard', progress: 34, eta: '01-08', platform: '待定', heat: 0 },
  { name: '长安十二时辰·漫剧版', city: '西安', team: '西影制作中心', genre: '年代', eps: 58, stage: 'script', progress: 22, eta: '01-15', platform: '待定', heat: 0 },
  { name: '星海拾遗', city: '杭州', team: '云繁工作室', genre: '科幻', eps: 70, stage: 'assets', progress: 55, eta: '12-26', platform: '快手', heat: 3880 },
  { name: '青云观日记', city: '杭州', team: '爱看互动', genre: '古风', eps: 84, stage: 'review', progress: 88, eta: '12-13', platform: '红果', heat: 4720 }
];

/** 分发平台矩阵 */
export const PLATFORMS = [
  { name: '红果', city: '北京', eps: 186, heat: 24100, share: 31, color: '#ff2d95' },
  { name: '抖音', city: '北京', eps: 152, heat: 19800, share: 25, color: '#00f0ff' },
  { name: '快手', city: '杭州', eps: 96, heat: 11200, share: 14, color: '#fbbf24' },
  { name: '视频号', city: '杭州', eps: 78, heat: 9400, share: 11, color: '#22c55e' },
  { name: '腾讯视频', city: '北京', eps: 64, heat: 8300, share: 10, color: '#38bdf8' },
  { name: 'TikTok', city: '长沙', eps: 52, heat: 6700, share: 6, color: '#a855f7' },
  { name: 'YouTube', city: '南通', eps: 38, heat: 4600, share: 3, color: '#fb7185' }
];

/** 产能瓶颈（行业共性问题） */
export const BOTTLENECKS = [
  { label: '复合型人才缺口', value: 68, color: '#ff3b5c', desc: '熟悉 AI 分镜与角色一致性控制的人才不足' },
  { label: '爆款产出率', value: 42, color: '#fbbf24', desc: '破亿仅占上线量 0.47%，供给端内卷加剧' },
  { label: '算力成本压力', value: 57, color: '#a855f7', desc: '精品级单集算力成本显著高于常规内容' }
];

/** 政策支持（六城） */
export const POLICIES = [
  { city: '北京', name: '京广发〔2026〕70 号', detail: '首提支持「动画微短剧」，单项目最高 200 万' },
  { city: '杭州', name: '动漫产业激励', detail: '全国最早、迭代最积极的动态漫激励政策' },
  { city: '南通', name: '开发区 AIGC 数字文化', detail: '咪咕 + 移动提供发行通道与算力保障' },
  { city: '长沙', name: '四百工程·湘当有戏', detail: '五年打造 400 部精品微短剧' },
  { city: '西安', name: '制作实力第二', detail: '灵犀影业等头部制作方聚集' },
  { city: '湖州', name: '德清 AI 影视城', detail: '50 余家数字文化企业集聚' }
];

/** 通知流水（制作/发行动态播报） */
export const NOTICES = [
  { minute: 1, text: '湖州 · 漫格动漫《假西天封不了我真大圣》第 88 集渲染完成', tag: '承制', color: '#00f0ff' },
  { minute: 3, text: '西安 · 灵犀影业《财神天降》抖音付费侧进入首发窗口', tag: '分发', color: '#ff2d95' },
  { minute: 5, text: '杭州 · 灵矩动漫新增 2 条玄幻题材立项已过评审', tag: '承制', color: '#00f0ff' },
  { minute: 7, text: '长沙 · 秦九网络出海矩阵新增 Nyxora 单包上线', tag: '分发', color: '#ff2d95' },
  { minute: 9, text: '南通 · 顺景文化《死亡回执》YouTube 渠道已提交审核', tag: '承制', color: '#00f0ff' },
  { minute: 12, text: '北京 · 枫叶互动算力配额扩容完成，产能提升 18%', tag: '资源', color: '#fbbf24' },
  { minute: 14, text: '湖州 · 爱优腾影业转 AI 漫剧后首批 12 部交付合格', tag: '承制', color: '#00f0ff' },
  { minute: 17, text: '杭州 · 云繁工作室《星海拾遗》美术资产交付 40%', tag: '承制', color: '#00f0ff' },
  { minute: 19, text: '北京 · 红果平台本周新剧入库 7 部，其中 3 部来自杭州', tag: '分发', color: '#ff2d95' },
  { minute: 22, text: '长沙 · 万兴剧厂《气运三角洲》海外累计播放破 2 亿', tag: '分发', color: '#ff2d95' },
  { minute: 25, text: '西安 · 星火动漫因渲染排期紧张，项目进度预警已触发', tag: '预警', color: '#ff3b5c' },
  { minute: 28, text: '南通 · 星辰数影新增全球发行渠道接入意向', tag: '分发', color: '#ff2d95' },
  { minute: 31, text: '湖州 · 现在娱乐单月精品 AI 短剧产出稳定在 20 部以上', tag: '承制', color: '#00f0ff' },
  { minute: 34, text: '北京 · 掌阅科技《聚宝仙盆》长尾期热度维持高位', tag: '分发', color: '#ff2d95' },
  { minute: 37, text: '杭州 · 快手渠道本周新增 6 部漫剧入库', tag: '分发', color: '#ff2d95' },
  { minute: 40, text: '长沙 · 灵漫快创 3 人团队 5 天完成一部成片', tag: '承制', color: '#00f0ff' },
  { minute: 43, text: '西安 · 西影制作中心《长安十二时辰》立项评审通过', tag: '承制', color: '#00f0ff' },
  { minute: 46, text: '南通 · 开发区 AIGC 产业园新落地项目完成工商注册', tag: '资源', color: '#fbbf24' }
];

/** 全局汇总基线 */
export const TOTALS = {
  activeTitles: 86,
  monthlyCapacity: 283,
  onlineEpisodes: 1246,
  totalHeat: 89200,
  teams: 21,
  headcount: 964,
  avgCycle: 7.4,
  hitRate: 4.8
};

/* ---------- 确定性抖动：同一时刻永远同值 ---------- */
export function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 1677103253);
  }
  return h >>> 0;
}

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** 区间抖动，seed 由 key 决定 */
export function jitter(key, min, max) {
  const r = mulberry32(hashString(key))();
  return min + r * (max - min);
}

/** 分钟级节拍：同一分钟内结果一致 */
export function minuteSeed(prefix, extra = '') {
  const now = new Date();
  return prefix + '|' + now.getFullYear() + '-' + (now.getMonth() + 1) + '-' +
    now.getDate() + '|' + now.getHours() + ':' + now.getMinutes() + '|' + extra;
}

export default {
  CITIES,
  PRODUCTION_STAGES,
  DISTRIBUTION_STAGES,
  PRODUCTION_TEAMS,
  TITLES,
  PLATFORMS,
  BOTTLENECKS,
  POLICIES,
  NOTICES,
  TOTALS
};

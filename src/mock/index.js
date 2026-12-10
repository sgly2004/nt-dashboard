/**
 * 纯静态配置：业务数值由 useDashboardData 按“当前时间”动态计算。
 * 看板总调用量全量累计（24h 表和）= 2051 万
 */
export const hourlyInvocationsWan = [
  74, 40, 19, 20, 10, 5, 18, 24, 65, 95, 136, 182, 80, 134, 140, 176, 160, 151, 128, 95, 84, 66, 71, 78
];

/** Excel 中 10 个城市对应比例（列 F 精确值） */
export const cityList = [
  { name: '深圳市', shortName: '深圳', ratio: 0.129071863733855 },
  { name: '北京市', shortName: '北京', ratio: 0.114018083566993 },
  { name: '上海市', shortName: '上海', ratio: 0.102617482357199 },
  { name: '广州市', shortName: '广州', ratio: 0.0887681552945073 },
  { name: '杭州市', shortName: '杭州', ratio: 0.0662635545406745 },
  { name: '成都市', shortName: '成都', ratio: 0.0550122567438219 },
  { name: '武汉市', shortName: '武汉', ratio: 0.0437668225212821 },
  { name: '南京市', shortName: '南京', ratio: 0.0325178944591258 },
  { name: '重庆市', shortName: '重庆', ratio: 0.0302561852328848 },
  { name: '西安市', shortName: '西安', ratio: 0.0257552691329468 }
];

export const modelRankingConfig = [
  { name: 'Seedance 2.0', provider: '字节跳动', ratio: 0.402 },
  { name: 'SD2', provider: '岁衍自研', ratio: 0.246 },
  { name: 'Seedream 3.0', provider: '字节跳动', ratio: 0.171 },
  { name: 'Claude-3.5', provider: 'Anthropic', ratio: 0.085 },
  { name: 'Flux-1.1', provider: '岁衍代理', ratio: 0.051 }
];

/** 位置列保持原样：北/杭/深/上 */
export const resourceConfig = [
  { provider: '字节跳动', location: '北京', ratio: 0.573 },
  { provider: '腾讯云', location: '深圳', ratio: 0.246 },
  { provider: '阿里云', location: '杭州', ratio: 0.126 },
  { provider: '万界方舟', location: '上海', ratio: 0.048 }
];

/** 35 条，minute 在当小时内 1–56，间隔约 1–2 分，文本不含随看板跳动的量纲 */
export const notificationList = [
  { minute: 1, text: '系统健康巡检完成，各微服务状态正常' },
  { minute: 3, text: '华东区域负载均衡器完成自动重平衡' },
  { minute: 4, text: '主站 TLS 证书续期已生效，全链路通过校验' },
  { minute: 6, text: '华北接入集群扩容节点已切流上线' },
  { minute: 7, text: '深圳接入点 DNS 解析策略同步完成' },
  { minute: 9, text: '全局安全组策略已推送至全部可用区' },
  { minute: 11, text: '南通结算中心数据库主从同步延迟恢复正常' },
  { minute: 12, text: '西南节点路由表优化已全量下发' },
  { minute: 14, text: 'API 网关灰度发布完成，全量无异常' },
  { minute: 15, text: '华东 CDN 节点缓存策略版本已统一' },
  { minute: 17, text: '武汉区域运营商链路主备自动切换成功' },
  { minute: 18, text: '容器镜像仓库镜像签名验证规则已升级' },
  { minute: 20, text: '西北节点机房间专线冗余探测全部通过' },
  { minute: 22, text: '日志归档服务完成本小时数据压缩' },
  { minute: 23, text: '对象存储多副本健康检查无告警' },
  { minute: 25, text: '成都接入节点服务注册心跳已恢复' },
  { minute: 26, text: '调度服务完成本轮灰度与回滚策略演练' },
  { minute: 28, text: '重庆节点公网出口 BGP 配置收敛完成' },
  { minute: 29, text: '全局告警阈值策略版本已热更新' },
  { minute: 31, text: '广州边缘节点带宽弹性窗口已调整' },
  { minute: 33, text: '厦门接入点新实例初始化完成' },
  { minute: 34, text: '沈阳数据中心机房温湿度处于安全区间' },
  { minute: 36, text: '郑州节点本季度容量规划报告已同步至控制台' },
  { minute: 37, text: '合肥接入点新链路联调通过，可承载生产流量' },
  { minute: 39, text: '天津区域多线路由探测策略已回执成功' },
  { minute: 41, text: '西安节点服务注册与发现一致性校验通过' },
  { minute: 42, text: '上海节点内网段 ACL 回滚点已备妥' },
  { minute: 44, text: '长沙备用机房冷备电力切换测试完成' },
  { minute: 46, text: '青岛缓存集群热点键迁移窗口已结束' },
  { minute: 47, text: '大连接入点 HTTPS 重定向规则已全量' },
  { minute: 49, text: '哈尔滨节点时区与 NTP 对时偏差 < 1ms' },
  { minute: 51, text: '福州边缘节点 DDoS 清洗策略已同步' },
  { minute: 52, text: '南昌节点本小时例行加固扫描未见高危项' },
  { minute: 54, text: '兰州骨干链路光模块自检全部绿灯' },
  { minute: 56, text: '海口接入点新防火墙策略审计通过' }
];

export const dashboardMockData = {
  // 非公式项：较昨日可保留为静态
  topMetrics: {
    totalInvocations: { value: 0, trend: 18.35 },
    totalTokens: { value: 0, unit: '亿', trend: 21.27 },
    activeCustomers: { value: 0, trend: 11.08 },
    successRate: { value: 99.72, trend: 0.18 },
    avgResponseTime: { value: 562, trend: -8.52 },
    concurrentRequests: { value: 0, trend: 15.72 }
  },

  // 左3 饼图：比例静态，总次数由 composable 注入
  statusDistribution: {
    total: 0,
    details: [
      { name: '成功', value: 99.72, color: '#00C95A' },
      { name: '超时', value: 0.18, color: '#FF8C42' },
      { name: '限流', value: 0.07, color: '#B072FF' },
      { name: '其他', value: 0.03, color: '#4DAAFF' }
    ]
  },

  // 中间地图：流入/流出线城市（短名，与 cityCoordinates 键一致）
  mapData: {
    center: { name: '南通', coordinates: [120.894291, 32.016212] },
    inflowLines: [
      '深圳', '北京', '上海', '广州', '杭州',
      '成都', '武汉', '南京', '重庆', '西安',
      '天津', '沈阳', '郑州', '合肥', '厦门'
    ],
    outflowLines: ['北京', '杭州', '深圳', '上海']
  },

  // 已去掉 queueBacklog
  systemMonitoring: {
    apiGateway: { qps: 1245 },
    scheduling: { health: 98.7 },
    settlement: { health: 99.9 },
    cacheHit: { rate: 86.3 },
    dbResponse: { ms: 12.4 }
  },

  // 资源负载：与新资源方一致（表盘仅展示前 3 条可在组件中 slice）
  resourceLoad: [
    { name: '字节跳动', load: 68, status: '健康' },
    { name: '阿里云', load: 76, status: '健康' },
    { name: '腾讯云', load: 58, status: '健康' },
    { name: '万界方舟', load: 45, status: '健康' }
  ]
};

export default dashboardMockData;

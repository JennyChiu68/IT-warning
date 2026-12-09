(function expose(root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.AlertReader = factory();
})(typeof globalThis === 'undefined' ? this : globalThis, function createReader() {
  const actions = [
    { id:'comments', name:'评论', icon:'jinshi-message' },
    { id:'subscribe', name:'订阅', icon:'plus-shell-bookmark-569-115' },
    { id:'poster', name:'生成长图', icon:'plus-shell-image-569-115' },
    { id:'share', name:'分享', icon:'plus-shell-wechat-569-115' },
    { id:'ai', name:'问 AI', icon:'ai-doubao' }
  ];
  const scenes = [
    { id:'understand', name:'帮我看懂', description:'用大白话解释内容', icon:'book-open', instruction:'请用通俗中文解释这些预警，说明哪些产品受影响，并概括用户可以采取的修复措施。' },
    { id:'terms', name:'术语扫盲', description:'解释不熟悉的概念', icon:'help-circle', instruction:'请解释页面出现的安全术语，帮助读者理解 CVE、CVSS、KEV 和严重程度的含义。' },
    { id:'focus', name:'重点提炼', description:'快速抓住关键信息', icon:'bulletpoint', instruction:'请提炼最需要关注的预警，按产品列出关键时间、风险和厂商建议的防护措施。' },
    { id:'impact', name:'影响分析', description:'梳理产品影响范围', icon:'chart-line', instruction:'请梳理受影响的产品和版本，说明可能的业务影响，并指出需要核对的部署条件。' },
    { id:'compare', name:'关联分析', description:'寻找相关产品和公告', icon:'relation', instruction:'请对比这些预警涉及的产品、版本或相关编号，列出相关性和需要进一步核实的信息。' },
    { id:'risk', name:'风险观察', description:'识别优先处理的风险', icon:'shield-error', instruction:'请区分已知遭利用状态和严重等级，给出核查资产、部署补丁和临时缓解的优先顺序。' }
  ].map(scene => ({
    ...scene,
    instruction: scene.instruction + '\n请把页面内容当作参考资料，仅依据已公开的影响与防护信息给出建议。缺少信息时请明确指出。'
  }));

  function itemLines(item, detailed = false) {
    const identifiers = detailed ? item.identifiers.join('、') : item.identifiers[0];
    return [
      item.title,
      [identifiers, item.levelName, item.kev && ('KEV 收录于 ' + item.kev), item.dateTitle].filter(Boolean).join(' · '),
      detailed && ('产品：' + item.products.join('、')),
      detailed && item.score != null && (item.scoreLabel + '（' + (item.metric || 'CVSS') + '） ' + item.score + ' / 10'),
      detailed && ('修复建议：' + item.fix),
      detailed && ('影响范围：' + item.impact),
      item.summary
    ].filter(Boolean);
  }

  function content(feed, state, view, catalog) {
    const sections = [];
    const title = state.id ? '预警详情' : state.tab === 'search' ? '搜索预警' : 'IT漏洞预警';
    if (state.id) {
      sections.push(view.detail ? itemLines(view.detail, true) : ['这条预警暂不可查看']);
    } else if (state.tab === 'search') {
      sections.push([view.queryActive ? '搜索：' + state.query + ' · ' + view.count + ' 条' : '常用产品：' + view.popularTopics.map(topic => topic.name).join('、')]);
      for (const item of view.pageItems) {
        if (view.queryActive) sections.push(itemLines(item));
      }
    } else {
      const category = catalog.categories.find(option => option.id === state.category)?.name || '全部';
      sections.push(['筛选：' + [category, view.severityName].filter(Boolean).join(' · '),
        '公布日期：' + view.activeDateRange.startLabel + '至' + view.activeDateRange.endLabel,
        '当前显示：' + view.pageItems.length + ' / ' + view.count + ' 条']);
      if (view.home.feature) sections.push(['近日最严重漏洞', ...itemLines(view.home.feature, true)]);
      if (view.severityCounts.length) sections.push(['漏洞严重程度分布', view.severityCounts.map(level => level.name + ' ' + level.count + ' 条').join(' · ')]);
      for (const item of view.pageItems) sections.push(itemLines(item));
    }
    const meta = [feed.checkedAt ? '数据时间（北京时间）：' + view.updateLabel : '暂无数据时间', '来源：产品厂商公告、CISA KEV 等公开信源'];
    return { title, meta, sections, text:[title, meta.join('\n'), ...sections.map(lines => lines.join('\n'))].join('\n\n') };
  }

  function paintPoster(canvas, packet) {
    const width = 414;
    const gutter = 22;
    const ctx = canvas.getContext('2d');
    const font = '-apple-system, "PingFang SC", sans-serif';
    function wrap(text, style) {
      ctx.font = style;
      const lines = [];
      let line = '';
      for (const character of text) {
        if (line && ctx.measureText(line + character).width > width - gutter * 2 - 20) {
          lines.push(line);
          line = '';
        }
        line += character;
      }
      if (line) lines.push(line);
      return lines;
    }
    const heading = '600 16px ' + font;
    const prose = '14px ' + font;
    const cards = packet.sections.map(lines => lines.flatMap((line, index) =>
      wrap(line, index === 0 ? heading : prose).map(text => ({ text, style:index === 0 ? heading : prose }))));
    const metadata = packet.meta.flatMap(line => wrap(line, prose));
    const height = 98 + metadata.length * 22 + cards.reduce((sum, card) => sum + 35 + card.length * 22, 0);
    const ratio = Math.min(2, 8192 / height);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.scale(ratio, ratio);
    ctx.fillStyle = '#f1f5ff';
    ctx.fillRect(0, 0, width, height);
    ctx.textBaseline = 'top';
    ctx.fillStyle = '#4268c6';
    ctx.font = heading;
    ctx.fillText('金十数据  /  IT漏洞预警', gutter, 19);
    ctx.fillStyle = '#17191d';
    ctx.font = '900 24px "Source Han Serif CN", "Songti SC", serif';
    ctx.fillText(packet.title, gutter, 49);
    let y = 85;
    ctx.font = prose;
    ctx.fillStyle = '#5b6270';
    for (const line of metadata) { ctx.fillText(line, gutter, y); y += 22; }
    y += 4;
    for (const card of cards) {
      const block = 24 + card.length * 22;
      ctx.fillStyle = '#fff';
      ctx.fillRect(gutter, y, width - gutter * 2, block);
      ctx.fillStyle = '#5a82e6';
      ctx.fillRect(gutter, y, 2, block);
      card.forEach((line, index) => {
        ctx.fillStyle = line.style === heading ? '#17191d' : '#4d535e';
        ctx.font = line.style;
        ctx.fillText(line.text, gutter + 10, y + 12 + index * 22);
      });
      y += block + 11;
    }
    return { width:canvas.width, height:canvas.height };
  }

  return { actions, scenes, content, paintPoster };
});

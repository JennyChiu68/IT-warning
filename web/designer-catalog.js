(function expose(root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.AlertCatalog = factory();
})(typeof globalThis === 'undefined' ? this : globalThis, function createCatalog() {
  const topics = [
    'PHP', 'Nginx', 'Node.js', 'Java', 'Windows', 'macOS', 'iOS', 'Android', 'VMware', 'MONAI Label'
  ];
  const categories = [
    { id: 'all', name: '全部' }, { id: 'server', name: '服务器' },
    { id: 'runtime', name: '开发栈' }, { id: 'system', name: '操作系统' },
    { id: 'mobile', name: '移动端' }, { id: 'incident', name: '安全事件' }
  ];
  const tabs = [
    { id: 'home', name: '首页', icon: 'pulse' }, { id: 'search', name: '搜索', icon: 'search' },
    { id: 'subscribe', name: '订阅', icon: 'bookmark' }, { id: 'comments', name: '评论', icon: 'comment' }
  ];
  const levels = [
    { id: 'critical', name: '严重', range: '9.0–10.0' }, { id: 'high', name: '高危', range: '7.0–8.9' },
    { id: 'medium', name: '中危', range: '4.0–6.9' }, { id: 'low', name: '低危', range: '0.1–3.9' },
    { id: 'none', name: '无' }, { id: 'unrated', name: '未定级' }
  ];
  const severityRanks = Object.fromEntries(levels.map((level, rank) => [level.id, rank]));
  const severityGuide = levels.filter(level => level.range);
  const alwaysShownLevels = new Set(['medium','low']);
  const cveId = /^CVE-\d{4}-\d{4,}$/;
  const timelinePageSize = 3;
  const searchBatchSize = 12;
  const productIcons = new Map([
    ['monailabel','monai'], ['monai','monai'], ['mailassure','mailassure'], ['spamexperts','mailassure'],
    ['vmware','vmware'], ['vmwarevcenter','vmware'], ['optimizely','optimizely'],
    ['php','php'], ['nginx','nginx'], ['nodejs','node'], ['java','java'],
    ['windows','windows'], ['macos','macos'], ['ios','ios'], ['ipados','ios'],
    ['android','android'], ['apple','apple']
  ]);
  const categoryIcons = new Set(['server','runtime','system','mobile','incident']);
  const brandIcons = new Set(['android','node','php','java','monai']);
  const brandLogos = new Map([
    ['microsoftvisio','visio'], ['azureappserviceforlinux','azure'], ['asusgputweakiii','asus'],
    ['chrome','chrome'], ['firefox','firefox'], ['gitlab','gitlab'], ['nginx','nginx'], ['drupal','drupal'],
    ['windows','windows'], ['aspnet','dotnet'], ['ios','apple'], ['macos','apple'], ['apple','apple'],
    ['apacheroller','apache'], ['apacheaxis','apache']
  ]);

  function priority(item) {
    return item.level === 'critical' || Boolean(item.kev) ||
      (item.category === 'incident' && item.level === 'high');
  }

  function findItem(items, id) {
    return items.find(item => item.id === id) || items.find(item => (item.aliases || []).includes(id));
  }

  function productIcon(products, category) {
    const matches = products.map(product => productIcons.get(normalize(product))).filter(Boolean);
    const combinedApple = matches.includes('macos') && matches.includes('ios');
    const key = combinedApple ? 'apple' : matches[0] || (categoryIcons.has(category) ? category : 'security');
    return (brandIcons.has(key) ? 'brand-' : 'product-') + key;
  }

  function severityOf(item) {
    const score = item.score;
    if (Number.isFinite(score) && score >= 0 && score <= 10) {
      if (score >= 9) return 'critical';
      if (score >= 7) return 'high';
      if (score >= 4) return 'medium';
      return score > 0 ? 'low' : 'none';
    }
    return levels[severityRanks[item.level]]?.id || 'unrated';
  }

  function formatItems(items) {
    const bundledIds = new Set(items.flatMap(item => item.aliases || []));
    return items.filter(item => item.kev || !bundledIds.has(item.id)).map(item => {
      const severity = severityOf(item);
      const precise = chinaTime(item.publishedAt);
      const publicationDate = precise ? precise.slice(0, 10) : item.date;
      const dateLabel = precise ? precise.slice(0, 16).replace('T', ' ') : publicationDate;
      const icon = productIcon(item.products, item.category);
      const logo = item.products.map(product => brandLogos.get(normalize(product))).find(Boolean);
      const identifiers = [item.id, ...(item.aliases || [])].filter(id => cveId.test(id));
      return {
        ...item, severity,
        identifiers, scoreLabel: identifiers.length > 1 ? '公告评分' : 'CVSS 评分',
        productIcon:icon,
        brandLogo:logo ? 'brand-' + logo : icon.startsWith('brand-') ? icon : '',
        levelName: levels[severityRanks[severity]].name,
        dateKey: precise || publicationDate,
        dateLabel,
        timeLabel:precise.slice(11,16),
        dateTitle: '公布于 ' + dateLabel + (precise ? '（北京时间）' : '')
      };
    }).sort((a, b) => b.dateKey.localeCompare(a.dateKey) ||
      Number(priority(b)) - Number(priority(a)) || (b.score ?? 0) - (a.score ?? 0) ||
      a.title.localeCompare(b.title) || a.id.localeCompare(b.id));
  }

  function chinaTime(value) {
    if (!value) return '';
    const time = new Date(value);
    if (!Number.isFinite(time.getTime())) return '';
    return new Date(time.getTime() + 8 * 3600000).toISOString();
  }

  function severityOverview(items) {
    const counts = levels.map(() => 0);
    for (const item of items) counts[severityRanks[item.severity]]++;
    return levels.map((level, rank) => ({ ...level, count:counts[rank] }))
      .filter(level => level.count || (level.id !== 'none' && level.id !== 'unrated'));
  }

  function dateRangeFor(range, end) {
    const start = new Date(end + 'T00:00:00Z');
    start.setUTCDate(start.getUTCDate() - 29);
    const dates = range || { start:start.toISOString().slice(0,10), end };
    const label = date => Number(date.slice(0,4)) + '年' + Number(date.slice(5,7)) + '月' + Number(date.slice(8,10)) + '日';
    return { start:dates.start, end:dates.end, startLabel:label(dates.start), endLabel:label(dates.end) };
  }

  function changeDateRange(range, edge, value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
    const { start, end } = range;
    if (edge === 'start') return { start:value, end: value > end ? value : end };
    return { start:value < start ? value : start, end:value };
  }

  function datePicker(value, selection) {
    const [year, month, day] = value.split('-').map(Number);
    const firstYear = Math.min(1900, year);
    const lastYear = Math.max(2100, year);
    const [yearIndex, monthIndex, dayIndex] = selection || [year - firstYear, month - 1, day - 1];
    const selectedYear = firstYear + yearIndex;
    const selectedMonth = monthIndex + 1;
    const monthEnd = new Date(0);
    monthEnd.setUTCFullYear(selectedYear, selectedMonth, 0);
    const days = monthEnd.getUTCDate();
    const selectedDay = Math.min(dayIndex + 1, days);
    const pad = number => String(number).padStart(2, '0');
    return {
      value: `${String(selectedYear).padStart(4, '0')}-${pad(selectedMonth)}-${pad(selectedDay)}`,
      selection: [yearIndex, monthIndex, selectedDay - 1],
      columns: [
        { label:'年份', options:Array.from({ length:lastYear - firstYear + 1 }, (_, i) => (firstYear + i) + '年') },
        { label:'月份', options:Array.from({ length:12 }, (_, i) => (i + 1) + '月') },
        { label:'日期', options:Array.from({ length:days }, (_, i) => (i + 1) + '日') }
      ]
    };
  }

  function severityBubbleChart(availableLevels, category, pageWidth, previous) {
    // The chart sits inside 16 px of page padding and 14 px of chart padding per side.
    const width = Math.max(1, pageWidth - 60);
    const key = category + ':' + availableLevels.map(level => level.id + '=' + level.count).join(',');
    if (previous?.width === width && previous.key === key) return previous;
    if (!availableLevels.length) return { key, width, height:0, bubbles:[] };

    const levels = [...availableLevels].sort((a,b) => b.count - a.count);
    const largest = levels[0].count;
    const minimum = 50;
    const maximum = Math.min(122, width * 0.43);
    const sizes = levels.map(level => ({
      ...level,
      size: Math.sqrt(minimum ** 2 + (maximum ** 2 - minimum ** 2) * level.count / largest)
    }));
    const fiveLevels = sizes.length === 5;
    const height = fiveLevels ? 158 : 144;
    const padding = 4;
    const positions = fiveLevels
      ? layoutFiveBubbles(sizes, width, height, padding)
      : layoutBubbleColumns(sizes, width, height, padding);

    return { key, width, height, bubbles:levels.map(({ id, name, count }) => {
      const { x, y, size } = positions.get(id);
      return { id, name, count, x, y, size, compact:size < 72, hint:`${name} ${count} 条` };
    }) };
  }

  function layoutFiveBubbles(sizes, width, height, padding) {
    const [center, ...others] = sizes;
    // Stagger the two circles on each side, leaving at least 60° between neighbors.
    const angles = [160, -35, 32, -134];
    const circles = [{ id:center.id, x:0, y:0, radius:center.size / 2 }];
    others.forEach((bubble, index) => {
      const angle = angles[index] * Math.PI / 180;
      const radius = bubble.size / 2;
      const distance = center.size / 2 + radius;
      circles.push({ id:bubble.id, x:Math.cos(angle) * distance, y:Math.sin(angle) * distance, radius });
    });
    const left = Math.min(...circles.map(circle => circle.x - circle.radius));
    const right = Math.max(...circles.map(circle => circle.x + circle.radius));
    const top = Math.min(...circles.map(circle => circle.y - circle.radius));
    const bottom = Math.max(...circles.map(circle => circle.y + circle.radius));
    const scale = Math.max(0, Math.min(1, (width - 2 * padding) / (right - left), (height - 2 * padding) / (bottom - top)));
    return new Map(circles.map(circle => [circle.id, {
      x:width / 2 + (circle.x - (left + right) / 2) * scale,
      y:height / 2 + (circle.y - (top + bottom) / 2) * scale,
      size:2 * circle.radius * scale
    }]));
  }

  function layoutBubbleColumns(sizes, width, height, padding) {
    const [first, second, third, fourth, fifth, sixth] = sizes;
    const columns = [[second, fifth], [first, sixth], [third, fourth]]
      .map(column => column.filter(Boolean)).filter(column => column.length);
    const tallest = Math.max(...columns.map(column => column.reduce((sum, bubble) => sum + bubble.size, 0)));
    const totalWidth = columns.reduce((sum, column) => sum + column[0].size, 0);
    const scale = Math.max(0, Math.min(1,(width - 2 * padding) / totalWidth,(height - 2 * padding) / tallest));
    const positions = new Map();
    for (const column of columns) {
      const columnHeight = column.reduce((sum, bubble) => sum + bubble.size * scale, 0);
      let top = (height - columnHeight) / 2;
      if (column.length === 1 && columns.length > 1) {
        top += column[0] === first ? -8 : 9;
      }
      const placed = column.map(bubble => {
        const size = bubble.size * scale;
        const y = top + size / 2;
        top += size;
        return { id:bubble.id, size, y };
      });
      // Nest each column at the first contact with the circles to its left.
      let x = 0;
      for (const bubble of placed) {
        for (const other of positions.values()) {
          const radii = (bubble.size + other.size) / 2;
          const dy = bubble.y - other.y;
          if (Math.abs(dy) < radii) x = Math.max(x, other.x + Math.sqrt(radii ** 2 - dy ** 2));
        }
      }
      for (const bubble of placed) positions.set(bubble.id, { size:bubble.size, x, y:bubble.y });
    }
    const extents = [...positions.values()];
    const leftEdge = Math.min(...extents.map(bubble => bubble.x - bubble.size / 2));
    const rightEdge = Math.max(...extents.map(bubble => bubble.x + bubble.size / 2));
    const offset = (width - leftEdge - rightEdge) / 2;

    for (const bubble of positions.values()) bubble.x += offset;
    return positions;
  }

  function homeFeature(items, following, range, customRange) {
    const start = customRange ? range.start : new Date(Date.parse(range.end) - 6 * 86400000).toISOString().slice(0,10);
    const feature = items.reduce((best, item) => {
      const date = item.kev || item.dateKey.slice(0,10);
      if (date < start || date > range.end) return best;
      if (!best) return item;
      const order = Number(Boolean(best.kev)) - Number(Boolean(item.kev)) ||
        severityRanks[item.severity] - severityRanks[best.severity] ||
        (item.kev && best.kev ? best.kev.localeCompare(item.kev) : 0) ||
        (best.score ?? -1) - (item.score ?? -1);
      return order < 0 ? item : best;
    }, null);
    return { feature, featureFollowed:Boolean(feature?.products.some(product => following.includes(product))) };
  }

  function timelineHeight(windowHeight, headingTop) {
    // Reserve the fixed footer and leave space above it.
    return Math.max(170, Math.min(672, Math.floor(windowHeight - headingTop - 83 - 8)));
  }

  function pageOffsetsByHeight(items, bodyHeight, pageWidth, measureItems) {
    const days = timelineDays(items);
    const measured = measureItems?.(days);
    const contentWidth = Math.max(1, pageWidth - 110);
    const lines = (text, fontSize, width) => String(text || '').split('\n').reduce((total, line) => {
      const units = [...line].reduce((length, character) => length + (/[^\x00-\x7f]/.test(character) ? 1 : .65), 0);
      return total + Math.max(1, Math.ceil(units * fontSize / width));
    }, 0);
    const offsets = [0];
    let used = 0;
    let cursor = 0;
    for (const day of days) {
      const heights = day.items.map(item => measured?.get(item.id) ??
        (62 + 21 * lines(item.title,15,Math.max(1,contentWidth - (item.brandLogo ? 28 : 0))) +
          20 * lines(item.summary,13,contentWidth)));
      for (const [index,height] of heights.entries()) {
        const extra = index === 0 ? 30 + (used ? 14 : 0) : 14;
        if (used && used + extra + height > bodyHeight) {
          offsets.push(cursor);
          used = 30 + height;
        } else {
          used += extra + height;
        }
        cursor++;
      }
    }
    offsets.push(cursor);
    return offsets;
  }

  function paginateTimeline(items, requestedPage, panelHeight, pageWidth, measureItems) {
    // Reserve 130 px for the controls and 4 px for layout rounding.
    const offsets = panelHeight
      ? pageOffsetsByHeight(items, panelHeight - 134, pageWidth, measureItems)
      : Array.from({ length:Math.max(1,Math.ceil(items.length / timelinePageSize)) + 1 },
        (_,index) => Math.min(index * timelinePageSize, items.length));
    const pageCount = offsets.length - 1;
    const page = Math.min(pageCount, Math.max(1, Math.trunc(Number(requestedPage)) || 1));
    const end = offsets[page];
    return { page, pageCount, items:items.slice(offsets[page - 1],end), nextItem:items[end] };
  }

  function timelineDays(items, nextItem) {
    const days = [];
    for (const item of items) {
      const date = item.dateKey.slice(0,10);
      let day = days[days.length - 1];
      if (day?.date !== date) {
        const month = Number(date.slice(5,7));
        const dayOfMonth = Number(date.slice(8,10));
        const weekdayIndex = new Date(date + 'T00:00:00Z').getUTCDay();
        day = {
          date,
          label: month + '月' + dayOfMonth + '日',
          weekday: '星期' + '日一二三四五六'[weekdayIndex],
          items:[]
        };
        days.push(day);
      }
      day.items.push(item);
    }
    const lastDay = days[days.length - 1];
    if (lastDay && lastDay.date === nextItem?.dateKey.slice(0,10)) lastDay.continuesOnNextPage = true;
    return days;
  }

  function display(feed, state, { pageWidth = 320, previousChart, panelHeight, measureItems } = {}) {
    const all = formatItems(feed.items);
    const searching = state.tab === 'search';
    const query = (state.query || '').toLowerCase().trim();
    const words = query.split(/\s+/).map(normalize).filter(Boolean);
    const queryId = normalize(query);
    const following = state.following || [];
    const updateTime = chinaTime(feed.checkedAt);
    const updateDate = updateTime.slice(0,10) || all[0]?.dateKey.slice(0,10);
    const defaultDateRange = dateRangeFor(null, updateDate || chinaTime(new Date()).slice(0,10));
    const dateRange = state.dateRange ? dateRangeFor(state.dateRange, defaultDateRange.end) : defaultDateRange;
    const category = state.category || 'all';
    const scope = all.filter(item => {
      const date = item.dateKey.slice(0,10);
      return date >= dateRange.start && date <= dateRange.end &&
        (category === 'all' || item.category === category || (category === 'system' && item.products.includes('macOS')));
    });
    const severityCounts = all.length ? severityOverview(scope) : [];
    const defaultSpan = dateRange.start === defaultDateRange.start && dateRange.end === defaultDateRange.end;
    const defaultOverview = category === 'all' && defaultSpan;
    const chartLevels = scope.length ? severityCounts.filter(level =>
      level.count > 0 || (defaultOverview && alwaysShownLevels.has(level.id))) : [];
    const selectableLevels = (severityCounts.length ? severityCounts : levels)
      .filter(level => level.count > 0 || alwaysShownLevels.has(level.id));
    const selectedLevel = selectableLevels.find(level => level.id === state.severity);
    const severityFilters = [{ id:'all', name:'全部' }, ...selectableLevels];
    const items = searching
      ? all.filter(item => {
        const searchable = normalize([item.id, ...(item.aliases || []), ...item.products, item.title, item.summary, item.fix].join(' '));
        return words.length && words.every(word => searchable.includes(word));
      })
      : scope.filter(item => !selectedLevel || item.severity === selectedLevel.id);
    const timelinePage = searching ? null : paginateTimeline(items, state.timelinePage, panelHeight, pageWidth, measureItems);
    const searchLimit = Math.max(searchBatchSize, Math.trunc(Number(state.searchLimit)) || searchBatchSize);
    const pageItems = (timelinePage?.items ?? items.slice(0,searchLimit)).map(item => ({
      ...item,
      matchedId:(searching && [item.id, ...(item.aliases || [])].find(id => normalize(id) === queryId)) || ''
    }));
    const names = [...new Set([...topics, ...all.flatMap(item => item.products)])];
    const topicList = names.map(name => ({ name, selected: following.includes(name), icon: productIcon([name]) }));
    const item = findItem(all,state.id);
    const detail = item || null;
    return {
      pageItems, timeline:searching ? [] : timelineDays(pageItems,timelinePage.nextItem), count:items.length, queryActive:Boolean(query), activeDateRange:dateRange,
      updateLabel: updateTime ? updateTime.slice(0, 4) + '年' + updateTime.slice(5, 7) + '月' + updateTime.slice(8, 10) + '日 ' + updateTime.slice(11, 16) : '',
      severityChart: severityBubbleChart(chartLevels, category, pageWidth, previousChart),
      timelinePage:timelinePage?.page ?? 1,
      timelinePageCount:timelinePage?.pageCount ?? 1,
      timelineHeight:panelHeight ?? 0,
      nextSearchLimit:searching && searchLimit < items.length ? Math.min(searchLimit + searchBatchSize, items.length) : 0,
      severityCounts, severityFilters, activeSeverity:selectedLevel?.id || 'all', severityName:selectedLevel?.name || '',
      severityDescription:severityCounts.map(level => `${level.name} ${level.count} 条`).join('，'),
      home: homeFeature(scope, following, dateRange, !defaultSpan),
      topicList, popularTopics: topicList.slice(0, 8),
      detail,
      followed: following.length
    };
  }

  function normalize(value) {
    return value.toLowerCase().replace(/[^a-z0-9\u3400-\u9fff]/g, '');
  }

  function toggle(list, value) {
    return list.includes(value) ? list.filter(item => item !== value) : list.concat(value);
  }

  return { categories, tabs, severityGuide, display, changeDateRange, datePicker, timelineHeight, priority, toggle };
});

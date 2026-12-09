/* global AlertCatalog, AlertReader, IT_WARNING_SNAPSHOT, IT_WARNING_ICONS */
const app = document.getElementById('app');
const toast = document.getElementById('toast');
const sheet = document.getElementById('sheet');
const draftKey = 'it-warning-reader-prompts';
let savedPrompts = {};
try { savedPrompts = JSON.parse(localStorage.getItem(draftKey)) || {}; } catch {}
const promptDrafts = { ...savedPrompts };
let sceneIndex = 0;
let sheetKind = '';
let sheetTrigger;
let dateDraft;
const dateRowHeight = 40;
const filterScroll = { category:0, severity:0 };
let posterUrl;
const embeddedIcons = typeof IT_WARNING_ICONS === 'undefined' ? {} : IT_WARNING_ICONS;
const staticPreview = typeof IT_WARNING_SNAPSHOT !== 'undefined';
const rssLink = staticPreview ? 'https://jennychiu68.github.io/IT-warning/feed.xml' : new URL('./feed.xml',location.href).href;
const state = {
  tab: 'home', category: 'all', timelinePage: 1, severity: 'all',
  query: '', searchLimit: 0, following: [],
  commentAlert: '', commentDraft: '', commentBusy: false,
  id: new URLSearchParams(location.search).get('id') || '', commentScope:'', context:null
};
const channels = { pushKey:'', registration:null, push:false, pushBusy:false, comments:false, unread:0, items:[], readAt:0 };
let feed = staticPreview ? IT_WARNING_SNAPSHOT : { items: [], checkedAt: null };
let timer;
let severityHintTimer;
let severityChart;
let timelineMeasurements;
try { state.following = JSON.parse(localStorage.getItem('it-warning-following')) || []; } catch {}
try { channels.readAt = Number(localStorage.getItem('it-warning-comments-read')) || 0; } catch {}

function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[char]);
}

function icon(name, cls = 'nav-icon', extension = 'png') {
  const filename = name + '.' + extension;
  const src = embeddedIcons[filename] || '/assets/' + filename;
  return '<img class="' + cls + '" src="' + src + '" alt="">';
}

function brandLogo(name) {
  return name ? `<span class="list-logo-disc">${icon(name,'list-logo')}</span>` : '';
}

function message(value) {
  toast.textContent = value;
  toast.hidden = false;
  clearTimeout(timer);
  timer = setTimeout(() => { toast.hidden = true; }, 2500);
}

function showSeverityHint(button) {
  const bubble = severityChart.bubbles[Number(button.dataset.bubbleIndex)];
  const hint = app.querySelector('.chart-hint');
  hint.textContent = bubble.hint;
  hint.style.setProperty('--hint-x', bubble.x + 'px');
  hint.style.top = bubble.y + 'px';
  hint.classList.toggle('below', bubble.y < 42);
  hint.hidden = false;
  clearTimeout(severityHintTimer);
  severityHintTimer = setTimeout(() => { hint.hidden = true; }, 2500);
}

function tags(item, { hideSeverity = false } = {}) {
  return (hideSeverity ? '' : '<span class="tag tag-' + esc(item.severity) + '">' + esc(item.levelName) + '</span>') +
    (item.kev ? '<span class="tag tag-kev">已知遭利用</span>' : '');
}

function breadcrumb(topic) {
  return `<div class="breadcrumb"><span class="crumb-source">金十数据</span><span class="crumb-chevron" aria-hidden="true">›</span><button class="crumb-topic" data-action="search" aria-label="搜索预警"><span class="crumb-topic-label">${topic}</span>${icon('tdesign-search-muted','crumb-search','svg')}</button></div>`;
}

function chrome() {
  const title = state.id ? '预警详情' : state.tab === 'home' ? 'IT漏洞预警' : AlertCatalog.tabs.find(tab => tab.id === state.tab).name;
  const canBack = state.id || state.tab !== 'home';
  return `<div class="status-bar" aria-hidden="true"><span class="status-time">9:41</span><span class="status-icons">${['cellular','wifi','battery'].map(name => icon('plus-shell-status-' + name + '-569-149','status-' + name,'svg')).join('')}</span></div>
    <div class="top-nav"><div class="top-left">${canBack ? `<button class="back" data-action="back" aria-label="返回">${icon('plus-shell-nav-back-569-150','back-icon','svg')}</button>` : ''}</div>
      <div class="top-title">${title}</div>
      <div class="top-right" aria-hidden="true">${icon('plus-shell-nav-capsule-569-150','top-capsule','svg')}</div>
    </div>`;
}

function header(view) {
  const home = state.tab === 'home';
  const title = home ? 'IT漏洞预警' : state.tab === 'search' ? '搜索预警' : AlertCatalog.tabs.find(tab => tab.id === state.tab).name;
  return `<header class="masthead ${home ? 'hero' : ''}">
    <div class="hero-copy"><h1 class="title ${home ? 'home-title' : ''}">${title}</h1>
      ${state.tab !== 'search' ? breadcrumb('IT漏洞') : ''}
      ${home && view.updateLabel ? `<p class="status"><time datetime="${esc(feed.checkedAt)}">${esc(view.updateLabel)}更新</time></p>` : ''}
    </div>
    ${home ? icon('hero-warning','hero-image','jpg') : ''}
  </header>`;
}

function homePage(view) {
  const { feature, featureFollowed } = view.home;
  const leadLabel = state.category === 'incident' ? '重点安全事件' : state.dateRange ? '区间重点预警' : '近日最严重漏洞';
  const label = `<span id="highest-risk" class="lead-label">${icon('tdesign-warning','lead-warning','svg')}<span>${leadLabel}</span></span>`;
  return `<section class="home-section dashboard-card" aria-labelledby="highest-risk">
      ${feature ? `<button class="lead-alert" data-action="detail" data-value="${esc(feature.id)}">
        <span class="lead-status-row">${label}<time class="lead-date" datetime="${esc(feature.publishedAt || feature.date)}">${esc(feature.dateLabel)}</time></span>
        <span class="lead-title">${brandLogo(feature.brandLogo)}<span class="lead-title-text">${esc(feature.title)}</span></span>
        ${feature.kev || featureFollowed ? `<span class="lead-meta">${tags(feature, { hideSeverity:true })}${featureFollowed ? '<span class="relevance">你关注的产品</span>' : ''}</span>` : ''}
        <span class="lead-fix">${esc(feature.fix)}</span>
      </button>` : `${label}<p class="empty">${feed.checkedAt ? '当前范围暂无重点预警' : '正在获取预警…'}</p>`}
    </section>
    ${alertsSection(view)}`;
}

function filterTabs(options, active, action, label) {
  return `<div id="${action}-filter-tabs" class="category-list ${action === 'severity' ? 'severity-tabs' : 'product-tabs'}"
    data-filter="${action}" role="group" aria-label="${label}"><div class="category-track">
    ${options.map(option => `<button class="category-tab ${active === option.id ? 'selected' : ''}" aria-pressed="${active === option.id}" data-action="${action}" data-value="${option.id}"><span class="category-label">${option.name}</span></button>`).join('')}
  </div></div>`;
}

function overview(view) {
  return `<section class="overview" aria-labelledby="severity-title">
    <div class="date-range" role="group" aria-label="公布日期筛选">
      ${['start','end'].map(edge => `${edge === 'end' ? '<span class="date-range-separator">至</span>' : ''}
        <button type="button" class="date-range-field" data-action="range-date" data-value="${edge}" data-date="${esc(view.activeDateRange[edge])}"
          aria-label="${edge === 'start' ? '开始日期' : '结束日期'} ${esc(view.activeDateRange[edge + 'Label'])}" aria-haspopup="dialog">
          <span class="date-range-caption">${icon('detail-date','date-range-icon','svg')}${esc(view.activeDateRange[edge + 'Label'])}</span>
        </button>`).join('')}
    </div>
    <div class="overview-header">
      <div class="overview-heading"><h2 id="severity-title" class="heading">漏洞严重程度分布</h2>
        <button class="severity-help" data-action="severity-help" aria-label="严重程度分级说明">${icon('plus-question-icon','help-icon')}</button>
      </div>
    </div>
    ${filterTabs(AlertCatalog.categories,state.category,'category','按产品类别筛选')}
    ${view.severityChart.bubbles.length ? `<div class="chart-frame"><div class="bubble-plot" style="height:${view.severityChart.height}px"
      role="group" aria-label="严重程度气泡图，${esc(view.severityDescription)}">
      ${view.severityChart.bubbles.map((level,index) => `<button class="severity-bubble severity-${level.id} ${level.compact ? 'compact' : ''}"
        style="left:${level.x}px;top:${level.y}px;width:${level.size}px;height:${level.size}px"
        data-action="severity-bubble" data-value="${level.id}" data-bubble-index="${index}" aria-label="${level.hint}"
        aria-pressed="${view.activeSeverity === level.id}" aria-controls="timeline-results">
        <span class="bubble-name">${level.name}</span>
        <strong class="bubble-count">${level.count}</strong>
      </button>`).join('')}
      <span class="chart-hint" role="status" hidden></span>
    </div></div>` : ''}
  </section>`;
}

function timeline(days, empty) {
  if (!days.length) return '<p class="empty">' + esc(empty) + '</p>';
  return days.map(day => `<section class="timeline-day${day.continuesOnNextPage ? ' continues-next' : ''}" aria-labelledby="day-${esc(day.date)}">
    <h3 class="timeline-date" id="day-${esc(day.date)}"><time datetime="${esc(day.date)}" title="${esc(day.date)}">${esc(day.label)} <span class="timeline-weekday">${esc(day.weekday)}</span></time></h3>
    <ol class="timeline-items">${day.items.map(item => `<li class="timeline-item">
      <button class="alert-card" data-action="detail" data-value="${esc(item.id)}">
        <span class="timeline-meta">
          ${item.timeLabel ? `<time class="timeline-time" datetime="${esc(item.publishedAt)}" title="${esc(item.dateTitle)}">${esc(item.timeLabel)}</time>` : '<span class="timeline-time time-unknown">时间未公布</span>'}
          ${tags(item)}
        </span>
        <span class="timeline-card">
          <span class="card-title">${brandLogo(item.brandLogo)}<span class="card-title-text">${esc(item.title)}</span></span>
          <span class="card-summary">${esc(item.summary)}</span>
        </span>
      </button>
    </li>`).join('')}</ol>
  </section>`).join('');
}

function rows(items, empty) {
  if (!items.length) return '<p class="empty">' + esc(empty) + '</p>';
  return `<div class="stack">${items.map(item => {
    const identifier = item.matchedId || item.identifiers[0];
    return `<button class="row" data-action="detail" data-value="${esc(item.matchedId || item.id)}">
    <span class="product-symbol">${icon(item.productIcon,'product-icon')}</span>
    <span class="row-main"><span class="row-label">${esc(item.title)}</span>
      <span class="meta">${tags(item)} <time class="row-date" datetime="${esc(item.publishedAt || item.date)}" title="${esc(item.dateTitle)}">${esc(item.dateLabel)}</time>${identifier ? `<span class="matched-id">${esc(identifier)}</span>` : ''}</span>
    </span>${icon('arrow','row-arrow')}
  </button>`;
  }).join('')}</div>`;
}

function timelineOptions() {
  const pageWidth = app.clientWidth;
  return {
    pageWidth,
    panelHeight:AlertCatalog.timelineHeight(window.innerHeight,96),
    measureItems(days) {
      if (timelineMeasurements?.feed !== feed || timelineMeasurements.width !== pageWidth) {
        timelineMeasurements = { feed, width:pageWidth, heights:new Map() };
      }
      const { heights } = timelineMeasurements;
      const missing = days.map(day => ({ ...day, items:day.items.filter(item => !heights.has(item.id)) }))
        .filter(day => day.items.length);
      if (!missing.length) return heights;
      const measure = document.createElement('div');
      measure.className = 'timeline-measure list-card';
      measure.style.width = (pageWidth - 32) + 'px';
      measure.setAttribute('aria-hidden','true');
      measure.inert = true;
      measure.innerHTML = '<div class="feed-results">' + timeline(missing,'') + '</div>';
      app.append(measure);
      for (const item of measure.querySelectorAll('.timeline-item')) {
        heights.set(item.querySelector('.alert-card').dataset.value, item.getBoundingClientRect().height);
      }
      measure.remove();
      return heights;
    }
  };
}

function timelinePager(page, pageCount) {
  const control = (label, target, graphic) => `<button type="button" aria-label="${label}"
    data-action="timeline-page" data-value="${target}" ${target === page || target < 1 || target > pageCount ? 'disabled' : ''}>
    ${icon('tdesign-' + graphic,'pager-icon','svg')}</button>`;
  return `<nav class="timeline-pagination" aria-label="时间轴分页">
    ${control('上一页',page - 1,'chevron-left')}
    <span class="pager-counter" role="status" aria-label="第 ${page} 页，共 ${pageCount} 页">${page} / ${pageCount}</span>
    ${control('下一页',page + 1,'chevron-right')}
  </nav>`;
}

function alertsSection(view) {
  const { timelinePage:page, timelinePageCount:pageCount } = view;
  return `<section class="list-module dashboard-card" aria-label="漏洞预警">
    <div class="list-card">
      ${overview(view)}
      <hr class="timeline-divider">
      <section class="timeline-section" aria-labelledby="timeline-title" style="height:${view.timelineHeight}px">
        <div class="timeline-header">
          <h2 id="timeline-title" class="heading" tabindex="-1">漏洞事件时间轴</h2>
        </div>
        ${filterTabs(view.severityFilters,view.activeSeverity,'severity','按严重程度筛选')}
        <div class="feed-results timeline-scroll" id="timeline-results">${timeline(view.timeline, feed.checkedAt ? '当前条件下暂无预警' : '正在获取预警…')}</div>
        ${pageCount > 1 ? timelinePager(page,pageCount) : ''}
      </section>
    </div>
  </section>`;
}

function subscriptionPage() {
  return `<section class="panel subscription-panel">
    <span class="subscription-icon">${icon('bell-active')}</span><h2 class="heading">重点预警提醒</h2>
    <p class="panel-text">订阅严重漏洞、已知遭利用的漏洞和高危安全事件。</p>
    ${channels.registration && Notification.permission !== 'denied' ? `<button class="cta subscription-button" data-action="toggle-push" ${channels.pushBusy ? 'disabled' : ''}>${channels.push ? '取消浏览器通知' : '启用浏览器通知'}</button>` : ''}
    ${channels.registration && Notification.permission === 'denied' ? '<p class="panel-text">浏览器通知已被关闭，可在站点设置中重新允许。</p>' : ''}
  </section>
  <section class="panel subscription-panel rss-panel">
    <h2 class="panel-title">RSS 订阅</h2>
    <p class="panel-text">将链接添加到 RSS 阅读器，在预警源更新后接收提醒。</p>
    <button class="cta ${channels.registration ? 'light' : ''} subscription-button" data-action="copy-feed">复制订阅链接</button>
  </section>`;
}

function commentsPage() {
  const alerts = feed.items.filter(item => !state.commentScope || item.id === state.commentScope).sort((a,b) => b.date.localeCompare(a.date) || (b.publishedAt || '').localeCompare(a.publishedAt || ''));
  const form = channels.comments && alerts.length ? `<form class="panel comment-form" id="comment-form">
    <label class="panel-title" for="comment-alert">评论预警</label>
    <select id="comment-alert" required><option value="">选择一条预警</option>${alerts.map(item => `<option value="${esc(item.id)}" ${state.commentAlert === item.id ? 'selected' : ''}>${esc(item.title)}</option>`).join('')}</select>
    <label class="visually-hidden" for="comment-content">评论内容</label>
    <textarea id="comment-content" maxlength="300" minlength="2" required placeholder="写下你的评论">${esc(state.commentDraft)}</textarea>
    <button class="cta" type="submit" ${state.commentBusy ? 'disabled' : ''}>提交审核</button>
  </form>` : '';
  const items = state.commentScope ? channels.items.filter(item => item.alert === state.commentScope) : channels.items;
  const list = items.length ? `<div class="alert-cards">${items.map(item => `<article class="alert-card comment-item">
    <button class="comment-target" data-action="detail" data-value="${esc(item.alert)}">${esc(item.title)} ${icon('arrow','tiny-arrow')}</button>
    <p class="panel-text">${esc(item.content)}</p></article>`).join('')}</div>`
    : `<p class="empty">${channels.comments ? '暂无公开评论' : '当前环境未开放评论'}</p>`;
  return (state.commentScope && alerts[0] ? `<p class="panel-text">${esc(alerts[0].title)}</p>` : '') + form + list;
}

function searchPage(view) {
  return `<div class="searchbar">${icon('tdesign-search','nav-icon','svg')}<input id="query" class="search-input" type="search" aria-label="搜索预警" placeholder="搜索产品或 CVE 编号" value="${esc(state.query)}" autocomplete="off">
    <button id="clear-query" class="clear-query" data-action="clear-query" aria-label="清空搜索" ${state.query ? '' : 'hidden'}>×</button></div>
    <section class="browse secondary-browse" id="list-start" tabindex="-1">${results(view)}</section>`;
}

function results(view) {
  return view.queryActive
    ? `<div class="section-head"><div class="heading-group"><h2 class="heading">搜索结果</h2><span class="list-count">${view.count} 条</span></div></div>
      ${rows(view.pageItems,'没有搜到相关预警')}
      ${view.nextSearchLimit ? `<button class="more-results" data-action="more-results" data-value="${view.nextSearchLimit}">显示更多</button>` : ''}`
    : `<div class="section-head"><h2 class="heading">常用产品</h2></div>
      <div class="quick-products">${view.popularTopics.map(topic => `<button class="quick-product" data-action="query" data-value="${esc(topic.name)}">
        <span class="product-symbol">${icon(topic.icon,'product-icon')}</span><span class="quick-name">${esc(topic.name)}</span>${icon('arrow','tiny-arrow')}
      </button>`).join('')}</div>`;
}

function detail(view) {
  const item = view.detail;
  if (!item) return `<header class="detail-head"><h1 class="detail-title">预警详情</h1></header><main class="main"><p class="empty">这条预警暂不可查看</p></main>`;
  const primaryId = item.identifiers.includes(state.id) ? state.id : item.identifiers[0];
  const relatedIds = item.identifiers.filter(id => id !== primaryId);
  const row = (label, iconName, content, { centerLabel = false } = {}) => `<tr class="detail-row">
    <th class="detail-label${centerLabel ? ' detail-label-centered' : ''}" scope="row"><span class="detail-label-text">${icon(iconName,'detail-row-icon','svg')}${label}</span></th>
    <td class="detail-content">${content}</td>
  </tr>`;
  return `<header class="detail-head">
    <h1 class="detail-title">${brandLogo(item.brandLogo || item.productIcon)}<span class="detail-title-text">${esc(item.title)}</span></h1>
    <p class="detail-description">${esc(item.summary)}</p>
  </header>
  <main class="main detail-main">
    <div class="dashboard-card detail-card">
      <table class="detail-table" aria-label="影响范围与漏洞信息"><tbody>
        ${row(item.identifiers.length > 1 ? '公告等级' : '严重程度','detail-severity',tags(item))}
        ${row('公布时间','detail-date',`<time datetime="${esc(item.timeLabel ? item.publishedAt : item.dateKey)}">${esc(item.dateLabel)}${item.timeLabel ? '（北京时间）' : ''}</time>`)}
        ${item.kev ? row('KEV 收录','detail-date',`<time datetime="${esc(item.kev)}">${esc(item.kev)}</time>`) : ''}
        ${row('影响范围','detail-impact',esc(item.impact),{ centerLabel:true })}
        ${primaryId ? row(item.identifiers.length > 1 ? '涉及编号' : '漏洞编号','detail-id',`
          <span class="detail-id">${esc(primaryId)}</span>
          ${relatedIds.length ? `<ul class="related-id-list">${relatedIds.map(id => `<li class="related-id-row"><span class="detail-id">${esc(id)}</span><span class="related-id-tag">相关编号</span></li>`).join('')}</ul>` : ''}`,{ centerLabel:true }) : ''}
        ${row(item.scoreLabel,'detail-score',item.score != null
          ? `<b class="score">${esc(item.score)}</b> / 10 ${item.metric && item.metric !== 'CVSS' ? `<span class="detail-metric">${esc(item.metric)}</span>` : ''}${item.identifiers.length > 1 && item.identifiers[0] === item.id ? `<span class="detail-metric">${esc(item.id)}</span>` : ''}`
          : '未提供')}
        ${row('修复建议','detail-repair',esc(item.fix),{ centerLabel:true })}
      </tbody></table>
    </div>
  </main>`;
}

function footer() {
  return '<nav class="bottom" aria-label="预警操作">' + AlertReader.actions.map(action => {
    const unread = action.id === 'comments' && channels.unread;
    return `<button class="nav ${state.tab === action.id ? 'active' : ''}" data-action="${action.id}"><span class="nav-shape">${icon(action.icon,'footer-icon footer-' + action.id,action.id === 'ai' ? 'png' : 'svg')}${unread ? `<span class="nav-badge" aria-label="${unread} 条未读评论">${unread > 99 ? '99+' : unread}</span>` : ''}</span><span>${action.name}</span></button>`;
  }).join('') + '</nav>';
}

function render() {
  const view = AlertCatalog.display(feed,state,{ ...timelineOptions(), previousChart:severityChart });
  severityChart = view.severityChart;
  if (!state.id && state.tab === 'home' && feed.items.length) {
    state.severity = view.activeSeverity;
    state.timelinePage = view.timelinePage;
  }
  for (const rail of app.querySelectorAll('[data-filter]')) filterScroll[rail.dataset.filter] = rail.scrollLeft;
  const pages = { search:searchPage, home:homePage, subscribe:subscriptionPage, comments:commentsPage };
  app.classList.toggle('glow-page', Boolean(state.id) || state.tab === 'home');
  app.innerHTML = chrome() + (state.id ? detail(view) : header(view) + '<main class="main">' + pages[state.tab](view) + '</main>') + footer();
  for (const rail of app.querySelectorAll('[data-filter]')) rail.scrollLeft = filterScroll[rail.dataset.filter];
}

function route() {
  const { id, tab, commentScope, context } = state;
  return { id, tab, commentScope, context };
}

function routeUrl(id) {
  const url = new URL(location.href);
  if (id) url.searchParams.set('id',id);
  else url.searchParams.delete('id');
  return url;
}

function pushRoute(next) {
  history.replaceState({ ...history.state, route:route(), scroll:scrollY },'',location.href);
  Object.assign(state,next);
  history.pushState({ route:route(), back:true, scroll:0 },'',routeUrl(state.id));
  render();
  window.scrollTo(0,0);
}

function navigate(tab) {
  if (!state.id && state.tab === tab) return;
  const id = AlertCatalog.display(feed,state).detail?.id;
  const commentScope = tab === 'comments' ? id || '' : '';
  const context = ['subscribe','comments'].includes(tab) ? dataRoute() : null;
  if (tab === 'comments') {
    state.commentAlert = commentScope;
    state.commentDraft = '';
    if (!commentScope) markCommentsRead();
  }
  pushRoute({ tab, id:'', commentScope, context });
  if (tab === 'search') document.getElementById('query').focus();
}

function dataRoute() {
  return !state.id && state.context ? state.context : { id:state.id, tab:state.tab };
}

function activePacket() {
  const dataState = { ...state, ...dataRoute() };
  return AlertReader.content(feed,dataState,AlertCatalog.display(feed,dataState,timelineOptions()),AlertCatalog);
}

function openSheet(kind, trigger) {
  if (!sheet.open) sheetTrigger = trigger;
  sheetKind = kind;
  drawSheet();
  if (!sheet.open) sheet.showModal();
}

function dateOptions(options, column) {
  return options.map((label, index) =>
    `<div class="date-picker-option" id="date-option-${column}-${index}" role="option" data-index="${index}" aria-selected="false">${label}</div>`
  ).join('');
}

function drawDatePicker() {
  sheet.innerHTML = `<header class="date-picker-head">
    <button class="date-picker-cancel" data-sheet="close">取消</button>
    <h2 class="sheet-title" id="sheet-title">选择${dateDraft.edge === 'start' ? '开始' : '结束'}日期</h2>
    <button class="date-picker-confirm" data-sheet="range-confirm">确定</button>
  </header><div class="date-picker-wheels">
    ${dateDraft.columns.map(({ label, options }, column) => `<div class="date-picker-column" data-column="${column}" role="listbox" aria-label="${label}" tabindex="0">
      ${dateOptions(options, column)}</div>`).join('')}
  </div>`;
}

function selectDateWheels(selection, moveAll = false) {
  const next = AlertCatalog.datePicker(dateDraft.initial, selection);
  for (const wheel of sheet.querySelectorAll('[data-column]')) {
    const column = Number(wheel.dataset.column);
    const index = next.selection[column];
    const needsOptions = wheel.children.length !== next.columns[column].options.length;
    if (needsOptions) wheel.innerHTML = dateOptions(next.columns[column].options, column);
    wheel.querySelector('[aria-selected="true"]')?.setAttribute('aria-selected', 'false');
    const selected = wheel.children[index];
    selected.setAttribute('aria-selected', 'true');
    wheel.setAttribute('aria-activedescendant', selected.id);
    if (moveAll || needsOptions) wheel.scrollTop = index * dateRowHeight;
  }
  Object.assign(dateDraft, next);
}

function dateWheelSelection() {
  return Array.from(sheet.querySelectorAll('[data-column]'), wheel => Math.min(
    wheel.children.length - 1, Math.max(0, Math.round(wheel.scrollTop / dateRowHeight))
  ));
}

function drawSheet() {
  sheet.classList.toggle('date-picker', sheetKind === 'range-date');
  if (sheetKind === 'range-date') {
    sheet.classList.remove('ai-sheet');
    drawDatePicker();
    return;
  }
  const titles = { ai:'让 AI 帮你读懂内容', 'severity-help':'严重程度分级', share:'分享预警', poster:'生成长图' };
  const close = '<button class="sheet-close" data-sheet="close">关闭</button>';
  const foot = (label, action) => `<div class="sheet-foot"><button class="cta" data-sheet="${action}">${label}</button></div>`;
  let body = '';
  let footer = '';
  const finish = '<span class="sheet-spacer"></span>';
  if (sheetKind === 'severity-help') {
    body = '<h3 class="panel-title">FIRST CVSS 分级</h3>' + AlertCatalog.severityGuide.map(level => `<div class="guide-row"><span>${level.name}</span><span class="guide-range">${level.range}</span></div>`).join('') + '<p class="bottom-note">缺少评分且无明确级别时，标为未定级。已知遭利用状态单独标记。</p>';
  }
  if (sheetKind === 'share') {
    body = '<p class="panel-text">复制链接后，可分享当前预警或首页。</p><textarea id="share-link" class="manual-copy" aria-label="分享链接" readonly>' + esc(shareLink()) + '</textarea>';
    footer = foot('复制链接','share-copy');
  }
  if (sheetKind === 'poster') {
    body = '<img class="poster-image" alt="当前预警长图预览" src="' + posterUrl + '">';
    footer = foot('保存 PNG','poster-save');
  }
  if (sheetKind === 'ai') {
    const scene = AlertReader.scenes[sceneIndex];
    body = `<div class="ai-context"><span>复制提示词到AI工具解读</span><span class="ai-logos">${['doubao','yuanbao','deepseek','qianwen'].map(name => icon('ai-' + name,'ai-logo')).join('')}</span></div>
      <div class="ai-scenes" aria-label="解读场景"><div class="ai-scene-track">${AlertReader.scenes.map((item,index) => `<button class="ai-scene ${index === sceneIndex ? 'selected' : ''}" aria-pressed="${index === sceneIndex}" data-sheet="scene" data-value="${index}"><span class="ai-scene-name">${icon('ai-scene-' + item.icon,'ai-scene-icon','svg')}${item.name}</span><span class="ai-scene-note">${item.description}</span></button>`).join('')}</div></div>
      <div class="ai-toolbar"><label for="ai-prompt">提示词</label><button class="ai-reset" data-sheet="reset">${icon('ai-reset','ai-reset-icon','svg')}恢复默认</button></div>
      <div class="ai-field"><label class="ai-field-label" for="ai-prompt">解读要求</label><textarea class="ai-input" id="ai-prompt" maxlength="600">${esc(promptDrafts[scene.id] ?? scene.instruction)}</textarea>
        <div class="ai-data"><span class="ai-field-label">参考数据</span><pre class="ai-reference">${esc(activePacket().text)}</pre></div>
      </div>
      <button class="cta light ai-save" data-sheet="save">保存</button>
      <textarea class="manual-copy" id="ai-manual" aria-label="手动复制提示词" readonly hidden></textarea>`;
    footer = foot('复制提示词','ai-copy');
  }
  const isAI = sheetKind === 'ai';
  const railScroll = sheet.querySelector('.ai-scenes')?.scrollLeft || 0;
  sheet.classList.toggle('ai-sheet',isAI);
  sheet.innerHTML = `<header class="sheet-head">${isAI ? `<span class="ai-head-mark">${icon('tdesign-ai-1','ai-head-icon','svg')}</span>` : close}
    <h2 class="sheet-title" id="sheet-title">${titles[sheetKind]}</h2>${isAI ? `<button class="sheet-close" data-sheet="close" aria-label="关闭问 AI">${icon('ai-close','ai-close-icon','svg')}</button>` : finish}</header>
    <div class="sheet-main">${body}</div>${footer}`;
  const rail = sheet.querySelector('.ai-scenes');
  if (rail) rail.scrollLeft = railScroll;
}

function shareLink() {
  const url = new URL(location.protocol === 'file:' ? 'https://jennychiu68.github.io/IT-warning/' : location.href);
  const id = dataRoute().id;
  if (id) url.searchParams.set('id',id);
  return url.href;
}

async function copyText(text, fallback) {
  try { await navigator.clipboard.writeText(text); return true; } catch {}
  fallback.hidden = false;
  fallback.value = text;
  fallback.focus();
  fallback.select();
  try {
    if (document.execCommand('copy')) return true;
  } catch {}
  return false;
}

sheet.addEventListener('close', () => {
  if (posterUrl) { URL.revokeObjectURL(posterUrl); posterUrl = null; }
  sheetTrigger?.focus({ preventScroll:true });
  dateDraft = null;
  sheetKind = '';
});
sheet.addEventListener('scroll', event => {
  if (sheetKind !== 'range-date' || !sheet.open || !event.target.matches?.('[data-column]')) return;
  const selection = dateWheelSelection();
  if (selection.some((index, column) => index !== dateDraft.selection[column])) selectDateWheels(selection);
}, true);
sheet.addEventListener('keydown', event => {
  const wheel = event.target.closest('[data-column]');
  if (!wheel) return;
  const column = Number(wheel.dataset.column);
  const selection = dateWheelSelection();
  const lastIndex = wheel.children.length - 1;
  const index = { ArrowUp:selection[column] - 1, ArrowDown:selection[column] + 1, Home:0, End:lastIndex }[event.key];
  if (index === undefined) return;
  event.preventDefault();
  selection[column] = Math.min(lastIndex, Math.max(0, index));
  selectDateWheels(selection, true);
});
sheet.addEventListener('click', async event => {
  if (event.target === sheet) {
    const bounds = sheet.getBoundingClientRect();
    if (event.clientY < bounds.top || event.clientX < bounds.left || event.clientX > bounds.right) sheet.close();
  }
  const option = event.target.closest('[role="option"][data-index]');
  if (option) {
    const selection = dateWheelSelection();
    selection[Number(option.parentElement.dataset.column)] = Number(option.dataset.index);
    selectDateWheels(selection, true);
    return;
  }
  const button = event.target.closest('[data-sheet]');
  if (!button) return;
  const { sheet:action, value } = button.dataset;
  if (action === 'close') sheet.close();
  if (action === 'range-confirm') {
    const { initial, edge } = dateDraft;
    const start = app.querySelector('[data-action="range-date"][data-value="start"]').dataset.date;
    const end = app.querySelector('[data-action="range-date"][data-value="end"]').dataset.date;
    const chosen = AlertCatalog.datePicker(initial, dateWheelSelection()).value;
    const dateRange = AlertCatalog.changeDateRange({ start,end },edge,chosen);
    Object.assign(state,{ dateRange, timelinePage:1 });
    render();
    sheetTrigger = app.querySelector(`[data-action="range-date"][data-value="${edge}"]`);
    sheet.close();
    return;
  }
  if (action === 'scene') {
    sceneIndex = Number(value);
    drawSheet();
    sheet.querySelector('.ai-scene.selected').focus({ preventScroll:true });
  }
  const scene = AlertReader.scenes[sceneIndex];
  if (action === 'save' || action === 'reset') {
    if (action === 'save') savedPrompts[scene.id] = promptDrafts[scene.id] ?? scene.instruction;
    else { delete savedPrompts[scene.id]; delete promptDrafts[scene.id]; }
    try {
      localStorage.setItem(draftKey,JSON.stringify(savedPrompts));
      if (action === 'reset') drawSheet();
      else button.textContent = '已保存';
    } catch { button.textContent = '本地存储不可用'; }
  }
  if (action === 'ai-copy') {
    const reference = activePacket().text;
    sheet.querySelector('.ai-reference').textContent = reference;
    const copied = await copyText('【解读要求】\n' + (promptDrafts[scene.id] ?? scene.instruction).trim() + '\n\n【当前页面数据】\n' + reference,sheet.querySelector('#ai-manual'));
    if (copied) sheet.querySelector('#ai-manual').hidden = true;
    button.textContent = copied ? '已复制提示词' : '请手动复制提示词';
  }
  if (action === 'share-copy') {
    const copied = await copyText(shareLink(),document.getElementById('share-link'));
    button.textContent = copied ? '已复制链接' : '请手动复制链接';
  }
  if (action === 'poster-save') {
    const download = document.createElement('a');
    download.href = posterUrl;
    download.download = 'IT漏洞预警.png';
    download.click();
  }
});
sheet.addEventListener('input', event => {
  if (event.target.id !== 'ai-prompt') return;
  promptDrafts[AlertReader.scenes[sceneIndex].id] = event.target.value;
  sheet.querySelector('[data-sheet="ai-copy"]').textContent = '复制提示词';
  sheet.querySelector('[data-sheet="save"]').textContent = '保存';
  sheet.querySelector('#ai-manual').hidden = true;
});

app.addEventListener('click', async event => {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const { action, value } = button.dataset;
  if (action === 'range-date') {
    const initial = button.dataset.date;
    dateDraft = { initial, edge:value, ...AlertCatalog.datePicker(initial) };
    openSheet(action,button);
    selectDateWheels(dateDraft.selection, true);
    return;
  }
  if (action === 'severity-help' || action === 'ai') {
    openSheet(action,button);
    return;
  }
  if (action === 'search' || action === 'subscribe' || action === 'comments') {
    navigate(action);
    return;
  }
  if (action === 'share') {
    if (navigator.share && location.protocol !== 'file:') {
      try { await navigator.share({ title:activePacket().title,url:shareLink() }); return; }
      catch (error) { if (error.name === 'AbortError') return; }
    }
    openSheet('share',button);
    return;
  }
  if (action === 'poster') {
    const canvas = document.createElement('canvas');
    AlertReader.paintPoster(canvas,activePacket());
    canvas.toBlob(blob => {
      if (!blob) { message('长图生成失败，请重试'); return; }
      if (posterUrl) URL.revokeObjectURL(posterUrl);
      posterUrl = URL.createObjectURL(blob);
      openSheet('poster',button);
    });
    return;
  }
  if (action === 'severity-bubble') {
    Object.assign(state,{ severity:state.severity === value ? 'all' : value, timelinePage:1 });
    render();
    const bubble = app.querySelector(`[data-action="severity-bubble"][data-value="${CSS.escape(value)}"]`);
    bubble.focus({ preventScroll:true });
    showSeverityHint(bubble);
    return;
  }
  if (action === 'back') {
    if (history.state?.back) { history.back(); return; }
    Object.assign(state,{ id:'', tab:'home', commentScope:'', context:null });
    history.replaceState({ route:route(), scroll:0 },'',routeUrl(''));
    render();
    window.scrollTo(0,0);
    return;
  }
  if (action === 'copy-feed') {
    try { await navigator.clipboard.writeText(rssLink); message('订阅链接已复制'); }
    catch { window.prompt('复制 RSS 订阅链接',rssLink); }
    return;
  }
  if (action === 'toggle-push') { await togglePush(); return; }
  if (action === 'clear-query') Object.assign(state,{ query: '', searchLimit: 0 });
  if (action === 'more-results') state.searchLimit = Number(value);
  if (action === 'category') Object.assign(state,{ category:value, timelinePage:1 });
  if (action === 'severity') Object.assign(state,{ severity:value, timelinePage:1 });
  if (action === 'timeline-page') {
    state.timelinePage = Number(value);
    render();
    const title = app.querySelector('#timeline-title');
    title.focus({ preventScroll:true });
    title.scrollIntoView({ block:'start' });
    return;
  }
  if (action === 'query') Object.assign(state,{ tab: 'search', query: value, searchLimit: 0 });
  if (action === 'detail') { pushRoute({ id:value }); return; }
  render();
  if (action === 'query') window.scrollTo(0,0);
  if (action === 'clear-query') document.getElementById('query').focus();
  if (action === 'category' || action === 'severity') {
    app.querySelector(`[data-filter="${action}"] [data-value="${CSS.escape(value)}"]`)?.focus({ preventScroll:true });
  }
});

app.addEventListener('input', event => {
  if (event.target.id === 'comment-content') state.commentDraft = event.target.value;
  if (event.target.id !== 'query') return;
  Object.assign(state,{ query: event.target.value, searchLimit: 0 });
  document.getElementById('clear-query').hidden = !state.query;
  document.getElementById('list-start').innerHTML = results(AlertCatalog.display(feed,state));
});

app.addEventListener('change', event => {
  if (event.target.id === 'comment-alert') state.commentAlert = event.target.value;
});

app.addEventListener('submit', async event => {
  if (event.target.id !== 'comment-form') return;
  event.preventDefault();
  if (state.commentBusy) return;
  state.commentBusy = true;
  const submitter = event.submitter;
  if (submitter) submitter.disabled = true;
  try {
    await channelApi('/api/comments',{ id:state.commentAlert, content:state.commentDraft });
    state.commentDraft = '';
    message('评论已提交，审核通过后公开');
  } catch (error) { message(error.message); }
  finally { state.commentBusy = false; render(); }
});

history.replaceState({ route:route(), scroll:0 },'',location.href);
history.scrollRestoration = 'manual';
window.addEventListener('popstate', event => {
  if (sheet.open) sheet.close();
  Object.assign(state,event.state?.route || { id:'', tab:'home', commentScope:'', context:null },
    { commentDraft:'' });
  if (state.tab === 'comments') state.commentAlert = state.commentScope;
  render();
  window.scrollTo(0,event.state?.scroll || 0);
});

async function refresh() {
  try {
    const response = await fetch('/api/feed', { cache: 'no-store' });
    if (!response.ok) throw new Error('feed');
    feed = await response.json();
  } catch {
    if (!feed.checkedAt) {
      try { feed = await (await fetch('/shared/snapshot.json')).json(); } catch {}
    }
  }
  await refreshComments();
  if (sheet.open && sheetKind === 'ai') {
    const reference = activePacket().text;
    const panel = sheet.querySelector('.ai-reference');
    if (panel.textContent !== reference) {
      panel.textContent = reference;
      sheet.querySelector('[data-sheet="ai-copy"]').textContent = '复制提示词';
      sheet.querySelector('#ai-manual').hidden = true;
    }
  }
  if (!sheet.open && !['query','comment-alert','comment-content'].includes(document.activeElement?.id)) render();
}

async function channelApi(path, data) {
  const response = await fetch(path, data ? { method:'POST', headers:{ 'Content-Type':'application/json' }, body:JSON.stringify(data) } : { cache:'no-store' });
  const result = await response.json();
  if (!response.ok) throw new Error(result.message || '服务暂不可用，请稍后再试');
  return result;
}

function markCommentsRead() {
  channels.readAt = Math.max(channels.readAt,...channels.items.map(item => item.approvedAt));
  channels.unread = 0;
  try { localStorage.setItem('it-warning-comments-read',String(channels.readAt)); } catch {}
}

async function refreshComments() {
  try {
    const data = await channelApi('/api/comments?after='+channels.readAt);
    Object.assign(channels,{ unread:data.unread, items:data.items });
    if (state.tab === 'comments' && !state.id && !state.commentScope) markCommentsRead();
  } catch {}
}

async function loadChannels() {
  try {
    const { pushKey, comments } = await channelApi('/api/channels');
    Object.assign(channels,{ pushKey, comments });
    if (pushKey && isSecureContext && 'PushManager' in window && 'Notification' in window && 'serviceWorker' in navigator) {
      channels.registration = await navigator.serviceWorker.register('/push-worker.js');
      const current = await channels.registration.pushManager.getSubscription();
      if (current) channels.push = (await channelApi('/api/push/status',current.toJSON())).subscribed;
    }
  } catch {}
  if (!sheet.open && !['query','comment-alert','comment-content'].includes(document.activeElement?.id)) render();
}

async function togglePush() {
  if (!channels.registration || channels.pushBusy) return;
  channels.pushBusy = true;
  try {
    const permission = channels.push || Notification.permission === 'granted' ? Promise.resolve('granted') : Notification.requestPermission();
    render();
    if (await permission !== 'granted') { message('浏览器通知未授权'); return; }
    const registration = await navigator.serviceWorker.ready;
    let subscription = await registration.pushManager.getSubscription();
    if (channels.push) {
      if (subscription) {
        await channelApi('/api/push/cancel',subscription.toJSON());
        await subscription.unsubscribe();
      }
      channels.push = false;
      message('已取消浏览器通知');
    } else {
      if (!subscription) subscription = await registration.pushManager.subscribe({ userVisibleOnly:true, applicationServerKey:channels.pushKey });
      channels.push = (await channelApi('/api/push/subscribe',subscription.toJSON())).subscribed;
      message(channels.push ? '已订阅重点预警' : '订阅暂未生效，请重试');
    }
  } catch { message('未能更新订阅，请稍后重试'); }
  finally { channels.pushBusy = false; render(); }
}

window.addEventListener('scroll', () => app.classList.toggle('has-scrolled',scrollY > 8), { passive:true });
window.addEventListener('resize', () => {
  if (!state.id && state.tab === 'home') render();
});
render();
if (!staticPreview && location.protocol !== 'file:') {
  loadChannels();
  refresh();
  setInterval(refresh,60000);
}

// ========================================
// 高校数据资源目录 - 主应用逻辑
// ========================================

let currentPage = 'home';
let currentCategory = null;
let currentAsset = null;
let currentView = 'list';
let currentFilter = 'all';
let currentSort = 'hot';
let browseAssets = [];
let wizardStep = 1;
let wizardData = {};
let adminSection = 'overview';
let myDataSection = 'permissions';
let adminCharts = {};

// ========== 导航系统 ==========
function navigate(page, sub) {
  // 隐藏所有页面
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

  currentPage = page;

  const pageEl = document.getElementById('page-' + page);
  if (pageEl) pageEl.classList.add('active');

  const navEl = document.getElementById('nav-' + page);
  if (navEl) navEl.classList.add('active');

  // 根据页面初始化内容
  switch(page) {
    case 'home': initHome(); break;
    case 'browse': initBrowse(sub); break;
    case 'search': break;
    case 'my-data': initMyData(sub); break;
    case 'admin': initAdmin(sub); break;
    case 'metric-builder': initMetricBuilder(); break;
  }
  closeAllDropdowns();
}

// ========== 用户/角色管理 ==========
function switchRole(role) {
  const users = { 
    admin: MOCK_DATA.users[0], 
    teacher: MOCK_DATA.users[1], 
    student: MOCK_DATA.users[2] 
  };
  const user = users[role];
  MOCK_DATA.currentUser = user;
  
  document.getElementById('userAvatar').textContent = user.avatar;
  document.getElementById('userNameDisplay').textContent = user.name;
  document.getElementById('dropdownUserName').textContent = user.name;
  document.getElementById('dropdownUserEmail').textContent = user.email;
  
  const badge = document.getElementById('userRoleBadge');
  badge.textContent = user.roleName;
  badge.className = 'user-role-badge';
  if (role === 'admin') badge.classList.add('role-admin');
  else if (role === 'teacher') badge.classList.add('role-teacher');
  else badge.classList.add('role-student');

  // 管理员专属元素显示/隐藏
  document.querySelectorAll('.admin-only').forEach(el => {
    el.style.display = role === 'admin' ? '' : 'none';
  });

  closeAllDropdowns();
  showToast(`已切换到${user.roleName}视角：${user.name}`, 'info');
  navigate(currentPage);
}

function toggleUserDropdown() {
  const dd = document.getElementById('userDropdown');
  dd.classList.toggle('show');
}

function closeAllDropdowns() {
  document.querySelectorAll('.user-dropdown, .dropdown-menu, .search-suggestions').forEach(d => {
    d.classList.remove('show');
  });
}

// ========== 首页 ==========
function initHome() {
  // 从收藏数据中取资产对象
  const favs = MOCK_DATA.myFavorites || [];
  const favTableAssets = favs
    .filter(f => f.assetType === 'table')
    .map(f => getAssetById(f.assetId))
    .filter(Boolean)
    .slice(0, 4);
  const favMetricAssets = favs
    .filter(f => f.assetType === 'metric')
    .map(f => getAssetById(f.assetId))
    .filter(Boolean)
    .slice(0, 4);

  renderRecommendCards('recommendTables', favTableAssets);
  renderRecommendCards('recommendMetrics', favMetricAssets);
  renderRecentVisits();
}

function renderRecommendCards(containerId, assets) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const isMetricContainer = containerId === 'recommendMetrics';
  container.innerHTML = assets.map(asset => {
    const isMetric = asset.type === 'metric';
    const iconSvg = isMetric
      ? `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`
      : `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="9" x2="9" y2="21"/></svg>`;
    return `
    <div class="asset-card ${isMetric ? 'metric-card' : 'table-card'} fade-in-up" onclick="openAssetModal('${asset.id}')">
      <div class="asset-card-top">
        <div class="asset-card-icon-wrap ${isMetric ? 'metric-icon' : 'table-icon'}">${iconSvg}</div>
        <span class="asset-type-badge ${isMetric ? 'badge-metric' : asset.subType === 'dim' ? 'badge-dim' : asset.subType === 'derived' ? 'badge-derived' : 'badge-table'}">
          ${isMetric ? '指标' : asset.subType === 'dim' ? '维度' : asset.subType === 'derived' ? '衍生' : '数据表'}
        </span>
      </div>
      <div class="asset-card-name" title="${asset.name}">${asset.name}</div>
      <div class="asset-card-desc" title="${asset.desc}">${asset.desc}</div>
      <div class="asset-card-footer">
        <span class="asset-card-update">${asset.lastUpdate || asset.updatedAt || '-'}</span>
        <span class="asset-card-freq">${asset.updateFreq || ''}</span>
      </div>
    </div>
  `}).join('');
}

function renderRecentVisits() {
  const container = document.getElementById('recentVisitList');
  if (!container) return;
  container.innerHTML = MOCK_DATA.recentVisits.map(item => `
    <div class="recent-item" onclick="openAssetDetail('${item.assetId}')">
      <div class="asset-card-icon-wrap ${item.assetType === 'metric' ? 'metric-icon' : 'table-icon'}" style="width:34px;height:34px;border-radius:8px;flex-shrink:0;">
        ${item.assetType === 'metric' 
          ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>'
          : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="9" x2="9" y2="21"/></svg>'}
      </div>
      <div>
        <div class="recent-name">${item.assetName}</div>
        <div class="recent-meta">${item.assetType === 'metric' ? '指标' : '数据表'} · ${item.visitAt}</div>
      </div>
      <div class="recent-right">
        <div>访问 ${item.visitCount} 次</div>
      </div>
    </div>
  `).join('');
}

// ========== 搜索 ==========
function handleHeroSearch(val) {
  if (!val.trim()) { hideHeroSuggestions(); return; }
  showSuggestions('heroSearchSuggestions', val);
}
function handleNavSearch(val) {
  if (!val.trim()) { hideNavSearchSuggestions(); return; }
  showSuggestions('navSearchSuggestions', val);
}
function showHeroSuggestions() {
  const val = document.getElementById('heroSearchInput').value;
  if (val.trim()) showSuggestions('heroSearchSuggestions', val);
}
function showNavSearchSuggestions() {
  const val = document.getElementById('navSearchInput').value;
  if (val.trim()) showSuggestions('navSearchSuggestions', val);
}
function hideHeroSuggestions() {
  document.getElementById('heroSearchSuggestions').classList.remove('show');
}
function hideNavSearchSuggestions() {
  document.getElementById('navSearchSuggestions').classList.remove('show');
}

function showSuggestions(containerId, query) {
  const results = searchAssets(query).slice(0, 8);
  const tables = results.filter(a => a.type === 'table').slice(0, 3);
  const metrics = results.filter(a => a.type === 'metric').slice(0, 3);
  
  let html = '';
  if (tables.length > 0) {
    html += `<div class="suggestion-group-title">数据表</div>`;
    html += tables.map(a => `
      <div class="suggestion-item" onclick="doSearch('${a.name}');closeAllDropdowns();">
        <div class="suggestion-icon table"><i class="fas fa-table"></i></div>
        <div><div style="font-size:13px;">${highlightText(a.name, query)}</div><div style="font-size:11px;color:#999;">${a.categoryPath}</div></div>
        <span class="suggestion-meta">${a.updateFreq}</span>
      </div>
    `).join('');
  }
  if (metrics.length > 0) {
    html += `<div class="suggestion-group-title">指标</div>`;
    html += metrics.map(a => `
      <div class="suggestion-item" onclick="doSearch('${a.name}');closeAllDropdowns();">
        <div class="suggestion-icon metric"><i class="fas fa-chart-line"></i></div>
        <div><div style="font-size:13px;color:#722ED1;">${highlightText(a.name, query)}</div><div style="font-size:11px;color:#999;">${a.categoryPath}</div></div>
        <span class="suggestion-meta">${a.updateFreq}</span>
      </div>
    `).join('');
  }
  if (!html) {
    html = `<div style="padding:12px;text-align:center;color:#999;font-size:12px;">未找到相关资产</div>`;
  }

  const container = document.getElementById(containerId);
  container.innerHTML = html;
  container.classList.add('show');
}

function highlightText(text, query) {
  const q = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return text.replace(new RegExp(q, 'gi'), m => `<span class="highlight">${m}</span>`);
}

function doSearch(query) {
  if (!query || !query.trim()) return;
  closeAllDropdowns();
  const results = searchAssets(query);
  document.getElementById('searchResultTitle').textContent = `"${query}" 的搜索结果`;
  document.getElementById('searchResultCount').textContent = `共找到 ${results.length} 条结果（表 ${results.filter(a=>a.type==='table').length} 个，指标 ${results.filter(a=>a.type==='metric').length} 个）`;
  
  renderSearchResults(results, query);
  navigate('search');
}

function renderSearchResults(results, query) {
  const container = document.getElementById('searchResultList');
  if (!results.length) {
    container.innerHTML = `<div class="empty-state"><div class="empty-icon"><i class="fas fa-search"></i></div><div class="empty-text">未找到相关数据资产</div><div class="empty-hint">尝试调整搜索关键词或筛选条件</div></div>`;
    return;
  }
  container.innerHTML = results.map(asset => renderAssetListCard(asset, query)).join('');
}

function applySearchFilters() {}
function doAdvancedSearch() {
  const kw = document.getElementById('advSearchKeyword').value;
  closeModal('advancedSearchModal');
  if (kw) doSearch(kw);
}
function openAdvancedSearch() { openModal('advancedSearchModal'); }

// ========== 浏览资产 ==========
function initBrowse(categoryId) {
  renderCategoryTree();
  if (categoryId) {
    selectCategory(categoryId);
  } else {
    browseAssets = MOCK_DATA.assets;
    currentCategory = null;
    const bc = document.getElementById('listBreadcrumb');
    if (bc) bc.innerHTML = `<span class="breadcrumb-current">全部资产</span>`;
    renderAssetList();
  }
}

// SVG图标库（扁平风格）
const TREE_ICONS = {
  table:    `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="9" x2="9" y2="21"/></svg>`,
  metric:   `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
  users:    `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  book:     `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
  flask:    `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6l1 9H8L9 3z"/><path d="M7 12l-3 7a1 1 0 0 0 .93 1.37h14.14A1 1 0 0 0 20 19l-3-7"/></svg>`,
  building: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,
  money:    `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,
  group:    `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="7" r="4"/><circle cx="17" cy="7" r="4"/><path d="M1 21v-2a7 7 0 0 1 7-7h8a7 7 0 0 1 7 7v2"/></svg>`,
  person:   `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  alert:    `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
  award:    `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>`,
  credit:   `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>`,
  home:     `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  list:     `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>`,
  trending: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>`,
  star:     `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  file:     `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
  bulb:     `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="9" y1="18" x2="15" y2="18"/><line x1="10" y1="22" x2="14" y2="22"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/></svg>`,
  grid:     `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,
  zap:      `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  coffee:   `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z"/></svg>`,
  tool:     `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
  bar:      `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
  box:      `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>`,
  inbox:    `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>`,
  briefcase:`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,
  handshake:`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
  target:   `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`,
};

function getCatIcon(iconKey, isRoot) {
  const size = isRoot ? 16 : 13;
  const svgStr = TREE_ICONS[iconKey] || TREE_ICONS['table'];
  return svgStr.replace(/width="14" height="14"/g, `width="${size}" height="${size}"`);
}

function renderCategoryTree() {
  const container = document.getElementById('categoryTree');
  if (!container) return;
  container.innerHTML = MOCK_DATA.categories.map(cat => renderTreeItem(cat, 0)).join('');
  // 默认展开两个一级根节点
  MOCK_DATA.categories.forEach(cat => {
    if (cat.isTableRoot || cat.isMetricRoot) {
      const childrenEl = document.getElementById('children-' + cat.id);
      const toggleEl = document.getElementById('toggle-' + cat.id);
      if (childrenEl) {
        childrenEl.classList.add('expanded');
        if (toggleEl) toggleEl.classList.add('expanded');
      }
    }
  });
}

function renderTreeItem(cat, depth) {
  const hasChildren = cat.children && cat.children.length > 0;
  const isRoot = depth === 0;
  const isMetricCat = cat.isMetricRoot || cat.id === 'CAT_METRICS' || cat.id === 'CAT_M_01' || cat.id === 'CAT_M_02' || cat.id === 'CAT_M_03' || cat.id === 'CAT_M_04' || (cat.icon === 'metric');
  const countNum = isMetricCat ? (cat.count?.metrics || 0) : (cat.count?.tables || 0);
  const countText = countNum > 0 ? `${countNum}` : '';
  const iconHtml = getCatIcon(cat.icon || (isMetricCat ? 'metric' : 'table'), isRoot);
  const rootStyle = isRoot ? 'font-weight:600;font-size:13px;' : '';
  const rootClass = isRoot ? (isMetricCat ? 'tree-root-metric' : 'tree-root-table') : '';
  
  return `
    <div class="tree-item">
      <div class="tree-item-header ${rootClass}" id="tree-${cat.id}" onclick="handleTreeClick('${cat.id}', ${hasChildren})" style="${depth > 0 ? 'padding-left:'+(16+depth*12)+'px;' : ''}${rootStyle}">
        ${hasChildren ? `<span class="tree-toggle" id="toggle-${cat.id}"><svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg></span>` : '<span style="width:14px;display:inline-block;"></span>'}
        <span class="tree-icon ${isMetricCat ? 'tree-icon-metric' : 'tree-icon-table'}">${iconHtml}</span>
        <span class="tree-label">${cat.name}</span>
        ${countText ? `<span class="tree-count ${isMetricCat ? 'tree-count-metric' : ''}">${countText}</span>` : ''}
      </div>
      ${hasChildren ? `<div class="tree-children" id="children-${cat.id}">${cat.children.map(c => renderTreeItem(c, depth + 1)).join('')}</div>` : ''}
    </div>
  `;
}

function handleTreeClick(catId, hasChildren) {
  if (hasChildren) {
    const childrenEl = document.getElementById('children-' + catId);
    const toggleEl = document.getElementById('toggle-' + catId);
    if (childrenEl) {
      const expanded = childrenEl.classList.toggle('expanded');
      if (toggleEl) toggleEl.classList.toggle('expanded', expanded);
    }
  }
  selectCategory(catId);
}

function selectCategory(catId) {
  currentCategory = catId;
  document.querySelectorAll('.tree-item-header').forEach(el => el.classList.remove('active'));
  const el = document.getElementById('tree-' + catId);
  if (el) el.classList.add('active');
  
  const cat = findCategoryById(MOCK_DATA.categories, catId);
  
  // 更新面包屑
  const bc = document.getElementById('listBreadcrumb');
  if (bc && cat) {
    bc.innerHTML = `<span onclick="selectCategory(null);" style="cursor:pointer;color:#1890FF;">全部</span><span class="breadcrumb-sep"> / </span><span class="breadcrumb-current">${cat.name}</span>`;
  }
  
  // 过滤资产 - 根节点特殊处理
  const isMetricSection = catId === 'CAT_METRICS' || (catId && catId.startsWith('CAT_M_'));
  const isTableSection = !isMetricSection; // 包含 null（全部）和数据表体系

  if (catId === 'CAT_TABLES') {
    // 数据表根节点：只显示表类资产（table），不含指标
    browseAssets = MOCK_DATA.assets.filter(a => a.type === 'table');
    const bc = document.getElementById('listBreadcrumb');
    if (bc) bc.innerHTML = `<span class="breadcrumb-current">数据表（全部）</span>`;
  } else if (catId === 'CAT_METRICS') {
    // 指标中心根节点：只显示指标
    browseAssets = MOCK_DATA.assets.filter(a => a.type === 'metric');
    const bc = document.getElementById('listBreadcrumb');
    if (bc) bc.innerHTML = `<span class="breadcrumb-current">指标中心（全部）</span>`;
  } else if (catId && catId.startsWith('CAT_M_')) {
    // 指标中心子分类：按 metricCategoryId 过滤
    browseAssets = MOCK_DATA.assets.filter(a => a.type === 'metric' && a.metricCategoryId === catId);
    const bc = document.getElementById('listBreadcrumb');
    const cat2 = findCategoryById(MOCK_DATA.categories, catId);
    if (bc && cat2) bc.innerHTML = `<span onclick="selectCategory('CAT_METRICS')" style="cursor:pointer;color:#1890FF;">指标中心</span><span class="breadcrumb-sep"> / </span><span class="breadcrumb-current">${cat2.name}</span>`;
  } else {
    // 数据表体系的子分类：只显示 table 类型（不显示指标）
    browseAssets = getAssetsByCategory(catId);
    if (!browseAssets.length) browseAssets = MOCK_DATA.assets.filter(a => a.categoryId === catId && a.type === 'table');
    else browseAssets = browseAssets.filter(a => a.type === 'table');
  }

  // 动态控制"指标"过滤Tab的显示：数据表体系下隐藏指标Tab；指标中心下隐藏数据表Tab
  const metricTab = document.querySelector('.filter-tab.metric-tab');
  const tableTab = document.querySelector('.filter-tab[onclick*="\'table\'"]');
  if (metricTab) metricTab.style.display = isMetricSection ? '' : 'none';
  if (tableTab) tableTab.style.display = isMetricSection ? 'none' : '';
  // 同步重置过滤器为"全部"
  currentFilter = 'all';
  document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
  const allTab = document.querySelector('.filter-tab[onclick*="\'all\'"]');
  if (allTab) allTab.classList.add('active');

  renderAssetList();
}

function filterAssets(type, btn) {
  currentFilter = type;
  document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderAssetList();
}

function sortAssets(type) {
  currentSort = type;
  renderAssetList();
}

function switchView(view) {
  currentView = view;
  document.getElementById('listViewBtn').classList.toggle('active', view === 'list');
  document.getElementById('gridViewBtn').classList.toggle('active', view === 'grid');
  renderAssetList();
}

function renderAssetList() {
  const container = document.getElementById('assetListBody');
  if (!container) return;

  let assets = [...browseAssets];
  if (currentFilter !== 'all') {
    assets = assets.filter(a => a.type === currentFilter);
  }
  if (currentSort === 'hot') assets.sort((a, b) => (b.hotCount || 0) - (a.hotCount || 0));
  else if (currentSort === 'update') assets.sort((a, b) => new Date(b.lastUpdate || b.updatedAt) - new Date(a.lastUpdate || a.updatedAt));
  else if (currentSort === 'name') assets.sort((a, b) => a.name.localeCompare(b.name, 'zh'));

  if (!assets.length) {
    container.innerHTML = `<div class="empty-state"><div class="empty-icon"><i class="fas fa-inbox"></i></div><div class="empty-text">该分类下暂无资产</div></div>`;
    return;
  }

  if (currentView === 'list') {
    container.innerHTML = assets.map(a => renderAssetListCard(a)).join('');
  } else {
    container.innerHTML = `<div class="asset-grid-view">${assets.map(a => renderAssetGridCard(a)).join('')}</div>`;
  }
}

function renderAssetListCard(asset, highlight) {
  const isMetric = asset.type === 'metric';
  const iconSvg = isMetric
    ? `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`
    : `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="9" x2="9" y2="21"/></svg>`;
  const badgeLabel = isMetric ? '指标' : asset.subType === 'dim' ? '维度' : asset.subType === 'derived' ? '衍生' : '数据表';
  return `
    <div class="asset-list-card ${isMetric ? 'metric-card' : 'table-card'} fade-in" id="card-${asset.id}" onclick="openAssetModal('${asset.id}')">
      <div class="asset-list-icon ${isMetric ? 'metric-icon' : 'table-icon'}">${iconSvg}</div>
      <div style="margin-right:10px;flex-shrink:0;">
        <span class="asset-type-badge ${isMetric ? 'badge-metric' : asset.subType === 'dim' ? 'badge-dim' : asset.subType === 'derived' ? 'badge-derived' : 'badge-table'}">${badgeLabel}</span>
      </div>
      <div class="asset-list-info">
        <div class="asset-list-name">${highlight ? highlightText(asset.name, highlight) : asset.name}</div>
        <div class="asset-list-desc" title="${asset.desc}">${highlight ? highlightText(asset.desc, highlight) : asset.desc}</div>
        <div class="asset-list-id">ID: ${asset.id} · ${asset.categoryPath}</div>
      </div>
      <div class="asset-list-right">
        <div class="asset-list-time">${asset.lastUpdate || asset.updatedAt || '-'}</div>
        <div style="font-size:11px;color:var(--primary);margin-top:2px;">${asset.updateFreq || ''}</div>
      </div>
    </div>
  `;
}

function renderAssetGridCard(asset) {
  const isMetric = asset.type === 'metric';
  const iconSvg = isMetric
    ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`
    : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="9" x2="9" y2="21"/></svg>`;
  return `
    <div class="asset-grid-card ${isMetric ? 'metric-card' : ''}" onclick="openAssetModal('${asset.id}')">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
        <div class="asset-card-icon-wrap ${isMetric ? 'metric-icon' : 'table-icon'}" style="width:32px;height:32px;">${iconSvg}</div>
        <span class="asset-type-badge ${isMetric ? 'badge-metric' : asset.subType === 'dim' ? 'badge-dim' : asset.subType === 'derived' ? 'badge-derived' : 'badge-table'}">
          ${isMetric ? '指标' : asset.subType === 'dim' ? '维度' : asset.subType === 'derived' ? '衍生' : '表'}
        </span>
      </div>
      <div style="font-size:13px;font-weight:600;margin-bottom:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${asset.name}</div>
      <div style="font-size:11px;color:#666;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;flex:1;">${asset.desc}</div>
      <div style="display:flex;justify-content:space-between;font-size:10px;color:#999;margin-top:8px;padding-top:8px;border-top:1px solid #f0f0f0;">
        <span>${asset.lastUpdate || '-'}</span>
        <span style="color:var(--primary);">${asset.updateFreq || ''}</span>
      </div>
    </div>
  `;
}

// ========== 资产详情弹窗 ==========
function selectAsset(assetId) {
  openAssetModal(assetId);
}

function openAssetModal(assetId) {
  currentAsset = getAssetById(assetId);
  if (!currentAsset) return;
  
  const asset = currentAsset;
  const isMetric = asset.type === 'metric';
  const isDim = !isMetric && asset.subType === 'dim';
  const isDerived = !isMetric && asset.subType === 'derived';

  // 确定头部 class 和图标 SVG
  let headerExtraClass = '';
  let iconSvg = '';
  let typeBadgeLabel = '';
  if (isMetric) {
    headerExtraClass = 'metric-header';
    iconSvg = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`;
    typeBadgeLabel = '📊 指标';
  } else if (isDim) {
    headerExtraClass = 'dim-header';
    iconSvg = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>`;
    typeBadgeLabel = '🗂 维度表';
  } else if (isDerived) {
    headerExtraClass = 'derived-header';
    iconSvg = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`;
    typeBadgeLabel = '✨ 衍生数据集';
  } else {
    headerExtraClass = '';
    iconSvg = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="9" x2="9" y2="21"/></svg>`;
    typeBadgeLabel = '📋 数据表';
  }

  // 设置弹窗头部
  const header = document.getElementById('assetDetailModalHeader');
  if (header) {
    header.className = `modal-header asset-detail-modal-header ${headerExtraClass}`;
  }
  
  // 设置图标
  const iconEl = document.getElementById('adModalIcon');
  if (iconEl) iconEl.innerHTML = iconSvg;
  
  // 标题 & ID
  const titleEl = document.getElementById('assetDetailModalTitle');
  if (titleEl) titleEl.textContent = asset.name;
  const idEl = document.getElementById('assetDetailModalId');
  if (idEl) idEl.textContent = `ID: ${asset.id}${isMetric && asset.metricId ? ' · ' + asset.metricId : ''} · ${asset.categoryPath}`;
  
  // 标签
  const tagsEl = document.getElementById('assetDetailModalTags');
  if (tagsEl) {
    const typeBadge = `<span style="padding:2px 8px;background:rgba(255,255,255,0.2);color:white;border-radius:10px;font-size:11px;border:1px solid rgba(255,255,255,0.3);">${typeBadgeLabel}</span>`;
    const extraTags = (asset.tags || []).map(tag =>
      `<span style="padding:2px 8px;background:rgba(255,255,255,0.12);color:rgba(255,255,255,0.85);border-radius:10px;font-size:10px;border:1px solid rgba(255,255,255,0.2);">${tag}</span>`
    ).join('');
    tagsEl.innerHTML = typeBadge + extraTags;
  }
  
  // 标签页
  const tabs = isMetric
    ? [['basic','基本信息'],['definition','指标定义'],['business','业务属性'],['dimensions','可用维度'],['preview','指标预览'],['lineage','数据血缘']]
    : [['basic','基本信息'],['technical','技术属性'],['business','业务属性'],['preview','数据预览'],['lineage','数据血缘']];
  
  const tabsEl = document.getElementById('assetDetailModalTabs');
  if (tabsEl) {
    tabsEl.innerHTML = tabs.map(([key, label], i) => `
      <div class="detail-modal-tab ${i===0?'active':''}" id="adtab-${asset.id}-${key}" onclick="switchAssetModalTab('${asset.id}','${key}')">${label}</div>
    `).join('');
  }
  
  // 内容区（渲染为弹窗版布局）
  const bodyEl = document.getElementById('assetDetailModalBody');
  if (bodyEl) {
    bodyEl.innerHTML = tabs.map(([key], i) => `
      <div class="detail-tab-pane ${i===0?'active':''}" id="adpane-${asset.id}-${key}">${renderTabContentModal(asset, key)}</div>
    `).join('');
  }
  
  // 底部操作按钮
  const footerEl = document.getElementById('assetDetailModalFooter');
  if (footerEl) {
    footerEl.innerHTML = renderDetailActionsModal(asset);
  }
  
  openModal('assetDetailModal');
}

function switchAssetModalTab(assetId, tabKey) {
  document.querySelectorAll(`[id^="adtab-${assetId}-"]`).forEach(t => t.classList.remove('active'));
  document.querySelectorAll(`[id^="adpane-${assetId}-"]`).forEach(p => p.classList.remove('active'));
  const t = document.getElementById(`adtab-${assetId}-${tabKey}`);
  const p = document.getElementById(`adpane-${assetId}-${tabKey}`);
  if (t) t.classList.add('active');
  if (p) p.classList.add('active');
}

function renderDetailActionsModal(asset) {
  const isMetric = asset.type === 'metric';
  if (isMetric) {
    return `
      <span style="font-size:12px;color:#999;margin-right:auto;">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="display:inline;vertical-align:middle;margin-right:3px;"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
        更新：${asset.lastUpdate || '-'}
      </span>
      <button class="btn btn-primary" onclick="openMetricExplorer('${asset.id}')">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline;vertical-align:middle;margin-right:4px;"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
        查询指标
      </button>
      <button class="btn btn-outline" onclick="openFineBI('${asset.id}')">开始分析</button>
      <button class="btn btn-ghost" onclick="openApplyPermission('${asset.id}')">申请 API</button>
    `;
  }
  return `
    <span style="font-size:12px;color:#999;margin-right:auto;">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="display:inline;vertical-align:middle;margin-right:3px;"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
      更新：${asset.lastUpdate || '-'} · ${asset.updateFreq || ''}
    </span>
    <button class="btn btn-primary" onclick="openDataPreview('${asset.id}')">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline;vertical-align:middle;margin-right:4px;"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
      查看数据
    </button>
    <button class="btn btn-outline" onclick="openFineBI('${asset.id}')">开始分析</button>
    <button class="btn btn-ghost" onclick="openApplyPermission('${asset.id}')">申请 API</button>
    <button class="btn btn-ghost" onclick="">更多</button>
  `;
}

function renderTabContentModal(asset, tabName) {
  const isMetric = asset.type === 'metric';
  const titleMap = {
    basic: '基本信息', technical: '技术属性', business: '业务属性',
    preview: isMetric ? '指标预览' : '数据预览', lineage: '数据血缘',
    definition: '指标定义', dimensions: '可用维度'
  };
  const titleCls = isMetric ? 'metric-title' : '';
  const inner = renderTabContent(asset, tabName);
  return `
    <div class="detail-info-card">
      <div class="detail-info-card-title ${titleCls}">${titleMap[tabName] || tabName}</div>
      ${inner}
    </div>
  `;
}

function openAssetDetail(assetId) {
  openAssetModal(assetId);
}

function renderAssetDetail(asset) {
  const isMetric = asset.type === 'metric';
  const tabs = isMetric ? 
    ['basic', 'definition', 'business', 'dimensions', 'preview', 'lineage'] :
    ['basic', 'technical', 'business', 'preview', 'lineage'];
  const tabNames = isMetric ?
    { basic: '基本信息', definition: '指标定义', business: '业务属性', dimensions: '可用维度', preview: '指标预览', lineage: '数据血缘' } :
    { basic: '基本信息', technical: '技术属性', business: '业务属性', preview: '数据预览', lineage: '数据血缘' };

  const stars = Math.round(asset.hotScore || 0);
  const starsHtml = '★'.repeat(stars) + '☆'.repeat(5 - stars);

  return `
    <div class="detail-header">
      <div style="display:flex;align-items:flex-start;gap:8px;margin-bottom:8px;">
        <span style="font-size:20px;">${isMetric ? '📈' : '🗃'}</span>
        <div style="flex:1;min-width:0;">
          <div class="detail-asset-name">${asset.name}</div>
          <div style="display:flex;gap:6px;align-items:center;margin-top:4px;flex-wrap:wrap;">
            <span class="asset-type-badge ${isMetric ? 'badge-metric' : asset.subType === 'dim' ? 'badge-dim' : asset.subType === 'derived' ? 'badge-derived' : 'badge-table'}">
              ${isMetric ? '📊 指标' : asset.subType === 'dim' ? '🗂 维度表' : asset.subType === 'derived' ? '✨ 衍生数据集' : '📋 基础表'}
            </span>
            <span style="font-size:11px;color:#FAAD14;">${starsHtml}</span>
            <span style="font-size:11px;color:#999;">${asset.hotScore}/5</span>
          </div>
        </div>
      </div>
      <div class="detail-asset-id">ID: ${asset.id} ${isMetric ? '· ' + asset.metricId : ''}</div>
      <div style="margin-top:8px;display:flex;flex-wrap:wrap;gap:4px;">
        ${(asset.tags || []).map(tag => `<span style="padding:1px 6px;background:${tag.includes('隐私') ? '#FFF1F0' : tag.includes('热门') ? '#FFF7E6' : '#F0F5FF'};color:${tag.includes('隐私') ? '#F5222D' : tag.includes('热门') ? '#FA8C16' : '#1890FF'};border-radius:10px;font-size:10px;border:1px solid ${tag.includes('隐私') ? '#FFCCC7' : tag.includes('热门') ? '#FFD591' : '#91D5FF'};">${tag}</span>`).join('')}
      </div>
    </div>
    <div class="detail-tabs">
      ${tabs.map(t => `<div class="detail-tab" id="tab-${asset.id}-${t}" onclick="switchDetailTab('${asset.id}','${t}')">${tabNames[t]}</div>`).join('')}
    </div>
    <div class="detail-tab-content" style="flex:1;overflow-y:auto;">
      ${tabs.map(t => `<div class="detail-tab-pane" id="pane-${asset.id}-${t}">${renderTabContent(asset, t)}</div>`).join('')}
    </div>
    <div class="detail-actions">
      ${renderDetailActions(asset)}
    </div>
  `;
}

function switchDetailTab(assetId, tabName) {
  document.querySelectorAll(`[id^="tab-${assetId}-"]`).forEach(t => t.classList.remove('active'));
  document.querySelectorAll(`[id^="pane-${assetId}-"]`).forEach(p => p.classList.remove('active'));
  const tabEl = document.getElementById(`tab-${assetId}-${tabName}`);
  const paneEl = document.getElementById(`pane-${assetId}-${tabName}`);
  if (tabEl) tabEl.classList.add('active');
  if (paneEl) paneEl.classList.add('active');
}

function renderTabContent(asset, tabName) {
  if (asset.type === 'metric') return renderMetricTab(asset, tabName);
  return renderTableTab(asset, tabName);
}

function renderTableTab(asset, tab) {
  switch(tab) {
    case 'basic':
      return `
        <div class="info-row"><span class="info-label">所属主题</span><span class="info-value">${asset.categoryPath}</span></div>
        <div class="info-row"><span class="info-label">更新频率</span><span class="info-value">${asset.updateFreq}</span></div>
        <div class="info-row"><span class="info-label">最后更新</span><span class="info-value">${asset.lastUpdate || '-'}</span></div>
        <div class="info-row"><span class="info-label">创建时间</span><span class="info-value">${asset.createdAt || '-'}</span></div>
        <div class="info-divider"></div>
        <div style="font-size:12px;font-weight:500;margin-bottom:8px;">简述</div>
        <div style="font-size:12px;color:#666;line-height:1.7;margin-bottom:12px;">${asset.desc}</div>
        <div style="font-size:12px;font-weight:500;margin-bottom:8px;">数据应用场景</div>
        <div style="font-size:12px;color:#666;line-height:1.7;">${asset.usageScenario || '-'}</div>
        ${asset.hasPrivacy ? '<div class="privacy-warning"><i class="fas fa-exclamation-triangle"></i> 该表包含个人隐私数据，访问记录将被审计</div>' : ''}
      `;
    case 'technical':
      return `
        <div class="info-row"><span class="info-label">字段数量</span><span class="info-value">${asset.fieldCount} 个字段</span></div>
        <div class="info-row"><span class="info-label">数据行数</span><span class="info-value">${asset.rowCount}</span></div>
        <div class="info-row"><span class="info-label">时间粒度</span><span class="info-value">${asset.timeGranularity || '-'}</span></div>
        <div class="info-row"><span class="info-label">数据格式</span><span class="info-value"><code style="background:#f5f5f5;padding:1px 4px;border-radius:2px;font-size:11px;">${asset.dataFormat || '-'}</code></span></div>
        <div class="info-row"><span class="info-label">数据源系统</span><span class="info-value">${asset.dataSource || '-'}</span></div>
        <div class="info-row"><span class="info-label">存储位置</span><span class="info-value" style="font-family:monospace;font-size:11px;word-break:break-all;">${asset.storageLocation || '-'}</span></div>
        <div class="info-row"><span class="info-label">数据生命周期</span><span class="info-value">${asset.retention || '-'}</span></div>
        ${asset.subType === 'derived' && asset.processingLogic ? `
          <div class="info-divider"></div>
          <div style="font-size:12px;font-weight:500;margin-bottom:8px;">加工逻辑</div>
          <div style="font-size:12px;color:#666;line-height:1.7;">${asset.processingLogic}</div>
          ${asset.sourceTables ? `<div style="margin-top:8px;font-size:12px;font-weight:500;">来源数据表</div>
            <div style="margin-top:6px;display:flex;flex-wrap:wrap;gap:4px;">${asset.sourceTables.map(t=>`<span style="padding:2px 8px;background:#F0F5FF;border:1px solid #91D5FF;border-radius:4px;font-size:11px;color:#1890FF;cursor:pointer;">${t}</span>`).join('')}</div>` : ''}
        ` : ''}
        ${asset.subType === 'dim' && asset.usedByTables ? `
          <div class="info-divider"></div>
          <div style="font-size:12px;font-weight:500;margin-bottom:8px;">被以下数据表使用</div>
          <div style="display:flex;flex-wrap:wrap;gap:4px;">${asset.usedByTables.map(t=>`<span style="padding:2px 8px;background:#F0F5FF;border:1px solid #91D5FF;border-radius:4px;font-size:11px;color:#1890FF;cursor:pointer;">${t}</span>`).join('')}</div>
        ` : ''}
      `;
    case 'business':
      return `
        <div class="info-row"><span class="info-label">维护单位</span><span class="info-value">${asset.owner || '-'}</span></div>
        <div class="info-row"><span class="info-label">联系邮箱</span><span class="info-value"><a href="mailto:${asset.ownerContact}">${asset.ownerContact || '-'}</a></span></div>
        <div class="info-row"><span class="info-label">联系电话</span><span class="info-value">${asset.ownerPhone || '-'}</span></div>
        <div class="info-row"><span class="info-label">适用对象</span><span class="info-value">${asset.accessLevel === 'school' ? '全校' : asset.accessLevel === 'college' ? '学院级' : '部门级'}</span></div>
        ${asset.businessRules ? `
          <div class="info-divider"></div>
          <div style="font-size:12px;font-weight:500;margin-bottom:8px;">业务规则说明</div>
          <div style="font-size:12px;color:#666;line-height:1.7;background:#F9FBFF;border-left:3px solid #1890FF;padding:8px 12px;border-radius:0 4px 4px 0;">${asset.businessRules}</div>
        ` : ''}
        ${asset.hasPrivacy ? `<div class="privacy-warning" style="margin-top:12px;"><i class="fas fa-lock"></i> 包含个人隐私数据，访问需额外审批</div>` : ''}
      `;
    case 'preview':
      if (!asset.userHasAccess) {
        return `
          <div class="alert-no-access">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px;"><i class="fas fa-lock" style="color:#FA8C16;font-size:20px;"></i><strong style="font-size:14px;">需要申请权限</strong></div>
            <p style="font-size:12px;color:#666;margin-bottom:12px;">您暂无权限查看该数据资产的详细数据，请申请"数据查询"权限后方可访问。</p>
            <button class="btn btn-primary btn-sm" onclick="openApplyPermission('${asset.id}')"><i class="fas fa-paper-plane"></i> 申请权限</button>
          </div>
        `;
      }
      if (!asset.previewData) return '<div style="font-size:12px;color:#999;text-align:center;padding:24px;">暂无数据预览</div>';
      return `
        ${asset.hasPrivacy ? '<div class="privacy-warning" style="margin-bottom:12px;"><i class="fas fa-exclamation-triangle"></i> 该表包含学生隐私数据，访问记录将被审计</div>' : ''}
        <div style="display:flex;gap:8px;margin-bottom:10px;align-items:center;">
          <input type="text" style="flex:1;height:28px;border:1px solid #D9D9D9;border-radius:4px;padding:0 8px;font-size:12px;" placeholder="快速搜索...">
          <button class="btn btn-ghost btn-sm"><i class="fas fa-filter"></i> 过滤</button>
        </div>
        <div class="preview-table-wrap">
          <table class="preview-table">
            <thead><tr>${asset.previewData.columns.map((col, i) => `<th>${col}<span class="col-type-icon">${asset.previewData.types[i] || ''}</span></th>`).join('')}</tr></thead>
            <tbody>${asset.previewData.rows.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody>
          </table>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;">
          <span style="font-size:11px;color:#999;">显示前 ${asset.previewData.rows.length} 行，共约 ${asset.rowCount}</span>
          <div style="display:flex;gap:6px;">
            <button class="btn btn-ghost btn-sm"><i class="fas fa-download"></i> CSV</button>
            <button class="btn btn-ghost btn-sm"><i class="fas fa-file-excel"></i> Excel</button>
          </div>
        </div>
      `;
    case 'lineage':
      return renderLineageTab(asset);
    default:
      return '';
  }
}

function renderMetricTab(asset, tab) {
  switch(tab) {
    case 'basic':
      return `
        <div class="info-row"><span class="info-label">指标ID</span><span class="info-value" style="font-family:monospace;font-size:11px;">${asset.metricId}</span></div>
        <div class="info-row"><span class="info-label">所属主题</span><span class="info-value">${asset.categoryPath}</span></div>
        <div class="info-row"><span class="info-label">更新频率</span><span class="info-value">${asset.updateFreq}</span></div>
        <div class="info-row"><span class="info-label">最后更新</span><span class="info-value">${asset.lastUpdate || '-'}</span></div>
        <div class="info-row"><span class="info-label">创建时间</span><span class="info-value">${asset.createdAt || '-'}</span></div>
        <div class="info-divider"></div>
        <div style="font-size:12px;font-weight:500;margin-bottom:8px;">指标业务定义</div>
        <div style="font-size:12px;color:#333;line-height:1.8;background:#F9F0FF;border-left:3px solid #722ED1;padding:10px 12px;border-radius:0 4px 4px 0;">${asset.businessDef}</div>
        <div style="font-size:12px;font-weight:500;margin-top:12px;margin-bottom:8px;">应用场景</div>
        <div style="font-size:12px;color:#666;line-height:1.7;">${asset.usageScenario}</div>
      `;
    case 'definition':
      return `
        <div style="font-size:12px;font-weight:500;margin-bottom:8px;">基础数据表</div>
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;background:#F0F5FF;padding:8px 12px;border-radius:4px;cursor:pointer;" onclick="openAssetDetail('${asset.baseTable}')">
          <i class="fas fa-table" style="color:#1890FF;"></i>
          <span style="font-size:12px;color:#1890FF;font-weight:500;">${asset.baseTableName}</span>
          <i class="fas fa-external-link-alt" style="font-size:10px;color:#999;margin-left:auto;"></i>
        </div>
        ${asset.relatedTables && asset.relatedTables.length > 0 ? `
          <div style="font-size:12px;font-weight:500;margin-bottom:8px;">关联维度表</div>
          <div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:12px;">${asset.relatedTables.map(t => {
            const tbl = MOCK_DATA.assets.find(a => a.id === t);
            return `<span style="padding:2px 8px;background:#F0F5FF;border:1px solid #91D5FF;border-radius:4px;font-size:11px;color:#1890FF;cursor:pointer;" onclick="openAssetDetail('${t}')">${tbl ? tbl.name : t}</span>`;
          }).join('')}</div>
        ` : ''}
        <div style="font-size:12px;font-weight:500;margin-bottom:8px;">计算规则</div>
        <div class="formula-preview">
          <div class="formula-title">📐 计算公式</div>
          ${asset.name} =<br>
          <span style="color:#722ED1;font-weight:bold;">&nbsp;&nbsp;${asset.formula}</span>
        </div>
        ${asset.keyFields ? `
          <div style="font-size:12px;font-weight:500;margin-top:12px;margin-bottom:8px;">关键字段说明</div>
          ${asset.keyFields.map(f => `
            <div style="display:flex;gap:8px;padding:6px 0;border-bottom:1px solid #f5f5f5;font-size:12px;">
              <code style="background:#f5f5f5;padding:1px 6px;border-radius:2px;color:#722ED1;white-space:nowrap;">${f.name}</code>
              <span style="color:#666;">${f.desc}</span>
            </div>
          `).join('')}
        ` : ''}
        <div style="font-size:12px;font-weight:500;margin-top:12px;margin-bottom:8px;">维度推导规则</div>
        <div style="font-size:12px;color:#666;margin-bottom:8px;">系统自动推导该指标支持的维度，您可以按以下维度切分指标数据：</div>
        <div class="dim-tags">${(asset.dimensions || []).map((d, i) => `<span class="dim-tag dim-tag-${i%4} active" title="来自：${d.table}">${d.name}</span>`).join('')}</div>
      `;
    case 'business':
      return `
        <div class="info-row"><span class="info-label">维护单位</span><span class="info-value">${asset.owner}</span></div>
        <div class="info-row"><span class="info-label">维护负责人</span><span class="info-value">${asset.ownerPerson || '-'}</span></div>
        <div class="info-row"><span class="info-label">联系邮箱</span><span class="info-value"><a href="mailto:${asset.ownerContact}">${asset.ownerContact}</a></span></div>
        <div class="info-row"><span class="info-label">联系电话</span><span class="info-value">${asset.ownerPhone}</span></div>
        <div class="info-row"><span class="info-label">更新频率</span><span class="info-value">${asset.updateFreq}</span></div>
        <div class="info-divider"></div>
        <div style="font-size:12px;font-weight:500;margin-bottom:6px;">数据实时性说明</div>
        <div style="font-size:12px;color:#666;line-height:1.7;">${asset.timeliness || '-'}</div>
        <div style="font-size:12px;font-weight:500;margin-top:12px;margin-bottom:6px;">应用场景详述</div>
        <div style="font-size:12px;color:#666;line-height:1.7;">${asset.usageScenario}</div>
      `;
    case 'dimensions':
      return `
        <div style="font-size:12px;color:#666;margin-bottom:12px;">系统自动分析基础表的维度关联，推导该指标支持以下维度切分：</div>
        ${(asset.dimensions || []).map((d, i) => `
          <div style="border:1px solid #E6F0FF;border-radius:4px;padding:10px 12px;margin-bottom:8px;background:white;">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px;">
              <span class="dim-tag dim-tag-${i%4} active">${d.name}</span>
              <span style="font-size:11px;color:#999;">${d.memberCount}</span>
            </div>
            <div style="font-size:11px;color:#999;">来自：<span style="color:#1890FF;cursor:pointer;">${d.table}</span></div>
          </div>
        `).join('')}
        <div style="font-size:11px;color:#999;margin-top:8px;padding:8px;background:#F9FBFF;border-radius:4px;"><i class="fas fa-info-circle" style="color:#1890FF;margin-right:4px;"></i>以上维度由系统自动推导，您可以在"查询指标"功能中灵活组合这些维度进行分析</div>
      `;
    case 'preview':
      if (!asset.userHasAccess) {
        return `<div class="alert-no-access"><div style="display:flex;align-items:center;gap:8px;margin-bottom:10px;"><i class="fas fa-lock" style="color:#FA8C16;font-size:20px;"></i><strong>需要申请权限</strong></div><p style="font-size:12px;color:#666;margin-bottom:12px;">您暂无权限查看该指标数据，请申请相关权限。</p><button class="btn btn-primary btn-sm" onclick="openApplyPermission('${asset.id}')">申请权限</button></div>`;
      }
      if (!asset.previewData) return '<div style="font-size:12px;color:#999;text-align:center;padding:24px;">暂无预览数据</div>';
      return `
        <div style="font-size:12px;color:#666;margin-bottom:10px;">预览维度：<strong>${asset.previewData.dimension}</strong></div>
        <div class="preview-table-wrap">
          <table class="preview-table">
            <thead><tr>${asset.previewData.columns.map(col => `<th>${col}</th>`).join('')}</tr></thead>
            <tbody>${asset.previewData.rows.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody>
          </table>
        </div>
        <div style="margin-top:10px;font-size:11px;color:#999;">以上为默认维度预览，点击"查询指标"可自定义维度和时间范围进行完整分析</div>
      `;
    case 'lineage':
      return renderLineageTab(asset);
    default: return '';
  }
}

function renderLineageTab(asset) {
  const upstream = asset.upstream || [];
  const downstream = asset.downstream || [];
  return `
    <div style="font-size:12px;font-weight:500;margin-bottom:10px;">
      <i class="fas fa-stream" style="color:#1890FF;margin-right:6px;"></i>数据流向图
    </div>
    <div class="lineage-graph">
      <div class="lineage-flow">
        ${upstream.map(u => `<div class="lineage-node">${u}</div><div class="lineage-arrow">→</div>`).join('')}
        <div class="lineage-node current">${asset.name}</div>
        ${downstream.map(d => `<div class="lineage-arrow">→</div><div class="lineage-node ${asset.type === 'metric' ? 'metric' : ''}" style="${d.includes('指标') ? 'border-color:#D3ADF7;color:#722ED1;' : ''}">${d}</div>`).join('')}
      </div>
    </div>
    <div style="margin-top:12px;display:grid;grid-template-columns:1fr 1fr;gap:8px;">
      <div>
        <div style="font-size:11px;font-weight:600;color:#666;margin-bottom:6px;"><i class="fas fa-arrow-up" style="color:#52C41A;margin-right:4px;"></i>上游来源 (${upstream.length})</div>
        ${upstream.map(u => `<div style="font-size:11px;color:#333;padding:4px 0;border-bottom:1px solid #f5f5f5;">${u}</div>`).join('') || '<div style="font-size:11px;color:#999;">无上游来源</div>'}
      </div>
      <div>
        <div style="font-size:11px;font-weight:600;color:#666;margin-bottom:6px;"><i class="fas fa-arrow-down" style="color:#1890FF;margin-right:4px;"></i>下游使用 (${downstream.length})</div>
        ${downstream.map(d => `<div style="font-size:11px;color:#333;padding:4px 0;border-bottom:1px solid #f5f5f5;">${d}</div>`).join('') || '<div style="font-size:11px;color:#999;">无下游使用</div>'}
      </div>
    </div>
  `;
}

function renderDetailActions(asset) {
  const isMetric = asset.type === 'metric';
  if (isMetric) {
    return `
      <button class="btn btn-primary btn-sm" onclick="openMetricExplorer('${asset.id}')"><i class="fas fa-search-plus"></i> 查询指标</button>
      <button class="btn btn-primary btn-sm" onclick="openFineBI('${asset.name}')"><i class="fas fa-chart-area"></i> 开始分析</button>
      <button class="btn btn-outline btn-sm" onclick="openApplyPermission('${asset.id}')"><i class="fas fa-plug"></i> 申请API</button>
    `;
  }
  return `
    <button class="btn btn-primary btn-sm" onclick="openDataPreview('${asset.id}')"><i class="fas fa-eye"></i> 查看数据</button>
    <button class="btn btn-primary btn-sm" onclick="openFineBI('${asset.name}')"><i class="fas fa-chart-area"></i> 分析</button>
    <button class="btn btn-outline btn-sm" onclick="openApplyPermission('${asset.id}')"><i class="fas fa-plug"></i> 申请API</button>
    <div class="dropdown-wrap">
      <button class="btn btn-ghost btn-sm" onclick="toggleDropdown('moreMenu-${asset.id}')"><i class="fas fa-ellipsis-h"></i> 更多</button>
      <div class="dropdown-menu" id="moreMenu-${asset.id}">
        <div class="dropdown-menu-item" onclick="showToast('已添加到收藏','success');closeAllDropdowns()"><i class="fas fa-star"></i> 添加到收藏</div>
        <div class="dropdown-menu-item" onclick="closeAllDropdowns()"><i class="fas fa-chart-bar"></i> 查看使用统计</div>
        <div class="dropdown-menu-item" onclick="switchDetailTab('${asset.id}','lineage');closeAllDropdowns()"><i class="fas fa-stream"></i> 查看数据血缘</div>
      </div>
    </div>
  `;
}

function toggleDropdown(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const wasShown = el.classList.contains('show');
  closeAllDropdowns();
  if (!wasShown) el.classList.add('show');
}

// ========== 指标查询器 ==========
function openMetricExplorer(assetId) {
  const asset = getAssetById(assetId);
  if (!asset) return;
  
  document.getElementById('metricExplorerTitle').textContent = asset.name + ' · 查询分析';
  document.getElementById('metricExplorerBody').innerHTML = renderMetricExplorer(asset);
  openModal('metricExplorerModal');
}

function renderMetricExplorer(asset) {
  const dims = asset.dimensions || [];
  return `
    <div style="background:#F9FBFF;border-radius:6px;padding:16px;margin-bottom:0;border:1px solid #E6F0FF;">
      <div style="font-size:13px;font-weight:600;color:#722ED1;margin-bottom:16px;"><i class="fas fa-sliders-h" style="margin-right:6px;"></i>查询条件设置</div>
      
      <div style="margin-bottom:14px;">
        <div class="form-label" style="font-size:12px;">按维度分析</div>
        <div class="dim-checkboxes">
          ${dims.map((d, i) => `
            <label class="dim-checkbox-item">
              <input type="checkbox" id="mex-dim-${i}" ${i < 2 ? 'checked' : ''}>
              ${d.name}
            </label>
          `).join('')}
        </div>
      </div>
      
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:14px;">
        <div>
          <div class="form-label" style="font-size:12px;">学期范围</div>
          <select class="form-control" style="height:32px;font-size:12px;">
            <option>2025-2026 第一学期（秋）</option>
            <option>2024-2025 第二学期（春）</option>
            <option>2024-2025 第一学期（秋）</option>
            <option>最近3个学期</option>
          </select>
        </div>
        <div>
          <div class="form-label" style="font-size:12px;">排序方式</div>
          <select class="form-control" style="height:32px;font-size:12px;">
            <option>按指标值降序</option>
            <option>按指标值升序</option>
            <option>按维度名称</option>
          </select>
        </div>
      </div>
      
      <div style="display:flex;gap:8px;">
        <button class="btn btn-primary" onclick="runMetricQuery('${asset.id}')" style="flex:1;"><i class="fas fa-play"></i> 执行查询</button>
        <button class="btn btn-ghost" onclick="document.getElementById('mexResult-${asset.id}').innerHTML=''"><i class="fas fa-redo"></i> 重置</button>
      </div>
    </div>
    
    <div id="mexResult-${asset.id}" style="margin-top:16px;"></div>
  `;
}

function runMetricQuery(assetId) {
  const asset = getAssetById(assetId);
  if (!asset || !asset.previewData) return;
  
  const resultEl = document.getElementById('mexResult-' + assetId);
  resultEl.innerHTML = `<div style="text-align:center;padding:20px;"><div class="loading-spinner"></div><div style="font-size:12px;color:#999;margin-top:8px;">正在查询...</div></div>`;
  
  setTimeout(() => {
    const rows = asset.previewData.rows;
    const cols = asset.previewData.columns;
    
    resultEl.innerHTML = `
      <div style="font-size:13px;font-weight:600;margin-bottom:12px;"><i class="fas fa-table" style="color:#722ED1;margin-right:6px;"></i>查询结果</div>
      <div class="preview-table-wrap" style="max-height:200px;margin-bottom:12px;">
        <table class="query-result-table">
          <thead><tr>${cols.map(c => `<th>${c}</th>`).join('')}</tr></thead>
          <tbody>${rows.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
        <span style="font-size:11px;color:#999;">共 ${rows.length} 条结果</span>
        <div style="display:flex;gap:6px;">
          <button class="btn btn-ghost btn-sm" onclick="showToast('正在导出CSV...','info')"><i class="fas fa-download"></i> 导出CSV</button>
          <button class="btn btn-ghost btn-sm" onclick="showToast('已跳转到明细数据','info')"><i class="fas fa-search-plus"></i> 查看明细</button>
        </div>
      </div>
      <div style="margin-top:12px;height:180px;background:#F9FBFF;border:1px solid #E6F0FF;border-radius:4px;display:flex;align-items:center;justify-content:center;">
        <canvas id="mexChart-${assetId}" width="700" height="160"></canvas>
      </div>
    `;
    
    // 渲染图表
    setTimeout(() => renderMetricChart(assetId, asset), 100);
  }, 800);
}

function renderMetricChart(assetId, asset) {
  const canvas = document.getElementById('mexChart-' + assetId);
  if (!canvas || !asset.previewData) return;
  const ctx = canvas.getContext('2d');
  const rows = asset.previewData.rows;
  const labels = rows.map(r => r[0]);
  const values = rows.map(r => {
    const v = r[r.length - 2];
    return parseFloat(String(v).replace('%', '')) || 0;
  });
  
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: asset.name,
        data: values,
        backgroundColor: 'rgba(114,46,209,0.6)',
        borderColor: '#722ED1',
        borderWidth: 1,
        borderRadius: 3
      }]
    },
    options: {
      responsive: false,
      plugins: { legend: { display: false } },
      scales: {
        y: { beginAtZero: true, grid: { color: '#f0f0f0' } },
        x: { grid: { display: false } }
      }
    }
  });
}

// ========== 数据预览模态框 ==========
function openDataPreview(assetId) {
  const asset = getAssetById(assetId);
  if (!asset) return;
  
  document.getElementById('dataPreviewTitle').textContent = asset.name + ' · 数据预览';
  
  if (!asset.userHasAccess) {
    document.getElementById('dataPreviewBody').innerHTML = `
      <div class="alert-no-access">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px;"><i class="fas fa-lock" style="color:#FA8C16;font-size:24px;"></i><strong style="font-size:16px;">需要申请权限</strong></div>
        <p style="font-size:13px;color:#666;margin-bottom:16px;">您暂无权限查看该数据资产的详细数据，请申请"数据查询"权限后方可访问。</p>
        <button class="btn btn-primary" onclick="closeModal('dataPreviewModal');openApplyPermission('${asset.id}')"><i class="fas fa-paper-plane"></i> 申请权限</button>
      </div>
    `;
  } else if (!asset.previewData) {
    document.getElementById('dataPreviewBody').innerHTML = '<div style="text-align:center;padding:32px;color:#999;">暂无数据预览</div>';
  } else {
    document.getElementById('dataPreviewBody').innerHTML = `
      ${asset.hasPrivacy ? '<div class="alert alert-warning"><i class="fas fa-exclamation-triangle alert-icon"></i> 该表包含学生隐私数据，您的访问行为将被记录审计</div>' : ''}
      <div style="display:flex;gap:8px;margin-bottom:12px;align-items:center;flex-wrap:wrap;">
        <input type="text" style="flex:1;min-width:200px;height:32px;border:1px solid #D9D9D9;border-radius:4px;padding:0 12px;font-size:13px;" placeholder="快速搜索学生号、姓名...">
        <select class="sort-select" style="height:32px;">
          <option>全部学院</option><option>计算机学院</option><option>电子工程学院</option><option>数学学院</option>
        </select>
        <select class="sort-select" style="height:32px;">
          <option>全部年级</option><option>2024级</option><option>2023级</option><option>2022级</option>
        </select>
      </div>
      <div class="preview-table-wrap" style="max-height:400px;">
        <table class="preview-table">
          <thead><tr>${asset.previewData.columns.map((col, i) => `<th>${col}<span class="col-type-icon">${asset.previewData.types[i]||''}</span></th>`).join('')}</tr></thead>
          <tbody>${asset.previewData.rows.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px;flex-wrap:wrap;gap:8px;">
        <span style="font-size:12px;color:#999;">显示前 ${asset.previewData.rows.length} 行，总计约 ${asset.rowCount}</span>
        <div style="display:flex;gap:8px;">
          <button class="btn btn-ghost btn-sm" onclick="showToast('正在导出CSV...','info')"><i class="fas fa-download"></i> 导出 CSV</button>
          <button class="btn btn-ghost btn-sm" onclick="showToast('正在导出Excel...','info')"><i class="fas fa-file-excel"></i> 导出 Excel</button>
        </div>
      </div>
    `;
  }
  openModal('dataPreviewModal');
}

function openFineBI(assetName) {
  document.getElementById('fineBIAssetName').textContent = '📊 ' + assetName;
  openModal('fineBIModal');
}

// ========== 权限申请流程 ==========
let applyStep = 1;
let applyType = '';
let applyAssetId = '';

function openApplyPermission(assetId) {
  applyAssetId = assetId;
  applyStep = 1;
  applyType = '';
  renderApplyStep();
  openModal('applyPermModal');
}

function renderApplyStep() {
  const asset = getAssetById(applyAssetId);
  if (!asset) return;
  
  // 步骤条
  const steps = ['选择申请类型', '填写申请信息', '确认申请', '提交成功'];
  let stepsHtml = `<div class="steps-bar" style="margin-bottom:0;padding:0 0 16px;">`;
  steps.forEach((s, i) => {
    const stepNum = i + 1;
    let cls = '';
    if (stepNum < applyStep) cls = 'completed';
    else if (stepNum === applyStep) cls = 'active';
    stepsHtml += `<div class="step-item ${cls}">
      <div class="step-circle">${stepNum < applyStep ? '<i class="fas fa-check"></i>' : stepNum}</div>
      <div class="step-label">${s}</div>
    </div>`;
    if (i < steps.length - 1) stepsHtml += '';
  });
  stepsHtml += '</div>';
  
  document.getElementById('applyPermTitle').textContent = applyStep < 4 ? `权限申请 · ${asset.name} - 第${applyStep}步：${steps[applyStep-1]}` : '权限申请 · 申请已提交';

  switch(applyStep) {
    case 1: renderApplyStep1(stepsHtml, asset); break;
    case 2: renderApplyStep2(stepsHtml, asset); break;
    case 3: renderApplyStep3(stepsHtml, asset); break;
    case 4: renderApplyStep4(stepsHtml, asset); break;
  }
}

function renderApplyStep1(stepsHtml, asset) {
  document.getElementById('applyPermBody').innerHTML = `
    ${stepsHtml}
    <div style="font-size:13px;color:#666;margin-bottom:16px;">请选择您需要的数据访问类型：</div>
    <div class="apply-type-cards">
      <div class="apply-type-card ${applyType==='query' ? 'selected' : ''}" onclick="selectApplyType('query')">
        <div class="apply-type-icon">🔍</div>
        <div class="apply-type-name">数据查询</div>
        <div class="apply-type-desc">在应用中直接查询该表/指标的数据</div>
        <div class="apply-type-scene">适用：学生查看学业信息，教职工查看相关业务数据</div>
        ${applyType==='query' ? '<div style="margin-top:8px;color:#1890FF;font-size:12px;"><i class="fas fa-check-circle"></i> 已选择</div>' : ''}
      </div>
      <div class="apply-type-card ${applyType==='analysis' ? 'selected' : ''}" onclick="selectApplyType('analysis')">
        <div class="apply-type-icon">📊</div>
        <div class="apply-type-name">自助分析</div>
        <div class="apply-type-desc">使用 FineBI 进行二次加工和分析</div>
        <div class="apply-type-scene">适用：学院管理员进行学业分析、学院发展规划等</div>
        ${applyType==='analysis' ? '<div style="margin-top:8px;color:#1890FF;font-size:12px;"><i class="fas fa-check-circle"></i> 已选择</div>' : ''}
      </div>
      <div class="apply-type-card ${applyType==='api' ? 'selected' : ''}" onclick="selectApplyType('api')">
        <div class="apply-type-icon">🔌</div>
        <div class="apply-type-name">API 接口</div>
        <div class="apply-type-desc">业务系统通过 API 接口调用该数据</div>
        <div class="apply-type-scene">适用：学工系统获取预警数据、教务系统同步成绩等</div>
        ${applyType==='api' ? '<div style="margin-top:8px;color:#1890FF;font-size:12px;"><i class="fas fa-check-circle"></i> 已选择</div>' : ''}
      </div>
    </div>
  `;
  document.getElementById('applyPermFooter').innerHTML = `
    <button class="btn btn-ghost" onclick="closeModal('applyPermModal')">取消</button>
    <button class="btn btn-primary" onclick="if(applyType){applyStep=2;renderApplyStep();}else{showToast('请选择申请类型','warning');}">下一步 <i class="fas fa-arrow-right"></i></button>
  `;
}

function selectApplyType(type) {
  applyType = type;
  renderApplyStep1('', getAssetById(applyAssetId));
  // 重新渲染
  const steps = ['选择申请类型', '填写申请信息', '确认申请', '提交成功'];
  let stepsHtml = `<div class="steps-bar" style="margin-bottom:0;padding:0 0 16px;">`;
  steps.forEach((s, i) => {
    const stepNum = i + 1;
    let cls = stepNum < applyStep ? 'completed' : (stepNum === applyStep ? 'active' : '');
    stepsHtml += `<div class="step-item ${cls}"><div class="step-circle">${stepNum < applyStep ? '<i class="fas fa-check"></i>' : stepNum}</div><div class="step-label">${s}</div></div>`;
  });
  stepsHtml += '</div>';
  renderApplyStep1(stepsHtml, getAssetById(applyAssetId));
}

function renderApplyStep2(stepsHtml, asset) {
  const isApi = applyType === 'api';
  const isAnalysis = applyType === 'analysis';
  
  let formHtml = '';
  if (applyType === 'query' || isAnalysis) {
    formHtml = `
      <div class="form-group"><div class="form-label">使用期限 <span class="required">*</span></div>
        <select class="form-control"><option>1个月</option><option>3个月</option><option selected>6个月</option><option>1年</option></select></div>
      <div class="form-group"><div class="form-label">使用目的 <span class="required">*</span></div>
        <textarea class="form-control" rows="3" placeholder="请简述您需要查询该数据的业务目的..."></textarea></div>
      ${isAnalysis ? `<div class="form-group"><div class="form-label">申请部门/学院 <span class="required">*</span></div>
        <select class="form-control"><option>计算机学院</option><option>电子工程学院</option><option>数学学院</option><option>数据治理中心</option></select></div>
        <div class="form-group"><div class="form-label">申请人身份 <span class="required">*</span></div>
        <select class="form-control"><option>学院管理员</option><option>教师</option><option>学生</option></select></div>` : ''}
      <div class="form-group"><div class="form-label">预期查询频率</div>
        <select class="form-control"><option>每天</option><option>每周</option><option>每月</option></select></div>
      ${asset.hasPrivacy ? `<div class="form-group"><label style="display:flex;align-items:center;gap:8px;font-size:13px;cursor:pointer;"><input type="checkbox"> 我需要查看个人隐私信息（需额外审批）</label></div>` : ''}
      <div class="form-group"><div class="form-label">其他备注</div>
        <textarea class="form-control" rows="2" placeholder="可选，补充说明..."></textarea></div>
    `;
  } else {
    formHtml = `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
        <div class="form-group"><div class="form-label">应用系统名称 <span class="required">*</span></div>
          <input class="form-control" placeholder="如：学工管理系统"></div>
        <div class="form-group"><div class="form-label">系统归属部门 <span class="required">*</span></div>
          <select class="form-control"><option>教务处</option><option>学生工作部</option><option>宿管部</option><option>科研院</option><option>就业指导中心</option></select></div>
      </div>
      <div class="form-group"><div class="form-label">API使用目的 <span class="required">*</span></div>
        <textarea class="form-control" rows="3" placeholder="如：定期获取学生学业预警信息，用于及时发现和帮扶学业困难学生"></textarea></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
        <div class="form-group"><div class="form-label">预期每日调用次数 <span class="required">*</span></div>
          <input class="form-control" type="number" placeholder="如：50"></div>
        <div class="form-group"><div class="form-label">单次最大数据量</div>
          <select class="form-control"><option>10万条</option><option>100万条</option><option>自定义</option></select></div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
        <div class="form-group"><div class="form-label">技术联系人 <span class="required">*</span></div>
          <input class="form-control" placeholder="技术负责人姓名"></div>
        <div class="form-group"><div class="form-label">联系人邮箱 <span class="required">*</span></div>
          <input class="form-control" type="email" placeholder="tech@university.edu.cn"></div>
      </div>
      <div class="form-group"><div class="form-label">联系人电话 <span class="required">*</span></div>
        <input class="form-control" type="tel" placeholder="如：010-12345678"></div>
      <div class="form-group"><label style="display:flex;align-items:center;gap:8px;font-size:13px;cursor:pointer;"><input type="checkbox" checked> 需要开发文档和示例代码</label></div>
    `;
  }

  document.getElementById('applyPermBody').innerHTML = `${stepsHtml}${formHtml}`;
  document.getElementById('applyPermFooter').innerHTML = `
    <button class="btn btn-ghost" onclick="applyStep=1;renderApplyStep()"><i class="fas fa-arrow-left"></i> 上一步</button>
    <button class="btn btn-ghost" onclick="closeModal('applyPermModal')">取消</button>
    <button class="btn btn-primary" onclick="applyStep=3;renderApplyStep()">下一步 <i class="fas fa-arrow-right"></i></button>
  `;
}

function renderApplyStep3(stepsHtml, asset) {
  const typeMap = { query: '数据查询', analysis: '自助分析（FineBI）', api: 'API接口' };
  document.getElementById('applyPermBody').innerHTML = `
    ${stepsHtml}
    <div class="summary-box">
      <div class="summary-row"><span class="summary-label">申请资产</span><span class="summary-value"><strong>${asset.name}</strong></span></div>
      <div class="summary-row"><span class="summary-label">资产类型</span><span class="summary-value">${asset.type === 'metric' ? '📊 指标' : '📋 数据表'}</span></div>
      <div class="summary-row"><span class="summary-label">申请类型</span><span class="summary-value">${typeMap[applyType]}</span></div>
      <div class="summary-row"><span class="summary-label">使用期限</span><span class="summary-value">6个月</span></div>
      <div class="summary-row"><span class="summary-label">申请时间</span><span class="summary-value">2026-04-07</span></div>
      <div class="summary-row"><span class="summary-label">申请人</span><span class="summary-value">${MOCK_DATA.currentUser.name} · ${MOCK_DATA.currentUser.department}</span></div>
    </div>
    <a href="#" style="font-size:12px;color:#1890FF;display:block;text-align:right;margin-top:6px;" onclick="applyStep=2;renderApplyStep()">✏️ 修改申请信息</a>
    <div class="alert alert-warning" style="margin-top:12px;">
      <i class="fas fa-info-circle alert-icon"></i>
      <div>
        <div>您的申请将被发送给 <strong>${asset.owner}</strong> 进行审批</div>
        <div style="margin-top:4px;font-size:12px;">通常在 2-3 个工作日内完成审批</div>
        ${asset.hasPrivacy && applyType === 'query' ? '<div style="margin-top:4px;font-size:12px;color:#820014;">⚠️ 您的申请涉及个人隐私数据，将需要校级管理员双重审批，预计 5-7 个工作日</div>' : ''}
      </div>
    </div>
  `;
  document.getElementById('applyPermFooter').innerHTML = `
    <button class="btn btn-ghost" onclick="applyStep=2;renderApplyStep()"><i class="fas fa-arrow-left"></i> 上一步</button>
    <button class="btn btn-ghost" onclick="closeModal('applyPermModal')">取消</button>
    <button class="btn btn-primary" onclick="applyStep=4;renderApplyStep()"><i class="fas fa-paper-plane"></i> 提交申请</button>
  `;
}

function renderApplyStep4(stepsHtml, asset) {
  const appNo = 'APP-2026-04-07-' + Math.floor(Math.random() * 900 + 100);
  document.getElementById('applyPermBody').innerHTML = `
    ${stepsHtml}
    <div class="success-banner"><i class="fas fa-check-circle" style="font-size:24px;"></i><div><div>申请已提交成功！</div><div style="font-size:13px;font-weight:400;margin-top:2px;">申请编号：#${appNo}</div></div></div>
    <div style="font-size:13px;color:#666;line-height:1.8;margin-bottom:16px;">
      <div>✅ 您的权限申请已成功提交</div>
      <div>📧 系统将发送邮件通知申请进度</div>
      <div>⏱ 预期审批时间：2-3 个工作日</div>
    </div>
    <div style="display:flex;flex-direction:column;gap:8px;">
      <a style="color:#1890FF;font-size:13px;cursor:pointer;" onclick="closeModal('applyPermModal');navigate('my-data','requests')"><i class="fas fa-clipboard-list"></i> 查看申请进度</a>
      <a style="color:#1890FF;font-size:13px;cursor:pointer;" onclick="closeModal('applyPermModal')"><i class="fas fa-arrow-left"></i> 返回资产详情</a>
    </div>
  `;
  document.getElementById('applyPermFooter').innerHTML = `
    <button class="btn btn-primary" onclick="closeModal('applyPermModal')">完成</button>
  `;
}

// ========== 我的数据中心 ==========
function initMyData(sub) {
  const section = sub || myDataSection || 'permissions';
  switchMyData(section);
}

function switchMyData(section) {
  myDataSection = section;
  document.querySelectorAll('.my-data-nav-item').forEach(n => n.classList.remove('active'));
  const navEl = document.getElementById('mydata-nav-' + section);
  if (navEl) navEl.classList.add('active');
  
  const content = document.getElementById('myDataContent');
  if (!content) return;
  
  switch(section) {
    case 'permissions': content.innerHTML = renderMyPermissions(); break;
    case 'requests': content.innerHTML = renderMyRequests(); break;
    case 'favorites': content.innerHTML = renderMyFavorites(); break;
    case 'recommendations': content.innerHTML = renderMyRecommendations(); break;
  }
}

function renderMyPermissions() {
  const perms = MOCK_DATA.myPermissions;
  const expiringCount = perms.filter(p => p.status === 'expiring').length;
  return `
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;flex-wrap:wrap;gap:8px;">
      <div><div style="font-size:18px;font-weight:600;">我的权限</div>
        <div style="font-size:12px;color:#999;margin-top:4px;">已授权资产 ${perms.length} 个 | <span style="color:#F5222D;font-weight:500;">即将过期 ${expiringCount} 个</span></div></div>
      <div style="display:flex;gap:6px;">
        <button class="btn btn-ghost btn-sm filter-tab active" onclick="this.parentNode.querySelectorAll('button').forEach(b=>b.classList.remove('active'));this.classList.add('active')">全部</button>
        <button class="btn btn-ghost btn-sm filter-tab" onclick="this.parentNode.querySelectorAll('button').forEach(b=>b.classList.remove('active'));this.classList.add('active')">数据表</button>
        <button class="btn btn-ghost btn-sm filter-tab" onclick="this.parentNode.querySelectorAll('button').forEach(b=>b.classList.remove('active'));this.classList.add('active')">指标</button>
      </div>
    </div>
    <div class="data-table-wrap">
      <table class="data-table">
        <thead><tr><th>资产名称</th><th>资产类型</th><th>权限类型</th><th>授权时间</th><th>有效期至</th><th>剩余天数</th><th>操作</th></tr></thead>
        <tbody>
          ${perms.map(p => `
            <tr class="${p.status === 'expiring' ? 'expiring' : ''}">
              <td><a style="color:#1890FF;cursor:pointer;" onclick="openAssetDetail('${p.assetId}')">${p.assetName}</a></td>
              <td><span class="asset-type-badge ${p.assetType === 'metric' ? 'badge-metric' : 'badge-table'}">${p.assetType === 'metric' ? '指标' : '表'}</span></td>
              <td><span class="perm-badge ${p.permType === '数据查询' ? 'perm-query' : p.permType === '自助分析' ? 'perm-analysis' : 'perm-api'}">${p.permType}</span></td>
              <td>${p.grantedAt}</td>
              <td>${p.expireAt}</td>
              <td style="font-weight:${p.remainDays < 15 ? '600' : '400'};color:${p.remainDays < 15 ? '#F5222D' : '#333'};">${p.remainDays} 天</td>
              <td style="display:flex;gap:4px;">
                <button class="btn btn-outline btn-sm" onclick="openRenewModal('${p.assetName}')">续期</button>
                <button class="btn btn-ghost btn-sm">详情</button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function openRenewModal(assetName) {
  document.getElementById('renewAssetName').textContent = assetName;
  openModal('renewModal');
}

function renderMyRequests() {
  const reqs = MOCK_DATA.myRequests;
  const pending = reqs.filter(r => r.status === 'pending').length;
  const approved = reqs.filter(r => r.status === 'approved').length;
  const rejected = reqs.filter(r => r.status === 'rejected').length;
  
  const statusBadge = (s) => {
    const map = {
      pending: ['status-pending', '⏳ 待审核'],
      approved: ['status-approved', '✓ 已批准'],
      rejected: ['status-rejected', '✕ 已拒绝'],
      cancelled: ['status-cancelled', '已取消']
    };
    const [cls, label] = map[s] || ['status-cancelled', s];
    return `<span class="status-badge ${cls}">${label}</span>`;
  };
  
  return `
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;flex-wrap:wrap;gap:8px;">
      <div><div style="font-size:18px;font-weight:600;">我的申请</div>
        <div style="font-size:12px;color:#999;margin-top:4px;">待审核 <span style="color:#FA8C16;font-weight:500;">${pending}</span> 个 | 已批准 <span style="color:#52C41A;font-weight:500;">${approved}</span> 个 | 已拒绝 <span style="color:#F5222D;font-weight:500;">${rejected}</span> 个</div></div>
    </div>
    <div class="data-table-wrap">
      <table class="data-table">
        <thead><tr><th>申请编号</th><th>资产名称</th><th>申请类型</th><th>状态</th><th>申请时间</th><th>审批时间</th><th>操作</th></tr></thead>
        <tbody>
          ${reqs.map(r => `
            <tr>
              <td style="font-family:monospace;font-size:11px;">${r.id}</td>
              <td><a style="color:#1890FF;cursor:pointer;" onclick="openAssetDetail('${r.assetId}')">${r.assetName}</a></td>
              <td>${r.requestType}</td>
              <td>${statusBadge(r.status)}</td>
              <td>${r.requestAt}</td>
              <td>${r.approvedAt || '-'}</td>
              <td style="display:flex;gap:4px;">
                <button class="btn btn-ghost btn-sm" onclick="openRequestDetail('${r.id}')">查看详情</button>
                ${r.status === 'pending' ? `<button class="btn btn-ghost btn-sm" style="color:#F5222D;border-color:#FFA39E;" onclick="showToast('申请已撤销','success')">撤销</button>` : ''}
                ${r.status === 'rejected' ? `<button class="btn btn-outline btn-sm" onclick="openApplyPermission('${r.assetId}')">重新申请</button>` : ''}
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function openRequestDetail(reqId) {
  const req = MOCK_DATA.myRequests.find(r => r.id === reqId);
  if (!req) return;
  const asset = getAssetById(req.assetId);
  const statusMap = { pending: '⏳ 待审核', approved: '✓ 已批准', rejected: '✕ 已拒绝', cancelled: '已取消' };
  
  document.getElementById('requestDetailBody').innerHTML = `
    <div class="summary-box" style="margin-bottom:12px;">
      <div class="summary-row"><span class="summary-label">申请编号</span><span class="summary-value" style="font-family:monospace;">${req.id}</span></div>
      <div class="summary-row"><span class="summary-label">申请资产</span><span class="summary-value">${req.assetName}</span></div>
      <div class="summary-row"><span class="summary-label">申请类型</span><span class="summary-value">${req.requestType}</span></div>
      <div class="summary-row"><span class="summary-label">申请状态</span><span class="summary-value">${statusMap[req.status]}</span></div>
      <div class="summary-row"><span class="summary-label">申请时间</span><span class="summary-value">${req.requestAt}</span></div>
      <div class="summary-row"><span class="summary-label">审批时间</span><span class="summary-value">${req.approvedAt || '待审批'}</span></div>
      <div class="summary-row"><span class="summary-label">审批人</span><span class="summary-value">${req.approver || '待审批'}</span></div>
    </div>
    ${req.approverComment ? `<div style="font-size:12px;font-weight:500;margin-bottom:6px;">审批意见</div><div class="approval-quote">${req.approverComment}<div class="quote-author">— ${req.approver}</div></div>` : ''}
    ${req.rejectReason ? `<div style="font-size:12px;font-weight:500;margin-bottom:6px;color:#F5222D;">拒绝原因</div><div class="alert alert-error"><i class="fas fa-times-circle alert-icon"></i><div>${req.rejectReason}</div></div>` : ''}
  `;
  openModal('requestDetailModal');
}

function renderMyFavorites() {
  const favs = MOCK_DATA.myFavorites;
  if (!favs.length) {
    return `<div class="empty-state"><div class="empty-icon"><i class="fas fa-star"></i></div><div class="empty-text">您还没有收藏任何资产</div><div class="empty-hint">可以在浏览时收藏常用的数据资产</div><button class="btn btn-primary" onclick="navigate('browse')">去浏览资产</button></div>`;
  }
  return `
    <div style="font-size:18px;font-weight:600;margin-bottom:16px;">我的收藏 <span style="font-size:14px;font-weight:400;color:#999;">(${favs.length})</span></div>
    <div class="favorites-grid">
      ${favs.map(f => `
        <div class="fav-card" onclick="openAssetDetail('${f.assetId}')">
          <button class="fav-remove" onclick="event.stopPropagation();showToast('已移除收藏','success')" title="移除收藏">×</button>
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px;">
            <div class="asset-card-icon-wrap ${f.assetType === 'metric' ? 'metric-icon' : 'table-icon'}" style="width:32px;height:32px;border-radius:8px;flex-shrink:0;">${f.assetType === 'metric' ? '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>' : '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="9" x2="9" y2="21"/></svg>'}</div>
            <div style="flex:1;min-width:0;">
              <div style="font-size:14px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${f.assetName}</div>
              <span class="asset-type-badge ${f.assetType === 'metric' ? 'badge-metric' : 'badge-table'}">${f.assetType === 'metric' ? '指标' : '表'}</span>
            </div>
          </div>
          <div style="font-size:12px;color:#666;margin-bottom:8px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${f.desc}</div>
          ${f.note ? `<div style="font-size:11px;color:#FA8C16;background:#FFF7E6;padding:4px 8px;border-radius:4px;">📌 ${f.note}</div>` : ''}
          <div style="font-size:11px;color:#999;margin-top:8px;">收藏于 ${f.favAt}</div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderMyRecommendations() {
  const recs = MOCK_DATA.myRecommendations;
  return `
    <div style="font-size:18px;font-weight:600;margin-bottom:8px;">推荐给我</div>
    <div style="font-size:12px;color:#999;margin-bottom:16px;">基于您的访问历史和使用习惯智能推荐</div>
    <div class="favorites-grid">
      ${recs.map(r => `
        <div class="fav-card" onclick="openAssetDetail('${r.assetId}')">
          <div style="font-size:11px;color:#999;margin-bottom:8px;padding:4px 6px;background:#F9FBFF;border-radius:4px;">${r.reason}</div>
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
            <div class="asset-card-icon-wrap ${r.assetType === 'metric' ? 'metric-icon' : 'table-icon'}" style="width:32px;height:32px;border-radius:8px;flex-shrink:0;">${r.assetType === 'metric' ? '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>' : '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="9" x2="9" y2="21"/></svg>'}</div>
            <div style="flex:1;min-width:0;">
              <div style="font-size:14px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${r.assetName}</div>
              <span class="asset-type-badge ${r.assetType === 'metric' ? 'badge-metric' : 'badge-table'}">${r.assetType === 'metric' ? '指标' : '表'}</span>
            </div>
          </div>
          <div style="font-size:12px;color:#666;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${r.desc}</div>
          <div style="display:flex;gap:6px;margin-top:10px;">
            <button class="btn btn-primary btn-sm" style="flex:1;" onclick="event.stopPropagation();openAssetDetail('${r.assetId}')">查看详情</button>
            <button class="btn btn-ghost btn-sm" onclick="event.stopPropagation();showToast('已标记不感兴趣','info')">不感兴趣</button>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

// ========== 管理后台 ==========
function initAdmin(sub) {
  const section = sub || adminSection || 'overview';
  switchAdmin(section);
}

function switchAdmin(section) {
  adminSection = section;
  document.querySelectorAll('.admin-nav-item').forEach(n => n.classList.remove('active'));
  const navEl = document.getElementById('admin-nav-' + section);
  if (navEl) navEl.classList.add('active');
  
  const content = document.getElementById('adminContent');
  if (!content) return;
  
  switch(section) {
    case 'overview': content.innerHTML = renderAdminOverview(); setTimeout(initAdminCharts, 100); break;
    case 'access': content.innerHTML = renderAdminAccess(); setTimeout(initAccessCharts, 100); break;
    case 'query': content.innerHTML = renderAdminQuery(); break;
    case 'api': content.innerHTML = renderAdminAPI(); break;
    case 'permission': content.innerHTML = renderAdminPermission(); setTimeout(initPermCharts, 100); break;
    case 'privacy': content.innerHTML = renderAdminPrivacy(); break;
    case 'metrics': content.innerHTML = renderAdminMetrics(); break;
  }
}

function renderAdminOverview() {
  const stats = MOCK_DATA.adminStats.overview;
  return `
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;flex-wrap:wrap;gap:8px;">
      <div style="font-size:18px;font-weight:600;">使用概览</div>
      <select class="sort-select" style="height:32px;">
        <option>最近30天</option><option>最近7天</option><option>最近90天</option><option>按学期</option>
      </select>
    </div>
    <div class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-number">${stats.totalVisits.toLocaleString()}</div>
        <div class="kpi-label">总访问次数</div>
        <div class="kpi-trend trend-up"><i class="fas fa-arrow-up"></i> +${stats.totalVisitsTrend}% 较上月</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-number">${stats.dailyActiveUsers.toLocaleString()}</div>
        <div class="kpi-label">日活跃用户数</div>
        <div class="kpi-trend trend-up"><i class="fas fa-arrow-up"></i> +${stats.dailyActiveUsersTrend}% 较上月</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-number">${stats.apiCalls.toLocaleString()}</div>
        <div class="kpi-label">API调用总次数</div>
        <div class="kpi-trend trend-down"><i class="fas fa-arrow-down"></i> ${stats.apiCallsTrend}% 较上月</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-number">${stats.permRequests}</div>
        <div class="kpi-label">权限申请总数</div>
        <div class="kpi-trend trend-up"><i class="fas fa-arrow-up"></i> +${stats.permRequestsTrend}% 较上月</div>
      </div>
    </div>
    <div class="chart-grid">
      <div class="chart-card"><div class="chart-title"><i class="fas fa-chart-line" style="color:#1890FF;margin-right:6px;"></i>访问趋势（近30天）</div><div class="chart-container"><canvas id="visitTrendChart"></canvas></div></div>
      <div class="chart-card"><div class="chart-title"><i class="fas fa-chart-pie" style="color:#722ED1;margin-right:6px;"></i>使用方式分布</div><div class="chart-container"><canvas id="usageTypeChart"></canvas></div></div>
    </div>
    <div class="chart-card full-width" style="margin-bottom:20px;"><div class="chart-title"><i class="fas fa-fire" style="color:#FA541C;margin-right:6px;"></i>资产热度排行 Top 10</div><div class="chart-container tall"><canvas id="topAssetsChart"></canvas></div></div>
  `;
}

function initAdminCharts() {
  const stats = MOCK_DATA.adminStats;
  
  // 访问趋势折线图
  const vtCtx = document.getElementById('visitTrendChart');
  if (vtCtx) {
    new Chart(vtCtx, {
      type: 'line',
      data: {
        labels: stats.visitTrend.map(d => d.date),
        datasets: [{ label: '日访问量', data: stats.visitTrend.map(d => d.visits), borderColor: '#1890FF', backgroundColor: 'rgba(24,144,255,0.08)', fill: true, tension: 0.3, pointRadius: 2 }]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, grid: { color: '#f0f0f0' } }, x: { grid: { display: false }, ticks: { maxTicksLimit: 10 } } } }
    });
  }
  
  // 使用方式饼图
  const utCtx = document.getElementById('usageTypeChart');
  if (utCtx) {
    new Chart(utCtx, {
      type: 'doughnut',
      data: {
        labels: stats.usageTypeDistribution.map(d => d.type),
        datasets: [{ data: stats.usageTypeDistribution.map(d => d.value), backgroundColor: stats.usageTypeDistribution.map(d => d.color) }]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { font: { size: 11 } } } } }
    });
  }
  
  // 热度排行柱状图
  const taCtx = document.getElementById('topAssetsChart');
  if (taCtx) {
    const topAssets = stats.topAssets;
    new Chart(taCtx, {
      type: 'bar',
      data: {
        labels: topAssets.map(a => a.name),
        datasets: [{ label: '访问次数', data: topAssets.map(a => a.visits), backgroundColor: topAssets.map(a => a.type === 'metric' ? 'rgba(114,46,209,0.7)' : 'rgba(24,144,255,0.7)'), borderRadius: 4 }]
      },
      options: { responsive: true, maintainAspectRatio: false, indexAxis: 'y', plugins: { legend: { display: false } }, scales: { x: { grid: { color: '#f0f0f0' } }, y: { grid: { display: false }, ticks: { font: { size: 11 } } } } }
    });
  }
}

function renderAdminAccess() {
  return `
    <div style="font-size:18px;font-weight:600;margin-bottom:20px;">数据访问分析</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px;">
      <div class="chart-card"><div class="chart-title">访问来源分析（按使用方式）</div><div class="chart-container"><canvas id="accessSourceChart"></canvas></div></div>
      <div class="chart-card"><div class="chart-title">用户身份分布</div><div class="chart-container"><canvas id="userRoleChart"></canvas></div></div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
      <div class="chart-card"><div class="chart-title">学院使用分布</div><div class="chart-container"><canvas id="collegeUsageChart"></canvas></div></div>
      <div class="chart-card"><div class="chart-title">访问时段分析（当日）</div><div class="chart-container"><canvas id="hourlyChart"></canvas></div></div>
    </div>
  `;
}

function initAccessCharts() {
  // 访问来源堆积柱
  const asCtx = document.getElementById('accessSourceChart');
  if (asCtx) {
    const labels = ['4-01', '4-02', '4-03', '4-04', '4-05', '4-06', '4-07'];
    new Chart(asCtx, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          { label: '数据查询', data: [580,520,580,350,380,650,420], backgroundColor: 'rgba(24,144,255,0.7)', stack: 's' },
          { label: 'FineBI分析', data: [380,340,380,280,310,450,280], backgroundColor: 'rgba(114,46,209,0.7)', stack: 's' },
          { label: 'API调用', data: [180,160,180,120,130,200,150], backgroundColor: 'rgba(82,196,26,0.7)', stack: 's' }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { font: { size: 10 } } } }, scales: { y: { beginAtZero: true, stacked: true, grid: { color: '#f0f0f0' } }, x: { stacked: true, grid: { display: false } } } }
    });
  }
  
  const urCtx = document.getElementById('userRoleChart');
  if (urCtx) {
    new Chart(urCtx, {
      type: 'bar',
      data: {
        labels: ['学生', '教师', '学院管理员', '职能部门', '校级决策者'],
        datasets: [{ label: '活跃用户', data: [580, 310, 185, 120, 40], backgroundColor: ['rgba(24,144,255,0.7)','rgba(82,196,26,0.7)','rgba(114,46,209,0.7)','rgba(250,140,22,0.7)','rgba(245,34,45,0.7)'], borderRadius: 3 }]
      },
      options: { responsive: true, maintainAspectRatio: false, indexAxis: 'y', plugins: { legend: { display: false } }, scales: { x: { grid: { color: '#f0f0f0' } }, y: { grid: { display: false } } } }
    });
  }
  
  const cuCtx = document.getElementById('collegeUsageChart');
  if (cuCtx) {
    new Chart(cuCtx, {
      type: 'bar',
      data: {
        labels: ['计算机学院', '电子工程学院', '经济管理学院', '数学学院', '物理学院', '生命学院', '招生办', '教务处'],
        datasets: [{ label: '访问次数', data: [3800, 2900, 4200, 2100, 1800, 1500, 1200, 2800], backgroundColor: 'rgba(24,144,255,0.7)', borderRadius: 3 }]
      },
      options: { responsive: true, maintainAspectRatio: false, indexAxis: 'y', plugins: { legend: { display: false } }, scales: { x: { grid: { color: '#f0f0f0' } }, y: { grid: { display: false }, ticks: { font: { size: 10 } } } } }
    });
  }
  
  const hCtx = document.getElementById('hourlyChart');
  if (hCtx) {
    new Chart(hCtx, {
      type: 'line',
      data: {
        labels: Array.from({length: 24}, (_, i) => i + ':00'),
        datasets: [{ label: '访问量', data: [5,3,2,1,2,8,45,120,210,280,320,385,420,380,340,290,250,180,120,80,45,30,18,10], borderColor: '#1890FF', backgroundColor: 'rgba(24,144,255,0.08)', fill: true, tension: 0.4, pointRadius: 2 }]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, grid: { color: '#f0f0f0' } }, x: { grid: { display: false }, ticks: { maxTicksLimit: 8 } } } }
    });
  }
}

function renderAdminQuery() {
  const qp = MOCK_DATA.adminStats.queryPerformance;
  return `
    <div style="font-size:18px;font-weight:600;margin-bottom:20px;">数据查询监控</div>
    <div class="chart-card" style="margin-bottom:16px;">
      <div class="chart-title">查询性能分析</div>
      <div class="data-table-wrap">
        <table class="data-table">
          <thead><tr><th>资产名称</th><th>平均响应时间</th><th>95%ile响应时间</th><th>查询次数</th><th>操作</th></tr></thead>
          <tbody>
            ${qp.map(q => `
              <tr class="${q.slow ? 'slow-query' : ''}">
                <td><a style="color:#1890FF;cursor:pointer;">${q.name}</a>${q.slow ? ' <span class="status-badge status-rejected" style="font-size:10px;">⚠️ 性能告警</span>' : ''}</td>
                <td style="color:${q.slow ? '#F5222D' : '#333'};font-weight:${q.slow ? '600' : '400'};">${q.avgTime}</td>
                <td style="color:${q.slow ? '#F5222D' : '#333'};">${q.p95Time}</td>
                <td>${q.queryCount.toLocaleString()}</td>
                <td style="display:flex;gap:4px;"><button class="btn btn-ghost btn-sm">详情</button>${q.slow ? `<button class="btn btn-outline btn-sm">优化建议</button>` : ''}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
    <div class="chart-card">
      <div class="chart-title">慢查询告警</div>
      <div class="alert alert-error" style="margin-bottom:8px;"><i class="fas fa-exclamation-triangle alert-icon"></i><div><div style="font-weight:500;">严重告警：招生录取数据表平均响应38秒</div><div style="font-size:11px;margin-top:4px;">建议检查索引配置和数据分区策略 · 2026-04-07 11:30</div></div></div>
      <div class="alert alert-warning"><i class="fas fa-exclamation-circle alert-icon"></i><div><div style="font-weight:500;">中等告警：各学院毕业率统计95%ile响应5.2秒</div><div style="font-size:11px;margin-top:4px;">建议优化JOIN查询逻辑 · 2026-04-07 10:45</div></div></div>
    </div>
  `;
}

function renderAdminAPI() {
  const callers = MOCK_DATA.adminStats.apiCallers;
  return `
    <div style="font-size:18px;font-weight:600;margin-bottom:20px;">API调用监控</div>
    <div class="chart-card" style="margin-bottom:16px;">
      <div class="chart-title">API调用者统计</div>
      <div class="data-table-wrap">
        <table class="data-table">
          <thead><tr><th>应用系统</th><th>所属部门</th><th>调用次数</th><th>平均响应</th><th>错误率</th><th>最后调用时间</th><th>操作</th></tr></thead>
          <tbody>
            ${callers.map(c => `
              <tr>
                <td><strong>${c.name}</strong></td>
                <td>${c.dept}</td>
                <td>${c.calls.toLocaleString()}</td>
                <td>${c.avgTime}</td>
                <td><span style="color:${parseFloat(c.errorRate)>1?'#F5222D':'#52C41A'};">${c.errorRate}</span></td>
                <td style="font-size:11px;">${c.lastCall}</td>
                <td><button class="btn btn-ghost btn-sm">详情</button></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
    <div class="chart-card">
      <div class="chart-title">API调用趋势（近7天）</div>
      <div class="chart-container"><canvas id="apiTrendChart"></canvas></div>
    </div>
  `;
}

function renderAdminPermission() {
  const ps = MOCK_DATA.adminStats.permissionStats;
  return `
    <div style="font-size:18px;font-weight:600;margin-bottom:20px;">权限申请与审批统计</div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-bottom:16px;">
      <div class="kpi-card"><div class="kpi-number" style="font-size:22px;">1.5天</div><div class="kpi-label">平均审批耗时</div></div>
      <div class="kpi-card" style="border-color:#FFCCC7;background:#FFF1F0;"><div class="kpi-number" style="font-size:22px;color:#F5222D;">${ps.overdueCount}</div><div class="kpi-label">超期未审批申请</div></div>
      <div class="kpi-card"><div class="kpi-number" style="font-size:22px;">285</div><div class="kpi-label">本月申请总数</div></div>
    </div>
    <div style="display:grid;grid-template-columns:2fr 1fr;gap:16px;margin-bottom:16px;">
      <div class="chart-card"><div class="chart-title">申请趋势（近7天）</div><div class="chart-container"><canvas id="permTrendChart"></canvas></div></div>
      <div class="chart-card"><div class="chart-title">申请类型分布</div><div class="chart-container"><canvas id="permTypeChart"></canvas></div></div>
    </div>
    <div class="chart-card">
      <div class="chart-title">高频申请资产</div>
      <div class="data-table-wrap">
        <table class="data-table">
          <thead><tr><th>资产名称</th><th>申请次数</th><th>批准次数</th><th>拒绝次数</th><th>通过率</th><th>通过率图示</th></tr></thead>
          <tbody>
            ${ps.topRequestedAssets.map(a => `
              <tr>
                <td><span class="asset-type-badge ${a.type === 'metric' ? 'badge-metric' : 'badge-table'}">${a.type === 'metric' ? '指标' : '表'}</span> ${a.name}</td>
                <td>${a.requestCount}</td>
                <td style="color:#52C41A;">${a.approvedCount}</td>
                <td style="color:#F5222D;">${a.rejectedCount}</td>
                <td><strong>${a.approvalRate}</strong></td>
                <td style="width:120px;"><div class="progress-bar-wrap"><div class="progress-bar-fill success" style="width:${a.approvalRate}"></div></div></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function initPermCharts() {
  const ptCtx = document.getElementById('permTrendChart');
  if (ptCtx) {
    new Chart(ptCtx, {
      type: 'bar',
      data: {
        labels: ['4-01','4-02','4-03','4-04','4-05','4-06','4-07'],
        datasets: [
          { label: '新增申请', data: [12,8,15,6,10,18,9], backgroundColor: 'rgba(24,144,255,0.7)', stack: 's' },
          { label: '已批准', data: [10,7,13,5,9,15,0], backgroundColor: 'rgba(82,196,26,0.7)', stack: 's' },
          { label: '已拒绝', data: [1,1,2,0,1,2,0], backgroundColor: 'rgba(245,34,45,0.7)', stack: 's' }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { font: { size: 10 } } } }, scales: { y: { beginAtZero: true, stacked: true, grid: { color: '#f0f0f0' } }, x: { stacked: true, grid: { display: false } } } }
    });
  }
  const ptypeCtx = document.getElementById('permTypeChart');
  if (ptypeCtx) {
    new Chart(ptypeCtx, {
      type: 'doughnut',
      data: {
        labels: ['数据查询', '自助分析', 'API接口'],
        datasets: [{ data: [45, 35, 20], backgroundColor: ['#1890FF', '#722ED1', '#52C41A'] }]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { font: { size: 10 } } } } }
    });
  }
}

function renderAdminPrivacy() {
  const audit = MOCK_DATA.adminStats.privacyAudit;
  return `
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;flex-wrap:wrap;gap:8px;">
      <div style="font-size:18px;font-weight:600;">隐私数据监控</div>
      <button class="btn btn-outline btn-sm"><i class="fas fa-bell"></i> 配置告警规则</button>
    </div>
    <div class="alert alert-warning" style="margin-bottom:16px;"><i class="fas fa-shield-alt alert-icon"></i><div><strong>隐私数据访问审计日志</strong> - 以下记录包含个人隐私数据的访问行为，定期由数据安全员审查</div></div>
    <div class="chart-card" style="margin-bottom:16px;">
      <div class="chart-title">隐私数据访问记录</div>
      <div class="data-table-wrap">
        <table class="data-table">
          <thead><tr><th>访问时间</th><th>访问者</th><th>访问资产</th><th>操作类型</th><th>访问记录数</th><th>IP地址</th></tr></thead>
          <tbody>
            ${audit.map(a => `
              <tr class="privacy-row">
                <td style="font-size:11px;">${a.time}</td>
                <td>${a.accessor}</td>
                <td>${a.asset}</td>
                <td><span class="status-badge status-pending">${a.operation}</span></td>
                <td>${a.recordCount.toLocaleString()} 条</td>
                <td style="font-family:monospace;font-size:11px;">${a.ip}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
    <div class="chart-card">
      <div class="chart-title">告警规则</div>
      <div style="font-size:12px;color:#666;margin-bottom:12px;">当以下条件触发时，系统将发送告警通知给数据安全员：</div>
      <div style="display:flex;flex-direction:column;gap:8px;">
        <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 12px;background:#F9FBFF;border-radius:4px;border:1px solid #E6F0FF;">
          <div><div style="font-size:13px;font-weight:500;">单次导出超过5000条隐私数据</div><div style="font-size:11px;color:#999;">触发后立即通知数据安全员</div></div>
          <span class="status-badge status-approved">已启用</span>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 12px;background:#F9FBFF;border-radius:4px;border:1px solid #E6F0FF;">
          <div><div style="font-size:13px;font-weight:500;">同一用户1小时内访问隐私数据超过10次</div><div style="font-size:11px;color:#999;">触发后发送预警邮件</div></div>
          <span class="status-badge status-approved">已启用</span>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 12px;background:#F9FBFF;border-radius:4px;border:1px solid #E6F0FF;">
          <div><div style="font-size:13px;font-weight:500;">非工作时间（22:00-08:00）的隐私数据访问</div><div style="font-size:11px;color:#999;">记录日志并延时通知</div></div>
          <span class="status-badge status-cancelled">已禁用</span>
        </div>
      </div>
    </div>
  `;
}

function renderAdminMetrics() {
  const metrics = MOCK_DATA.metricManageList;
  const statusBadge = (s) => {
    const map = { published: ['status-published', '✓ 已发布'], draft: ['status-draft', '草稿'], deprecated: ['status-deprecated', '已停用'] };
    const [cls, label] = map[s] || ['status-draft', s];
    return `<span class="status-badge ${cls}">${label}</span>`;
  };
  return `
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;flex-wrap:wrap;gap:8px;">
      <div style="font-size:18px;font-weight:600;">指标管理 <span style="font-size:14px;font-weight:400;color:#722ED1;">(${metrics.length} 个指标)</span></div>
      <div style="display:flex;gap:8px;">
        <select class="sort-select" style="height:32px;"><option>全部状态</option><option>已发布</option><option>草稿</option><option>已停用</option></select>
        <button class="btn btn-primary" onclick="navigate('metric-builder')"><i class="fas fa-plus"></i> 创建新指标</button>
      </div>
    </div>
    <div class="data-table-wrap">
      <table class="data-table">
        <thead><tr><th>指标名称</th><th>指标ID</th><th>维护单位</th><th>维护负责人</th><th>最近更新</th><th>状态</th><th>操作</th></tr></thead>
        <tbody>
          ${metrics.map(m => `
            <tr>
              <td><a style="color:#722ED1;cursor:pointer;font-weight:500;" onclick="openAssetDetail('${m.id}')">${m.name}</a></td>
              <td style="font-family:monospace;font-size:11px;">${m.metricId}</td>
              <td>${m.owner}</td>
              <td>${m.ownerPerson}</td>
              <td>${m.updatedAt}</td>
              <td>${statusBadge(m.status)}</td>
              <td style="display:flex;gap:4px;flex-wrap:nowrap;">
                <button class="btn btn-ghost btn-sm" onclick="openAssetDetail('${m.id}')">查看</button>
                <button class="btn btn-outline btn-sm">编辑</button>
                ${m.status !== 'deprecated' ? `<button class="btn btn-ghost btn-sm" style="color:#FA8C16;" onclick="openConfirm('确认停用','确定要停用指标「${m.name}」吗？停用后该指标将不再对用户显示。',()=>showToast('指标已停用','success'))">停用</button>` : ''}
                ${m.status === 'draft' ? `<button class="btn btn-ghost btn-sm" style="color:#F5222D;" onclick="openConfirm('确认删除','确定要删除草稿指标「${m.name}」吗？此操作不可恢复。',()=>showToast('指标已删除','success'))">删除</button>` : ''}
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

// ========== 指标构建向导 ==========
function initMetricBuilder() {
  wizardStep = 1;
  wizardData = { name: '', id: '', desc: '', category: '', baseTable: '', func: 'COUNT', field: '', formula: '', dimensions: [], freq: '学期更新', visibility: 'school', publish: true };
  renderWizardStep();
}

const WIZARD_STEPS = ['基础信息', '选择数据源', '定义计算规则', '业务定义', '权限与发布', '创建成功'];
const WIZARD_TIPS = [
  '填写指标的基本信息，包括名称、描述和所属主题。指标ID将由系统自动生成。',
  '选择该指标的计算基础数据表。如需多表关联，可点击"添加关联表"。系统将自动推导支持的维度。',
  '使用可视化方式定义指标的计算规则，选择聚合函数和计算字段。系统会自动推导可用的分析维度。',
  '填写指标的业务含义、使用注意事项和维护信息，帮助其他用户正确理解和使用该指标。',
  '设置指标的访问权限和发布状态。发布后，其他用户可以在数据资源目录中发现并申请使用该指标。',
  '指标已创建！您可以查看指标详情、继续创建其他指标，或返回指标中心进行管理。'
];

function renderWizardStep() {
  // 步骤条
  const stepsHtml = WIZARD_STEPS.map((s, i) => {
    const stepNum = i + 1;
    let cls = '';
    if (stepNum < wizardStep) cls = 'completed';
    else if (stepNum === wizardStep) cls = 'active';
    return `<div class="step-item ${cls}"><div class="step-circle">${stepNum < wizardStep ? '<i class="fas fa-check"></i>' : stepNum}</div><div class="step-label">${s}</div></div>`;
  }).join('');
  document.getElementById('wizardStepsBar').innerHTML = stepsHtml;
  
  // Tips
  document.getElementById('wizardTips').textContent = WIZARD_TIPS[wizardStep - 1];
  
  // 预览卡片
  const previewCard = document.getElementById('wizardPreviewCard');
  if (wizardStep > 1) {
    previewCard.style.display = 'block';
    document.getElementById('wizardPreview').innerHTML = `
      <div style="margin-bottom:4px;"><strong>${wizardData.name || '（未填写）'}</strong></div>
      ${wizardData.id ? `<div style="font-family:monospace;font-size:11px;color:#999;">${wizardData.id}</div>` : ''}
      ${wizardData.category ? `<div style="margin-top:4px;">主题：${wizardData.category}</div>` : ''}
      ${wizardData.baseTableName ? `<div style="margin-top:4px;">基础表：${wizardData.baseTableName}</div>` : ''}
      ${wizardData.formula ? `<div style="margin-top:4px;font-family:monospace;color:#722ED1;font-size:11px;">公式：${wizardData.formula}</div>` : ''}
    `;
  } else {
    previewCard.style.display = 'none';
  }
  
  // 主内容
  const main = document.getElementById('wizardMain');
  const leftBtns = document.getElementById('wizardLeftBtns');
  const rightBtns = document.getElementById('wizardRightBtns');
  
  switch(wizardStep) {
    case 1: renderWizardStep1(main, leftBtns, rightBtns); break;
    case 2: renderWizardStep2(main, leftBtns, rightBtns); break;
    case 3: renderWizardStep3(main, leftBtns, rightBtns); break;
    case 4: renderWizardStep4(main, leftBtns, rightBtns); break;
    case 5: renderWizardStep5(main, leftBtns, rightBtns); break;
    case 6: renderWizardStep6(main, leftBtns, rightBtns); break;
  }
}

function renderWizardStep1(main, left, right) {
  main.innerHTML = `
    <div class="wizard-card">
      <div class="wizard-step-title"><span class="wizard-step-num">1</span> 基础信息</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
        <div class="form-group">
          <div class="form-label">指标名称 <span class="required">*</span></div>
          <input class="form-control" id="wiz-name" placeholder="如：学业预警率" value="${wizardData.name}" oninput="wizardData.name=this.value;updateWizardPreview()">
        </div>
        <div class="form-group">
          <div class="form-label">指标ID（自动生成）</div>
          <input class="form-control" id="wiz-id" value="${wizardData.id || 'MTR_20260407_00' + (MOCK_DATA.metricManageList.length + 1)}" readonly style="background:#F9FBFF;color:#999;">
        </div>
      </div>
      <div class="form-group">
        <div class="form-label">指标简述 <span class="required">*</span></div>
        <textarea class="form-control" id="wiz-desc" rows="3" placeholder="简要说明该指标的业务含义和用途..." oninput="wizardData.desc=this.value">${wizardData.desc}</textarea>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
        <div class="form-group">
          <div class="form-label">所属数据主题 <span class="required">*</span></div>
          <select class="form-control" id="wiz-category" onchange="wizardData.category=this.options[this.selectedIndex].text">
            <option>请选择...</option>
            <option>学生服务</option><option>教学管理</option><option>科研创新</option>
            <option>校园运营</option><option>财务预算</option><option>招生就业</option><option>教职工管理</option>
          </select>
        </div>
        <div class="form-group">
          <div class="form-label">指标创建目的 <span class="required">*</span></div>
          <input class="form-control" placeholder="简述创建该指标的业务需求">
        </div>
      </div>
      <div class="form-group">
        <div class="form-label">标签（可选）</div>
        <input class="form-control" placeholder="如：关键指标, 热门, 学院报表 (用逗号分隔)">
      </div>
    </div>
  `;
  wizardData.id = 'MTR_20260407_00' + (MOCK_DATA.metricManageList.length + 1);
  left.innerHTML = '';
  right.innerHTML = `
    <button class="btn btn-ghost" onclick="showToast('草稿已保存','success')"><i class="fas fa-save"></i> 保存草稿</button>
    <button class="btn btn-ghost" onclick="navigate('admin','metrics')">取消</button>
    <button class="btn btn-primary" onclick="wizardNext()">下一步 <i class="fas fa-arrow-right"></i></button>
  `;
}

function renderWizardStep2(main, left, right) {
  const tables = MOCK_DATA.assets.filter(a => a.type === 'table');
  main.innerHTML = `
    <div class="wizard-card">
      <div class="wizard-step-title"><span class="wizard-step-num">2</span> 选择数据源</div>
      <div style="font-size:12px;color:#666;margin-bottom:14px;">选择该指标的计算基础数据表（主表），系统将据此自动推导可用的分析维度</div>
      <div style="margin-bottom:14px;"><input type="text" class="form-control" placeholder="搜索数据表..." style="height:32px;margin-bottom:8px;"></div>
      <div style="max-height:300px;overflow-y:auto;border:1px solid #E6F0FF;border-radius:4px;">
        ${tables.map(t => `
          <div style="display:flex;align-items:center;gap:10px;padding:10px 12px;border-bottom:1px solid #f5f5f5;cursor:pointer;transition:background 200ms;" onclick="selectWizardTable('${t.id}','${t.name}')" id="wiz-tbl-${t.id}" onmouseover="this.style.background='#F9FBFF'" onmouseout="this.style.background=wizardData.baseTable==='${t.id}'?'#E6F7FF':''">
            <input type="radio" name="wiz-base-table" ${wizardData.baseTable === t.id ? 'checked' : ''} style="flex-shrink:0;">
            <div style="width:28px;height:28px;border-radius:4px;background:#E6F7FF;display:flex;align-items:center;justify-content:center;flex-shrink:0;"><i class="fas fa-table" style="color:#1890FF;font-size:12px;"></i></div>
            <div style="flex:1;min-width:0;">
              <div style="font-size:13px;font-weight:500;">${t.name}</div>
              <div style="font-size:11px;color:#999;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${t.desc}</div>
            </div>
            <div style="text-align:right;flex-shrink:0;">
              <div style="font-size:11px;color:#666;">${t.fieldCount} 字段</div>
              <div style="font-size:10px;color:#999;">${t.updateFreq}</div>
            </div>
          </div>
        `).join('')}
      </div>
      ${wizardData.baseTableName ? `
        <div style="margin-top:12px;padding:10px 12px;background:#F0F5FF;border-radius:4px;border:1px solid #91D5FF;display:flex;align-items:center;gap:8px;">
          <i class="fas fa-check-circle" style="color:#52C41A;"></i>
          <span style="font-size:12px;">已选择：<strong>${wizardData.baseTableName}</strong></span>
        </div>
      ` : ''}
    </div>
  `;
  left.innerHTML = `<button class="btn btn-ghost" onclick="wizardPrev()"><i class="fas fa-arrow-left"></i> 上一步</button>`;
  right.innerHTML = `
    <button class="btn btn-ghost" onclick="showToast('草稿已保存','success')"><i class="fas fa-save"></i> 保存草稿</button>
    <button class="btn btn-ghost" onclick="navigate('admin','metrics')">取消</button>
    <button class="btn btn-primary" onclick="wizardNext()">下一步 <i class="fas fa-arrow-right"></i></button>
  `;
}

function selectWizardTable(id, name) {
  wizardData.baseTable = id;
  wizardData.baseTableName = name;
  document.querySelectorAll('[id^="wiz-tbl-"]').forEach(el => el.style.background = '');
  const el = document.getElementById('wiz-tbl-' + id);
  if (el) el.style.background = '#E6F7FF';
  updateWizardPreview();
  // 重新渲染以更新radio状态和已选提示
  renderWizardStep();
}

function renderWizardStep3(main, left, right) {
  const baseAsset = getAssetById(wizardData.baseTable);
  const fields = baseAsset && baseAsset.previewData ? baseAsset.previewData.columns.filter((_, i) => baseAsset.previewData.types[i] === '🔢') : ['字段1', '字段2', '字段3'];
  const funcNames = ['COUNT', 'SUM', 'AVG', 'MAX', 'MIN', 'DISTINCT COUNT'];
  const funcDescs = ['计数', '求和', '平均值', '最大值', '最小值', '去重计数'];
  
  main.innerHTML = `
    <div class="wizard-card">
      <div class="wizard-step-title"><span class="wizard-step-num">3</span> 定义计算规则</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
        <div>
          <div style="font-size:12px;font-weight:600;margin-bottom:10px;">选择聚合函数</div>
          <div class="func-cards">
            ${funcNames.map((f, i) => `
              <div class="func-card ${wizardData.func === f ? 'selected' : ''}" onclick="wizardData.func='${f}';updateFormula();renderWizardStep()">
                <div class="func-card-name">${f}</div>
                <div class="func-card-desc">${funcDescs[i]}</div>
              </div>
            `).join('')}
          </div>
          <div style="font-size:12px;font-weight:600;margin-top:12px;margin-bottom:10px;">选择计算字段</div>
          <div style="border:1px solid #E6F0FF;border-radius:4px;max-height:150px;overflow-y:auto;">
            ${(baseAsset ? (baseAsset.previewData ? baseAsset.previewData.columns : []) : ['-- 请先选择基础表 --']).map((col, i) => `
              <div style="padding:8px 12px;font-size:12px;display:flex;align-items:center;gap:6px;cursor:pointer;border-bottom:1px solid #f5f5f5;" onclick="wizardData.field='${col}';updateFormula();renderWizardStep()">
                <span style="color:#999;width:16px;">${baseAsset && baseAsset.previewData ? baseAsset.previewData.types[i] : ''}</span>
                <span style="${wizardData.field === col ? 'color:#722ED1;font-weight:500;' : ''}">${col}</span>
                ${wizardData.field === col ? '<i class="fas fa-check" style="color:#722ED1;margin-left:auto;"></i>' : ''}
              </div>
            `).join('')}
          </div>
        </div>
        <div>
          <div style="font-size:12px;font-weight:600;margin-bottom:10px;">指标公式</div>
          <div class="formula-preview">
            <div class="formula-title">📐 当前计算规则</div>
            <div id="wiz-formula-display" style="color:#722ED1;font-weight:bold;line-height:2;">
              ${wizardData.name || '指标名称'} =<br>&nbsp;&nbsp;${wizardData.func}(${wizardData.field || '...'})
            </div>
          </div>
          <div style="font-size:12px;font-weight:600;margin-top:12px;margin-bottom:8px;">自动推导维度</div>
          <div style="font-size:11px;color:#666;margin-bottom:8px;">基于所选数据表，系统推导出以下可用维度：</div>
          <div class="dim-tags">
            ${['学院', '专业', '年级', '学期', '课程'].map((d, i) => `
              <label style="display:flex;align-items:center;gap:4px;" class="dim-tag dim-tag-${i%4} active">
                <input type="checkbox" ${wizardData.dimensions.includes(d) || wizardData.dimensions.length === 0 ? 'checked' : ''} onchange="if(this.checked){wizardData.dimensions.push('${d}');}else{wizardData.dimensions=wizardData.dimensions.filter(x=>x!=='${d}');}">
                ${d}
              </label>
            `).join('')}
          </div>
          <div style="font-size:12px;font-weight:600;margin-top:12px;margin-bottom:8px;">指标更新频率</div>
          <select class="form-control" style="height:32px;font-size:12px;" onchange="wizardData.freq=this.value">
            <option>实时更新</option><option>日更新</option><option>周更新</option><option>月更新</option>
            <option ${baseAsset && baseAsset.updateFreq === '学期更新' ? 'selected' : ''}>学期更新</option><option>学年更新</option>
          </select>
          <div style="font-size:11px;color:#52C41A;margin-top:4px;"><i class="fas fa-info-circle"></i> 根据基础表更新频率，推荐：${baseAsset ? baseAsset.updateFreq : '-'}</div>
        </div>
      </div>
    </div>
  `;
  left.innerHTML = `<button class="btn btn-ghost" onclick="wizardPrev()"><i class="fas fa-arrow-left"></i> 上一步</button>`;
  right.innerHTML = `
    <button class="btn btn-ghost" onclick="showToast('草稿已保存','success')"><i class="fas fa-save"></i> 保存草稿</button>
    <button class="btn btn-ghost" onclick="navigate('admin','metrics')">取消</button>
    <button class="btn btn-primary" onclick="wizardNext()">下一步 <i class="fas fa-arrow-right"></i></button>
  `;
}

function updateFormula() {
  wizardData.formula = `${wizardData.func}(${wizardData.field || '...'})`;
}

function renderWizardStep4(main, left, right) {
  main.innerHTML = `
    <div class="wizard-card">
      <div class="wizard-step-title"><span class="wizard-step-num">4</span> 业务定义</div>
      <div class="form-group">
        <div class="form-label">指标业务定义 <span class="required">*</span></div>
        <textarea class="form-control" rows="5" placeholder="详细说明指标的业务含义、计算逻辑、适用场景等。示例：学业预警率 = (学业预警学生人数 / 总学生人数) × 100%。当学生GPA低于2.0或当学期挂科课程≥3门时，标记为学业预警学生。"></textarea>
      </div>
      <div class="form-group">
        <div class="form-label">关键字段说明（可选）</div>
        <textarea class="form-control" rows="3" placeholder="说明指标中用到的关键字段及其含义..."></textarea>
      </div>
      <div class="form-group">
        <div class="form-label">使用注意事项（可选）</div>
        <textarea class="form-control" rows="2" placeholder="如：不包含休学学生，成绩录入截止日期后更新..."></textarea>
      </div>
      <div class="info-divider"></div>
      <div style="font-size:13px;font-weight:600;margin-bottom:12px;">维护信息</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
        <div class="form-group">
          <div class="form-label">维护责任单位 <span class="required">*</span></div>
          <select class="form-control"><option>数据治理中心</option><option>教务处</option><option>学生工作部</option><option>科研院</option></select>
        </div>
        <div class="form-group">
          <div class="form-label">维护负责人 <span class="required">*</span></div>
          <input class="form-control" value="${MOCK_DATA.currentUser.name}" placeholder="负责人姓名">
        </div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
        <div class="form-group">
          <div class="form-label">联系邮箱 <span class="required">*</span></div>
          <input class="form-control" type="email" value="${MOCK_DATA.currentUser.email}">
        </div>
        <div class="form-group">
          <div class="form-label">联系电话</div>
          <input class="form-control" type="tel" placeholder="010-12345678">
        </div>
      </div>
    </div>
  `;
  left.innerHTML = `<button class="btn btn-ghost" onclick="wizardPrev()"><i class="fas fa-arrow-left"></i> 上一步</button>`;
  right.innerHTML = `
    <button class="btn btn-ghost" onclick="showToast('草稿已保存','success')"><i class="fas fa-save"></i> 保存草稿</button>
    <button class="btn btn-ghost" onclick="navigate('admin','metrics')">取消</button>
    <button class="btn btn-primary" onclick="wizardNext()">下一步 <i class="fas fa-arrow-right"></i></button>
  `;
}

function renderWizardStep5(main, left, right) {
  main.innerHTML = `
    <div class="wizard-card">
      <div class="wizard-step-title"><span class="wizard-step-num">5</span> 权限与发布设置</div>
      <div class="form-group">
        <div class="form-label">默认访问权限</div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${[['school','🌍 全校可见','所有已登录用户均可发现和申请使用该指标'],['college','🏫 指定学院可见','仅指定学院的用户可见'],['dept','🏢 指定部门可见','仅特定职能部门可见'],['private','🔒 仅维护人员可见','创建后仅维护团队可访问']].map(([v, label, desc]) => `
            <label style="display:flex;align-items:flex-start;gap:10px;padding:10px 12px;border:1px solid ${wizardData.visibility===v?'#1890FF':'#D9D9D9'};border-radius:4px;cursor:pointer;background:${wizardData.visibility===v?'#E6F7FF':'white'};transition:all 200ms;" onclick="wizardData.visibility='${v}';renderWizardStep()">
              <input type="radio" name="wiz-visibility" ${wizardData.visibility===v?'checked':''} style="margin-top:2px;">
              <div><div style="font-size:13px;font-weight:500;">${label}</div><div style="font-size:11px;color:#999;">${desc}</div></div>
            </label>
          `).join('')}
        </div>
      </div>
      <div class="info-divider"></div>
      <div class="form-group">
        <div class="form-label">发布设置</div>
        <label style="display:flex;align-items:center;gap:8px;font-size:13px;cursor:pointer;padding:10px 12px;background:#F9FBFF;border-radius:4px;border:1px solid #E6F0FF;">
          <input type="checkbox" checked onchange="wizardData.publish=this.checked"> 
          <div><div style="font-weight:500;">立即发布</div><div style="font-size:11px;color:#999;">指标创建完成后立即在目录中显示，其他用户可以发现和申请</div></div>
        </label>
      </div>
      <div class="form-group">
        <label style="display:flex;align-items:center;gap:8px;font-size:13px;cursor:pointer;padding:10px 12px;background:#F9FBFF;border-radius:4px;border:1px solid #E6F0FF;">
          <input type="checkbox" checked> 
          <div><div style="font-weight:500;">发布通知</div><div style="font-size:11px;color:#999;">发布后通知相关部门的管理员</div></div>
        </label>
      </div>
    </div>
  `;
  left.innerHTML = `<button class="btn btn-ghost" onclick="wizardPrev()"><i class="fas fa-arrow-left"></i> 上一步</button>`;
  right.innerHTML = `
    <button class="btn btn-ghost" onclick="showToast('草稿已保存','success')"><i class="fas fa-save"></i> 保存草稿</button>
    <button class="btn btn-ghost" onclick="navigate('admin','metrics')">取消</button>
    <button class="btn btn-primary" onclick="wizardNext()"><i class="fas fa-rocket"></i> 发布指标</button>
  `;
}

function renderWizardStep6(main, left, right) {
  const metricId = wizardData.id || 'MTR_20260407_001';
  const metricName = wizardData.name || '新建指标';
  main.innerHTML = `
    <div class="wizard-card" style="text-align:center;">
      <div style="font-size:48px;margin-bottom:16px;">🎉</div>
      <div class="success-banner" style="display:inline-flex;margin-bottom:20px;padding:12px 24px;border-radius:8px;">
        <i class="fas fa-check-circle" style="font-size:20px;"></i>
        <span style="font-size:16px;">指标创建成功！</span>
      </div>
      <div style="background:#F9FBFF;border:1px solid #E6F0FF;border-radius:8px;padding:20px;margin-bottom:20px;text-align:left;">
        <div class="summary-row"><span class="summary-label">指标名称</span><span class="summary-value"><strong style="color:#722ED1;">${metricName}</strong></span></div>
        <div class="summary-row"><span class="summary-label">指标ID</span><span class="summary-value" style="font-family:monospace;">${metricId}</span></div>
        <div class="summary-row"><span class="summary-label">基础数据表</span><span class="summary-value">${wizardData.baseTableName || '-'}</span></div>
        <div class="summary-row"><span class="summary-label">创建时间</span><span class="summary-value">2026-04-07</span></div>
        <div class="summary-row"><span class="summary-label">发布状态</span><span class="summary-value"><span class="status-badge status-published">✓ 已发布</span></span></div>
      </div>
      <div style="display:flex;flex-direction:column;gap:10px;align-items:flex-start;">
        <a style="color:#722ED1;font-size:13px;cursor:pointer;" onclick="navigate('browse');setTimeout(()=>selectAsset('MTR_001'),200)"><i class="fas fa-eye"></i> 查看指标详情</a>
        <a style="color:#1890FF;font-size:13px;cursor:pointer;" onclick="initMetricBuilder();renderWizardStep()"><i class="fas fa-plus"></i> 继续创建指标</a>
        <a style="color:#1890FF;font-size:13px;cursor:pointer;" onclick="navigate('admin','metrics')"><i class="fas fa-list"></i> 返回指标中心</a>
      </div>
    </div>
  `;
  left.innerHTML = '';
  right.innerHTML = '';
}

function wizardNext() {
  if (wizardStep < WIZARD_STEPS.length) {
    wizardStep++;
    renderWizardStep();
    document.querySelector('.wizard-content').scrollTop = 0;
  }
}
function wizardPrev() {
  if (wizardStep > 1) {
    wizardStep--;
    renderWizardStep();
  }
}
function updateWizardPreview() {}

// ========== 工具函数 ==========
function openModal(id) {
  const el = document.getElementById(id);
  if (el) {
    el.classList.add('show');
    document.body.style.overflow = 'hidden';
  }
}
function closeModal(id) {
  const el = document.getElementById(id);
  if (el) {
    el.classList.remove('show');
    document.body.style.overflow = '';
  }
}

function showToast(msg, type = 'info') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  const icons = { success: '✓', error: '✕', warning: '⚠', info: 'ℹ' };
  toast.innerHTML = `<span>${icons[type] || 'ℹ'}</span><span>${msg}</span>`;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; toast.style.transition = 'opacity 300ms'; setTimeout(() => toast.remove(), 300); }, 3000);
}

function openConfirm(title, msg, callback) {
  document.getElementById('confirmTitle').textContent = title;
  document.getElementById('confirmMsg').textContent = msg;
  const okBtn = document.getElementById('confirmOkBtn');
  okBtn.onclick = () => { closeModal('confirmModal'); if (callback) callback(); };
  openModal('confirmModal');
}

// 初始化API趋势图（延迟）
function initApiTrendChart() {
  const ctx = document.getElementById('apiTrendChart');
  if (!ctx) return;
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['4-01','4-02','4-03','4-04','4-05','4-06','4-07'],
      datasets: [
        { label: '学工管理系统', data: [6200,5800,6500,4200,5100,7800,3800], borderColor: '#1890FF', fill: false, tension: 0.3 },
        { label: '教学质量评估平台', data: [1800,1600,1900,1200,1500,2200,1100], borderColor: '#722ED1', fill: false, tension: 0.3 },
        { label: '科研成果管理系统', data: [1100,1000,1200,800,1000,1400,700], borderColor: '#52C41A', fill: false, tension: 0.3 }
      ]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { font: { size: 10 } } } }, scales: { y: { beginAtZero: true, grid: { color: '#f0f0f0' } }, x: { grid: { display: false } } } }
  });
}

// ========== 事件监听 ==========
document.addEventListener('click', function(e) {
  if (!e.target.closest('#userInfoBtn')) {
    const dd = document.getElementById('userDropdown');
    if (dd) dd.classList.remove('show');
  }
  if (!e.target.closest('.dropdown-wrap')) {
    document.querySelectorAll('.dropdown-menu').forEach(m => m.classList.remove('show'));
  }
  if (!e.target.closest('#navbarSearch')) {
    hideNavSearchSuggestions();
  }
});

document.addEventListener('DOMContentLoaded', function() {
  // 初始化首页
  initHome();
  // 检查角色显示
  const role = MOCK_DATA.currentUser.role;
  document.querySelectorAll('.admin-only').forEach(el => {
    el.style.display = role === 'admin' ? '' : 'none';
  });
  
  // 快速导航网格调整
  const qng = document.getElementById('quickNavGrid');
  if (qng && role !== 'admin') {
    qng.style.gridTemplateColumns = 'repeat(3, 1fr)';
  }
  
  // 键盘导航支持
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.show').forEach(m => m.classList.remove('show'));
      document.body.style.overflow = '';
      closeAllDropdowns();
    }
  });
});

// 管理后台API图表初始化（延迟）
const origSwitchAdmin = switchAdmin;
window.switchAdmin = function(section) {
  origSwitchAdmin(section);
  if (section === 'api') {
    setTimeout(initApiTrendChart, 150);
  }
};

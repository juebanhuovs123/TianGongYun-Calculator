// Pricing catalog and calculator for 天工云服务目录（2024年版）

/**
 * Data model notes
 * - category -> resources
 * - resource.pricingMode: 'fixed' | 'perUnit' | 'custom'
 * - resource.defaultUnit: string
 * - fixed: presets: [{key, label, unitPrice}]
 * - perUnit: unitName, unitPrice
 * - custom: fields: [{key,label,unit}], formula: (values) => unitPrice
 */

const catalog = {
  计算: {
    ECS: {
      pricingMode: 'fixed',
      defaultUnit: '台',
      presets: [
        { key: '8c16g', label: '8核16G', unitPrice: 5169.5 },
        { key: '8c32g', label: '8核32G', unitPrice: 6633.6 },
        { key: '16c64g', label: '16核64G', unitPrice: 13264.4 },
        { key: '16c32g', label: '16核32G', unitPrice: 10335.6 },
        { key: '4c8g', label: '4核8G', unitPrice: 2586.1 },
        { key: '4c16g', label: '4核16G', unitPrice: 3318.2 },
        { key: '24c96g', label: '24核96G', unitPrice: 19895.2 }
      ],
      custom: {
        label: '其它规格（自定义）',
        pricingMode: 'custom',
        defaultUnit: '台',
        fields: [
          { key: 'cpu', label: 'CPU(核)', unit: '核', step: 1 },
          { key: 'mem', label: '内存(G)', unit: 'G', step: 1 }
        ],
        formula: ({ cpu, mem }) => cpu * 462 + mem * 93
      }
    }
  },
  存储: {
    块存储: { pricingMode: 'perUnit', defaultUnit: 'T', unitName: 'T', unitPrice: 3317 },
    对象存储: { pricingMode: 'perUnit', defaultUnit: 'T', unitName: 'T', unitPrice: 3870 },
    文件存储: { pricingMode: 'perUnit', defaultUnit: 'T', unitName: 'T', unitPrice: 2100 },
    SLS日志服务: { pricingMode: 'perUnit', defaultUnit: 'T', unitName: 'T', unitPrice: 1800 },
    数据库备份: { pricingMode: 'perUnit', defaultUnit: 'T', unitName: 'T', unitPrice: 1800 },
    云硬盘备份: { pricingMode: 'perUnit', defaultUnit: 'T', unitName: 'T', unitPrice: 1800 }
  },
  网络: {
    互联网IP: { pricingMode: 'perUnit', defaultUnit: '个', unitName: '个', unitPrice: 600 },
    互联网带宽: { pricingMode: 'perUnit', defaultUnit: 'M', unitName: 'M', unitPrice: 360 },
    VPN网关: { pricingMode: 'perUnit', defaultUnit: 'SSL连接数', unitName: 'SSL连接数', unitPrice: 330 },
    负载均衡: {
      pricingMode: 'fixed',
      defaultUnit: '套',
      presets: [
        { key: 'simple', label: '简约型（新建3000/s，最大5000连接）', unitPrice: 453.6 },
        { key: 'std1', label: '标准型1（新建5000/s，最大50000连接）', unitPrice: 1596.0 },
        { key: 'std2', label: '标准型2（新建10000/s，最大100000连接）', unitPrice: 3192.0 },
        { key: 'pro1', label: '高阶型1（新建20000/s，最大200000连接）', unitPrice: 6384.0 },
        { key: 'pro2', label: '高阶型2（新建50000/s，最大500000连接）', unitPrice: 9601.0 },
        { key: 'ultra', label: '超强型（新建100000/s，最大1000000连接）', unitPrice: 16027.0 }
      ]
    }
  },
  数据库: {
    'RDS mysql': {
      pricingMode: 'fixed',
      defaultUnit: '实例',
      presets: [
        { key: '4c8g500g', label: '4核8G 500G', unitPrice: 8400 },
        { key: '4c16g500g', label: '4核16G 500G', unitPrice: 12560 },
        { key: '8c16g1t', label: '8核16G 1T', unitPrice: 16800 },
        { key: '8c32g1t', label: '8核32G 1T', unitPrice: 25120 },
        { key: '16c32g1t', label: '16核32G 1T', unitPrice: 28320 },
        { key: '16c64g1t', label: '16核64G 1T', unitPrice: 44960 }
      ],
      custom: {
        label: '其它规格（自定义）',
        pricingMode: 'custom',
        defaultUnit: '实例',
        fields: [
          { key: 'cpu', label: 'CPU(核)', unit: '核', step: 1 },
          { key: 'mem', label: '内存(G)', unit: 'G', step: 1 },
          { key: 'disk', label: '磁盘(T)', unit: 'T', step: 0.1 }
        ],
        formula: ({ cpu, mem, disk }) => cpu * 400 + mem * 520 + disk * 5280
      }
    },
    DTS数据同步: { pricingMode: 'perUnit', defaultUnit: '任务', unitName: '任务', unitPrice: 3000 },
    MongoDB: {
      pricingMode: 'fixed',
      defaultUnit: '实例',
      presets: [
        { key: '2c4g100g', label: '2核4G 100G', unitPrice: 7560.0 },
        { key: '2c8g100g', label: '2核8G 100G', unitPrice: 9662.0 },
        { key: '4c8g300g', label: '4核8G 300G', unitPrice: 16598.5 },
        { key: '4c16g300g', label: '4核16G 300G', unitPrice: 20553.0 },
        { key: '8c16g500g', label: '8核16G 500G', unitPrice: 31469.4 },
        { key: '8c32g500g', label: '8核32G 500G', unitPrice: 39377.3 }
      ],
      custom: {
        label: '其它规格（自定义）',
        pricingMode: 'custom',
        defaultUnit: '实例',
        fields: [
          { key: 'cpu', label: 'CPU(核)', unit: '核', step: 1 },
          { key: 'mem', label: '内存(G)', unit: 'G', step: 1 },
          { key: 'disk', label: '磁盘(T)', unit: 'T', step: 0.1 }
        ],
        formula: ({ cpu, mem, disk }) => cpu * 1989 + mem * 494 + disk * 14790
      }
    },
    'Redis 主从版': {
      pricingMode: 'fixed',
      defaultUnit: '实例',
      presets: [
        { key: '1g', label: '1G', unitPrice: 660 },
        { key: '2g', label: '2G', unitPrice: 1188 },
        { key: '4g', label: '4G', unitPrice: 2244 },
        { key: '8g', label: '8G', unitPrice: 4356 },
        { key: '16g', label: '16G', unitPrice: 8580 },
        { key: '32g', label: '32G', unitPrice: 17028 },
        { key: '64g', label: '64G', unitPrice: 33660 }
      ]
    },
    'Redis 集群版': {
      pricingMode: 'fixed',
      defaultUnit: '实例',
      presets: [
        { key: '16g', label: '16G', unitPrice: 9900 },
        { key: '32g', label: '32G', unitPrice: 19800 },
        { key: '64g', label: '64G', unitPrice: 39600 }
      ]
    },
    ADB: {
      pricingMode: 'fixed',
      defaultUnit: '组',
      presets: [
        { key: 'c8x3nodesx2groups', label: 'C8 2节点组(每组3个8核64G1T节点)', unitPrice: 56448 }
      ]
    }
  },
  中间件: {
    RocketMQ: { pricingMode: 'perUnit', defaultUnit: 'TPS', unitName: 'TPS', unitPrice: 7.8, note: '按TPS计费（2000TPS示例）' },
    API网关: { pricingMode: 'perUnit', defaultUnit: 'RPS', unitName: 'RPS', unitPrice: 12.3 },
    云效: { pricingMode: 'perUnit', defaultUnit: '用户', unitName: '用户', unitPrice: 300 },
    时序数据库: {
      pricingMode: 'fixed',
      defaultUnit: '套',
      presets: [ { key: '2n-4c16g-300g', label: '两节点、4核16G 300G', unitPrice: 15299.9 } ]
    },
    Kafka: { pricingMode: 'fixed', defaultUnit: '套', presets: [ { key: '20mbps-500g', label: '20MB/s, 500G存储', unitPrice: 14400 } ] },
    Nacos: { pricingMode: 'fixed', defaultUnit: '套', presets: [ { key: '3n-8c16g', label: '三节点、8核16G', unitPrice: 19000 } ] },
    Zookeeper: { pricingMode: 'fixed', defaultUnit: '套', presets: [ { key: '3n-8c16g', label: '三节点、8核16G', unitPrice: 39000 } ] },
    Elasticsearch: { pricingMode: 'fixed', defaultUnit: '套', presets: [ { key: '3n-8c16g-500g', label: '三节点、8核16G 500G', unitPrice: 38300 } ] },
    RabbitMQ: { pricingMode: 'fixed', defaultUnit: '套', presets: [ { key: '3000tps', label: '3000TPS', unitPrice: 22700 } ] }
  },
  大数据: {
    maxcompute存储资源: { pricingMode: 'perUnit', defaultUnit: 'G', unitName: 'G', unitPrice: 0.936 },
    maxcompute计算资源: { pricingMode: 'perUnit', defaultUnit: '单位', unitName: '单位(1CPU+4G)', unitPrice: 1170 }
  },
  等保二级: {
    数据库审计: { pricingMode: 'perUnit', defaultUnit: '实例', unitName: '实例', unitPrice: 6600, note: '3个实例起售' },
    云安全管理中心: { pricingMode: 'perUnit', defaultUnit: 'ECS资产', unitName: '个', unitPrice: 750 },
    安骑士主机安全防护: { pricingMode: 'perUnit', defaultUnit: 'ECS资产', unitName: '个', unitPrice: 450 },
    云防火墙: { pricingMode: 'perUnit', defaultUnit: '公网IP', unitName: '个', unitPrice: 4900 },
    WAF防火墙: { pricingMode: 'perUnit', defaultUnit: '域名', unitName: '个', unitPrice: 4620 },
    堡垒机: { pricingMode: 'perUnit', defaultUnit: '资产', unitName: '个', unitPrice: 343 },
    等保测评: { pricingMode: 'fixed', defaultUnit: '次', presets: [ { key: 'level2', label: '二级等保测评一次', unitPrice: 29000 } ] }
  },
  等保三级: {
    数据库审计: { pricingMode: 'perUnit', defaultUnit: '实例', unitName: '实例', unitPrice: 6600, note: '3个实例起售' },
    云安全管理中心: { pricingMode: 'perUnit', defaultUnit: 'ECS资产', unitName: '个', unitPrice: 750 },
    安骑士主机安全防护: { pricingMode: 'perUnit', defaultUnit: 'ECS资产', unitName: '个', unitPrice: 450 },
    云防火墙: { pricingMode: 'perUnit', defaultUnit: '公网IP', unitName: '个', unitPrice: 4900 },
    WAF防火墙: { pricingMode: 'perUnit', defaultUnit: '域名', unitName: '个', unitPrice: 4620 },
    堡垒机: { pricingMode: 'perUnit', defaultUnit: '资产', unitName: '个', unitPrice: 343 },
    态势感知平台: { pricingMode: 'fixed', defaultUnit: '套', presets: [ { key: 'std', label: '态势感知平台', unitPrice: 10000 } ] },
    等保测评: { pricingMode: 'fixed', defaultUnit: '次', presets: [ { key: 'level3', label: '三级等保测评一次', unitPrice: 40000 } ] }
  },
  咨询与服务: {
    上云规划咨询: { pricingMode: 'perUnit', defaultUnit: '人天', unitName: '人天', unitPrice: 0, note: '面向局内免费（标价2500/人天）' },
    系统上云方案设计: { pricingMode: 'perUnit', defaultUnit: '人天', unitName: '人天', unitPrice: 0, note: '面向局内免费（标价2500/人天）' },
    云资源开通: { pricingMode: 'perUnit', defaultUnit: '人天', unitName: '人天', unitPrice: 0, note: '面向局内免费（标价2500/人天）' },
    云应用安装: { pricingMode: 'perUnit', defaultUnit: '人天', unitName: '人天', unitPrice: 2500 },
    云网络配置: { pricingMode: 'perUnit', defaultUnit: '人天', unitName: '人天', unitPrice: 2500 },
    云监控方案设计: { pricingMode: 'perUnit', defaultUnit: '人天', unitName: '人天', unitPrice: 2500 },
    云监控告警配置: { pricingMode: 'perUnit', defaultUnit: '人天', unitName: '人天', unitPrice: 2500 },
    云监控报表统计: { pricingMode: 'perUnit', defaultUnit: '人天', unitName: '人天', unitPrice: 2500 },
    基础云资源检查: { pricingMode: 'perUnit', defaultUnit: '人天', unitName: '人天', unitPrice: 2500 },
    中间件健康检查: { pricingMode: 'perUnit', defaultUnit: '人天', unitName: '人天', unitPrice: 2500 },
    故障应急处理: { pricingMode: 'perUnit', defaultUnit: '人天', unitName: '人天', unitPrice: 0, note: '面向局内免费（标价2500/人天）' },
    账号与权限管理: { pricingMode: 'perUnit', defaultUnit: '人天', unitName: '人天', unitPrice: 0, note: '面向局内免费（标价2500/人天）' },
    云产品备份配置: { pricingMode: 'perUnit', defaultUnit: '人天', unitName: '人天', unitPrice: 2500 },
    备份恢复演练: { pricingMode: 'perUnit', defaultUnit: '人天', unitName: '人天', unitPrice: 2500 },
    应急方案设计: { pricingMode: 'perUnit', defaultUnit: '人天', unitName: '人天', unitPrice: 2500 },
    费用分析与优化: { pricingMode: 'perUnit', defaultUnit: '人天', unitName: '人天', unitPrice: 2500 },
    云资源性能优化: { pricingMode: 'perUnit', defaultUnit: '人天', unitName: '人天', unitPrice: 2500 },
    数据库性能调优分析: { pricingMode: 'perUnit', defaultUnit: '人天', unitName: '人天', unitPrice: 2500 },
    系统现状调研: { pricingMode: 'perUnit', defaultUnit: '人天', unitName: '人天', unitPrice: 2500 },
    迁移评估: { pricingMode: 'perUnit', defaultUnit: '人天', unitName: '人天', unitPrice: 2500 },
    系统部署: { pricingMode: 'perUnit', defaultUnit: '人天', unitName: '人天', unitPrice: 2500 },
    迁移测试: { pricingMode: 'perUnit', defaultUnit: '人天', unitName: '人天', unitPrice: 2500 },
    系统切换: { pricingMode: 'perUnit', defaultUnit: '人天', unitName: '人天', unitPrice: 2500 },
    安全组件监控: { pricingMode: 'perUnit', defaultUnit: '人天', unitName: '人天', unitPrice: 2500 },
    安全组件策略配置: { pricingMode: 'perUnit', defaultUnit: '人天', unitName: '人天', unitPrice: 2500 },
    漏洞扫描: { pricingMode: 'perUnit', defaultUnit: '人天', unitName: '人天', unitPrice: 2500 },
    配置基线核查: { pricingMode: 'perUnit', defaultUnit: '人天', unitName: '人天', unitPrice: 2500 },
    病毒查杀: { pricingMode: 'perUnit', defaultUnit: '人天', unitName: '人天', unitPrice: 2500 },
    安全基线加固: { pricingMode: 'perUnit', defaultUnit: '人天', unitName: '人天', unitPrice: 2500 },
    安全策略调优: { pricingMode: 'perUnit', defaultUnit: '人天', unitName: '人天', unitPrice: 2500 },
    安全风险加固服务: { pricingMode: 'perUnit', defaultUnit: '人天', unitName: '人天', unitPrice: 2500 },
    安全预警通告: { pricingMode: 'perUnit', defaultUnit: '人天', unitName: '人天', unitPrice: 2500 },
    安全应急响应: { pricingMode: 'perUnit', defaultUnit: '人天', unitName: '人天', unitPrice: 2500 },
    重保组织: { pricingMode: 'perUnit', defaultUnit: '人天', unitName: '人天', unitPrice: 2500 },
    渗透测试: { pricingMode: 'perUnit', defaultUnit: '人天', unitName: '人天', unitPrice: 2500 },
    代码审计: { pricingMode: 'perUnit', defaultUnit: '人天', unitName: '人天', unitPrice: 2500 }
  }
};

// State
const state = {
  items: [],
  editingIndex: null, // 当前编辑的项目索引
  editingData: null, // 编辑时的临时数据
  showTaxFree: false, // 是否显示不含税价格
  hasMaintenanceService: false // 是否已添加运维服务
};

// 本地存储键名
const STORAGE_KEY = 'tiangong_cloud_price_calculator_data';

// Elements
const categorySelect = document.getElementById('categorySelect');
const resourceSelect = document.getElementById('resourceSelect');
const specContainer = document.getElementById('specContainer');
const unitContainer = document.getElementById('unitContainer');
const quantityInput = document.getElementById('quantityInput');
const unitLabel = document.getElementById('unitLabel');
const noteInput = document.getElementById('noteInput');
const level1Input = document.getElementById('level1Input');
const level2Input = document.getElementById('level2Input');
const osSelect = document.getElementById('osSelect');
const yearsInput = document.getElementById('yearsInput');
const durationUnit = document.getElementById('durationUnit');
const addItemBtn = document.getElementById('addItemBtn');
const importBtn = document.getElementById('importBtn');
const importFileInput = document.getElementById('importFileInput');
const showTaxFreeCheckbox = document.getElementById('showTaxFreeCheckbox');
const itemsTbody = document.getElementById('itemsTbody');
const grandTotalEl = document.getElementById('grandTotal');
const exportCsvBtn = document.getElementById('exportCsvBtn');
const printBtn = document.getElementById('printBtn');
const clearBtn = document.getElementById('clearBtn');
const taxRateInput = document.getElementById('taxRateInput');
const selectAllCheckbox = document.getElementById('selectAllCheckbox');
const batchDeleteBtn = document.getElementById('batchDeleteBtn');
const exportAllBtn = document.getElementById('exportAllBtn');

function formatPrice(n) {
  const num = Math.round(n * 100) / 100;
  // 千分位格式化
  return num.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

function buildCategoryOptions() {
  categorySelect.innerHTML = '';
  Object.keys(catalog).forEach((cat) => {
    const opt = document.createElement('option');
    opt.value = cat;
    opt.textContent = cat;
    categorySelect.appendChild(opt);
  });
}

function buildResourceOptions() {
  const cat = categorySelect.value;
  resourceSelect.innerHTML = '';
  const resources = catalog[cat];
  Object.keys(resources).forEach((name) => {
    const opt = document.createElement('option');
    opt.value = name;
    opt.textContent = name;
    resourceSelect.appendChild(opt);
  });
}

function renderSpecControls() {
  const cat = categorySelect.value;
  const resName = resourceSelect.value;
  const res = catalog[cat][resName];

  // Default unit
  const unit = res.unitName || res.defaultUnit || '';
  unitLabel.textContent = unit ? unit : '';

  specContainer.innerHTML = '';
  specContainer.hidden = true;

  if (res.pricingMode === 'fixed' && (res.presets?.length || res.custom)) {
    specContainer.hidden = false;
    const label = document.createElement('label');
    label.textContent = '规格';
    const select = document.createElement('select');
    select.id = 'presetSelect';
    res.presets?.forEach((p) => {
      const opt = document.createElement('option');
      opt.value = p.key;
      opt.textContent = `${p.label}`;
      select.appendChild(opt);
    });
    if (res.custom) {
      const opt = document.createElement('option');
      opt.value = '__custom__';
      opt.textContent = res.custom.label || '其它规格（自定义）';
      select.appendChild(opt);
    }
    specContainer.appendChild(label);
    specContainer.appendChild(select);

    select.addEventListener('change', () => {
      renderCustomFields(res, select.value);
      // 对于计算类资源，添加存储选择
      if (cat === '计算') {
        addStorageInputForCompute(res, select.value);
      }
    });
    renderCustomFields(res, select.value);
    
    // 对于计算类资源，添加存储选择
    if (cat === '计算') {
      addStorageInputForCompute(res, select.value);
    }
  } else if (res.pricingMode === 'custom') {
    specContainer.hidden = false;
    renderCustomFields(res, '__custom__');
    // 对于计算类资源，添加存储选择
    if (cat === '计算') {
      addStorageInputForCompute(res, '__custom__');
    }
  } else {
    // perUnit or simple fixed without presets
    // Nothing to render here
  }
}

function addStorageInputForCompute(resource, selection) {
  // 移除旧的存储输入框
  const oldDiskInput = document.getElementById('computeStorageInput');
  const oldDiskRow = oldDiskInput ? oldDiskInput.closest('.row') : null;
  if (oldDiskRow) {
    oldDiskRow.remove();
  }
  
  // 对于计算类资源，无论是固定规格还是自定义规格，都显示存储输入框
  const cat = categorySelect.value;
  if (cat !== '计算') {
    return;
  }
  
  // 创建存储输入框
  const diskRow = document.createElement('div');
  diskRow.className = 'row';
  diskRow.style.width = '100%';
  diskRow.style.minWidth = '100%';
  diskRow.style.flexWrap = 'wrap';
  
  const diskLabel = document.createElement('label');
  diskLabel.textContent = '存储';
  diskLabel.style.flexShrink = '0';
  diskLabel.style.width = '90px';
  diskLabel.style.minWidth = '90px';
  
  const diskInputEl = document.createElement('input');
  diskInputEl.type = 'number';
  diskInputEl.min = '0';
  diskInputEl.step = '0.1';
  diskInputEl.value = '0';
  diskInputEl.id = 'computeStorageInput';
  diskInputEl.placeholder = '可选';
  diskInputEl.style.minWidth = '100px';
  diskInputEl.style.flex = '0 1 auto';
  diskInputEl.style.maxWidth = '120px';
  
  const diskUnitSelect = document.createElement('select');
  diskUnitSelect.id = 'computeStorageUnit';
  diskUnitSelect.style.flex = '0 1 auto';
  diskUnitSelect.style.maxWidth = '60px';
  diskUnitSelect.style.marginLeft = '4px';
  const optGB = document.createElement('option');
  optGB.value = 'GB';
  optGB.textContent = 'GB';
  const optTB = document.createElement('option');
  optTB.value = 'TB';
  optTB.textContent = 'TB';
  optTB.selected = true;
  diskUnitSelect.appendChild(optGB);
  diskUnitSelect.appendChild(optTB);
  
  const diskSpan = document.createElement('span');
  diskSpan.textContent = '（块存储：3317元/T/年）';
  diskSpan.style.color = 'var(--muted)';
  diskSpan.style.fontSize = '11px';
  diskSpan.style.flexShrink = '0';
  
  diskRow.appendChild(diskLabel);
  diskRow.appendChild(diskInputEl);
  diskRow.appendChild(diskUnitSelect);
  diskRow.appendChild(diskSpan);
  specContainer.appendChild(diskRow);
}

function renderEditFields(item, res, editData) {
  if (!res) {
    // 如果没有资源定义，只显示规格文本输入
    return `<input type="text" class="edit-spec" value="${item.specText || ''}" placeholder="规格/说明" style="width: 100%; padding: 4px; margin-bottom: 4px; background: var(--card); border: 1px solid var(--border); border-radius: 4px; color: var(--text); font-size: 12px;" />`;
  }
  
  let html = '';
  const currentPresetKey = editData.presetKey || item.presetKey || (res.presets ? res.presets[0].key : null);
  const isCustom = currentPresetKey === '__custom__' || res.pricingMode === 'custom';
  
  // 如果是固定规格且有预设
  if (res.pricingMode === 'fixed' && res.presets) {
    html += `<select class="edit-preset-select" style="width: 100%; padding: 4px; margin-bottom: 4px; background: var(--card); border: 1px solid var(--border); border-radius: 4px; color: var(--text); font-size: 12px;">
      ${res.presets.map(p => `<option value="${p.key}" ${p.key === currentPresetKey ? 'selected' : ''}>${p.label}</option>`).join('')}
      ${res.custom ? `<option value="__custom__" ${currentPresetKey === '__custom__' ? 'selected' : ''}>${res.custom.label || '其它规格（自定义）'}</option>` : ''}
    </select>`;
    
    // 如果是自定义规格，显示自定义字段
    if (isCustom && res.custom && res.custom.fields) {
      res.custom.fields.forEach(f => {
        const value = editData.customValues?.[f.key] || 0;
        html += `<div style="display: flex; gap: 4px; margin-bottom: 4px; align-items: center;">
          <label style="font-size: 11px; color: var(--muted); width: 80px;">${f.label}:</label>
          <input type="number" class="edit-custom-field" data-key="${f.key}" value="${value}" min="0" step="${f.step || 1}" style="flex: 1; padding: 4px; background: var(--card); border: 1px solid var(--border); border-radius: 4px; color: var(--text); font-size: 11px;" />
          <span style="font-size: 11px; color: var(--muted);">${f.unit || ''}</span>
        </div>`;
      });
    }
    
    // 如果是计算类，添加存储输入（无论是否自定义）
    if (item.category === '计算') {
      const diskValue = editData.customValues?.disk || 0;
      const diskUnit = editData.customValues?.diskUnit || 'TB';
      html += `<div style="display: flex; gap: 4px; margin-bottom: 4px; align-items: center;">
        <label style="font-size: 11px; color: var(--muted); width: ${isCustom ? '80' : '60'}px;">存储:</label>
        <input type="number" class="edit-disk" value="${diskValue}" min="0" step="0.1" style="flex: 1; padding: 4px; background: var(--card); border: 1px solid var(--border); border-radius: 4px; color: var(--text); font-size: 11px;" />
        <select class="edit-disk-unit" style="width: 60px; padding: 4px; background: var(--card); border: 1px solid var(--border); border-radius: 4px; color: var(--text); font-size: 11px;">
          <option value="GB" ${diskUnit === 'GB' ? 'selected' : ''}>GB</option>
          <option value="TB" ${diskUnit === 'TB' ? 'selected' : ''}>TB</option>
        </select>
      </div>`;
    }
  } 
  // 如果是自定义规格或custom模式
  else if ((res.pricingMode === 'custom' || isCustom) && res.custom && res.custom.fields) {
    res.custom.fields.forEach(f => {
      const value = editData.customValues?.[f.key] || 0;
      html += `<div style="display: flex; gap: 4px; margin-bottom: 4px; align-items: center;">
        <label style="font-size: 11px; color: var(--muted); width: 80px;">${f.label}:</label>
        <input type="number" class="edit-custom-field" data-key="${f.key}" value="${value}" min="0" step="${f.step || 1}" style="flex: 1; padding: 4px; background: var(--card); border: 1px solid var(--border); border-radius: 4px; color: var(--text); font-size: 11px;" />
        <span style="font-size: 11px; color: var(--muted);">${f.unit || ''}</span>
      </div>`;
    });
    
    // 如果是计算类，添加存储输入
    if (item.category === '计算') {
      const diskValue = editData.customValues?.disk || 0;
      const diskUnit = editData.customValues?.diskUnit || 'TB';
      html += `<div style="display: flex; gap: 4px; margin-bottom: 4px; align-items: center;">
        <label style="font-size: 11px; color: var(--muted); width: 80px;">存储:</label>
        <input type="number" class="edit-disk" value="${diskValue}" min="0" step="0.1" style="flex: 1; padding: 4px; background: var(--card); border: 1px solid var(--border); border-radius: 4px; color: var(--text); font-size: 11px;" />
        <select class="edit-disk-unit" style="width: 60px; padding: 4px; background: var(--card); border: 1px solid var(--border); border-radius: 4px; color: var(--text); font-size: 11px;">
          <option value="GB" ${diskUnit === 'GB' ? 'selected' : ''}>GB</option>
          <option value="TB" ${diskUnit === 'TB' ? 'selected' : ''}>TB</option>
        </select>
      </div>`;
    }
  } else {
    // 其他情况，只显示规格文本
    html = `<input type="text" class="edit-spec" value="${item.specText || ''}" placeholder="规格/说明" style="width: 100%; padding: 4px; margin-bottom: 4px; background: var(--card); border: 1px solid var(--border); border-radius: 4px; color: var(--text); font-size: 12px;" />`;
  }
  
  return html;
}

// 计算编辑模式下的单价（基于编辑字段）
function calculateEditUnitPrice(item, res, tr) {
  if (!res) {
    return item.unitPrice;
  }
  
  const presetSelect = tr.querySelector('.edit-preset-select');
  const currentPresetKey = presetSelect ? presetSelect.value : (item.presetKey || null);
  
  if (res.pricingMode === 'perUnit') {
    return res.unitPrice;
  }
  
  if (res.pricingMode === 'fixed') {
    if (currentPresetKey && currentPresetKey !== '__custom__') {
      const p = res.presets.find((x) => x.key === currentPresetKey);
      if (!p) return item.unitPrice;
      
      let unitPrice = p.unitPrice;
      
      // 对于计算类资源，检查是否有存储选择
      if (item.category === '计算') {
        const diskInput = tr.querySelector('.edit-disk');
        const diskUnitSelect = tr.querySelector('.edit-disk-unit');
        let diskSize = diskInput ? Number(diskInput.value || 0) : 0;
        const diskUnit = diskUnitSelect ? diskUnitSelect.value : 'TB';
        
        // 如果是GB，转换为TB
        if (diskUnit === 'GB' && diskSize > 0) {
          diskSize = diskSize / 1024;
        }
        
        if (diskSize > 0) {
          // 存储价格按块存储计算：3317元/T/年
          const diskPrice = diskSize * 3317;
          unitPrice += diskPrice;
        }
      }
      
      return unitPrice;
    }
    
    // 自定义规格
    if (res.custom && currentPresetKey === '__custom__') {
      const values = {};
      tr.querySelectorAll('.edit-custom-field').forEach((el) => {
        if (el.dataset.key) {
          values[el.dataset.key] = Number(el.value || 0);
        }
      });
      
      // 处理存储输入（自定义规格时）
      if (item.category === '计算') {
        const diskInput = tr.querySelector('.edit-disk');
        const diskUnitSelect = tr.querySelector('.edit-disk-unit');
        let diskSize = diskInput ? Number(diskInput.value || 0) : 0;
        const diskUnit = diskUnitSelect ? diskUnitSelect.value : 'TB';
        
        // 如果是GB，转换为TB
        if (diskUnit === 'GB' && diskSize > 0) {
          diskSize = diskSize / 1024;
        }
        
        if (diskSize > 0) {
          values.disk = diskSize;
        }
      }
      
      let unitPrice = res.custom.formula(values);
      
      // 如果formula不包含disk，需要单独加上存储价格
      if (item.category === '计算' && values.disk && values.disk > 0) {
        const diskPrice = values.disk * 3317;
        unitPrice += diskPrice;
      }
      
      return unitPrice;
    }
  }
  
  if (res.pricingMode === 'custom') {
    const values = {};
    tr.querySelectorAll('.edit-custom-field').forEach((el) => {
      if (el.dataset.key) {
        values[el.dataset.key] = Number(el.value || 0);
      }
    });
    return res.formula(values);
  }
  
  return item.unitPrice;
}

function renderCustomFields(resource, selection) {
  // Remove existing field rows except the first two children (label + select) and storage input if exist
  const diskInput = document.getElementById('computeStorageInput');
  const diskRow = diskInput ? diskInput.closest('.row') : null;
  
  // 移除自定义字段行，但保留存储输入框
  const childrenToRemove = [];
  for (let i = specContainer.children.length - 1; i >= 2; i--) {
    const child = specContainer.children[i];
    if (child !== diskRow) {
      childrenToRemove.push(child);
    }
  }
  childrenToRemove.forEach(child => specContainer.removeChild(child));

  const customDef = selection === '__custom__' ? (resource.custom || resource) : null;
  if (!customDef || !customDef.fields) {
    return;
  }

  customDef.fields.forEach((f) => {
    const row = document.createElement('div');
    row.className = 'row';
    // 确保每行独立显示，不会被挤压，可以换行
    row.style.width = '100%';
    row.style.minWidth = '100%';
    row.style.flexWrap = 'wrap';

    const lbl = document.createElement('label');
    lbl.textContent = f.label;
    // 确保label不会被挤压
    lbl.style.flexShrink = '0';
    lbl.style.width = '90px';
    lbl.style.minWidth = '90px';
    
    const input = document.createElement('input');
    input.type = 'number';
    input.min = '0';
    input.step = String(f.step ?? 1);
    input.value = '0';
    input.dataset.key = f.key;
    // 设置input的最小宽度，确保输入框足够大
    input.style.minWidth = '100px';
    input.style.flex = '1 1 auto';
    
    // CPU字段限制只能输入整数
    if (f.key === 'cpu') {
      input.step = '1';
      input.addEventListener('input', (e) => {
        const value = e.target.value;
        if (value && !Number.isInteger(Number(value))) {
          e.target.value = Math.floor(Number(value));
        }
      });
    }
    
    const span = document.createElement('span');
    span.textContent = f.unit || '';
    span.style.flexShrink = '0';
    span.style.whiteSpace = 'nowrap';

    row.appendChild(lbl);
    row.appendChild(input);
    row.appendChild(span);
    specContainer.appendChild(row);
  });
}

function getCurrentUnitPrice() {
  const cat = categorySelect.value;
  const resName = resourceSelect.value;
  const res = catalog[cat][resName];

  if (res.pricingMode === 'perUnit') {
    return { unitPrice: res.unitPrice, specText: `${res.unitName || res.defaultUnit}` };
  }

  if (res.pricingMode === 'fixed') {
    const presetSelect = document.getElementById('presetSelect');
    const sel = presetSelect ? presetSelect.value : null;
    if (sel && sel !== '__custom__') {
      const p = res.presets.find((x) => x.key === sel);
      let unitPrice = p.unitPrice;
      let specText = p.label;
      
      // 对于计算类资源，检查是否有存储选择
      if (cat === '计算') {
        const diskInput = document.getElementById('computeStorageInput');
        const diskUnitSelect = document.getElementById('computeStorageUnit');
        let diskSize = diskInput ? Number(diskInput.value || 0) : 0;
        const diskUnit = diskUnitSelect ? diskUnitSelect.value : 'TB';
        
        // 如果是GB，转换为TB
        if (diskUnit === 'GB' && diskSize > 0) {
          diskSize = diskSize / 1024;
        }
        
        if (diskSize > 0) {
          // 存储价格按块存储计算：3317元/T/年
          const diskPrice = diskSize * 3317;
          unitPrice += diskPrice;
          // 优化显示格式：如"8核16G内存1T存储"
          const diskDisplay = diskUnit === 'GB' ? `${diskInput.value}G` : `${diskSize.toFixed(2)}T`;
          if (specText.includes('核') && specText.includes('G')) {
            specText = specText.replace('G', 'G内存') + `${diskDisplay}存储`;
          } else {
            specText += `${diskDisplay}存储`;
          }
        } else if (specText.includes('核') && specText.includes('G') && !specText.includes('内存')) {
          // 即使没有存储，也统一格式为"X核YG内存"
          specText = specText.replace('G', 'G内存');
        }
      }
      
      return { unitPrice, specText };
    }
    if (res.custom) {
      const values = {};
      [...specContainer.querySelectorAll('input[type="number"]').values()].forEach((el) => {
        if (el.id !== 'computeStorageInput' && el.dataset.key) {
          values[el.dataset.key] = Number(el.value || 0);
        }
      });
      
      // 处理存储输入（自定义规格时）
      if (cat === '计算') {
        const diskInput = document.getElementById('computeStorageInput');
        const diskUnitSelect = document.getElementById('computeStorageUnit');
        let diskSize = diskInput ? Number(diskInput.value || 0) : 0;
        const diskUnit = diskUnitSelect ? diskUnitSelect.value : 'TB';
        
        // 如果是GB，转换为TB
        if (diskUnit === 'GB' && diskSize > 0) {
          diskSize = diskSize / 1024;
        }
        
        if (diskSize > 0) {
          values.disk = diskSize;
          // 存储价格按块存储计算：3317元/T/年
          const diskPrice = diskSize * 3317;
          // 注意：这里不直接加到unitPrice，因为formula可能已经包含了disk
          // 如果formula不包含disk，需要单独加上
        }
      }
      
      let unitPrice = res.custom.formula(values);
      
      // 如果formula不包含disk，需要单独加上存储价格
      if (cat === '计算' && values.disk && values.disk > 0) {
        const diskPrice = values.disk * 3317;
        // 检查formula是否已经计算了disk（通过检查formula字符串或测试）
        // 这里假设formula不包含disk，所以加上
        unitPrice += diskPrice;
      }
      
      // 改进显示格式：对于ECS等，显示为"16核32G内存1T存储"这样的格式
      let specText = '';
      if (resName === 'ECS' && values.cpu && values.mem) {
        specText = `${values.cpu}核${values.mem}G内存`;
        if (values.disk && values.disk > 0) {
          const diskInput = document.getElementById('computeStorageInput');
          const diskUnitSelect = document.getElementById('computeStorageUnit');
          const diskUnit = diskUnitSelect ? diskUnitSelect.value : 'TB';
          const diskDisplay = diskUnit === 'GB' ? `${diskInput.value}G` : `${values.disk.toFixed(2)}T`;
          specText += `${diskDisplay}存储`;
        }
      } else {
        const parts = res.custom.fields.map((f) => {
          if (f.key === 'cpu') return `${values[f.key]}核`;
          if (f.key === 'mem') return `${values[f.key]}G内存`;
          if (f.key === 'disk') return `${values[f.key]}T存储`;
          return `${values[f.key]}${f.unit || ''}`;
        });
        specText = parts.join('');
        // 如果有额外的存储输入
        if (cat === '计算' && values.disk && values.disk > 0 && !specText.includes('存储')) {
          const diskInput = document.getElementById('computeStorageInput');
          const diskUnitSelect = document.getElementById('computeStorageUnit');
          const diskUnit = diskUnitSelect ? diskUnitSelect.value : 'TB';
          const diskDisplay = diskUnit === 'GB' ? `${diskInput.value}G` : `${values.disk.toFixed(2)}T`;
          specText += `${diskDisplay}存储`;
        }
      }
      return { unitPrice, specText: specText || '自定义规格' };
    }
  }

  if (res.pricingMode === 'custom') {
    const values = {};
    [...specContainer.querySelectorAll('input[type="number"]').values()].forEach((el) => {
      values[el.dataset.key] = Number(el.value || 0);
    });
    const unitPrice = res.formula(values);
    const parts = res.fields.map((f) => `${f.label}${values[f.key]}${f.unit || ''}`);
    return { unitPrice, specText: `自定义(${parts.join(', ')})` };
  }

  // Fallback
  return { unitPrice: 0, specText: '' };
}

function addCurrentItem() {
  const cat = categorySelect.value;
  const resName = resourceSelect.value;
  const res = catalog[cat][resName];
  const qty = Number(quantityInput.value || 0);
  let years = Number(yearsInput.value || 1);
  const unitType = durationUnit ? durationUnit.value : 'year';
  
  // 如果是月份，转换为年
  if (unitType === 'month') {
    years = years / 12;
  }
  
  // 输入验证
  if (qty <= 0) {
    alert('数量必须大于0');
    return;
  }
  if (years <= 0) {
    alert('使用时长必须大于0');
    return;
  }
  
  const { unitPrice, specText } = getCurrentUnitPrice();
  const note = noteInput.value.trim();
  const unit = res.unitName || res.defaultUnit || '';
  const level1 = (level1Input.value || '').trim() || deriveLevel1(cat);
  const level2 = (level2Input.value || '').trim() || deriveLevel2(resName);
  const os = osSelect.value || '/';

  // 保存规格选择的详细信息，以便后续编辑
  let presetKey = null;
  let customValues = {};
  const presetSelect = document.getElementById('presetSelect');
  if (presetSelect && presetSelect.value && presetSelect.value !== '__custom__') {
    presetKey = presetSelect.value;
  } else if (res.pricingMode === 'custom' || (presetSelect && presetSelect.value === '__custom__')) {
    // 保存自定义字段的值
    [...specContainer.querySelectorAll('input[type="number"]')].forEach((el) => {
      if (el.id !== 'computeStorageInput' && el.dataset.key) {
        customValues[el.dataset.key] = Number(el.value || 0);
      }
    });
    // 保存存储值
    if (cat === '计算') {
      const diskInput = document.getElementById('computeStorageInput');
      const diskUnitSelect = document.getElementById('computeStorageUnit');
      if (diskInput && diskUnitSelect) {
        customValues.disk = Number(diskInput.value || 0);
        customValues.diskUnit = diskUnitSelect.value;
      }
    }
  }
  
  const item = {
    category: cat,
    resource: resName,
    specText,
    unitPrice,
    quantity: qty,
    unit,
    note,
    level1,
    level2,
    os,
    years,
    isMaintenance: false, // 标记是否为运维服务
    presetKey, // 保存预设key
    customValues, // 保存自定义值
    pricingMode: res.pricingMode // 保存定价模式
  };
  state.items.push(item);
  
  // 更新或添加运维服务
  updateMaintenanceService();
  
  renderItems();
  // 自动保存到本地存储
  saveToLocalStorage();
  // 清空表单
  resetForm();
}

function updateMaintenanceService() {
  // 计算非运维服务的总和
  const otherItemsTotal = state.items
    .filter(item => !item.isMaintenance)
    .reduce((sum, item) => sum + (item.unitPrice * item.quantity * (item.years || 1)), 0);
  
  // 运维服务价格 = 其他项总和 * 0.1
  const maintenancePrice = otherItemsTotal * 0.1;
  
  // 查找是否已有运维服务
  const maintenanceIndex = state.items.findIndex(item => item.isMaintenance);
  
  if (maintenanceIndex >= 0) {
    // 更新现有运维服务
    state.items[maintenanceIndex].unitPrice = maintenancePrice;
  } else {
    // 添加新的运维服务
    const maintenanceItem = {
      category: '运维服务',
      resource: '云运维服务',
      specText: '天工云资源开通、配置\n天工云资源监控\n天工云资源故障处理\n天工云资源备份配置\n云安全监控与巡检\n云主机漏洞扫描\n云主机安全加固指导\n安全事件应急响应',
      unitPrice: maintenancePrice,
      quantity: 1,
      unit: '年',
      note: '',
      level1: '运维服务',
      level2: '云运维服务',
      os: '/',
      years: 1,
      isMaintenance: true
    };
    state.items.push(maintenanceItem);
  }
}

function resetForm() {
  quantityInput.value = '1';
  yearsInput.value = '1';
  if (durationUnit) durationUnit.value = 'year';
  noteInput.value = '';
  level1Input.value = '';
  level2Input.value = '';
  osSelect.value = '/';
  
  // 清空自定义规格输入框
  const customInputs = specContainer.querySelectorAll('input[type="number"]');
  customInputs.forEach(input => {
    if (input.id !== 'computeStorageInput') {
      input.value = '0';
    } else {
      input.value = '0';
    }
  });
  
  // 重置规格选择到第一个选项
  const presetSelect = document.getElementById('presetSelect');
  if (presetSelect && presetSelect.options.length > 0) {
    presetSelect.value = presetSelect.options[0].value;
    presetSelect.dispatchEvent(new Event('change'));
  }
}

function renderItems() {
  itemsTbody.innerHTML = '';
  let total = 0;
  state.items.forEach((item, idx) => {
    const tr = document.createElement('tr');
    const isEditing = state.editingIndex === idx;
    
    if (isEditing) {
      // 编辑模式 - 根据资源类型显示相应的输入字段
      const editData = state.editingData || { ...item };
      const res = catalog[item.category] && catalog[item.category][item.resource];
      const editFields = renderEditFields(item, res, editData);
      const currentPrice = editData.calculatedPrice || item.unitPrice;
      const subtotal = currentPrice * editData.quantity * (editData.years || 1);
      total += subtotal;
      tr.style.backgroundColor = 'rgba(79, 140, 255, 0.15)';
      
      tr.innerHTML = `
        <td><input type="checkbox" class="item-checkbox" data-idx="${idx}" disabled /></td>
        <td>${idx + 1}</td>
        <td>${item.category}</td>
        <td>${item.resource}</td>
        <td>
          ${editFields}
          <input type="text" class="edit-note" value="${item.note || ''}" placeholder="备注（可选）" style="width: 100%; padding: 4px; margin-top: 4px; background: var(--card); border: 1px solid var(--border); border-radius: 4px; color: var(--text); font-size: 11px;" />
        </td>
        <td class="right">
          <input type="number" class="edit-quantity" value="${editData.quantity}" min="0" step="1" style="width: 80px; padding: 4px; text-align: right; background: var(--card); border: 1px solid var(--border); border-radius: 4px; color: var(--text);" />
          <span style="margin-left: 4px;">${item.unit || ''}</span>
          <div style="margin-top: 4px; font-size: 11px; color: var(--muted);">使用时长: 
            <input type="number" class="edit-years" value="${editData.years || 1}" min="0" step="0.01" style="width: 60px; padding: 2px; text-align: right; background: var(--card); border: 1px solid var(--border); border-radius: 4px; color: var(--text); font-size: 11px;" />
            年
          </div>
        </td>
        <td class="right edit-unitprice">
          <div class="edit-price-display" style="font-weight: bold;">${formatPrice(state.showTaxFree ? currentPrice : currentPrice * (1 + (Number(taxRateInput.value) || 0)))}</div>
          ${state.showTaxFree ? `<div style="font-size: 11px; color: var(--muted); margin-top: 4px;">含税: ${formatPrice(currentPrice * (1 + (Number(taxRateInput.value) || 0)))}</div>` : ''}
        </td>
        <td class="right edit-subtotal">
          ${formatPrice(state.showTaxFree ? subtotal : subtotal * (1 + (Number(taxRateInput.value) || 0)))}
          ${state.showTaxFree ? `<div style="font-size: 11px; color: var(--muted);">含税: ${formatPrice(subtotal * (1 + (Number(taxRateInput.value) || 0)))}</div>` : ''}
        </td>
        <td class="right">
          <button class="save-btn" data-idx="${idx}" style="margin-right: 4px;">保存</button>
          <button class="cancel-btn" data-idx="${idx}">取消</button>
        </td>
      `;
    } else {
      // 正常显示模式
      const subtotal = item.unitPrice * item.quantity * (item.years || 1);
      total += subtotal;

      tr.innerHTML = `
        <td><input type="checkbox" class="item-checkbox" data-idx="${idx}" /></td>
        <td>${idx + 1}</td>
        <td>${item.category}</td>
        <td>${item.resource}</td>
        <td style="white-space: pre-line;">${item.specText || '-' }${item.note ? `（${item.note}）` : ''}</td>
        <td class="right">
          ${item.quantity} ${item.unit || ''}
          ${item.years && item.years !== 1 ? `<div style="font-size: 11px; color: var(--muted); margin-top: 2px;">时长: ${item.years}年</div>` : ''}
        </td>
        <td class="right">
          ${state.showTaxFree ? `<div>不含税: ${formatPrice(item.unitPrice)}</div><div style="font-size: 11px; color: var(--muted);">含税: ${formatPrice(item.unitPrice * (1 + (Number(taxRateInput.value) || 0)))}</div>` : formatPrice(item.unitPrice * (1 + (Number(taxRateInput.value) || 0)))}
        </td>
        <td class="right">
          ${state.showTaxFree ? `<div>不含税: ${formatPrice(subtotal)}</div><div style="font-size: 11px; color: var(--muted);">含税: ${formatPrice(subtotal * (1 + (Number(taxRateInput.value) || 0)))}</div>` : formatPrice(subtotal * (1 + (Number(taxRateInput.value) || 0)))}
        </td>
        <td class="right action-buttons">
          <button class="edit-btn" data-idx="${idx}" style="opacity: 0; transition: opacity 0.2s;">编辑</button>
          <button class="move-up-btn" data-idx="${idx}" style="opacity: 0; transition: opacity 0.2s; padding: 4px 8px; font-size: 11px; background: linear-gradient(180deg, #52c41a, #389e0d);" title="上移">↑</button>
          <button class="move-down-btn" data-idx="${idx}" style="opacity: 0; transition: opacity 0.2s; padding: 4px 8px; font-size: 11px; background: linear-gradient(180deg, #52c41a, #389e0d);" title="下移">↓</button>
          <button class="move-top-btn" data-idx="${idx}" style="opacity: 0; transition: opacity 0.2s; padding: 4px 8px; font-size: 11px; background: linear-gradient(180deg, #1890ff, #096dd9);" title="置顶">⇈</button>
          <button class="move-bottom-btn" data-idx="${idx}" style="opacity: 0; transition: opacity 0.2s; padding: 4px 8px; font-size: 11px; background: linear-gradient(180deg, #1890ff, #096dd9);" title="排到最后">⇊</button>
          <button class="danger delete-btn" data-idx="${idx}" style="opacity: 0; transition: opacity 0.2s;">删除</button>
        </td>
      `;
    }
    
    itemsTbody.appendChild(tr);
  });
  
  // 根据是否显示不含税价格来决定合计显示
  const taxRate = Number(taxRateInput.value) || 0;
  const displayTotal = state.showTaxFree ? total : total * (1 + taxRate);
  grandTotalEl.textContent = formatPrice(displayTotal);

  // 绑定删除按钮（带确认对话框）
  itemsTbody.querySelectorAll('.delete-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const i = Number(btn.dataset.idx);
      const item = state.items[i];
      const itemDesc = `${item.category} - ${item.resource}${item.specText ? ` (${item.specText})` : ''}`;
      
      if (confirm(`确定要删除以下项目吗？\n\n${itemDesc}\n\n此操作无法撤销。`)) {
        if (state.editingIndex === i) {
          cancelEdit();
        }
        state.items.splice(i, 1);
        if (state.editingIndex !== null && state.editingIndex > i) {
          state.editingIndex--;
        }
        // 更新运维服务
        updateMaintenanceService();
        renderItems();
        updateBatchDeleteButton();
        updateSelectedItemsTotal();
        // 自动保存到本地存储
        saveToLocalStorage();
      }
    });
  });
  
  // 绑定编辑按钮
  itemsTbody.querySelectorAll('.edit-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const i = Number(btn.dataset.idx);
      startInlineEdit(i);
    });
  });
  
  // 绑定上移按钮
  itemsTbody.querySelectorAll('.move-up-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.idx);
      if (idx > 0) {
        const item = state.items.splice(idx, 1)[0];
        state.items.splice(idx - 1, 0, item);
        if (state.editingIndex !== null) {
          if (state.editingIndex === idx) {
            state.editingIndex = idx - 1;
          } else if (state.editingIndex === idx - 1) {
            state.editingIndex = idx;
          }
        }
        renderItems();
        updateSelectedItemsTotal();
      }
    });
  });
  
  // 绑定下移按钮
  itemsTbody.querySelectorAll('.move-down-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.idx);
      if (idx < state.items.length - 1) {
        const item = state.items.splice(idx, 1)[0];
        state.items.splice(idx + 1, 0, item);
        if (state.editingIndex !== null) {
          if (state.editingIndex === idx) {
            state.editingIndex = idx + 1;
          } else if (state.editingIndex === idx + 1) {
            state.editingIndex = idx;
          }
        }
        renderItems();
        updateSelectedItemsTotal();
      }
    });
  });
  
  // 绑定置顶按钮
  itemsTbody.querySelectorAll('.move-top-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.idx);
      if (idx > 0) {
        const item = state.items.splice(idx, 1)[0];
        state.items.unshift(item);
        if (state.editingIndex !== null) {
          if (state.editingIndex === idx) {
            state.editingIndex = 0;
          } else if (state.editingIndex < idx) {
            state.editingIndex++;
          }
        }
        renderItems();
        updateSelectedItemsTotal();
      }
    });
  });
  
  // 绑定排到最后按钮
  itemsTbody.querySelectorAll('.move-bottom-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.idx);
      if (idx < state.items.length - 1) {
        const item = state.items.splice(idx, 1)[0];
        state.items.push(item);
        if (state.editingIndex !== null) {
          if (state.editingIndex === idx) {
            state.editingIndex = state.items.length - 1;
          } else if (state.editingIndex > idx) {
            state.editingIndex--;
          }
        }
        renderItems();
        updateSelectedItemsTotal();
      }
    });
  });

  // 绑定保存按钮
  itemsTbody.querySelectorAll('.save-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const i = Number(btn.dataset.idx);
      saveInlineEdit(i);
    });
  });

  // 绑定取消按钮
  itemsTbody.querySelectorAll('.cancel-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      cancelEdit();
    });
  });

  // 绑定复选框
  itemsTbody.querySelectorAll('.item-checkbox:not(:disabled)').forEach((checkbox) => {
    checkbox.addEventListener('change', () => {
      updateBatchDeleteButton();
      updateSelectAllCheckbox();
      updateSelectedItemsTotal();
    });
  });
  
  // 绑定行悬停事件以显示/隐藏按钮
  itemsTbody.querySelectorAll('tr').forEach((tr) => {
    const actionButtons = tr.querySelector('.action-buttons');
    if (actionButtons) {
      tr.addEventListener('mouseenter', () => {
        const buttons = actionButtons.querySelectorAll('button');
        buttons.forEach(btn => btn.style.opacity = '1');
      });
      tr.addEventListener('mouseleave', () => {
        const buttons = actionButtons.querySelectorAll('button');
        buttons.forEach(btn => btn.style.opacity = '0');
      });
    }
  });
  
  updateSelectAllCheckbox();
  updateBatchDeleteButton();
}

function startInlineEdit(index) {
  // 如果已经在编辑其他项目，先取消
  if (state.editingIndex !== null && state.editingIndex !== index) {
    cancelEdit();
  }
  
  state.editingIndex = index;
  state.editingData = { ...state.items[index] };
  renderItems();
  
  // 聚焦到数量输入框并绑定键盘事件
  setTimeout(() => {
    const tr = itemsTbody.querySelector(`tr:nth-child(${index + 1})`);
    if (!tr) return;
    
    const quantityInput = tr.querySelector('.edit-quantity');
    const yearsInput = tr.querySelector('.edit-years');
    const noteInput = tr.querySelector('.edit-note');
    
    // 键盘事件处理
    const handleKeyDown = (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        saveInlineEdit(index);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        cancelEdit();
      }
    };
    
    const item = state.items[index];
    const res = catalog[item.category] && catalog[item.category][item.resource];
    
    // 实时更新小计和合计
    const updateSubtotal = () => {
      // 重新获取当前输入框的值
      const qtyEl = tr.querySelector('.edit-quantity');
      const yrsEl = tr.querySelector('.edit-years');
      const qty = Number(qtyEl?.value || 0);
      const yrs = Number(yrsEl?.value || 1);
      
      // 重新计算单价（基于当前编辑字段）
      const currentPrice = calculateEditUnitPrice(item, res, tr);
      
      // 更新编辑数据中的单价
      if (state.editingData) {
        state.editingData.calculatedPrice = currentPrice;
        state.editingData.quantity = qty;
        state.editingData.years = yrs;
      }
      
      const newSubtotal = currentPrice * qty * yrs;
      const taxRate = Number(taxRateInput.value) || 0;
      
      // 更新单价显示
      const priceDisplay = tr.querySelector('.edit-price-display');
      if (priceDisplay) {
        priceDisplay.textContent = formatPrice(state.showTaxFree ? currentPrice : currentPrice * (1 + taxRate));
      }
      
      // 更新小计显示
      const subtotalCell = tr.querySelector('.edit-subtotal');
      if (subtotalCell) {
        const displaySubtotal = state.showTaxFree ? newSubtotal : newSubtotal * (1 + taxRate);
        subtotalCell.innerHTML = formatPrice(displaySubtotal) + 
          (state.showTaxFree ? `<div style="font-size: 11px; color: var(--muted);">含税: ${formatPrice(newSubtotal * (1 + taxRate))}</div>` : '');
      }
      
      // 更新合计
      let total = 0;
      state.items.forEach((itm, i) => {
        if (i === index) {
          total += newSubtotal;
        } else {
          total += itm.unitPrice * itm.quantity * (itm.years || 1);
        }
      });
      const taxRateForTotal = Number(taxRateInput.value) || 0;
      grandTotalEl.textContent = formatPrice(state.showTaxFree ? total : total * (1 + taxRateForTotal));
    };
    
    // 处理预设选择变化（需要重新渲染字段）
    const handlePresetChange = () => {
      const presetSelect = tr.querySelector('.edit-preset-select');
      if (!presetSelect) return;
      
      const newPresetKey = presetSelect.value;
      if (state.editingData) {
        state.editingData.presetKey = newPresetKey;
        // 如果是切换到自定义，初始化customValues
        if (newPresetKey === '__custom__' && !state.editingData.customValues) {
          state.editingData.customValues = {};
        }
      }
      
      // 重新渲染编辑字段
      const specCell = tr.querySelector('td:nth-child(5)');
      if (specCell && res) {
        const editFields = renderEditFields(item, res, state.editingData);
        const noteInput = tr.querySelector('.edit-note');
        const noteValue = noteInput ? noteInput.value : '';
        specCell.innerHTML = editFields + 
          `<input type="text" class="edit-note" value="${noteValue}" placeholder="备注（可选）" style="width: 100%; padding: 4px; margin-top: 4px; background: var(--card); border: 1px solid var(--border); border-radius: 4px; color: var(--text); font-size: 11px;" />`;
        
        // 重新绑定事件
        setTimeout(() => {
          const newNoteInput = tr.querySelector('.edit-note');
          if (newNoteInput) {
            newNoteInput.addEventListener('keydown', handleKeyDown);
          }
          
          tr.querySelectorAll('.edit-custom-field, .edit-disk, .edit-disk-unit').forEach(input => {
            input.addEventListener('input', updateSubtotal);
            input.addEventListener('change', updateSubtotal);
            input.addEventListener('keydown', handleKeyDown);
          });
          
          const newPresetSelect = tr.querySelector('.edit-preset-select');
          if (newPresetSelect) {
            newPresetSelect.addEventListener('change', handlePresetChange);
          }
          
          // CPU字段限制只能输入整数
          tr.querySelectorAll('.edit-custom-field[data-key="cpu"]').forEach(input => {
            input.addEventListener('input', (e) => {
              const value = e.target.value;
              if (value && !Number.isInteger(Number(value))) {
                e.target.value = Math.floor(Number(value));
              }
            });
          });
        }, 10);
      }
      
      // 更新价格
      updateSubtotal();
    };
    
    // 为所有输入框绑定键盘事件和输入事件
    if (quantityInput) {
      quantityInput.addEventListener('keydown', handleKeyDown);
      quantityInput.addEventListener('input', updateSubtotal);
      quantityInput.addEventListener('change', updateSubtotal);
    }
    
    if (yearsInput) {
      yearsInput.addEventListener('keydown', handleKeyDown);
      yearsInput.addEventListener('input', updateSubtotal);
      yearsInput.addEventListener('change', updateSubtotal);
    }
    
    // 绑定预设选择变化
    const presetSelect = tr.querySelector('.edit-preset-select');
    if (presetSelect) {
      presetSelect.addEventListener('change', handlePresetChange);
    }
    
    // 绑定自定义字段变化
    tr.querySelectorAll('.edit-custom-field, .edit-disk, .edit-disk-unit').forEach(input => {
      input.addEventListener('input', updateSubtotal);
      input.addEventListener('change', updateSubtotal);
      input.addEventListener('keydown', handleKeyDown);
    });
    
    // CPU字段限制只能输入整数
    tr.querySelectorAll('.edit-custom-field[data-key="cpu"]').forEach(input => {
      input.addEventListener('input', (e) => {
        const value = e.target.value;
        if (value && !Number.isInteger(Number(value))) {
          e.target.value = Math.floor(Number(value));
        }
      });
    });
    
    if (noteInput) {
      noteInput.addEventListener('keydown', handleKeyDown);
    }
    
    // 聚焦到数量输入框
    if (quantityInput) {
      quantityInput.focus();
      quantityInput.select();
    }
  }, 50);
}

function saveInlineEdit(index) {
  const tr = itemsTbody.querySelector(`tr:nth-child(${index + 1})`);
  if (!tr) return;
  
  const quantity = Number(tr.querySelector('.edit-quantity')?.value || 0);
  const years = Number(tr.querySelector('.edit-years')?.value || 1);
  const note = tr.querySelector('.edit-note')?.value || '';
  const spec = tr.querySelector('.edit-spec')?.value || '';
  
  // 输入验证：数量必须>=0，使用时长必须>0
  if (quantity < 0) {
    alert('数量不能小于0');
    return;
  }
  if (years <= 0) {
    alert('使用时长必须大于0');
    return;
  }
  
  // 更新项目数据
  const item = state.items[index];
  const res = catalog[item.category] && catalog[item.category][item.resource];
  
  // 重新计算单价和规格文本
  let newUnitPrice = item.unitPrice;
  let newSpecText = item.specText;
  
  if (res && state.editingData) {
    // 使用计算出的价格
    newUnitPrice = state.editingData.calculatedPrice || calculateEditUnitPrice(item, res, tr);
    
    // 更新规格文本
    const presetSelect = tr.querySelector('.edit-preset-select');
    const currentPresetKey = presetSelect ? presetSelect.value : (item.presetKey || null);
    
    if (res.pricingMode === 'fixed' && res.presets) {
      if (currentPresetKey && currentPresetKey !== '__custom__') {
        const p = res.presets.find((x) => x.key === currentPresetKey);
        if (p) {
          newSpecText = p.label;
          
          // 对于计算类资源，检查是否有存储选择
          if (item.category === '计算') {
            const diskInput = tr.querySelector('.edit-disk');
            const diskUnitSelect = tr.querySelector('.edit-disk-unit');
            let diskSize = diskInput ? Number(diskInput.value || 0) : 0;
            const diskUnit = diskUnitSelect ? diskUnitSelect.value : 'TB';
            
            // 如果是GB，转换为TB
            if (diskUnit === 'GB' && diskSize > 0) {
              diskSize = diskSize / 1024;
            }
            
            if (diskSize > 0) {
              const diskDisplay = diskUnit === 'GB' ? `${diskInput.value}G` : `${diskSize.toFixed(2)}T`;
              if (newSpecText.includes('核') && newSpecText.includes('G')) {
                newSpecText = newSpecText.replace('G', 'G内存') + `${diskDisplay}存储`;
              } else {
                newSpecText += `${diskDisplay}存储`;
              }
            } else if (newSpecText.includes('核') && newSpecText.includes('G') && !newSpecText.includes('内存')) {
              newSpecText = newSpecText.replace('G', 'G内存');
            }
          }
        }
      } else if (currentPresetKey === '__custom__' && res.custom) {
        // 自定义规格
        const values = {};
        tr.querySelectorAll('.edit-custom-field').forEach((el) => {
          if (el.dataset.key) {
            values[el.dataset.key] = Number(el.value || 0);
          }
        });
        
        // 处理存储输入
        if (item.category === '计算') {
          const diskInput = tr.querySelector('.edit-disk');
          const diskUnitSelect = tr.querySelector('.edit-disk-unit');
          let diskSize = diskInput ? Number(diskInput.value || 0) : 0;
          const diskUnit = diskUnitSelect ? diskUnitSelect.value : 'TB';
          
          if (diskUnit === 'GB' && diskSize > 0) {
            diskSize = diskSize / 1024;
          }
          
          if (diskSize > 0) {
            values.disk = diskSize;
          }
        }
        
        // 生成规格文本
        if (item.resource === 'ECS' && values.cpu && values.mem) {
          newSpecText = `${values.cpu}核${values.mem}G内存`;
          if (values.disk && values.disk > 0) {
            const diskInput = tr.querySelector('.edit-disk');
            const diskUnitSelect = tr.querySelector('.edit-disk-unit');
            const diskUnit = diskUnitSelect ? diskUnitSelect.value : 'TB';
            const diskDisplay = diskUnit === 'GB' ? `${diskInput.value}G` : `${values.disk.toFixed(2)}T`;
            newSpecText += `${diskDisplay}存储`;
          }
        } else {
          const parts = res.custom.fields.map((f) => {
            if (f.key === 'cpu') return `${values[f.key]}核`;
            if (f.key === 'mem') return `${values[f.key]}G内存`;
            if (f.key === 'disk') return `${values[f.key]}T存储`;
            return `${values[f.key]}${f.unit || ''}`;
          });
          newSpecText = parts.join('');
          if (item.category === '计算' && values.disk && values.disk > 0 && !newSpecText.includes('存储')) {
            const diskInput = tr.querySelector('.edit-disk');
            const diskUnitSelect = tr.querySelector('.edit-disk-unit');
            const diskUnit = diskUnitSelect ? diskUnitSelect.value : 'TB';
            const diskDisplay = diskUnit === 'GB' ? `${diskInput.value}G` : `${values.disk.toFixed(2)}T`;
            newSpecText += `${diskDisplay}存储`;
          }
        }
        
        // 保存customValues
        item.customValues = values;
        if (item.category === '计算') {
          const diskInput = tr.querySelector('.edit-disk');
          const diskUnitSelect = tr.querySelector('.edit-disk-unit');
          if (diskInput && diskUnitSelect) {
            item.customValues.disk = Number(diskInput.value || 0);
            item.customValues.diskUnit = diskUnitSelect.value;
          }
        }
      }
      
      // 保存presetKey
      if (presetSelect) {
        item.presetKey = presetSelect.value;
      }
    }
  } else if (spec.trim()) {
    // 如果用户手动输入了规格文本，使用它
    newSpecText = spec.trim();
  }
  
  // 更新项目数据
  item.quantity = quantity;
  item.years = years;
  item.note = note.trim();
  item.specText = newSpecText;
  item.unitPrice = newUnitPrice;
  
  // 清除编辑状态
  state.editingIndex = null;
  state.editingData = null;
  
  // 更新运维服务（如果修改的不是运维服务本身）
  if (!item.isMaintenance) {
    updateMaintenanceService();
  }
  
  renderItems();
  updateBatchDeleteButton();
  updateSelectedItemsTotal();
  // 自动保存到本地存储
  saveToLocalStorage();
}

function cancelEdit() {
  state.editingIndex = null;
  state.editingData = null;
  renderItems();
}

function updateSelectedItemsTotal() {
  const selectedCheckboxes = itemsTbody.querySelectorAll('.item-checkbox:checked:not([disabled])');
  let selectedTotal = 0;
  
  selectedCheckboxes.forEach(checkbox => {
    const idx = Number(checkbox.dataset.idx);
    const item = state.items[idx];
    if (item) {
      selectedTotal += item.unitPrice * item.quantity * (item.years || 1);
    }
  });
  
  const selectedTotalEl = document.getElementById('selectedItemsTotal');
  const selectedTotalAmountEl = document.getElementById('selectedTotalAmount');
  
  if (selectedCheckboxes.length > 0) {
    if (selectedTotalEl) selectedTotalEl.style.display = 'block';
    if (selectedTotalAmountEl) selectedTotalAmountEl.textContent = formatPrice(selectedTotal);
  } else {
    if (selectedTotalEl) selectedTotalEl.style.display = 'none';
  }
}

function updateBatchDeleteButton() {
  const checked = itemsTbody.querySelectorAll('.item-checkbox:checked');
  if (checked.length > 0) {
    batchDeleteBtn.style.display = 'inline-block';
  } else {
    batchDeleteBtn.style.display = 'none';
  }
  updateSelectedItemsTotal();
}

function updateSelectAllCheckbox() {
  const checkboxes = itemsTbody.querySelectorAll('.item-checkbox:not(:disabled)');
  const checked = itemsTbody.querySelectorAll('.item-checkbox:checked');
  if (selectAllCheckbox) {
    selectAllCheckbox.checked = checkboxes.length > 0 && checked.length === checkboxes.length;
    selectAllCheckbox.indeterminate = checked.length > 0 && checked.length < checkboxes.length;
  }
}

function toCSVValue(v) {
  if (v == null) return '';
  const s = String(v).replaceAll('"', '""');
  if (s.includes(',') || s.includes('\n') || s.includes('"')) {
    return `"${s}"`;
  }
  return s;
}

function deriveLevel1(cat) {
  // Simple mapping to business-friendly 一级分类
  const map = {
    '计算': '计算',
    '存储': '存储',
    '网络': '网络',
    '数据库': '存储', // RDS等归到存储
    '中间件': '消息队列',
    '大数据': '大数据',
    '等保二级': '安全组件',
    '等保三级': '安全组件',
    '咨询与服务': '运维服务'
  };
  return map[cat] || cat;
}

function deriveLevel2(resource) {
  // Common cases - 根据实际业务映射
  if (resource === 'ECS') return '虚拟机（ECS)';
  if (resource === '互联网带宽') return '互联网带宽';
  if (resource === '互联网IP') return '互联网IP';
  if (resource === '负载均衡') return '负载均衡';
  if (resource === '对象存储') return '对象存储';
  if (resource === 'RDS mysql') return 'RDS mysql8.0';
  if (resource === 'Redis 主从版' || resource === 'Redis 集群版') return 'Redis';
  if (resource === 'RocketMQ') return 'RocketMQ';
  if (resource === 'WAF防火墙' || resource === 'WAF') return 'WAF';
  if (resource === '云安全管理中心') return '云安全管理中心';
  if (resource === '堡垒机') return '堡垒机';
  if (resource === '安骑士主机安全防护') return '安骑士主机安全服务';
  if (resource.includes('运维')) return '云运维服务';
  if (resource === '等保测评') return '等保测评服务';
  return resource;
}

function formatUnitForExport(unit, resource) {
  // 根据资源类型格式化单位显示
  if (resource === '互联网带宽') {
    return '1M/年';
  }
  if (unit === 'T') {
    return 'T/年';
  }
  if (unit === '个' || unit === '台' || unit === '实例' || unit === '套' || unit === '组' || unit === '次') {
    return '个/年';
  }
  if (unit === '域名') {
    return '域名/年';
  }
  if (unit === 'ECS资产' || unit === '主机') {
    return '主机/年';
  }
  if (unit === '资产') {
    return '资产/年';
  }
  if (unit === '年') {
    return '年';
  }
  if (unit === '任务') {
    return '任务/年';
  }
  if (unit === 'TPS') {
    return 'TPS/年';
  }
  if (unit === 'RPS') {
    return 'RPS/年';
  }
  if (unit === '用户') {
    return '用户/年';
  }
  if (unit === 'G') {
    return 'G/年';
  }
  if (unit === 'M') {
    return 'M/年';
  }
  if (unit === 'SSL连接数') {
    return 'SSL连接数/年';
  }
  return unit ? `${unit}/年` : '/年';
}

function parseAndImportCSV(csvText) {
  const lines = csvText.split(/\r?\n/).filter(line => line.trim());
  if (lines.length < 2) {
    throw new Error('CSV文件格式不正确，至少需要表头和数据行');
  }
  
  // 解析CSV行（处理引号和逗号，保留换行符）
  function parseCSVLine(line) {
    const cols = [];
    let current = '';
    let inQuotes = false;
    for (let j = 0; j < line.length; j++) {
      const char = line[j];
      if (char === '"') {
        if (inQuotes && line[j + 1] === '"') {
          current += '"';
          j++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (char === ',' && !inQuotes) {
        // 对于引号内的字段，保留原始内容（包括换行符）
        // 对于非引号字段，去除首尾空白
        cols.push(inQuotes ? current : current.trim());
        current = '';
      } else {
        current += char;
      }
    }
    // 最后一个字段
    cols.push(inQuotes ? current : current.trim());
    return cols;
  }
  
  // 解析表头，查找各列的索引
  const header = parseCSVLine(lines[0]);
  const getColIndex = (keywords) => {
    for (let i = 0; i < header.length; i++) {
      const h = header[i].toLowerCase().replace(/\s/g, '');
      if (keywords.some(k => h.includes(k.toLowerCase().replace(/\s/g, '')))) return i;
    }
    return -1;
  };
  
  const level1Idx = getColIndex(['一级', '服务子类（一级）', '服务子类']);
  const level2Idx = getColIndex(['二级', '服务子类（二级）']);
  const specIdx = getColIndex(['规格', '服务规格']);
  const noteIdx = getColIndex(['备注', '服务备注']);
  const unitIdx = getColIndex(['单位']);
  const qtyIdx = getColIndex(['数量']);
  const yearsIdx = getColIndex(['时长', 'years', '使用时长', '年']);
  const unitPriceFreeIdx = getColIndex(['不含税单价']);
  const unitPriceTaxIdx = getColIndex(['含税单价']);
  const totalFreeIdx = getColIndex(['不含税总价']);
  const totalTaxIdx = getColIndex(['含税总价']);
  
  if (level1Idx < 0 && level2Idx < 0) {
    throw new Error('无法识别服务子类列，请确保CSV包含"服务子类（一级）"和"服务子类（二级）"列');
  }
  
  // 清空现有清单（可选，或者询问用户）
  const shouldClear = confirm('导入将替换当前清单，是否继续？\n点击"取消"将追加到现有清单。');
  if (shouldClear) {
    state.items = [];
  }
  
  // 解析数据行
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line || line.startsWith('合计') || line.startsWith('总计') || line.startsWith('税费')) continue;
    
    const cols = parseCSVLine(line);
    
    const level1 = level1Idx >= 0 ? (cols[level1Idx] || '').trim() : '';
    const level2 = level2Idx >= 0 ? (cols[level2Idx] || '').trim() : '';
    // 规格文本保留换行符，只去除首尾空白
    const specText = specIdx >= 0 ? (cols[specIdx] || '').replace(/^\s+|\s+$/g, '') : '';
    // 备注也保留换行符
    const note = noteIdx >= 0 ? (cols[noteIdx] || '').replace(/^\s+|\s+$/g, '') : '';
    const unit = unitIdx >= 0 ? (cols[unitIdx] || '').trim() : '个/年';
    const quantity = qtyIdx >= 0 ? Number(cols[qtyIdx] || 1) : 1;
    let years = yearsIdx >= 0 ? Number(cols[yearsIdx] || 1) : 1;
    
    // 尝试从价格列获取单价
    let unitPrice = 0;
    if (unitPriceFreeIdx >= 0 && cols[unitPriceFreeIdx] && cols[unitPriceFreeIdx].trim()) {
      const priceStr = cols[unitPriceFreeIdx].replace(/,/g, '').trim();
      if (priceStr) {
        unitPrice = Number(priceStr) || 0;
      }
    } else if (unitPriceTaxIdx >= 0 && cols[unitPriceTaxIdx] && cols[unitPriceTaxIdx].trim()) {
      const priceStr = cols[unitPriceTaxIdx].replace(/,/g, '').trim();
      if (priceStr) {
        const priceWithTax = Number(priceStr) || 0;
        const taxRate = Number(taxRateInput.value) || 0;
        unitPrice = priceWithTax / (1 + taxRate);
      }
    } else if (totalFreeIdx >= 0 && cols[totalFreeIdx] && cols[totalFreeIdx].trim() && quantity > 0 && years > 0) {
      const totalStr = cols[totalFreeIdx].replace(/,/g, '').trim();
      if (totalStr) {
        const total = Number(totalStr) || 0;
        unitPrice = total / (quantity * years);
      }
    } else if (totalTaxIdx >= 0 && cols[totalTaxIdx] && cols[totalTaxIdx].trim() && quantity > 0 && years > 0) {
      const totalStr = cols[totalTaxIdx].replace(/,/g, '').trim();
      if (totalStr) {
        const totalWithTax = Number(totalStr) || 0;
        const taxRate = Number(taxRateInput.value) || 0;
        const total = totalWithTax / (1 + taxRate);
        unitPrice = total / (quantity * years);
      }
    }
    
    // 跳过无效数据：必须至少有以下之一：分类信息、规格信息、或有效的价格信息
    // 如果单价为0，必须至少要有分类或规格信息
    const hasValidInfo = (level1 || level2 || specText) && 
                         (unitPrice > 0 || (level1 || level2 || specText));
    
    if (!hasValidInfo) {
      continue; // 跳过空行和无效数据
    }
    
    // 如果单价为0且没有规格信息，也跳过（可能是合计行或其他无效行）
    if (unitPrice === 0 && !specText && !level1 && !level2) {
      continue;
    }
    
    // 从level1和level2推断category和resource
    let category = '计算';
    let resource = 'ECS';
    if (level1) {
      if (level1.includes('计算') || level1.includes('虚拟机')) category = '计算';
      else if (level1.includes('网络')) category = '网络';
      else if (level1.includes('存储')) category = '存储';
      else if (level1.includes('安全')) category = '安全组件';
      else if (level1.includes('运维')) category = '运维服务';
    }
    if (level2) {
      resource = level2;
    }
    
    // 尝试从规格文本中解析配置信息（用于后续编辑）
    let presetKey = null;
    let customValues = {};
    let pricingMode = 'perUnit';
    
    // 检查是否有对应的资源定义
    const res = catalog[category] && catalog[category][resource];
    if (res) {
      pricingMode = res.pricingMode;
      
      // 如果是固定规格，尝试匹配预设
      if (res.pricingMode === 'fixed' && res.presets && specText) {
        // 清理规格文本用于匹配（去除"内存"、"存储"等后缀，只保留核心规格）
        const cleanSpec = specText.replace(/内存/g, '').replace(/存储/g, '').trim();
        
        // 尝试精确匹配预设（通过规格文本）
        for (const preset of res.presets) {
          const cleanPreset = preset.label.replace(/内存/g, '').replace(/存储/g, '').trim();
          
          // 精确匹配：规格文本包含预设标签，或预设标签包含规格文本
          if (cleanSpec === cleanPreset || 
              cleanSpec.includes(cleanPreset) || 
              cleanPreset.includes(cleanSpec) ||
              specText.includes(preset.label) ||
              preset.label.includes(specText)) {
            presetKey = preset.key;
            break;
          }
        }
        
        // 如果没有匹配到预设，尝试从规格文本解析自定义值（对于ECS等）
        if (!presetKey && res.custom && res.custom.fields) {
          // 尝试解析ECS规格：支持多种格式
          // 格式1: "8核16G内存1T存储"
          // 格式2: "8核16G"
          // 格式3: "8核 16G内存"
          const cpuMatch = specText.match(/(\d+)核/);
          const memMatch = specText.match(/(\d+)G(?:内存)?/);
          const diskMatch = specText.match(/(\d+(?:\.\d+)?)([GT])(?:存储)?/);
          
          if (cpuMatch || memMatch) {
            presetKey = '__custom__';
            if (cpuMatch) customValues.cpu = Number(cpuMatch[1]);
            if (memMatch) customValues.mem = Number(memMatch[1]);
            if (diskMatch) {
              const diskSize = Number(diskMatch[1]);
              const diskUnit = diskMatch[2];
              if (diskUnit === 'G') {
                customValues.disk = diskSize;
                customValues.diskUnit = 'GB';
              } else {
                customValues.disk = diskSize;
                customValues.diskUnit = 'TB';
              }
            }
          }
        }
      }
    }
    
    // 判断是否为运维服务
    const isMaintenance = level1 && level1.includes('运维');
    
    // 对于运维服务，确保规格文本完整（可能包含换行）
    let finalSpecText = specText || resource;
    if (isMaintenance && note) {
      // 运维服务的规格说明可能在备注中，需要合并
      if (specText && note && !specText.includes(note)) {
        finalSpecText = specText + '\n' + note;
      } else if (!specText && note) {
        finalSpecText = note;
      }
    }
    
    const item = {
      category,
      resource,
      specText: finalSpecText,
      unitPrice: unitPrice || 0,
      quantity,
      unit: unit.replace('/年', '').replace('/年', ''),
      note: isMaintenance ? '' : note, // 运维服务的备注已合并到规格文本中
      level1: level1 || category,
      level2: level2 || resource,
      os: '/',
      years,
      isMaintenance,
      presetKey, // 保存预设key（如果解析到）
      customValues, // 保存自定义值（如果解析到）
      pricingMode // 保存定价模式
    };
    
    state.items.push(item);
  }
  
  // 更新运维服务
  updateMaintenanceService();
  renderItems();
  alert(`成功导入 ${state.items.length} 个项目`);
}

// 保存到本地存储
function saveToLocalStorage() {
  try {
    const dataToSave = {
      items: state.items,
      showTaxFree: state.showTaxFree,
      taxRate: taxRateInput ? Number(taxRateInput.value) : 0.06,
      timestamp: new Date().toISOString()
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
  } catch (error) {
    console.error('保存到本地存储失败:', error);
  }
}

// 从本地存储加载
function loadFromLocalStorage() {
  try {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      const data = JSON.parse(savedData);
      if (data.items && Array.isArray(data.items)) {
        state.items = data.items;
        if (typeof data.showTaxFree === 'boolean') {
          state.showTaxFree = data.showTaxFree;
          if (showTaxFreeCheckbox) {
            showTaxFreeCheckbox.checked = data.showTaxFree;
          }
        }
        if (data.taxRate && taxRateInput) {
          taxRateInput.value = data.taxRate;
        }
        updateMaintenanceService();
        renderItems();
        return true;
      }
    }
  } catch (error) {
    console.error('从本地存储加载失败:', error);
  }
  return false;
}

// 导出JSON格式（包含完整配置信息，支持二次编辑）
function exportToJSON() {
  const dataToExport = {
    version: '1.0',
    timestamp: new Date().toISOString(),
    taxRate: taxRateInput ? Number(taxRateInput.value) : 0.06,
    showTaxFree: state.showTaxFree,
    items: state.items.map(item => ({
      category: item.category,
      resource: item.resource,
      specText: item.specText,
      unitPrice: item.unitPrice,
      quantity: item.quantity,
      unit: item.unit,
      note: item.note,
      level1: item.level1,
      level2: item.level2,
      os: item.os,
      years: item.years,
      isMaintenance: item.isMaintenance || false,
      presetKey: item.presetKey || null,
      customValues: item.customValues || {},
      pricingMode: item.pricingMode || 'perUnit'
    }))
  };
  
  const jsonStr = JSON.stringify(dataToExport, null, 2);
  const blob = new Blob([jsonStr], { type: 'application/json;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `报价清单-${new Date().toISOString().slice(0,10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

// 导入JSON格式
function importFromJSON(jsonText) {
  try {
    const data = JSON.parse(jsonText);
    
    if (!data.items || !Array.isArray(data.items)) {
      throw new Error('JSON格式不正确：缺少items数组');
    }
    
    // 询问用户是否替换现有清单
    const shouldClear = confirm('导入将替换当前清单，是否继续？\n点击"取消"将追加到现有清单。');
    if (shouldClear) {
      state.items = [];
    }
    
    // 导入项目
    data.items.forEach(item => {
      // 验证必要字段
      if (!item.category || !item.resource) {
        console.warn('跳过无效项目:', item);
        return;
      }
      
      // 确保所有必要字段都存在
      const importedItem = {
        category: item.category,
        resource: item.resource,
        specText: item.specText || item.resource,
        unitPrice: item.unitPrice || 0,
        quantity: item.quantity || 1,
        unit: item.unit || '',
        note: item.note || '',
        level1: item.level1 || item.category,
        level2: item.level2 || item.resource,
        os: item.os || '/',
        years: item.years || 1,
        isMaintenance: item.isMaintenance || false,
        presetKey: item.presetKey || null,
        customValues: item.customValues || {},
        pricingMode: item.pricingMode || 'perUnit'
      };
      
      state.items.push(importedItem);
    });
    
    // 更新显示设置
    if (typeof data.showTaxFree === 'boolean') {
      state.showTaxFree = data.showTaxFree;
      if (showTaxFreeCheckbox) {
        showTaxFreeCheckbox.checked = data.showTaxFree;
      }
    }
    
    if (data.taxRate && taxRateInput) {
      taxRateInput.value = data.taxRate;
    }
    
    // 更新运维服务
    updateMaintenanceService();
    renderItems();
    
    // 保存到本地存储
    saveToLocalStorage();
    
    alert(`成功导入 ${data.items.length} 个项目，所有配置信息已保留，支持完整编辑和自动计算！`);
  } catch (error) {
    throw new Error('导入JSON失败：' + error.message);
  }
}

// 导出所有格式（同时导出JSON和Excel）
function exportAll() {
  // 导出JSON
  exportToJSON();
  // 稍等一下再导出CSV，避免浏览器阻止多个下载
  setTimeout(() => {
    exportOfferCSV();
  }, 300);
}

function exportOfferCSV() {
  const taxRate = Number(taxRateInput.value || 0);
  let headers, rows;
  
  if (state.showTaxFree) {
    // 显示不含税价格时，导出包含不含税列
    headers = [
      '服务子类（一级）','服务子类（二级）','服务备注','服务规格','操作系统','单位','数量',
      '不含税单价（单位：元）','使用时长\n\n（年）','不含税总价（单位：元）','含税总价\n\n（单位：元）'
    ];
  } else {
    // 不显示不含税价格时，只导出含税列
    headers = [
      '服务子类（一级）','服务子类（二级）','服务规格','单位','数量','使用时长','含税单价（单位：元）','含税总价（单位：元）'
    ];
  }
  
  rows = [headers];
  let sumWithTax = 0;
  let sumWithoutTax = 0;
  
  state.items.forEach((item) => {
    const unitDisplay = formatUnitForExport(item.unit, item.resource);
    const years = item.years || 1;
    const unitPriceWithoutTax = item.unitPrice;
    const unitPriceWithTax = unitPriceWithoutTax * (1 + taxRate);
    const totalWithoutTax = unitPriceWithoutTax * item.quantity * years;
    const totalWithTax = unitPriceWithTax * item.quantity * years;
    sumWithTax += totalWithTax;
    sumWithoutTax += totalWithoutTax;
    
    // 构建服务规格
    let specText = item.specText || item.resource;
    if (item.note && !item.specText) {
      specText = item.note;
    }
    
    if (state.showTaxFree) {
      rows.push([
        item.level1 || deriveLevel1(item.category),
        item.level2 || deriveLevel2(item.resource),
        item.note || '/',
        specText,
        item.os || '/',
        unitDisplay,
        item.quantity,
        formatPrice(unitPriceWithoutTax),
        years,
        formatPrice(totalWithoutTax),
        formatPrice(totalWithTax)
      ]);
    } else {
      rows.push([
        item.level1 || deriveLevel1(item.category),
        item.level2 || deriveLevel2(item.resource),
        specText,
        unitDisplay,
        item.quantity,
        years,
        formatPrice(unitPriceWithTax),
        formatPrice(totalWithTax)
      ]);
    }
  });
  
  // 合计行
  if (state.showTaxFree) {
    rows.push(['总计','','','','','','','','', formatPrice(sumWithoutTax), formatPrice(sumWithTax)]);
    rows.push(['税费（' + (taxRate * 100) + '%税率）：' + formatPrice(sumWithTax - sumWithoutTax) + '元','','','','','','','','','','']);
  } else {
    rows.push(['合计','','','','','','', formatPrice(sumWithTax)]);
  }

  const csv = rows.map(r => r.map(toCSVValue).join(',')).join('\r\n');
  const blob = new Blob(["\ufeff", csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `报价表-${new Date().toISOString().slice(0,10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

function init() {
  buildCategoryOptions();
  buildResourceOptions();
  renderSpecControls();

  categorySelect.addEventListener('change', () => {
    buildResourceOptions();
    renderSpecControls();
  });
  resourceSelect.addEventListener('change', () => {
    renderSpecControls();
  });
  addItemBtn.addEventListener('click', () => {
    addCurrentItem();
  });
  if (exportAllBtn) {
    exportAllBtn.addEventListener('click', exportAll);
  }
  printBtn.addEventListener('click', () => window.print());
  clearBtn.addEventListener('click', () => { 
    if (confirm('确定要清空所有项目吗？')) {
      state.items = []; 
      state.editingIndex = null;
      state.editingData = null;
      renderItems(); 
    }
  });
  
  // 全选功能
  selectAllCheckbox.addEventListener('change', () => {
    const checkboxes = itemsTbody.querySelectorAll('.item-checkbox:not(:disabled)');
    checkboxes.forEach(cb => {
      cb.checked = selectAllCheckbox.checked;
    });
    updateBatchDeleteButton();
    updateSelectedItemsTotal();
  });
  
  // 导入Excel功能
  if (importBtn && importFileInput) {
    importBtn.addEventListener('click', () => {
      importFileInput.click();
    });
    
    importFileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const text = event.target.result;
          const fileName = file.name.toLowerCase();
          
          // 根据文件扩展名判断格式
          if (fileName.endsWith('.json')) {
            importFromJSON(text);
          } else {
            // CSV格式
            parseAndImportCSV(text);
          }
          importFileInput.value = ''; // 清空文件选择
        } catch (error) {
          alert('导入失败：' + error.message);
        }
      };
      reader.readAsText(file, 'UTF-8');
    });
  }
  
  // 税率开关
  if (showTaxFreeCheckbox) {
    showTaxFreeCheckbox.addEventListener('change', (e) => {
      state.showTaxFree = e.target.checked;
      renderItems();
    });
  }
  
  // 批量删除功能
  batchDeleteBtn.addEventListener('click', () => {
    const checked = itemsTbody.querySelectorAll('.item-checkbox:checked');
    if (checked.length === 0) return;
    
    const itemsToDelete = Array.from(checked).map(cb => {
      const idx = Number(cb.dataset.idx);
      const item = state.items[idx];
      return `${item.category} - ${item.resource}${item.specText ? ` (${item.specText})` : ''}`;
    }).join('\n');
    
    if (confirm(`确定要删除以下 ${checked.length} 个项目吗？\n\n${itemsToDelete}\n\n此操作无法撤销。`)) {
      // 收集要删除的索引（从大到小排序，避免删除后索引变化）
      const indicesToDelete = Array.from(checked)
        .map(cb => Number(cb.dataset.idx))
        .sort((a, b) => b - a);
      
      // 删除项目
      indicesToDelete.forEach(idx => {
        state.items.splice(idx, 1);
      });
      
      // 如果正在编辑的项目被删除，重置编辑状态
      if (state.editingIndex !== null && indicesToDelete.includes(state.editingIndex)) {
        cancelEdit();
      } else if (state.editingIndex !== null) {
        // 调整编辑索引
        const deletedCount = indicesToDelete.filter(idx => idx < state.editingIndex).length;
        state.editingIndex -= deletedCount;
      }
      
      // 更新运维服务
      updateMaintenanceService();
      renderItems();
      updateBatchDeleteButton();
      updateSelectedItemsTotal();
      // 自动保存到本地存储
      saveToLocalStorage();
    }
  });
  
  // 页面加载时自动从本地存储加载
  if (loadFromLocalStorage()) {
    console.log('已自动从本地存储加载清单');
  }
}

document.addEventListener('DOMContentLoaded', init);



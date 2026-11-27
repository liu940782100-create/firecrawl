// InfoLink 户储研究报告 · ECharts 图表
(function () {
  var style = getComputedStyle(document.documentElement);
  var accent  = style.getPropertyValue('--accent').trim();
  var accent2 = style.getPropertyValue('--accent2').trim();
  var ink     = style.getPropertyValue('--ink').trim();
  var muted   = style.getPropertyValue('--muted').trim();
  var rule    = style.getPropertyValue('--rule').trim();
  var bg2     = style.getPropertyValue('--bg2').trim();

  var commonText = { color: ink, fontFamily: 'Noto Sans CJK SC, sans-serif' };
  var axisStyle = {
    axisLine: { lineStyle: { color: rule } },
    axisTick: { lineStyle: { color: rule } },
    axisLabel: { color: muted, fontSize: 12 },
    splitLine: { lineStyle: { color: rule, type: 'dashed' } }
  };

  function makeChart(id) {
    var el = document.getElementById(id);
    if (!el) return null;
    var c = echarts.init(el, null, { renderer: 'svg' });
    window.addEventListener('resize', function () { c.resize(); });
    return c;
  }

  // ---------- 图1：年度规模 + 同比 ----------
  (function () {
    var c = makeChart('chart-scale'); if (!c) return;
    c.setOption({
      animation: false,
      color: [accent, accent2],
      tooltip: { trigger: 'axis', appendToBody: true, axisPointer: { type: 'shadow' } },
      legend: { top: 0, textStyle: { color: muted } },
      grid: { left: 56, right: 56, top: 50, bottom: 40 },
      xAxis: { type: 'category', data: ['2025 全年', '2026 H1', '2026 9M'], axisLine: axisStyle.axisLine, axisTick: axisStyle.axisTick, axisLabel: axisStyle.axisLabel },
      yAxis: [
        { type: 'value', name: '出货 (GWh)', nameTextStyle: { color: muted }, ...axisStyle },
        { type: 'value', name: '同比 (%)', nameTextStyle: { color: muted }, ...axisStyle, splitLine: { show: false } }
      ],
      series: [
        { name: '出货量', type: 'bar', barWidth: 42, data: [35.11, 39.07, 57.58], itemStyle: { color: accent, borderRadius: [6, 6, 0, 0] },
          label: { show: true, position: 'top', color: ink, fontWeight: 700, formatter: '{c} GWh' } },
        { name: '同比增速', type: 'line', yAxisIndex: 1, data: [75.55, 137.67, 117.78], smooth: true, symbol: 'circle', symbolSize: 9,
          lineStyle: { color: accent2, width: 3 }, itemStyle: { color: accent2 },
          label: { show: true, position: 'top', color: accent2, formatter: '{c}%' } }
      ]
    });
  })();

  // ---------- 图2：季度出货 + 环比 ----------
  (function () {
    var c = makeChart('chart-quarter'); if (!c) return;
    c.setOption({
      animation: false,
      color: [accent, accent2],
      tooltip: { trigger: 'axis', appendToBody: true },
      legend: { top: 0, textStyle: { color: muted } },
      grid: { left: 56, right: 56, top: 50, bottom: 40 },
      xAxis: { type: 'category', data: ['Q1', 'Q2 (测算)', 'Q3 (测算)'], axisLine: axisStyle.axisLine, axisTick: axisStyle.axisTick, axisLabel: axisStyle.axisLabel },
      yAxis: [
        { type: 'value', name: '出货 (GWh)', nameTextStyle: { color: muted }, ...axisStyle },
        { type: 'value', name: '环比 (%)', nameTextStyle: { color: muted }, ...axisStyle, splitLine: { show: false } }
      ],
      series: [
        { name: '出货量', type: 'bar', barWidth: 46, data: [20.67, 18.40, 18.51], itemStyle: { color: accent, borderRadius: [6, 6, 0, 0] },
          label: { show: true, position: 'top', color: ink, fontWeight: 700, formatter: '{c} GWh' } },
        { name: '环比', type: 'line', yAxisIndex: 1, data: [138.42, -11.0, 0.6], smooth: true, symbol: 'circle', symbolSize: 9,
          lineStyle: { color: accent2, width: 3 }, itemStyle: { color: accent2 },
          label: { show: true, position: 'top', color: accent2, formatter: '{c}%' } }
      ]
    });
  })();

  // ---------- 图3：区域结构环形图 ----------
  (function () {
    var c = makeChart('chart-region-pie'); if (!c) return;
    c.setOption({
      animation: false,
      color: [accent, accent2, muted, accent + 'aa', accent2 + 'aa', muted + '88'],
      tooltip: { trigger: 'item', appendToBody: true, formatter: '{b}<br/>{c} GWh ({d}%)' },
      legend: { bottom: 0, textStyle: { color: muted } },
      series: [{
        name: '区域结构', type: 'pie', radius: ['42%', '70%'], center: ['50%', '46%'], avoidLabelOverlap: true,
        itemStyle: { borderColor: '#fff', borderWidth: 2 },
        label: { color: ink, formatter: '{b}\n{d}%' },
        labelLine: { lineStyle: { color: rule } },
        data: [
          { value: 24.11, name: '欧洲' },
          { value: 12.14, name: '大洋洲' },
          { value: 9.27, name: '亚洲' },
          { value: 6.14, name: '中东及非洲' },
          { value: 3.83, name: '美洲' },
          { value: 1.67, name: '拉美' }
        ]
      }]
    });
  })();

  // ---------- 图4：欧洲 vs 大洋洲 季度 ----------
  (function () {
    var c = makeChart('chart-eu-au'); if (!c) return;
    c.setOption({
      animation: false,
      color: [accent, accent2],
      tooltip: { trigger: 'axis', appendToBody: true, axisPointer: { type: 'shadow' } },
      legend: { top: 0, textStyle: { color: muted } },
      grid: { left: 56, right: 24, top: 50, bottom: 40 },
      xAxis: { type: 'category', data: ['H1 累计', 'Q3 单季', '9M 累计'], axisLine: axisStyle.axisLine, axisTick: axisStyle.axisTick, axisLabel: axisStyle.axisLabel },
      yAxis: { type: 'value', name: '出货 (GWh)', nameTextStyle: { color: muted }, ...axisStyle },
      series: [
        { name: '欧洲', type: 'bar', barWidth: 32, data: [15.25, 8.86, 24.11], itemStyle: { color: accent, borderRadius: [6, 6, 0, 0] },
          label: { show: true, position: 'top', color: ink, formatter: '{c} GWh' } },
        { name: '大洋洲', type: 'bar', barWidth: 32, data: [10.03, 2.11, 12.14], itemStyle: { color: accent2, borderRadius: [6, 6, 0, 0] },
          label: { show: true, position: 'top', color: ink, formatter: '{c} GWh' } }
      ]
    });
  })();

  // ---------- 图5：排名演变 bump 图 ----------
  (function () {
    var c = makeChart('chart-bump'); if (!c) return;
    var xData = ['2025 全年', '2026 Q1', '2026 H1', '2026 9M'];
    var champs = { '思格': true, '麦田': true, '德业': true };
    var raw = {
      '思格':   [5, 1, 2, 3],
      '麦田':   [null, 2, 1, 2],
      '德业':   [null, 3, 3, 1],
      'Tesla':  [1, 4, null, null],
      '华为':   [2, 5, 4, null],
      '比亚迪': [3, null, null, null],
      '阳光电源': [4, null, null, null],
      '固德威': [null, null, 5, 4],
      '派能':   [null, null, null, 5]
    };
    var series = [];
    Object.keys(raw).forEach(function (name) {
      var arr = raw[name];
      var lastIdx = -1;
      for (var i = arr.length - 1; i >= 0; i--) { if (arr[i] != null) { lastIdx = i; break; } }
      var isChamp = !!champs[name];
      var col = isChamp ? accent2 : muted;
      series.push({
        name: name, type: 'line', connectNulls: false,
        data: arr, symbol: 'circle', symbolSize: isChamp ? 11 : 7,
        lineStyle: { color: col, width: isChamp ? 3.2 : 1.6 },
        itemStyle: { color: col, borderColor: '#fff', borderWidth: 1.5 },
        label: {
          show: true, position: 'right', color: col,
          fontSize: isChamp ? 13 : 11, fontWeight: isChamp ? 700 : 400,
          formatter: function (p) { return p.dataIndex === lastIdx ? name : ''; }
        },
        emphasis: { focus: 'series' }
      });
    });
    c.setOption({
      animation: false,
      tooltip: { trigger: 'item', appendToBody: true, formatter: function (p) { return p.seriesName + ' · ' + xData[p.dataIndex] + '<br/>第 ' + p.value + ' 名'; } },
      grid: { left: 60, right: 70, top: 50, bottom: 50 },
      xAxis: { type: 'category', data: xData, boundaryGap: false, axisLine: axisStyle.axisLine, axisTick: axisStyle.axisTick, axisLabel: { color: ink, fontSize: 12, fontWeight: 700 } },
      yAxis: { type: 'value', inverse: true, min: 1, max: 5, interval: 1, name: '排名', nameTextStyle: { color: muted },
        axisLine: { show: false }, axisTick: { show: false }, splitLine: { lineStyle: { color: rule } },
        axisLabel: { color: muted, fontSize: 12, formatter: '第 {value} 名' } },
      series: series
    });
  })();

  // ---------- 图6：全球 vs 欧洲 Top5 ----------
  (function () {
    var c = makeChart('chart-rank-compare'); if (!c) return;
    var globalNames = ['德业', '麦田', '思格', '固德威', '派能'];
    var europeNames = ['麦田', '思格', '德业', '华为', '比亚迪'];
    c.setOption({
      animation: false,
      color: [accent, accent2],
      tooltip: { appendToBody: true, formatter: function (p) { return p.seriesName + ' · ' + (p.dataIndex + 1) + '名：' + p.name; } },
      legend: { top: 0, data: ['全球 9M', '欧洲 9M'], textStyle: { color: muted } },
      grid: { left: 80, right: 30, top: 50, bottom: 30 },
      xAxis: { type: 'value', show: false, max: 2 },
      yAxis: { type: 'category', data: ['第 5 名', '第 4 名', '第 3 名', '第 2 名', '第 1 名'], axisLine: axisStyle.axisLine, axisTick: { show: false }, axisLabel: { color: muted, fontSize: 12 }, splitLine: { show: false } },
      series: [
        {
          name: '全球 9M', type: 'bar', barWidth: 26,
          data: [5, 4, 3, 2, 1].map(function (_, i) {
            return { value: 1, name: globalNames[4 - i], itemStyle: { color: accent, borderRadius: [0, 6, 6, 0] } };
          }),
          label: { show: true, position: 'right', color: ink, fontWeight: 700, fontSize: 13, formatter: function (p) { return p.name; } }
        },
        {
          name: '欧洲 9M', type: 'bar', barWidth: 26,
          data: [5, 4, 3, 2, 1].map(function (_, i) {
            return { value: 1, name: europeNames[4 - i], itemStyle: { color: accent2, borderRadius: [0, 6, 6, 0] } };
          }),
          label: { show: true, position: 'right', color: ink, fontWeight: 700, fontSize: 13, formatter: function (p) { return p.name; } }
        }
      ]
    });
  })();

  // ---------- 图7：厂商营收 ----------
  (function () {
    var c = makeChart('chart-revenue'); if (!c) return;
    var data = [
      { name: '思格 (2025 户储)', value: 83.86 },
      { name: '德业 (2025 储能)', value: 38.32 },
      { name: '派能 (2025 储能)', value: 26.60 },
      { name: '艾罗 (2025 户储)', value: 24.81 },
      { name: '麦田 (2025 H1 储能)', value: 11.1 }
    ].sort(function (a, b) { return a.value - b.value; });
    c.setOption({
      animation: false,
      tooltip: { trigger: 'axis', appendToBody: true, axisPointer: { type: 'shadow' }, formatter: '{b}<br/>{c} 亿元' },
      grid: { left: 150, right: 50, top: 30, bottom: 30 },
      xAxis: { type: 'value', name: '亿元', nameTextStyle: { color: muted }, ...axisStyle },
      yAxis: { type: 'category', data: data.map(function (d) { return d.name; }), axisLine: axisStyle.axisLine, axisTick: { show: false }, axisLabel: { color: ink, fontSize: 12 }, splitLine: { show: false } },
      series: [{
        type: 'bar', barWidth: 24, data: data.map(function (d) { return d.value; }),
        itemStyle: { color: accent, borderRadius: [0, 6, 6, 0] },
        label: { show: true, position: 'right', color: ink, fontWeight: 700, formatter: '{c} 亿' }
      }]
    });
  })();
})();

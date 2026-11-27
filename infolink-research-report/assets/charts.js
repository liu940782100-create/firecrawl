(function () {
  var style = getComputedStyle(document.documentElement);
  var accent = style.getPropertyValue('--accent').trim();
  var accent2 = style.getPropertyValue('--accent2').trim();
  var ink = style.getPropertyValue('--ink').trim();
  var muted = style.getPropertyValue('--muted').trim();
  var rule = style.getPropertyValue('--rule').trim();
  var bg = style.getPropertyValue('--bg').trim();

  var fontFamily = '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans SC", sans-serif';

  /* ---------- Chart 1: shipment scale ---------- */
  var scaleEl = document.getElementById('chart-scale');
  if (scaleEl) {
    var scaleChart = echarts.init(scaleEl, null, { renderer: 'svg' });
    scaleChart.setOption({
      animation: false,
      color: [muted, accent, accent2],
      grid: { left: 8, right: 24, top: 48, bottom: 8, containLabel: true },
      tooltip: {
        trigger: 'axis',
        appendToBody: true,
        axisPointer: { type: 'shadow' },
        backgroundColor: bg,
        borderColor: rule,
        textStyle: { color: ink, fontFamily: fontFamily, fontSize: 12 },
        formatter: function (params) {
          var p = params[0];
          return p.name + '<br/>出货量：<b>' + p.value + ' GWh</b>';
        }
      },
      xAxis: {
        type: 'category',
        data: ['2025 全年', '2026 上半年', '2026 前三季度'],
        axisLine: { lineStyle: { color: rule } },
        axisTick: { show: false },
        axisLabel: { color: ink, fontFamily: fontFamily, fontSize: 12.5, margin: 12 }
      },
      yAxis: {
        type: 'value',
        name: 'GWh',
        max: 70,
        interval: 10,
        nameTextStyle: { color: muted, fontFamily: fontFamily, fontSize: 11, padding: [0, 0, 6, 0] },
        axisLabel: { color: muted, fontFamily: fontFamily, fontSize: 11 },
        splitLine: { lineStyle: { color: rule, type: 'dashed' } },
        axisLine: { show: false }
      },
      series: [{
        type: 'bar',
        barWidth: '42%',
        data: [
          { value: 35.11, itemStyle: { color: muted } },
          { value: 39.07, itemStyle: { color: accent } },
          { value: 57.58, itemStyle: { color: accent2 } }
        ],
        label: {
          show: true,
          position: 'top',
          color: ink,
          fontFamily: fontFamily,
          fontSize: 12.5,
          fontWeight: 600,
          formatter: '{c} GWh'
        },
        itemStyle: { borderRadius: [1, 1, 0, 0] }
      }]
    });
    window.addEventListener('resize', function () { scaleChart.resize(); });
  }

  /* ---------- Chart 2: regional structure ---------- */
  var regionEl = document.getElementById('chart-region');
  if (regionEl) {
    var regionChart = echarts.init(regionEl, null, { renderer: 'svg' });
    var regions = [
      { name: '欧洲', value: 24.11, share: '41.9%' },
      { name: '大洋洲', value: 12.14, share: '21.1%' },
      { name: '亚洲', value: 9.27, share: '16.1%' },
      { name: '中东非', value: 6.14, share: '10.7%' },
      { name: '美洲（北美）', value: 3.83, share: '6.7%' },
      { name: '拉美', value: 1.67, share: '2.9%' }
    ];
    var regionColors = [accent2, accent, accent, accent, accent, accent];
    regionChart.setOption({
      animation: false,
      grid: { left: 8, right: 140, top: 16, bottom: 8, containLabel: true },
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        appendToBody: true,
        backgroundColor: bg,
        borderColor: rule,
        textStyle: { color: ink, fontFamily: fontFamily, fontSize: 12 },
        formatter: function (params) {
          var p = params[0];
          return p.name + '<br/>出货量：<b>' + p.value + ' GWh</b>';
        }
      },
      xAxis: {
        type: 'value',
        max: 30,
        axisLabel: { color: muted, fontFamily: fontFamily, fontSize: 11, formatter: '{value}' },
        splitLine: { lineStyle: { color: rule, type: 'dashed' } },
        axisLine: { show: false },
        axisTick: { show: false }
      },
      yAxis: {
        type: 'category',
        inverse: true,
        data: regions.map(function (d) { return d.name; }),
        axisLine: { lineStyle: { color: rule } },
        axisTick: { show: false },
        axisLabel: { color: ink, fontFamily: fontFamily, fontSize: 12.5 }
      },
      series: [{
        type: 'bar',
        barWidth: '52%',
        data: regions.map(function (d, i) {
          return { value: d.value, itemStyle: { color: regionColors[i], borderRadius: [0, 1, 1, 0] } };
        }),
        label: {
          show: true,
          position: 'right',
          color: muted,
          fontFamily: fontFamily,
          fontSize: 12,
          formatter: function (p) {
            return regions[p.dataIndex].value + ' GWh  ·  ' + regions[p.dataIndex].share;
          }
        }
      }]
    });
    window.addEventListener('resize', function () { regionChart.resize(); });
  }
})();

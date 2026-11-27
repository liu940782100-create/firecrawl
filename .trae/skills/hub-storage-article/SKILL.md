---
name: "hub-storage-article"
description: "生产《户储大年：39.07GWh 之后》公众号系列推文：定结构→matplotlib 出图→行内样式正文→注入预览→合规校验。当用户要求产出/续写该系列某一期（如 07、08 期）或重建某期预览稿时调用。"
---

# 户储大年公众号系列 · 推文生产 Skill

把一期《户储大年：39.07GWh 之后》的公众号推文，从选题到可粘贴的 HTML 预览稿，一次性走完。本 skill 是该系列的单一事实源：视觉规范、生产流程、踩过的坑、领域数据上下文都在这里，避免每期重新推导。

## 0. 何时调用 / 不调用

**调用**：用户说"产出/开始/续写第 N 期""重建某期预览稿""按此结构产出 0X 期"，或任何指向《户储大年》系列新增一期的请求。

**不调用**：纯问数据、不产出推文；其他公众号文章（非本系列）——那走通用 `wechat-mp-article` skill。

## 1. 系列身份（不可随意更改）

- **系列总标题**：《户储大年：39.07GWh 之后》
- **期号命名**：两位数字 `01`–`08`，每期一个独立子标题。
- **8 期规划**（01–08 全部完成）：
  - 01–04：已完成（全球高增长 / 区域格局 / 厂商排名 / 排名冲突）
  - 05：《8.86GWh 的含金量：补贴、净计量与 2027》✅
  - 06：《下一个户储战场，不在欧洲，也不在澳洲》✅
  - 07：《2027 户储的三个变量：欧洲、澳洲、美国》✅
  - 08：《InfoLink 是怎么做数据的：一家研究机构的生意与边界》✅（系列收官篇，末章为系列回望，不设「下期预告」）
- **每期必须首尾衔接**：当期开头承接上一期结论，末尾用「下期预告」引向下一期。

## 2. 视觉规范（全篇统一，跨期一致）

### 配色
```
BG      #FAF8F3   页面底
BG2     #F1EDE4   卡片/底条
INK     #1A1A18   正文墨
MUTED   #6E6A61   注释/次要
RULE    #DBD5C8   分隔线
ACCENT  #0E5A4E   主色墨绿（章节号、主强调）
ACCENT2 #B0631F   辅色铜（次强调、CTA）
```

### 标题款（全篇只用一款 —— B 款：大数字压顶 + 居中标题）
```html
<p style="text-align:center;font-size:52px;font-weight:900;color:#0E5A4E;letter-spacing:3px;line-height:1;margin:50px 0 0;">01</p>
<p style="text-align:center;font-size:21px;font-weight:bold;color:#1A1A18;margin:10px 0 26px;">章节标题</p>
```

### 正文段落
```html
<p style="font-size:16px;line-height:1.9;color:#1A1A18;margin:18px 0;text-align:justify;">段落文字</p>
```

### 图片 + 图注
```html
<p style="text-align:center;margin:28px 0;"><img src="assets/xxx.png" style="width:100%;max-width:640px;border-radius:8px;display:block;margin:0 auto;"></p>
<p style="text-align:center;color:#6E6A61;font-size:12px;margin:6px 0 30px;">图注：数据来源 InfoLink Consulting。</p>
```

### 强调（≤6 个/篇，两种色）
- 主强调：`<strong style="color:#0E5A4E;">…</strong>`
- 次强调：`<strong style="color:#B0631F;">…</strong>`
- 开篇可用一行居中加粗主论点：`<p style="text-align:center;font-size:19px;font-weight:bold;color:#0E5A4E;margin:32px 0;line-height:1.6;">…</p>`

### 免责声明数据卡（每期末尾必有）
```html
<p style="background:#F1EDE4;border-left:3px solid #0E5A4E;padding:14px 18px;margin:30px 0;font-size:12.5px;line-height:1.8;color:#6E6A61;">数据说明：…不构成投资建议，不构成对企业评价。</p>
```

## 3. 生产流程（五步，顺序不可乱）

### Step 1 · 定结构（先内容后工程）
1. 确定该期子标题与核心论点（一句话能说清）。
2. 拆成 **5 个章节**：01 开场立论 → 02/03 数据与机制 → 04 风险/反方 → 05 下期预告。
3. 规划 **4 张数据图 + 1 张封面 = 5 张图**（与 04/05/06 同量）。
4. 先向用户简报结构，再开做（除非用户已明确"开始/执行"）。

### Step 2 · 出图（matplotlib，逐张 Read 验收）
- 脚本放 `/tmp/make_charts_XX.py`，图存 `/workspace/hub-storage-XX/assets/`。
- **每张图生成后必须用 Read 工具打开肉眼验收**（中文是否渲染、有无裁切/重叠/空白），不合格立即改脚本重画，不许"应该没问题"。
- 图表铁律见 §4。

### Step 3 · 写正文 body.html
- 写到 `/workspace/hub-storage-XX/body.html`。
- 纯文字数目标 **3000–3300 字**（低于 3000 补分析段落，不是注水）。
- 行内样式，扁平结构，遵守 §5 合规铁律。
- 图路径写相对路径 `assets/xxx.png`。

### Step 4 · 注入预览稿
```bash
SKILL=/data/user/plugins/trae-remote-official/wechat-mp-article/0.1.1/skills/wechat-mp-article
bash $SKILL/scripts/new-article.sh hub-storage-XX /workspace        # 建目录
bash $SKILL/scripts/inject-content.sh /workspace/hub-storage-XX \
  --title "《当期子标题》" --body-file /workspace/hub-storage-XX/body.html
```
- **不要读 `scripts/` 和 `templates/` 下的文件**（纯执行件，用法已写明）。
- 注入后校验：5 章节号、5 章节标题、5 张图引用、`</body></html>` 闭合。

### Step 5 · 合规扫描 + 交付
用正则扫 `body.html`：禁用构造必须全 0（见 §5），彩色 strong ≤6，img = 5。然后交付 `index.html` 的 `computer://` 链接 + 验收报告 + 三条发布路径（见 §7）。

## 4. 图表渲染铁律（本环境踩过的坑，必须遵守）

1. **CJK 字体必须注册**：
   ```python
   import matplotlib.font_manager as fm
   fm.fontManager.addfont("/usr/share/fonts/opentype/noto-cjk-otf/NotoSansCJKsc-Regular.otf")
   fm.fontManager.addfont("/usr/share/fonts/opentype/noto-cjk-otf/NotoSansCJKsc-Bold.otf")
   plt.rcParams["font.family"] = "Noto Sans CJK SC"
   plt.rcParams["axes.unicode_minus"] = False
   ```
2. **全幅画布用 `plt.subplots`，不要用 `fig.add_axes([0,0,1,1])`**：后者在本环境会渲染成空白（封面/信息图曾因此全白）。全幅图统一封装：
   ```python
   def new_ax(figsize):
       fig, ax = plt.subplots(figsize=figsize, facecolor=BG)
       fig.subplots_adjust(left=0, right=1, top=1, bottom=0)
       ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.axis("off")
       return fig, ax
   ```
   之后用数据坐标（0–100）定位文本/色块，**不要传 `transform=ax.transAxes`**。
3. **每个图独立 `fig.savefig()` + `plt.close(fig)`**，不许多图复用一个 figure。
4. **配色数组用列表 `[]`，不要用集合 `{}`**：集合会去重，导致颜色循环错乱（9M 区域图曾因此成熟/新兴配色颠倒）。
5. **标注别贴边**：注解靠近坐标轴边缘会被裁切。居中放在柱顶上方，或用 `transform=ax.transAxes` 的轴相对坐标放 callout，使其不受 ylim 影响。
6. **数值标签两位小数**：`f"{v:.2f} GWh"`。
7. 封面保存不要用 `bbox_inches="tight"`（会裁掉顶部文字），存完整画布。
8. 图注数据来源必须写清机构 + 口径 + 时点。

## 5. 公众号合规铁律（微信后台会剥离，违规即失效）

`body.html` 扫描必须全 0：
```
class=   <style   display:flex   position:   var(--   @media   <script
```
- **禁用 `<h1>`–`<h6>`**：标题一律用 `<p style="...">`。
- **结构扁平**：每个可见元素是独立顶层 `<p>`，自带全套 style，不依赖父容器继承（公众号给 `<p>` 默认 `text-align:left` 会覆盖父级）。
- **彩色 `<strong>` ≤ 6 个/篇**。
- 禁用项若出现在 `index.html` 里，只要属于模板外壳（非注入的正文片段）即可——正文片段 `body.html` 自身必须干净。

## 6. 领域数据上下文（跨期沿用，新数字需重新核对 InfoLink）

> 以下为 01–06 期已确认的关键数据，来源 InfoLink Consulting（电池包出货口径）。写新一期时，涉及的新数字必须重新检索 InfoLink 最新公开榜核对，不要凭记忆编造。

- 2025 FY 全球户储：35.11 GWh，+75.55%
- 2026 H1：39.07 GWh，+137.67%（= 2025 全年的 111%）
- 2026 前三季度（9M）：57.58 GWh，+117.78%（= 2025 的 164%）
- 2026 Q1 20.67（+392% YoY）；Q2 ≈18.40（−11.0% QoQ）；Q3 ≈18.51（+0.6% QoQ）——Q2/Q3 由累计值测算，标注"测算"
- 9M 区域：欧洲 24.11（41.9%）、大洋洲 12.14（21.1%）、亚洲 9.27（16.1%）、中东非 6.14（10.7%）、北美 3.83、拉美 1.67
- 欧洲 Q3 8.86（占全球 Q3 47.9%）；澳洲 Q3 ≈2.11（H1 季度均值 5.02，−58%，补贴 2026-05-01 退坡）；InfoLink 预测 2027 澳洲 = 2026 的 50–65%
- Q3 亚洲 ≈3.00、中东非 ≈2.32，单季均反超澳洲
- 9M 全球 Top5（电池包）：德业 / 麦田 / 思格 / 固德威 / 派能
- 关键来源时点：InfoLink 2026-02-13、05-22、08-14（上半年区域榜）、11-20/23（前三季度区域榜）；SNE Research 2026-06-08；时代周报 2026-06-16

## 7. 交付清单（每次交付都给全）

1. `index.html` 的 `computer:///workspace/hub-storage-XX/index.html` 链接（主交付）。
2. `body.html` 与 `assets/` 链接。
3. 验收报告表格：正文字数 / 章节数 / 图片数 / 彩色强调数 / 禁用构造（应为 0）。
4. 三条发布路径：
   - **A 一键复制**（推荐）：浏览器打开 index.html → 底部「一键复制」→ 粘进公众号编辑器；图片在 assets/ 自行上传。
   - **B 导出 Word 导入**：正文导出 .docx 后台导入。
   - **C API 直发**：需认证服务号 AppID/AppSecret + 出口 IP 加白名单；个人订阅号仅到草稿。

## 8. 反模式（不要做）

- 不读图就声称"图没问题"——必须 Read 肉眼验。
- 不做合规扫描就注入交付。
- 给 `body.html` 加 class / `<style>` / flex / position。
- 凭记忆写新数据——新数字先检索 InfoLink 核对。
- 读 `wechat-mp-article` skill 的 `scripts/`、`templates/` 文件（纯执行件，白烧 token）。

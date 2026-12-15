# Luyao Zhang — Portfolio

React + TypeScript + Vite + Tailwind CSS，部署在 Vercel。

线上地址：https://portfolioluyao.vercel.app

---

## 改内容：只需要改 `src/content.ts`

网站上所有的文字、项目、经历、技能，都在 `src/content.ts` 里。其他文件管的是“长什么样”，平时不用碰。

规则：
- 文字都用英文双引号 `"..."` 包住
- `{ }` 和 `[ ]` 里的每一行最后都有逗号 `,`
- 留空 `""` 的字段不会显示在网站上
- 写错了的话，Vercel 部署会失败（GitHub 上 commit 旁边出现红色 ✕），但**线上网站会继续显示上一个正确的版本**，不会坏掉

## 网站有哪些页面

| 地址 | 内容 |
|---|---|
| `/` | 首页（Hero、About、Projects、Experience、Skills、Contact） |
| `/projects/<slug>` | 每个项目自己的详情页，`slug` 在 content.ts 里设置 |
| 其他地址 | 404 页 |

## 加一个项目 / 换掉一个项目

在 `content.ts` 的 `PROJECTS` 里复制一整个 `{ ... },` 块，然后修改：

```ts
{
  slug: "europe-project",                 // 网址：/projects/europe-project（小写字母、数字、横线）
  label: "WebGIS",                        // 黑色小标签
  title: "My European Project",
  period: "Jan 2027 – Mar 2027",
  summary: "一两句话介绍这个项目。",
  highlights: ["亮点 1", "亮点 2"],
  tags: ["React", "TypeScript"],
  meta: [["Type", "Web App"], ["Role", "Developer"]],
  media: [
    { type: "embed", src: "https://你的项目.vercel.app", title: "My project" },
  ],
  links: {
    live: "https://你的项目.vercel.app",
    code: "https://github.com/luyaozhang8/你的仓库",
  },
},
```

### `media` 可以放的内容
| 类型 | 写法 |
|---|---|
| 图片 | `{ type: "image", src: "/images/projects/xxx.webp", alt: "说明" }` |
| 视频 | `{ type: "video", src: "/images/projects/xxx.mp4" }` |
| YouTube | `{ type: "youtube", id: "视频ID" }` |
| **你的网页（实时显示）** | `{ type: "embed", src: "https://xxx.vercel.app", title: "名字" }` |

放多个就会变成轮播。图片和视频放在 `public/images/projects/` 文件夹里，写路径时**不要写 `public`**。

### 详情页的长内容（可选）
在项目里加 `caseStudy`，每一节会显示在详情页下方：

```ts
caseStudy: [
  { heading: "The challenge", paragraphs: ["第一段", "第二段"] },
  { heading: "What I built", bullets: ["要点 1", "要点 2"] },
  { heading: "Screenshots", images: [{ src: "/images/projects/xxx.webp", caption: "图片说明" }] },
],
```

## 本地运行（可选）

```bash
npm install
npm run dev        # 本地预览 http://localhost:5173
npm run build      # 和 Vercel 一样的构建，先检查有没有错
```

## 文件结构

```
public/
  images/projects/     项目图片和视频
  Luyao_Zhang_CV.pdf   简历
  og-image.jpg         在 LinkedIn 等处分享时显示的预览图
src/
  content.ts           ★ 所有内容
  types.ts             content.ts 里数据的格式说明
  App.tsx              页面路由
  pages/               首页、项目详情页、404
  components/          导航栏、联系区、轮播等组件
vercel.json            让 /projects/... 这类地址在 Vercel 上能直接打开
```

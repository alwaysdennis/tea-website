# 闽茶雅韵 · 铁观音与大红袍

以福建铁观音、大红袍为主的茶叶展示网站。

## 内容结构

- **首页（Hero）**：品牌与主标语
- **铁观音**：清香型、浓香型、陈香型及安溪产地介绍
- **大红袍**：正岩大红袍、水仙与肉桂及武夷山产地介绍
- **茶文化**：冲泡与品鉴（工夫泡法、观形闻香、品韵回甘）
- **联系**：简单留言表单

## 使用方式

用浏览器直接打开 `index.html` 即可预览。

或本地起一个简单服务器：

```bash
# 若已安装 Python 3
python -m http.server 8080

# 若已安装 Node.js 的 npx
npx serve .
```

然后访问 `http://localhost:8080`（端口以实际为准）。

## 图片说明

- **首页背景**：Unsplash 茶饮图（免费可商用）
- **铁观音 / 大红袍卡片**：Unsplash 茶叶、茶汤、茶具实拍图
- 图片均带 `loading="lazy"` 懒加载，首屏背景图立即加载

若需替换为本地或自有图片，请修改 `index.html` 中对应 `<img src="...">`，并在项目内建 `images/` 文件夹存放图片。

## 部署到 GitHub（GitHub Pages）

项目已配置 GitHub Actions，推送到 `main` 分支后会自动部署到 GitHub Pages。

### 方法一：用 Git 命令行（需先安装 [Git](https://git-scm.com/download/win)）

```bash
cd C:\Users\DELL\tea-website

git init
git add .
git commit -m "闽茶雅韵：铁观音与大红袍网站"

# 在 GitHub 网页上新建仓库（如 tea-website），不要勾选 README
# 然后执行（把 YOUR_USERNAME 换成你的 GitHub 用户名）：
git remote add origin https://github.com/YOUR_USERNAME/tea-website.git
git branch -M main
git push -u origin main
```

### 方法二：在 GitHub 网页上传

1. 打开 [GitHub](https://github.com) 登录，点击 **New repository**。
2. 仓库名填 `tea-website`（或任意），选 **Public**，不勾选 “Add a README”，创建。
3. 在仓库页点击 **“uploading an existing file”**，把本地的 `index.html`、`styles.css`、`script.js`、`README.md` 拖进去；再点击 **“Add file” → “Create new file”**，文件名填 `.gitignore`，内容复制项目里的 `.gitignore`；同样新建 `.github/workflows/deploy-pages.yml`，内容复制项目里该文件。
4. 提交后：进入仓库 **Settings → Pages**，**Source** 选 **GitHub Actions**，保存。
5. 等约 1 分钟，**Actions** 里 workflow 跑完后，在 **Settings → Pages** 会显示站点地址，形如 `https://YOUR_USERNAME.github.io/tea-website/`。

> 若用方法二，根目录要有 `index.html`，且 workflow 里 `path: "."` 已包含整站，无需改配置。

### GitHub Pages 报错排查

| 现象 | 处理方式 |
|------|----------|
| **Resource not accessible by integration** / 权限错误 | 仓库 **Settings → Actions → General**，拉到 **Workflow permissions**，勾选 **Read and write permissions**，保存。 |
| **404 / 页面空白** | **Settings → Pages**，**Source** 必须选 **GitHub Actions**（不要选 Deploy from a branch）。 |
| **No such file or directory** | 确认仓库根目录有 `index.html`，且 workflow 中 `path: .` 未改。 |
| **Deploy job 一直不跑** | 确认代码在 `main` 分支并已推送；或到 **Actions** 页手动点 **Run workflow**。 |

改完设置后，到 **Actions** 里重新运行一次 “Deploy to GitHub Pages” 即可。站点地址：`https://alwaysdennis.github.io/tea-website/`。

## 技术说明

- 纯 HTML + CSS + 少量 JavaScript
- 使用 Google Fonts：Noto Serif SC、ZCOOL XiaoWei
- 响应式布局，支持移动端与桌面端

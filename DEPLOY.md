# 部署到 GitHub 步骤

## 1. 安装 Git（若未安装）

- 下载：<https://git-scm.com/download/win>
- 安装后重新打开终端（PowerShell 或 CMD）

## 2. 在 GitHub 上新建仓库

1. 登录 <https://github.com>
2. 右上角 **+** → **New repository**
3. **Repository name**：`tea-website`（或你喜欢的名字）
4. 选 **Public**
5. **不要**勾选 “Add a README file”
6. 点击 **Create repository**

## 3. 本地用 Git 推送到 GitHub

在 PowerShell 或 CMD 中执行（一行一行来）：

```powershell
cd C:\Users\DELL\tea-website
```

```powershell
git init
```

```powershell
git add .
```

```powershell
git commit -m "闽茶雅韵茶叶网站"
```

把下面链接里的 `YOUR_USERNAME` 换成你的 GitHub 用户名，然后执行：

```powershell
git remote add origin https://github.com/YOUR_USERNAME/tea-website.git
```

```powershell
git branch -M main
```

```powershell
git push -u origin main
```

若提示登录，按提示在浏览器中完成 GitHub 认证即可。

## 4. 开启 GitHub Pages

1. 打开你的仓库页面，点击 **Settings**
2. 左侧找到 **Pages**
3. 在 **Build and deployment** 里，**Source** 选择 **GitHub Actions**
4. 保存后，点击仓库顶部的 **Actions**，等 “Deploy to GitHub Pages” 运行完成（约 1 分钟）
5. 再回到 **Settings → Pages**，会显示绿色提示和访问地址，例如：  
   `https://YOUR_USERNAME.github.io/tea-website/`

用浏览器打开该地址即可访问你的茶叶网站。

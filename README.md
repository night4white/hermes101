# Hermes Hub

一个全面的Hermes信息聚合网站，为用户提供Hermes Agent和Hermes 4 405B的详细学习资源。

## 🌟 功能特点

- **首页**：展示Hermes生态的核心价值和最新资讯
- **文档**：详细的Hermes Agent和Hermes 4 405B文档
- **资源**：教程、示例代码和工具推荐
- **响应式设计**：适配桌面和移动设备

## 🛠️ 技术栈

- React 18 + TypeScript
- Tailwind CSS 3
- Vite
- React Router DOM

---

## 📖 新手使用指南（超详细！）

### 第一步：准备工作

在开始之前，你需要确保电脑上安装了以下软件：

#### 1. 安装 Node.js 和 npm

**为什么需要它们？**
- Node.js 是运行 JavaScript 的环境
- npm 是 Node.js 的包管理器，用来安装项目依赖

**如何安装？**
1. 访问 [Node.js官网](https://nodejs.org/)
2. 下载 LTS 版本（长期支持版，更稳定）
3. 双击安装包，一路点击"下一步"
4. 安装完成后，打开终端（Windows用CMD或PowerShell，Mac/Linux用终端）
5. 验证安装：
   ```bash
   node -v  # 应该显示版本号，如 v20.x.x
   npm -v   # 应该显示版本号，如 10.x.x
   ```

### 第二步：获取项目代码

#### 方式一：从 GitHub 克隆（推荐）

```bash
# 1. 克隆仓库
git clone https://github.com/night4white/hermes101.git

# 2. 进入项目目录
cd hermes101
```

#### 方式二：下载 ZIP 文件

1. 访问 https://github.com/night4white/hermes101
2. 点击绿色的 "Code" 按钮
3. 选择 "Download ZIP"
4. 解压下载的文件
5. 用终端进入解压后的文件夹

### 第三步：安装项目依赖

**这一步会自动下载所有需要的软件包！**

在项目目录下运行：

```bash
npm install
```

**会发生什么？**
- npm 会读取 `package.json` 文件
- 自动下载所有需要的依赖包
- 创建 `node_modules` 文件夹（这个文件夹很大，但不需要上传到GitHub）

**常见问题：**
- ❌ 下载很慢？可以使用国内镜像：
  ```bash
  npm config set registry https://registry.npmmirror.com
  npm install
  ```
- ❌ 报错？检查网络连接，或者删除 `node_modules` 文件夹和 `package-lock.json` 文件，重新运行 `npm install`

### 第四步：启动开发服务器

**激动人心的时刻！现在可以看到网站了！**

```bash
npm run dev
```

**会发生什么？**
- Vite 开发服务器启动
- 终端会显示一个地址，通常是：`http://localhost:5173/`
- 用浏览器打开这个地址
- ✨ 你会看到 Hermes Hub 网站！

**开发模式的好处：**
- 实时热更新：修改代码后，浏览器自动刷新，无需手动重启
- 快速的构建速度
- 详细的错误提示

### 第五步：开发和修改

现在你可以开始修改网站了！

**主要文件位置：**
- `src/pages/Home.tsx` - 首页
- `src/pages/Docs.tsx` - 文档页
- `src/pages/Resources.tsx` - 资源页
- `src/components/Navbar.tsx` - 导航栏

**修改步骤：**
1. 用代码编辑器（推荐 VS Code）打开项目
2. 修改你想改的文件
3. 保存文件
4. 浏览器会自动刷新，看到你的修改！

### 第六步：构建生产版本（可选）

如果你想把网站部署到服务器上，需要构建生产版本：

```bash
npm run build
```

**会发生什么？**
- Vite 会优化和压缩所有代码
- 生成 `dist` 文件夹
- 这个文件夹里的内容可以直接部署到任何静态网站托管服务

**预览生产版本：**
```bash
npm run preview
```

---

## 📁 项目结构

```
hermes-hub/
├── src/
│   ├── components/          # 组件
│   │   ├── Navbar.tsx      # 导航栏
│   │   └── Empty.tsx
│   ├── pages/              # 页面
│   │   ├── Home.tsx        # 首页
│   │   ├── Docs.tsx        # 文档页
│   │   └── Resources.tsx   # 资源页
│   ├── hooks/              # 自定义Hooks
│   ├── lib/                # 工具函数
│   ├── assets/             # 静态资源
│   ├── App.tsx            # 应用入口
│   ├── main.tsx           # 主文件
│   └── index.css          # 全局样式
├── .trae/                 # 项目文档
├── public/                # 公共静态资源
├── package.json           # 项目配置和依赖
├── package-lock.json      # 依赖锁定文件
├── vite.config.ts         # Vite配置
├── tsconfig.json          # TypeScript配置
├── tailwind.config.js     # Tailwind CSS配置
├── postcss.config.js      # PostCSS配置
├── eslint.config.js       # ESLint配置
├── .gitignore            # Git忽略文件
└── README.md             # 这个文件！
```

---

## 🚀 部署指南

### 部署到 Vercel（推荐，最简单！）

1. 访问 [Vercel](https://vercel.com)
2. 用 GitHub 账号登录
3. 点击 "New Project"
4. 选择 `hermes101` 仓库
5. 点击 "Deploy"
6. 等待几分钟，网站就上线了！

### 部署到 Netlify

1. 访问 [Netlify](https://netlify.com)
2. 用 GitHub 账号登录
3. 点击 "Add new site" → "Import an existing project"
4. 选择 GitHub
5. 选择 `hermes101` 仓库
6. 点击 "Deploy site"

### 部署到 GitHub Pages

1. 构建项目：`npm run build`
2. 安装 `gh-pages`：`npm install -D gh-pages`
3. 在 `package.json` 添加：
   ```json
   "scripts": {
     "deploy": "gh-pages -d dist"
   }
   ```
4. 运行：`npm run deploy`

---

## ❓ 常见问题 FAQ

### Q: 为什么我运行 `npm install` 后有一个很大的 `node_modules` 文件夹？
A: 这是正常的！`node_modules` 存放了所有项目依赖的代码库。它不需要上传到 GitHub，因为其他人可以通过 `npm install` 重新生成。

### Q: 端口 5173 被占用了怎么办？
A: Vite 会自动尝试下一个可用端口，或者你可以手动指定：
```bash
npm run dev -- --port 3000
```

### Q: 如何修改网站标题？
A: 编辑 `index.html` 文件中的 `<title>` 标签。

### Q: 如何添加新页面？
A:
1. 在 `src/pages/` 创建新的 `.tsx` 文件
2. 在 `src/App.tsx` 中添加新的路由
3. 在 `src/components/Navbar.tsx` 中添加导航链接

### Q: 我修改了代码但浏览器没有更新？
A: 确保：
1. 保存了文件
2. 开发服务器还在运行
3. 尝试硬刷新浏览器（Ctrl+Shift+R 或 Cmd+Shift+R）

---

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

1. Fork 本仓库
2. 创建你的特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交你的更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启一个 Pull Request

---

## 📄 许可证

MIT License - 详见 LICENSE 文件

---

## 🙏 感谢

- [React](https://react.dev/) - UI 框架
- [Vite](https://vitejs.dev/) - 构建工具
- [Tailwind CSS](https://tailwindcss.com/) - CSS 框架
- [Nous Research](https://nousresearch.com/) - Hermes 项目的开发者

---

**祝你使用愉快！** 🎉

如有问题，欢迎提交 Issue！

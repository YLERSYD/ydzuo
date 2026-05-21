# GitHub Pages 二级域名站点模板

这是一个纯静态网页模板，适合直接部署到 GitHub Pages，并绑定你的二级域名。

## 文件说明

- `index.html`：页面结构
- `styles.css`：页面样式
- `script.js`：简单交互效果
- `CNAME`：GitHub Pages 自定义域名文件

## 你需要先改的内容

### 1. 修改域名

打开 `CNAME` 文件，把里面的：

```txt
site.example.com
```

改成你的真实二级域名，比如：

```txt
blog.yourdomain.com
```

### 2. 修改页面文案

直接编辑 `index.html` 里的标题、介绍、服务、联系方式即可。

## 上传到 GitHub

如果你还没有初始化 git，可以在当前目录执行：

```powershell
git init
git add .
git commit -m "init github pages site"
git branch -M main
git remote add origin https://github.com/你的用户名/你的仓库名.git
git push -u origin main
```

如果仓库已经建好了，只需要：

```powershell
git add .
git commit -m "update site"
git push
```

## 开启 GitHub Pages

### 方案一：在仓库设置里开启

1. 打开 GitHub 仓库
2. 进入 `Settings`
3. 点击 `Pages`
4. 在 `Build and deployment` 里选择：
   - `Source`: `Deploy from a branch`
   - `Branch`: `main`
   - `Folder`: `/ (root)`
5. 保存

几分钟后，GitHub 会给你一个默认地址，例如：

```txt
https://你的用户名.github.io/仓库名/
```

## 绑定二级域名

假设你的域名是：

```txt
yourdomain.com
```

你想绑定的二级域名是：

```txt
blog.yourdomain.com
```

那么在你的域名 DNS 服务商后台新增一条记录：

```txt
类型: CNAME
主机记录: blog
记录值: 你的用户名.github.io
```

例如你的 GitHub 用户名是 `octocat`，那就填：

```txt
octocat.github.io
```

## 在 GitHub 仓库里填写自定义域名

上传代码后：

1. 打开仓库 `Settings`
2. 进入 `Pages`
3. 在 `Custom domain` 里输入你的二级域名
4. 点击保存
5. 勾选 `Enforce HTTPS`（DNS 生效后通常可以开启）

## 注意事项

- `CNAME` 文件内容必须只有一行域名，不能有多余文字
- DNS 生效可能需要几分钟到 24 小时
- 二级域名用 `CNAME` 最方便，不建议乱配别的记录
- 如果你用的是根域名，不是二级域名，配置方式会不同

## 本地预览

你可以在当前目录运行：

```powershell
python -m http.server 8080
```

然后浏览器打开：

```txt
http://localhost:8080
```

## 下一步建议

你可以继续把这个模板改成：

- 个人主页
- 产品介绍页
- 工作室官网
- 简历/作品集页面

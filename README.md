# Astra 6.3 Creative Gallery

独立静态网站：Astra 作品、原作者可观看视频与可玩场景、公开提示词与复现笔记。
`docs/cases.json` 为数据源，所有内容为原作者公开来源的索引，封面从原站加载，视频不重新托管；原帖可能限制访问。

## 运行
`python -m http.server 8000 --directory docs`，在浏览器访问 http://localhost:8000。

## GitHub Pages
Settings → Pages → Deploy from a branch → main → /docs。
网站无需 ChatGPT、API key、数据库或构建。不包含私有站点或缓存媒体。
定期更新数据文件并推送即可刷新网页；自动检索机制需另行设置。

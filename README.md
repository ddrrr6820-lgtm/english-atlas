# English Atlas
个人可视化英语知识库。学习内容由用户自行填写。

## GitHub Pages 部署
1. 创建公开仓库 `english-atlas`，将本目录发布文件上传到 main 分支根目录。
2. Settings → Pages → Deploy from a branch → main → /(root) → Save。
3. 打开 Pages 提供的 HTTPS 地址。Chrome/Edge 可通过菜单安装应用（取决于设备支持）。首次联网加载后，确认离线缓存可用。

## 数据迁移
电脑端点击「导出完整图谱」，将 JSON 文件传至平板，打开同版本网站，点击「导入图谱」并选择完整还原。完整还原会替换本机资料，建议先备份。合并导入保留已有内容。文件包含私人资料，未加密，请勿上传公开仓库。当前限制 150 MiB。

## 注意
无云端同步。笔记保存在浏览器本地，清理站点数据可能导致丢失。请定期备份。人体图为教学示意图，未经医学审校。真实安卓设备、PWA 安装和跨次持久保存仍需部署后验收。

更新程序时修改 sw.js 的 VERSION；保留网站地址和数据库兼容性。详见 PWA-NOTES.md、STORAGE-NOTES.md、TRANSFER-NOTES.md。

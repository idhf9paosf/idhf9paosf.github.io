# 上传课程

[点这里上传 ZIP](https://github.com/idhf9paosf/idhf9paosf.github.io/upload/main/portal/imports)，提交到 main。一次可上传多门课程，每门一个完整包。仓库公开，ZIP 原件及历史可下载，请先移除私密文件。建议单包小于 25 MB，解压后不超过 128 MiB、2000 项。

```text
02_深度学习.zip
├── 章节/
│   ├── 01_神经网络.md
│   └── 02_反向传播.md
├── images/
│   └── network.png
└── 参考资料.md
```

- Markdown 用 UTF-8。正文也能直接放在根目录。按文件夹、文件名自然排序，2 在 10 前。建议全课程章节编号唯一且固定，标题取第一行 Markdown 标题，否则取文件名。
- 章节内用 `![示意图](../images/network.png)`。支持 PNG、JPEG、WebP、GIF、AVIF，跨章可用相对 Markdown 链接。支持表格、带语言的代码块和美元符号包裹的 KaTeX 公式。原始 HTML 显示为文本。
- README、全书、目录、质量检查报告不生成页面。参考资料或参考文献放最后。其他 Markdown 默认发布。
- 更新时覆盖同名 ZIP，保留全部仍需展示的章节。课程名和章节编号决定链接。删除整个 ZIP 会撤下课程，机器学习有内置版本，删除覆盖包后恢复内置版。不要同时上传两个同课程名的包。
- 在 [Actions](https://github.com/idhf9paosf/idhf9paosf.github.io/actions) 查看发布状态。若失败，查看 Overlay knowledge portal 步骤的报错，替换错误的包后重新提交。失败期间线上保留上次成功版本。

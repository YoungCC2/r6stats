# r6stats（煤区）

FML 段子 + 图片社区微信小程序。

## 技术栈

- [weapp-vite](https://vite.icebreaker.top/) + Vite 7
- TypeScript
- Tailwind CSS + SCSS
- [TDesign Miniprogram](https://tdesign.tencent.com/miniprogram)

## 开发

```bash
pnpm install
pnpm dev        # 构建到 dist/
pnpm dev:open   # 构建并打开微信开发者工具
```

微信开发者工具打开项目根目录，`miniprogramRoot` 指向 `dist/`。

## 环境变量

复制 `.env.example` 为 `.env`：

```
VITE_BASE_API=https://www.yhugo.cn
```

## 页面

| 页面 | 说明 |
|------|------|
| 煤区 | FML 段子列表，点赞/踩互动 |
| 煤图 | 壁纸/沙雕图片墙 |

## 生成页面/组件

```bash
pnpm g
```

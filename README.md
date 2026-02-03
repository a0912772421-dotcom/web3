# StableCoin Fi - Web3 财商平台

一个集成 Wagmi 和 RainbowKit 的 Web3 稳定币理财平台。

## 功能特性

- ✅ 钱包连接 (通过 RainbowKit)
- ✅ 支持多种钱包 (MetaMask, WalletConnect, Coinbase Wallet 等)
- ✅ 多链支持 (Ethereum Mainnet, Arbitrum)
- ✅ 实时显示 ETH 余额
- ✅ 当前网络显示
- ✅ 深色主题 + 玻璃态设计

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置 WalletConnect 项目 ID

1. 访问 [WalletConnect Cloud](https://cloud.walletconnect.com/)
2. 创建一个新项目
3. 复制项目 ID
4. 在项目根目录创建 `.env.local` 文件:

```env
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=你的项目ID
```

### 3. 启动开发服务器

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看应用。

## 技术栈

- **框架**: Next.js 15 (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **Web3 库**:
  - Wagmi v2.x
  - RainbowKit
  - Viem 2.x
  - @tanstack/react-query

## 项目结构

```
src/
├── app/
│   ├── layout.tsx          # 根布局 (包含 Providers)
│   ├── page.tsx            # 主页
│   └── globals.css         # 全局样式
├── components/
│   ├── Providers.tsx       # Web3 Providers
│   └── WalletInfo.tsx      # 钱包信息组件
├── config/
│   └── wagmi.ts           # Wagmi 配置
└── hooks/
    └── useWalletInfo.ts   # 钱包信息 Hook
```

## 使用说明

### 连接钱包

1. 点击右上角的 "连接钱包" 按钮
2. 从弹出窗口选择您的钱包
3. 在钱包中确认连接

### 查看余额和网络

连接钱包后,头部会显示:
- 当前网络 (Ethereum/Arbitrum)
- ETH 余额 (精确到 4 位小数)

### 切换网络

在您的钱包中切换网络,应用会自动更新显示的网络信息。

## 自定义主题

RainbowKit 主题配置在 `src/components/Providers.tsx`:

```typescript
theme={darkTheme({
  accentColor: '#10b981', // 翡翠色
  accentColorForeground: 'white',
  borderRadius: 'medium',
  fontStack: 'system',
})}
```

## 开发

### 添加新链

在 `src/config/wagmi.ts` 中添加:

```typescript
import { polygon } from 'wagmi/chains';

export const config = getDefaultConfig({
  // ...
  chains: [mainnet, arbitrum, polygon],
});
```

在 `src/hooks/useWalletInfo.ts` 中更新网络名称映射。

## 部署

```bash
npm run build
npm run start
```

## 注意事项

- 需要有效的 WalletConnect 项目 ID
- 确保在生产环境中使用环境变量管理敏感信息
- 建议使用 Alchemy 或 Infura 等 RPC 服务提供商以获得更好的性能

## License

MIT

import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import { mainnet, arbitrum } from 'wagmi/chains';

export const config = getDefaultConfig({
    appName: '全球财商进阶与稳定币理财方案',
    projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || 'YOUR_WALLETCONNECT_PROJECT_ID',
    chains: [mainnet, arbitrum],
    ssr: true, // 如果是服务端渲染，设置为 true
});

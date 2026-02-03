import { useAccount, useBalance, useChainId } from 'wagmi';
import { mainnet, arbitrum } from 'wagmi/chains';
import { formatEther } from 'viem';

export function useWalletInfo() {
    const { address, isConnected } = useAccount();
    const chainId = useChainId();

    const { data: balance } = useBalance({
        address: address,
    });

    // 获取当前网络名称
    const getNetworkName = (chainId: number): string => {
        switch (chainId) {
            case mainnet.id:
                return 'Ethereum';
            case arbitrum.id:
                return 'Arbitrum';
            default:
                return 'Unknown';
        }
    };

    // 格式化余额为 4 位小数
    const formattedBalance = balance
        ? `${parseFloat(formatEther(balance.value)).toFixed(4)} ${balance.symbol}`
        : '0.0000 ETH';

    return {
        address,
        isConnected,
        balance: formattedBalance,
        network: getNetworkName(chainId),
        chainId,
    };
}

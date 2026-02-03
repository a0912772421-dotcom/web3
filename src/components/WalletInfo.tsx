'use client';

import { useWalletInfo } from '@/hooks/useWalletInfo';

export function WalletInfo() {
    const { isConnected, balance, network } = useWalletInfo();

    if (!isConnected) {
        return null;
    }

    return (
        <div className="flex items-center gap-4 text-sm">
            {/* 网络显示 */}
            <div className="glass px-3 py-1.5 rounded-lg flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${network === 'Ethereum' ? 'bg-blue-400' : 'bg-blue-500'
                    }`} />
                <span className="text-gray-300">{network}</span>
            </div>

            {/* 余额显示 */}
            <div className="glass px-3 py-1.5 rounded-lg">
                <span className="text-emerald-400 font-medium">{balance}</span>
            </div>
        </div>
    );
}

'use client';

import { useEffect, useState } from 'react';

export default function CoursePage() {
    const [seatsRemaining, setSeatsRemaining] = useState(108);

    // 模拟席位数动态变化
    useEffect(() => {
        const interval = setInterval(() => {
            setSeatsRemaining(prev => Math.max(95, prev - Math.floor(Math.random() * 2)));
        }, 8000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#1a1a1a_0%,_#000000_100%)] relative overflow-hidden">
            {/* Noise Texture Overlay */}
            <div className="fixed inset-0 opacity-[0.015] pointer-events-none mix-blend-overlay"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
                }}
            />

            {/* Ambient Gold Glow */}
            <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-[#F7931A] opacity-[0.03] blur-[120px] pointer-events-none" />

            {/* Header */}
            <header className="backdrop-blur-xl bg-black/40 border-b border-white/10 sticky top-0 z-50">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    <h1 className="text-2xl font-black tracking-tight text-[#F7931A]">
                        StableCoin Fi
                    </h1>
                    <a href="#" className="text-gray-400 hover:text-[#F7931A] transition-colors duration-200 text-sm font-medium">
                        学员登录
                    </a>
                </div>
            </header>

            {/* Hero Section */}
            <section className="container mx-auto px-4 py-16 md:py-24">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Left: Title */}
                    <div className="space-y-8">
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1] tracking-tight">
                            <span className="text-[#F7931A] block">
                                Web3 资产觉醒：
                            </span>
                            <span className="text-white/95 block mt-2">19.9美元锁定</span>
                            <span className="text-[#F7931A] block mt-2">
                                全球财富避险红利
                            </span>
                        </h1>
                        <p className="text-2xl md:text-3xl text-gray-400/90 leading-relaxed font-light">
                            Research-based 认知升级课程，助你掌握资产保值策略
                        </p>

                        {/* Trust Indicators */}
                        <div className="flex items-center gap-3 pt-4 flex-wrap">
                            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
                                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                <span className="text-sm text-gray-400">
                                    <span className="text-[#F7931A] font-semibold">{seatsRemaining.toLocaleString()}</span> 席位剩余
                                </span>
                            </div>
                            <div className="px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
                                <span className="text-sm text-gray-400">
                                    已有 <span className="text-white font-semibold">8,492</span> 人学习
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Right: Video Placeholder */}
                    <div className="relative aspect-video w-full group cursor-pointer">
                        {/* Bitcoin Gold Glow */}
                        <div className="absolute -inset-2 bg-[#F7931A] rounded-3xl opacity-20 blur-3xl group-hover:opacity-30 transition duration-700" />

                        {/* Video Container */}
                        <div className="relative bg-gradient-to-br from-gray-900/50 via-black/80 to-gray-900/50 rounded-3xl overflow-hidden border border-[#F7931A]/30 backdrop-blur-sm shadow-2xl shadow-[#F7931A]/10">
                            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-black/40 to-transparent flex items-center justify-center">
                                {/* Play Button */}
                                <div className="w-28 h-28 md:w-36 md:h-36 rounded-full bg-[#F7931A]/15 backdrop-blur-md border-4 border-[#F7931A]/50 flex items-center justify-center group-hover:scale-110 group-hover:bg-[#F7931A]/25 transition-all duration-500 shadow-lg shadow-[#F7931A]/20">
                                    <svg className="w-14 h-14 md:w-20 md:h-20 text-[#F7931A] ml-2" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M8 5v14l11-7z" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Media Partner Logos */}
                <div className="mt-20 pt-12 border-t border-white/5">
                    <p className="text-center text-gray-500 text-sm mb-8 uppercase tracking-wider">行业资讯参考来源</p>
                    <div className="flex items-center justify-center gap-12 flex-wrap opacity-40 grayscale">
                        <div className="text-gray-400 text-2xl font-bold">Forbes</div>
                        <div className="text-gray-400 text-2xl font-bold">Bloomberg</div>
                        <div className="text-gray-400 text-2xl font-bold">Reuters</div>
                        <div className="text-gray-400 text-2xl font-bold">CoinDesk</div>
                    </div>
                </div>
            </section>

            {/* Meet Your Mentor */}
            <section className="container mx-auto px-4 py-16">
                <div className="max-w-4xl mx-auto">
                    <div className="relative">
                        <div className="absolute -inset-1 bg-gradient-to-r from-[#F7931A]/20 to-transparent rounded-3xl blur-xl" />
                        <div className="relative backdrop-blur-md bg-white/5 border border-white/10 rounded-3xl p-10 md:p-14">
                            <h2 className="text-3xl md:text-4xl font-black text-[#F7931A] mb-6 tracking-tight">
                                Meet Your Mentor
                            </h2>
                            <div className="space-y-4">
                                <h3 className="text-2xl md:text-3xl font-bold text-white leading-relaxed">
                                    老罗 | Macro Trend Researcher & On-chain Data Analyst
                                </h3>
                                <p className="text-lg text-gray-400 leading-relaxed">
                                    资深宏观经济研究员，专注于全球资本流动与链上数据分析。帮助海外华人构建基于研究的资产保值认知框架，规避常见风险陷阱。
                                </p>
                                <p className="text-base text-gray-500 leading-relaxed">
                                    10+ years financial research experience | Published analyst at leading crypto data platforms
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Four Core Modules */}
            <section className="container mx-auto px-4 py-20">
                <h2 className="text-4xl md:text-5xl font-black text-center mb-16 text-[#F7931A] tracking-tight">
                    四大核心模块
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                    {/* Module 1 */}
                    <div className="relative group">
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-[#F7931A]/50 to-[#F7931A]/20 rounded-3xl opacity-0 group-hover:opacity-100 blur transition duration-500" />
                        <div className="relative backdrop-blur-md bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-[#F7931A]/40 transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-[#F7931A]/10">
                            <div className="flex items-start gap-5">
                                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#F7931A] to-[#F7931A]/70 flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#F7931A]/30">
                                    <span className="text-3xl font-black text-black">01</span>
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-[#F7931A] mb-3 tracking-tight">宏观趋势认知</h3>
                                    <p className="text-gray-400/90 leading-relaxed text-lg">
                                        全球经济大周期研究框架，理解美元信用体系演变，建立资产配置底层认知
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Module 2 */}
                    <div className="relative group">
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-[#F7931A]/50 to-[#F7931A]/20 rounded-3xl opacity-0 group-hover:opacity-100 blur transition duration-500" />
                        <div className="relative backdrop-blur-md bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-[#F7931A]/40 transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-[#F7931A]/10">
                            <div className="flex items-start gap-5">
                                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#F7931A] to-[#F7931A]/70 flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#F7931A]/30">
                                    <span className="text-3xl font-black text-black">02</span>
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-[#F7931A] mb-3 tracking-tight">稳定币风险规避</h3>
                                    <p className="text-gray-400/90 leading-relaxed text-lg">
                                        USDT/USDC 研究分析框架，交易所安全评估方法，资产分散原则解读
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Module 3 */}
                    <div className="relative group">
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-[#F7931A]/50 to-[#F7931A]/20 rounded-3xl opacity-0 group-hover:opacity-100 blur transition duration-500" />
                        <div className="relative backdrop-blur-md bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-[#F7931A]/40 transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-[#F7931A]/10">
                            <div className="flex items-start gap-5">
                                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#F7931A] to-[#F7931A]/70 flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#F7931A]/30">
                                    <span className="text-3xl font-black text-black">03</span>
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-[#F7931A] mb-3 tracking-tight">冷钱包知识体系</h3>
                                    <p className="text-gray-400/90 leading-relaxed text-lg">
                                        硬件钱包技术原理，助记词安全管理最佳实践，自托管知识框架
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Module 4 */}
                    <div className="relative group">
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-[#F7931A]/50 to-[#F7931A]/20 rounded-3xl opacity-0 group-hover:opacity-100 blur transition duration-500" />
                        <div className="relative backdrop-blur-md bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-[#F7931A]/40 transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-[#F7931A]/10">
                            <div className="flex items-start gap-5">
                                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#F7931A] to-[#F7931A]/70 flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#F7931A]/30">
                                    <span className="text-3xl font-black text-black">04</span>
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-[#F7931A] mb-3 tracking-tight">合规知识框架</h3>
                                    <p className="text-gray-400/90 leading-relaxed text-lg">
                                        跨境资金流动合规研究，税务规划知识体系，法律风险规避原则
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Premium Payment CTA */}
            <section className="container mx-auto px-4 py-24 md:py-32">
                <div className="max-w-4xl mx-auto">
                    <div className="relative">
                        {/* Premium Glowing Background */}
                        <div className="absolute -inset-4 bg-gradient-to-r from-[#F7931A]/30 via-[#F7931A]/20 to-[#F7931A]/30 rounded-[2rem] blur-3xl" />

                        {/* Card Content */}
                        <div className="relative backdrop-blur-xl bg-gradient-to-br from-white/10 via-black/60 to-white/5 border-2 border-[#F7931A]/40 rounded-3xl p-10 md:p-14 shadow-2xl shadow-[#F7931A]/20">
                            {/* Title */}
                            <div className="text-center mb-10">
                                <h2 className="text-4xl md:text-5xl font-black mb-5 text-[#F7931A] tracking-tight">
                                    $19.9 研究型课程
                                </h2>
                                <p className="text-2xl md:text-3xl text-white/95 font-bold mb-2 leading-relaxed">
                                    海外华人资产认知升级必修课
                                </p>
                                <p className="text-gray-400 text-sm mt-4 leading-relaxed">Research-based educational program</p>
                            </div>

                            {/* What's Included - Detailed */}
                            <div className="space-y-5 mb-10">
                                <div className="flex items-start gap-4 text-gray-300">
                                    <div className="w-7 h-7 rounded-full bg-[#F7931A]/20 flex items-center justify-center flex-shrink-0 border border-[#F7931A]/40 mt-1">
                                        <svg className="w-4 h-4 text-[#F7931A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-lg font-medium leading-relaxed">Lifetime access to recordings</p>
                                        <p className="text-sm text-gray-500 leading-relaxed">罗老师精华课程</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4 text-gray-300">
                                    <div className="w-7 h-7 rounded-full bg-[#F7931A]/20 flex items-center justify-center flex-shrink-0 border border-[#F7931A]/40 mt-1">
                                        <svg className="w-4 h-4 text-[#F7931A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-lg font-medium leading-relaxed">Downloadable PDF Research Report</p>
                                        <p className="text-sm text-gray-500 leading-relaxed">链上资产配置研究报告（可下载）</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4 text-gray-300">
                                    <div className="w-7 h-7 rounded-full bg-[#F7931A]/20 flex items-center justify-center flex-shrink-0 border border-[#F7931A]/40 mt-1">
                                        <svg className="w-4 h-4 text-[#F7931A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-lg font-medium leading-relaxed">30-day Discord Community Pass</p>
                                        <p className="text-sm text-gray-500 leading-relaxed">海外华人专属研究社群30天权限</p>
                                    </div>
                                </div>
                            </div>

                            {/* Premium CTA Button with Sweep Animation */}
                            <button className="w-full py-7 px-10 text-2xl md:text-3xl font-black text-black bg-[#F7931A] rounded-2xl hover:bg-[#F7931A]/95 transform hover:scale-[1.02] transition-all duration-300 shadow-2xl shadow-[#F7931A]/60 relative overflow-hidden group tracking-tight">
                                <span className="relative z-10">立即解锁 $19.9 体验课</span>
                                {/* Continuous Sweep Animation */}
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-[sweep_4s_ease-in-out_infinite]" />
                            </button>

                            {/* Trust Badges */}
                            <div className="mt-8 pt-8 border-t border-white/10">
                                <div className="flex items-center justify-center gap-8 flex-wrap text-sm text-gray-400 mb-6">
                                    <div className="flex items-center gap-2">
                                        <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                        </svg>
                                        <span className="leading-relaxed">24-hour Money-back Guarantee</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                        </svg>
                                        <span className="leading-relaxed">Bank-level Encryption</span>
                                    </div>
                                </div>

                                {/* Payment Methods with Security Badges */}
                                <p className="text-center text-gray-500 mb-5 text-sm leading-relaxed">Secure payment methods</p>
                                <div className="flex items-center justify-center gap-6 flex-wrap mb-6">
                                    <div className="flex items-center gap-2 px-5 py-2.5 bg-white/5 rounded-xl border border-white/10 backdrop-blur-sm">
                                        <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
                                            <span className="text-white text-xs font-bold">₮</span>
                                        </div>
                                        <span className="text-gray-300 text-sm font-medium">USDT</span>
                                    </div>

                                    <div className="flex items-center gap-2 px-5 py-2.5 bg-white/5 rounded-xl border border-white/10 backdrop-blur-sm">
                                        <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center">
                                            <span className="text-white text-xs font-bold">$</span>
                                        </div>
                                        <span className="text-gray-300 text-sm font-medium">USDC</span>
                                    </div>

                                    <div className="px-5 py-2.5 bg-white/5 rounded-xl border border-white/10 backdrop-blur-sm">
                                        <span className="text-gray-300 text-sm font-bold">VISA</span>
                                    </div>

                                    <div className="px-5 py-2.5 bg-white/5 rounded-xl border border-white/10 backdrop-blur-sm">
                                        <span className="text-gray-300 text-sm font-bold">MasterCard</span>
                                    </div>
                                </div>

                                {/* Security Badges */}
                                <div className="flex items-center justify-center gap-6 flex-wrap text-gray-500 text-xs">
                                    <div className="flex items-center gap-2">
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
                                        </svg>
                                        <span>Stripe Secure</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
                                        </svg>
                                        <span>SSL Encrypted</span>
                                    </div>
                                </div>

                                <p className="text-center text-gray-600 text-xs mt-5 leading-relaxed">ERC20 / TRC20 网络均支持</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer with Disclaimer */}
            <footer className="border-t border-white/10 bg-black/60 backdrop-blur-xl">
                <div className="container mx-auto px-4 py-12">
                    {/* Disclaimer */}
                    <div className="max-w-4xl mx-auto mb-8">
                        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm">
                            <h3 className="text-sm font-bold text-gray-400 mb-3 uppercase tracking-wider">Disclaimer</h3>
                            <p className="text-sm text-gray-500 leading-relaxed">
                                Educational purposes only. Not financial advice. Crypto assets are highly volatile.
                                Past performance does not guarantee future results. Please conduct your own research
                                before making any investment decisions.
                            </p>
                        </div>
                    </div>

                    {/* Footer Links & Copyright */}
                    <div className="text-center space-y-4">
                        <div className="flex items-center justify-center gap-6 text-sm text-gray-500">
                            <a href="#" className="hover:text-[#F7931A] transition-colors leading-relaxed">Privacy Policy</a>
                            <span>•</span>
                            <a href="#" className="hover:text-[#F7931A] transition-colors leading-relaxed">Terms of Service</a>
                            <span>•</span>
                            <a href="#" className="hover:text-[#F7931A] transition-colors leading-relaxed">Contact</a>
                        </div>
                        <p className="text-xs text-gray-600 leading-relaxed">
                            © 2026 StableCoin Fi. All rights reserved.
                        </p>
                    </div>
                </div>
            </footer>

            <style jsx>{`
                @keyframes sweep {
                    0% { transform: translateX(-100%); }
                    50% { transform: translateX(100%); }
                    100% { transform: translateX(100%); }
                }
            `}</style>
        </div>
    );
}

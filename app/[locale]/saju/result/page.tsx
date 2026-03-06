"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Chart as ChartJS, RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend } from 'chart.js';
import { Radar } from 'react-chartjs-2';
import { marked } from "marked";
import { getPillars, getOhaengCounts, getOhaengAnalysis, interpret, Pillars, OhaengAnalysis } from "@/lib/saju_engine";
import "./saju.css"; // We'll make a scoped css file for the table/components

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

export default function ResultPage() {
    const searchParams = useSearchParams();
    const [activeTab, setActiveTab] = useState("basic");

    const [data, setData] = useState<{
        name: string;
        pillars: Pillars | null;
        ohaeng: Record<string, number> | null;
        interp: ReturnType<typeof interpret> | null;
    }>({ name: "", pillars: null, ohaeng: null, interp: null });

    useEffect(() => {
        const name = searchParams.get("name") || "익명";
        const gender = searchParams.get("gender") || "male";
        const birth_date = searchParams.get("birth_date");
        const birth_time = searchParams.get("birth_time");

        if (birth_date && birth_time) {
            const [y, m, d] = birth_date.split("-").map(Number);
            const [hh, mm] = birth_time.split(":").map(Number);

            const pillars = getPillars(y, m, d, hh, mm);
            const ohaeng_counts = getOhaengCounts(pillars);
            const ohaeng_analysis = getOhaengAnalysis(ohaeng_counts);
            const interp = interpret(name, gender, pillars, ohaeng_analysis);

            setData({ name, pillars, ohaeng: ohaeng_counts, interp });
        }
    }, [searchParams]);

    if (!data.pillars || !data.interp || !data.ohaeng) {
        return <div className="flex min-h-screen items-center justify-center">Loading...</div>;
    }

    const chartData = {
        labels: ['목', '화', '토', '금', '수'],
        datasets: [{
            label: '오행점수',
            data: [data.ohaeng.wood, data.ohaeng.fire, data.ohaeng.earth, data.ohaeng.metal, data.ohaeng.water],
            backgroundColor: 'rgba(167, 139, 250, 0.4)',
            borderColor: '#a78bfa',
            pointBackgroundColor: '#fff'
        }]
    };

    const chartOptions = {
        scales: { r: { suggestedMin: 0, suggestedMax: 5, ticks: { display: false } } }
    };

    return (
        <div className="saju-container min-h-screen bg-[#fdfbf7] p-4 text-[#333333] font-sans">
            <div className="mx-auto w-full max-w-[1000px] py-8">
                <header className="mb-12 text-center">
                    <h2 className="bg-gradient-to-br from-[#a78bfa] to-[#f472b6] bg-clip-text text-2xl font-bold text-transparent">
                        별하 (Byeolha)
                    </h2>
                    <h1 className="mt-2 text-4xl font-bold">{data.name}님의 심층 분석 결과</h1>
                    <div
                        className="mt-4 text-[#666666] prose-p:my-0"
                        dangerouslySetInnerHTML={{ __html: marked.parseInline(data.interp.core) as string }}
                    />
                </header>

                {/* 사주 원국표 */}
                <div className="glass-card mb-8">
                    <h3 className="mb-6 text-xl font-bold flex items-center">
                        <span className="mr-2">📊</span> 사주 원국표
                    </h3>
                    <div className="overflow-x-auto">
                        <table className="saju-table">
                            <thead>
                                <tr>
                                    <th style={{ width: '10%' }}>구분</th>
                                    <th style={{ width: '22.5%' }}>시주 (Hour)</th>
                                    <th style={{ width: '22.5%' }}>일주 (Day)</th>
                                    <th style={{ width: '22.5%' }}>월주 (Month)</th>
                                    <th style={{ width: '22.5%' }}>년주 (Year)</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td className="font-bold text-[#666]">천간</td>
                                    <td className={data.pillars.hour.gan_element}><span className="hanja">{data.pillars.hour.gan}</span><div className="ten-god">{data.interp.ten_gods.hour.gan}</div></td>
                                    <td className={`${data.pillars.day.gan_element} border-2 border-[#a78bfa] bg-[#a78bfa]/5`}><span className="hanja">{data.pillars.day.gan}</span><div className="ten-god">나</div></td>
                                    <td className={data.pillars.month.gan_element}><span className="hanja">{data.pillars.month.gan}</span><div className="ten-god">{data.interp.ten_gods.month.gan}</div></td>
                                    <td className={data.pillars.year.gan_element}><span className="hanja">{data.pillars.year.gan}</span><div className="ten-god">{data.interp.ten_gods.year.gan}</div></td>
                                </tr>
                                <tr>
                                    <td className="font-bold text-[#666]">지지</td>
                                    <td className={data.pillars.hour.zhi_element}><span className="hanja">{data.pillars.hour.zhi}</span><div className="ten-god">{data.interp.ten_gods.hour.zhi}</div></td>
                                    <td className={data.pillars.day.zhi_element}><span className="hanja">{data.pillars.day.zhi}</span><div className="ten-god">{data.interp.ten_gods.day.zhi}</div></td>
                                    <td className={data.pillars.month.zhi_element}><span className="hanja">{data.pillars.month.zhi}</span><div className="ten-god">{data.interp.ten_gods.month.zhi}</div></td>
                                    <td className={data.pillars.year.zhi_element}><span className="hanja">{data.pillars.year.zhi}</span><div className="ten-god">{data.interp.ten_gods.year.zhi}</div></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Tabs */}
                <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
                    {[
                        { id: "basic", label: "기본 해석" },
                        { id: "ohaeng", label: "오행 & 십성" },
                        { id: "gmhs", label: "인생의 흐름" },
                        { id: "daewoon", label: "대운 (10년)" }
                    ].map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`whitespace-nowrap rounded-full px-6 py-3 font-semibold transition-all ${activeTab === tab.id
                                    ? "bg-[#a78bfa] text-white"
                                    : "bg-white text-[#666666] hover:bg-gray-50"
                                }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                    {/* Tab 1: Basic */}
                    {activeTab === "basic" && (
                        <div className="space-y-6">
                            <div className="glass-card border-l-[6px] border-l-[#a78bfa]">
                                <h3 className="mb-4 text-xl font-bold gap-2 flex items-center">👑 평생사주 총평</h3>
                                <div dangerouslySetInnerHTML={{ __html: marked(data.interp.total_summary) as string }} className="prose max-w-none text-gray-700" />
                            </div>
                            <div className="glass-card">
                                <h3 className="mb-4 text-xl font-bold flex gap-2 items-center">✨ 오늘의 운세</h3>
                                <p className="mb-2 font-bold">{data.interp.today_luck.date} ({data.interp.today_luck.pillar})</p>
                                <div dangerouslySetInnerHTML={{ __html: marked(data.interp.today_luck.desc) as string }} className="prose max-w-none text-gray-700" />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="glass-card">
                                    <h3 className="mb-4 text-xl font-bold">심층 성향</h3>
                                    <div dangerouslySetInnerHTML={{ __html: marked(data.interp.personality_deep) as string }} className="prose max-w-none text-gray-700" />
                                </div>
                                <div className="glass-card">
                                    <h3 className="mb-4 text-xl font-bold">사회적 적성</h3>
                                    <div dangerouslySetInnerHTML={{ __html: marked(data.interp.social_analysis) as string }} className="prose max-w-none text-gray-700" />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Tab 2: Ohaeng */}
                    {activeTab === "ohaeng" && (
                        <div className="space-y-6">
                            <div className="glass-card flex flex-col items-center">
                                <h3 className="mb-4 text-xl font-bold w-full">오행 균형</h3>
                                <div className="w-full max-w-[400px]">
                                    <Radar data={chartData} options={chartOptions} />
                                </div>
                            </div>
                            <div className="glass-card">
                                <h3 className="mb-4 text-xl font-bold">밸런스 분석</h3>
                                <div dangerouslySetInnerHTML={{ __html: marked(data.interp.ohaeng_analysis.balance_text) as string }} className="prose max-w-none text-gray-700" />
                                <hr className="my-4 border-t border-black/10" />
                                <div dangerouslySetInnerHTML={{ __html: marked(data.interp.advice) as string }} className="prose max-w-none text-gray-700" />
                            </div>
                        </div>
                    )}

                    {/* Tab 3: GMHS (인생 흐름) */}
                    {activeTab === "gmhs" && (
                        <div className="relative py-8">
                            <div className="absolute left-5 top-0 h-full w-[2px] bg-gradient-to-b from-[#a78bfa] to-[#f472b6]"></div>
                            <div className="space-y-8">
                                {['year', 'month', 'day', 'hour'].map((p) => {
                                    const item = data.interp!.gmhs[p];
                                    return (
                                        <div key={p} className="relative pl-16">
                                            <div className="absolute left-[11px] top-6 h-5 w-5 -translate-x-1/2 rounded-full border-4 border-white bg-[#a78bfa] shadow-[0_0_10px_rgba(167,139,250,0.5)]"></div>
                                            <div className="glass-card !mb-0">
                                                <h3 className="mb-2 text-xl font-bold">
                                                    {item.period} <span className="text-sm text-gray-500 font-normal">({item.pillar.gan}{item.pillar.zhi})</span>
                                                </h3>
                                                <p className="text-gray-700">{item.desc}</p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {/* Tab 4: Daewoon */}
                    {activeTab === "daewoon" && (
                        <div className="space-y-6">
                            <div className="glass-card">
                                <h3 className="mb-4 text-xl font-bold">대운의 흐름</h3>
                                <div dangerouslySetInnerHTML={{ __html: marked(data.interp.daewoon_trend) as string }} className="prose max-w-none text-gray-700" />
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {data.interp.daewoon.map((dw) => (
                                    <div key={dw.age} className="rounded-2xl border border-white/80 bg-white/60 p-5 text-center shadow-[0_4px_16px_rgba(0,0,0,0.05)]">
                                        <div className="font-extrabold text-[#a78bfa]">{dw.age}세~</div>
                                        <div className="my-2 text-2xl font-black">
                                            <span className={dw.gan_element}>{dw.gan}</span>
                                            <span className={dw.zhi_element}>{dw.zhi}</span>
                                        </div>
                                        <p className="text-xs text-gray-600">{dw.text}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

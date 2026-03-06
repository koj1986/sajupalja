"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function LoadingPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [msgIdx, setMsgIdx] = useState(0);

    const messages = [
        "하늘의 별을 읽고 있습니다...",
        "당신의 사주 원국을 해독 중입니다...",
        "오행의 균형을 살피고 있습니다...",
        "생애 주기별 흐름을 분석 중입니다...",
    ];

    useEffect(() => {
        // Canvas animation logic ported from standalone
        const canvas = document.getElementById("stars") as HTMLCanvasElement;
        if (canvas) {
            const ctx = canvas.getContext("2d");
            const stars: { x: number; y: number; size: number; spd: number }[] = [];

            const resize = () => {
                canvas.width = window.innerWidth;
                canvas.height = window.innerHeight;
            };
            window.addEventListener("resize", resize);
            resize();

            for (let i = 0; i < 150; i++) {
                stars.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    size: Math.random() * 1.5,
                    spd: Math.random() * 0.5,
                });
            }

            let animationFrameId: number;

            const animate = () => {
                if (!ctx) return;
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                ctx.fillStyle = "white";
                stars.forEach((s) => {
                    ctx.beginPath();
                    ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
                    ctx.fill();
                    s.y += s.spd;
                    if (s.y > canvas.height) s.y = 0;
                });
                animationFrameId = requestAnimationFrame(animate);
            };
            animate();

            return () => {
                window.removeEventListener("resize", resize);
                cancelAnimationFrame(animationFrameId);
            };
        }
    }, []);

    useEffect(() => {
        const msgInterval = setInterval(() => {
            setMsgIdx((prev) => (prev + 1) % messages.length);
        }, 2500);

        const redirectTimer = setTimeout(() => {
            // Pass all search params to result page
            const query = new URLSearchParams(searchParams.toString()).toString();
            router.push(`result?${query}`);
        }, 3500);

        return () => {
            clearInterval(msgInterval);
            clearTimeout(redirectTimer);
        };
    }, [router, searchParams, messages.length]);

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#0f172a] text-white">
            <canvas id="stars" className="fixed left-0 top-0 -z-10 h-full w-full" />

            <div className="relative mb-14 h-[140px] w-[140px]">
                <div className="absolute h-full w-full animate-[spin_2s_linear_infinite] rounded-full border-2 border-transparent border-t-[#a78bfa] shadow-[0_0_15px_rgba(167,139,250,0.2)]"></div>
                <div className="absolute h-full w-full scale-80 animate-[spin_3s_linear_infinite_reverse] rounded-full border-2 border-transparent border-r-[#f472b6] shadow-[0_0_15px_rgba(167,139,250,0.2)]"></div>
                <div className="absolute h-full w-full scale-60 animate-[spin_4s_linear_infinite] rounded-full border-2 border-transparent border-b-[#34d399] shadow-[0_0_15px_rgba(167,139,250,0.2)]"></div>
            </div>

            <div className="text-center">
                <div
                    key={msgIdx} // Re-triggers animation
                    className="min-h-[2.5rem] animate-pulse bg-gradient-to-r from-[#a78bfa] via-[#f472b6] to-[#34d399] bg-clip-text text-3xl font-extrabold text-transparent transition-opacity duration-500"
                >
                    {messages[msgIdx]}
                </div>
                <div className="mt-6 text-lg text-[#94a3b8]">
                    잠시만 기다려 주세요. 당신의 운명을 세밀하게 분석 중입니다.
                </div>
            </div>
        </div>
    );
}

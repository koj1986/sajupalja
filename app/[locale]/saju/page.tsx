"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Moon, Sparkles } from "lucide-react";

export default function SajuFormPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        name: "",
        gender: "male",
        birth_date: "",
        birth_time: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const queryParams = new URLSearchParams(formData).toString();
        router.push(`saju/loading?${queryParams}`);
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-[#fdfbf7] text-[#333333] p-4">
            <div className="w-full max-w-md rounded-3xl border border-white/80 bg-white/65 p-8 shadow-[0_8px_32px_0_rgba(74,58,237,0.1)] backdrop-blur-md">
                <div className="mb-8 text-center">
                    <Moon className="mx-auto mb-4 h-14 w-14 text-purple-400" />
                    <h1 className="bg-gradient-to-br from-[#a78bfa] to-[#f472b6] bg-clip-text text-4xl font-bold text-transparent">
                        별하 (Byeolha)
                    </h1>
                    <p className="mt-2 text-lg text-gray-500">당신의 운명을 비추는 별</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="mb-2 block text-sm font-medium" htmlFor="name">
                            성함
                        </label>
                        <input
                            type="text"
                            id="name"
                            required
                            placeholder="홍길동"
                            className="w-full rounded-xl border border-black/10 bg-white/80 p-4 outline-none transition-all focus:border-[#a78bfa] focus:ring-4 focus:ring-[#a78bfa]/20"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium">성별</label>
                        <div className="flex gap-4">
                            <label className="flex-1 cursor-pointer">
                                <input
                                    type="radio"
                                    name="gender"
                                    value="male"
                                    className="peer hidden"
                                    checked={formData.gender === "male"}
                                    onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                                />
                                <div className="rounded-xl bg-white/80 p-4 text-center font-semibold transition-colors peer-checked:bg-[#a78bfa] peer-checked:text-white">
                                    남성
                                </div>
                            </label>
                            <label className="flex-1 cursor-pointer">
                                <input
                                    type="radio"
                                    name="gender"
                                    value="female"
                                    className="peer hidden"
                                    checked={formData.gender === "female"}
                                    onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                                />
                                <div className="rounded-xl bg-white/80 p-4 text-center font-semibold transition-colors peer-checked:bg-[#a78bfa] peer-checked:text-white">
                                    여성
                                </div>
                            </label>
                        </div>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium" htmlFor="birth_date">
                            생년월일 (양력)
                        </label>
                        <input
                            type="date"
                            id="birth_date"
                            required
                            className="w-full rounded-xl border border-black/10 bg-white/80 p-4 outline-none transition-all focus:border-[#a78bfa] focus:ring-4 focus:ring-[#a78bfa]/20"
                            value={formData.birth_date}
                            onChange={(e) => setFormData({ ...formData, birth_date: e.target.value })}
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium" htmlFor="birth_time">
                            태어난 시간
                        </label>
                        <input
                            type="time"
                            id="birth_time"
                            required
                            className="w-full rounded-xl border border-black/10 bg-white/80 p-4 outline-none transition-all focus:border-[#a78bfa] focus:ring-4 focus:ring-[#a78bfa]/20"
                            value={formData.birth_time}
                            onChange={(e) => setFormData({ ...formData, birth_time: e.target.value })}
                        />
                    </div>

                    <button
                        type="submit"
                        className="flex w-full items-center justify-center rounded-xl bg-gradient-to-br from-[#a78bfa] to-[#f472b6] p-4 text-lg font-bold text-white shadow-[0_4px_12px_rgba(167,139,250,0.3)] transition-all hover:scale-[1.02] hover:shadow-[0_6px_16px_rgba(167,139,250,0.4)]"
                    >
                        운세 확인하기 <Sparkles className="ml-2 h-5 w-5" />
                    </button>
                </form>
            </div>
        </div>
    );
}

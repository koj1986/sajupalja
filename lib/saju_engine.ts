import KoreanLunarCalendar from 'korean-lunar-calendar';

const CHEONGAN = ['갑', '을', '병', '정', '무', '기', '경', '신', '임', '계'];
const JIJI = ['자', '축', '인', '묘', '진', '사', '오', '미', '신', '유', '술', '해'];

const ELEMENT_MAP: Record<string, string> = {
    '갑': 'wood', '을': 'wood', '병': 'fire', '정': 'fire', '무': 'earth',
    '기': 'earth', '경': 'metal', '신': 'metal', '임': 'water', '계': 'water',
    '인': 'wood', '묘': 'wood', '사': 'fire', '오': 'fire', '진': 'earth',
    '미': 'earth', '술': 'earth', '축': 'earth', '유': 'metal',
    '해': 'water', '자': 'water'
};

export interface Pillar {
    gan: string;
    zhi: string;
    gan_idx: number;
    zhi_idx: number;
    gan_element: string;
    zhi_element: string;
}

export interface Pillars {
    year: Pillar;
    month: Pillar;
    day: Pillar;
    hour: Pillar;
}

export function getPillars(year: number, month: number, day: number, hour: number, minute: number): Pillars {
    const calendar = new KoreanLunarCalendar();
    calendar.setSolarDate(year, month, day);
    // Example gapja string: "갑진년 병인월 계해일" -> we split by space chars.
    const gapjaObj = calendar.getKoreanGapja();
    const parts = [gapjaObj.year, gapjaObj.month, gapjaObj.day];

    const h_idx = Math.floor((hour * 60 + minute + 30) / 120) % 12;
    const d_gan_idx = CHEONGAN.indexOf(parts[2][0]);

    const hourGanOffsetMap: Record<number, number> = {
        0: 0, 5: 0,
        1: 2, 6: 2,
        2: 4, 7: 4,
        3: 6, 8: 6,
        4: 8, 9: 8
    };

    const h_gan_idx = (hourGanOffsetMap[d_gan_idx % 10] + h_idx) % 10;

    const data = [
        { g: parts[0][0], z: parts[0][1] }, // Year
        { g: parts[1][0], z: parts[1][1] }, // Month
        { g: parts[2][0], z: parts[2][1] }, // Day
        { g: CHEONGAN[h_gan_idx], z: JIJI[h_idx] } // Hour
    ];

    const createPillar = (g: string, z: string): Pillar => ({
        gan: g,
        zhi: z,
        gan_idx: CHEONGAN.indexOf(g),
        zhi_idx: JIJI.indexOf(z),
        gan_element: ELEMENT_MAP[g],
        zhi_element: ELEMENT_MAP[z]
    });

    return {
        year: createPillar(data[0].g, data[0].z),
        month: createPillar(data[1].g, data[1].z),
        day: createPillar(data[2].g, data[2].z),
        hour: createPillar(data[3].g, data[3].z)
    };
}

export function getOhaengCounts(pillars: Pillars): Record<string, number> {
    const counts: Record<string, number> = { wood: 0, fire: 0, earth: 0, metal: 0, water: 0 };
    for (const key of ['year', 'month', 'day', 'hour'] as const) {
        const p = pillars[key];
        counts[p.gan_element] += 1;
        counts[p.zhi_element] += 1;
    }
    return counts;
}

export interface OhaengAnalysis {
    percentages: Record<string, number>;
    details: { element: string; status: string; msg: string }[];
    balance_text: string;
}

export function getOhaengAnalysis(counts: Record<string, number>): OhaengAnalysis {
    const values = Object.values(counts);
    const total = values.reduce((sum, val) => sum + val, 0);
    const percentages: Record<string, number> = {};

    for (const [k, v] of Object.entries(counts)) {
        percentages[k] = total > 0 ? (v / total) * 100 : 0;
    }

    const details = [];
    for (const [el, p] of Object.entries(percentages)) {
        if (p >= 40) {
            details.push({ element: el, status: 'excess', msg: `${el} 기운이 매우 강합니다.` });
        } else if (p === 0) {
            details.push({ element: el, status: 'missing', msg: `${el} 기운이 부족하여 보완이 필요합니다.` });
        }
    }

    return {
        percentages,
        details,
        balance_text: details.length === 0 ? "전체적으로 조화로운 구성입니다." : "특정 기운의 쏠림이 보입니다."
    };
}

export function interpret(name: string, gender: string, pillars: Pillars, ohaeng_analysis: OhaengAnalysis) {
    const day_master = pillars.day.gan;

    const today = new Date();
    const dateStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

    const gmhsKeys = ['year', 'month', 'day', 'hour'] as const;
    const gmhsPeriods = ['초년기', '청년기', '중년기', '말년기'];
    const gmhs: Record<string, any> = {};

    gmhsKeys.forEach((k, idx) => {
        gmhs[k] = {
            period: gmhsPeriods[idx],
            desc: `${gmhsPeriods[idx]}의 운세입니다.`,
            pillar: pillars[k]
        };
    });

    const daewoon = Array.from({ length: 8 }, (_, i) => ({
        age: i * 10 + 5,
        gan: '?',
        zhi: '?',
        gan_element: 'wood',
        zhi_element: 'wood',
        text: `[비견] ${i + 1}번째 대운의 흐름입니다.`
    }));

    const ten_gods: Record<string, { gan: string; zhi: string }> = {
        year: { gan: '비견', zhi: '재성' },
        month: { gan: '비견', zhi: '재성' },
        day: { gan: '나', zhi: '재성' },
        hour: { gan: '비견', zhi: '재성' }
    };

    return {
        core: `🌲 **${day_master}기운의 소유자**`,
        total_summary: `**${name}**님의 사주는 ${day_master}의 기운을 바탕으로 형성되어 있습니다.`,
        personality_deep: "심층적인 성향 분석 결과입니다.",
        social_analysis: "사회적 적성 및 직업운 분석입니다.",
        health_analysis: "건강 및 체질 관리 가이드입니다.",
        daewoon_trend: "현재 대운의 흐름에 대한 설명입니다.",
        love_romance: "연애 및 인연운에 대한 조언입니다.",
        wealth_strategy: "재물 관리 및 투자 전략입니다.",
        advice: "일상의 행운을 부르는 핵심 조언입니다.",
        today_luck: {
            title: '행운의 시작',
            desc: '오늘 하루는 긍정적인 에너지가 가득합니다.',
            pillar: '갑자일',
            date: dateStr
        },
        gmhs,
        daewoon,
        ten_gods,
        ohaeng_analysis
    };
}

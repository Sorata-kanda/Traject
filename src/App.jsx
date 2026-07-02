import React, { useState, useEffect } from "react";
import { AuthProvider } from "./context/AuthContext";
import TrajectNew from "./TrajectNew";
import {
    RadarChart,
    PolarGrid,
    PolarAngleAxis,
    PolarRadiusAxis,
    Radar,
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    LineChart,
    Line,
    PieChart,
    Pie,
    Cell,
    AreaChart,
    Area,
    Legend,
} from "recharts";
import {
    Compass,
    MapPin,
    TrendingUp,
    BookOpen,
    LayoutGrid,
    Users,
    ChevronRight,
    ArrowUpRight,
    Sparkles,
    Target,
    GraduationCap,
    Briefcase,
    CheckCircle2,
    Circle,
    Bell,
    Settings,
    PlayCircle,
    Star,
    Quote,
    Zap,
    Award,
    Layers,
    ArrowRight,
    Mail,
    ExternalLink,
} from "lucide-react";

/* ---------------- DATA ---------------- */
const STATIONS = [
    { id: "home", label: "Start", icon: Compass },
    { id: "assess", label: "Assess", icon: Target },
    { id: "dashboard", label: "Dashboard", icon: LayoutGrid },
    { id: "skills", label: "Skill Map", icon: TrendingUp },
    { id: "learn", label: "Learn", icon: BookOpen },
    { id: "admin", label: "Admin", icon: Users },
];

const CAREERS = [
    {
        name: "Data Scientist",
        match: 92,
        category: "Technology",
        color: "#1F8A82",
        salary: "₹9–18 LPA",
        growth: "+27%",
        skills: ["Python", "Statistics", "ML", "SQL"],
    },
    {
        name: "UX Designer",
        match: 84,
        category: "Design",
        color: "#E3A23C",
        salary: "₹6–14 LPA",
        growth: "+19%",
        skills: ["Figma", "User Research", "Prototyping"],
    },
    {
        name: "Product Manager",
        match: 78,
        category: "Strategy",
        color: "#A63E63",
        salary: "₹10–22 LPA",
        growth: "+15%",
        skills: ["Roadmapping", "Analytics", "Communication"],
    },
    {
        name: "ML Engineer",
        match: 74,
        category: "Technology",
        color: "#1F8A82",
        salary: "₹11–20 LPA",
        growth: "+31%",
        skills: ["Python", "TensorFlow", "MLOps"],
    },
];

const RADAR_DATA = [
    { trait: "Analytical", value: 88 },
    { trait: "Creative", value: 62 },
    { trait: "Social", value: 54 },
    { trait: "Technical", value: 91 },
    { trait: "Leadership", value: 48 },
    { trait: "Detail-Focus", value: 76 },
];

const SKILL_GAPS = [
    { skill: "Python", have: 85, need: 90 },
    { skill: "SQL", have: 70, need: 85 },
    { skill: "Statistics", have: 55, need: 80 },
    { skill: "Machine Learning", have: 40, need: 85 },
    { skill: "Data Visualization", have: 60, need: 70 },
];

const TREND_DATA = [
    { year: "2021", ds: 40, ux: 35, pm: 30, mle: 22 },
    { year: "2022", ds: 52, ux: 40, pm: 34, mle: 30 },
    { year: "2023", ds: 61, ux: 44, pm: 39, mle: 41 },
    { year: "2024", ds: 74, ux: 49, pm: 44, mle: 55 },
    { year: "2025", ds: 86, ux: 55, pm: 50, mle: 68 },
    { year: "2026", ds: 100, ux: 60, pm: 55, mle: 82 },
];

const SALARY_PROJECTION = [
    { yr: "Yr 0", val: 9 },
    { yr: "Yr 1", val: 11.5 },
    { yr: "Yr 2", val: 14 },
    { yr: "Yr 3", val: 17.5 },
    { yr: "Yr 4", val: 21 },
    { yr: "Yr 5", val: 26 },
];

const CATEGORY_SPLIT = [
    { name: "Technology", value: 44, color: "#1F8A82" },
    { name: "Design", value: 21, color: "#E3A23C" },
    { name: "Strategy", value: 18, color: "#A63E63" },
    { name: "Other", value: 17, color: "#5B6472" },
];

const COURSES = [
    {
        title: "Statistics for Data Science",
        provider: "Coursera",
        hrs: "24 hrs",
        level: "Intermediate",
        tag: "Priority",
    },
    {
        title: "Applied Machine Learning",
        provider: "freeCodeCamp",
        hrs: "40 hrs",
        level: "Advanced",
        tag: "Priority",
    },
    {
        title: "SQL for Analysts",
        provider: "DataCamp",
        hrs: "12 hrs",
        level: "Beginner",
        tag: "Recommended",
    },
    {
        title: "Data Storytelling",
        provider: "YouTube — StatQuest",
        hrs: "6 hrs",
        level: "Beginner",
        tag: "Optional",
    },
];

const TESTIMONIALS = [
    {
        name: "Ritika Sharma",
        role: "Now: Data Analyst @ Zoho",
        img: "https://i.pravatar.cc/150?img=47",
        quote: "I was choosing between commerce and computer science with zero real data. The skill gap chart alone saved me a year of guessing.",
    },
    {
        name: "Aman Verma",
        role: "Now: UX Intern @ Freshworks",
        img: "https://i.pravatar.cc/150?img=68",
        quote: "The match explanation was the part that convinced me — it didn't just say 'try design,' it showed exactly why.",
    },
    {
        name: "Sneha Iyer",
        role: "Now: MBA Aspirant",
        img: "https://i.pravatar.cc/150?img=32",
        quote: "The learning path turned a vague 'you need more skills' into an actual weekly plan I could follow.",
    },
];

const JOURNEY = [
    { t: "Register", d: "Create a profile in under 2 minutes", icon: Users },
    { t: "Assess", d: "Academic, interest & personality inputs", icon: Target },
    {
        t: "AI Engine",
        d: "Model scores you against 40+ career clusters",
        icon: Sparkles,
    },
    {
        t: "Dashboard",
        d: "See ranked matches with explainability",
        icon: LayoutGrid,
    },
    {
        t: "Close Gaps",
        d: "Skill comparison + prioritized course path",
        icon: TrendingUp,
    },
    { t: "Track Growth", d: "Revisit as skills & goals evolve", icon: Award },
];

/* ---------------- GLOBAL STYLE ---------------- */
function Font() {
    return (
        <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@500;600&display=swap');
      .f-display{font-family:'Space Grotesk',sans-serif;}
      .f-body{font-family:'Inter',sans-serif;}
      .f-mono{font-family:'IBM Plex Mono',monospace;}
      * { box-sizing: border-box; }
      .grain::before{
        content:"";position:absolute;inset:0;pointer-events:none;opacity:.04;
        background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
      }
      .contour{position:absolute;inset:0;pointer-events:none;opacity:.35;}
      .dot-grid-dark{background-image:radial-gradient(rgba(255,255,255,0.09) 1px, transparent 1px);background-size:20px 20px;}
      .dot-grid-light{background-image:radial-gradient(rgba(18,25,43,0.08) 1px, transparent 1px);background-size:20px 20px;}
      .diag-lines{background-image:repeating-linear-gradient(135deg, rgba(255,255,255,0.05) 0px, rgba(255,255,255,0.05) 1px, transparent 1px, transparent 14px);}
      @keyframes dash { to { stroke-dashoffset: 0; } }
      .route-draw{stroke-dasharray:1400;stroke-dashoffset:1400;animation:dash 2.2s ease-out forwards;}
      @keyframes pulse-dot{0%,100%{opacity:1}50%{opacity:.35}}
      .pulse{animation:pulse-dot 2s ease-in-out infinite;}
      @keyframes float{0%,100%{transform:translateY(0px) rotate(-2deg)}50%{transform:translateY(-10px) rotate(-1deg)}}
      .float-card{animation:float 5s ease-in-out infinite;}
      ::-webkit-scrollbar{height:6px;width:6px}
      ::-webkit-scrollbar-thumb{background:#3a4260;border-radius:3px}
      .card-hover{transition:transform .18s ease, box-shadow .18s ease;}
      .card-hover:hover{transform:translateY(-3px);box-shadow:0 12px 28px rgba(18,25,43,0.08);}
    `}</style>
    );
}

/* ---------------- NAV ---------------- */
function RouteNav({ screen, setScreen }) {
    return (
        <div
            className="w-full sticky top-0 z-40 backdrop-blur-md"
            style={{
                background: "rgba(18,25,43,0.94)",
                borderBottom: "1px solid rgba(255,255,255,0.08)",
            }}
        >
            <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
                <div
                    className="flex items-center gap-2 f-display text-[15px] font-semibold"
                    style={{ color: "#F6F5F1" }}
                >
                    <div
                        className="w-7 h-7 rounded-full flex items-center justify-center"
                        style={{ background: "#E3A23C" }}
                    >
                        <Compass size={15} color="#12192B" strokeWidth={2.5} />
                    </div>
                    PathFind<span style={{ color: "#E3A23C" }}>AI</span>
                </div>

                <div className="hidden md:flex items-center relative flex-1 max-w-xl mx-8">
                    <svg
                        width="100%"
                        height="28"
                        viewBox="0 0 600 28"
                        preserveAspectRatio="none"
                        className="absolute"
                    >
                        <line
                            x1="30"
                            y1="14"
                            x2="570"
                            y2="14"
                            stroke="#2C3554"
                            strokeWidth="2"
                        />
                    </svg>
                    <div className="flex justify-between w-full relative">
                        {STATIONS.map((s) => {
                            const active = screen === s.id;
                            return (
                                <button
                                    key={s.id}
                                    onClick={() => setScreen(s.id)}
                                    className="flex flex-col items-center gap-1 group relative"
                                    style={{
                                        background: "transparent",
                                        border: "none",
                                        cursor: "pointer",
                                    }}
                                >
                                    <div
                                        className={active ? "pulse" : ""}
                                        style={{
                                            width: active ? 14 : 10,
                                            height: active ? 14 : 10,
                                            borderRadius: 999,
                                            background: active
                                                ? "#E3A23C"
                                                : "#2C3554",
                                            border: active
                                                ? "2px solid #F6F5F1"
                                                : "2px solid #12192B",
                                            transition: "all .2s",
                                        }}
                                    />
                                    <span
                                        className="f-mono text-[9px] tracking-wide uppercase"
                                        style={{
                                            color: active
                                                ? "#F6F5F1"
                                                : "#6B7390",
                                        }}
                                    >
                                        {s.label}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <Bell size={17} color="#8890A8" />
                    <div
                        className="w-8 h-8 rounded-full f-mono text-[11px] flex items-center justify-center"
                        style={{ background: "#1F8A82", color: "#F6F5F1" }}
                    >
                        AR
                    </div>
                </div>
            </div>
        </div>
    );
}

/* ---------------- MINI DASHBOARD MOCKUP (hero visual, no external images) ---------------- */
function HeroMockup() {
    return (
        <div
            className="float-card relative rounded-2xl p-5 w-full max-w-[360px]"
            style={{
                background: "#171F35",
                border: "1px solid #2C3554",
                boxShadow: "0 30px 60px rgba(0,0,0,0.35)",
            }}
        >
            <div className="flex items-center justify-between mb-4">
                <span
                    className="f-mono text-[10px] uppercase tracking-widest"
                    style={{ color: "#6B7390" }}
                >
                    Live match
                </span>
                <div className="flex gap-1">
                    <div
                        className="w-2 h-2 rounded-full"
                        style={{ background: "#A63E63" }}
                    />
                    <div
                        className="w-2 h-2 rounded-full"
                        style={{ background: "#E3A23C" }}
                    />
                    <div
                        className="w-2 h-2 rounded-full"
                        style={{ background: "#1F8A82" }}
                    />
                </div>
            </div>
            <div className="flex items-center justify-between">
                <div>
                    <div
                        className="f-body font-semibold text-[15px]"
                        style={{ color: "#F6F5F1" }}
                    >
                        Data Scientist
                    </div>
                    <div
                        className="f-mono text-[10px] mt-0.5"
                        style={{ color: "#6B7390" }}
                    >
                        TECHNOLOGY
                    </div>
                </div>
                <div
                    className="f-mono text-[22px] font-semibold"
                    style={{ color: "#1F8A82" }}
                >
                    92%
                </div>
            </div>
            <div
                className="h-1.5 rounded-full mt-2 mb-4"
                style={{ background: "#2C3554" }}
            >
                <div
                    className="h-1.5 rounded-full"
                    style={{ width: "92%", background: "#1F8A82" }}
                />
            </div>
            <div className="grid grid-cols-3 gap-2 mb-4">
                {["Analytical", "Technical", "Detail"].map((t, i) => (
                    <div
                        key={t}
                        className="rounded-lg p-2 text-center"
                        style={{ background: "#12192B" }}
                    >
                        <div
                            className="f-mono text-[13px] font-semibold"
                            style={{ color: "#E3A23C" }}
                        >
                            {[88, 91, 76][i]}
                        </div>
                        <div
                            className="f-mono text-[8px] mt-0.5"
                            style={{ color: "#6B7390" }}
                        >
                            {t.toUpperCase()}
                        </div>
                    </div>
                ))}
            </div>
            <div
                className="flex items-center gap-2 rounded-lg p-2.5"
                style={{ background: "#12192B" }}
            >
                <Sparkles size={13} color="#E3A23C" />
                <span
                    className="f-body text-[10.5px]"
                    style={{ color: "#A9AFC3" }}
                >
                    3 skill gaps found — plan ready
                </span>
            </div>
        </div>
    );
}

/* ---------------- HOME ---------------- */
function Stat({ v, l }) {
    return (
        <div>
            <div
                className="f-mono text-[26px] md:text-[32px] font-semibold"
                style={{ color: "#F6F5F1" }}
            >
                {v}
            </div>
            <div
                className="f-body text-[12px] mt-1"
                style={{ color: "#8890A8" }}
            >
                {l}
            </div>
        </div>
    );
}

function Home({ setScreen }) {
    return (
        <div className="relative">
            {/* HERO */}
            <div
                className="relative grain overflow-hidden dot-grid-dark"
                style={{ background: "#12192B" }}
            >
                <svg className="contour" viewBox="0 0 1200 500" fill="none">
                    {[...Array(6)].map((_, i) => (
                        <ellipse
                            key={i}
                            cx="950"
                            cy="90"
                            rx={140 + i * 70}
                            ry={80 + i * 40}
                            stroke="#2C3554"
                            strokeWidth="1"
                        />
                    ))}
                </svg>
                <div className="max-w-6xl mx-auto px-6 pt-16 pb-14 relative grid lg:grid-cols-[1.2fr_0.8fr] gap-10 items-center">
                    <div>
                        <div
                            className="flex items-center gap-2 f-mono text-[11px] tracking-widest uppercase mb-6"
                            style={{ color: "#E3A23C" }}
                        >
                            <MapPin size={13} /> Your career, mapped
                        </div>
                        <h1
                            className="f-display text-[38px] md:text-[58px] leading-[1.06] font-semibold"
                            style={{ color: "#F6F5F1" }}
                        >
                            Stop guessing your next stop.
                            <br />
                            <span style={{ color: "#8890A8" }}>
                                Chart the route.
                            </span>
                        </h1>
                        <p
                            className="f-body text-[15.5px] max-w-lg mt-6 leading-relaxed"
                            style={{ color: "#A9AFC3" }}
                        >
                            PathFindAI reads your skills, interests and academic
                            record like coordinates — then plots the careers
                            within reach, the gaps standing in the way, and the
                            fastest route to close them.
                        </p>
                        <div className="flex gap-3 mt-8 flex-wrap">
                            <button
                                onClick={() => setScreen("assess")}
                                className="f-body font-medium text-[14px] px-6 py-3 rounded-full flex items-center gap-2"
                                style={{
                                    background: "#E3A23C",
                                    color: "#12192B",
                                }}
                            >
                                Plot my path <ArrowUpRight size={16} />
                            </button>
                            <button
                                onClick={() => setScreen("dashboard")}
                                className="f-body font-medium text-[14px] px-6 py-3 rounded-full flex items-center gap-2"
                                style={{
                                    border: "1px solid #3A4260",
                                    color: "#F6F5F1",
                                }}
                            >
                                View sample dashboard
                            </button>
                        </div>
                        <div className="grid grid-cols-3 gap-6 mt-12 max-w-md">
                            <Stat v="12,400+" l="Assessments run" />
                            <Stat v="40+" l="Career clusters" />
                            <Stat v="81%" l="Avg. match confidence" />
                        </div>
                    </div>
                    <div className="flex justify-center lg:justify-end">
                        <HeroMockup />
                    </div>
                </div>
            </div>

            {/* JOURNEY / ROUTE SECTION */}
            <div
                className="relative py-20 px-6"
                style={{ background: "#0E1424" }}
            >
                <div className="max-w-6xl mx-auto">
                    <div
                        className="f-mono text-[11px] uppercase tracking-widest text-center"
                        style={{ color: "#E3A23C" }}
                    >
                        How it works
                    </div>
                    <h2
                        className="f-display text-[28px] md:text-[34px] font-semibold text-center mt-2"
                        style={{ color: "#F6F5F1" }}
                    >
                        Six stops from confused to confident
                    </h2>

                    <div className="relative mt-16">
                        <div
                            className="hidden md:block absolute left-0 right-0"
                            style={{
                                top: 27,
                                height: 2,
                                background:
                                    "repeating-linear-gradient(90deg,#2C3554 0 8px,transparent 8px 14px)",
                            }}
                        />
                        <div className="grid md:grid-cols-6 gap-8 md:gap-4 relative">
                            {JOURNEY.map((j, i) => (
                                <div
                                    key={j.t}
                                    className="flex flex-col items-center text-center"
                                >
                                    <div
                                        className="w-14 h-14 rounded-full flex items-center justify-center mb-4 relative z-10"
                                        style={{
                                            background:
                                                i === 0 ? "#E3A23C" : "#171F35",
                                            border:
                                                "2px solid " +
                                                (i === 0
                                                    ? "#E3A23C"
                                                    : "#2C3554"),
                                        }}
                                    >
                                        <j.icon
                                            size={20}
                                            color={
                                                i === 0 ? "#12192B" : "#8890A8"
                                            }
                                        />
                                    </div>
                                    <div
                                        className="f-mono text-[10px]"
                                        style={{ color: "#6B7390" }}
                                    >
                                        STOP {i + 1}
                                    </div>
                                    <div
                                        className="f-body font-semibold text-[13.5px] mt-1"
                                        style={{ color: "#F6F5F1" }}
                                    >
                                        {j.t}
                                    </div>
                                    <div
                                        className="f-body text-[11.5px] mt-1.5 leading-snug"
                                        style={{ color: "#6B7390" }}
                                    >
                                        {j.d}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* FEATURE GRID */}
            <div className="max-w-6xl mx-auto px-6 py-20">
                <div className="grid md:grid-cols-3 gap-2 mb-10 items-end">
                    <div className="md:col-span-2">
                        <div
                            className="f-mono text-[11px] uppercase tracking-widest"
                            style={{ color: "#1F8A82" }}
                        >
                            Platform modules
                        </div>
                        <h2
                            className="f-display text-[28px] font-semibold mt-2"
                            style={{ color: "#12192B" }}
                        >
                            Everything a counselor would do — on demand
                        </h2>
                    </div>
                    <p
                        className="f-body text-[13px]"
                        style={{ color: "#8890A8" }}
                    >
                        Seven modules work together: assessment feeds the AI
                        engine, which drives the dashboard, skill tracker, and
                        learning paths.
                    </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[
                        {
                            icon: Target,
                            t: "Profile Assessment",
                            d: "Psychometrics, aptitude & interest mapping across 4 dimensions.",
                        },
                        {
                            icon: Sparkles,
                            t: "AI Recommendation Engine",
                            d: "Explainable match scores — see exactly why a career was suggested.",
                        },
                        {
                            icon: LayoutGrid,
                            t: "Career Analysis Dashboard",
                            d: "Radar profile, ranked matches, salary & growth at a glance.",
                        },
                        {
                            icon: TrendingUp,
                            t: "Skill Gap Analysis",
                            d: "Current vs. required, ranked by priority so you know what's next.",
                        },
                        {
                            icon: BookOpen,
                            t: "Learning Resources",
                            d: "Curated, sequenced courses — not a random link dump.",
                        },
                        {
                            icon: Users,
                            t: "Admin Panel",
                            d: "Manage the career database, monitor usage, moderate feedback.",
                        },
                    ].map((f, i) => (
                        <div
                            key={i}
                            className="card-hover rounded-2xl p-6 relative overflow-hidden dot-grid-light"
                            style={{
                                background: "#FFFFFF",
                                border: "1px solid #E5E2D8",
                            }}
                        >
                            <div
                                className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                                style={{ background: "#12192B" }}
                            >
                                <f.icon size={18} color="#E3A23C" />
                            </div>
                            <div
                                className="f-display text-[15px] font-semibold"
                                style={{ color: "#12192B" }}
                            >
                                {f.t}
                            </div>
                            <div
                                className="f-body text-[12.5px] mt-1.5 leading-relaxed"
                                style={{ color: "#8890A8" }}
                            >
                                {f.d}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* TRENDS CHART */}
            <div className="py-20 px-6" style={{ background: "#F6F5F1" }}>
                <div className="max-w-6xl mx-auto">
                    <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10 items-center">
                        <div>
                            <div
                                className="f-mono text-[11px] uppercase tracking-widest"
                                style={{ color: "#A63E63" }}
                            >
                                Job market insight
                            </div>
                            <h2
                                className="f-display text-[26px] font-semibold mt-2"
                                style={{ color: "#12192B" }}
                            >
                                Demand is shifting fast — the dashboard tracks
                                it live
                            </h2>
                            <p
                                className="f-body text-[13.5px] mt-3 leading-relaxed"
                                style={{ color: "#5B6472" }}
                            >
                                Relative posting-demand index by role,
                                2021–2026. ML Engineering has grown the fastest
                                of any tracked role in the last two years — the
                                kind of shift static career guides miss.
                            </p>
                            <div className="flex flex-col gap-2 mt-6">
                                {[
                                    { l: "Data Scientist", c: "#1F8A82" },
                                    { l: "ML Engineer", c: "#A63E63" },
                                    { l: "Product Manager", c: "#12192B" },
                                    { l: "UX Designer", c: "#E3A23C" },
                                ].map((x) => (
                                    <div
                                        key={x.l}
                                        className="flex items-center gap-2 f-mono text-[11px]"
                                        style={{ color: "#5B6472" }}
                                    >
                                        <span
                                            className="w-2.5 h-2.5 rounded-full"
                                            style={{ background: x.c }}
                                        />{" "}
                                        {x.l}
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div
                            className="rounded-2xl p-6"
                            style={{
                                background: "#FFFFFF",
                                border: "1px solid #E5E2D8",
                                height: 320,
                            }}
                        >
                            <ResponsiveContainer>
                                <LineChart data={TREND_DATA}>
                                    <CartesianGrid
                                        stroke="#EDEAE0"
                                        vertical={false}
                                    />
                                    <XAxis
                                        dataKey="year"
                                        tick={{
                                            fontFamily: "IBM Plex Mono",
                                            fontSize: 10,
                                            fill: "#8890A8",
                                        }}
                                    />
                                    <YAxis
                                        tick={{
                                            fontFamily: "IBM Plex Mono",
                                            fontSize: 10,
                                            fill: "#8890A8",
                                        }}
                                    />
                                    <Tooltip
                                        contentStyle={{
                                            fontFamily: "Inter",
                                            fontSize: 12,
                                            borderRadius: 8,
                                            border: "1px solid #E5E2D8",
                                        }}
                                    />
                                    <Line
                                        type="monotone"
                                        dataKey="ds"
                                        stroke="#1F8A82"
                                        strokeWidth={2.5}
                                        dot={false}
                                    />
                                    <Line
                                        type="monotone"
                                        dataKey="mle"
                                        stroke="#A63E63"
                                        strokeWidth={2.5}
                                        dot={false}
                                    />
                                    <Line
                                        type="monotone"
                                        dataKey="pm"
                                        stroke="#12192B"
                                        strokeWidth={2}
                                        dot={false}
                                    />
                                    <Line
                                        type="monotone"
                                        dataKey="ux"
                                        stroke="#E3A23C"
                                        strokeWidth={2}
                                        dot={false}
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>
            </div>

            {/* TESTIMONIALS */}
            <div className="max-w-6xl mx-auto px-6 py-20">
                <div
                    className="f-mono text-[11px] uppercase tracking-widest"
                    style={{ color: "#1F8A82" }}
                >
                    Who's used it
                </div>
                <h2
                    className="f-display text-[26px] font-semibold mt-2 mb-10"
                    style={{ color: "#12192B" }}
                >
                    Real routes, plotted by real students
                </h2>
                <div className="grid md:grid-cols-3 gap-5">
                    {TESTIMONIALS.map((t) => (
                        <div
                            key={t.name}
                            className="card-hover rounded-2xl p-6"
                            style={{
                                background: "#FFFFFF",
                                border: "1px solid #E5E2D8",
                            }}
                        >
                            <Quote size={20} color="#E3A23C" />
                            <p
                                className="f-body text-[13.5px] mt-3 leading-relaxed"
                                style={{ color: "#3A4150" }}
                            >
                                {t.quote}
                            </p>
                            <div className="flex items-center gap-3 mt-5">
                                <img
                                    src={t.img}
                                    alt={t.name}
                                    className="w-10 h-10 rounded-full object-cover"
                                    style={{ border: "2px solid #E5E2D8" }}
                                />
                                <div>
                                    <div
                                        className="f-body font-semibold text-[13px]"
                                        style={{ color: "#12192B" }}
                                    >
                                        {t.name}
                                    </div>
                                    <div
                                        className="f-mono text-[10.5px]"
                                        style={{ color: "#8890A8" }}
                                    >
                                        {t.role}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* CTA */}
            <div
                className="relative py-20 px-6 grain diag-lines overflow-hidden"
                style={{ background: "#12192B" }}
            >
                <div className="max-w-3xl mx-auto text-center relative">
                    <Zap size={26} color="#E3A23C" className="mx-auto mb-4" />
                    <h2
                        className="f-display text-[30px] md:text-[36px] font-semibold"
                        style={{ color: "#F6F5F1" }}
                    >
                        Your route is one assessment away.
                    </h2>
                    <p
                        className="f-body text-[14px] mt-3"
                        style={{ color: "#A9AFC3" }}
                    >
                        Takes about 8 minutes. No credit card, no guesswork.
                    </p>
                    <button
                        onClick={() => setScreen("assess")}
                        className="f-body font-medium text-[14px] px-7 py-3.5 rounded-full flex items-center gap-2 mx-auto mt-7"
                        style={{ background: "#E3A23C", color: "#12192B" }}
                    >
                        Start my assessment <ArrowRight size={16} />
                    </button>
                </div>
            </div>

            {/* FOOTER */}
            <div className="px-6 py-14" style={{ background: "#0E1424" }}>
                <div className="max-w-6xl mx-auto grid sm:grid-cols-2 md:grid-cols-4 gap-8">
                    <div>
                        <div
                            className="flex items-center gap-2 f-display text-[14px] font-semibold"
                            style={{ color: "#F6F5F1" }}
                        >
                            <div
                                className="w-6 h-6 rounded-full flex items-center justify-center"
                                style={{ background: "#E3A23C" }}
                            >
                                <Compass size={13} color="#12192B" />
                            </div>
                            PathFindAI
                        </div>
                        <p
                            className="f-body text-[12px] mt-3 leading-relaxed"
                            style={{ color: "#6B7390" }}
                        >
                            AI-driven career guidance for students and
                            professionals.
                        </p>
                        <div className="flex gap-3 mt-4">
                            <ExternalLink size={15} color="#6B7390" />
                            <ExternalLink size={15} color="#6B7390" />
                            <ExternalLink size={15} color="#6B7390" />
                            <Mail size={15} color="#6B7390" />
                        </div>
                    </div>
                    {[
                        {
                            h: "Platform",
                            items: [
                                "Assessment",
                                "Dashboard",
                                "Skill Map",
                                "Learning Path",
                            ],
                        },
                        {
                            h: "Resources",
                            items: [
                                "Career Library",
                                "Market Trends",
                                "Course Catalog",
                                "FAQ",
                            ],
                        },
                        {
                            h: "Project",
                            items: [
                                "About",
                                "Admin Panel",
                                "Feedback",
                                "Contact",
                            ],
                        },
                    ].map((c) => (
                        <div key={c.h}>
                            <div
                                className="f-mono text-[10.5px] uppercase tracking-widest mb-3"
                                style={{ color: "#E3A23C" }}
                            >
                                {c.h}
                            </div>
                            <div className="flex flex-col gap-2">
                                {c.items.map((it) => (
                                    <span
                                        key={it}
                                        className="f-body text-[12.5px]"
                                        style={{ color: "#8890A8" }}
                                    >
                                        {it}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
                <div
                    className="max-w-6xl mx-auto f-mono text-[10px] mt-10 pt-6"
                    style={{ color: "#4A5170", borderTop: "1px solid #1E2740" }}
                >
                    © 2026 PathFindAI — Academic prototype · React frontend +
                    Node.js/Express backend (planned)
                </div>
            </div>
        </div>
    );
}

/* ---------------- ASSESSMENT ---------------- */
function Field({ label, options }) {
    const [sel, setSel] = useState(null);
    return (
        <div>
            <div
                className="f-body text-[13px] mb-2"
                style={{ color: "#5B6472" }}
            >
                {label}
            </div>
            <div className="flex flex-wrap gap-2">
                {options.map((o) => (
                    <button
                        key={o}
                        onClick={() => setSel(o)}
                        className="f-body text-[12.5px] px-3.5 py-2 rounded-full"
                        style={{
                            border:
                                sel === o
                                    ? "1px solid #1F8A82"
                                    : "1px solid #DAD7CE",
                            background: sel === o ? "#EAF4F2" : "transparent",
                            color: sel === o ? "#1F8A82" : "#5B6472",
                        }}
                    >
                        {o}
                    </button>
                ))}
            </div>
        </div>
    );
}
function Tag({ label }) {
    const [on, setOn] = useState(false);
    return (
        <button
            onClick={() => setOn(!on)}
            className="f-body text-[12.5px] px-3.5 py-2 rounded-full flex items-center gap-1.5"
            style={{
                border: on ? "1px solid #E3A23C" : "1px solid #DAD7CE",
                background: on ? "#FBF1E1" : "transparent",
                color: on ? "#B9791F" : "#5B6472",
            }}
        >
            {on ? <CheckCircle2 size={13} /> : <Circle size={13} />} {label}
        </button>
    );
}
function Assessment({ setScreen }) {
    const [step, setStep] = useState(0);
    const steps = [
        "Academic Background",
        "Interests",
        "Personality",
        "Career Goals",
    ];
    return (
        <div
            className="min-h-[80vh] dot-grid-light"
            style={{ background: "#F6F5F1" }}
        >
            <div className="max-w-2xl mx-auto px-6 py-14">
                <div
                    className="f-mono text-[11px] uppercase tracking-widest"
                    style={{ color: "#A63E63" }}
                >
                    Assessment · Step {step + 1} of {steps.length}
                </div>
                <h2
                    className="f-display text-[28px] font-semibold mt-2"
                    style={{ color: "#12192B" }}
                >
                    {steps[step]}
                </h2>
                <div className="flex gap-1.5 mt-5 mb-10">
                    {steps.map((_, i) => (
                        <div
                            key={i}
                            className="h-1.5 flex-1 rounded-full"
                            style={{
                                background: i <= step ? "#1F8A82" : "#DAD7CE",
                            }}
                        />
                    ))}
                </div>
                <div
                    className="rounded-2xl p-7"
                    style={{
                        background: "#FFFFFF",
                        border: "1px solid #E5E2D8",
                    }}
                >
                    {step === 0 && (
                        <div className="space-y-4">
                            <Field
                                label="Current education level"
                                options={[
                                    "High school",
                                    "Undergraduate",
                                    "Postgraduate",
                                    "Working professional",
                                ]}
                            />
                            <Field
                                label="Field of study"
                                options={[
                                    "Computer Science",
                                    "Commerce",
                                    "Arts & Humanities",
                                    "Science",
                                    "Other",
                                ]}
                            />
                        </div>
                    )}
                    {step === 1 && (
                        <div>
                            <div
                                className="f-body text-[13px] mb-3"
                                style={{ color: "#5B6472" }}
                            >
                                Select all that genuinely interest you
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {[
                                    "Technology",
                                    "Design",
                                    "Business",
                                    "Healthcare",
                                    "Data & Research",
                                    "Media",
                                    "Education",
                                    "Finance",
                                ].map((t) => (
                                    <Tag key={t} label={t} />
                                ))}
                            </div>
                        </div>
                    )}
                    {step === 2 && (
                        <div className="space-y-5">
                            {[
                                "I enjoy solving abstract problems",
                                "I prefer structured, planned work over spontaneity",
                                "I feel energized after group work",
                            ].map((q, i) => (
                                <div key={i}>
                                    <div
                                        className="f-body text-[13.5px] mb-2"
                                        style={{ color: "#12192B" }}
                                    >
                                        {q}
                                    </div>
                                    <div className="flex gap-2">
                                        {["Disagree", "Neutral", "Agree"].map(
                                            (o) => (
                                                <button
                                                    key={o}
                                                    className="f-mono text-[11px] px-3 py-1.5 rounded-full"
                                                    style={{
                                                        border: "1px solid #DAD7CE",
                                                        color: "#5B6472",
                                                    }}
                                                >
                                                    {o}
                                                </button>
                                            ),
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                    {step === 3 && (
                        <div className="space-y-4">
                            <Field
                                label="What matters most in your next role?"
                                options={[
                                    "High salary growth",
                                    "Work-life balance",
                                    "Creative freedom",
                                    "Job security",
                                ]}
                            />
                            <Field
                                label="Preferred timeline to transition"
                                options={[
                                    "<6 months",
                                    "6–12 months",
                                    "1–2 years",
                                    "Just exploring",
                                ]}
                            />
                        </div>
                    )}
                </div>
                <div className="flex justify-between mt-8">
                    <button
                        disabled={step === 0}
                        onClick={() => setStep(step - 1)}
                        className="f-body text-[13px] px-5 py-2.5 rounded-full"
                        style={{ color: step === 0 ? "#C7C4B8" : "#5B6472" }}
                    >
                        Back
                    </button>
                    {step < steps.length - 1 ? (
                        <button
                            onClick={() => setStep(step + 1)}
                            className="f-body font-medium text-[13px] px-6 py-2.5 rounded-full flex items-center gap-1.5"
                            style={{ background: "#12192B", color: "#F6F5F1" }}
                        >
                            Continue <ChevronRight size={15} />
                        </button>
                    ) : (
                        <button
                            onClick={() => setScreen("dashboard")}
                            className="f-body font-medium text-[13px] px-6 py-2.5 rounded-full flex items-center gap-1.5"
                            style={{ background: "#E3A23C", color: "#12192B" }}
                        >
                            See my results <Sparkles size={15} />
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}

/* ---------------- DASHBOARD ---------------- */
function Dashboard({ setScreen }) {
    return (
        <div className="min-h-[80vh]" style={{ background: "#F6F5F1" }}>
            <div className="max-w-6xl mx-auto px-6 py-10">
                <div className="flex items-end justify-between flex-wrap gap-4">
                    <div>
                        <div
                            className="f-mono text-[11px] uppercase tracking-widest"
                            style={{ color: "#1F8A82" }}
                        >
                            Career Analysis Dashboard
                        </div>
                        <h2
                            className="f-display text-[26px] font-semibold mt-1"
                            style={{ color: "#12192B" }}
                        >
                            Welcome back, Aditi
                        </h2>
                    </div>
                    <div
                        className="f-body text-[12.5px] px-3 py-1.5 rounded-full"
                        style={{ background: "#EAF4F2", color: "#1F8A82" }}
                    >
                        Profile 86% complete
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-8">
                    <div
                        className="lg:col-span-1 rounded-2xl p-6"
                        style={{
                            background: "#FFFFFF",
                            border: "1px solid #E5E2D8",
                        }}
                    >
                        <div
                            className="f-display text-[14px] font-semibold"
                            style={{ color: "#12192B" }}
                        >
                            Your Trait Profile
                        </div>
                        <div
                            className="f-body text-[12px] mt-0.5"
                            style={{ color: "#8890A8" }}
                        >
                            From personality + aptitude tests
                        </div>
                        <div style={{ height: 220 }} className="mt-2">
                            <ResponsiveContainer>
                                <RadarChart data={RADAR_DATA}>
                                    <PolarGrid stroke="#E5E2D8" />
                                    <PolarAngleAxis
                                        dataKey="trait"
                                        tick={{
                                            fill: "#5B6472",
                                            fontSize: 10,
                                            fontFamily: "Inter",
                                        }}
                                    />
                                    <PolarRadiusAxis
                                        tick={false}
                                        axisLine={false}
                                        domain={[0, 100]}
                                    />
                                    <Radar
                                        dataKey="value"
                                        stroke="#1F8A82"
                                        fill="#1F8A82"
                                        fillOpacity={0.25}
                                        strokeWidth={2}
                                    />
                                </RadarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div
                        className="lg:col-span-2 rounded-2xl p-6"
                        style={{
                            background: "#FFFFFF",
                            border: "1px solid #E5E2D8",
                        }}
                    >
                        <div className="flex items-center justify-between">
                            <div
                                className="f-display text-[14px] font-semibold"
                                style={{ color: "#12192B" }}
                            >
                                Top Career Matches
                            </div>
                            <button
                                onClick={() => setScreen("skills")}
                                className="f-mono text-[10.5px] flex items-center gap-1"
                                style={{ color: "#1F8A82" }}
                            >
                                VIEW ALL <ChevronRight size={12} />
                            </button>
                        </div>
                        <div className="grid sm:grid-cols-2 gap-3 mt-4">
                            {CAREERS.map((c) => (
                                <div
                                    key={c.name}
                                    className="rounded-xl p-4"
                                    style={{ border: "1px solid #EDEAE0" }}
                                >
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <div
                                                className="f-body font-semibold text-[13.5px]"
                                                style={{ color: "#12192B" }}
                                            >
                                                {c.name}
                                            </div>
                                            <div
                                                className="f-mono text-[10px] mt-0.5"
                                                style={{ color: "#8890A8" }}
                                            >
                                                {c.category.toUpperCase()}
                                            </div>
                                        </div>
                                        <div
                                            className="f-mono text-[15px] font-semibold"
                                            style={{ color: c.color }}
                                        >
                                            {c.match}%
                                        </div>
                                    </div>
                                    <div
                                        className="h-1.5 rounded-full mt-3 mb-3"
                                        style={{ background: "#F0EEE6" }}
                                    >
                                        <div
                                            className="h-1.5 rounded-full"
                                            style={{
                                                width: `${c.match}%`,
                                                background: c.color,
                                            }}
                                        />
                                    </div>
                                    <div
                                        className="flex items-center justify-between f-mono text-[10.5px]"
                                        style={{ color: "#8890A8" }}
                                    >
                                        <span>{c.salary}</span>
                                        <span
                                            className="flex items-center gap-1"
                                            style={{ color: "#1F8A82" }}
                                        >
                                            <TrendingUp size={11} />
                                            {c.growth}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-5 mt-5">
                    <div
                        className="rounded-2xl p-6"
                        style={{
                            background: "#FFFFFF",
                            border: "1px solid #E5E2D8",
                        }}
                    >
                        <div
                            className="f-display text-[14px] font-semibold"
                            style={{ color: "#12192B" }}
                        >
                            Interest Category Split
                        </div>
                        <div
                            style={{ height: 200 }}
                            className="mt-2 flex items-center"
                        >
                            <ResponsiveContainer width="55%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={CATEGORY_SPLIT}
                                        dataKey="value"
                                        nameKey="name"
                                        innerRadius={45}
                                        outerRadius={75}
                                        paddingAngle={3}
                                    >
                                        {CATEGORY_SPLIT.map((c, i) => (
                                            <Cell
                                                key={i}
                                                fill={c.color}
                                                stroke="none"
                                            />
                                        ))}
                                    </Pie>
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="flex flex-col gap-2">
                                {CATEGORY_SPLIT.map((c) => (
                                    <div
                                        key={c.name}
                                        className="flex items-center gap-2 f-mono text-[11px]"
                                        style={{ color: "#5B6472" }}
                                    >
                                        <span
                                            className="w-2.5 h-2.5 rounded-full"
                                            style={{ background: c.color }}
                                        />
                                        {c.name}{" "}
                                        <span style={{ color: "#12192B" }}>
                                            {c.value}%
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div
                        className="rounded-2xl p-6"
                        style={{
                            background: "#FFFFFF",
                            border: "1px solid #E5E2D8",
                        }}
                    >
                        <div
                            className="f-display text-[14px] font-semibold"
                            style={{ color: "#12192B" }}
                        >
                            Projected Salary Growth — Data Scientist
                        </div>
                        <div style={{ height: 200 }} className="mt-2">
                            <ResponsiveContainer>
                                <AreaChart data={SALARY_PROJECTION}>
                                    <defs>
                                        <linearGradient
                                            id="sal"
                                            x1="0"
                                            y1="0"
                                            x2="0"
                                            y2="1"
                                        >
                                            <stop
                                                offset="0%"
                                                stopColor="#1F8A82"
                                                stopOpacity={0.35}
                                            />
                                            <stop
                                                offset="100%"
                                                stopColor="#1F8A82"
                                                stopOpacity={0}
                                            />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid
                                        stroke="#EDEAE0"
                                        vertical={false}
                                    />
                                    <XAxis
                                        dataKey="yr"
                                        tick={{
                                            fontFamily: "IBM Plex Mono",
                                            fontSize: 10,
                                            fill: "#8890A8",
                                        }}
                                    />
                                    <YAxis
                                        tick={{
                                            fontFamily: "IBM Plex Mono",
                                            fontSize: 10,
                                            fill: "#8890A8",
                                        }}
                                        unit="L"
                                    />
                                    <Tooltip
                                        contentStyle={{
                                            fontFamily: "Inter",
                                            fontSize: 12,
                                            borderRadius: 8,
                                            border: "1px solid #E5E2D8",
                                        }}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="val"
                                        stroke="#1F8A82"
                                        strokeWidth={2.5}
                                        fill="url(#sal)"
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                <div
                    className="rounded-2xl p-6 mt-5 flex items-start gap-4"
                    style={{ background: "#12192B" }}
                >
                    <Sparkles
                        size={20}
                        color="#E3A23C"
                        className="mt-0.5 shrink-0"
                    />
                    <div>
                        <div
                            className="f-display text-[14px] font-semibold"
                            style={{ color: "#F6F5F1" }}
                        >
                            Why Data Scientist is your top match
                        </div>
                        <p
                            className="f-body text-[13px] mt-1.5 leading-relaxed"
                            style={{ color: "#A9AFC3" }}
                        >
                            Your assessment shows high analytical (88) and
                            technical (91) trait scores, paired with strong
                            self-rated Python proficiency. This combination
                            correlates most closely with data-focused roles in
                            our model — stronger than your creative (62) or
                            leadership (48) traits, which pull toward design or
                            management paths instead.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

/* ---------------- SKILL MAP ---------------- */
function SkillMap() {
    return (
        <div className="min-h-[80vh]" style={{ background: "#F6F5F1" }}>
            <div className="max-w-6xl mx-auto px-6 py-10">
                <div
                    className="f-mono text-[11px] uppercase tracking-widest"
                    style={{ color: "#A63E63" }}
                >
                    Skill Gap Analysis
                </div>
                <h2
                    className="f-display text-[26px] font-semibold mt-1"
                    style={{ color: "#12192B" }}
                >
                    Target: Data Scientist
                </h2>
                <p
                    className="f-body text-[13px] mt-1"
                    style={{ color: "#8890A8" }}
                >
                    Comparing what you have against what the role typically
                    requires.
                </p>

                <div
                    className="rounded-2xl p-6 mt-6"
                    style={{
                        background: "#FFFFFF",
                        border: "1px solid #E5E2D8",
                    }}
                >
                    {SKILL_GAPS.map((s) => {
                        const gap = s.need - s.have;
                        return (
                            <div key={s.skill} className="mb-5 last:mb-0">
                                <div className="flex justify-between items-center mb-1.5">
                                    <span
                                        className="f-body text-[13px] font-medium"
                                        style={{ color: "#12192B" }}
                                    >
                                        {s.skill}
                                    </span>
                                    <span
                                        className="f-mono text-[11px]"
                                        style={{
                                            color:
                                                gap > 20
                                                    ? "#A63E63"
                                                    : "#1F8A82",
                                        }}
                                    >
                                        {gap > 5 ? `${gap} pt gap` : "on track"}
                                    </span>
                                </div>
                                <div
                                    className="relative h-2.5 rounded-full"
                                    style={{ background: "#F0EEE6" }}
                                >
                                    <div
                                        className="absolute h-2.5 rounded-full"
                                        style={{
                                            width: `${s.have}%`,
                                            background: "#1F8A82",
                                        }}
                                    />
                                    <div
                                        className="absolute top-1/2 -translate-y-1/2 w-0.5 h-4"
                                        style={{
                                            left: `${s.need}%`,
                                            background: "#12192B",
                                        }}
                                    />
                                </div>
                                <div
                                    className="flex justify-between f-mono text-[10px] mt-1"
                                    style={{ color: "#B4B0A2" }}
                                >
                                    <span>You: {s.have}</span>
                                    <span>Target: {s.need}</span>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="mt-8" style={{ height: 260 }}>
                    <div
                        className="f-display text-[14px] font-semibold mb-3"
                        style={{ color: "#12192B" }}
                    >
                        Gap by skill (visual)
                    </div>
                    <ResponsiveContainer>
                        <BarChart data={SKILL_GAPS} margin={{ left: -20 }}>
                            <CartesianGrid stroke="#EDEAE0" vertical={false} />
                            <XAxis
                                dataKey="skill"
                                tick={{
                                    fontFamily: "Inter",
                                    fontSize: 11,
                                    fill: "#5B6472",
                                }}
                            />
                            <YAxis
                                tick={{
                                    fontFamily: "IBM Plex Mono",
                                    fontSize: 10,
                                    fill: "#8890A8",
                                }}
                            />
                            <Tooltip
                                contentStyle={{
                                    fontFamily: "Inter",
                                    fontSize: 12,
                                    borderRadius: 8,
                                    border: "1px solid #E5E2D8",
                                }}
                            />
                            <Bar
                                dataKey="have"
                                fill="#1F8A82"
                                radius={[4, 4, 0, 0]}
                                name="Current"
                            />
                            <Bar
                                dataKey="need"
                                fill="#A63E63"
                                radius={[4, 4, 0, 0]}
                                fillOpacity={0.35}
                                name="Required"
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}

/* ---------------- LEARNING ---------------- */
function Learning() {
    return (
        <div className="min-h-[80vh]" style={{ background: "#F6F5F1" }}>
            <div className="max-w-6xl mx-auto px-6 py-10">
                <div
                    className="f-mono text-[11px] uppercase tracking-widest"
                    style={{ color: "#1F8A82" }}
                >
                    Learning Path
                </div>
                <h2
                    className="f-display text-[26px] font-semibold mt-1"
                    style={{ color: "#12192B" }}
                >
                    Sequenced to close your gaps fastest
                </h2>
                <div className="mt-7 relative pl-8">
                    <div
                        className="absolute left-[13px] top-2 bottom-2 w-0.5"
                        style={{ background: "#DAD7CE" }}
                    />
                    {COURSES.map((c, i) => (
                        <div key={i} className="relative mb-5 last:mb-0">
                            <div
                                className="absolute -left-8 top-1 w-6 h-6 rounded-full flex items-center justify-center f-mono text-[10px]"
                                style={{
                                    background: i === 0 ? "#E3A23C" : "#FFFFFF",
                                    color: i === 0 ? "#12192B" : "#8890A8",
                                    border:
                                        "2px solid " +
                                        (i === 0 ? "#E3A23C" : "#DAD7CE"),
                                }}
                            >
                                {i + 1}
                            </div>
                            <div
                                className="rounded-2xl p-5 flex items-center justify-between flex-wrap gap-3"
                                style={{
                                    background: "#FFFFFF",
                                    border: "1px solid #E5E2D8",
                                }}
                            >
                                <div>
                                    <div className="flex items-center gap-2">
                                        <span
                                            className="f-body font-semibold text-[14px]"
                                            style={{ color: "#12192B" }}
                                        >
                                            {c.title}
                                        </span>
                                        <span
                                            className="f-mono text-[9.5px] px-2 py-0.5 rounded-full uppercase"
                                            style={{
                                                background:
                                                    c.tag === "Priority"
                                                        ? "#FBEAF0"
                                                        : "#F0EEE6",
                                                color:
                                                    c.tag === "Priority"
                                                        ? "#A63E63"
                                                        : "#8890A8",
                                            }}
                                        >
                                            {c.tag}
                                        </span>
                                    </div>
                                    <div
                                        className="f-mono text-[11px] mt-1.5 flex items-center gap-3"
                                        style={{ color: "#8890A8" }}
                                    >
                                        <span>{c.provider}</span>
                                        <span>·</span>
                                        <span>{c.hrs}</span>
                                        <span>·</span>
                                        <span>{c.level}</span>
                                    </div>
                                </div>
                                <button
                                    className="f-body text-[12.5px] font-medium px-4 py-2 rounded-full flex items-center gap-1.5"
                                    style={{
                                        background: "#12192B",
                                        color: "#F6F5F1",
                                    }}
                                >
                                    <PlayCircle size={14} /> Start
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

/* ---------------- ADMIN ---------------- */
function Admin() {
    const rows = [
        { name: "Data Scientist", users: 412, updated: "2 days ago" },
        { name: "UX Designer", users: 298, updated: "5 days ago" },
        { name: "Product Manager", users: 251, updated: "1 week ago" },
        { name: "ML Engineer", users: 187, updated: "3 days ago" },
    ];
    return (
        <div className="min-h-[80vh]" style={{ background: "#F6F5F1" }}>
            <div className="max-w-6xl mx-auto px-6 py-10">
                <div
                    className="f-mono text-[11px] uppercase tracking-widest"
                    style={{ color: "#5B6472" }}
                >
                    Admin Panel
                </div>
                <h2
                    className="f-display text-[26px] font-semibold mt-1"
                    style={{ color: "#12192B" }}
                >
                    Career Database
                </h2>
                <div className="grid grid-cols-3 gap-4 mt-6">
                    {[
                        { l: "Registered users", v: "3,842" },
                        { l: "Assessments completed", v: "2,910" },
                        { l: "Avg. match confidence", v: "81%" },
                    ].map((s) => (
                        <div
                            key={s.l}
                            className="rounded-2xl p-5"
                            style={{
                                background: "#FFFFFF",
                                border: "1px solid #E5E2D8",
                            }}
                        >
                            <div
                                className="f-mono text-[24px] font-semibold"
                                style={{ color: "#12192B" }}
                            >
                                {s.v}
                            </div>
                            <div
                                className="f-body text-[12px] mt-1"
                                style={{ color: "#8890A8" }}
                            >
                                {s.l}
                            </div>
                        </div>
                    ))}
                </div>
                <div
                    className="rounded-2xl mt-6 overflow-hidden"
                    style={{
                        background: "#FFFFFF",
                        border: "1px solid #E5E2D8",
                    }}
                >
                    <div
                        className="flex items-center justify-between p-5"
                        style={{ borderBottom: "1px solid #EDEAE0" }}
                    >
                        <div
                            className="f-display text-[14px] font-semibold"
                            style={{ color: "#12192B" }}
                        >
                            Career entries
                        </div>
                        <button
                            className="f-body text-[12px] font-medium px-3.5 py-1.5 rounded-full"
                            style={{ background: "#EAF4F2", color: "#1F8A82" }}
                        >
                            + Add career
                        </button>
                    </div>
                    {rows.map((r, i) => (
                        <div
                            key={i}
                            className="flex items-center justify-between px-5 py-3.5"
                            style={{
                                borderBottom:
                                    i < rows.length - 1
                                        ? "1px solid #F0EEE6"
                                        : "none",
                            }}
                        >
                            <div className="flex items-center gap-3">
                                <Briefcase size={15} color="#8890A8" />
                                <span
                                    className="f-body text-[13px]"
                                    style={{ color: "#12192B" }}
                                >
                                    {r.name}
                                </span>
                            </div>
                            <div className="flex items-center gap-8">
                                <span
                                    className="f-mono text-[11px]"
                                    style={{ color: "#8890A8" }}
                                >
                                    {r.users} users
                                </span>
                                <span
                                    className="f-mono text-[11px]"
                                    style={{ color: "#B4B0A2" }}
                                >
                                    {r.updated}
                                </span>
                                <Settings size={14} color="#B4B0A2" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default function App() {
    return (
        <AuthProvider>
            <TrajectNew />
        </AuthProvider>
    );
}

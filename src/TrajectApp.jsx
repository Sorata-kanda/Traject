import React, { useState } from "react";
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
    Legend,
    Area,
    AreaChart,
} from "recharts";
import {
    Compass,
    Target,
    TrendingUp,
    BookOpen,
    LayoutGrid,
    Users,
    ChevronRight,
    ArrowRight,
    Sparkles,
    Award,
    Zap,
    Mail,
    ExternalLink,
    ChevronDown,
    Play,
    CheckCircle,
    Activity,
    Briefcase,
    GraduationCap,
    Code,
    Brain,
    Search,
    Bell,
} from "lucide-react";

/* ============================================
   DATA & CONSTANTS
============================================ */

const CAREER_OPERATORS = [
    {
        id: "ds001",
        name: "Data Scientist",
        match: 94,
        faction: "Technology",
        role: "Analyst",
        rarity: 6,
        color: "#FFE500",
        skills: ["Python", "ML", "Statistics", "SQL"],
        salary: "₹12-25L",
        growth: "+31%",
        demand: "Very High",
        image: "https://api.dicebear.com/7.x/shapes/svg?seed=data",
    },
    {
        id: "ux002",
        name: "UX Designer",
        match: 87,
        faction: "Design",
        role: "Creator",
        rarity: 5,
        color: "#FF6B9D",
        skills: ["Figma", "Research", "Prototyping"],
        salary: "₹8-18L",
        growth: "+22%",
        demand: "High",
        image: "https://api.dicebear.com/7.x/shapes/svg?seed=ux",
    },
    {
        id: "pm003",
        name: "Product Manager",
        match: 82,
        faction: "Strategy",
        role: "Leader",
        rarity: 5,
        color: "#00D4FF",
        skills: ["Roadmap", "Analytics", "Communication"],
        salary: "₹15-30L",
        growth: "+18%",
        demand: "Very High",
        image: "https://api.dicebear.com/7.x/shapes/svg?seed=pm",
    },
];

const NAVIGATION = [
    { id: "home", label: "OVERVIEW", icon: Compass },
    { id: "operators", label: "CAREERS", icon: Users },
    { id: "assessment", label: "ASSESSMENT", icon: Target },
    { id: "dashboard", label: "ANALYTICS", icon: LayoutGrid },
    { id: "learning", label: "LEARNING", icon: BookOpen },
    { id: "intel", label: "INTEL", icon: Activity },
];

const STATS_DATA = [
    { label: "Active Users", value: "18,420+", change: "+12%" },
    { label: "Career Paths", value: "240+", change: "+8%" },
    { label: "Success Rate", value: "89%", change: "+5%" },
    { label: "Placements", value: "3,200+", change: "+24%" },
];

/* ============================================
   GLOBAL STYLES COMPONENT
============================================ */
function TrajectStyles() {
    return (
        <style>{`
            @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
            
            * { box-sizing: border-box; margin: 0; padding: 0; }
            
            body { 
                font-family: 'Inter', sans-serif; 
                background: #000000; 
                color: #FFFFFF; 
                overflow-x: hidden;
            }
            
            .yellow-accent { color: #FFE500; }
            .yellow-bg { background: #FFE500; }
            .dark-bg { background: #0a0a0a; }
            
            .grid-pattern {
                background-image: 
                    linear-gradient(rgba(255,229,0,0.03) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(255,229,0,0.03) 1px, transparent 1px);
                background-size: 40px 40px;
            }
            
            .diagonal-stripes {
                background-image: repeating-linear-gradient(
                    45deg,
                    transparent,
                    transparent 10px,
                    rgba(255,229,0,0.05) 10px,
                    rgba(255,229,0,0.05) 20px
                );
            }
            
            .clip-diagonal {
                clip-path: polygon(0 0, 100% 0, 100% 85%, 0 100%);
            }
            
            .card-hover {
                transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            }
            
            .card-hover:hover {
                transform: translateY(-4px);
                box-shadow: 0 20px 40px rgba(255,229,0,0.15);
            }
            
            @keyframes slide-in {
                from { opacity: 0; transform: translateX(-20px); }
                to { opacity: 1; transform: translateX(0); }
            }
            
            .animate-slide-in {
                animation: slide-in 0.6s ease-out forwards;
            }
            
            @keyframes glow-pulse {
                0%, 100% { box-shadow: 0 0 20px rgba(255,229,0,0.3); }
                50% { box-shadow: 0 0 40px rgba(255,229,0,0.6); }
            }
            
            .glow-yellow {
                animation: glow-pulse 2s ease-in-out infinite;
            }
        `}</style>
    );
}
/* ============================================
   SIDEBAR NAVIGATION
============================================ */
function Sidebar({ activeSection, setActiveSection }) {
    return (
        <div className="fixed left-0 top-0 h-screen w-20 bg-black border-r border-gray-800 flex flex-col items-center py-6 z-50">
            {/* Logo */}
            <div className="mb-8">
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg flex items-center justify-center">
                    <span className="text-black font-black text-xl">T</span>
                </div>
            </div>

            {/* Navigation Icons */}
            <nav className="flex-1 flex flex-col gap-4">
                {NAVIGATION.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setActiveSection(item.id)}
                        className={`w-12 h-12 rounded-lg flex items-center justify-center transition-all ${
                            activeSection === item.id
                                ? "bg-yellow-500 text-black"
                                : "bg-gray-900 text-gray-400 hover:bg-gray-800"
                        }`}
                    >
                        <item.icon size={20} />
                    </button>
                ))}
            </nav>

            {/* Settings at bottom */}
            <button className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-800">
                <Bell size={20} />
            </button>
        </div>
    );
}
/* ============================================
   HERO SECTION
============================================ */
function HeroSection() {
    return (
        <section className="min-h-screen flex items-center relative grid-pattern">
            {/* Background Geometric Elements */}
            <div className="absolute inset-0 overflow-hidden opacity-20">
                <div className="absolute top-20 right-20 w-64 h-64 border-2 border-yellow-500 rotate-45"></div>
                <div className="absolute bottom-40 left-40 w-48 h-48 border-2 border-yellow-500 rotate-12"></div>
            </div>

            <div className="max-w-7xl mx-auto px-8 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left Content */}
                    <div>
                        <div className="inline-flex items-center gap-2 bg-yellow-500 text-black px-4 py-2 rounded-full text-sm font-bold mb-6">
                            <Sparkles size={16} />
                            AI-POWERED CAREER GUIDANCE
                        </div>

                        <h1 className="text-7xl font-black leading-none mb-6">
                            CHART YOUR
                            <br />
                            <span className="text-yellow-500">TRAJECTORY</span>
                        </h1>

                        <p className="text-xl text-gray-400 mb-8 max-w-lg">
                            Advanced AI analysis of your skills, personality,
                            and ambitions to map the optimal career path
                            tailored for you.
                        </p>

                        <div className="flex gap-4">
                            <button className="bg-yellow-500 text-black px-8 py-4 rounded-lg font-bold hover:bg-yellow-400 transition flex items-center gap-2">
                                START ASSESSMENT
                                <ArrowRight size={20} />
                            </button>
                            <button className="border-2 border-gray-700 px-8 py-4 rounded-lg font-bold hover:border-yellow-500 transition">
                                VIEW DEMO
                            </button>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-4 gap-4 mt-12">
                            {STATS_DATA.map((stat, i) => (
                                <div key={i}>
                                    <div className="text-2xl font-bold text-yellow-500">
                                        {stat.value}
                                    </div>
                                    <div className="text-xs text-gray-500 uppercase">
                                        {stat.label}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right - Feature Visual */}
                    <div className="relative">
                        <div className="bg-gradient-to-br from-gray-900 to-black border-2 border-gray-800 rounded-2xl p-8 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500 opacity-10 blur-3xl"></div>
                            <div className="relative z-10">
                                <div className="flex items-center justify-between mb-6">
                                    <span className="text-xs uppercase tracking-widest text-gray-500">
                                        MATCH ANALYSIS
                                    </span>
                                    <span className="text-2xl font-bold text-yellow-500">
                                        94%
                                    </span>
                                </div>
                                <div className="space-y-4">
                                    {[
                                        "Analytical Thinking",
                                        "Technical Skills",
                                        "Problem Solving",
                                    ].map((skill, i) => (
                                        <div key={i}>
                                            <div className="flex justify-between text-sm mb-2">
                                                <span>{skill}</span>
                                                <span className="text-yellow-500">
                                                    {90 - i * 5}%
                                                </span>
                                            </div>
                                            <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-gradient-to-r from-yellow-500 to-yellow-300"
                                                    style={{
                                                        width: `${90 - i * 5}%`,
                                                    }}
                                                ></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
/* ============================================
   CAREER OPERATORS SECTION
============================================ */
function CareerOperators() {
    return (
        <section className="min-h-screen py-20 relative">
            {/* Yellow accent strip */}
            <div className="absolute left-0 top-20 w-2 h-64 bg-yellow-500"></div>

            <div className="max-w-7xl mx-auto px-8">
                <div className="mb-12">
                    <div className="inline-block bg-yellow-500 text-black px-3 py-1 text-xs font-bold mb-4">
                        OPERATORS
                    </div>
                    <h2 className="text-5xl font-black mb-4">
                        CAREER <span className="text-yellow-500">DATABASE</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl">
                        Elite career paths analyzed by our AI engine. Each
                        operator represents a unique trajectory with specialized
                        skills and growth potential.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {CAREER_OPERATORS.map((career) => (
                        <div
                            key={career.id}
                            className="card-hover bg-gradient-to-br from-gray-900 to-black border-2 border-gray-800 rounded-xl overflow-hidden"
                        >
                            {/* Header with rarity stars */}
                            <div className="p-6 border-b border-gray-800">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <div className="text-xs text-gray-500 mb-1">
                                            ID: {career.id.toUpperCase()}
                                        </div>
                                        <h3 className="text-xl font-bold">
                                            {career.name}
                                        </h3>
                                    </div>
                                    <div className="flex gap-1">
                                        {[...Array(career.rarity)].map(
                                            (_, i) => (
                                                <div
                                                    key={i}
                                                    className="w-1.5 h-1.5 bg-yellow-500 rounded-full"
                                                ></div>
                                            ),
                                        )}
                                    </div>
                                </div>

                                {/* Tags */}
                                <div className="flex gap-2">
                                    <span className="bg-gray-800 text-yellow-500 text-xs px-2 py-1 rounded">
                                        {career.faction}
                                    </span>
                                    <span className="bg-gray-800 text-xs px-2 py-1 rounded">
                                        {career.role}
                                    </span>
                                </div>
                            </div>

                            {/* Stats */}
                            <div className="p-6">
                                <div className="grid grid-cols-2 gap-4 mb-4">
                                    <div>
                                        <div className="text-xs text-gray-500 mb-1">
                                            MATCH
                                        </div>
                                        <div className="text-2xl font-bold text-yellow-500">
                                            {career.match}%
                                        </div>
                                    </div>
                                    <div>
                                        <div className="text-xs text-gray-500 mb-1">
                                            GROWTH
                                        </div>
                                        <div className="text-2xl font-bold text-green-500">
                                            {career.growth}
                                        </div>
                                    </div>
                                    <div>
                                        <div className="text-xs text-gray-500 mb-1">
                                            SALARY
                                        </div>
                                        <div className="text-sm font-bold">
                                            {career.salary}
                                        </div>
                                    </div>
                                    <div>
                                        <div className="text-xs text-gray-500 mb-1">
                                            DEMAND
                                        </div>
                                        <div className="text-sm font-bold">
                                            {career.demand}
                                        </div>
                                    </div>
                                </div>

                                {/* Skills */}
                                <div className="mb-4">
                                    <div className="text-xs text-gray-500 mb-2">
                                        REQUIRED SKILLS
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {career.skills.map((skill, i) => (
                                            <span
                                                key={i}
                                                className="text-xs bg-gray-800 px-2 py-1 rounded"
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <button className="w-full bg-yellow-500 text-black py-2 rounded-lg font-bold hover:bg-yellow-400 transition">
                                    VIEW DETAILS
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
/* ============================================
   MAIN APP COMPONENT
============================================ */
export default function TrajectApp() {
    const [activeSection, setActiveSection] = useState("home");

    return (
        <div className="min-h-screen bg-black text-white">
            <TrajectStyles />
            <Sidebar
                activeSection={activeSection}
                setActiveSection={setActiveSection}
            />

            <main className="ml-20">
                {activeSection === "home" && (
                    <>
                        <HeroSection />
                        <CareerOperators />
                    </>
                )}
                {activeSection === "operators" && <CareerOperators />}
                {activeSection === "assessment" && (
                    <div className="min-h-screen flex items-center justify-center">
                        <div className="text-center">
                            <h2 className="text-4xl font-bold mb-4">
                                ASSESSMENT MODULE
                            </h2>
                            <p className="text-gray-400">
                                Coming soon - Advanced career assessment
                            </p>
                        </div>
                    </div>
                )}
                {activeSection === "dashboard" && (
                    <div className="min-h-screen flex items-center justify-center">
                        <div className="text-center">
                            <h2 className="text-4xl font-bold mb-4">
                                ANALYTICS DASHBOARD
                            </h2>
                            <p className="text-gray-400">
                                Coming soon - Real-time career analytics
                            </p>
                        </div>
                    </div>
                )}
                {activeSection === "learning" && (
                    <div className="min-h-screen flex items-center justify-center">
                        <div className="text-center">
                            <h2 className="text-4xl font-bold mb-4">
                                LEARNING PATHS
                            </h2>
                            <p className="text-gray-400">
                                Coming soon - Personalized learning resources
                            </p>
                        </div>
                    </div>
                )}
                {activeSection === "intel" && (
                    <div className="min-h-screen flex items-center justify-center">
                        <div className="text-center">
                            <h2 className="text-4xl font-bold mb-4">
                                MARKET INTELLIGENCE
                            </h2>
                            <p className="text-gray-400">
                                Coming soon - Job market trends & insights
                            </p>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}

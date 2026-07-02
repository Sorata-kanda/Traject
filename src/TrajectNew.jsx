import React, { useState, useEffect, useRef } from "react";
import { Moon, Sun, LogIn, LogOut, User as UserIcon } from "lucide-react";
import {
    Compass,
    Target,
    TrendingUp,
    BookOpen,
    LayoutGrid,
    Users,
    ArrowRight,
    Sparkles,
    Activity,
    Bell,
    Brain,
    Lightbulb,
    Rocket,
    BarChart3,
    Award,
    CheckCircle,
    Code,
    Database,
    Briefcase,
    GraduationCap,
    LineChart,
    Zap,
} from "lucide-react";
import { useAuth } from "./context/AuthContext";
import AuthModal from "./components/AuthModal";
import AssessmentModal from "./components/AssessmentModal";
import useApi from "./hooks/useApi";
import dashboardService from "./services/dashboardService";

const CAREER_OPERATORS = [
    {
        id: "ds001",
        name: "Data Scientist",
        match: 94,
        faction: "Technology",
        role: "Analyst",
        rarity: 6,
        skills: ["Python", "ML", "Statistics", "SQL"],
        salary: "₹12-25L",
        growth: "+31%",
        demand: "Very High",
        description:
            "Transform data into actionable insights using advanced analytics and machine learning",
    },
    {
        id: "ux002",
        name: "UX Designer",
        match: 87,
        faction: "Design",
        role: "Creator",
        rarity: 5,
        skills: ["Figma", "Research", "Prototyping"],
        salary: "₹8-18L",
        growth: "+22%",
        demand: "High",
        description:
            "Create intuitive and delightful user experiences through research and design",
    },
    {
        id: "pm003",
        name: "Product Manager",
        match: 82,
        faction: "Strategy",
        role: "Leader",
        rarity: 5,
        skills: ["Roadmap", "Analytics", "Communication"],
        salary: "₹15-30L",
        growth: "+18%",
        demand: "Very High",
        description:
            "Drive product vision and strategy to deliver value to users and business",
    },
    {
        id: "fe004",
        name: "Frontend Developer",
        match: 89,
        faction: "Technology",
        role: "Builder",
        rarity: 5,
        skills: ["React", "JavaScript", "CSS"],
        salary: "₹8-20L",
        growth: "+25%",
        demand: "Very High",
        description: "Build responsive and interactive web applications",
    },
    {
        id: "ai005",
        name: "AI Engineer",
        match: 91,
        faction: "Technology",
        role: "Innovator",
        rarity: 6,
        skills: ["Python", "PyTorch", "NLP"],
        salary: "₹15-35L",
        growth: "+40%",
        demand: "Extremely High",
        description: "Develop cutting-edge artificial intelligence solutions",
    },
    {
        id: "dm006",
        name: "Digital Marketer",
        match: 79,
        faction: "Marketing",
        role: "Strategist",
        rarity: 4,
        skills: ["SEO", "Analytics", "Content"],
        salary: "₹6-15L",
        growth: "+20%",
        demand: "High",
        description:
            "Drive business growth through digital marketing strategies",
    },
];

const SECTIONS = [
    { id: "home", label: "OVERVIEW", icon: Compass },
    { id: "operators", label: "CAREERS", icon: Users },
    { id: "assessment", label: "ASSESSMENT", icon: Target },
    { id: "dashboard", label: "ANALYTICS", icon: LayoutGrid },
    { id: "learning", label: "LEARNING", icon: BookOpen },
    { id: "intel", label: "INTEL", icon: Activity },
];

const STATS_DATA = [
    { value: "18,420+", label: "Active Users" },
    { value: "240+", label: "Career Paths" },
    { value: "89%", label: "Success Rate" },
    { value: "3,200+", label: "Placements" },
];

function Sidebar({
    activeSection,
    darkMode,
    setDarkMode,
    scrollToSection,
    user,
    onLoginClick,
    onLogout,
}) {
    return (
        <div
            className={`fixed left-0 top-0 h-screen w-20 border-r flex flex-col items-center py-6 z-50 transition-all duration-300 ${
                darkMode
                    ? "bg-black border-gray-800"
                    : "bg-white border-gray-200 shadow-sm"
            }`}
        >
            <div
                className="mb-8 relative group cursor-pointer"
                onClick={() => scrollToSection("home")}
            >
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg flex items-center justify-center relative overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110">
                    <div className="absolute inset-0 bg-gradient-to-tr from-yellow-300 to-yellow-700 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse-slow"></div>
                    <svg
                        className="w-7 h-7 relative z-10"
                        viewBox="0 0 24 24"
                        fill="none"
                    >
                        <path
                            d="M3 21L21 3M21 3H12M21 3V12"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="text-black"
                        />
                        <circle
                            cx="7"
                            cy="17"
                            r="1.5"
                            fill="currentColor"
                            className="text-black animate-ping-slow"
                        />
                        <circle
                            cx="12"
                            cy="12"
                            r="1.5"
                            fill="currentColor"
                            className="text-black animate-ping-slow"
                            style={{ animationDelay: "0.2s" }}
                        />
                        <circle
                            cx="17"
                            cy="7"
                            r="1.5"
                            fill="currentColor"
                            className="text-black animate-ping-slow"
                            style={{ animationDelay: "0.4s" }}
                        />
                    </svg>
                </div>
            </div>

            <nav className="flex-1 flex flex-col gap-4">
                {SECTIONS.map((item, idx) => (
                    <button
                        key={item.id}
                        onClick={() => scrollToSection(item.id)}
                        className={`w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-300 ${
                            activeSection === item.id
                                ? "bg-yellow-500 text-black shadow-lg scale-110"
                                : darkMode
                                  ? "bg-gray-900 text-gray-400 hover:bg-gray-800 hover:text-gray-200"
                                  : "bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-900"
                        }`}
                    >
                        <item.icon size={20} />
                    </button>
                ))}
            </nav>

            <button
                onClick={() => setDarkMode(!darkMode)}
                className={`w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-300 mb-2 hover:scale-110 ${
                    darkMode
                        ? "bg-gray-900 text-yellow-400 hover:bg-gray-800"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
            >
                {darkMode ? (
                    <Sun size={20} className="animate-spin-slow" />
                ) : (
                    <Moon size={20} />
                )}
            </button>

            <button
                className={`w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 mb-2 ${
                    darkMode
                        ? "bg-gray-900 text-gray-400 hover:bg-gray-800"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
            >
                <Bell size={20} />
            </button>

            {/* Login/Logout Button */}
            {user ? (
                <button
                    onClick={onLogout}
                    title={`Logged in as ${user.name}`}
                    className={`w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 ${
                        darkMode
                            ? "bg-yellow-500 text-black hover:bg-yellow-400"
                            : "bg-yellow-500 text-black hover:bg-yellow-400"
                    }`}
                >
                    <UserIcon size={20} />
                </button>
            ) : (
                <button
                    onClick={onLoginClick}
                    className={`w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 ${
                        darkMode
                            ? "bg-gray-900 text-gray-400 hover:bg-gray-800 hover:text-yellow-500"
                            : "bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-yellow-500"
                    }`}
                >
                    <LogIn size={20} />
                </button>
            )}
        </div>
    );
}

function HeroSection({ darkMode, onStartAssessment }) {
    return (
        <section
            id="home"
            className="min-h-screen flex items-center relative overflow-hidden perspective-container"
        >
            {/* Animated geometric background with FIXED animations */}
            <div
                className={`absolute inset-0 transition-opacity duration-300 ${darkMode ? "opacity-15" : "opacity-8"}`}
            >
                <div
                    className="absolute top-20 right-20 w-64 h-64 border-2 border-yellow-500 animate-spin-cube"
                    style={{ transformStyle: "preserve-3d" }}
                ></div>
                <div
                    className="absolute bottom-40 left-40 w-48 h-48 border-2 border-yellow-500 animate-spin-cube-reverse"
                    style={{
                        transformStyle: "preserve-3d",
                        animationDelay: "1s",
                    }}
                ></div>
                <div className="absolute top-1/2 left-1/4 w-32 h-32 border-2 border-yellow-500/50 rounded-full animate-pulse-slow"></div>
            </div>

            <div className="absolute top-10 right-1/4 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl animate-float-slow"></div>
            <div className="absolute bottom-20 left-1/3 w-64 h-64 bg-yellow-500/5 rounded-full blur-3xl animate-float-delayed"></div>

            <div className="max-w-7xl mx-auto px-8 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div className="animate-fade-in-up">
                        <div className="inline-flex items-center gap-2 bg-yellow-500 text-black px-4 py-2 rounded-full text-sm font-bold mb-6 animate-slide-in-left shadow-lg hover:shadow-xl transition-shadow duration-300">
                            <Sparkles size={16} className="animate-spin-slow" />
                            AI-POWERED CAREER GUIDANCE
                        </div>

                        {/* ENHANCED HEADLINE with glitch effect and 3D shadow */}
                        <h1 className="text-5xl md:text-6xl font-black leading-none mb-6 relative">
                            <span
                                className={`block transition-colors duration-300 ${darkMode ? "text-white" : "text-gray-900"}`}
                            >
                                CHART YOUR
                            </span>
                            <span className="block relative overflow-visible">
                                {/* 3D Shadow layers at 145 degrees */}
                                {[...Array(12)].map((_, i) => {
                                    const distance = i + 1;
                                    const angle = 145; // degrees
                                    const radians = (angle * Math.PI) / 180;
                                    const offsetX =
                                        Math.cos(radians) * distance;
                                    const offsetY =
                                        Math.sin(radians) * distance;
                                    const opacity = Math.max(
                                        0.0,
                                        0.0 - i * 0.09,
                                    ); // Reduced opacity

                                    return (
                                        <span
                                            key={i}
                                            className="absolute inset-0 text-yellow-500"
                                            style={{
                                                transform: `translate(${offsetX}px, ${offsetY}px)`,
                                                opacity: opacity,
                                                zIndex: -i,
                                            }}
                                        >
                                            TRAJECTORY
                                        </span>
                                    );
                                })}

                                {/* Main text - INVISIBLE (opacity 0) */}
                                <span className="text-yellow-500 relative z-10 inline-block animate-glitch-text opacity-0">
                                    TRAJECTORY
                                </span>

                                {/* Glitch layers */}
                                <span
                                    className="absolute inset-0 text-yellow-500 opacity-70 animate-glitch-1"
                                    style={{ clipPath: "inset(0 0 0 0)" }}
                                >
                                    TRAJECTORY
                                </span>
                                <span
                                    className="absolute inset-0 text-cyan-500 opacity-70 animate-glitch-2"
                                    style={{ clipPath: "inset(0 0 0 0)" }}
                                >
                                    TRAJECTORY
                                </span>

                                {/* Energy bars */}
                                <div className="absolute -left-4 top-1/2 w-3 h-16 -translate-y-1/2">
                                    <div className="h-full bg-gradient-to-t from-yellow-500 to-transparent animate-energy-bar"></div>
                                </div>
                                <div className="absolute -right-4 top-1/2 w-3 h-16 -translate-y-1/2">
                                    <div
                                        className="h-full bg-gradient-to-b from-yellow-500 to-transparent animate-energy-bar"
                                        style={{ animationDelay: "0.5s" }}
                                    ></div>
                                </div>

                                {/* Scanline effect */}
                                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-yellow-500/20 to-transparent h-1 animate-scan-text"></div>
                            </span>
                        </h1>

                        <p
                            className={`text-xl mb-8 max-w-lg transition-colors duration-300 ${darkMode ? "text-gray-400" : "text-gray-600"}`}
                        >
                            Advanced AI analysis of your skills, personality,
                            and ambitions to map the optimal career path
                            tailored for you.
                        </p>

                        <div
                            className="flex gap-4 animate-fade-in-up"
                            style={{ animationDelay: "0.2s" }}
                        >
                            <button
                                onClick={onStartAssessment}
                                className="bg-yellow-500 text-black px-8 py-4 rounded-lg font-bold hover:bg-yellow-400 transition-all duration-300 flex items-center gap-2 hover:scale-105 hover:shadow-xl"
                            >
                                START ASSESSMENT
                                <ArrowRight size={20} />
                            </button>
                            <button
                                className={`border-2 px-8 py-4 rounded-lg font-bold transition-all duration-300 hover:scale-105 ${
                                    darkMode
                                        ? "border-gray-700 hover:border-yellow-500 text-white"
                                        : "border-gray-300 hover:border-yellow-500 text-gray-900"
                                }`}
                            >
                                VIEW DEMO
                            </button>
                        </div>

                        <div className="grid grid-cols-4 gap-4 mt-12">
                            {STATS_DATA.map((stat, i) => (
                                <div
                                    key={i}
                                    className="animate-fade-in-up"
                                    style={{
                                        animationDelay: `${0.3 + i * 0.1}s`,
                                    }}
                                >
                                    <div className="text-2xl font-bold text-yellow-500">
                                        {stat.value}
                                    </div>
                                    <div
                                        className={`text-xs uppercase transition-colors duration-300 ${darkMode ? "text-gray-500" : "text-gray-400"}`}
                                    >
                                        {stat.label}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="relative animate-fade-in-right">
                        <div
                            className={`border-2 rounded-2xl p-8 relative overflow-hidden transition-all duration-300 glass-effect hover:scale-105 ${
                                darkMode
                                    ? "bg-gradient-to-br from-gray-900/80 to-black/80 border-gray-800 shadow-2xl"
                                    : "bg-white/80 border-gray-200 shadow-2xl"
                            }`}
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/20 rounded-full blur-3xl animate-pulse-slow"></div>
                            <div className="relative z-10">
                                <div className="flex items-center justify-between mb-6">
                                    <span
                                        className={`text-xs uppercase tracking-widest ${darkMode ? "text-gray-500" : "text-gray-400"}`}
                                    >
                                        MATCH ANALYSIS
                                    </span>
                                    <span className="text-2xl font-bold text-yellow-500 animate-pulse-slow">
                                        94%
                                    </span>
                                </div>
                                <div className="space-y-4">
                                    {[
                                        "Analytical Thinking",
                                        "Technical Skills",
                                        "Problem Solving",
                                    ].map((skill, i) => (
                                        <div
                                            key={i}
                                            className="animate-slide-in-left"
                                            style={{
                                                animationDelay: `${i * 0.1}s`,
                                            }}
                                        >
                                            <div
                                                className={`flex justify-between text-sm mb-2 ${darkMode ? "text-white" : "text-gray-900"}`}
                                            >
                                                <span>{skill}</span>
                                                <span className="text-yellow-500">
                                                    {90 - i * 5}%
                                                </span>
                                            </div>
                                            <div
                                                className={`h-2 rounded-full overflow-hidden ${darkMode ? "bg-gray-800" : "bg-gray-200"}`}
                                            >
                                                <div
                                                    className="h-full bg-gradient-to-r from-yellow-500 to-yellow-300 animate-progress"
                                                    style={{
                                                        width: `${90 - i * 5}%`,
                                                        animationDelay: `${i * 0.2}s`,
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

function CareerOperators({ darkMode }) {
    return (
        <section id="operators" className="min-h-screen py-20 relative">
            <div className="absolute left-0 top-20 w-2 h-64 bg-yellow-500 animate-height-grow"></div>

            <div className="max-w-7xl mx-auto px-8">
                <div className="mb-12 animate-fade-in-up">
                    <div className="inline-block bg-yellow-500 text-black px-3 py-1 text-xs font-bold mb-4 animate-slide-in-left shadow-lg">
                        OPERATORS
                    </div>
                    <h2
                        className={`text-5xl font-black mb-4 transition-colors duration-300 ${darkMode ? "text-white" : "text-gray-900"}`}
                    >
                        CAREER <span className="text-yellow-500">DATABASE</span>
                    </h2>
                    <p
                        className={`max-w-2xl transition-colors duration-300 ${darkMode ? "text-gray-400" : "text-gray-600"}`}
                    >
                        Elite career paths analyzed by our AI engine. Each
                        operator represents a unique trajectory with specialized
                        skills and growth potential.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {CAREER_OPERATORS.map((career, idx) => (
                        <div
                            key={career.id}
                            className={`border-2 rounded-xl overflow-hidden transition-all duration-500 hover:scale-105 hover:-translate-y-2 animate-fade-in-up ${
                                darkMode
                                    ? "bg-gradient-to-br from-gray-900 to-black border-gray-800 hover:border-yellow-500 shadow-xl hover:shadow-2xl"
                                    : "bg-white border-gray-200 hover:border-yellow-500 shadow-lg hover:shadow-2xl"
                            }`}
                            style={{ animationDelay: `${idx * 0.1}s` }}
                        >
                            <div
                                className={`p-6 border-b transition-colors duration-300 ${darkMode ? "border-gray-800" : "border-gray-200"}`}
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <div
                                            className={`text-xs mb-1 transition-colors duration-300 ${darkMode ? "text-gray-500" : "text-gray-400"}`}
                                        >
                                            ID: {career.id.toUpperCase()}
                                        </div>
                                        <h3
                                            className={`text-xl font-bold transition-colors duration-300 ${darkMode ? "text-white" : "text-gray-900"}`}
                                        >
                                            {career.name}
                                        </h3>
                                    </div>
                                    <div className="flex gap-1">
                                        {[...Array(career.rarity)].map(
                                            (_, i) => (
                                                <div
                                                    key={i}
                                                    className="w-1.5 h-1.5 bg-yellow-500 rounded-full animate-ping-slow"
                                                    style={{
                                                        animationDelay: `${i * 0.1}s`,
                                                    }}
                                                ></div>
                                            ),
                                        )}
                                    </div>
                                </div>

                                <p
                                    className={`text-xs mb-3 ${darkMode ? "text-gray-400" : "text-gray-600"}`}
                                >
                                    {career.description}
                                </p>

                                <div className="flex gap-2">
                                    <span
                                        className={`text-yellow-500 text-xs px-2 py-1 rounded transition-colors duration-300 ${darkMode ? "bg-gray-800" : "bg-yellow-50"}`}
                                    >
                                        {career.faction}
                                    </span>
                                    <span
                                        className={`text-xs px-2 py-1 rounded transition-colors duration-300 ${
                                            darkMode
                                                ? "bg-gray-800 text-gray-300"
                                                : "bg-gray-100 text-gray-700"
                                        }`}
                                    >
                                        {career.role}
                                    </span>
                                </div>
                            </div>

                            <div className="p-6">
                                <div className="grid grid-cols-2 gap-4 mb-4">
                                    <div>
                                        <div
                                            className={`text-xs mb-1 transition-colors duration-300 ${darkMode ? "text-gray-500" : "text-gray-400"}`}
                                        >
                                            MATCH
                                        </div>
                                        <div className="text-2xl font-bold text-yellow-500">
                                            {career.match}%
                                        </div>
                                    </div>
                                    <div>
                                        <div
                                            className={`text-xs mb-1 transition-colors duration-300 ${darkMode ? "text-gray-500" : "text-gray-400"}`}
                                        >
                                            GROWTH
                                        </div>
                                        <div className="text-2xl font-bold text-green-500">
                                            {career.growth}
                                        </div>
                                    </div>
                                    <div>
                                        <div
                                            className={`text-xs mb-1 transition-colors duration-300 ${darkMode ? "text-gray-500" : "text-gray-400"}`}
                                        >
                                            SALARY
                                        </div>
                                        <div
                                            className={`text-sm font-bold transition-colors duration-300 ${darkMode ? "text-white" : "text-gray-900"}`}
                                        >
                                            {career.salary}
                                        </div>
                                    </div>
                                    <div>
                                        <div
                                            className={`text-xs mb-1 transition-colors duration-300 ${darkMode ? "text-gray-500" : "text-gray-400"}`}
                                        >
                                            DEMAND
                                        </div>
                                        <div
                                            className={`text-sm font-bold transition-colors duration-300 ${darkMode ? "text-white" : "text-gray-900"}`}
                                        >
                                            {career.demand}
                                        </div>
                                    </div>
                                </div>

                                <div className="mb-4">
                                    <div
                                        className={`text-xs mb-2 transition-colors duration-300 ${darkMode ? "text-gray-500" : "text-gray-400"}`}
                                    >
                                        REQUIRED SKILLS
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {career.skills.map((skill, i) => (
                                            <span
                                                key={i}
                                                className={`text-xs px-2 py-1 rounded transition-all duration-300 hover:scale-110 ${
                                                    darkMode
                                                        ? "bg-gray-800 text-gray-300"
                                                        : "bg-gray-100 text-gray-700"
                                                }`}
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <button className="w-full bg-yellow-500 text-black py-2 rounded-lg font-bold hover:bg-yellow-400 transition-all duration-300 hover:scale-105 hover:shadow-lg">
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

function AssessmentSection({ darkMode }) {
    const steps = [
        {
            icon: Brain,
            title: "Personality Analysis",
            desc: "Discover your core traits and working style",
        },
        {
            icon: Lightbulb,
            title: "Skills Assessment",
            desc: "Map your technical and soft skills",
        },
        {
            icon: Target,
            title: "Interest Profiling",
            desc: "Identify your passions and motivations",
        },
        {
            icon: Rocket,
            title: "Career Matching",
            desc: "AI-powered career recommendations",
        },
    ];

    return (
        <section id="assessment" className="min-h-screen py-20 relative">
            <div className="max-w-7xl mx-auto px-8">
                <div className="text-center mb-16">
                    <div className="inline-block bg-yellow-500 text-black px-3 py-1 text-xs font-bold mb-4">
                        ASSESSMENT
                    </div>
                    <h2
                        className={`text-5xl font-black mb-4 ${darkMode ? "text-white" : "text-gray-900"}`}
                    >
                        DISCOVER YOUR{" "}
                        <span className="text-yellow-500">PERFECT PATH</span>
                    </h2>
                    <p
                        className={`max-w-2xl mx-auto ${darkMode ? "text-gray-400" : "text-gray-600"}`}
                    >
                        Our comprehensive AI-powered assessment analyzes 40+
                        dimensions to match you with the ideal career trajectory
                    </p>
                </div>

                <div className="grid md:grid-cols-4 gap-6 mb-12">
                    {steps.map((step, idx) => (
                        <div
                            key={idx}
                            className={`p-6 rounded-xl border-2 transition-all duration-300 hover:scale-105 ${
                                darkMode
                                    ? "bg-gray-900 border-gray-800 hover:border-yellow-500"
                                    : "bg-white border-gray-200 hover:border-yellow-500 shadow-lg"
                            }`}
                        >
                            <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center mb-4">
                                <step.icon size={24} className="text-black" />
                            </div>
                            <h3
                                className={`text-lg font-bold mb-2 ${darkMode ? "text-white" : "text-gray-900"}`}
                            >
                                {step.title}
                            </h3>
                            <p
                                className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}
                            >
                                {step.desc}
                            </p>
                        </div>
                    ))}
                </div>

                <div
                    className={`max-w-4xl mx-auto p-8 rounded-2xl border-2 ${
                        darkMode
                            ? "bg-gradient-to-br from-gray-900 to-black border-gray-800"
                            : "bg-white border-gray-200 shadow-2xl"
                    }`}
                >
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3
                                className={`text-2xl font-bold ${darkMode ? "text-white" : "text-gray-900"}`}
                            >
                                Ready to Start?
                            </h3>
                            <p
                                className={`${darkMode ? "text-gray-400" : "text-gray-600"}`}
                            >
                                Takes 8-10 minutes • Save progress anytime
                            </p>
                        </div>
                        <div className="flex gap-4">
                            <CheckCircle className="text-green-500" size={24} />
                            <span
                                className={`font-bold ${darkMode ? "text-white" : "text-gray-900"}`}
                            >
                                Free Forever
                            </span>
                        </div>
                    </div>

                    <button className="w-full bg-yellow-500 text-black py-4 rounded-lg font-bold text-lg hover:bg-yellow-400 transition-all duration-300 hover:scale-105 hover:shadow-xl flex items-center justify-center gap-2">
                        BEGIN ASSESSMENT
                        <ArrowRight size={24} />
                    </button>
                </div>
            </div>
        </section>
    );
}

function DashboardSection({ darkMode }) {
    const features = [
        {
            icon: BarChart3,
            title: "Real-time Analytics",
            desc: "Track your skill progression and career readiness",
        },
        {
            icon: LineChart,
            title: "Market Trends",
            desc: "Stay updated with industry demand and salary insights",
        },
        {
            icon: Award,
            title: "Achievement System",
            desc: "Earn badges and certificates as you complete milestones",
        },
        {
            icon: Zap,
            title: "Smart Recommendations",
            desc: "Get personalized suggestions based on your progress",
        },
    ];

    return (
        <section id="dashboard" className="min-h-screen py-20 relative">
            <div className="max-w-7xl mx-auto px-8">
                <div className="text-center mb-16">
                    <div className="inline-block bg-yellow-500 text-black px-3 py-1 text-xs font-bold mb-4">
                        ANALYTICS
                    </div>
                    <h2
                        className={`text-5xl font-black mb-4 ${darkMode ? "text-white" : "text-gray-900"}`}
                    >
                        YOUR CAREER{" "}
                        <span className="text-yellow-500">COMMAND CENTER</span>
                    </h2>
                    <p
                        className={`max-w-2xl mx-auto ${darkMode ? "text-gray-400" : "text-gray-600"}`}
                    >
                        Visualize your journey with interactive dashboards and
                        data-driven insights
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div
                        className={`p-8 rounded-2xl border-2 ${
                            darkMode
                                ? "bg-gray-900 border-gray-800"
                                : "bg-white border-gray-200 shadow-xl"
                        }`}
                    >
                        <h3
                            className={`text-2xl font-bold mb-6 ${darkMode ? "text-white" : "text-gray-900"}`}
                        >
                            Skill Radar
                        </h3>
                        <div className="relative h-64 flex items-center justify-center">
                            <div
                                className={`absolute inset-0 border-2 rounded-full ${darkMode ? "border-gray-800" : "border-gray-200"}`}
                            ></div>
                            <div
                                className={`absolute inset-8 border-2 rounded-full ${darkMode ? "border-gray-800" : "border-gray-200"}`}
                            ></div>
                            <div
                                className={`absolute inset-16 border-2 rounded-full ${darkMode ? "border-gray-800" : "border-gray-200"}`}
                            ></div>
                            <div className="absolute w-full h-full flex items-center justify-center">
                                <div className="w-32 h-32 bg-yellow-500/20 rounded-full blur-2xl animate-pulse-slow"></div>
                            </div>
                            <div
                                className={`text-center z-10 ${darkMode ? "text-white" : "text-gray-900"}`}
                            >
                                <div className="text-4xl font-bold text-yellow-500">
                                    87%
                                </div>
                                <div className="text-sm">Overall Match</div>
                            </div>
                        </div>
                    </div>

                    <div
                        className={`p-8 rounded-2xl border-2 ${
                            darkMode
                                ? "bg-gray-900 border-gray-800"
                                : "bg-white border-gray-200 shadow-xl"
                        }`}
                    >
                        <h3
                            className={`text-2xl font-bold mb-6 ${darkMode ? "text-white" : "text-gray-900"}`}
                        >
                            Career Readiness
                        </h3>
                        <div className="space-y-4">
                            {[
                                {
                                    skill: "Technical Skills",
                                    value: 85,
                                    color: "bg-blue-500",
                                },
                                {
                                    skill: "Soft Skills",
                                    value: 72,
                                    color: "bg-green-500",
                                },
                                {
                                    skill: "Domain Knowledge",
                                    value: 68,
                                    color: "bg-purple-500",
                                },
                                {
                                    skill: "Industry Experience",
                                    value: 45,
                                    color: "bg-orange-500",
                                },
                            ].map((item, idx) => (
                                <div key={idx}>
                                    <div className="flex justify-between mb-2">
                                        <span
                                            className={`text-sm ${darkMode ? "text-gray-300" : "text-gray-700"}`}
                                        >
                                            {item.skill}
                                        </span>
                                        <span className="text-sm font-bold text-yellow-500">
                                            {item.value}%
                                        </span>
                                    </div>
                                    <div
                                        className={`h-2 rounded-full ${darkMode ? "bg-gray-800" : "bg-gray-200"}`}
                                    >
                                        <div
                                            className={`h-full ${item.color} rounded-full transition-all duration-1000`}
                                            style={{ width: `${item.value}%` }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="grid md:grid-cols-4 gap-6">
                    {features.map((feature, idx) => (
                        <div
                            key={idx}
                            className={`p-6 rounded-xl border transition-all duration-300 hover:scale-105 ${
                                darkMode
                                    ? "bg-gray-900 border-gray-800 hover:border-yellow-500"
                                    : "bg-white border-gray-200 hover:border-yellow-500 shadow-lg"
                            }`}
                        >
                            <feature.icon
                                size={32}
                                className="text-yellow-500 mb-3"
                            />
                            <h4
                                className={`font-bold mb-2 ${darkMode ? "text-white" : "text-gray-900"}`}
                            >
                                {feature.title}
                            </h4>
                            <p
                                className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}
                            >
                                {feature.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function LearningSection({ darkMode }) {
    const courses = [
        {
            title: "Python for Data Science",
            provider: "Coursera",
            duration: "6 weeks",
            level: "Beginner",
            enrolled: "12.4K",
        },
        {
            title: "UX Design Fundamentals",
            provider: "Udemy",
            duration: "4 weeks",
            level: "Intermediate",
            enrolled: "8.2K",
        },
        {
            title: "Machine Learning A-Z",
            provider: "edX",
            duration: "10 weeks",
            level: "Advanced",
            enrolled: "15.8K",
        },
        {
            title: "Full Stack Development",
            provider: "freeCodeCamp",
            duration: "12 weeks",
            level: "Intermediate",
            enrolled: "20.1K",
        },
    ];

    return (
        <section id="learning" className="min-h-screen py-20 relative">
            <div className="max-w-7xl mx-auto px-8">
                <div className="text-center mb-16">
                    <div className="inline-block bg-yellow-500 text-black px-3 py-1 text-xs font-bold mb-4">
                        LEARNING
                    </div>
                    <h2
                        className={`text-5xl font-black mb-4 ${darkMode ? "text-white" : "text-gray-900"}`}
                    >
                        PERSONALIZED{" "}
                        <span className="text-yellow-500">LEARNING PATHS</span>
                    </h2>
                    <p
                        className={`max-w-2xl mx-auto ${darkMode ? "text-gray-400" : "text-gray-600"}`}
                    >
                        Curated courses and resources tailored to close your
                        skill gaps and accelerate your career growth
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    {courses.map((course, idx) => (
                        <div
                            key={idx}
                            className={`p-6 rounded-xl border-2 transition-all duration-300 hover:scale-105 ${
                                darkMode
                                    ? "bg-gray-900 border-gray-800 hover:border-yellow-500"
                                    : "bg-white border-gray-200 hover:border-yellow-500 shadow-lg"
                            }`}
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <h3
                                        className={`text-xl font-bold mb-2 ${darkMode ? "text-white" : "text-gray-900"}`}
                                    >
                                        {course.title}
                                    </h3>
                                    <p
                                        className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}
                                    >
                                        {course.provider}
                                    </p>
                                </div>
                                <BookOpen
                                    className="text-yellow-500"
                                    size={24}
                                />
                            </div>

                            <div className="flex gap-4 mb-4">
                                <div
                                    className={`px-3 py-1 rounded text-xs ${
                                        darkMode
                                            ? "bg-gray-800 text-gray-300"
                                            : "bg-gray-100 text-gray-700"
                                    }`}
                                >
                                    {course.duration}
                                </div>
                                <div
                                    className={`px-3 py-1 rounded text-xs ${
                                        course.level === "Beginner"
                                            ? "bg-green-500/20 text-green-500"
                                            : course.level === "Intermediate"
                                              ? "bg-blue-500/20 text-blue-500"
                                              : "bg-purple-500/20 text-purple-500"
                                    }`}
                                >
                                    {course.level}
                                </div>
                            </div>

                            <div className="flex items-center justify-between">
                                <span
                                    className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}
                                >
                                    {course.enrolled} enrolled
                                </span>
                                <button className="bg-yellow-500 text-black px-4 py-2 rounded-lg text-sm font-bold hover:bg-yellow-400 transition">
                                    Start Learning
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <div
                    className={`max-w-4xl mx-auto p-8 rounded-2xl border-2 text-center ${
                        darkMode
                            ? "bg-gradient-to-br from-gray-900 to-black border-gray-800"
                            : "bg-white border-gray-200 shadow-2xl"
                    }`}
                >
                    <GraduationCap
                        size={48}
                        className="text-yellow-500 mx-auto mb-4"
                    />
                    <h3
                        className={`text-2xl font-bold mb-2 ${darkMode ? "text-white" : "text-gray-900"}`}
                    >
                        Track Your Progress
                    </h3>
                    <p
                        className={`mb-6 ${darkMode ? "text-gray-400" : "text-gray-600"}`}
                    >
                        Earn certificates, build your portfolio, and showcase
                        your achievements
                    </p>
                    <button className="bg-yellow-500 text-black px-8 py-3 rounded-lg font-bold hover:bg-yellow-400 transition-all hover:scale-105">
                        View My Learning Dashboard
                    </button>
                </div>
            </div>
        </section>
    );
}

function IntelSection({ darkMode }) {
    const insights = [
        {
            title: "AI/ML Jobs Surge 40%",
            category: "Trending",
            date: "2 days ago",
            content:
                "Artificial Intelligence and Machine Learning positions see unprecedented growth across tech sector",
        },
        {
            title: "Remote Work Here to Stay",
            category: "Industry",
            date: "5 days ago",
            content:
                "85% of companies plan to maintain hybrid or remote work policies through 2025",
        },
        {
            title: "Top Skills for 2025",
            category: "Skills",
            date: "1 week ago",
            content:
                "Cloud computing, cybersecurity, and data analytics top the most in-demand skills list",
        },
    ];

    const marketData = [
        { sector: "Technology", growth: "+32%", jobs: "45.2K", trend: "↑" },
        { sector: "Healthcare", growth: "+18%", jobs: "32.8K", trend: "↑" },
        { sector: "Finance", growth: "+12%", jobs: "28.4K", trend: "→" },
        { sector: "Education", growth: "+8%", jobs: "22.1K", trend: "↑" },
    ];

    return (
        <section id="intel" className="min-h-screen py-20 relative">
            <div className="max-w-7xl mx-auto px-8">
                <div className="text-center mb-16">
                    <div className="inline-block bg-yellow-500 text-black px-3 py-1 text-xs font-bold mb-4">
                        MARKET INTELLIGENCE
                    </div>
                    <h2
                        className={`text-5xl font-black mb-4 ${darkMode ? "text-white" : "text-gray-900"}`}
                    >
                        STAY AHEAD WITH{" "}
                        <span className="text-yellow-500">
                            REAL-TIME INSIGHTS
                        </span>
                    </h2>
                    <p
                        className={`max-w-2xl mx-auto ${darkMode ? "text-gray-400" : "text-gray-600"}`}
                    >
                        Track industry trends, salary benchmarks, and job market
                        dynamics to make informed decisions
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 mb-12">
                    {insights.map((insight, idx) => (
                        <div
                            key={idx}
                            className={`p-6 rounded-xl border-2 transition-all duration-300 hover:scale-105 ${
                                darkMode
                                    ? "bg-gray-900 border-gray-800 hover:border-yellow-500"
                                    : "bg-white border-gray-200 hover:border-yellow-500 shadow-lg"
                            }`}
                        >
                            <div className="flex items-center gap-2 mb-3">
                                <span className="bg-yellow-500 text-black text-xs px-2 py-1 rounded font-bold">
                                    {insight.category}
                                </span>
                                <span
                                    className={`text-xs ${darkMode ? "text-gray-500" : "text-gray-400"}`}
                                >
                                    {insight.date}
                                </span>
                            </div>
                            <h3
                                className={`text-lg font-bold mb-2 ${darkMode ? "text-white" : "text-gray-900"}`}
                            >
                                {insight.title}
                            </h3>
                            <p
                                className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}
                            >
                                {insight.content}
                            </p>
                        </div>
                    ))}
                </div>

                <div
                    className={`p-8 rounded-2xl border-2 ${
                        darkMode
                            ? "bg-gray-900 border-gray-800"
                            : "bg-white border-gray-200 shadow-xl"
                    }`}
                >
                    <h3
                        className={`text-2xl font-bold mb-6 ${darkMode ? "text-white" : "text-gray-900"}`}
                    >
                        Job Market Overview
                    </h3>
                    <div className="grid md:grid-cols-4 gap-6">
                        {marketData.map((sector, idx) => (
                            <div
                                key={idx}
                                className={`p-4 rounded-lg border ${
                                    darkMode
                                        ? "bg-gray-800 border-gray-700"
                                        : "bg-gray-50 border-gray-200"
                                }`}
                            >
                                <div className="flex items-center justify-between mb-2">
                                    <h4
                                        className={`font-bold ${darkMode ? "text-white" : "text-gray-900"}`}
                                    >
                                        {sector.sector}
                                    </h4>
                                    <span className="text-2xl">
                                        {sector.trend}
                                    </span>
                                </div>
                                <div className="space-y-1">
                                    <div className="flex justify-between">
                                        <span
                                            className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-600"}`}
                                        >
                                            Growth
                                        </span>
                                        <span className="text-sm font-bold text-green-500">
                                            {sector.growth}
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span
                                            className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-600"}`}
                                        >
                                            Open Jobs
                                        </span>
                                        <span
                                            className={`text-sm font-bold ${darkMode ? "text-white" : "text-gray-900"}`}
                                        >
                                            {sector.jobs}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default function TrajectApp() {
    const [activeSection, setActiveSection] = useState("home");
    const [darkMode, setDarkMode] = useState(false);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [showAuthModal, setShowAuthModal] = useState(false);
    const [showAssessmentModal, setShowAssessmentModal] = useState(false);
    const [dashboardData, setDashboardData] = useState(null);
    const sectionRefs = useRef({});

    const { user, logout, isAuthenticated } = useAuth();
    const { loading: dashboardLoading, execute: fetchDashboard } = useApi(
        dashboardService.getDashboard,
    );

    // AR/VR-style parallax mouse tracking
    useEffect(() => {
        const handleMouseMove = (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 30;
            const y = (e.clientY / window.innerHeight - 0.5) * 30;
            setMousePosition({ x, y });
        };
        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    // Fetch dashboard data when user logs in
    useEffect(() => {
        if (isAuthenticated) {
            fetchDashboard()
                .then((response) => {
                    setDashboardData(response.data);
                })
                .catch((err) => {
                    console.error("Failed to fetch dashboard:", err);
                });
        }
    }, [isAuthenticated]);

    // Scroll-based navigation detection
    useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY + window.innerHeight / 3;

            for (const section of SECTIONS) {
                const element = document.getElementById(section.id);
                if (element) {
                    const { offsetTop, offsetHeight } = element;
                    if (
                        scrollPosition >= offsetTop &&
                        scrollPosition < offsetTop + offsetHeight
                    ) {
                        setActiveSection(section.id);
                        break;
                    }
                }
            }
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll(); // Check initial position
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Smooth scroll to section
    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    };

    const handleStartAssessment = () => {
        if (!isAuthenticated) {
            setShowAuthModal(true);
        } else {
            setShowAssessmentModal(true);
        }
    };

    const handleAssessmentComplete = (results) => {
        console.log("Assessment completed:", results);
        // Refresh dashboard data
        fetchDashboard()
            .then((response) => {
                setDashboardData(response.data);
            })
            .catch((err) => {
                console.error("Failed to refresh dashboard:", err);
            });
        // Scroll to dashboard section
        scrollToSection("dashboard");
    };

    const handleLogout = async () => {
        try {
            await logout();
            setDashboardData(null);
        } catch (error) {
            console.error("Logout failed:", error);
        }
    };

    return (
        <div
            className={`min-h-screen transition-colors duration-500 relative ${
                darkMode ? "bg-black text-white" : "bg-gray-50 text-gray-900"
            }`}
        >
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
                * { box-sizing: border-box; margin: 0; padding: 0; }
                body { font-family: 'Inter', sans-serif; overflow-x: hidden; scroll-behavior: smooth; }
                
                @keyframes float {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-20px); }
                }
                @keyframes float-delayed {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-15px); }
                }
                @keyframes float-slow {
                    0%, 100% { transform: translate(0, 0); }
                    50% { transform: translate(20px, -20px); }
                }
                @keyframes spin-cube {
                    0% { transform: rotateX(0deg) rotateY(0deg) rotateZ(45deg); }
                    100% { transform: rotateX(360deg) rotateY(360deg) rotateZ(405deg); }
                }
                @keyframes spin-cube-reverse {
                    0% { transform: rotateX(0deg) rotateY(0deg) rotateZ(12deg); }
                    100% { transform: rotateX(-360deg) rotateY(-360deg) rotateZ(-348deg); }
                }
                @keyframes fade-in-up {
                    from { opacity: 0; transform: translateY(30px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes fade-in-right {
                    from { opacity: 0; transform: translateX(30px); }
                    to { opacity: 1; transform: translateX(0); }
                }
                @keyframes slide-in-left {
                    from { opacity: 0; transform: translateX(-20px); }
                    to { opacity: 1; transform: translateX(0); }
                }
                @keyframes pulse-slow {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0.5; }
                }
                @keyframes ping-slow {
                    0%, 100% { opacity: 1; transform: scale(1); }
                    50% { opacity: 0.8; transform: scale(1.1); }
                }
                @keyframes spin-slow {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                @keyframes progress {
                    from { width: 0; }
                }
                @keyframes height-grow {
                    from { height: 0; }
                }
                @keyframes gradient-text {
                    0%, 100% { filter: hue-rotate(0deg); }
                    50% { filter: hue-rotate(45deg); }
                }
                @keyframes draw-line {
                    from { stroke-dashoffset: 400; }
                    to { stroke-dashoffset: 0; }
                }
                @keyframes glitch-text {
                    0%, 90%, 100% { transform: translate(0); }
                    92% { transform: translate(-2px, 2px); }
                    94% { transform: translate(2px, -2px); }
                    96% { transform: translate(-2px, -2px); }
                    98% { transform: translate(2px, 2px); }
                }
                @keyframes glitch-1 {
                    0%, 90%, 100% { transform: translate(0); clip-path: inset(0 0 0 0); }
                    92% { transform: translate(-3px, 0); clip-path: inset(40% 0 30% 0); }
                    94% { transform: translate(3px, 0); clip-path: inset(10% 0 60% 0); }
                }
                @keyframes glitch-2 {
                    0%, 90%, 100% { transform: translate(0); clip-path: inset(0 0 0 0); }
                    93% { transform: translate(3px, 0); clip-path: inset(20% 0 50% 0); }
                    95% { transform: translate(-3px, 0); clip-path: inset(60% 0 10% 0); }
                }
                @keyframes orbit {
                    0% { opacity: 0; transform: rotate(0deg) translateX(0px) scale(0); }
                    50% { opacity: 1; transform: rotate(180deg) translateX(120px) scale(1); }
                    100% { opacity: 0; transform: rotate(360deg) translateX(0px) scale(0); }
                }
                @keyframes energy-bar {
                    0%, 100% { transform: scaleY(0.3); opacity: 0.5; }
                    50% { transform: scaleY(1); opacity: 1; }
                }
                @keyframes scan-text {
                    0% { top: 0%; }
                    100% { top: 100%; }
                }
                
                .animate-spin-cube { animation: spin-cube 20s linear infinite; }
                .animate-spin-cube-reverse { animation: spin-cube-reverse 15s linear infinite; }
                .animate-float { animation: float 6s ease-in-out infinite; }
                .animate-float-delayed { animation: float-delayed 8s ease-in-out infinite; }
                .animate-float-slow { animation: float-slow 10s ease-in-out infinite; }
                .animate-fade-in-up { animation: fade-in-up 0.8s ease-out forwards; opacity: 0; }
                .animate-fade-in-right { animation: fade-in-right 0.8s ease-out forwards; opacity: 0; }
                .animate-slide-in-left { animation: slide-in-left 0.6s ease-out forwards; opacity: 0; }
                .animate-pulse-slow { animation: pulse-slow 3s ease-in-out infinite; }
                .animate-ping-slow { animation: ping-slow 2s ease-in-out infinite; }
                .animate-spin-slow { animation: spin-slow 3s linear infinite; }
                .animate-progress { animation: progress 1s ease-out forwards; }
                .animate-height-grow { animation: height-grow 1s ease-out forwards; }
                .animate-gradient-text { animation: gradient-text 3s ease-in-out infinite; }
                .animate-draw-line { 
                    stroke-dasharray: 400;
                    animation: draw-line 2s ease-out forwards;
                }
                .animate-glitch-text { animation: glitch-text 4s ease-in-out infinite; }
                .animate-glitch-1 { animation: glitch-1 4s ease-in-out infinite; }
                .animate-glitch-2 { animation: glitch-2 4s ease-in-out infinite; }
                .animate-orbit { animation: orbit 3s ease-in-out infinite; }
                .animate-energy-bar { animation: energy-bar 2s ease-in-out infinite; }
                .animate-scan-text { animation: scan-text 2s linear infinite; }
                
                .perspective-container {
                    perspective: 1000px;
                    transform-style: preserve-3d;
                }
                
                .glass-effect {
                    backdrop-filter: blur(10px);
                    -webkit-backdrop-filter: blur(10px);
                }
            `}</style>

            {/* AR/VR Immersive 3D Background Layers */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
                <div
                    className="absolute inset-0"
                    style={{
                        transform: `translate(${mousePosition.x * 0.3}px, ${mousePosition.y * 0.3}px)`,
                        transition: "transform 0.3s ease-out",
                    }}
                >
                    {[...Array(20)].map((_, i) => (
                        <div
                            key={i}
                            className={`absolute w-1 h-1 rounded-full ${darkMode ? "bg-yellow-500/20" : "bg-yellow-500/10"}`}
                            style={{
                                left: `${Math.random() * 100}%`,
                                top: `${Math.random() * 100}%`,
                                animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
                                animationDelay: `${Math.random() * 2}s`,
                            }}
                        />
                    ))}
                </div>

                <div
                    className="absolute inset-0"
                    style={{
                        transform: `translate(${mousePosition.x * 0.6}px, ${mousePosition.y * 0.6}px)`,
                        transition: "transform 0.2s ease-out",
                        transformStyle: "preserve-3d",
                    }}
                >
                    <div
                        className={`absolute top-1/4 left-1/4 w-32 h-32 border ${darkMode ? "border-yellow-500/20" : "border-yellow-500/15"} rotate-45 animate-spin-slow`}
                    ></div>
                    <div
                        className={`absolute bottom-1/3 right-1/4 w-24 h-24 border ${darkMode ? "border-yellow-500/20" : "border-yellow-500/15"} rounded-full animate-pulse-slow`}
                    ></div>
                </div>

                <div
                    className="absolute inset-0"
                    style={{
                        transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`,
                        transition: "transform 0.1s ease-out",
                    }}
                >
                    <div className="absolute top-20 right-1/4 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl animate-float-slow"></div>
                    <div className="absolute bottom-20 left-1/3 w-64 h-64 bg-yellow-500/10 rounded-full blur-3xl animate-float-delayed"></div>
                </div>
            </div>

            <Sidebar
                activeSection={activeSection}
                darkMode={darkMode}
                setDarkMode={setDarkMode}
                scrollToSection={scrollToSection}
                user={user}
                onLoginClick={() => setShowAuthModal(true)}
                onLogout={handleLogout}
            />

            <main className="ml-20 relative z-10">
                <HeroSection
                    darkMode={darkMode}
                    onStartAssessment={handleStartAssessment}
                />
                <CareerOperators darkMode={darkMode} />
                <AssessmentSection darkMode={darkMode} />
                <DashboardSection darkMode={darkMode} />
                <LearningSection darkMode={darkMode} />
                <IntelSection darkMode={darkMode} />
            </main>

            {/* Auth Modal */}
            <AuthModal
                isOpen={showAuthModal}
                onClose={() => setShowAuthModal(false)}
                darkMode={darkMode}
            />

            {/* Assessment Modal */}
            <AssessmentModal
                isOpen={showAssessmentModal}
                onClose={() => setShowAssessmentModal(false)}
                darkMode={darkMode}
                onComplete={handleAssessmentComplete}
            />
        </div>
    );
}

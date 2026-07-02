import React, { useState } from "react";
import { X, Mail, Lock, User, Loader } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const AuthModal = ({ isOpen, onClose, darkMode }) => {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const { login, register } = useAuth();

    if (!isOpen) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            if (isLogin) {
                await login(formData.email, formData.password);
            } else {
                await register(
                    formData.name,
                    formData.email,
                    formData.password,
                );
            }
            onClose();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                    "Authentication failed. Please try again.",
            );
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-fade-in">
            <div
                className={`w-full max-w-md rounded-2xl overflow-hidden animate-slide-in-up ${
                    darkMode
                        ? "bg-gradient-to-br from-gray-900 to-black border-2 border-gray-800"
                        : "bg-white border-2 border-gray-200"
                }`}
            >
                {/* Header */}
                <div className="relative p-6 border-b border-gray-800">
                    <div className="flex items-center justify-between">
                        <h2
                            className={`text-2xl font-black ${darkMode ? "text-white" : "text-gray-900"}`}
                        >
                            {isLogin ? "LOGIN" : "REGISTER"}
                        </h2>
                        <button
                            onClick={onClose}
                            className={`p-2 rounded-lg transition-all duration-300 ${
                                darkMode
                                    ? "hover:bg-gray-800 text-gray-400"
                                    : "hover:bg-gray-100 text-gray-600"
                            }`}
                        >
                            <X size={20} />
                        </button>
                    </div>
                    <div className="absolute bottom-0 left-6 right-6 h-0.5 bg-yellow-500"></div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    {error && (
                        <div className="p-3 bg-red-500/10 border border-red-500 rounded-lg text-red-500 text-sm animate-shake">
                            {error}
                        </div>
                    )}

                    {!isLogin && (
                        <div>
                            <label
                                className={`block text-sm font-bold mb-2 ${
                                    darkMode ? "text-gray-300" : "text-gray-700"
                                }`}
                            >
                                FULL NAME
                            </label>
                            <div className="relative">
                                <User
                                    size={18}
                                    className={`absolute left-3 top-1/2 -translate-y-1/2 ${
                                        darkMode
                                            ? "text-gray-500"
                                            : "text-gray-400"
                                    }`}
                                />
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required={!isLogin}
                                    placeholder="Enter your name"
                                    className={`w-full pl-10 pr-4 py-3 rounded-lg border-2 transition-all duration-300 focus:outline-none focus:border-yellow-500 ${
                                        darkMode
                                            ? "bg-gray-800 border-gray-700 text-white placeholder-gray-500"
                                            : "bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-400"
                                    }`}
                                />
                            </div>
                        </div>
                    )}

                    <div>
                        <label
                            className={`block text-sm font-bold mb-2 ${
                                darkMode ? "text-gray-300" : "text-gray-700"
                            }`}
                        >
                            EMAIL
                        </label>
                        <div className="relative">
                            <Mail
                                size={18}
                                className={`absolute left-3 top-1/2 -translate-y-1/2 ${
                                    darkMode ? "text-gray-500" : "text-gray-400"
                                }`}
                            />
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                placeholder="Enter your email"
                                className={`w-full pl-10 pr-4 py-3 rounded-lg border-2 transition-all duration-300 focus:outline-none focus:border-yellow-500 ${
                                    darkMode
                                        ? "bg-gray-800 border-gray-700 text-white placeholder-gray-500"
                                        : "bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-400"
                                }`}
                            />
                        </div>
                    </div>

                    <div>
                        <label
                            className={`block text-sm font-bold mb-2 ${
                                darkMode ? "text-gray-300" : "text-gray-700"
                            }`}
                        >
                            PASSWORD
                        </label>
                        <div className="relative">
                            <Lock
                                size={18}
                                className={`absolute left-3 top-1/2 -translate-y-1/2 ${
                                    darkMode ? "text-gray-500" : "text-gray-400"
                                }`}
                            />
                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                placeholder="Enter your password"
                                className={`w-full pl-10 pr-4 py-3 rounded-lg border-2 transition-all duration-300 focus:outline-none focus:border-yellow-500 ${
                                    darkMode
                                        ? "bg-gray-800 border-gray-700 text-white placeholder-gray-500"
                                        : "bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-400"
                                }`}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-yellow-500 text-black py-3 rounded-lg font-bold hover:bg-yellow-400 transition-all duration-300 flex items-center justify-center gap-2 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                    >
                        {loading ? (
                            <>
                                <Loader size={20} className="animate-spin" />
                                PROCESSING...
                            </>
                        ) : (
                            <>{isLogin ? "LOGIN" : "CREATE ACCOUNT"}</>
                        )}
                    </button>

                    <div className="text-center">
                        <button
                            type="button"
                            onClick={() => {
                                setIsLogin(!isLogin);
                                setError("");
                            }}
                            className={`text-sm hover:text-yellow-500 transition-colors duration-300 ${
                                darkMode ? "text-gray-400" : "text-gray-600"
                            }`}
                        >
                            {isLogin
                                ? "Don't have an account? Register"
                                : "Already have an account? Login"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AuthModal;

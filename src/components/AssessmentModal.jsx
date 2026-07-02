import React, { useState } from "react";
import { X, Loader, CheckCircle } from "lucide-react";
import useApi from "../hooks/useApi";
import assessmentService from "../services/assessmentService";
import careerService from "../services/careerService";

const QUESTIONS = [
    {
        id: 1,
        question: "What is your current education level?",
        type: "select",
        options: ["High School", "Undergraduate", "Graduate", "Postgraduate"],
    },
    {
        id: 2,
        question: "How many hours do you study per week?",
        type: "number",
        key: "studyHours",
    },
    {
        id: 3,
        question: "How many projects have you completed?",
        type: "number",
        key: "projects",
    },
    {
        id: 4,
        question: "How many internships have you done?",
        type: "number",
        key: "internships",
    },
    {
        id: 5,
        question: "What is your DSA problem-solving score (0-100)?",
        type: "number",
        key: "dsaScore",
    },
    {
        id: 6,
        question: "How many certifications do you have?",
        type: "number",
        key: "certifications",
    },
    {
        id: 7,
        question: "What are your top skills? (comma-separated)",
        type: "text",
        placeholder: "e.g., Python, JavaScript, Machine Learning",
    },
    {
        id: 8,
        question: "What are your career interests?",
        type: "text",
        placeholder: "e.g., Software Development, Data Science, Design",
    },
];

const AssessmentModal = ({ isOpen, onClose, darkMode, onComplete }) => {
    const [currentStep, setCurrentStep] = useState(0);
    const [answers, setAnswers] = useState({});
    const [careerInputs, setCareerInputs] = useState({});

    const { loading: assessmentLoading, execute: submitAssessment } = useApi(
        assessmentService.submit,
    );
    const { loading: predictionLoading, execute: predictCareer } = useApi(
        careerService.predict,
    );

    if (!isOpen) return null;

    const currentQuestion = QUESTIONS[currentStep];
    const isLastStep = currentStep === QUESTIONS.length - 1;
    const loading = assessmentLoading || predictionLoading;

    const handleAnswer = (value) => {
        const newAnswers = {
            ...answers,
            [currentQuestion.id]: {
                question: currentQuestion.question,
                answer: value,
            },
        };
        setAnswers(newAnswers);

        // Store career prediction inputs
        if (currentQuestion.key) {
            setCareerInputs({
                ...careerInputs,
                [currentQuestion.key]: Number(value),
            });
        }
    };

    const handleNext = () => {
        if (currentStep < QUESTIONS.length - 1) {
            setCurrentStep(currentStep + 1);
        }
    };

    const handlePrevious = () => {
        if (currentStep > 0) {
            setCurrentStep(currentStep - 1);
        }
    };

    const handleSubmit = async () => {
        try {
            // Submit assessment
            const assessmentResponse = await submitAssessment(
                Object.values(answers),
            );
            const assessmentId = assessmentResponse.data._id;

            // Submit career prediction with assessment ID
            const predictionData = {
                ...careerInputs,
                assessmentId,
            };
            const predictionResponse = await predictCareer(predictionData);

            // Call onComplete with both results
            if (onComplete) {
                onComplete({
                    assessment: assessmentResponse.data,
                    prediction: predictionResponse.data,
                });
            }

            onClose();
        } catch (error) {
            console.error("Assessment submission failed:", error);
            alert(
                error.response?.data?.message ||
                    "Failed to submit assessment. Please try again.",
            );
        }
    };

    const currentAnswer = answers[currentQuestion.id]?.answer || "";

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-fade-in">
            <div
                className={`w-full max-w-2xl rounded-2xl overflow-hidden animate-slide-in-up ${
                    darkMode
                        ? "bg-gradient-to-br from-gray-900 to-black border-2 border-gray-800"
                        : "bg-white border-2 border-gray-200"
                }`}
            >
                {/* Header */}
                <div className="relative p-6 border-b border-gray-800">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2
                                className={`text-2xl font-black ${darkMode ? "text-white" : "text-gray-900"}`}
                            >
                                CAREER ASSESSMENT
                            </h2>
                            <p
                                className={`text-sm mt-1 ${darkMode ? "text-gray-400" : "text-gray-600"}`}
                            >
                                Step {currentStep + 1} of {QUESTIONS.length}
                            </p>
                        </div>
                        <button
                            onClick={onClose}
                            disabled={loading}
                            className={`p-2 rounded-lg transition-all duration-300 ${
                                darkMode
                                    ? "hover:bg-gray-800 text-gray-400"
                                    : "hover:bg-gray-100 text-gray-600"
                            }`}
                        >
                            <X size={20} />
                        </button>
                    </div>

                    {/* Progress bar */}
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-800">
                        <div
                            className="h-full bg-yellow-500 transition-all duration-300"
                            style={{
                                width: `${((currentStep + 1) / QUESTIONS.length) * 100}%`,
                            }}
                        ></div>
                    </div>
                </div>

                {/* Question */}
                <div className="p-8">
                    <div className="mb-6">
                        <h3
                            className={`text-xl font-bold mb-4 ${darkMode ? "text-white" : "text-gray-900"}`}
                        >
                            {currentQuestion.question}
                        </h3>

                        {currentQuestion.type === "select" && (
                            <div className="grid grid-cols-2 gap-3">
                                {currentQuestion.options.map((option, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => handleAnswer(option)}
                                        className={`p-4 rounded-lg border-2 font-bold transition-all duration-300 hover:scale-105 ${
                                            currentAnswer === option
                                                ? "border-yellow-500 bg-yellow-500/10"
                                                : darkMode
                                                  ? "border-gray-700 hover:border-gray-600"
                                                  : "border-gray-300 hover:border-gray-400"
                                        } ${darkMode ? "text-white" : "text-gray-900"}`}
                                    >
                                        {option}
                                    </button>
                                ))}
                            </div>
                        )}

                        {currentQuestion.type === "number" && (
                            <input
                                type="number"
                                value={currentAnswer}
                                onChange={(e) => handleAnswer(e.target.value)}
                                placeholder="Enter a number"
                                min="0"
                                className={`w-full px-4 py-3 rounded-lg border-2 transition-all duration-300 focus:outline-none focus:border-yellow-500 ${
                                    darkMode
                                        ? "bg-gray-800 border-gray-700 text-white placeholder-gray-500"
                                        : "bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-400"
                                }`}
                            />
                        )}

                        {currentQuestion.type === "text" && (
                            <input
                                type="text"
                                value={currentAnswer}
                                onChange={(e) => handleAnswer(e.target.value)}
                                placeholder={currentQuestion.placeholder}
                                className={`w-full px-4 py-3 rounded-lg border-2 transition-all duration-300 focus:outline-none focus:border-yellow-500 ${
                                    darkMode
                                        ? "bg-gray-800 border-gray-700 text-white placeholder-gray-500"
                                        : "bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-400"
                                }`}
                            />
                        )}
                    </div>

                    {/* Navigation buttons */}
                    <div className="flex gap-3">
                        {currentStep > 0 && (
                            <button
                                onClick={handlePrevious}
                                disabled={loading}
                                className={`px-6 py-3 rounded-lg font-bold transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed ${
                                    darkMode
                                        ? "bg-gray-800 text-white hover:bg-gray-700"
                                        : "bg-gray-200 text-gray-900 hover:bg-gray-300"
                                }`}
                            >
                                PREVIOUS
                            </button>
                        )}

                        {!isLastStep ? (
                            <button
                                onClick={handleNext}
                                disabled={!currentAnswer || loading}
                                className="flex-1 bg-yellow-500 text-black py-3 rounded-lg font-bold hover:bg-yellow-400 transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                            >
                                NEXT
                            </button>
                        ) : (
                            <button
                                onClick={handleSubmit}
                                disabled={!currentAnswer || loading}
                                className="flex-1 bg-yellow-500 text-black py-3 rounded-lg font-bold hover:bg-yellow-400 transition-all duration-300 flex items-center justify-center gap-2 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                            >
                                {loading ? (
                                    <>
                                        <Loader
                                            size={20}
                                            className="animate-spin"
                                        />
                                        ANALYZING...
                                    </>
                                ) : (
                                    <>
                                        <CheckCircle size={20} />
                                        SUBMIT ASSESSMENT
                                    </>
                                )}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AssessmentModal;

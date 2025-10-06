import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaPlay, FaPaperPlane, FaCheckCircle } from "react-icons/fa";
import api from "../services/api";

const Interview = ({ sessionId }) => {
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [answers, setAnswers] = useState([]);
  const [evaluations, setEvaluations] = useState([]);
  const [started, setStarted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [currentEvaluation, setCurrentEvaluation] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!sessionId) {
      navigate("/upload");
    }
  }, [sessionId, navigate]);

  const startInterview = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await api.startInterview(sessionId, 5);
      setQuestions(response.questions);
      setStarted(true);
    } catch (err) {
      setError(err.message || "Failed to start interview");
    } finally {
      setLoading(false);
    }
  };

  const submitAnswer = async () => {
    if (!answer.trim()) {
      setError("Please provide an answer");
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const currentQuestion = questions[currentQuestionIndex];
      const response = await api.submitAnswer(
        sessionId,
        currentQuestion.id,
        answer
      );

      setAnswers([...answers, { questionId: currentQuestion.id, answer }]);
      setEvaluations([...evaluations, response.evaluation]);
      setCurrentEvaluation(response.evaluation);
      setShowFeedback(true);
    } catch (err) {
      setError(err.message || "Failed to submit answer");
    } finally {
      setSubmitting(false);
    }
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setAnswer("");
      setShowFeedback(false);
      setCurrentEvaluation(null);
    } else {
      navigate("/results");
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "easy":
        return "bg-green-100 text-green-700";
      case "medium":
        return "bg-yellow-100 text-yellow-700";
      case "hard":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case "technical":
        return "bg-blue-100 text-blue-700";
      case "behavioral":
        return "bg-purple-100 text-purple-700";
      case "scenario":
        return "bg-pink-100 text-pink-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  if (!started) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl w-full card text-center"
        >
          <h1 className="text-4xl font-bold mb-6 text-gray-800">
            Ready for Your Mock Interview?
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            You'll be asked 5 questions tailored to your resume and the job
            description. Take your time and provide detailed answers.
          </p>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded">
              {error}
            </div>
          )}

          <div className="bg-blue-50 p-6 rounded-lg mb-8">
            <h3 className="font-semibold text-lg mb-3 text-gray-800">
              Interview Tips:
            </h3>
            <ul className="text-left space-y-2 text-gray-700">
              <li>✓ Read each question carefully</li>
              <li>✓ Provide specific examples from your experience</li>
              <li>✓ Be concise but thorough</li>
              <li>✓ Take your time - there's no rush</li>
            </ul>
          </div>

          <button
            onClick={startInterview}
            disabled={loading}
            className="btn-primary text-lg px-12 py-4 inline-flex items-center space-x-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                <span>Starting...</span>
              </>
            ) : (
              <>
                <FaPlay />
                <span>Start Interview</span>
              </>
            )}
          </button>
        </motion.div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700">
              Question {currentQuestionIndex + 1} of {questions.length}
            </span>
            <span className="text-sm font-medium text-gray-700">
              {Math.round(progress)}% Complete
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div
              className="bg-primary-600 h-2.5 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        <motion.div
          key={currentQuestionIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* Question Card */}
          <div className="card mb-6">
            <div className="flex flex-wrap gap-2 mb-4">
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(
                  currentQuestion.type
                )}`}
              >
                {currentQuestion.type}
              </span>
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(
                  currentQuestion.difficulty
                )}`}
              >
                {currentQuestion.difficulty}
              </span>
              <span className="px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-700">
                {currentQuestion.focus_area}
              </span>
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              {currentQuestion.question}
            </h2>

            {!showFeedback ? (
              <div>
                <textarea
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  placeholder="Type your answer here..."
                  className="input-field min-h-[200px] resize-none"
                  disabled={submitting}
                />

                {error && (
                  <div className="mt-4 p-3 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm rounded">
                    {error}
                  </div>
                )}

                <div className="mt-6 flex justify-end">
                  <button
                    onClick={submitAnswer}
                    disabled={submitting || !answer.trim()}
                    className="btn-primary inline-flex items-center space-x-2"
                  >
                    {submitting ? (
                      <>
                        <svg
                          className="animate-spin h-5 w-5"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                            fill="none"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          />
                        </svg>
                        <span>Evaluating...</span>
                      </>
                    ) : (
                      <>
                        <FaPaperPlane />
                        <span>Submit Answer</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Your Answer */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-gray-800 mb-2">
                    Your Answer:
                  </h3>
                  <p className="text-gray-700">{answer}</p>
                </div>

                {/* Evaluation */}
                {currentEvaluation && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    {/* Score */}
                    <div className="bg-gradient-to-r from-primary-50 to-cyan-50 p-6 rounded-lg mb-4">
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-semibold text-gray-800">
                          Score:
                        </span>
                        <span className="text-4xl font-bold text-primary-600">
                          {currentEvaluation.score}/10
                        </span>
                      </div>
                    </div>

                    {/* Feedback */}
                    <div className="bg-blue-50 p-4 rounded-lg mb-4">
                      <h3 className="font-semibold text-gray-800 mb-2">
                        Feedback:
                      </h3>
                      <p className="text-gray-700">
                        {currentEvaluation.feedback}
                      </p>
                    </div>

                    {/* Strengths */}
                    <div className="bg-green-50 p-4 rounded-lg mb-4">
                      <h3 className="font-semibold text-gray-800 mb-2 flex items-center">
                        <FaCheckCircle className="text-green-500 mr-2" />
                        Strengths:
                      </h3>
                      <ul className="list-disc list-inside space-y-1">
                        {currentEvaluation.strengths.map((strength, idx) => (
                          <li key={idx} className="text-gray-700">
                            {strength}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Improvements */}
                    <div className="bg-yellow-50 p-4 rounded-lg mb-4">
                      <h3 className="font-semibold text-gray-800 mb-2">
                        Areas to Improve:
                      </h3>
                      <ul className="list-disc list-inside space-y-1">
                        {currentEvaluation.improvements.map(
                          (improvement, idx) => (
                            <li key={idx} className="text-gray-700">
                              {improvement}
                            </li>
                          )
                        )}
                      </ul>
                    </div>

                    {/* Ideal Answer Hints */}
                    <div className="bg-purple-50 p-4 rounded-lg">
                      <h3 className="font-semibold text-gray-800 mb-2">
                        Ideal Answer Hints:
                      </h3>
                      <p className="text-gray-700">
                        {currentEvaluation.ideal_answer_hints}
                      </p>
                    </div>
                  </motion.div>
                )}

                <div className="flex justify-end">
                  <button onClick={nextQuestion} className="btn-primary">
                    {currentQuestionIndex < questions.length - 1
                      ? "Next Question"
                      : "View Results"}
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Interview;

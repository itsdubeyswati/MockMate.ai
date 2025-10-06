import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaTrophy, FaChartBar, FaRedo, FaHome } from "react-icons/fa";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import api from "../services/api";

const Results = ({ sessionId }) => {
  const navigate = useNavigate();
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!sessionId) {
      navigate("/upload");
      return;
    }

    const fetchResults = async () => {
      try {
        setLoading(true);
        const response = await api.getInterviewResults(sessionId);
        setResults(response);
      } catch (err) {
        setError(err.message || "Failed to load results");
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [sessionId, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-primary-600 mx-auto mb-4"></div>
          <p className="text-xl text-gray-600">Loading your results...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-red-50 border-l-4 border-red-500 p-6 rounded">
          <p className="text-red-700 font-semibold">Error: {error}</p>
          <button onClick={() => navigate("/")} className="mt-4 btn-primary">
            Go Home
          </button>
        </div>
      </div>
    );
  }

  const chartData = results.evaluations.map((evalData, index) => ({
    name: `Q${index + 1}`,
    score: evalData.evaluation.score,
  }));

  const averageScore = results.average_score;
  const percentage = (averageScore / 10) * 100;

  const getPerformanceLevel = (score) => {
    if (score >= 8)
      return {
        level: "Excellent",
        color: "text-green-600",
        bgColor: "bg-green-50",
      };
    if (score >= 6)
      return { level: "Good", color: "text-blue-600", bgColor: "bg-blue-50" };
    if (score >= 4)
      return {
        level: "Fair",
        color: "text-yellow-600",
        bgColor: "bg-yellow-50",
      };
    return {
      level: "Needs Improvement",
      color: "text-red-600",
      bgColor: "bg-red-50",
    };
  };

  const performance = getPerformanceLevel(averageScore);

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="text-center mb-12">
            <FaTrophy className="text-6xl text-yellow-500 mx-auto mb-4" />
            <h1 className="text-4xl font-bold mb-4 text-gray-800">
              Interview Complete! 🎉
            </h1>
            <p className="text-xl text-gray-600">Here's how you performed</p>
          </div>

          {/* Overall Performance */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className={`card text-center ${performance.bgColor}`}
            >
              <h3 className="text-lg font-semibold text-gray-700 mb-2">
                Performance Level
              </h3>
              <p className={`text-3xl font-bold ${performance.color}`}>
                {performance.level}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="card text-center bg-primary-50"
            >
              <h3 className="text-lg font-semibold text-gray-700 mb-2">
                Average Score
              </h3>
              <p className="text-3xl font-bold text-primary-600">
                {averageScore.toFixed(1)}/10
              </p>
              <p className="text-sm text-gray-600 mt-1">
                {percentage.toFixed(0)}%
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="card text-center bg-cyan-50"
            >
              <h3 className="text-lg font-semibold text-gray-700 mb-2">
                Questions Answered
              </h3>
              <p className="text-3xl font-bold text-cyan-600">
                {results.answered_questions}/{results.total_questions}
              </p>
            </motion.div>
          </div>

          {/* Score Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="card mb-8"
          >
            <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center">
              <FaChartBar className="mr-3 text-primary-600" />
              Score Breakdown
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis domain={[0, 10]} />
                <Tooltip />
                <Legend />
                <Bar dataKey="score" fill="#0284c7" name="Score (out of 10)" />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Detailed Results */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="space-y-6 mb-8"
          >
            <h2 className="text-2xl font-bold text-gray-800">
              Detailed Feedback
            </h2>

            {results.evaluations.map((evalData, index) => {
              const question = results.questions.find(
                (q) => q.id === evalData.question_id
              );
              const evaluation = evalData.evaluation;

              return (
                <div key={index} className="card">
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-semibold text-gray-800">
                        Question {index + 1}
                      </h3>
                      <span className="text-2xl font-bold text-primary-600">
                        {evaluation.score}/10
                      </span>
                    </div>
                    <p className="text-gray-700">{question?.question}</p>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg mb-4">
                    <h4 className="font-semibold text-gray-800 mb-2">
                      Feedback:
                    </h4>
                    <p className="text-gray-700">{evaluation.feedback}</p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-green-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-gray-800 mb-2">
                        Strengths:
                      </h4>
                      <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
                        {evaluation.strengths.map((strength, idx) => (
                          <li key={idx}>{strength}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-yellow-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-gray-800 mb-2">
                        Improvements:
                      </h4>
                      <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
                        {evaluation.improvements.map((improvement, idx) => (
                          <li key={idx}>{improvement}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex justify-center space-x-4"
          >
            <button
              onClick={() => navigate("/interview")}
              className="btn-primary inline-flex items-center space-x-2"
            >
              <FaRedo />
              <span>Practice Again</span>
            </button>
            <button
              onClick={() => navigate("/")}
              className="btn-secondary inline-flex items-center space-x-2"
            >
              <FaHome />
              <span>Back to Home</span>
            </button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Results;

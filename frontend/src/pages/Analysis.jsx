import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaCheckCircle,
  FaExclamationTriangle,
  FaLightbulb,
  FaArrowRight,
} from "react-icons/fa";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";
import api from "../services/api";

const Analysis = ({ sessionId }) => {
  const navigate = useNavigate();
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!sessionId) {
      navigate("/upload");
      return;
    }

    const analyzeResume = async () => {
      try {
        setLoading(true);
        const response = await api.analyzeResume(sessionId);
        setAnalysis(response.analysis);
      } catch (err) {
        setError(err.message || "Analysis failed");
      } finally {
        setLoading(false);
      }
    };

    analyzeResume();
  }, [sessionId, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-primary-600 mx-auto mb-4"></div>
          <p className="text-xl text-gray-600">Analyzing your resume...</p>
          <p className="text-sm text-gray-500 mt-2">
            This may take a few seconds
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-red-50 border-l-4 border-red-500 p-6 rounded">
          <p className="text-red-700 font-semibold">Error: {error}</p>
          <button
            onClick={() => navigate("/upload")}
            className="mt-4 btn-primary"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const scoreData = [
    { name: "Match", value: analysis.compatibility_score },
    { name: "Gap", value: 100 - analysis.compatibility_score },
  ];

  const COLORS = ["#10b981", "#ef4444"];

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4 text-gray-800">
              Resume Analysis Results
            </h1>
            <p className="text-xl text-gray-600">
              Here's how well your resume matches the job description
            </p>
          </div>

          {/* Compatibility Score */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="card"
            >
              <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
                Compatibility Score
              </h2>
              <div className="flex items-center justify-center">
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={scoreData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      fill="#8884d8"
                      dataKey="value"
                      label
                    >
                      {scoreData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="text-center mt-4">
                <p className="text-5xl font-bold text-primary-600">
                  {analysis.compatibility_score}%
                </p>
                <p className="text-gray-600 mt-2">Match Score</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="card"
            >
              <h2 className="text-2xl font-bold mb-4 text-gray-800">
                Overall Feedback
              </h2>
              <p className="text-gray-700 leading-relaxed">
                {analysis.overall_feedback}
              </p>
            </motion.div>
          </div>

          {/* Strengths */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="card mb-8"
          >
            <div className="flex items-center space-x-3 mb-6">
              <FaCheckCircle className="text-3xl text-green-500" />
              <h2 className="text-2xl font-bold text-gray-800">Strengths</h2>
            </div>
            <ul className="space-y-3">
              {analysis.strengths.map((strength, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <span className="text-green-500 mt-1">✓</span>
                  <span className="text-gray-700">{strength}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Gaps */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="card mb-8"
          >
            <div className="flex items-center space-x-3 mb-6">
              <FaExclamationTriangle className="text-3xl text-yellow-500" />
              <h2 className="text-2xl font-bold text-gray-800">
                Areas to Improve
              </h2>
            </div>
            <ul className="space-y-3">
              {analysis.gaps.map((gap, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <span className="text-yellow-500 mt-1">!</span>
                  <span className="text-gray-700">{gap}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Improvements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="card mb-8"
          >
            <div className="flex items-center space-x-3 mb-6">
              <FaLightbulb className="text-3xl text-blue-500" />
              <h2 className="text-2xl font-bold text-gray-800">
                Improvement Suggestions
              </h2>
            </div>
            <ul className="space-y-4">
              {analysis.improvements.map((improvement, index) => (
                <li
                  key={index}
                  className="flex items-start space-x-3 p-4 bg-blue-50 rounded-lg"
                >
                  <span className="text-blue-500 font-bold mt-1">
                    {index + 1}.
                  </span>
                  <span className="text-gray-700">{improvement}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Missing Keywords */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="card mb-8"
          >
            <h2 className="text-2xl font-bold mb-4 text-gray-800">
              Missing Keywords
            </h2>
            <p className="text-gray-600 mb-4">
              These important keywords from the job description are missing in
              your resume:
            </p>
            <div className="flex flex-wrap gap-2">
              {analysis.keywords_missing.map((keyword, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-red-100 text-red-700 rounded-full text-sm font-medium"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex justify-center space-x-4"
          >
            <button
              onClick={() => navigate("/interview")}
              className="btn-primary inline-flex items-center space-x-2"
            >
              <span>Start Mock Interview</span>
              <FaArrowRight />
            </button>
            <button
              onClick={() => navigate("/upload")}
              className="btn-secondary"
            >
              Upload New Documents
            </button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Analysis;

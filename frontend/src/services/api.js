import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api";

const api = {
  // Upload files
  uploadFiles: async (formData) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/upload`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || "Upload failed");
    }
  },

  // Analyze resume
  analyzeResume: async (sessionId) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/analyze`, {
        session_id: sessionId,
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || "Analysis failed");
    }
  },

  // Start interview
  startInterview: async (sessionId, numQuestions = 5) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/interview/start`, {
        session_id: sessionId,
        num_questions: numQuestions,
      });
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.error || "Failed to start interview"
      );
    }
  },

  // Get interview questions
  getQuestions: async (sessionId) => {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/interview/questions/${sessionId}`
      );
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.error || "Failed to fetch questions"
      );
    }
  },

  // Submit answer
  submitAnswer: async (sessionId, questionId, answer) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/interview/answer`, {
        session_id: sessionId,
        question_id: questionId,
        answer: answer,
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || "Failed to submit answer");
    }
  },

  // Get interview results
  getInterviewResults: async (sessionId) => {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/interview/results/${sessionId}`
      );
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || "Failed to fetch results");
    }
  },
};

export default api;

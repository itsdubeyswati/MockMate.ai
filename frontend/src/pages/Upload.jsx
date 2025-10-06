import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useDropzone } from "react-dropzone";
import {
  FaFilePdf,
  FaFileWord,
  FaCloudUploadAlt,
  FaCheckCircle,
} from "react-icons/fa";
import { motion } from "framer-motion";
import api from "../services/api";

const Upload = ({ setSessionId }) => {
  const navigate = useNavigate();
  const [resume, setResume] = useState(null);
  const [jd, setJd] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const onDropResume = useCallback((acceptedFiles) => {
    setResume(acceptedFiles[0]);
    setError("");
  }, []);

  const onDropJD = useCallback((acceptedFiles) => {
    setJd(acceptedFiles[0]);
    setError("");
  }, []);

  const {
    getRootProps: getResumeRootProps,
    getInputProps: getResumeInputProps,
    isDragActive: isResumeDragActive,
  } = useDropzone({
    onDrop: onDropResume,
    accept: {
      "application/pdf": [".pdf"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
        [".docx"],
    },
    multiple: false,
  });

  const {
    getRootProps: getJDRootProps,
    getInputProps: getJDInputProps,
    isDragActive: isJDDragActive,
  } = useDropzone({
    onDrop: onDropJD,
    accept: {
      "application/pdf": [".pdf"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
        [".docx"],
    },
    multiple: false,
  });

  const handleUpload = async () => {
    if (!resume || !jd) {
      setError("Please upload both resume and job description");
      return;
    }

    setUploading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("resume", resume);
      formData.append("jd", jd);

      const response = await api.uploadFiles(formData);
      setSessionId(response.session_id);

      // Navigate to analysis page
      setTimeout(() => {
        navigate("/analysis");
      }, 500);
    } catch (err) {
      setError(err.message || "Upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  const FileIcon = ({ filename }) => {
    if (filename?.endsWith(".pdf")) {
      return <FaFilePdf className="text-red-500 text-4xl" />;
    }
    return <FaFileWord className="text-blue-500 text-4xl" />;
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4 text-gray-800">
              Upload Your Documents
            </h1>
            <p className="text-xl text-gray-600">
              Upload your resume and the job description to get started
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded">
              {error}
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {/* Resume Upload */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="card"
            >
              <h2 className="text-2xl font-semibold mb-4 text-gray-800">
                1. Upload Resume
              </h2>
              <div
                {...getResumeRootProps()}
                className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
                  isResumeDragActive
                    ? "border-primary-500 bg-primary-50"
                    : resume
                    ? "border-green-500 bg-green-50"
                    : "border-gray-300 hover:border-primary-400 hover:bg-gray-50"
                }`}
              >
                <input {...getResumeInputProps()} />
                {resume ? (
                  <div className="space-y-4">
                    <FaCheckCircle className="text-green-500 text-5xl mx-auto" />
                    <div className="flex items-center justify-center space-x-3">
                      <FileIcon filename={resume.name} />
                      <div className="text-left">
                        <p className="font-semibold text-gray-800">
                          {resume.name}
                        </p>
                        <p className="text-sm text-gray-500">
                          {(resume.size / 1024).toFixed(2)} KB
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">
                      Click or drag to replace
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <FaCloudUploadAlt className="text-gray-400 text-5xl mx-auto" />
                    <div>
                      <p className="text-lg font-medium text-gray-700">
                        Drag & drop your resume here
                      </p>
                      <p className="text-sm text-gray-500 mt-2">
                        or click to browse
                      </p>
                      <p className="text-xs text-gray-400 mt-2">
                        Supports PDF and DOCX (Max 16MB)
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Job Description Upload */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="card"
            >
              <h2 className="text-2xl font-semibold mb-4 text-gray-800">
                2. Upload Job Description
              </h2>
              <div
                {...getJDRootProps()}
                className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
                  isJDDragActive
                    ? "border-primary-500 bg-primary-50"
                    : jd
                    ? "border-green-500 bg-green-50"
                    : "border-gray-300 hover:border-primary-400 hover:bg-gray-50"
                }`}
              >
                <input {...getJDInputProps()} />
                {jd ? (
                  <div className="space-y-4">
                    <FaCheckCircle className="text-green-500 text-5xl mx-auto" />
                    <div className="flex items-center justify-center space-x-3">
                      <FileIcon filename={jd.name} />
                      <div className="text-left">
                        <p className="font-semibold text-gray-800">{jd.name}</p>
                        <p className="text-sm text-gray-500">
                          {(jd.size / 1024).toFixed(2)} KB
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">
                      Click or drag to replace
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <FaCloudUploadAlt className="text-gray-400 text-5xl mx-auto" />
                    <div>
                      <p className="text-lg font-medium text-gray-700">
                        Drag & drop job description here
                      </p>
                      <p className="text-sm text-gray-500 mt-2">
                        or click to browse
                      </p>
                      <p className="text-xs text-gray-400 mt-2">
                        Supports PDF and DOCX (Max 16MB)
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>

          {/* Upload Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center"
          >
            <button
              onClick={handleUpload}
              disabled={!resume || !jd || uploading}
              className="btn-primary text-lg px-12 py-4"
            >
              {uploading ? (
                <span className="flex items-center space-x-2">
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
                  <span>Uploading...</span>
                </span>
              ) : (
                "Upload & Analyze"
              )}
            </button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Upload;

import { Link } from "react-router-dom";
import {
  FaRocket,
  FaFileUpload,
  FaBrain,
  FaComments,
  FaChartBar,
} from "react-icons/fa";
import { motion } from "framer-motion";

const Home = () => {
  const features = [
    {
      icon: <FaFileUpload className="text-4xl" />,
      title: "Upload Resume & JD",
      description:
        "Upload your resume and job description for AI-powered analysis",
    },
    {
      icon: <FaBrain className="text-4xl" />,
      title: "AI Analysis",
      description:
        "Get detailed feedback, improvements, and compatibility scores",
    },
    {
      icon: <FaComments className="text-4xl" />,
      title: "Mock Interview",
      description:
        "Practice with AI-generated questions tailored to your profile",
    },
    {
      icon: <FaChartBar className="text-4xl" />,
      title: "Detailed Feedback",
      description: "Receive instant feedback and performance analytics",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary-600 to-cyan-600 bg-clip-text text-transparent">
              AI-Powered Interview Preparation Platform
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Master your interviews with personalized AI feedback, tailored
              mock interviews, and comprehensive resume analysis. Get ready to
              land your dream job!
            </p>
            <div className="flex justify-center gap-4">
              <Link
                to="/upload"
                className="btn-primary inline-flex items-center space-x-2"
              >
                <FaRocket />
                <span>Get Started</span>
              </Link>
              <a href="#features" className="btn-secondary">
                Learn More
              </a>
            </div>
          </motion.div>

          {/* Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-16"
          >
            <div className="bg-gradient-to-br from-primary-100 to-cyan-100 rounded-2xl p-12 shadow-2xl">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="text-left">
                  <h3 className="text-2xl font-bold text-primary-800 mb-4">
                    Why Choose Our Platform?
                  </h3>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start">
                      <span className="text-green-500 mr-2">✓</span>
                      Real-time AI-powered feedback
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-500 mr-2">✓</span>
                      Dynamic question generation based on your profile
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-500 mr-2">✓</span>
                      Comprehensive resume analysis
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-500 mr-2">✓</span>
                      Performance tracking and analytics
                    </li>
                  </ul>
                </div>
                <div className="bg-white rounded-xl p-8 shadow-lg">
                  <div className="text-center">
                    <FaBrain className="text-6xl text-primary-600 mx-auto mb-4" />
                    <h4 className="text-xl font-semibold mb-2">
                      Powered by AI
                    </h4>
                    <p className="text-gray-600">
                      Using state-of-the-art language models to provide accurate
                      and personalized feedback
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4 text-gray-800">
              How It Works
            </h2>
            <p className="text-xl text-gray-600">
              Four simple steps to ace your interview
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card text-center hover:scale-105 cursor-pointer"
              >
                <div className="text-primary-600 mb-4 flex justify-center">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2 text-gray-800">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-r from-primary-600 to-cyan-600 rounded-2xl p-12 shadow-2xl text-white"
          >
            <h2 className="text-4xl font-bold mb-4">
              Ready to Ace Your Next Interview?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Start your journey to interview success today!
            </p>
            <Link
              to="/upload"
              className="inline-block px-8 py-4 bg-white text-primary-600 font-bold rounded-lg hover:bg-gray-100 transition-colors shadow-lg"
            >
              Start Now - It's Free!
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;

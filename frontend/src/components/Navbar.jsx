import { Link, useLocation } from "react-router-dom";
import {
  FaBrain,
  FaHome,
  FaUpload,
  FaChartLine,
  FaComments,
} from "react-icons/fa";

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <FaBrain className="text-3xl text-primary-600" />
            <span className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-cyan-600 bg-clip-text text-transparent">
              InterviewPrep.AI
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="flex space-x-8">
            <Link
              to="/"
              className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive("/")
                  ? "text-primary-600 bg-primary-50"
                  : "text-gray-700 hover:text-primary-600 hover:bg-gray-100"
              }`}
            >
              <FaHome />
              <span>Home</span>
            </Link>
            <Link
              to="/upload"
              className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive("/upload")
                  ? "text-primary-600 bg-primary-50"
                  : "text-gray-700 hover:text-primary-600 hover:bg-gray-100"
              }`}
            >
              <FaUpload />
              <span>Upload</span>
            </Link>
            <Link
              to="/analysis"
              className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive("/analysis")
                  ? "text-primary-600 bg-primary-50"
                  : "text-gray-700 hover:text-primary-600 hover:bg-gray-100"
              }`}
            >
              <FaChartLine />
              <span>Analysis</span>
            </Link>
            <Link
              to="/interview"
              className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive("/interview")
                  ? "text-primary-600 bg-primary-50"
                  : "text-gray-700 hover:text-primary-600 hover:bg-gray-100"
              }`}
            >
              <FaComments />
              <span>Interview</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

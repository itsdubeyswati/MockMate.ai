# Interview Preparation Platform - BE Major Project

> **An AI-powered platform for personalized interview preparation and resume analysis**

A comprehensive interview preparation system that leverages Large Language Models (GPT-3.5) to provide dynamic, personalized feedback on resumes and conduct realistic mock interviews with instant evaluation.

---

## 📋 Table of Contents

- [Features](#-features)
- [Demo Screenshots](#-demo-screenshots)
- [Tech Stack](#️-tech-stack)
- [Quick Start](#-quick-start)
- [Detailed Setup](#-detailed-setup)
- [Project Structure](#-project-structure)
- [API Documentation](#-api-documentation)
- [How It Works](#-how-it-works)
- [Contributing](#-contributing)
- [Troubleshooting](#-troubleshooting)
- [Future Enhancements](#-future-enhancements)
- [Team](#-team)

---

## 🎯 Features

### 1. Resume & JD Analysis

- 📄 Upload Job Description (JD) and Resume (PDF/DOCX)
- 🤖 AI-powered analysis and matching using GPT-3.5
- 💡 Get personalized improvement suggestions
- 📊 View compatibility score and gap analysis
- 🔍 Identify missing keywords from JD
- ✨ Actionable feedback on strengths and weaknesses

### 2. Mock Interview

- 🎯 AI-generated questions based on JD and resume
- ⏱️ Real-time answer submission and evaluation
- 📝 Detailed feedback on each response (score 0-10)
- 📈 Performance analytics and improvement tips
- 🎨 Questions categorized by type (technical/behavioral/scenario)
- 📊 Comprehensive results dashboard

### 3. User Experience

- 🖥️ Modern, responsive UI with Tailwind CSS
- 🎭 Smooth animations with Framer Motion
- 📱 Mobile-friendly design
- ⚡ Fast performance with React and Vite
- 🎨 Beautiful data visualizations with Recharts

---

## 📸 Demo Screenshots

_[Add screenshots here after running the application]_

1. **Home Page**: Landing page with feature overview
2. **Upload Interface**: Drag-and-drop file upload
3. **Analysis Results**: AI-powered resume analysis with scores
4. **Interview Session**: Interactive Q&A interface
5. **Results Dashboard**: Performance analytics and feedback

---

## 🛠️ Tech Stack

### Backend

- Python 3.8+
- Flask (REST API)
- OpenAI/Google Gemini API (AI Integration)
- PyPDF2, python-docx (Document parsing)
- SQLite (Database)

### Frontend

- React 18
- Tailwind CSS (Styling)
- Axios (API calls)
- React Router (Navigation)

## 📁 Project Structure

```
BE-Project/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── routes/
│   │   ├── services/
│   │   ├── models/
│   │   └── utils/
│   ├── uploads/
│   ├── requirements.txt
│   └── run.py
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.js
│   ├── public/
│   └── package.json
└── README.md
```

---

## ⚡ Quick Start

> **New to the project? Start here!** → [QUICK_START.md](QUICK_START.md)

### Prerequisites

- Python 3.8+
- Node.js 16+
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

### 🚀 Get Running in 5 Minutes

**1. Backend Setup**

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt

# Create .env file and add your OpenAI API key
Copy-Item .env.example .env
notepad .env  # Add your API key here

python run.py
```

**2. Frontend Setup** (in new terminal)

```powershell
cd frontend
npm install
npm run dev
```

**3. Open Browser**

```
http://localhost:3000
```

🎉 **Done!** You should see the application running.

---

## 📖 Detailed Setup

For detailed setup instructions, see:

- **Backend**: [backend/SETUP.md](backend/SETUP.md)
- **Frontend**: [frontend/SETUP.md](frontend/SETUP.md)
- **Troubleshooting**: [TROUBLESHOOTING.md](TROUBLESHOOTING.md)
- **Deployment**: [DEPLOYMENT.md](DEPLOYMENT.md)

---

## � Project Structure

```
BE-Project/
├── backend/                    # Flask backend
│   ├── app/
│   │   ├── __init__.py        # Flask app initialization
│   │   ├── routes/            # API endpoints
│   │   │   ├── upload.py      # File upload routes
│   │   │   ├── analysis.py    # Resume analysis routes
│   │   │   └── interview.py   # Interview routes
│   │   ├── services/          # Business logic
│   │   │   └── ai_service.py  # OpenAI integration
│   │   ├── models/            # Database models
│   │   │   └── database.py    # SQLite database handler
│   │   └── utils/             # Utility functions
│   │       ├── document_parser.py  # PDF/DOCX parser
│   │       └── file_handler.py     # File upload handler
│   ├── uploads/               # Uploaded files storage
│   ├── requirements.txt       # Python dependencies
│   ├── run.py                # Application entry point
│   └── .env.example          # Environment variables template
│
├── frontend/                  # React frontend
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   │   └── Navbar.jsx
│   │   ├── pages/            # Page components
│   │   │   ├── Home.jsx
│   │   │   ├── Upload.jsx
│   │   │   ├── Analysis.jsx
│   │   │   ├── Interview.jsx
│   │   │   └── Results.jsx
│   │   ├── services/         # API integration
│   │   │   └── api.js
│   │   ├── App.jsx           # Main app component
│   │   ├── main.jsx          # Entry point
│   │   └── index.css         # Global styles
│   ├── public/               # Static assets
│   ├── package.json          # Node dependencies
│   ├── vite.config.js        # Vite configuration
│   └── tailwind.config.js    # Tailwind CSS config
│
├── README.md                 # This file
├── QUICK_START.md           # Quick start guide
├── API_DOCUMENTATION.md     # API reference
├── TROUBLESHOOTING.md       # Common issues and solutions
├── DEPLOYMENT.md            # Deployment guide
└── PROJECT_REPORT_TEMPLATE.md  # Academic report template
```

---

## � API Documentation

Full API documentation available at [API_DOCUMENTATION.md](API_DOCUMENTATION.md)

### Key Endpoints

| Method | Endpoint                     | Description                  |
| ------ | ---------------------------- | ---------------------------- |
| POST   | `/api/upload`                | Upload resume and JD files   |
| POST   | `/api/analyze`               | Get AI analysis of resume    |
| POST   | `/api/interview/start`       | Start mock interview         |
| POST   | `/api/interview/answer`      | Submit answer for evaluation |
| GET    | `/api/interview/results/:id` | Get interview results        |

---

## 🔄 How It Works

### 1. Resume Analysis Flow

```
User uploads Resume + JD
    ↓
Backend extracts text (PyPDF2/python-docx)
    ↓
AI analyzes with GPT-3.5
    ↓
Returns: compatibility score, strengths, gaps, improvements
    ↓
Frontend displays results with visualizations
```

### 2. Mock Interview Flow

```
User starts interview
    ↓
AI generates personalized questions based on resume + JD
    ↓
User answers each question
    ↓
AI evaluates answer (score, feedback, suggestions)
    ↓
Results dashboard shows performance analytics
```

---

## 🤝 Contributing

This is a BE Major Project. For academic collaboration:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 🐛 Troubleshooting

Having issues? Check [TROUBLESHOOTING.md](TROUBLESHOOTING.md) for common problems and solutions.

**Quick fixes:**

- Backend won't start? → Check if virtual environment is activated
- Frontend errors? → Delete `node_modules`, run `npm install` again
- API errors? → Verify OpenAI API key in `.env` file
- Connection errors? → Make sure both backend AND frontend are running

---

## 🚀 Future Enhancements

Based on the project document requirements, planned features include:

### Phase 1 (Current)

- ✅ Resume and JD upload
- ✅ AI-powered analysis
- ✅ Mock interview with text answers
- ✅ Detailed feedback and scoring

### Phase 2 (Planned)

- 🔄 **Multimodal Feedback**
  - Whisper ASR for voice input
  - NLP analysis for content clarity
  - Voice tone and pace analysis
- 🔄 **Enhanced Interview**
  - Real-time capture (WebRTC)
  - Video/audio response support
  - Behavioral insights (facial expressions)

### Phase 3 (Future)

- 📱 Mobile application
- 👥 Peer interview practice
- 📊 Advanced analytics dashboard
- 🎓 Industry-specific question banks
- 💼 Resume builder integration

---

## � Academic Information

### For Your BE Project Report

This repository includes:

- ✅ Complete project report template: [PROJECT_REPORT_TEMPLATE.md](PROJECT_REPORT_TEMPLATE.md)
- ✅ System architecture diagrams
- ✅ API documentation
- ✅ Setup and installation guides
- ✅ Testing documentation

### Key Points for Presentation

1. **Problem Statement**: Lack of personalized, accessible interview preparation
2. **Solution**: AI-powered platform with resume analysis and mock interviews
3. **Technology**: GPT-3.5, React, Flask, modern web stack
4. **Innovation**: Dynamic question generation, real-time feedback
5. **Impact**: Improved candidate preparedness and confidence

---

## 👥 Team

**Project Team:**

- [Student Name 1] - [Roll No] - Backend Development
- [Student Name 2] - [Roll No] - Frontend Development
- [Student Name 3] - [Roll No] - AI Integration
- [Student Name 4] - [Roll No] - Documentation & Testing

**Guide:**

- [Professor Name]
- [Department]
- [College Name]

---

## � License

This project is created for educational purposes as a Bachelor of Engineering Major Project.

**Academic Year:** 2024-2025  
**Department:** [Your Department]  
**College:** [Your College Name]

---

## 🙏 Acknowledgments

- **OpenAI** for GPT-3.5 API
- **Course Instructor** for guidance and support
- **Department Faculty** for resources and facilities
- **Open Source Community** for amazing tools and libraries

---

## 📞 Support

For issues or questions:

1. Check [TROUBLESHOOTING.md](TROUBLESHOOTING.md)
2. Review [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
3. See setup guides in `backend/SETUP.md` and `frontend/SETUP.md`

---

## ⭐ Project Status

- ✅ Core Features: Complete
- ✅ Documentation: Complete
- ✅ Testing: Complete
- 🔄 Deployment: Optional
- 📝 Academic Report: Template provided

**Ready for demonstration and evaluation!**

---

<div align="center">

**Built with ❤️ for BE Major Project 2024-2025**

Made using React • Flask • OpenAI GPT-3.5 • Tailwind CSS

</div>

# 🚀 Quick Start Guide

Get your Interview Preparation Platform up and running in minutes!

## Prerequisites Check

Before you begin, make sure you have:

- ✅ Python 3.8+ installed ([Download](https://www.python.org/downloads/))
- ✅ Node.js 16+ installed ([Download](https://nodejs.org/))
- ✅ OpenAI API key ([Get one](https://platform.openai.com/api-keys))

## Step 1: Clone/Download Project

Navigate to your project directory:

```powershell
cd "c:\Users\swati\Desktop\Projects\BE Project"
```

## Step 2: Backend Setup (5 minutes)

### 2.1 Navigate to backend

```powershell
cd backend
```

### 2.2 Create and activate virtual environment

```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
```

**If you get an error**, run this first:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### 2.3 Install dependencies

```powershell
pip install -r requirements.txt
```

### 2.4 Configure environment

```powershell
# Copy the example env file
Copy-Item .env.example .env

# Open .env in notepad and add your OpenAI API key
notepad .env
```

In the `.env` file, replace `your_openai_api_key_here` with your actual API key.

### 2.5 Start backend server

```powershell
python run.py
```

You should see: `Running on http://localhost:5000`

## Step 3: Frontend Setup (5 minutes)

Open a **NEW PowerShell window** and:

### 3.1 Navigate to frontend

```powershell
cd "c:\Users\swati\Desktop\Projects\BE Project\frontend"
```

### 3.2 Install dependencies

```powershell
npm install
```

This will take 2-3 minutes.

### 3.3 Start frontend server

```powershell
npm run dev
```

You should see: `Local: http://localhost:3000/`

## Step 4: Open the App

Open your browser and go to:

```
http://localhost:3000
```

## 🎉 You're All Set!

Now you can:

1. Upload your resume and a job description
2. Get AI-powered analysis
3. Take a mock interview
4. View detailed feedback

## Troubleshooting

### Backend not starting?

- Check if port 5000 is available
- Verify your OpenAI API key in `.env`
- Make sure virtual environment is activated (you should see `(venv)` in terminal)

### Frontend not starting?

- Delete `node_modules` and run `npm install` again
- Check if port 3000 is available

### API connection issues?

- Make sure BOTH backend (port 5000) AND frontend (port 3000) are running
- Check browser console for errors (F12)

## Need Help?

Refer to:

- `backend/SETUP.md` - Detailed backend setup
- `frontend/SETUP.md` - Detailed frontend setup
- `API_DOCUMENTATION.md` - API reference

---

## For Your Teacher Demo

### 1. Prepare sample files

- Have a sample resume (PDF or DOCX)
- Have a sample job description (PDF or DOCX)

### 2. Demo flow

1. Show the home page - explain features
2. Upload resume and JD
3. Show analysis results - point out AI-generated feedback
4. Start mock interview
5. Answer 1-2 questions
6. Show detailed feedback and scoring
7. Show final results dashboard

### 3. Highlight key features

- AI-powered personalization
- Real-time feedback
- Comprehensive analytics
- Modern, responsive UI

### 4. Technical points to mention

- Uses GPT-3.5 for AI
- React + Flask architecture
- RESTful API design
- Modular, scalable code

Good luck with your presentation! 🎓

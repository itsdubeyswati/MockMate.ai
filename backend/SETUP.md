# Backend Setup Guide

## Prerequisites

Before setting up the backend, ensure you have:

- Python 3.8 or higher installed
- pip (Python package manager)
- An OpenAI API key (get from https://platform.openai.com/api-keys)

## Step-by-Step Setup

### 1. Create Virtual Environment

Open PowerShell in the backend directory and run:

```powershell
cd backend
python -m venv venv
```

### 2. Activate Virtual Environment

```powershell
.\venv\Scripts\Activate.ps1
```

If you get an execution policy error, run:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

Then try activating again.

### 3. Install Dependencies

```powershell
pip install -r requirements.txt
```

### 4. Set Up Environment Variables

Create a `.env` file in the backend directory:

```powershell
Copy-Item .env.example .env
```

Edit the `.env` file and add your OpenAI API key:

```
OPENAI_API_KEY=sk-your-actual-api-key-here
SECRET_KEY=your-random-secret-key
```

### 5. Run the Backend Server

```powershell
python run.py
```

The backend will start on `http://localhost:5000`

### 6. Test the API

Open your browser and visit:

- `http://localhost:5000/health` - Should return `{"status": "healthy"}`

## Troubleshooting

### Import Errors

If you get import errors, make sure:

1. Virtual environment is activated (you should see `(venv)` in your terminal)
2. All dependencies are installed: `pip install -r requirements.txt`

### API Key Errors

If you get "OPENAI_API_KEY not found" error:

1. Check that `.env` file exists in the backend directory
2. Verify the API key is correctly set in `.env`
3. Restart the server after changing `.env`

### Port Already in Use

If port 5000 is already in use:

1. Change the port in `.env`: `PORT=5001`
2. Update the frontend API URL in `frontend/src/services/api.js`

## Development Tips

- The backend uses hot-reload in debug mode
- Check `uploads/` folder for uploaded files
- Database file `interview_prep.db` will be created automatically
- Logs will appear in the console

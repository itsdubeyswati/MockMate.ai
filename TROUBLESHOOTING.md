# Common Issues and Solutions

## Backend Issues

### 1. "Import could not be resolved" errors in VS Code

**Problem**: Red squiggly lines under import statements

**Solution**:

- These are just linting errors, the code will still run
- Select Python interpreter: `Ctrl+Shift+P` → "Python: Select Interpreter" → Choose the venv interpreter
- Or install packages: `pip install -r requirements.txt`

### 2. "OPENAI_API_KEY not found in environment variables"

**Problem**: Backend crashes on startup

**Solution**:

```powershell
# Make sure .env file exists in backend folder
cd backend
Copy-Item .env.example .env

# Edit .env and add your API key
notepad .env

# Restart the backend
python run.py
```

### 3. Port 5000 already in use

**Problem**: "Address already in use"

**Solution**:

```powershell
# Find what's using port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID with actual process ID)
taskkill /PID <PID> /F

# Or change the port in .env
# Add: PORT=5001
```

### 4. "No module named 'flask'"

**Problem**: Missing dependencies

**Solution**:

```powershell
# Activate virtual environment first
cd backend
.\venv\Scripts\Activate.ps1

# Install dependencies
pip install -r requirements.txt
```

### 5. File upload fails

**Problem**: "Error saving files"

**Solution**:

- Check that `backend/uploads/` folder exists
- Verify file is PDF or DOCX
- Check file size (must be < 16MB)

## Frontend Issues

### 1. "npm: command not found"

**Problem**: Node.js not installed

**Solution**:

- Download and install Node.js from https://nodejs.org/
- Restart PowerShell after installation
- Verify: `node --version`

### 2. Port 3000 already in use

**Problem**: Another app using port 3000

**Solution**:

- Vite will automatically use next available port
- Or manually specify port in `vite.config.js`

### 3. "Failed to fetch" errors

**Problem**: Frontend can't connect to backend

**Solution**:

- Make sure backend is running on http://localhost:5000
- Check browser console for actual error
- Verify API URL in `src/services/api.js`

### 4. Tailwind CSS not working

**Problem**: Styles not applying

**Solution**:

```powershell
# Delete node_modules and reinstall
Remove-Item -Recurse node_modules
Remove-Item package-lock.json
npm install

# Restart dev server
npm run dev
```

### 5. Build fails

**Problem**: `npm run build` errors

**Solution**:

```powershell
# Clear cache and rebuild
npm cache clean --force
Remove-Item -Recurse node_modules
npm install
npm run build
```

## API Issues

### 1. "Analysis failed" error

**Problem**: OpenAI API error

**Solutions**:

- Verify API key is correct in `.env`
- Check if you have API credits: https://platform.openai.com/usage
- Check OpenAI API status: https://status.openai.com/
- Look at backend console for specific error

### 2. Slow response times

**Problem**: AI operations taking too long

**Solutions**:

- Normal response time: 2-5 seconds
- If > 10 seconds, check internet connection
- Check OpenAI API status
- Consider using a different model (edit `ai_service.py`)

### 3. "Invalid session ID"

**Problem**: Session expired or not found

**Solution**:

- Upload files again to create new session
- Sessions are stored in memory, restart loses them
- For persistence, data should be saved to database

## Database Issues

### 1. Database locked

**Problem**: "database is locked"

**Solution**:

- Close all connections to the database
- Restart the backend server
- Delete `interview_prep.db` and let it recreate

### 2. Missing tables

**Problem**: Database schema not created

**Solution**:

- Delete `interview_prep.db`
- Restart backend - tables will auto-create

## General Tips

### For Development

1. **Keep both terminals open**: One for backend, one for frontend
2. **Check console logs**: Most errors show helpful messages
3. **Use browser DevTools**: F12 → Console/Network tabs
4. **Test incrementally**: Test each feature after implementation

### For Demonstration

1. **Test before demo**: Run through entire flow
2. **Prepare sample files**: Have resume and JD ready
3. **Start both servers**: Backend AND frontend must be running
4. **Check API key**: Make sure it has credits
5. **Close other apps**: Free up system resources

### For Debugging

1. **Backend logs**: Check terminal where `python run.py` is running
2. **Frontend logs**: Check browser console (F12)
3. **Network tab**: See actual API requests/responses
4. **API testing**: Use Postman or curl to test endpoints directly

## Still Having Issues?

### Check these files:

- `backend/SETUP.md` - Detailed backend setup
- `frontend/SETUP.md` - Detailed frontend setup
- `API_DOCUMENTATION.md` - API reference
- `README.md` - Project overview

### Verify installation:

```powershell
# Python version
python --version  # Should be 3.8+

# Node version
node --version    # Should be 16+

# npm version
npm --version

# Check if virtual env is activated
# Should see (venv) in prompt
```

### Last resort:

1. Delete everything
2. Re-download/clone project
3. Follow QUICK_START.md from scratch

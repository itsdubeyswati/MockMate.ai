# Deployment Guide

## Deploying to Production

This guide covers deploying your Interview Preparation Platform to production.

## Option 1: Deploy to Render (Recommended - Free Tier Available)

### Backend Deployment

1. **Create Render Account**

   - Go to https://render.com
   - Sign up with GitHub

2. **Create Web Service**

   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Select the repository

3. **Configure Service**

   - Name: `interview-prep-backend`
   - Environment: `Python 3`
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `gunicorn run:app`
   - Root Directory: `backend`

4. **Add Environment Variables**

   - Add `OPENAI_API_KEY` with your API key
   - Add `SECRET_KEY` with a random string
   - Add `FLASK_ENV=production`

5. **Deploy**

   - Click "Create Web Service"
   - Wait for deployment (5-10 minutes)
   - Note the URL: `https://interview-prep-backend.onrender.com`

6. **Update requirements.txt**
   ```
   # Add to backend/requirements.txt
   gunicorn==21.2.0
   ```

### Frontend Deployment

1. **Update API URL**
   Edit `frontend/src/services/api.js`:

   ```javascript
   const API_BASE_URL =
     process.env.NODE_ENV === "production"
       ? "https://interview-prep-backend.onrender.com/api"
       : "http://localhost:5000/api";
   ```

2. **Create Static Site**

   - Click "New +" → "Static Site"
   - Select your repository
   - Root Directory: `frontend`
   - Build Command: `npm install && npm run build`
   - Publish Directory: `dist`

3. **Deploy**
   - Click "Create Static Site"
   - Wait for deployment
   - Your app will be at: `https://interview-prep.onrender.com`

---

## Option 2: Deploy to Vercel (Frontend) + Render (Backend)

### Backend - Same as Option 1

### Frontend - Vercel

1. **Install Vercel CLI**

   ```powershell
   npm install -g vercel
   ```

2. **Navigate to frontend**

   ```powershell
   cd frontend
   ```

3. **Update API URL** (same as Option 1)

4. **Deploy**

   ```powershell
   vercel
   ```

5. **Follow prompts**

   - Set up and deploy: `Y`
   - Scope: Choose your account
   - Link to existing project: `N`
   - Project name: `interview-prep`
   - Directory: `./`
   - Override settings: `N`

6. **Set Environment Variable**

   ```powershell
   vercel env add VITE_API_URL
   # Enter your backend URL
   ```

7. **Deploy to production**
   ```powershell
   vercel --prod
   ```

---

## Option 3: Deploy to AWS (Advanced)

### Backend - AWS Elastic Beanstalk

1. **Install AWS CLI and EB CLI**

2. **Create application.py**

   ```python
   from run import app as application

   if __name__ == "__main__":
       application.run()
   ```

3. **Create .ebextensions/python.config**

   ```yaml
   option_settings:
     aws:elasticbeanstalk:container:python:
       WSGIPath: application:application
   ```

4. **Initialize and deploy**
   ```bash
   eb init -p python-3.8 interview-prep-backend
   eb create interview-prep-env
   eb setenv OPENAI_API_KEY=your-key
   eb deploy
   ```

### Frontend - AWS S3 + CloudFront

1. **Build frontend**

   ```powershell
   cd frontend
   npm run build
   ```

2. **Create S3 bucket**

   - Go to AWS S3 console
   - Create bucket (e.g., `interview-prep-frontend`)
   - Enable static website hosting

3. **Upload build files**

   ```bash
   aws s3 sync dist/ s3://interview-prep-frontend/
   ```

4. **Create CloudFront distribution**
   - Origin: Your S3 bucket
   - Default root object: `index.html`

---

## Production Checklist

### Security

- [ ] Use strong SECRET_KEY
- [ ] Enable HTTPS (automatic on Render/Vercel)
- [ ] Add rate limiting
- [ ] Implement authentication (if needed)
- [ ] Sanitize file uploads
- [ ] Add CORS restrictions

### Performance

- [ ] Enable gzip compression
- [ ] Use production build for frontend
- [ ] Optimize images and assets
- [ ] Configure caching headers
- [ ] Use CDN for static files

### Database

- [ ] Migrate from SQLite to PostgreSQL
- [ ] Set up database backups
- [ ] Configure connection pooling

### Monitoring

- [ ] Set up error logging (Sentry)
- [ ] Configure uptime monitoring
- [ ] Set up analytics (Google Analytics)
- [ ] Monitor API usage and costs

### Environment Variables

Backend (.env):

```
OPENAI_API_KEY=sk-your-key
SECRET_KEY=random-secret-key
FLASK_ENV=production
DATABASE_URL=postgresql://...
```

Frontend:

```
VITE_API_URL=https://your-backend-url.com/api
```

---

## Database Migration (SQLite to PostgreSQL)

1. **Install psycopg2**

   ```bash
   pip install psycopg2-binary
   ```

2. **Update database.py**

   ```python
   import os
   from urllib.parse import urlparse

   # Use PostgreSQL if DATABASE_URL is set
   database_url = os.getenv('DATABASE_URL')
   if database_url:
       # Parse PostgreSQL URL
       result = urlparse(database_url)
       # Use psycopg2 connection
   else:
       # Use SQLite for local development
   ```

3. **Add DATABASE_URL to environment**
   - Render provides this automatically with PostgreSQL addon
   - Or use your own PostgreSQL instance

---

## Cost Estimates

### Free Tier (Recommended for Demo)

- **Render**: Free tier available
  - Backend: Free (with sleep after inactivity)
  - Database: Free PostgreSQL (limited)
- **Vercel**: Free tier
  - Frontend: Unlimited bandwidth (fair use)

### Paid (For Production)

- **Render**: $7/month
- **Vercel**: Free for personal projects
- **OpenAI API**: Pay per use (~$0.002 per request)
- **Total**: ~$10-20/month for moderate usage

---

## Environment-Specific Configuration

### Development

```python
# config.py
class DevelopmentConfig:
    DEBUG = True
    SQLALCHEMY_DATABASE_URI = 'sqlite:///dev.db'

class ProductionConfig:
    DEBUG = False
    SQLALCHEMY_DATABASE_URI = os.environ.get('DATABASE_URL')
```

### Usage

```python
# __init__.py
config = {
    'development': DevelopmentConfig,
    'production': ProductionConfig
}

app.config.from_object(config[os.getenv('FLASK_ENV', 'development')])
```

---

## Post-Deployment Testing

1. **Test file upload**

   - Upload test resume and JD
   - Verify files are processed

2. **Test analysis**

   - Check AI responses
   - Verify compatibility scores

3. **Test interview**

   - Complete full interview
   - Check feedback quality

4. **Test performance**

   - Monitor response times
   - Check API rate limits

5. **Test error handling**
   - Try invalid inputs
   - Test edge cases

---

## Maintenance

### Regular Tasks

- **Weekly**: Check error logs
- **Monthly**: Review API usage and costs
- **Quarterly**: Update dependencies
- **Yearly**: Renew SSL certificates (auto on most platforms)

### Updates

```bash
# Update backend dependencies
pip list --outdated
pip install --upgrade package-name

# Update frontend dependencies
npm outdated
npm update
```

### Backup Strategy

- Daily database backups
- Keep uploaded files for 30 days
- Version control for code
- Document configuration changes

---

## Support and Resources

- **Render Docs**: https://render.com/docs
- **Vercel Docs**: https://vercel.com/docs
- **AWS Docs**: https://docs.aws.amazon.com
- **OpenAI Platform**: https://platform.openai.com

---

## Rollback Plan

If deployment fails:

1. **Render/Vercel**: Use rollback feature in dashboard
2. **Git**: Revert to previous commit
3. **Database**: Restore from backup
4. **Files**: Keep previous version available

---

Good luck with deployment! 🚀

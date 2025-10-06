# Frontend Setup Guide

## Prerequisites

Before setting up the frontend, ensure you have:

- Node.js 16 or higher installed
- npm (comes with Node.js)

## Step-by-Step Setup

### 1. Navigate to Frontend Directory

Open PowerShell and run:

```powershell
cd frontend
```

### 2. Install Dependencies

```powershell
npm install
```

This will install all required packages including:

- React
- React Router
- Tailwind CSS
- Axios
- Framer Motion
- Recharts
- React Icons
- React Dropzone

### 3. Start Development Server

```powershell
npm run dev
```

The frontend will start on `http://localhost:3000`

### 4. Access the Application

Open your browser and visit:

- `http://localhost:3000` - Main application

## Build for Production

To create a production build:

```powershell
npm run build
```

The build files will be in the `dist/` directory.

To preview the production build:

```powershell
npm run preview
```

## Troubleshooting

### Node Modules Issues

If you encounter dependency issues:

```powershell
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
```

### Port Already in Use

If port 3000 is busy, Vite will automatically use the next available port.

### API Connection Issues

1. Ensure the backend is running on `http://localhost:5000`
2. Check the API base URL in `src/services/api.js`
3. Check browser console for CORS errors

### Tailwind CSS Not Working

If styles aren't loading:

1. Ensure `tailwind.config.js` exists
2. Check that `index.css` has the Tailwind directives
3. Restart the dev server

## Development Tips

- The app uses hot module replacement (HMR) for instant updates
- React DevTools extension is helpful for debugging
- Check browser console for errors
- Use browser Network tab to debug API calls

## Project Structure

```
frontend/
├── src/
│   ├── components/     # Reusable components
│   ├── pages/          # Page components
│   ├── services/       # API service
│   ├── App.jsx         # Main app component
│   ├── main.jsx        # Entry point
│   └── index.css       # Global styles
├── public/             # Static assets
├── index.html          # HTML template
├── package.json        # Dependencies
├── vite.config.js      # Vite configuration
└── tailwind.config.js  # Tailwind configuration
```

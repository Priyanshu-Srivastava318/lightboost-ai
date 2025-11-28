# LightBoost AI - Low Light Image Enhancement Platform

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation Steps

1. **Create Project Folder**
```bash
mkdir lightboost-ai
cd lightboost-ai
```

2. **Initialize Project**
```bash
npm init -y
```

3. **Install Dependencies**
```bash
npm install react react-dom lucide-react
npm install -D vite @vitejs/plugin-react tailwindcss autoprefixer postcss
```

4. **Create Project Structure**
```bash
mkdir -p src/components
```

5. **Create Configuration Files**

**vite.config.js** (in root folder):
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
```

**tailwind.config.js** (in root folder):
```javascript
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

**postcss.config.js** (in root folder):
```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

6. **Create index.html** (in root folder):
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>LightBoost AI - Low Light Image Enhancement</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

7. **Create src/index.css**:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
```

8. **Create src/main.jsx**:
```javascript
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

9. **Copy All Component Files** from the artifacts I'm providing into `src/components/` folder

10. **Copy App.jsx** into `src/` folder

11. **Run the Project**
```bash
npm run dev
```

12. **Open Browser**
```
http://localhost:5173
```

## Project Structure
```
lightboost-ai/
├── node_modules/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── LoginPage.jsx
│   │   ├── SignupPage.jsx
│   │   ├── EnhancerPage.jsx
│   │   ├── HistoryPage.jsx
│   │   ├── AnalyticsPage.jsx
│   │   ├── SettingsPage.jsx
│   │   └── GalleryPage.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── README.md
```

## Features
- User Authentication (Login/Signup)
- Multiple Enhancement Algorithms
- Real-time Image Processing
- Processing History
- Analytics Dashboard
- Image Gallery
- Settings Panel
- Responsive Design

## Technologies Used
- React 18
- Vite
- Tailwind CSS
- Lucide React Icons

## For Screenshots in Report
1. Take screenshots of Login/Signup pages
2. Show the main Enhancement interface
3. Demonstrate Before/After comparison
4. Show History page with processed images
5. Display Analytics dashboard
6. Show different algorithm selections

## Tips
- Use different images for screenshots
- Show various parameter adjustments
- Demonstrate all navigation options
- Capture mobile responsive views

---

## QUICK COPY-PASTE SETUP (5 Minutes)

### Step 1: Create Project (Copy-Paste in Terminal)
```bash
mkdir lightboost-ai && cd lightboost-ai
npm init -y
npm install react react-dom lucide-react
npm install -D vite @vitejs/plugin-react tailwindcss autoprefixer postcss
mkdir -p src/components
```

### Step 2: Create Configuration Files

**Create `vite.config.js` in root:**
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
```

**Create `tailwind.config.js` in root:**
```javascript
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: {} },
  plugins: [],
}
```

**Create `postcss.config.js` in root:**
```javascript
export default {
  plugins: { tailwindcss: {}, autoprefixer: {} },
}
```

**Create `index.html` in root:**
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>LightBoost AI</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

**Create `src/index.css`:**
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

**Create `src/main.jsx`:**
```javascript
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

### Step 3: Copy All Component Files
Now copy these files from the artifacts:
- `App.jsx` → Put in `src/` folder
- `Navbar.jsx` → Put in `src/components/` folder
- `LoginPage.jsx` → Put in `src/components/` folder
- `SignupPage.jsx` → Put in `src/components/` folder
- `EnhancerPage.jsx` → Put in `src/components/` folder
- `HistoryPage.jsx` → Put in `src/components/` folder
- `AnalyticsPage.jsx` → Put in `src/components/` folder
- `GalleryPage.jsx` → Put in `src/components/` folder
- `SettingsPage.jsx` → Put in `src/components/` folder

### Step 4: Run the Project
```bash
npm run dev
```

Then open `http://localhost:5173` in your browser!

---

## SCREENSHOT GUIDE FOR REPORT

### 1. Login/Signup Screenshots
- Take clean login page screenshot
- Take signup page screenshot
- Show validation if needed

### 2. Main Enhancement Interface
- Upload a dark/low-light image
- Show different algorithms selected
- Show parameter sliders at different values
- Capture before/after comparison view

### 3. History Page
- Process 3-4 different images
- Take screenshot showing all processed images in history
- Show individual history card with details

### 4. Analytics Dashboard
- Process multiple images with different algorithms
- Take screenshot showing statistics
- Show algorithm usage chart
- Show processing trends

### 5. Navigation & Features
- Show navbar with all options
- Show mobile responsive view
- Show settings page
- Show gallery page

---

## TROUBLESHOOTING

**If npm install fails:**
```bash
npm cache clean --force
npm install
```

**If Tailwind CSS not working:**
Make sure `index.css` has the @tailwind directives and is imported in `main.jsx`

**If components not found:**
Check that all files are in correct folders:
- `src/App.jsx`
- `src/components/*.jsx`

**If port 5173 is busy:**
```bash
npm run dev -- --port 3000
```
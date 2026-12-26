import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'

import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
// git init
// git add .
// git commit -m "Initial commit"
// git branch -M main
// git remote add origin YOUR_GITHUB_REPOSITORY_URL
// git push -u origin main


// Whenever you make changes later
// You don't need to repeat everything above. Just run:
// git add .
// git commit -m "Updated project"
// git push








// Command	Purpose
// git status	Check changed files
// git add .	Prepare all changes
// "git commit -m ""message"""	Save changes
// git push	Upload changes
// git pull	Download latest changes
// git branch	View branches
// git log --oneline	View commit history
// git remote -v	View connected repositories
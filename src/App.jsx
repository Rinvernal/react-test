import { useState } from 'react'
import './App.css'

function App() {
  const [showContacts, setShowContacts] = useState(false)
  const [isDarkMode, setIsDarkMode] = useState(false)

  return (
  <div className={`container ${isDarkMode ? 'dark-mode' : ''}`}>
    <div className={`card ${isDarkMode ? 'dark-card' : ''}`}>
      
      <div className="theme-toggle-wrapper">
        <label className="switch">
          <input 
            type="checkbox" 
            onChange={() => setIsDarkMode(!isDarkMode)} 
            checked={isDarkMode}
          />
          <span className="slider round">
            <span className="icon">{isDarkMode ? '🌙' : '☀️'}</span>
          </span>
        </label>
      </div>

      <div className="avatar">RW</div>
      <h1>Rinvernal</h1>
      <p className="role">Fullstack Developer</p>

      <button onClick={() => setShowContacts(!showContacts)}>
        {showContacts ? 'hide contacts' : 'show contacts'}
      </button>

      {showContacts && (
        <div className="contacts">
          <p>📧 rinvernal@gmail.com</p>
          <p>📱 @telegram_rinvernal</p>
          <div className="skils">
             <div className="avatar1">skils</div>
             <p className="skils-t">Fullstack, React, JS</p>
          </div>
        </div>
      )}
    </div>
  </div>
)
}

export default App

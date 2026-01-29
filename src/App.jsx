import { useState } from 'react'
import './App.css'

function App() {
  const [showContacts, setShowContacts] = useState(false)

  return (
    <div className="container">
      <div className="card">
        {/* Місце для фото */}
        <div className="avatar">RW</div> 
        
        <h1>Name</h1>
        <p className="role">Fullstack Developer</p>

        {/* Кнопка, яка змінює стан на протилежний */}
        <button onClick={() => setShowContacts(!showContacts)}>
          {showContacts ? 'hide contacts' : 'show contacts'}
        </button>

        {/* Блок, який з'являється лише якщо showContacts === true */}
        {showContacts && (
          <div className="contacts">
            <p>📧 rinvernal@gmail.com</p>
            <p>📱 @telegram_rinvernal</p>
            <div className="skils"><div className="avatar1">skils</div><p className='skils-t'>Fullstack, React, JS</p></div>
            
          </div>
        )}

      </div>
    </div>
  )
}

export default App

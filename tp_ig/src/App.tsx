// src/App.tsx

import { useState } from 'react'
import type { AppView, Post } from './Types'
import Header from './components/header/Header'
//import Sidebar from './components/Sidebar/Sidebar'
import './App.css'

function App() {
  const [vistaActual, setVistaActual] = useState<AppView>('feed')
  const [postSeleccionado, setPostSeleccionado] = useState<Post | null>(null)

  console.log(postSeleccionado, setPostSeleccionado)

  return (
    <div className="app">
      <Header  />

  {/*    <main className="app__main">
        <Sidebar currentView={vistaActual} onNavigate={setVistaActual} />

        {vistaActual === 'feed' && (
          <p style={{ color: 'white', paddingTop: '80px' }}>Feed acá</p>
        )}
        {vistaActual === 'profile' && (
          <p style={{ color: 'white', paddingTop: '80px' }}>Profile acá</p>
        )}
      </main>
  */}
    </div>
  )
}

export default App
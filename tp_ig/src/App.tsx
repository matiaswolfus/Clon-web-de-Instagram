// src/App.tsx

import { useState } from 'react'
import type { AppView, Post } from './Types'
import Header from './components/header/Header'
import Sidebar from './components/SideBar/SideBar'
import Stories from './components/Stories/Stories'
import Feed from './components/Feed/Feed'
import './App.css'
import PostModal from './components/PostModal/PostModal'


function App() {
  const [vistaActual, setVistaActual] = useState<AppView>('feed')
  const [postSeleccionado, setPostSeleccionado] = useState<Post | null>(null)

  return (
    <div className="app">
      <Header />

      <main className="app__main">
        <Sidebar vistaActual={vistaActual} alNavegar={setVistaActual} />

        <div className="contenido-feed">
          {vistaActual === 'feed' && (
            <> {/* las llavecitas son para que se vea al costado del sidebar */}
              <Stories />
              <Feed
                postSeleccionado={postSeleccionado}
                alSeleccionarPost={setPostSeleccionado}
              />
            </>
          )}
          {vistaActual === 'profile' && (
            <p style={{ color: 'white' }}>Profile acá</p>
          )}
          {postSeleccionado && (
            <PostModal
              post={postSeleccionado}
              alCerrar={() => setPostSeleccionado(null)}
            />  
     )}
        </div>
      </main>
    </div>
  )
}

export default App
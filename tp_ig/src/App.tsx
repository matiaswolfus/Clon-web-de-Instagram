// src/App.tsx

import { useState } from 'react'
import type { AppView, Post } from './Types'
import Header from './components/header/Header'
//import Feed from './components/Feed/Feed'
//import Profile from './components/Profile/Profile'
import './App.css'

function App() {
  const [currentView, setCurrentView] = useState<AppView>('feed')
  const [selectedPost, setSelectedPost] = useState<Post | null>(null)

  return (
    <div className="app">
      <Header onNavigate={setCurrentView} currentView={currentView} />
      
   
    </div>
  )
}

export default App
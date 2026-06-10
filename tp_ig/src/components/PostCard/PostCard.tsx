// src/components/PostCard/PostCard.tsx

import { useState } from 'react'
import type { Post } from '../../Types'
import './PostCard.css'

interface PropiedadesPostCard {
  post: Post
  alClickear: () => void
}

function PostCard({ post, alClickear }: PropiedadesPostCard) {
  const [DiMegusta, setDiMegusta] = useState(post.liked)
  const [cantidadLikes, setCantidadLikes] = useState(post.likes)

  const toggleLike = (e: React.MouseEvent) => {
    e.stopPropagation() //quedate acá, no subas más es el stop propagation
    if (DiMegusta) {
      setCantidadLikes(cantidadLikes - 1)
    } else {
      setCantidadLikes(cantidadLikes + 1)
    }
    setDiMegusta(!DiMegusta)
  }

  return (
    <div className="post-card" onClick={alClickear}>
      <div className="post-card__imagen-container">
        <img
          src={post.imageUrl}
          alt={post.caption}
          className="post-card__imagen"
        />
        <div className="post-card__overlay">
          <div className="post-card__usuario">
            <img src={post.userAvatar} alt={post.username} className="post-card__avatar" />
            <span className="post-card__username">{post.username}</span>
          </div>
          <div className="post-card__acciones">
            <button
              className={`post-card__btn ${DiMegusta ? 'post-card__btn--activo' : ''}`}
              onClick={toggleLike}
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={DiMegusta ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" width="20" height="20">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
              <span>{cantidadLikes.toLocaleString()}</span>
            </button>

            <button className="post-card__btn">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            </button>

            <button className="post-card__btn">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PostCard
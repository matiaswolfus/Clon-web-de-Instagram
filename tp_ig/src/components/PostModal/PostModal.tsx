// src/components/PostModal/PostModal.tsx

import { useState } from 'react'
import type { Post } from '../../Types'
import './PostModal.css'

const comentariosSimulados = [
                                //servicio que genera fotos de perfil de personas aleatorias lo del avatar
  { id: '1', username: '@gato_felix', avatar: 'https://i.pravatar.cc/150?img=11', text: '¡Qué hermoso! 😍', date: 'hace 2h' },
  { id: '2', username: '@michilandia', avatar: 'https://i.pravatar.cc/150?img=12', text: 'Me encanta esta foto 🐾', date: 'hace 3h' },
  { id: '3', username: '@luna_cat', avatar: 'https://i.pravatar.cc/150?img=13', text: 'Demasiado adorable 💕', date: 'hace 5h' },
  { id: '4', username: '@mr_whiskers', avatar: 'https://i.pravatar.cc/150?img=14', text: 'El mejor gato del mundo 🌍', date: 'hace 6h' },
]

interface PropiedadesPostModal {
  post: Post
  alCerrar: () => void
}

function PostModal({ post, alCerrar }: PropiedadesPostModal) {
  const [megusta, setMegusta] = useState(post.liked)
  const [cantidadLikes, setCantidadLikes] = useState(post.likes)
  const [comentarios, setComentarios] = useState(comentariosSimulados) //hice para agregar comentarios, asi era algo funcional
  const [nuevoComentario, setNuevoComentario] = useState('')

    const publicarComentario = () => {
  if (!nuevoComentario.trim()) return
  const nuevo = {
    id: Date.now().toString(),
    username: '@facu.peri',
    avatar: 'https://i.pravatar.cc/150?img=12',
    text: nuevoComentario,
    date: 'ahora'
  }
  setComentarios([...comentarios, nuevo])
  setNuevoComentario('')
}


   const toggleLike = (e: React.MouseEvent) => {
    e.stopPropagation() //quedate acá, no subas más es el stop propagation
    if (megusta) {
      setCantidadLikes(cantidadLikes - 1)
    } else {
      setCantidadLikes(cantidadLikes + 1)
    }
    setMegusta(!megusta)
  }

  return (
    <div className="modal__fondo" onClick={alCerrar}>
      <div className="modal__contenedor" onClick={(e) => e.stopPropagation()}>

        <div className="modal__imagen-container">
          <img
            src={post.imageUrl}
            alt={post.caption}
            className="modal__imagen"
          />
        </div>

        <div className="modal__panel">

          <div className="modal__header">
            <div className="modal__usuario">
              <img src={post.userAvatar} alt={post.username} className="modal__avatar" />
              <span className="modal__username">{post.username}</span>
            </div>
            <button className="modal__cerrar" onClick={alCerrar}>✕</button>
          </div>

          <div className="modal__caption">
            <img src={post.userAvatar} alt={post.username} className="modal__avatar" />
            <div>
              <span className="modal__username">{post.username}</span>
              <span className="modal__texto"> {post.caption}</span>
              <p className="modal__fecha">{post.date}</p>
            </div>
          </div>

          <div className="modal__comentarios">
            {comentarios.map((item) => (
                <div key={item.id} className="modal__comentario">
                    <img src={item.avatar} alt={item.username} className="modal__avatar" />
                    <div>
                    <span className="modal__username">{item.username}</span>
                    <span className="modal__texto"> {item.text}</span>
                    <p className="modal__fecha">{item.date}</p>
                    </div>
                </div>
            ))}
          </div>

          <div className="modal__acciones">
            <div className="modal__botones">
              <button
                className={`modal__btn ${megusta ? 'modal__btn--activo' : ''}`}
                onClick={toggleLike}
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={megusta ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" width="24" height="24">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </button>

              <button className="modal__btn">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="24" height="24">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </button>

              <button className="modal__btn">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="24" height="24">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </button>
            </div>
            <p className="modal__likes">{cantidadLikes.toLocaleString()} likes</p>
          </div>

          <div className="modal__input-container">
                <input type="text" placeholder="Agregá un comentario..." className="modal__input" value={nuevoComentario} onChange={(e) => setNuevoComentario(e.target.value)}/>
                <button className="modal__publicar" disabled={!nuevoComentario.trim()} onClick={publicarComentario}>
                Publicar
                </button>
          </div>

        </div>
      </div>
    </div>
  )
}

export default PostModal
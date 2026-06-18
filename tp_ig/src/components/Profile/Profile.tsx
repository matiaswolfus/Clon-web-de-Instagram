// src/components/Profile/Profile.tsx

import { useState, useEffect } from 'react'
import axios from 'axios'
import type { Post, CatImage } from '../../Types'
import { loggedUser } from '../../Data/user'
import './Profile.css'

const API_KEY = 'live_1sjXXMpMcnXCgItiXjPhYi8JNTOnsZjf6SPxKcdYrmjrXwWJqH2svKhEvYymsWB9'

interface PropiedadesProfile {
  alSeleccionarPost: (post: Post) => void
}

function Profile({ alSeleccionarPost }: PropiedadesProfile) {
  const [postsPerfil, setPostsPerfil] = useState<Post[]>([])

  useEffect(() => {
    const fetchPostsPerfil = async () => {
      const respuesta = await axios.get('https://api.thecatapi.com/v1/images/search', {
        params: {
          limit: 6,
          api_key: API_KEY
        }
      })

      const postsMapeados: Post[] = respuesta.data.map((imagen: CatImage) => ({
        id: imagen.id,
        imageUrl: imagen.url,
        width: imagen.width,
        height: imagen.height,
        username: loggedUser.username,
        userAvatar: loggedUser.avatar,
        caption: 'Mi gato 🐱',
        likes: Math.floor(Math.random() * 3000) + 50,
        liked: false,
        date: '2024-06-10',
        comments: []
      }))

      setPostsPerfil(postsMapeados)
    }

    fetchPostsPerfil()
  }, [])

  return (
    <div className="profile">

      {/* Cabecera del perfil */}
      <div className="profile__header">
        <img src={loggedUser.avatar} alt={loggedUser.username} className="profile__avatar" />

        <div className="profile__info">
          <div className="profile__top">
            <h2 className="profile__username">{loggedUser.username}</h2>
            <button className="profile__editar">Editar perfil</button>
          </div>

          <div className="profile__stats">
            <span><strong>{loggedUser.postsCount}</strong> publicaciones</span>
            <span><strong>{loggedUser.followersCount.toLocaleString()}K</strong> seguidores</span>
            <span><strong>{loggedUser.followingCount.toLocaleString()}K</strong> seguidos</span>
          </div>

          <h3 className="profile__nombre">{loggedUser.fullName}</h3>
          <p className="profile__bio">{loggedUser.bio}</p>
        </div>
      </div>

      {/* Grilla de publicaciones */}
      <div className="profile__grid">
        {postsPerfil.map((post) => (
          <div
            key={post.id}
            className="profile__post"
            onClick={() => alSeleccionarPost(post)}
          >
            <img src={post.imageUrl} alt={post.caption} className="profile__post-imagen" />
          </div>
        ))}
      </div>

    </div>
  )
}

export default Profile
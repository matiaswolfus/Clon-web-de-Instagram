// src/components/Feed/Feed.tsx

import { useState, useEffect } from 'react'
import axios from 'axios'
import type { Post, CatImage } from '../../Types'
import PostCard from '../PostCard/PostCard'
import './Feed.css'

const API_KEY = 'live_1sjXXMpMcnXCgItiXjPhYi8JNTOnsZjf6SPxKcdYrmjrXwWJqH2svKhEvYymsWB9'

const usernames = [
  '@gato_felix', '@michilandia', '@gatito_lindo', '@mr_whiskers',
  '@luna_cat', '@simba_real', '@nala_gatita', '@tom_cat',
  '@whiskers_pro', '@michi_rey'
]

const captions = [
  '¡El sol de la tarde es mi favorito! 🌅',
  'Lunes de siesta obligatoria 😴',
  'Nadie me entiende como mi almohada 🐾',
  'El mundo sería mejor con más gatos 🌍',
  'Me desperté hermoso, como siempre ✨',
  'Ocupado siendo adorable 🐱',
  'No me molesten, estoy pensando 🤔',
  'Hoy tampoco tengo ganas de nada 😌',
  'La vida es corta, duerme más 💤',
  'Soy pequeño pero poderoso 💪'
]

interface PropiedadesFeed {
  postSeleccionado: Post | null
  alSeleccionarPost: (post: Post) => void
}

function Feed({ postSeleccionado, alSeleccionarPost }: PropiedadesFeed) {
  const [posts, setPosts] = useState<Post[]>([])

  useEffect(() => {
    const fetchPosts = async () => {
      const respuesta = await axios.get('https://api.thecatapi.com/v1/images/search', {
        params: {
          limit: 10,
          api_key: API_KEY
        }
      })

      const postsMapeados: Post[] = respuesta.data.map((imagen: CatImage, indice: number) => ({
        id: imagen.id,
        imageUrl: imagen.url,
        width: imagen.width,
        height: imagen.height,
        username: usernames[indice],
        userAvatar: `https://i.pravatar.cc/150?img=${indice + 1}`,
        caption: captions[indice],
        likes: Math.floor(Math.random() * 5000) + 100,
        liked: false,
        date: '2024-06-10',
        comments: []
      }))

      setPosts(postsMapeados)
    }

    fetchPosts()
  }, [])

  console.log(postSeleccionado)

  return (
    <div className="feed">
      <h2 className="feed__titulo">TRENDING</h2>
      <div className="feed__grid">
        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            alClickear={() => alSeleccionarPost(post)}
          />
        ))}
      </div>
    </div>
  )
}

export default Feed
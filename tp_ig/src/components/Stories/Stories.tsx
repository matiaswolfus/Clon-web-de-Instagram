import { useState, useEffect } from 'react'
import axios from 'axios'
import type { CatImage } from '../../Types'
import './Stories.css'

const API_KEY = 'live_1sjXXMpMcnXCgItiXjPhYi8JNTOnsZjf6SPxKcdYrmjrXwWJqH2svKhEvYymsWB9'

//hice un const de nombres para que los mapee
const nombresUsuarios = [
  '@gato_felix',
  '@michilandia',
  '@gatito_lindo',
  '@mr_whiskers',
  '@luna_cat',
  '@simba_real',
  '@nala_gatita',
  '@tom_cat'
]

function Stories() {
  const [historias, setHistorias] = useState<CatImage[]>([])

    useEffect(() => {
    const fetchHistorias = async () => {
        const respuesta = await axios.get('https://api.thecatapi.com/v1/images/search', {
        params: {
            limit: 8,
            api_key: API_KEY
        }
        })
        setHistorias(respuesta.data)
    }

    fetchHistorias()
    }, [])

  return (
    <div className="stories">
      <h2 className="stories__titulo">STORİES</h2>
      <div className="stories__lista">
        {historias.map((historia, indice) => (
          <div key={historia.id} className="stories__item">
            <div className="stories__circulo">
              <img
                src={historia.url}
                alt="story"
                className="stories__imagen"
              />
            </div>
            <span className="stories__username">{nombresUsuarios[indice]}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Stories
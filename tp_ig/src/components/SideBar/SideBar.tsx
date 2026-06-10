
import type { AppView } from '../../Types'
import { loggedUser } from '../../Data/user'
import './Sidebar.css'

interface PropiedadesSidebar {
    //NO SABIAMOS BIEN COMO USAR INTERFACE ASI QUE NOS AYUDAMOS CON IA - CHATGPT
  vistaActual: AppView
  alNavegar: (vista: AppView) => void
}

function Sidebar({ vistaActual, alNavegar }: PropiedadesSidebar) {
  return (
    <aside className="sidebar">

      {/* ACA GENERAMOS CON IA - CLAUDE - PARA TODO EL TEMA DEL HTML Y CSS */}
      <div className="sidebar__perfil">
        <img
          src={loggedUser.avatar}
          alt={loggedUser.username}
          className="sidebar__avatar"
        />
        <h3 className="sidebar__nombre">{loggedUser.fullName}</h3>
        <p className="sidebar__username">@{loggedUser.username}</p>

        <div className="sidebar__stats">
          <div className="sidebar__stat">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
              <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
            </svg>
            <span>{loggedUser.followersCount}K</span>
          </div>
          <div className="sidebar__stat">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
            <span>{loggedUser.followingCount}K</span>
          </div>
        </div>
      </div>

      {/* Navegación */ }
      <nav className="sidebar__nav">
        <button
          className={`sidebar__nav-item ${vistaActual === 'feed' ? 'sidebar__nav-item--activo' : ''}`}
          onClick={() => alNavegar('feed')}
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="22" height="22">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
          <span>Home</span>
        </button>

        <button className="sidebar__nav-item">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="22" height="22">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <span>Explore</span>
        </button>

        <button className="sidebar__nav-item">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="22" height="22">
            <rect x="2" y="2" width="20" height="20" rx="2" />
            <polygon points="10 8 16 12 10 16 10 8" />
          </svg>
          <span>Reels</span>
        </button>

        <button className="sidebar__nav-item">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="22" height="22">
            <rect x="2" y="3" width="20" height="14" rx="2" />
            <line x1="8" y1="21" x2="16" y2="21" />
            <line x1="12" y1="17" x2="12" y2="21" />
          </svg>
          <span>IGTV</span>
        </button>

        <button
          className={`sidebar__nav-item ${vistaActual === 'profile' ? 'sidebar__nav-item--activo' : ''}`}
          onClick={() => alNavegar('profile')}
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="22" height="22">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
          <span>Notification</span>
        </button>
      </nav>

    </aside>
  )
}

export default Sidebar
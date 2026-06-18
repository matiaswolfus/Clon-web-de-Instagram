"# Clon-web-de-Instagram" 

Trabajo práctico que consiste en una réplica visual de Instagram, utilizando imágenes de gatos obtenidas desde The Cat API en lugar de fotos reales.

## Autores

- Matías Wolfus
- Facundo Peri

## Diseño de Figma utilizado

[Instagram Modern Web Design – Community](https://www.figma.com/design/TTNE1wmchdicfaywK2yrtx/İnstagram-Modern-Web-Design--Community-)

## Organización del proyecto

El proyecto está dividido por componentes, cada uno en su propia carpeta junto con su archivo CSS correspondiente:

Decidimos separar cada componente en su propia carpeta con su CSS para mantener el proyecto ordenado y que cada parte de la interfaz tenga su propio archivo de estilos, sin mezclar todo en un solo CSS global.

## Componentes y su responsabilidad

**Header**: barra superior fija con el logo, el buscador y los íconos de configuración, cámara, mensajes y el botón de "New Post". No maneja estado ni recibe props, solo es presentacional.

**Sidebar**: panel izquierdo con la foto del usuario logueado, sus estadísticas (seguidores/seguidos) y el menú de navegación. Permite cambiar entre la vista de feed y la de perfil.

**Stories**: fila de historias en la parte superior del feed. Hace su propio fetch a The Cat API para mostrar imágenes circulares de gatos.

**Feed**: contenedor del feed principal. Hace el fetch a The Cat API, transforma cada imagen en un objeto `Post` con datos simulados (username, caption, likes, fecha) y renderiza un `PostCard` por cada publicación.

**PostCard**: representa una sola publicación dentro del feed. Recibe el post por props y maneja su propio estado de "like" de forma local.

**PostModal**: se abre al clickear cualquier publicación (desde el feed o desde el perfil). Muestra la imagen ampliada, el caption, los comentarios simulados, y permite escribir y publicar un comentario nuevo.

**Profile**: vista del perfil del usuario logueado. Hace su propio fetch a The Cat API (independiente del feed) para mostrar una grilla de 6 publicaciones propias, junto con la información del usuario.

Decidimos componentizar de esta manera porque cada pieza de la interfaz tiene una responsabilidad clara y separada: el Header no necesita saber nada del estado de la app, el Sidebar solo necesita la vista actual para marcar el ítem activo, y tanto el Feed como el Profile manejan su propio fetch de forma independiente para no acoplar la lógica de un componente con otro.

## Comunicación entre componentes (props)

El estado global (`vistaActual` y `postSeleccionado`) vive en `App.tsx` y se distribuye hacia abajo mediante props:

- `Sidebar` recibe `vistaActual` y `alNavegar` para poder cambiar la vista activa.
- `Feed` y `Profile` reciben `alSeleccionarPost` para poder abrir el modal cuando se clickea una publicación.
- `PostCard` recibe el objeto `post` completo y una función `alClickear` para notificar al Feed cuál publicación fue seleccionada.
- `PostModal` recibe el `post` seleccionado y una función `alCerrar` para volver a `null` el estado y cerrar la ventana.

## Hooks utilizados

- **useState**: para manejar la vista actual (feed/perfil), la publicación seleccionada, los posts obtenidos de la API, el estado de "like" de cada publicación y los comentarios del modal.
- **useEffect**: para disparar el fetch a The Cat API apenas se monta cada componente (`Stories`, `Feed` y `Profile`), sin que se repita en cada render.

## Consumo de la API

Se utilizó **The Cat API** mediante **Axios**, haciendo `GET` a `https://api.thecatapi.com/v1/images/search` con distintos límites de imágenes según el componente (8 para Stories, 10 para el Feed, 6 para el Profile).

## Visualización individual de publicaciones

Se resolvió mediante un **modal** (`PostModal`). Al clickear cualquier publicación, se guarda el post en el estado `postSeleccionado` de `App.tsx`, lo que dispara la apertura del modal. El modal muestra la imagen ampliada, el username, el caption, la cantidad de likes (interactiva), comentarios simulados y un input para agregar comentarios nuevos. Al clickear afuera del modal o en el botón de cerrar, `postSeleccionado` vuelve a `null` y el modal se cierra.

## Perfil de usuario emulado

No se implementó login ni registro. Los datos del usuario logueado están hardcodeados en `Data/user.ts` y se muestran tanto en el Sidebar como en la vista de Profile. Esto incluye nombre de usuario, nombre completo, foto de perfil, biografía, cantidad de publicaciones, seguidores y seguidos. El perfil también incluye un botón visual de "Editar perfil" sin funcionalidad real, y una grilla de 6 publicaciones propias obtenidas desde The Cat API.

## Estados para la selección de publicaciones

El estado `postSeleccionado` (de tipo `Post | null`) vive en `App.tsx`. Cuando es `null`, no se muestra ningún modal. Cuando contiene un objeto `Post`, se renderiza el `PostModal` con esa información. Este mismo estado es compartido tanto por el Feed como por el Profile, permitiendo abrir el modal desde cualquiera de las dos vistas.

## Cómo ejecutar el proyecto

```bash
git clone https://github.com/matiaswolfus/Clon-web-de-Instagram
cd Clon-web-de-Instagram/tp_ig
npm install
npm run dev
```

El proyecto va a estar disponible en `http://localhost:5173`

## Repositorio

[https://github.com/matiaswolfus/Clon-web-de-Instagram](https://github.com/matiaswolfus/Clon-web-de-Instagram)
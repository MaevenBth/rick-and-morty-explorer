# Rick and Morty Explorer 🚀


## Descripción del proyecto

Rick and Morty Explorer es una aplicación web desarrollada en React que permite consultar y visualizar información de personajes de la serie Rick and Morty mediante el consumo de una API REST.

La aplicación obtiene los datos directamente desde la API oficial y permite al usuario buscar personajes por nombre, filtrarlos según su estado, visualizar información detallada y cargar más personajes dinámicamente.


## Tecnologías utilizadas

- React
- JavaScript
- Vite
- CSS3
- API REST de Rick and Morty


## Funcionalidades principales

La aplicación cuenta con las siguientes funcionalidades:

- Consulta de personajes mediante una API REST.
- Visualización de imagen, nombre, estado, especie y género de cada personaje.
- Buscador de personajes por nombre.
- Filtro por estado:
  - Alive (Vivo)
  - Dead (Muerto)
  - Unknown (Desconocido)
- Indicador de carga mientras se obtienen los datos.
- Manejo de errores en caso de fallos en la consulta.
- Visualización de información adicional de cada personaje.
- Carga dinámica de más personajes mediante paginación.
- Diseño adaptable para diferentes tamaños de pantalla.


## Organización del proyecto

La aplicación fue desarrollada utilizando componentes independientes y reutilizables.


```
src
│
├── components
│   ├── CharacterCard.jsx
│   ├── CharacterList.jsx
│   ├── CharacterDetails.jsx
│   ├── SearchBar.jsx
│   ├── Filter.jsx
│   ├── Loading.jsx
│   ├── ErrorMessage.jsx
│   └── EmptyMessage.jsx
│
├── App.jsx
└── App.css
```


## Consumo de API REST

La aplicación utiliza la API pública de Rick and Morty:

https://rickandmortyapi.com/api/character


Los datos obtenidos desde la API son utilizados para generar dinámicamente las tarjetas de personajes.


## Uso de Hooks de React


### useState

El hook `useState` fue utilizado para manejar los diferentes estados de la aplicación, entre ellos:

- Lista de personajes obtenidos.
- Página actual para cargar más información.
- Estado de carga.
- Mensajes de error.
- Texto de búsqueda.
- Filtro por estado.
- Personaje seleccionado para mostrar detalles.


Ejemplo:

```javascript
const [characters, setCharacters] = useState([]);
```


### useEffect

El hook `useEffect` fue utilizado para controlar el ciclo de vida del componente y ejecutar la consulta a la API cuando la aplicación inicia o cuando cambia la página solicitada.


Ejemplo:

```javascript
useEffect(() => {

    fetchCharacters();

}, [page]);
```


## Componentes principales


### CharacterCard

Componente encargado de mostrar la información básica de cada personaje mediante una tarjeta.


### CharacterList

Componente encargado de renderizar la lista de personajes obtenidos desde la API.


### CharacterDetails

Permite visualizar información adicional del personaje seleccionado.


### SearchBar y Filter

Permiten realizar búsquedas y filtrar personajes según los criterios seleccionados por el usuario.


## Diseño de la aplicación

La interfaz fue diseñada utilizando CSS personalizado, implementando:

- Diseño responsive.
- Tarjetas con animaciones.
- Colores inspirados en la serie Rick and Morty.
- Estados visuales mediante colores.
- Panel de detalles interactivo.


## Conclusiones

El desarrollo de esta aplicación permitió aplicar conceptos fundamentales de React como la creación de componentes reutilizables, manejo de estados mediante hooks y consumo de servicios REST.

Además, permitió comprender la importancia de organizar correctamente un proyecto frontend, separando responsabilidades entre componentes y gestionando diferentes estados de la aplicación como carga, errores y filtrado de información.


## Autor
Victoria Elizabeth Borja Paredes :3


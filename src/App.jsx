import Saludo from "./components/Saludo.jsx"
import Tarjetica from "./components/Tarjeticas.jsx"
import doom from "./assets/doom.jfif"
import joker from "./assets/joker.jfif"
import sid from "./assets/sid.jfif"
import "./App.css"

function App() {
  return (<>
    <div>App</div>
    <Tarjetica nombre="Doom" descripcion="creó linux" imagen={doom} />
    <Tarjetica nombre="Joker" descripcion="creó el Joker" imagen={joker} />
    <Tarjetica nombre="Sid" descripcion="creó el Sid" imagen={sid} />
  </>
  )
}
/*
Ejercicio: Tarjetas de perfiles usando componentes y props

Crear una interfaz con varias tarjetas.

Cada tarjeta debe mostrar:

Imagen
Nombre
Rol o profesión
Botón simple

Ejemplo:

Joel → Developer
Ana → Diseñadora
Carlos → QA
*/


export default App
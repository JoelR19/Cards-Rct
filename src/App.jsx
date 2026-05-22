import Saludo from "./components/Saludo.jsx"
import Tarjetica from "./components/Tarjeticas.jsx"
import doom from "./assets/doom.jfif"
import joker from "./assets/joker.jfif"
import sid from "./assets/sid.jfif"
import "./App.css"

function App() {

  const personajes = [{
    nombre: "Doom",
    descripcion: "creó linux",
    imagen: doom
  }, 
  {nombre: "Joker",
   descripcion: "es un villano",
   imagen: joker
  },
  {nombre: "Sid",
   descripcion: "es un personaje de toy story",
   imagen: sid
  }]

  function saludar(nombre){
    alert("Hola "+ nombre)
  }

  return (<>
    <div>App</div>
    {personajes.map((personaje)=>{
      return <>  <Tarjetica nombre={personaje.nombre} descripcion={personaje.descripcion}
       imagen={personaje.imagen}   />
       <button onClick={()=>saludar(personaje.nombre)}>Saludar</button>
       </>
    })}
  </>
  )
}


/*Ejercicio: Tarjetas de perfiles usando componentes y props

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
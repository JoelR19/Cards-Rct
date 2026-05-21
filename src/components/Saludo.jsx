
function Saludo({nombre, ciudad}) {
  return (
    <div className="saludo">
      <div className="saludo-badge">👋</div>
      <div className="saludo-content">
        <h2 className="saludo-name">Hola {nombre}!</h2>
        <h3 className="saludo-city">Vives en {ciudad}</h3>
      </div>
    </div>
  )
}

export default Saludo
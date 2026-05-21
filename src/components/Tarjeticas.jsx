
function Tarjeticas({nombre, descripcion, imagen}) {
  return (
    <div className="card">
      <img src={imagen} alt={nombre} className="card-img" />
      <div className="card-body">
        <h2 className="card-title">{nombre}</h2>
        <p className="card-desc">{descripcion}</p>
        <button className="card-btn">Ver perfil</button>
      </div>
    </div>
  )
}

export default Tarjeticas
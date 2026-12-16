import { useState } from 'react'
import { Link } from 'react-router-dom'

const statusFilters = [
  { id: 'todos', label: 'Todos' },
  { id: 'pendientes', label: 'Pendientes' },
  { id: 'jugando', label: 'Jugando' },
  { id: 'completados', label: 'Completados' },
]

function Collection() {
  const [activeStatus, setActiveStatus] = useState('todos')

  return (
    <div className="container">
      <header className="d-flex flex-column flex-md-row align-items-md-end justify-content-between gap-3 mb-4">
        <div>
          <span className="badge nintentrack-badge mb-2">
            <i className="bi bi-collection me-1" aria-hidden="true"></i>
            Tu biblioteca personal
          </span>
          <h1 className="display-5 fw-bold mb-2">Mi Colección</h1>
          <p className="lead text-body-secondary mb-0">
            Gestiona tus juegos guardados y sigue el progreso de cada aventura.
          </p>
        </div>
        <Link to="/explorar" className="btn btn-primary align-self-start align-self-md-end">
          <i className="bi bi-plus-lg me-2" aria-hidden="true"></i>
          Añadir juegos
        </Link>
      </header>

      <section className="card border-0 shadow-sm" aria-labelledby="collection-title">
        <div className="card-header bg-white border-bottom p-3 p-md-4">
          <h2 id="collection-title" className="h5 fw-bold mb-3">
            Filtrar por estado
          </h2>
          <div className="nav nav-pills flex-wrap gap-2" aria-label="Estados de la colección">
            {statusFilters.map((filter) => (
              <button
                type="button"
                className={`nav-link${activeStatus === filter.id ? ' active' : ''}`}
                aria-pressed={activeStatus === filter.id}
                onClick={() => setActiveStatus(filter.id)}
                key={filter.id}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
        <div className="card-body text-center p-5">
          <i
            className="bi bi-inbox display-4 text-primary d-block mb-3"
            aria-hidden="true"
          ></i>
          <h3 className="h5 fw-bold">Tu colección está esperando</h3>
          <p className="text-body-secondary col-md-8 mx-auto mb-4">
            Cuando añadas juegos desde el catálogo, podrás organizarlos por
            estado y consola Nintendo desde esta vista.
          </p>
          <Link to="/explorar" className="btn btn-outline-primary">
            <i className="bi bi-search me-2" aria-hidden="true"></i>
            Descubrir juegos
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Collection

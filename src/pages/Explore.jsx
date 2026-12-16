const nintendoConsoles = [
  'Nintendo Switch',
  'Nintendo 3DS',
  'Wii U',
  'Wii',
  'Nintendo DS',
  'GameCube',
  'Game Boy Advance',
  'Nintendo 64',
  'Super Nintendo',
  'Nintendo Entertainment System',
]

function Explore() {
  const handleSubmit = (event) => {
    event.preventDefault()
  }

  return (
    <div className="container">
      <header className="mb-4">
        <span className="badge nintentrack-badge mb-2">
          <i className="bi bi-joystick me-1" aria-hidden="true"></i>
          Catálogo Nintendo
        </span>
        <h1 className="display-5 fw-bold mb-2">Explorar juegos</h1>
        <p className="lead text-body-secondary mb-0">
          Busca nuevos títulos y filtra el catálogo por tu consola favorita.
        </p>
      </header>

      <section className="card border-0 shadow-sm mb-4" aria-label="Búsqueda de juegos">
        <div className="card-body p-4">
          <form role="search" onSubmit={handleSubmit}>
            <div className="row g-3 align-items-end">
              <div className="col-12 col-lg-8">
                <label htmlFor="explore-search" className="form-label fw-semibold">
                  Buscar por título
                </label>
                <div className="input-group">
                  <span className="input-group-text bg-white">
                    <i className="bi bi-search" aria-hidden="true"></i>
                  </span>
                  <input
                    type="search"
                    className="form-control"
                    id="explore-search"
                    name="search"
                    placeholder="Ej. The Legend of Zelda"
                  />
                  <button type="submit" className="btn btn-primary">
                    Buscar
                  </button>
                </div>
              </div>
              <div className="col-12 col-lg-4">
                <label htmlFor="console-filter" className="form-label fw-semibold">
                  Consola Nintendo
                </label>
                <select
                  className="form-select"
                  id="console-filter"
                  name="console"
                  defaultValue="all"
                >
                  <option value="all">Todas las consolas</option>
                  {nintendoConsoles.map((consoleName) => (
                    <option value={consoleName} key={consoleName}>
                      {consoleName}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </form>
        </div>
      </section>

      <section aria-labelledby="catalog-title">
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
          <h2 id="catalog-title" className="h4 fw-bold mb-0">
            Catálogo de juegos
          </h2>
          <span className="badge text-bg-light border p-2">RAWG API</span>
        </div>
        <div className="card nintentrack-welcome shadow-sm">
          <div className="card-body text-center p-5">
            <i
              className="bi bi-controller display-4 text-primary d-block mb-3"
              aria-hidden="true"
            ></i>
            <h3 className="h5 fw-bold">El catálogo está a punto de llegar</h3>
            <p className="text-body-secondary col-md-8 mx-auto mb-0">
              Aquí aparecerán los juegos obtenidos de RAWG API, con su
              información y las consolas Nintendo en las que están disponibles.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Explore

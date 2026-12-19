function App() {
  return (
    <div className="site">
      <header className="header">
        <a className="logo" href="#">La Cocina</a>
        <nav aria-label="Navegación principal">
          <a href="#menu">Menú</a>
          <a href="#nosotros">Nosotros</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="intro">Comida casera, todos los días</p>
            <h1>Buen alimento,<br />sin complicaciones.</h1>
            <p className="description">
              Preparamos platos sencillos con ingredientes frescos y recetas
              que saben a casa.
            </p>
            <a className="order-link" href="#menu">Ver el menú</a>
          </div>
          <div className="hero-image" role="img" aria-label="Plato de comida fresca"></div>
        </section>

        <section className="menu-section" id="menu">
          <div className="section-heading">
            <p>Hoy en la cocina</p>
            <h2>Algunos favoritos</h2>
          </div>

          <div className="menu-grid">
            <article className="dish">
              <div className="dish-photo dish-photo-one" role="img" aria-label="Ensalada fresca"></div>
              <div className="dish-info">
                <h3>Ensalada de temporada</h3>
                <span>$12.000</span>
              </div>
              <p>Verduras frescas, queso y aderezo de limón.</p>
            </article>

            <article className="dish">
              <div className="dish-photo dish-photo-two" role="img" aria-label="Pasta con verduras"></div>
              <div className="dish-info">
                <h3>Pasta de la casa</h3>
                <span>$18.000</span>
              </div>
              <p>Pasta fresca, tomate, albahaca y aceite de oliva.</p>
            </article>

            <article className="dish">
              <div className="dish-photo dish-photo-three" role="img" aria-label="Pollo con verduras"></div>
              <div className="dish-info">
                <h3>Pollo al horno</h3>
                <span>$20.000</span>
              </div>
              <p>Pollo jugoso con papas y vegetales de temporada.</p>
            </article>
          </div>
        </section>

        <section className="about" id="nosotros">
          <p>Nos gusta cocinar despacio y atender a cada persona como si estuviera en casa.</p>
        </section>
      </main>

      <footer id="contacto">
        <p>La Cocina · Calle 10 # 25-40</p>
        <p>Abierto de martes a domingo, 12:00 - 21:00</p>
      </footer>
    </div>
  )
}

export default App

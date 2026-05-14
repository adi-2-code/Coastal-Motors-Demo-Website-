import '../styles/Features.css'

function Features () {
  return (
    <div className="features-page-wrapper">
      
      {/* SECTION 1: CORVETTE */}
      <section className="features-section corvette-bg">
        <div className="features-content">
          <h1>The Vintage Performance Icon: 1972 Chevrolet Corvette Stingray</h1>
          <p>Command the asphalt with ultimate 1970s American muscle supremacy. 
             Features classic chrome bumpers and an aggressive stance. Powered by a V8 engine.</p>
        </div>
      </section>

      {/* SECTION 2: LANDMASTER */}
      <section className="features-section landmaster-bg">
        <div className="features-content">
          <h1>The Regal Heritage Cruiser: Hindustan Landmaster</h1>
          <p>Own a rare piece of motoring history. Features a striking bulbous silhouette, 
             rounded fenders, deep chrome grille accents, and classic luxury bench seating.</p>
        </div>
      </section>

      {/* SECTION 3: MAZDA RX7 */}
      <section className="features-section rx7-bg">
        <div className="features-content">
          <h1>The JDM Legend: Mazda RX-7</h1>
          <p>Unleash high-revving motorsport engineering. Driven by the twin-turbocharged 
             13B rotary engine with iconic pop-up headlights and track precision.</p>
        </div>
      </section>

    </div>
  )
}

export default Features

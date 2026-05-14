import '../styles/Pricing.css'

function Pricing() {
  return (
    <section className="pricing-section">
      <div className="pricing-container">
        <h1 className="section-title">Membership Pricing</h1>
        <div className="pricing-grid">
          
          <div className="price-card">
            <h3>Ghost Tier</h3>
            <p className="price">$0<span>/mo</span></p>
            <p>Access to our completely non-existent community channels.</p>
            <button className="price-btn">Get Started</button>
          </div>

          <div className="price-card active-card">
            <h3>Enthusiast</h3>
            <p className="price">$49<span>/mo</span></p>
            <p>Theoretical track priority and digital wallpapers.</p>
            <button className="price-btn">Join Now</button>
          </div>

          <div className="price-card">
            <h3>Collector</h3>
            <p className="price">$149<span>/mo</span></p>
            <p>VIP access to imaginary coastal highway cruise events.</p>
            <button className="price-btn">Go Pro</button>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Pricing

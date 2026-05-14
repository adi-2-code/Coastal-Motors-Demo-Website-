import '../styles/Blog.css'

function Blog() {
  return (
    <section className="blog-section">
      <div className="blog-container">
        <h1 className="blog-main-title">Coastal Chronicles</h1>
        <div className="blog-grid">

          <article className="blog-card">
            <div className="blog-text">
              <h2>Why the 1972 Corvette Stingray Remains Unmatched</h2>
              <p>Diving deep into the Coke-bottle styling elements and muscle performance traits that crowned this era.</p>
              <a href="#" className="read-more">Read More →</a>
            </div>
          </article>

          <article className="blog-card">
            <div className="blog-text">
              <h2>The Mystery of the Rotary Engine Explained</h2>
              <p>How Mazda perfected the high-revving 13B sequential twin-turbo engine inside the legendary RX-7 FD.</p>
              <a href="#" className="read-more">Read More →</a>
            </div>
          </article>

        </div>
      </div>
    </section>
  )
}

export default Blog

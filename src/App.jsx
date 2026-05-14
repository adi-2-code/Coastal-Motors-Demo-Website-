import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Features from './pages/Features'
import Community from './pages/Community'
import Blog from './pages/Blog'
import Pricing from './pages/Pricing'
import Register from './pages/Register'
import './App.css'

function App() {
  return (
     <BrowserRouter>
      <nav>
        <Link to='/'> Home </Link>
        <Link to='/Features'> Features </Link>
        <Link to='/Community'> Community </Link>
        <Link to='/Blog'> Blog </Link>
        <Link to='/Pricing'> Pricing </Link>
        <button>
        <Link to='/register'>Register</Link>
        </button>
      </nav>

      <Routes>
        
        <Route path='/' element={
          <>
            <Home />
            <section className="hero-section">
              <button>
              <h1>DISCOVER THE POWER OF CARS!</h1>
              </button>
              <button>
              <p>Descubrir el fuerza de los autos!Te presentamos el mejor auto del mundo!</p>
              </button>
              <button>
              <Link to="/register" className="btn">Enregistrar</Link> 
              </button>
              <img src="src/assets/fone.jpg" alt="F1" />
            </section>

          </>
        } /> 
        <Route path='/Features' element = {<Features/>} /> 
        <Route path='/Community' element = {<Community/>} /> 
        <Route path='/Blog' element = {<Blog/>} />   
        <Route path='/Pricing' element = {<Pricing/>} /> 
        <Route path='/Register' element = {<Register/>} /> 
      </Routes>

       <footer>
        <div className="footer-top">
          <div className="footer-brand">
            <img src="src/assets/fsvn.jpg" alt="MI Logo" />
            <h3>COASTAL MOTORS</h3>
            <p>Copyright © 2026 COASTAL MOTORS ADINARAYAN.<br />All rights reserved</p> 
          </div>
          <div className="footer-links">
            <div>
              <h4>Company</h4>
              <ul>
                <li><a href="#">About us</a></li>
                <li><a href="#">Blog</a></li>
                <li><a href="#">Contact us</a></li>
                <li><a href="#">Pricing</a></li>
                <li><a href="#">Testimonials</a></li>
              </ul>
            </div>
            <div>
              <h4>Support</h4>
              <ul>
                <li><a href="#">Help center</a></li>
                <li><a href="#">Terms of service</a></li>
                <li><a href="#">Legal</a></li>
                <li><a href="#">Privacy policy</a></li>
                <li><a href="#">Status</a></li>
              </ul>
            </div>
            <div>
              <h4>Wanna Know more?</h4>
              <label htmlFor="email-signup" className="visually-hidden">Your email address: </label> 
              <input id="email-signup" placeholder="Your email address" type="email" /> 
            </div>
          </div>
        </div>
      </footer>
     </BrowserRouter> 
  )
}

export default App

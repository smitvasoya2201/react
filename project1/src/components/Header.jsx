function Header() {
  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main navigation">
        <a className="brand" href="#home" aria-label="React Technology home">
          <span className="brand__mark">R</span>
          <span>React<span>Tech</span></span>
        </a>
        <div className="nav-links">
          <a className="active" href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
        <a className="nav-button" href="#contact">Get in touch</a>
      </nav>
    </header>
  )
}
export default Header
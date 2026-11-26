import { Link } from 'react-router'

function LibraryHeader() {
  return (
    <header className="app-header">
      <nav className="app-nav" aria-label="Main navigation">
        <Link to="/main">Dashboard</Link>
        <Link to="/office">Office</Link>
        <Link to="/">Main</Link>
      </nav>
    </header>
  )
}

export default LibraryHeader

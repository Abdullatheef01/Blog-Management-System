import { Routes, Route, NavLink, Link } from 'react-router-dom'
import Home from './pages/Home'
import AddBlog from './pages/AddBlog'
import BlogDetail from './pages/BlogDetail'
import EditBlog from './pages/EditBlog'

const App = () => {
  return (
    <div className="app">
      <header className="navbar">
        <div className="navbar-inner">
          <Link to="/" className="logo"> ࿓BINGO</Link>
          <nav className="nav-links">
            <NavLink to="/" end><span className="material-symbols-outlined">home</span></NavLink>
            <NavLink to="/add"><span className="material-symbols-outlined">add_circle</span></NavLink>
          </nav>
        </div>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<AddBlog />} />
          <Route path="/blog/:id" element={<BlogDetail />} />
          <Route path="/edit/:id" element={<EditBlog />} />
        </Routes>
      </main>

      <footer className="footer">© 2026 Bingo Blogging Site</footer>
    </div>
  )
}

export default App

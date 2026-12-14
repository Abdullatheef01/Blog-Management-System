import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axios'
import BlogCard from '../components/BlogCard'

const Home = () => {
  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    api
      .get('/blog')
      .then((res) => setBlogs(res.data))
      .catch(() => setError('Blog cannot load try any later'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <>
      <section className="hero">
        <h1>For you ›</h1>
        
      </section>

      {loading && <p className="center-msg">Loading...</p>}
      {error && <div className="error-box">{error}</div>}

      {!loading && !error && blogs.length === 0 && (
        <div className="center-msg">
          
          <Link to="/add" className="btnHome">There is No Blog are Existing...</Link>
        </div>
      )}

      <div className="grid">
        {blogs.map((blog) => (
          <BlogCard key={blog.id} blog={blog} />
        ))}
      </div>
    </>
  )
}

export default Home

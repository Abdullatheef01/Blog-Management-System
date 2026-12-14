import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import api from '../api/axios'

const BlogDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [blog, setBlog] = useState(null)
  const [blogs, setBlogs] = useState([])
  const [error, setError] = useState('')
  const [navigationError, setNavigationError] = useState('')

  useEffect(() => {
    setBlog(null)
    setError('')
    setNavigationError('')

    api
      .get('/blog/' + id)
      .then((res) => setBlog(res.data))
      .catch((err) =>
        setError(err.response?.status === 404 ? 'Indha blog illa' : 'Blog load aagala')
      )

    api
      .get('/blog')
      .then((res) => setBlogs(res.data))
      .catch(() => setNavigationError('Next/Back blogs load aagala'))
  }, [id])

  const handleDelete = async () => {
    if (!window.confirm('Indha blog ah delete pannanuma?')) return
    try {
      await api.delete('/blog/' + id)
      navigate('/', { replace: true })
    } catch (err) {
      setError('Delete aagala')
    }
  }

  if (error) {
    return (
      <div className="center-msg">
        <h2>{error}</h2>
        <Link to="/" className="btn">Home ku po</Link>
      </div>
    )
  }

  if (!blog) return <p className="center-msg">Loading...</p>

  const date = new Date(blog.publish_data).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'long', year: 'numeric',
  })
  const currentIndex = blogs.findIndex((item) => String(item.id) === id)
  const previousBlog = currentIndex >= 0 ? blogs[currentIndex + 1] : null
  const nextBlog = currentIndex > 0 ? blogs[currentIndex - 1] : null

  return (
    <>
      <Link to="/" className="back-link">
        <span className="material-symbols-outlined" aria-hidden="true">arrow_back</span>
        Back to home
      </Link>
      <article className="detail">
        <img src={blog.image} alt={blog.title} />
        <div className="detail-body">
          <div className="detail-meta">
            <span className="card-date">{date}</span>
            <div className="detail-actions">
              <Link
                to={'/edit/' + blog.id}
                className="detail-icon-btn"
                aria-label="Edit blog"
                title="Edit blog"
              >
                <span className="material-symbols-outlined" aria-hidden="true">edit</span>
              </Link>
              <button
                className="detail-icon-btn detail-delete-btn"
                onClick={handleDelete}
                aria-label="Delete blog"
                title="Delete blog"
              >
                <span className="material-symbols-outlined" aria-hidden="true">delete</span>
              </button>
            </div>
          </div>
          <h1>{blog.title}</h1>
          <p className="detail-text">{blog.description}</p>
        </div>
      </article>
      <nav className="detail-pagination" aria-label="Blog navigation">
        {previousBlog ? (
          <Link className="detail-nav-btn" to={'/blog/' + previousBlog.id}>
            <span className="material-symbols-outlined" aria-hidden="true">arrow_back</span>
            Back
          </Link>
        ) : (
          <span className="detail-nav-btn" aria-disabled="true">
            <span className="material-symbols-outlined" aria-hidden="true">arrow_back</span>
            Back
          </span>
        )}
        {nextBlog ? (
          <Link className="detail-nav-btn" to={'/blog/' + nextBlog.id}>
            Next
            <span className="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
          </Link>
        ) : (
          <span className="detail-nav-btn" aria-disabled="true">
            Next
            <span className="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
          </span>
        )}
      </nav>
      {navigationError && <p className="navigation-error">{navigationError}</p>}
    </>
  )
}

export default BlogDetail

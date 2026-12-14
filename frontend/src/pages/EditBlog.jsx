import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import api from '../api/axios'
import BlogForm from '../components/BlogForm'

const EditBlog = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [blog, setBlog] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    api
      .get('/blog/' + id)
      .then((res) => setBlog(res.data))
      .catch(() => setError('Blog load aagala'))
  }, [id])

  const handleUpdate = async (formData) => {
    await api.put('/blog/' + id, formData)
    navigate('/blog/' + id)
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

  return (
    <BlogForm
      heading="Edit Blog"
      submitLabel="Update"
      initial={blog}
      onSubmit={handleUpdate}
    />
  )
}

export default EditBlog

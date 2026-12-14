import { useNavigate } from 'react-router-dom'
import api from '../api/axios'
import BlogForm from '../components/BlogForm'

const AddBlog = () => {
  const navigate = useNavigate()

  const handleAdd = async (formData) => {
    await api.post('/blog', formData)
    navigate('/')
  }

  return (
    <BlogForm
      heading="Add New Blog"
      submitLabel="Publish"
      requireImage
      onSubmit={handleAdd}
    />
  )
}

export default AddBlog

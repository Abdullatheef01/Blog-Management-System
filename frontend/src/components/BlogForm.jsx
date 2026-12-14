import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

// Add and Edit rendukkum ore form
const BlogForm = ({ heading, submitLabel, initial, requireImage, onSubmit }) => {
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [publishData, setPublishData] = useState('')
  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')


  useEffect(() => {
    if (!initial) return
    setTitle(initial.title)
    setDescription(initial.description)
    setPublishData(new Date(initial.publish_data).toLocaleDateString('en-CA'))
    setPreview(initial.image)
  }, [initial])

  const handleImage = (e) => {
    const file = e.target.files[0]
    if (!file) return
    setImage(file)
    setPreview(URL.createObjectURL(file))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (requireImage && !image) {
      setError('Please Select Image')
      return
    }

    const formData = new FormData()
    formData.append('title', title)
    formData.append('description', description)
    formData.append('publish_data', publishData)
    if (image) formData.append('image', image)

    try {
      setSaving(true)
      await onSubmit(formData)
    } catch (err) {
      setError(err.response?.data?.message || 'Something wrong Try again')
      setSaving(false)
    }
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h1>{heading}</h1>

      {error && <div className="error-box">{error}</div>}

      <div className="field">
        <label htmlFor="title">Title</label>
        <input id="title" type="text" maxLength={150} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Blog title" />
      </div>

      <div className="field">
        <label htmlFor="description">Description</label>
        <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Blog content ezhudhunga..." />
      </div>

      <div className="field">
        <label htmlFor="date">Publish date</label>
        <input id="date" type="date" value={publishData} onChange={(e) => setPublishData(e.target.value)} />
      </div>

      <div className="field">
        <label htmlFor="image">Image (jpg, png, webp, max 2 MB)</label>
        <input id="image" type="file" accept="image/jpeg,image/png,image/webp" onChange={handleImage} />
        {preview && <img className="preview" src={preview} alt="preview" />}
      </div>

      <div className="form-actions">
        <button className="btn" type="submit" disabled={saving}>
          {saving ? 'Saving...' : submitLabel}
        </button>
        <button className="btn btn-outline" type="button" onClick={() => navigate(-1)}>
          Cancel
        </button>
      </div>
    </form>
  )
}

export default BlogForm

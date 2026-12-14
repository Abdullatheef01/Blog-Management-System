require('dotenv').config()
const express = require('express')
const cors = require('cors')
const db = require('./db')
const upload = require('./upload')
const { cloudinary, extractPublicId } = require('./cloudinary')

const app = express()

if (!process.env.FRONTEND_URL) {
  throw new Error('FRONTEND_URL must be set')
}

app.use(cors({ origin: process.env.FRONTEND_URL }))
app.use(express.json())

const uploadImage = (buffer) =>
  new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: 'blogs', resource_type: 'image' },
      (error, result) => {
        if (error) return reject(error)
        if (!result) return reject(new Error('Cloudinary returned no upload result'))
        resolve(result)
      }
    )
    stream.end(buffer)
  })

const deleteCloudinaryImage = async (imageUrl) => {
  const publicId = extractPublicId(imageUrl)
  if (!publicId) {
    if (imageUrl && !imageUrl.startsWith('http')) {
      console.warn('Skipping Cloudinary deletion for a legacy local image reference')
      return
    }
    throw new Error('Could not extract Cloudinary public ID from image URL')
  }

  const result = await cloudinary.uploader.destroy(publicId)
  if (result.result !== 'ok' && result.result !== 'not found') {
    throw new Error(`Cloudinary image deletion failed: ${result.result}`)
  }
}

// MySQL test
db.query('SELECT 1')
  .then(() => console.log('mysql connected'))
  .catch((err) => console.log(err))

// GET all blogs
app.get('/api/blog', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM blogs ORDER BY id DESC')
    res.json(rows)
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: error.message })
  }
})

// GET single blog
app.get('/api/blog/:id', async (req, res) => {
  try {
    const id = req.params.id
    const [rows] = await db.query('SELECT * FROM blogs WHERE id = ?', [id])
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Blog not found' })
    }
    res.json(rows[0])
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// POST add blog
app.post('/api/blog', upload.single('image'), async (req, res) => {
  let uploadedImage
  try {
    const { title, description, publish_data } = req.body

    if (!title || !description || !publish_data) {
      return res.status(400).json({ message: 'All fields required' })
    }
    if (!req.file) {
      return res.status(400).json({ message: 'Image required' })
    }

    uploadedImage = await uploadImage(req.file.buffer)
    const [result] = await db.query(
      'INSERT INTO blogs (title, description, image, publish_data) VALUES (?, ?, ?, ?)',
      [title, description, uploadedImage.secure_url, publish_data]
    )

    res.status(201).json({ message: 'Blog added', id: result.insertId })
  } catch (error) {
    if (uploadedImage?.public_id) {
      try {
        await cloudinary.uploader.destroy(uploadedImage.public_id)
      } catch (cleanupError) {
        console.error('Failed to clean up uploaded Cloudinary image:', cleanupError)
      }
    }
    console.error('Failed to create blog:', error)
    res.status(500).json({ message: error.message })
  }
})

app.put('/api/blog/:id', upload.single('image'), async (req, res) => {
  let uploadedImage
  try {
    const id = req.params.id
    const { title, description, publish_data } = req.body

    if (!title || !description || !publish_data) {
      return res.status(400).json({ message: 'All fields required' })
    }

    const [rows] = await db.query('SELECT image FROM blogs WHERE id = ?', [id])
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Blog not found' })
    }

    let image = rows[0].image
    if (req.file) {
      uploadedImage = await uploadImage(req.file.buffer)
      image = uploadedImage.secure_url
    }

    await db.query(
      'UPDATE blogs SET title = ?, description = ?, image = ?, publish_data = ? WHERE id = ?',
      [title, description, image, publish_data, id]
    )

    if (uploadedImage) {
      try {
        await deleteCloudinaryImage(rows[0].image)
      } catch (cleanupError) {
        console.error('Blog updated, but old Cloudinary image cleanup failed:', cleanupError)
        return res.status(500).json({ message: 'Blog updated, but old image cleanup failed' })
      }
    }

    res.json({ message: 'Blog updated!' })
  } catch (error) {
    if (uploadedImage?.public_id) {
      try {
        await cloudinary.uploader.destroy(uploadedImage.public_id)
      } catch (cleanupError) {
        console.error('Failed to clean up replacement Cloudinary image:', cleanupError)
      }
    }
    console.error('Failed to update blog:', error)
    res.status(500).json({ message: error.message })
  }
})

app.delete('/api/blog/:id', async (req, res) => {
  try {
    const id = req.params.id

    const [rows] = await db.query('SELECT image FROM blogs WHERE id = ?', [id])
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Blog not found' })
    }

    try {
      await deleteCloudinaryImage(rows[0].image)
    } catch (cleanupError) {
      console.error('Cloudinary image cleanup failed; blog was not deleted:', cleanupError)
      return res.status(500).json({ message: 'Image cleanup failed; blog was not deleted' })
    }

    await db.query('DELETE FROM blogs WHERE id = ?', [id])
    res.json({ message: 'Blog deleted' })
  } catch (error) {
    console.error('Failed to delete blog:', error)
    res.status(500).json({ message: error.message })
  }
})

// multer errors (only images / size) inga varum
app.use((err, req, res, next) => {
  res.status(400).json({ message: err.message })
})

app.listen(process.env.PORT, () => console.log('Server is running..'))

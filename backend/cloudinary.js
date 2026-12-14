require('dotenv').config()
const { v2: cloudinary } = require('cloudinary')

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

const extractPublicId = (imageUrl) => {
  let url
  try {
    url = new URL(imageUrl)
  } catch {
    return null
  }

  if (
    url.hostname !== 'res.cloudinary.com' &&
    !/^res-\d+\.cloudinary\.com$/.test(url.hostname)
  ) {
    return null
  }

  const segments = url.pathname.split('/').filter(Boolean)
  const uploadIndex = segments.indexOf('upload')
  if (uploadIndex === -1) return null

  const publicIdSegments = segments.slice(uploadIndex + 1)
  const versionIndex = publicIdSegments.findIndex((segment) => /^v\d+$/.test(segment))
  if (versionIndex !== -1) publicIdSegments.splice(0, versionIndex + 1)
  if (publicIdSegments.length === 0) return null

  const lastSegmentIndex = publicIdSegments.length - 1
  const extensionIndex = publicIdSegments[lastSegmentIndex].lastIndexOf('.')
  if (extensionIndex > 0) {
    publicIdSegments[lastSegmentIndex] = publicIdSegments[lastSegmentIndex].slice(0, extensionIndex)
  }

  return publicIdSegments.map(decodeURIComponent).join('/')
}

module.exports = { cloudinary, extractPublicId }

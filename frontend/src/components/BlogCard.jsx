import { Link } from 'react-router-dom'

const BlogCard = ({ blog }) => {
  const date = new Date(blog.publish_data).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric',
  })

  return (
    <article className="card">
      <img src={blog.image} alt={blog.title} />
      <div className="card-body">
        <span className="card-date">{date}</span>
        <h2 className="card-title">{blog.title}</h2>
        <p className="card-text">
          {blog.description.length > 110 ? blog.description.slice(0, 110) + '...' : blog.description}
        </p>
        <Link to={'/blog/' + blog.id} className="card-link">Read more →</Link>
      </div>
    </article>
  )
}

export default BlogCard

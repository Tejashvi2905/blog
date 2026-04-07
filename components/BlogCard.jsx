import { FaTrash, FaEdit } from "react-icons/fa";

function BlogCard({ blog, index, blogs, setBlogs, setEditIndex }) {
  const handleDelete = () => {
    const updated = blogs.filter((_, i) => i !== index);
    setBlogs(updated);
  };

  const handleEdit = () => {
    setEditIndex(index);
  };

  return (
    <div className="col-md-4">
      <div className="card p-3 mb-3">
        <h5>{blog.title}</h5>
        <p>{blog.desc}</p>

        <button className="btn btn-warning me-2" onClick={handleEdit}>
          <FaEdit /> Edit
        </button>

        <button className="btn btn-danger" onClick={handleDelete}>
          <FaTrash /> Delete
        </button>
      </div>
    </div>
  );
}

export default BlogCard;
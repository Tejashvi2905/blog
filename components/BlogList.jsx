import BlogCard from "./BlogCard";

function BlogList({ blogs, setBlogs, setEditIndex }) {
  return (
    <div className="container mt-4">
      <h4>All Blogs</h4>
      <div className="row">
        {blogs.map((blog, index) => (
          <BlogCard
            key={index}
            blog={blog}
            index={index}
            blogs={blogs}
            setBlogs={setBlogs}
            setEditIndex={setEditIndex}
          />
        ))}
      </div>
    </div>
  );
}

export default BlogList;
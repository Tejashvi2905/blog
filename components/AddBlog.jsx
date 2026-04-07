import { useState } from "react";

function AddBlog({ blogs, setBlogs }) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !desc) return alert("Fill all fields");

    const newBlog = { title, desc };
    setBlogs([...blogs, newBlog]);

    setTitle("");
    setDesc("");
  };

  return (
    <div className="container mt-4">
      <h4>Add Blog</h4>
      <form onSubmit={handleSubmit}>
        <input
          className="form-control mb-2"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="form-control mb-2"
          placeholder="Description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        ></textarea>

        <button className="btn btn-primary">Add Blog</button>
      </form>
    </div>
  );
}

export default AddBlog;
import { useState } from "react";
import Header from "./components/Header";
import AddBlog from "./components/AddBlog";
import BlogList from "./components/BlogList";
import Footer from "./components/Footer";

function App() {
  const [blogs, setBlogs] = useState([]);

  return (
    <>
      <Header />
      <AddBlog blogs={blogs} setBlogs={setBlogs} />
      <BlogList blogs={blogs} setBlogs={setBlogs} />
      <Footer />
    </>
  );
}

export default App;
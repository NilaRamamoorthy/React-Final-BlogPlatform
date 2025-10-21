import React, { useState } from "react";
import BlogCard from "../components/BlogCard";

export default function Home() {
  const [blogs, setBlogs] = useState([
    { id: 1, title: "My First Blog", content: "This is the first blog content." },
    { id: 2, title: "Another Blog", content: "Some content here..." }
  ]);

  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      {blogs.map((blog) => (
        <BlogCard key={blog.id} blog={blog} />
      ))}
    </div>
  );
}

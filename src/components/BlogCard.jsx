import React from "react";
import { Link } from "react-router-dom";

export default function BlogCard({ blog }) {
  return (
    <div className="bg-white shadow rounded p-4 flex flex-col">
      <h2 className="text-xl font-bold mb-2">{blog.title}</h2>
      <p className="mb-2">{blog.content.substring(0, 100)}...</p>
      <Link to={`/edit/${blog.id}`} className="text-blue-500 hover:underline">
        Edit
      </Link>
    </div>
  );
}

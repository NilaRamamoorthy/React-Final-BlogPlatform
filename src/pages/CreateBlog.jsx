import React from "react";
import BlogForm from "../components/BlogForm";
import { useNavigate } from "react-router-dom";

export default function CreateBlog() {
  const navigate = useNavigate();

  const handleSubmit = (data) => {
    console.log("New Blog:", data);
    navigate("/"); // redirect to home after "creating"
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Create Blog</h2>
      <BlogForm onSubmit={handleSubmit} />
    </div>
  );
}

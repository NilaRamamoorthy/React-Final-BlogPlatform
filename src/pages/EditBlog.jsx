import React from "react";
import BlogForm from "../components/BlogForm";
import { useParams, useNavigate } from "react-router-dom";

export default function EditBlog() {
  const { id } = useParams();
  const navigate = useNavigate();

  const initialData = { title: `Blog ${id}`, content: `Content for blog ${id}` };

  const handleSubmit = (data) => {
    console.log("Updated Blog:", data);
    navigate("/"); // redirect to home
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Edit Blog {id}</h2>
      <BlogForm onSubmit={handleSubmit} initialData={initialData} />
    </div>
  );
}

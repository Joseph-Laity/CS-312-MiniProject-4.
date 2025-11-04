import React, { useState } from "react";

function BlogPostForm({ onPostCreated }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:3000/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
        credentials: "include",
      });

      const data = await res.json();
      if (res.ok && data.success) {
        onPostCreated({ ...data.post, title, body: content });
        setTitle("");
        setContent("");
      } else {
        setError(data.message || "Failed to create post");
      }
    } catch (err) {
      setError("Error connecting to server");
      console.error(err);
    }
  };

  return (
    <div style={{ marginBottom: 20 }}>
      <h2>Create Post</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          style={{ width: "100%", marginBottom: 10, padding: 5 }}
        />
        <textarea
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
          style={{ width: "100%", marginBottom: 10, padding: 5 }}
        />
        <button type="submit">Post</button>
      </form>
    </div>
  );
}

export default BlogPostForm;

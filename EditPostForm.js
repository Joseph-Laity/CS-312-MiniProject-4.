// frontend/src/EditPostForm.js
import React, { useState } from "react";

function EditPostForm({ post, onCancel, onPostUpdated }) {
  const [title, setTitle] = useState(post.title);
  const [content, setContent] = useState(post.body);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`http://localhost:3000/posts/${post.blog_id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
        credentials: "include",
      });

      const data = await res.json();

      if (res.ok && data.success) {
        // Update the post in App.js
        onPostUpdated({ ...post, title, body: content, date_created: new Date().toISOString() });
      } else {
        setError(data.message || "Failed to update post");
      }
    } catch (err) {
      setError("Error connecting to server");
      console.error(err);
    }
  };

  return (
    <div>
      <h2>Edit Post</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <div>
          <label>Title:</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Content:</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
            rows={6}
            style={{ width: "100%" }}
          />
        </div>

        <button type="submit">Save Changes</button>
        <button type="button" onClick={onCancel} style={{ marginLeft: "10px" }}>
          Cancel
        </button>
      </form>
    </div>
  );
}

export default EditPostForm;

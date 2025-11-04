import React from "react";

function PostList({ posts, currentUser, onEdit, onDelete }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return isNaN(date) ? "Invalid Date" : date.toLocaleString();
  };

  return (
    <div>
      {posts.length === 0 ? (
        <p>No posts yet</p>
      ) : (
        posts.map((post) => (
          <div
            key={post.blog_id}
            style={{
              border: "1px solid #ccc",
              padding: 10,
              marginBottom: 10,
              borderRadius: 5,
              background: "#f9f9f9",
            }}
          >
            <h3>{post.title}</h3>
            <p>{post.body}</p>
            <small>
              By {post.creator_name} on {formatDate(post.date_created)}
            </small>
            <div style={{ marginTop: 10 }}>
              {currentUser.user_id === post.creator_user_id && (
                <>
                  <button
                    onClick={() => onEdit(post)}
                    style={{ marginRight: 5 }}
                  >
                    Edit
                  </button>
                  <button onClick={() => onDelete(post.blog_id)}>Delete</button>
                </>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default PostList;

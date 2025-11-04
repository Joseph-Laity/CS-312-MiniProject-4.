import React, { useState, useEffect } from "react";
import LoginForm from "./Login";
import SignupForm from "./Signup";
import PostList from "./PostList";
import BlogPostForm from "./BlogPostForm";
import EditPostForm from "./EditPostForm";

function App() {
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [editingPost, setEditingPost] = useState(null);
  const [showSignup, setShowSignup] = useState(false);

  useEffect(() => {
    fetch("http://localhost:3000/current-user", {
      credentials: "include",
    })
      .then(res => res.json())
      .then(data => {
        if (data.user) setUser(data.user);
      });
  }, []);

  const fetchPosts = () => {
    fetch("http://localhost:3000/posts")
      .then(res => res.json())
      .then(data => {
        if (data.success) setPosts(data.posts);
      })
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleLogin = (userData) => setUser(userData);
  const handleLogout = async () => {
    await fetch("http://localhost:3000/logout", { method: "POST", credentials: "include" });
    setUser(null);
  };

  return (
    <div className="App" style={{ maxWidth: 800, margin: "0 auto", padding: 20 }}>
      <h1>Mini Blog</h1>

      {!user ? (
        showSignup ? (
          <SignupForm
            onSignupSuccess={() => setShowSignup(false)}
            switchToLogin={() => setShowSignup(false)}
          />
        ) : (
          <LoginForm
            onLogin={handleLogin}
            switchToSignup={() => setShowSignup(true)}
          />
        )
      ) : editingPost ? (
        <EditPostForm
          post={editingPost}
          onCancel={() => setEditingPost(null)}
          onPostUpdated={(updated) => {
            setPosts(posts.map(p => (p.blog_id === updated.blog_id ? updated : p)));
            setEditingPost(null);
          }}
        />
      ) : (
        <>
          <p>
            Welcome, {user.name}!{" "}
            <button onClick={handleLogout}>Logout</button>
          </p>

          <BlogPostForm
            onPostCreated={(newPost) => setPosts([newPost, ...posts])}
          />

          <PostList
            posts={posts}
            currentUser={user}
            onEdit={(post) => setEditingPost(post)}
            onDelete={async (postId) => {
              await fetch(`http://localhost:3000/posts/${postId}`, {
                method: "DELETE",
                credentials: "include",
              });
              setPosts(posts.filter(p => p.blog_id !== postId));
            }}
          />
        </>
      )}
    </div>
  );
}

export default App;

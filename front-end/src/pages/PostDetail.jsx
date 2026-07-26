import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const PostDetail = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchPostDescription = async () => {
      try {
        const res = await fetch(`http://localhost:5001/posts/${id}`);

        if (res.ok) {
          const data = await res.json();
          setPost(data); // /posts/:id returns a single object
        } else {
          console.error("Post not found.");
        }
      } catch (error) {
        console.error("Error fetching post details:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPostDescription();
  }, [id]);

  if (isLoading) {
    return <p className="text-center p-4">Loading article...</p>;
  }

  if (!post) {
    return <p className="text-center p-4">Article not found.</p>;
  }

  return (
    <article className="w-full max-w-3xl p-4">
      <Link to="/" className="text-amber-600 hover:underline">
        ← Back to home page
      </Link>
      <h1 className="text-3xl font-bold mt-4">{post.title}</h1>
      <p className="text-lg text-gray-500 mt-1">by {post.author}</p>
      <p className="mt-4 text-base leading-relaxed">{post.details}</p>
    </article>
  );
};

export default PostDetail;

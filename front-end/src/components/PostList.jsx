import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const PostList = () => {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const handleFetchPostList = async () => {
    try {
      const res = await fetch("http://localhost:5001/posts");

      if (res.ok) {
        const data = await res.json();
        //console.log(data);

        setPosts(data);
      } else {
        console.error("There is no post available.");
      }
    } catch (error) {
      console.error("Error while fetching posts from JSON server", error);
    } finally {
      setIsLoading(false);
    }
  };

  //to list posts
  useEffect(() => {
    setTimeout(() => {
      handleFetchPostList();
    }, 2000);
  }, []);

  if (!isLoading && posts.length === 0) {
    return <p className="text-center p-4">No articles yet.</p>;
  }

  if (isLoading) {
    return <p className="text-center p-4">Loading posts...</p>;
  }

  return (
    <ul className="w-full p-2">
      {posts?.map((post) => (
        <li
          key={post.id}
          className="my-2 border-b border-b-black last:border-b-0 p-3"
        >
          <h3 className="text-2xl">
            <Link to={`/posts/${post.id}`}>{post.title}</Link>
            <span className="ps-2 text-xl">by {post.author}</span>
          </h3>
          {post.description}
        </li>
      ))}
    </ul>
  );
};

export default PostList;

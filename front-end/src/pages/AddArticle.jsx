import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddArticle = () => {
  const [newPost, setNewPost] = useState({
    title: "",
    author: "",
    description: "",
    details: "",
  });

  const [isSuccess, setIsSuccess] = useState(false);

  const navigate = useNavigate();

  const handleSubmitPost = async (e) => {
    e.preventDefault(); //prevent the browser from re-loading the page

    try {
      const res = await fetch("http://localhost:5001/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newPost),
      });

      //if the server sends success as response
      if (res.ok) {
        const data = await res.json();

        console.log("Post added successfully", data);

        //reset form fields
        setNewPost({ title: "", author: "", description: "", details: "" });

        setIsSuccess(true);

        setTimeout(() => {
          setIsSuccess(false);
          navigate("/");
        }, 4000);
      }
    } catch (error) {
      console.error("Error adding post", error);
    }
  };

  return (
    <div className="w-200 mt-2.5 flex flex-col gap-4">
      <form onSubmit={handleSubmitPost} className="flex flex-col gap-4">
        <h3 className="font-bold text-3xl text-black">Create a new article</h3>

        <input
          type="text"
          value={newPost.title}
          name="post-title"
          placeholder="Post title"
          onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
          required
          className="border focus:border-black border-amber-700 rounded-xl font-normal text-xl text-black p-2"
        />

        <input
          type="text"
          value={newPost.author}
          name="post-author"
          placeholder="Author name"
          onChange={(e) => setNewPost({ ...newPost, author: e.target.value })}
          required
          className="border focus:border-black border-amber-700 rounded-xl font-normal text-xl text-black p-2"
        />

        <textarea
          value={newPost.description}
          name="post-description"
          rows={2}
          cols={10}
          placeholder="Add description"
          className="border focus:border-black border-amber-700 rounded-xl font-normal text-xl text-black p-2 resize-none"
          onChange={(e) =>
            setNewPost({ ...newPost, description: e.target.value })
          }
          required
        ></textarea>

        <textarea
          value={newPost.details}
          name="post-details"
          rows={2}
          cols={10}
          placeholder="Add details..."
          className="border focus:border-black border-amber-700 rounded-xl font-normal text-xl text-black p-2 resize-none"
          onChange={(e) => setNewPost({ ...newPost, details: e.target.value })}
          required
        ></textarea>

        <button
          type="submit"
          className="p-4 rounded-xl bg-orange-600 hover:bg-orange-700 transition-colors duration-200 text-xl text-white cursor-pointer"
        >
          Add post
        </button>
      </form>

      {isSuccess && (
        <div className="relative overflow-hidden p-4 bg-green-700 border border-green-800 rounded text-white text-xl font-normal animate-timer-bar">
          Post added successfully. You'll be redirected to the home page.
        </div>
      )}
    </div>
  );
};

export default AddArticle;

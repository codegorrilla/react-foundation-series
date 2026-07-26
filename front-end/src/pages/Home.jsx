import React from "react";
import PostList from "../components/PostList";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <section className="w-full flex flex-col gap-2 p-2">
      <button
        type="button"
        onClick={() => navigate("/add-article")}
        className="p-2 px-3 rounded bg-amber-600 font-bold text-xl text-white text-center cursor-pointer self-end"
      >
        Add article
      </button>
      <PostList />
    </section>
  );
};

export default Home;

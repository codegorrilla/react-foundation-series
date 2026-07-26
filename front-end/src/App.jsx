import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./pages/Layout";
import Home from "./pages/Home";
import Register from "./pages/Register";
import PostDetail from "./pages/PostDetail";
import AddArticle from "./pages/AddArticle";

//Import my account pages and layout
import AccountLayout from "./pages/account/AccountLayout";
import MyAccountInfo from "./pages/account/MyAccountInfo";
import MyPostList from "./pages/account/MyPostList";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" index element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/posts/:id" element={<PostDetail />} />
          <Route path="/add-article" element={<AddArticle />} />

          {/* Nest the AccountLayout inside the Main Layout */}
          <Route path="/my-account" element={<AccountLayout />}>
            <Route index element={<MyAccountInfo />} />
            <Route path="posts/:author" element={<MyPostList />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;

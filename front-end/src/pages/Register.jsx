import React, { useState } from "react";

const Register = () => {
  const [state, setState] = useState("Sign up");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    try {
      e.preventDefault(); //prevent the browser from re-loading the page
    } catch (error) {}
  };
  return (
    <section className="w-200 flex flex-col justify-start items-center min-h-screen gap-2 mt-4">
      <h2 className="text-4xl font-semibold text-white text-center m-3">
        Create account
      </h2>
      <p className="text-center text-sm mb-5">Create your account</p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3 w-full">
        <input
          type="text"
          name="full-name"
          value={name}
          placeholder="your full name"
          onChange={(e) => setName(e.target.value)}
          required
          className="bg-white border border-amber-600 rounded p-2 text-left font-normal text-xl text-black"
        />
        <input
          type="email"
          name="email"
          value={email}
          placeholder="email address"
          onChange={(e) => setEmail(e.target.value)}
          required
          className="bg-white border border-amber-600 rounded p-2 text-left font-normal text-xl text-black"
        />
        <input
          type="password"
          name="password"
          value={password}
          placeholder="password"
          onChange={(e) => setPassword(e.target.value)}
          required
          className="bg-white border border-amber-600 rounded p-2 text-left font-normal text-xl text-black"
        />

        <button
          type="submit"
          className="bg-amber-700 hover:bg-amber-800 rounded font-bold text-xl text-center text-white px-4 py-2 cursor-pointer"
        >
          Register
        </button>
      </form>
    </section>
  );
};

export default Register;

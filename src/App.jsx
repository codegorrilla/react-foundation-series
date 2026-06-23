import React from "react";
import AddTask from "./components/AddTask";

const App = () => {
  return (
    <main className="w-[900px] flex flex-col justify-center gap-2.5 items-center border border-solid border-blue-600 rounded mt-5">
      <AddTask />
    </main>
  );
};

export default App;

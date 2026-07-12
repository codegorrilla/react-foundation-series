import React from "react";

const DeleteTask = ({ deleteTask, children }) => {
  return (
    <button
      type="button"
      className="text-white hover:text-red-700 cursor-pointer p-2 transition-colors duration-200 ms-auto"
      aria-label="Delete Task"
      onClick={deleteTask}
    >
      {children}
    </button>
  );
};

export default DeleteTask;

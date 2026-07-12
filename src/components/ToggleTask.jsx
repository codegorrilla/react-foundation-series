import React from "react";

const ToggleTask = ({ text, id, isCompleted, taskStatus }) => {
  return (
    <>
      <input
        type="checkbox"
        name={text}
        title={text}
        id={id}
        checked={isCompleted}
        onChange={taskStatus}
      />
      <label
        htmlFor={id}
        className={`flex-1 ${isCompleted ? "line-through text-gray-400" : "text-sky-400"}`}
      >
        <p>{text}</p>
      </label>
    </>
  );
};

export default ToggleTask;

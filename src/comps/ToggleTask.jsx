import React from "react";

const ToggleTask = ({ text, id, isCompleted, taskStatus }) => {
  return (
    <input
      type="checkbox"
      name={text}
      title={text}
      id={id}
      checked={isCompleted}
      onChange={taskStatus}
    />
  );
};

export default ToggleTask;

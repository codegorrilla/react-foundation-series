import React from "react";

const TaskItem = ({ children }) => {
  return (
    <li className="font-normal text-2xl capitalize py-2 border-b border-solid border-blue-600 last:border-b-0 flex justify-start gap-2">
      {children}
    </li>
  );
};

export default TaskItem;

import React, { useEffect, useState } from "react";
import { FaTrash } from "@react-icons/all-files/fa/FaTrash";

const AddTask = () => {
  const [inputVal, setInputVal] = useState("");
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");

    try {
      return savedTasks ? JSON.parse(savedTasks) : [];
    } catch (error) {
      console.error("Failed to parse tasks from local storage", error);
      return [];
    }
  });

  //getting input value
  const handleInputVal = (e) => {
    setInputVal(e.target.value);
  };

  //console.log(inputVal);

  //syncing tasks to local storage whenever they changes
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  //adding task
  const handleAddtask = (e) => {
    e.preventDefault();

    const newTask = {
      id: Date.now(),
      text: inputVal,
      isChecked: false,
    };

    setTasks((prev) => [...prev, newTask]);
    localStorage.setItem("tasks", tasks);

    setInputVal("");

    //console.log(tasks);
  };

  //toggling task status
  const toggleTask = (id) => {
    setTasks((prev) => {
      return prev.map((task) =>
        task.id === id ? { ...task, isChecked: !task.isChecked } : task,
      );
    });
  };

  //deleting single task via single delete button
  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => !task.isChecked));
  };

  //toggling all tasks checked status
  const handleToggleSelectAll = () => {
    const allChecked =
      tasks.length > 0 &&
      tasks.every((task) => {
        return task.isChecked;
      });
    setTasks((prev) =>
      prev.map((task) => ({ ...task, isChecked: !allChecked })),
    );
  };

  //deleting selected tasks
  const handleDeleteSelected = () => {
    setTasks((prev) => prev.filter((task) => !task.isChecked));
  };

  //deleting all tasks
  const handleDeleteAll = () => {
    setTasks([]);
  };

  return (
    <>
      <form
        onSubmit={handleAddtask}
        className="w-auto p-10 flex justify-center items-center gap-10"
      >
        <label htmlFor="add-task" className="pt-3 font-bold">
          Add your task here:
        </label>
        <input
          id="add-task"
          type="text"
          value={inputVal}
          onChange={handleInputVal}
          className="bg-blue-700 text-white ps-3 pe-8 py-4 rounded"
        />
        <button
          type="submit"
          className="rounded p-4 bg-blue-700 cursor-pointer disabled:bg-gray-700 disabled:cursor-not-allowed"
          disabled={inputVal.trim().length < 2}
        >
          Add task
        </button>
      </form>
      {tasks.length > 0 && (
        <section className="w-[98%] border-b border-solid border-white mx-4 p-4 flex justify-between">
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="select-all"
              checked={tasks.every((task) => task.isChecked)}
              onChange={handleToggleSelectAll}
              className="cursor"
            />
            <label htmlFor="select-all">
              Select all ({tasks.filter((t) => t.isChecked).length} /{" "}
              {tasks.length})
            </label>
          </div>
          <div className="flex gap-4">
            <button
              className="px-4 py-2 bg-yellow-600 hover:bg-yellow-700 disabled:bg-gray-600 disable:cursor-not-allowed text-white font-semibold rounded transition-colors duration-200 cursor-pointer text-base"
              onClick={handleDeleteSelected}
              disabled={!tasks.some((t) => t.isChecked)}
            >
              Delete Selected
            </button>
            <button
              className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded transition-colors duration-200 cursor-pointer text-base"
              onClick={handleDeleteAll}
            >
              Delete all
            </button>
          </div>
        </section>
      )}
      <ul id="task-list" className="w-full p-4 flex flex-col gap-1.5">
        {tasks.map((task) => {
          return (
            <li
              key={task.id}
              className="font-normal text-2xl capitalize py-2 border-b border-solid border-blue-600 last:border-b-0 flex justify-start gap-2"
            >
              <input
                type="checkbox"
                id={task.id}
                name={task.text}
                title={task.text}
                checked={task.isChecked}
                onChange={() => toggleTask(task.id)}
              />
              <label
                htmlFor={task.id}
                className={`flex-1 ${task.isChecked ? "line-through text-gray-400" : "text-sky-400"}`}
              >
                <p>{task.text}</p>
              </label>
              <button
                className="text-red-500 hover:text-red-700 cursor-pointer p-2 transition-colors duration-200 ms-auto"
                aria-label="Delete Task"
                onClick={handleDeleteTask}
              >
                <FaTrash className="w-5 h-5" />
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
};

export default AddTask;

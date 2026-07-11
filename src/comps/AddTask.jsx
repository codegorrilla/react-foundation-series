import React, { useState, useEffect } from "react";
import ToggleTask from "./ToggleTask";
import { FaTrash } from "react-icons/fa";
import { IoIosClose } from "react-icons/io";
import { ToastContainer, toast } from "react-toastify";

const AddTask = () => {
  const [inputVal, setInputVal] = useState("");
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");

    try {
      return savedTasks ? JSON.parse(savedTasks) : [];
    } catch (error) {
      console.error("Failed to fetch tasks from the local storage", error);
      return [];
    }
  });
  const [searchVal, setSearchVal] = useState("");

  const notify = () => toast.error("Task can not be empty!");
  const successMsg = () => toast.success("New Task added");

  //getting the input value
  const handleInputVal = (e) => {
    setInputVal(e.target.value);
  };

  //reset input field
  const handleResetInputVal = () => {
    if (inputVal) {
      setInputVal("");
    }
  };

  //adding task
  const handleAddtask = (e) => {
    e.preventDefault();

    if (!inputVal.trim()) {
      notify();
      return;
    }

    const newTask = {
      id: Date.now(),
      text: inputVal.trim(),
      isCompleted: false,
    };

    setTasks((prevTasks) => [...prevTasks, newTask]);
    setInputVal("");
    successMsg();
  };

  //syncing tasks to localStorage whenever they changes
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  //toggling individual task status
  const handleToggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, isCompleted: !task.isCompleted } : task,
      ),
    );
  };

  //deleting individual task via respective delete button
  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  //toggling all tasks' selected tasks
  const handleToggleSelectAll = () => {
    const allCompleted =
      tasks.length > 0 && tasks.every((task) => task.isCompleted);

    setTasks((prev) =>
      prev.map((task) => {
        return { ...task, isCompleted: !allCompleted };
      }),
    );
  };

  //deleting selected tasks
  const handleDeleteSelected = () => {
    setTasks((prev) => prev.filter((task) => !task.isCompleted));
  };

  //deleting all tasks
  const handleDeleteAll = () => {
    setTasks([]);
  };

  //search task
  const handleSearchVal = (e) => {
    setSearchVal(e.target.value);

    console.log(searchVal);
  };

  return (
    <>
      {/* add task from input */}
      <form
        onSubmit={handleAddtask}
        className="w-auto p-10 flex justify-center items-center gap-5"
      >
        <fieldset className="relative">
          <input
            type="text"
            id="add-task"
            value={inputVal}
            onChange={handleInputVal}
            placeholder="add task here"
            className="bg-blue-700 text-white ps-3 pe-8 py-4 capitalize rounded-xl"
          />

          {inputVal.trim().length > 0 && (
            <button
              type="reset"
              className="absolute right-[10px] top-[15px]"
              onClick={handleResetInputVal}
            >
              <IoIosClose className="w-7 h-7 text-white" />
            </button>
          )}
        </fieldset>

        <button
          type="submit"
          className="rounded-xl p-4 bg-blue-700 cursor-pointer disabled:bg-gray-700 disabled:cursor-not-allowed capitalize"
        >
          Add task
        </button>
      </form>

      <ToastContainer
        position="top-right"
        autoClose={2500}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable={false}
        pauseOnHover
        theme="colored"
      />

      {/* task management */}
      {tasks.length > 0 && (
        <section className="w-[98%] border-b border-solid border-white mx-4 p-4 flex justify-between">
          <div className="flex-items-center gap-2">
            <input
              type="checkbox"
              name=""
              id="select-all"
              checked={tasks.every((task) => task.isCompleted)}
              onChange={handleToggleSelectAll}
              className="cursor"
            />
            <label htmlFor="select-all" className="ps-3">
              Select all tasks
            </label>
          </div>
          <div className="flex gap-4">
            {tasks.filter((task) => task.isCompleted).length > 0 ? (
              <button
                type="button"
                className="px-4 py-2 bg-yellow-600 hover:bg-yellow-700 w-auto h-[40px] opacity-100 inline-block origin-top-right transition-all duration-500"
                onClick={handleDeleteSelected}
              >
                Delete selected tasks
              </button>
            ) : (
              <button
                type="button"
                className="px-4 py-2 bg-yellow-600 w-auto h-0 opacity-0 text-[0rem] none origin-top-right transition-all duration-500"
              >
                Delete selected tasks
              </button>
            )}

            <button
              type="button"
              className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded transition-colors duration-200 cursor-pointer text-base"
              onClick={handleDeleteAll}
            >
              Delete all tasks
            </button>

            <input
              type="search"
              className="border border-white rounded p-2 capitalize"
              placeholder="search tasks"
              value={searchVal}
              onChange={handleSearchVal}
            />
          </div>
        </section>
      )}

      {/* task list */}
      <ul id="task-list" className="w-full p-4 flex flex-col gap-1.5">
        {tasks.map((task) => {
          return (
            <li
              key={task.id}
              className="font-normal text-2xl capitalize py-2 border-b border-solid border-blue-600 last:border-b-0 flex justify-start gap-2"
            >
              <ToggleTask
                text={task.text}
                id={task.id}
                isCompleted={task.isCompleted}
                taskStatus={() => handleToggleTask(task.id)}
              />
              <label
                htmlFor={task.id}
                className={`flex-1 ${task.isCompleted ? "line-through text-gray-400" : "text-sky-400"}`}
              >
                <p>{task.text}</p>
              </label>
              <button
                type="button"
                className="text-white hover:text-red-700 cursor-pointer p-2 transition-colors duration-200 ms-auto"
                aria-label="Delete Task"
                onClick={() => handleDeleteTask(task.id)}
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

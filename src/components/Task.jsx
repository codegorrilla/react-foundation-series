import React, { useState, useEffect } from "react";
import { FaTrash } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";

import AddTask from "./AddTask";
import ToggleTask from "./ToggleTask";
import ManageTasks from "./ManageTasks";
import TaskItem from "./TaskItem";
import DeleteTask from "./DeleteTask";

const Task = () => {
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
  const searchNotify = () => toast.warning("no matches found.");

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

  //syncing tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  //getting search task input value
  const handleSearchVal = (e) => {
    setSearchVal(e.target.value);
  };

  //searching /sorting out tasks
  const filteredTasks = tasks.filter((task) =>
    task.text.toLowerCase().includes(searchVal.toLowerCase()),
  );

  //showing alert message when no matches found while searching
  useEffect(() => {
    if (
      searchVal.trim() !== "" &&
      tasks.length > 0 &&
      filteredTasks.length === 0
    ) {
      searchNotify();
    }
  }, [searchVal, filteredTasks.length, tasks.length]);

  return (
    <>
      {/* add task from input */}
      <AddTask
        handleAddtask={handleAddtask}
        inputVal={inputVal}
        handleInputVal={handleInputVal}
        handleResetInputVal={handleResetInputVal}
      />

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
          <ManageTasks
            tasks={tasks}
            handleToggleSelectAll={handleToggleSelectAll}
            handleDeleteSelected={handleDeleteSelected}
            handleDeleteAll={handleDeleteAll}
            searchVal={searchVal}
            handleSearchVal={handleSearchVal}
          />
        </section>
      )}

      {/* task list */}
      <ul id="task-list" className="w-full p-4 flex flex-col gap-1.5">
        {filteredTasks.map((task) => {
          return (
            <TaskItem key={task.id}>
              <ToggleTask
                text={task.text}
                id={task.id}
                isCompleted={task.isCompleted}
                taskStatus={() => handleToggleTask(task.id)}
              />

              <DeleteTask deleteTask={() => handleDeleteTask(task.id)}>
                <FaTrash className="w-5 h-5" />
              </DeleteTask>
            </TaskItem>
          );
        })}
      </ul>
    </>
  );
};

export default Task;

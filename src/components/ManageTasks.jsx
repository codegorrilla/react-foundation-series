import React from "react";

const ManageTasks = ({
  tasks,
  handleToggleSelectAll,
  handleDeleteSelected,
  handleDeleteAll,
  searchVal,
  handleSearchVal,
}) => {
  return (
    <>
      <div className="flex-items-center gap-2">
        <input
          type="checkbox"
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
    </>
  );
};

export default ManageTasks;

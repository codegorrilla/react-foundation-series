import React from "react";
import { IoIosClose } from "react-icons/io";

const AddTask = ({
  handleAddtask,
  inputVal,
  handleInputVal,
  handleResetInputVal,
}) => {
  return (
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
  );
};

export default AddTask;

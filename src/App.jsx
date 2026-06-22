import { useState } from 'react';

const App = () => {
	const [tasks, setTasks] = useState([]);
	const [inputVal, setInputVal] = useState('');

	//console.log(inputVal);

	//add task
	const handleAddTask = (e) => {
		e.preventDefault();

		const newTask = {
			id: Date.now(),
			text: inputVal,
			isChecked: false,
		};

		if (newTask.text.trim() !== '') {
			setTasks((prev) => [...prev, newTask]);
		}

		setInputVal('');

		//console.log(newTask);
	};

	const toggleTaskStatus = (id) => {
		setTasks((prev) =>
			prev.map((task) =>
				task.id === id ? { ...task, isChecked: !task.isChecked } : task,
			),
		);
	};

	return (
		<section className='mt-4 p-2'>
			<form
				className='flex flex-wrap w-full gap-4'
				onSubmit={handleAddTask}
			>
				<label
					htmlFor='add-task'
					className='font-bold text-black pt-2'
				>
					Type below to add task
				</label>
				<input
					id='add-task'
					type='text'
					autoComplete='off'
					placeholder='Add task'
					className='border rounded black p-2'
					value={inputVal}
					onChange={(e) => setInputVal(e.target.value)}
				/>
				<button
					type='submit'
					className='w-25 rounded bg-blue-600 text-white text-center font-bold capitalize cursor-pointer'
				>
					Add
				</button>
			</form>
			<div className='my-10'>
				<div className='w-[30px] h-[30px] inline-block bg-blue-500 rounded-2xl text-white text-center'>
					{tasks.length}
				</div>{' '}
				tasks added
			</div>
			<ul
				id='task-list'
				className='w-140 mt-4'
			>
				{tasks.map((task) => {
					return (
						<li
							className='border-b border-b-solid border-b-black text-black p-1 flex items-center gap-3'
							key={task.id}
						>
							<input
								type='checkbox'
								id={task.id}
								title={task.text}
								checked={task.isChecked}
								onChange={() => toggleTaskStatus(task.id)}
							/>
							<label
								htmlFor={task.id}
								className={
									task.isChecked ? `line-through text-gray-400` : `text-black`
								}
							>
								{task.text}
							</label>
						</li>
					);
				})}
			</ul>
		</section>
	);
};

export default App;

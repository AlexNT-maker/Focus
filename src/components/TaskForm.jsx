import { useState } from "react"

export function TaskForm({ onAddTask }) {
const [text, setText] = useState('');
const [tag, setTag] = useState('Code')
const [priority, setPriority] = useState('medium');
const [blocks, setBlocks] = useState(0);
const [error, setError] = useState('');

function handleSubmit(e) {
e.preventDefault();
onAddTask({title: text.trim(), tag, priority, targetBlocks: +blocks});
setText('');
setTag('Code');
setPriority('medium')
setBlocks(0);
}

return(
    <form onSubmit={handleSubmit} className="flex flex-col 
    items-center gap-4 rounded-xl border border-[#1D1C1A] bg-white p-6 shadow-sm mx-auto px-8">
        <label htmlFor="task-title" className={labelStyle}>
              title
        </label>
            <input id="task-title"  className={inputStyle}
            type="text" value={text} name="title" onChange={e => setText(e.target.value)}
            onBlur={() => text.trim().length === 0 ? setError("Field can not be empty"): 
            setError('')} required />
            {error && (
  <span className="text-red-500 text-sm mt-1 block">
    {error}
  </span>
)}
<div className="w-full flex  gap-4">
  <div className="flex flex-col gap-1 flex-1 min-w-0 justify-center items-center">
    <label htmlFor="task-tag" className={labelStyle}>
      Choose a tag
    </label>
    <select
      id="task-tag"
      value={tag}
      onChange={e => setTag(e.target.value)}
      className={selectStyle}
    >
      <option value="Code">Code</option>
      <option value="Study">Study</option>
      <option value="Design">Design</option>
    </select>
  </div>

  <div className="flex flex-col gap-1 flex-1 min-w-0 justify-center items-center">
    <label htmlFor="task-priority" className={labelStyle}>
      Choose importance
    </label>
    <select
      id="task-priority"
      value={priority}
      onChange={e => setPriority(e.target.value)}
      className={selectStyle}
    >
      <option value="high">High</option>
      <option value="medium">Medium</option>
      <option value="low">Low</option>
    </select>
  </div>
</div>
        <label htmlFor="task-blocks" className={labelStyle}>
            Choose how many blocks of 25 minutes
        </label>
        <input type="text" inputMode="numeric" 
        min="1" value={blocks} name="blocks" id="task-blocks" className={inputNumberField}
        onChange={(e) => {
    const newValue = e.target.value;
    if (/^\d*$/.test(newValue)) {
        setBlocks(newValue);
    }
}}
         required />
        <button type="submit" disabled={text.trim().length === 0 || +blocks <= 0} className={submitButtonStyle}>
            <span className="relative z-[1] font-extrabold tracking-[4px]">submit</span>
        </button>
    </form>
)
}

const submitButtonStyle = `relative h-[50px] w-[200px] bg-black cursor-pointer
         border-2 border-[#252525] overflow-hidden rounded-[30px] text-[#ffffff]
         transition-all duration-500 ease-in-out
         hover:text-cyan-200 hover:border-0 hover:shadow-[1px_1px_200px_#252525]

         after:content-[''] after:absolute after:left-0 after:top-0
         after:h-[10px] after:w-[10px] after:rounded-[30px] after:bg-[#000]
         after:invisible after:-z-[1]
         after:transition-all after:duration-500 after:ease-in-out

         hover:after:visible hover:after:scale-[75] hover:after:translate-x-[1px]
         disabled:opacity-50 disabled:cursor-not-allowed`

const inputStyle = `bg-white px-4 py-3 outline-none w-[225px] text-[#596A95] rounded-lg border-2 
transition-colors duration-100 border-solid focus:border-[#596A95] border-[#2B3040] sm:col-span-2 `

const labelStyle = `block text-sm font-medium text-slate-700`

const inputNumberField = `bg-gray-50 border-x-0 border-gray-300 h-9 text-center text-gray-900 text-sm
focus:ring-black-500
 focus:border-black-500 block w-24 py-2.5 dark:bg-gray-700 dark:border-gray-600 
dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 `

const selectStyle = `cursor-pointer bg-white px-3 py-2 outline-none w-full text-[#596A95] rounded-lg border-2 
transition-colors duration-100 border-solid focus:border-[#596A95] border-[#2B3040] 
disabled:cursor-not-allowed disabled:opacity-50 `
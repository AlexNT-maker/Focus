import binIcon from "../assets/icons/bin.svg"

export function TaskList({tasks, onToggle, onDelete}){
return(
tasks.length === 0 ? <span className="text-center text-black">No tasks found</span>:
<ul className="list-none flex flex-col gap-3">
{tasks.map(task => 
    <li className="grid grid-cols-[auto_1fr_72px_72px_auto] 
    items-center gap-4 rounded-xl bg-white p-4 shadow-sm text-black"
     key={task.id}>
        <input type="checkbox" className="cursor-pointer" 
        checked={task.done} onChange={() => onToggle(task.id)} />
        <span className={task.done ? 'line-through text-slate-400': ''}><b>{task.title}</b></span>
        <span className="inline-flex  justify-center bg-brand-softer border 
        border-brand-subtle text-fg-brand-strong text-sm font-medium leading-none px-2 py-1 
        rounded">
            {task.tag}
         </span>
         <span className={task.priority === 'low'? 
            "bg-neutral-primary-soft text-heading text-xs text-center font-medium px-1 py-0.5 rounded" :
            task.priority === 'medium' ?
            "bg-warning-soft text-fg-warning text-xs text-center font-medium px-1 py-0.5 rounded":
            "bg-danger-soft text-fg-danger-strong text-xs text-center font-medium px-1 py-0.2 rounded"
         }>{task.priority}</span>
         <button onClick={() => onDelete(task.id)}
            className="flex justify-center items-center gap-2 w-18 h-8 cursor-pointer rounded-md shadow-2xl 
            text-white font-semibold 
            bg-gradient-to-r from-[#fb7185] via-[#e11d48] to-[#850b28] hover:shadow-xl 
            hover:shadow-red-950 hover:scale-100 duration-300 hover:from-[#be123c] hover:to-[#fb7185]"
            ><img src={binIcon} alt="Delete" className="w-4 h-4" /></button>
    </li>
 )}
</ul>
)
}
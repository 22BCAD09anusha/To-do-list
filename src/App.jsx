
import "./App.css";
import { useState, useEffect } from "react";
import Confetti from "react-confetti";

function App() {

const [task,setTask]=useState("");
const [date,setDate]=useState("");

const [dark,setDark]=useState(false);

const [tasks,setTasks]=useState(()=>{

const saved=
localStorage.getItem("tasks");

return saved
?
JSON.parse(saved)
:
[];

});

useEffect(()=>{

localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);

},[tasks]);

const completed=
tasks.filter(
t=>t.completed
).length;

const allDone=
tasks.length>0 &&
completed===tasks.length;

function addTask(){

if(
!task ||
!date
)
return;

setTasks([

...tasks,

{
text:task,
date:date,
completed:false
}

]);

setTask("");
setDate("");

}

function toggle(index){

setTasks(

tasks.map((t,i)=>

i===index

?

{
...t,
completed:
!t.completed
}

:

t

)

);

}

function deleteTask(index){

setTasks(

tasks.filter(
(_,i)=>
i!==index
)

);

}

function editTask(index){

const updated=
prompt(
"Edit task",
tasks[index].text
);

if(updated){

setTasks(

tasks.map((t,i)=>

i===index

?

{
...t,
text:updated
}

:

t

)

);

}

}

return(

<div
className={
dark
?
"container dark"
:
"container"
}
>

{

allDone

&&

<Confetti/>

}

<button

className="mode"

onClick={()=>

setDark(
!dark
)

}

>

{

dark

?

"☀"

:

"🌙"

}

</button>

<h1 className="title">

✨ My To Do

</h1>

<div className="progress">

<div

className="bar"

style={{

width:

tasks.length

?

`${(completed/tasks.length)*100}%`

:

"0%"

}}

></div>

</div>

<p>

Completed

{" "}

{completed}

/

{tasks.length}

</p>

<div
className="inputBox"
>

<input

className="input"

value={task}

placeholder="Enter task"

onChange={(e)=>

setTask(
e.target.value
)

}

/>

<input

type="date"

className="input"

min={
new Date()
.toISOString()
.split("T")[0]
}

value={date}

onChange={(e)=>

setDate(
e.target.value
)

}

/>

<button

className="add"

onClick={addTask}

>

Add

</button>

</div>

{

tasks.map(
(item,index)=>(

<div
className="card"
key={index}
>

<div>

<div

className={

item.completed

?

"completed"

:

"task"

}

>

{item.text}

</div>

<small>

📅 Due:

{" "}

{item.date}

</small>

</div>

<div>

<button
onClick={()=>
toggle(index)
}
>
✔
</button>

<button
onClick={()=>
editTask(index)
}
>
✏
</button>

<button
onClick={()=>
deleteTask(index)
}
>
🗑
</button>

</div>

</div>

)

)

}

</div>

);

}

export default App;

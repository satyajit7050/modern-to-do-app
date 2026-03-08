const input = document.getElementById("todoInput")
const addBtn = document.getElementById("addBtn")
const list = document.getElementById("todoList")

addBtn.addEventListener("click", addTodo)

input.addEventListener("keypress", function(e){
if(e.key === "Enter"){
addTodo()
}
})

function addTodo(){

const task = input.value.trim()

if(task === "") return

const li = document.createElement("li")

li.className = "flex justify-between items-center bg-slate-700 text-white px-4 py-3 rounded-lg"

li.innerHTML = `
<span>${task}</span>

<div class="flex gap-2">

<button class="complete bg-green-500 px-2 py-1 rounded">
✓
</button>

<button class="delete bg-red-500 px-2 py-1 rounded">
✕
</button>

</div>
`

list.appendChild(li)

input.value = ""

gsap.from(li,{
y:-40,
opacity:0,
duration:0.4
})

const deleteBtn = li.querySelector(".delete")
const completeBtn = li.querySelector(".complete")
const text = li.querySelector("span")

deleteBtn.addEventListener("click", function(){

gsap.to(li,{
x:100,
opacity:0,
duration:0.3,
onComplete:()=>{
li.remove()
}
})

})

completeBtn.addEventListener("click", function(){

text.classList.toggle("line-through")
text.classList.toggle("opacity-50")

gsap.fromTo(li,
{scale:1},
{scale:1.05,duration:0.2,yoyo:true,repeat:1}
)

})

}
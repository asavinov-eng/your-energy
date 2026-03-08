const categories=document.getElementById("categories")
const exercises=document.getElementById("exercises")
const pagination=document.getElementById("pagination")

const modal=document.getElementById("modal")
const closeModal=document.getElementById("closeModal")

const mTitle=document.getElementById("mTitle")
const mTarget=document.getElementById("mTarget")
const mBody=document.getElementById("mBody")
const mEquip=document.getElementById("mEquip")
const mDesc=document.getElementById("mDesc")

let currentFilter=""
let currentName=""

const limit=6

document.querySelectorAll("#filters button").forEach(btn=>{

btn.addEventListener("click",async()=>{

const filter=btn.dataset.filter

currentFilter=filter.toLowerCase().replace(" ","")

const res=await fetch(
`https://your-energy.b.goit.study/api/filters?filter=${filter}`
)

const data=await res.json()

categories.innerHTML=""

data.forEach(item=>{

const li=document.createElement("li")

li.textContent=item.name

li.onclick=()=>{

currentName=item.name

loadExercises(1)

}

categories.appendChild(li)

})

})

})


async function loadExercises(page){

const res=await fetch(
`https://your-energy.b.goit.study/api/exercises?${currentFilter}=${currentName}&page=${page}&limit=${limit}`
)

const data=await res.json()

renderExercises(data.results)

renderPagination(data.totalPages)

}


function renderExercises(list){

exercises.innerHTML=""

list.forEach(ex=>{

const card=document.createElement("div")

card.className="card"

card.innerHTML=`
<h3>${ex.name}</h3>
<p>Target: ${ex.target}</p>
<p>Body part: ${ex.bodyPart}</p>
<p>Equipment: ${ex.equipment}</p>
<button data-id="${ex._id}">Details</button>
`

card.querySelector("button").onclick=()=>openModal(ex._id)

exercises.appendChild(card)

})

}


function renderPagination(total){

pagination.innerHTML=""

for(let i=1;i<=total;i++){

const b=document.createElement("button")

b.textContent=i

b.onclick=()=>loadExercises(i)

pagination.appendChild(b)

}

}


async function openModal(id){

const res=await fetch(
`https://your-energy.b.goit.study/api/exercises/${id}`
)

const data=await res.json()

mTitle.textContent=data.name
mTarget.textContent="Target: "+data.target
mBody.textContent="Body part: "+data.bodyPart
mEquip.textContent="Equipment: "+data.equipment
mDesc.textContent=data.description

modal.style.display="flex"

}

closeModal.onclick=()=>modal.style.display="none"

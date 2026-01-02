
const firstForm = document.querySelector('.form-input');
const seconForm = document.querySelector('.secon-form');
const addButton = document.querySelector('.add-btn');
const textAlarm = document.querySelector('.textAlarm');
const searchInput = document.querySelector('.todoInput')
const toDoPlace = document.querySelector('.to-Do-List')
const secondInput = document.querySelector('.hideInput')
const seconSection=document.querySelector('.hideSection')

let toDoList = JSON.parse(localStorage.getItem('todo')) || [];

const savelocal = () => {
  localStorage.setItem('todo', JSON.stringify(toDoList))
}

addButton.addEventListener('click', (e) => {

  e.preventDefault()
  const value = searchInput.value.trim()

  if (value) {
    toDoList.push(value)
    searchInput.value = '';

    renderDisplay(value)
    console.log(toDoList);
    savelocal()

  } else { return }

})


const renderDisplay = (value) => {
  toDoPlace.innerHTML = "";

  toDoList.forEach((val, index) => {

    const showDom = document.createElement('div')
    showDom.classList = 'todoItem';

    showDom.innerHTML = `
    
    <span class="todotext"> ${val}</span>

    <button class="edith-btn" type="button" onclick="edithButton(this)" data-index=${index} > <i class=" fa-regular fa-pen-to-square"></i> </button>

    <button class="delet-btn"   onclick="deletButton(this)" data-index=${index} > <i class="fa-solid fa-trash"></i> </button>
    
    `

    toDoPlace.appendChild(showDom)

  })

}

const deletButton = (it) => {

  const index = it.dataset.index

  console.log(index);

  if (toDoList !== 0) {

    toDoList.splice(index, 1)
    savelocal()
    renderDisplay()
  }

}

const edithButton = (its) => {

  console.log("edith clicked");
  
  seconSection.classList.add('open')
  const index = its.dataset.index;












}
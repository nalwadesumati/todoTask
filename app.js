const cl = console.log;


todoForm = document.getElementById("todoForm")
const todoList = document.getElementById("todoList");
const todoItemControl = document.getElementById("todoItem");
const addTodoBtn = document.getElementById("addTodoBtn");
const updateTodoBtn = document.getElementById("updateTodoBtn");



const uuid = () => {
    return String("xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx").replace(/[xy]/g, (character) => {
        const random = (Math.random() * 16) | 0;
        const value = character === "x" ? random : (random & 0x3) | 0x8;
        return value.toString(16);
    })
};


let todoArr;
if (localStorage.getItem('todoArr')) {
    todoArr = JSON.parse(localStorage.getItem('todoArr'))
} else {
    todoArr = []
}
cl(todoArr)

const createLists = (arr) => {
    let result = "";
    arr.forEach((todo) => {
        result += `<li class="list-group-item d-flex justify-content-between" id="${todo.todoId}">
      <strong>${todo.todoItem}</strong>
      <div>
      <i class="fa-solid fa-pen-to-square text-success" onclick="onEdit(this)"></i>
      <i class="fa-solid fa-trash text-danger" onClick="onRemove(this)"></i>
      </div>
      </li> `;
    })
    todoList.innerHTML = result;
};
createLists(todoArr);


const onRemove = (ele) => {


    Swal.fire({
        title: "Are you sure?",
        text: "You won'to Remove this todoItem?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#28a745",
        cancelButtonColor: "#dc3545",
        confirmButtonText: "Yes, Remove it!"
    }).then((result) => {
        cl(result)
        if (result.isConfirmed) {
            //get removeId
            let REMOVE_ID = ele.closest('li').id
            cl(REMOVE_ID)


            ///remove object form Arrey

            let getIndex = todoArr.findIndex(todo => todo.todoId === REMOVE_ID)

            cl(getIndex);
            todoArr.splice(getIndex, 1)



            //update li in ls
            localStorage.setItem("todoArr", JSON.stringify(todoArr))

            ///remove  li form ui
            ele.closest('li').remove()

            Swal.fire({
                title: `The TodoItem  is removed successfully!`,
                icon: 'success',
                timer: 3000
            });
        }
    })



}

const onEdit = (ele) => {
    ///get edit_id
    let EDIT_ID = ele.closest('li').id
    cl(EDIT_ID)

    //get edit_obj
    let EDIT_OBJ = todoArr.find(todo => todo.todoId === EDIT_ID)
    cl(EDIT_OBJ);

    ///patch in form
    todoItemControl.value = EDIT_ID.todoItem;
    todoItemControl.value = EDIT_OBJ.todoItem;

    // store edit id in localStorage
    localStorage.setItem("EDIT_ID", EDIT_ID);

    //hide addBtn and show updateBtn
    addTodoBtn.classList.add('d-none')
    updateTodoBtn.classList.remove('d-none')


}



const ontodoAdd = (eve) => {
    eve.preventDefault();
    ////cl("clicked!!!")
    //get new obj
    let todoobj = {
        todoItem: todoItemControl.value,
        todoId: uuid()
    }
    cl(todoobj);
    todoForm.reset();
    //add in array
    todoArr.unshift(todoobj)

    ///update/add in array in localstorage(db)
    localStorage.setItem("todoArr", JSON.stringify(todoArr));


    ///creating list(todoarr) 
    let li = document.createElement('li');
    li.id = todoobj.todoId
    li.className = `list-group-item d-flex justify-content-between`

    li.innerHTML = `
    <strong>${todoobj.todoItem}</strong>
      <div>
      <i class="fa-solid fa-pen-to-square text-success" onclick="onEdit(this)"></i>
      <i class="fa-solid fa-trash text-danger" onClick="onRemove(this)"></i>
      </div>

    `
    todoList.prepend(li)

    Swal.fire({
        title: `New todo item added successfully!!!`,
        timer: 3000,
        icon: `success`
    })
}



const onTodoUpdate = () => {
    //update id 
    let UPDATE_ID = localStorage.getItem("EDIT_ID");
    console.log("UPDATE_ID:", UPDATE_ID);

    let UPDATE_OBJ = {
        todoItem: todoItemControl.value,
        todoId: UPDATE_ID
    }

    cl(UPDATE_OBJ);
    todoForm.reset();

    //update/replace in array
    let getIndex = todoArr.findIndex(todo => todo.todoId === UPDATE_ID)
    cl(getIndex);
    todoArr[getIndex] = UPDATE_OBJ;

    //update in localstorage
    localStorage.setItem("todoArr", JSON.stringify(todoArr));

    //update on ui
    let li = document.getElementById(UPDATE_ID);
    li.firstElementChild.innerText = UPDATE_OBJ.todoItem;

    todoForm.reset();

    updateTodoBtn.classList.add("d-none");
    addTodoBtn.classList.remove("d-none");

    Swal.fire({
        title: "Updeted",
        text: "Todo Item  has been Updated Successfully.",
        timer: 3000,
        icon: "success"
    });
}


todoForm.addEventListener("submit", ontodoAdd);
updateTodoBtn.addEventListener("click", onTodoUpdate)
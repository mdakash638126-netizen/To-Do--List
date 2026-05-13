// console.log("Hi Abubakar");


 const input = document.getElementById("todo-input");
    const addBtn = document.getElementById("add-btn");
    const todoList = document.getElementById("todo-list");
    const emptyMsg = document.getElementById("empty-msg");

    let todos = JSON.parse(localStorage.getItem("todos")) || [];



    function saveTodos(){
      localStorage.setItem("todos", JSON.stringify(todos));
    }



    function renderTodos(){

      todoList.innerHTML = "";

      if(todos.length === 0){
        emptyMsg.style.display = "block";
      }else{
        emptyMsg.style.display = "none";
      }

      todos.forEach((todo, index) => {

        const li = document.createElement("li");

        if(todo.completed){
          li.classList.add("completed");
        }

        li.innerHTML = `
          <span>${todo.text}</span>

          <div class="btn-group">
            <button class="complete-btn">
              ${todo.completed ? "Undo" : "Done"}
            </button>

            <button class="delete-btn">
              Delete
            </button>
          </div>
        `;





        const completeBtn = li.querySelector(".complete-btn");

        completeBtn.addEventListener("click", () => {

          todos[index].completed = !todos[index].completed;

          saveTodos();

          renderTodos();
        });





        const deleteBtn = li.querySelector(".delete-btn");

        deleteBtn.addEventListener("click", () => {

          todos.splice(index, 1);

          saveTodos();

          renderTodos();
        });




        todoList.appendChild(li);

      });

    }





    function addTodo(){

      const todoText = input.value.trim();

      if(todoText === ""){
        alert("Please enter a task");
        return;
      }

      const todoObj = {
        text: todoText,
        completed: false
      };

      todos.push(todoObj);

      saveTodos();

      renderTodos();

      input.value = "";
    }





    addBtn.addEventListener("click", addTodo);




    input.addEventListener("keypress", (e) => {

      if(e.key === "Enter"){
        addTodo();
      }

    });




    renderTodos();
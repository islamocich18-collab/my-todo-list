document.addEventListener("DOMContentLoaded", () => {
  const todoInput = document.getElementById("todo-input");
  const dateInput = document.getElementById("date-input");
  const addBtn = document.getElementById("add-btn");
  const todoListTbody = document.getElementById("todo-list");
  const emptyMessage = document.getElementById("empty-message");
  const filterOption = document.getElementById("filter-todo");
  const deleteAllBtn = document.getElementById("delete-all-btn");

  let todos = [];

  addBtn.addEventListener("click", addTodo);
  todoListTbody.addEventListener("click", handleTodoAction);
  filterOption.addEventListener("change", renderTodos);
  deleteAllBtn.addEventListener("click", deleteAll);

  function addTodo(event) {
    event.preventDefault();

    const taskText = todoInput.value.trim();
    const taskDate = dateInput.value;

    if (taskText === "" || taskDate === "") {
      alert("NAMA TUGAS DAN TANGGAL GABOLEH KOSONG DEKK!!!");
      return;
    }

    const newTodo = {
      id: Date.now(),
      text: taskText,
      date: taskDate,
      completed: false,
    };

    todos.push(newTodo);

    filterOption.value = "all";

    renderTodos();

    todoInput.value = "";
    dateInput.value = "";
  }

  function handleTodoAction(e) {
    const item = e.target;
    const todoRow = item.closest("tr");
    if (!todoRow) return;

    const todoId = parseInt(todoRow.getAttribute("data-id"));

    if (item.classList.contains("delete-btn") || item.closest(".delete-btn")) {
      if (confirm("Hapus tugas ini?")) {
        todos = todos.filter((todo) => todo.id !== todoId);
        renderTodos();
      }
    }

    if (item.classList.contains("check-btn") || item.closest(".check-btn")) {
      const selectedTodo = todos.find((todo) => todo.id === todoId);
      if (selectedTodo) {
        selectedTodo.completed = !selectedTodo.completed;
        renderTodos();
      }
    }
  }

  function deleteAll() {
    if (todos.length === 0) return;

    if (confirm("Yakin mau menghapus semua tugas?")) {
      todos = [];
      renderTodos();
    }
  }

  function renderTodos() {
    todoListTbody.innerHTML = "";

    const filterValue = filterOption.value;

    const filteredTodos = todos.filter((todo) => {
      if (filterValue === "all") return true;
      if (filterValue === "completed") return todo.completed;
      if (filterValue === "pending") return !todo.completed;
    });

    if (filteredTodos.length === 0) {
      emptyMessage.style.display = "block";
      emptyMessage.querySelector("p").innerText =
        todos.length === 0
          ? "Belum ada tugas"
          : "Tidak ada tugas di kategori ini.";
    } else {
      emptyMessage.style.display = "none";
    }

    filteredTodos.forEach((todo) => {
      const statusText = todo.completed ? "Selesai" : "Pending";
      const statusClass = todo.completed
        ? "status-completed"
        : "status-pending";
      const textClass = todo.completed ? "completed-task" : "";
      const checkIcon = todo.completed ? "↩️" : "✅";

      const row = document.createElement("tr");
      row.setAttribute("data-id", todo.id);

      row.innerHTML = `
                <td class="${textClass}">${todo.text}</td>
                <td>${todo.date}</td>
                <td><span class="status-badge ${statusClass}">${statusText}</span></td>
                <td>
                    <button class="action-btn check-btn" title="Tandai Selesai">${checkIcon}</button>
                    <button class="action-btn delete-btn" title="Hapus">🗑️</button>
                </td>
            `;
      todoListTbody.appendChild(row);
    });
  }

  renderTodos();
});

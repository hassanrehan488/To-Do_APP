 let tasks = JSON.parse(localStorage.getItem('task')) || [];

    function submitForm() {
      let inputField = document.getElementById('text');
      let task = inputField.value.trim();
      if (task === "") {
        alert("Please Fill All Fields");
        return;
      }
      tasks.push(task);
      localStorage.setItem('task', JSON.stringify(tasks));
      inputField.value = "";
      alert("task successfully added")
      displayTasks();
    }

    function displayTasks() {
      let taskList = document.getElementById('result');
      taskList.innerHTML = "";
      tasks.forEach(function (task, index) {
        taskList.innerHTML += "<li>" + task + "<button onclick='deleteTask(" + index + ")'>Delete</button></li>";
      });
    }

    function deleteTask(index) {
      tasks.splice(index, 1);
      localStorage.setItem('task', JSON.stringify(tasks));
      displayTasks();
    }

    displayTasks();
new Vue({
  el: '#app',
  data() {
    return {
      tasks: JSON.parse(localStorage.getItem('tasks')) || [],
      newTask: '',
      message: ''
    };
  },
  computed: {
    taskCount() {
      const completed = this.tasks.filter(task => task.completed).length;
      const pending = this.tasks.length - completed;
      return { completed, pending };
    }
  },
  watch: {
    tasks: {
      handler(newTasks) {
        localStorage.setItem('tasks', JSON.stringify(newTasks));
      },
      deep: true
    }
  },
  methods: {
    addTask() {
      if (this.newTask.trim() !== '') {
        this.tasks.push({ text: this.newTask, completed: false });
        this.newTask = '';
        this.message = 'To do item Created Successfully';
        setTimeout(() => {
          this.message = '';
        }, 3000);
      }
    },
    toggleTaskCompletion(task) {
      task.completed = !task.completed;
    },
    removeTask(index) {
      this.tasks.splice(index, 1);
    },
    editTask(task, index) {
      const newText = prompt('Edit your task:', task.text);
      if (newText && newText.trim() !== '') {
        this.tasks[index].text = newText;
      }
    }
  }
});

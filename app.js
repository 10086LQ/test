"use strict";
class TodoApp {
    constructor() {
        this.todos = [];
        this.nextId = 1;
        this.input = document.getElementById('todoInput');
        this.addBtn = document.getElementById('addBtn');
        this.list = document.getElementById('todoList');
        this.totalCount = document.getElementById('totalCount');
        this.completedCount = document.getElementById('completedCount');
        this.bindEvents();
        this.loadFromStorage();
    }
    bindEvents() {
        this.addBtn.addEventListener('click', () => this.addTodo());
        this.input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.addTodo();
            }
        });
    }
    addTodo() {
        const text = this.input.value.trim();
        if (!text)
            return;
        const todo = {
            id: this.nextId++,
            text,
            completed: false
        };
        this.todos.push(todo);
        this.input.value = '';
        this.render();
        this.saveToStorage();
    }
    toggleTodo(id) {
        const todo = this.todos.find(t => t.id === id);
        if (todo) {
            todo.completed = !todo.completed;
            this.render();
            this.saveToStorage();
        }
    }
    deleteTodo(id) {
        this.todos = this.todos.filter(t => t.id !== id);
        this.render();
        this.saveToStorage();
    }
    render() {
        this.list.innerHTML = '';
        this.todos.forEach(todo => {
            const li = document.createElement('li');
            li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.className = 'todo-checkbox';
            checkbox.checked = todo.completed;
            checkbox.addEventListener('change', () => this.toggleTodo(todo.id));
            const span = document.createElement('span');
            span.className = 'todo-text';
            span.textContent = todo.text;
            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'delete-btn';
            deleteBtn.textContent = '删除';
            deleteBtn.addEventListener('click', () => this.deleteTodo(todo.id));
            li.appendChild(checkbox);
            li.appendChild(span);
            li.appendChild(deleteBtn);
            this.list.appendChild(li);
        });
        this.updateStats();
    }
    updateStats() {
        const total = this.todos.length;
        const completed = this.todos.filter(t => t.completed).length;
        this.totalCount.textContent = `总计: ${total}`;
        this.completedCount.textContent = `已完成: ${completed}`;
    }
    saveToStorage() {
        localStorage.setItem('todos', JSON.stringify(this.todos));
    }
    loadFromStorage() {
        const saved = localStorage.getItem('todos');
        if (saved) {
            this.todos = JSON.parse(saved);
            this.nextId = Math.max(...this.todos.map(t => t.id), 0) + 1;
            this.render();
        }
    }
}
// 初始化应用
document.addEventListener('DOMContentLoaded', () => {
    new TodoApp();
});

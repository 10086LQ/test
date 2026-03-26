interface Todo {
    id: number;
    text: string;
    completed: boolean;
}

class TodoApp {
    private todos: Todo[] = [];
    private nextId: number = 1;

    private input: HTMLInputElement;
    private addBtn: HTMLButtonElement;
    private list: HTMLUListElement;
    private totalCount: HTMLElement;
    private completedCount: HTMLElement;

    constructor() {
        this.input = document.getElementById('todoInput') as HTMLInputElement;
        this.addBtn = document.getElementById('addBtn') as HTMLButtonElement;
        this.list = document.getElementById('todoList') as HTMLUListElement;
        this.totalCount = document.getElementById('totalCount') as HTMLElement;
        this.completedCount = document.getElementById('completedCount') as HTMLElement;

        this.bindEvents();
        this.loadFromStorage();
    }

    private bindEvents(): void {
        this.addBtn.addEventListener('click', () => this.addTodo());
        this.input.addEventListener('keypress', (e: KeyboardEvent) => {
            if (e.key === 'Enter') {
                this.addTodo();
            }
        });
    }

    private addTodo(): void {
        const text = this.input.value.trim();
        if (!text) return;

        const todo: Todo = {
            id: this.nextId++,
            text,
            completed: false
        };

        this.todos.push(todo);
        this.input.value = '';
        this.render();
        this.saveToStorage();
    }

    private toggleTodo(id: number): void {
        const todo = this.todos.find(t => t.id === id);
        if (todo) {
            todo.completed = !todo.completed;
            this.render();
            this.saveToStorage();
        }
    }

    private deleteTodo(id: number): void {
        this.todos = this.todos.filter(t => t.id !== id);
        this.render();
        this.saveToStorage();
    }

    private render(): void {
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

    private updateStats(): void {
        const total = this.todos.length;
        const completed = this.todos.filter(t => t.completed).length;
        this.totalCount.textContent = `总计: ${total}`;
        this.completedCount.textContent = `已完成: ${completed}`;
    }

    private saveToStorage(): void {
        localStorage.setItem('todos', JSON.stringify(this.todos));
    }

    private loadFromStorage(): void {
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

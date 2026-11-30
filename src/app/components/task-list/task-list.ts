import { Component, OnInit } from "@angular/core";
import { Router, RouterLink } from "@angular/router";
import { DatePipe, UpperCasePipe, NgClass } from "@angular/common";
import { TaskService } from "../../services/task";
import { FormsModule } from "@angular/forms";
import { Task } from "../../models/task.model";

@Component({
    selector: 'app-task-list',
    standalone: true,
    imports: [RouterLink, DatePipe, UpperCasePipe, NgClass, FormsModule],
    templateUrl:'./task-list.html',
    styleUrl: './task-list.css'
})

export class TaskList implements OnInit {
    tasks: Task[] = [];
    searchText = '';
    selectedStatus = 'All';

    constructor(
        private taskService: TaskService,
        private router: Router
    ) {}

    ngOnInit(){
        this.taskService.getTasks().subscribe(data => {
            this.tasks = data;
        });

        // read search text from query param
        this.router.routerState.root.queryParams.subscribe(params => {
            this.searchText = params['search'] || '';
        });
    }

    get filteredTasks() {
        return this.tasks.filter(task => {
            const matchesSearch = task.title.toLowerCase().includes(this.searchText.toLowerCase());
            const matchesStatus = this.selectedStatus === 'All' || task.status === this.selectedStatus;

            return matchesSearch && matchesStatus;
        })
    }

    deleteTask(id: number) {

    if (confirm('Are you sure you want to delete this task?')) {
      this.taskService.deleteTask(id);
    }
  }

    editTask(id: number) {
        this.router.navigate(['/tasks/edit', id]);
    }

    viewTask(id: number) {
        this.router.navigate(['/tasks', id]);
    }
}

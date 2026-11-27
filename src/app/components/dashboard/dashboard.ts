import { Component, OnInit } from '@angular/core';

import { RouterLink } from '@angular/router';

import { TaskService } from '../../services/task';

import { Task } from '../../models/task.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {

  tasks: Task[] = [];
  totalTasks = 0;
  pendingTasks = 0;
  completedTasks = 0;
  inProgressTasks = 0;

  constructor(
    private taskService: TaskService
  ) {}

  ngOnInit() {
    this.taskService.getTasks().subscribe(data => {

      this.tasks = data;
      this.totalTasks = data.length;
      this.pendingTasks = data.filter(task => task.status === 'Pending').length;
      this.completedTasks = data.filter(task => task.status === 'Completed').length;
      this.inProgressTasks = data.filter(task => task.status === 'In Progress').length;
    });
  }
}
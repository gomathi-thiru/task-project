import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';
import { Task } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private taskSubject = new BehaviorSubject<Task[]>([]);
  tasks$ = this.taskSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadTasks();
  }

  // Load initial JSON data
  loadTasks() {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      this.taskSubject.next(JSON.parse(savedTasks));
    } else {
      this.http.get<Task[]>('data/tasks.json')
        .subscribe({
          next: (data) => {
            this.taskSubject.next(data);
            this.saveTasks(data);
          },
          error: (error) => {
            console.error('Error loading tasks', error);
          }
        });
    }
  }

  // Get all the tasks
  getTasks() {
    return this.tasks$;
  }

  // add the task
  addTask(task: Task) {
    const currentTasks = this.taskSubject.value;
    const updatedTasks = [
      ...currentTasks,
      task
    ];

    this.taskSubject.next(updatedTasks);
    this.saveTasks(updatedTasks);
  }

  // Save tasks in localStorage
  private saveTasks(tasks: Task[]) {

    localStorage.setItem(
      'tasks',
      JSON.stringify(tasks)
    );
  }
}
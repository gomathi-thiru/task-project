import { Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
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

  constructor(private http: HttpClient, @Inject(PLATFORM_ID) private platformId: Object) {
    this.loadTasks();
  }

  // Load initial JSON data
  loadTasks() {

  if (isPlatformBrowser(this.platformId)) {
    const savedTasks = localStorage.getItem('tasks');
  
    if (savedTasks) {
      this.taskSubject.next(JSON.parse(savedTasks));
      return;
    }
  }

  this.http.get<Task[]>('/data/tasks.json')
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

  // Get all the tasks
  getTasks() {
    return this.tasks$;
  }

  // Get current tasks synchronously
  getTasksSnapshot(): Task[] {
      return this.taskSubject.value;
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

  // delete the task
  deleteTask(id: number) {
    const updatedTasks = this.taskSubject.value.filter(
      task => task.id !== id
    );

    this.taskSubject.next(updatedTasks);
    this.saveTasks(updatedTasks);
  }

  // Update task
  updateTask(updatedTask: Task) {
    const updatedTasks = this.taskSubject.value.map(
      task => task.id === updatedTask.id ? updatedTask : task
    );

    this.taskSubject.next(updatedTasks);
    this.saveTasks(updatedTasks);
  }

  // get task by ID
  getTaskById(id: number) {
    return this.taskSubject.value.find(
      task => task.id === id
    );
  }

  // Save tasks in localStorage
  private saveTasks(tasks: Task[]) {

  if (isPlatformBrowser(this.platformId)) {
    localStorage.setItem(
      'tasks',
      JSON.stringify(tasks)
    );
  }
}
}
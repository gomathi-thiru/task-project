import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { TaskService } from '../../services/task';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css'
})
export class TaskForm implements OnInit {
  taskId: number | null = null;
  isEditMode = false;

  taskForm = new FormGroup({
    title: new FormControl('', [
      Validators.required,
      Validators.minLength(3)
    ]),

    description: new FormControl('', [
      Validators.required
    ]),

    priority: new FormControl('Medium', [
      Validators.required
    ]),

    status: new FormControl('Pending', [
      Validators.required
    ]),

    dueDate: new FormControl('', [
      Validators.required,
      this.futureDateValidator
    ])

  });

  constructor(
    private taskService: TaskService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.isEditMode = true;
      this.taskId = Number(id);

      const task = this.taskService.getTaskById(this.taskId);

      if (task) {
        this.taskForm.patchValue(task);
      } else {
        this.router.navigate(['/tasks']);
      }
    }
  }

  futureDateValidator(control: any) {
    if (!control.value) {
      return null;
    }

    const selectedDate = new Date(control.value);
    const today = new Date();

    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      return { pastDate: true };
    }

    return null;
  }

  onSubmit() {

    if (this.taskForm.invalid) {
        this.taskForm.markAllAsTouched();
        return;
    }

    const formValue = this.taskForm.getRawValue();

    if (this.isEditMode && this.taskId !== null) {

        // Update existing task
        const updatedTask: Task = {
            id: this.taskId,
            title: formValue.title!,
            description: formValue.description!,
            priority: formValue.priority!,
            status: formValue.status!,
            dueDate: formValue.dueDate!
        };

        this.taskService.updateTask(updatedTask);

    } else {

        // Get existing tasks without subscribing
        const tasks = this.taskService.getTasksSnapshot();

        // Generate sequential ID
        const newId = tasks.length > 0
            ? Math.max(...tasks.map(task => task.id)) + 1
            : 1;

        // Create new task
        const newTask: Task = {
            id: newId,
            title: formValue.title!,
            description: formValue.description!,
            priority: formValue.priority!,
            status: formValue.status!,
            dueDate: formValue.dueDate!
        };

        this.taskService.addTask(newTask);
    }

    this.router.navigate(['/tasks']);
}
}
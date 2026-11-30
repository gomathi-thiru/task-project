import { Component, OnInit } from "@angular/core";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { TaskService } from "../../services/task";
import { Task } from "../../models/task.model";
import { DatePipe } from "@angular/common";

@Component({
    selector: 'app-task-details',
    standalone: true,
    imports: [RouterLink, DatePipe],
    templateUrl: './task-details.html',
    styleUrl: './task-details.css'
})

export class TaskDetails implements OnInit {
    task?: Task;

    constructor(
        private route: ActivatedRoute,
        private taskService: TaskService
    ) {}

    ngOnInit() {
        const id = Number(this.route.snapshot.paramMap.get('id'));
        this.task = this.taskService.getTaskById(id);
    }
}
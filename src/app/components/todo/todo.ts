import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";   // <-- ekle
import { TodoService } from "../../services/todo";

@Component({
  selector: 'app-todo-plan',
  standalone: true,
  imports: [CommonModule],  
  template: `
    <div *ngFor="let dev of planKeys">
      <h3>{{dev}}</h3>
      <ul>
        <li *ngFor="let task of plan[dev]">
          {{task.name}} - {{task.durationHours}}h (Difficulty: {{task.difficulty}})
        </li>
      </ul>
    </div>
  `
})
export class TodoPlanComponent implements OnInit {
  plan: any = {};
  planKeys: string[] = [];

  constructor(private todoService: TodoService) {}

  ngOnInit() {
    this.todoService.getPlan().subscribe(data => {
      this.plan = data;
      this.planKeys = Object.keys(data);
    });
  }
}


import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TodoPlanComponent } from "./components/todo/todo";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TodoPlanComponent],
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Rh');
}

import { Routes } from "@angular/router";
import { TodoPlanComponent } from "./components/todo/todo";

export const routes: Routes = [
  { path: 'todo', component: TodoPlanComponent },
  { path: '', redirectTo: 'todo', pathMatch: 'full' }
];

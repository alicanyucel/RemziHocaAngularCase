import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface TodoTask {
  id: number;
  name: string;
  durationHours: number;
  difficulty: number;
  provider: string;
}

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private apiUrl = '/api/todo/plan'; 

  constructor(private http: HttpClient) {}

  getPlan(): Observable<Record<string, TodoTask[]>> {
    return this.http.get<Record<string, TodoTask[]>>(this.apiUrl);
  }
}

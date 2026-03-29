import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Activity } from '../activity.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ActivityService {

  private baseUrl = "http://localhost:8080/api/v1/activities";

  constructor(private snackBar: MatSnackBar,private http: HttpClient){}

  showMessege(msg: string):void{
    this.snackBar.open(msg,'',{
      duration: 3000,
      horizontalPosition: 'right',
      verticalPosition: 'top'
    })
  }

  create(activity: Activity): Observable<Activity> {
  return this.http.post<Activity>(this.baseUrl + "/register" , activity);
}

read(): Observable<Activity[]>{
  return this.http.get<Activity[]>(`${this.baseUrl}/all`);
}

readById(id: number): Observable<Activity> {
  return this.http.get<Activity>(`${this.baseUrl}/${id}`);
}

searchByCode(code: string): Observable<Activity> {
  return this.http.get<Activity>(`${this.baseUrl}/code/${code}`);
}

update(activity:Activity): Observable<Activity>{
    const url = `${this.baseUrl}/${activity.id}`
    return this.http.put<Activity>(url,activity)
  }

  delete(id: number): Observable<Activity> {
    const url = `${this.baseUrl}/${id}`;
    return this.http.delete<Activity>(url);
  }
}


import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Student } from 'Student';

import { HttpClient,  } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private http:HttpClient){}

private apiUrl="http://localhost:3000/Student"

 


   getUsers(): Observable<Student[]> {
    return this.http.get<Student[]>(this.apiUrl);
  }

  adduser(students:Student):Observable<Student>{
    return this.http.post<Student>(this.apiUrl,students)
  }

deleteUser(id :number):Observable<Student>{
    return this.http.delete<Student>(`${this.apiUrl}/${id}`);
  }
}

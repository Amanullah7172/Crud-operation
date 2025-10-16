import { Component, OnInit } from '@angular/core';
import { Student } from 'Student';
import { UserService } from '../user.service';
import { id_ID } from 'ng-zorro-antd/i18n';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.css']
})
export class StudentListComponent implements OnInit {
student:Student[]=[];


constructor(private userservice:UserService){}
ngOnInit(): void {
  this.loaduser();
}
loaduser(){
  this.userservice.getUsers().subscribe(res=>{
    this.student=res;
  })
}



deleteUsers(id?: number) {
  if (!id) return;
  this.userservice.deleteUser(id).subscribe(() => {
    this.loaduser(); 
  });
}


}

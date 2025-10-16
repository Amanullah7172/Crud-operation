import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Student } from 'Student';
import { UserService } from '../user.service';
import { Route, Router } from '@angular/router';


@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.css']
})

export class StudentFormComponent {


  cities=  ["lahore", "islamabad", "karachi", "Multan", "Peshwar"]

  studentform: FormGroup;
  constructor(private fb: FormBuilder,private userservice:UserService,private router:Router) {
    this.studentform = this.fb.group({
      name: ['', Validators.required],
      age: ['', [Validators.required,Validators.min(1)]],
      email: ['', [Validators.required,Validators.email]],
      phone: ['', [Validators.required,Validators.maxLength(11)]] ,
      address: ['', [Validators.required]],
      city: ['', Validators.required]
    })
  }



  onsubmit() {
if (this.studentform.valid) {
  const payload:Student=this.studentform.value;
  this.userservice.adduser(payload).subscribe(res =>{
    console.log(res);
   this.studentform.reset(); 
    this.router.navigate(['/userlist']); 
  })
  
}
  }

}

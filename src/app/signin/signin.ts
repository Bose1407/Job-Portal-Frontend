import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Route, Router } from '@angular/router';

@Component({
  selector: 'app-signin',
  imports: [FormsModule,ReactiveFormsModule,CommonModule],
  templateUrl: './signin.html',
  styleUrl: './signin.css'
})
export class Signin {
  token = ''
  loginForm : FormGroup;
  constructor(private fb:FormBuilder,private router:Router,private http:HttpClient){
    this.loginForm=fb.group({
      email:['',[Validators.required,Validators.email]],
      password:['',Validators.required]
    });
  }

  
submit() {
  this.http.post('http://localhost:8080/api/auth/login', this.loginForm.value)
        .subscribe({
          next: res => {
            alert('Seeker registered successfully!');
            this.token = JSON.stringify(res);
            localStorage.setItem('token',this.token);
            console.log(this.token);
            this.router.navigate(['']);
          },
          error: err => console.error(err)
        });
}

}

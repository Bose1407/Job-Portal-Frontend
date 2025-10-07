import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  imports: [FormsModule,CommonModule,ReactiveFormsModule],
  templateUrl: './signup.html',
  styleUrl: './signup.css'
})
export class Signup {
  formType: 'seeker' | 'recruiter' = 'seeker';
  seekerForm: FormGroup;
  recruiterForm: FormGroup;

  constructor(private fb: FormBuilder, private http: HttpClient, private router: Router) {

    this.seekerForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      phoneNumber: ['', Validators.required],
      resumeLink: ['']
    });

    // Recruiter Form
    this.recruiterForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      companyName: ['', Validators.required],
      location: ['', Validators.required]
    });
  }

  toggleForm(type: 'seeker' | 'recruiter') {
    this.formType = type;
  }

  submit() {
    if (this.formType === 'seeker' && this.seekerForm.valid) {
      this.http.post('http://localhost:8080/api/seeker/register', this.seekerForm.value)
        .subscribe({
          next: res => {
            alert('Seeker registered successfully!');
            this.router.navigate(['/signin']);
          },
          error: err => console.error(err)
        });
    }

    if (this.formType === 'recruiter' && this.recruiterForm.valid) {
      this.http.post('http://localhost:8080/api/recruiter/register', this.recruiterForm.value)
        .subscribe({
          next: res => {
            alert('Recruiter registered successfully!');
            this.router.navigate(['/signin']);
          },
          error: err => console.error(err)
        });
      }
    }
}

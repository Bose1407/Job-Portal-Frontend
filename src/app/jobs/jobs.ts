import { Component, OnInit } from '@angular/core';
import { JobRes, JobServices } from './job-services';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-jobs',
  imports: [CommonModule],
  templateUrl: './jobs.html',
  styleUrl: './jobs.css'
})
export class Jobs implements OnInit {

  jobs:JobRes[]=[];


  constructor(private jobService:JobServices){
  }

  ngOnInit(): void {
  this.jobService.getAllJobs().subscribe({
    next: (data) => {
      this.jobs = data;  
      console.log(this.jobs); 
    },
    error: (err) => {
      console.error(err);
    }
  });
}

private getUsernameFromToken(): string | null {
  const token = localStorage.getItem('token');
  if (!token) return null;

  try {
    const payload = token.split('.')[1]; // JWT structure: header.payload.signature
    const decodedPayload = atob(payload); 
    const payloadObj = JSON.parse(decodedPayload);
    return payloadObj.sub; // 'sub' is username as per your Spring JWT
  } catch (e) {
    console.error('Failed to decode token', e);
    return null;
  }
}

applyForJob(jobId: number) {
  const username = this.getUsernameFromToken();
  if (!username) {
    alert('You are not logged in!');
    return;
  }

  this.jobService.applyForJob(jobId, username).subscribe({
    next: (res) => {
      console.log('Applied successfully:', res);
      alert('Application submitted successfully!');
    },
    error: (err) => {
      console.error('Error applying for job:', err);
      alert('Failed to apply for the job.');
    }
  });
}
}
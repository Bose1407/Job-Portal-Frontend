import { Component, OnInit } from '@angular/core';
import { JobRes, JobServices } from './job-services';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Observable } from 'rxjs';




@Component({
  selector: 'app-jobs',
  imports: [CommonModule,FormsModule],
  templateUrl: './jobs.html',
  styleUrls: ['./jobs.css']
})
export class Jobs implements OnInit {
isCreateJobModalOpen = false;
jobApplicant = {
  id:'',
  email:'',
  name:'',
  resumeLink:'',
  phoneNumber:''
}
jobFormData = {
  jobName: '',
  description: '',
  jobPackage: '',
  location: '',
  skills: [] as string[]
};
openCreateJobModal(): void {
  this.isCreateJobModalOpen = true;
}

closeCreateJobModal(): void {
  this.isCreateJobModalOpen = false;
  // reset form
  this.jobFormData = { jobName: '', description: '', jobPackage: '', location: '', skills: [] };
}
submitCreateJob(): void {
  if (!this.jobFormData.jobName || !this.jobFormData.description) {
    alert('Please fill in all required fields.');
    return;
  }

  if (typeof this.jobFormData.skills === 'string') {
    this.jobFormData.skills = (this.jobFormData.skills as unknown as string).split(',').map(s => s.trim());
  }

  this.createJob(this.jobFormData);
  this.closeCreateJobModal();
}


  jobs: JobRes[] = [];
  userId: number | null = null;
  userRole: string | null = null;

  constructor(private jobService: JobServices) { }

  ngOnInit(): void {
    this.decodeToken();
    this.loadJobs();
  }

  /** Load jobs from backend */
  private loadJobs(): void {
    this.jobService.getAllJobs().subscribe({
      next: (data) => {
        this.jobs = data;  
        console.log(this.jobs); 
      },
      error: (err) => console.error(err)
    });
  }


  private decodeToken(): void {
    const raw = localStorage.getItem('token');
    if (!raw) return;

    const token = raw.startsWith('Bearer ') ? raw.split(' ')[1] : raw;
    try {
      const payload = token.split('.')[1];
      const base64 = payload.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(atob(base64).split('').map(c =>
        '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)
      ).join(''));
      const data = JSON.parse(jsonPayload);

      this.userId = data?.id ?? data?.userId ?? null;
      this.userRole = data?.role?.[0]?.authority ?? null;
      console.log('Logged in as:', this.userRole, 'ID:', this.userId);
    } catch (e) {
      console.error('Failed to decode token', e);
    }
  }

  applyForJob(jobId: number): void {
    if (!this.userId) {
      alert('No valid token found. Please sign in to continue.');
      return;
    }
    

    this.jobService.applyForJob(this.userId,jobId).subscribe({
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


  canCreateJob(): boolean {
    return this.userRole === 'ROLE_RECRUITER';
  }

  selectedJobApplicants: any[] = [];
isApplicantsModalOpen = false;


viewApplicants(jobId: number): void {
  this.jobService.getApplicants(jobId).subscribe({
    next: (applicants) => {
      console.log('Applicants:', applicants);
      this.selectedJobApplicants = applicants;
      this.isApplicantsModalOpen = true; 
    },
    error: (err) => console.error('Failed to fetch applicants:', err)
  });
}



 
  createJob(jobData: any): void {
    if (!this.canCreateJob() || !this.userId) {
      alert('Only recruiters can create jobs.');
      return;
    }

    this.jobService.createJob(this.userId, jobData).subscribe({
      next: (res) => {
        console.log('Job created:', res);
        alert('Job created successfully!');
        this.loadJobs(); // refresh list
      },
      error: (err) => {
        console.error('Job creation failed:', err);
        alert('Failed to create job.');
      }
    });
  }
}

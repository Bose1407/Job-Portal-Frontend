import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
export interface JobRes {
  id:number;
  jobName: string;
  description: string;
  jobPackage: string;
  location: string;
  skills: string[];
}

export interface JobApplicant{
  id :number;
  email:string;
  name:string;
  resumeLink:string;
  phoneNumber:number;
}


@Injectable({
  providedIn: 'root'
})
export class JobServices {
  private baseUrl = 'http://localhost:8080'; // your backend base URL

  constructor(private http: HttpClient) { }

  /** Get all jobs */
  getAllJobs(): Observable<JobRes[]> {
    return this.http.get<JobRes[] >(`${this.baseUrl}/api/jobs`)
  }
  getApplicants(jobId: number): Observable<any[]> {
  return this.http.get<any[]>(`${this.baseUrl}/api/recruiter/job/${jobId}/applicants`);
}


  /** Apply for a job using seeker/userId */
  applyForJob( userId: number,jobId: number): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/api/seeker/${userId}/apply/${jobId}`, { userId, jobId });
  }

  /** Create a new job (recruiter only) */
  createJob(recruiterId: number, jobData: any): Observable<any> {
    // Make a POST request to the backend with recruiterId and jobData
    return this.http.post<any>(`${this.baseUrl}/api/recruiter/${recruiterId}/jobs`, jobData);
  }
}

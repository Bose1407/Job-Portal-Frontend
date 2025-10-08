// src/app/profile/profile-services.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface JobSeekerProfile {
  id: number;
  name: string;
  email: string;
  resumeLink?: string;
  phoneNumber?: string;
  experience?: number;
  skills: string[];
  appliedJobs:any[];
}

@Injectable({
  providedIn: 'root'
})
export class ProfileService {
  private baseUrl = 'http://localhost:8080';  
  constructor(private http: HttpClient) {}

  getProfile(id: number,role : string |null): Observable<JobSeekerProfile> {
    
    if(role == "ROLE_RECRUITER"){
      return this.http.get<JobSeekerProfile>(`${this.baseUrl}/api/recruiter/${id}`);
    }else{
      return this.http.get<JobSeekerProfile>(`${this.baseUrl}/api/user/${id}`);
    }
  }
}

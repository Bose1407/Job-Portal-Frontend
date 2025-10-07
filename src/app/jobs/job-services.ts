import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';


export interface JobRes {
  jobName:string;
  id:number;
  description:string;
  location:string;
  jobPackage:string;
  skills:string[];
}
@Injectable({
  providedIn: 'root'
})
export class JobServices {
  constructor(private http:HttpClient) { }


  getAllJobs():Observable<JobRes[]>{
    return this.http.get<{Jobs:JobRes[]}>('http://localhost:8080/jobs').pipe(map(res=>{
      return res.Jobs;
    }));
  }

  applyForJob(jobId:number,userName:string):Observable<JobRes[]>{
    return this.http.post<{"Sucessfully Applied":JobRes[]}>(`http://localhost:8080/api/seeker/${userName}/${jobId}`,{userName,jobId}).pipe(map(res=>{
      return res['Sucessfully Applied'];
    }));
  }
 

}

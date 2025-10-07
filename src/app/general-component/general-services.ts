import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GeneralServices {
 
  constructor(private http:HttpClient) { }

  apiurl = "http://localhost:8080";

  checkApiHealth():Observable<string>{
    return this.http.get<string>(this.apiurl + "/api/health",{responseType:'text' as 'json'});
  }

}

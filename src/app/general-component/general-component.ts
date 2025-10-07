import { Component, OnInit } from '@angular/core';
import { GeneralServices } from './general-services';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-general-component',
  imports: [],
  templateUrl: './general-component.html',
  styleUrl: './general-component.css'
})
export class GeneralComponent implements OnInit {
  msg: string | undefined;
  constructor(private generalService: GeneralServices) { }
  ngOnInit(): void {
    this.generalService.checkApiHealth().subscribe(data=>{
      this.msg = data;
    });
  }

}

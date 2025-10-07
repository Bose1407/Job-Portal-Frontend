import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { GeneralComponent } from './general-component/general-component';
import { Home } from './home/home';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,GeneralComponent,Home],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App  {

 
  protected readonly title = signal('JobPortal-Frontend');
}

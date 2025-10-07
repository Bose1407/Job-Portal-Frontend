import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';


@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {
logout() {
    localStorage.removeItem('token');
    window.location.reload();
}
  token:string|null='';
  ngOnInit(): void {
    this.token=localStorage.getItem('token');
  }
  constructor(private router: Router) {
  }

  navigate(path: string) {
    this.router.navigate([path]);
  }
}

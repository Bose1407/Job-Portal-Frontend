// src/app/profile/profile.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProfileService, JobSeekerProfile } from './profile-services';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile.html',
  styleUrls: ['./profile.css']
})
export class ProfileComponent implements OnInit {

  profile: JobSeekerProfile | null = null;
  userId: number | null = null;
  loading = true;
  error: string | null = null;
  role : string | null = null;

  constructor(private profileService: ProfileService) {}

  ngOnInit(): void {
    this.decodeToken();
    if (this.userId) {
      this.loadProfile();
    } else {
      this.loading = false;
      this.error = 'No valid token found. Please sign in.';
    }
  }

  /** Decode JWT to get userId */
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
      this.role = data?.role?.[0]?.authority ?? null;
    } catch (e) {
      console.error('Failed to decode token', e);
    }
  }

  /** Load profile from backend */
  private loadProfile(): void {
    if (!this.userId) return;
    this.profileService.getProfile(this.userId,this.role).subscribe({
      next: (res) => {
        this.profile = res;
        this.loading = false;
        console.log(this.profile)
      },
      error: (err) => {
        console.error(err);
        this.error = 'Failed to load profile.';
        this.loading = false;
      }
    });
  }
}

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  imports: [CommonModule],
  templateUrl: './hero.html',
  styleUrls: ['./hero.scss'],
})
export class HeroComponent {
  socialLinks = [
    { icon: 'bi-github', url: '#', label: 'GitHub' },
    { icon: 'bi-linkedin', url: '#', label: 'LinkedIn' },
    { icon: 'bi-twitter', url: '#', label: 'Twitter' },
    { icon: 'bi-stack-overflow', url: '#', label: 'Stack Overflow' },
    { icon: 'bi-youtube', url: '#', label: 'YouTube' },
    { icon: 'bi-envelope-fill', url: '#', label: 'Email' },
    { icon: 'bi-code-slash', url: '#', label: 'CodePen' }
  ];
}
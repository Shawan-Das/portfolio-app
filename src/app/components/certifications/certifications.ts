import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

interface Certification {
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  credentialId?: string;
  certificate?: string;
}

@Component({
  selector: 'app-certifications',
  imports: [CommonModule],
  templateUrl: './certifications.html',
  styleUrl: './certifications.scss',
})
export class CertificationsComponent {
  certifications: Certification[] = [];
}

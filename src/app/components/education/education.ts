import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

interface Education {
  degree: string;
  institution: string;
  institutionUrl?: string;
  period: string;
  location: string;
  description?: string;
  highlights?: string[];
}

@Component({
  selector: 'app-education',
  imports: [CommonModule],
  templateUrl: './education.html',
  styleUrls: ['./education.scss']
})
export class EducationComponent {
  educations: Education[] = [
    {
      degree: 'Bachelor of Science in Compputer Science & Engineering',
      institution: 'University of Asia Pacific',
      institutionUrl: 'https://www.uap-bd.edu',
      period: '2019 - June, 2023',
      location: 'Dhaka, Bangladesh',
    },
    {
      degree: 'Higher-Secondary Certificate (HSC-Science)',
      institution: 'Dhaka Imperial College',
      institutionUrl: 'https://imperialcollege.edu.bd',
      period: '2018',
      location: 'Dhaka, Bangladesh',
    },
    {
      degree: 'Secondary School Certificate (SSC-Science)',
      institution: 'K.L. Jubilee School & College',
      institutionUrl: 'https://kljubilee.edu.bd',
      period: '2016',
      location: 'Dhaka, Bangladesh',
    }
  ];
}
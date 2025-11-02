import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

interface Experience {
  title: string;
  company: string;
  companyUrl?: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
}

@Component({
  selector: 'app-experience',
  imports: [CommonModule],
  templateUrl: './experience.html',
  styleUrls: ['./experience.scss']
})
export class ExperienceComponent {
  experiences: Experience[] = [
    {
      title: 'Software Engineer',
      company: 'Satcom IT Limited',
      companyUrl: 'https://satcomit.com',
      period: 'July, 2025 - Present',
      location: 'Dhaka, Bangladesh',
      description: 'E---------',
      highlights: [
        
      ]
    },
    {
      title: 'Junior Software Engineer',
      company: 'Tech Startup XYZ',
      period: 'Auguest, 2023 - June, 2025',
      location: 'Dhaka, Bangladesh',
      description: '--',
      highlights: [

      ]
    }
  ];
}
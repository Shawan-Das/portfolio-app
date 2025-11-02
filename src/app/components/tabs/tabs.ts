import { Component } from '@angular/core';
import { About } from '../about/about';
import { ExperienceComponent } from '../experience/experience';
import { EducationComponent } from '../education/education';
import { SkillsComponent } from '../skills/skills';
import { CertificationsComponent } from '../certifications/certifications';
import { CommonModule } from '@angular/common';

interface Tab {
  id: string;
  label: string;
  icon: string;
}

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.html',
  styleUrls: ['./tabs.scss'],
  imports: [
    CommonModule,
    About,
    ExperienceComponent,
    EducationComponent,
    SkillsComponent,
    CertificationsComponent,
  ],
})
export class TabsComponent {
  activeTab = 'about';

  tabs: Tab[] = [
    { id: 'about', label: 'About Me', icon: 'bi-person-fill' },
    { id: 'experience', label: 'Experience', icon: 'bi-briefcase-fill' },
    { id: 'education', label: 'Education', icon: 'bi-mortarboard-fill' },
    { id: 'skills', label: 'Skills', icon: 'bi-code-square' },
    { id: 'certifications', label: 'Certifications', icon: 'bi-award-fill' },
  ];

  setActiveTab(tabId: string) {
    this.activeTab = tabId;
  }
}

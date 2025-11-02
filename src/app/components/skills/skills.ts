import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

interface SkillCategory {
  category: string;
  icon: string;
  skills: string[];
}

@Component({
  selector: 'app-skills',
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrls: ['./skills.scss']
})
export class SkillsComponent {
  skillCategories: SkillCategory[] = [

  ];
}
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OnlineCourse } from '../../models/online-course.model';

@Component({
  selector: 'app-course-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './course-card.html',
  styleUrls: ['./course-card.css']
})
export class CourseCardComponent {
  @Input() course!: OnlineCourse;
}
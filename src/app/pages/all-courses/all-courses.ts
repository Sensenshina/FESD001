import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OnlineCourse } from '../../models/online-course.model';
import { CourseService } from '../../services/course.service';

@Component({
  selector: 'app-all-courses',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './all-courses.html',
  styleUrls: ['./all-courses.css']
})
export class AllCoursesComponent implements OnInit {
  courses: OnlineCourse[] = [];

  constructor(private courseService: CourseService) { }

  ngOnInit(): void {
    this.courses = this.courseService.getAllCourses();
  }
}
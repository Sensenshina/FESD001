import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { OnlineCourse } from '../../models/online-course.model';
import { CourseService } from '../../services/course.service';
import { CourseCardComponent } from '../../components/course-card/course-card';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, CourseCardComponent],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent implements OnInit {
  promotedCourses: OnlineCourse[] = [];

  constructor(private courseService: CourseService) { }

  ngOnInit(): void {
    this.promotedCourses = this.courseService.getPromotedCourses();
  }
}
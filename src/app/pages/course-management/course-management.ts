import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OnlineCourse } from '../../models/online-course.model';
import { CourseService } from '../../services/course.service';

@Component({
  selector: 'app-course-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './course-management.html',
  styleUrls: ['./course-management.css']
})
export class CourseManagementComponent implements OnInit {
  courses: OnlineCourse[] = [];
  isEditing = false;
  formData: OnlineCourse = new OnlineCourse(0, '', '', 0, '', '', false, '');

  constructor(private courseService: CourseService) { }

  ngOnInit(): void {
    this.loadCourses();
  }

  loadCourses(): void {
    this.courses = this.courseService.getAllCourses();
  }

  addCourse(): void {
    if (this.validateForm()) {
      this.courseService.addCourse(this.formData);
      this.resetForm();
      this.loadCourses();
    }
  }

  editCourse(course: OnlineCourse): void {
    this.formData = { ...course };
    this.isEditing = true;
  }

  updateCourse(): void {
    if (this.validateForm()) {
      this.courseService.updateCourse(this.formData);
      this.resetForm();
      this.loadCourses();
    }
  }

  deleteCourse(courseId: number): void {
    if (confirm('Are you sure you want to delete this course?')) {
      this.courseService.deleteCourse(courseId);
      this.loadCourses();
    }
  }

  resetForm(): void {
    this.formData = new OnlineCourse(0, '', '', 0, '', '', false, '');
    this.isEditing = false;
  }

  validateForm(): boolean {
    if (!this.formData.courseId || !this.formData.title || !this.formData.duration) {
      alert('Please fill in all required fields');
      return false;
    }
    return true;
  }
}
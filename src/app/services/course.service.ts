import { Injectable } from '@angular/core';
import { OnlineCourse } from '../models/online-course.model';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CourseService {
  private courses: OnlineCourse[] = [
    new OnlineCourse(
      1,
      'Microsoft 365',
      'การใช้งานซอฟต์แวร์ในชุด Microsoft 365',
      30,
      'อ.ฐิดามั่นคง ประสิทธิ์',
      'Basic',
      false,
      'course1.png'
    ),
    new OnlineCourse(
      2,
      'Google Workspace',
      'การใช้งานซอฟต์แวร์ในชุด Google Workspace',
      30,
      'อ.บวรทัต นันทพจน์',
      'Basic',
      true,
      'course2.png'
    ),
    new OnlineCourse(
      3,
      'Infographic by Canva',
      'การใช้งานโปรแกรม Canva ในการสร้าง infographic',
      20,
      'อ.เอกฉัท จงจรรยา',
      'Graphic',
      true,
      'course3.png'
    ),
    new OnlineCourse(
      4,
      'Java',
      'การเขียนโปรแกรมเบื้องต้นด้วย Java',
      30,
      'อ.นภัสสร รัศมีโชติ',
      'Coding',
      false,
      'course4.png'
    ),
    new OnlineCourse(
      5,
      'การวิเคราะห์ข้อมูลเบื้องต้น',
      'การวิเคราะห์ข้อมูลเบื้องต้นด้วย Looker Studio',
      20,
      'อ.ณัฏฐพล ปัทมเดชา',
      'Other',
      true,
      'course5.png'
    )
  ];

  private coursesSubject = new BehaviorSubject<OnlineCourse[]>(this.courses);
  public courses$ = this.coursesSubject.asObservable();

  constructor() { }

  getAllCourses(): OnlineCourse[] {
    return this.courses;
  }

  getPromotedCourses(): OnlineCourse[] {
    return this.courses.filter(course => course.promote);
  }

  addCourse(course: OnlineCourse): void {
    this.courses.push(course);
    this.coursesSubject.next(this.courses);
  }

  updateCourse(updatedCourse: OnlineCourse): void {
    const index = this.courses.findIndex(c => c.courseId === updatedCourse.courseId);
    if (index !== -1) {
      this.courses[index] = updatedCourse;
      this.coursesSubject.next(this.courses);
    }
  }

  deleteCourse(courseId: number): void {
    this.courses = this.courses.filter(c => c.courseId !== courseId);
    this.coursesSubject.next(this.courses);
  }

  getCourseById(courseId: number): OnlineCourse | undefined {
    return this.courses.find(c => c.courseId === courseId);
  }
}
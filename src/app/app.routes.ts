import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { AllCoursesComponent } from './pages/all-courses/all-courses';
import { CourseManagementComponent } from './pages/course-management/course-management';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'all-courses', component: AllCoursesComponent },
  { path: 'courses', component: CourseManagementComponent },
  { path: '**', redirectTo: '' }
];
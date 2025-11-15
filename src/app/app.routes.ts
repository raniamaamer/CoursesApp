import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'courses-list',
    pathMatch: 'full',
  },
  {
    path: 'courses-list',
    loadComponent: () => import('./pages/courses-list/courses-list.page').then(m => m.CoursesListPage)
  },
  {
    path: 'course-detail/:id',
    loadComponent: () => import('./pages/course-detail/course-detail.page').then(m => m.CourseDetailPage)
  },
  {
    path: 'add-course',
    loadComponent: () => import('./pages/add-course/add-course.page').then(m => m.AddCoursePage)
  },
  {
    path: 'edit-course/:id',
    loadComponent: () => import('./pages/edit-course/edit-course.page').then(m => m.EditCoursePage)
  },
];
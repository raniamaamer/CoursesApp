import { Injectable } from '@angular/core';
import { Course } from '../models/course.model';

@Injectable({
  providedIn: 'root'
})
export class CoursesService {
  private courses: Course[] = [
    {
      id: '1',
      icon: 'https://ionicframework.com/docs/icons/logo-angular-icon.png',
      title: 'Angular Fundamentals',
      author: 'John Doe',
      keywords: ['Angular', 'TypeScript', 'Web'],
      images: []
    },
    {
      id: '2',
      icon: 'https://ionicframework.com/docs/icons/logo-ionic-icon.png',
      title: 'Ionic Mobile Development',
      author: 'Jane Smith',
      keywords: ['Ionic', 'Mobile', 'Hybrid'],
      images: []
    },
    {
      id: '3',
      icon: 'https://ionicframework.com/docs/icons/logo-react-icon.png',
      title: 'React Native Basics',
      author: 'Bob Johnson',
      keywords: ['React', 'Mobile', 'JavaScript'],
      images: []
    }
  ];

  constructor() { }

  getCourses(): Course[] {
    return this.courses;
  }

  getCourseById(id: string): Course | undefined {
    return this.courses.find(course => course.id === id);
  }

  addCourse(course: Course): void {
    this.courses.push(course);
  }

  updateCourse(id: string, updatedCourse: Course): void {
    const index = this.courses.findIndex(course => course.id === id);
    if (index > -1) {
      this.courses[index] = { ...updatedCourse, id };
    }
  }

  deleteCourse(id: string): void {
    const index = this.courses.findIndex(course => course.id === id);
    if (index > -1) {
      this.courses.splice(index, 1);
    }
  }

  generateId(): string {
    return Date.now().toString();
  }
}
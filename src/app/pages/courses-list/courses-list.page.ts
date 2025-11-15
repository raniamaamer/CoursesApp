import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonList,
  IonItem,
  IonLabel,
  IonAvatar,
  IonChip,
  IonButton,
  IonIcon,
  IonButtons
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { add } from 'ionicons/icons';
import { CoursesService } from '../../services/courses.service';
import { Course } from '../../models/course.model';

@Component({
  selector: 'app-courses-list',
  templateUrl: './courses-list.page.html',
  styleUrls: ['./courses-list.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonList,
    IonItem,
    IonLabel,
    IonAvatar,
    IonChip,
    IonButton,
    IonIcon,
    IonButtons
  ]
})
export class CoursesListPage implements OnInit {
  courses: Course[] = [];

  constructor(
    private coursesService: CoursesService,
    private router: Router
  ) {
    addIcons({ add });
  }

  ngOnInit() {
    this.loadCourses();
  }

  ionViewWillEnter() {
    this.loadCourses();
  }

  loadCourses() {
    this.courses = this.coursesService.getCourses();
  }

  goToCourseDetail(id: string) {
    this.router.navigate(['/course-detail', id]);
  }

  goToAddCourse() {
    this.router.navigate(['/add-course']);
  }
}
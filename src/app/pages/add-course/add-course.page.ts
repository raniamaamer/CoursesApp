import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonButton,
  IonInput,
  IonItem,
  IonLabel,
  IonChip,
  IonIcon,
  IonGrid,
  IonRow,
  IonCol,
  IonCard,
  IonCardContent,
  ToastController
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { camera, images, close, add } from 'ionicons/icons';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { CoursesService } from '../../services/courses.service';
import { Course } from '../../models/course.model';

@Component({
  selector: 'app-add-course',
  templateUrl: './add-course.page.html',
  styleUrls: ['./add-course.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButtons,
    IonBackButton,
    IonButton,
    IonInput,
    IonItem,
    IonLabel,
    IonChip,
    IonIcon,
    IonGrid,
    IonRow,
    IonCol,
    IonCard,
    IonCardContent
  ]
})
export class AddCoursePage implements OnInit {
  title: string = '';
  author: string = '';
  iconUrl: string = '';
  keywordInput: string = '';
  keywords: string[] = [];
  courseImages: string[] = [];

  constructor(
    private router: Router,
    private coursesService: CoursesService,
    private toastController: ToastController
  ) {
    addIcons({ camera, images, close, add });
  }

  ngOnInit() {}

  onPaste(event: any) {
    event.preventDefault();
    const pastedText = event.clipboardData?.getData('text') || '';
    this.iconUrl = pastedText.trim();
  }

  addKeyword(event?: any) {
    if (event) {
      event.preventDefault();
    }
    
    const keyword = this.keywordInput.trim();
    if (keyword && !this.keywords.includes(keyword)) {
      this.keywords.push(keyword);
      this.keywordInput = '';
    }
  }

  removeKeyword(keyword: string) {
    this.keywords = this.keywords.filter(k => k !== keyword);
  }

  async takePicture() {
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Camera
      });

      if (image.dataUrl) {
        this.courseImages.push(image.dataUrl);
      }
    } catch (error) {
      console.error('Error taking picture:', error);
      this.showToast('Erreur lors de la capture de la photo', 'danger');
    }
  }

  async selectFromGallery() {
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Photos
      });

      if (image.dataUrl) {
        this.courseImages.push(image.dataUrl);
      }
    } catch (error) {
      console.error('Error selecting image:', error);
      this.showToast('Erreur lors de la sélection de l\'image', 'danger');
    }
  }

  removeImage(index: number) {
    this.courseImages.splice(index, 1);
  }

  async saveCourse() {
    // Validation
    if (!this.title || !this.author || !this.iconUrl) {
      this.showToast('Veuillez remplir tous les champs obligatoires', 'warning');
      return;
    }

    // Ajouter le dernier mot-clé si présent
    if (this.keywordInput.trim()) {
      this.keywords.push(this.keywordInput.trim());
      this.keywordInput = '';
    }

    const newCourse: Course = {
      id: this.coursesService.generateId(),
      icon: this.iconUrl,
      title: this.title,
      author: this.author,
      keywords: this.keywords,
      images: this.courseImages
    };

    this.coursesService.addCourse(newCourse);
    this.showToast('Cours ajouté avec succès', 'success');
    this.router.navigate(['/courses-list']);
  }

  async showToast(message: string, color: string = 'success') {
    const toast = await this.toastController.create({
      message: message,
      duration: 2000,
      position: 'bottom',
      color: color
    });
    await toast.present();
  }
}
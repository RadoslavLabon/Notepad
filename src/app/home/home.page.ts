import { Component, OnInit } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NotesService } from '../services/notes';
import { 
  IonHeader, IonToolbar, IonTitle, IonContent, 
  IonList, IonItem, IonLabel, IonFab, IonFabButton, 
  IonIcon, IonButton, IonButtons 
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
// 1. Importujeme ikonu koša (trash)
import { add, trash } from 'ionicons/icons';

@Component({
  standalone: true,
  selector: 'app-home',
  templateUrl: './home.page.html',
  imports: [
    CommonModule, 
    RouterModule,
    IonHeader, IonToolbar, IonTitle, IonContent, 
    IonList, IonItem, IonLabel, IonFab, IonFabButton, 
    IonIcon, IonButton, IonButtons
  ]
})
export class HomePage implements OnInit {
  notes: any[] = [];

  constructor(
    private notesService: NotesService,
    private router: Router
  ) {
    // 2. Registrujeme ikony (plusko aj kôš)
    addIcons({ add, trash });
  }

  async ngOnInit() {
    this.notes = await this.notesService.getNotes();
  }

  async ionViewWillEnter() {
    this.notes = await this.notesService.getNotes();
  }

  addNote() {
    this.router.navigate(['/edit', -1]);
  }

  openNote(i: number) {
    this.router.navigate(['/edit', i]);
  }

  // 3. Nová funkcia na mazanie priamo zo zoznamu
  async deleteNote(event: any, i: number) {
    // Toto je dôležité: zabráni to, aby sa kliknutie prenieslo na ion-item a otvorilo poznámku
    event.stopPropagation();
    
    // Vymažeme poznámku cez servis
    await this.notesService.deleteNote(i);
    
    // Okamžite aktualizujeme zoznam, aby zmizla
    this.notes = await this.notesService.getNotes();
  }
}
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // KĽÚČOVÉ PRE PÍSANIE
import { ActivatedRoute, Router } from '@angular/router';
import { NotesService } from '../services/notes';

// Importuj len tie komponenty, ktoré reálne používaš v HTML
import { 
  IonHeader, IonToolbar, IonTitle, IonContent, 
  IonItem, IonInput, IonTextarea, IonButton, 
  IonButtons, IonBackButton 
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-edit',
  templateUrl: './edit.page.html',
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, // Bez tohto nefunguje [(ngModel)]
    IonHeader, IonToolbar, IonTitle, IonContent, 
    IonItem, IonInput, IonTextarea, IonButton, 
    IonButtons, IonBackButton
  ]
})
export class EditPage implements OnInit {
  index: number = -1;
  title: string = '';
  content: string = '';

  constructor(
    private route: ActivatedRoute,
    private notesService: NotesService,
    private router: Router
  ) {}

  async ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    this.index = id ? parseInt(id, 10) : -1;

    if (this.index >= 0) {
      const notes = await this.notesService.getNotes();
      // Kontrola, či poznámka existuje
      if (notes[this.index]) {
        this.title = notes[this.index].title;
        this.content = notes[this.index].content;
      }
    }
  }

  async save() {
    const note = {
      title: this.title,
      content: this.content,
      date: new Date() // Ukladáme aj dátum (voliteľné)
    };

    if (this.index === -1) {
      await this.notesService.addNote(note);
    } else {
      await this.notesService.updateNote(this.index, note);
    }
    this.router.navigate(['/home']);
  }

  async delete() {
    if (this.index >= 0) {
      await this.notesService.deleteNote(this.index);
    }
    this.router.navigate(['/home']);
  }
}
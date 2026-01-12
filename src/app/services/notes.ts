import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';

@Injectable({
  providedIn: 'root'
})
export class NotesService {
  private ready = false;

  constructor(private storage: Storage) {
    this.init();
  }

  async init() {
    await this.storage.create();
    this.ready = true;
  }

  async getNotes() {
    return (await this.storage.get('notes')) || [];
  }

  async saveNotes(notes: any[]) {
    await this.storage.set('notes', notes);
  }

  async addNote(note: any) {
    const notes = await this.getNotes();
    notes.push(note);
    this.saveNotes(notes);
  }

  async updateNote(i: number, note: any) {
    const notes = await this.getNotes();
    notes[i] = note;
    this.saveNotes(notes);
  }

  async deleteNote(i: number) {
    const notes = await this.getNotes();
    notes.splice(i, 1);
    this.saveNotes(notes);
  }
}

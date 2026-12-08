"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class User {
    id;
    name;
    email;
    password;
    phone;
    age;
    notebooks = [];
    constructor(id, name, email, password, phone, age) {
        if (age < 18 || age > 60) {
            throw new Error("Age must be between 18 and 60");
        }
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
        this.phone = phone;
        this.age = age;
    }
    displayInfo() {
        console.log(`Id: ${this.id}`);
        console.log(`Name: ${this.name}`);
        console.log(`Email: ${this.email}`);
        console.log(`Phone: ${this.phone}`);
        console.log(`Age: ${this.age}`);
    }
    addNoteBook(notebook) {
        this.notebooks.push(notebook);
        console.log(`"${notebook.title}" added to "${this.name}"`);
    }
    getNoteBooks() {
        return this.notebooks;
    }
}
const user = new User(1, "mohamed hager", "mohamed@gmail.com", "password123", "01552489754", 26);
// user.displayInfo();
// console.log("----------------------------------------------");
class Admin extends User {
    manageNotes() {
        console.log(`Admin  ${this.name} is managing notes`);
    }
}
const admin = new Admin(1, "admin", "admin@gmail.com", "password123", "01552489754", 26);
// admin.displayInfo();
// admin.manageNotes();
// console.log("----------------------------------------------");
class Note {
    id;
    title;
    content;
    userId;
    constructor(id, title, content, userId) {
        this.id = id;
        this.title = title;
        this.content = content;
        this.userId = userId;
    }
    preview() {
        if (this.content.length <= 50) {
            return this.content;
        }
        return this.content.substring(0, 50) + "...";
    }
}
class NoteBook {
    id;
    title;
    notes = [];
    constructor(id, title) {
        this.id = id;
        this.title = title;
    }
    addNote(note) {
        this.notes.push(note);
        console.log(`"${note.title}" added to "${this.title}"`);
    }
    removeNote(noteId) {
        const idx = this.notes.findIndex((note) => note.id === noteId);
        if (idx === -1) {
            console.log(`Note ${noteId} not found`);
            return;
        }
        const removed = this.notes.splice(idx, 1)[0];
        if (!removed) {
            return;
        }
        console.log(`"${removed.title}" removed from "${this.title}"`);
    }
}
const note1 = new Note(1, "My First Note", "Long contentttttttttttttttttttttttttttttttttttttttttttttttttttttttt", admin);
//   console.log(note1.preview());
//   console.log("----------------------------------------------");
const notebook1 = new NoteBook(1, "Notes");
// notebook1.addNote(note1);
// notebook1.removeNote(1);
//   console.log("----------------------------------------------");
// user.addNoteBook(notebook1);
// console.log("user notebooks:", user.getNoteBooks().length);
// admin.addNoteBook(notebook1);
// console.log("admin notebooks:", admin.getNoteBooks().length);
//   console.log("----------------------------------------------");
class Storage {
    items = [];
    addItem(item) {
        this.items.push(item);
        console.log("Item added to storage");
    }
    removeItem(item) {
        const idx = this.items.indexOf(item);
        if (idx === -1) {
            console.log(`Item not found in Storage`);
            return;
        }
        this.items.splice(idx, 1);
        console.log(`Item removed from Storage`);
    }
    getAllItems() {
        return this.items;
    }
}
const noteStorage = new Storage();
noteStorage.addItem(note1);
console.log("noteStorage items:", noteStorage.getAllItems().length);

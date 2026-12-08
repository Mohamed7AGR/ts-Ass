class User {
  protected id: number;
  protected name: string;
  protected email: string;
  protected password: string;
  protected phone: string;
  protected age: number;
  protected notebooks: NoteBook[] = [];

  constructor(
    id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number,
  ) {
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

  public displayInfo(): void {
    console.log(`Id: ${this.id}`);
    console.log(`Name: ${this.name}`);
    console.log(`Email: ${this.email}`);
    console.log(`Phone: ${this.phone}`);
    console.log(`Age: ${this.age}`);
  }

  public addNoteBook(notebook: NoteBook): void {
    this.notebooks.push(notebook);
    console.log(`"${notebook.title}" added to "${this.name}"`);
  }

  public getNoteBooks(): NoteBook[] {
    return this.notebooks;
  }
}

const user = new User(
  1,
  "mohamed hager",
  "mohamed@gmail.com",
  "password123",
  "01552489754",
  26,
);
// user.displayInfo();
// console.log("----------------------------------------------");

class Admin extends User {
  public manageNotes(): void {
    console.log(`Admin  ${this.name} is managing notes`);
  }
}
const admin = new Admin(
  1,
  "admin",
  "admin@gmail.com",
  "password123",
  "01552489754",
  26,
);
// admin.displayInfo();
// admin.manageNotes();

// console.log("----------------------------------------------");

class Note {
  public id: number;
  public title: string;
  public content: string;
  public userId: User;

  constructor(id: number, title: string, content: string, userId: User) {
    this.id = id;
    this.title = title;
    this.content = content;
    this.userId = userId;
  }

  public preview(): string {
    if (this.content.length <= 50) {
      return this.content;
    }
    return this.content.substring(0, 50) + "...";
  }
}
class NoteBook {
  public id: number;
  public title: string;
  public notes: Note[] = [];

  constructor(id: number, title: string) {
    this.id = id;
    this.title = title;
  }
  public addNote(note: Note): void {
    this.notes.push(note);
    console.log(`"${note.title}" added to "${this.title}"`);
  }

  public removeNote(noteId: number): void {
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
const note1 = new Note(
  1,
  "My First Note",
  "Long contentttttttttttttttttttttttttttttttttttttttttttttttttttttttt",
  admin,
);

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

class Storage<T> {
  private items: T[] = [];

  public addItem(item: T): void {
    this.items.push(item);
    console.log("Item added to storage");
  }

  public removeItem(item: T): void {
    const idx = this.items.indexOf(item);
    if (idx === -1) {
      console.log(`Item not found in Storage`);
      return;
    }
    this.items.splice(idx, 1);
    console.log(`Item removed from Storage`);
  }

  public getAllItems(): T[] {
    return this.items;
  }
}
const noteStorage = new Storage<Note>();
noteStorage.addItem(note1);
console.log("noteStorage items:", noteStorage.getAllItems().length);
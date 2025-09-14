// NotesManager class for managing collections of notes
// Generated with assistance from ChatGPT for the structure and logic

class NotesManager {
    constructor() {
        this.notes = [];
        this.nextId = 0;
        this.saveInterval = null;
        this.retrieveInterval = null;
    }

    // Static method to get all notes from localStorage
    static getAllNotes() {
        const storedNotes = localStorage.getItem('notes');
        return storedNotes ? JSON.parse(storedNotes) : [];
    }

    // Method to initialize notes from localStorage
    loadFromStorage() {
        const storedNotes = NotesManager.getAllNotes();
        this.notes = [];
        
        storedNotes.forEach(noteData => {
            const note = new Note(noteData.id, noteData.content);
            this.notes.push(note);
            if (noteData.id >= this.nextId) {
                this.nextId = noteData.id + 1;
            }
        });
    }

    // Method to add a new note
    addNote() {
        const note = new Note(this.nextId, '');
        this.notes.push(note);
        this.nextId++;
        return note;
    }

    // Method to remove a note from the manager
    removeNote(id) {
        this.notes = this.notes.filter(note => note.id !== id);
    }

    // Method to save all notes
    saveAllNotes() {
        const notesData = this.notes.map(note => ({
            id: note.id,
            content: note.content
        }));
        localStorage.setItem('notes', JSON.stringify(notesData));
    }

    // Method to start auto-save (for writer page)
    startAutoSave() {
        this.saveInterval = setInterval(() => {
            this.saveAllNotes();
            this.updateLastSavedTime();
        }, 2000); // Save every 2 seconds
    }

    // Method to stop auto-save
    stopAutoSave() {
        if (this.saveInterval) {
            clearInterval(this.saveInterval);
            this.saveInterval = null;
        }
    }

    // Method to start auto-retrieve (for reader page)
    startAutoRetrieve(callback) {
        this.retrieveInterval = setInterval(() => {
            callback();
            this.updateLastRetrievedTime();
        }, 2000); // Retrieve every 2 seconds
    }

    // Method to stop auto-retrieve
    stopAutoRetrieve() {
        if (this.retrieveInterval) {
            clearInterval(this.retrieveInterval);
            this.retrieveInterval = null;
        }
    }

    // Method to update last saved time display
    updateLastSavedTime() {
        const statusElement = document.querySelector('.status-bar');
        if (statusElement) {
            const now = new Date();
            statusElement.textContent = messages.lastSaved + now.toLocaleString('en-US', messages.timeFormat.options);
        }
    }

    // Method to update last retrieved time display
    updateLastRetrievedTime() {
        const statusElement = document.querySelector('.status-bar');
        if (statusElement) {
            const now = new Date();
            statusElement.textContent = messages.lastRetrieved + now.toLocaleString('en-US', messages.timeFormat.options);
        }
    }
}
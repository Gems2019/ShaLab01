// Note class for individual note management
// Generated with assistance from ChatGPT for the structure and logic

class Note {
    constructor(id, content = '') {
        this.id = id;
        this.content = content;
        this.container = null;
        this.textarea = null;
        this.removeButton = null;
    }

    // Method to create DOM elements for the note
    createElement() {
        // Create container div
        this.container = document.createElement('div');
        this.container.className = 'note-container';
        this.container.setAttribute('data-note-id', this.id);
        
        // Create textarea
        this.textarea = document.createElement('textarea');
        this.textarea.className = 'note-textarea';
        this.textarea.value = this.content;
        this.textarea.placeholder = `Note ${this.id + 1}`;
        
        // Create remove button
        this.removeButton = document.createElement('button');
        this.removeButton.className = 'remove-btn';
        this.removeButton.textContent = messages.removeButton;
        
        // Add event listeners using arrow functions to maintain 'this' context
        this.textarea.addEventListener('input', (event) => {
            this.content = event.target.value;
            this.saveToStorage();
        });
        
        this.removeButton.addEventListener('click', () => {
            this.remove();
        });
        
        // Append elements
        this.container.appendChild(this.textarea);
        this.container.appendChild(this.removeButton);
        
        return this.container;
    }

    // Method to save note to localStorage
    saveToStorage() {
        const notes = NotesManager.getAllNotes();
        const noteIndex = notes.findIndex(note => note.id === this.id);
        
        if (noteIndex !== -1) {
            notes[noteIndex].content = this.content;
        } else {
            notes.push({id: this.id, content: this.content});
        }
        
        localStorage.setItem('notes', JSON.stringify(notes));
    }

    // Method to remove note
    remove() {
        // Remove from DOM
        if (this.container && this.container.parentNode) {
            this.container.parentNode.removeChild(this.container);
        }
        
        // Remove from localStorage
        const notes = NotesManager.getAllNotes();
        const filteredNotes = notes.filter(note => note.id !== this.id);
        localStorage.setItem('notes', JSON.stringify(filteredNotes));
        
        // Remove from notes manager
        if (window.notesManager) {
            window.notesManager.removeNote(this.id);
        }
    }
}
// Storage utility class for localStorage operations
// Generated with assistance from ChatGPT for the structure and logic

class StorageUtils {
    // Check if localStorage is supported
    static isStorageSupported() {
        return typeof(Storage) !== "undefined";
    }
    
    // Initialize storage check and display error if not supported
    static initializeStorage() {
        if (!this.isStorageSupported()) {

            const paragraph = document.createElement(messages.storageNotSupported);
            paragraph.textContent = messages.storageNotSupported;
            document.body.appendChild(paragraph);
            window.stop();
            return false;
        }
        return true;
    }
    
    // Get item from localStorage with error handling
    static getItem(key) {
        try {
            return localStorage.getItem(key);
        } catch (error) {
            console.error('Error reading from localStorage:', error);
            return null;
        }
    }
    
    // Set item in localStorage with error handling
    static setItem(key, value) {
        try {
            localStorage.setItem(key, value);
            return true;
        } catch (error) {
            console.error('Error writing to localStorage:', error);
            return false;
        }
    }
    
    // Remove item from localStorage with error handling
    static removeItem(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (error) {
            console.error('Error removing from localStorage:', error);
            return false;
        }
    }
}
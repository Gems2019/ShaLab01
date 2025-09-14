// Main application initialization and cleanup
// Generated with assistance from ChatGPT for the structure and logic

// Initialize storage check
StorageUtils.initializeStorage();

// Clean up intervals when page unloads
window.addEventListener('beforeunload', () => {
    if (window.notesManager) {
        window.notesManager.stopAutoSave();
        window.notesManager.stopAutoRetrieve();
    }
});

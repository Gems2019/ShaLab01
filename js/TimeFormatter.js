// TimeFormatter utility class for time formatting operations
// Generated with assistance from ChatGPT for the structure and logic

class TimeFormatter {
    static getCurrentTimeString() {
        const now = new Date();
        return now.toLocaleString('en-US', messages.timeFormat.options);
    }
    
    static formatDate(date, options = null) {
        const formatOptions = options || messages.timeFormat.options;
        return date.toLocaleString('en-US', formatOptions);
    }
    
    static getCurrentTimestamp() {
        return new Date().getTime();
    }
}
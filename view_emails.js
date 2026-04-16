const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Connect to the database
const db = new sqlite3.Database(path.join(__dirname, 'database.db'), (err) => {
    if (err) {
        console.error('Error opening database', err.message);
        return;
    }
});

console.log('--- Current Waitlist Entries ---');

// Query all entries
db.all('SELECT * FROM waitlist', [], (err, rows) => {
    if (err) {
        throw err;
    }
    
    if (rows.length === 0) {
        console.log('The waitlist is currently empty.');
    } else {
        rows.forEach((row) => {
            console.log(`ID: ${row.id} | Email: ${row.email} | Time: ${row.created_at}`);
        });
    }
    
    // Close the connection
    db.close();
});

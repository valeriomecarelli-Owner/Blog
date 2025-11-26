/* global use, db */
// MongoDB Playground
// To disable this template go to Settings | MongoDB | Use Default Template For Playground.
// Make sure you are connected to enable completions and to be able to run a playground.
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.
// The result of the last command run in a playground is shown on the results panel.
// By default the first 20 documents will be returned with a cursor.
// Use 'console.log()' to print to the debug output.
// For more documentation on playgrounds please refer to
// https://www.mongodb.com/docs/mongodb-vscode/playgrounds/

// Seleziona il database blogDB
use('blogDB');

console.log("DB selezionato:", db.getName());

// modifica il contenuto del content con id = 69135aba81766f2553a1c2ee con un nuovo titolo
/* db.contents.updateOne(
    { _id: ObjectId("69135aba81766f2553a1c2ee") },
    { $set: { titolo: "Vancanza a Londra", contenuto: "Dicembre con Sofia" } }
);
 */

// Aggiungi un commento al contenuto con id = 69135aba81766f2553a1c2ee
/* const nuovoCommento = {
    postId: ObjectId("69135aba81766f2553a1c2ee"),
    autore: "Giorgio",
    testo: "Non dimenticare Tower Bridge",
    data: new Date() 
};

db.comments.insertOne(nuovoCommento); */

// trova tutti i documenti della collection users
db.users.find({});
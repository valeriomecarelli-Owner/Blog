# 📝 Esercizio Blog

Un piccolo blog backend (con frontend statico incluso) per esercitarsi con **Node.js**, **Express**, **MongoDB** e la creazione di API REST.  
Il progetto include anche **documentazione interattiva con Swagger** e supporto per il **debugging**!


## 🧪 Cosa fa?

- ✅ **Gestione utenti**: crea e visualizza autori
- ✅ **Pubblicazione di post**: con titolo, testo e upload di immagini
- ✅ **Commenti**: aggiungi commenti ai post
- ✅ **Eliminazione**: cancella post (e in futuro commenti)
- 📄 **Documentazione API** automatica con Swagger (`/api-docs`)
- 💻 **Frontend semplice** in HTML/JS per testare le API direttamente dal browser
- 🐛 **Debugging** supportato (usa `npm run debug`)

> Tutto è pensato per imparare: strutture MVC-like, upload file, relazioni tra collezioni MongoDB, e documentazione API.


## 🛠️ Tecnologie

- **Backend**: Node.js + Express
- **Database**: MongoDB Atlas (via connection string nel `.env`)
- **Upload**: Multer (immagini salvate in `/uploads`)
- **Documentazione**: Swagger UI + OpenAPI (da `swagger.yaml`)
- **Strumenti**: VS Code (con estensione MongoDB), NoSQL Booster (opzionale)


## 📦 Prerequisiti

- Node.js (v18+)
- Un account MongoDB (usato MongoDB Atlas)
- (Opzionale) VS Code + estensione MongoDB


## ⚙️ Come avviare

1. **Installa le dipendenze**:
    npm install

2. **Assicurati di avere un file .env nella root con**:
    MONGODB_URI=mongodb+srv://valeriomecarelli_db_user:...@nodecluster.v4qpivd.mongodb.net/blogDB?appName=nodeCluster
    PORT=3001

3. **Avvia il Server**:
    # In sviluppo (con ricaricamento automatico) --> npm run dev
    # In debug (per il debugger di VS Code) --> npm run debug

4. **Apri il browser**:
    Frontend: http://localhost:3001
    Documentazione API: http://localhost:3001/api-docs

**Struttura del Progetto**
esercizio-blog/
├── .vscode/              # Configurazione del debugger VS Code (launch.json)
├── public/               # Frontend statico (HTML + JS)
├── uploads/              # Immagini caricate
├── config/
│   ├── db.js             # Connessione a MongoDB
│   └── swagger.js        # Caricamento della documentazione Swagger da swagger.yaml
├── controllers/          # Logica delle API
├── models/               # Modelli Mongoose
├── routes/               # Rotte Express
├── middleware/           # Multer per upload
├── swagger.yaml          # Documentazione OpenAPI
├── server.js             # Punto di ingresso
├── .env                  # Configurazione
└── README.md

## 💡 Note utili

- Il frontend permette di creare utenti, post (con immagine) e commenti direttamente dal browser.
- Le immagini vengono salvate nella cartella `uploads/` e servite staticamente.
- La documentazione Swagger usa campi in italiano (`nome`, `titolo`, `contenuto`, `testo`, ecc.) per allinearsi ai modelli Mongoose.
- Per esercitarti con il debugging, esegui `npm run debug` e poi usa **F5 in VS Code** per collegarti al processo (grazie al file `.vscode/launch.json`).

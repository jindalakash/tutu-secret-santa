/* =========================================================
   TUTU SECRET SANTA — SET UP HERE
   - name: what people type (first name). aka: other spellings / nicknames accepted.
   - photo: path to a face photo (e.g. "faces/riya.jpg"), or "" for an illustrated badge.
   - SEED: change this number once to reshuffle the whole draw. Don't change it (or the
     names) after the link has gone out, or everyone's match changes.
   - FIREBASE_CONFIG: paste the firebaseConfig object from the Firebase console here.
     Leave it null to run without the lock (names are then remembered per phone only).
   ========================================================= */
window.TSS = {
  PEOPLE: [
    {name:"Aarav", aka:[], photo:""},
    {name:"Diya",  aka:[], photo:""},
    {name:"Kabir", aka:[], photo:""},
    {name:"Meera", aka:[], photo:""},
    {name:"Rohan", aka:[], photo:""},
    {name:"Anaya", aka:[], photo:""},
    {name:"Vihaan",aka:[], photo:""},
    {name:"Isha",  aka:[], photo:""},
    {name:"Arjun", aka:[], photo:""},
  ],
  SEED: 251226,
  EXCHANGE: {month:12, day:25}, // gift exchange day, for the countdown
  BUDGET: "₹1,000",

  FIREBASE_CONFIG: null,
  /* example:
  FIREBASE_CONFIG: {
    apiKey: "AIza...",
    authDomain: "tutu-secret-santa.firebaseapp.com",
    projectId: "tutu-secret-santa",
    appId: "1:123:web:abc"
  },
  */
};

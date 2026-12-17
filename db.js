/* Shared Firebase lock: one document per person in the "reveals" collection.
   The security rules (firestore.rules) only allow creating a document, never changing or
   deleting it, so once a name is revealed it stays revealed on every device.
   Only who revealed and when is stored, never who they got. */
(() => {
  const V = "10.14.1";
  const cfg = window.TSS.FIREBASE_CONFIG;
  const key = name => (name||"").normalize("NFKD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z]/g,"");
  const timeout = (p, ms) => Promise.race([p, new Promise((_, r) => setTimeout(() => r(new Error("timeout")), ms))]);

  let ready = null;
  const load = () => ready ??= Promise.all([
    import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`),
    import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`),
  ]).then(([a, f]) => ({ f, db: f.getFirestore(a.initializeApp(cfg)) }))
    .catch(e => { ready = null; throw e; });

  window.SantaDB = {
    on: !!cfg,
    /* true if this person has already revealed (on any device) */
    async isRevealed(name) {
      if (!cfg) return false;
      const { f, db } = await timeout(load(), 10000);
      const snap = await timeout(f.getDocFromServer(f.doc(db, "reveals", key(name))), 10000);
      return snap.exists();
    },
    /* atomically marks this person as revealed; false if someone already did */
    async claim(name) {
      if (!cfg) return true;
      const { f, db } = await timeout(load(), 10000);
      return timeout(f.runTransaction(db, async tx => {
        const ref = f.doc(db, "reveals", key(name));
        if ((await tx.get(ref)).exists()) return false;
        tx.set(ref, { name, at: f.serverTimestamp() });
        return true;
      }), 12000);
    },
    /* live list of who has revealed, for status.html */
    async watch(cb, onErr) {
      if (!cfg) throw new Error("not configured");
      const { f, db } = await timeout(load(), 10000);
      return f.onSnapshot(f.collection(db, "reveals"),
        s => cb(s.docs.map(d => ({ id: d.id, ...d.data() }))), onErr);
    },
  };
})();

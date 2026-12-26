// 1. Paste your Firebase web config here
const firebaseConfig = {
    apiKey: "AIzaSyB3BdRJ3yoCbiN5dWQuvwyQ7-9WKP_HW3U",
    authDomain: "sara-s-site.firebaseapp.com",
    projectId: "sara-s-site",
    appId: "1:220118129632:web:bd08d34dd1b4363a056985"
};

const $ = id => document.getElementById(id);
const chat = $('chat'), status = $('chatStatus'), list = $('messages');

// ---- Swiping (works even if Firebase can't load) ----
function setOpen(open) {
    chat.classList.toggle('open', open);
    chat.inert = !open;
    if (!open) document.activeElement?.blur();
}
$('openChat').onclick = () => setOpen(true);
$('closeChat').onclick = () => setOpen(false);

let start = null;
addEventListener('touchstart', e => {
    start = e.touches.length === 1 ? e.touches[0] : null;
}, { passive: true });
addEventListener('touchend', e => {
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    const dy = e.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > 60 && Math.abs(dx) > 1.5 * Math.abs(dy)) setOpen(dx < 0);
}, { passive: true });

// ---- Chat ----
async function startChat() {
    const base = 'https://www.gstatic.com/firebasejs/12.4.0/firebase-';
    const [{ initializeApp }, A, F] = await Promise.all(
        ['app', 'auth', 'firestore'].map(name => import(`${base}${name}.js`))
    );
    const app = initializeApp(firebaseConfig);
    const auth = A.getAuth(app);
    const db = F.getFirestore(app);
    const messages = F.collection(db, 'messages');
    let stop;

    $('loginForm').onsubmit = async e => {
        e.preventDefault();
        status.textContent = 'Logging in…';
        try {
            await A.signInWithEmailAndPassword(auth, $('email').value, $('password').value);
        } catch {
            status.textContent = "Couldn't log in. Check your email, password and connection.";
        }
    };

    A.onAuthStateChanged(auth, user => {
        stop?.();
        list.replaceChildren();
        $('loginForm').hidden = !!user;
        $('sendForm').hidden = !user;
        status.textContent = '';
        if (!user) return;

        const latest = F.query(messages, F.orderBy('createdAt'), F.limitToLast(100));
        stop = F.onSnapshot(latest, snap => {
            list.replaceChildren(...snap.docs.map(doc => {
                const m = doc.data({ serverTimestamps: 'estimate' });
                const bubble = document.createElement('div');
                bubble.className = m.uid === user.uid ? 'msg mine' : 'msg';
                bubble.textContent = m.text;
                const meta = document.createElement('small');
                meta.textContent = `${m.name} · ${m.createdAt.toDate().toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}`;
                bubble.append(meta);
                return bubble;
            }));
            list.scrollTop = list.scrollHeight;
        }, () => status.textContent = "Can't load messages. This account may not have access.");
    });

    $('sendForm').onsubmit = e => {
        e.preventDefault();
        const text = $('text').value.trim();
        const user = auth.currentUser;
        if (!text || !user) return;
        $('text').value = '';
        F.addDoc(messages, {
            uid: user.uid,
            name: user.email.split('@')[0],
            text,
            createdAt: F.serverTimestamp()
        }).catch(() => status.textContent = "Message didn't send.");
    };
}

startChat().catch(err => {
    console.error(err);
    status.textContent = "Chat couldn't start. Check your connection and Firebase config.";
});

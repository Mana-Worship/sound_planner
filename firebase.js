import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getDatabase, ref, set, onValue } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-database.js";

const firebaseConfig = {
    apiKey: "AIzaSyCrYwbTAAOSwnCuPNn7uXbWjhDcU8UGDEI",
    authDomain: "mana-worship.firebaseapp.com",
    databaseURL: "https://mana-worship-default-rtdb.firebaseio.com",
    projectId: "mana-worship",
    storageBucket: "mana-worship.firebasestorage.app",
    messagingSenderId: "776854746970",
    appId: "1:776854746970:web:8d098798d11b0df6ac6563"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

window.fbDb = db;
window.fbRef = ref;
window.fbSet = set;
window.fbOnValue = onValue;
window.fbSyncStatus = "connecting";
window.dataReady = false;
window.markDataReady = function () {
    window.dataReady = true;
    document.documentElement.classList.remove("is-loading");
};

const dataRef = ref(db, "mana_soundtech_plan_v2");
onValue(
    dataRef,
    (snapshot) => {
        const serverData = snapshot.val();
        if (serverData) {
            window.fbSyncStatus = "synced";
            window.currentWorshipData = serverData;
            window.markDataReady();
            if (typeof window.populateMemberDropdown === "function") {
                window.populateMemberDropdown();
            }
            if (typeof window.renderMainView === "function") {
                window.renderMainView();
            }
        } else {
            window.fbSyncStatus = "empty_seeded";
            window.markDataReady();
            set(dataRef, window.initialData).catch((err) => {
                console.error("Error al inicializar nodo en Firebase:", err);
            });
        }
    },
    (error) => {
        window.fbSyncStatus = "error";
        window.markDataReady();
        if (typeof window.renderMainView === "function") window.renderMainView();
        console.error("Error de lectura en Firebase onValue:", error);
    }
);

const noticiasList = document.getElementById('noticias-list');

// js/app_not.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getDatabase, ref, push } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

// Configuración de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyDmM2LplT1jNHMFRR8lweMV08c7CMFrrkQ",
  authDomain: "comuniti-dd664.firebaseapp.com",
  databaseURL: "https://comuniti-dd664-default-rtdb.firebaseio.com",
  projectId: "comuniti-dd664",
  storageBucket: "comuniti-dd664.firebasestorage.app",
  messagingSenderId: "94300518955",
  appId: "1:94300518955:web:6e64eceb82f1d6d142086e"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

// Escuchar el formulario
document.getElementById('task-form').addEventListener('submit', function(e) {
  e.preventDefault();

  const title = document.getElementById('task-title').value;
  const description = document.getElementById('task-description').value;

  if (title.trim() === '' || description.trim() === '') {
    alert('Por favor completa todos los campos');
    return;
  }
try {
  // Guardar datos en Firebase
  push(ref(database, 'noticias'), {
    titulo: title,
    noticia: description,
    fecha: new Date().toISOString()
  })
  .then(() => {
    alert('Noticia guardada correctamente');
    document.getElementById('task-form').reset();
  })
  .catch((error) => {
    console.error('Error al guardar:', error);
  });
}finally {
    loading.style.display = "none";
    submit.disabled = false;
  }
  

});

import { onValue } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

// Mostrar noticias en la página
const noticiasRef = ref(database, 'noticias');

onValue(noticiasRef, (snapshot) => {
  noticiasList.innerHTML = ''; // Limpiar antes de mostrar

  snapshot.forEach((childSnapshot) => {
    const noticia = childSnapshot.val();
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${noticia.titulo}</td>
      <td>${noticia.fecha}</td>
      <td>${noticia.noticia}</td>
    `;
    noticiasList.appendChild(tr);
  });
});

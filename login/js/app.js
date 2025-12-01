//Registro
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";

// La instancia de auth ya está disponible desde el HTML (como window.auth)

function Registrar() {
  const email = document.getElementById("email").value;
  const pass = document.getElementById("pass").value;

  createUserWithEmailAndPassword(window.auth, email, pass)
    .then((userCredential) => {
      console.log("Usuario creado:", userCredential.user);
    })
    .catch((error) => {
      console.error(error.code, error.message);
    });
}

// Ingreeso

function Ingreso() {
  const users = document.getElementById("users").value;
  const passw = document.getElementById("passw").value;

  signInWithEmailAndPassword(window.auth, users, passw)
    .then((userCredential) => {
      console.log("Ingreso exitoso:", userCredential.user);
    aparece();
    setTimeout(() => {
  window.location.href = "../noticias/admin-noticias.html";
}, 1500);
    })
    .catch((error) => {
      console.error(error.code, error.message);
      observador();
    });
}

function observador() {
  onAuthStateChanged(window.auth, (user) => {
    if (user) {
    } else {
      console.log("No existe Usuario");
    }
  });
}
window.Registrar = Registrar;
window.Ingreso = Ingreso;


function aparece() {
  var contenido = document.getElementById("contenido");
  contenido.innerHTML = ` 
    <p>Bienvenido</p>
    `;
}

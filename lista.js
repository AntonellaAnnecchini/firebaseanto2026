 // Import the functions you need from the SDKs you need
 import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
 import { getDatabase, ref, onValue } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-database.js";

 // TODO: Add SDKs for Firebase products that you want to use
 // https://firebase.google.com/docs/web/setup#available-libraries

 // Your web app's Firebase configuration
 // For Firebase JS SDK v7.20.0 and later, measurementId is optional
 const firebaseConfig = {
    apiKey: "AIzaSyA7xSCCamuAvgNuZwS9enhRBHAxymHwyLg",
    authDomain: "academiadatos2026.firebaseapp.com",
    databaseURL: "https://academiadatos2026-default-rtdb.firebaseio.com",
    projectId: "academiadatos2026",
    storageBucket: "academiadatos2026.firebasestorage.app",
    messagingSenderId: "331324345293",
    appId: "1:331324345293:web:d5413305db8aea16721284",
    measurementId: "G-GDRNSP0CY9"
 };



// Inicializamos la app de firebase
const app = initializeApp(firebaseConfig);
//Inicializamos la base de datos
const db = getDatabase(app);

//Referenciamos el elemento del DOM donde mostraremos la lista de tareas
let tabla = document.querySelector(".tabla-Profesores");

// 🔹 Creamos una referencia a la rama "estudiantes"
const refProfesores = ref(db, "Profesores");

// 🔹 Escuchamos los cambios en tiempo real en la rama "estudiantes
// La función onValue se ejecuta cada vez que hay un cambio en los datos de la referencia especificada
onValue(refProfesores, (datos) => {
    console.log(datos)
    //Obtenemos la información de los estudiantes
    let Profesores = datos.val();
    //Limpiamos la lista antes de actualizarla
    tabla.innerHTML = "";
    //Recorremos los datos obtenidos de los estudiantes
    for (let dni in Profesores) {
        tabla.innerHTML += `
        <tr>
            <td>${dni}</td>
            <td>${Profesores[dni].apellido}</td>
            <td>${Profesores[dni].nombre}</td>
            <td>${Profesores[dni].edad}</td>
            <td>${Profesores[dni].ingreso}</td>
            <td>${Profesores[dni].danza}</td>
        </tr>
        `;
        
    }

})
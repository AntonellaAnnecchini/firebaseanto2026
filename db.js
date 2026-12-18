//Importamos los modulos necesarios de firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
//Modulos de la base de datos: Cada uno de estos modulos nos permite realizar diferentes operaciones en la base de datos
//Por ejemplo, "getDatabase" nos permite obtener una instancia de la base de datos, 
// "ref" nos permite crear referencias a ubicaciones específicas en la base de datos,
//"push" nos permite agregar nuevos datos a una lista, 
// "onValue" nos permite escuchar cambios en los datos en tiempo real, y 

// "set" nos permite escribir datos en una ubicación específica.
import { getDatabase, ref, set } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-database.js";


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

//Seleccionamos los elementos del DOM donde mostraremos los datos
//y donde agregaremos nuevos datos
//Primero los  iunput para agregar nuevos estudiantes
let inputNombre = document.querySelector("#nombre");
let inputApellido = document.querySelector("#apellido");
let inputEdad = document.querySelector("#edad");
let inputDni = document.querySelector("#dni");
let inputIngreso = document.querySelector("#ingreso");
let inputDanza = document.querySelector("#danza");
let ProfesoresRef
//y el boton
let btnAgregar = document.querySelector("#agregar");


btnAgregar.onclick = function () {
    //Creamos una referencia a la ubicación "estudiantes" en la base de datos
    //Y con el dni como clave unica
    //Esto asegura que cada estudiante se almacene bajo su dni
  ProfesoresRef = ref(db, 'Profesores/' + inputDni.value);
    
    //Usamos la función "set" para escribir los datos del nuevo estudiante en la base de datos
    //Le indicamos donde almacenar los datos y qué datos almacenar


    set(ProfesoresRef, {
        //Tomamos cada dato desde los inputs del formulario
        nombre: inputNombre.value,
        apellido: inputApellido.value,
        edad: inputEdad.value,
        ingreso: inputIngreso.value,
        danza: inputDanza.value,
    })


        //Agregamos algunas alertas para indicar que los datos se han agregado correctamente
        //o si hubo un error al agregar los datos
        //Usamos la función "then" para manejar el caso exitoso
        .then(() => {
            alert("Profesor agregado correctamente");
        })
        //Usamos la función "catch" para manejar errores
        .catch((error) => {
            alert("Error al agregar Profesor: " + error.message);
        }); 

}
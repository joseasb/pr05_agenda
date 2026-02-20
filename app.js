const form = document.getElementById("formContacto");
const inpNombre = document.getElementById("inpNombre");
const inpApellidos = document.querySelector("#inpApellidos");
const inpTelNumero = document.querySelector("#inpTelNumero");
const btnAddTel = document.querySelector("#btnAddTel");
const ulTelefonos = document.querySelector("#ulTelefonos");
const btnBorrarTodo = document.querySelector("#btnBorrarTodo");
const secContactos = document.querySelector("#secContactos");

let telefonos = [];

form.addEventListener("submit", guardarContacto);
btnAddTel.addEventListener("click", agregarTlf);
btnBorrarTodo.addEventListener("click", borrarAgenda);

s
function agregarTlf(){

    if ((inpTelNumero.value.trim().length !== 9)){
        alert("No tiene 9 numeros");
        inpTelNumero.focus();
        return;
    }

    const telefono = Number(inpTelNumero.value);

    if (Number.isNaN(telefono)){
        alert("Esto no es un numero");
        inpTelNumero.focus();
        return;
    }

  
    const li = document.createElement("li");
    li.textContent = telefono;
    ulTelefonos.appendChild(li);

    telefonos.push(telefono);


}


function guardarContacto(event){
    event.preventDefault();
    
    if (inpNombre.value.trim().length === 0){
        alert("El nombre esta vacio");
        inpNombre.focus();
        return;
    } else if (inpApellidos.value.trim().length === 0){
        alert("El apellido esta vacio");
        inpApellidos.focus();
        return;
    }

    if (telefonos.length === 0){
        alert("No hay ningun numero")
        inpTelNumero.focus();
        return;
    }

    const contacto = { // creamos objeto "contacto" en formato JSON
        id: Date.now(), 
        nombre: inpNombre.value.trim(),
        apellidos: inpApellidos.value.trim(),
        telefonos: [...telefonos]// copia el array global de telefonos --> (...telefonos) --> lo clona
    }


    agenda = cargarContactos();
    agenda.push(contacto);

    localStorage.setItem("agenda", JSON.stringify(agenda)); // esto lo guarda en localStorage que solo guarda String

    telefonos = [];


    mostarContactos();

}

function cargarContactos() {  //---> Esto evita que la aplicación se detenga si el JSON está corrupto.
    const raw = localStorage.getItem("agenda");

    if (!raw) return [];

    try {
        const data = JSON.parse(raw);
        return Array.isArray(data) ? data : [];
    } catch (error) {
        console.error("JSON inválido:", error);
        return [];
    }
}


function mostarContactos (){

    const agenda = cargarContactos();

    secContactos.innerHTML = "";  

    if (agenda.length === 0){
        secContactos.innerHTML = "No hay contactos";
        return;
    }

    agenda.forEach(contacto => { // el += de debajo de innerthtml es para ir acumulando contactos
        secContactos.innerHTML += `  
        <strong>Nombre</strong><br>
        ${contacto.nombre}<br>
        <strong>Apellido</strong><br>
        ${contacto.apellidos}<br>
        <button onclick="borrarContacto(${contacto.id})">🗑️ Borrar Contacto</button> <br>`


        contacto.telefonos.forEach(telefono =>{
            secContactos.innerHTML += `
            <strong>Telefono</strong><br>
            ${telefono}<br> 
            `
        })
    });

}

function borrarContacto(id){
    
    const agenda = cargarContactos();

    const nuevaAgenda = agenda.filter(contacto => contacto.id !== id);

    localStorage.setItem("agenda", JSON.stringify(nuevaAgenda));

    mostarContactos();
}


function borrarAgenda() {

    localStorage.removeItem("agenda");

    confirm("¿Seguro que quieres borrar toda la agenda?")

    mostarContactos();


}
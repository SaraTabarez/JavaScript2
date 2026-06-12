//Declarar variables

const television= [
    {
        canal: 5, volumen : 1, encender : false
    }

];

//Referencias al Dom

const encender = document.getElementById("btn-encender");
const subirvolumen = document.getElementById("btn-subirvolumen");
const bajarvolumen = document.getElementById("btn-bajarvolumen");
const sigcanal = document.getElementById("btn-sigcanal");
const antcanal = document.getElementById("btn-antcanal");


//Funciones

const pantalla = (vistapantalla) => {
    const volume = vistapantalla.canal <20 ? "" : "";
    const channel = unEstudiante.volumen <100 ? "" : "";

    const tele = `
    <div class="tarjeta ${actpantalla}">
    <h2>${pantalla.canal}</h2>
    <p>Nota: ${pantalla.volumenS}</p>
    <p>${led}</p>
    </div>
    `;
    return pantalla;
}

//Eventos

const renderizartv = (cambiospantalla) => {
    const tele = cambiospantalla.map(
        (opciones) => {
            const configtv = configurartv(opciones);
            return configtv;
        }
    );
    television.innerHTML = tele.join("");
};


//Llamadas a funciones

renderizartv(television);
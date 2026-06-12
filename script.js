//Declarar variables

const television= [
    {
        canal: 5, volumen : 5, encendido : false
    }
];

//Referencias al Dom

const contenedorTv = document.getElementById("contenedor-tv");
const encender = document.getElementById("btn-encender");
const subirvolumen = document.getElementById("btn-subirvolumen");
const bajarvolumen = document.getElementById("btn-bajarvolumen");
const sigcanal = document.getElementById("btn-sigcanal");
const antcanal = document.getElementById("btn-antcanal");


//Funciones

const configurartv = (vistapantalla) => {
    const ledColor = vistapantalla.encendido ? "green" : "red";
    const ledTexto = vistapantalla.encendido ? "ENCENDIDO" : "APAGADO";

    const contenido = vistapantalla.encendido 
        ? `<h2>Canal: ${vistapantalla.canal}</h2><p>Volumen: ${vistapantalla.volumen}</p>`
        : `<h2>PANTALLA APAGADA</h2>`;

    return `
    <div class="tarjeta" style="border: 3px solid #333; padding: 20px; width: 250px; text-align: center; margin: 20px auto; background-color: #f0f0f0;">
        <div class="led" style="width: 15px; height: 15px; background-color: ${ledColor}; border-radius: 50%; margin: 0 auto 10px auto;"></div>
        <p>LED: ${ledTexto}</p>
        <div style="background-color: #222; color: #fff; padding: 20px; min-height: 100px; border-radius: 5px;">
            ${contenido}
        </div>
    </div>
    `;
};

const renderizartv = (cambiospantalla) => {
    const tele = cambiospantalla.map(
        (opciones) => {
            const configtv = configurartv(opciones);
            return configtv;
        }
    );
    contenedorTv.innerHTML = tele.join("");
};


//Eventos

encender.addEventListener("click", () => {
    television[0].encendido = !television[0].encendido;
    renderizartv(television);
});

subirvolumen.addEventListener("click", () => {
    if (television[0].encendido && television[0].volumen < 100) {
        television[0].volumen += 5;
        renderizartv(television);
    }
});

bajarvolumen.addEventListener("click", () => {
    if (television[0].encendido && television[0].volumen > 0) {
        television[0].volumen -= 5;
        renderizartv(television);
    }
});

sigcanal.addEventListener("click", () => {
    if (television[0].encendido) {
        television[0].canal += 1;
        if (television[0].canal > 20) {
            television[0].canal = 1;
        }
        renderizartv(television);
    }
});

antcanal.addEventListener("click", () => {
    if (television[0].encendido) {
        television[0].canal -= 1;
        if (television[0].canal < 1) {
            television[0].canal = 20;
        }
        renderizartv(television);
    }
});


//Llamadas a funciones

renderizartv(television);
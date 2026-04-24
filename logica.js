import { subestaciones, zonasDemanda } from "./datos.js";

// arreglos manuales
let abastecidas = [];
let deficit = [];
let indexAbastecidas = 0;
let indexDeficit = 0;

// recorrer zonas
for (let i = 0; i < zonasDemanda.length; i++) {

    let zona = zonasDemanda[i];
    let energiaNecesaria = zona.megavatiosRequeridos;

    // recorrer subestaciones
    for (let j = 0; j < subestaciones.length; j++) {

        let sub = subestaciones[j];

        if (sub.estado === "activa" && energiaNecesaria > 0) {

            if (sub.megavatios > 0) {

                if (sub.megavatios >= energiaNecesaria) {
                    sub.megavatios = sub.megavatios - energiaNecesaria;
                    energiaNecesaria = 0;
                } else {
                    energiaNecesaria = energiaNecesaria - sub.megavatios;
                    sub.megavatios = 0;
                }
            }
        }
    }

    // resultado de la zona
    if (energiaNecesaria === 0) {
        abastecidas[indexAbastecidas] = zona.zona;
        indexAbastecidas++;
    } else {
        deficit[indexDeficit] = zona.zona;
        indexDeficit++;
    }
}


// 🔹 REPORTE FINAL

console.log("===== REPORTE LUMINIS =====");

// Zonas abastecidas
console.log("ZONAS ABASTECIDAS:");
for (let i = 0; i < indexAbastecidas; i++) {
    console.log("- " + abastecidas[i]);
}

// Zonas con déficit
console.log("ZONAS CON DÉFICIT:");
for (let i = 0; i < indexDeficit; i++) {
    console.log("- " + deficit[i]);
}

// Megavatios restantes (LO QUE FALTABA ✔)
console.log("MEGAVATIOS RESTANTES POR SUBESTACION:");
for (let i = 0; i < subestaciones.length; i++) {
    console.log(
        subestaciones[i].id + ": " + subestaciones[i].megavatios + " MW"
    );
}

// Alertas de mantenimiento
console.log("ALERTA DE MANTENIMIENTO:");
for (let i = 0; i < subestaciones.length; i++) {

    let sub = subestaciones[i];

    if (sub.estado === "activa" && sub.megavatios === 0) {
        console.log("- " + sub.id + " debe apagarse");
    }
}

// Tabla final
console.log("ESTADO FINAL:");
console.table(subestaciones);
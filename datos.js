export const subestaciones = [
{ id: "Sub-Norte", megavatios: 500, estado: "activa" },
{ id: "Sub-Sur", megavatios: 200, estado: "sobrecalentada" },
{ id: "Sub-Este", megavatios: 800, estado: "activa" },
{ id: "Sub-Oeste", megavatios: 0, estado: "mantenimiento" },
{ id: "Sub-Centro", megavatios: 1000, estado: "activa" }
];

export const zonasDemanda = [
{ zona: "Hospital General", megavatiosRequeridos: 300, prioridad: "critica" },
{ zona: "Planta de Bombeo de Agua", megavatiosRequeridos: 150, prioridad: "critica" },
{ zona: "Distrito Financiero", megavatiosRequeridos: 600, prioridad: "alta" },
{ zona: "Sector Residencial A", megavatiosRequeridos: 400, prioridad: "normal" },
{ zona: "Sector Residencial B", megavatiosRequeridos: 900, prioridad: "normal" }
];
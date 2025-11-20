let cursos = [{
        nombre: "Power BI",
        duracion: "5 Horas",
        inversion: "100000",
        id: 1,
    },

    {
        nombre: "SQL",
        duracion: "10 Horas",
        inversion: "120000",
        id: 2,
    },

    {
        nombre: "R",
        duracion: "3 Horas",
        inversion: "90000",
        id: 3,
    },
];

export function listaCursos() {
    cursos.map((curso) => console.log(curso));
}
import { listaCursos } from "../models/modelCusrsos";

let repetir = true;

while (repetir) {
    let opcion = prompt("Seleccione: \n1- Listar cursos\n2- Finalizar");
    switch (opcion) {
        case "1":
            listaCursos();
            break;

        case "2":
            repetir = false;
            console.clear();
            break;
    }
}
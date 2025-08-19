// ej1_metros_cm.js
// Convierte metros a centímetros.

// import readline from "readline";

// const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

// rl.question("Ingrese una cantidad en metros (entero o decimal): ", (dato) => {
//   const metros = Number(dato.replace(",", ".").trim());

//   if (isNaN(metros)) {
//     console.log("⚠️ Debe ingresar un número válido.");
//   } else {
//     console.log("\n--- RESULTADO ---");
//     console.log(`Metros ingresados: ${metros}`);
//     console.log(`Equivalente en centímetros: ${metros * 100}`);
//   }

//   rl.close();
// });

// ej2_promedio_notas.js
// Pide 3 notas y muestra las 3 y el promedio.

// import readline from "readline";

// const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

// rl.question("Nota 1: ", (n1) => {
//   rl.question("Nota 2: ", (n2) => {
//     rl.question("Nota 3: ", (n3) => {
//       const notas = [n1, n2, n3].map(x => Number(x.replace(",", ".").trim()));

//       if (notas.some(isNaN)) {
//         console.log(" Todas las notas deben ser números.");
//       } else {
//         const promedio = (notas[0] + notas[1] + notas[2]) / 3;
//         console.log("\n--- RESULTADO ---");
//         console.log(`Notas: ${notas.join(", ")}`);
//         console.log(`Promedio: ${promedio.toFixed(2)}`);
//       }

//       rl.close();
//     });
//   });
// });

// ej3_descuento_15.js
// Calcula descuento del 15%.

// import readline from "readline";

// const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

// rl.question("Ingrese el precio del producto (decimal): ", (dato) => {
//   const precio = Number(dato.replace(",", ".").trim());

//   if (isNaN(precio) || precio < 0) {
//     console.log("⚠️ Ingrese un precio válido.");
//   } else {
//     const descuento = precio * 0.15;
//     const total = precio - descuento;

//     console.log("\n--- RESULTADO ---");
//     console.log(`Precio del producto: ${precio.toFixed(2)}`);
//     console.log(`Descuento (15%): ${descuento.toFixed(2)}`);
//     console.log(`Precio a pagar: ${total.toFixed(2)}`);
//   }

//   rl.close();
// });

// ej4_perimetro_rectangulo.js
// Calcula el perímetro: P = 2 * (a + h).

import readline from "readline";

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

rl.question("Ingrese el ancho (a): ", (a) => {
  rl.question("Ingrese el alto (h): ", (h) => {
    const ancho = Number(a.replace(",", ".").trim());
    const alto = Number(h.replace(",", ".").trim());

    if (isNaN(ancho) || isNaN(alto) || ancho < 0 || alto < 0) {
      console.log("Los valores deben ser números válidos.");
    } else {
      const perimetro = 2 * (ancho + alto);
      console.log("\n--- RESULTADO ---");
      console.log(`Ancho: ${ancho}, Alto: ${alto}`);
      console.log(`Perímetro: ${perimetro}`);
    }

    rl.close();
  });
});



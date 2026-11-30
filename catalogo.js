// Catálogo del armador de pedidos.
// Editá este archivo para cambiar productos, precios y el número de WhatsApp.
// - whatsapp: número en formato internacional sin "+" ni espacios (Argentina: 549 + característica + número).
// - precio: precio fijo por categoría (en pesos).
// - modelos[].n: el mismo número que usás en la publicación de Marketplace.
// - modelos[].foto: opcional, ruta a una imagen (ej: "img/porta-1.jpg"). Si no hay, se muestra el número.
// DATOS DE EJEMPLO: reemplazalos por los tuyos.
window.CATALOGO = {
  negocio: "Humo & Barro",
  whatsapp: "5491100000000",
  moneda: "$",
  categorias: [
    {
      id: "portasahumerios",
      nombre: "Portasahumerios",
      precio: 4500,
      modelos: [
        { n: 1, nombre: "Luna", colores: ["Negro", "Blanco", "Terracota"] },
        { n: 2, nombre: "Loto", colores: ["Negro", "Dorado"] },
        { n: 3, nombre: "Mano de Fátima", colores: ["Blanco", "Verde agua", "Negro"] },
        { n: 4, nombre: "Hoja", colores: ["Terracota", "Gris"] }
      ]
    },
    {
      id: "velas",
      nombre: "Velas de soja",
      precio: 6000,
      modelos: [
        { n: 1, nombre: "Lavanda", colores: ["Frasco ámbar", "Frasco blanco"] },
        { n: 2, nombre: "Vainilla", colores: ["Frasco ámbar", "Frasco blanco"] },
        { n: 3, nombre: "Palo santo", colores: ["Frasco ámbar"] }
      ]
    },
    {
      id: "hornillos",
      nombre: "Hornillos",
      precio: 8500,
      modelos: [
        { n: 1, nombre: "Clásico", colores: ["Blanco", "Negro"] },
        { n: 2, nombre: "Árbol de la vida", colores: ["Blanco", "Terracota"] }
      ]
    }
  ]
};

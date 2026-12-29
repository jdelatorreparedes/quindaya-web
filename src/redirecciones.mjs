// Direcciones de la antigua tienda que ya no existen. Cada una lleva a la página
// más parecida, para que los enlaces de Google y de redes no acaben en un error.
const base = (process.env.BASE_PATH ?? '').replace(/\/$/, '');
const a = (ruta) => base + ruta;

export const redirecciones = {
  '/cafe-de-especialidad-online': a('/#origenes'),
  '/cafe-de-especialidad': a('/#origenes'),
  '/tienda': a('/#origenes'),
  '/packs-cafe-de-especialidad': a('/#origenes'),
  '/packs/pack-cafe-de-especialidad-las-americas': a('/#origenes'),
  '/packs/cafe-de-especialidad-pack-mundial': a('/#origenes'),
  '/packs/cafe-de-especialidad-pack-america': a('/#origenes'),
  '/cafe-de-especialidad/cafe-de-especialidad-colombia': a('/cafe-de-especialidad/cafe-especialidad-colombia/'),
  '/cafe-de-especialidad/cafe-chiapas-de-mexico-descafeinado': a('/cafe-de-especialidad/cafe-especialidad-mexico/'),
  '/accesorios-para-el-cafe': a('/'),
  '/carrito': a('/'),
  '/empresas': a('/contacto/'),
  '/preguntas-frecuentes-faq': a('/contacto/'),
  '/envios-y-devoluciones': a('/contacto/'),
  '/politica-de-cookies': a('/politica-de-privacidad/'),
};

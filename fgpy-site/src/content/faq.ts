/**
 * Preguntas frecuentes. Respuestas armadas solo con datos ya públicos del sitio
 * (servicios, ficha del chip, capacidad y contacto). Si cambia un dato acá,
 * actualizar también el bloque FAQPage de fgpy-site/index.html.
 */
export type Faq = { q: string; a: string }

export const faq: Faq[] = [
  {
    q: '¿Qué es el chip de biomasa y para qué se usa?',
    a: 'Es biomasa forestal triturada a partir de residuos forestales y subproductos de la industria maderera. Se usa como combustible en calderas industriales, para energía renovable y calefacción.',
  },
  {
    q: '¿Qué servicios forestales ofrece Forestal Paraguay?',
    a: 'Trozado con garra trozadora, chips de biomasa, caminos forestales, transporte forestal, planes de abastecimiento, descarga con garra forestal y fletes de máquinas.',
  },
  {
    q: '¿Dónde opera Forestal Paraguay?',
    a: 'En Encarnación, Itapúa, Paraguay. La operación se hace en monte y la entrega del chip, en la planta del cliente.',
  },
  {
    q: '¿Cómo se produce y se entrega el chip?',
    a: 'Se produce en origen con chipeadora propia y se entrega en la planta del cliente con flota propia. La ficha técnica se entrega junto con la cotización, según el uso de cada planta.',
  },
  {
    q: '¿Qué experiencia y capacidad tienen?',
    a: 'Más de 15 años en el monte, más de 100 proyectos completados y disponibilidad operativa 24/7 en campo, con maquinaria propia.',
  },
  {
    q: '¿Cómo pido una cotización?',
    a: 'Por WhatsApp o teléfono al +595 973 524313, por email a administracion@forestalparaguay.com o con el formulario del sitio. Atención comercial de lunes a viernes, de 8 a 18 h.',
  },
]

/**
 * Contenido propio de cada página de servicio. Se arma solo con datos ya
 * publicados en el sitio (servicios, proceso, capacidad y contacto): no agrega
 * cifras ni promesas nuevas. Si cambia un dato, actualizar también services.ts.
 */
export type ServiceDetail = {
  metaTitle: string
  metaDescription: string
  lead: string
  paragraphs: string[]
  includes: string[]
  imageAlt: string
}

export const serviceDetails: Record<string, ServiceDetail> = {
  trozado: {
    metaTitle: 'Trozado forestal con garra trozadora | Forestal Paraguay',
    metaDescription:
      'Trozado en monte con garra trozadora: corte preciso que reduce el volumen a transportar y agiliza la manipulación de la madera en Itapúa, Paraguay.',
    lead:
      'El trozado define el resto de la cadena: un corte preciso en monte reduce el volumen que se transporta y ordena la carga desde el origen.',
    paragraphs: [
      'Trabajamos con garra trozadora sobre la madera apeada, en la propia plantación. El objetivo es dejar trozas parejas y limpias, listas para la carga y el transporte, sin pasos intermedios que sumen costo o tiempos muertos.',
      'La operación se coordina con el resto de nuestros servicios —caminos, carga y transporte— para que el material salga del monte en las condiciones que pide la planta.',
    ],
    includes: [
      'Corte y dimensionado de trozas en monte',
      'Manipulación con garra trozadora',
      'Coordinación con la carga y el transporte',
      'Operación con maquinaria propia',
    ],
    imageAlt: 'Harvester trozando árboles al borde de una plantación de eucalipto',
  },
  biomasa: {
    metaTitle: 'Chips de biomasa para calderas | Forestal Paraguay',
    metaDescription:
      'Producción de chips de biomasa en origen con chipeadora propia y entrega en planta. Combustible para calderas industriales, energía renovable y calefacción.',
    lead:
      'Producimos chips de biomasa a partir de residuos forestales y subproductos de la industria maderera, en origen y con chipeadora propia.',
    paragraphs: [
      'El chip se usa como combustible en calderas industriales, para energía renovable y calefacción. La ficha técnica se entrega junto con la cotización, según el uso y las condiciones de cada planta.',
      'Al producir en origen y entregar con flota propia, controlamos la cadena completa: desde el residuo en el monte hasta el material puesto en la planta del cliente.',
    ],
    includes: [
      'Producción en origen con chipeadora propia',
      'Materia prima: residuos forestales y subproductos',
      'Entrega en planta con flota propia',
      'Ficha técnica según el uso de la caldera',
    ],
    imageAlt: 'Chipeadora de biomasa forestal en operación',
  },
  caminos: {
    metaTitle: 'Caminos forestales y accesos | Forestal Paraguay',
    metaDescription:
      'Mantenimiento y consolidado de caminos forestales para un acceso seguro y una operación continua en las plantaciones de Itapúa, Paraguay.',
    lead:
      'Sin caminos en condiciones, la cosecha se detiene. Nos ocupamos del mantenimiento y consolidado de los accesos dentro de la plantación.',
    paragraphs: [
      'El trabajo incluye el mantenimiento de los caminos existentes y la consolidación de los tramos que la operación necesita, para que la maquinaria y los camiones lleguen y salgan sin interrupciones.',
      'Se planifica junto con el calendario de cosecha y transporte: el objetivo es que el acceso nunca sea el cuello de botella de la operación.',
    ],
    includes: [
      'Mantenimiento de caminos internos',
      'Consolidado de accesos para camiones',
      'Planificación con el calendario de cosecha',
      'Operación en plantaciones de Itapúa',
    ],
    imageAlt: 'Camino forestal consolidado para el acceso de camiones',
  },
  transporte: {
    metaTitle: 'Transporte forestal de madera | Forestal Paraguay',
    metaDescription:
      'Traslado de madera y productos forestales con equipos adaptados al terreno y flota propia, desde el monte hasta la planta del cliente.',
    lead:
      'Transportamos madera y productos forestales desde el monte hasta la planta, con equipos adaptados al terreno y flota propia.',
    paragraphs: [
      'La carga se coordina con el trozado y con la descarga en destino, para que el camión no espere y la planta reciba el material en el momento previsto.',
      'Operamos en los caminos forestales de Itapúa, con los tiempos y las condiciones que impone cada operación.',
    ],
    includes: [
      'Traslado de madera y productos forestales',
      'Equipos adaptados a caminos de monte',
      'Coordinación de carga y descarga',
      'Flota propia',
    ],
    imageAlt: 'Camión cargado de troncos listo para salir del acopio',
  },
  abastecimiento: {
    metaTitle: 'Planes de abastecimiento de biomasa | Forestal Paraguay',
    metaDescription:
      'Planificación de abastecimiento para un suministro continuo de biomasa y madera: volumen, frecuencia y entregas coordinadas con la planta.',
    lead:
      'Abastecer una planta no es resolver un pedido: es sostener un flujo. Armamos planes de suministro continuo, eficiente y sostenible.',
    paragraphs: [
      'El plan define volumen, frecuencia y puntos de entrega, y se ajusta con el calendario de la planta. La producción en origen y la flota propia permiten cumplir ese ritmo.',
      'Con más de 15 años de operación en el monte y más de 100 proyectos completados, conocemos qué hace falta para que el abastecimiento no se corte.',
    ],
    includes: [
      'Planificación de volumen y frecuencia',
      'Coordinación con la planta del cliente',
      'Producción en origen y flota propia',
      'Seguimiento de la operación',
    ],
    imageAlt: 'Dos forwarders cargados de troncos en el acopio',
  },
  descarga: {
    metaTitle: 'Descarga de camiones con garra forestal | Forestal Paraguay',
    metaDescription:
      'Descarga de camiones con garra forestal en planta: rápida y segura, para reducir tiempos de espera y riesgos operativos.',
    lead:
      'La descarga es donde se pierden los tiempos: un camión esperando es costo para toda la cadena. La resolvemos con garra forestal en planta.',
    paragraphs: [
      'Descargamos los camiones de forma rápida y segura, reduciendo los tiempos de espera y los riesgos de la manipulación manual.',
      'Se coordina con el transporte para que la llegada del camión y la descarga ocurran en la misma ventana.',
    ],
    includes: [
      'Descarga con garra forestal',
      'Reducción de tiempos de espera',
      'Manipulación segura de troncos',
      'Coordinación con el transporte',
    ],
    imageAlt: 'Excavadora con garra manipulando troncos junto a un camión',
  },
  fletes: {
    metaTitle: 'Fletes de maquinaria pesada | Forestal Paraguay',
    metaDescription:
      'Traslado de maquinaria pesada con plancha transportadora, bajo normas de seguridad vigentes, en Itapúa y la región.',
    lead:
      'Mover una máquina de un frente de trabajo a otro requiere equipo y procedimiento. Hacemos fletes de maquinaria pesada con plancha transportadora.',
    paragraphs: [
      'El traslado se hace bajo las normas de seguridad vigentes, con la sujeción y la planificación que exige cada equipo.',
      'Se coordina con el cronograma de la operación para que la máquina llegue al nuevo frente en el momento previsto.',
    ],
    includes: [
      'Plancha transportadora',
      'Sujeción y traslado seguro',
      'Traslado de maquinaria pesada',
      'Coordinación con el cronograma de obra',
    ],
    imageAlt: 'Camión con plancha transportadora para maquinaria pesada',
  },
}

export type Photo = {
  src: string
  alt: string
  caption: string
  w: number
  h: number
}

// Fotos reales de operación: monte, forwarders, carga y transporte en Itapúa.
// Ordenadas alternando vertical y horizontal para que la grilla de columnas quede balanceada.
export const gallery: Photo[] = [
  {
    src: '/img/galeria/harvester_monte.webp',
    alt: 'Harvester trozando árboles al borde de la plantación',
    caption: 'Harvester en el monte',
    w: 1200,
    h: 1600,
  },
  {
    src: '/img/galeria/forwarder_troncos.webp',
    alt: 'Forwarder John Deere cargado con troncos en el callejón de cosecha',
    caption: 'Forwarder John Deere',
    w: 1200,
    h: 900,
  },
  {
    src: '/img/galeria/forwarder_carga.webp',
    alt: 'Forwarder Ponsse cargando troncos con su grúa',
    caption: 'Carga con forwarder',
    w: 1200,
    h: 1600,
  },
  {
    src: '/img/galeria/forwarders_acopio.webp',
    alt: 'Dos forwarders cargados de troncos en el acopio',
    caption: 'Dos forwarders en el acopio',
    w: 1200,
    h: 900,
  },
  {
    src: '/img/galeria/harvester_callejon.webp',
    alt: 'Harvester abriendo un callejón entre eucaliptos',
    caption: 'Callejón de cosecha',
    w: 1200,
    h: 900,
  },
  {
    src: '/img/galeria/carga_camion.webp',
    alt: 'Excavadora cargando troncos en un camión Scania',
    caption: 'Carga del camión',
    w: 1200,
    h: 1600,
  },
  {
    src: '/img/galeria/transporte_troncos.webp',
    alt: 'Camión Scania cargado de troncos listo para salir del acopio',
    caption: 'Transporte de troncos',
    w: 1200,
    h: 1600,
  },
]

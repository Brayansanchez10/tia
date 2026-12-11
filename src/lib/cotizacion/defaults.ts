import { COMPANY_LOGO_SRC } from '@/lib/branding'
import type { CotizacionBranding, CotizacionData } from '@/types/cotizacion'

export const DOCUMENT_TITLE_COTIZACION = 'COTIZACIÓN'
export const DOCUMENT_TITLE_CUENTA = 'CUENTA DE COBRO'

const FOOTER_COTIZADO = 'El valor cotizado corresponde'
const FOOTER_CUENTA = 'El valor de esta cuenta corresponde'

/** Si las notas siguen siendo la plantilla, alinea “cotizado” con el nombre del documento. */
export function footerNotesForDocumentTitle(notes: string, title: string): string {
  const normalized = title.trim().toLocaleLowerCase('es')
  if (normalized.includes('cuenta de cobro')) {
    return notes.replaceAll(FOOTER_COTIZADO, FOOTER_CUENTA)
  }
  if (normalized === 'cotización' || normalized === 'cotizacion') {
    return notes.replaceAll(FOOTER_CUENTA, FOOTER_COTIZADO)
  }
  return notes
}

export const defaultBranding = (): CotizacionBranding => ({
  logoUrl: COMPANY_LOGO_SRC,
  accentColor: '#c5a059',
  headerBgColor: '#141414',
  paperBgColor: '#ffffff',
  textColor: '#1a1a1a',
  mutedColor: '#5a5650',
  panelBgColor: '#f5f1e8',
  tagline: 'Calidad y compromiso — dejando huella',
  documentTitle: DOCUMENT_TITLE_COTIZACION,
})

/**
 * Plantilla inicial: datos de empresa y contacto listos para usar;
 * totales, descripción por bloques y notas quedan vacíos para rellenar en cada caso.
 */
export function createDefaultCotizacion(): CotizacionData {
  return {
    city: 'Bogotá',
    dateLabel: new Intl.DateTimeFormat('es-CO', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date()),
    issuerName: 'CS MARKETING POP DEJADO HUELLA',
    issuerNit: '52743809-9',
    clientName: 'Nombre del cliente',
    conceptSummary: '',
    totalAmount: 0,
    descriptionBlocks: [],
    closingSectionTitle: '',
    closingSectionBody: '',
    unitCost: null,
    unitCostHeading: '',
    unitCostSuffix: '',
    footerNotes: 'CS MARKETING no es responsable de iva segun Art 43 del Estado tributario, por tanto no se genera iva en esta operación. El valor cotizado corresponde al precio ante retencion de ley, el valor neto a Recibir por CS MARKETING estará sujeto a los descuentos y retención en la fuente y retención de iva que practique el pagador con forme a la norma tributaria vigente.',
    signerName: 'MARY LUZ CORTES RIVERA',
    signerTitle: 'Gerente general',
    signerPhone: '323 201 99 74',
    referenceImages: [],
    referenceSectionTitle: '',
    branding: defaultBranding(),
  }
}

// Dirección de otra pantalla de Aptus: en onslate, https://<nombre>.onslate.com/ (igual que siempre); con
// VITE_PANTALLAS_BASE (p. ej. https://aptuslegal.app/aptus) apunta a <base>/<nombre>/, que sí se puede incrustar en Books y Creator.
const pantalla = (nombre: string) => {
  const base = ((import.meta.env ? import.meta.env.VITE_PANTALLAS_BASE as string | undefined : '') || '').replace(/\/+$/, '')
  return base ? `${base}/${nombre}/` : `https://${nombre}.onslate.com/`
}
// Función del proyecto Consolidado (OverviewForAptusFinancials): aptus_overview_services.
// Desarrollo usa el proxy de Vite (mismo origen); VITE_API_BASE_URL la reemplaza si se define.
const FALLBACK_API = 'https://overviewforaptusfinancials-730085095.development.catalystserverless.com/server/aptus_overview_services'
export const API_BASE = import.meta.env.DEV
  ? '/api'
  : (import.meta.env.VITE_API_BASE_URL || FALLBACK_API).replace(/\/$/, '')

// A dónde regresa "Cancelar" si no llega ?origin= (calendario consolidado).
export const CALENDAR_URL = import.meta.env.VITE_CALENDAR_URL || pantalla('universal-aptus-calendar')

// Configuración de abogados (proyecto Configuración): ahí se marca quién puede ser responsable.
export const LAWYERS_URL = import.meta.env.VITE_LAWYERS_URL || pantalla('universal-aptus-lawyersettings')
export const lawyersUrl = (org: string | null) => `${LAWYERS_URL}?organization_id=${encodeURIComponent(org || '')}`

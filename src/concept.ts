export type ConceptId = 'air' | 'mist';

export interface ConceptPalette {
  id: ConceptId;
  colorScheme: 'dark' | 'light';
  label: string;
  canvasBg: string;
  orbPrimary: [number, number, number];
  orbAccent: [number, number, number];
  orbAlphas: [number, number, number];
}

export const CONCEPT_PALETTES: Record<ConceptId, ConceptPalette> = {
  air: {
    id: 'air',
    colorScheme: 'dark',
    label: 'Океанское стекло',
    canvasBg: '#06111a',
    orbPrimary: [58, 128, 166],
    orbAccent: [30, 88, 134],
    orbAlphas: [0.34, 0.26, 0.18],
  },
  mist: {
    id: 'mist',
    colorScheme: 'light',
    label: 'Ледяной туман',
    canvasBg: '#edf3f8',
    orbPrimary: [148, 202, 232],
    orbAccent: [112, 174, 210],
    orbAlphas: [0.36, 0.26, 0.18],
  },
};

function normalizeConcept(raw: string | null | undefined): ConceptId {
  const val = (raw || '').toLowerCase();
  if (val === 'mist' || val === 'b') return 'mist';
  return 'air';
}

export function getActiveConcept(): ConceptId {
  if (typeof window === 'undefined') return 'air';
  const fromData = document.documentElement.dataset.concept;
  if (fromData === 'air' || fromData === 'mist') {
    return fromData;
  }
  try {
    const param = new URLSearchParams(window.location.search).get('concept');
    if (param) return normalizeConcept(param);
  } catch {
    // Ignore malformed query string
  }
  return 'air';
}

export function initConcept(): ConceptId {
  const concept = getActiveConcept();
  const palette = CONCEPT_PALETTES[concept];
  document.documentElement.dataset.concept = concept;
  document.documentElement.style.colorScheme = palette.colorScheme;
  const schemeMeta = document.querySelector('meta[name="color-scheme"]');
  if (schemeMeta) {
    schemeMeta.setAttribute('content', palette.colorScheme);
  }
  return concept;
}

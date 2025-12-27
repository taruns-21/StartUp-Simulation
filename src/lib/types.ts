// Type definitions for EOE 2.0

export interface EventType {
  id: string;
  label: string;
  icon: string;
  color: string;
  image: string;
  templates: Template[];
}

export interface Template {
  id: string;
  name: string;
  image: string;
  cost: number;
  guests: number;
  location: string;
  matchScore: number;
  description?: string;
}

export interface Venue {
  id: string;
  name: string;
  image: string;
  rating: number;
  reviews: number;
  capacity: number;
  price: number;
  type: 'indoor' | 'outdoor' | 'resort' | 'hotel';
  location: string;
  badges: ('verified' | 'premium' | 'new' | 'ai-pick')[];
  available: boolean;
  matchScore: number;
}

export interface Service {
  id: string;
  name: string;
  icon: string;
  price: number;
  pricePerHead?: number;
  vendor: string;
  rating: number;
  style: string;
  status: 'available' | 'quoted' | 'confirmed';
  badges: ('verified' | 'premium' | 'new')[];
}

export interface Agent {
  id: string;
  name: string;
  role: string;
  avatar: string;
  status: 'idle' | 'processing' | 'complete' | 'error';
  progress: number;
  currentTask: string | null;
  color: string;
}

export interface Decision {
  id: string;
  timestamp: Date;
  agentId: string;
  agentName: string;
  type: 'user' | 'ai' | 'warning' | 'success';
  message: string;
  details?: string;
}

export interface Metrics {
  apiCalls: number;
  processingTime: number;
  confidenceScore: number;
  budgetUtilization: number;
  vendorsContacted: number;
  optionsAnalyzed: number;
}

export interface SimulationState {
  // Navigation
  currentScreen: number;
  direction: 1 | -1;

  // Event Data
  eventType: string | null;
  eventLabel: string | null;
  location: string;
  date: string;
  guestCount: number;
  budget: number;
  pathTaken: 'template' | 'scratch' | null;
  selectedTemplate: Template | null;

  // Selections
  selectedVenue: Venue | null;
  selectedCaterer: Service | null;
  selectedPhotographer: Service | null;
  selectedMusic: Service | null;
  selectedServices: Service[];

  // AI State
  agents: Agent[];
  activeAgent: string | null;
  decisions: Decision[];
  metrics: Metrics;

  // Animation State
  isAnimating: boolean;
  lastAction: Date;
  showConfetti: boolean;

  // Computed
  totalCost: number;

  // Actions
  nextScreen: () => void;
  prevScreen: () => void;
  setEventType: (type: string, label: string) => void;
  setTemplate: (template: Template) => void;
  setPathTaken: (path: 'template' | 'scratch') => void;
  setBasics: (data: { location: string; date: string; guestCount: number; budget: number }) => void;
  selectVenue: (venue: Venue) => void;
  toggleService: (service: Service) => void;
  addDecision: (decision: Omit<Decision, 'id' | 'timestamp'>) => void;
  triggerAgent: (agentId: string, task: string) => void;
  completeAgent: (agentId: string) => void;
  updateMetrics: (metrics: Partial<Metrics>) => void;
  setConfetti: (show: boolean) => void;
  reset: () => void;
}

export type ScreenName =
  | 'event-selection'
  | 'template-choice'
  | 'basics'
  | 'venue-selection'
  | 'builder'
  | 'summary'
  | 'lock-confirmation';

export const SCREEN_NAMES: ScreenName[] = [
  'event-selection',
  'template-choice',
  'basics',
  'venue-selection',
  'builder',
  'summary',
  'lock-confirmation'
];

// Type definitions for EOE 2.0 Enhanced Flow

// ============================================
// PATH TYPES
// ============================================
export type PathType = 'curated' | 'custom';

// ============================================
// EVENT TYPES
// ============================================
export interface EventType {
  id: string;
  label: string;
  icon: string;
  color: string;
  image: string;
  templates: Template[];
  eventsThisMonth?: number;
  trending?: string;
}

// ============================================
// TEMPLATES & PACKAGES
// ============================================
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

export interface Package {
  id: string;
  name: string;
  tier: 'budget' | 'premium' | 'luxury';
  image: string;
  totalCost: number;
  originalCost: number; // Before bundle discount
  matchScore: number;
  eventsUsed: number;
  avgRating: number;
  venue: Venue;
  caterer: Service;
  photographer: Service;
  entertainment: Service;
  makeover: Service;
  decor: Service;
  whyMatched: string[];
}

export interface AddOn {
  id: string;
  name: string;
  icon: string;
  description: string;
  price: number;
  popularityPercent: number;
}

// ============================================
// VENUES
// ============================================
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
  amenities?: string[];
  restrictions?: string[];
  matchBreakdown?: {
    capacity: number;
    budget: number;
    location: number;
    amenities: number;
    availability: number;
  };
}

// ============================================
// SERVICES
// ============================================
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
  includes?: string[];
  addOns?: ServiceAddOn[];
}

export interface ServiceAddOn {
  id: string;
  name: string;
  price: number;
  selected?: boolean;
}

export interface MenuItem {
  id: string;
  name: string;
  category: 'starters' | 'main' | 'desserts' | 'beverages';
  isVeg: boolean;
  selected?: boolean;
}

// ============================================
// AI AGENTS
// ============================================
export interface Agent {
  id: string;
  name: string;
  role: string;
  avatar: string;
  status: 'idle' | 'processing' | 'complete' | 'error';
  progress: number;
  currentTask: string | null;
  color: string;
  personality?: string;
}

export interface Decision {
  id: string;
  timestamp: Date;
  agentId: string;
  agentName: string;
  type: 'user' | 'ai' | 'warning' | 'success' | 'conflict';
  message: string;
  details?: string;
}

// ============================================
// METRICS & STATUS
// ============================================
export interface Metrics {
  apiCalls: number;
  processingTime: number;
  confidenceScore: number;
  budgetUtilization: number;
  vendorsContacted: number;
  optionsAnalyzed: number;
  greenScore?: number;
}

export interface ResourceLockStatus {
  isLocking: boolean;
  progress: number;
  checks: ResourceCheck[];
  conflicts: Conflict[];
  timeElapsed: number;
}

export interface ResourceCheck {
  id: string;
  name: string;
  type: 'venue' | 'caterer' | 'photographer' | 'entertainment' | 'makeover' | 'decor';
  status: 'pending' | 'checking' | 'available' | 'conflict' | 'resolved';
  message?: string;
}

export interface Conflict {
  id: string;
  serviceType: string;
  issue: string;
  severity: 'low' | 'medium' | 'high';
  autoResolution?: string;
  resolved: boolean;
}

// ============================================
// PAYMENT
// ============================================
export interface PaymentMilestone {
  id: string;
  name: string;
  percentage: number;
  amount: number;
  dueDate: string;
  status: 'pending' | 'due' | 'paid';
  description: string;
}

// ============================================
// USER INPUT
// ============================================
export interface UserPreferences {
  vegNonVeg: 'veg' | 'non-veg' | 'both';
  alcohol: boolean;
  venueType: 'indoor' | 'outdoor' | 'any';
}

export interface SmartInputData {
  guestCount: number;
  location: string;
  date: string;
  budgetMin: number;
  budgetMax: number;
  preferences: UserPreferences;
}

// ============================================
// SOCIAL PROOF
// ============================================
export interface SocialProofItem {
  id: string;
  type: 'booking' | 'completion' | 'trending';
  message: string;
  timestamp: Date;
}

// ============================================
// SIMULATION STATE
// ============================================
export interface SimulationState {
  // Navigation (10 screens: 0-9)
  currentScreen: number;
  direction: 1 | -1;

  // Path Selection
  selectedPath: PathType | null;

  // Event Data
  eventType: string | null;
  eventLabel: string | null;
  smartInput: SmartInputData;

  // Curated Path
  selectedPackage: Package | null;
  packageSwaps: Record<string, Service>; // serviceType -> replacement
  selectedAddOns: AddOn[];

  // Custom Path Selections
  selectedVenue: Venue | null;
  selectedCaterer: Service | null;
  selectedPhotographer: Service | null;
  selectedEntertainment: Service | null;
  selectedMakeover: Service | null;
  selectedDecor: Service | null;
  selectedMenu: MenuItem[];
  foodBuffer: 5 | 10 | 15;

  // AI State
  agents: Agent[];
  activeAgent: string | null;
  decisions: Decision[];
  metrics: Metrics;

  // Resource Lock
  resourceLockStatus: ResourceLockStatus;

  // Payment
  paymentMilestones: PaymentMilestone[];
  bookingRef: string | null;

  // Animation State
  isAnimating: boolean;
  lastAction: Date;
  showConfetti: boolean;

  // Computed
  totalCost: number;
  platformFee: number;
  insurance: number;
  gst: number;
  finalTotal: number;
  savings: number;

  // Actions - Navigation
  nextScreen: () => void;
  prevScreen: () => void;
  goToScreen: (screen: number) => void;

  // Actions - Event Setup
  setEventType: (type: string, label: string) => void;
  setSmartInput: (data: Partial<SmartInputData>) => void;
  setPath: (path: PathType) => void;

  // Actions - Curated Path
  selectPackage: (pkg: Package) => void;
  swapService: (serviceType: string, newService: Service) => void;
  toggleAddOn: (addOn: AddOn) => void;

  // Actions - Custom Path
  selectVenue: (venue: Venue) => void;
  selectCaterer: (caterer: Service) => void;
  selectPhotographer: (photographer: Service) => void;
  selectEntertainment: (entertainment: Service) => void;
  selectMakeover: (makeover: Service) => void;
  selectDecor: (decor: Service) => void;
  toggleMenuItem: (item: MenuItem) => void;
  setFoodBuffer: (buffer: 5 | 10 | 15) => void;

  // Actions - AI
  addDecision: (decision: Omit<Decision, 'id' | 'timestamp'>) => void;
  triggerAgent: (agentId: string, task: string) => void;
  completeAgent: (agentId: string) => void;
  updateMetrics: (metrics: Partial<Metrics>) => void;

  // Actions - Resource Lock
  startResourceLock: () => void;
  updateResourceCheck: (id: string, status: ResourceCheck['status']) => void;
  addConflict: (conflict: Omit<Conflict, 'id'>) => void;
  resolveConflict: (id: string) => void;

  // Actions - Payment
  initiatePayment: () => void;
  completePayment: (milestoneId: string) => void;

  // Actions - Utility
  setConfetti: (show: boolean) => void;
  reset: () => void;
}

// ============================================
// SCREEN NAMES
// ============================================
export type ScreenName =
  | 'event-selection'      // 0
  | 'smart-input'          // 1
  | 'path-selection'       // 2
  | 'package-selection'    // 3 (curated) OR venue-selection (custom)
  | 'package-details'      // 4 (curated) OR catering-selection (custom)
  | 'add-ons'              // 5 (curated) OR photography-selection (custom)
  | 'entertainment'        // 6 (custom only)
  | 'makeover'             // 7 (custom only)
  | 'final-review'         // 8
  | 'resource-lock'        // 9
  | 'payment-confirmation'; // 10

export const SCREEN_COUNT = 11; // 0-10

// Screen mapping for each path
export const CURATED_SCREENS = [0, 1, 2, 3, 4, 5, 8, 9, 10]; // 9 screens
export const CUSTOM_SCREENS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]; // 11 screens


export type Role = 'Administrateur générale' | 'Administrateur' | 'Gérant' | 'Employé';

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: Role;
  lastActivity: string;
  status: 'En ligne' | 'Hors ligne';
}

export interface Attachment {
  name: string;
  url: string;
  type: string;
}

export interface Vehicle {
  id: string;
  image: string;
  brand: string;
  model: string;
  plate: string;
  year: number;
  color: string;
  mileage: number;
  status: 'Disponible' | 'En location' | 'Maintenance';
  nextOilChange: number;
  technicalVisit: string;
  insuranceDate: string;
  attachments?: Attachment[];
}

export interface Client {
  id: string;
  photo?: string;
  name: string;
  nationality?: string;
  birthDate?: string;
  phone: string;
  type: 'Particulier' | 'Professionnel';
  cin: string;
  cinIssuedDate?: string;
  cinIssuedAt?: string;
  licenseNumber?: string;
  licenseIssuedDate?: string;
  licenseIssuedAt?: string;
  attachments: Attachment[];
  address: string;
}

export interface Reservation {
  id: string;
  client: string;
  vehicle: string;
  plate: string;
  start: string;
  end: string;
  status: 'Confirmée' | 'En cours' | 'Terminée' | 'En attente';
  price: string;
}

export interface Contract {
  id: string;
  client: string;
  vehicle: string;
  plate: string;
  createdAt: string;
  status: 'Actif' | 'Clôturé' | 'Annulé';
}

export interface Invoice {
  id: string;
  client: string;
  vehicle: string;
  plate: string;
  date: string;
  amount: string;
  // Fix: changed 'En en attente' to 'En attente'
  status: 'Payée' | 'En attente' | 'En retard';
  attachments?: Attachment[];
}

export interface BlacklistEntry {
  id: string;
  photo: string;
  name: string;
  cin: string;
  phone: string;
  reason: string;
  dateAdded: string;
  addedBy: string;
  status: 'Actif' | 'Archivé';
  attachments?: Attachment[];
}

export interface Charge {
  id: string;
  category: string;
  description: string;
  amount: string;
  date: string;
  attachments?: Attachment[];
}

export interface MaintenanceRecord {
  id: string;
  vehicle: string;
  plate: string;
  type: string;
  date: string;
  cost: string;
  status: 'Terminé' | 'En cours' | 'Planifié';
  attachments?: Attachment[];
}

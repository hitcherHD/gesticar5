
import React from 'react';
import { 
  LayoutDashboard, Car, Users, UserX, CalendarDays, 
  FileText, Receipt, Wallet, PieChart, Wrench, ShieldCheck, 
  Settings, Bell, UserCircle, HelpCircle, HandCoins 
} from 'lucide-react';

export const NAV_ITEMS = [
  { path: '/', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
  { path: '/vehicles', label: 'Véhicules', icon: <Car size={20} /> },
  { path: '/clients', label: 'Clients', icon: <Users size={20} /> },
  { path: '/blacklist', label: 'Black Liste', icon: <UserX size={20} /> },
  { path: '/reservations', label: 'Réservations', icon: <CalendarDays size={20} /> },
  { path: '/contracts', label: 'Contrats', icon: <FileText size={20} /> },
  { path: '/unpaid', label: 'Impayés', icon: <HandCoins size={20} /> },
  { path: '/invoices', label: 'Factures', icon: <Receipt size={20} /> },
  { path: '/charges', label: 'Charges', icon: <Wallet size={20} /> },
  { path: '/accounting', label: 'Comptabilité', icon: <PieChart size={20} /> },
  { path: '/maintenance', label: 'Maintenance', icon: <Wrench size={20} /> },
  { path: '/users', label: 'Utilisateurs', icon: <ShieldCheck size={20} /> },
  { path: '/support', label: 'Support & Aide', icon: <HelpCircle size={20} /> },
];

export const TOP_BAR_ACTIONS = [
  { id: 'alerts', icon: <Bell size={20} />, path: '/alerts' },
  { id: 'settings', icon: <Settings size={20} />, path: '/settings' },
  { id: 'profile', icon: <UserCircle size={20} />, path: '/profile' },
];

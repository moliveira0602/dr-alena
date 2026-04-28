import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from '@/lib/supabase';

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  organization_id: string;
  role: string;
  specialty: string;
  phone: string;
  bio: string;
}

export interface Notification {
  id: number;
  type: 'critical' | 'warning' | 'info' | 'success';
  icon: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  details?: Record<string, any>;
  organization_id: string;
}

export interface Client {
  id: number;
  name: string;
  email: string;
  phone: string;
  lastVisit: string;
  nextAppointment: string;
  status: string;
  satisfaction: number;
  avatar: string;
  loyalty: {
    points: number;
    level: string;
    vouchers: { id: number; code: string; description: string }[];
  };
  treatmentPlan: { date: string; treatment: string; status: string; notes: string }[];
  gallery: { id: string; type: string; url: string; date: string }[];
  documents: { id: string; name: string; date: string; url: string }[];
  exams: { id: string; date: string; title: string; results: string; professional: string }[];
  history: { date: string; description: string; amount: string }[];
  organization_id: string;
}

export interface Transaction {
  id: string;
  organization_id: string;
  client_id?: number;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  description: string;
  date: Date;
  status: 'paid' | 'pending' | 'cancelled';
}

export interface Appointment {
  id: string;
  date: Date;
  client: string;
  type: string;
  status: string;
  organization_id: string;
}

interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  users: Record<string, User>;
  setUsers: (users: Record<string, User>) => void;
  clients: Client[];
  setClients: (clients: Client[]) => void;
  addClient: (client: Omit<Client, 'id' | 'organization_id'>) => void;
  updateClient: (client: Client) => void;
  deleteClient: (clientId: number) => void;
  clientPortalPassword: string;
  setClientPortalPassword: (password: string) => void;
  notifications: Notification[];
  setNotifications: (notifications: Notification[]) => void;
  addNotification: (notification: Omit<Notification, 'id' | 'organization_id'>) => void;
  appointments: Appointment[];
  setAppointments: (appointments: Appointment[]) => void;
  handleLogin: (userData: User) => void;
  logout: () => void;
  addAppointment: (appointment: Omit<Appointment, 'organization_id'>) => void;
  treatments: any[];
  addTreatment: (treatment: any) => void;
  updateTreatment: (treatment: any) => void;
  deleteTreatment: (treatmentId: number) => void;
  transactions: Transaction[];
  addTransaction: (transaction: Omit<Transaction, 'id' | 'organization_id'>) => void;
  isLoading: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = sessionStorage.getItem('crmUser');
    try {
      return savedUser && savedUser !== 'undefined' ? JSON.parse(savedUser) : null;
    } catch (e) {
      console.error('Error parsing saved user:', e);
      return null;
    }
  });

  const [users, setUsersState] = useState<Record<string, User>>({});
  const [clients, setClientsState] = useState<Client[]>([]);
  const [notifications, setNotificationsState] = useState<Notification[]>([]);
  const [appointments, setAppointmentsState] = useState<Appointment[]>([]);
  const [transactions, setTransactionsState] = useState<Transaction[]>([]);
  const [treatments, setTreatmentsState] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [clientPortalPassword, setClientPortalPassword] = useState('cliente2025');

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const { data: { user: authUser } } = await supabase.auth.getUser();
        if (!authUser) return;

        const { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', authUser.id)
          .single();

        if (profile) {
          const userObj: User = {
            id: profile.id,
            email: authUser.email || '',
            name: profile.full_name || profile.name || '',
            avatar: profile.avatar || '',
            organization_id: profile.organization_id || '',
            role: profile.role || 'user',
            specialty: profile.specialty || '',
            phone: profile.phone || '',
            bio: profile.bio || ''
          };
          setUser(userObj);
          
          const orgId = profile.organization_id;
          
          const [clientsRes, appRes, notifRes, treatRes, transRes] = await Promise.all([
            supabase.from('clients').select('*').eq('organization_id', orgId),
            supabase.from('appointments').select('*').eq('organization_id', orgId),
            supabase.from('notifications').select('*').eq('organization_id', orgId).order('id', { ascending: false }),
            supabase.from('treatments').select('*').eq('organization_id', orgId),
            supabase.from('transactions').select('*').eq('organization_id', orgId).order('date', { ascending: false })
          ]);
          
          if (clientsRes.data) setClientsState(clientsRes.data);
          if (appRes.data) setAppointmentsState(appRes.data.map(a => ({ ...a, date: new Date(a.date) })));
          if (notifRes.data) setNotificationsState(notifRes.data);
          if (treatRes.data) setTreatmentsState(treatRes.data);
          if (transRes.data) setTransactionsState(transRes.data.map(t => ({ ...t, date: new Date(t.date) })));
        }
      } catch (error) {
        console.error('Error fetching data from Supabase:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const setUsers = async (newUsers: Record<string, User>) => {
    setUsersState(newUsers);
  };

  const setClients = async (newClients: Client[]) => {
    setClientsState(newClients);
  };

  const addClient = async (client: Omit<Client, 'id' | 'organization_id'>) => {
    if (!user) return;
    const { data, error } = await supabase
      .from('clients')
      .insert([{ ...client, organization_id: user.organization_id }])
      .select();
    
    if (!error && data) {
      setClientsState([...clients, data[0]]);
    }
  };

  const updateClient = async (updatedClient: Client) => {
    setClientsState(prev => prev.map(c => c.id === updatedClient.id ? updatedClient : c));
    const { error } = await supabase.from('clients').update({
      name: updatedClient.name,
      email: updatedClient.email,
      phone: updatedClient.phone,
      last_visit: updatedClient.lastVisit,
      next_appointment: updatedClient.nextAppointment,
      status: updatedClient.status,
      satisfaction: updatedClient.satisfaction,
      avatar: updatedClient.avatar,
      loyalty: updatedClient.loyalty,
      treatment_plan: updatedClient.treatmentPlan,
      gallery: updatedClient.gallery,
      documents: updatedClient.documents,
      exams: updatedClient.exams,
      history: updatedClient.history
    }).eq('id', updatedClient.id);
    if (error) console.error('Error updating client:', error);
  };

  const deleteClient = async (clientId: number) => {
    setClientsState(prev => prev.filter(c => c.id !== clientId));
    const { error } = await supabase.from('clients').delete().eq('id', clientId);
    if (error) console.error('Error deleting client:', error);
  }

  const setNotifications = async (newNotifications: Notification[]) => {
    setNotificationsState(newNotifications);
  };

  const addNotification = async (notification: Omit<Notification, 'id' | 'organization_id'>) => {
    if (!user) return;
    const { data, error } = await supabase
      .from('notifications')
      .insert([{ ...notification, organization_id: user.organization_id }])
      .select();
    
    if (!error && data) {
      setNotificationsState([data[0], ...notifications]);
    }
  };

  const setAppointments = async (newAppointments: Appointment[]) => {
    setAppointmentsState(newAppointments);
  };

  const handleLogin = (userData: User) => {
    if (!userData) return;
    setUser(userData);
    sessionStorage.setItem('crmUser', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    sessionStorage.removeItem('crmUser');
  };

  const addAppointment = async (appointment: Omit<Appointment, 'organization_id'>) => {
    if (!user) return;
    const { data, error } = await supabase
      .from('appointments')
      .insert([{ ...appointment, organization_id: user.organization_id, date: appointment.date.toISOString() }])
      .select();
    
    if (!error && data) {
      setAppointmentsState([...appointments, { ...data[0], date: new Date(data[0].date) }]);
    }
  };

  const addTreatment = async (treatment: Omit<any, 'id' | 'organization_id'>) => {
    if (!user) return;
    const { data, error } = await supabase
      .from('treatments')
      .insert([{ ...treatment, organization_id: user.organization_id }])
      .select();
    
    if (!error && data) {
      setTreatmentsState([...treatments, data[0]]);
    }
  };

  const updateTreatment = async (updatedTreatment: any) => {
    setTreatmentsState(prev => prev.map(t => t.id === updatedTreatment.id ? updatedTreatment : t));
    const { error } = await supabase.from('treatments').update(updatedTreatment).eq('id', updatedTreatment.id);
    if (error) console.error('Error updating treatment:', error);
  };

  const deleteTreatment = async (treatmentId: number) => {
    setTreatmentsState(prev => prev.filter(t => t.id !== treatmentId));
    const { error } = await supabase.from('treatments').delete().eq('id', treatmentId);
    if (error) console.error('Error deleting treatment:', error);
  };

  const addTransaction = async (transaction: Omit<Transaction, 'id' | 'organization_id'>) => {
    if (!user) return;
    const { data, error } = await supabase
      .from('transactions')
      .insert([{ ...transaction, organization_id: user.organization_id, date: transaction.date.toISOString() }])
      .select();
    
    if (!error && data) {
      setTransactionsState([{ ...data[0], date: new Date(data[0].date) }, ...transactions]);
    }
  };

  const value: AppContextType = {
    user,
    setUser,
    users,
    setUsers,
    clients,
    setClients,
    addClient,
    updateClient,
    deleteClient,
    clientPortalPassword,
    setClientPortalPassword,
    notifications,
    setNotifications,
    addNotification,
    appointments,
    setAppointments,
    handleLogin,
    logout,
    addAppointment,
    treatments,
    addTreatment,
    updateTreatment,
    deleteTreatment,
    transactions,
    addTransaction,
    isLoading
  };


  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};


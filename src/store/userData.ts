import { create } from 'zustand';
import { useAuthStore } from './auth';
import { db } from '../firebase';
import { collection, getDocs, addDoc, deleteDoc, doc, query, where } from 'firebase/firestore';

export interface Address {
  id: string;
  user_id?: string;
  name: string; // e.g. "Casa"
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
  cep: string;
}

export interface PaymentMethod {
  id: string;
  user_id?: string;
  holder_name: string;
  last4: string;
  brand: string; // visa, mastercard
  expiry_month: string;
  expiry_year: string;
}

interface UserDataState {
  addresses: Address[];
  paymentMethods: PaymentMethod[];
  fetchAddresses: () => Promise<void>;
  addAddress: (address: Omit<Address, 'id'>) => Promise<void>;
  removeAddress: (id: string) => Promise<void>;
  fetchPaymentMethods: () => Promise<void>;
  addPaymentMethod: (method: Omit<PaymentMethod, 'id'>) => Promise<void>;
  removePaymentMethod: (id: string) => Promise<void>;
}

export const useUserDataStore = create<UserDataState>((set, get) => ({
  addresses: [],
  paymentMethods: [],
  
  fetchAddresses: async () => {
    const user = useAuthStore.getState().user;
    if (!user) return;
    
    try {
      const q = query(collection(db, 'addresses'), where('user_id', '==', user.id));
      const querySnapshot = await getDocs(q);
      const addresses = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Address));
      set({ addresses });
    } catch (error) {
      console.error('Failed to fetch addresses', error);
    }
  },

  addAddress: async (address) => {
    const user = useAuthStore.getState().user;
    if (!user) return;

    try {
      const docRef = await addDoc(collection(db, 'addresses'), { ...address, user_id: user.id });
      const newAddress = { id: docRef.id, ...address, user_id: user.id };
      set((state) => ({ addresses: [...state.addresses, newAddress] }));
    } catch (error) {
      console.error('Failed to add address', error);
    }
  },

  removeAddress: async (id) => {
    try {
      await deleteDoc(doc(db, 'addresses', id));
      set((state) => ({ addresses: state.addresses.filter((a) => a.id !== id) }));
    } catch (error) {
      console.error('Failed to remove address', error);
    }
  },

  fetchPaymentMethods: async () => {
    const user = useAuthStore.getState().user;
    if (!user) return;
    
    try {
      const q = query(collection(db, 'paymentMethods'), where('user_id', '==', user.id));
      const querySnapshot = await getDocs(q);
      const paymentMethods = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as PaymentMethod));
      set({ paymentMethods });
    } catch (error) {
      console.error('Failed to fetch cards', error);
    }
  },

  addPaymentMethod: async (method) => {
    const user = useAuthStore.getState().user;
    if (!user) return;

    try {
      const docRef = await addDoc(collection(db, 'paymentMethods'), { ...method, user_id: user.id });
      const newCard = { id: docRef.id, ...method, user_id: user.id };
      set((state) => ({ paymentMethods: [...state.paymentMethods, newCard] }));
    } catch (error) {
      console.error('Failed to add card', error);
    }
  },

  removePaymentMethod: async (id) => {
    try {
      await deleteDoc(doc(db, 'paymentMethods', id));
      set((state) => ({ paymentMethods: state.paymentMethods.filter((p) => p.id !== id) }));
    } catch (error) {
      console.error('Failed to remove card', error);
    }
  },
}));

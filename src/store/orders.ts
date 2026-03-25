import { create } from 'zustand';
import { useAuthStore } from './auth';
import { db } from '../firebase';
import { collection, getDocs, addDoc, doc, updateDoc, query, where, orderBy } from 'firebase/firestore';

export interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Order {
  id: string;
  date: string; // ISO string
  items: OrderItem[];
  total: number;
  status: 'pending' | 'paid' | 'shipping' | 'customs' | 'delivered';
  paymentMethod: 'credit_card' | 'pix';
  discount?: number;
  shipping?: number;
  shippingMethod?: string;
  address_street?: string;
  address_number?: string;
  address_complement?: string;
  address_neighborhood?: string;
  address_city?: string;
  address_state?: string;
  address_cep?: string;
  user_id?: string;
}

interface OrderState {
  orders: Order[];
  fetchOrders: () => Promise<void>;
  addOrder: (order: Order) => Promise<void>;
  updateOrderStatus: (orderId: string, status: Order['status']) => Promise<void>;
}

export const useOrderStore = create<OrderState>((set) => ({
  orders: [],
  
  fetchOrders: async () => {
    const user = useAuthStore.getState().user;
    if (!user) return;
    
    try {
      const q = query(collection(db, 'orders'), where('user_id', '==', user.id), orderBy('date', 'desc'));
      const querySnapshot = await getDocs(q);
      const orders = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Order));
      set({ orders });
    } catch (error) {
      console.error('Failed to fetch orders', error);
    }
  },

  addOrder: async (order) => {
    const user = useAuthStore.getState().user;
    if (!user) return;

    try {
      const docRef = await addDoc(collection(db, 'orders'), { ...order, user_id: user.id });
      const newOrder = { ...order, id: docRef.id, user_id: user.id };
      set((state) => ({ orders: [newOrder, ...state.orders] }));
    } catch (error) {
      console.error('Failed to add order', error);
    }
  },

  updateOrderStatus: async (orderId, status) => {
    try {
      await updateDoc(doc(db, 'orders', orderId), { status });
      set((state) => ({
        orders: state.orders.map((o) =>
          o.id === orderId ? { ...o, status } : o
        ),
      }));
    } catch (error) {
      console.error('Failed to update order status', error);
    }
  },
}));

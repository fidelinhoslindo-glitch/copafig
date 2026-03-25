import { create } from 'zustand';
import { db } from '../firebase';
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc, query, where, getDoc } from 'firebase/firestore';

export interface Coupon {
  id: string;
  code: string;
  type: 'percentage' | 'free_shipping';
  value: number;
  isActive: boolean;
  usedBy?: string[];
}

interface CouponState {
  coupons: Coupon[];
  fetchCoupons: () => Promise<void>;
  addCoupon: (coupon: Omit<Coupon, 'id' | 'isActive' | 'usedBy'>) => Promise<void>;
  removeCoupon: (id: string) => Promise<void>;
  toggleCoupon: (id: string, isActive: boolean) => Promise<void>;
  validateCoupon: (code: string, userId?: string) => Promise<Coupon | null>;
  markCouponAsUsed: (code: string, userId: string) => Promise<void>;
}

export const useCouponStore = create<CouponState>((set, get) => ({
  coupons: [],
  
  fetchCoupons: async () => {
    try {
      const q = query(collection(db, 'coupons'));
      const querySnapshot = await getDocs(q);
      const coupons = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Coupon[];
      set({ coupons });
    } catch (error) {
      console.error('Error fetching coupons:', error);
    }
  },

  addCoupon: async (couponData) => {
    try {
      const newCoupon = {
        ...couponData,
        code: couponData.code.toUpperCase(),
        isActive: true,
        usedBy: [],
      };
      const docRef = await addDoc(collection(db, 'coupons'), newCoupon);
      set((state) => ({
        coupons: [...state.coupons, { ...newCoupon, id: docRef.id }],
      }));
    } catch (error) {
      console.error('Error adding coupon:', error);
    }
  },
  
  removeCoupon: async (id) => {
    try {
      await deleteDoc(doc(db, 'coupons', id));
      set((state) => ({
        coupons: state.coupons.filter((c) => c.id !== id),
      }));
    } catch (error) {
      console.error('Error removing coupon:', error);
    }
  },
    
  toggleCoupon: async (id, isActive) => {
    try {
      await updateDoc(doc(db, 'coupons', id), { isActive: !isActive });
      set((state) => ({
        coupons: state.coupons.map((c) =>
          c.id === id ? { ...c, isActive: !isActive } : c
        ),
      }));
    } catch (error) {
      console.error('Error toggling coupon:', error);
    }
  },
    
  validateCoupon: async (code, userId) => {
    try {
      const q = query(collection(db, 'coupons'), where('code', '==', code.toUpperCase()));
      const querySnapshot = await getDocs(q);
      
      if (querySnapshot.empty) return null;
      
      const couponDoc = querySnapshot.docs[0];
      const coupon = { id: couponDoc.id, ...couponDoc.data() } as Coupon;
      
      if (!coupon.isActive) return null;
      if (userId && coupon.usedBy?.includes(userId)) return null;
      
      return coupon;
    } catch (error) {
      console.error('Error validating coupon:', error);
      return null;
    }
  },
  
  markCouponAsUsed: async (code, userId) => {
    try {
      const q = query(collection(db, 'coupons'), where('code', '==', code.toUpperCase()));
      const querySnapshot = await getDocs(q);
      
      if (!querySnapshot.empty) {
        const couponDoc = querySnapshot.docs[0];
        const coupon = couponDoc.data() as Coupon;
        const usedBy = coupon.usedBy || [];
        
        if (!usedBy.includes(userId)) {
          await updateDoc(doc(db, 'coupons', couponDoc.id), {
            usedBy: [...usedBy, userId]
          });
        }
      }
    } catch (error) {
      console.error('Failed to mark coupon as used', error);
    }
  },
}));

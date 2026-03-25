import { create } from 'zustand';
import { auth, db } from '../firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';

interface User {
  id: string;
  email: string;
  name: string;
  role?: string;
}

interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthReady: boolean;
  setUser: (user: User | null) => void;
  logout: () => Promise<void>;
  initAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: true,
  isAuthReady: false,
  setUser: (user) => set({ user }),
  logout: async () => {
    await signOut(auth);
    set({ user: null });
  },
  initAuth: () => {
    onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          const userDocRef = doc(db, 'users', firebaseUser.uid);
          const userDoc = await getDoc(userDocRef);

          let userData: User;

          if (userDoc.exists()) {
            const data = userDoc.data();
            userData = {
              id: firebaseUser.uid,
              email: firebaseUser.email || '',
              name: data.name || firebaseUser.displayName || '',
              role: data.role || 'user',
            };
          } else {
            // Document doesn't exist yet - create it (happens right after register)
            userData = {
              id: firebaseUser.uid,
              email: firebaseUser.email || '',
              name: firebaseUser.displayName || '',
              role: 'user',
            };
            // Try to create the document, but don't block auth if it fails
            try {
              await setDoc(userDocRef, {
                name: userData.name,
                email: userData.email,
                role: 'user',
                createdAt: new Date().toISOString(),
              });
            } catch (writeError) {
              console.warn('Could not write user doc, continuing anyway:', writeError);
            }
          }

          set({ user: userData, isLoading: false, isAuthReady: true });
        } catch (error) {
          console.error('Error fetching user data:', error);
          // Even if Firestore fails, still log the user in using Firebase Auth data
          set({
            user: {
              id: firebaseUser.uid,
              email: firebaseUser.email || '',
              name: firebaseUser.displayName || '',
              role: 'user',
            },
            isLoading: false,
            isAuthReady: true,
          });
        }
      } else {
        set({ user: null, isLoading: false, isAuthReady: true });
      }
    });
  },
}));

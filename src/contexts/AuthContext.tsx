import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { ADMIN_EMAIL, auth, db, googleProvider } from '../firebase';

interface AuthContextValue {
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  authBusy: boolean;
  authError: string;
  clearAuthError: () => void;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState('');

  useEffect(() => {
    let active = true;
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (!active) return;
      setUser(currentUser);

      if (!currentUser) {
        setIsAdmin(false);
        setAuthReady(true);
        return;
      }

      const verifiedOwner =
        currentUser.emailVerified === true &&
        currentUser.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase();

      if (verifiedOwner) {
        setIsAdmin(true);
        setAuthReady(true);
        return;
      }

      if (currentUser.emailVerified === true) {
        try {
          const adminSnap = await getDoc(doc(db, 'admins', currentUser.uid));
          if (active) {
            setIsAdmin(adminSnap.exists() && adminSnap.data()?.role === 'admin');
          }
        } catch {
          if (active) setIsAdmin(false);
        }
      } else {
        setIsAdmin(false);
      }

      if (active) setAuthReady(true);
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const loginWithGoogle = async () => {
    setAuthError('');
    setAuthBusy(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const email = result.user.email || '';
      const verified = result.user.emailVerified === true;
      const isOwner = verified && email.toLowerCase() === ADMIN_EMAIL.toLowerCase();
      if (!isOwner) {
        let allowlisted = false;
        if (verified) {
          try {
            const adminSnap = await getDoc(doc(db, 'admins', result.user.uid));
            allowlisted = adminSnap.exists() && adminSnap.data()?.role === 'admin';
          } catch {
            allowlisted = false;
          }
        }
        if (!allowlisted) {
          setAuthError(
            `Akaun ${email || 'ini'} bukan akaun pentadbir ILUSTRIA. Anda masih boleh meneroka dan berinteraksi dengan semua halaman sebagai pelawat.`
          );
        }
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg.includes('popup-closed-by-user') || msg.includes('cancelled-popup-request')) {
        setAuthError('');
      } else if (msg.includes('unauthorized-domain')) {
        setAuthError(
          'Domain ini belum dibenarkan dalam Firebase Authentication. Tambah domain ini di Firebase Console → Authentication → Authorized domains.'
        );
      } else {
        setAuthError('Log masuk gagal. Sila cuba semula atau pastikan tetingkap popup tidak disekat.');
      }
    } finally {
      setAuthBusy(false);
    }
  };

  const logout = async () => {
    setAuthError('');
    setAuthBusy(true);
    try {
      await signOut(auth);
      setIsAdmin(false);
    } finally {
      setAuthBusy(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        authReady,
        isAdmin,
        authBusy,
        authError,
        clearAuthError: () => setAuthError(''),
        loginWithGoogle,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}

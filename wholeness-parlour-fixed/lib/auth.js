import { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from './firebase';

const AuthContext = createContext(null);

export function AuthProvider({children}){
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    const unsub = onAuthStateChanged(auth, async (u)=>{
      if(u){
        setUser(u);
        try{
          const snap = await getDoc(doc(db,'users',u.uid));
          if(snap.exists()) setRole(snap.data().role || 'customer');
          else setRole('customer');
        }catch(err){ console.error(err); setRole('customer'); }
      } else {
        setUser(null); setRole(null);
      }
      setLoading(false);
    });
    return ()=>unsub();
  },[]);

  const signup = async (email,password,name='')=>{
    const cred = await createUserWithEmailAndPassword(auth,email,password);
    await setDoc(doc(db,'users',cred.user.uid), { email, name, role: 'customer', createdAt: new Date() });
    return cred.user;
  };

  const login = async (email,password)=>{
    const cred = await signInWithEmailAndPassword(auth,email,password);
    return cred.user;
  };

  const logout = async ()=>{ await signOut(auth); };

  return <AuthContext.Provider value={{ user, role, loading, signup, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth(){ return useContext(AuthContext); }

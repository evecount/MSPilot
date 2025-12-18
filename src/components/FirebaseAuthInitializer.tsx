
'use client';

import { useEffect } from 'react';
import { Auth, User, onAuthStateChanged, signInAnonymously } from 'firebase/auth';

interface FirebaseAuthInitializerProps {
  auth: Auth | null;
  setUser: (user: User | null) => void;
  setIsUserLoading: (loading: boolean) => void;
  setUserError: (error: Error | null) => void;
}

export function FirebaseAuthInitializer({ auth, setUser, setIsUserLoading, setUserError }: FirebaseAuthInitializerProps) {
  useEffect(() => {
    if (!auth) {
      setIsUserLoading(false);
      setUserError(new Error("Auth service not provided."));
      return;
    }

    setIsUserLoading(true);

    const unsubscribe = onAuthStateChanged(
      auth,
      (firebaseUser) => {
        if (firebaseUser) {
          setUser(firebaseUser);
          setIsUserLoading(false);
          setUserError(null);
        } else {
          // If no user, sign in anonymously.
          signInAnonymously(auth).catch(error => {
            console.error("Anonymous sign-in error:", error);
            setUser(null);
            setIsUserLoading(false);
            setUserError(error);
          });
        }
      },
      (error) => {
        console.error("onAuthStateChanged error:", error);
        setUser(null);
        setIsUserLoading(false);
        setUserError(error);
      }
    );

    return () => unsubscribe();
  }, [auth, setUser, setIsUserLoading, setUserError]);

  return null; // This component does not render anything.
}

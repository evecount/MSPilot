
'use client';

import React, { useState, type ReactNode } from 'react';
import { FirebaseProvider } from "@/firebase/provider";
import { initializeFirebase } from "@/firebase/client-init";

interface FirebaseClientProviderProps {
  children: ReactNode;
}

export function FirebaseClientProvider({ children }: FirebaseClientProviderProps) {
  // By initializing the state with a function, React will only execute this function
  // on the initial render on the client side. This is the key to preventing
  // the server-side initialization error.
  const [firebaseServices] = useState(() => {
    if (typeof window !== 'undefined') {
      return initializeFirebase();
    }
    // On the server, return nulls to avoid any Firebase activity.
    return { firebaseApp: null, auth: null, firestore: null };
  });

  return (
    <FirebaseProvider
      firebaseApp={firebaseServices.firebaseApp}
      auth={firebaseServices.auth}
      firestore={firebaseServices.firestore}
    >
      {children}
    </FirebaseProvider>
  );
}

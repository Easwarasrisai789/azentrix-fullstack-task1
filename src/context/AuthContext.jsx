import { createContext, useContext, useEffect, useState } from "react";

import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
  sendPasswordResetEmail,
} from "firebase/auth";

import { auth } from "../firebase/firebase";

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);

  useEffect(() => {

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();

  }, []);

  // REGISTER

  const registerUser = async (email, password) => {

    return await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

  };

  // LOGIN

  const loginUser = async (email, password) => {

    return await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

  };

  // LOGOUT

  const logoutUser = async () => {
    return await signOut(auth);
  };

  // PASSWORD RESET

  const resetPassword = async (email) => {
    return await sendPasswordResetEmail(auth, email);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        currentUser: user,
        registerUser,
        loginUser,
        logoutUser,
        resetPassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
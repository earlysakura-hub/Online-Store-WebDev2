/*
 * CPRG 306 - CoreSupply Online Store
 * Team: Xzander Perez, Adeeb Farzi, Lin Shi
 * Date: December 7, 2026
 * This file shares account and profile information across React pages.
 * It receives Supabase session changes and user actions such as login or logout.
 * It retrieves the signed-in user's profile from the database.
 * It exposes authentication actions and the current user's verified profile state.
 * It supplies account data to the header and protected admin page.
 */

import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

const AuthContext = createContext();

// Track the user session and load the matching database profile.
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [profileUserId, setProfileUserId] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if the user is logged in
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
      setLoading(false);
    });

    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => data.subscription.unsubscribe();
  }, []);

  // Get the user's profile
useEffect(() => {
  if (user) {
    supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single()
      .then(({ data }) => {
        setProfile(data);
        setProfileUserId(user.id);
      });
  }
}, [user]);

  // Register
  async function signUp(name, email, password) {
    return await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: name },
      },
    });
  }

  // Login
  async function signIn(email, password) {
    return await supabase.auth.signInWithPassword({
      email,
      password,
    });
  }

  // Logout
  async function signOut() {
    return await supabase.auth.signOut();
  }

  return (
    <AuthContext.Provider
      value={{
  user,
  profile: user && profileUserId === user.id ? profile : null,
  loading,
  signUp,
  signIn,
  signOut
}}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

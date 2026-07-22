import { useState, useEffect } from "react";
import { GOOGLE_CLIENT_ID } from "../config";

export default function useGoogleAuth() {
  const [user, setUser] = useState(null);
  const [gsiLoaded, setGsiLoaded] = useState(false);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    script.onload = () => setGsiLoaded(true);
    document.head.appendChild(script);
    return () => {
      if (document.head.contains(script)) document.head.removeChild(script);
    };
  }, []);

  useEffect(() => {
    if (!gsiLoaded) return;
    window.google.accounts.id.initialize({
      client_id: GOOGLE_CLIENT_ID,
      callback: (response) => {
        const base64 = response.credential.split(".")[1];
        const payload = JSON.parse(atob(base64));
        setUser({ name: payload.name, email: payload.email, picture: payload.picture });
      },
    });
  }, [gsiLoaded]);

  const signIn  = () => { if (gsiLoaded) window.google.accounts.id.prompt(); };
  const signOut = () => {
    if (gsiLoaded) window.google.accounts.id.disableAutoSelect();
    setUser(null);
  };

  return { user, signIn, signOut };
}
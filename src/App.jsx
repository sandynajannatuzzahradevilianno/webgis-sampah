import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { supabase } from "./lib/supabase";
import Admin from "./pages/Admin";
import Transporter from "./pages/Transporter";
import Warga from "./pages/Warga";
import Login from "./pages/Login";

function App() {
  const [role, setRole] = useState("loading");

  useEffect(() => {
    const getUser = async () => {
      try {
        const { data: userData, error: userError } =
          await supabase.auth.getUser();

        if (userError || !userData?.user) {
          setRole("guest");
          return;
        }

        const { data, error } = await supabase
          .from("profiles")
          .select("role")
          .eq("id", userData.user.id)
          .maybeSingle();

        if (error) {
          setRole("guest");
          return;
        }

        // If profile row is missing, treat authenticated user as `warga` by default
        setRole(data?.role ?? "warga");
      } catch (err) {
        console.log("Auth error:", err);
        setRole("guest");
      }
    };

    getUser();
    // subscribe to auth changes so role updates immediately after login/logout
    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      // re-run getUser when auth state changes
      getUser();
    });

    return () => {
      authListener?.subscription?.unsubscribe?.();
    };
  }, []);

  if (role === "loading") return <h2>Loading...</h2>;
  if (role === "guest") return <Navigate to="/login" replace />;
  if (role === "admin") return <Admin />;
  if (role === "transporter") return <Transporter />;

  return <Warga />;
}

export default App;
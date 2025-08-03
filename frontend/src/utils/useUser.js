import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";

export const useUser = () => {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);

  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser();
      setUser(data.user);

      if (data.user) {
        const { data: userData } = await supabase
          .from("users")
          .select("role")
          .eq("id", data.user.id)
          .single();

        setRole(userData?.role);
      }
    };

    getUser();
  }, []);

  return { user, role };
};

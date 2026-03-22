import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { authAPI } from "@/lib/api";

type User = {
  id: string;
  name: string;
  email: string;
  mobile: string;
  isGuest?: boolean;
};

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await authAPI.getCurrentUser();
        setUser(response.data.user);
      } catch (error) {
        console.error("Error fetching user:", error);
        navigate("/auth");
      }
    };

    fetchUser();
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem("greendoodle_token");
    localStorage.removeItem("greendoodle_user");
    setUser(null);
    navigate("/");
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="text-lg">No user is signed in.</div>
          <Button onClick={() => navigate("/auth")}>Sign In / Create Account</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 bg-background border-b border-border py-4">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">User Profile</h1>
          <Button variant="ghost" onClick={() => navigate("/")}>Home</Button>
        </div>
      </header>
      <main className="container mx-auto px-4 py-10">
        <div className="max-w-md bg-white rounded-xl p-6 shadow-lg">
          <h2 className="text-xl font-semibold mb-4">Hello, {user.name}</h2>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Mobile:</strong> {user.mobile}</p>
          <Button variant="secondary" className="mt-5" onClick={logout}>Logout</Button>
        </div>
      </main>
    </div>
  );
};

export default Profile;

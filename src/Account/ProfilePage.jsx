import React, { useEffect, useState } from "react";
import { getCurrentUser } from "../Auth/Config";
import UserDetail from "../Account/UserDetail";
import Login from "../Account/Login";

function ProfilePage() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkUser = async () => {
      try {
        const current = await getCurrentUser(); // appwrite's account.get()
        setUser(current);
      } catch (err) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkUser();
  }, []);

  if (loading) {
    return (
      <div className="w-full h-full flex items-center justify-center text-xl text-amber-500">
        Checking session...
      </div>
    );
  }

  return (
    <>
      {user ? (
        <UserDetail />  // show profile details if logged in
      ) : (
        <Login />       // otherwise show login form
      )}
    </>
  );
}

export default ProfilePage;

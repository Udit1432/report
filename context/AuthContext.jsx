'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const DEMO_ACCOUNTS = {
  citizen: {
    id: "usr_citizen_101",
    name: "Rajesh Kumar",
    email: "rajesh.kumar@example.com",
    phone: "+91 98765 43210",
    role: "citizen",
    avatar: "RK",
    idVerified: true,
    aadhaarLast4: "8492",
    city: "New Delhi"
  },
  officer: {
    id: "usr_officer_409",
    name: "Inspector Vikram Sharma",
    badgeNumber: "CYB-DEL-409",
    email: "v.sharma@cybercell.delhipolice.gov.in",
    phone: "+91 98112 00409",
    role: "officer",
    avatar: "VS",
    rank: "Cyber Crime Unit Inspector",
    jurisdiction: "Central Cyber Cell, Headquarters",
    clearanceLevel: "Level-3 Authorized Officer"
  }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('cybercop_user_session');
      if (stored) {
        setUser(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to load user session", e);
    } finally {
      setLoading(false);
    }
  }, []);

  // Login handler connected to MongoDB API
  const login = async (role = 'citizen', customData = null) => {
    let userData = null;

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role,
          email: customData?.email,
          phone: customData?.phone,
          badgeNumber: customData?.badgeNumber,
          customData,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.success && data.user) {
          userData = data.user;
        }
      }
    } catch (apiErr) {
      console.warn("API login network fallback:", apiErr);
    }

    if (!userData) {
      if (customData) {
        userData = { ...customData, role };
      } else {
        userData = DEMO_ACCOUNTS[role] || DEMO_ACCOUNTS.citizen;
      }
    }

    setUser(userData);
    try {
      localStorage.setItem('cybercop_user_session', JSON.stringify(userData));
    } catch (e) {}
    return userData;
  };

  // Register citizen handler connected to MongoDB API
  const register = async (registrationData) => {
    let userData = null;

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(registrationData),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.success && data.user) {
          userData = data.user;
        }
      }
    } catch (apiErr) {
      console.warn("API register fallback:", apiErr);
    }

    if (!userData) {
      userData = {
        id: `usr_citizen_${Date.now()}`,
        name: registrationData.name,
        email: registrationData.email,
        phone: registrationData.phone,
        role: 'citizen',
        avatar: registrationData.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase(),
        idVerified: false,
        aadhaarLast4: registrationData.aadhaar ? registrationData.aadhaar.slice(-4) : 'XXXX',
        city: registrationData.city || 'Not specified'
      };
    }

    setUser(userData);
    try {
      localStorage.setItem('cybercop_user_session', JSON.stringify(userData));
    } catch (e) {}
    return userData;
  };

  const logout = () => {
    setUser(null);
    try {
      localStorage.removeItem('cybercop_user_session');
    } catch (e) {}
  };

  const isAuthorized = (allowedRoles = []) => {
    if (!user) return false;
    return allowedRoles.includes(user.role);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: !!user,
        isOfficer: user?.role === 'officer',
        isCitizen: user?.role === 'citizen',
        login,
        register,
        logout,
        isAuthorized
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

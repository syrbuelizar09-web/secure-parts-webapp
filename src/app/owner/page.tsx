'use client';

import { useState, useEffect } from 'react';

// For security as requested: Role Check
// Usually this would come from an Auth provider like Supabase.
// For now, we simulate with a simple prompt or mock.
const OWNER_EMAIL = "admin@truckparts.ai"; // Replace with actual owner email

export default function OwnerDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState('');
  const [stats, setStats] = useState<{
    totalUsers: number;
    activeSubs: number;
    topSearch: string;
    revenue: string;
  } | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === OWNER_EMAIL) {
      setIsAuthenticated(true);
      fetchStats();
    } else {
      alert("Access Denied: You are not the owner.");
    }
  };

  async function fetchStats() {
    // Immitating data from DB
    const mockStats = {
      totalUsers: 145,
      activeSubs: 89,
      topSearch: "Starter for Volvo VNL 2018",
      revenue: "$4,450"
    };
    setStats(mockStats);
  }

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen flex items-center justify-center p-8">
        <div className="glass p-8 rounded-3xl w-full max-w-md space-y-6">
          <h1 className="text-3xl font-bold text-center">Owner Access</h1>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter Owner Email"
              className="w-full p-4 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
            <button
              type="submit"
              className="w-full p-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-all"
            >
              Verify Identity
            </button>
          </form>
          <p className="text-center">
            <a href="/" className="text-gray-500 hover:text-white transition-colors">Return to App</a>
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen p-8 max-w-6xl mx-auto space-y-12">
      <header className="flex justify-between items-center">
        <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
          Owner Analytics
        </h1>
        <button
          onClick={() => setIsAuthenticated(false)}
          className="text-gray-400 hover:text-white"
        >
          Logout
        </button>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Users" value={stats?.totalUsers.toString() || '0'} />
        <StatCard title="Active Subscriptions" value={stats?.activeSubs.toString() || '0'} />
        <StatCard title="Monthly Revenue" value={stats?.revenue || '$0'} />
        <StatCard title="Trending Search" value={stats?.topSearch || 'N/A'} isSmall />
      </section>

      <section className="glass p-8 rounded-3xl">
        <h2 className="text-2xl font-bold mb-6">Real-time Search Stream</h2>
        <div className="space-y-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex justify-between p-4 bg-white/5 rounded-xl border border-white/5">
              <span>VIN: 4V4NC9EJ8JN...</span>
              <span className="text-blue-400 font-mono">Brake Pads</span>
              <span className="text-gray-500">2 mins ago</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

function StatCard({ title, value, isSmall = false }: { title: string, value: string, isSmall?: boolean }) {
  return (
    <div className="glass-purple p-6 rounded-2xl border-purple-500/20">
      <p className="text-gray-400 text-sm font-medium uppercase tracking-widest">{title}</p>
      <h3 className={`${isSmall ? 'text-lg' : 'text-3xl'} font-bold mt-2 text-white`}>{value}</h3>
    </div>
  );
}

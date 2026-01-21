'use client';

import { useState } from 'react';

export default function LandingPage() {
  const [vin, setVin] = useState('');
  const [partName, setPartName] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  // Sanitization: Remove special characters
  const sanitizeInput = (text: string) => {
    return text.replace(/[<>/\\\\]/g, '');
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    const cleanVin = sanitizeInput(vin);
    const cleanPart = sanitizeInput(partName);

    try {
      const response = await fetch('/api/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ vin: cleanVin, partName: cleanPart }),
      });

      const data = await response.json();
      if (data.error) {
        setResult(`Error: ${data.error}`);
      } else {
        setResult(data.result);
      }
    } catch (err) {
      setResult('Failed to connect to AI engine.');
    } finally {
      setLoading(false);
    }
  };

  const handlePayment = (planType: 'monthly' | 'yearly') => {
    const stripeUrl = planType === 'monthly' ? 'https://buy.stripe.com/test_123' : 'https://buy.stripe.com/test_456';
    window.location.href = stripeUrl;
  };

  return (
    <main className="min-h-screen p-8 flex flex-col items-center justify-center space-y-12">
      <header className="text-center space-y-4">
        <h1 className="text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
          TruckParts AI
        </h1>
        <p className="text-gray-400 text-xl max-w-2xl">
          Deep Search Engine for Intelligent Truck Maintenance.
          Powered by Gemini 1.5 Flash.
        </p>
      </header>

      <section className="w-full max-w-4xl glass p-8 rounded-3xl space-y-8">
        <form onSubmit={handleSearch} className="space-y-6">
          <div className="flex flex-col space-y-2">
            <label className="text-sm font-medium text-blue-300 uppercase tracking-widest">Vehicle VIN</label>
            <input
              type="text"
              value={vin}
              onChange={(e) => setVin(e.target.value)}
              placeholder="ENTER 17-DIGIT VIN..."
              className="w-full p-6 bg-transparent neon-border-blue neon-glow-blue rounded-2xl text-2xl font-mono focus:outline-none transition-all"
              required
            />
          </div>

          <div className="flex flex-col space-y-2">
            <label className="text-sm font-medium text-blue-300 uppercase tracking-widest">Part Name</label>
            <input
              type="text"
              value={partName}
              onChange={(e) => setPartName(e.target.value)}
              placeholder="e.g. Starter for Volvo VNL 2018"
              className="w-full p-4 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full p-5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold rounded-xl text-xl shadow-lg transition-all transform hover:scale-[1.02] active:scale-95 disabled:opacity-50"
          >
            {loading ? 'AI IS ANALYZING...' : 'START DEEP SEARCH'}
          </button>
        </form>

        {result && (
          <div className="mt-8 glass-white p-6 rounded-2xl overflow-x-auto">
            <h3 className="text-xl font-bold mb-4 text-blue-300">Analysis Result</h3>
            <div className="prose prose-invert max-w-none whitespace-pre-wrap">
              {result}
            </div>
          </div>
        )}
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
        <div className="glass-purple p-8 rounded-3xl flex flex-col justify-between space-y-6 border-purple-500/30">
          <div>
            <h2 className="text-2xl font-bold text-purple-300">Standard Plan</h2>
            <p className="text-gray-400 mt-2">Perfect for individual owners. Unlimited searches, basic VIN lookup.</p>
          </div>
          <div className="text-3xl font-bold">$49 / mo</div>
          <button
            onClick={() => handlePayment('monthly')}
            className="w-full p-4 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl transition-colors"
          >
            Get Started
          </button>
        </div>

        <div className="glass-purple p-8 rounded-3xl flex flex-col justify-between space-y-6 border-purple-500/50 relative overflow-hidden">
          <div className="absolute top-4 right-4 bg-blue-500 text-[10px] font-bold px-2 py-1 rounded uppercase">Best Value</div>
          <div>
            <h2 className="text-2xl font-bold text-purple-300">Enterprise Plan</h2>
            <p className="text-gray-400 mt-2">Full fleet management. Advanced analytics and bulk VIN processing.</p>
          </div>
          <div className="text-3xl font-bold">$450 / yr</div>
          <button
            onClick={() => handlePayment('yearly')}
            className="w-full p-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-colors"
          >
            Go Yearly
          </button>
        </div>
      </section>

      <footer className="text-gray-500 text-sm pb-12">
        <a href="/owner" className="hover:text-blue-400 transition-colors">Owner Dashboard</a>
        <span className="mx-4">|</span>
        © 2025 TruckParts AI. All rights reserved.
      </footer>
    </main>
  );
}

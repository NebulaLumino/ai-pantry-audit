"use client";
import { useState } from "react";

function Page() {
  const [items, setItems] = useState("");
  const [dietary, setDietary] = useState("None");
  const [cuisine, setCuisine] = useState("Any");
  const accent = "zinc";
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!items.trim()) { setError("Please enter your pantry items."); return; }
    setLoading(true); setError(""); setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items, dietary, cuisine }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output);
    } catch (err: any) { setError(err.message); }
    finally { setLoading(false); }
  };

  return (
    <main className="max-w-5xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className={`text-4xl font-bold mb-3 text-${accent}-400`}>AI Pantry Audit & Meal Planner</h1>
        <p className="text-gray-400 text-sm">Turn your existing pantry ingredients into creative meal ideas</p>
      </div>
      <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4 text-gray-200">Your Pantry</h2>
        <div className="grid grid-cols-1 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Pantry Items (one per line) *</label>
            <textarea value={items} onChange={e => setItems(e.target.value)} placeholder="e.g., canned tomatoes&#10;dry pasta&#10;olive oil&#10;garlic&#10;parmesan&#10;basil" rows={6} className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-zinc-500" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Dietary</label>
              <select value={dietary} onChange={e => setDietary(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-zinc-500">
                <option>None</option><option>Vegetarian</option><option>Vegan</option><option>Gluten-Free</option><option>Dairy-Free</option><option>Keto</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Cuisine</label>
              <select value={cuisine} onChange={e => setCuisine(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-zinc-500">
                <option>Any</option><option>Italian</option><option>Mexican</option><option>Asian</option><option>American</option><option>Mediterranean</option><option>Indian</option>
              </select>
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-center mb-6">
        <button onClick={handleGenerate} disabled={loading} className={`px-8 py-3 rounded-lg font-semibold text-white ${loading ? 'bg-zinc-700 cursor-not-allowed' : 'bg-zinc-600 hover:bg-zinc-500 transition-all'}`}>
          {loading ? "Auditing..." : "Audit Pantry & Plan Meals"}
        </button>
      </div>
      {error && <div className="bg-red-900/30 border border-red-700 rounded-lg p-4 text-red-300 text-sm mb-6">{error}</div>}
      {output && (
        <div className="bg-gray-800/70 border border-gray-700 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4 text-gray-200">Pantry Audit & Meal Plan</h2>
          <pre className="text-gray-300 text-sm whitespace-pre-wrap font-sans">{output}</pre>
        </div>
      )}
    </main>
  );
}
export default Page;

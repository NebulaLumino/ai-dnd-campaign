'use client';
import { useState } from 'react';
const fieldStyles = { label: 'block text-sm font-medium mb-1.5 text-gray-300', input: 'w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-100 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all' };
const fields = [
  { name: 'partyLevel', label: 'Party Level', placeholder: 'e.g. Level 1-3, Level 5, Level 10-12, Level 15-17', required: true },
  { name: 'campaignTheme', label: 'Campaign Theme', placeholder: 'e.g. Dungeon crawl, Political intrigue, Horror survival, Heist', required: true },
  { name: 'settingPreference', label: 'Setting Preference', placeholder: 'e.g. Forgotten Realms, Eberron, Ravenloft, Homebrew world', required: true },
  { name: 'tone', label: 'Tone', placeholder: 'e.g. Serious/Hardcore, Light/Comedic, Pulp adventure, Grimdark', required: true },
  { name: 'sessionLength', label: 'Session Length', placeholder: 'e.g. 2-3 hours, 4-5 hours, 6+ hours marathon', required: true },
  { name: 'combatToRP', label: 'Combat-to-RP Ratio', placeholder: 'e.g. 70/30 combat heavy, 50/50 balanced, 30/70 RP focused', required: true },
  { name: 'homebrewAllowance', label: 'Homebrew Allowance', placeholder: 'e.g. RAW only, Minor homebrew, Moderate homebrew, Full homebrew welcome', required: true },
  { name: 'playerExperience', label: 'Player Experience Level', placeholder: 'e.g. All new players, Mixed experienced, All veterans', required: true },
];
export default function Home() {
  const [formData, setFormData] = useState<Record<string,string>>({});
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const handleChange = (n: string, v: string) => setFormData(p => ({...p, [n]: v}));
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setLoading(true); setError(''); setOutput('');
    try {
      const res = await fetch('/api/generate', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(formData) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed');
      setOutput(data.output);
    } catch (err: unknown) { setError(err instanceof Error ? err.message : 'Error'); } finally { setLoading(false); }
  };
  return (
    <main className="min-h-screen bg-gray-950 text-gray-100">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-950 border border-cyan-800 text-cyan-300 text-sm font-medium mb-4"><span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"/>AI-Powered</div>
          <h1 className="text-4xl font-bold text-white mb-3">D&D 5e Campaign Generator</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">Generate complete D&D 5th Edition campaign modules with NPC stat blocks, maps, and encounter balance.</p>
        </div>
        <form onSubmit={handleSubmit} className="bg-gray-900 rounded-2xl border border-gray-800 p-8 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {fields.map(f => (
              <div key={f.name}><label className={fieldStyles.label}>{f.label} *</label>
                <input type="text" placeholder={f.placeholder} className={fieldStyles.input} value={formData[f.name]||''} onChange={e=>handleChange(f.name,e.target.value)} required={f.required}/>
              </div>
            ))}
          </div>
          <button type="submit" disabled={loading} className="mt-8 w-full py-3.5 px-6 rounded-xl font-semibold text-white bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 disabled:opacity-50 transition-all shadow-lg shadow-cyan-900/30">
            {loading ? <span className="flex items-center justify-center gap-2"><svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>Generating Campaign...</span> : 'Generate D&D Campaign'}
          </button>
        </form>
        {error && <div className="bg-red-950 border border-red-800 rounded-xl p-4 mb-8 text-red-300"><strong>Error:</strong> {error}</div>}
        {output && (
          <div className="bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800">
              <span className="text-sm font-medium text-gray-400">Generated Campaign</span>
              <button onClick={()=>navigator.clipboard.writeText(output)} className="px-4 py-1.5 rounded-lg text-sm font-medium bg-gray-800 hover:bg-gray-700 text-gray-300 transition-all">Copy</button>
            </div>
            <div className="p-8 whitespace-pre-wrap text-gray-300 leading-relaxed">{output}</div>
          </div>
        )}
      </div>
    </main>
  );
}

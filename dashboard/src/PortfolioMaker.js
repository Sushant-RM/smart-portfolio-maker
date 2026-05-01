import React, { useState } from "react";

const API_BASE_URL = "http://localhost:5000/portfolio";

export default function PortfolioMaker() {
  const [studentId, setStudentId] = useState("");
  const [template, setTemplate] = useState("professional");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const handleGenerate = async (format) => {
    if (!studentId) {
      setMessage("Please enter a valid Student ID");
      setIsError(true);
      return;
    }

    setLoading(true);
    setMessage("");
    setIsError(false);

    try {
      const url = `${API_BASE_URL}/generate/${studentId}?format=${format}&template=${template}`;
      // Using window.open for simple download flow
      const win = window.open(url, "_blank");
      
      if (win) {
        setMessage(`Success! Generating your ${template} portfolio in ${format.toUpperCase()} format...`);
      } else {
        throw new Error("Popup blocked. Please allow popups for this site.");
      }
    } catch (err) {
      setMessage(err.message || "Error generating portfolio. Check console.");
      setIsError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-xl w-full bg-white rounded-[2rem] shadow-2xl p-8 md:p-12 border border-slate-100 relative overflow-hidden">
        {/* Subtle Background Accent */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-full -mr-16 -mt-16 opacity-50" />
        
        <div className="relative">
          <header className="mb-10">
            <span className="text-indigo-600 font-bold text-xs uppercase tracking-[0.2em] mb-2 block">
              Professional Tools
            </span>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-3">
              Smart Portfolio <span className="text-indigo-600 italic">Maker</span>
            </h1>
            <p className="text-slate-500 font-medium leading-relaxed max-w-sm">
              Transform your raw achievements into a professional, AI-enhanced career document instantly.
            </p>
          </header>

          <div className="space-y-8">
            {/* Input Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">
                  Student ID
                </label>
                <input
                  type="text"
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  placeholder="e.g. 123"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 text-slate-900 font-bold focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-300 shadow-sm"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">
                  Visual Style
                </label>
                <select
                  value={template}
                  onChange={(e) => setTemplate(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 text-slate-900 font-bold focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-all appearance-none cursor-pointer shadow-sm"
                >
                  <option value="academic">Classic Academic</option>
                  <option value="professional">Modern Professional</option>
                  <option value="minimal">Sleek Minimalist</option>
                </select>
              </div>
            </div>

            {/* Action Section */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                onClick={() => handleGenerate("pdf")}
                disabled={loading}
                className="group relative bg-slate-900 hover:bg-slate-800 disabled:bg-slate-400 text-white font-black py-5 rounded-2xl transition-all active:scale-95 overflow-hidden shadow-xl"
              >
                <div className="relative z-10 flex items-center justify-center gap-3">
                  <svg className="w-5 h-5 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                  Generate PDF
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-violet-600 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>

              <button
                onClick={() => handleGenerate("docx")}
                disabled={loading}
                className="bg-white hover:bg-slate-50 disabled:bg-slate-50 text-slate-900 border-2 border-slate-100 font-black py-5 rounded-2xl transition-all active:scale-95 flex items-center justify-center gap-3 shadow-sm hover:border-indigo-200"
              >
                <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                Export DOCX
              </button>
            </div>

            {/* Status Message */}
            {message && (
              <div className={`flex items-start gap-3 p-5 rounded-2xl animate-in fade-in slide-in-from-top-2 duration-300 ${isError ? 'bg-red-50 text-red-700 border border-red-100' : 'bg-indigo-50 text-indigo-700 border border-indigo-100'}`}>
                {isError ? (
                  <svg className="w-5 h-5 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                ) : (
                  <svg className="w-5 h-5 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                )}
                <p className="text-sm font-bold leading-snug">{message}</p>
              </div>
            )}
          </div>

          <footer className="mt-12 pt-8 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-400">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-widest">System Operational</span>
            </div>
            <p className="text-[10px] font-bold uppercase tracking-widest">
              Built for Professional Excellence
            </p>
          </footer>
        </div>
      </div>
    </div>
  );
}

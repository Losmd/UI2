'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Loader2, Database, AlertCircle, Phone, Mail, MapPin, User } from 'lucide-react';
import type { ApiEndpoint } from '@/hooks/useApiMonitor';

interface SearchSystemProps {
  endpoints: ApiEndpoint[];
}

interface SearchResult {
  apiBaseUrl: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: any;
  error?: string;
}

export function SearchSystem({ endpoints }: SearchSystemProps) {
  const [column, setColumn] = useState('mobile');
  const [value, setValue] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!value.trim()) return;

    setIsSearching(true);
    setResults([]);
    setHasSearched(true);

    // Prepare array of promises for parallel execution
    const searchPromises = endpoints.map((endpoint) => {
      // Create a promise for each endpoint that resolves immediately when it finishes
      // so we can incrementally update the state
      return new Promise<void>(async (resolve) => {
        try {
          // Proxy request through Next.js API route to hide API token
          const url = `/api/search?baseUrl=${encodeURIComponent(endpoint.baseUrl)}&column=${encodeURIComponent(column)}&value=${encodeURIComponent(value.trim())}`;

          const response = await fetch(url);

          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }

          const data = await response.json();

          setResults((prev) => [
            ...prev,
            { apiBaseUrl: endpoint.baseUrl, data },
          ]);
        } catch (error: unknown) {
          const errorMessage = error instanceof Error ? error.message : 'Unknown error';
          setResults((prev) => [
            ...prev,
            { apiBaseUrl: endpoint.baseUrl, data: null, error: errorMessage },
          ]);
        } finally {
          resolve();
        }
      });
    });

    // Wait for all searches to finish
    await Promise.allSettled(searchPromises);
    setIsSearching(false);
  };

  const getIconForField = (field: string) => {
    switch (field.toLowerCase()) {
      case 'name':
        return <User className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />;
      case 'mobile':
      case 'phone':
        return <Phone className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />;
      case 'email':
        return <Mail className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />;
      case 'address':
      case 'location':
      case 'circle':
        return <MapPin className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />;
      default:
        return <Database className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />;
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8 relative z-10">
      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        onSubmit={handleSearch}
        className="w-full max-w-3xl mx-auto"
      >
        <motion.div
          whileHover={{ boxShadow: '0 0 40px rgba(6, 182, 212, 0.1)' }}
          className="flex flex-col sm:flex-row items-center bg-zinc-950/80 backdrop-blur-xl border border-zinc-800 rounded-full p-2 shadow-2xl relative overflow-hidden group transition-all duration-500 focus-within:border-cyan-500/50 focus-within:ring-1 focus-within:ring-cyan-500/50"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/5 to-transparent -translate-x-[100%] group-hover:animate-[shimmer_2s_infinite] pointer-events-none"></div>

          {/* Field Selector */}
          <div className="relative flex-shrink-0 w-full sm:w-40 border-b sm:border-b-0 sm:border-r border-zinc-800 group-focus-within:border-zinc-700 transition-colors z-10">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <Database className="w-4 h-4 text-zinc-500 group-focus-within:text-cyan-400 transition-colors" />
            </div>
            <select
              value={column}
              onChange={(e) => setColumn(e.target.value)}
              className="w-full bg-transparent text-zinc-300 font-medium pl-10 pr-8 py-3.5 focus:outline-none appearance-none text-sm cursor-pointer hover:text-zinc-100 transition-colors"
            >
              <option value="address" className="bg-zinc-900">Address</option>
              <option value="alt" className="bg-zinc-900">Alt</option>
              <option value="circle" className="bg-zinc-900">Circle</option>
              <option value="email" className="bg-zinc-900">Email</option>
              <option value="fname" className="bg-zinc-900">First Name</option>
              <option value="id" className="bg-zinc-900">ID</option>
              <option value="mobile" className="bg-zinc-900">Mobile Number</option>
              <option value="name" className="bg-zinc-900">Name</option>
            </select>
            <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
              <svg className="w-4 h-4 text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </div>
          </div>

          {/* Input */}
          <div className="relative flex-grow w-full z-10">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <Search className="w-4 h-4 text-zinc-500 group-focus-within:text-cyan-400 transition-colors" />
            </div>
            <input
              type="text"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Initiate target search..."
              className="w-full bg-transparent text-zinc-200 pl-11 pr-4 py-3.5 focus:outline-none placeholder:text-zinc-600 text-sm"
            />
          </div>

          {/* Submit Button */}
          <div className="flex-shrink-0 w-full sm:w-auto p-1 sm:p-0 sm:pr-1 z-10">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={isSearching || !value.trim()}
              className="w-full sm:w-auto bg-cyan-950/40 border border-cyan-500/30 hover:bg-cyan-900/60 text-cyan-400 font-semibold px-6 py-2.5 rounded-full transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
            >
              {isSearching ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Search className="w-4 h-4" />
              )}
              <span>Scan</span>
            </motion.button>
          </div>
        </motion.div>
      </motion.form>

      <AnimatePresence>
        {results.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            <div className="flex flex-col gap-4">
              {results.filter(r => r.error || (r.data && r.data.rows && r.data.rows.length > 0)).length === 0 && !isSearching && hasSearched ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-zinc-900/50 backdrop-blur-md border border-zinc-800/50 rounded-2xl p-8 text-center"
                >
                   <p className="text-zinc-500 font-medium tracking-wide">No records found across any data node.</p>
                </motion.div>
              ) : (
                <>
                  {/* Render any errors */}
                  {results.filter(r => r.error).map((result, idx) => (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05, duration: 0.3, ease: "easeOut" }}
                      key={`err-${idx}`}
                      className="bg-zinc-900/80 backdrop-blur-xl border border-red-500/20 rounded-2xl p-4 shadow-lg relative overflow-hidden"
                    >
                      <div className="flex items-center gap-3 text-red-400 bg-red-500/10 border border-red-500/20 p-3 rounded-xl text-sm">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span className="font-medium">{result.error}</span>
                      </div>
                    </motion.div>
                  ))}

                  {/* Render all rows combined, flattened, and sorted */}
                  <div className="grid grid-cols-1 gap-4">
                    {results.flatMap(r => r.data?.rows || []).map((row: Record<string, string>, i: number) => (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05, duration: 0.3, ease: "easeOut" }}
                        key={`row-${i}`}
                        className="group bg-zinc-900/80 backdrop-blur-xl rounded-2xl p-5 border border-zinc-800/80 hover:border-cyan-500/30 transition-all duration-300 hover:bg-zinc-800/50 shadow-lg relative overflow-hidden"
                      >
                        <div className="absolute top-0 left-0 w-1 h-full bg-cyan-500/50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm">
                          {Object.entries(row)
                            .sort(([keyA], [keyB]) => keyB.localeCompare(keyA))
                            .map(([key, value]) => (
                            <div key={key} className={`flex items-start gap-3 ${key === 'address' ? 'md:col-span-2' : ''}`}>
                              <div className="p-1.5 bg-zinc-800 rounded-md group-hover:bg-cyan-500/10 transition-colors">
                                {getIconForField(key)}
                              </div>
                              <div className="flex flex-col gap-0.5 overflow-hidden">
                                <span className="text-zinc-500 block text-[10px] font-bold uppercase tracking-widest">{key.replace(/_/g, ' ')}</span>
                                <span className="font-medium text-zinc-200 text-[14px] truncate" title={String(value)}>{String(value)}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

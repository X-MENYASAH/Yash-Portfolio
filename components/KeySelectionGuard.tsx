
import React, { useState, useEffect } from 'react';
import { Key, ExternalLink, ShieldCheck, AlertCircle } from 'lucide-react';

interface Props {
  children: React.ReactNode;
}

// Define the AIStudio interface to match the environment's expected structure
interface AIStudio {
  hasSelectedApiKey: () => Promise<boolean>;
  openSelectKey: () => Promise<void>;
}

declare global {
  interface Window {
    // Standardize declaration to match environment's global type and modifiers
    // Added 'readonly' to resolve the "identical modifiers" error
    readonly aistudio: AIStudio;
  }
}

const KeySelectionGuard: React.FC<Props> = ({ children }) => {
  const [hasKey, setHasKey] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);

  const checkKey = async () => {
    try {
      const selected = await window.aistudio.hasSelectedApiKey();
      setHasKey(selected);
    } catch (e) {
      setHasKey(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkKey();
  }, []);

  const handleSelectKey = async () => {
    try {
      await window.aistudio.openSelectKey();
      // Assume success as per instructions to avoid race conditions
      setHasKey(true);
    } catch (e) {
      console.error("Key selection failed", e);
    }
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!hasKey) {
    return (
      <div className="fixed inset-0 bg-black z-[200] flex items-center justify-center p-4">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px]" />
        </div>
        
        <div className="relative max-w-md w-full bg-neutral-900 border border-white/10 rounded-[40px] p-8 md:p-12 text-center shadow-2xl backdrop-blur-xl">
          <div className="w-20 h-20 bg-blue-600/10 rounded-3xl flex items-center justify-center text-blue-500 mx-auto mb-8">
            <Key className="w-10 h-10" />
          </div>
          
          <h2 className="text-3xl font-bold mb-4 tracking-tight text-white">Unlock Experience</h2>
          <p className="text-gray-400 mb-8 leading-relaxed">
            To view Yash's portfolio and interact with the AI assistant, please select a paid Google Gemini API key.
          </p>
          
          <button
            onClick={handleSelectKey}
            className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl transition-all transform active:scale-95 flex items-center justify-center gap-3 shadow-lg shadow-blue-600/20 mb-6"
          >
            Select API Key
            <ShieldCheck className="w-5 h-5" />
          </button>
          
          <div className="flex flex-col gap-4 text-xs">
            <a 
              href="https://ai.google.dev/gemini-api/docs/billing" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 flex items-center justify-center gap-1.5 font-medium transition-colors"
            >
              Learn about Gemini Billing <ExternalLink className="w-3 h-3" />
            </a>
            <div className="flex items-center gap-2 justify-center text-gray-500 px-4 py-2 bg-white/5 rounded-lg border border-white/5">
                <AlertCircle className="w-3 h-3" />
                <span>Selected key must be from a paid project.</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};

export default KeySelectionGuard;

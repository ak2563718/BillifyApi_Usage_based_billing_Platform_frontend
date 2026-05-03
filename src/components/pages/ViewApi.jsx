
import { apiList } from "@/redux/Action/apiAction";
import { authenticatekey } from "@/redux/Action/demoAction";
import { cleardemomessage } from "@/redux/Slice/demoSlice";
import { useState, useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
 
const BASE_URL = "http://localhost:3000";
 
const METHOD_STYLES = {
  GET:    "bg-green-950 text-green-400 border border-green-800",
  POST:   "bg-blue-950 text-blue-400 border border-blue-800",
  DELETE: "bg-red-950 text-red-400 border border-red-900",
  PATCH:  "bg-orange-950 text-orange-400 border border-orange-900",
  PUT:    "bg-yellow-950 text-yellow-400 border border-yellow-900",
};
 
function detectMethod(url) {
  const u = url.toLowerCase();
  if (u.includes("delete") || u.includes("revoke")) return "DELETE";
  if (u.includes("create") || u.includes("post")) return "POST";
  if (u.includes("update") || u.includes("patch")) return "PATCH";
  return "GET";
}
 
function MethodBadge({ method }) {
  return (
    <span className={`${METHOD_STYLES[method] || METHOD_STYLES.GET} rounded px-2 py-0.5 text-[10px] font-bold tracking-widest font-mono min-w-[54px] text-center shrink-0`}>
      {method}
    </span>
  );
}
 
function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <button
      onClick={copy}
      className={`shrink-0 flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-mono border transition-all duration-200 cursor-pointer
        ${copied
          ? "bg-green-950 border-green-800/40 text-green-400"
          : "bg-slate-800 border-slate-600 text-slate-400 hover:text-slate-300"
        }`}
    >
      <span className="text-xs">{copied ? "✓" : "⎘"}</span>
      {copied ? "Copied" : "Copy"}
    </button>
  );
}
 
function ApiKeyModal({ url, onConfirm, onClose }) {
  const [key, setKey] = useState("");
  const dispatch = useDispatch();
  const {demomessage, demoerror, data} = useSelector((state)=>state.demo)
  console.log('input field',demomessage,demoerror,data)

  

  const inputRef = useRef(null);
  useEffect(() => { inputRef.current?.focus(); }, []);
 
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        onClick={e => e.stopPropagation()}
        className="bg-slate-950 border border-slate-800 rounded-2xl p-8 w-[420px] max-w-[90vw] shadow-2xl animate-[popIn_0.18s_cubic-bezier(.34,1.56,.64,1)_both]"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="w-9 h-9 rounded-xl bg-blue-950 border border-blue-800 flex items-center justify-center text-lg shrink-0">
            🔑
          </div>
          <div className="min-w-0">
            <div className="text-slate-100 font-bold text-base" style={{ fontFamily: "'Syne', sans-serif" }}>
              API Key Required
            </div>
            <div className="text-slate-500 text-[11px] font-mono mt-0.5 truncate max-w-[260px]">
              {url}
            </div>
          </div>
        </div>
 
        <div className="border-t border-slate-800 my-5" />
 
        <label className="text-slate-400 text-[11px] font-mono tracking-widest">YOUR API KEY</label>
        <input
          ref={inputRef}
          type="password"
          value={key}
          onChange={e => setKey(e.target.value)}
          onKeyDown={e => e.key === "Enter" && key.trim() && onConfirm(key)}
          placeholder="sk-••••••••••••••••••••"
          className="w-full mt-2 mb-5 bg-black border border-slate-800 text-slate-200 rounded-xl px-3.5 py-3 text-sm font-mono outline-none focus:border-blue-500 transition-colors"
        />
 
        <div className="flex gap-2.5">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 bg-transparent border border-slate-800 text-slate-500 rounded-xl font-semibold text-sm cursor-pointer hover:border-slate-600 hover:text-slate-300 transition-all"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            Cancel
          </button>
           <button
                onClick={async () => {
                    try {
                    const res = await dispatch(
                        authenticatekey({ url, key })
                    ).unwrap();

                    alert(res.message); // success response

                    } catch (err) {
                    alert(err); // error message
                    }

                    onClose();
                }}
            className={`flex-[2] py-2.5 rounded-xl font-bold text-sm transition-all
              ${key.trim()
                ? "bg-blue-600 border border-blue-500 text-white cursor-pointer hover:bg-blue-500"
                : "bg-slate-800 border border-slate-700 text-slate-600 cursor-default"
              }`}
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            Submit →
          </button>
        </div>
      </div>
    </div>
  );
}
 
function ResultCard({ url, apiKey, onDismiss }) {
  const method = detectMethod(url);
  return (
    <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden animate-[fadeSlideIn_0.35s_ease_both]">
      <div className="px-4 py-3.5 flex items-center gap-3">
        <MethodBadge method={method} />
        <span className="text-slate-200 font-mono text-[13px] flex-1 truncate">{url}</span>
        <div className="flex items-center gap-1.5 shrink-0">
          <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_6px_#22c55e]" />
          <span className="text-green-400 font-mono text-[11px]">Authenticated</span>
        </div>
        <span className="text-slate-600 font-mono text-[11px] shrink-0">•••{apiKey.slice(-4)}</span>
        <button
          onClick={onDismiss}
          className="bg-slate-900 border border-slate-800 text-slate-500 rounded-md px-2 py-1 text-xs font-mono cursor-pointer hover:text-slate-300 transition-colors shrink-0"
        >✕</button>
      </div>
    </div>
  );
}
 
export default function ApiExplorer() {
    const dispatch = useDispatch()
    const { apis, apiloading, apimessage, apierror } = useSelector((state)=>state.api)
  const [url, setUrl] = useState("");
  const [focused, setFocused] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [results, setResults] = useState([]);

  useEffect(()=>{
    dispatch(apiList())
  },[])
 
  console.log(apis)

  const handleSend = () => { if (url.trim()) setShowModal(true); };
 
  const handleConfirm = (key) => {
    setResults(prev => [{ url: url.trim(), apiKey: key, id: Date.now() }, ...prev]);
    setShowModal(false);
    setUrl("");
  };
 
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@400;500&display=swap');
        @keyframes popIn {
          from { opacity: 0; transform: scale(0.94) translateY(10px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        * { font-family: 'Syne', sans-serif; }
        .font-mono { font-family: 'DM Mono', monospace !important; }
      `}</style>
 
      <div className="min-h-screen bg-[#030712] px-6 py-16">
        <div className="max-w-2xl mx-auto">
 
          {/* Header */}
          <div className="mb-8 animate-[fadeSlideIn_0.5s_ease_both]">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-800 to-violet-700 flex items-center justify-center text-xl shadow-[0_6px_20px_rgba(124,58,237,0.35)] shrink-0">
                ⚡
              </div>
              <div>
                <h1 className="text-slate-100 text-xl font-extrabold tracking-tight">API Explorer</h1>
                <p className="text-slate-500 text-xs font-mono mt-0.5">Paste any endpoint and authenticate</p>
              </div>
            </div>
            <div className="h-px bg-gradient-to-r from-slate-800 to-transparent" />
          </div>
 
          {/* Base URL */}
          <div className="flex items-center gap-2.5 mb-2.5 animate-[fadeSlideIn_0.5s_0.05s_ease_both]">
            <span className="text-slate-600 text-[10px] font-mono tracking-widest shrink-0">BASE URL</span>
            <div className="flex items-center gap-2.5 flex-1 bg-[#080d1a] border border-slate-800/60 rounded-lg px-3 py-2">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_5px_#22c55e] shrink-0" />
              <span className="text-slate-400 font-mono text-xs flex-1">{BASE_URL}</span>
              <CopyButton text={BASE_URL} />
            </div>
          </div>
 
          {/* Input */}
          <div
            className={`flex items-center gap-3 bg-[#080d1a] border rounded-2xl px-4 py-4 mb-7 transition-all duration-200 animate-[fadeSlideIn_0.5s_0.1s_ease_both]
              ${focused ? "border-blue-600 shadow-[0_0_0_3px_rgba(37,99,235,0.12)]" : "border-slate-800/60"}`}
          >
            <span className="text-blue-500 text-base shrink-0">⚡</span>
            <input
              value={url}
              onChange={e => setUrl(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              onKeyDown={e => e.key === "Enter" && handleSend()}
              placeholder="Paste API endpoint — e.g. https://api.yoursaas.io/v1/usage"
              className="flex-1 bg-transparent border-none outline-none text-slate-200 text-sm font-mono placeholder-slate-600"
            />
            <button
              onClick={handleSend}
              className={`shrink-0 px-4 py-2 rounded-xl font-bold text-[13px] transition-all duration-200 whitespace-nowrap
                ${url.trim()
                  ? "bg-blue-600 border border-blue-500 text-white cursor-pointer hover:bg-blue-500"
                  : "bg-[#0d1a2e] border border-slate-800 text-slate-600 cursor-default"
                }`}
            >
              Send →
            </button>
          </div>
 
          {/* Results */}
          {results.length > 0 && (
            <div className="flex flex-col gap-2.5 mb-9">
              {results.map(r => (
                <ResultCard
                  key={r.id}
                  url={r.url}
                  apiKey={r.apiKey}
                  onDismiss={() => setResults(prev => prev.filter(x => x.id !== r.id))}
                />
              ))}
            </div>
          )}
 
          {/* Demo Endpoints */}
          <div className="animate-[fadeSlideIn_0.5s_0.2s_ease_both]">
            <div className="flex items-center gap-3 mb-3.5">
              <span className="text-slate-600 text-[10px] font-mono tracking-widest shrink-0">DEMO ENDPOINTS</span>
              <div className="flex-1 h-px bg-slate-800/60" />
            </div>
            <div className="flex flex-col gap-2">
              {apis.map((api, i) => (
                <div
                  key={api.id}
                  className="flex items-center gap-3 bg-[#080d1a] border border-slate-800/60 rounded-xl px-4 py-3 hover:border-slate-600 transition-colors duration-200"
                  style={{ animation: `fadeSlideIn 0.4s ${0.05 * i}s ease both` }}
                >
                  <MethodBadge method={api.method} />
                  <span className="text-slate-500 font-mono text-[11px] shrink-0">{api.label || 'this is testing'}</span>
                  <span className="text-slate-600 font-mono text-xs flex-1 truncate">{BASE_URL + api.endPoint}</span>
                  <CopyButton text={BASE_URL + api.endPoint} />
                </div>
              ))}
            </div>
          </div>
 
        </div>
      </div>
 
      {showModal && (
        <ApiKeyModal
          url={url.trim()}
          onConfirm={handleConfirm}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  );
}



// useEffect(()=>{
//     if(demomessage){
//         alert(demomessage)
//         dispatch(cleardemomessage())
//     }
//     if(demoerror){
//         alert(demoerror)
//         dispatch(cleardemomessage())
//     }
//   },[demoerror,demomessage])
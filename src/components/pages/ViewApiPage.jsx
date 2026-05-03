import { useState, useRef, useEffect } from "react";
 
const APIS = [
  {
    id: 1,
    method: "GET",
    label: "List Usage",
    uri: "https://api.yoursaas.io/v1/usage",
    description: "Returns aggregated API usage metrics for the authenticated account.",
    category: "Usage",
    responsePreview: {
      total_requests: 48291,
      billable_requests: 47850,
      period: "2026-04",
      cost_usd: 23.45,
      quota_used_pct: 78.2,
    },
  },
  {
    id: 2,
    method: "GET",
    label: "Get Billing Summary",
    uri: "https://api.yoursaas.io/v1/billing/summary",
    description: "Fetches the current billing period summary including charges and credits.",
    category: "Billing",
    responsePreview: {
      plan: "Pro",
      current_bill_usd: 149.0,
      credits_remaining: 12.5,
      next_invoice_date: "2026-05-01",
      status: "active",
    },
  },
  {
    id: 3,
    method: "POST",
    label: "Create API Key",
    uri: "https://api.yoursaas.io/v1/keys",
    description: "Generates a new API key with optional rate limits and expiry.",
    category: "Keys",
    responsePreview: {
      key_id: "key_9fXa21mLpQ",
      api_key: "sk-saas-••••••••••••••••",
      created_at: "2026-04-20T10:22:00Z",
      expires_at: null,
      rate_limit: 1000,
    },
  },
  {
    id: 4,
    method: "GET",
    label: "List Invoices",
    uri: "https://api.yoursaas.io/v1/billing/invoices",
    description: "Retrieves a paginated list of past invoices for the account.",
    category: "Billing",
    responsePreview: {
      invoices: [
        { id: "inv_001", amount_usd: 149.0, date: "2026-03-01", status: "paid" },
        { id: "inv_002", amount_usd: 132.0, date: "2026-02-01", status: "paid" },
      ],
      total: 2,
      page: 1,
    },
  },
  {
    id: 5,
    method: "DELETE",
    label: "Revoke API Key",
    uri: "https://api.yoursaas.io/v1/keys/{key_id}",
    description: "Permanently revokes an existing API key by its ID.",
    category: "Keys",
    responsePreview: {
      success: true,
      key_id: "key_9fXa21mLpQ",
      revoked_at: "2026-04-20T11:00:00Z",
    },
  },
  {
    id: 6,
    method: "GET",
    label: "Rate Limit Status",
    uri: "https://api.yoursaas.io/v1/ratelimit",
    description: "Returns current rate limit windows, request counts, and reset times.",
    category: "Usage",
    responsePreview: {
      limit: 1000,
      remaining: 742,
      reset_at: "2026-04-20T12:00:00Z",
      window: "1h",
    },
  },
  {
    id: 7,
    method: "PATCH",
    label: "Update Plan",
    uri: "https://api.yoursaas.io/v1/billing/plan",
    description: "Upgrades or downgrades the account subscription plan.",
    category: "Billing",
    responsePreview: {
      plan: "Enterprise",
      effective_date: "2026-05-01",
      monthly_cost_usd: 499.0,
      updated: true,
    },
  },
  {
    id: 8,
    method: "GET",
    label: "Webhook Events",
    uri: "https://api.yoursaas.io/v1/webhooks/events",
    description: "Lists recent webhook delivery events and their statuses.",
    category: "Webhooks",
    responsePreview: {
      events: [
        { event: "invoice.paid", delivered: true, timestamp: "2026-04-20T09:10:00Z" },
        { event: "key.created", delivered: true, timestamp: "2026-04-20T10:22:00Z" },
      ],
      total: 2,
    },
  },
];
 
const METHOD_COLORS = {
  GET:    { bg: "#0d2e1a", text: "#22c55e", border: "#166534" },
  POST:   { bg: "#0d1f3c", text: "#60a5fa", border: "#1e40af" },
  DELETE: { bg: "#2d0d0d", text: "#f87171", border: "#7f1d1d" },
  PATCH:  { bg: "#1f1508", text: "#fb923c", border: "#7c2d12" },
  PUT:    { bg: "#1a1208", text: "#fbbf24", border: "#78350f" },
};
 
const CATEGORIES = ["All", ...Array.from(new Set(APIS.map((a) => a.category)))];
 
function JsonTree({ data, depth = 0 }) {
  if (typeof data === "object" && data !== null && !Array.isArray(data)) {
    return (
      <div style={{ paddingLeft: depth > 0 ? "1.1rem" : 0 }}>
        {"{"}
        {Object.entries(data).map(([k, v], i) => (
          <div key={k} style={{ paddingLeft: "1.1rem" }}>
            <span style={{ color: "#94a3b8" }}>"{k}"</span>
            <span style={{ color: "#64748b" }}>: </span>
            <JsonTree data={v} depth={depth + 1} />
            {i < Object.entries(data).length - 1 && <span style={{ color: "#475569" }}>,</span>}
          </div>
        ))}
        {"}"}
      </div>
    );
  }
  if (Array.isArray(data)) {
    return (
      <div style={{ paddingLeft: depth > 0 ? "1.1rem" : 0 }}>
        {"["}
        {data.map((item, i) => (
          <div key={i} style={{ paddingLeft: "1.1rem" }}>
            <JsonTree data={item} depth={depth + 1} />
            {i < data.length - 1 && <span style={{ color: "#475569" }}>,</span>}
          </div>
        ))}
        {"]"}
      </div>
    );
  }
  if (typeof data === "string")
    return <span style={{ color: "#86efac" }}>"{data}"</span>;
  if (typeof data === "number")
    return <span style={{ color: "#fbbf24" }}>{data}</span>;
  if (typeof data === "boolean")
    return <span style={{ color: "#c084fc" }}>{String(data)}</span>;
  if (data === null)
    return <span style={{ color: "#64748b" }}>null</span>;
  return <span>{String(data)}</span>;
}
 
function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <button onClick={copy} style={{
      background: copied ? "#166534" : "#1e293b",
      border: `1px solid ${copied ? "#22c55e44" : "#334155"}`,
      color: copied ? "#22c55e" : "#94a3b8",
      borderRadius: "6px",
      padding: "4px 10px",
      fontSize: "11px",
      fontFamily: "'DM Mono', monospace",
      cursor: "pointer",
      transition: "all 0.2s",
      display: "flex",
      alignItems: "center",
      gap: "5px",
      whiteSpace: "nowrap",
    }}>
      {copied ? (
        <><span>✓</span> Copied</>
      ) : (
        <><span style={{ fontSize: "12px" }}>⎘</span> Copy</>
      )}
    </button>
  );
}
 
function ApiKeyModal({ onConfirm, onClose }) {
  const [key, setKey] = useState("");
  const inputRef = useRef(null);
  useEffect(() => { inputRef.current?.focus(); }, []);
 
  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 1000,
      background: "rgba(0,0,0,0.72)",
      backdropFilter: "blur(6px)",
      display: "flex", alignItems: "center", justifyContent: "center",
    }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        background: "#0f172a",
        border: "1px solid #1e293b",
        borderRadius: "16px",
        padding: "32px",
        width: "420px",
        maxWidth: "90vw",
        boxShadow: "0 25px 60px rgba(0,0,0,0.7), 0 0 0 1px #1e293b",
        animation: "popIn 0.18s cubic-bezier(.34,1.56,.64,1)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
          <div style={{
            width: 36, height: 36, borderRadius: "10px",
            background: "#0d1f3c", border: "1px solid #1e40af",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "18px",
          }}>🔑</div>
          <div>
            <div style={{ color: "#f1f5f9", fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "16px" }}>
              API Key Required
            </div>
            <div style={{ color: "#64748b", fontSize: "12px", fontFamily: "'DM Mono', monospace" }}>
              Authenticate to send request
            </div>
          </div>
        </div>
        <div style={{ height: "1px", background: "#1e293b", margin: "20px 0" }} />
        <label style={{ color: "#94a3b8", fontSize: "12px", fontFamily: "'DM Mono', monospace", letterSpacing: "0.05em" }}>
          YOUR API KEY
        </label>
        <input
          ref={inputRef}
          type="password"
          value={key}
          onChange={e => setKey(e.target.value)}
          onKeyDown={e => e.key === "Enter" && key.trim() && onConfirm(key)}
          placeholder="sk-saas-••••••••••••••••••••"
          style={{
            width: "100%", marginTop: "8px", marginBottom: "20px",
            background: "#020617", border: "1px solid #1e293b",
            color: "#e2e8f0", borderRadius: "10px",
            padding: "12px 14px", fontSize: "14px",
            fontFamily: "'DM Mono', monospace",
            outline: "none", boxSizing: "border-box",
            transition: "border-color 0.2s",
          }}
          onFocus={e => e.target.style.borderColor = "#3b82f6"}
          onBlur={e => e.target.style.borderColor = "#1e293b"}
        />
        <div style={{ display: "flex", gap: "10px" }}>
          <button onClick={onClose} style={{
            flex: 1, padding: "11px",
            background: "transparent", border: "1px solid #1e293b",
            color: "#64748b", borderRadius: "10px",
            fontFamily: "'Syne', sans-serif", fontWeight: 600,
            fontSize: "14px", cursor: "pointer",
            transition: "all 0.15s",
          }}
            onMouseEnter={e => { e.target.style.borderColor = "#334155"; e.target.style.color = "#94a3b8"; }}
            onMouseLeave={e => { e.target.style.borderColor = "#1e293b"; e.target.style.color = "#64748b"; }}
          >Cancel</button>
          <button onClick={() => key.trim() && onConfirm(key)} style={{
            flex: 2, padding: "11px",
            background: key.trim() ? "#2563eb" : "#1e293b",
            border: "1px solid " + (key.trim() ? "#3b82f6" : "#334155"),
            color: key.trim() ? "#fff" : "#475569",
            borderRadius: "10px",
            fontFamily: "'Syne', sans-serif", fontWeight: 700,
            fontSize: "14px", cursor: key.trim() ? "pointer" : "default",
            transition: "all 0.15s",
          }}>
            Send Request →
          </button>
        </div>
      </div>
    </div>
  );
}
 
function ApiCard({ api, onTest }) {
  const mc = METHOD_COLORS[api.method] || METHOD_COLORS.GET;
  const [expanded, setExpanded] = useState(false);
 
  return (
    <div style={{
      background: "#0a0f1e",
      border: "1px solid #1a2235",
      borderRadius: "14px",
      overflow: "hidden",
      transition: "border-color 0.2s, box-shadow 0.2s",
    }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = "#2d3f5e"; e.currentTarget.style.boxShadow = "0 4px 24px rgba(0,0,0,0.4)"; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = "#1a2235"; e.currentTarget.style.boxShadow = "none"; }}
    >
      {/* Header */}
      <div style={{
        padding: "14px 18px",
        display: "flex", alignItems: "center", gap: "12px",
        borderBottom: expanded ? "1px solid #1a2235" : "none",
        cursor: "pointer",
      }} onClick={() => setExpanded(v => !v)}>
        <span style={{
          background: mc.bg, color: mc.text,
          border: `1px solid ${mc.border}`,
          borderRadius: "6px", padding: "3px 9px",
          fontSize: "10px", fontFamily: "'DM Mono', monospace",
          fontWeight: 700, letterSpacing: "0.08em",
          minWidth: "54px", textAlign: "center",
        }}>{api.method}</span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            color: "#e2e8f0", fontFamily: "'DM Mono', monospace",
            fontSize: "13px", whiteSpace: "nowrap",
            overflow: "hidden", textOverflow: "ellipsis",
          }}>{api.uri}</div>
          <div style={{ color: "#475569", fontSize: "11px", fontFamily: "'Syne', sans-serif", marginTop: "2px" }}>
            {api.label}
          </div>
        </div>
        <CopyButton text={api.uri} />
        <button onClick={e => { e.stopPropagation(); onTest(api); }} style={{
          background: "#0d1f3c", border: "1px solid #1e40af",
          color: "#60a5fa", borderRadius: "8px",
          padding: "5px 13px", fontSize: "12px",
          fontFamily: "'Syne', sans-serif", fontWeight: 700,
          cursor: "pointer", transition: "all 0.15s",
          whiteSpace: "nowrap",
        }}
          onMouseEnter={e => { e.target.style.background = "#1e3a5f"; e.target.style.color = "#93c5fd"; }}
          onMouseLeave={e => { e.target.style.background = "#0d1f3c"; e.target.style.color = "#60a5fa"; }}
        >▶ Test</button>
        <span style={{
          color: "#334155", fontSize: "16px",
          transform: expanded ? "rotate(180deg)" : "rotate(0deg)",
          transition: "transform 0.2s", userSelect: "none",
        }}>⌄</span>
      </div>
 
      {/* Expanded Detail */}
      {expanded && (
        <div style={{ padding: "16px 18px", display: "flex", gap: "18px", flexWrap: "wrap" }}>
          <div style={{ flex: "1 1 220px" }}>
            <div style={{ color: "#475569", fontSize: "10px", fontFamily: "'DM Mono', monospace", letterSpacing: "0.1em", marginBottom: "6px" }}>
              DESCRIPTION
            </div>
            <div style={{ color: "#94a3b8", fontSize: "13px", fontFamily: "'Syne', sans-serif", lineHeight: 1.6 }}>
              {api.description}
            </div>
            <div style={{ marginTop: "14px" }}>
              <span style={{
                background: "#0f172a", border: "1px solid #1e293b",
                color: "#64748b", borderRadius: "5px",
                padding: "3px 9px", fontSize: "11px",
                fontFamily: "'DM Mono', monospace",
              }}>{api.category}</span>
            </div>
          </div>
          <div style={{ flex: "1 1 260px" }}>
            <div style={{ color: "#475569", fontSize: "10px", fontFamily: "'DM Mono', monospace", letterSpacing: "0.1em", marginBottom: "6px" }}>
              RESPONSE PREVIEW
            </div>
            <div style={{
              background: "#020617", border: "1px solid #0f172a",
              borderRadius: "10px", padding: "14px",
              fontSize: "12px", fontFamily: "'DM Mono', monospace",
              color: "#e2e8f0", lineHeight: 1.7,
              maxHeight: "180px", overflowY: "auto",
            }}>
              <JsonTree data={api.responsePreview} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
 
function TestBar({ onTest }) {
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);
 
  const handle = () => {
    if (!value.trim()) return;
    const fake = {
      id: "custom",
      method: "GET",
      label: "Custom Request",
      uri: value.trim(),
      description: "Custom API endpoint test.",
      category: "Custom",
      responsePreview: { status: "ok", message: "This is a simulated response." },
    };
    onTest(fake);
  };
 
  return (
    <div style={{
      background: "#080d1a",
      border: `1px solid ${focused ? "#2563eb" : "#1a2235"}`,
      borderRadius: "14px",
      padding: "16px 18px",
      display: "flex", gap: "12px", alignItems: "center",
      transition: "border-color 0.2s",
      boxShadow: focused ? "0 0 0 3px rgba(37,99,235,0.12)" : "none",
    }}>
      <div style={{ color: "#3b82f6", fontSize: "18px" }}>⚡</div>
      <input
        value={value}
        onChange={e => setValue(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onKeyDown={e => e.key === "Enter" && handle()}
        placeholder="Paste any API endpoint to test — e.g. https://api.yoursaas.io/v1/usage"
        style={{
          flex: 1, background: "transparent",
          border: "none", outline: "none",
          color: "#e2e8f0", fontSize: "14px",
          fontFamily: "'DM Mono', monospace",
        }}
      />
      <button onClick={handle} style={{
        background: value.trim() ? "#2563eb" : "#0d1a2e",
        border: "1px solid " + (value.trim() ? "#3b82f6" : "#1e293b"),
        color: value.trim() ? "#fff" : "#334155",
        borderRadius: "9px", padding: "9px 18px",
        fontFamily: "'Syne', sans-serif", fontWeight: 700,
        fontSize: "13px", cursor: value.trim() ? "pointer" : "default",
        transition: "all 0.2s",
      }}>
        Send →
      </button>
    </div>
  );
}
 
function ResponseModal({ api, apiKey, onClose }) {
  const [loading, setLoading] = useState(true);
  const [response, setResponse] = useState(null);
 
  useEffect(() => {
    const t = setTimeout(() => {
      setLoading(false);
      setResponse(api.responsePreview);
    }, 900);
    return () => clearTimeout(t);
  }, [api]);
 
  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 1000,
      background: "rgba(0,0,0,0.75)",
      backdropFilter: "blur(7px)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "20px",
    }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        background: "#080d1a",
        border: "1px solid #1e293b",
        borderRadius: "18px",
        width: "640px", maxWidth: "95vw",
        maxHeight: "80vh",
        display: "flex", flexDirection: "column",
        boxShadow: "0 30px 70px rgba(0,0,0,0.8)",
        animation: "popIn 0.2s cubic-bezier(.34,1.56,.64,1)",
        overflow: "hidden",
      }}>
        {/* Modal Header */}
        <div style={{ padding: "20px 24px", borderBottom: "1px solid #1a2235", display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{
            background: METHOD_COLORS[api.method]?.bg || "#0d2e1a",
            border: `1px solid ${METHOD_COLORS[api.method]?.border || "#166534"}`,
            color: METHOD_COLORS[api.method]?.text || "#22c55e",
            borderRadius: "7px", padding: "4px 11px",
            fontSize: "11px", fontFamily: "'DM Mono', monospace", fontWeight: 700,
          }}>{api.method}</div>
          <div style={{
            color: "#94a3b8", fontFamily: "'DM Mono', monospace",
            fontSize: "13px", flex: 1, overflow: "hidden",
            textOverflow: "ellipsis", whiteSpace: "nowrap",
          }}>{api.uri}</div>
          <button onClick={onClose} style={{
            background: "#0f172a", border: "1px solid #1e293b",
            color: "#64748b", borderRadius: "8px",
            padding: "5px 10px", fontSize: "13px",
            cursor: "pointer",
          }}>✕</button>
        </div>
 
        {/* Status bar */}
        <div style={{ padding: "12px 24px", background: "#050912", borderBottom: "1px solid #0f172a", display: "flex", gap: "20px", alignItems: "center" }}>
          {!loading && <>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 6px #22c55e" }} />
              <span style={{ color: "#22c55e", fontFamily: "'DM Mono', monospace", fontSize: "12px" }}>200 OK</span>
            </div>
            <span style={{ color: "#334155", fontSize: "12px", fontFamily: "'DM Mono', monospace" }}>142ms</span>
            <span style={{ color: "#334155", fontSize: "12px", fontFamily: "'DM Mono', monospace" }}>application/json</span>
            <div style={{ marginLeft: "auto" }}>
              <CopyButton text={JSON.stringify(response, null, 2)} />
            </div>
          </>}
          {loading && <span style={{ color: "#475569", fontSize: "12px", fontFamily: "'DM Mono', monospace" }}>Sending request…</span>}
        </div>
 
        {/* Response body */}
        <div style={{ flex: 1, overflow: "auto", padding: "20px 24px" }}>
          {loading ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {[60, 80, 45, 70, 55].map((w, i) => (
                <div key={i} style={{
                  height: "14px", borderRadius: "4px",
                  width: `${w}%`, background: "#1a2235",
                  animation: `pulse 1.5s ease-in-out ${i * 0.1}s infinite`,
                }} />
              ))}
            </div>
          ) : (
            <div style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "13px", color: "#e2e8f0",
              lineHeight: 1.8,
            }}>
              <JsonTree data={response} />
            </div>
          )}
        </div>
 
        {/* Footer */}
        <div style={{ padding: "14px 24px", borderTop: "1px solid #0f172a", display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ width: 20, height: 20, borderRadius: "5px", background: "#0d1f3c", border: "1px solid #1e40af", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px" }}>🔑</div>
          <span style={{ color: "#334155", fontFamily: "'DM Mono', monospace", fontSize: "11px" }}>
            Authenticated with key ending in •••{apiKey.slice(-4)}
          </span>
        </div>
      </div>
    </div>
  );
}
 
export default function ApiExplorer() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [pendingApi, setPendingApi] = useState(null);
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [activeResponse, setActiveResponse] = useState(null);
  const [apiKey, setApiKey] = useState("");
 
  const filtered = APIS.filter(a =>
    (category === "All" || a.category === category) &&
    (search === "" ||
      a.uri.toLowerCase().includes(search.toLowerCase()) ||
      a.label.toLowerCase().includes(search.toLowerCase()))
  );
 
  const handleTest = (api) => {
    setPendingApi(api);
    setShowKeyModal(true);
  };
 
  const handleKeyConfirm = (key) => {
    setApiKey(key);
    setShowKeyModal(false);
    setActiveResponse(pendingApi);
  };
 
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #030712; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0a0f1e; }
        ::-webkit-scrollbar-thumb { background: #1e293b; border-radius: 3px; }
        @keyframes popIn {
          from { opacity: 0; transform: scale(0.94) translateY(10px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.9; }
        }
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
 
      <div style={{
        minHeight: "100vh",
        background: "#030712",
        padding: "40px 24px",
        fontFamily: "'Syne', sans-serif",
      }}>
        <div style={{ maxWidth: "860px", margin: "0 auto" }}>
 
          {/* Header */}
          <div style={{ marginBottom: "36px", animation: "fadeSlideIn 0.5s ease both" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "10px" }}>
              <div style={{
                width: 42, height: 42, borderRadius: "12px",
                background: "linear-gradient(135deg, #1e40af, #7c3aed)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "20px", boxShadow: "0 6px 20px rgba(124,58,237,0.35)",
              }}>⚡</div>
              <div>
                <h1 style={{
                  color: "#f1f5f9", fontSize: "22px",
                  fontWeight: 800, letterSpacing: "-0.02em",
                }}>API Explorer</h1>
                <p style={{ color: "#475569", fontSize: "12px", fontFamily: "'DM Mono', monospace" }}>
                  {APIS.length} endpoints · SaaSBill v1
                </p>
              </div>
              <div style={{
                marginLeft: "auto",
                background: "#0d1f3c", border: "1px solid #1e40af",
                color: "#60a5fa", borderRadius: "8px",
                padding: "6px 14px", fontSize: "12px",
                fontFamily: "'DM Mono', monospace",
              }}>
                Base URL: api.yoursaas.io/v1
              </div>
            </div>
            <div style={{ height: "1px", background: "linear-gradient(90deg, #1e293b, transparent)" }} />
          </div>
 
          {/* Test Bar */}
          <div style={{ marginBottom: "24px", animation: "fadeSlideIn 0.5s 0.1s ease both", opacity: 0, animationFillMode: "forwards" }}>
            <TestBar onTest={handleTest} />
          </div>
 
          {/* Filter Row */}
          <div style={{
            display: "flex", gap: "10px", marginBottom: "20px",
            flexWrap: "wrap", alignItems: "center",
            animation: "fadeSlideIn 0.5s 0.15s ease both", opacity: 0, animationFillMode: "forwards",
          }}>
            {/* Search */}
            <div style={{ position: "relative", flex: "1 1 200px" }}>
              <span style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "#334155", fontSize: "14px" }}>⌕</span>
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Filter endpoints…"
                style={{
                  width: "100%", background: "#080d1a",
                  border: "1px solid #1a2235", borderRadius: "10px",
                  color: "#94a3b8", padding: "9px 12px 9px 32px",
                  fontSize: "13px", fontFamily: "'DM Mono', monospace",
                  outline: "none",
                }}
              />
            </div>
            {/* Category pills */}
            <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
              {CATEGORIES.map(cat => (
                <button key={cat} onClick={() => setCategory(cat)} style={{
                  background: category === cat ? "#1e3a5f" : "#080d1a",
                  border: `1px solid ${category === cat ? "#3b82f6" : "#1a2235"}`,
                  color: category === cat ? "#60a5fa" : "#475569",
                  borderRadius: "8px", padding: "7px 14px",
                  fontSize: "12px", fontFamily: "'Syne', sans-serif",
                  fontWeight: 600, cursor: "pointer",
                  transition: "all 0.15s",
                }}>{cat}</button>
              ))}
            </div>
          </div>
 
          {/* API List */}
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {filtered.length === 0 && (
              <div style={{
                color: "#334155", fontFamily: "'DM Mono', monospace",
                fontSize: "14px", textAlign: "center", padding: "40px",
              }}>No endpoints found</div>
            )}
            {filtered.map((api, i) => (
              <div key={api.id} style={{ animation: `fadeSlideIn 0.4s ${0.05 * i}s ease both`, opacity: 0, animationFillMode: "forwards" }}>
                <ApiCard api={api} onTest={handleTest} />
              </div>
            ))}
          </div>
 
          {/* Footer */}
          <div style={{
            marginTop: "40px", textAlign: "center",
            color: "#1e293b", fontSize: "11px",
            fontFamily: "'DM Mono', monospace",
          }}>
            SaaSBill API Explorer · All requests are authenticated · Rate limits apply
          </div>
        </div>
      </div>
 
      {/* API Key Modal */}
      {showKeyModal && (
        <ApiKeyModal
          onConfirm={handleKeyConfirm}
          onClose={() => setShowKeyModal(false)}
        />
      )}
 
      {/* Response Modal */}
      {activeResponse && (
        <ResponseModal
          api={activeResponse}
          apiKey={apiKey}
          onClose={() => { setActiveResponse(null); setPendingApi(null); }}
        />
      )}
    </>
  );
}
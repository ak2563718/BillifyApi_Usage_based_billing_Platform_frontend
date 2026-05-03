import { useState } from "react";
import { Copy, Eye, EyeOff, Plus, Trash2 } from "lucide-react";
import { useSelector } from "react-redux";

export default function ApiKey() {
  const { userdata } = useSelector((state) => state.dashboard);

  const [visibleKeys, setVisibleKeys] = useState({});

  // ✅ get api key from backend
  const apiKey = userdata?.apiKey;

  const keys = apiKey
    ? [
        {
          id: 1,
          name: "API Key",
          key: apiKey,
          lastUsed: "2026-04-30",
        },
      ]
    : [];

  const toggleKeyVisibility = (id) => {
    setVisibleKeys((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  const maskKey = (key) => {
    if (!key) return "••••••••••••";
    return key.substring(0, 12) + "••••••••••••••••••••";
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">API Keys</h2>
          <p className="text-gray-500 mt-2">
            Manage your API authentication keys
          </p>
        </div>

        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          <Plus className="w-4 h-4" />
          Create New Key
        </button>
      </div>

      <div className="space-y-4">
        {keys.length > 0 ? (
          keys.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-lg text-gray-900">
                    {item.name}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    Created on {item.created}
                  </p>
                </div>

                <button className="text-red-600 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-colors">
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>

              <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-4">
                <code className="flex-1 text-sm font-mono text-gray-700">
                  {visibleKeys[item.id]
                    ? item.key
                    : maskKey(item.key)}
                </code>

                <button
                  onClick={() => toggleKeyVisibility(item.id)}
                  className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  {visibleKeys[item.id] ? (
                    <EyeOff className="w-4 h-4 text-gray-600" />
                  ) : (
                    <Eye className="w-4 h-4 text-gray-600" />
                  )}
                </button>

                <button
                  onClick={() => copyToClipboard(item.key)}
                  className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  <Copy className="w-4 h-4 text-gray-600" />
                </button>
              </div>

              <p className="text-sm text-gray-500 mt-4">
                Last used: {item.lastUsed}
              </p>
            </div>
          ))
        ) : (
          <p className="text-gray-500">No API key found</p>
        )}
      </div>
    </div>
  );
}
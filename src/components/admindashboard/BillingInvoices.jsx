import { Download, CheckCircle, Clock, XCircle, CreditCard } from "lucide-react";
import { useSelector } from "react-redux";
import { useMemo, memo } from "react";

export function BillingInvoices() {
  const { admindata } = useSelector((state) => state.dashboard);

  // ✅ 1. Billing Overview (from backend)
  const billingOverview = useMemo(() => {
    return {
      currentBalance: `₹${admindata?.billing?.overview?.currentBalance || 0}`,
      nextBillingDate: admindata?.billing?.overview?.nextBillingDate
        ? new Date(admindata.billing.overview.nextBillingDate).toDateString()
        : "N/A",
      paymentMethod: admindata?.billing?.overview?.paymentMethod || "**** 4242",
      totalSpent: `₹${admindata?.billing?.overview?.totalSpent || 0}`,
    };
  }, [admindata?.billing?.overview]);

  // ✅ 2. Invoices (from backend)
  const invoices = useMemo(() => {
    if (!Array.isArray(admindata?.billing?.invoices)) return [];

    return admindata.billing.invoices.map((inv) => ({
      id: inv.id,
      date: `${inv.date?.month || ""}/${inv.date?.year || ""}`,
      amount: `₹${inv.amount}`,
      status: inv.status || "paid",
      calls: inv.calls || 0,
      period: inv.period || "Monthly",
    }));
  }, [admindata?.billing?.invoices]);

  // ✅ Pricing (static — fine)
  const pricingTiers = [
    { range: "0 - 100K calls", rate: "₹0.003", monthly: "Free" },
    { range: "100K - 1M calls", rate: "₹0.0025", monthly: "Starter: ₹49/mo" },
    { range: "1M - 10M calls", rate: "₹0.002", monthly: "Pro: ₹199/mo" },
    { range: "10M+ calls", rate: "₹0.0015", monthly: "Enterprise" },
  ];

  // ✅ Status UI config
  const getStatusConfig = (status) => {
    const configs = {
      paid: {
        icon: CheckCircle,
        color: "text-green-600",
        bg: "bg-green-100",
        label: "Paid",
      },
      pending: {
        icon: Clock,
        color: "text-yellow-600",
        bg: "bg-yellow-100",
        label: "Pending",
      },
      failed: {
        icon: XCircle,
        color: "text-red-600",
        bg: "bg-red-100",
        label: "Failed",
      },
    };
    return configs[status] || configs.paid;
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900">
          Billing & Invoices
        </h2>
        <p className="text-gray-500 mt-1">
          Manage your billing and view invoice history
        </p>
      </div>

      {/* ✅ Billing Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        {[
          { label: "Current Balance", value: billingOverview.currentBalance },
          { label: "Next Billing", value: billingOverview.nextBillingDate },
          {
            label: "Payment Method",
            value: billingOverview.paymentMethod,
            icon: true,
          },
          { label: "Total Spent", value: billingOverview.totalSpent },
        ].map((item, i) => (
          <div key={i} className="bg-white border p-6 rounded-lg">
            <div className="text-sm text-gray-500 mb-1">{item.label}</div>

            {item.icon ? (
              <div className="flex items-center gap-2">
                <CreditCard size={20} className="text-gray-400" />
                <span className="text-lg font-semibold">{item.value}</span>
              </div>
            ) : (
              <div className="text-xl font-bold">{item.value}</div>
            )}
          </div>
        ))}
      </div>

      {/* ✅ Pricing */}
      {/* <div className="bg-white border p-6 mb-6 rounded-lg">
        <h3 className="font-semibold mb-4">Pricing Tiers</h3>
        <div className="grid md:grid-cols-4 gap-4">
          {pricingTiers.map((tier, index) => (
            <div key={index} className="p-4 bg-gray-50 rounded">
              <div className="text-sm">{tier.range}</div>
              <div className="text-xl font-bold">{tier.rate}</div>
              <div className="text-xs text-gray-500">per call</div>
              <div className="mt-2 text-xs">{tier.monthly}</div>
            </div>
          ))}
        </div>
      </div> */}

      {/* ✅ Invoice Table */}
      <div className="bg-white border rounded-lg">
        <div className="p-4 border-b flex justify-between">
          <h3 className="font-semibold">Invoice History</h3>
          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            Download All
          </button>
        </div>

        <table className="w-full">
          <thead className="bg-gray-50 text-xs text-gray-500">
            <tr>
              <th className="p-3 text-left">Invoice</th>
              <th className="p-3 text-left">Period</th>
              <th className="p-3 text-left">Date</th>
              <th className="p-3 text-left">Calls</th>
              <th className="p-3 text-left">Amount</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {invoices.length > 0 ? (
              invoices.map((inv, i) => {
                const statusConfig = getStatusConfig(inv.status);
                const Icon = statusConfig.icon;

                return (
                  <tr key={i} className="border-t">
                    <td className="p-3">{inv.id}</td>
                    <td className="p-3">{inv.period}</td>
                    <td className="p-3">{inv.date}</td>
                    <td className="p-3">{inv.calls.toLocaleString()}</td>
                    <td className="p-3 font-semibold">{inv.amount}</td>

                    <td className="p-3">
                      <span className={`px-2 py-1 text-xs rounded ${statusConfig.bg} ${statusConfig.color}`}>
                        <Icon size={12} /> {statusConfig.label}
                      </span>
                    </td>

                    <td className="p-3">
                      <button className="text-blue-600 flex items-center gap-1">
                        <Download size={14} /> Download
                      </button>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="7" className="text-center p-6 text-gray-500">
                  No invoices found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default memo(BillingInvoices);
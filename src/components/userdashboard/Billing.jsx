import { CreditCard, Download, Calendar } from "lucide-react";
import { useSelector } from "react-redux";
import axios from "axios";

export default function Billing() {
  const { userdata } = useSelector((state) => state.dashboard);

  const current = userdata?.billing?.current || {};
  const invoices = userdata?.billing?.invoices || [];

  const handlePay = async() => {
   const formData ={
    billingId:userdata?.billing?.billingId,
    userId:userdata?.billing?.userId,
    amount:current?.amount,
   }
   console.log(formData)
     try {
      const res = await axios.post(
        "https://change-thong-circular.ngrok-free.dev/api/createorder",
        formData,
        {
          headers: { "Content-Type": "application/json" },
          withCredentials: true,
        }
      );
      // 🔥 OPEN RAZORPAY CHECKOUT
      const options = {
        key: "rzp_test_SeWVC1qkCth5GG", // ⚠️ replace this
        amount: res.data.amount,
        currency: "INR",
        order_id: res.data.id,

        handler: function (response) {
          console.log("Payment Success:", response);
        },

        prefill: {
          name: "Akash kumar",
          email: "test@example.com",
        },

        theme: {
          color: "#3399cc",
        },
      };
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.log(error);
    }
   
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Billing</h2>
        <p className="text-gray-500 mt-2">
          View your invoices and payment history
        </p>
      </div>

      {/* ✅ Current Bill */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-8 text-white mb-8 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <CreditCard className="w-6 h-6" />
            <h3 className="text-xl font-semibold">
              Current Billing Period
            </h3>
          </div>

          {/* 🔥 PAY BUTTON */}
          <button
            onClick={handlePay}
            disabled={!current.amount || current.amount <= 0}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              current.amount > 0
                ? "bg-green-500 hover:bg-green-600 text-white"
                : "bg-gray-400 cursor-not-allowed text-white"
            }`}
          >
            Pay Now
          </button>
        </div>

        <div className="flex items-end gap-2 mb-2">
          <span className="text-5xl font-bold">
            ₹{current.amount || 0}
          </span>
        </div>

        <p className="text-blue-100 mb-6">
          {current.period || "N/A"}
        </p>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
            <p className="text-blue-100 text-sm mb-1">Total Requests</p>
            <p className="text-2xl font-semibold">
              {current.totalRequests || 0}
            </p>
          </div>

          <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
            <p className="text-blue-100 text-sm mb-1">Rate per 1K</p>
            <p className="text-2xl font-semibold">
              ₹{current.ratePer1000 || 0}
            </p>
          </div>
        </div>
      </div>

      {/* ✅ Invoices */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-xl font-semibold text-gray-900">
            Invoice History
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Period
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-gray-200">
              {invoices.length > 0 ? (
                invoices.map((invoice) => (
                  <tr
                    key={invoice.id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <span className="text-sm font-medium text-gray-900">
                          {invoice.period}
                        </span>
                      </div>
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-600">
                        {new Date(invoice.date).toLocaleDateString()}
                      </span>
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm font-semibold text-gray-900">
                        ₹{invoice.amount}
                      </span>
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          invoice.status === "success"
                            ? "bg-green-100 text-green-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {invoice.status}
                      </span>
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap">
                      <button className="flex items-center gap-2 text-blue-600 hover:text-blue-700 text-sm font-medium">
                        <Download className="w-4 h-4" />
                        Download
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={5}
                    className="text-center py-6 text-gray-500"
                  >
                    No invoices found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
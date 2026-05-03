import { useState } from "react";
import axios from "axios";

export default function Payment() {
  const [formData, setFormData] = useState({
    amount: "",
    userId: "",
    billingId: ""
  });
  const [ value ,setValue] = useState([])
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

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
    <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white">
      <form
        onSubmit={handleSubmit}
        className="bg-white/10 backdrop-blur-md p-6 rounded-xl w-full max-w-sm space-y-4"
      >
        <h2 className="text-xl font-semibold text-center">Test Billing Form</h2>

        <input
          type="number"
          name="amount"
          placeholder="Enter Amount"
          value={formData.amount}
          onChange={handleChange}
          className="w-full px-3 py-2 rounded-md bg-white/20 border border-white/20 focus:outline-none"
          required
        />

        <input
          type="text"
          name="userId"
          placeholder="Enter User ID"
          value={formData.userId}
          onChange={handleChange}
          className="w-full px-3 py-2 rounded-md bg-white/20 border border-white/20 focus:outline-none"
          required
        />

        <input
          type="text"
          name="billingId"
          placeholder="Enter Billing ID"
          value={formData.billingId}
          onChange={handleChange}
          className="w-full px-3 py-2 rounded-md bg-white/20 border border-white/20 focus:outline-none"
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-500 hover:bg-blue-600 py-2 rounded-md"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
import React, { useState, useEffect } from "react";

const Payment = () => {
  const [order, setOrder] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const storedOrder = localStorage.getItem("orderHistory");
    if (storedOrder) {
      const parsed = JSON.parse(storedOrder);
      setOrder(parsed);
      const totalBill = parsed.reduce(
        (acc, item) => acc + item.price * item.qty,
        0
      );
      setTotal(totalBill);
    }
  }, []);

  const handlePayment = () => {
    alert("✅ Payment Successful! Thank you for dining with us.");
    localStorage.removeItem("orderHistory");
    setOrder([]);
    setTotal(0);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] mt-10 bg-green-800 text-white rounded p-6 w-full max-w-xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">💳 Payment Section</h2>

      {order.length === 0 ? (
        <p>Your cart is empty. Please order from the menu first.</p>
      ) : (
        <>
          <ul className="w-full mb-6">
            {order.map((item, idx) => (
              <li
                key={idx}
                className="flex justify-between border-b border-green-600 py-2"
              >
                <span>
                  {item.name} x {item.qty}
                </span>
                <span>Tk {item.price * item.qty}</span>
              </li>
            ))}
          </ul>

          <p className="text-xl font-semibold mb-6">Total Bill: Tk {total}</p>

          <button
            onClick={handlePayment}
            className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-3 px-8 rounded-full transition"
          >
            Pay Bill
          </button>
        </>
      )}
    </div>
  );
};

export default Payment;

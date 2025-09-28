function MyCart({ cartItems, setCartItems }) {
  const upQty = (id, d) => {
    setCartItems((pre) =>
      pre
        .map((i) =>
          i.id === id ? { ...i, qty: Math.max(1, i.qty + d) } : i
        )
        .filter((i) => i.qty > 0)
    );
  };

  const removeItem = (id) => {
    setCartItems((items) => items.filter((i) => i.id !== id));
  };

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="w-[30%] bg-white shadow-lg h-[88vh] mr-2 top-16 rounded-md p-2 right-0 fixed flex flex-col z-101">
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {cartItems.length === 0 ? (
          <p className="text-gray-500 text-center">Cart is empty</p>
        ) : (
          cartItems.map((item) => (
            <div
              key={item.id}
              className="flex gap-3 items-center bg-white shadow rounded p-2"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-12 h-12 rounded"
              />
              <div className="flex-1">
                <h3 className="font-semibold">{item.title}</h3>
                <span>${item.price}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  className="px-2 bg-[#fd366e] rounded cursor-pointer hover:bg-[#ed366e] text-white transition"
                  onClick={() => upQty(item.id, -1)}
                >
                  -
                </button>
                <span>{item.qty < 10 ? `0${item.qty}` : item.qty}</span>
                <button
                  className="px-2 bg-[#fd366e] rounded cursor-pointer hover:bg-[#ed366e] text-white transition"
                  onClick={() => upQty(item.id, 1)}
                >
                  +
                </button>
              </div>
              <button
                className="text-[#fd366e] text-sm ml-2 cursor-pointer hover:text-red-700 transition"
                onClick={() => removeItem(item.id)}
              >
                ✕
              </button>
            </div>
          ))
        )}
      </div>
      <div className="p-4 border-t">
        <div className="flex justify-between mb-3">
          <span className="font-semibold">Total:</span>
          <span className="font-bold">${total.toFixed(2)}</span>
        </div>
        <button className="w-full bg-green-500 font-semibold py-2 rounded hover:bg-green-600 cursor-pointer transition">
          Place Order
        </button>
      </div>
    </div>
  );
}

export default MyCart;

export const OrdersPage = () => {
  const orders = [
    {
      id: "#ORD-1024",
      date: "April 17, 2026",
      status: "Delivered",
      total: "$129.00",
    },
    {
      id: "#ORD-1025",
      date: "April 12, 2026",
      status: "Shipped",
      total: "$89.00",
    },
    {
      id: "#ORD-1026",
      date: "April 08, 2026",
      status: "Processing",
      total: "$54.00",
    },
  ];

  return (
    <section className="section">
      <div className="container page-section">
        <h1 className="page-title">My Account</h1>

        <div className="page-grid">
          <div className="summary-card">
            <h3>Profile</h3>
            <div className="profile-info">
              <p><strong>Name:</strong> Sahil</p>
              <p><strong>Email:</strong> sahil@example.com</p>
              <p><strong>Member Since:</strong> 2026</p>
            </div>
          </div>

          <div className="summary-card">
            <h3>Recent Orders</h3>
            <div className="orders-list">
              {orders.map((order) => (
                <div className="order-item" key={order.id}>
                  <p><strong>{order.id}</strong></p>
                  <p>{order.date}</p>
                  <p>{order.status}</p>
                  <p>{order.total}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
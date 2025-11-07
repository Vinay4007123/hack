import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Button,
  Card,
  Container,
  Row,
  Col,
  Form,
  Modal,
} from "react-bootstrap";
import { useCart } from "../context/CartContext";
import "bootstrap-icons/font/bootstrap-icons.css";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";

const MAP_DEFAULT = { lat: 17.385044, lng: 78.486671 };

const CustomerDashboard = () => {
  const [activeTab, setActiveTab] = useState("shop");
  const [collapsed, setCollapsed] = useState(false);
  const [showOffersModal, setShowOffersModal] = useState(false);
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  // ✅ New states
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [orders, setOrders] = useState([]); // store confirmed orders

  // ✅ Manual address search
  const [address, setAddress] = useState("");
  const [geocodeError, setGeocodeError] = useState(null);

  const navigate = useNavigate();
  const { cartItems, increaseQty, decreaseQty, deleteItem } = useCart();

  // Offers and totals
  const offers = [
    { title: "Fresh Mart Fest", desc: "Flat 10% off on all groceries!", discount: 10 },
    { title: "Weekend Sale", desc: "Extra 5% off above ₹500!", discount: 5 },
  ];

  const cartTotal = (cartItems || []).reduce((acc, i) => acc + (i.total || 0), 0);
  const discountedTotal =
    offers.length > 0
      ? (cartTotal - cartTotal * (offers[0].discount / 100)).toFixed(2)
      : cartTotal;

  const toggleSidebar = () => setCollapsed(!collapsed);

  const shops = [
    {
      id: 1,
      name: "Fresh Mart",
      desc: "Groceries and vegetables",
      img: "/shop1.jpg",
      open: "7:00 AM",
      close: "10:00 PM",
    },
    {
      id: 2,
      name: "Spice Hub",
      desc: "All Indian spices and masalas",
      img: "/shop2.jpg",
      open: "9:00 AM",
      close: "9:00 PM",
    },
    {
      id: 3,
      name: "Daily Bakes",
      desc: "Fresh breads and cakes",
      img: "/shop3.jpg",
      open: "6:30 AM",
      close: "8:30 PM",
    },
  ];

  // 🟢 Function: Place Order
  const handleConfirmOrder = () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const newOrder = {
      id: Date.now(),
      items: cartItems,
      total: discountedTotal,
      address,
      paymentMethod,
      status: "Placed",
      placedAt: new Date().toLocaleString(),
    };

    // Add new order + clear cart
    setOrders([...orders, newOrder]);
    localStorage.setItem("orders", JSON.stringify([...orders, newOrder]));

    // Empty the cart manually (since context may not have clearCart)
    cartItems.splice(0, cartItems.length);

    setShowPaymentModal(false);
    alert("✅ Order placed successfully! Check your Orders tab.");
    setActiveTab("orders"); // Go to orders tab automatically
  };

  return (
    <div className="d-flex vh-100 bg-light">
      {/* Sidebar */}
      <div
        className={`bg-dark text-white p-3 d-flex flex-column justify-content-between ${
          collapsed ? "collapsed-sidebar" : ""
        }`}
        style={{
          width: collapsed ? "70px" : "250px",
          transition: "width 0.3s ease",
        }}
      >
        <div>
          <h5
            className={`fw-bold text-center mb-4 ${
              collapsed ? "d-none" : "d-block"
            }`}
          >
            Customer Dashboard
          </h5>

          <ul className="nav flex-column">
            {[
              { id: "shop", label: "Shop", icon: "bi-shop" },
              { id: "cart", label: "Cart", icon: "bi-cart" },
              { id: "orders", label: "Orders", icon: "bi-box-seam" },
              { id: "complaints", label: "Complaints", icon: "bi-chat-left-text" },
              { id: "notifications", label: "Notifications", icon: "bi-bell" },
              { id: "profile", label: "Profile", icon: "bi-person" },
            ].map((tab) => (
              <li key={tab.id} className="nav-item mb-2">
                <Button
                  variant="link"
                  className={`nav-link text-white text-start w-100 ${
                    activeTab === tab.id ? "active-tab bg-primary" : ""
                  }`}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    textDecoration: "none",
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                  <i className={`bi ${tab.icon}`}></i>
                  {!collapsed && tab.label}
                </Button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <Button
            variant="outline-light"
            className="w-100 mb-2"
            onClick={toggleSidebar}
          >
            <i className={`bi ${collapsed ? "bi-arrow-right" : "bi-arrow-left"}`}></i>{" "}
            {!collapsed && "Collapse"}
          </Button>

          <Button variant="danger" className="w-100" onClick={() => navigate("/")}>
            <i className="bi bi-box-arrow-right"></i> {!collapsed && "Log Out"}
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-grow-1 p-4 overflow-auto">
        {/* SHOP TAB */}
        {activeTab === "shop" && (
          <Container>
            <h3 className="fw-bold mb-4">Shops Near You</h3>
            <Row>
              {shops.map((shop) => (
                <Col md={4} key={shop.id} className="mb-4">
                  <Card className="shadow-sm h-100">
                    <Card.Img
                      variant="top"
                      src={shop.img}
                      alt={shop.name}
                      style={{ height: "180px", objectFit: "cover" }}
                    />
                    <Card.Body>
                      <Card.Title>{shop.name}</Card.Title>
                      <Card.Text className="text-muted mb-2">{shop.desc}</Card.Text>
                      <div className="mb-3">
                        <small className="text-success fw-semibold">
                          Opens at: {shop.open}
                        </small>
                        <br />
                        <small className="text-danger fw-semibold">
                          Closes at: {shop.close}
                        </small>
                      </div>
                      <Button
                        variant="primary"
                        className="w-100"
                        onClick={() => navigate(`/shop/${shop.id}`)}
                      >
                        View Shop
                      </Button>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          </Container>
        )}

        {/* CART TAB */}
        {activeTab === "cart" && (
          <Container>
            <h3 className="fw-bold mb-4">Your Cart</h3>
            {(!cartItems || cartItems.length === 0) ? (
              <p className="text-muted">Your cart is empty.</p>
            ) : (
              cartItems.map((item) => (
                <Card key={item.id} className="mb-3 shadow-sm">
                  <Card.Body className="d-flex justify-content-between align-items-center">
                    <div>
                      <h6>{item.name}</h6>
                      <p className="text-muted mb-1">
                        ₹{item.price} × {item.qty}
                      </p>
                      <p className="fw-semibold text-success mb-0">
                        Total: ₹{item.total}
                      </p>
                    </div>
                    <div className="d-flex align-items-center gap-2">
                      <Button variant="outline-secondary" size="sm" onClick={() => decreaseQty(item.id)}>
                        -
                      </Button>
                      <span>{item.qty}</span>
                      <Button variant="outline-secondary" size="sm" onClick={() => increaseQty(item.id)}>
                        +
                      </Button>
                      <Button variant="outline-danger" size="sm" onClick={() => deleteItem(item.id)}>
                        Delete
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              ))
            )}

            {cartItems && cartItems.length > 0 && (
              <>
                <div className="text-end mt-3">
                  <h5 className="fw-bold">
                    Grand Total: ₹{discountedTotal}
                  </h5>
                </div>

                <Button
                  variant="success"
                  className="w-100 mt-3"
                  onClick={() => setShowLocationModal(true)}
                >
                  Proceed to Payment
                </Button>

                {/* LOCATION MODAL */}
                <Modal show={showLocationModal} onHide={() => setShowLocationModal(false)} size="lg" centered>
                  <Modal.Header closeButton>
                    <Modal.Title>Confirm Delivery Location 📍</Modal.Title>
                  </Modal.Header>

                  <Modal.Body>
                    <Form.Group>
                      <Form.Label>Enter Address</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="Enter your delivery address"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                      />
                      {geocodeError && <p className="text-danger small">{geocodeError}</p>}
                    </Form.Group>
                  </Modal.Body>

                  <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowLocationModal(false)}>
                      Cancel
                    </Button>
                    <Button
                      variant="success"
                      disabled={!address.trim()}
                      onClick={() => {
                        setShowLocationModal(false);
                        setShowPaymentModal(true);
                      }}
                    >
                      Confirm Location & Continue
                    </Button>
                  </Modal.Footer>
                </Modal>

                {/* PAYMENT MODAL */}
                <Modal show={showPaymentModal} onHide={() => setShowPaymentModal(false)} centered>
                  <Modal.Header closeButton>
                    <Modal.Title>Choose Payment Method 💳</Modal.Title>
                  </Modal.Header>
                  <Modal.Body>
                    <Form>
                      <Form.Check
                        type="radio"
                        id="cod"
                        name="paymentMethod"
                        label="💵 Cash on Delivery (COD)"
                        value="COD"
                        checked={paymentMethod === "COD"}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="mb-3"
                      />
                      <Form.Check
                        type="radio"
                        id="upi"
                        name="paymentMethod"
                        label="📱 UPI Payment"
                        value="UPI"
                        checked={paymentMethod === "UPI"}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                      />
                    </Form>
                    <hr />
                    {paymentMethod === "UPI" ? (
                      <div className="text-center">
                        <h5 className="fw-semibold mb-3">Scan & Pay via UPI</h5>
                        <img
                          src={`https://api.qrserver.com/v1/create-qr-code/?data=upi://pay?pa=orderly@upi&pn=OrderlyStore&am=${discountedTotal}&cu=INR`}
                          alt="UPI QR"
                          style={{
                            width: "180px",
                            height: "180px",
                            border: "1px solid #ccc",
                            borderRadius: "8px",
                            padding: "6px",
                          }}
                        />
                        <div className="border rounded p-2 bg-light mt-3 d-inline-block">
                          <strong>UPI ID:</strong> orderly@upi
                        </div>
                        <p className="small text-muted mt-2">
                          Amount: ₹{discountedTotal}
                        </p>
                      </div>
                    ) : (
                      <div className="text-center">
                        <h5 className="fw-semibold mt-2 mb-1">Pay Cash on Delivery</h5>
                        <p className="text-muted small">
                          Please keep exact change ready for a smooth delivery.
                        </p>
                      </div>
                    )}
                  </Modal.Body>
                  <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowPaymentModal(false)}>
                      Cancel
                    </Button>
                    <Button variant="primary" onClick={handleConfirmOrder}>
                      {paymentMethod === "COD" ? "Confirm Order" : "Confirm Payment"}
                    </Button>
                  </Modal.Footer>
                </Modal>
              </>
            )}
          </Container>
        )}

        {/* 🟢 ORDERS TAB */}
        {activeTab === "orders" && (
          <Container>
            <h3 className="fw-bold mb-4">Your Orders</h3>
            {orders.length === 0 ? (
              <p className="text-muted">No orders placed yet.</p>
            ) : (
              orders.map((order) => (
                <Card key={order.id} className="mb-3 shadow-sm">
                  <Card.Body>
                    <h6>Order #{order.id}</h6>
                    <p className="text-muted mb-1">Placed at: {order.placedAt}</p>
                    <p className="mb-1">Payment: {order.paymentMethod}</p>
                    <p className="mb-1">Address: {order.address}</p>
                    <p className="fw-semibold text-success mb-2">Status: {order.status}</p>
                    <ul className="small">
                      {order.items.map((item) => (
                        <li key={item.id}>
                          {item.name} — ₹{item.price} × {item.qty} = ₹{item.total}
                        </li>
                      ))}
                    </ul>
                    <hr />
                    <h6>Total: ₹{order.total}</h6>
                  </Card.Body>
                </Card>
              ))
            )}
          </Container>
        )}
      </div>

      <style>{`
        .collapsed-sidebar {
          overflow: hidden;
        }
        .nav-link.active-tab {
          background-color: #0d6efd !important;
          border-radius: 6px;
        }
      `}</style>
    </div>
  );
};

export default CustomerDashboard;

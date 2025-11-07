import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Card, Form, Button, Image } from "react-bootstrap";

// ✅ Global Styles (fonts, colors, toggle animation)
const GlobalStyles = () => (
  <style type="text/css">{`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');

    body, .auth-page {
      font-family: 'Inter', sans-serif;
      background-color: #f8f9fa;
    }

    .btn.btn-brand {
      background-color: #6c56d0;
      border-color: #6c56d0;
      color: #fff;
      font-weight: 500;
      transition: background-color 0.2s ease, border-color 0.2s ease;
    }
    .btn.btn-brand:hover {
      background-color: #5a48b0;
      border-color: #5a48b0;
    }

    .text-brand {
      color: #6c56d0 !important;
      font-weight: 500;
    }

    .form-control:focus {
      border-color: #6c56d0;
      box-shadow: 0 0 0 3px rgba(108, 86, 208, 0.2);
    }

    /* Toggle Animation */
    .auth-toggle-group {
      position: relative;
      display: flex;
      width: 100%;
      background-color: #e9ecef;
      border-radius: 999px;
      padding: 0.25rem;
      margin-bottom: 1.5rem;
    }

    .toggle-slider {
      position: absolute;
      top: 0.25rem;
      bottom: 0.25rem;
      left: 0.25rem;
      width: calc(50% - 0.25rem);
      background-color: #fff;
      border-radius: 999px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      transition: transform 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
      transform: translateX(0%);
    }
    .auth-toggle-group.signup-active .toggle-slider {
      transform: translateX(100%);
    }

    .auth-toggle-btn {
      width: 50%;
      border-radius: 999px;
      font-weight: 500;
      background: transparent;
      color: #6c757d;
      z-index: 2;
      border: none;
      padding: 0.5rem 0;
    }
    .auth-toggle-btn.active {
      color: #000;
    }
  `}</style>
);

// ✅ Login Form (redirects to customer-dashboard)
const LoginForm = ({ navigate, setIsLoginView }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // 🟢 Skip validation for testing and redirect directly
    navigate("/customer-dashboard");
  };

  return (
    <>
      <h3 className="fw-semibold mb-2">Log in to your account</h3>
      <p className="text-muted mb-4">
        Welcome back! Please enter your details.
      </p>

      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3" controlId="email">
          <Form.Label className="fw-medium">Email</Form.Label>
          <Form.Control type="email" placeholder="Enter your email"  />
        </Form.Group>

        <Form.Group className="mb-3" controlId="password">
          <Form.Label className="fw-medium">Password</Form.Label>
          <Form.Control type="password" placeholder="•••••••••"  />
        </Form.Group>

        <div className="d-flex justify-content-between align-items-center mb-4">
          <Form.Check type="checkbox" label="Remember me" id="remember-me" />
          <a href="#" className="small text-decoration-none text-brand">
            Forgot password?
          </a>
        </div>

        <Button type="submit" className="w-100 btn-brand">
          Sign in
        </Button>
      </Form>

      <p className="text-center small text-muted mt-4 mb-0">
        Don’t have an account?{" "}
        <Button
          variant="link"
          className="p-0 small text-brand"
          onClick={() => setIsLoginView(false)}
        >
          Sign up
        </Button>
      </p>
    </>
  );
};

// ✅ Register Form (no changes)
const RegisterForm = ({ setIsLoginView }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Account created successfully!");
    setIsLoginView(true);
  };

  return (
    <>
      <h3 className="fw-semibold mb-2">Create your account</h3>
      <p className="text-muted mb-4">Join us and start shopping locally.</p>

      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3" controlId="fullName">
          <Form.Label className="fw-medium">Full Name</Form.Label>
          <Form.Control type="text" placeholder="Your full name"  />
        </Form.Group>

        <Form.Group className="mb-3" controlId="email">
          <Form.Label className="fw-medium">Email</Form.Label>
          <Form.Control type="email" placeholder="Enter your email"  />
        </Form.Group>

        <Form.Group className="mb-3" controlId="password">
          <Form.Label className="fw-medium">Password</Form.Label>
          <Form.Control
            type="password"
            placeholder="Create a strong password"
            
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="phone">
          <Form.Label className="fw-medium">Phone Number</Form.Label>
          <Form.Control type="tel" placeholder="e.g., 9876543210"  />
        </Form.Group>

        <Button type="submit" className="w-100 mt-2 btn-brand">
          Sign up
        </Button>
      </Form>

      <p className="text-center small text-muted mt-4 mb-0">
        Already have an account?{" "}
        <Button
          variant="link"
          className="p-0 small text-brand"
          onClick={() => setIsLoginView(true)}
        >
          Log in
        </Button>
      </p>
    </>
  );
};

// ✅ Main Component
const CustomerAuthPage = () => {
  const [isLoginView, setIsLoginView] = useState(true);
  const navigate = useNavigate();

  return (
    <div className="min-vh-100 d-flex justify-content-center align-items-start py-5 auth-page">
      <GlobalStyles />

      <Card
        className="w-100 border-0 shadow-sm"
        style={{ maxWidth: "450px", borderRadius: "0.75rem" }}
      >
        <Card.Body className="p-4 p-sm-5">
          <div className="d-flex justify-content-center mb-4">
            <Image
              src="/orderly.jpg"
              alt="App Logo"
              style={{
                width: "64px",
                height: "64px",
                borderRadius: "0.75rem",
                boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
              }}
            />
          </div>

          {/* Toggle Login/Signup */}
          <div
            className={`auth-toggle-group ${
              !isLoginView ? "signup-active" : ""
            }`}
          >
            <div className="toggle-slider"></div>
            <Button
              className={`auth-toggle-btn ${isLoginView ? "active" : ""}`}
              onClick={() => setIsLoginView(true)}
              variant="link"
            >
              Log in
            </Button>
            <Button
              className={`auth-toggle-btn ${!isLoginView ? "active" : ""}`}
              onClick={() => setIsLoginView(false)}
              variant="link"
            >
              Sign up
            </Button>
          </div>

          <div className="mt-4">
            {isLoginView ? (
              <LoginForm navigate={navigate} setIsLoginView={setIsLoginView} />
            ) : (
              <RegisterForm setIsLoginView={setIsLoginView} />
            )}
          </div>
        </Card.Body>
      </Card>
    </div>
  );
};

export default CustomerAuthPage;

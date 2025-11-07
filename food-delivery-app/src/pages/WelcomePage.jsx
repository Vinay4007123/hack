import React from "react";
import { Container, Button, Image } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const GlobalStyles = () => (
  <style type="text/css">{`
    @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap');

    /* RESET: remove browser default margins and scroll gap */
    html, body {
      margin: 0;
      padding: 0;
      height: 100%;
      overflow: hidden;
      background-color: #5e17eb; /* fallback background */
    }

    /* Full-page gradient background */
    .welcome-container {
      font-family: 'Poppins', sans-serif;
      height: 100vh;
      width: 100vw;
      background: linear-gradient(135deg, #5e17eb, #8e2de2, #4a00e0);
      background-size: 200% 200%;
      animation: gradientShift 12s ease infinite;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      color: #fff;
      overflow: hidden;
    }

    @keyframes gradientShift {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }

    .main-logo {
      width: 150px;
      height: 150px;
      border-radius: 1.2rem;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
      animation: float 6s ease-in-out infinite;
      transition: transform 0.3s ease;
    }

    .main-logo:hover { transform: scale(1.05); }

    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-6px); }
    }

    .website-name {
      font-size: 3.2rem;
      font-weight: 700;
      margin-top: 1.2rem;
      color: #fff;
      text-shadow: 0 3px 8px rgba(0,0,0,0.3);
    }

    .motto {
      font-size: 1.2rem;
      font-style: italic;
      color: #e3d7ff;
      margin-bottom: 2.5rem;
    }

    .button-group {
      display: flex;
      justify-content: center;
      gap: 1.5rem;
      flex-wrap: wrap;
    }

    .welcome-btn {
      background: rgba(255, 255, 255, 0.15);
      border: 1px solid rgba(255, 255, 255, 0.2);
      backdrop-filter: blur(10px);
      color: #fff;
      font-weight: 600;
      padding: 0.8rem 2.2rem;
      border-radius: 50px;
      transition: all 0.3s ease;
    }

    .welcome-btn:hover {
      background: rgba(255, 255, 255, 0.25);
      transform: translateY(-4px);
      box-shadow: 0 6px 15px rgba(0,0,0,0.2);
    }

    @media (max-width: 768px) {
      .website-name { font-size: 2.5rem; }
      .motto { font-size: 1rem; }
      .button-group {
        flex-direction: column;
        gap: 1rem;
        width: 100%;
        max-width: 300px;
        margin: 0 auto;
      }
    }
  `}</style>
);

const WelcomePage = () => {
  const navigate = useNavigate();
  const placeholderLogo = "https://placehold.co/150x150/6e2de2/white?text=Orderly";

  return (
    <>
      <GlobalStyles />
      <Container fluid className="welcome-container p-0 m-0">
        <div>
          <Image
            src="/orderly.jpg"
            alt="Orderly Logo"
            className="main-logo"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = placeholderLogo;
            }}
          />
          <h1 className="website-name">Orderly</h1>
          <p className="motto">Your world, ordered.</p>

          <div className="button-group">
            <Button className="welcome-btn" onClick={() => navigate("/auth")}>
              Customer Login
            </Button>
            <Button className="welcome-btn" onClick={() => navigate("/vendor")}>
              Owner Login
            </Button>
          </div>
        </div>
      </Container>
    </>
  );
};

export default WelcomePage;

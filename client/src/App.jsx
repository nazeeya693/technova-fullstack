import { useEffect, useState } from "react";

function App() {
  const [apiStatus, setApiStatus] = useState("Checking...");

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/health`)
      .then((response) => response.json())
      .then((data) => {
        setApiStatus(data.message);
      })
      .catch(() => {
        setApiStatus("API Connection Failed");
      });
  }, []);

  return (
    <div>
      <h1>TechNova</h1>
      <p>Smart Electronics & Gadgets Store</p>
      <h3>API Status: {apiStatus}</h3>
    </div>
  );
}

export default App;
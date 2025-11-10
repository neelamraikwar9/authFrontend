import { useState } from 'react';

const App = () => {
  const [secret, setSecret] = useState("");

  // const handleLogin = async () => {
  //   const response = await fetch('http://localhost:3000/admin/login', {
  //   method: 'POST',
  //   headers: {
  //     "Content-Type": "application/json",
  //   }, 
  //   body: JSON.stringify({ secret }),
  //   });

  //   const data = await response.json();
  //   console.log(data); 
  // }


  const handleLogin = async () => {
  try {
    const response = await fetch("http://localhost:3000/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret }),
    });

    if (!response.ok) {
      throw new Error(`Error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    console.log(data);
    localStorage.setItem("adminToken",  data.token);

  } catch (error) {
    console.error("Fetch error:", error.message);
    alert("Login failed: " + error.message);
  }
};

  return(
    <div>
      <input 
      // type="password"
      value={secret}
      onChange={(e) => setSecret(e.target.value)}
      placeholder="Enter Secret"
      />
      <button onClick={handleLogin}>Login</button>
    </div>
  )
}

export default App;
import React, { use, useState } from "react";

function App() {
  const [message, setMessage] = useState("");

  useState(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/message`)
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="text-center mt-10">
      <h1>Hello, Docker to Production!</h1>
      <p className="text-red-500"> {message}</p>
    </div>
  );
}

export default App;

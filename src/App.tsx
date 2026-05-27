import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1>Olá Mundo!</h1>

      <div>{count}</div>

      <button onClick={() => setCount(count + 1)}>Hello World!</button>

      <p>Você clicou no botão acima.</p>
    </>
  );
}

export default App;

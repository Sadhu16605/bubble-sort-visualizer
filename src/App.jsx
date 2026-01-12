import { useState } from "react";
import "./index.css";

function App() {
  const [array, setArray] = useState([]);
  const [comparing, setComparing] = useState([]);
  const [sorted, setSorted] = useState([]);
  const [isSorting, setIsSorting] = useState(false);

  const generateArray = () => {
    if (isSorting) return;
    const arr = Array.from({ length: 15 }, () =>
      Math.floor(Math.random() * 200) + 20
    );
    setArray(arr);
    setComparing([]);
    setSorted([]);
  };

  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const bubbleSort = async () => {
    setIsSorting(true);
    let arr = [...array];
    let n = arr.length;
    let sortedIndices = [];

    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        setComparing([j, j + 1]);
        await sleep(300);

        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          setArray([...arr]);
          await sleep(300);
        }
      }
      sortedIndices.push(n - i - 1);
      setSorted([...sortedIndices]);
    }

    setComparing([]);
    setIsSorting(false);
  };

  return (
    <div className="app">
      <h1>Bubble Sort Visualizer</h1>

      <div className="bars">
        {array.map((value, index) => {
          let color = "blue";

          if (sorted.includes(index)) color = "green";
          else if (comparing.includes(index)) color = "red";

          return (
            <div
              key={index}
              className="bar"
              style={{
                height: `${value}px`,
                backgroundColor: color,
              }}
            />
          );
        })}
      </div>

      <div className="buttons">
        <button onClick={generateArray} disabled={isSorting}>
          Generate New Array
        </button>
        <button onClick={bubbleSort} disabled={isSorting || array.length === 0}>
          Start Sorting
        </button>
      </div>
    </div>
  );
}

export default App;
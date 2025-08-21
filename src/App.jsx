import React, { Component } from 'react';
import { useEffect, useState } from "react";
import './App.css';

function App() {
	const [sum, setSum] = useState(null);
	useEffect(() => {
	  fetch("mock/summary.json")
		.then(r => {
		  if (!r.ok) throw new Error(`HTTP ${r.status}`);
		  return r.json();
		})
		.then(setSum)
		.catch(e => console.error("fetch error:", e));
	}, []);
  return (
    <div className="App">
      <header className="App-header">
        <p>
          Hello World
        </p>
	  	<div>오늘 매출: {sum ? sum.todaySales.toLocaleString(): "로딩 중..."}</div>
      </header>
    </div>
  );
}

export default App;
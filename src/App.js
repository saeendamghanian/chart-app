import React, { useEffect, useState } from 'react';
import Chart from './Chart';
import './App.css';

function App() {
  const [charts, setCharts] = useState([]);

  useEffect(() => {
    // Load data from data.json
    fetch('/data.json')
        .then((response) => {
          if (!response.ok) throw new Error('Failed to load data.json');
          return response.json();
        })
        .then((data) => setCharts(data))
        .catch((error) => console.error('Error loading data:', error));
  }, []);

  return (
      <div className="App">
        <h1>Chart Application</h1>
        {charts.length > 0 ? (
            charts.map((chart, index) => (
                <Chart key={index} title={chart.title} data={chart.data} />
            ))
        ) : (
            <p>Loading charts...</p>
        )}
      </div>
  );
}

export default App;
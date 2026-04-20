import React from 'react';

function ContinentStats({ data, viewMode }) {
  const { cases, recovered, deaths, continent } = data;
  const isHighSeverity = cases > 10000000;

  const formatData = (val) => (val === 0 || val == null) ? "N/A" : val.toLocaleString();

  if (viewMode === 'table') {
    return (
      <div className={`country-stats table-view ${isHighSeverity ? 'high-severity' : ''}`}>
        <h2>🌍 {continent}</h2>
        <table>
          <thead>
            <tr>
              <th>Metric</th>
              <th>Count</th>
            </tr>
          </thead>
          <tbody>
            <tr className="cases-text">
              <td>Total Cases</td>
              <td>{formatData(cases)}</td>
            </tr>
            <tr className="recovered-text">
              <td>Recovered</td>
              <td>{formatData(recovered)}</td>
            </tr>
            <tr className="deaths-text">
              <td>Deaths</td>
              <td>{formatData(deaths)}</td>
            </tr>
          </tbody>
        </table>
      </div>
    );
  }
  return (
    <div className={`country-stats card-view ${isHighSeverity ? 'high-severity' : ''}`}>
      <h2>🌍 {continent}</h2>
      <div className="stats-container">
        <div className="stat-box cases">
          <h3>Total Cases</h3>
          <p>{formatData(cases)}</p>
        </div>
        <div className="stat-box recovered">
          <h3>Recovered</h3>
          <p>{formatData(recovered)}</p>
        </div>
        <div className="stat-box deaths">
          <h3>Deaths</h3>
          <p>{formatData(deaths)}</p>
        </div>
      </div>
    </div>
  );
}

export default ContinentStats;

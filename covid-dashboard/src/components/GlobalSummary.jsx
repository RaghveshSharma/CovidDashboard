import React from 'react';

function GlobalSummary({ data }) {
  return (
    <section className="global-summary">
      <h2>🌍 Global Summary</h2>
      <div className="stats-container">
        <div className="stat-box cases">
          <h3>Total Cases</h3>
          <p>{data.cases.toLocaleString()}</p>
        </div>
        <div className="stat-box recovered">
          <h3>Recoveries</h3>
          <p>{data.recovered.toLocaleString()}</p>
        </div>
        <div className="stat-box deaths">
          <h3>Deaths</h3>
          <p>{data.deaths.toLocaleString()}</p>
        </div>
      </div>
    </section>
  );
}

export default GlobalSummary;

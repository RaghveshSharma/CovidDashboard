function CountryStats({ data, viewMode, onToggleView, onClick }) {
  const { cases, recovered, deaths, country, countryInfo } = data;
  let badge = null;
  let severityClass = '';

  if (cases > 1000000) {
    badge = <span className="badge high">🔴 High Risk</span>;
    severityClass = 'high-severity';
  } else if (cases > 100000) {
    badge = <span className="badge medium">🟡 Medium</span>;
    severityClass = 'medium-severity';
  } else {
    badge = <span className="badge low">🟢 Low</span>;
    severityClass = 'low-severity';
  }

  const formatData = (val) => (val === 0 || val == null) ? "N/A" : val.toLocaleString();

  if (viewMode === 'table') {
    return (
      <div className={`country-stats table-view ${severityClass}`} onClick={onClick} style={{ cursor: onClick ? 'pointer' : 'default' }}>
        <h2 style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span><img src={countryInfo.flag} alt={`Flag of ${country}`} width={36} className="flag-icon" /> {country} {badge}</span>
          {onToggleView && (
            <button className="card-toggle-btn" onClick={(e) => { e.stopPropagation(); onToggleView(); }}>
              Card View 🟦
            </button>
          )}
        </h2>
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
    <div className={`country-stats card-view ${severityClass}`} onClick={onClick} style={{ cursor: onClick ? 'pointer' : 'default' }}>
      <h2 style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span><img src={countryInfo.flag} alt={`Flag of ${country}`} width={36} className="flag-icon" /> {country} {badge}</span>
        {onToggleView && (
          <button className="card-toggle-btn" onClick={(e) => { e.stopPropagation(); onToggleView(); }}>
            Table View 🟨
          </button>
        )}
      </h2>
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

export default CountryStats;

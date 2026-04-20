import React from 'react';

function CompactCountryCard({ data, onClick }) {
  const { country, countryInfo, cases } = data;

  return (
    <div className="compact-card" onClick={onClick} style={{ cursor: 'pointer' }}>
      <div className="compact-header">
        <img src={countryInfo.flag} alt={`Flag of ${country}`} className="compact-flag" />
        <span className="compact-name">{country}</span>
      </div>
      <div className="compact-cases">
        🔴 {cases.toLocaleString()} cases
      </div>
    </div>
  );
}

export default CompactCountryCard;

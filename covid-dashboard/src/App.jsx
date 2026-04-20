import { useState, useEffect } from 'react';
import GlobalSummary from './components/GlobalSummary';
import CountryStats from './components/CountryStats';
import ContinentStats from './components/ContinentStats';
import CompactCountryCard from './components/CompactCountryCard';
import Loading from './components/Loading';
import './index.css';

function App() {
  const [countries, setCountries] = useState([]);
  const [continents, setContinents] = useState([]);
  const [globalData, setGlobalData] = useState(null);
  
  const [dataLevel, setDataLevel] = useState('country');
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('card');
  const [modalViewMode, setModalViewMode] = useState('card');
  const [sortBy, setSortBy] = useState('cases-desc');
  const [activeModalCountry, setActiveModalCountry] = useState(null);
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [globalRes, countriesRes, continentsRes] = await Promise.all([
          fetch('https://disease.sh/v3/covid-19/all'),
          fetch('https://disease.sh/v3/covid-19/countries'),
          fetch('https://disease.sh/v3/covid-19/continents')
        ]);
        
        if (!globalRes.ok || !countriesRes.ok || !continentsRes.ok) throw new Error('Data fetch failed');
        
        const globalResult = await globalRes.json();
        const countriesResult = await countriesRes.json();
        const continentsResult = await continentsRes.json();
        
        setGlobalData(globalResult);
        setCountries(countriesResult);
        setContinents(continentsResult);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <Loading />;
  if (error) return <div className="error-message">Error: {error}</div>;

  const applySort = (list) => {
    return [...list].sort((a, b) => {
      if (sortBy === 'cases-desc') return b.cases - a.cases;
      if (sortBy === 'cases-asc') return a.cases - b.cases;
      if (sortBy === 'deaths-desc') return b.deaths - a.deaths;
      if (sortBy === 'deaths-asc') return a.deaths - b.deaths;
      if (sortBy === 'recovered-desc') return b.recovered - a.recovered;
      if (sortBy === 'recovered-asc') return a.recovered - b.recovered;
      return 0;
    });
  };

  const filteredCountries = searchTerm 
    ? applySort(countries.filter(c => c.country.toLowerCase().includes(searchTerm.toLowerCase())))
    : applySort(countries);

  const filteredContinents = searchTerm
    ? applySort(continents.filter(c => c.continent.toLowerCase().includes(searchTerm.toLowerCase())))
    : applySort(continents);

  const topAffected = [...countries].sort((a, b) => b.cases - a.cases).slice(0, 5);
  const topSafest = [...countries].sort((a, b) => a.cases - b.cases).slice(0, 5);

  const isDefaultView = dataLevel === 'country' && searchTerm === '';

  let currentTitle = 'All Data';
  if (searchTerm) {
    currentTitle = `Search Results for "${searchTerm}"`;
  } else if (dataLevel === 'country') {
    const sortLabels = {
      'cases-desc': 'Sorted by Most Cases',
      'cases-asc': 'Sorted by Least Cases',
      'deaths-desc': 'Sorted by Most Deaths',
      'deaths-asc': 'Sorted by Least Deaths',
      'recovered-desc': 'Sorted by Most Recovered',
      'recovered-asc': 'Sorted by Least Recovered'
    };
    currentTitle = `Countries ${sortLabels[sortBy]}`;
  } else {
    currentTitle = 'Continents Overview';
  }

  return (
    <div className="app-container">
      <header className="header">
        <h1>🦠 COVID-19 Dashboard</h1>
      </header>

      {globalData && <GlobalSummary data={globalData} />}

      {isDefaultView && (
        <section className="top-insights">
          <div className="insight-column">
            <h3>🔴 Top 5 Most Affected</h3>
            <div className="compact-grid">
              {topAffected.map(c => <CompactCountryCard key={c.country} data={c} onClick={() => setActiveModalCountry(c)} />)}
            </div>
          </div>
          <div className="insight-column">
            <h3>🟢 Top 5 Safest</h3>
            <div className="compact-grid">
              {topSafest.map(c => <CompactCountryCard key={c.country} data={c} onClick={() => setActiveModalCountry(c)} />)}
            </div>
          </div>
        </section>
      )}

      {/* Controls Toolbar */}
      <section className="controls-toolbar">
        <div className="left-controls">
          <div className="tab-buttons">
            <button 
              className={dataLevel === 'country' ? 'active tab' : 'tab'} 
              onClick={() => { setDataLevel('country'); setSearchTerm(''); }}
            >
              Country
            </button>
            <button 
              className={dataLevel === 'continent' ? 'active tab' : 'tab'} 
              onClick={() => { setDataLevel('continent'); setSearchTerm(''); }}
            >
              Continent
            </button>
          </div>
          <div className="search-wrapper">
             <span className="search-icon">🔍</span>
             <input 
              type="text" 
              className="search-input" 
              placeholder="Search..." 
              value={searchTerm} 
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        
        <div className="right-controls">
          <div className="sort-wrapper">
            <label>Sort By:</label>
            <select 
              className="sort-select" 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="cases-desc">Most Cases</option>
              <option value="cases-asc">Least Cases</option>
              <option value="deaths-desc">Most Deaths</option>
              <option value="deaths-asc">Least Deaths</option>
              <option value="recovered-desc">Most Recovered</option>
              <option value="recovered-asc">Least Recovered</option>
            </select>
          </div>
          
          <div className="view-toggles">
            <button 
              className={viewMode === 'card' ? 'active' : ''} 
              onClick={() => setViewMode('card')}
            >
              Card View 🟦
            </button>
            <button 
              className={viewMode === 'table' ? 'active' : ''} 
              onClick={() => setViewMode('table')}
            >
              Table View 🟨
            </button>
          </div>
        </div>
      </section>

      {/* Main Results Grid */}
      <h3 className="section-title">
        {currentTitle}
      </h3>

      <div className="results-container">
        {dataLevel === 'country' && filteredCountries.length === 0 && (
          <p className="helper-text error">No matches found for "{searchTerm}"</p>
        )}

        {dataLevel === 'country' && filteredCountries.map(c => (
          <CountryStats 
            key={`all-${c.country}`} 
            data={c} 
            viewMode={viewMode} 
            onClick={() => setActiveModalCountry(c)} 
          />
        ))}

        {dataLevel === 'continent' && filteredContinents.map(c => (
          <ContinentStats key={`cont-${c.continent}`} data={c} viewMode={viewMode} />
        ))}
      </div>

      {activeModalCountry && (
        <div className="modal-overlay" onClick={() => setActiveModalCountry(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setActiveModalCountry(null)}>✖</button>
            <CountryStats 
              data={activeModalCountry} 
              viewMode={modalViewMode} 
              onToggleView={() => setModalViewMode(m => m === 'card' ? 'table' : 'card')}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

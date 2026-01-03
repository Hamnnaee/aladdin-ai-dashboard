"use client";

import { useState, useEffect, useRef } from "react";

type Country = {
  name: string;
  continent: string;
  gdp: number;
  inflation: number;
  population: number;
};

const countries: Country[] = [
  { name: "Afghanistan", continent: "Asia", gdp: 1.2, inflation: 5.6, population: 40410000 },
  { name: "Albania", continent: "Europe", gdp: 3.5, inflation: 2.8, population: 2867000 },
  { name: "Algeria", continent: "Africa", gdp: 2.1, inflation: 6.4, population: 45000000 },
  { name: "Brazil", continent: "South America", gdp: 2.3, inflation: 3.2, population: 212000000 },
  { name: "Canada", continent: "North America", gdp: 3.0, inflation: 2.0, population: 38000000 },
  // ... add all other countries
];

export default function CountriesPage() {
  const [searchText, setSearchText] = useState("");
  const [selectedContinent, setSelectedContinent] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [results, setResults] = useState<Country[]>([]);

  const contentRef = useRef<HTMLDivElement>(null);

  const filterResults = () => {
    let filtered = [...countries];

    // Apply search filter
    if (searchText) {
      filtered = filtered.filter(c =>
        c.name.toLowerCase().includes(searchText.toLowerCase())
      );
    }

    // Apply continent filter
    if (selectedContinent) {
      filtered = filtered.filter(c => c.continent === selectedContinent);
    }

    // Apply sort
    if (sortBy) {
      if (sortBy === "country") filtered.sort((a, b) => a.name.localeCompare(b.name));
      if (sortBy === "gdp") filtered.sort((a, b) => a.gdp - b.gdp);
      if (sortBy === "inflation") filtered.sort((a, b) => a.inflation - b.inflation);
      if (sortBy === "population") filtered.sort((a, b) => a.population - b.population);
    }

    setResults(filtered);
  };

  useEffect(() => {
    filterResults();
  }, [searchText, selectedContinent, sortBy]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (contentRef.current && !contentRef.current.contains(event.target as Node)) {
        setResults([]);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <div className="content-area" ref={contentRef} style={{ position: "relative" }}>
      <div className="filters-container">
        <input
          type="text"
          className="filter"
          placeholder="Search by country"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />

        <select
          className="filter"
          value={selectedContinent}
          onChange={(e) => setSelectedContinent(e.target.value)}
        >
          <option value="">Select Continent</option>
          <option value="Africa">Africa</option>
          <option value="Asia">Asia</option>
          <option value="Europe">Europe</option>
          <option value="North America">North America</option>
          <option value="South America">South America</option>
          <option value="Oceania">Oceania</option>
          <option value="Antarctica">Antarctica</option>
        </select>

        <select
          className="filter"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="">Sort by</option>
          <option value="country">Country Name</option>
          <option value="gdp">GDP Growth</option>
          <option value="inflation">Inflation</option>
          <option value="population">Population</option>
        </select>
      </div>

      {/* Dropdown showing filtered countries */}
      {searchText || selectedContinent || sortBy ? (
        <div className="dropdown-results">
          {results.length > 0 ? results.map(c => (
            <div key={c.name} className="dropdown-item">
              <a href="#">{c.name}</a>
            </div>
          )) : (
            <div className="dropdown-item no-results">No results found.</div>
          )}
        </div>
      ) : null}

      <style jsx>{`
        .filters-container {
          display: flex;
          gap: 12px;
          flex-wrap: nowrap;
        }

        .filter {
          background-color: #2a2a2a;
          color: #ffffff;
          border: 1px solid #3a3a3a;
          border-radius: 20px;
          padding: 12px 16px;
          font-size: 0.95rem;
          outline: none;
          flex: 1 1 0;
          min-width: 180px;
          box-sizing: border-box;
        }

        .filter::placeholder {
          color: #aaaaaa;
        }

        .filter:focus {
          border-color: #ffffff;
          box-shadow: 0 0 4px rgba(255, 255, 255, 0.2);
        }

        .filter option {
          background-color: #1d1d1d;
          color: #ffffff;
        }

        .dropdown-results {
          position: absolute;
          top: calc(100% + 8px);
          left: 0;
          width: 100%;
          max-height: 250px;
          overflow-y: auto;
          background: #2a2a2a;
          border: 1px solid #3a3a3a;
          border-radius: 12px;
          z-index: 10;
        }

        .dropdown-results::-webkit-scrollbar {
          display: none;
        }

        .dropdown-item {
          padding: 8px 12px;
        }

        .dropdown-item a {
          color: #fff;
          text-decoration: none;
        }

        .dropdown-item.no-results {
          color: #bbb;
        }

        .dropdown-item:hover {
          background: #3a3a3a;
        }

        @media (max-width: 768px) {
          .filters-container {
            flex-wrap: wrap;
          }

          .filter {
            flex: 1 1 100%;
            min-width: unset;
          }
        }
      `}</style>
    </div>
  );
}



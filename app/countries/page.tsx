"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { countries } from "../../data/countries";
import { countriesByLetter as continentsByLetter } from "../../data/countriesByLetter";

export default function CountriesPage() {
  const lettersWrapperRef = useRef<HTMLDivElement>(null);
  const filtersWrapperRef = useRef<HTMLDivElement>(null);

  const [activeLetter, setActiveLetter] = useState<string>("All");
  const [visibleCountries, setVisibleCountries] = useState<Record<string, { name: string; link: string }[]>>({});

  /* ------------------ Dropdown ------------------ */
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const toggleDropdown = (name: string) => {
    setOpenDropdown(prev => (prev === name ? null : name));
  };

  const [showFilterDropdown, setShowFilterDropdown] = useState(false);
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (filtersWrapperRef.current && !filtersWrapperRef.current.contains(event.target as Node)) {
        setShowFilterDropdown(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  /* ------------------ Browse Letters Logic ------------------ */
  const mergeAllContinents = () => {
    const merged: Record<string, { name: string; link: string }[]> = {};
    Object.values(continentsByLetter).forEach(continent => {
      Object.entries(continent).forEach(([letter, list]) => {
        if (!merged[letter]) merged[letter] = [];
        merged[letter] = [...merged[letter], ...list];
      });
    });

    const sortedMerged: Record<string, { name: string; link: string }[]> = {};
    Object.keys(merged)
      .sort()
      .forEach(letter => {
        sortedMerged[letter] = merged[letter].sort((a, b) => a.name.localeCompare(b.name));
      });

    return sortedMerged;
  };

  const showAll = () => {
    setActiveLetter("All");
    setSelectedContinent("");
    setSearchText("");
    setSortBy("");
    setVisibleCountries(mergeAllContinents());
    setShowFilterDropdown(false);
  };

  const showLetter = (letter: string) => {
    setActiveLetter(letter);
    const allMerged = mergeAllContinents();
    setVisibleCountries({ [letter]: allMerged[letter] || [] });
  };

  const scroll = (dir: "left" | "right") => {
    lettersWrapperRef.current?.scrollBy({
      left: dir === "left" ? -140 : 140,
      behavior: "smooth",
    });
  };

  /* ------------------ Filters Logic ------------------ */
  const [searchText, setSearchText] = useState("");
  const [selectedContinent, setSelectedContinent] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [filteredResults, setFilteredResults] = useState(countries);

  useEffect(() => {
    let filtered = [...countries];
    if (searchText) filtered = filtered.filter(c => c.name.toLowerCase().includes(searchText.toLowerCase()));
    if (selectedContinent) filtered = filtered.filter(c => c.continent === selectedContinent);
    if (sortBy) {
      if (sortBy === "country") filtered.sort((a, b) => a.name.localeCompare(b.name));
      if (sortBy === "gdp") filtered.sort((a, b) => a.gdp - b.gdp);
      if (sortBy === "inflation") filtered.sort((a, b) => a.inflation - b.inflation);
      if (sortBy === "population") filtered.sort((a, b) => a.population - b.population);
    }
    setFilteredResults(filtered);
    setShowFilterDropdown(searchText !== "" || selectedContinent !== "" || sortBy !== "");
  }, [searchText, selectedContinent, sortBy]);

  const handleFilteredClick = () => {
    setShowFilterDropdown(false);
    setSearchText("");
    setSelectedContinent("");
    setSortBy("");
  };

  // Initialize All tab
  useEffect(() => {
    showAll();
  }, []);

  /* ------------------ Helper: Continent URL ------------------ */
  const getContinentUrl = (continent: string) => {
    return `/continents/${continent.toLowerCase().replace(/\s+/g, "-")}`;
  };

  return (
    <div className="content-area">
      {/* ------------------ FILTERS ------------------ */}
      <div className="filters-wrapper" ref={filtersWrapperRef} style={{ position: "relative" }}>
        <div className="filters-container">
          <input
            className="filter filter-search"
            placeholder="Search by country"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
          <select
            className="filter filter-continent"
            value={selectedContinent}
            onChange={(e) => setSelectedContinent(e.target.value)}
          >
            <option value="">Select Continent</option>
            <option>Africa</option>
            <option>Asia</option>
            <option>Europe</option>
            <option>North America</option>
            <option>South America</option>
            <option>Oceania</option>
            <option>Antarctica</option>
          </select>
          <select
            className="filter filter-sort"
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

        {/* ------------------ FILTERED DROPDOWN RESULTS ------------------ */}
        {showFilterDropdown && (
          <div className="dropdown-results">
            {filteredResults.length > 0 ? (
              <>
                {filteredResults.map(c => (
                  <div key={c.name} className="dropdown-item" onClick={handleFilteredClick}>
                    <Link href={c.link}>{c.name}</Link>
                  </div>
                ))}

                {/* Dynamic View All only if results exist */}
                {selectedContinent && filteredResults.length > 0 && (
                  <div className="dropdown-item view-all">
                    <Link
                      href={getContinentUrl(selectedContinent)}
                      onClick={() => setShowFilterDropdown(false)}
                    >
                      View All {selectedContinent}
                    </Link>
                  </div>
                )}
              </>
            ) : (
              <div className="dropdown-item no-results">No results found.</div>
            )}
          </div>
        )}
      </div>

      {/* ------------------ WHERE WE WORK ------------------ */}
      <div className="where-we-work-section">
        <div className="www-heading">
          <h1>Where We Work</h1>
          <p>Working with private and public partners in more than 170 countries to tackle some of the most pressing development challenges.</p>
        </div>
        <div className="www-image">
          <img src="https://delivery-p136806-e1377785.adobeaemcloud.com/adobe/assets/urn:aaid:aem:c33ddff9-d36f-41cc-998b-3b8728e0b398/as/where-we-work-d.png" />
        </div>
        <div className="browse-locations-section">
          <h2>Browse Our Locations</h2>
          <div className="dropdown-container">
            <div className={`dropdown ${openDropdown === "region" ? "active" : ""}`}>
              <button className="dropdown-btn" onClick={() => toggleDropdown("region")}>By Region</button>
              <ul className="dropdown-list">
                <li><Link href="/regions/africa">Africa</Link></li>
                <li><Link href="/regions/east-asia-pacific">East Asia and Pacific</Link></li>
                <li><Link href="/regions/europe-central-asia">Europe and Central Asia</Link></li>
                <li><Link href="/regions/latin-america-caribbean">Latin America and Caribbean</Link></li>
                <li><Link href="/regions/middle-east-north-africa">Middle East & North Africa</Link></li>
                <li><Link href="/regions/south-asia">South Asia</Link></li>
              </ul>
            </div>
            <div className={`dropdown ${openDropdown === "group" ? "active" : ""}`}>
              <button className="dropdown-btn" onClick={() => toggleDropdown("group")}>By Country Group</button>
              <ul className="dropdown-list">
                <li><Link href="/groups/european-union">European Union</Link></li>
                <li><Link href="/groups/gcc">Gulf Cooperation Council (GCC)</Link></li>
                <li><Link href="/groups/middle-income">Middle Income Countries</Link></li>
                <li><Link href="/groups/caribbean">The Caribbean</Link></li>
                <li><Link href="/groups/pacific-islands">Pacific Island Countries</Link></li>
                <li><Link href="/groups/small-states">Small States</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* ------------------ BROWSE BY COUNTRY ------------------ */}
      <div className="browse-wrapper">
        <h2>Browse by Country</h2>
        <div className="browse-tabs">
          <button className="arrow" onClick={() => scroll("left")}>&lsaquo;</button>
          <div className="letters-wrapper" ref={lettersWrapperRef}>
            <div className={`letter ${activeLetter === "All" ? "active" : ""}`} onClick={showAll}>All</div>
            {Object.keys(mergeAllContinents()).map(l => (
              <div key={l} className={`letter ${activeLetter === l ? "active" : ""}`} onClick={() => showLetter(l)}>
                {l}
              </div>
            ))}
          </div>
          <button className="arrow" onClick={() => scroll("right")}>&rsaquo;</button>
        </div>

        <div>
          {Object.entries(visibleCountries).map(([letter, list]) => (
            <div key={letter} className="letter-section">
              <h3>{letter}</h3>
              <div className="countries-grid">
                {list.map((c, i) => (
                  <Link key={i} className="country" href={c.link}>{c.name}</Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}



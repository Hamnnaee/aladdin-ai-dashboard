export interface Country {
  name: string;
  continent: string;
  gdp: number;        // GDP growth %
  inflation: number;  // Inflation %
  population: number;
  link: string;       // URL link
}

// Helper to generate URL-friendly links
const generateLink = (name: string) =>
  "/countries/" + name.toLowerCase().replace(/\s+/g, "-");

export const countries: Country[] = [
  // ================= ASIA =================
  { name: "Afghanistan", continent: "Asia", gdp: 1.2, inflation: 6.0, population: 40410000, link: generateLink("Afghanistan") },
  { name: "Armenia", continent: "Asia", gdp: 5.8, inflation: 4.2, population: 2791000, link: generateLink("Armenia") },
  { name: "Azerbaijan", continent: "Asia", gdp: 4.1, inflation: 8.5, population: 10140000, link: generateLink("Azerbaijan") },
  { name: "Bangladesh", continent: "Asia", gdp: 6.5, inflation: 9.0, population: 169800000, link: generateLink("Bangladesh") },
  { name: "Bhutan", continent: "Asia", gdp: 4.7, inflation: 5.1, population: 782000, link: generateLink("Bhutan") },
  { name: "Brunei", continent: "Asia", gdp: 2.6, inflation: 1.8, population: 452000, link: generateLink("Brunei") },
  { name: "Cambodia", continent: "Asia", gdp: 5.3, inflation: 3.5, population: 17000000, link: generateLink("Cambodia") },
  { name: "China", continent: "Asia", gdp: 5.2, inflation: 2.1, population: 1412000000, link: generateLink("China") },
  { name: "Georgia", continent: "Asia", gdp: 7.1, inflation: 6.8, population: 3710000, link: generateLink("Georgia") },
  { name: "India", continent: "Asia", gdp: 6.9, inflation: 5.6, population: 1429000000, link: generateLink("India") },
  { name: "Indonesia", continent: "Asia", gdp: 5.1, inflation: 4.0, population: 277500000, link: generateLink("Indonesia") },
  { name: "Iran", continent: "Asia", gdp: 3.0, inflation: 42.0, population: 89100000, link: generateLink("Iran") },
  { name: "Iraq", continent: "Asia", gdp: 2.5, inflation: 5.0, population: 45500000, link: generateLink("Iraq") },
  { name: "Israel", continent: "Asia", gdp: 3.2, inflation: 3.8, population: 9750000, link: generateLink("Israel") },
  { name: "Japan", continent: "Asia", gdp: 1.1, inflation: 2.9, population: 123900000, link: generateLink("Japan") },
  { name: "Jordan", continent: "Asia", gdp: 2.7, inflation: 4.2, population: 11300000, link: generateLink("Jordan") },
  { name: "Kazakhstan", continent: "Asia", gdp: 4.8, inflation: 9.6, population: 19700000, link: generateLink("Kazakhstan") },
  { name: "Kuwait", continent: "Asia", gdp: 2.9, inflation: 3.2, population: 4310000, link: generateLink("Kuwait") },
  { name: "Lebanon", continent: "Asia", gdp: -2.0, inflation: 120.0, population: 5480000, link: generateLink("Lebanon") },
  { name: "Malaysia", continent: "Asia", gdp: 4.3, inflation: 2.8, population: 34100000, link: generateLink("Malaysia") },
  { name: "Maldives", continent: "Asia", gdp: 6.6, inflation: 2.5, population: 525000, link: generateLink("Maldives") },
  { name: "Nepal", continent: "Asia", gdp: 5.0, inflation: 6.3, population: 30500000, link: generateLink("Nepal") },
  { name: "North Korea", continent: "Asia", gdp: 0.5, inflation: 10.0, population: 25900000, link: generateLink("North Korea") },
  { name: "Oman", continent: "Asia", gdp: 4.0, inflation: 1.5, population: 4630000, link: generateLink("Oman") },
  { name: "Pakistan", continent: "Asia", gdp: 2.4, inflation: 23.0, population: 241500000, link: generateLink("Pakistan") },
  { name: "Philippines", continent: "Asia", gdp: 5.9, inflation: 4.9, population: 117300000, link: generateLink("Philippines") },
  { name: "Qatar", continent: "Asia", gdp: 3.8, inflation: 2.6, population: 2720000, link: generateLink("Qatar") },
  { name: "Saudi Arabia", continent: "Asia", gdp: 3.5, inflation: 2.3, population: 36900000, link: generateLink("Saudi Arabia") },
  { name: "Singapore", continent: "Asia", gdp: 2.2, inflation: 3.0, population: 5920000, link: generateLink("Singapore") },
  { name: "South Korea", continent: "Asia", gdp: 2.1, inflation: 3.4, population: 51700000, link: generateLink("South Korea") },
  { name: "Sri Lanka", continent: "Asia", gdp: 1.8, inflation: 12.0, population: 21900000, link: generateLink("Sri Lanka") },
  { name: "Syria", continent: "Asia", gdp: -1.0, inflation: 50.0, population: 22100000, link: generateLink("Syria") },
  { name: "Thailand", continent: "Asia", gdp: 3.7, inflation: 2.1, population: 71600000, link: generateLink("Thailand") },
  { name: "Turkey", continent: "Asia", gdp: 4.5, inflation: 65.0, population: 85300000, link: generateLink("Turkey") },
  { name: "United Arab Emirates", continent: "Asia", gdp: 4.9, inflation: 3.1, population: 9440000, link: generateLink("United Arab Emirates") },
  { name: "Vietnam", continent: "Asia", gdp: 6.2, inflation: 3.4, population: 100300000, link: generateLink("Vietnam") },
  { name: "Yemen", continent: "Asia", gdp: -2.5, inflation: 35.0, population: 33600000, link: generateLink("Yemen") },

  // ================= EUROPE =================
  { name: "Albania", continent: "Europe", gdp: 3.5, inflation: 2.8, population: 2867000, link: generateLink("Albania") },
  { name: "Austria", continent: "Europe", gdp: 1.9, inflation: 4.5, population: 9120000, link: generateLink("Austria") },
  { name: "Belgium", continent: "Europe", gdp: 1.6, inflation: 3.9, population: 11700000, link: generateLink("Belgium") },
  { name: "Bulgaria", continent: "Europe", gdp: 3.1, inflation: 8.6, population: 6440000, link: generateLink("Bulgaria") },
  { name: "Croatia", continent: "Europe", gdp: 2.7, inflation: 5.3, population: 3850000, link: generateLink("Croatia") },
  { name: "Czech Republic", continent: "Europe", gdp: 2.4, inflation: 6.7, population: 10800000, link: generateLink("Czech Republic") },
  { name: "Denmark", continent: "Europe", gdp: 1.8, inflation: 3.2, population: 5960000, link: generateLink("Denmark") },
  { name: "Finland", continent: "Europe", gdp: 1.2, inflation: 3.9, population: 5560000, link: generateLink("Finland") },
  { name: "France", continent: "Europe", gdp: 1.5, inflation: 4.0, population: 68100000, link: generateLink("France") },
  { name: "Germany", continent: "Europe", gdp: 0.8, inflation: 3.7, population: 83200000, link: generateLink("Germany") },
  { name: "Greece", continent: "Europe", gdp: 2.1, inflation: 4.6, population: 10300000, link: generateLink("Greece") },
  { name: "Hungary", continent: "Europe", gdp: 2.0, inflation: 9.2, population: 9600000, link: generateLink("Hungary") },
  { name: "Ireland", continent: "Europe", gdp: 4.3, inflation: 3.1, population: 5260000, link: generateLink("Ireland") },
  { name: "Italy", continent: "Europe", gdp: 1.0, inflation: 4.1, population: 58900000, link: generateLink("Italy") },
  { name: "Netherlands", continent: "Europe", gdp: 1.7, inflation: 3.4, population: 17800000, link: generateLink("Netherlands") },
  { name: "Norway", continent: "Europe", gdp: 1.9, inflation: 3.2, population: 5500000, link: generateLink("Norway") },
  { name: "Poland", continent: "Europe", gdp: 3.0, inflation: 6.5, population: 37600000, link: generateLink("Poland") },
  { name: "Portugal", continent: "Europe", gdp: 2.2, inflation: 3.6, population: 10300000, link: generateLink("Portugal") },
  { name: "Romania", continent: "Europe", gdp: 3.4, inflation: 8.1, population: 19000000, link: generateLink("Romania") },
  { name: "Russia", continent: "Europe", gdp: 1.3, inflation: 7.4, population: 146000000, link: generateLink("Russia") },
  { name: "Spain", continent: "Europe", gdp: 2.0, inflation: 3.5, population: 48500000, link: generateLink("Spain") },
  { name: "Sweden", continent: "Europe", gdp: 1.4, inflation: 3.8, population: 10600000, link: generateLink("Sweden") },
  { name: "Switzerland", continent: "Europe", gdp: 1.6, inflation: 2.1, population: 8800000, link: generateLink("Switzerland") },
  { name: "United Kingdom", continent: "Europe", gdp: 1.1, inflation: 4.2, population: 67700000, link: generateLink("United Kingdom") },
  { name: "Ukraine", continent: "Europe", gdp: -3.0, inflation: 15.0, population: 36700000, link: generateLink("Ukraine") },

  // ================= AFRICA =================
  { name: "Algeria", continent: "Africa", gdp: 3.2, inflation: 9.3, population: 45600000, link: generateLink("Algeria") },
  { name: "Egypt", continent: "Africa", gdp: 3.9, inflation: 32.0, population: 112700000, link: generateLink("Egypt") },
  { name: "Ethiopia", continent: "Africa", gdp: 5.6, inflation: 29.0, population: 126000000, link: generateLink("Ethiopia") },
  { name: "Ghana", continent: "Africa", gdp: 3.4, inflation: 23.0, population: 34100000, link: generateLink("Ghana") },
  { name: "Kenya", continent: "Africa", gdp: 4.8, inflation: 7.9, population: 55700000, link: generateLink("Kenya") },
  { name: "Morocco", continent: "Africa", gdp: 3.0, inflation: 6.1, population: 37800000, link: generateLink("Morocco") },
  { name: "Nigeria", continent: "Africa", gdp: 3.2, inflation: 25.0, population: 227000000, link: generateLink("Nigeria") },
  { name: "South Africa", continent: "Africa", gdp: 1.5, inflation: 5.9, population: 61000000, link: generateLink("South Africa") },
  { name: "Sudan", continent: "Africa", gdp: -1.8, inflation: 45.0, population: 48000000, link: generateLink("Sudan") },
  { name: "Tunisia", continent: "Africa", gdp: 2.3, inflation: 9.4, population: 12400000, link: generateLink("Tunisia") },

  // ================= AMERICAS =================
  { name: "Argentina", continent: "South America", gdp: 1.2, inflation: 140.0, population: 45700000, link: generateLink("Argentina") },
  { name: "Brazil", continent: "South America", gdp: 2.9, inflation: 4.5, population: 216000000, link: generateLink("Brazil") },
  { name: "Canada", continent: "North America", gdp: 1.8, inflation: 3.4, population: 40200000, link: generateLink("Canada") },
  { name: "Chile", continent: "South America", gdp: 2.5, inflation: 5.2, population: 19700000, link: generateLink("Chile") },
  { name: "Colombia", continent: "South America", gdp: 3.3, inflation: 9.8, population: 52200000, link: generateLink("Colombia") },
  { name: "Mexico", continent: "North America", gdp: 3.1, inflation: 4.6, population: 129000000, link: generateLink("Mexico") },
  { name: "Peru", continent: "South America", gdp: 2.8, inflation: 6.0, population: 34600000, link: generateLink("Peru") },
  { name: "United States", continent: "North America", gdp: 2.4, inflation: 3.2, population: 339000000, link: generateLink("United States") },
  { name: "Venezuela", continent: "South America", gdp: -1.0, inflation: 200.0, population: 28800000, link: generateLink("Venezuela") },

  // ================= OCEANIA =================
  { name: "Australia", continent: "Oceania", gdp: 2.2, inflation: 3.8, population: 26600000, link: generateLink("Australia") },
  { name: "New Zealand", continent: "Oceania", gdp: 1.9, inflation: 4.1, population: 5260000, link: generateLink("New Zealand") },
  { name: "Papua New Guinea", continent: "Oceania", gdp: 3.0, inflation: 6.5, population: 10300000, link: generateLink("Papua New Guinea") }
];

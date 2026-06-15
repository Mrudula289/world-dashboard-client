import { useEffect, useState } from "react";
import axios from "axios";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Legend,
  CartesianGrid,
} from "recharts";

import "./Dashboard.css";

function Dashboard() {
  const [stats, setStats] = useState({});
  const [countries, setCountries] = useState([]);
  const [continents, setContinents] = useState([]);
  const [largestCountries, setLargestCountries] = useState([]);
  const [regions, setRegions] = useState([]);
  const [languages, setLanguages] = useState([]);

  const [search, setSearch] = useState("");
  const [countryResult, setCountryResult] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/dashboard/stats")
      .then((res) => setStats(res.data));

    axios.get("http://localhost:5000/dashboard/top-countries")
      .then((res) => setCountries(res.data));

    axios.get("http://localhost:5000/dashboard/continent-population")
      .then((res) => setContinents(res.data));

    axios.get("http://localhost:5000/dashboard/largest-countries")
      .then((res) => setLargestCountries(res.data));

    axios.get("http://localhost:5000/dashboard/countries-by-region")
      .then((res) => setRegions(res.data));

    axios.get("http://localhost:5000/dashboard/languages-by-speakers")
      .then((res) => setLanguages(res.data));
  }, []);

  const searchCountry = () => {
    axios
      .get(
        `http://localhost:5000/dashboard/search-country?name=${search}`
      )
      .then((res) => setCountryResult(res.data))
      .catch((err) => console.log(err));
  };

  return (
    <div className="container">
      <h1>🌍 World Dashboard</h1>

      {/* KPI Cards */}
      <div className="cards">
        <div className="card">
          <h2>{stats.countries || 0}</h2>
          <p>Countries</p>
        </div>

        <div className="card">
          <h2>{stats.cities || 0}</h2>
          <p>Cities</p>
        </div>

        <div className="card">
          <h2>{stats.languages || 0}</h2>
          <p>Languages</p>
        </div>

        <div className="card">
          <h2>
            {stats.population
              ? Number(stats.population).toLocaleString()
              : 0}
          </h2>
          <p>Population</p>
        </div>
      </div>

      {/* Charts */}
      <div className="charts">

        <div className="chart-box">
          <h2>Top 10 Countries By Population</h2>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart layout="vertical" data={countries}>
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis
                type="number"
                tickFormatter={(value) =>
                  `${(value / 1000000).toFixed(0)}M`
                }
              />

              <YAxis
                type="category"
                dataKey="Name"
                width={130}
              />

              <Tooltip
                formatter={(value) =>
                  Number(value).toLocaleString()
                }
              />

              <Bar dataKey="Population" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-box">
          <h2>Population By Continent</h2>

          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={continents}
                dataKey="Population"
                nameKey="Continent"
                outerRadius={100}
                label
              />

              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* Largest Countries */}
      <div className="table-grid">

        <div className="chart-box">
          <h2>Largest Countries</h2>

          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Country</th>
                  <th>Area</th>
                </tr>
              </thead>

              <tbody>
                {largestCountries.map((country) => (
                  <tr key={country.Name}>
                    <td>{country.Name}</td>
                    <td>
                      {Number(
                        country.SurfaceArea
                      ).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="chart-box">
          <h2>Countries By Region</h2>

          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Region</th>
                  <th>Countries</th>
                </tr>
              </thead>

              <tbody>
                {regions.map((region) => (
                  <tr key={region.Region}>
                    <td>{region.Region}</td>
                    <td>{region.Countries}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* Languages + Search */}
      <div className="table-grid">

        <div className="chart-box">
          <h2>Languages By Speakers</h2>

          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Language</th>
                  <th>Speakers</th>
                </tr>
              </thead>

              <tbody>
                {languages.map((lang) => (
                  <tr key={lang.Language}>
                    <td>{lang.Language}</td>
                    <td>
                      {Number(lang.Speakers).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="chart-box">
          <h2>Search Country</h2>

          <input
            type="text"
            className="search-input"
            placeholder="Enter Country Name"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

          <button
            className="search-btn"
            onClick={searchCountry}
          >
            Search
          </button>

          {countryResult.length > 0 && (
            <div className="country-card">
              <h3>{countryResult[0].Name}</h3>

              <p>
                <strong>Continent:</strong>{" "}
                {countryResult[0].Continent}
              </p>

              <p>
                <strong>Region:</strong>{" "}
                {countryResult[0].Region}
              </p>

              <p>
                <strong>Population:</strong>{" "}
                {Number(
                  countryResult[0].Population
                ).toLocaleString()}
              </p>

              <p>
                <strong>Life Expectancy:</strong>{" "}
                {countryResult[0].LifeExpectancy}
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default Dashboard;
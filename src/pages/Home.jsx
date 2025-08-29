import { useEffect, useMemo, useState } from "react";
import { fetchSchemes } from "../service/Api";
import SchemeCard from "../components/SchemeCard";
import Filters from "../components/Filters";

export default function Home() {
  // navbar state
  const [activePage, setActivePage] = useState("home");

  // schemes state
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);

  // UI state
  const [search, setSearch] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [selectedSector, setSelectedSector] = useState("");

  // pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const schemesPerPage = 6;

  useEffect(() => {
    const load = async () => {
      const data = await fetchSchemes();
      setSchemes(data);
      setLoading(false);
    };
    load();
  }, []);

  // generate dropdown options from data
  const { states, sectors } = useMemo(() => {
    const stateSet = new Set();
    const sectorSet = new Set();
    schemes.forEach((s) => {
      if (s.state_name) stateSet.add(s.state_name);
      if (s.sector_name) sectorSet.add(s.sector_name);
    });
    return {
      states: Array.from(stateSet).sort(),
      sectors: Array.from(sectorSet).sort(),
    };
  }, [schemes]);

  // filtering
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return schemes.filter((s) => {
      const matchesText =
        !q ||
        s.scheme_name?.toLowerCase().includes(q) ||
        s.scheme_desc?.toLowerCase().includes(q);

      const matchesState =
        !selectedState ||
        s.state_name?.toLowerCase() === selectedState.toLowerCase();

      const matchesSector =
        !selectedSector ||
        s.sector_name?.toLowerCase() === selectedSector.toLowerCase();

      return matchesText && matchesState && matchesSector;
    });
  }, [schemes, search, selectedState, selectedSector]);

  // reset filters
  const handleReset = () => {
    setSearch("");
    setSelectedState("");
    setSelectedSector("");
  };

  // pagination logic
  const totalPages = Math.ceil(filtered.length / schemesPerPage);
  const indexOfLast = currentPage * schemesPerPage;
  const indexOfFirst = indexOfLast - schemesPerPage;
  const currentSchemes = filtered.slice(indexOfFirst, indexOfLast);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, selectedState, selectedSector]);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="flex flex-col sm:flex-row justify-between items-center px-6 sm:px-10 md:px-20 py-4 shadow bg-white gap-4 sm:gap-0">
        <div className="flex items-center gap-2">
          <img src="/logo.png" alt="logo" className="w-15 h-12 sm:w-18 sm:h-17" />
          <h1 className="text-3xl sm:text-4xl font-bold text-blue-600">Govt Scene</h1>
        </div>
        <ul className="flex gap-6 sm:gap-10 font-semibold text-base sm:text-lg">
          <li
            onClick={() => setActivePage("home")}
            className={`text-xl sm:text-2xl cursor-pointer hover:text-blue-500 ${
              activePage === "home" ? "text-blue-500" : "text-gray-700"
            }`}
          >
            Home
          </li>
          <li
            onClick={() => setActivePage("schemes")}
            className={`text-xl sm:text-2xl cursor-pointer hover:text-blue-500 ${
              activePage === "schemes" ? "text-blue-500" : "text-gray-700"
            }`}
          >
            Schemes
          </li>
        </ul>
      </nav>

      {/* HOME PAGE */}
      {activePage === "home" && (
        <div>
          {/* Hero */}
          <section className="flex flex-col md:flex-row justify-between items-center px-6 sm:px-10 md:px-20 py-12 sm:py-16 md:py-20 bg-gradient-to-r from-blue-500 to-cyan-400 text-white">
            <div className="max-w-xl text-center md:text-left">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                Explore Government Schemes Easily
              </h2>
              <p className="text-base sm:text-lg mb-6">
                Find government schemes by state, sector, and category in just a
                few clicks. Simplified for every citizen.
              </p>
              <button
                onClick={() => setActivePage("schemes")}
                className="bg-white text-blue-600 font-semibold px-5 py-2 sm:px-6 sm:py-3 rounded-lg shadow hover:bg-gray-300 transition"
              >
                Explore Schemes
              </button>
            </div>
            <img
              src="/gov.png"
              alt="Government schemes"
              className="h-52 w-auto sm:h-64 md:h-80 mt-8 md:mt-0"
            />
          </section>

          {/* Popular Schemes */}
          <section className="py-12 sm:py-16 px-6 sm:px-10 md:px-20">
            <h3 className="text-3xl sm:text-4xl font-bold text-center mb-8 sm:mb-10">
              Popular Schemes
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
              <div className="bg-white p-5 sm:p-6 shadow-lg hover:shadow-xl transition border">
                <h4 className="text-center mb-3 sm:mb-5 text-lg sm:text-xl font-semibold text-blue-600">
                  PM Kisan Samman Nidhi
                </h4>
                <p className="mt-2 text-gray-600 text-sm sm:text-base">
                  Income support of ₹6,000 per year to small and marginal
                  farmers.
                </p>
              </div>
              <div className="bg-white p-5 sm:p-6 shadow-lg hover:shadow-xl transition border">
                <h4 className="text-center mb-3 sm:mb-5 text-lg sm:text-xl font-semibold text-blue-600">
                  Ayushman Bharat - PM-JAY
                </h4>
                <p className="mt-2 text-gray-600 text-sm sm:text-base">
                  Health insurance coverage up to ₹5 lakh per family per year.
                </p>
              </div>
              <div className="bg-white p-5 sm:p-6 shadow-lg hover:shadow-xl transition border">
                <h4 className="text-center mb-3 sm:mb-5 text-lg sm:text-xl font-semibold text-blue-600">
                  Beti Bachao Beti Padhao
                </h4>
                <p className="mt-2 text-gray-600 text-sm sm:text-base">
                  Campaign to improve child sex ratio and promote education for
                  girl children.
                </p>
              </div>
            </div>
          </section>

          {/* About */}
          <section className="py-12 sm:py-16 px-6 sm:px-10 md:px-20 bg-gray-50 text-center">
            <h3 className="text-3xl sm:text-4xl font-bold mb-4">About Govt Scene</h3>
            <p className="max-w-2xl mx-auto text-gray-600 text-base sm:text-lg md:text-xl">
              Govt Scene helps citizens easily find and understand government
              schemes in one place. No more searching multiple sites—everything
              is simplified and organized here for you.
            </p>
          </section>

          {/* Footer */}
          <footer className="bg-blue-600 text-white py-6 text-center px-4">
            <p className="text-sm sm:text-base">
              © {new Date().getFullYear()} Govt Scene. All rights reserved.
            </p>
            <div className="flex justify-center gap-4 sm:gap-6 mt-2 text-xs sm:text-sm">
              <a
                href="https://www.linkedin.com/in/kanika-bhandari-001k/"
                className="hover:underline"
                target="_blank"
              >
                Created by @KanikaBhandari
              </a>
            </div>
          </footer>
        </div>
      )}

      {/* SCHEMES PAGE */}
      {activePage === "schemes" && (
        <div className="px-4 sm:px-6 md:px-20">
          {/* Filters */}
          <Filters
            search={search}
            setSearch={setSearch}
            selectedState={selectedState}
            setSelectedState={setSelectedState}
            selectedSector={selectedSector}
            setSelectedSector={setSelectedSector}
            states={states}
            sectors={sectors}
            onReset={handleReset}
          />

          {loading ? (
            <p className="text-center text-lg">Loading schemes…</p>
          ) : filtered.length ? (
            <>
              {/* Schemes grid */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
                {currentSchemes.map((scheme) => (
                  <SchemeCard key={scheme.id} scheme={scheme} />
                ))}
              </div>

              {/* Pagination */}
              <div className="flex flex-wrap justify-center items-center mt-6 mb-10 space-x-2">
                <button
                  onClick={() =>
                    setCurrentPage((prev) => Math.max(prev - 1, 1))
                  }
                  disabled={currentPage === 1}
                  className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
                >
                  Prev
                </button>

                {Array.from({ length: totalPages }, (_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(i + 1)}
                    className={`px-3 py-1 rounded text-sm sm:text-base ${
                      currentPage === i + 1
                        ? "bg-blue-500 text-white"
                        : "bg-gray-200 hover:bg-gray-300"
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}

                <button
                  onClick={() =>
                    setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                  }
                  disabled={currentPage === totalPages}
                  className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </>
          ) : (
            <div className="text-center text-gray-600">
              <p className="mb-2">No schemes match your filters.</p>
              <button
                className="px-3 py-2 border rounded hover:bg-gray-50"
                onClick={handleReset}
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

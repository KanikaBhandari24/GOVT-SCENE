export default function Filters({
  search,
  setSearch,
  selectedState,
  setSelectedState,
  selectedSector,
  setSelectedSector,
  states,
  sectors,
  onReset,
}) {
  return (
    <div className="mt-10 w-full">
      <h2 className="text-center bg-gradient-to-t from-sky-400 to-indigo-400 mb-8 font-semibold tracking-wide text-lg sm:text-xl border-t border-b py-2 px-4">
        GOVERNMENT SCHEMES & PROGRAMS
      </h2>

      {/* Filters grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mb-6 px-4 sm:px-10 md:px-20">
        {/* Search */}
        <input
          type="text"
          placeholder="Search by scheme name or description…"
          className="p-2 border rounded w-full"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* State Dropdown */}
        <select
          className="p-2 border rounded w-full"
          value={selectedState}
          onChange={(e) => setSelectedState(e.target.value)}
        >
          <option value="">All States</option>
          {states.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        {/* Sector Dropdown + Reset */}
        <div className="flex flex-col sm:flex-row gap-2 w-full">
          <select
            className="p-2 border rounded flex-1"
            value={selectedSector}
            onChange={(e) => setSelectedSector(e.target.value)}
          >
            <option value="">All Sectors</option>
            {sectors.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <button
            className="px-3 py-2 border rounded hover:bg-gray-50 whitespace-nowrap"
            onClick={onReset}
            type="button"
            title="Clear all filters"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

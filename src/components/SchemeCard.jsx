export default function SchemeCard({ scheme }) {
  return (
    <div className="mb-5 bg-gray-200 rounded-xl shadow-lg hover:shadow-xl transition duration-200">
      <div className="p-5">
      <h2 className="montserrat text-xl border-1 rounded-2xl py-1.5 border-black text-black bg-linear-to-t from-sky-400 to-indigo-400 mb-4 text-center">
        {scheme.scheme_name}
      </h2>

      <div className="text-gray-700 text-sm mb-1">
        <strong>State :</strong> {scheme.state_name || "All India"}
      </div>
      <div className="text-gray-700 text-sm mb-2">
        <strong>Sector :</strong> {scheme.sector_name || "General"}
      </div>

      <p className="text-gray-600 text-sm mb-3">
        {scheme.scheme_desc || "No description available."}
      </p>
      </div>

      
    </div>
  );
}

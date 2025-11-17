import React from "react";

export default function FlightCard({ flight, onBook }) {
  return (
    <div className="flight-card">
      <div>
        {/* TOP SECTION */}
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold">
              {flight.airline} • {flight.id}
            </h3>
            <p className="text-sm text-white/80">
              {flight.from} → {flight.to} • {flight.stops === 0 ? "Non-stop" : `${flight.stops} stop(s)`}
            </p>
          </div>

          <div className="text-right">
            <p className="text-xl font-bold">INR {flight.price}</p>
            <p className="text-sm text-white/70">{flight.duration}</p>
          </div>
        </div>

        {/* DEPART / ARRIVE SECTION — FIXED */}
        <div className="grid grid-cols-2 gap-6 mt-4 text-white/90">
          <div>
            <p className="text-sm opacity-75">Depart</p>
            <p className="text-lg font-semibold">{flight.depart}</p>
          </div>

          <div>
            <p className="text-sm opacity-75">Arrive</p>
            <p className="text-lg font-semibold">{flight.arrive}</p>
          </div>
        </div>
      </div>

      {/* BUTTONS */}
      <div className="mt-5 flex gap-3">
        <button className="btn-outline" onClick={() => onBook(flight)}>Book</button>
        <button className="btn-ghost" onClick={() => alert("More details coming soon")}>
          Details
        </button>
      </div>
    </div>
  );
}

import React, { useState, useEffect } from "react";
import flightsData from "../data/flights.json";
import SearchForm from "../components/SearchForm";
import FlightCard from "../components/FlightCard";
import BookingModal from "../components/BookingModal";
import SuccessToast from "../components/SuccessToast";
import { generateTicketPDF } from "../utils/generateTicket";

export default function Home() {
  const [flights] = useState(flightsData);

  const [date, setDate] = useState("");
  const [queryFrom, setQueryFrom] = useState("");
  const [queryTo, setQueryTo] = useState("");
  const [results, setResults] = useState([]);

  const [selectedFlight, setSelectedFlight] = useState(null);
  const [showBooking, setShowBooking] = useState(false);
  const [success, setSuccess] = useState(null);

  const [form, setForm] = useState({ name: "", email: "", phone: "", passengers: 1 });

  useEffect(() => {
    const today = new Date().toISOString().slice(0, 10);
    setDate(today);
  }, []);

  // 🔥 FINAL SEARCH FILTER
  function handleSearch(e) {
    e.preventDefault();

    const filtered = flights.filter((f) => {
      if (queryFrom.trim() !== "" && !f.from.toLowerCase().includes(queryFrom.toLowerCase())) return false;
      if (queryTo.trim() !== "" && !f.to.toLowerCase().includes(queryTo.toLowerCase())) return false;
      return true;
    });

    setResults(filtered);
  }

  function openBooking(flight) {
    setSelectedFlight(flight);
    setShowBooking(true);
    setForm({ name: "", email: "", phone: "", passengers: 1 });
  }

  // ✈ PDF Ticket Generator
  function handleBookingSubmit(e) {
    e.preventDefault();

    if (!form.name || !form.email || !form.phone) {
      alert("Please fill all fields.");
      return;
    }

    const ticketId = "TKT-" + Math.random().toString(36).substring(2, 9).toUpperCase();

    generateTicketPDF({
      ticketId,
      form,
      flight: selectedFlight,
    });

    setSuccess({
      message: "Your ticket is booked!",
      ticket: { ticketId }
    });

    setShowBooking(false);
  }

  return (
    <div
      className="min-h-screen bg-fixed bg-cover bg-center relative"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1650&q=80')`,
      }}
    >

      {/* 🔥 FIXED FULL-PAGE OVERLAY */}
      <div className="fixed inset-0 bg-black/60 backdrop-blur-md pointer-events-none z-0"></div>

      <main className="relative z-10 w-full max-w-6xl mx-auto p-6 pb-24">
        <section className="glass p-8 rounded-3xl shadow-2xl grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white">
              Book flights — fast & friendly
            </h1>
            <p className="mt-3 text-white/90">
              Choose date, search flights and book in seconds.
            </p>

            <SearchForm
              queryFrom={queryFrom}
              queryTo={queryTo}
              date={date}
              setQueryFrom={setQueryFrom}
              setQueryTo={setQueryTo}
              setDate={setDate}
              onSearch={handleSearch}
            />
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-white text-2xl font-semibold">Search Results</h2>

          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            {results.length === 0 ? (
              <div className="p-6 rounded-xl bg-white/5 text-white/80">
                No flights found.
              </div>
            ) : (
              results.map((f) => (
                <FlightCard key={f.id} flight={f} onBook={openBooking} />
              ))
            )}
          </div>
        </section>
      </main>

      {showBooking && selectedFlight && (
        <BookingModal
          flight={selectedFlight}
          form={form}
          setForm={setForm}
          onSubmit={handleBookingSubmit}
          onClose={() => setShowBooking(false)}
        />
      )}

      {success && (
        <SuccessToast
          success={success}
          onClose={() => setSuccess(null)}
        />
      )}

      <style>{`
        .glass { 
          background: rgba(255,255,255,0.06); 
          border: 1px solid rgba(255,255,255,0.08); 
          backdrop-filter: blur(20px);
        }
        .input { 
          background: rgba(255,255,255,0.03); 
          border: 1px solid rgba(255,255,255,0.08); 
          padding: 0.6rem 0.75rem; 
          border-radius: 0.5rem; 
          color: white; 
          width: 100%; 
        }
        .btn-primary { 
          background: linear-gradient(90deg,#7c3aed,#06b6d4); 
          color: white; 
          padding: 0.6rem 0.9rem; 
          border-radius: 0.6rem; 
          font-weight: 600; 
        }
        .btn-outline { 
          border: 1px solid rgba(255,255,255,0.12); 
          padding: 0.5rem 0.8rem; 
          border-radius: 0.6rem; 
          color: white; 
        }
        .btn-ghost { 
          color: white; 
          padding: 0.5rem 0.8rem; 
        }
        .flight-card { 
          background: rgba(255,255,255,0.05); 
          padding: 1rem; 
          border-radius: 1rem; 
          color: white; 
          border: 1px solid rgba(255,255,255,0.08); 
          backdrop-filter: blur(12px);
        }
      `}</style>
    </div>
  );
}

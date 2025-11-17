import React from "react";

export default function BookingModal({ flight, form, setForm, onSubmit, onClose }) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50">
      <div className="w-full max-w-lg p-8 rounded-2xl bg-white/20 backdrop-blur-xl border border-white/30 shadow-2xl text-white">

        <h2 className="text-2xl font-bold mb-1">Enter passenger details</h2>
        <p className="mb-4 text-white/80">Flight: {flight.airline} — {flight.id}</p>

        <form onSubmit={onSubmit} className="space-y-4">
          
          <input
            className="w-full p-3 rounded-lg bg-white/30 text-white placeholder-white/70 border border-white/40"
            placeholder="Full name"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
          />

          <input
            className="w-full p-3 rounded-lg bg-white/30 text-white placeholder-white/70 border border-white/40"
            placeholder="Email"
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
          />

          <input
            className="w-full p-3 rounded-lg bg-white/30 text-white placeholder-white/70 border border-white/40"
            placeholder="Phone number"
            value={form.phone}
            onChange={e => setForm({ ...form, phone: e.target.value })}
          />

          <input
            type="number"
            min="1"
            className="w-full p-3 rounded-lg bg-white/30 text-white border border-white/40"
            value={form.passengers}
            onChange={e => setForm({ ...form, passengers: e.target.value })}
          />

          <div className="flex justify-between items-center mt-4">
            <button
              type="submit"
              className="px-5 py-3 bg-gradient-to-r from-purple-600 to-cyan-400 rounded-lg font-semibold text-white"
            >
              Confirm & Book
            </button>

            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 bg-white/20 rounded-lg border border-white/40 text-white"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}


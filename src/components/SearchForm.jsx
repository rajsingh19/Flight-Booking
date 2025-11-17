import React from "react";

export default function SearchForm({ queryFrom, queryTo, date, setQueryFrom, setQueryTo, setDate, onSearch }) {
  return (
    <form onSubmit={onSearch} className="mt-6 flex flex-col sm:flex-row gap-3 items-center">
      
      <div className="flex gap-2 w-full">
        <input
          className="input"
          placeholder="From (e.g. DEL)"
          value={queryFrom}
          onChange={(e) => setQueryFrom(e.target.value.toUpperCase())}
        />

        <input
          className="input"
          placeholder="To (e.g. HYD)"
          value={queryTo}
          onChange={(e) => setQueryTo(e.target.value.toUpperCase())}
        />
      </div>

      <input
        type="date"
        className="input max-w-[200px]"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <button className="btn-primary" type="submit">Search</button>
    </form>
  );
}

import React from "react";

export default function SuccessToast({ success, onDownload, onClose }) {
  return (
    <div className="fixed right-4 bottom-4 z-50">
      <div className="p-4 rounded-lg shadow-lg bg-green-600 text-white">
        <div className="font-semibold">{success.message}</div>
        <div className="mt-2 text-sm">Ticket ID: {success.ticket.ticketId}</div>
        <div className="mt-3 flex gap-2">
          <button className="btn-ghost" onClick={onDownload}>Download again</button>
          <button className="btn-outline" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}

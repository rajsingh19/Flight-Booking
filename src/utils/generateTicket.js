import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export function generateTicketPDF({ ticketId, form, flight }) {
  const doc = new jsPDF();

  // Header
  doc.setFontSize(22);
  doc.text("E-Ticket / Boarding Pass", 20, 20);

  doc.setFontSize(12);
  doc.text(`Ticket ID: ${ticketId}`, 20, 30);
  doc.text(`Issue Date: ${new Date().toLocaleDateString()}`, 20, 36);

  // Passenger Info Table
  autoTable(doc, {
    startY: 45,
    theme: "grid",
    head: [["Passenger Information", "Details"]],
    body: [
      ["Name", form.name],
      ["Email", form.email],
      ["Phone", form.phone],
      ["Passengers", form.passengers],
    ],
  });

  // Flight Info Table
  autoTable(doc, {
    startY: doc.lastAutoTable.finalY + 10,
    theme: "grid",
    head: [["Flight Details", ""]],
    body: [
      ["Airline", flight.airline],
      ["Flight No.", flight.id],
      ["From → To", `${flight.from} → ${flight.to}`],
      ["Departure", flight.depart],
      ["Arrival", flight.arrive],
      ["Total Fare", `INR ${flight.price * form.passengers}`],
    ],
  });

  // Footer note
  doc.setFontSize(10);
  doc.text(
    "This is a computer-generated ticket and does not require a physical signature.",
    20,
    doc.lastAutoTable.finalY + 20
  );

  doc.save(`${ticketId}.pdf`);
}

import React from "react";
import "./FeeTable.css";

const registrationFees = [
  {
    category: "Foreign Delegates",
    regular: "USD 400",
    online: "USD 300",
  },
  {
    category: "Overseas Scholars of Indian Origin (with valid proof)",
    regular: "USD 300",
    online: "USD 200",
  },
  {
    category: "Research Scholars/Students",
    regular: "INR 3,000",
    online: "INR 1,500",
  },
  {
    category: "Faculty/Academicians (Indian)",
    regular: "INR 5,000",
    online: "INR 3,000",
  },
  {
    category: "Industrial Participants",
    regular: "INR 10,000",
    online: "INR 6,000",
  },
  {
    category: "Listener/Accompanying Person",
    regular: (
      <>
        INR 2,000
        <br />
        USD 100 (overseas)
      </>
    ),
    online: (
      <>
        INR 1,500
        <br />
        USD 80 (overseas)
      </>
    ),
  },
];

export default function FeeTable() {
  return (
    <div className="table-scroll">
      <table className="table-container">
        <thead>
          <tr>
            <th>Participant</th>
            <th>Regular</th>
            <th>Online</th>
          </tr>
        </thead>
        <tbody>
          {registrationFees.map((item, index) => (
            <tr key={index}>
              <td>{item.category}</td>
              <td>{item.regular}</td>
              <td>{item.online}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

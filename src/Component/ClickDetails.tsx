import React from "react";


interface Click {
  timestamp: string;
  source: string;
  location: string;
}

interface ClickDetailsProps {
  clicks: Click[];
}

export default function ClickDetails({ clicks }: ClickDetailsProps) {
  if (!clicks.length) return <p>No clicked data available!</p>;

  return (
    <div className="click-details">
      <h4>Click Data:</h4>
      <table>
        <thead>
          <tr>
            <th>Timestamp</th>
            <th>Source</th>
            <th>Location</th>
          </tr>
        </thead>
        <tbody>
          {clicks.map((click, index) => (
            <tr key={index}>
              <td>{click.timestamp}</td>
              <td>{click.source}</td>
              <td>{click.location}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
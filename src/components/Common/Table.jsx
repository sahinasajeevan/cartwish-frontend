import React from "react";
import "./Table.css";

const Table = ({ headings, children }) => {
  return (
    <table className="common_table">
      <thead>
        <tr>
        {headings.map((title, index) => (
          <th key={index}> {title} </th>
        ))}
        </tr>
      </thead>
      {children}
    </table>
  );
};

export default Table;

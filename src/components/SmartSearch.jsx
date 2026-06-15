import React, { useState } from "react";

function SmartSearch() {
  const [search, setSearch] = useState("");
  return (
    <div style={{ padding: "20px" }}>
      <h1>Smart Search</h1>
      <input
        type="text"
        placeholder="Search tickets..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "300px",
          padding: "10px"
        }}
      />

    </div>
  );
}

export default SmartSearch;
import React from "react";



function Header({ search, setSearch }) {

  const date = new Date().toDateString();

  return (
    <div className="header">
      <div>
        <h1>Todo Manager</h1>
        <p>{date}</p>
      </div>

      <input
        type="text"
        placeholder="Search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}

export default Header;
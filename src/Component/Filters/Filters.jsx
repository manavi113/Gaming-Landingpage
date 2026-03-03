import React from "react";

const Filters = ({ search, setSearch, category, setCategory }) => {

  return (
    <div style={{padding:"20px"}}>
      <input 
        placeholder="Search..."
        value={search}
        onChange={(e)=>setSearch(e.target.value)}
      />

      <select onChange={(e)=>setCategory(e.target.value)}>
        <option value="">All</option>
        <option value="Clothing">Clothing</option>
        <option value="Accessories">Accessories</option>
      </select>
    </div>
  );
};

export default Filters;
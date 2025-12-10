// Day 11 Miniprojects:

import React, { useState } from "react";
import AutoCounter from "./components/AutoCounter"
import SearchUserList from "./components/SearchUserList";
import ToggleApiData from "./components/ToggleApiData";
import RandomQuoteGenerator from "./components/RandomQuote";

function App() {
  return (
    <div style={{ marginLeft: "800px" }}>
      <h2>Project 1:</h2>
      <AutoCounter />
      <h2>Project 2:</h2>
      <SearchUserList />
      <h2>Project 3:</h2>
      <ToggleApiData />
      <h2>Project 4:</h2>
      <RandomQuoteGenerator />
    </div>
  );
}

export default App;
import React from "react";
import logo from "./logo.svg";
import "./App.css";
import { useGetPostsQuery } from "./redux/api";

function App() {
  const { data, error, isLoading } = useGetPostsQuery("");
  return (
    <div className="App">
      <h1>{JSON.stringify(data, null, 2)}</h1>
    </div>
  );
}

export default App;

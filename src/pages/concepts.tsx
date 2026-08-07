import { useEffect, useState } from "react";

export default function Concepts() {

  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedTerm, setDebouncedTerm] = useState("");

  useEffect(()=>{

    const id = setTimeout(()=>{

    console.log(  `Searching for: ${searchTerm}`);
    setDebouncedTerm(searchTerm);

    },500);

    return ()=>clearTimeout(id);

  },[searchTerm]);
 

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <h1 className="text-2xl font-bold">Concepts</h1>
      <h3>Search here -- {debouncedTerm}</h3>
      <input 
        type="text" 
        placeholder="Search..." 
        className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>
  );
}

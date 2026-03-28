import React from 'react';
import Navbar from "./navbar";
import SearchBar from "./search";
import Products from "./product";
import About from "./about";
import Footer from "./footer";

function App() {
    return (
        <div>
            <Navbar />
            <SearchBar />
            <Products />
            <About />
            <Footer />
        </div>
    );
}

export default App;
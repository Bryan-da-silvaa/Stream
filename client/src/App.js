import React, { useState, useEffect } from "react";
import {BrowserRouter,Routes,Route} from "react-router-dom";

import Player from "./Player/Player";
import Test from "./test/test";

const ENDPOINT = "http://127.0.0.1:4001";

export default function App() {
    return (
        <div className="App">
            <BrowserRouter>
                <Routes>
                <Route path="/" element={<Player />} />
                <Route path="/test" element={<Test />} />
                </Routes>
            </BrowserRouter>
        </div>
    )
}
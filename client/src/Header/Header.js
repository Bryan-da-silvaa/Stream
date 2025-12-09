import "./Header.scss";

import React,{useEffect, useState} from "react";

export default function Header() {
    const [fullscreen, setFullscreen] = useState(false);
    useEffect(() => { setFullscreen(false);}, [document.fullscreenElement]);
    function toggleFullScreen() {if(document.fullscreenElement) {document.exitFullscreen(); setFullscreen(false);}}
    document.onkeydown = function(e) {if(e.code === 'KeyF') toggleFullScreen();}

    return (
        <div className="box-header">
            
        </div>
    );
}
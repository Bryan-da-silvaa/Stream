import "./test.scss";

import Header from "../Header/Header";
import Controls from "../Player/Controls/Controls";

import React,{useEffect, useState} from "react";

export default function Test() {
    const [progress, setProgress] = useState(0);
    const [duration, setDuration] = useState(0);
    const [times, setTimes] = useState(0);
    const [fullscreen, setFullscreen] = useState(false);
    useEffect(() => { setFullscreen(false);}, [document.fullscreenElement]);
    function toggleFullScreen() {if(document.fullscreenElement) {document.exitFullscreen(); setFullscreen(false);}}
    document.onkeydown = function(e) {if(e.code === 'KeyF') toggleFullScreen();}

    const handleDuration = (duration) => {
        console.log('onDuration', duration);
        setDuration(duration);
    }

    const handleProgress = (state) => {
        console.log('onProgress', state);
        if (!state.playedSeconds.seeking) {
          setProgress(state.playedSeconds);
          setTimes(state.playedSeconds);
          document.getElementById('times').value = state.playedSeconds;
        }
    }

    return (
        <main className="box-page">
            <Header />
            <div className="box-video-list">
                <div className="box-container">
                    <div className="box-video">
                        <div className="box-Player">
                            <video src="/videos/mastu.mp4" preload="auto" onProgress={handleProgress} onDuration={handleDuration}></video>
                            <Controls />
                        </div>
                    </div>
                    <div className="box-list">
                        <div className="box-video-change">
                            box-video-change
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
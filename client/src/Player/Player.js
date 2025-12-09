import "./Player.scss";

import React, { useState, useEffect } from "react";

import ReactPlayer from 'react-player/lazy'
import socketIOClient from "socket.io-client";

import Duration, {format} from "../utils/Duration";


import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PauseIcon from '@mui/icons-material/Pause';

import FullscreenIcon from '@mui/icons-material/Fullscreen';
import FullscreenExitIcon from '@mui/icons-material/FullscreenExit';

import VolumeOffIcon from '@mui/icons-material/VolumeOff';
import VolumeDownIcon from '@mui/icons-material/VolumeDown';
import VolumeUpIcon from '@mui/icons-material/VolumeUp';

const ENDPOINT = "http://127.0.0.1:4001";

export default function Player() {
    const [response, setResponse] = useState("");
    const [playing, setPlaying] = useState(false);
    const [times, setTimes] = useState(0);
    const [fullscreen, setFullscreen] = useState(false);
    const [volume, setVolume] = useState(0.8);
    const [progress, setProgress] = useState(0);
    const [duration, setDuration] = useState(0);
    let myvideo = document.getElementsByTagName('video')[0];
    useEffect(() => {
        const socket = socketIOClient(ENDPOINT);
        socket.on("FromAPI", data => {
            setResponse(data);
        });
    }, []);

    useEffect(() => {
        setFullscreen(false);
    }, [document.fullscreenElement]);

    const Play = () => {
        setPlaying(true);
        myvideo.play();
    }

    const Pause = () => {
        setPlaying(false);
        myvideo.pause();
    }

    const Times = (e) => {
        setTimes(e.target.value);
        myvideo.currentTime = e.target.value;
    }

    function toggleFullScreen() {
        if(document.fullscreenElement) {
            document.exitFullscreen();
            setFullscreen(false);
            console.log("heyyy");
        }
        else {
            myvideo.requestFullscreen();
            setFullscreen(true);
        }
    }

    const handleDuration = (duration) => {
        console.log('onDuration', duration);
        setDuration(duration);
    }

    const handleProgress = (state) => {
        console.log('onProgress', format(state.playedSeconds));
        if (!state.playedSeconds.seeking) {
          setProgress(state.playedSeconds);
          setTimes(state.playedSeconds);
          document.getElementById('times').value = state.playedSeconds;
        }
    }

    const handleEnded = () => {
        setPlaying(false);
    }

    const VolumeMute = () => {
        if(volume == 0) setVolume(1);
        else setVolume(0);
    }

    document.onkeydown = function(e) {
        if(e.code === 'KeyF') {
			toggleFullScreen();
	    }
		else if (e.code === 'Space') {
			playing == false ? Play() : Pause();
	    }
        else if (e.code === "ArrowRight" || e.code === "ArrowUp") {
            myvideo.currentTime += 5;
            setTimes(myvideo.currentTime);
            document.getElementById('times').value = myvideo.currentTime;
        }
        else if (e.code === "ArrowLeft" || e.code === "ArrowDown") {
            myvideo.currentTime -= 5;
            setTimes(myvideo.currentTime);
            document.getElementById('times').value = myvideo.currentTime;
        }
    }

    return (
        <main className="PlayerMain container">
            <div className="Player">
                <ReactPlayer url="/videos/mastu.mp4" volume={volume} onDuration={handleDuration} onProgress={handleProgress} onEnded={handleEnded} width="100%" height="100%"/>
                <div className="controls">   
                    <input type="range" id="times" className="test" min={0} max={duration} title={format(times)} step="any" defaultValue={progress} onChange={(e) => Times(e)}/>
                    <div>
                        <div className="test">
                            {!playing ? (
                                <button onClick={Play}><PlayArrowIcon/></button>
                            ) : (
                                <button onClick={Pause}><PauseIcon /></button>
                            )}
                            <span><Duration seconds={times} /> / <Duration seconds={duration} /></span>
                        </div>
                        <div className="test1">
                            {volume == 0 ? (
                                <button onClick={VolumeMute}><VolumeOffIcon /></button>
                            ) : volume <= 0.5 ? (
                                <button onClick={VolumeMute}><VolumeDownIcon /></button>
                            ) : (
                                <button onClick={VolumeMute}><VolumeUpIcon /></button>
                            )}
                            {/* <input type="range" className="volume" min={0} max={1} step="any" value={volume} onChange={(e) => setVolume(parseFloat(e.target.value))}/> */}
                            {!fullscreen ? (
                                <button onClick={toggleFullScreen}><FullscreenIcon /></button>
                            ) : (
                                <button onClick={toggleFullScreen}><FullscreenExitIcon /></button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            <div className="List">
            </div>
        </main>
    );
}


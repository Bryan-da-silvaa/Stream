import "./Controls.scss";

import React, {useEffect, useState} from "react";

import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PauseIcon from '@mui/icons-material/Pause';

import FullscreenIcon from '@mui/icons-material/Fullscreen';
import FullscreenExitIcon from '@mui/icons-material/FullscreenExit';

import VolumeOffIcon from '@mui/icons-material/VolumeOff';
import VolumeDownIcon from '@mui/icons-material/VolumeDown';
import VolumeUpIcon from '@mui/icons-material/VolumeUp';

export default function Controls() {

    useEffect(() => {
        setFullscreen(false);
    }, [document.fullscreenElement]);

    const [times, setTimes] = useState(0);
    const [playing, setPlaying] = useState(false);
    const [fullscreen, setFullscreen] = useState(false);
    const [volume, setVolume] = useState(0.8);
    const  myvideo = document.getElementsByTagName("video")[0];

    const Times = (e) => {
        setTimes(e.target.value);
        myvideo.currentTime = e.target.value;
    }

    const VolumeMute = () => {
        setVolume(0);
    }

    const Play = () => {
        setPlaying(true);
        myvideo.play();
    }

    const Pause = () => {
        setPlaying(false);
        myvideo.pause();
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

    return(
        <div className="box-controls">
            <div className="controls">
                <input type="range" id="times" className="test" min={0} max={1} title={"test"} step="any" defaultValue={0} onChange={(e) => Times(e)}/>
                <div className="button-controls">
                    <div className="controls-grid-1">
                        {!playing ? (
                            <button onClick={Play}><PlayArrowIcon sx={{ fontSize: 35 }}/></button>
                        ) : (
                            <button onClick={Pause}><PauseIcon sx={{ fontSize: 35 }}/></button>
                        )}
                        {volume == 0 ? (
                            <button onClick={VolumeMute}><VolumeOffIcon sx={{ fontSize: 30 }}/></button>
                        ) : volume <= 0.5 ? (
                            <button onClick={VolumeMute}><VolumeDownIcon sx={{ fontSize: 30 }}/></button>
                        ) : (
                            <button onClick={VolumeMute}><VolumeUpIcon sx={{ fontSize: 30 }}/></button>
                        )}
                        <span>0:00 / 15:34</span>
                    </div>
                    <div className="controls-grid-2">
                        {/* <input type="range" className="volume" min={0} max={1} step="any" value={volume} onChange={(e) => setVolume(parseFloat(e.target.value))}/> */}
                        {!fullscreen ? (
                            <button onClick={toggleFullScreen}><FullscreenIcon sx={{ fontSize: 35 }}/></button>
                        ) : (
                            <button onClick={toggleFullScreen}><FullscreenExitIcon sx={{ fontSize: 35 }}/></button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
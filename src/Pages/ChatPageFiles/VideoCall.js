import { useEffect, useRef } from "react";

function VideoCall() {

    const localVideoRef = useRef(null);

    useEffect(() => {

        startVideo();

    }, []);


    const startVideo = async () => {

        try {

            const stream =
                await navigator.mediaDevices.getUserMedia({
                    video: true,
                    audio: true
                });

            if (localVideoRef.current) {

                localVideoRef.current.srcObject = stream;

            }

        } catch (error) {

            console.log(error);

        }
    };


    return (
        <div className="video-call-container">

            <video
                ref={localVideoRef}
                autoPlay
                muted
                playsInline
            />

            <div className="close">
                <img alt="close" src=""/>
            </div>

        </div>
    );
}

export default VideoCall;
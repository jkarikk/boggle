import {useEffect, useRef, useState} from "react";
import {formatTime, GAME_DURATION_SECONDS} from "../constants";

const Timer = ({isGameStarted, onFinish}: {isGameStarted: boolean, onFinish: () => void}) => {
    const [secondsLeft, setSecondsLeft] = useState(GAME_DURATION_SECONDS);
    // Держим актуальный колбэк в ref, чтобы интервал перезапускался только при смене isGameStarted.
    const onFinishRef = useRef(onFinish);

    useEffect(() => {
        onFinishRef.current = onFinish;
    }, [onFinish]);

    useEffect(() => {
        if (!isGameStarted) return;

        // Отсчёт идёт от абсолютного дедлайна, поэтому таймер не «плывёт» при throttling вкладки.
        const deadline = Date.now() + GAME_DURATION_SECONDS * 1000;
        const id = setInterval(() => {
            const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
            setSecondsLeft(remaining);
            if (remaining === 0) {
                clearInterval(id);
                onFinishRef.current();
            }
        }, 250);

        return () => clearInterval(id);
    }, [isGameStarted]);

    return(
        <div className='timer'>
            {formatTime(secondsLeft)}
        </div>
    )
};

export default Timer;

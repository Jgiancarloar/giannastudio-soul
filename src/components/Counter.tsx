import React, { useEffect, useState } from "react";
import { eventData } from "../data/eventData";
import { getCountdown } from "../utils/getCountdown";

const Counter = () => {

    const eventDate = new Date(eventData.date.isoDemo);
    const [timeLeft, setTimeLeft] = useState(() =>
        getCountdown(eventDate)
    );

    useEffect(() => {
        const interval = setInterval(() => {
            setTimeLeft(getCountdown(eventDate));
        }, 1000);

        return () => clearInterval(interval);
    }, [eventDate]);

    const date = new Date(eventData.date.isoDemo);

    const month = (date.getMonth() + 1).toString().padStart(2, "0");
    const day = date.getDate();
    const year = date.getFullYear();
    const shortYear = year.toString().slice(-2);

    return (
        <section className="flex flex-col px-10 text-center">
            <p className="mb-5">
                Tenemos el placer de invitarlos a nuestra boda que se realizará el próximo
            </p>
            <div className="flex font-cinzel gap-2 items-center justify-center mb-10 px-5 w-full">
                <div className="text-7xl">{day}</div>
                <div className="text-7xl">.</div>
                <div className="text-7xl">{month}</div>
                <div className="text-7xl">.</div>
                <div className="text-7xl">{shortYear}</div>
            </div>
            <div className='flex flex-col items-center'>
                <span className="mb-5 uppercase">Faltan</span>
                <div className="flex font-cinzel gap-1 w-full">
                    <TimeBox label="Días" value={timeLeft.days} />
                    <Separator />
                    <TimeBox label="Horas" value={timeLeft.hours} />
                    <Separator />
                    <TimeBox label="Min" value={timeLeft.minutes} />
                    <Separator />
                    <TimeBox label="Seg" value={timeLeft.seconds} />
                </div>
            </div>
        </section>
    )
}

export default Counter

const TimeBox = ({ label, value }: { label: string; value: string }) => (
    <div className="flex flex-col items-center w-full">
        <span className="text-5xl">{value}</span>
        <span>{label}</span>
    </div>
);

const Separator = () => (
    <div className="text-4xl w-fit self-center">:</div>
);
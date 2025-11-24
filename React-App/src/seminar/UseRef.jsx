import { useRef,useState } from "react";

export default function Seminar()
{
    const [count,setCount] = useState(0);
    const prevCountRef = useRef(0);

    const increase = () =>
    {
        prevCountRef.current = count;
        setCount(count + 1);
    }
    return (
        <>
        <h2>Current:{count}</h2>
        <h3>Previous:{prevCountRef.current}</h3>
        <button onClick={increase}>Increase</button>
        </>
    )
}
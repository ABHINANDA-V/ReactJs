import React, {useMemo,useState} from 'react'

const Seminar = ()=>
{
    const [counterone,setCounterOne] = useState(0);
    const [countertwo,setCounterTwo] = useState(0);
  
    const IncreamentCounterOne = ()=>
    {
        setCounterOne(counterone + 1);
    }

    const IncreamentCounterTwo = ()=>
    {
        setCounterTwo(countertwo + 1);
    }

    // without useMemo

    // const EvenOrOdd = () =>
    // {
    //     let i=0;
    //     while(i < 200000000000) i++;
    //     return counterone % 2 === 0;
    // }

    //With useMemo

    const EvenOrOdd = useMemo(()=>
        {
            let i =0;
            while(i < 200000)i++
            return counterone % 2 ===0
            // return countertwo % 2 === 0
        },[counterone])

        return (
            <div>
                <button onClick={IncreamentCounterOne}>counterone:{counterone}</button>
                <span>{EvenOrOdd ? "even" : "odd"}</span>
                <button onClick={IncreamentCounterTwo}>countertwo:{countertwo}</button>
            </div>
        )

}
export default Seminar
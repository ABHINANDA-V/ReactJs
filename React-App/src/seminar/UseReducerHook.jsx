import { useReducer } from "react";

// useReducer = advanced version of useState
// reducer = decides how the state changes

const initialState = { count:0 };

function reducer(state,action)
{
    switch (action.type) {
        case "increment":
            return { count: state.count + 1 };
        case "decrement":
            return {count : state.count - 1 };
        case "reset" :
            return { count : 0 };
         default:
            return state;           
    }
}

//The switch checks what action was sent and returns the new state.
export default function App()
{
    const [state,dispatch] = useReducer(reducer,initialState);

    return (
        <div style={{ padding:"20px"}}>
            <h2>Count:{state.count}</h2>
            <button onClick={()=> dispatch({type:"increment"})}>INCREASE</button>
             <button onClick={()=> dispatch({type:"decrement"})}>DECREASE</button>
              <button onClick={()=> dispatch({type:"reset"})}>RESET</button>
            
        </div>
    )
}
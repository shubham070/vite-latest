import { useReducer } from "react";

function CounterWithReducer()
{

   const intialState = 0;

   const reducer = (state, action) => {
    
        switch(action)
        {
            case "reset":
                return state = 0;
            case "decrement":
                return state - 1;
            case "increment":
                return state + 1;
            default:
                return state
        }
   }
   

           const [returnedStateVal, dispatch] = useReducer(reducer, intialState);

    return (

        <div>
            <h1> Counter {returnedStateVal}</h1>
            <ul>
                <li>
                    <button onClick={()=>dispatch('increment')}> Increment | ++ </button>
                </li>
                <li>
                    <button onClick={()=>dispatch('decrement')} > Decrement | -- </button>
                </li>
                <li>
                    <button onClick={()=>dispatch('reset')}> Reset | 00 </button>
                </li>
            </ul>
        </div>
    )

}

export default CounterWithReducer;
import { useState } from 'react'

function Counter()
{
    const [count, setCount] = useState(0);

    function handleCount(){
        setCount(count+1);
    }

    return (
        <div>
            <button onClick={handleCount}>Count {count}</button>
        </div>
    )
}

export default Counter;
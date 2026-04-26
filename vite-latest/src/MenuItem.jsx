 function MenuItem({name, price , onOrder}){
    return(
        <div>
        <ul>
        <li>
            <span>Item: {name} - Rs {price}</span>
        </li>
        <li>
            <button onClick={() => onOrder(name, price)}>Order</button>
        </li>
        </ul>
        </div>
    )
 } 

 export default MenuItem;
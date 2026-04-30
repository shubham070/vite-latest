import { useState } from "react";
// todo use statesa and update the counters
export const CartSummary = () => {
    return (
        <div>
            <h1> Cart Summary </h1>
            <ul>
                <li> Total Items : 0 </li>
                <li> Total Price : $0 </li>
            </ul>
        </div>
    )
}

export const ShoppingCart = () => {
    return (
        <div>
            <ProductCard/>
            <CartSummary/>
        </div>
    )
}

export const ProductCard = () =>
{ 
  const [quantity, setQuantity] = useState(0);

    return(
        <div>
            <h1>Product 1 </h1>
            <p>$50</p>
            <button onClick={()=>setQuantity(quantity + 1)}> Add to Cart </button>
        </div>
    )
}
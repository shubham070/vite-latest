import MenuItem from "./MenuItem";

 function Menu(){

    function handleOrder(name, price)
    {
        alert(`You have ordered ${name} for Rs ${price}`);
    };

    return(
        <div>
            <h1>Our Menu </h1>
            <MenuItem name="Pizza" price={1200} onOrder={handleOrder}></MenuItem>
            <MenuItem name="Pasta" price={800} onOrder={handleOrder}></MenuItem>
            <MenuItem name="Fries" price={320} onOrder={handleOrder}></MenuItem>
            <MenuItem name="Burger" price={220} onOrder={handleOrder}></MenuItem>
        </div>
    )
 } 

 export default Menu;
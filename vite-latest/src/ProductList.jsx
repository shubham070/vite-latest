function ProductList()
{

    const products = [
        { id: 1, name: 'Product 1', price: 10 },
        { id: 2, name: 'Product 2', price: 20 },
        { id: 3, name: 'Product 3', price: 30 },
    ];

    return (
        <div>
            <h1>Product List</h1>
            {
                products.map((product) =>
                {
                    return(
                    <ul key={product.id}>
                        <li>{product.id} 
                        &nbsp; | &nbsp;
                            {product.name}
                        </li>
                    </ul>)
                })
            }
        </div>
    )
}

export default ProductList;
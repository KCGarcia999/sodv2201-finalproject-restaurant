import { useState } from 'react'

function OrderMenu({ onSelected }){
    const [filter, setFilter] = useState("");
    const [altFilter, setAltFilter] = useState("");
    const [products, setProducts] = useState([
        {id: 1, name: "Sausage Balls (6 pc)", category: "Starter", restrictions: "N/A", price: 4.99, isAvailable: false},
        {id: 2, name: "Olive Cheese Bread (6 pc)", category: "Starter", restrictions: "Nut-Free", price: 4.99, isAvailable: true},
        {id: 3, name: "Broccoli Tempura (6 pc)", category: "Starter", restrictions: "Vegan", price: 4.99, isAvailable: true},
        {id: 4, name: "Beef Burger w/ Fries", category: "Main", restrictions: "N/A", price: 14.99, isAvailable: false},
        {id: 5, name: "Vegan Shepherd's Pie", category: "Main", restrictions: "Vegan", price: 15.99, isAvailable: true},
        {id: 6, name: "Fish & Chips (3 pc Cod)", category: "Main", restrictions: "N/A", price: 16.75, isAvailable: true},
        {id: 7, name: "Peach Cobbler", category: "Dessert", restrictions: "Nut-Free", price: 10.99, isAvailable: true},
        {id: 8, name: "Lemon Sorbet", category: "Dessert", restrictions: "Vegan", price: 6.99, isAvailable: true},
        {id: 9, name: "Apple Crumble Sundae", category: "Dessert", restrictions: "N/A", price: 7.99, isAvailable: false},
    ]);

    function handleAltFilter(value){
        setAltFilter(value);
        console.log(value);
    }

    return(
    <>
        <div className="menu">
            <h2>Menu</h2>
            <div className="searchandfilter">
                <label htmlFor="search">Search for an item... </label><input type="text" id="search"/>
                <label htmlFor="filter">Filter by... </label>
                <select className="filter" id="filter" value={filter} onChange={(e) => {
                    setFilter(e.target.value)
                    setAltFilter("");
                    console.log(e.target.value)
                    }}>
                    <option value="">None (All)</option>
                    <option value="category">Category</option>
                    <option value="restrictions">Diet Restrictions</option>
                    <option value="pricelohi">Price (Low to High)</option>
                    <option value="pricehilo">Price (High to Low)</option>
                </select>
                

                {filter==="restrictions" ? 
                <>
                <label htmlFor="restrict">Select a dietary restriction</label>
                <select id="restrict" value={altFilter} onChange={(e) => {
                    handleAltFilter(e.target.value);
                }}>
                    <option value="">None (All)</option>
                    <option value="vegan">Vegan</option>
                    <option value="nut">Nut-Free</option>
                </select>
                </> 
                : 
                filter==="category" ?
                <>
                <label htmlFor="category">Select a category</label>
                <select id="restrict" value={altFilter} onChange={(e) => {
                    handleAltFilter(e.target.value);
                }}>
                <option value="">None (All)</option>
                <option value="starter">Starter</option>
                <option value="main">Main</option>
                <option value="dessert">Dessert</option>
                </select>
                </>
                :
                <>
                </>
                }

            </div>
            <div>
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Category</th>
                            <th>Restrictions</th>
                            <th>Price</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((product) =>(
                            <tr key={product.id}>
                                <td>{product.name}</td>
                                <td>{product.category}</td>
                                <td>{product.restrictions}</td>
                                <td>${product.price}</td>
                                {product.isAvailable ? <td><button onClick={() => onSelected(product)}>Add to Order</button></td> : <td><p>Not Available</p></td>}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    </>
    )   
}

export default OrderMenu
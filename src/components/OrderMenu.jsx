import { useState } from 'react'

function OrderMenu({ onSelected }){
    const [filter, setFilter] = useState("");
    const [altFilter, setAltFilter] = useState("");
    const [products, setProducts] = useState([
        {id: 1, name: "Test", category: "Starter", restrictions: "N/A", price: 0, isAvailable: true},
        {id: 2, name: "Test2", category: "Starter", restrictions: "N/A", price: 0, isAvailable: false},
        {id: 3, name: "Broccoli Tempura (6 pc)", category: "Starter", restrictions: "Vegan", price: 4.99, isAvailable: true},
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
                    <option value="nut">Nut Allergy</option>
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
                <option value="side">Side</option>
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
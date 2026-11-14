/*
Useless. Keeps giving this error:
Uncaught SyntaxError: The requested module '/src/context/Products.jsx?t=1794686251756' 
does not provide an export named 'ProductProvider' (at App.jsx:7:10)
*/

// import { createContext, useState } from "react";

// export const ProductContext = createContext();

// function ProductProvider({children}){
//     const [products, setProducts] = useState([
//         {id: 1, name: "Test", category: "Starter", restrictions: "N/A", price: 0, isAvailable: true},
//         {id: 2, name: "Test2", category: "Starter", restrictions: "N/A", price: 0, isAvailable: false},
//         {id: 3, name: "Broccoli Tempura (6 pc)", category: "Starter", restrictions: "Vegan", price: 4.99, isAvailable: true},
//     ]);

//     return (
//         <ProductContext.Provider value = {{products, setProducts}}>
//             {children}
//         </ProductContext.Provider>
//     );
// }

// export const useProducts = () => useContext(ProductContext);
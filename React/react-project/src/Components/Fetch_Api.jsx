import { useEffect,useState } from "react";

function Fetch_Api(){
    const[data,setData]=useState([]);

    useEffect(()=>{
        fetch('https://dummyjson.com/products')
        .then(response=>response.json())
        .then(data=>setData(data.products))
    },[])

    return (
        <>
            <h2>Display Products</h2>
            <table border="1">
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Title</th>
                        <th>Description</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Brand</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        data.map((product)=>(
                            <tr key={product.id}>
                                <td>{product.id}</td>
                                <td>{product.title}</td>
                                <td>{product.description}</td>
                                <td>{product.category}</td>
                                <td>{product.price}</td>
                                <td>{product.brand}</td>
                            </tr>
                        ))

                            
                    }
                </tbody>
            </table>
        </>
    )
}

export default Fetch_Api;
// import { NavLink, useParams } from "react-router-dom"
// import { useGetByIdQuery } from "./productsApiSlice"

// const GetById = () => {
//     const { id } = useParams()
//     const { data: product = {}, isError, isLoading, error } = useGetByIdQuery(id)
//     if (isError) return <p>errore...</p>
//     if (isLoading) return <p>isLoading...</p>

//     return (
//         <div>
//             <NavLink to={`/products/${product._id}`}>{product.image}</NavLink>
//             <p>MKT: {product.name}</p>
//             <p>{product.descreption}</p>
//             <p>מחיר: {product.price}</p>
//             <button onClick={() => { }}>הוסף לסל🛒</button>

//         </div>
//     )
// }
// export default GetById


import { NavLink, useNavigate, useParams } from "react-router-dom";
import { useGetByIdQuery } from "./productsApiSlice";
import { Button } from "primereact/button";
import { useAddProductToBasketMutation } from "../basket/basketApiSlice";

const GetById = () => {
    const { id } = useParams();
    const { data: product = {}, isError, isLoading, error } = useGetByIdQuery(id);
    const [addProductToBasket] = useAddProductToBasketMutation();
    const navigate = useNavigate()
    
    const addToBasket = (data) => {
        addProductToBasket({ productID: data._id })
        navigate("/basket")
    }

    return (<>
        {(isError) && <p className="text-red-500">שגיאה בטעינת המוצר...</p>}
        {(isLoading) && <p className="text-blue-500">טוען מוצר...</p>}
        {(!product._id) && <p className="text-gray-500">לא נמצא מוצר</p>}

        <div className="max-w-md mx-auto p-4 bg-white shadow-lg rounded-xl">
            <img
                src={product.image}
                alt={product.name}
                className="w-full h-64 object-cover rounded-md mb-4"
            />

            <h2 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h2>
            <NavLink to={`/products/${product._id}`}>
                <p className="text-gray-600 mb-2">{product.descreption}</p>
            </NavLink>

            <p className="text-green-600 font-semibold mb-4">₪ {product.price}</p>

            <Button icon="pi pi-shopping-cart" className="p-button-rounded" onClick={() => addToBasket(product)} disabled={product.inStok === false}></Button>

        </div >
    </>
    );
};

export default GetById;
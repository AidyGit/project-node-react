// import { useState } from "react"
// import { useAddProductMutation } from "./productsApiSlice"
// import { useNavigate } from 'react-router-dom';
// import { classNames } from 'primereact/utils';
// import { DataTable } from 'primereact/datatable';
// import { Column } from 'primereact/column';
// import { Toast } from 'primereact/toast';
// import { Button } from 'primereact/button';
// import { FileUpload } from 'primereact/fileupload';
// import { Rating } from 'primereact/rating';
// import { Toolbar } from 'primereact/toolbar';
// import { InputTextarea } from 'primereact/inputtextarea';
// import { IconField } from 'primereact/iconfield';
// import { InputIcon } from 'primereact/inputicon';
// import { RadioButton } from 'primereact/radiobutton';
// import { InputNumber } from 'primereact/inputnumber';
// import { Dialog } from 'primereact/dialog';
// import { InputText } from 'primereact/inputtext';
// import { Tag } from 'primereact/tag';

// const AddProduct = () => {

//     const navigate = useNavigate()
//     const [AddNewproduct, { isError, isLoading, error }] = useAddProductMutation()
//     const [name, setName] = useState("")
//     const [descreption, setDescreption] = useState("")
//     const [price, setPrice] = useState()
//     const [image, setImage] = useState("")


//     const addproduct = (e) => {
//         e.preventDefault()
//         AddNewproduct({name,descreption,price,image})
//         navigate("/products")
//     }
//     return (
//         <form onSubmit={(e) => addproduct(e)}>
//             <label>שם מוצר </label><br></br>
//             <input type="text" value={name} onChange={(e) => setName(e.target.value)}></input><br></br>
//             <label>תאור מוצר </label><br></br>
//             <input type="text" value={descreption} onChange={(e) => setDescreption(e.target.value)}></input><br></br>
//             <label>מחיר מוצר </label><br></br>
//             <input type="number" value={price} onChange={(e) => setPrice(e.target.value)}></input><br></br>
//             <label>תמונת מוצר </label><br></br>
//             <input type="text" value={image} onChange={(e) => setImage(e.target.value)}></input><br></br>
//             <button type="submit" >הוסף מוצר </button><br></br>
//         </form>
//     )
// }
// export default AddProduct



import { useEffect, useState } from "react"
import { useAddProductMutation } from "./productsApiSlice"
import { useNavigate } from 'react-router-dom';
import { Button } from "primereact/button";
import { InputNumber } from "primereact/inputnumber";
import { InputText } from "primereact/inputtext";
import { InputTextarea } from "primereact/inputtextarea";
import { RadioButton } from 'primereact/radiobutton';
import { classNames } from 'primereact/utils';
import { Dialog } from 'primereact/dialog';
import { useLocation } from 'react-router-dom';

const AddProduct = () => {

    const location = useLocation();

    useEffect(() => {
        openNew()
    }, [location]);

    const [productDialog, setProductDialog] = useState(false);
    const [product, setProduct] = useState({
        // id: null,
        name: '',
        image: null,
        descreption: '',
        // category: null,
        price: 0,
        // quantity: 0,
        // rating: 0,
        // inventoryStatus: 'INSTOCK'
    });
    const [submitted, setSubmitted] = useState(false);

    const navigate = useNavigate()
    const [AddNewproduct, { isError, isLoading, error }] = useAddProductMutation()
    // if(isLoading) return <h2>isLoading</h2>
    // const [name, setName] = useState("")
    // const [descreption, setDescreption] = useState("")
    // const [price, setPrice] = useState()
    // const [image, setImage] = useState("")
    const openNew = () => {
        setProduct({
            name: '',
            image: null,
            descreption: '',
            // category: null,
            price: 0,
            // quantity: 0,
            // rating: 0,
            // inventoryStatus: 'INSTOCK'
        });
        setSubmitted(false);
        setProductDialog(true);
    };

    const hideDialog = () => {
        setSubmitted(false);
        setProductDialog(false);
    };

    const onInputChange = (e, name) => {
        const val = (e.target && e.target.value) || '';
        let _product = { ...product };
        _product[`${name}`] = val;
        setProduct(_product);
    };

    const onInputNumberChange = (e, name) => {
        const val = e.value || 0;
        let _product = { ...product };
        _product[`${name}`] = val;
        setProduct(_product);
    };

    const addproduct = async (product) => {
        // product.preventDefault()
        setSubmitted(true)

        // בדיקה פשוטה שהשם קיים לפני שליחה
        if (!product.name) return;
        if (!product.descreption) return;

        try {
            await AddNewproduct({
                name: product.name,
                descreption: product.descreption,
                price: product.price,
                image: product.image, // שים לב: זה צריך להיות string ולא מספר!
                // category: product.category,
                //     quantity: product.quantity,
                //     rating: product.rating,
                //     inventoryStatus: product.inventoryStatus
            }).unwrap()

            setProductDialog(false)
            navigate("/products")
        } catch (err) {
            console.error("Failed to save the product: ", err)
        }
    }
    return (
        <form>
            <Dialog visible={productDialog} style={{ width: '32rem' }} breakpoints={{ '960px': '75vw', '641px': '90vw' }} header="Product Details" modal className="p-fluid" onHide={hideDialog}>
                <div className="field">
                    <label htmlFor="name" className="font-bold">Name</label>
                    <InputText id="name" value={product.name} onChange={(e) => onInputChange(e, 'name')} required autoFocus className={classNames({ 'p-invalid': submitted && !product.name })} />
                    {submitted && !product.name && <small className="p-error">Name is required.</small>}
                </div>

                <div className="field">
                    <label htmlFor="descreption" className="font-bold">Description</label>
                    <InputTextarea id="descreption" value={product.descreption} onChange={(e) => onInputChange(e, 'descreption')} required rows={3} cols={20} />
                    {submitted && !product.name && <small className="p-error">Description is required.</small>}

                </div>

                <div className="formgrid grid">
                    <div className="field col">
                        <label htmlFor="price" className="font-bold">Price</label>
                        <InputNumber id="price" value={product.price} onValueChange={(e) => onInputNumberChange(e, 'price')} mode="currency" currency="USD" locale="en-US" />
                    </div>
                    <div className="field col">
                        <label htmlFor="image" className="font-bold">Image</label>
                        <InputText id="image" value={product.image} onChange={(e) => onInputChange(e, 'image')} />
                    </div>
                </div>

                <div className="flex justify-content-end mt-3 gap-2">
                    <Button label="Cancel" icon="pi pi-times" outlined onClick={hideDialog} />
                    {console.log("product", product)}
                    <Button label="Save" icon="pi pi-check" onClick={() => addproduct(product)} />
                </div>
            </Dialog>

        </form>
    )
}
export default AddProduct



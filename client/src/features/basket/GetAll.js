import { useDeleteAllProductMutation, useDeleteProductMutation, useGetAllQuery, useMinusOneMutation, usePlusOneMutation } from "./basketApiSlice"
import { useEffect } from 'react';
import { DataScroller } from "primereact/datascroller";
import { Rating } from "primereact/rating";
import { Button } from "primereact/button";
import UseUser from "../user/UseUser";

const GetAll = () => {
    const { data: basket = [], isLoading, isError, isSuccess, refetch } = useGetAllQuery()
    const [deletAlleproduct] = useDeleteAllProductMutation()
    const [deleteProduct] = useDeleteProductMutation()
    const [plusOne] = usePlusOneMutation()
    const [minusOne] = useMinusOneMutation()
    const [user] = UseUser()
    const [objToken] = UseUser()

    const onDelete = (productID) => {
        console.log("prosuctId: ", productID);
        deleteProduct({ productID })
    }

    useEffect(() => {
        console.log("objToken: ", objToken);
        if (objToken)
            refetch() // רענון הסל בכל כניסה של משתמש
    }, [objToken])

    const getSeverity = (product) => {
        switch (product.inventoryStatus) {
            case 'INSTOCK':
                return 'success';

            case 'LOWSTOCK':
                return 'warning';

            case 'OUTOFSTOCK':
                return 'danger';

            default:
                return null;
        }
    };

    const plus = (productID) => {
        plusOne({ productID })
    }

    const minus = (productID) => {
        minusOne({ productID })
    }
    if (isLoading) return <p>טוען...</p>;
    if (isError) return <p>אירעה שגיאה בטעינת הסל</p>;
    if (!basket || basket.length === 0 || !basket[0].products) return <p>אין מוצרים בסל</p>;

    const itemTemplate = (data) => {

        return (<>
            {(isLoading) && <p>טוען...</p>}
            {(isError) && <p>אירעה שגיאה בטעינת הסל</p>}
            <div className="col-12">
                <div className="flex flex-column xl:flex-row xl:align-items-start p-4 gap-4">
                    <img className="w-9 sm:w-16rem xl:w-10rem shadow-2 block xl:block mx-auto border-round" src={`/בשמים/${data.productID?.image}`} alt={data.name} />
                    <div className="flex flex-column lg:flex-row justify-content-between align-items-center xl:align-items-start lg:flex-1 gap-4">
                        <div className="flex flex-column align-items-center lg:align-items-start gap-3">
                            <div className="flex flex-column gap-1">
                                <div className="text-2xl font-bold text-900">{data.name}</div>
                                <div className="text-700">{data.description}</div>
                            </div>
                            <div className="flex flex-column gap-2">
                                <Rating value={data.rating} readOnly cancel={false}></Rating>
                                <span className="flex align-items-center gap-2">
                                    <i className="pi pi-tag product-category-icon"></i>
                                    <span className="font-semibold">{data.category}</span>
                                    <span className="font-semibold">count:{data.count}</span>
                                </span>
                            </div>
                        </div>
                        <div className="flex flex-row lg:flex-column align-items-center lg:align-items-end gap-4 lg:gap-2">
                            <span className="text-2xl font-semibold">${data.productID?.price}</span>
                            <Button icon="pi pi-trash" label="delete" onClick={() => { onDelete(data.productID._id) }} disabled={data.inventoryStatus === 'OUTOFSTOCK'}></Button>
                            <Button icon="pi" label="+" onClick={() => { plus(data.productID._id) }} disabled={data.inventoryStatus === 'OUTOFSTOCK'}></Button>
                            <Button icon="pi" label="-" onClick={() => { minus(data.productID._id) }} disabled={data.inventoryStatus === 'OUTOFSTOCK'}></Button>
                            {/* <AddToBasket data={product}></AddToBasket> */}
                            {/* <Tag value={data.inventoryStatus} severity={getSeverity(data)}></Tag> */}
                        </div>
                    </div>
                </div>
            </div>
        </>);
    };

    return (
        <div className="card">
            <DataScroller value={basket[0].products} itemTemplate={itemTemplate} rows={5} buffer={0.4} header="List of Products" />
            {basket[0].products.length > 0 && <Button icon="pi pi-trash" label="delete-ALL" onClick={() => { deletAlleproduct() }} ></Button>} <br></br>
            {basket[0].products.length > 0 && <span className="text-2xl font-semibold"> totalSum: ${basket[0]?.totalSum ?? 0}</span>}
        </div>
    )
}

export default GetAll

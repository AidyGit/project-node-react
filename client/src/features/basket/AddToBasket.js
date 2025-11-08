import { useNavigate } from "react-router-dom"
import { useAddProductToBasketMutation } from "./basketApiSlice"
import { useEffect } from "react";
import React, { useRef } from 'react';
import { SplitButton } from 'primereact/splitbutton';
import { Toast } from 'primereact/toast';

const AddToBasket = (data) => {
    const [addProductToBasket, { isError, isLoading, error, isSuccess }] = useAddProductToBasketMutation()
    const toast = useRef(null);
    const items = [
        {
            label: 'Update',
            icon: 'pi pi-refresh',
            command: () => {
                toast.current.show({ severity: 'success', summary: 'Updated', detail: 'Data Updated' });
            }
        },
        {
            label: 'Delete',
            icon: 'pi pi-times',
            command: () => {
                toast.current.show({ severity: 'warn', summary: 'Delete', detail: 'Data Deleted' });
            }
        },
        {
            label: 'React Website',
            icon: 'pi pi-external-link',
            command: () => {
                window.location.href = 'https://reactjs.org/';
            }
        },
        {
            label: 'Upload',
            icon: 'pi pi-upload',
            command: () => {
            }
        }
    ];
    const save = () => {
        console.log("dataaaaa", data);      
        addProductToBasket({ productID: data.data._id })
        toast.current.show({ severity: 'success', summary: 'Success', detail: 'the product add to basket' });
    };


    return (<>
        <Toast ref={toast} />
        {/* <Button icon="pi pi-shopping-cart" className="p-button-rounded" onClick={() => addToBasket(data)} disabled={data.data.inStok === false}></Button> */}
        <SplitButton icon="pi pi-shopping-cart" onClick={save} model={items} severity="success" raised />

    </>)
}
export default AddToBasket
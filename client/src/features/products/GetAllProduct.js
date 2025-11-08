import { Button } from 'primereact/button';
import { DataScroller } from 'primereact/datascroller';
import { useDeleteAllProdectMutation, useDeleteProdectMutation, useGetAllProductQuery } from "./productsApiSlice"
import AddToBasket from '../basket/AddToBasket';
import { NavLink } from 'react-router-dom';
import React, { useState, useEffect } from 'react';
import { DataView, DataViewLayoutOptions } from 'primereact/dataview';
import { Tag } from 'primereact/tag';
import { classNames } from 'primereact/utils'
import UseUser from '../user/UseUser';
import UpdateProduct from './UpdateProduct';
import { useRef } from 'react';
import { SplitButton } from 'primereact/splitbutton';
import { Toast } from 'primereact/toast';

export default function GetAllProduct() {

    const [objToken] = UseUser()
    const { data: product = [], isError, isLoading, error } = useGetAllProductQuery()
    const [deleteproduct, { isLoading: isLoading1, isError: isError1, isSuccess }] = useDeleteProdectMutation()
    const [deletAlleproduct, { isLoading: isLoading2, isError: isError2, isSuccess: isSuccess2 }] = useDeleteAllProdectMutation()
    const onDelete = (name) => {
        deleteproduct({ name })
    }
    const [count, setCount] = useState(1);
    const [layout, setLayout] = useState('grid');
    const [value, setValue] = useState(null);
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
        toast.current.show({ severity: 'success', summary: 'Success', detail: 'Data Saved' });
    };

    const getSeverity = (product) => {
        switch (product.inStok) {
            case true:
                return 'success';

            case false:
                return 'warning';

            default:
                return null;
        }
    };

    const listItem = (product, index) => {
        return (
            < div className="col-12" key={product.id} >
                <div className={classNames('flex flex-column xl:flex-row xl:align-items-start p-4 gap-4', { 'border-top-1 surface-border': index !== 0 })}>
                    <img className="w-9 sm:w-16rem xl:w-10rem shadow-2 block xl:block mx-auto border-round" src={`בשמים/${product.image}.jpg`} alt={product.name} />
                    <div className="flex flex-column sm:flex-row justify-content-between align-items-center xl:align-items-start flex-1 gap-4">
                        <div className="flex flex-column align-items-center sm:align-items-start gap-3">
                            <div className="text-2xl font-bold text-900">{product.name}</div>
                            <NavLink to={`/products/${product._id}`} className="font-semibold">{product.descreption}</NavLink>
                            <span className="text-2xl font-semibold">${product.price}</span>

                            {/* <div className="card flex justify-content-center">
                             <Rating value={value} onChange={(e) => setValue(e.value)} cancel={false} />
                            </div> */}
                            <div className="flex align-items-center gap-3">
                                <span className="flex align-items-center gap-2">
                                    <i className="pi pi-tag"></i>
                                    <span className="font-semibold">{product.category}</span>
                                    {/* <span className="count">count: {count}</span> */}
                                </span>
                                <Tag value={product.inventoryStatus} severity={getSeverity(product)}></Tag>
                            </div>
                        </div>
                        <div className="flex sm:flex-column align-items-center sm:align-items-end gap-3 sm:gap-2">
                            {/* <span className="text-2xl font-semibold">${product.price}</span> */}
                            {/* <Button label="+" onClick={() => { setCount(count => count + 1) }} disabled={product.inStok === false}></Button>
                            <Button label="-" onClick={() => { count > 1 && setCount(count => count - 1) }} disabled={product.inStok === false}></Button> */}
                            {objToken?.roles == "Admin" && <UpdateProduct data={product}></UpdateProduct>}
                            {objToken != null && <AddToBasket data={product}></AddToBasket>}
                            {objToken?.roles == "Admin" && <Button icon="pi pi-trash" className="p-button-rounded" label="delete" onClick={() => { onDelete(product.name) }} disabled={product.inStok === false}></Button>}
                            <div className="card flex justify-content-center">
                                <Toast ref={toast}></Toast>
                                <SplitButton label="Save" icon="pi pi-plus" onClick={save} model={items} />
                            </div>
                        </div>
                    </div>
                </div>
            </div >
        );
    };

    const gridItem = (product) => {
        return (
            <div className="col-12 sm:col-6 lg:col-12 xl:col-4 p-2" key={product.id}>
                <div className="p-4 border-1 surface-border surface-card border-round">
                    <div className="flex flex-wrap align-items-center justify-content-between gap-2">
                        <div className="flex align-items-center gap-2">
                            <i className="pi pi-tag"></i>
                            <span className="font-semibold">{product.category}</span>

                        </div>
                        {/* <Tag value={product.inventoryStatus} severity={getSeverity(product)}></Tag> */}
                    </div>
                    <div className="flex flex-column align-items-center gap-3 py-5">
                        <img className="w-9 shadow-2 border-round" src={`/בשמים/${product.image}`} alt={product.name} />
                        <div className="text-2xl font-bold">{product.name}</div>
                        <NavLink to={`/products/${product._id}`} className="font-semibold">{product.descreption}</NavLink>

                        {/* <div className="card flex justify-content-center">
                        <Rating value={value} onChange={(e) => setValue(e.value)} cancel={false} />
                        </div> */}
                    </div>
                    <div className="flex align-items-center justify-content-between">
                        <span className="text-2xl font-semibold">${product.price}</span>
                        {objToken?.roles == "Admin" && <Button icon="pi pi-trash" className="p-button-rounded" onClick={() => { onDelete(product.name) }} disabled={product.inStok === false}></Button>}
                        {/* <Button label="+" onClick={() => { setCount(count => count + 1) }} disabled={product.inStok === false}></Button>
                        <Button label="-" onClick={() => { count > 1 && setCount(count => count - 1) }} disabled={product.inStok === false}></Button> */}
                        {/* <span className="count">count: {count}</span> */}
                        {objToken?.roles == "Admin" && <UpdateProduct data={product}></UpdateProduct>}
                        {objToken != null && <AddToBasket data={product}></AddToBasket>}
                        {/* {objToken?.roles == "Admin" && <Button icon="" label="update" className="p-button-rounded" onClick={() => { */}
                        {/* onUpdate()
                        }} disabled={product.inStok === false}></Button>} */}
                        {/* /* <Button label="+" onClick={() => { setCount(count => count + 1) }} disabled={product.inStok === false}></Button> */}

                    </div>
                </div>
            </div>
        );
    };

    const itemTemplate = (product, layout, index) => {
        if (!product) {
            return;
        }

        if (layout === 'list') return listItem(product, index);
        else if (layout === 'grid') return gridItem(product);
    };

    const listTemplate = (products, layout) => {
        return <div className="grid grid-nogutter">{products.map((product, index) => itemTemplate(product, layout, index))}</div>;
    };

    const header = () => {
        return (
            <div className="flex justify-content-end">
                <DataViewLayoutOptions layout={layout} onChange={(e) => setLayout(e.value)} />
            </div>
        );
    };

    return (
        <div className="card">
            <DataView value={product} listTemplate={listTemplate} layout={layout} header={header()} />
            {objToken?.roles == "Admin" && <Button icon="pi pi-trash" label="delete-ALL" onClick={() => { deletAlleproduct() }} ></Button>}
        </div>
    )
}



import React, { useEffect, useState } from 'react';
import { Sidebar } from 'primereact/sidebar';
import { Button } from 'primereact/button';
import GetAll from './GetAll';
import { useLocation } from 'react-router-dom';


const SideBarBasket=()=>{
    const [visible, setVisible] = useState(false);
    const location = useLocation()
    
    useEffect(()=>{
        setVisible(true)
    },[location])
    return (
        <div className="card flex justify-content-center">
            <Sidebar visible={visible} onHide={() => setVisible(false)} className="w-full md:w-20rem lg:w-30rem">
                <h2>BASKET</h2>
                
                <GetAll ></GetAll>
            </Sidebar>
            {/* <Button icon="pi pi-arrow-right" onClick={() => setVisible(true)} /> */}
        </div>
    )

}
export default SideBarBasket
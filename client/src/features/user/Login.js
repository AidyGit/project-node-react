import { useEffect, useState } from "react";
import { useLoginMutation } from "./UserApiSlice"
import { useNavigate } from "react-router-dom";
import { setToken } from "./UserSlice";
import { useDispatch } from "react-redux";
import { React } from "react";
import { AutoComplete } from "primereact/autocomplete";
import { Button } from 'primereact/button';
import { Message } from 'primereact/message';

const Login = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const [loginFunc, { isError, isLoading, error, isSuccess, data }] = useLoginMutation();
    const [items, setItems] = useState([]);

    const [formData, setformData] = useState({})
    const [loading, setLoading] = useState(false);

    const load = () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
        }, 1000);
    };

    useEffect(() => {
        if (isSuccess) {
            dispatch(setToken({ token: data.accessToken }))
            navigate("/products")
        }

    }, [isSuccess])

    const handelChange = (e) => {
        const { name, value } = e.target
        console.log("name", name);
        console.log("value", value);
        console.log("formData", formData);
        setformData({
            ...formData,
            [name]: value
        })
    }

    const handelSubmit = (e) => {
        e.preventDefault();
        loginFunc(formData)
    }

    return (
        <>
            {isError && <Message severity="error" text="Error: Please check that your login details are correct and try again." />}
            
            <h1>exist user?</h1>
            <br></br><br></br>
            <form onSubmit={(e) => { handelSubmit(e) }}>
                <div className="card flex justify-content-center">
                    <span className="p-float-label">
                        <AutoComplete inputId="ac" type="text" required="true" value={formData.userName} suggestions={items} name="userName" onChange={(e) => handelChange(e)} />
                        <label htmlFor="ac">user name</label>
                    </span>
                </div><br></br><br></br>
                <div className="card flex justify-content-center">
                    <span className="p-float-label">
                        <AutoComplete inputId="ac" type="password" required="true" value={formData.password} suggestions={items} name="password" onChange={(e) => handelChange(e)} />
                        <label htmlFor="ac">password</label>
                    </span>
                </div>

                <br></br><br></br>

                <div className="card flex flex-wrap justify-content-center gap-3">
                    <Button label="Login" icon="pi pi-check" iconPos="right" />
                </div>
            </form>
        </>
    )
}

export default Login
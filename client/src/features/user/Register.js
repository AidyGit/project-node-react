import { useEffect, useState } from "react"
import { useRegisterMutation } from "./UserApiSlice"
import { useNavigate } from "react-router-dom"
import { AutoComplete } from "primereact/autocomplete";
import { Button } from 'primereact/button';
import { Message } from 'primereact/message';

const Register = () => {

    const navigate = useNavigate();
    const [register, { isError, isLoading, isSuccess, error }] = useRegisterMutation()

    useEffect(() => {
        if (isSuccess) {
            setTimeout(() => navigate("/login"), 1500); // אחרי 2 שניות
        }
    }, [isSuccess]);

    const [formData, setFormData] = useState({
        userName: "",
        password: "",
        name: "",
        phone: "",
        email: ""

    })
    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData({
            ...formData,
            [name]: value
        })
    }
    const handleSubmit = (e) => {
        e.preventDefault();
        register(formData)
        { (isSuccess) && (<h1>נרשמת בהצלחה</h1>) }
    }
    return (

        <>
            {
                isError && <Message severity="error" text="Error: Please check that your login details are correct and try again." />
            }
            {isError && JSON.stringify(error)}
            {(isLoading) && <p>טוען...</p>}
            {(isSuccess) && (<h1>נרשמת בהצלחה</h1>)}
            <h1>New user?</h1>

            <form onSubmit={(e) => { handleSubmit(e) }}>


                <br></br><br></br>
                <div className="card flex justify-content-center">
                    <span className="p-float-label">
                        <AutoComplete inputId="ac" type="text" required="true" value={formData.userName} name="userName" onChange={(e) => handleChange(e)} />
                        <label htmlFor="ac">user name</label>
                    </span>
                </div><br></br><br></br>

                <div className="card flex justify-content-center">
                    <span className="p-float-label">
                        <AutoComplete inputId="ac" type="password" required="true" value={formData.password} name="password" onChange={(e) => handleChange(e)} />
                        <label htmlFor="ac">password</label>
                    </span>
                </div><br></br><br></br>

                <div className="card flex justify-content-center">
                    <span className="p-float-label">
                        <AutoComplete inputId="ac" type="text" required="true" value={formData.name} name="name" onChange={(e) => handleChange(e)} />
                        <label htmlFor="ac">name</label>
                    </span>
                </div><br></br><br></br>

                <div className="card flex justify-content-center">
                    <span className="p-float-label">
                        <AutoComplete inputId="ac" type="text" value={formData.phone} name="phone" onChange={(e) => handleChange(e)} />
                        <label htmlFor="ac">phone number</label>
                    </span>
                </div><br></br><br></br>

                <div className="card flex justify-content-center">
                    <span className="p-float-label">
                        <AutoComplete inputId="ac" type="email" value={formData.email} name="email" onChange={(e) => handleChange(e)} />
                        <label htmlFor="ac">email</label>
                    </span>
                </div><br></br><br></br>
                <div className="card flex justify-content-center">
                    <Button label="Registe" type="submit" />
                </div>
            </form>
        </>

    )
}

export default Register
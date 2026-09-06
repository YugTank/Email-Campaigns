import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";

function Register(){

    const[name, setName]=useState("");
    const[email, setEmail]=useState("");
    const[password, setPassword]=useState("");
    
    const navigate=useNavigate();

    const handleSubmit=async(e)=>{
        e.preventDefault();
        try{
            await api.post("/auth/register", {name, email, password});
            navigate("/");
        }
        catch(error){
            alert(error.response?.data?.message || "Registration failed");
        }
    }
    return(
        <main className="auth-page">
            <section className="panel auth-panel">
            <h1>Create account</h1>
            <p>Set up your MailFlow workspace.</p>
            <form className="auth-form" onSubmit={handleSubmit}>
                <label className="field">Name<input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                /></label>
                <label className="field">Email address<input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                /></label>
                <label className="field">Password<input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                /></label>
                <button className="button button-primary" type="submit">Register</button>
            </form>
            <p className="auth-switch">
                Already registered? <Link to="/">Login</Link>
            </p>
            </section>
        </main>
    )
}

export default Register;

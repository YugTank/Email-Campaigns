import { useState } from "react"
import { Link, useNavigate } from "react-router-dom";
import api from "../api";

function Login(){

    const [email, setEmail]=useState("");
    const [password, setPassword]=useState("");
    const navigate=useNavigate();

    const handleSubmit= async (e)=>{
        e.preventDefault();

        try{
            const response=await api.post("/auth/login", {
                email, password
            })

            localStorage.setItem("token", response.data.token);
            navigate("/dashboard");
        }
        catch(error){
            alert(error.response?.data?.message || "Login failed");
        }
    }
    return(
        <main className="auth-page">
            <section className="panel auth-panel">
            <h1>Welcome back</h1>
            <p>Sign in to manage your email campaigns.</p>
            <form className="auth-form" onSubmit={handleSubmit}>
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
                <button className="button button-primary" type="submit">Login</button>
            </form>
            <p className="auth-switch">
                Don't have an account? <Link to="/register">Register</Link>
            </p>
            </section>
        </main>

    )
}

export default Login;

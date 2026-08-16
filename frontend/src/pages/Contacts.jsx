import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../api";

function Contact(){

    const [contacts,setContacts]=useState([]);
    const [name, setName]=useState("");
    const [email, setEmail]=useState("");

    const fetchContacts=async()=>{
        try{
            const response=await api.get("/contacts");
            setContacts(response.data);

        }
        catch(error){
            console.log(error);
        }
    }

    useEffect(()=>{
        fetchContacts();
    },[]);

    const addContact=async (e)=>{
        e.preventDefault();
        try{
            await api.post("/contacts", {name, email});

            setName("");
            setEmail("");

            fetchContacts();
        }
        catch(error){
            console.log(error);
        }
    }

    const deleteContact = async (id) => {
        try {
            await api.delete(`/contacts/${id}`);
            fetchContacts();
        } catch (error) {
            console.log(error);
        }
    };
    return(
        <div className="app-page">
            <Navbar />
            <main className="page-content">
            <div className="page-heading"><h1>Contacts</h1><p>Manage the recipients for your campaigns.</p></div>
            <form className="panel form-panel form-grid" onSubmit={addContact}>
                <label className="field">Name<input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                /></label>
                <label className="field">Email address<input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                /></label>
                <button className="button button-primary" type="submit">Add Contact</button>
            </form>
            <section className="panel table-panel"><table className="data-table"><thead><tr><th>Name</th><th>Email address</th><th></th></tr></thead><tbody>
                {contacts.length ? contacts.map((contact) => (<tr key={contact._id}><td>{contact.name}</td><td className="muted">{contact.email}</td><td><div className="actions"><button className="button button-danger" onClick={() => deleteContact(contact._id)}>Delete</button></div></td></tr>)) : <tr><td className="empty-row" colSpan="3">No contacts added yet.</td></tr>}
            </tbody></table></section>
            </main>
        </div>
    )
}

export default Contact;

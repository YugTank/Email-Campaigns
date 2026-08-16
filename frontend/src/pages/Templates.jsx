import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../api";

function Templates() {

    const [templates, setTemplates] = useState([]);

    const [title, setTitle] = useState("");
    const [subject, setSubject] = useState("");
    const [body, setBody] = useState("");

    const fetchTemplates = async () => {
        try {
            const response = await api.get("/templates");
            setTemplates(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchTemplates();
    }, []);

    const addTemplate = async (e) => {
        e.preventDefault();

        try {

            await api.post("/templates", {
                title,
                subject,
                body
            });

            setTitle("");
            setSubject("");
            setBody("");

            fetchTemplates();

        } catch (error) {
            console.log(error);
        }
    };

    const deleteTemplate = async (id) => {
        try {

            await api.delete(`/templates/${id}`);

            fetchTemplates();

        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="app-page">
            <Navbar />
            <main className="page-content">
            <div className="page-heading"><h1>Templates</h1><p>Create reusable messages for your email campaigns.</p></div>
            <form className="panel form-panel form-grid compact-form" onSubmit={addTemplate}>
                <label className="field">Template title<input
                    type="text"
                    placeholder="Template Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                /></label>
                <label className="field">Subject<input
                    type="text"
                    placeholder="Subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                /></label>
                <label className="field field-span">Email body<textarea
                    placeholder="Email Body"
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                /></label>
                <div className="form-actions"><button className="button button-primary" type="submit">Add Template</button></div>
            </form>
            <section className="panel table-panel"><table className="data-table"><thead><tr><th>Template</th><th>Subject</th><th>Message</th><th></th></tr></thead><tbody>
            {templates.length ? templates.map((template) => (<tr key={template._id}><td>{template.title}</td><td>{template.subject}</td><td className="muted">{template.body}</td><td><div className="actions"><button className="button button-danger" onClick={() => deleteTemplate(template._id)}>Delete</button></div></td></tr>)) : <tr><td className="empty-row" colSpan="4">No templates created yet.</td></tr>}
            </tbody></table></section>
            </main>
        </div>
    );
}

export default Templates;

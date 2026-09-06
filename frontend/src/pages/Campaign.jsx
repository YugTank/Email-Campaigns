import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../api";

function Campaigns() {

    const [campaigns, setCampaigns] = useState([]);
    const [templates, setTemplates] = useState([]);
    const [contacts, setContacts] = useState([]);

    const [name, setName] = useState("");
    const [template, setTemplate] = useState("");
    const [selectedContacts, setSelectedContacts] = useState([]);
    const [scheduledAt, setScheduledAt] = useState("");

    const fetchData = async () => {
        try {

            const campaignRes = await api.get("/campaigns");
            const templateRes = await api.get("/templates");
            const contactRes = await api.get("/contacts");

            setCampaigns(campaignRes.data);
            setTemplates(templateRes.data);
            setContacts(contactRes.data);

        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const createCampaign = async (e) => {
        e.preventDefault();

        try {

            await api.post("/campaigns", {
                name,
                template,
                contacts: selectedContacts,
                scheduledAt
            });

            setName("");
            setTemplate("");
            setSelectedContacts([]);
            setScheduledAt("");

            fetchData();

        } catch (error) {
            console.log(error);
        }
    };

    const deleteCampaign = async (id) => {

        await api.delete(`/campaigns/${id}`);

        fetchData();
    };

    return (
        <div className="app-page">
            <Navbar />
            <main className="page-content">
            <div className="page-heading"><h1>Campaigns</h1><p>Schedule email deliveries to your selected contacts.</p></div>
            <form className="panel form-panel form-grid compact-form campaign-form" onSubmit={createCampaign}>
                <label className="field">Campaign name<input
                    type="text"
                    placeholder="Campaign Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                /></label>
                <label className="field">Template<select
                    value={template}
                    onChange={(e) => setTemplate(e.target.value)}
                    required
                >

                    <option value="">Select Template</option>

                    {templates.map((t) => (
                        <option key={t._id} value={t._id}>
                            {t.title}
                        </option>
                    ))}

                </select></label>
                <div className="field"><span>Recipients</span><div className="recipient-list">
                    {contacts.length ? contacts.map((c) => (<label className="recipient-option" key={c._id}>
                        <input
                            type="checkbox"
                            checked={selectedContacts.includes(c._id)}
                            onChange={(e) => setSelectedContacts((current) => e.target.checked ? [...current, c._id] : current.filter((id) => id !== c._id))}
                        />
                        <span>{c.name} <span className="recipient-email">{c.email}</span></span>
                    </label>)) : <span className="recipient-email">No contacts available.</span>}
                </div></div>
                <label className="field">Schedule<input
                    type="datetime-local"
                    value={scheduledAt}
                    onChange={(e) => setScheduledAt(e.target.value)}
                /></label>
                <div className="form-actions"><button className="button button-primary" type="submit">Create Campaign</button></div>
            </form>
            <section className="panel table-panel"><table className="data-table"><thead><tr><th>Campaign</th><th>Status</th><th>Scheduled for</th><th></th></tr></thead><tbody>
            {campaigns.length ? campaigns.map((campaign) => (<tr key={campaign._id}><td>{campaign.name}</td><td><span className={`status status-${campaign.status?.toLowerCase()}`}>{campaign.status}</span></td><td className="muted">{new Date(campaign.scheduledAt).toLocaleString()}</td><td><div className="actions"><button className="button button-danger" onClick={() => deleteCampaign(campaign._id)}>Delete</button></div></td></tr>)) : <tr><td className="empty-row" colSpan="4">No campaigns scheduled yet.</td></tr>}
            </tbody></table></section>
            </main>
        </div>
    );
}

export default Campaigns;

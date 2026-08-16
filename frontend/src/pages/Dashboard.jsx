import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../api";

function Dashboard() {
    const [data, setData] = useState({ contacts: [], templates: [], campaigns: [], logs: [] });

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const [contacts, templates, campaigns, logs] = await Promise.all([
                    api.get("/contacts"),
                    api.get("/templates"),
                    api.get("/campaigns"),
                    api.get("/logs")
                ]);

                setData({
                    contacts: contacts.data,
                    templates: templates.data,
                    campaigns: campaigns.data,
                    logs: logs.data
                });
            } catch (error) {
                console.log(error);
            }
        };

        fetchDashboard();
    }, []);

    const recentCampaigns = [...data.campaigns]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5);
    const recentLogs = data.logs.slice(0, 5);
    const emailsSent = data.logs.filter((log) => log.status === "Success").length;

    return (
        <div className="app-page">
            <Navbar />
            <main className="page-content">
                <div className="page-heading"><h1>Dashboard</h1><p>Overview of your email campaign workspace.</p></div>
                <section className="stats">
                    <div className="panel stat"><div className="stat-label">Total contacts</div><div className="stat-value stat-accent">{data.contacts.length}</div></div>
                    <div className="panel stat"><div className="stat-label">Total templates</div><div className="stat-value">{data.templates.length}</div></div>
                    <div className="panel stat"><div className="stat-label">Total campaigns</div><div className="stat-value">{data.campaigns.length}</div></div>
                    <div className="panel stat"><div className="stat-label">Emails sent</div><div className="stat-value">{emailsSent}</div></div>
                </section>

                <section className="dashboard-section">
                    <h2>Recent Campaigns</h2>
                    <div className="panel table-panel"><table className="data-table"><thead><tr><th>Campaign</th><th>Status</th><th>Scheduled for</th></tr></thead><tbody>
                    {recentCampaigns.length ? recentCampaigns.map((campaign) => <tr key={campaign._id}><td>{campaign.name}</td><td><span className={`status status-${campaign.status?.toLowerCase()}`}>{campaign.status}</span></td><td className="muted">{campaign.scheduledAt ? new Date(campaign.scheduledAt).toLocaleString() : "—"}</td></tr>) : <tr><td className="empty-row" colSpan="3">No campaigns created yet.</td></tr>}
                    </tbody></table></div>
                </section>

                <section className="dashboard-section">
                    <h2>Recent Email Activity</h2>
                    <div className="panel table-panel"><table className="data-table"><thead><tr><th>Recipient</th><th>Campaign</th><th>Status</th><th>Details</th></tr></thead><tbody>
                    {recentLogs.length ? recentLogs.map((log) => <tr key={log._id}><td>{log.contact?.email || "—"}</td><td className="muted">{log.campaign?.name || "—"}</td><td><span className={`status status-${log.status?.toLowerCase()}`}>{log.status}</span></td><td className="muted">{log.message}</td></tr>) : <tr><td className="empty-row" colSpan="4">No email activity yet.</td></tr>}
                    </tbody></table></div>
                </section>
            </main>
        </div>
    );
}

export default Dashboard;

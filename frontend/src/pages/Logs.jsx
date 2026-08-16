import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../api";

function Logs() {

    const [logs, setLogs] = useState([]);

    useEffect(() => {

        const fetchLogs = async () => {
            const response = await api.get("/logs");
            setLogs(response.data);
        };

        fetchLogs();

    }, []);

    return (
        <div className="app-page">
            <Navbar />
            <main className="page-content">
            <div className="page-heading"><h1>Email logs</h1><p>Review delivery status for every campaign recipient.</p></div>
            <section className="panel table-panel"><table className="data-table"><thead><tr><th>Campaign</th><th>Recipient</th><th>Status</th><th>Details</th></tr></thead><tbody>
            {logs.length ? logs.map((log) => (<tr key={log._id}><td>{log.campaign?.name || "—"}</td><td className="muted">{log.contact?.email || "—"}</td><td><span className={`status status-${log.status?.toLowerCase()}`}>{log.status}</span></td><td className="muted">{log.message}</td></tr>)) : <tr><td className="empty-row" colSpan="4">No delivery logs yet.</td></tr>}
            </tbody></table></section>
            </main>
        </div>
    );
}

export default Logs;

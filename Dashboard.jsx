import { BarChart, Bar, XAxis, YAxis, Tooltip, Cell, ResponsiveContainer } from "recharts";
const color = { healthy: "#3de0ff", low: "#ffb347", critical: "#ff5c7a" };
export default function Dashboard({ data }) {
  const alerts = data.filter((d) => d.status !== "healthy");
  return (<section id="inventory" className="dash"><h2>Live inventory</h2>
    <div className="dash-grid">
      <div className="panel"><h3>Days of stock left</h3>
        <ResponsiveContainer width="100%" height={260}><BarChart data={data}><XAxis dataKey="name" tick={{ fill: "#8fa6c7", fontSize: 11 }} tickFormatter={(n) => n.split(" ")[0]} /><YAxis tick={{ fill: "#8fa6c7" }} />
          <Tooltip contentStyle={{ background: "#0b1a33", border: "1px solid #1d3b63" }} /><Bar dataKey="daysLeft" radius={[4, 4, 0, 0]}>{data.map((d) => <Cell key={d.id} fill={color[d.status]} />)}</Bar></BarChart></ResponsiveContainer></div>
      <div className="panel"><h3>Reorder suggestions</h3>
        {alerts.length === 0 ? <p className="muted">Every product is above its reorder level.</p> :
          <ul className="alerts">{alerts.map((a) => <li key={a.id}><span className={"dot " + a.status} /><b>{a.name}</b><span>{a.stock} left · order {a.suggestReorder}</span></li>)}</ul>}</div>
    </div></section>);
}

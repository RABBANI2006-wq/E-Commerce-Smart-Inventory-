import { useState, useRef, useEffect } from "react"; import { chatReply } from "./demoData.js";
export default function Chatbot({ demo, products }) {
  const [open, setOpen] = useState(false); const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState([{ from: "bot", text: "Hi! I’m StockBot. Ask about stock, prices or what’s running low." }]); const end = useRef();
  useEffect(() => end.current?.scrollIntoView({ behavior: "smooth" }), [msgs, open]);
  const send = async (text) => {
    if (!text.trim()) return; setMsgs((m) => [...m, { from: "me", text }]); setInput("");
    if (demo) { setMsgs((m) => [...m, { from: "bot", text: chatReply(text, products) }]); return; }
    try {
      const r = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message: text }) });
      const data = await r.json();
      setMsgs((m) => [...m, { from: "bot", text: data.reply }]);
    } catch { setMsgs((m) => [...m, { from: "bot", text: chatReply(text, products) }]); }
  };
  return (<div className="chat">
    {open && (<div className="chat-box" role="dialog" aria-label="StockBot">
      <div className="chat-log">{msgs.map((m, i) => <p key={i} className={m.from}>{m.text}</p>)}<div ref={end} /></div>
      <div className="chips">{["What’s running low?", "Price of milk", "Top seller"].map((c) => <button key={c} onClick={() => send(c)}>{c}</button>)}</div>
      <div className="chat-in"><input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send(input)} placeholder="Ask StockBot" /><button onClick={() => send(input)}>Send</button></div>
    </div>)}
    <button className="fab" onClick={() => setOpen(!open)} aria-expanded={open}>{open ? "Close" : "Ask StockBot"}</button></div>);
}

import { useState } from "react";

export default function ContactForm() {
  const [data, setData] = useState({ name:"", email:"", date:"" });
  const [error, setError] = useState("");

  const submit = () => {
    if (!data.name || !data.email) return setError("Required fields missing");
    if (new Date(data.date) < new Date()) return setError("Past date not allowed");
    console.log(data);
    setData({ name:"", email:"", date:"" });
    setError("");
  };

  return (
    <div className="container">
      <input className="form-control m-2" placeholder="Name"
        value={data.name} onChange={e=>setData({...data,name:e.target.value})}/>
      <input className="form-control m-2" placeholder="Email"
        value={data.email} onChange={e=>setData({...data,email:e.target.value})}/>
      <input type="date" className="form-control m-2"
        value={data.date} onChange={e=>setData({...data,date:e.target.value})}/>
      {error && <p className="text-danger">{error}</p>}
      <button className="btn btn-success" onClick={submit}>Submit</button>
    </div>
  );
}

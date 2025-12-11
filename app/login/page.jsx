// app/login/page.jsx
"use client";
import { useState } from "react";
import API from "../lib/api";
import { saveUser } from "../lib/auth";
import { useRouter } from "next/navigation";

export default function LoginPage(){
  const router = useRouter();
  const [form,setForm] = useState({email:"", password:""});
  const [err,setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault(); setErr("");
    try {
      const res = await API.post("/users/login", form);
      saveUser(res.data);
      router.push("/dashboard");
    } catch (error) {
      setErr(error.response?.data || "Login failed");
    }
  };

  return (
    <div className="card" style={{maxWidth:520, margin:"40px auto"}}>
      <h2 className="h1">Login</h2>
      <p className="sub">Access your personalized B12 tracker</p>

      {err && <div className="card" style={{background:"#fff0f0", color:"#b91c1c"}}>{err}</div>}

      <form style={{marginTop:16}} onSubmit={submit}>
        <div className="formRow">
          <label className="formLabel">Email</label>
          <input className="formInput" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
        </div>
        <div className="formRow">
          <label className="formLabel">Password</label>
          <input type="password" className="formInput" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
        </div>

        <button className="button" type="submit">Login</button>
        <div style={{marginTop:10}} className="small">Don't have an account? <a href="/register">Sign up</a></div>
      </form>
    </div>
  );
}

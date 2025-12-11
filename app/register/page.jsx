// app/register/page.jsx
"use client";
import { useState } from "react";
import API from "../lib/api";
import { saveUser } from "../lib/auth";
import { useRouter } from "next/navigation";

export default function RegisterPage(){
  const router = useRouter();
  const [form,setForm]=useState({name:"", email:"", password:""});
  const [err,setErr]=useState("");

  const submit = async (e) => {
    e.preventDefault(); setErr("");
    try {
      const res = await API.post("/users/register", form);
      saveUser(res.data);
      router.push("/dashboard");
    } catch (error) {
      setErr(error.response?.data || "Registration failed");
    }
  };

  return (
    <div className="card" style={{maxWidth:520, margin:"40px auto"}}>
      <h2 className="h1">Create Account</h2>
      <p className="sub">Start tracking your B12 health</p>

      {err && <div className="card" style={{background:"#fff7ed", color:"#92400e"}}>{err}</div>}

      <form style={{marginTop:16}} onSubmit={submit}>
        <div className="formRow">
          <label className="formLabel">Full name</label>
          <input className="formInput" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
        </div>
        <div className="formRow">
          <label className="formLabel">Email</label>
          <input className="formInput" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
        </div>
        <div className="formRow">
          <label className="formLabel">Password</label>
          <input type="password" className="formInput" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
        </div>

        <button className="button" type="submit">Register</button>
      </form>
    </div>
  );
}

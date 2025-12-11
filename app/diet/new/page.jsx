// app/diet/new/page.jsx
"use client";
import { useState } from "react";
import API from "../../lib/api";
import { getUser } from "../../lib/auth";
import { useRouter } from "next/navigation";

export default function NewDiet(){
  const router = useRouter();
  const user = getUser(); if(!user){ router.push("/login"); return null; }

  const [food,setFood]=useState("");
  const [quantity,setQuantity]=useState("");
  const [b12,setB12]=useState("");

  const submit = async (e) => {
    e.preventDefault();
    await API.post("/diet", {
      userId: user.userId,
      foodItem: food,
      quantity,
      vitaminB12Value: b12 ? parseFloat(b12) : 0,
      date: new Date().toISOString().split("T")[0]
    });
    router.push("/diet/history");
  };

  return (
    <div className="card" style={{maxWidth:720, margin:"20px auto"}}>
      <h2>Log Diet</h2>
      <form onSubmit={submit}>
        <div className="formRow"><label className="formLabel">Food Item</label><input className="formInput" value={food} onChange={e=>setFood(e.target.value)} /></div>
        <div className="formRow"><label className="formLabel">Quantity</label><input className="formInput" value={quantity} onChange={e=>setQuantity(e.target.value)} /></div>
        <div className="formRow"><label className="formLabel">Vitamin B12 (µg)</label><input className="formInput" type="number" value={b12} onChange={e=>setB12(e.target.value)} /></div>
        <button className="button" type="submit">Save Diet</button>
      </form>
    </div>
  );
}

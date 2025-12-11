"use client";
import React from "react";

export default function FormInput({ label, name, value, onChange, type="text" }) {
  return (
    <div style={{ marginBottom: 12 }}>
      <label style={{display:"block", marginBottom:6}}>{label}</label>
      <input
        name={name}
        value={value}
        onChange={onChange}
        type={type}
        style={{ width:"100%", padding:8, borderRadius:6, border:"1px solid #ccc" }}
      />
    </div>
  );
}

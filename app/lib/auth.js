// lib/auth.js
export function saveUser(user){ if(typeof window !== "undefined") localStorage.setItem("user", JSON.stringify(user)); }
export function getUser(){ if(typeof window === "undefined") return null; return JSON.parse(localStorage.getItem("user") || "null"); }
export function logout(){ if(typeof window !== "undefined") localStorage.removeItem("user"); }

// Set this to your Render backend URL after deploy
const BASE = "https://YOUR-RENDER-APP.onrender.com";
let token = localStorage.getItem("jwt") || "";

function headers(auth=false){
  const h = { "Content-Type":"application/json" };
  if(auth && token) h["Authorization"] = "Bearer " + token;
  return h;
}

document.getElementById("signup").onclick = async () => {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const r = await fetch(`${BASE}/auth/signup`, {method:"POST", headers:headers(), body:JSON.stringify({username,password})});
  const j = await r.json();
  if(r.ok){ token = j.token; localStorage.setItem("jwt", token); document.getElementById("status").textContent = "Signed up ✓"; }
  else document.getElementById("status").textContent = j.detail || "Error";
};

document.getElementById("login").onclick = async () => {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const r = await fetch(`${BASE}/auth/login`, {method:"POST", headers:headers(), body:JSON.stringify({username,password})});
  const j = await r.json();
  if(r.ok){ token = j.token; localStorage.setItem("jwt", token); document.getElementById("status").textContent = "Logged in ✓"; }
  else document.getElementById("status").textContent = j.detail || "Error";
};

document.getElementById("send").onclick = async () => {
  const message = document.getElementById("msg").value.trim();
  const r = await fetch(`${BASE}/chat`, { method:"POST", headers:headers(true), body:JSON.stringify({message}) });
  const j = await r.json();
  document.getElementById("out").textContent = r.ok ? j.reply : (j.detail || "Error");
};

document.getElementById("analyze").onclick = async () => {
  const prompt = document.getElementById("prompt").value.trim() || "Describe this image.";
  const file = document.getElementById("image").files[0];
  if(!file) return alert("Pick an image first");
  const fd = new FormData();
  fd.append("prompt", prompt);
  fd.append("image", file);
  const r = await fetch(`${BASE}/vision`, { method:"POST", headers:{ "Authorization":"Bearer " + token }, body: fd });
  const t = await r.text();
  document.getElementById("vout").textContent = r.ok ? t : t;
};

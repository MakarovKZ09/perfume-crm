import React, { useState, useEffect } from "react";

export default function App() {
  const [tab, setTab] = useState("sales");
  const [products, setProducts] = useState([]);
  const [activeShift, setActiveShift] = useState(null);

  const fetchData = async () => {
    const pRes = await fetch("http://localhost:8000/products/");
    const pData = await pRes.json();
    setProducts(pData);
    
    const sRes = await fetch("http://localhost:8000/shifts/active/");
    if (sRes.ok) setActiveShift(await sRes.json());
  };

  useEffect(() => { fetchData(); }, []);

  return (
    <div style={{ padding: "20px", background: "#0a1416", color: "#fff", minHeight: "100vh" }}>
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <button onClick={() => setTab("sales")}>Продажи</button>
        <button onClick={() => setTab("stock")}>Склад</button>
        <button onClick={() => setTab("shift")}>Смена</button>
      </div>

      {tab === "stock" && (
        <div>
          <h2>Склад</h2>
          {products.map(p => (
            <div key={p.id} style={{ padding: "10px", borderBottom: "1px solid #333" }}>
              {p.brand} {p.name} — {p.stock_ml} мл 
              {p.stock_ml <= p.min_stock_ml && <span style={{ color: "red" }}> ⚠️ СРОЧНО ЗАКАЗАТЬ</span>}
            </div>
          ))}
        </div>
      )}

      {tab === "shift" && (
        <div>
          <h2>Управление сменой</h2>
          {activeShift ? (
            <p>Смена открыта: {new Date(activeShift.opened_at).toLocaleString()}</p>
          ) : (
            <p>Смена закрыта</p>
          )}
        </div>
      )}
      
      {tab === "sales" && <div><h2>Интерфейс продаж</h2></div>}
    </div>
  );
}

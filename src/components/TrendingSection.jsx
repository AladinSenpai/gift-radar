import { useState } from "react";
import { DB, TRENDING_IDS, buildAmzUrl } from "../data";

const FILTERS = [
  { key: 'All', label: '🌟 All' },
  { key: 'Tech', label: '💻 Tech' },
  { key: 'Pets', label: '🐾 Pets' },
  { key: 'Home', label: '🏡 Home' },
  { key: 'Cooking', label: '🍳 Cooking' },
];

export default function TrendingSection() {
  const [active, setActive] = useState('All');

  const ids = TRENDING_IDS[active];
  const products = ids.map(id => DB.find(x => x.id === id));

  return (
    <section className="trending-section">
      <div className="trending-header">
        <h2>Top Trending Gifts</h2>
        <div className="category-pills">
          {FILTERS.map(f => (
            <button
              key={f.key}
              className={`cat-pill${active === f.key ? ' active' : ''}`}
              onClick={() => setActive(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>
      <div className="trending-grid" style={{ opacity: 1 }}>
        {products.map(p => (
          <div key={p.id} className="card trending-card">
            <div className="trending-icon"><i className={`fa-solid ${p.icon}`}></i></div>
            <div className="trending-title">{p.title}</div>
            <div className="trending-price">${p.price}</div>
            <a href={buildAmzUrl(p.query)} target="_blank" rel="noreferrer"
              className="btn btn-primary trending-btn">Shop Now</a>
          </div>
        ))}
      </div>
    </section>
  );
}

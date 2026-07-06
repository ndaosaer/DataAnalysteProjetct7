import React, { useState } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell, PieChart, Pie, Legend
} from 'recharts';

const COLORS = {
  primary: '#1F4E79', secondary: '#2E86C1', light: '#5DADE2', pale: '#85C1E9',
  green: '#1E8449', red: '#C0392B', bg: '#F5F6FA', ink: '#1F1F1F', gray: '#8C8C8C'
};

// ---------- DATA (aggregated from Global_Superstore.csv) ----------
const monthlyData = [
  { month: 'Jan', sales: 354914 }, { month: 'Fév', sales: 330084 }, { month: 'Mar', sales: 247734 },
  { month: 'Avr', sales: 269354 }, { month: 'Mai', sales: 392632 }, { month: 'Jun', sales: 315154 },
  { month: 'Jul', sales: 320333 }, { month: 'Aoû', sales: 267172 }, { month: 'Sep', sales: 259825 },
  { month: 'Oct', sales: 338850 }, { month: 'Nov', sales: 305748 }, { month: 'Déc', sales: 368648 },
];

const categoryData = [
  { name: 'Furniture', sales: 7913694, profit: 1427664 },
  { name: 'Technology', sales: 5683369, profit: 1013441 },
  { name: 'Office Supplies', sales: 1709356, profit: 293945 },
];

const subCategoryData = [
  { name: 'Chairs', sales: 2192492, profit: 394809, margin: 18.0, qty: 3817, category: 'Furniture' },
  { name: 'Furnishings', sales: 1969362, profit: 351700, margin: 17.9, qty: 3724, category: 'Furniture' },
  { name: 'Tables', sales: 1911784, profit: 350091, margin: 18.3, qty: 3603, category: 'Furniture' },
  { name: 'Bookcases', sales: 1840056, profit: 331065, margin: 18.0, qty: 3287, category: 'Furniture' },
  { name: 'Phones', sales: 1481417, profit: 257304, margin: 17.4, qty: 3565, category: 'Technology' },
  { name: 'Copiers', sales: 1453476, profit: 261040, margin: 18.0, qty: 3315, category: 'Technology' },
  { name: 'Machines', sales: 1432549, profit: 268575, margin: 18.7, qty: 3450, category: 'Technology' },
  { name: 'Accessories', sales: 1315928, profit: 226522, margin: 17.2, qty: 3392, category: 'Technology' },
  { name: 'Storage', sales: 230223, profit: 39991, margin: 17.4, qty: 5493, category: 'Office Supplies' },
  { name: 'Fasteners', sales: 225039, profit: 40235, margin: 17.9, qty: 5368, category: 'Office Supplies' },
  { name: 'Supplies', sales: 224529, profit: 39932, margin: 17.8, qty: 5516, category: 'Office Supplies' },
  { name: 'Art', sales: 216545, profit: 38031, margin: 17.6, qty: 4958, category: 'Office Supplies' },
  { name: 'Envelopes', sales: 216185, profit: 34816, margin: 16.1, qty: 5385, category: 'Office Supplies' },
  { name: 'Binders', sales: 202096, profit: 33587, margin: 16.6, qty: 5087, category: 'Office Supplies' },
  { name: 'Labels', sales: 201512, profit: 33346, margin: 16.5, qty: 4936, category: 'Office Supplies' },
  { name: 'Paper', sales: 193225, profit: 34007, margin: 17.6, qty: 4975, category: 'Office Supplies' },
];

const segmentData = [
  { name: 'Consumer', sales: 8057279, profit: 1400639, orders: 5191, customers: 798 },
  { name: 'Corporate', sales: 4428394, profit: 815607, orders: 2967, customers: 781 },
  { name: 'Home Office', sales: 2820745, profit: 518805, orders: 1836, customers: 728 },
];

const topCustomers = [
  { name: 'Client 17', sales: 94918 }, { name: 'Client 713', sales: 69797 },
  { name: 'Client 515', sales: 63064 }, { name: 'Client 775', sales: 58942 },
  { name: 'Client 42', sales: 56296 }, { name: 'Client 372', sales: 53408 },
  { name: 'Client 427', sales: 53184 }, { name: 'Client 492', sales: 53098 },
  { name: 'Client 766', sales: 52175 }, { name: 'Client 282', sales: 51926 },
];

const shipModeData = [
  { name: 'Standard Class', sales: 9062156 }, { name: 'Second Class', sales: 3100539 },
  { name: 'First Class', sales: 2477542 }, { name: 'Same Day', sales: 666181 },
];

const regionSummary = [
  { name: 'West', sales: 4952740, profit: 847802, orders: 3220, margin: 17.1 },
  { name: 'East', sales: 4195130, profit: 772698, orders: 2793, margin: 18.4 },
  { name: 'Central', sales: 3573703, profit: 632444, orders: 2252, margin: 17.7 },
  { name: 'South', sales: 2584846, profit: 482107, orders: 1729, margin: 18.7 },
];

const regionCategoryStack = [
  { region: 'West', Furniture: 2522025, Technology: 1873636, 'Office Supplies': 557078 },
  { region: 'East', Furniture: 2128815, Technology: 1590095, 'Office Supplies': 476220 },
  { region: 'Central', Furniture: 1864155, Technology: 1360899, 'Office Supplies': 348649 },
  { region: 'South', Furniture: 1398699, Technology: 858740, 'Office Supplies': 327408 },
];

// US States with centroid coords (simple equirectangular approx, lon/lat) + sales + region
const stateGeo = [
  { state: 'New York', region: 'East', sales: 1185895, lon: -75.5, lat: 43.0 },
  { state: 'Arizona', region: 'West', sales: 1068487, lon: -111.7, lat: 34.2 },
  { state: 'Massachusetts', region: 'East', sales: 1063709, lon: -71.8, lat: 42.3 },
  { state: 'Pennsylvania', region: 'East', sales: 1038540, lon: -77.8, lat: 40.9 },
  { state: 'Washington', region: 'West', sales: 1027532, lon: -120.5, lat: 47.4 },
  { state: 'Oregon', region: 'West', sales: 975241, lon: -120.6, lat: 43.9 },
  { state: 'California', region: 'West', sales: 951983, lon: -119.6, lat: 37.2 },
  { state: 'Nevada', region: 'West', sales: 929497, lon: -116.6, lat: 39.3 },
  { state: 'Illinois', region: 'Central', sales: 922704, lon: -89.2, lat: 40.0 },
  { state: 'Texas', region: 'Central', sales: 915276, lon: -99.3, lat: 31.4 },
  { state: 'New Jersey', region: 'East', sales: 906986, lon: -74.5, lat: 40.1 },
  { state: 'Ohio', region: 'Central', sales: 880639, lon: -82.8, lat: 40.3 },
  { state: 'Michigan', region: 'Central', sales: 855084, lon: -84.7, lat: 44.3 },
  { state: 'North Carolina', region: 'South', sales: 672905, lon: -79.4, lat: 35.5 },
  { state: 'Virginia', region: 'South', sales: 663450, lon: -78.5, lat: 37.5 },
  { state: 'Georgia', region: 'South', sales: 650997, lon: -83.5, lat: 32.9 },
  { state: 'Florida', region: 'South', sales: 597495, lon: -81.6, lat: 28.5 },
];

const CONTEXT_DOTS = [
  { lon: -110.5, lat: 44.0 }, { lon: -105.5, lat: 39.0 }, { lon: -100.0, lat: 41.5 },
  { lon: -96.7, lat: 41.1 }, { lon: -93.6, lat: 42.0 }, { lon: -91.5, lat: 44.5 },
  { lon: -89.6, lat: 44.5 }, { lon: -86.8, lat: 39.8 }, { lon: -84.5, lat: 38.2 },
  { lon: -86.3, lat: 32.8 }, { lon: -89.7, lat: 32.7 }, { lon: -92.4, lat: 34.7 },
  { lon: -97.5, lat: 35.5 }, { lon: -98.5, lat: 39.0 }, { lon: -100.3, lat: 47.5 },
  { lon: -99.9, lat: 44.4 }, { lon: -106.0, lat: 34.5 }, { lon: -111.7, lat: 44.1 },
  { lon: -114.7, lat: 44.2 }, { lon: -77.5, lat: 38.9 },
  { lon: -75.5, lat: 39.0 }, { lon: -71.5, lat: 44.5 },
  { lon: -69.2, lat: 45.3 }, { lon: -72.6, lat: 44.0 }, { lon: -72.7, lat: 41.6 },
  { lon: -91.9, lat: 30.5 }, { lon: -92.4, lat: 38.5 }, { lon: -80.5, lat: 38.6 },
  { lon: -80.0, lat: 33.9 },
];

function fmtK(v) {
  if (Math.abs(v) >= 1000000) return (v / 1000000).toFixed(2) + 'M';
  if (Math.abs(v) >= 1000) return (v / 1000).toFixed(0) + 'K';
  return Math.round(v).toString();
}

// ---------- SHARED UI ----------
function KPICard({ label, value, prefix = '', evolution, isPercent = false }) {
  const positive = evolution >= 0;
  return (
    <div style={{
      background: '#FFFFFF', borderRadius: '6px', padding: '18px 22px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.08)', borderTop: `3px solid ${COLORS.primary}`,
      flex: 1, minWidth: 0,
    }}>
      <div style={{ fontSize: '12px', color: COLORS.gray, fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: '8px' }}>
        {label}
      </div>
      <div style={{ fontSize: '26px', fontWeight: 700, color: COLORS.ink, lineHeight: 1.1 }}>
        {prefix}{isPercent ? value.toFixed(1) + '%' : fmtK(value)}
      </div>
      <div style={{ fontSize: '12px', fontWeight: 600, color: positive ? COLORS.green : COLORS.red, marginTop: '6px' }}>
        {positive ? '▲' : '▼'} {Math.abs(evolution).toFixed(1)}% vs N-1
      </div>
    </div>
  );
}

function SectionCard({ title, children, flex = 1, height }) {
  return (
    <div style={{
      background: '#FFFFFF', borderRadius: '6px', padding: '16px 18px 10px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.08)', flex, minWidth: 0,
      display: 'flex', flexDirection: 'column', height,
    }}>
      <div style={{ fontSize: '13px', fontWeight: 700, color: COLORS.ink, marginBottom: '10px' }}>
        {title}
      </div>
      <div style={{ flex: 1, minHeight: 0 }}>{children}</div>
    </div>
  );
}

function FilterBar({ year, setYear, region, setRegion }) {
  const years = ['2021', '2022', '2023', '2024'];
  const regions = ['Toutes', 'West', 'East', 'Central', 'South'];
  return (
    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
      <div style={{ display: 'flex', gap: '4px', background: '#FFFFFF', borderRadius: '6px', padding: '4px', boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
        {years.map(y => (
          <button key={y} onClick={() => setYear(y)} style={{
            border: 'none', background: year === y ? COLORS.primary : 'transparent',
            color: year === y ? '#FFFFFF' : '#595959', fontWeight: 600, fontSize: '12px',
            padding: '6px 12px', borderRadius: '4px', cursor: 'pointer',
          }}>{y}</button>
        ))}
      </div>
      <div style={{ display: 'flex', gap: '4px', background: '#FFFFFF', borderRadius: '6px', padding: '4px', boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
        {regions.map(r => (
          <button key={r} onClick={() => setRegion(r)} style={{
            border: 'none', background: region === r ? COLORS.secondary : 'transparent',
            color: region === r ? '#FFFFFF' : '#595959', fontWeight: 600, fontSize: '12px',
            padding: '6px 12px', borderRadius: '4px', cursor: 'pointer',
          }}>{r}</button>
        ))}
      </div>
    </div>
  );
}

// ---------- US CHOROPLETH MAP (simplified, real centroid coordinates) ----------
function USMap({ regionFilter }) {
  const W = 600, H = 380;
  const lonMin = -125, lonMax = -66, latMin = 24, latMax = 49;
  const project = (lon, lat) => {
    const x = ((lon - lonMin) / (lonMax - lonMin)) * W;
    const y = H - ((lat - latMin) / (latMax - latMin)) * H;
    return [x, y];
  };

  const maxSales = Math.max(...stateGeo.map(s => s.sales));
  const minSales = Math.min(...stateGeo.map(s => s.sales));

  const colorFor = (sales) => {
    const t = (sales - minSales) / (maxSales - minSales);
    const c1 = [197, 222, 240];
    const c2 = [31, 78, 121];
    const rgb = c1.map((c, i) => Math.round(c + (c2[i] - c) * t));
    return `rgb(${rgb.join(',')})`;
  };

  const [hovered, setHovered] = useState(null);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" style={{ overflow: 'visible' }}>
        {CONTEXT_DOTS.map((s, i) => {
          const [x, y] = project(s.lon, s.lat);
          return <circle key={'bg' + i} cx={x} cy={y} r={9} fill="#EDF1F5" />;
        })}
        {stateGeo.map((s) => {
          const [x, y] = project(s.lon, s.lat);
          const dimmed = regionFilter !== 'Toutes' && s.region !== regionFilter;
          const r = 14 + 18 * ((s.sales - minSales) / (maxSales - minSales));
          return (
            <g key={s.state}
               onMouseEnter={() => setHovered(s)}
               onMouseLeave={() => setHovered(null)}
               style={{ cursor: 'pointer' }}>
              <circle cx={x} cy={y} r={r} fill={colorFor(s.sales)} opacity={dimmed ? 0.18 : 0.92} stroke="#FFFFFF" strokeWidth={1.5} />
              {!dimmed && r > 18 && (
                <text x={x} y={y + 3} textAnchor="middle" fontSize="8.5" fill="#FFFFFF" fontWeight="600" style={{ pointerEvents: 'none' }}>
                  {s.state.length > 10 ? s.state.split(' ')[0] : s.state}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      {hovered && (
        <div style={{
          position: 'absolute', top: 8, right: 8, background: '#1F1F1F', color: '#FFFFFF',
          padding: '8px 12px', borderRadius: '5px', fontSize: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.25)',
        }}>
          <div style={{ fontWeight: 700, marginBottom: '2px' }}>{hovered.state}</div>
          <div style={{ color: '#B8C4D0' }}>Ventes : ${hovered.sales.toLocaleString()}</div>
          <div style={{ color: '#B8C4D0' }}>Région : {hovered.region}</div>
        </div>
      )}

      <div style={{ position: 'absolute', bottom: 0, left: 4, display: 'flex', alignItems: 'center', gap: '6px', fontSize: '10px', color: COLORS.gray }}>
        <span>Faible</span>
        <div style={{ width: '70px', height: '8px', borderRadius: '4px', background: `linear-gradient(90deg, ${colorFor(minSales)}, ${colorFor(maxSales)})` }} />
        <span>Élevé</span>
      </div>
    </div>
  );
}

// ---------- PAGE 1 : VUE D'ENSEMBLE ----------
function PageOverview({ region }) {
  const sales2024 = 3770449, profit2024 = 702663, orders = 2552;
  const margin = (profit2024 / sales2024) * 100;
  return (
    <>
      <div style={{ display: 'flex', gap: '12px', marginBottom: '12px', flexWrap: 'wrap' }}>
        <KPICard label="Ventes Totales" value={sales2024} prefix="$" evolution={3.1} />
        <KPICard label="Profit Total" value={profit2024} prefix="$" evolution={4.5} />
        <KPICard label="Marge (%)" value={margin} evolution={1.3} isPercent />
        <KPICard label="Nombre de Commandes" value={orders} evolution={3.6} />
      </div>

      <div style={{ display: 'flex', gap: '12px', marginBottom: '12px', height: '300px' }}>
        <SectionCard title="Évolution des ventes mensuelles — 2024" flex={1.5}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={monthlyData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={COLORS.primary} stopOpacity={0.35} />
                  <stop offset="100%" stopColor={COLORS.primary} stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E8E8E8" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: COLORS.gray }} axisLine={{ stroke: '#E8E8E8' }} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: COLORS.gray }} axisLine={false} tickLine={false} tickFormatter={fmtK} />
              <Tooltip formatter={(v) => ['$' + v.toLocaleString(), 'Ventes']} contentStyle={{ fontSize: '12px', borderRadius: '6px', border: '1px solid #E8E8E8' }} />
              <Area type="monotone" dataKey="sales" stroke={COLORS.primary} strokeWidth={2} fill="url(#colorSales)" />
            </AreaChart>
          </ResponsiveContainer>
        </SectionCard>

        <SectionCard title="Ventes par État (carte)" flex={1.2}>
          <USMap regionFilter={region} />
        </SectionCard>
      </div>

      <div style={{ display: 'flex', gap: '12px', height: '220px' }}>
        <SectionCard title="Ventes par Catégorie" flex={1}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={categoryData} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E8E8E8" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 11, fill: COLORS.gray }} axisLine={false} tickLine={false} tickFormatter={fmtK} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 12, fill: COLORS.ink }} axisLine={false} tickLine={false} width={100} />
              <Tooltip formatter={(v) => ['$' + v.toLocaleString()]} contentStyle={{ fontSize: '12px', borderRadius: '6px', border: '1px solid #E8E8E8' }} />
              <Bar dataKey="sales" radius={[0, 4, 4, 0]} barSize={28}>
                {categoryData.map((entry, index) => <Cell key={index} fill={[COLORS.primary, COLORS.secondary, COLORS.light][index]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </SectionCard>

        <SectionCard title="Profit par Catégorie" flex={1}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={categoryData} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E8E8E8" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 11, fill: COLORS.gray }} axisLine={false} tickLine={false} tickFormatter={fmtK} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 12, fill: COLORS.ink }} axisLine={false} tickLine={false} width={100} />
              <Tooltip formatter={(v) => ['$' + v.toLocaleString()]} contentStyle={{ fontSize: '12px', borderRadius: '6px', border: '1px solid #E8E8E8' }} />
              <Bar dataKey="profit" radius={[0, 4, 4, 0]} barSize={28} fill={COLORS.green} />
            </BarChart>
          </ResponsiveContainer>
        </SectionCard>
      </div>
    </>
  );
}

// ---------- PAGE 2 : PERFORMANCE PRODUITS ----------
function PageProducts() {
  const sortedByMargin = [...subCategoryData].sort((a, b) => a.margin - b.margin);
  const catColor = { Furniture: COLORS.primary, Technology: COLORS.secondary, 'Office Supplies': COLORS.light };

  return (
    <>
      <div style={{ display: 'flex', gap: '12px', marginBottom: '12px', flexWrap: 'wrap' }}>
        <KPICard label="Sous-Catégories Actives" value={16} evolution={0} />
        <KPICard label="Meilleure Marge" value={18.7} isPercent evolution={0.5} />
        <KPICard label="Qté Totale Vendue" value={68871} evolution={2.8} />
        <KPICard label="Marge Moyenne Globale" value={17.7} isPercent evolution={0.2} />
      </div>

      <div style={{ display: 'flex', gap: '12px', marginBottom: '12px', height: '340px' }}>
        <SectionCard title="Ventes par Sous-Catégorie" flex={1.4}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={[...subCategoryData].sort((a, b) => b.sales - a.sales)} margin={{ top: 5, right: 10, left: -10, bottom: 40 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E8E8E8" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: COLORS.gray }} angle={-40} textAnchor="end" interval={0} axisLine={{ stroke: '#E8E8E8' }} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: COLORS.gray }} axisLine={false} tickLine={false} tickFormatter={fmtK} />
              <Tooltip formatter={(v) => '$' + v.toLocaleString()} contentStyle={{ fontSize: '12px', borderRadius: '6px', border: '1px solid #E8E8E8' }} />
              <Bar dataKey="sales" radius={[3, 3, 0, 0]}>
                {subCategoryData.map((e, i) => <Cell key={i} fill={catColor[e.category]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </SectionCard>

        <SectionCard title="Marge (%) — du plus faible au plus élevé" flex={1}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', height: '100%', overflowY: 'auto', paddingTop: '4px' }}>
            {sortedByMargin.map(s => (
              <div key={s.name} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '78px', fontSize: '10.5px', color: '#595959', flexShrink: 0 }}>{s.name}</div>
                <div style={{ flex: 1, background: '#EEF1F5', borderRadius: '3px', height: '12px', position: 'relative' }}>
                  <div style={{
                    width: `${(s.margin / 20) * 100}%`, height: '100%', borderRadius: '3px',
                    background: s.margin < 17 ? COLORS.red : s.margin < 18 ? COLORS.light : COLORS.green,
                  }} />
                </div>
                <div style={{ width: '34px', fontSize: '10.5px', fontWeight: 600, textAlign: 'right' }}>{s.margin}%</div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <div style={{ height: '220px' }}>
        <SectionCard title="Treemap conceptuel — Taille = Ventes, Couleur = Catégorie" flex={1}>
          <div style={{ display: 'flex', gap: '4px', height: '100%' }}>
            {['Furniture', 'Technology', 'Office Supplies'].map(cat => {
              const items = subCategoryData.filter(s => s.category === cat).sort((a, b) => b.sales - a.sales);
              const total = items.reduce((acc, i) => acc + i.sales, 0);
              return (
                <div key={cat} style={{ flex: total, display: 'flex', flexDirection: 'column', gap: '3px' }}>
                  {items.map(it => (
                    <div key={it.name} style={{
                      flex: it.sales, background: catColor[cat], opacity: 0.55 + 0.45 * (it.sales / items[0].sales),
                      borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: '#FFFFFF', fontSize: '11px', fontWeight: 600, padding: '2px',
                    }}>
                      {it.name}
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </SectionCard>
      </div>
    </>
  );
}

// ---------- PAGE 3 : CLIENTS & SEGMENTS ----------
function PageCustomers() {
  const pieColors = [COLORS.primary, COLORS.secondary, COLORS.light];
  const maxCust = Math.max(...topCustomers.map(c => c.sales));
  const maxShip = Math.max(...shipModeData.map(s => s.sales));

  return (
    <>
      <div style={{ display: 'flex', gap: '12px', marginBottom: '12px', flexWrap: 'wrap' }}>
        <KPICard label="Clients Uniques" value={2307} evolution={1.9} />
        <KPICard label="Panier Moyen" value={1495} prefix="$" evolution={-0.6} />
        <KPICard label="Top Client (Ventes)" value={94918} prefix="$" evolution={0} />
        <KPICard label="% Cdes Rentables" value={94.2} isPercent evolution={0.4} />
      </div>

      <div style={{ display: 'flex', gap: '12px', marginBottom: '12px', height: '300px' }}>
        <SectionCard title="Répartition des Ventes par Segment" flex={1}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={segmentData} dataKey="sales" nameKey="name" cx="50%" cy="48%" innerRadius={55} outerRadius={85} paddingAngle={2}>
                {segmentData.map((e, i) => <Cell key={i} fill={pieColors[i]} />)}
              </Pie>
              <Tooltip formatter={(v) => '$' + v.toLocaleString()} contentStyle={{ fontSize: '12px', borderRadius: '6px', border: '1px solid #E8E8E8' }} />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
            </PieChart>
          </ResponsiveContainer>
        </SectionCard>

        <SectionCard title="Top 10 Clients par Ventes" flex={1}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', paddingTop: '4px', height: '100%', overflowY: 'auto' }}>
            {topCustomers.map(c => (
              <div key={c.name} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '74px', fontSize: '11px', color: '#595959', flexShrink: 0 }}>{c.name}</div>
                <div style={{ flex: 1, background: '#EEF1F5', borderRadius: '3px', height: '13px' }}>
                  <div style={{ width: `${(c.sales / maxCust) * 100}%`, height: '100%', borderRadius: '3px', background: `linear-gradient(90deg, ${COLORS.primary}, ${COLORS.pale})` }} />
                </div>
                <div style={{ width: '46px', fontSize: '11px', fontWeight: 600, textAlign: 'right' }}>{fmtK(c.sales)}</div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Ventes par Mode de Livraison" flex={0.9}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', paddingTop: '8px' }}>
            {shipModeData.map(s => (
              <div key={s.name}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', marginBottom: '4px' }}>
                  <span style={{ color: '#595959' }}>{s.name}</span>
                  <span style={{ fontWeight: 600 }}>{fmtK(s.sales)}</span>
                </div>
                <div style={{ background: '#EEF1F5', borderRadius: '3px', height: '12px' }}>
                  <div style={{ width: `${(s.sales / maxShip) * 100}%`, height: '100%', borderRadius: '3px', background: COLORS.secondary }} />
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <div style={{ height: '200px' }}>
        <SectionCard title="Comparatif des Segments (Ventes, Profit)" flex={1}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={segmentData} margin={{ top: 5, right: 20, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E8E8E8" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: COLORS.gray }} axisLine={{ stroke: '#E8E8E8' }} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: COLORS.gray }} axisLine={false} tickLine={false} tickFormatter={fmtK} />
              <Tooltip formatter={(v) => '$' + v.toLocaleString()} contentStyle={{ fontSize: '12px', borderRadius: '6px', border: '1px solid #E8E8E8' }} />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
              <Bar dataKey="sales" name="Ventes" fill={COLORS.primary} radius={[3, 3, 0, 0]} />
              <Bar dataKey="profit" name="Profit" fill={COLORS.green} radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </SectionCard>
      </div>
    </>
  );
}

// ---------- PAGE 4 : ANALYSE RÉGIONALE ----------
function PageRegion() {
  return (
    <>
      <div style={{ display: 'flex', gap: '12px', marginBottom: '12px', flexWrap: 'wrap' }}>
        {regionSummary.map(r => (
          <KPICard key={r.name} label={`Ventes — ${r.name}`} value={r.sales} prefix="$" evolution={r.margin - 17.7} />
        ))}
      </div>

      <div style={{ display: 'flex', gap: '12px', marginBottom: '12px', height: '320px' }}>
        <SectionCard title="Carte des Ventes par État" flex={1.3}>
          <USMap regionFilter="Toutes" />
        </SectionCard>

        <SectionCard title="Ventes par Région & Catégorie" flex={1}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={regionCategoryStack} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E8E8E8" vertical={false} />
              <XAxis dataKey="region" tick={{ fontSize: 11, fill: COLORS.gray }} axisLine={{ stroke: '#E8E8E8' }} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: COLORS.gray }} axisLine={false} tickLine={false} tickFormatter={fmtK} />
              <Tooltip formatter={(v) => '$' + v.toLocaleString()} contentStyle={{ fontSize: '12px', borderRadius: '6px', border: '1px solid #E8E8E8' }} />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
              <Bar dataKey="Furniture" stackId="a" fill={COLORS.primary} />
              <Bar dataKey="Technology" stackId="a" fill={COLORS.secondary} />
              <Bar dataKey="Office Supplies" stackId="a" fill={COLORS.light} radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </SectionCard>
      </div>

      <div style={{ height: '200px' }}>
        <SectionCard title="Marge (%) par Région" flex={1}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={regionSummary} layout="vertical" margin={{ top: 5, right: 40, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E8E8E8" horizontal={false} />
              <XAxis type="number" domain={[0, 22]} tick={{ fontSize: 11, fill: COLORS.gray }} axisLine={false} tickLine={false} tickFormatter={v => v + '%'} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 12, fill: COLORS.ink }} axisLine={false} tickLine={false} width={70} />
              <Tooltip formatter={(v) => v + '%'} contentStyle={{ fontSize: '12px', borderRadius: '6px', border: '1px solid #E8E8E8' }} />
              <Bar dataKey="margin" radius={[0, 4, 4, 0]} barSize={26}>
                {regionSummary.map((e, i) => <Cell key={i} fill={e.margin >= 18 ? COLORS.green : COLORS.secondary} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </SectionCard>
      </div>
    </>
  );
}

// ---------- MAIN APP ----------
export default function Dashboard() {
  const [page, setPage] = useState(1);
  const [year, setYear] = useState('2024');
  const [region, setRegion] = useState('Toutes');

  const pages = [
    { id: 1, label: "Vue d'ensemble" },
    { id: 2, label: 'Performance Produits' },
    { id: 3, label: 'Clients & Segments' },
    { id: 4, label: 'Analyse Régionale' },
  ];

  return (
    <div style={{ background: COLORS.bg, minHeight: '100vh', fontFamily: 'Segoe UI, Arial, sans-serif', padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <div style={{ fontSize: '20px', fontWeight: 700, color: COLORS.primary }}>
            Performances Commerciales — Global Superstore
          </div>
          <div style={{ fontSize: '12px', color: COLORS.gray, marginTop: '2px' }}>
            Page {page} / 4 — {pages[page - 1].label}
          </div>
        </div>
        <FilterBar year={year} setYear={setYear} region={region} setRegion={setRegion} />
      </div>

      <div style={{ display: 'flex', gap: '4px', marginBottom: '16px', borderBottom: `2px solid #E0E5EB` }}>
        {pages.map(p => (
          <button key={p.id} onClick={() => setPage(p.id)} style={{
            border: 'none', background: 'transparent', cursor: 'pointer',
            padding: '10px 18px', fontSize: '13px', fontWeight: 600,
            color: page === p.id ? COLORS.primary : COLORS.gray,
            borderBottom: page === p.id ? `2px solid ${COLORS.primary}` : '2px solid transparent',
            marginBottom: '-2px', transition: 'all 0.15s',
          }}>
            {p.label}
          </button>
        ))}
      </div>

      {page === 1 && <PageOverview region={region} />}
      {page === 2 && <PageProducts />}
      {page === 3 && <PageCustomers />}
      {page === 4 && <PageRegion />}

      <div style={{ textAlign: 'center', fontSize: '11px', color: '#A8A8A8', marginTop: '14px' }}>
        Maquette de validation — données réelles issues de Global_Superstore.csv · Naviguez entre les 4 pages via les onglets
      </div>
    </div>
  );
}

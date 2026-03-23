import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { Users, AlertTriangle, Activity, Navigation, Currency, Coins } from 'lucide-react'
import './index.css'

const GlassCard = ({ children, delay = 0, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ type: "spring", stiffness: 100, damping: 20, delay }}
    whileHover={{ y: -5, boxShadow: "0 15px 40px rgba(0,0,0,0.4)", borderColor: "rgba(255,255,255,0.2)" }}
    className={`glass-panel ${className}`}
  >
    {children}
  </motion.div>
);

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-panel" style={{ padding: '0.75rem', border: '1px solid rgba(255,255,255,0.2)' }}>
        <p style={{ fontWeight: 600, color: 'white', marginBottom: '0.25rem' }}>{label || payload[0].name}</p>
        <p style={{ color: payload[0].color || '#27AE60', fontWeight: 'bold' }}>{payload[0].value}</p>
      </div>
    );
  }
  return null;
};

const StatBarChart = ({ data, color }) => (
  <div className="chart-wrapper">
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <XAxis dataKey="name" stroke="#A8C8E8" tick={{ fill: '#A8C8E8', fontSize: 12 }} axisLine={false} tickLine={false} />
        <YAxis stroke="#A8C8E8" tick={{ fill: '#A8C8E8', fontSize: 12 }} axisLine={false} tickLine={false} />
        <Tooltip content={<CustomTooltip />} cursor={{fill: 'transparent'}} />
        <Bar dataKey="value" fill={color} radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  </div>
);

function App() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/summary.json')
      .then(res => res.json())
      .then(json => {
        const transform = (dict) => Object.entries(dict).map(([name, value]) => ({ name, value }))
        json.formattedCharts = {
          overall: transform(json.charts.overall),
          gender: transform(json.charts.gender),
          classSurvival: transform(json.charts.class_survival),
          ageGroup: transform(json.charts.age_group),
          familySize: transform(json.charts.family_size),
          title: transform(json.charts.title),
          embarked: transform(json.charts.embarked),
          alone: transform(json.charts.alone),
          fareBin: transform(json.charts.fare_bin),
        }
        setData(json)
        setLoading(false)
      })
      .catch(err => console.error("Error loading data:", err))
  }, [])

  const COLORS = ['#27AE60', '#C0392B', '#3F72AF', '#A8C8E8'];

  return (
    <div className="app-container">
      {/* 
        The header is rendered immediately, outside the loading check. 
        This prevents browser main-thread locking (stuttering) because the heavy 
        SVG charts mount sequentially *after* the header animation completes its DOM cycle.
      */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.8, ease: "easeOut" }} 
        style={{ willChange: "opacity, transform" }}
        className="dashboard-header"
      >
        <h1 className="dashboard-title">Titanic Explorer</h1>
        <p className="dashboard-subtitle">Next-Generation Data Journalism. Interactive, physics-driven analysis of the RMS Titanic tragedy.</p>
      </motion.div>

      {loading ? (
        <div className="loader-wrapper" style={{ height: '50vh' }}>
          <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }} style={{ width: '3rem', height: '3rem', border: '4px solid #112D4E', borderTopColor: 'white', borderRadius: '50%' }} />
        </div>
      ) : (
        <>
          <div className="kpis-container">
            {[
              { label: "Passengers", value: data.kpis.total_passengers, icon: Users, color: "#3F72AF" },
              { label: "Survivors", value: data.kpis.survived, icon: Activity, color: "#27AE60" },
              { label: "Survival Rate", value: data.kpis.survival_rate, icon: AlertTriangle, color: "#F2C464" },
              { label: "Avg Age", value: data.kpis.avg_age, icon: Navigation, color: "#A8C8E8" },
              { label: "Avg Fare", value: data.kpis.avg_fare, icon: Coins, color: "#C0392B" }
            ].map((kpi, index) => (
              <GlassCard key={index} delay={index * 0.1} className="kpi-card-content">
                <kpi.icon size={28} color={kpi.color} style={{ marginBottom: '0.75rem' }} />
                <h3 className="kpi-label">{kpi.label}</h3>
                <p className="kpi-value" style={{ color: kpi.color }}>{kpi.value}</p>
              </GlassCard>
            ))}
          </div>

          <div className="charts-container">
            <GlassCard delay={0.4} className="chart-cell">
              <h3 className="chart-title">Overall Survival</h3>
              <p className="chart-subtitle">Total passengers who survived vs perished.</p>
              <div className="chart-wrapper">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={data.formattedCharts.overall} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                      {data.formattedCharts.overall.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>

            <GlassCard delay={0.5} className="chart-cell">
              <h3 className="chart-title">Survival by Gender</h3>
              <p className="chart-subtitle">Percentage survival rate comparing Female to Male.</p>
              <StatBarChart data={data.formattedCharts.gender} color="#3F72AF" />
            </GlassCard>

            <GlassCard delay={0.6} className="chart-cell">
              <h3 className="chart-title">Survival by Class</h3>
              <p className="chart-subtitle">Socio-economic impact on survival rates.</p>
              <StatBarChart data={data.formattedCharts.classSurvival} color="#3F72AF" />
            </GlassCard>

            <GlassCard delay={0.7} className="chart-cell-wide">
              <h3 className="chart-title">Survival by Age Group & Title</h3>
              <p className="chart-subtitle">Cross-referencing generational phases and passenger titles with survival likelihood.</p>
              <div className="chart-inner-grid">
                <StatBarChart data={data.formattedCharts.ageGroup} color="#27AE60" />
                <StatBarChart data={data.formattedCharts.title} color="#C0392B" />
              </div>
            </GlassCard>

            <GlassCard delay={0.8} className="chart-cell">
              <h3 className="chart-title">Solo vs Family</h3>
              <p className="chart-subtitle">Did traveling alone impact chances?</p>
              <StatBarChart data={data.formattedCharts.alone} color="#F2C464" />
            </GlassCard>
            
            <GlassCard delay={0.9} className="chart-cell-full">
              <h3 className="chart-title">Survival by Ticket Fare Brackets</h3>
              <p className="chart-subtitle">Mapping survival rates directly against ticket prices paid (Low to Premium).</p>
              <StatBarChart data={data.formattedCharts.fareBin} color="#A8C8E8" />
            </GlassCard>
          </div>
        </>
      )}
      
      <footer className="app-footer">
        <p>Next-Generation React Spa | Framer Motion & Recharts Integration</p>
      </footer>
    </div>
  )
}

export default App

import React, { useState, useEffect } from 'react';
import { 
  Book, 
  Table as TableIcon, 
  Zap, 
  GitMerge, 
  Cpu, 
  Info, 
  CheckCircle2, 
  User
} from 'lucide-react';

const evaluateExpression = (p, q, expr) => {
  try {
    let cleanExpr = expr.toUpperCase().replace(/\s+/g, '');
    let jsExpr = cleanExpr
      .replace(/<->/g, '===')                
      .replace(/->/g, '<=')                 
      .replace(/\^/g, '&&')                 
      .replace(/V/g, '||')                  
      .replace(/~/g, '!')                   
      .replace(/P/g, p.toString())          
      .replace(/Q/g, q.toString());
    
    return eval(jsExpr);
  } catch (e) {
    return "Error";
  }
};

export default function App() {
  const [activeTab, setActiveTab] = useState('introduccion');
  const [formula, setFormula] = useState("P -> Q");
  const [results, setResults] = useState([]);

  useEffect(() => {
    const rows = [
      { p: true, q: true },
      { p: true, q: false },
      { p: false, q: true },
      { p: false, q: false }
    ].map(row => ({
      ...row,
      res: evaluateExpression(row.p, row.q, formula)
    }));
    setResults(rows);
  }, [formula]);

  const getClassification = () => {
    const allV = results.every(r => r.res === true);
    const allF = results.every(r => r.res === false);
    if (allV) return { text: "Tautología", color: "#059669" };
    if (allF) return { text: "Contradicción", color: "#dc2626" };
    return { text: "Contingencia", color: "#d97706" };
  };

  const styles = {
    wrapper: { backgroundColor: '#f3f4f6', minHeight: '100vh', padding: '40px 20px', fontFamily: 'system-ui, sans-serif' },
    card: { maxWidth: '1000px', margin: '0 auto', backgroundColor: 'white', borderRadius: '16px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', overflow: 'hidden' },
    sidebar: { display: 'flex', borderBottom: '1px solid #e5e7eb', backgroundColor: '#fafafa', overflowX: 'auto' },
    tab: (active) => ({
      padding: '16px 24px', cursor: 'pointer', border: 'none', backgroundColor: active ? 'white' : 'transparent',
      color: active ? '#4f46e5' : '#6b7280', borderBottom: active ? '3px solid #4f46e5' : '3px solid transparent',
      fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px', transition: '0.2s', whiteSpace: 'nowrap'
    }),
    content: { padding: '40px' },
    title: { fontSize: '28px', color: '#111827', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '12px' },
    authorHeader: { display: 'flex', alignItems: 'center', gap: '8px', color: '#4f46e5', fontSize: '14px', fontWeight: 'bold', marginBottom: '20px', padding: '10px', backgroundColor: '#eef2ff', borderRadius: '8px' },
    input: { width: '100%', padding: '15px', borderRadius: '8px', border: '2px solid #e5e7eb', fontSize: '18px', marginBottom: '10px', fontFamily: 'monospace' },
    table: { width: '100%', borderCollapse: 'collapse', marginTop: '20px' },
    th: { padding: '12px', textAlign: 'center', backgroundColor: '#f9fafb', border: '1px solid #e5e7eb', color: '#374151' },
    td: { padding: '12px', textAlign: 'center', border: '1px solid #e5e7eb' },
    badge: (color) => ({ backgroundColor: color, color: 'white', padding: '4px 12px', borderRadius: '99px', fontSize: '14px', fontWeight: 'bold' }),
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginTop: '20px' },
    infoBox: { padding: '20px', borderRadius: '12px', backgroundColor: '#eff6ff', borderLeft: '4px solid #3b82f6' }
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <div style={styles.sidebar}>
          <button style={styles.tab(activeTab === 'introduccion')} onClick={() => setActiveTab('introduccion')}><Book size={18}/> Teoría</button>
          <button style={styles.tab(activeTab === 'tablas')} onClick={() => setActiveTab('tablas')}><TableIcon size={18}/> Calculadora</button>
          <button style={styles.tab(activeTab === 'inferencia')} onClick={() => setActiveTab('inferencia')}><Zap size={18}/> Inferencia</button>
          <button style={styles.tab(activeTab === 'induccion')} onClick={() => setActiveTab('induccion')}><GitMerge size={18}/> Inducción</button>
          <button style={styles.tab(activeTab === 'computacion')} onClick={() => setActiveTab('computacion')}><Cpu size={18}/> Computación</button>
        </div>

        <div style={styles.content}>
          <div style={styles.authorHeader}>
            <User size={16} />
            <span>Programado por Angel Raul Gonzalez Arano</span>
          </div>
          
          {activeTab === 'introduccion' && (
            <section>
              <h1 style={styles.title}><Info color="#4f46e5"/> Conceptos Básicos</h1>
              <p>Un <strong>argumento</strong> es un razonamiento que busca demostrar la validez de una conclusión partiendo de premisas.</p>
              <div style={styles.grid}>
                <div style={{...styles.infoBox, backgroundColor: '#f0fdf4', borderColor: '#22c55e'}}>
                  <h3>Proposición</h3>
                  <p>Oración declarativa que tiene un valor de verdad único (V o F).</p>
                </div>
                <div style={{...styles.infoBox, backgroundColor: '#fef2f2', borderColor: '#ef4444'}}>
                  <h3>Proposición Lógica</h3>
                  <p>Representación simbólica mediante variables (p, q) y conectivos.</p>
                </div>
              </div>
              <h3 style={{marginTop: '30px'}}>Esquema de Conectivos</h3>
              <table style={styles.table}>
                <thead>
                  <tr><th style={styles.th}>Nombre</th><th style={styles.th}>Símbolo</th><th style={styles.th}>Notación</th></tr>
                </thead>
                <tbody>
                  <tr><td style={styles.td}>Negación</td><td style={styles.td}>¬</td><td style={styles.td}>~P</td></tr>
                  <tr><td style={styles.td}>Conjunción</td><td style={styles.td}>∧</td><td style={styles.td}>P ^ Q</td></tr>
                  <tr><td style={styles.td}>Disyunción</td><td style={styles.td}>∨</td><td style={styles.td}>P V Q</td></tr>
                  <tr><td style={styles.td}>Condicional</td><td style={styles.td}>→</td><td style={styles.td}>P -{'>'} Q</td></tr>
                  <tr><td style={styles.td}>Bicondicional</td><td style={styles.td}>↔</td><td style={styles.td}>P {'<->'} Q</td></tr>
                </tbody>
              </table>
            </section>
          )}

          {activeTab === 'tablas' && (
            <section>
              <h1 style={styles.title}><TableIcon color="#4f46e5"/> Generador Automático</h1>
              <input 
                style={styles.input} 
                value={formula} 
                onChange={(e) => setFormula(e.target.value)} 
                placeholder="Ej: (P ^ Q) -> P"
              />
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>P</th>
                    <th style={styles.th}>Q</th>
                    <th style={{...styles.th, backgroundColor: '#eef2ff'}}>Resultado</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((r, i) => (
                    <tr key={i}>
                      <td style={styles.td}>{r.p ? 'V' : 'F'}</td>
                      <td style={styles.td}>{r.q ? 'V' : 'F'}</td>
                      <td style={{...styles.td, fontWeight: 'bold', color: r.res === true ? '#059669' : '#dc2626'}}>
                        {r.res === "Error" ? "Error" : (r.res ? 'V' : 'F')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div style={{marginTop: '20px'}}>
                <strong>Análisis: </strong> 
                <span style={styles.badge(getClassification().color)}>{getClassification().text}</span>
              </div>
            </section>
          )}

          {activeTab === 'inferencia' && (
            <section>
              <h1 style={styles.title}><Zap color="#4f46e5"/> Inferencia Lógica</h1>
              <p>Derivación de conclusiones a partir de premisas.</p>
              <div style={styles.infoBox}>
                <h4>Modus Ponens</h4>
                <code>{"[(P -> Q) ^ P] -> Q"}</code>
              </div>
            </section>
          )}

          {activeTab === 'induccion' && (
            <section>
              <h1 style={styles.title}><GitMerge color="#4f46e5"/> Inducción Matemática</h1>
              <p>Método de demostración para todos los números naturales.</p>
              <ul>
                <li><strong>Paso Base:</strong> n = 1</li>
                <li><strong>Hipótesis:</strong> n = k</li>
                <li><strong>Paso Inductivo:</strong> n = k + 1</li>
              </ul>
            </section>
          )}

          {activeTab === 'computacion' && (
            <section>
              <h1 style={styles.title}><Cpu color="#4f46e5"/> Aplicaciones</h1>
              <p>La lógica es fundamental en:</p>
              <ul>
                <li>Diseño de Procesadores (Compuertas)</li>
                <li>Bases de Datos Relacionales (SQL)</li>
                <li>Verificación Formal de Software</li>
              </ul>
            </section>
          )}

        </div>
      </div>
      <footer style={{textAlign: 'center', color: '#9ca3af', marginTop: '20px', fontSize: '14px'}}>
        <p>Matemáticas Discretas | <strong>Programado por Angel Raul Gonzalez Arano</strong> | React + Vite</p>
      </footer>
    </div>
  );
}
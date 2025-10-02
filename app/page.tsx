"use client";
import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function Home() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const generarDatos = () => {
      return {
        tiempo: new Date().toLocaleTimeString(),
        temperatura: (20 + Math.random() * 10).toFixed(1), // 20-30 °C
        humedad: (40 + Math.random() * 20).toFixed(1),     // 40-60 %
        mq135: Math.floor(100 + Math.random() * 200),      // 100-300
        ventilacion: Math.floor(Math.random() * 255),      // 0-255
        alerta: Math.floor(Math.random() * 100),           // 0-100
      };
    };

    setData([generarDatos()]);

    const interval = setInterval(() => {
      setData((prev) => {
        const nuevo = [...prev, generarDatos()];
        return nuevo.slice(-15); // últimos 15 registros
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold mb-6">📊 Panel de Sensores</h1>

      {/* Tarjetas rápidas */}
      {data.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl mb-10">
          <Card title="🌡️ Temperatura" value={`${data[data.length - 1].temperatura} °C`} />
          <Card title="💧 Humedad" value={`${data[data.length - 1].humedad} %`} />
          <Card title="🧪 MQ135" value={data[data.length - 1].mq135} />
          <Card title="🌀 Ventilación" value={data[data.length - 1].ventilacion} />
          <Card title="🚨 Alerta" value={data[data.length - 1].alerta} />
        </div>
      )}

      {/* Gráfico de Temperatura */}
      <Chart title="🌡️ Temperatura (°C)" data={data} dataKey="temperatura" color="#ff7300" />

      {/* Gráfico de Humedad */}
      <Chart title="💧 Humedad (%)" data={data} dataKey="humedad" color="#00c9ff" />

      {/* Gráfico de MQ135 */}
      <Chart title="🧪 MQ135 (ppm)" data={data} dataKey="mq135" color="#82ca9d" />

      {/* Gráfico de Ventilación */}
      <Chart title="🌀 Ventilación (PWM)" data={data} dataKey="ventilacion" color="#8884d8" />

      {/* Gráfico de Alerta */}
      <Chart title="🚨 Alerta (%)" data={data} dataKey="alerta" color="#ff0000" />
    </div>
  );
}

// Componente de tarjeta
function Card({ title, value }) {
  return (
    <div className="bg-gray-800 rounded-xl shadow-md p-6 flex flex-col items-center">
      <h2 className="text-lg font-semibold mb-2">{title}</h2>
      <p className="text-2xl font-bold text-green-400">{value}</p>
    </div>
  );
}

// Componente de gráfico individual
function Chart({ title, data, dataKey, color }) {
  return (
    <div className="w-full max-w-4xl bg-gray-800 p-4 rounded-xl mb-8">
      <h2 className="text-lg font-semibold mb-2">{title}</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#555" />
          <XAxis dataKey="tiempo" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey={dataKey} stroke={color} strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

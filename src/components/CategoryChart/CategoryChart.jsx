import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Title,
} from "chart.js";
import { Bar } from "react-chartjs-2"; // Importerer nødvendige komponenter

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Title); // Registrerer de nødvendige komponenter i Chart.js

export default function CategoryChart({ products }) { // Komponent til at vise et søjlediagram over produkter pr. kategori
  const categoryCount = products.reduce((acc, p) => { // Tæller antallet af produkter i hver kategori
    acc[p.category] = (acc[p.category] || 0) + 1; // Hvis kategorien ikke findes, initialiserer den med 0 og tæller op
    return acc;
  }, {});

  const labels = Object.keys(categoryCount); // Henter kategorinavne fra objektet categoryCount
  const values = Object.values(categoryCount); // Henter kategorinavne og deres respektive antal produkter

  const data = { // Data til søjlediagrammet
    labels,
    datasets: [
      {
        label: "Produkter per kategori",
        data: values,
        backgroundColor: "#00ffffbb",
        borderRadius: 8,
      },
    ],
  };

  const options = { // Konfiguration af søjlediagrammet
    plugins: {
      title: {
        display: true,
        text: "Nr produkter per kategori",
        color: "#ffffff",
        font: { size: 18 },
        padding: { top: 10, bottom: 20 },
      },
      legend: { display: false },
      tooltip: {
        enabled: true,
        backgroundColor: "#111",
        titleColor: "#fff",
        bodyColor: "#00ffff",
      },
    },
    scales: { // Konfiguration af akserne i søjlediagrammet
      x: {
        ticks: {
          color: "#ccc",
        },
        grid: { display: false },
      },
      y: {
        ticks: {
          color: "#666",
          stepSize: 1,
        },
        grid: { color: "#222" },
      },
    },
  };

  return (
    <div style={{ maxWidth: "700px", margin: "3rem auto", padding: "0 1rem" }}>
      {" "}
      {/* Wrapper for at centrere diagrammet, Sætter en maksimal bredde og margin for diagrammet */}
      <Bar data={data} options={options} />
    </div>
  );
}

"use client";
import Button from "@/components/ui/Button";

export default function DownloadCsv(){
  const handle = () => {
    // Navega direto para a rota que já força download
    window.location.href = "/api/reports/csv";
  };
  return <Button variant="secondary" onClick={handle}>Exportar CSV</Button>;
}

"use client";
import { useEffect, useState } from "react";
import { DataGrid, GridColDef, GridRowParams } from "@mui/x-data-grid";
import { useRouter } from "next/navigation";

export default function ProductsPage() {
  interface Product {
    id: number;
    name: string;
    stock: number;
    price: number;
    min_stock: number;
  }
  const router = useRouter();
  const [rows, setRows] = useState<Product[]>([]);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then(setRows);
  }, []);

  const columns: GridColDef[] = [
    { field: "name", headerName: "Product", flex: 1 },
    { field: "stock", headerName: "Stock", flex: 1 },
    { field: "price", headerName: "Price", flex: 1 },
    { field: "min_stock", headerName: "Min Stock", flex: 1 },
  ];
  console.log("rows", rows);
  return (
    <div style={{ width: "98%", height: "calc(100vh - 64px - 24px)" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        getRowId={(r) => r.id}
        onRowClick={(params: GridRowParams) => {
          router.push(`/dashboard/products/${params.id}`);
        }}
      />
    </div>
  );
}

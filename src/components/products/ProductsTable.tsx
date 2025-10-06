"use client";
import { useEffect, useState } from "react";
import { DataGrid, GridColDef } from "@mui/x-data-grid";

export default function ProductsTable() {
  interface Product {
    id: number;
    name: string;
    stock: number;
    price: number;
    min_stock: number;
  }
  const [rows, setRows] = useState<Product[]>([]);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then(setRows)
      .catch(console.error);
  }, []);

  const columns: GridColDef[] = [
    { field: "name", headerName: "Product", flex: 1 },
    { field: "stock", headerName: "Stock", flex: 1 },
    { field: "price", headerName: "Price", flex: 1 },
    { field: "min_stock", headerName: "Min Stock", flex: 1 },
  ];

  return (
    <div style={{ height: 500, width: "100%" }}>
      <DataGrid rows={rows} columns={columns} getRowId={(r) => r.id} />
    </div>
  );
}

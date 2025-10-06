"use client";

import { useEffect, useState } from "react";
import { Box, Card, CardContent, Typography, Grid } from "@mui/material";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { supabase } from "@/lib/supabaseClient";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#AA00FF"];

const columns: GridColDef[] = [
  { field: "name", headerName: "Name", flex: 1 },
  { field: "sku", headerName: "SKU", flex: 1 },
  { field: "stock", headerName: "Stock", flex: 1 },
  { field: "price", headerName: "Price", flex: 1 },
];

type Product = {
  id: string;
  name: string;
  description?: string | null;
  sku?: string | null;
  category_id?: string | null;
  supplier_id?: string | null;
  price: number;
  stock: number;
  min_stock: number;
  created_at: string;
  updated_at: string;
};

export default function DashboardPage() {
  const [kpis, setKpis] = useState({
    totalProducts: 0,
    totalCategories: 0,
    totalSuppliers: 0,
    inventoryValue: 0,
    lowStock: 0,
  });

  const [categoryChartData, setCategoryChartData] = useState<
    { name: string; value: number }[]
  >([]);
  const [recentProducts, setRecentProducts] = useState<Product[]>([]);

  useEffect(() => {
    async function fetchData() {
      const { count: totalProducts } = await supabase
        .from("products")
        .select("*", { count: "exact" });
      const { count: totalCategories } = await supabase
        .from("categories")
        .select("*", { count: "exact" });
      const { count: totalSuppliers } = await supabase
        .from("suppliers")
        .select("*", { count: "exact" });

      const { data: products } = await supabase
        .from("products")
        .select("price,stock");
      const inventoryValue =
        products?.reduce((sum, p) => sum + Number(p.price) * p.stock, 0) ?? 0;

      const { count: lowStock } = await supabase
        .from("products")
        .select("*", { count: "exact" })
        .lt("stock", "min_stock");

      setKpis({
        totalProducts: totalProducts ?? 0,
        totalCategories: totalCategories ?? 0,
        totalSuppliers: totalSuppliers ?? 0,
        inventoryValue,
        lowStock: lowStock ?? 0,
      });

      const { data: categories } = await supabase
        .from("products")
        .select("category_id, id")
        .returns<{ category_id: string; id: string }[]>();
      const categoryCounts: Record<string, number> = {};
      categories?.forEach((p) => {
        if (p.category_id)
          categoryCounts[p.category_id] =
            (categoryCounts[p.category_id] || 0) + 1;
      });

      const { data: categoryNames } = await supabase
        .from("categories")
        .select("id,name");
      const chartData =
        categoryNames?.map((c) => ({
          name: c.name,
          value: categoryCounts[c.id] ?? 0,
        })) ?? [];
      setCategoryChartData(chartData);

      const { data: recent } = await supabase
        .from("products")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(10);
      setRecentProducts(recent ?? []);
    }

    fetchData();
  }, []);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100%", gap: 2 }}>
      {/* ===== KPI Cards ===== */}
      <Grid
        container
        spacing={3}
        sx={{
          display: "flex",
          justifyContent: "space-evenly",
        }}
      >
        <Grid size={{ xs: 6, md: 2 }} offset={{ xs: 3, md: 0 }}>
          <Card>
            <CardContent>
              <Typography variant="subtitle2">Total Products</Typography>
              <Typography variant="h5">{kpis.totalProducts}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 6, md: 2 }} offset={{ xs: 3, md: 0 }}>
          <Card>
            <CardContent>
              <Typography variant="subtitle2">Total Categories</Typography>
              <Typography variant="h5">{kpis.totalCategories}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 6, md: 2 }} offset={{ xs: 3, md: 0 }}>
          <Card>
            <CardContent>
              <Typography variant="subtitle2">Total Suppliers</Typography>
              <Typography variant="h5">{kpis.totalSuppliers}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 6, md: 2 }} offset={{ xs: 3, md: 0 }}>
          <Card>
            <CardContent>
              <Typography variant="subtitle2">Low Stock Products</Typography>
              <Typography variant="h5">{kpis.lowStock}</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* ===== Movements chart y alertas stock bajo ===== */}
      <Grid container size={{ xs: "grow", md: 12 }} spacing={2} sx={{ mt: 2 }}>
        {/* Gráfico de movimientos */}
        <Grid size={{ xs: "grow", md: 6 }}>
          <Card sx={{ height: "100%" }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Movements (IN / OUT)
              </Typography>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={[
                      { name: "IN", value: kpis.totalProducts + 5 }, // reemplazar con datos reales
                      { name: "OUT", value: kpis.lowStock }, // reemplazar con datos reales
                    ]}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={80}
                    label
                  >
                    <Cell fill="#00C49F" />
                    <Cell fill="#FF8042" />
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Pie Chart */}
        <Grid size={{ xs: "grow", md: 6 }}>
          <Card sx={{ height: "100%" }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Products by Category
              </Typography>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={categoryChartData}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={80}
                    fill="#8884d8"
                    label
                  >
                    {categoryChartData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* ===== Charts and Table ===== */}
      <Grid size={{ xs: "grow", md: 12 }} spacing={2}>
        {/* Recent Products Table */}
        <Grid size={{ xs: "grow", md: 8 }}>
          <Card
            sx={{ height: "100%", display: "flex", flexDirection: "column" }}
          >
            <CardContent
              sx={{
                flexGrow: 1,
                p: 0,
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Typography variant="h6" sx={{ p: 2 }}>
                Recent Products
              </Typography>
              <Box sx={{ flexGrow: 1, p: 2 }}>
                <DataGrid
                  rows={recentProducts}
                  columns={columns}
                  getRowId={(r) => r.id}
                  pagination
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}

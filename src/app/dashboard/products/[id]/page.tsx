"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  CircularProgress,
} from "@mui/material";

interface Product {
  id: string;
  name: string;
  stock: number;
  price: number;
  min_stock: number;
}

export default function ProductDetailPage() {
  const params = useParams(); // obtiene { id: "1" }
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!params?.id) return;

    const productId = Array.isArray(params.id) ? params.id[0] : params.id;

    fetch("/api/products")
      .then((res) => res.json())
      .then((data: Product[]) => {
        console.log("data", data[0].id, typeof data[0].id);
        console.log("productId", productId, typeof productId);
        const found = data.find((p) => p.id === productId);
        setProduct(found || null);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [params?.id]);

  console.log("params?.id", params?.id, typeof params?.id);
  console.log("product", product);
  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!product) {
    return (
      <Box sx={{ textAlign: "center", mt: 4 }}>
        <Typography variant="h6" color="error">
          Product not found
        </Typography>
        <Button
          variant="outlined"
          sx={{ mt: 2 }}
          onClick={() => router.push("/dashboard/products")}
        >
          Back to products
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
      <Card sx={{ maxWidth: 600, width: "100%", p: 2 }}>
        <CardContent>
          <Typography variant="h4" gutterBottom>
            {product.name}
          </Typography>

          <Typography variant="body1">
            <strong>Stock:</strong> {product.stock}
          </Typography>
          <Typography variant="body1">
            <strong>Price:</strong> ${product.price}
          </Typography>
          <Typography variant="body1">
            <strong>Minimum Stock:</strong> {product.min_stock}
          </Typography>

          {/* Botones de acción */}
          <Box sx={{ display: "flex", gap: 2, mt: 4 }}>
            <Button
              variant="contained"
              color="primary"
              onClick={() => alert("Edit feature coming soon")}
            >
              Edit
            </Button>
            <Button
              variant="outlined"
              color="error"
              onClick={() => alert("Delete feature coming soon")}
            >
              Delete
            </Button>
            <Button variant="text" onClick={() => router.push("/products")}>
              Back
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}

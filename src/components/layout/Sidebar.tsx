"use client";

import {
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Box,
} from "@mui/material";
import Link from "next/link";

const menuItems = [
  { text: "Dashboard", href: "/dashboard" },
  { text: "Products", href: "/dashboard/products" },
  { text: "Categories", href: "/dashboard/categories" },
  { text: "Suppliers", href: "/dashboard/suppliers" },
  { text: "Movements", href: "/dashboard/movements" },
  { text: "Reports", href: "/dashboard/reports" },
];

export default function Sidebar() {
  return (
    <Box
      component="nav"
      sx={{
        width: 240,
        flexShrink: 0,
        bgcolor: "background.paper",
        borderRight: "1px solid #ddd",
        height: "100vh",
      }}
    >
      <List>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton component={Link} href={item.href}>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );
}

import React, { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Paper,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  CircularProgress,
  Box,
  Button,
  Card,
  CardContent,
  CardActions,
  useMediaQuery,
} from "@mui/material";
import axios from "axios";

const BranchOrders = () => {
  const [orders, setOrders] = useState([]);
  const [branch, setBranch] = useState(null);
  const [loading, setLoading] = useState(true);
  const isMobile = useMediaQuery("(max-width:600px)");

  useEffect(() => {
    const fetchBranchOrders = async () => {
      try {
        const branchName = localStorage.getItem("name");
        if (!branchName) throw new Error("Branch not found for this user");

        const branchRes = await axios.get("http://localhost:3000/branches");
        const branchData = branchRes.data.find((b) => b.name === branchName);
        if (!branchData) throw new Error("Branch not found");
        setBranch(branchData);

        const orderRes = await axios.get("http://localhost:3000/orders");
        const branchOrders = orderRes.data.filter((o) => o.branchName === branchName);
        setOrders(branchOrders);
      } catch (error) {
        console.error("Failed to fetch branch orders:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBranchOrders();
  }, []);

  const handleDeliver = async (orderId) => {
    try {
      await axios.delete(`http://localhost:3000/orders/${orderId}`);
      setOrders((prev) => prev.filter((o) => o.id !== orderId));
    } catch (error) {
      console.error("Failed to mark order as delivered:", error);
    }
  };

  if (loading)
    return (
      <Box display="flex" justifyContent="center" mt={5}>
        <CircularProgress />
      </Box>
    );

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        📦 Orders for {branch?.name || "Your Branch"}
      </Typography>

      {orders.length === 0 ? (
        <Typography>No orders for this branch.</Typography>
      ) : isMobile ? (
        <Box display="flex" flexDirection="column" gap={2}>
          {orders.map((order) => (
            <Card key={order.id} variant="outlined">
              <CardContent>
                <Typography><strong>Order ID:</strong> {order.id}</Typography>
                <Typography><strong>Customer:</strong> {order.userName}</Typography>
                <Typography><strong>Contact:</strong> {order.contact}</Typography>
                <Typography><strong>Products:</strong></Typography>
                <Box pl={2}>
                  {order.products.map((p) => (
                    <Typography key={p.productId}>
                      {p.name} × {p.quantity} (Rs. {p.price})
                    </Typography>
                  ))}
                </Box>
                <Typography><strong>Total:</strong> Rs. {order.total}</Typography>
                <Typography><strong>Placed At:</strong> {new Date(order.placedAt).toLocaleString()}</Typography>
              </CardContent>
              <CardActions>
                <Button
                  variant="outlined"
                  size="small"
                  color="success"
                  onClick={() => handleDeliver(order.id)}
                >
                  Deliver
                </Button>
              </CardActions>
            </Card>
          ))}
        </Box>
      ) : (
        <Paper sx={{ overflowX: "auto" }}>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
                <TableCell><strong>Order ID</strong></TableCell>
                <TableCell><strong>Customer Name</strong></TableCell>
                <TableCell><strong>Contact</strong></TableCell>
                <TableCell><strong>Products</strong></TableCell>
                <TableCell><strong>Total</strong></TableCell>
                <TableCell><strong>Placed At</strong></TableCell>
                <TableCell><strong>Actions</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell>{order.id}</TableCell>
                  <TableCell>{order.userName}</TableCell>
                  <TableCell>{order.contact}</TableCell>
                  <TableCell>
                    {order.products.map((p) => (
                      <div key={p.productId}>
                        {p.name} × {p.quantity} (Rs. {p.price})
                      </div>
                    ))}
                  </TableCell>
                  <TableCell>Rs. {order.total}</TableCell>
                  <TableCell>{new Date(order.placedAt).toLocaleString()}</TableCell>
                  <TableCell>
                    <Button
                      variant="outlined"
                      size="small"
                      color="success"
                      onClick={() => handleDeliver(order.id)}
                    >
                      Deliver
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>
      )}
    </Container>
  );
};

export default BranchOrders;

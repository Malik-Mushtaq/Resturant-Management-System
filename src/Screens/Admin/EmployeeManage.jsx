import React, { useEffect } from "react";
import {
  Container,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  CircularProgress,
  Box,
  Card,
  CardContent,
  CardActions,
  Button,
  useMediaQuery,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { fetchEmployees } from "../../redux/slices/EmployeeSlice";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

const EmployeeManage = () => {
  const dispatch = useDispatch();
  const { list: employees = [], loading, error } = useSelector((state) => state.employees);
  const isMobile = useMediaQuery("(max-width:600px)");

  useEffect(() => {
    dispatch(fetchEmployees());
  }, [dispatch]);

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight="bold" mb={3}>
        👥 Employee List
      </Typography>

      {loading ? (
        <Box display="flex" justifyContent="center" alignItems="center" height={200}>
          <CircularProgress />
        </Box>
      ) : error ? (
        <Typography color="error">{error}</Typography>
      ) : employees.length === 0 ? (
        <Typography>No employees found.</Typography>
      ) : isMobile ? (
        // Mobile view with cards
        <Box display="flex" flexDirection="column" gap={2}>
          {employees.map((emp) => (
            <Card key={emp.id} variant="outlined">
              <CardContent>
                <Typography><strong>Name:</strong> {emp.name}</Typography>
                <Typography><strong>Contact:</strong> {emp.contact}</Typography>
                <Typography><strong>Email:</strong> {emp.email}</Typography>
                <Typography><strong>Branch:</strong> {emp.branchName || "N/A"}</Typography>
              </CardContent>
              
            </Card>
          ))}
        </Box>
      ) : (
        // Desktop view with table
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
                <TableCell><strong>Name</strong></TableCell>
                <TableCell><strong>Contact</strong></TableCell>
                <TableCell><strong>Email</strong></TableCell>
                <TableCell><strong>Branch Name</strong></TableCell>
               
              </TableRow>
            </TableHead>
            <TableBody>
              {employees.map((emp) => (
                <TableRow key={emp.id} hover>
                  <TableCell>{emp.name}</TableCell>
                  <TableCell>{emp.contact}</TableCell>
                  <TableCell>{emp.email}</TableCell>
                  <TableCell>{emp.branchName || "N/A"}</TableCell>
                
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Container>
  );
};

export default EmployeeManage;

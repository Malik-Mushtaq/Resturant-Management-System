import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  IconButton,
  Snackbar,
  Alert,
  useMediaQuery,
  Card,
  CardContent,
  CardActions,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { collection, query, where, getDocs, addDoc, updateDoc, doc, deleteDoc } from "firebase/firestore";
import { db } from "../../firebase/Firebase";

export default function EmployeeManage() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", contact: "", email: "" });
  const [snack, setSnack] = useState({ open: false, message: "", severity: "success" });

  const branchName = localStorage.getItem("name");
  const isMobile = useMediaQuery("(max-width:600px)");

  useEffect(() => {
    const fetchEmployees = async () => {
      setLoading(true);
      try {
        const q = query(collection(db, "employees"), where("branchName", "==", branchName));
        const snapshot = await getDocs(q);
        setEmployees(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      } catch (err) {
        setSnack({ open: true, message: err.message, severity: "error" });
      } finally {
        setLoading(false);
      }
    };
    if (branchName) fetchEmployees();
    else setLoading(false);
  }, [branchName]);

  const openAdd = () => {
    setEditing(null);
    setForm({ name: "", contact: "", email: "" });
    setOpen(true);
  };

  const openEdit = (emp) => {
    setEditing(emp);
    setForm({ name: emp.name, contact: emp.contact, email: emp.email });
    setOpen(true);
  };

  const handleSave = async () => {
    if (!form.name || !form.contact || !form.email) {
      setSnack({ open: true, message: "All fields are required", severity: "warning" });
      return;
    }

    try {
      if (editing) {
        await updateDoc(doc(db, "employees", editing.id), form);
        setEmployees(prev => prev.map(emp => emp.id === editing.id ? { ...emp, ...form } : emp));
        setSnack({ open: true, message: "Employee updated", severity: "success" });
      } else {
        const newEmp = { ...form, branchName };
        const docRef = await addDoc(collection(db, "employees"), newEmp);
        setEmployees(prev => [...prev, { id: docRef.id, ...newEmp }]);
        setSnack({ open: true, message: "Employee added", severity: "success" });
      }
      setOpen(false);
    } catch (err) {
      setSnack({ open: true, message: err.message, severity: "error" });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this employee? This action cannot be undone.")) return;
    try {
      await deleteDoc(doc(db, "employees", id));
      setEmployees(prev => prev.filter(emp => emp.id !== id));
      setSnack({ open: true, message: "Employee deleted", severity: "success" });
    } catch (err) {
      setSnack({ open: true, message: err.message, severity: "error" });
    }
  };

  if (loading) return <Typography>Loading...</Typography>;

  return (
    <Box p={2}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2} flexWrap="wrap" gap={1}>
        <Typography variant="h5" fontWeight="bold">
          🧑‍🤝‍🧑 Employees for {branchName}
        </Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={openAdd}>Add Employee</Button>
      </Box>

      {employees.length === 0 ? (
        <Typography align="center" sx={{ p: 4 }}>No employees found for your branch.</Typography>
      ) : (
        <Box display="grid" gridTemplateColumns={isMobile ? "1fr" : "repeat(auto-fit,minmax(250px,1fr))"} gap={2}>
          {employees.map(emp => (
            <Card key={emp.id} variant="outlined">
              <CardContent>
                <Typography><strong>Name:</strong> {emp.name}</Typography>
                <Typography><strong>Contact:</strong> {emp.contact}</Typography>
                <Typography><strong>Email:</strong> {emp.email}</Typography>
              </CardContent>
              <CardActions>
                <IconButton onClick={() => openEdit(emp)} color="primary"><EditIcon /></IconButton>
                <IconButton onClick={() => handleDelete(emp.id)} color="error"><DeleteIcon /></IconButton>
              </CardActions>
            </Card>
          ))}
        </Box>
      )}

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>{editing ? "Edit Employee" : "Add Employee"}</DialogTitle>
        <DialogContent>
          <Box display="flex" flexDirection="column" gap={2} pt={1}>
            <TextField label="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} fullWidth />
            <TextField label="Contact" value={form.contact} onChange={e => setForm({ ...form, contact: e.target.value })} fullWidth />
            <TextField label="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} fullWidth />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSave}>{editing ? "Update" : "Add"}</Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snack.open}
        autoHideDuration={3000}
        onClose={() => setSnack({ ...snack, open: false })}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert severity={snack.severity} onClose={() => setSnack({ ...snack, open: false })}>{snack.message}</Alert>
      </Snackbar>
    </Box>
  );
}

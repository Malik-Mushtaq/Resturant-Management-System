import React, { useEffect, useState } from "react";
import { doc, setDoc, deleteDoc } from "firebase/firestore";
import { db, auth } from "../../firebase/Firebase";
import axios from "axios";
import Swal from "sweetalert2";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Paper,
  TextField,
  useMediaQuery,
  Card,
  CardContent,
  CardActions,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { createUserWithEmailAndPassword } from "firebase/auth";

const BranchManagement = () => {
  const [branches, setBranches] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    managerId: "",
    email: "",
    password: "",
  });

  const isMobile = useMediaQuery("(max-width:600px)");
  const BASE_URL = "http://localhost:3000/branches";

  useEffect(() => {
    fetchBranches();
  }, []);

  const fetchBranches = async () => {
    try {
      const response = await axios.get(BASE_URL);
      setBranches(response.data);
    } catch (error) {
      Swal.fire("Error", "Failed to fetch branches.", "error");
    }
  };

  const handleInput = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleAddClick = () => {
    setFormData({ name: "", location: "", managerId: "", email: "", password: "" });
    setEditingId(null);
    setOpen(true);
  };

  const handleEditClick = (branch) => {
    setFormData({
      name: branch.name || "",
      location: branch.location || "",
      managerId: branch.managerId || "",
      email: branch.email || "",
      password: "",
    });
    setEditingId(branch.id);
    setOpen(true);
  };

  const handleSave = async () => {
    const { name, location, managerId, email, password } = formData;
    const inventory = { chicken: 0, beef: 0, mutton: 0, bread: 0, fries: 0 };

    if (!name || !location || !managerId || !email || (!editingId && !password)) {
      return Swal.fire("Validation Error", "All fields are required.", "warning");
    }

    try {
      if (editingId) {
        // Update JSON server
        await axios.put(`${BASE_URL}/${editingId}`, { id: editingId, name, location, managerId, email });
        // Update Firestore
        await setDoc(doc(db, "branches", editingId.toString()), { name, location, managerId, email }, { merge: true });
        Swal.fire("Updated", "Branch updated successfully.", "success");
      } else {
        // Create Firebase Auth User → UID
        const userCred = await createUserWithEmailAndPassword(auth, email, password);
        const uid = userCred.user.uid;
        // Save in JSON Server
        const res = await axios.post(BASE_URL, { name, location, managerId, email, uid, inventory });
        // Save in Firestore
        await setDoc(doc(db, "branches", res.data.id.toString()), { name, location, managerId, email, uid });
        Swal.fire("Added", "New branch added successfully.", "success");
      }

      setOpen(false);
      fetchBranches();
    } catch (error) {
      Swal.fire("Error", error.message, "error");
    }
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won’t be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      try {
        await axios.delete(`${BASE_URL}/${id}`);
        await deleteDoc(doc(db, "branches", id.toString()));
        setBranches((prev) => prev.filter((b) => b.id !== id));
        Swal.fire("Deleted!", "Branch has been deleted.", "success");
      } catch (error) {
        Swal.fire("Error", "Failed to delete branch.", "error");
      }
    }
  };

  const capitalize = (str) => (str ? str.charAt(0).toUpperCase() + str.slice(1).toLowerCase() : "");

  return (
    <div className="max-w-7xl mx-auto mt-10 p-3">
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <h1 className="text-3xl font-bold text-gray-800">Branch Management</h1>
        <button
          onClick={handleAddClick}
          className="bg-green-500 px-5 py-2 text-white rounded-md hover:bg-green-600 transition duration-200"
        >
          Add New Branch
        </button>
      </div>

      {/* Responsive List */}
      <div className="flex flex-col gap-4">
        {branches.length === 0 ? (
          <Typography align="center">No branches found.</Typography>
        ) : isMobile ? (
          branches.map((branch) => (
            <Card key={branch.id} variant="outlined" className="shadow-md">
              <CardContent>
                <Typography><strong>ID:</strong> {branch.id}</Typography>
                <Typography><strong>Name:</strong> {capitalize(branch.name)}</Typography>
                <Typography><strong>Location:</strong> {capitalize(branch.location)}</Typography>
                <Typography><strong>Manager ID:</strong> {capitalize(branch.managerId)}</Typography>
                <Typography><strong>Email:</strong> {branch.email}</Typography>
              </CardContent>
              <CardActions>
                <Button onClick={() => handleEditClick(branch)} variant="outlined" color="success" size="small">
                  <EditIcon />
                </Button>
                <Button onClick={() => handleDelete(branch.id)} variant="outlined" color="error" size="small">
                  <DeleteIcon />
                </Button>
              </CardActions>
            </Card>
          ))
        ) : (
          <Paper className="shadow-md rounded-lg overflow-x-auto">
            <TableContainer>
              <Table>
                <TableHead className="bg-gray-100">
                  <TableRow>
                    <TableCell className="font-bold px-4 py-2">ID</TableCell>
                    <TableCell className="font-bold px-4 py-2">Branch Name</TableCell>
                    <TableCell className="font-bold px-4 py-2">Location</TableCell>
                    <TableCell className="font-bold px-4 py-2">Manager Id</TableCell>
                    <TableCell className="font-bold px-4 py-2">Email</TableCell>
                    <TableCell className="font-bold px-4 py-2 text-center">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {branches.map((branch, index) => (
                    <TableRow key={branch.id} className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                      <TableCell className="px-4 py-2">{branch.id}</TableCell>
                      <TableCell className="px-4 py-2">{capitalize(branch.name)}</TableCell>
                      <TableCell className="px-4 py-2">{capitalize(branch.location)}</TableCell>
                      <TableCell className="px-4 py-2">{capitalize(branch.managerId)}</TableCell>
                      <TableCell className="px-4 py-2">{branch.email}</TableCell>
                      <TableCell className="px-4 py-2 text-center">
                        <Button onClick={() => handleEditClick(branch)} variant="outlined" color="success" size="small" className="mx-1 rounded-full hover:bg-green-50">
                          <EditIcon fontSize="small" />
                        </Button>
                        <Button onClick={() => handleDelete(branch.id)} variant="outlined" color="error" size="small" className="mx-1 rounded-full hover:bg-red-50">
                          <DeleteIcon fontSize="small" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        )}
      </div>

      {/* Add/Edit Modal */}
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>{editingId ? "Edit Branch" : "Add New Branch"}</DialogTitle>
        <DialogContent>
          <TextField label="Branch Name" name="name" value={formData.name} onChange={handleInput} fullWidth margin="normal" />
          <TextField label="Location" name="location" value={formData.location} onChange={handleInput} fullWidth margin="normal" />
          <TextField label="Manager ID" name="managerId" value={formData.managerId} onChange={handleInput} fullWidth margin="normal" />
          <TextField label="Email" name="email" value={formData.email} onChange={handleInput} fullWidth margin="normal" />
          {!editingId && <TextField label="Password" name="password" type="password" value={formData.password} onChange={handleInput} fullWidth margin="normal" />}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSave}>{editingId ? "Update" : "Add"}</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default BranchManagement;

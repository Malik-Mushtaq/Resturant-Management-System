import React, { useEffect, useState } from "react";
import {
  Container,
  Typography,
  CircularProgress,
  Box,
  Paper,
  Button,
} from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addToCart } from "../../redux/Slices/CartSlice";
import Swal from "sweetalert2";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productRes, offerRes] = await Promise.all([
          axios.get(`http://localhost:3000/products/${id}`),
          axios.get("http://localhost:3000/offers"),
        ]);

        setProduct(productRes.data);
        setOffers(offerRes.data);
      } catch (err) {
        console.error("Error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const getActiveDiscount = () => {
    const today = new Date();

    const validOffers = offers.filter((offer) => {
      const expiry = new Date(offer.validUntil);
      return expiry >= today;
    });

    return validOffers.length > 0
      ? Math.max(...validOffers.map((o) => o.discount))
      : 0;
  };

  const discount = getActiveDiscount();
  const finalPrice = discount
    ? product?.price - (product?.price * discount) / 100
    : product?.price;

  const handleAddToCart = () => {
    const productWithDiscount = {
      ...product,
      finalPrice: finalPrice.toFixed(0), // Pass discounted price to cart
    };

    dispatch(addToCart(productWithDiscount));

    Swal.fire({
      icon: "success",
      title: "Added to Cart!",
      text: `${product.name} has been added to your cart.`,
      showConfirmButton: false,
      timer: 1500,
    }).then(() => {
      navigate("/home/cart");
    });
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" mt={5}>
        <CircularProgress />
      </Box>
    );
  }

  if (!product) {
    return (
      <Container>
        <Typography variant="h6" color="error">
          Product not found.
        </Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Paper elevation={4} sx={{ p: 3 }}>
        <Typography variant="h5" fontWeight="bold">
          {product.name}
        </Typography>

        {discount ? (
          <>
            <Typography
              variant="body2"
              sx={{ textDecoration: "line-through", color: "gray", mt: 2 }}
            >
              Original Price: Rs. {product.price}
            </Typography>
            <Typography variant="h6" fontWeight="bold" color="green">
              Discounted Price: Rs. {finalPrice.toFixed(0)} ({discount}% OFF)
            </Typography>
          </>
        ) : (
          <Typography variant="h6" sx={{ my: 2 }}>
            Price: Rs. {product.price}
          </Typography>
        )}

        <Typography variant="body1" color="text.secondary" mb={2} mt={1}>
          This is a delicious item from our menu, made with high-quality ingredients.
        </Typography>

        <Button variant="contained" color="primary" onClick={handleAddToCart}>
          Add to Cart & Go to Cart
        </Button>
      </Paper>
    </Container>
  );
};

export default ProductDetail;
    
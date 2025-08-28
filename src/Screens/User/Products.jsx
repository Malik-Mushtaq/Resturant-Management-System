import React, { useEffect, useState } from "react";
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  CardActions,
  Button,
  CircularProgress,
  Box,
  Paper,
} from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProductsAndOffers = async () => {
      try {
        const [productRes, offerRes] = await Promise.all([
          axios.get("http://localhost:3000/products"),
          axios.get("http://localhost:3000/offers"),
        ]);

        setProducts(productRes.data);
        setOffers(offerRes.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProductsAndOffers();
  }, []);

  const getActiveOffer = () => {
    const today = new Date();
    const validOffers = offers.filter((offer) => new Date(offer.validUntil) >= today);
    if (validOffers.length > 0) {
      return validOffers.reduce((prev, current) => (prev.discount > current.discount ? prev : current));
    }
    return null;
  };

  const activeOffer = getActiveOffer();

  const getDiscountedPrice = (price) => {
    return activeOffer ? price - (price * activeOffer.discount) / 100 : price;
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        🍔 Our Products
      </Typography>

      {/* Offer Banner */}
      {activeOffer && (
        <Paper
          elevation={4}
          sx={{
            p: 3,
            mb: 4,
            textAlign: "center",
            background: "linear-gradient(90deg, #ff8a00, #e52e71)",
            color: "white",
            borderRadius: 3,
          }}
        >
          <Typography variant="h6" fontWeight="bold">
            🎉 {activeOffer.title} — {activeOffer.discount}% OFF!
          </Typography>
          <Typography variant="body2">{activeOffer.description}</Typography>
          <Typography variant="caption">
            Valid until: {new Date(activeOffer.validUntil).toLocaleDateString()}
          </Typography>
        </Paper>
      )}

      {loading ? (
        <Box display="flex" justifyContent="center" mt={4}>
          <CircularProgress />
        </Box>
      ) : (
        <Grid container spacing={3}>
          {products.length > 0 ? (
            products.map((product) => {
              const finalPrice = getDiscountedPrice(product.price);
              return (
                <Grid item xs={12} sm={6} md={4} key={product.id}>
                  <Card
                    elevation={6}
                    sx={{
                      height: "100%",
                      transition: "transform 0.3s",
                      "&:hover": { transform: "scale(1.05)" },
                      borderRadius: 3,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    }}
                  >
                    <CardContent>
                      <Typography variant="h6" fontWeight="bold" gutterBottom>
                        {product.name}
                      </Typography>

                      {activeOffer ? (
                        <>
                          <Typography
                            variant="body2"
                            sx={{ textDecoration: "line-through", color: "gray" }}
                          >
                            Rs. {product.price}
                          </Typography>
                          <Typography variant="body1" fontWeight="bold" color="green">
                            Now: Rs. {finalPrice.toFixed(0)} ({activeOffer.discount}% OFF)
                          </Typography>
                        </>
                      ) : (
                        <Typography variant="body1">Price: Rs. {product.price}</Typography>
                      )}
                    </CardContent>

                    <CardActions sx={{ px: 2, pb: 2 }}>
                      <Button
                        variant="outlined"
                        size="small"
                        onClick={() => navigate(`${product.id}`)}
                      >
                        View Details
                      </Button>
                    </CardActions>
                  </Card>
                </Grid>
              );
            })
          ) : (
            <Typography>No products found.</Typography>
          )}
        </Grid>
      )}
    </Container>
  );
};

export default ProductList;

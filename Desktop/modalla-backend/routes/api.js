import { Router } from "express";
import Product from "../models/Product.js";
import User from "../models/User.js";
import Order from "../models/Order.js";

const router = Router();

// 🧩 ÜRÜNLER
router.get("/products", async (req, res) => {
  try {
    const list = await Product.find().sort({ createdAt: -1 });

    // Boş değerleri düzeltelim (undefined olanları filtreleyelim)
    const cleanList = list.map((p) => ({
      _id: p._id,
      title: p.title || "İsimsiz Ürün",
      price: p.price || 0,
      imageUrl: p.imageUrl || "https://via.placeholder.com/300x300?text=Modalla",
      description: p.description || "",
      category: p.category || "Genel",
      stock: p.stock ?? 0,
      isActive: p.isActive ?? true,
      createdAt: p.createdAt,
    }));

    res.json(cleanList);
  } catch (err) {
    console.error("GET /products error:", err);
    res.status(500).json({ error: err.message });
  }
});

// 🧩 ÜRÜN EKLEME
router.post("/products", async (req, res) => {
  try {
    const body = req.body;
    const product = new Product({
      title: body.title,
      price: body.price,
      imageUrl: body.imageUrl,
      description: body.description,
      category: body.category,
      stock: body.stock,
      isActive: body.isActive !== false, // varsayılan aktif
    });

    await product.save();
    res.status(201).json(product);
  } catch (err) {
    console.error("POST /products error:", err);
    res.status(500).json({ error: err.message });
  }
});

// 🧩 ÜRÜN GÜNCELLEME
router.put("/products/:id", async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ error: "Product not found" });
    res.json(updated);
  } catch (err) {
    console.error("PUT /products/:id error:", err);
    res.status(500).json({ error: err.message });
  }
});

// 🧩 ÜRÜN SİLME
router.delete("/products/:id", async (req, res) => {
  try {
    const del = await Product.findByIdAndDelete(req.params.id);
    if (!del) return res.status(404).json({ error: "Product not found" });
    res.json({ ok: true });
  } catch (err) {
    console.error("DELETE /products/:id error:", err);
    res.status(500).json({ error: err.message });
  }
});

// 🧩 KULLANICILAR
router.get("/users", async (req, res) => {
  try {
    const list = await User.find().sort({ createdAt: -1 });
    res.json(list);
  } catch (err) {
    console.error("GET /users error:", err);
    res.status(500).json({ error: err.message });
  }
});

// 🧩 SİPARİŞLER
router.get("/orders", async (req, res) => {
  try {
    const list = await Order.find().sort({ createdAt: -1 });
    res.json(list);
  } catch (err) {
    console.error("GET /orders error:", err);
    res.status(500).json({ error: err.message });
  }
});

export default router;

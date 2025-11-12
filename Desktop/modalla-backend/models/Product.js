import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  title: { type: String, required: true },          // ürün başlığı
  description: { type: String, default: "" },       // açıklama
  price: { type: Number, required: true },          // fiyat
  imageUrl: { type: String, default: "" },          // resim linki
  category: { type: String, default: "Genel" },     // kategori
  stock: { type: Number, default: 0 },              // stok
  isActive: { type: Boolean, default: true },       // aktif/pasif durumu
  createdAt: { type: Date, default: Date.now },     // oluşturulma zamanı
});

export default mongoose.model("Product", productSchema);

import mongoose from "mongoose";
const productSchema = new mongoose.Schema({
  nome: String,
  preco: Number,
  imagem: String,
  categoria: String,
});
export default mongoose.model("Product", productSchema);

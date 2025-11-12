import mongoose from 'mongoose';


const orderSchema = new mongoose.Schema(
{
userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
items: [
{
productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
title: String,
quantity: { type: Number, default: 1 },
price: { type: Number, required: true }
}
],
total: { type: Number, required: true },
status: { type: String, enum: ['pending', 'paid', 'shipped', 'completed', 'cancelled'], default: 'pending' }
},
{ timestamps: true }
);


export default mongoose.model('Order', orderSchema);
import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  clerkId: { type: String, required: true, unique: true },
  name: String,
  email: { type: String, required: true },
  image: String,
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  wishlist: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }],
  addresses: [{
    fullName: String, phone: String, street: String, city: String, state: String, pincode: String,
  }],
}, { timestamps: true });

export default mongoose.models.User || mongoose.model('User', UserSchema);

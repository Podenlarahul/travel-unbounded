import mongoose from 'mongoose';
const EnquirySchema = new mongoose.Schema({
  fullName: { type: String, required: true, trim: true },
  countryCode: { type: String, required: true },
  contactNumber: { type: String, required: true },
  email: { type: String, required: true },
  dateOfTravel: { type: Date, required: true },
  numberOfPeople: { type: Number, required: true, min: 1 },
  hotelCategory: { type: String, enum: ['Standard','Deluxe','Luxury'], required: true },
  numberOfChildren: { type: Number, min: 0, default: 0 },
  createdAt: { type: Date, default: Date.now }
});
export default mongoose.models.Enquiry || mongoose.model('Enquiry', EnquirySchema);

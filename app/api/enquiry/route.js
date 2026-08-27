import dbConnect from '@/lib/mongodb';
import Enquiry from '@/models/Enquiry';
export async function POST(req) {
  try {
    const body = await req.json();
    const { fullName, contactNumber, countryCode, email, dateOfTravel, numberOfPeople, hotelCategory, numberOfChildren } = body;
    if (!fullName || !fullName.trim()) return Response.json({ success: false, message: 'Full Name is required' }, { status: 400 });
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) return Response.json({ success: false, message: 'Valid email required' }, { status: 400 });
    if (!contactNumber || !/^\d{7,15}$/.test(contactNumber)) return Response.json({ success: false, message: 'Valid phone required' }, { status: 400 });
    if (!dateOfTravel || new Date(dateOfTravel) <= new Date(new Date().setHours(0,0,0,0))) return Response.json({ success: false, message: 'Travel date must be in future' }, { status: 400 });
    if (!numberOfPeople || Number(numberOfPeople) < 1) return Response.json({ success: false, message: 'Number of people must be >=1' }, { status: 400 });
    if (Number(numberOfChildren) < 0) return Response.json({ success: false, message: 'Children cannot be negative' }, { status: 400 });
    if (!['Standard','Deluxe','Luxury'].includes(hotelCategory)) return Response.json({ success: false, message: 'Invalid hotel category' }, { status: 400 });
    await dbConnect();
    const enquiry = await Enquiry.create({ fullName: fullName.trim(), countryCode, contactNumber, email, dateOfTravel, numberOfPeople: Number(numberOfPeople), hotelCategory, numberOfChildren: Number(numberOfChildren) });
    return Response.json({ success: true, message: 'Enquiry submitted successfully', id: enquiry._id }, { status: 201 });
  } catch (error) {
    console.error(error);
    return Response.json({ success: false, message: 'Something went wrong while submitting your enquiry. Please try again.' }, { status: 500 });
  }
}

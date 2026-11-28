import { NextResponse } from 'next/server';
import connectToDatabase from '../../../../lib/mongodb';
import Complaint from '../../../../models/Complaint';

export async function GET(request, { params }) {
  try {
    const { id } = params;
    if (!id) {
      return NextResponse.json({ success: false, error: 'Complaint ID is required' }, { status: 400 });
    }

    let dbConnected = false;
    try {
      await connectToDatabase();
      dbConnected = true;
    } catch (e) {
      console.warn("MongoDB not reachable:", e.message);
    }

    if (dbConnected) {
      // Find by ackNumber or _id
      const query = id.startsWith('CYB-') ? { ackNumber: id.toUpperCase() } : { _id: id };
      const complaint = await Complaint.findOne(query);

      if (complaint) {
        return NextResponse.json({ success: true, complaint });
      }
    }

    return NextResponse.json({ success: false, error: 'Complaint not found' }, { status: 404 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PATCH(request, { params }) {
  try {
    const { id } = params;
    const body = await request.json();

    await connectToDatabase();

    const query = id.startsWith('CYB-') ? { ackNumber: id.toUpperCase() } : { _id: id };
    const updated = await Complaint.findOneAndUpdate(
      query,
      { $set: body },
      { new: true }
    );

    if (!updated) {
      return NextResponse.json({ success: false, error: 'Complaint not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, complaint: updated });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

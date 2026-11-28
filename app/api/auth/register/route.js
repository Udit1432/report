import { NextResponse } from 'next/server';
import connectToDatabase from '../../../../lib/mongodb';
import User from '../../../../models/User';

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, phone, aadhaar, city, password } = body;

    if (!name || !email || !phone) {
      return NextResponse.json(
        { success: false, error: 'Name, email, and phone are required' },
        { status: 400 }
      );
    }

    let dbConnected = false;
    try {
      await connectToDatabase();
      dbConnected = true;
    } catch (dbErr) {
      console.warn("MongoDB connection deferred:", dbErr.message);
    }

    if (dbConnected) {
      const existingUser = await User.findOne({ $or: [{ email }, { phone }] });
      if (existingUser) {
        return NextResponse.json({
          success: true,
          user: existingUser,
          message: 'Account already exists. Logged in successfully.',
        });
      }

      const newUser = await User.create({
        name,
        email,
        phone,
        password: password || 'citizen123',
        role: 'citizen',
        aadhaarLast4: aadhaar ? aadhaar.slice(-4) : 'XXXX',
        city: city || 'Not specified',
      });

      return NextResponse.json({
        success: true,
        user: {
          id: newUser._id.toString(),
          name: newUser.name,
          email: newUser.email,
          phone: newUser.phone,
          role: newUser.role,
          aadhaarLast4: newUser.aadhaarLast4,
          city: newUser.city,
        },
      });
    }

    // Offline fallback
    return NextResponse.json({
      success: true,
      offline: true,
      user: {
        id: `usr_offline_${Date.now()}`,
        name,
        email,
        phone,
        role: 'citizen',
        aadhaarLast4: aadhaar ? aadhaar.slice(-4) : 'XXXX',
        city: city || 'Not specified',
      },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

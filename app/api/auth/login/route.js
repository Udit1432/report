import { NextResponse } from 'next/server';
import connectToDatabase from '../../../../lib/mongodb';
import User from '../../../../models/User';

export async function POST(request) {
  try {
    const body = await request.json();
    const { role = 'citizen', email, phone, badgeNumber, password, pin, customData } = body;

    let dbConnected = false;
    try {
      await connectToDatabase();
      dbConnected = true;
    } catch (dbErr) {
      console.warn("MongoDB connection deferred, proceeding with hybrid handler:", dbErr.message);
    }

    if (dbConnected) {
      let foundUser = null;

      if (role === 'officer') {
        const query = badgeNumber ? { badgeNumber: badgeNumber.toUpperCase() } : { email };
        foundUser = await User.findOne(query);

        if (!foundUser) {
          // Seed default demo officer if not exists
          foundUser = await User.create({
            name: 'Inspector Vikram Sharma',
            email: email || 'v.sharma@cybercell.delhipolice.gov.in',
            phone: '+91 98112 00409',
            role: 'officer',
            badgeNumber: (badgeNumber || 'CYB-DEL-409').toUpperCase(),
            rank: 'Cyber Crime Unit Inspector',
            jurisdiction: 'Central Cyber Cell Headquarters',
          });
        }
      } else {
        // Citizen login
        const query = email ? { email } : { phone };
        foundUser = await User.findOne(query);

        if (!foundUser) {
          // Seed citizen if matching demo
          foundUser = await User.create({
            name: customData?.name || (phone === '9876543210' ? 'Rajesh Kumar' : 'Citizen Complainant'),
            email: email || (phone ? `${phone}@cyberportal.gov.in` : 'rajesh.kumar@example.com'),
            phone: phone || '+91 98765 43210',
            role: 'citizen',
            aadhaarLast4: customData?.aadhaarLast4 || '8492',
            city: customData?.city || 'New Delhi',
          });
        }
      }

      return NextResponse.json({
        success: true,
        user: {
          id: foundUser._id.toString(),
          name: foundUser.name,
          email: foundUser.email,
          phone: foundUser.phone,
          role: foundUser.role,
          badgeNumber: foundUser.badgeNumber,
          rank: foundUser.rank,
          jurisdiction: foundUser.jurisdiction,
          aadhaarLast4: foundUser.aadhaarLast4,
          city: foundUser.city,
        },
      });
    }

    // Fallback if DB is disconnected
    return NextResponse.json({
      success: true,
      offline: true,
      user: {
        id: `offline_${role}_${Date.now()}`,
        name: role === 'officer' ? 'Inspector Vikram Sharma' : (customData?.name || 'Rajesh Kumar'),
        email: email || (role === 'officer' ? 'v.sharma@cybercell.gov.in' : 'citizen@portal.gov.in'),
        phone: phone || '+91 98765 43210',
        role,
        badgeNumber: badgeNumber || 'CYB-DEL-409',
      },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

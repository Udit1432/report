import { NextResponse } from 'next/server';
import connectToDatabase from '../../../lib/mongodb';
import Complaint from '../../../models/Complaint';

export async function GET(request) {
  try {
    let dbConnected = false;
    try {
      await connectToDatabase();
      dbConnected = true;
    } catch (e) {
      console.warn("MongoDB not reachable:", e.message);
    }

    if (!dbConnected) {
      return NextResponse.json({ success: true, offline: true, complaints: [] });
    }

    const { searchParams } = new URL(request.url);
    const phone = searchParams.get('phone');
    const email = searchParams.get('email');

    let filter = {};
    if (phone) filter.complainantPhone = phone;
    else if (email) filter.complainantEmail = email;

    const complaints = await Complaint.find(filter).sort({ createdAt: -1 }).limit(50);
    return NextResponse.json({ success: true, complaints });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();

    const ackNumber = `CYB-2026-${Math.floor(10000 + Math.random() * 90000)}`;

    const initialTimeline = [
      {
        step: 1,
        title: "Complaint Registered & Token Issued",
        date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
        desc: "Official complaint receipt generated & acknowledgment token dispatched via SMS.",
        done: true,
      },
      {
        step: 2,
        title: "Assigned to Cyber Crime Investigation Officer (IO)",
        date: "Pending Assignment",
        desc: "Assigned to Cyber Crime Cell for electronic footprint tracking & IPDR analysis.",
        done: false,
      },
      {
        step: 3,
        title: "Section 91 CrPC Notice Sent to Banks / Telcos",
        date: "Pending Notice",
        desc: "Legal freezing notice to beneficiary banks and telecom nodal authority.",
        done: false,
      },
      {
        step: 4,
        title: "Forensic Analysis & Account Freezing in Progress",
        date: "Pending",
        desc: "Forensic extraction of call records, IP logs, and merchant payment gateway KYC.",
        done: false,
      },
      {
        step: 5,
        title: "Official FIR Lodged & Court Notice Generated",
        date: "Estimated 24-48 hrs",
        desc: "Formal court FIR docket generation and formal magistrate notification.",
        done: false,
      },
    ];

    let dbConnected = false;
    try {
      await connectToDatabase();
      dbConnected = true;
    } catch (e) {
      console.warn("MongoDB connection deferred:", e.message);
    }

    if (dbConnected) {
      const newComplaint = await Complaint.create({
        ...body,
        ackNumber,
        stage: 1,
        bankNoticeIssued: false,
        timeline: initialTimeline,
      });

      return NextResponse.json({
        success: true,
        ackNumber,
        complaint: newComplaint,
      });
    }

    // Offline / direct response
    return NextResponse.json({
      success: true,
      offline: true,
      ackNumber,
      complaint: {
        ...body,
        ackNumber,
        stage: 1,
        bankNoticeIssued: false,
        timeline: initialTimeline,
      },
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

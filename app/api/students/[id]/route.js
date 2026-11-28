import { NextResponse } from 'next/server';
import prisma from '../../../../lib/prisma';

// GET /api/students/[id] - Get a single student
export async function GET(request, { params }) {
  try {
    const { id } = params;
    const student = await prisma.student.findUnique({
      where: { id },
    });

    if (!student) {
      return NextResponse.json(
        { success: false, error: 'Student not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, student });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

// PUT /api/students/[id] - Update a student record
export async function PUT(request, { params }) {
  try {
    const { id } = params;
    const body = await request.json();

    const student = await prisma.student.update({
      where: { id },
      data: body,
    });

    return NextResponse.json({ success: true, student });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

// DELETE /api/students/[id] - Delete a student record
export async function DELETE(request, { params }) {
  try {
    const { id } = params;
    await prisma.student.delete({
      where: { id },
    });

    return NextResponse.json({
      success: true,
      message: 'Student deleted successfully',
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

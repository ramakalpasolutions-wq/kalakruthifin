import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Admin from '@/models/Admin';
import bcrypt from 'bcryptjs';

export async function GET() {
  try {
    await connectDB();

    // 🔥 Delete existing admin first (force reset)
    await Admin.deleteMany({ username: 'admin' });

    // Hash password
    const hashedPassword = await bcrypt.hash('admin123', 12);

    // Create fresh admin
    await Admin.create({
      username: 'admin',
      password: hashedPassword,
    });

    // Verify it works immediately
    const testAdmin = await Admin.findOne({ username: 'admin' });
    const isMatch = await bcrypt.compare('admin123', testAdmin.password);

    return NextResponse.json({
      message: 'Admin recreated successfully',
      username: 'admin',
      password: 'admin123',
      passwordVerified: isMatch, // Should be true
    });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
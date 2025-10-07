import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';

// GET - Read all contacts
export async function GET() {
  try {
    const [rows] = await db.execute('SELECT * FROM contacts ORDER BY created_at DESC');
    return NextResponse.json(rows);
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json({ error: 'Failed to fetch contacts' }, { status: 500 });
  }
}

// POST - Create new contact
export async function POST(request: NextRequest) {
  try {
    const { name, email, message } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
    }

    const [result] = await db.execute(
      'INSERT INTO contacts (name, email, message, created_at) VALUES (?, ?, ?, NOW())',
      [name, email, message]
    ) as any;

    return NextResponse.json({ success: true, id: result.insertId, message: 'Contact saved successfully' });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json({ error: 'Failed to save contact' }, { status: 500 });
  }
}

// PUT - Update contact
export async function PUT(request: NextRequest) {
  try {
    const { id, name, email, message } = await request.json();

    if (!id || !name || !email || !message) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
    }

    await db.execute(
      'UPDATE contacts SET name = ?, email = ?, message = ? WHERE id = ?',
      [name, email, message, id]
    );

    return NextResponse.json({ success: true, message: 'Contact updated successfully' });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json({ error: 'Failed to update contact' }, { status: 500 });
  }
}

// DELETE - Delete contact
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'ID is required' }, { status: 400 });
    }

    await db.execute('DELETE FROM contacts WHERE id = ?', [id]);
    return NextResponse.json({ success: true, message: 'Contact deleted successfully' });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json({ error: 'Failed to delete contact' }, { status: 500 });
  }
}
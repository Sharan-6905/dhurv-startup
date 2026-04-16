import { NextResponse } from 'next/server';
import sqlite3 from 'sqlite3';
import path from 'path';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email } = body;

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    const dbPath = path.join(process.cwd(), 'database.db');
    
    // Wrap sqlite3 operations in a Promise because route.ts is async
    const result = await new Promise((resolve, reject) => {
      const db = new sqlite3.Database(dbPath, sqlite3.OPEN_READWRITE | sqlite3.OPEN_CREATE, (err) => {
        if (err) {
          return reject(err);
        }
        
        db.run(`CREATE TABLE IF NOT EXISTS waitlist (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT UNIQUE NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )`, (err) => {
          if (err) return reject(err);
          
          db.run(`INSERT INTO waitlist (email) VALUES (?)`, [email], function(this: any, err) {
            if (err) {
              if (err.message.includes('UNIQUE constraint failed')) {
                resolve({ status: 409, error: 'Email is already on the waitlist' });
              } else {
                reject(err);
              }
            } else {
              resolve({ status: 201, message: 'Successfully joined waitlist', id: this.lastID });
            }
            db.close();
          });
        });
      });
    });

    const resData = result as any;
    if (resData.error) {
      return NextResponse.json({ error: resData.error }, { status: resData.status });
    }

    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || 'smtp.gmail.com',
        port: parseInt(process.env.SMTP_PORT || '465', 10),
        secure: process.env.SMTP_PORT === '465', // true for 465, false for other ports
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      const mailOptions = {
        from: process.env.SMTP_FROM || '"Early Access" <noreply@yourdomain.com>',
        to: email,
        subject: 'Welcome to the Early Access Waitlist!',
        text: 'Thank you for joining our early access waitlist! We will notify you as soon as we are ready for you.',
        html: '<p>Thank you for joining our early access waitlist! We will notify you as soon as we are ready for you.</p>',
      };

      await transporter.sendMail(mailOptions);
      console.log(`Confirmation email sent to ${email}`);
    } catch (emailError: any) {
      console.error('Error sending confirmation email:', emailError.message);
      // We log the error but don't fail the request since they are already saved to the database
    }

    return NextResponse.json({ message: resData.message, id: resData.id }, { status: 201 });

  } catch (error: any) {
    console.error('Error inserting email:', error.message);
    return NextResponse.json({ error: 'Failed to join waitlist' }, { status: 500 });
  }
}

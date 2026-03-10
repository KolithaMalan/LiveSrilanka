import { NextResponse } from 'next/server';
const { isAuthenticated } = require('@/lib/auth');

export async function POST(request) {
    try {
        const token = request.cookies.get('admin_token');
        if (!token) {
            return NextResponse.json({ authenticated: false });
        }
        const { verifyToken } = require('@/lib/auth');
        const decoded = verifyToken(token.value);
        return NextResponse.json({ authenticated: !!decoded });
    } catch {
        return NextResponse.json({ authenticated: false });
    }
}

import { NextResponse } from 'next/server';
const { getNewsById, updateNews, deleteNews } = require('@/lib/db');
const { isAuthenticated } = require('@/lib/auth');

export async function GET(request, { params }) {
    try {
        const { id } = await params;
        const news = getNewsById(parseInt(id));
        if (!news) {
            return NextResponse.json(
                { error: 'News not found' },
                { status: 404 }
            );
        }
        return NextResponse.json(news);
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to fetch news' },
            { status: 500 }
        );
    }
}

export async function PUT(request, { params }) {
    try {
        if (!isAuthenticated(request)) {
            return NextResponse.json(
                { error: 'Unauthorized' },
                { status: 401 }
            );
        }

        const { id } = await params;
        const existing = getNewsById(parseInt(id));
        if (!existing) {
            return NextResponse.json(
                { error: 'News not found' },
                { status: 404 }
            );
        }

        const body = await request.json();
        const { title, content, image_url, category, is_breaking } = body;

        const validCategories = ['earliest', 'sport', 'world', 'video'];
        if (category && !validCategories.includes(category)) {
            return NextResponse.json(
                { error: 'Invalid category' },
                { status: 400 }
            );
        }

        const updated = updateNews(parseInt(id), {
            title: title || existing.title,
            content: content || existing.content,
            image_url: image_url || existing.image_url,
            category: category || existing.category,
            is_breaking: is_breaking !== undefined ? is_breaking : existing.is_breaking,
        });

        return NextResponse.json(updated);
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to update news' },
            { status: 500 }
        );
    }
}

export async function DELETE(request, { params }) {
    try {
        if (!isAuthenticated(request)) {
            return NextResponse.json(
                { error: 'Unauthorized' },
                { status: 401 }
            );
        }

        const { id } = await params;
        const existing = getNewsById(parseInt(id));
        if (!existing) {
            return NextResponse.json(
                { error: 'News not found' },
                { status: 404 }
            );
        }

        deleteNews(parseInt(id));
        return NextResponse.json({ success: true, message: 'News deleted successfully' });
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to delete news' },
            { status: 500 }
        );
    }
}

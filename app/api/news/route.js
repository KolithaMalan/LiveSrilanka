import { NextResponse } from 'next/server';
const { getAllNews, createNews, getNewsByCategories, getBreakingNews } = require('@/lib/db');
const { isAuthenticated } = require('@/lib/auth');

export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const category = searchParams.get('category');
        const grouped = searchParams.get('grouped');
        const breaking = searchParams.get('breaking');

        if (breaking === 'true') {
            const news = getBreakingNews();
            return NextResponse.json(news);
        }

        if (grouped === 'true') {
            const news = getNewsByCategories();
            return NextResponse.json(news);
        }

        const news = getAllNews(category);
        return NextResponse.json(news);
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to fetch news' },
            { status: 500 }
        );
    }
}

export async function POST(request) {
    try {
        if (!isAuthenticated(request)) {
            return NextResponse.json(
                { error: 'Unauthorized' },
                { status: 401 }
            );
        }

        const body = await request.json();
        const { title, content, image_url, category, is_breaking } = body;

        if (!title || !content || !image_url || !category) {
            return NextResponse.json(
                { error: 'Missing required fields: title, content, image_url, category' },
                { status: 400 }
            );
        }

        const validCategories = ['earliest', 'sport', 'world', 'video'];
        if (!validCategories.includes(category)) {
            return NextResponse.json(
                { error: 'Invalid category. Must be one of: earliest, sport, world, video' },
                { status: 400 }
            );
        }

        const news = createNews({ title, content, image_url, category, is_breaking });
        return NextResponse.json(news, { status: 201 });
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to create news' },
            { status: 500 }
        );
    }
}

import { NextResponse } from 'next/server';
import { getAllPosts, savePost } from '@/lib/posts';

export async function POST(request) {
  try {
    const body = await request.json();
    const { title, slug, content } = body;

    if (!title || !slug || !content) {
      return NextResponse.json({ error: "Please fill in all fields" }, { status: 400 });
    }

    if (slug.includes(' ')) {
      return NextResponse.json({ error: "Slug cannot have spaces" }, { status: 400 });
    }

    const posts = getAllPosts();
    
    // Check if slug already exists
    if (posts.some(post => post.slug === slug)) {
      return NextResponse.json({ error: "A post with this slug already exists" }, { status: 400 });
    }

    const newPost = {
      title,
      slug,
      content,
      date: new Date().toISOString()
    };

    savePost(newPost);

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Failed to save post. Please try again." }, { status: 500 });
  }
}

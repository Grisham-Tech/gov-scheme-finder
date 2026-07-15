import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabaseClient';

export async function GET(request: Request) {
  try {
    // Get the URL search parameters (e.g., ?category=Education&search=scholarship)
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const searchQuery = searchParams.get('search');

    // Start a base query against the 'schemes' table
    let query = supabase.from('schemes').select('*');

    // Apply category filter if provided
    if (category && category !== 'All') {
      query = query.eq('category', category);
    }

    // Apply search text filter if provided (searches title and description)
    if (searchQuery) {
      query = query.or(`title.ilike.%${searchQuery}%,description.ilike.%${searchQuery}%`);
    }

    // Execute the query
    const { data: schemes, error } = await query;

    if (error) {
      console.error('Supabase error:', error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    // Return the fetched schemes as JSON
    return NextResponse.json({ schemes }, { status: 200 });

  } catch (err: any) {
    console.error('API route error:', err);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

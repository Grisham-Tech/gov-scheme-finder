import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabaseClient';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { 
      age, 
      income, 
      gender, 
      caste_category, 
      occupation, 
      state 
    } = body;

    // Start a base query against the 'schemes' table
    let query = supabase.from('schemes').select('*');

    // 1. Age check
    if (age !== undefined) {
      query = query.lte('min_age', age).gte('max_age', age);
    }

    // 2. Income check (max_income can be null which means no limit)
    if (income !== undefined) {
      query = query.or(`max_income.is.null,max_income.gte.${income}`);
    }

    // 3. Gender check
    if (gender) {
      query = query.in('gender', ['All', gender]);
    }

    // 4. Caste / Category check (Array overlap)
    if (caste_category) {
      query = query.overlaps('caste_category', ['All', caste_category]);
    }

    // 5. Occupation check (Array overlap)
    if (occupation) {
      query = query.overlaps('occupations', ['All', occupation]);
    }

    // 6. State check (Array overlap)
    if (state) {
      query = query.overlaps('states', ['All', state]);
    }

    // Execute the query
    const { data: eligibleSchemes, error } = await query;

    if (error) {
      console.error('Supabase filtering error:', error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ schemes: eligibleSchemes }, { status: 200 });

  } catch (err: any) {
    console.error('Eligibility API route error:', err);
    return NextResponse.json({ error: 'Invalid request payload' }, { status: 400 });
  }
}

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

    // Fetch all schemes
    const { data: allSchemes, error } = await supabase.from('schemes').select('*');

    if (error) {
      console.error('Supabase fetching error:', error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    const scoredSchemes = (allSchemes || []).map(scheme => {
      let score = 0;
      let totalCriteria = 0;
      const matchDetails = [];

      if (age !== undefined) {
        totalCriteria++;
        if (age >= scheme.min_age && age <= scheme.max_age) {
          score++;
          matchDetails.push({ key: 'Age', match: true });
        } else {
          matchDetails.push({ key: 'Age', match: false, reason: `Requires ${scheme.min_age}-${scheme.max_age}` });
        }
      }

      if (income !== undefined) {
        totalCriteria++;
        if (scheme.max_income === null || income <= scheme.max_income) {
          score++;
          matchDetails.push({ key: 'Income', match: true });
        } else {
          matchDetails.push({ key: 'Income', match: false, reason: `Requires <= ₹${scheme.max_income}` });
        }
      }

      if (gender && gender !== 'All') {
        totalCriteria++;
        if (scheme.gender === 'All' || scheme.gender === gender) {
          score++;
          matchDetails.push({ key: 'Gender', match: true });
        } else {
          matchDetails.push({ key: 'Gender', match: false, reason: `Requires ${scheme.gender}` });
        }
      }

      if (caste_category && caste_category !== 'All') {
        totalCriteria++;
        if (scheme.caste_category.includes('All') || scheme.caste_category.includes(caste_category)) {
          score++;
          matchDetails.push({ key: 'Category', match: true });
        } else {
          matchDetails.push({ key: 'Category', match: false, reason: `Requires specific category` });
        }
      }

      if (occupation && occupation !== 'All') {
        totalCriteria++;
        if (scheme.occupations.includes('All') || scheme.occupations.includes(occupation)) {
          score++;
          matchDetails.push({ key: 'Occupation', match: true });
        } else {
          matchDetails.push({ key: 'Occupation', match: false, reason: `Requires specific occupation` });
        }
      }

      if (state && state !== 'All') {
        totalCriteria++;
        if (scheme.states.includes('All') || scheme.states.includes(state)) {
          score++;
          matchDetails.push({ key: 'State', match: true });
        } else {
          matchDetails.push({ key: 'State', match: false, reason: `Not available in ${state}` });
        }
      }

      const matchPercentage = totalCriteria === 0 ? 100 : Math.round((score / totalCriteria) * 100);
      return { ...scheme, matchPercentage, matchDetails };
    });

    const eligibleSchemes = scoredSchemes
      .filter(s => s.matchPercentage > 0)
      .sort((a, b) => b.matchPercentage - a.matchPercentage);



    return NextResponse.json({ schemes: eligibleSchemes }, { status: 200 });

  } catch (err: any) {
    console.error('Eligibility API route error:', err);
    return NextResponse.json({ error: 'Invalid request payload' }, { status: 400 });
  }
}

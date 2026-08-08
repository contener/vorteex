import { supabase } from '@/lib/supabaseClient';
import { Quote, QuoteStatus } from './types';

/**
 * Fetch all quotes with optional status filter and search query.
 */
export async function getQuotesSupabase(
  filterStatus?: QuoteStatus | 'all',
  searchQuery?: string
): Promise<Quote[]> {
  let query = supabase.from<Quote>('quotes').select('*');

  if (filterStatus && filterStatus !== 'all') {
    query = query.eq('status', filterStatus);
  }

  if (searchQuery && searchQuery.trim()) {
    const term = searchQuery.trim().toLowerCase();
    // Search by clientName or quoteNumber (case‑insensitive)
    query = query.or(`clientName.ilike.%${term}%,quoteNumber.ilike.%${term}%`);
  }

  const { data, error } = await query;
  if (error) throw error;
  return data ?? [];
}

/** Retrieve a single quote by its id or quoteNumber. */
export async function getQuoteByIdSupabase(id: string): Promise<Quote | null> {
  const { data, error } = await supabase
    .from<Quote>('quotes')
    .select('*')
    .or(`id.eq.${id},quoteNumber.eq.${id}`)
    .single();
  if (error && error.code !== 'PGRST116') {
    // PGRST116 = row not found – treat as null
    throw error;
  }
  return data ?? null;
}

/** Create a new quote. */
export async function createQuoteSupabase(
  data: Omit<Quote, 'id' | 'quoteNumber'>
): Promise<Quote> {
  const { data: inserted, error } = await supabase
    .from<Quote>('quotes')
    .insert(data)
    .select()
    .single();
  if (error) throw error;
  return inserted as Quote;
}

/** Update the status of a quote. */
export async function updateQuoteStatusSupabase(
  id: string,
  newStatus: QuoteStatus
): Promise<Quote | null> {
  const { data, error } = await supabase
    .from<Quote>('quotes')
    .update({ status: newStatus })
    .eq('id', id)
    .select()
    .single();
  if (error && error.code !== 'PGRST116') {
    throw error;
  }
  return data ?? null;
}

/** Delete a quote. */
export async function deleteQuoteSupabase(id: string): Promise<boolean> {
  const { error } = await supabase.from('quotes').delete().eq('id', id);
  if (error) throw error;
  return true;
}

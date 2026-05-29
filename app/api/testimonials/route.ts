import { createClient } from '@supabase/supabase-js'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL || '',
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
    )

    const { data, error } = await supabase
      .from('testimonials')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(6)

    if (error) throw error

    return Response.json(data || [])
  } catch (error) {
    console.error('Error fetching testimonials:', error)
    // Return empty array so default testimonials are used
    return Response.json([], { status: 200 })
  }
}

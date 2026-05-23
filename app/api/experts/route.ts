import { createClient } from '@supabase/supabase-js'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL || '',
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
    )

    const { data, error } = await supabase
      .from('experts')
      .select('*')
      .order('Name', { ascending: true })

    if (error) throw error

    return Response.json(data || [])
  } catch (error) {
    console.error('Error fetching experts:', error)
    return Response.json([], { status: 500 })
  }
}

import { supabase } from './supabaseClient'

export async function testSupabaseConnection() {
  try {
    // Test the connection by trying to access the database
    const { data, error } = await supabase
      .from('_dummy_test_')
      .select('*')
      .limit(1)
    
    if (error && error.code === 'PGRST116') {
      // This error means connection is working but table doesn't exist (which is expected)
      console.log('✅ Supabase connection successful!')
      return { success: true, message: 'Connection working' }
    }
    
    if (error) {
      console.error('❌ Supabase connection error:', error)
      return { success: false, error: error.message }
    }
    
    return { success: true, message: 'Connection working' }
  } catch (error) {
    console.error('❌ Unexpected error:', error)
    return { success: false, error: 'Unexpected error occurred' }
  }
}

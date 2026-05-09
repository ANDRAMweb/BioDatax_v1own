const { createClient } = require('@supabase/supabase-js')

const supabaseUrl = 'https://sngcjbhVzuahmuknchaw.supabase.co'
const supabaseKey = 'sb_publishable_AUt8c-siOeoAWzJa9AkbqA_057Yi-pz'

console.log('URL:', supabaseUrl)

const supabase = createClient(supabaseUrl, supabaseKey)

async function testConnection() {
  console.log('Probando conexión a Supabase...')
  
  const { data, error } = await supabase.auth.signUp({
    email: 'test@example.com',
    password: 'test123456',
    options: {
      data: { name: 'Test User' }
    }
  })
  
  if (error) {
    console.error('Error:', error.message)
    console.error('Código:', error.status)
  } else {
    console.log('Éxito! Usuario creado:', data.user?.id)
  }
}

testConnection()

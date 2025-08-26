import { supabase } from './supabaseClient'

export async function setupStorage() {
  try {
    console.log('🚀 Setting up portfolio storage...')

    // Create portfolio-assets bucket
    const { data: bucketData, error: bucketError } = await supabase.storage.createBucket('portfolio-assets', {
      public: true, // Make files publicly accessible
      allowedMimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml'], // Allow common image formats
      fileSizeLimit: 5242880, // 5MB limit per file
    })

    if (bucketError) {
      if (bucketError.message.includes('already exists')) {
        console.log('✅ Portfolio assets bucket already exists')
      } else {
        console.log('❌ Error creating bucket:', bucketError.message)
        return { success: false, error: bucketError.message }
      }
    } else {
      console.log('✅ Portfolio assets bucket created successfully')
    }

    // Create folder structure
    const folders = ['profile', 'logo', 'projects', 'branding']
    
    for (const folder of folders) {
      try {
        // Create empty file to establish folder structure
        const { error: folderError } = await supabase.storage
          .from('portfolio-assets')
          .upload(`${folder}/.keep`, new Blob([''], { type: 'text/plain' }), {
            upsert: true
          })

        if (folderError && !folderError.message.includes('already exists')) {
          console.log(`⚠️ Warning creating ${folder} folder:`, folderError.message)
        } else {
          console.log(`✅ ${folder} folder ready`)
        }
      } catch (error) {
        console.log(`⚠️ Warning with ${folder} folder:`, error)
      }
    }

    console.log('🎉 Storage setup complete!')
    console.log('📁 Upload your photos to these folders:')
    console.log('   - profile/     (your profile photo)')
    console.log('   - logo/        (your logo)')
    console.log('   - projects/    (project screenshots)')
    console.log('   - branding/    (other brand assets)')
    
    return { success: true, message: 'Storage setup completed successfully' }

  } catch (error) {
    console.error('❌ Storage setup failed:', error)
    return { success: false, error: 'Storage setup failed' }
  }
}

// Function to get public URL for uploaded files
export function getStorageUrl(bucket: string, path: string): string {
  const { data } = supabase.storage.from(bucket).getPublicUrl(path)
  return data.publicUrl
}

// Function to upload a file to storage
export async function uploadFile(bucket: string, path: string, file: File) {
  try {
    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(path, file, {
        upsert: true,
        cacheControl: '3600'
      })

    if (error) {
      throw error
    }

    return { success: true, data, url: getStorageUrl(bucket, path) }
  } catch (error) {
    console.error('Upload error:', error)
    return { success: false, error }
  }
}

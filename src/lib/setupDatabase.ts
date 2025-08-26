import { supabase } from './supabaseClient'

export async function setupDatabase() {
  try {
    console.log('🚀 Setting up portfolio database...')

    // Create project categories table
    const { error: categoriesError } = await supabase.rpc('exec_sql', {
      sql: `
        CREATE TABLE IF NOT EXISTS project_categories (
          id SERIAL PRIMARY KEY,
          name VARCHAR(50) UNIQUE NOT NULL,
          description TEXT,
          color VARCHAR(20) DEFAULT 'blue',
          created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
          updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
        );
      `
    })

    if (categoriesError) {
      console.log('Categories table might already exist or error:', categoriesError.message)
    } else {
      console.log('✅ Project categories table created')
    }

    // Create projects table
    const { error: projectsError } = await supabase.rpc('exec_sql', {
      sql: `
        CREATE TABLE IF NOT EXISTS projects (
          id SERIAL PRIMARY KEY,
          title VARCHAR(200) NOT NULL,
          description TEXT NOT NULL,
          long_description TEXT,
          category_id INTEGER REFERENCES project_categories(id),
          technologies TEXT[] NOT NULL,
          demo_link VARCHAR(500),
          github_link VARCHAR(500),
          image_url VARCHAR(500),
          featured BOOLEAN DEFAULT false,
          completion_date VARCHAR(20),
          client VARCHAR(200),
          duration VARCHAR(50),
          sort_order INTEGER DEFAULT 0,
          created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
          updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
        );
      `
    })

    if (projectsError) {
      console.log('Projects table might already exist or error:', projectsError.message)
    } else {
      console.log('✅ Projects table created')
    }

    // Create contact submissions table
    const { error: contactError } = await supabase.rpc('exec_sql', {
      sql: `
        CREATE TABLE IF NOT EXISTS contact_submissions (
          id SERIAL PRIMARY KEY,
          name VARCHAR(100) NOT NULL,
          email VARCHAR(200) NOT NULL,
          company VARCHAR(200),
          project_type VARCHAR(100),
          budget VARCHAR(100),
          message TEXT NOT NULL,
          status VARCHAR(20) DEFAULT 'new',
          created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
          updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
        );
      `
    })

    if (contactError) {
      console.log('Contact table might already exist or error:', contactError.message)
    } else {
      console.log('✅ Contact submissions table created')
    }

    // Create newsletter subscribers table
    const { error: newsletterError } = await supabase.rpc('exec_sql', {
      sql: `
        CREATE TABLE IF NOT EXISTS newsletter_subscribers (
          id SERIAL PRIMARY KEY,
          email VARCHAR(200) UNIQUE NOT NULL,
          subscribed BOOLEAN DEFAULT true,
          created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
          updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
        );
      `
    })

    if (newsletterError) {
      console.log('Newsletter table might already exist or error:', newsletterError.message)
    } else {
      console.log('✅ Newsletter subscribers table created')
    }

    // Insert default categories
    const { error: insertCategoriesError } = await supabase
      .from('project_categories')
      .upsert([
        { name: 'Full-Stack', description: 'Complete web applications with frontend and backend', color: 'blue' },
        { name: 'Frontend', description: 'User interface and user experience focused', color: 'green' },
        { name: 'UI/UX', description: 'Design and user experience solutions', color: 'purple' }
      ], { onConflict: 'name' })

    if (insertCategoriesError) {
      console.log('Categories insert error:', insertCategoriesError.message)
    } else {
      console.log('✅ Default categories inserted')
    }

    // Insert sample projects
    const { error: insertProjectsError } = await supabase
      .from('projects')
      .upsert([
        {
          title: 'E-Commerce Platform',
          description: 'A modern, responsive e-commerce solution with advanced filtering, cart management, and payment integration.',
          long_description: 'A comprehensive e-commerce platform built with modern web technologies. Features include user authentication, product catalog with advanced filtering, shopping cart management, secure payment processing with Stripe, order management, and admin dashboard. The platform is fully responsive and optimized for performance.',
          category_id: 1,
          technologies: ['Next.js', 'TypeScript', 'TailwindCSS', 'Stripe'],
          demo_link: '#',
          github_link: '#',
          featured: true,
          completion_date: '2024',
          client: 'E-commerce Startup',
          duration: '8 weeks',
          sort_order: 1
        },
        {
          title: 'Task Management App',
          description: 'Intuitive task management with drag-and-drop functionality, real-time updates, and team collaboration features.',
          long_description: 'A collaborative task management application designed for teams. Features include drag-and-drop task organization, real-time updates using Socket.io, team collaboration tools, project timelines, progress tracking, and mobile-responsive design. Built with React frontend and Node.js backend.',
          category_id: 1,
          technologies: ['React', 'Node.js', 'Socket.io', 'MongoDB'],
          demo_link: '#',
          github_link: '#',
          featured: true,
          completion_date: '2024',
          client: 'Tech Agency',
          duration: '6 weeks',
          sort_order: 2
        },
        {
          title: 'Portfolio Website',
          description: 'A stunning portfolio website showcasing creative work with smooth animations and modern design principles.',
          long_description: 'A modern portfolio website built with Next.js and Framer Motion. Features include smooth page transitions, interactive project showcases, responsive design, SEO optimization, and performance-focused development. The design emphasizes user experience with intuitive navigation and engaging animations.',
          category_id: 2,
          technologies: ['Next.js', 'Framer Motion', 'TailwindCSS'],
          demo_link: '#',
          github_link: '#',
          featured: true,
          completion_date: '2024',
          client: 'Personal Project',
          duration: '4 weeks',
          sort_order: 3
        }
      ], { onConflict: 'title' })

    if (insertProjectsError) {
      console.log('Projects insert error:', insertProjectsError.message)
    } else {
      console.log('✅ Sample projects inserted')
    }

    console.log('🎉 Database setup complete!')
    return { success: true, message: 'Database setup completed successfully' }

  } catch (error) {
    console.error('❌ Database setup failed:', error)
    return { success: false, error: 'Database setup failed' }
  }
}

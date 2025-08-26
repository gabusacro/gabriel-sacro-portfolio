-- Portfolio Database Schema for Gabriel Sacro Portfolio
-- Run these commands in your Supabase SQL Editor

-- Enable Row Level Security (RLS)
ALTER DATABASE postgres SET "app.jwt_secret" TO 'your-jwt-secret-here';

-- Create project categories table
CREATE TABLE project_categories (
  id SERIAL PRIMARY KEY,
  name VARCHAR(50) UNIQUE NOT NULL,
  description TEXT,
  color VARCHAR(20) DEFAULT 'blue',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create projects table
CREATE TABLE projects (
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

-- Create project images table
CREATE TABLE project_images (
  id SERIAL PRIMARY KEY,
  project_id INTEGER REFERENCES projects(id) ON DELETE CASCADE,
  image_url VARCHAR(500) NOT NULL,
  alt_text VARCHAR(200),
  sort_order INTEGER DEFAULT 0,
  is_hero BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create contact submissions table
CREATE TABLE contact_submissions (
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

-- Create newsletter subscribers table
CREATE TABLE newsletter_subscribers (
  id SERIAL PRIMARY KEY,
  email VARCHAR(200) UNIQUE NOT NULL,
  subscribed BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert default project categories
INSERT INTO project_categories (name, description, color) VALUES
  ('Full-Stack', 'Complete web applications with frontend and backend', 'blue'),
  ('Frontend', 'User interface and user experience focused', 'green'),
  ('UI/UX', 'Design and user experience solutions', 'purple');

-- Insert sample projects (you can modify these)
INSERT INTO projects (title, description, long_description, category_id, technologies, demo_link, github_link, featured, completion_date, client, duration, sort_order) VALUES
  ('E-Commerce Platform', 'A modern, responsive e-commerce solution with advanced filtering, cart management, and payment integration.', 'A comprehensive e-commerce platform built with modern web technologies. Features include user authentication, product catalog with advanced filtering, shopping cart management, secure payment processing with Stripe, order management, and admin dashboard. The platform is fully responsive and optimized for performance.', 1, ARRAY['Next.js', 'TypeScript', 'TailwindCSS', 'Stripe'], '#', '#', true, '2024', 'E-commerce Startup', '8 weeks', 1),
  ('Task Management App', 'Intuitive task management with drag-and-drop functionality, real-time updates, and team collaboration features.', 'A collaborative task management application designed for teams. Features include drag-and-drop task organization, real-time updates using Socket.io, team collaboration tools, project timelines, progress tracking, and mobile-responsive design. Built with React frontend and Node.js backend.', 1, ARRAY['React', 'Node.js', 'Socket.io', 'MongoDB'], '#', '#', true, '2024', 'Tech Agency', '6 weeks', 2),
  ('Portfolio Website', 'A stunning portfolio website showcasing creative work with smooth animations and modern design principles.', 'A modern portfolio website built with Next.js and Framer Motion. Features include smooth page transitions, interactive project showcases, responsive design, SEO optimization, and performance-focused development. The design emphasizes user experience with intuitive navigation and engaging animations.', 2, ARRAY['Next.js', 'Framer Motion', 'TailwindCSS'], '#', '#', true, '2024', 'Personal Project', '4 weeks', 3);

-- Create indexes for better performance
CREATE INDEX idx_projects_category_id ON projects(category_id);
CREATE INDEX idx_projects_featured ON projects(featured);
CREATE INDEX idx_projects_sort_order ON projects(sort_order);
CREATE INDEX idx_project_images_project_id ON project_images(project_id);
CREATE INDEX idx_contact_submissions_status ON contact_submissions(status);
CREATE INDEX idx_newsletter_subscribers_email ON newsletter_subscribers(email);

-- Enable Row Level Security (RLS)
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access to projects
CREATE POLICY "Public read access to projects" ON projects
  FOR SELECT USING (true);

CREATE POLICY "Public read access to project categories" ON project_categories
  FOR SELECT USING (true);

CREATE POLICY "Public read access to project images" ON project_images
  FOR SELECT USING (true);

-- Create policies for contact form submissions
CREATE POLICY "Anyone can insert contact submissions" ON contact_submissions
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Anyone can insert newsletter subscriptions" ON newsletter_subscribers
  FOR INSERT WITH CHECK (true);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_projects_updated_at BEFORE UPDATE ON projects
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_contact_submissions_updated_at BEFORE UPDATE ON contact_submissions
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_newsletter_subscribers_updated_at BEFORE UPDATE ON newsletter_subscribers
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

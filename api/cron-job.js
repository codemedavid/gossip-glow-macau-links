
import { createClient } from '@supabase/supabase-js';

// Vercel automatically loads environment variables
const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY;

export default async function handler(request, response) {
    // Check if env vars are present
    if (!supabaseUrl || !supabaseAnonKey) {
        return response.status(500).json({ error: 'Missing Supabase credentials' });
    }

    const supabase = createClient(supabaseUrl, supabaseAnonKey);

    try {
        // Run a simple query to keep the database active.
        // using count with head: true is lightweight.
        const { error } = await supabase
            .from('links')
            .select('id', { count: 'exact', head: true });

        if (error) {
            throw error;
        }

        return response.status(200).json({
            message: 'Database health check successful',
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        return response.status(500).json({
            error: 'Database health check failed',
            details: error.message
        });
    }
}


import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// Load env vars
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: join(__dirname, '.env') });

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
    console.error('Missing Supabase credentials in .env');
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

const newLinks = [
    {
        text: 'WhatsApp — 09777061225',
        href: 'https://wa.me/639777061225',
        icon: '',
        variant: 'primary',
        order: 1
    },
    {
        text: 'WhatsApp Community: GOSSIP GLOW MACAU',
        href: 'https://chat.whatsapp.com/CnCS55lP6vGGHM2m7UMtI0',
        icon: '',
        variant: 'primary',
        order: 2
    },
    {
        text: 'TikTok — Gossip Glow Macau',
        href: 'https://tiktok.com/@yourglowbooster',
        icon: '',
        variant: 'social',
        order: 3
    },
    {
        text: 'TikTok — Gossip Glow Macau',
        href: 'https://tiktok.com/@skin.glow.booster',
        icon: '',
        variant: 'social',
        order: 4
    },
    {
        text: 'TikTok — Gossip Glow Macau3',
        href: 'https://www.tiktok.com/@glow.booster2',
        icon: '',
        variant: 'social',
        order: 5
    },
    {
        text: 'Email — glowskinbooster@hotmail.com',
        href: 'mailto:glowskinbooster@hotmail.com',
        icon: '',
        variant: 'contact',
        order: 6
    }
];

const seed = async () => {
    console.log('Starting seed process for GOSSIP GLOW MACAU...');

    // 1. Fetch all existing IDs first
    const { data: existingLinks, error: fetchError } = await supabase
        .from('links')
        .select('id');

    if (fetchError) {
        console.error('Error fetching old links:', fetchError);
        return;
    }

    // 2. Delete if there are links
    if (existingLinks && existingLinks.length > 0) {
        const ids = existingLinks.map(link => link.id);
        const { error: deleteError } = await supabase
            .from('links')
            .delete()
            .in('id', ids);

        if (deleteError) {
            console.error('Error deleting old links:', deleteError);
            return;
        }
        console.log('Old links deleted.');
    } else {
        console.log('No old links to delete.');
    }

    // 3. Insert new links
    const { data, error: insertError } = await supabase
        .from('links')
        .insert(newLinks)
        .select();

    if (insertError) {
        console.error('Error inserting new links:', insertError);
    } else {
        console.log('Successfully inserted new links:', data.length);
    }
};

seed();

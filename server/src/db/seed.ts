import bcrypt from 'bcrypt';
import pool from './pool';

async function seed() {
  // Demo users (password: "password123" for all)
  const hash = await bcrypt.hash('password123', 10);
  await pool.query(`
    INSERT INTO users (username, password_hash) VALUES
      ('alice',  '${hash}'),
      ('bob',    '${hash}'),
      ('carol',  '${hash}'),
      ('dave',   '${hash}')
    ON CONFLICT (username) DO NOTHING;
  `);

  // Rooms
  await pool.query(`
    INSERT INTO rooms (name, description) VALUES
      ('general',    'General chat for everyone'),
      ('random',     'Off-topic and random thoughts'),
      ('projects',   'Share what you are building'),
      ('help',       'Ask questions and get help'),
      ('design',     'UI, UX, and design discussion'),
      ('devops',     'Infrastructure, CI/CD, and deployments')
    ON CONFLICT (name) DO NOTHING;
  `);

  // Messages
  await pool.query(`
    INSERT INTO messages (room_id, username, body, created_at)
    SELECT r.id, m.username, m.body, m.created_at
    FROM (VALUES
      ('general', 'alice',   'Hey everyone! 👋',                                        NOW() - INTERVAL '2 hours'),
      ('general', 'bob',     'Hi Alice! How''s it going?',                              NOW() - INTERVAL '1 hour 55 minutes'),
      ('general', 'alice',   'Pretty good! Just started using ChatWave.',               NOW() - INTERVAL '1 hour 50 minutes'),
      ('general', 'carol',   'Welcome! It''s a great little app.',                      NOW() - INTERVAL '1 hour 40 minutes'),
      ('general', 'bob',     'Agreed. Real-time works really smoothly.',                NOW() - INTERVAL '1 hour 30 minutes'),
      ('general', 'dave',    'Just joined — this is slick!',                            NOW() - INTERVAL '1 hour 20 minutes'),
      ('general', 'alice',   'Right? Built with Socket.io under the hood.',             NOW() - INTERVAL '1 hour 15 minutes'),
      ('general', 'carol',   'The online users sidebar is a nice touch 👌',             NOW() - INTERVAL '1 hour 10 minutes'),
      ('general', 'bob',     'Yeah, you can see who''s active in each room.',           NOW() - INTERVAL '1 hour 5 minutes'),
      ('general', 'dave',    'Does it persist messages after refresh?',                 NOW() - INTERVAL '58 minutes'),
      ('general', 'alice',   'Yep, stored in PostgreSQL. History loads on join.',       NOW() - INTERVAL '55 minutes'),
      ('general', 'carol',   'Nice. Production-ready stack then.',                      NOW() - INTERVAL '50 minutes'),
      ('general', 'bob',     'Next.js on the frontend too. Pretty clean setup.',        NOW() - INTERVAL '45 minutes'),
      ('general', 'dave',    'What''s everyone working on these days?',                 NOW() - INTERVAL '30 minutes'),
      ('general', 'alice',   'Finishing up a dashboard app. Almost done 🎉',            NOW() - INTERVAL '25 minutes'),
      ('general', 'carol',   'Deep in a refactor... send help 😅',                      NOW() - INTERVAL '20 minutes'),
      ('general', 'bob',     'Haha been there. What stack?',                            NOW() - INTERVAL '15 minutes'),
      ('general', 'carol',   'React + Express. Moving to TypeScript mid-project.',      NOW() - INTERVAL '10 minutes'),
      ('general', 'dave',    'Oh that''s brave. Good luck!',                            NOW() - INTERVAL '5 minutes'),
      ('general', 'alice',   'TypeScript is worth it in the end, trust me.',            NOW() - INTERVAL '2 minutes'),

      ('random',  'dave',    'Anyone watching the game tonight?',                       NOW() - INTERVAL '3 hours'),
      ('random',  'alice',   'Which game? 😄',                                          NOW() - INTERVAL '2 hours 50 minutes'),
      ('random',  'dave',    'The Champions League match!',                             NOW() - INTERVAL '2 hours 40 minutes'),
      ('random',  'carol',   'Oh nice, I might tune in.',                               NOW() - INTERVAL '2 hours 30 minutes'),

      ('projects','bob',     'Just shipped my first Next.js app 🚀',                   NOW() - INTERVAL '5 hours'),
      ('projects','carol',   'Congrats! What does it do?',                             NOW() - INTERVAL '4 hours 50 minutes'),
      ('projects','bob',     'It''s a real-time chat app built with Socket.io.',        NOW() - INTERVAL '4 hours 40 minutes'),
      ('projects','alice',   'That''s awesome! Open source?',                          NOW() - INTERVAL '4 hours 30 minutes'),
      ('projects','bob',     'Will be soon — cleaning up the repo first.',              NOW() - INTERVAL '4 hours 20 minutes'),

      ('help',    'dave',    'How do I join a room programmatically with Socket.io?',  NOW() - INTERVAL '1 hour'),
      ('help',    'carol',   'Use socket.join(roomId) on the server side.',            NOW() - INTERVAL '55 minutes'),
      ('help',    'dave',    'Perfect, thanks!',                                       NOW() - INTERVAL '50 minutes')
    ) AS m(room, username, body, created_at)
    JOIN rooms r ON r.name = m.room
    ON CONFLICT DO NOTHING;
  `);

  console.log('Seeded users, rooms, and messages');
  await pool.end();
}

seed().catch(console.error);

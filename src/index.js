/**
 * Cloudflare Workers Backend for Forever Young Tours
 */

import { Router } from 'itty-router';

const router = Router();

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

router.options('*', () => new Response(null, { headers: corsHeaders }));

router.get('/health', () => {
  return new Response(JSON.stringify({ status: 'ok', service: 'Forever Young Tours API' }), {
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
});

router.get('/api/tours', async (request, env) => {
  try {
    const { results } = await env.DB.prepare('SELECT * FROM tours WHERE status = ?').bind('active').all();
    return new Response(JSON.stringify(results), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});

router.get('/api/tours/featured', async (request, env) => {
  try {
    const { results } = await env.DB.prepare('SELECT * FROM tours WHERE is_featured = ? AND status = ?')
      .bind(1, 'active')
      .all();
    return new Response(JSON.stringify(results), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});

router.get('/api/tours/:id', async (request, env) => {
  try {
    const { id } = request.params;
    const { results } = await env.DB.prepare('SELECT * FROM tours WHERE id = ?').bind(id).all();
    
    if (results.length === 0) {
      return new Response(JSON.stringify({ error: 'Tour not found' }), {
        status: 404,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
    
    return new Response(JSON.stringify(results[0]), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});

router.get('/api/countries', async (request, env) => {
  try {
    const { results } = await env.DB.prepare('SELECT * FROM countries').all();
    return new Response(JSON.stringify(results), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});

router.get('/api/countries/featured', async (request, env) => {
  try {
    const { results } = await env.DB.prepare('SELECT * FROM countries WHERE is_featured = ?').bind(1).all();
    return new Response(JSON.stringify(results), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});

router.get('/api/regions', async (request, env) => {
  try {
    const { results } = await env.DB.prepare('SELECT * FROM regions').all();
    return new Response(JSON.stringify(results), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});

router.post('/api/users/register', async (request, env) => {
  try {
    const data = await request.json();
    const { email, password, first_name, last_name, phone } = data;

    if (!email || !password || !first_name || !last_name) {
      return new Response(JSON.stringify({ error: 'Missing required fields' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { results } = await env.DB.prepare('SELECT id FROM users WHERE email = ?').bind(email).all();
    if (results.length > 0) {
      return new Response(JSON.stringify({ error: 'Email already registered' }), {
        status: 409,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const hashedPassword = await hashPassword(password);

    await env.DB.prepare(
      'INSERT INTO users (email, password, first_name, last_name, phone, role, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
    ).bind(email, hashedPassword, first_name, last_name, phone || null, 'client', new Date().toISOString()).run();

    return new Response(JSON.stringify({ message: 'User registered successfully' }), {
      status: 201,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});

router.post('/api/users/login', async (request, env) => {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return new Response(JSON.stringify({ error: 'Email and password required' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { results } = await env.DB.prepare('SELECT * FROM users WHERE email = ?').bind(email).all();

    if (results.length === 0) {
      return new Response(JSON.stringify({ error: 'Invalid credentials' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const user = results[0];
    const passwordValid = await verifyPassword(password, user.password);

    if (!passwordValid) {
      return new Response(JSON.stringify({ error: 'Invalid credentials' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const token = await createJWT({ userId: user.id, email: user.email, role: user.role });

    return new Response(JSON.stringify({
      token,
      user: {
        id: user.id,
        email: user.email,
        first_name: user.first_name,
        last_name: user.last_name,
        role: user.role,
      },
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});

router.all('*', () => new Response('Not Found', { status: 404 }));

async function hashPassword(password) {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hash = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hash))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
}

async function verifyPassword(password, hash) {
  const passwordHash = await hashPassword(password);
  return passwordHash === hash;
}

async function createJWT(payload) {
  const header = btoa(JSON.stringify({ alg: 'none', typ: 'JWT' }));
  const body = btoa(JSON.stringify(payload));
  return `${header}.${body}.signature`;
}

export default {
  fetch: (request, env, ctx) => router.handle(request, env, ctx),
};

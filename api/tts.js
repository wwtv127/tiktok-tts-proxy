import fetch from 'node-fetch';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();

  const { text, voice = 'en_us_001' } = req.body;

  try {
    const response = await fetch('https://tiktok-tts.weilbyte.workers.dev/api/generation', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, voice })
    });

    const result = await response.json();
    res.status(200).json({ audioUrl: result.data });
  } catch (err) {
    console.error('Proxy error:', err);
    res.status(500).json({ error: 'Proxy failed' });
  }
}

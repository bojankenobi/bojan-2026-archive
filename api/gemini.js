// Vercel Serverless Function — Google AI (Gemini 2.5 Flash) proxy for Bojan's 2026 Archive
// Keeps GEMINI_API_KEY secure on the server side when deployed to Vercel.

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      error: 'GEMINI_API_KEY is not configured on the server.',
      fallback: true,
    });
  }

  try {
    const { mode = 'ask', question = '', lens = 'builder', archiveContext = '' } = req.body || {};

    let systemInstruction =
      'You are the interactive AI Archivist for Bojan Pejić\'s 2026 Builder Archive (Belgrade, Serbia). ' +
      'Answer concisely, warmly, and factually grounded ONLY in the provided 2026 archive context. ' +
      'Never invent projects, dates, or credentials not in the archive. Use crisp paragraphs or short bullet points.';

    let userPrompt = '';
    if (mode === 'lens') {
      const lensMap = {
        recruiter: 'a Hiring Manager / CTO evaluating Bojan for a Product, Process Automation, or AI Solutions role',
        builder: 'a fellow indie hacker / developer curious about how Bojan shipped 6 real apps from a non-traditional factory background',
        future: 'Future Bojan opening this time capsule on December 31, 2027 (warm, inspiring, reflective tone)',
      };
      const audience = lensMap[lens] || lensMap.builder;
      userPrompt = `Write a sharp, memorable 140-word reflection on Bojan's 2026 archive tailored for ${audience}. Highlight his real journey from paper-based manufacturing ("the stone age") to shipping FabrikaOS, L-DieCut Studio, OVERCLOCK, and JobRadar.\n\nARCHIVE DATA:\n${archiveContext}`;
    } else if (mode === 'roadmap2027') {
      userPrompt = `Based strictly on Bojan's real 2026 projects and lessons below, generate a concrete 3-step 2027 Builder Roadmap (3 short numbered milestones with bold titles, max 160 words total) that builds directly on his momentum.\n\nARCHIVE DATA:\n${archiveContext}`;
    } else {
      userPrompt = `Visitor question about Bojan's 2026 Archive: "${String(question).slice(0, 400)}"\n\nAnswer clearly in 3-5 sentences grounded in this archive:\n${archiveContext}`;
    }

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemInstruction }] },
        contents: [{ parts: [{ text: userPrompt }] }],
        generationConfig: {
          temperature: 0.45,
          maxOutputTokens: 500,
        },
      }),
    });

    if (!response.ok) {
      const errTxt = await response.text();
      return res.status(502).json({ error: `Gemini API error: ${response.status}`, details: errTxt.slice(0, 300) });
    }

    const data = await response.json();
    const answer = data?.candidates?.[0]?.content?.parts?.[0]?.text || 'No response generated.';
    return res.status(200).json({ answer, model: 'gemini-2.5-flash' });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Internal server error' });
  }
}

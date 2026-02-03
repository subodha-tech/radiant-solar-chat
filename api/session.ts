export const config = { runtime: 'edge' };

export default async function handler(req: Request) {
  if (req.method !== 'POST') return new Response('Method Not Allowed', { status: 405 });

  const response = await fetch("https://api.openai.com", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "OpenAI-Beta": "chatkit_beta=v1",
      "Authorization": `Bearer ${process.env.OPENAI_API_SECRET_KEY}`,
    },
    body: JSON.stringify({
      workflow: { id: "wf_698165d9a8ac8190963e66dc4feaf7550225be25065eace2" },
      user: "user-" + Math.random().toString(36).substring(7),
    }),
  });

  const data = await response.json();
  return new Response(JSON.stringify(data), {
    headers: { 'Content-Type': 'application/json' },
  });
}

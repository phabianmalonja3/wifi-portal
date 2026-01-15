import { queryRouter } from '@/lib/mikrotik';

export async function POST(request: Request) {
  const { routerName, username, profile } = await request.json();

  try {
    // Adding a hotspot user via REST (PUT method for "add")
    const result = await queryRouter(routerName, 'ip/hotspot/user', 'PUT', {
      name: username,
      password: Math.random().toString(36).slice(-6), // Random password
      profile: profile || 'default'
    });

    return Response.json({ success: true, voucher: result });
  } catch (error: any) {
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
}
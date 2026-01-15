import MikroNode from "mikronode-ng";
import { NextResponse } from "next/server";

export async function POST() {
  const host = process.env.MIKROTIK_HOST!;
  const user = process.env.MIKROTIK_USER!;
  const pass = process.env.MIKROTIK_PASS!;
  const port = Number(process.env.MIKROTIK_PORT);

  const device = new MikroNode(host, port);

  try {
    // 1️⃣ Connect
    const [login] = await device.connect();
    await login.login(user, pass);

    // 2️⃣ Open channel
    const channel = device.openChannel();

    // 3️⃣ Test command
    const identity = await channel.write("/system/identity/print");

    // 4️⃣ Close connection
    device.close();

    return NextResponse.json({
      success: true,
      message: "Connected to MikroTik successfully",
      identity,
    });
  } catch (error: any) {
    device.close();

    return NextResponse.json(
      {
        success: false,
        message: "Connection failed",
        error: error.message,
      },
      { status: 500 }
    );
  }
}

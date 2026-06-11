import { isMember } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isMember())) {
    return new Response("Member access required", { status: 401 });
  }

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900">
  <rect width="1600" height="900" rx="40" fill="#1d61ff"/>
  <circle cx="1290" cy="170" r="120" fill="#f3d84b" stroke="#101010" stroke-width="16"/>
  <path d="M1060 680c180-260 390-220 520 20v200H930c20-80 65-155 130-220Z" fill="#ef8eaf" stroke="#101010" stroke-width="16"/>
  <text x="105" y="260" fill="#fffaf0" font-family="Arial, Helvetica, sans-serif" font-size="72" font-weight="900" letter-spacing="8">LITTLE BORIS BROADCAST</text>
  <text x="100" y="470" fill="#fffaf0" font-family="Arial, Helvetica, sans-serif" font-size="156" font-weight="900">EMERGENCY</text>
  <text x="100" y="635" fill="#f3d84b" font-family="Georgia, serif" font-size="178" font-style="italic" font-weight="700">tea break.</text>
  <text x="108" y="770" fill="#fffaf0" font-family="Arial, Helvetica, sans-serif" font-size="42" font-weight="700">Normal chaos will resume shortly.</text>
  <rect x="90" y="815" width="1420" height="8" rx="4" fill="#101010"/>
</svg>`;

  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Content-Disposition": 'attachment; filename="little-boris-emergency-tea-break.svg"',
      "Cache-Control": "private, no-store",
    },
  });
}

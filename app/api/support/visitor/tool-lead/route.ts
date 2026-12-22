import { proxySupport } from "@/lib/support-proxy";

export async function POST(request: Request) {
  return proxySupport("/visitor/tool-lead", request, "POST");
}

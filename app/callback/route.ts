import { POST as duitkuCallbackPost } from '@/app/api/payments/duitku/callback/route'

export const dynamic = 'force-dynamic'

export async function POST(request: Request) {
  return duitkuCallbackPost(request)
}

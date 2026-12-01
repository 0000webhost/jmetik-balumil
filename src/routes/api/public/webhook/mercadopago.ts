import { createFileRoute } from "@tanstack/react-router";

// Carried over from the source project as-is: it acknowledges Mercado Pago's notification and
// changes nothing. Before an order is ever marked paid here, verify the x-signature header with
// the webhook secret and fetch the payment from Mercado Pago to confirm its status and amount.
export const Route = createFileRoute("/api/public/webhook/mercadopago")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const body = (await request.json().catch(() => ({}))) as { data?: { id?: unknown } };
        if (body.data?.id) {
          console.info("Mercado Pago webhook received; payment verification required.");
        }
        return Response.json({ received: true });
      },
    },
  },
});

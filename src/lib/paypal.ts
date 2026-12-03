const PAYPAL_API_BASE =
  process.env.PAYPAL_API_BASE ||
  (process.env.PAYPAL_ENV === "live"
    ? "https://api-m.paypal.com"
    : "https://api-m.sandbox.paypal.com");

type PayPalLink = {
  href: string;
  rel: string;
  method?: string;
};

export type PayPalOrder = {
  id: string;
  status: string;
  links?: PayPalLink[];
  payer?: {
    email_address?: string;
    name?: {
      given_name?: string;
      surname?: string;
      full_name?: string;
    };
  };
  purchase_units?: Array<{
    custom_id?: string;
    amount?: {
      currency_code: string;
      value: string;
    };
    shipping?: {
      name?: { full_name?: string };
      address?: {
        address_line_1?: string;
        address_line_2?: string;
        admin_area_1?: string;
        admin_area_2?: string;
        postal_code?: string;
        country_code?: string;
      };
    };
    payments?: {
      captures?: Array<{
        id: string;
        status: string;
        amount: { currency_code: string; value: string };
      }>;
    };
  }>;
};

type PayPalErrorResponse = {
  name?: string;
  message?: string;
  error?: string;
  error_description?: string;
  details?: Array<{ issue?: string; description?: string }>;
};

let tokenCache: { accessToken: string; expiresAt: number } | null = null;

async function parseJson<T>(response: Response): Promise<T> {
  const text = await response.text();

  if (!text) {
    return {} as T;
  }

  try {
    return JSON.parse(text) as T;
  } catch {
    return {} as T;
  }
}

function getErrorMessage(data: PayPalErrorResponse, fallback: string) {
  return (
    data.details?.find((detail) => detail.description)?.description ||
    data.message ||
    data.error_description ||
    data.error ||
    fallback
  );
}

async function getAccessToken(): Promise<string> {
  if (tokenCache && tokenCache.expiresAt > Date.now() + 60_000) {
    return tokenCache.accessToken;
  }

  const clientId = process.env.PAYPAL_CLIENT_ID;
  const clientSecret = process.env.PAYPAL_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    throw new Error(
      "PayPal is not configured. Add PAYPAL_CLIENT_ID and PAYPAL_CLIENT_SECRET.",
    );
  }

  const response = await fetch(`${PAYPAL_API_BASE}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(
        `${clientId}:${clientSecret}`,
      ).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
    cache: "no-store",
  });

  const data = await parseJson<{
    access_token?: string;
    expires_in?: number;
    error?: string;
    error_description?: string;
  }>(response);

  if (!response.ok || !data.access_token) {
    throw new Error(
      getErrorMessage(data, "Unable to authenticate with PayPal."),
    );
  }

  tokenCache = {
    accessToken: data.access_token,
    expiresAt: Date.now() + (data.expires_in ?? 3600) * 1000,
  };

  return data.access_token;
}

export async function createPayPalOrder({
  orderId,
  amount,
  description,
  returnUrl,
  cancelUrl,
}: {
  orderId: string;
  amount: string;
  description: string;
  returnUrl: string;
  cancelUrl: string;
}): Promise<{ id: string; approveUrl: string }> {
  const accessToken = await getAccessToken();

  const response = await fetch(`${PAYPAL_API_BASE}/v2/checkout/orders`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      intent: "CAPTURE",
      purchase_units: [
        {
          reference_id: orderId,
          custom_id: orderId,
          invoice_id: orderId,
          description,
          amount: {
            currency_code: "USD",
            value: amount,
          },
        },
      ],
      application_context: {
        brand_name: "customizephonecase",
        landing_page: "NO_PREFERENCE",
        user_action: "PAY_NOW",
        shipping_preference: "GET_FROM_FILE",
        return_url: returnUrl,
        cancel_url: cancelUrl,
      },
    }),
    cache: "no-store",
  });

  const data = await parseJson<PayPalOrder & PayPalErrorResponse>(response);

  if (!response.ok || !data.id) {
    throw new Error(getErrorMessage(data, "Unable to create a PayPal order."));
  }

  const approveUrl = data.links?.find(
    (link) => link.rel === "approve" || link.rel === "payer-action",
  )?.href;

  if (!approveUrl) {
    throw new Error("PayPal did not return an approval link.");
  }

  return { id: data.id, approveUrl };
}

export async function getPayPalOrder(
  paypalOrderId: string,
): Promise<PayPalOrder> {
  const accessToken = await getAccessToken();

  const response = await fetch(
    `${PAYPAL_API_BASE}/v2/checkout/orders/${encodeURIComponent(paypalOrderId)}`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
      cache: "no-store",
    },
  );

  const data = await parseJson<PayPalOrder & PayPalErrorResponse>(response);

  if (!response.ok || !data.id) {
    throw new Error(
      getErrorMessage(data, "Unable to retrieve the PayPal order."),
    );
  }

  return data;
}

export async function capturePayPalOrder(
  paypalOrderId: string,
): Promise<PayPalOrder> {
  const accessToken = await getAccessToken();

  const response = await fetch(
    `${PAYPAL_API_BASE}/v2/checkout/orders/${encodeURIComponent(
      paypalOrderId,
    )}/capture`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
        "PayPal-Request-Id": `capture-${paypalOrderId}`,
      },
      body: "{}",
      cache: "no-store",
    },
  );

  const data = await parseJson<PayPalOrder & PayPalErrorResponse>(response);

  if (!response.ok || !data.id) {
    const issue = data.details?.find((detail) => detail.issue)?.issue;

    if (issue === "ORDER_ALREADY_CAPTURED") {
      return getPayPalOrder(paypalOrderId);
    }

    throw new Error(
      getErrorMessage(data, "Unable to capture the PayPal payment."),
    );
  }

  return data;
}

export const WETRAVEL_PROFILE_URL = "https://www.wetravel.com/users/vibra-travel";

export const WETRAVEL_ENV = "https://www.wetravel.com";

export const WETRAVEL_CHECKOUT_SCRIPT =
  "https://cdn.wetravel.com/widgets/embed_checkout.js";

/**
 * Build the WeTravel embedded checkout URL when a trip UUID is available
 * (from Manage Trip → Promote → Embed → Book Now).
 */
export function wetravelCheckoutEmbedUrl(uuid: string) {
  return `${WETRAVEL_ENV}/checkout_embed?uuid=${encodeURIComponent(uuid)}`;
}

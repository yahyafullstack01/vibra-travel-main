export const WETRAVEL_PROFILE_URL = "https://www.wetravel.com/users/vibra-travel";

export const WETRAVEL_ENV = "https://www.wetravel.com";

export const WETRAVEL_CHECKOUT_SCRIPT =
  "https://cdn.wetravel.com/widgets/embed_checkout.js";

/** Vibra Travel's WeTravel organizer id, constant across all trips. */
export const WETRAVEL_ORG_UID = "1904858";

/**
 * Build the WeTravel embedded checkout URL when a trip UUID is available
 * (from Manage Trip → Promote → Embed → Book Now).
 */
export function wetravelCheckoutEmbedUrl(uuid: string, uid: string = WETRAVEL_ORG_UID) {
  return `${WETRAVEL_ENV}/checkout_embed?uuid=${encodeURIComponent(uuid)}&wt_org=${encodeURIComponent(uid)}`;
}

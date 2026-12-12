// HV_PREVIEW=1 builds a self-contained preview (no remote images, iframes or audio),
// for viewing where third-party content is blocked. Production builds leave it unset.
export const PREVIEW = process.env.HV_PREVIEW === '1';

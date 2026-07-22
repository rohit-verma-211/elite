// ============================================================
// UPDATE THESE BEFORE DEPLOYING
// ============================================================

export const WHATSAPP_NUMBER = "918178546213"; // country code + number, no +

export const GOOGLE_CLIENT_ID = "819710850991-oiu6i6bpnhpr4qtaotb8q59h59lm86ka.apps.googleusercontent.com";

// Get free at https://emailjs.com
// Services → Add Gmail → copy ID
// Email Templates → Create → copy ID
// Account → copy Public Key
export const EMAILJS_SERVICE_ID  = "service_jh1cms4";
export const EMAILJS_TEMPLATE_ID = "template_5tz019v";
export const EMAILJS_PUBLIC_KEY  = "ZjotRNPqIbvICXtdx";

// The Stocks section gets live prices from Yahoo Finance — no API key
// needed. It goes through a free public CORS proxy (allorigins.win) so
// it can be called directly from the browser; see the comment at the
// top of src/lib/yahooFinance.js if you want to swap that proxy out
// for your own server-side one before shipping this to real users.

// Resume uploads (Careers page) — EmailJS attachments require a paid
// plan, so resumes are uploaded to Cloudinary instead and only the
// download link is emailed to you.
// Get free at https://cloudinary.com
// Dashboard → copy "Cloud Name"
// Settings → Upload → Upload presets → Add upload preset → Signing Mode: Unsigned → copy preset name
export const CLOUDINARY_CLOUD_NAME   = "assoekrh";
export const CLOUDINARY_UPLOAD_PRESET = "assoekrh";
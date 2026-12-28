export type ResolvedVideoSource =
  | { kind: 'embed'; src: string }
  | { kind: 'direct'; src: string }
  | { kind: 'none' };

const VIDEO_EXT_RE = /\.(mp4|webm|ogg)(\?|#|$)/i;
const YOUTUBE_ID_RE = /^[A-Za-z0-9_-]{11}$/;
const VIMEO_ID_RE = /^\d{5,15}$/;

export function parseClinicVideoUrl(rawUrl: string | undefined): ResolvedVideoSource {
  const trimmed = (rawUrl || '').trim();
  if (!trimmed) return { kind: 'none' };

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { kind: 'none' };
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return { kind: 'none' };
  }

  const host = parsed.hostname.toLowerCase().replace(/^www\./, '');

  // YouTube watch / share / shorts / embed URLs
  if (host === 'youtube.com' || host === 'm.youtube.com') {
    const vParam = parsed.searchParams.get('v') || '';
    if (YOUTUBE_ID_RE.test(vParam)) {
      return {
        kind: 'embed',
        src: `https://www.youtube-nocookie.com/embed/${vParam}?autoplay=1&rel=0`,
      };
    }
    const parts = parsed.pathname.split('/').filter(Boolean);
    if ((parts[0] === 'embed' || parts[0] === 'shorts') && parts[1] && YOUTUBE_ID_RE.test(parts[1])) {
      return {
        kind: 'embed',
        src: `https://www.youtube-nocookie.com/embed/${parts[1]}?autoplay=1&rel=0`,
      };
    }
  }

  if (host === 'youtu.be') {
    const id = parsed.pathname.split('/').filter(Boolean)[0] || '';
    if (YOUTUBE_ID_RE.test(id)) {
      return {
        kind: 'embed',
        src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`,
      };
    }
  }

  // Vimeo URLs
  if (host === 'vimeo.com' || host === 'player.vimeo.com') {
    const parts = parsed.pathname.split('/').filter(Boolean);
    const id = parts[parts.length - 1] || '';
    if (VIMEO_ID_RE.test(id)) {
      return {
        kind: 'embed',
        src: `https://player.vimeo.com/video/${id}?autoplay=1`,
      };
    }
  }

  // Direct HTML5 video URL
  if (VIDEO_EXT_RE.test(parsed.pathname + parsed.search)) {
    return { kind: 'direct', src: parsed.toString() };
  }

  return { kind: 'none' };
}

export function getSafeExternalUrl(rawUrl: string | undefined): string {
  const trimmed = (rawUrl || '').trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return '';
  } catch {
    return '';
  }
}


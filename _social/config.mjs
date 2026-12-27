// Settings shared by post.mjs, check-posts.mjs and save-token.mjs. Fill these in per site.

// The site's canonical origin, exactly as its <link rel="canonical"> tags write it
// (www or not, https). Post paths are appended to it.
export const SITE = 'https://cleanproteinlist.com'

// How many scheduled runs the workflow has per day. check-posts.mjs uses it to make sure
// the post list lasts long enough before anything repeats.
export const POSTS_PER_DAY = 2

// Meta Graph API version. If Meta retires it, bump it here.
export const GRAPH = 'https://graph.facebook.com/v27.0'

// A post is not reused until this long after it last ran. Keep at least
// POSTS_PER_DAY * 26 posts in facebook-posts.json (POSTS_PER_DAY * 28 is the target).
export const REPEAT_AFTER_DAYS = 25

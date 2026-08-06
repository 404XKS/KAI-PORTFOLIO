# Fix: profile photo missing on Vercel

## What's wrong

Your profile photo isn't stored in the project. It lives on Lovable's asset CDN, and the code points at it with a path that only Lovable's own hosting can serve:

- `src/assets/kashika-profile.jpg.asset.json` holds the URL `/__l5e/assets-v1/.../kashika-profile.jpg`
- `src/components/kai/KAIApp.tsx` imports that pointer and uses its `url`

On Lovable that path is resolved by Lovable's infrastructure. On Vercel nothing serves `/__l5e/...`, so the browser gets a 404 and the circular avatar renders empty. Everything else works because it's regular bundled code.

## The fix

Bring the image back into the project so the build bundles it, making it host-independent.

1. Download the photo from the CDN into `src/assets/kashika-profile.jpg` (a real image file in the repo).
2. Change the import in `KAIApp.tsx` to a normal image import instead of the JSON pointer, and use the imported value directly as the `src`.
3. Delete the `.asset.json` pointer file so there's no stale reference.
4. Run the build and check the Operator Profile avatar still renders in the preview.

## Notes

The image is ~400 KB, which is fine to keep in the repo and will be hashed and served from Vercel's CDN after build. This also means the photo keeps working on any host (Vercel, Netlify, self-hosted) without special configuration.

# Profile image

Drop your photo here as `profile.jpg` (any size, square recommended ~800x800).

The image is imported in `src/components/Hero.jsx` as `profileImg`. The component
falls back to displaying "AP" initials if the import fails or the file is missing.

If you want to use a different filename (e.g. `me.png`), update the import in
`src/components/Hero.jsx`:

```js
import profileImg from '../assets/me.png';
```

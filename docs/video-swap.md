# Hero video swap (Version B)

Version B's hero shows a **placeholder image** (`video-placeholder.png`) where a
real video will go. This is intentional for design/QA. Here's how the Marketo
developer replaces it with an actual video at launch.

## Where it is in the code

In the `<body>`, the hero contains a `<figure class="hero-video">` block:

```html
<figure class="hero-video">
  <img class="hero-video__poster" src=".../video-placeholder.png" alt="..." />
  <button class="hero-video__play" type="button" aria-label="Play video">Play ▶</button>
  <figcaption class="hero-video__caption">Keep going! The CCNA remains the gold standard…</figcaption>
</figure>
```

The `.hero-video` wrapper is already sized (588×331 aspect, rounded corners,
shadow). Whatever you drop inside inherits that frame.

## Option A — hosted/embedded player (recommended)

Replace the `<img class="hero-video__poster">` (and the `<button>`, which is a
fake play affordance) with the provider's responsive embed:

```html
<figure class="hero-video">
  <div style="position:absolute; inset:0;">
    <!-- e.g. Brightcove / Vidyard / YouTube iframe, width/height 100% -->
    <iframe src="PROVIDER_EMBED_URL" title="…" allowfullscreen
            style="width:100%; height:100%; border:0;"></iframe>
  </div>
  <figcaption class="hero-video__caption">…</figcaption>
</figure>
```

Add `position:relative` is already on `.hero-video`, so the absolutely-positioned
iframe fills it. Keep the `<figcaption>` if you still want the caption bar; delete
it if the player has its own.

## Option B — self-hosted MP4

```html
<figure class="hero-video">
  <video controls poster=".../video-placeholder.png"
         style="display:block; width:100%; height:100%; object-fit:cover;">
    <source src=".../hero.mp4" type="video/mp4">
  </video>
  <figcaption class="hero-video__caption">…</figcaption>
</figure>
```

## Notes

- Upload the poster image and any MP4 to **Design Studio** under the same
  `…/rs/564-WHV-323/images/` path the other assets use.
- The fake `<button class="hero-video__play">` exists only for the placeholder —
  remove it once a real player (with its own play control) is in place.
- Keep the outer `<figure class="hero-video">` so the sizing/caption styles apply.

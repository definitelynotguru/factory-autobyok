# Factory Auto BYOK

Single-page helper for Factory Droid custom models.

https://definitelynotguru.github.io/factory-autobyok/

The JSON this page builds is **`settings.json`**. Put it here:

- macOS / Linux: `~/.factory/settings.json`
- Windows: `%USERPROFILE%\.factory\settings.json`

Create the `.factory` folder if it does not exist. If you already have a file there, use the merge box on the page so plugins and trusted folders stay put.

## Tutorial

<video src="./AutoBYOK.mp4" controls width="720">
  <a href="./AutoBYOK.mp4">Watch AutoBYOK.mp4</a>
</video>

Open `index.html` or the Pages URL, fetch `/models`, pick what you want, copy the JSON into that path.

Keys stay in the tab. If the provider blocks browser CORS, paste the `/models` JSON instead.

## Provider presets

The Connect step has a preset menu with 54 providers (OpenRouter, GMI Cloud, DeepSeek, Groq, Together, and more). Picking one fills the base URL, protocol, display prefix and env var name, and links to the provider's key page.

Only providers whose model list lives at `<base URL>/models` are included, since that is what Fetch reads. Anthropic, Google Gemini, z.ai, MiniMax and the OpenCode plans are left out for that reason.

The list comes from the provider table in [droid-models](https://github.com/DanielOu1208/droid-external-models) by Daniel Ou (MIT, see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)). Rebuild it with `bun scripts/gen-presets.ts /path/to/droid-external-models`.

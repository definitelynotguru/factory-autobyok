// Rebuilds the provider preset table in index.html from droid-models' provider list.
//   bun scripts/gen-presets.ts /path/to/droid-external-models
// Source: https://github.com/DanielOu1208/droid-external-models (MIT, see THIRD_PARTY_NOTICES.md)
// A preset is kept only when the page can fetch it: a base URL whose <baseUrl>/models is the model list.
import { readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const source = process.argv[2];
if (!source) throw new Error("usage: bun scripts/gen-presets.ts <path to droid-external-models>");
const { PROVIDERS } = await import(join(resolve(source), "src/providers.ts"));

const kept: Record<string, unknown>[] = [];
const skipped: string[] = [];
for (const p of PROVIDERS) {
	if (!p.baseUrl || p.listUrl !== `${p.baseUrl}/models`) {
		skipped.push(p.id);
		continue;
	}
	kept.push({
		id: p.id,
		label: p.label,
		baseUrl: p.baseUrl,
		protocol: p.droidProvider,
		env: p.envNames[0],
		keyUrl: p.keyUrl,
		...(p.fixToolSchemas ? { toolSchemaIssue: true } : {}),
	});
}

const page = new URL("../index.html", import.meta.url).pathname;
const html = readFileSync(page, "utf8");
const block = /\/\* presets:start \*\/[\s\S]*?\/\* presets:end \*\//;
if (!block.test(html)) throw new Error("presets markers not found in index.html");
const body = kept.map((k) => "      " + JSON.stringify(k)).join(",\n");
writeFileSync(page, html.replace(block, `/* presets:start */\n    const PRESETS = [\n${body},\n    ];\n    /* presets:end */`));
console.log(`${kept.length} presets written, ${skipped.length} skipped: ${skipped.join(", ")}`);

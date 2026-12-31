import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const data=JSON.parse(await readFile(new URL("../data/routes.json",import.meta.url),"utf8"));
test("route list has unique ids, sources, and HTTPS operator links",()=>{assert.ok(data.routes.length>=10);assert.equal(new Set(data.routes.map(route=>route.id)).size,data.routes.length);for(const route of data.routes){assert.ok(route.origin&&route.destination&&route.stops.length>=2);assert.match(route.url,/^https:\/\//);assert.match(route.bookingUrl,/^https:\/\//);assert.ok(route.note)}});
test("the core local Bataan Transit route listings are present",()=>{const ids=new Set(data.routes.map(route=>route.id));assert.ok(ids.has("bt-balanga-cubao"));assert.ok(ids.has("bt-mariveles-avenida"));assert.ok(ids.has("bt-mariveles-la-union"))});
test("published route directions are ordered from origin to destination",()=>{for(const route of data.routes){assert.equal(route.stops[0],route.origin);assert.equal(route.stops.at(-1),route.destination)}});

import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import ts from "typescript";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("renderiza la experiencia anatómica de UMA en español", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<html lang="es-PE">/i);
  assert.match(html, /<title>Atlas Anatómico 3D \| UMA<\/title>/i);
  assert.match(html, /src="\/uma-logo\.jpg"/i);
  assert.match(html, /UMA Universidad María Auxiliadora/);
  assert.match(html, /Explorar/);
  assert.match(html, /Exploración/);
  assert.match(html, /Movimientos/);
  assert.match(html, /Anatomía en vivo/);
  assert.match(html, /Biblioteca de órganos/);
  assert.match(html, /Corazón/);
  assert.match(html, /Datos esenciales/);
  assert.match(html, /og-uma\.png/);
  assert.doesNotMatch(html, /Anatomy Atelier|Apuntes|Atlas 3D/);
});

test("mantiene centralizados el contenido en español y la identidad UMA", async () => {
  const [app, navigation, data, css, layout] = await Promise.all([
    readFile(new URL("../app/components/AnatomyApp.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/navigation/MainNavigation.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/lib/anatomy-data.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
  ]);

  assert.match(app, /\/uma-logo\.jpg/);
  assert.match(app, /Atlas Anatómico 3D/);
  assert.match(navigation, /Navegación principal/);
  assert.match(data, /name: "Corazón"/);
  assert.match(data, /name: "Cerebro"/);
  assert.match(data, /name: "Pulmones"/);
  assert.match(data, /name: "Hígado"/);
  assert.match(data, /name: "Riñones"/);
  assert.match(css, /--uma-pink: #e5154f/);
  assert.match(layout, /<html lang="es-PE">/);
  assert.match(layout, /url: "\/og-uma\.png"/);
});

test("incluye navegación funcional, módulos educativos y persistencia versionada", async () => {
  const [navigation, storage, lessons, library, profile] = await Promise.all([
    readFile(new URL("../app/components/navigation/MainNavigation.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/lib/storage.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/components/lessons/LessonsView.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/library/LibraryView.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/navigation/ProfileMenu.tsx", import.meta.url), "utf8"),
  ]);

  for (const label of ["Explorar", "Lecciones", "Biblioteca"]) {
    assert.match(navigation, new RegExp(label));
  }
  assert.doesNotMatch(navigation, /Sistemas|Apuntes|Atlas 3D/);
  assert.doesNotMatch(profile, /Mis apuntes/);
  for (const key of ["favorites", "recent-organs", "last-organ", "lesson-progress", "quiz-scores", "notes", "settings"]) {
    assert.match(storage, new RegExp(`uma-anatomy-v1-${key}`));
  }
  assert.match(lessons, /Quiz/);
  assert.match(lessons, /Marcar completada/);
  assert.match(library, /Glosario/);
  assert.match(library, /Fichas anatómicas/);
  assert.match(library, /Libros/);
  assert.match(library, /anatomyBooks/);
  assert.match(profile, /Mi progreso/);
  assert.match(profile, /Configuración/);
});

test("integra un modo disección reutilizable sin inventar estructuras ausentes", async () => {
  const [data, engine, viewer, hotspots, inspector] = await Promise.all([
    readFile(new URL("../app/lib/dissection-data.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/lib/three/dissection-engine.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/lib/three/viewer.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/lib/three/hotspots.ts", import.meta.url), "utf8"),
    readFile(new URL("../scripts/inspect-glb.mjs", import.meta.url), "utf8"),
  ]);

  assert.match(data, /meshCount: 1/);
  assert.match(data, /internalStructures: \[\]/);
  assert.match(data, /removable: false/);
  assert.match(data, /tripo_node_9c16954f-d29a-4a4b-baf4-ba02eda23201/);
  assert.match(data, /No existen piezas internas separadas/);
  for (const operation of ["remove", "restore", "undo", "redo", "applyStage", "isolate", "structureCenter"]) {
    assert.match(engine, new RegExp(`\\b${operation}\\(`));
  }
  assert.match(viewer, /setDissectionEnabled/);
  assert.match(viewer, /focusDissectionStructure/);
  assert.match(hotspots, /setDissectionContext/);
  assert.match(inspector, /Jerarquía completa/);
  assert.match(inspector, /Nodos con malla/);
});

test("el visor de Explorar muestra el órgano sin puntos ni herramientas retiradas", async () => {
  const organViewer = await readFile(new URL("../app/components/OrganViewer.tsx", import.meta.url), "utf8");
  assert.match(organViewer, /setOrgan\(organ\.model, \[\], organ\.accent\)/);
  assert.match(organViewer, /aria-label="Corte y Capas"/);
  for (const label of ["Girar", "Acercar", "Aislar", "Disección", "Comparar", "Reiniciar", "Giro automático"]) {
    assert.doesNotMatch(organViewer, new RegExp(label));
  }
});

test("los 9 órganos usan la información del documento EXPLORAR ANATOMÍA", async () => {
  const [data, lessons, panel] = await Promise.all([
    readFile(new URL("../app/lib/anatomy-data.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/lib/lesson-data.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/components/AnatomyApp.tsx", import.meta.url), "utf8"),
  ]);
  for (const fact of ["nodo sinoauricular", "86 mil millones de neuronas", "escotadura cardíaca", "doble entrada sanguínea", "un millón de nefronas", "Los conos permiten distinguir colores", "pliegues circulares", "precursores inactivos", "órgano de mayor superficie"]) {
    assert.match(data, new RegExp(fact));
  }
  for (const field of ["innervation", "venousDrainage", "references", "summary"]) {
    assert.equal(data.match(new RegExp(`\n    ${field}: `, "g"))?.length, 9, field);
  }
  for (const label of ["Inervación", "Vascularización", "Referencia"]) assert.match(panel, new RegExp(label));
  assert.doesNotMatch(lessons, /de \$\{organ\.name\.toLowerCase\(\)\}/);
});

test("la biblioteca enlaza libros y artículos de investigación para cada órgano", async () => {
  const [resources, library] = await Promise.all([
    readFile(new URL("../app/lib/organ-resources.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/components/library/LibraryView.tsx", import.meta.url), "utf8"),
  ]);
  const { outputText } = ts.transpileModule(resources, {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
  });
  const { organResources } = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`);
  for (const organ of ["heart", "brain", "lungs", "liver", "kidneys", "eyeball", "intestine", "pancreas", "skin"]) {
    const { books, papers } = organResources[organ];
    assert.ok(books.length >= 2, `${organ}: secciones de libros disponibles`);
    assert.ok(books.every(book => book.free === true), `${organ}: libros de acceso libre`);
    assert.ok(papers.length >= 3, `${organ}: artículos`);
    const urls = [...books, ...papers].map(item => item.url);
    assert.ok(urls.every(url => /^https?:$/.test(new URL(url).protocol)), `${organ}: enlaces válidos`);
    assert.equal(new Set(urls).size, urls.length, `${organ}: enlaces repetidos`);
    assert.ok(papers.some(paper => paper.language === "es"), `${organ}: artículo en español`);
  }
  assert.match(library, /OrganResourcesPanel/);
  assert.match(library, /Bibliografía/);
  assert.match(library, /\{ id: "papers", label: "Artículos" \}/);
});

test("Anatomía en vivo usa el tema UMA y no muestra marcas de terceros", async () => {
  const pages = ["index", "biceps-curl", "push-up", "calf-raise", "lateral-raise", "fist"];
  const [view, license, ...html] = await Promise.all([
    readFile(new URL("../app/components/live-anatomy/LiveAnatomyView.tsx", import.meta.url), "utf8"),
    readFile(new URL("../public/live-anatomy/LICENSE.txt", import.meta.url), "utf8"),
    ...pages.map((page) => readFile(new URL(`../public/live-anatomy/${page}.html`, import.meta.url), "utf8")),
  ]);
  for (const [i, page] of html.entries()) {
    assert.doesNotMatch(page, /nyxera|github\.com|x\.com|vercel|built with|Instrument Serif|#ff8a3d/i, pages[i]);
    assert.match(page, /#e5154f/, pages[i]);
    assert.match(page, /fonts\/dm-sans-latin\.woff2/, pages[i]);
    assert.match(page, /<link rel="icon" href="\/favicon\.svg"/, pages[i]);
    // The section is in Spanish: no English interface text may come back with a future copy of the pages.
    assert.match(page, /<html lang="es">/, pages[i]);
    assert.doesNotMatch(page, /Tap to play|'Overview'|OVERVIEW|TISSUE MAP|'PLAYING'|'PAUSED'|cut open|Open it|>selected</, pages[i]);
  }
  assert.match(html[0], /Abrir <b>→<\/b>/);
  assert.match(html[1], /Toca para reproducir/);
  assert.doesNotMatch(view, /nyxera|github\.com/i);
  assert.doesNotMatch(view, /en inglés|lang="en"/);
  // MIT requires its notice to stay with the copied code, even with the visible credit removed.
  assert.match(license, /Permission is hereby granted/);
});

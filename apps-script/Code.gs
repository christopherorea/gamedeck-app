/**
 * GameDeck Hub API - Google Apps Script para "Mis Juegos"
 *
 * Respeta todas las fórmulas del Sheet:
 * - Juegos: NO sobreescribe ID_Juego (col A), Categoria_Humor (col E),
 *   Restante_Hrs (col H) ni Estatus (col I). Al agregar fila, inserta las
 *   fórmulas de H e I automáticamente.
 * - WishList: NO sobreescribe ID_Wishlist (col A) ni el Total (I1).
 * - Consolas: NO sobreescribe ID_Consola (col A).
 */

const CONFIG = {
  // Opcional: cambia esto por una clave secreta si quieres proteger escritura.
  // Si lo dejas vacío (""), no pedirá token.
  API_TOKEN: "",
  SHEETS: {
    JUEGOS: "Juegos",
    CONSOLAS: "Consolas",
    WISHLIST: "WishList",
  },
};

function doGet(e) {
  return handleRequest(e, "GET");
}

function doPost(e) {
  return handleRequest(e, "POST");
}

function handleRequest(e, method) {
  try {
    const params = (e && e.parameter) || {};
    let body = {};
    if (method === "POST" && e.postData && e.postData.contents) {
      body = JSON.parse(e.postData.contents);
    }

    const token = body.token || params.token || "";
    if (CONFIG.API_TOKEN && token !== CONFIG.API_TOKEN) {
      return jsonResponse({ ok: false, error: "Token inválido" });
    }

    const action = body.action || params.action || "getAll";

    switch (action) {
      case "ping":
        return jsonResponse({ ok: true, message: "GameDeck API conectada", timestamp: new Date().toISOString() });
      case "getAll":
        return jsonResponse({ ok: true, data: getAllData() });
      case "updateGame":
        return jsonResponse({ ok: true, game: updateGame(body.payload || body) });
      case "batchUpdateCategories":
        return jsonResponse({ ok: true, updated: batchUpdateCategories(body.payload || body) });
      case "addGame":
        return jsonResponse({ ok: true, game: addGame(body.payload || body) });
      case "deleteGame":
        return jsonResponse({ ok: true, juegos: deleteGame(body.payload || body) });
      case "addWishlist":
        return jsonResponse({ ok: true, item: addWishlist(body.payload || body) });
      case "updateWishlist":
        return jsonResponse({ ok: true, item: updateWishlist(body.payload || body) });
      case "deleteWishlist":
        return jsonResponse({ ok: true, wishlist: deleteWishlist(body.payload || body) });
      case "addConsole":
        return jsonResponse({ ok: true, consola: addConsole(body.payload || body) });
      case "updateConsole":
        return jsonResponse({ ok: true, consola: updateConsole(body.payload || body) });
      case "fetchHltb":
        return jsonResponse({
          ok: true,
          hltb: fetchHltb(
            body.url || params.url || (body.payload && body.payload.url),
            body.name || params.name || (body.payload && body.payload.name)
          ),
        });
      default:
        return jsonResponse({ ok: false, error: "Acción no soportada: " + action });
    }
  } catch (err) {
    return jsonResponse({ ok: false, error: err.message || String(err) });
  }
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function getAllData() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  return {
    juegos: readJuegos(ss.getSheetByName(CONFIG.SHEETS.JUEGOS)),
    consolas: readConsolas(ss.getSheetByName(CONFIG.SHEETS.CONSOLAS)),
    wishlist: readWishlist(ss.getSheetByName(CONFIG.SHEETS.WISHLIST)),
    updatedAt: new Date().toISOString(),
  };
}

function readJuegos(sheet) {
  if (!sheet) return [];
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return [];
  const values = sheet.getRange(2, 1, lastRow - 1, 13).getValues();
  const out = [];
  for (let i = 0; i < values.length; i++) {
    const r = values[i];
    const nombre = String(r[1] || "").trim();
    if (!nombre) continue;
    out.push({
      row: i + 2,
      id: String(r[0] || "").trim(),
      nombre: nombre,
      consola: String(r[2] || "").trim(),
      propietario: String(r[3] || "").trim(),
      categoriaHumor: String(r[4] || "").trim(),
      duracionHrs: Number(r[5]) || 0,
      completadoPct: Number(r[6]) || 0,
      restanteHrs: Number(r[7]) || 0,
      estatus: String(r[8] || "").trim(),
      planes: String(r[9] || "-").trim(),
      costo: Number(r[10]) || 0,
      calificacion: Number(r[11]) || 0,
      imagenUrl: String(r[12] || "").trim(),
    });
  }
  return out;
}

function readConsolas(sheet) {
  if (!sheet) return [];
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return [];
  const values = sheet.getRange(2, 1, lastRow - 1, 6).getValues();
  const out = [];
  for (let i = 0; i < values.length; i++) {
    const r = values[i];
    const nombre = String(r[1] || "").trim();
    if (!nombre) continue;
    out.push({
      row: i + 2,
      id: String(r[0] || "").trim(),
      nombre: nombre,
      marca: String(r[2] || "").trim(),
      perteneceA: String(r[3] || "").trim(),
      estatus: String(r[4] || "").trim(),
      costo: Number(r[5]) || 0,
    });
  }
  return out;
}

function readWishlist(sheet) {
  if (!sheet) return [];
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return [];
  const values = sheet.getRange(2, 1, lastRow - 1, 6).getValues();
  const out = [];
  for (let i = 0; i < values.length; i++) {
    const r = values[i];
    const nombre = String(r[1] || "").trim();
    if (!nombre) continue;
    out.push({
      row: i + 2,
      id: String(r[0] || "").trim(),
      nombre: nombre,
      consola: String(r[2] || "").trim(),
      prioridad: String(r[3] || "").trim(),
      precioEstimado: Number(r[4]) || 0,
      estatusCompra: String(r[5] || "").trim(),
    });
  }
  return out;
}

function findNextEmptyRow(sheet, nameCol) {
  const lastRow = Math.max(sheet.getLastRow(), 1);
  const names = sheet.getRange(1, nameCol, lastRow, 1).getValues();
  for (let i = 1; i < names.length; i++) {
    if (!String(names[i][0] || "").trim()) {
      return i + 1;
    }
  }
  return lastRow + 1;
}

function findRowById(sheet, id) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return -1;
  const ids = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
  for (let i = 0; i < ids.length; i++) {
    if (String(ids[i][0] || "").trim() === id) {
      return i + 2;
    }
  }
  return -1;
}

function updateGame(payload) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(CONFIG.SHEETS.JUEGOS);
  const row = payload.row || findRowById(sheet, payload.id);
  if (!row || row < 2) throw new Error("No se encontró el juego: " + payload.id);

  // Solo escribimos columnas editables; jamás tocamos A, H, I (fórmulas)
  if (payload.nombre !== undefined) sheet.getRange(row, 2).setValue(payload.nombre);
  if (payload.consola !== undefined) sheet.getRange(row, 3).setValue(payload.consola);
  if (payload.propietario !== undefined) sheet.getRange(row, 4).setValue(payload.propietario);
  if (payload.categoriaHumor !== undefined) sheet.getRange(row, 5).setValue(payload.categoriaHumor);
  if (payload.duracionHrs !== undefined) sheet.getRange(row, 6).setValue(Number(payload.duracionHrs) || 0);
  if (payload.completadoPct !== undefined) {
    const pct = Math.max(0, Math.min(1, Number(payload.completadoPct) || 0));
    sheet.getRange(row, 7).setValue(pct);
  }
  if (payload.planes !== undefined) sheet.getRange(row, 10).setValue(payload.planes);
  if (payload.costo !== undefined) sheet.getRange(row, 11).setValue(Number(payload.costo) || 0);
  if (payload.calificacion !== undefined) sheet.getRange(row, 12).setValue(Number(payload.calificacion) || 0);
  if (payload.imagenUrl !== undefined) sheet.getRange(row, 13).setValue(payload.imagenUrl);

  SpreadsheetApp.flush();
  const r = sheet.getRange(row, 1, 1, 13).getValues()[0];
  return {
    row: row,
    id: String(r[0] || "").trim(),
    nombre: String(r[1] || "").trim(),
    consola: String(r[2] || "").trim(),
    propietario: String(r[3] || "").trim(),
    categoriaHumor: String(r[4] || "").trim(),
    duracionHrs: Number(r[5]) || 0,
    completadoPct: Number(r[6]) || 0,
    restanteHrs: Number(r[7]) || 0,
    estatus: String(r[8] || "").trim(),
    planes: String(r[9] || "-").trim(),
    costo: Number(r[10]) || 0,
    calificacion: Number(r[11]) || 0,
    imagenUrl: String(r[12] || "").trim(),
  };
}

function addGame(payload) {
  if (!payload.nombre) throw new Error("El nombre del juego es obligatorio");
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(CONFIG.SHEETS.JUEGOS);
  const row = findNextEmptyRow(sheet, 2);

  sheet.getRange(row, 2).setValue(payload.nombre);
  sheet.getRange(row, 3).setValue(payload.consola || "Xbox");
  sheet.getRange(row, 4).setValue(payload.propietario || "Chris");
  if (payload.categoriaHumor) sheet.getRange(row, 5).setValue(payload.categoriaHumor);
  sheet.getRange(row, 6).setValue(Number(payload.duracionHrs) || 0);
  sheet.getRange(row, 7).setValue(Math.max(0, Math.min(1, Number(payload.completadoPct) || 0)));

  // Asegurar fórmulas en H (Restante_Hrs) e I (Estatus)
  sheet.getRange(row, 8).setFormula(`=F${row}*(1-G${row})`);
  sheet.getRange(row, 9).setFormula(`=IF(H${row}=0,"Terminado","Pendiente")`);

  sheet.getRange(row, 10).setValue(payload.planes || "-");
  sheet.getRange(row, 11).setValue(Number(payload.costo) || 0);
  sheet.getRange(row, 12).setValue(Number(payload.calificacion) || 0);
  sheet.getRange(row, 13).setValue(payload.imagenUrl || "");

  SpreadsheetApp.flush();
  const r = sheet.getRange(row, 1, 1, 13).getValues()[0];
  return {
    row: row,
    id: String(r[0] || "").trim(),
    nombre: String(r[1] || "").trim(),
    consola: String(r[2] || "").trim(),
    propietario: String(r[3] || "").trim(),
    categoriaHumor: String(r[4] || "").trim(),
    duracionHrs: Number(r[5]) || 0,
    completadoPct: Number(r[6]) || 0,
    restanteHrs: Number(r[7]) || 0,
    estatus: String(r[8] || "").trim(),
    planes: String(r[9] || "-").trim(),
    costo: Number(r[10]) || 0,
    calificacion: Number(r[11]) || 0,
    imagenUrl: String(r[12] || "").trim(),
  };
}

function batchUpdateCategories(payload) {
  const items = payload.items || [];
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(CONFIG.SHEETS.JUEGOS);
  // Limpia cualquier ARRAYFORMULA previo en E2 para permitir categorías individuales por fila
  sheet.getRange("E2").clearContent();
  items.forEach(function (it) {
    if (it.row >= 2 && it.categoria) {
      sheet.getRange(it.row, 5).setValue(it.categoria);
    }
  });
  SpreadsheetApp.flush();
  return items.length;
}

function addWishlist(payload) {
  if (!payload.nombre) throw new Error("El nombre es obligatorio");
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(CONFIG.SHEETS.WISHLIST);
  const row = findNextEmptyRow(sheet, 2);

  sheet.getRange(row, 2).setValue(payload.nombre);
  sheet.getRange(row, 3).setValue(payload.consola || "Xbox");
  sheet.getRange(row, 4).setValue(payload.prioridad || "Media");
  sheet.getRange(row, 5).setValue(Number(payload.precioEstimado) || 0);
  sheet.getRange(row, 6).setValue(payload.estatusCompra || "Pendiente");

  SpreadsheetApp.flush();
  const r = sheet.getRange(row, 1, 1, 6).getValues()[0];
  return {
    row: row,
    id: String(r[0] || "").trim(),
    nombre: String(r[1] || "").trim(),
    consola: String(r[2] || "").trim(),
    prioridad: String(r[3] || "").trim(),
    precioEstimado: Number(r[4]) || 0,
    estatusCompra: String(r[5] || "").trim(),
  };
}

function findHltbIdByName(name) {
  const q = encodeURIComponent(name.trim());
  const searchUrl = "https://www.wikidata.org/w/api.php?action=wbsearchentities&search=" + q + "&language=en&format=json&limit=5";
  const res = UrlFetchApp.fetch(searchUrl, {
    muteHttpExceptions: true,
    headers: { "User-Agent": "GameDeckHub/1.0" },
  });
  if (res.getResponseCode() !== 200) return null;
  const searchJson = JSON.parse(res.getContentText());
  const ids = (searchJson.search || []).map(function (x) { return x.id; });
  if (!ids.length) return null;

  const entUrl = "https://www.wikidata.org/w/api.php?action=wbgetentities&ids=" + ids.join("|") + "&props=claims&format=json";
  const entRes = UrlFetchApp.fetch(entUrl, {
    muteHttpExceptions: true,
    headers: { "User-Agent": "GameDeckHub/1.0" },
  });
  if (entRes.getResponseCode() !== 200) return null;
  const ents = JSON.parse(entRes.getContentText()).entities || {};
  for (var i = 0; i < ids.length; i++) {
    var claims = (ents[ids[i]] && ents[ids[i]].claims) || {};
    if (claims.P2816 && claims.P2816[0] && claims.P2816[0].mainsnak && claims.P2816[0].mainsnak.datavalue) {
      return claims.P2816[0].mainsnak.datavalue.value;
    }
  }
  return null;
}

function fetchHltb(url, name) {
  let targetUrl = (url || "").trim();
  if (!targetUrl && name) {
    const hltbId = findHltbIdByName(name);
    if (!hltbId) throw new Error("No se encontró el juego en Wikidata/HLTB. Pega la URL directa de HLTB.");
    targetUrl = "https://howlongtobeat.com/game/" + hltbId;
  }
  if (!/^https:\/\/howlongtobeat\.com\/game\/\d+/.test(targetUrl)) {
    throw new Error("URL de HowLongToBeat inválida. Ej: https://howlongtobeat.com/game/129956");
  }
  const res = UrlFetchApp.fetch(targetUrl, {
    muteHttpExceptions: true,
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
    },
  });
  if (res.getResponseCode() !== 200) {
    throw new Error("HowLongToBeat respondió HTTP " + res.getResponseCode());
  }
  const html = res.getContentText();
  const match = html.match(/<script id="__NEXT_DATA__" type="application\/json">([\s\S]*?)<\/script>/);
  if (!match) throw new Error("No se encontró __NEXT_DATA__ en la página");
  const json = JSON.parse(match[1]);
  const game = json.props.pageProps.game.data.game[0];
  return {
    hltbUrl: targetUrl,
    nombre: game.game_name || "",
    imagenUrl: game.game_image ? "https://howlongtobeat.com/games/" + game.game_image : "",
    mainHrs: Math.round((game.comp_main || 0) / 3600),
    plusHrs: Math.round((game.comp_plus || 0) / 3600),
    comp100Hrs: Math.round((game.comp_100 || 0) / 3600),
  };
}

function updateWishlist(payload) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(CONFIG.SHEETS.WISHLIST);
  const row = payload.row || findRowById(sheet, payload.id);
  if (!row || row < 2) throw new Error("No se encontró el ítem: " + payload.id);

  if (payload.nombre !== undefined) sheet.getRange(row, 2).setValue(payload.nombre);
  if (payload.consola !== undefined) sheet.getRange(row, 3).setValue(payload.consola);
  if (payload.prioridad !== undefined) sheet.getRange(row, 4).setValue(payload.prioridad);
  if (payload.precioEstimado !== undefined) sheet.getRange(row, 5).setValue(Number(payload.precioEstimado) || 0);
  if (payload.estatusCompra !== undefined) sheet.getRange(row, 6).setValue(payload.estatusCompra);

  SpreadsheetApp.flush();
  const r = sheet.getRange(row, 1, 1, 6).getValues()[0];
  return {
    row: row,
    id: String(r[0] || "").trim(),
    nombre: String(r[1] || "").trim(),
    consola: String(r[2] || "").trim(),
    prioridad: String(r[3] || "").trim(),
    precioEstimado: Number(r[4]) || 0,
    estatusCompra: String(r[5] || "").trim(),
  };
}

function deleteGame(payload) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(CONFIG.SHEETS.JUEGOS);
  let row = payload.id ? findRowById(sheet, payload.id) : -1;
  if (row < 2 && payload.row >= 2) row = Number(payload.row);
  if (!row || row < 2) throw new Error("No se encontró el juego a eliminar: " + (payload.id || ""));

  if (row === 2) {
    // Proteger ARRAYFORMULA en A2 y E2
    const nextName = sheet.getLastRow() >= 3 ? String(sheet.getRange(3, 2).getValue() || "").trim() : "";
    if (nextName) {
      sheet.getRange(2, 2, 1, 3).setValues(sheet.getRange(3, 2, 1, 3).getValues());
      sheet.getRange(2, 6, 1, 2).setValues(sheet.getRange(3, 6, 1, 2).getValues());
      sheet.getRange(2, 8).setFormula("=F2*(1-G2)");
      sheet.getRange(2, 9).setFormula('=IF(H2=0,"Terminado","Pendiente")');
      sheet.getRange(2, 10, 1, 4).setValues(sheet.getRange(3, 10, 1, 4).getValues());
      sheet.deleteRow(3);
    } else {
      sheet.getRange(2, 2, 1, 3).clearContent();
      sheet.getRange(2, 6, 1, 2).clearContent();
      sheet.getRange(2, 10, 1, 4).clearContent();
    }
  } else {
    sheet.deleteRow(row);
  }

  SpreadsheetApp.flush();
  return readJuegos(sheet);
}

function deleteWishlist(payload) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(CONFIG.SHEETS.WISHLIST);
  let row = payload.id ? findRowById(sheet, payload.id) : -1;
  if (row < 2 && payload.row >= 2) row = Number(payload.row);
  if (!row || row < 2) throw new Error("No se encontró el ítem de WishList: " + (payload.id || ""));

  if (row === 2) {
    // Proteger ARRAYFORMULA en A2 y SUM en I1
    const nextName = sheet.getLastRow() >= 3 ? String(sheet.getRange(3, 2).getValue() || "").trim() : "";
    if (nextName) {
      sheet.getRange(2, 2, 1, 5).setValues(sheet.getRange(3, 2, 1, 5).getValues());
      sheet.deleteRow(3);
    } else {
      sheet.getRange(2, 2, 1, 5).clearContent();
    }
  } else {
    sheet.deleteRow(row);
  }

  SpreadsheetApp.flush();
  return readWishlist(sheet);
}

function addConsole(payload) {
  if (!payload.nombre) throw new Error("El nombre de la consola/cuenta es obligatorio");
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(CONFIG.SHEETS.CONSOLAS);
  const row = findNextEmptyRow(sheet, 2);

  sheet.getRange(row, 2).setValue(payload.nombre);
  sheet.getRange(row, 3).setValue(payload.marca || "PC");
  sheet.getRange(row, 4).setValue(payload.perteneceA || "Chris");
  sheet.getRange(row, 5).setValue(payload.estatus || "En Uso");
  sheet.getRange(row, 6).setValue(Number(payload.costo) || 0);

  SpreadsheetApp.flush();
  const r = sheet.getRange(row, 1, 1, 6).getValues()[0];
  return {
    row: row,
    id: String(r[0] || "").trim(),
    nombre: String(r[1] || "").trim(),
    marca: String(r[2] || "").trim(),
    perteneceA: String(r[3] || "").trim(),
    estatus: String(r[4] || "").trim(),
    costo: Number(r[5]) || 0,
  };
}

function updateConsole(payload) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(CONFIG.SHEETS.CONSOLAS);
  const row = payload.row || findRowById(sheet, payload.id);
  if (!row || row < 2) throw new Error("No se encontró la consola/cuenta: " + payload.id);

  if (payload.nombre !== undefined) sheet.getRange(row, 2).setValue(payload.nombre);
  if (payload.marca !== undefined) sheet.getRange(row, 3).setValue(payload.marca);
  if (payload.perteneceA !== undefined) sheet.getRange(row, 4).setValue(payload.perteneceA);
  if (payload.estatus !== undefined) sheet.getRange(row, 5).setValue(payload.estatus);
  if (payload.costo !== undefined) sheet.getRange(row, 6).setValue(Number(payload.costo) || 0);

  SpreadsheetApp.flush();
  const r = sheet.getRange(row, 1, 1, 6).getValues()[0];
  return {
    row: row,
    id: String(r[0] || "").trim(),
    nombre: String(r[1] || "").trim(),
    marca: String(r[2] || "").trim(),
    perteneceA: String(r[3] || "").trim(),
    estatus: String(r[4] || "").trim(),
    costo: Number(r[5]) || 0,
  };
}

function findHltbIdByName(name) {
  const q = encodeURIComponent(name.trim());
  const searchUrl = "https://www.wikidata.org/w/api.php?action=wbsearchentities&search=" + q + "&language=en&format=json&limit=5";
  const res = UrlFetchApp.fetch(searchUrl, {
    muteHttpExceptions: true,
    headers: { "User-Agent": "GameDeckHub/1.0" },
  });
  if (res.getResponseCode() !== 200) return null;
  const searchJson = JSON.parse(res.getContentText());
  const ids = (searchJson.search || []).map(function (x) { return x.id; });
  if (!ids.length) return null;

  const entUrl = "https://www.wikidata.org/w/api.php?action=wbgetentities&ids=" + ids.join("|") + "&props=claims&format=json";
  const entRes = UrlFetchApp.fetch(entUrl, {
    muteHttpExceptions: true,
    headers: { "User-Agent": "GameDeckHub/1.0" },
  });
  if (entRes.getResponseCode() !== 200) return null;
  const ents = JSON.parse(entRes.getContentText()).entities || {};
  for (var i = 0; i < ids.length; i++) {
    var claims = (ents[ids[i]] && ents[ids[i]].claims) || {};
    if (claims.P2816 && claims.P2816[0] && claims.P2816[0].mainsnak && claims.P2816[0].mainsnak.datavalue) {
      return claims.P2816[0].mainsnak.datavalue.value;
    }
  }
  return null;
}

function fetchHltb(url, name) {
  let targetUrl = (url || "").trim();
  if (!targetUrl && name) {
    const hltbId = findHltbIdByName(name);
    if (!hltbId) throw new Error("No se encontró el juego en Wikidata/HLTB. Pega la URL directa de HLTB.");
    targetUrl = "https://howlongtobeat.com/game/" + hltbId;
  }
  if (!/^https:\/\/howlongtobeat\.com\/game\/\d+/.test(targetUrl)) {
    throw new Error("URL de HowLongToBeat inválida. Ej: https://howlongtobeat.com/game/129956");
  }
  const res = UrlFetchApp.fetch(targetUrl, {
    muteHttpExceptions: true,
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
    },
  });
  if (res.getResponseCode() !== 200) {
    throw new Error("HowLongToBeat respondió HTTP " + res.getResponseCode());
  }
  const html = res.getContentText();
  const match = html.match(/<script id="__NEXT_DATA__" type="application\/json">([\s\S]*?)<\/script>/);
  if (!match) throw new Error("No se encontró __NEXT_DATA__ en la página");
  const json = JSON.parse(match[1]);
  const game = json.props.pageProps.game.data.game[0];
  return {
    hltbUrl: targetUrl,
    nombre: game.game_name || "",
    imagenUrl: game.game_image ? "https://howlongtobeat.com/games/" + game.game_image : "",
    mainHrs: Math.round((game.comp_main || 0) / 3600),
    plusHrs: Math.round((game.comp_plus || 0) / 3600),
    comp100Hrs: Math.round((game.comp_100 || 0) / 3600),
  };
}

/* © 2026 Red Record's — tous droits réservés — copie, modification et revente interdites */
function bsAddBeatMarkers(_0, _1) {
try {
var _2 = app.project.activeSequence;
if (!_2) return "ERR:no_sequence";
if (!_0) return "ERR:no_times";
var _3 = _1 ? _1 : "Beat";
var _4 = _0.split(",");
var _5 = _2.markers;
var _6 = 0;
for (var _7 = 0; _7 < _4.length; _7++) {
var _8 = parseFloat(_4[_7]);
if (isNaN(_8) || _8 < 0) continue;
var _9 = _5.createMarker(_8);
_9.name = _3 + " " + (_7 + 1);
_6++;
}
return "OK:" + _6;
} catch (_a) {
return "ERR:" + _a.toString();
}
}
function bsAddGridMarkers(_b, _c) {
try {
var _d = app.project.activeSequence;
if (!_d) return "ERR:no_sequence";
if (!_b) return "ERR:no_times";
var _e = parseInt(_c, 10);
if (isNaN(_e) || _e < 1) _e = 4;
var _f = _b.split(",");
var _g = _d.markers;
var _h = 0;
var _i = 1;
for (var _j = 0; _j < _f.length; _j++) {
var _k = parseFloat(_f[_j]);
if (isNaN(_k) || _k < 0) continue;
var _l = _g.createMarker(_k);
if ((_j % _e) === 0) {
_l.name = "Mesure " + _i;
try { _l.setColorByIndex(1); } catch (_m) {}
_i++;
} else {
_l.name = ".";
try { _l.setColorByIndex(7); } catch (_n) {}
}
_h++;
}
return "OK:" + _h;
} catch (_o) {
return "ERR:" + _o.toString();
}
}
function bsEstNotre(_p) { return /^(\.|(Mesure|Beat) \d+)$/.test(String(_p.name)); }
function bsClearMarkers() {
try {
var _q = app.project.activeSequence;
if (!_q) return "ERR:no_sequence";
var _r = _q.markers;
var _s = 0;
var _t = _r.getFirstMarker();
var _u = [], _v = 0;
while (_t) {
if (bsEstNotre(_t)) _u.push(_t); else _v++;
_t = _r.getNextMarker(_t);
}
for (var _w = 0; _w < _u.length; _w++) {
_r.deleteMarker(_u[_w]);
_s++;
}
return "OK:" + _s + "/" + _v;
} catch (_x) {
return "ERR:" + _x.toString();
}
}
function bsRetireGrille(_y, _z) {
try {
var _10 = app.project.activeSequence;
if (!_10) return "ERR:no_sequence";
var _11 = [], _12, _13;
for (_12 = _10.markers.getFirstMarker(); _12; _12 = _10.markers.getNextMarker(_12)) if (bsEstNotre(_12) && _12.start.seconds >= _y && _12.start.seconds <= _z) _11.push(_12);
for (_13 = 0; _13 < _11.length; _13++) _10.markers.deleteMarker(_11[_13]);
return "OK:" + _11.length;
} catch (_14) {
return "ERR:" + _14.toString();
}
}
function bsAddMarkersColored(_15, _16, _17) {
try {
var _18 = app.project.activeSequence;
if (!_18) return "ERR:no_sequence";
if (!_15) return "OK:0";
var _19 = parseInt(_16, 10);
if (isNaN(_19)) _19 = 1;
var _1a = _15.split(",");
var _1b = _18.markers;
var _1c = 0, _1d = Number(_18.timebase) / 254016000000, _1e = {};
for (var _1f = _1b.getFirstMarker(); _1f; _1f = _1b.getNextMarker(_1f)) if (bsEstNotre(_1f)) _1e[Math.round(_1f.start.seconds / _1d)] = 1;
for (var _1g = 0; _1g < _1a.length; _1g++) {
var _1h = parseFloat(_1a[_1g]);
if (isNaN(_1h) || _1h < 0 || _1e[Math.round(_1h / _1d)]) continue;
var _1i = _1b.createMarker(_1h);
if (_17 === ".") { _1i.name = "."; }
else { _1i.name = _17 + " " + (_1g + 1); }
try { _1i.setColorByIndex(_19); } catch (_1j) {}
_1c++;
}
return "OK:" + _1c;
} catch (_1k) {
return "ERR:" + _1k.toString();
}
}
function bsDiagTimeline() {
try {
var _1l = app.project.activeSequence;
if (!_1l) return "ERR:no_sequence";
var _1m = [];
_1m.push("Pistes: V=" + _1l.videoTracks.numTracks + " A=" + _1l.audioTracks.numTracks);
for (var _1n = 0; _1n < _1l.videoTracks.numTracks; _1n++) {
var _1o = _1l.videoTracks[_1n];
for (var _1p = 0; _1p < _1o.clips.numItems; _1p++) {
var _1q = _1o.clips[_1p];
var _1r = "?";
try { _1r = _1q.projectItem.getMarkers().numMarkers; } catch (_1t) { _1r = "non"; }
_1m.push("V" + (_1n + 1) + " [" + _1q.name + "] start="
+ (Math.round(_1q.start.seconds * 100) / 100) + "s in="
+ (Math.round(_1q.inPoint.seconds * 100) / 100) + "s marqueurs(master)=" + _1r);
}
}
var _1s = 0;
try { _1s = _1l.markers.numMarkers; } catch (_1u) {}
_1m.push("Marqueurs de sequence=" + _1s);
return "OK:" + _1m.join("  ||  ");
} catch (_1v) {
return "ERR:" + _1v.toString();
}
}
function bsGetPlayhead() {
try {
var _1w = app.project.activeSequence;
if (!_1w) return "ERR:no_sequence";
var _1x = _1w.getPlayerPosition();
return "OK:" + _1x.seconds;
} catch (_1y) {
return "ERR:" + _1y.toString();
}
}
function bsCollectMarkedClips() {
var _1z = [];
function _20(_21) {
if (!_21 || !_21.children) return;
for (var _22 = 0; _22 < _21.children.numItems; _22++) {
var _23 = _21.children[_22];
if (_23.type === 2) { _20(_23); continue; }
try {
if (_23.isSequence && _23.isSequence()) continue;
var _24 = _23.getMarkers();
if (_24 && _24.numMarkers > 0) {
var _25 = _24.getFirstMarker();
_1z.push({ item: _23, offset: _25.start.seconds, name: _23.name });
}
} catch (_26) {}
}
}
_20(app.project.rootItem);
return _1z;
}
function bsPreviewRushes(_27) {
try {
var _28 = parseFloat(_27);
if (isNaN(_28)) return "ERR:bad_anchor";
var _29 = bsCollectMarkedClips();
if (!_29.length) return "ERR:no_marked_clips";
var _2a = [];
for (var _2b = 0; _2b < _29.length; _2b++) {
var _2c = _28 - _29[_2b].offset;
if (_2c < 0) {
_2a.push(_29[_2b].name + " -> 0s (tete coupee de " + (Math.round(-_2c * 100) / 100) + "s)");
} else {
_2a.push(_29[_2b].name + " -> " + (Math.round(_2c * 100) / 100) + "s");
}
}
return "OK:" + _29.length + "::" + _2a.join("  |  ");
} catch (_2d) {
return "ERR:" + _2d.toString();
}
}
function bsSetClipIn(_2e, _2f) {
try { _2e.setInPoint(_2f, 4); return true; } catch (_2g) {}
try { _2e.setInPoint(_2f, 1); return true; } catch (_2h) {}
try { _2e.setInPoint(_2f); return true; } catch (_2i) {}
return false;
}
function bsPlaceRushesOnAnchor(_2j) {
try {
var _2k = parseFloat(_2j);
if (isNaN(_2k)) return "ERR:bad_anchor";
var _2l = app.project.activeSequence;
if (!_2l) return "ERR:no_sequence";
var _2m = bsCollectMarkedClips();
if (!_2m.length) return "ERR:no_marked_clips";
if (_2l.videoTracks.numTracks < _2m.length) {
app.enableQE();
var _2n = _2m.length - _2l.videoTracks.numTracks;
qe.project.getActiveSequence().addTracks(_2n, _2l.videoTracks.numTracks, 0, 0);
}
var _2o = 0;
for (var _2p = 0; _2p < _2m.length; _2p++) {
var _2q = _2k - _2m[_2p].offset;
var _2r = 0;
if (_2q < 0) { _2r = -_2q; _2q = 0; }
bsSetClipIn(_2m[_2p].item, _2r);
var _2s = _2l.videoTracks[_2p];
_2s.overwriteClip(_2m[_2p].item, _2q);
_2o++;
}
return "OK:" + _2o;
} catch (_2t) {
return "ERR:" + _2t.toString();
}
}
function bsPlanCalage(_2u, _2v) {
var _2w = _2u.getSelection(), _2x = Number(_2u.timebase) / 254016000000, _2y = bsCarteSons(_2u), _2z = [], _30 = {}, _31, _32, _33, _34;
if (!_2w || !_2w.length) return null;
function _35(_3h, _3i) {
var _3j = { nom: _3h.name, item: _3h, membres: [_3h].concat(_3i), etat: "sans", dep: 0 }, _3k = 1, _3l = null, _3m, _3n, _3o = null;
for (var _3p = 0; _3p < _3j.membres.length; _3p++) _30[_3j.membres[_3p].nodeId] = 1;
try { _3k = Math.abs(_3h.getSpeed()) || 1; } catch (_3r) {}
try { _3l = _3h.projectItem.getMarkers(); } catch (_3s) {}
_2z.push(_3j);
if (!_3l || !_3l.numMarkers) return;
_3j.marque = true;
try { if (_3h.isSpeedReversed()) { _3j.etat = "inverse"; return; } } catch (_3t) {}
var _3q = _3h.end.seconds - _3h.start.seconds;
for (_3m = _3l.getFirstMarker(); _3m; _3m = _3l.getNextMarker(_3m)) {
_3n = _3m.start.seconds / _3k - _3h.inPoint.seconds;
if (_3n >= -_2x / 2 && _3n < _3q && (_3o === null || _3n < _3o)) _3o = _3n;
}
if (_3o === null) return;
_3j.dep = Math.round((_2v - _3h.start.seconds - _3o) / _2x) * _2x;
_3j.debut = _3h.start.seconds + _3j.dep; _3j.etat = Math.abs(_3j.dep) < _2x / 2 ? "cale" : (_3j.debut < -_2x / 2 ? "rogne" : "ok");
}
for (_32 = 0; _32 < 2; _32++) for (_31 = 0; _31 < _2w.length; _31++) {
_33 = _2w[_31]; if (!_33 || _30[_33.nodeId] || (_32 === 0) !== (_33.mediaType === "Video")) continue;
try { if (rtEstRed(_33)) continue; } catch (_3u) {}
_34 = _32 ? [] : bsLies(_33, _2y); _35(_33, _34);
}
var _36 = [], _37 = {}, _38, _39, _3a = true, _3b, _3c, _3d;
for (_31 = 0; _31 < _2z.length; _31++) for (_32 = 0; _32 < _2z[_31].membres.length; _32++) _37[_2z[_31].membres[_32].nodeId] = _2z[_31];
for (_32 = 0; _32 < 2; _32++) { _3b = _32 ? _2u.audioTracks : _2u.videoTracks; for (_38 = 0; _38 < _3b.numTracks; _38++) { _34 = []; for (_31 = 0; _31 < _3b[_38].clips.numItems; _31++) { _39 = _3b[_38].clips[_31]; _34.push({ d: _39.start.seconds, f: _39.end.seconds, g: _37[_39.nodeId] || null }); } _36.push(_34); } }
function _3e(_3v) { return _3v && (_3v.etat === "ok" || _3v.etat === "rogne"); }
while (_3a) {
_3a = false;
for (_38 = 0; _38 < _36.length && !_3a; _38++) for (_31 = 0; _31 < _36[_38].length && !_3a; _31++) for (_3d = _31 + 1; _3d < _36[_38].length && !_3a; _3d++) {
_3b = _36[_38][_31]; _3c = _36[_38][_3d]; if (_3b.g && _3b.g === _3c.g) continue;
var _3f = _3e(_3b.g) ? _3b.g.dep : 0, _3g = _3e(_3c.g) ? _3c.g.dep : 0; if (!_3f && !_3g) continue;
if (Math.max(0, _3b.d + _3f) < _3c.f + _3g - _2x / 2 && Math.max(0, _3c.d + _3g) < _3b.f + _3f - _2x / 2) { (_3e(_3c.g) ? _3c.g : _3b.g).etat = "pris"; _3a = true; }
}
}
return { G: _2z, im: _2x };
}
var BS_RETOUR = null;
function bsPhoto(_3w) {
var _3x = [], _3y = [_3w.videoTracks, _3w.audioTracks], _3z, _40, _41, _42;
for (_3z = 0; _3z < 2; _3z++) for (_40 = 0; _40 < _3y[_3z].numTracks; _40++) for (_41 = 0; _41 < _3y[_3z][_40].clips.numItems; _41++) {
_42 = _3y[_3z][_40].clips[_41]; _3x.push({ c: _42, id: _3z + "/" + _40 + "/" + _42.nodeId, d: _42.start.seconds, f: _42.end.seconds, i: _42.inPoint.seconds });
}
return _3x;
}
function bsMemePhoto(_43, _44, _45) {
if (_43.length !== _44.length) return false;
var _46 = {}, _47, _48; for (_47 = 0; _47 < _44.length; _47++) _46[_44[_47].id] = _44[_47];
for (_47 = 0; _47 < _43.length; _47++) { _48 = _46[_43[_47].id]; if (!_48 || Math.abs(_48.d - _43[_47].d) > _45 || Math.abs(_48.f - _43[_47].f) > _45) return false; }
return true;
}
function bsGardeRetour(_49, _4a) { var _4b = bsPhoto(_49); if (!bsMemePhoto(_4a, _4b, 0.001)) BS_RETOUR = { seq: _49.sequenceID, avant: _4a, apres: _4b }; }
function bsRevenir() {
try {
var _4c = app.project.activeSequence, _4d = BS_RETOUR, _4e, _4f, _4g, _4h, _4i, _4j = 0, _4k = {}, _4l = [], _4m;
if (!_4d) return "ERR:retour_rien";
if (!_4c || _4c.sequenceID !== _4d.seq) return "ERR:retour_sequence";
_4i = Number(_4c.timebase) / 254016000000 / 2;
var _4n = bsPhoto(_4c); if (!bsMemePhoto(_4d.apres, _4n, _4i)) return "ERR:retour_change";
for (_4e = 0; _4e < _4d.avant.length; _4e++) _4k[_4d.avant[_4e].id] = _4d.avant[_4e];
for (_4e = 0; _4e < _4n.length; _4e++) { _4h = _4k[_4n[_4e].id]; if (!_4h) return "ERR:retour_change"; if (Math.abs(_4h.d - _4n[_4e].d) > _4i || Math.abs(_4h.f - _4n[_4e].f) > _4i) _4l.push({ c: _4n[_4e].c, y: _4h, dep: _4h.d - _4n[_4e].d, d: _4n[_4e].d }); }
_4l.sort(function (_4o, _4p) { if ((_4o.dep > 0) !== (_4p.dep > 0)) return _4o.dep > 0 ? -1 : 1; return _4o.dep > 0 ? _4p.d - _4o.d : _4o.d - _4p.d; });
for (_4e = 0; _4e < _4l.length; _4e++) {
_4h = _4l[_4e].y; _4f = _4l[_4e].c;
if (Math.abs(_4f.start.seconds - _4h.d) > _4i) _4f.move(_4h.d - _4f.start.seconds);
if (Math.abs(_4f.inPoint.seconds - _4h.i) > _4i) { _4g = new Time(); _4g.seconds = _4h.i; _4f.inPoint = _4g; }
if (Math.abs(_4f.end.seconds - _4h.f) > _4i) { _4g = new Time(); _4g.seconds = _4h.f; _4f.end = _4g; }
_4j++;
}
BS_RETOUR = null;
return bsMemePhoto(_4d.avant, bsPhoto(_4c), _4i) ? "OK:" + _4j : "ERR:retour_partiel";
} catch (_4q) { return "ERR:" + _4q.toString(); }
}
function bsCaleSelection(_4r, _4s) {
try {
var _4t = parseFloat(_4r), _4u = app.project.activeSequence, _4v, _4w, _4x, _4y, _4z, _50, _51, _52 = [], _53 = false;
if (isNaN(_4t)) return "ERR:bad_anchor";
if (!_4u) return "ERR:no_sequence";
var _54 = bsPlanCalage(_4u, _4t);
if (!_54) return "ERR:no_selection";
for (_4v = 0; _4v < _54.G.length; _4v++) if (_54.G[_4v].marque) _53 = true;
if (!_53) return "ERR:no_marked_selection";
var _55 = _4s ? bsPhoto(_4u) : null;
for (_4v = 0; _4v < _54.G.length; _4v++) {
_4x = _54.G[_4v];
if (_4s && (_4x.etat === "ok" || _4x.etat === "rogne")) {
var _56 = []; for (_4w = 0; _4w < _4x.membres.length; _4w++) _56.push([_4x.membres[_4w].start.seconds, _4x.membres[_4w].end.seconds]);
for (_4w = 0; _4w < _4x.membres.length; _4w++) {
_4y = _4x.membres[_4w]; _4z = _56[_4w][0]; _50 = _56[_4w][1];
if (_4z + _4x.dep >= -_54.im / 2) { if (Math.abs(_4y.start.seconds - _4z) < _54.im / 2) _4y.move(_4x.dep); continue; }
_51 = new Time(); _51.seconds = _4y.inPoint.seconds - (_4z + _4x.dep); _4y.inPoint = _51;
if (Math.abs(_4y.start.seconds) > _54.im / 2) _4y.move(-_4y.start.seconds);
_51 = new Time(); _51.seconds = _50 + _4x.dep; if (_4y.end.seconds > _51.seconds + _54.im / 2) _4y.end = _51;
}
}
_52.push(_4x.etat + "\t" + (Math.round(_4x.dep * 100) / 100) + "\t" + _4x.nom);
}
if (_4s) bsGardeRetour(_4u, _55);
return "OK:" + _52.join("\n");
} catch (_57) { return "ERR:" + _57.toString(); }
}
function bsSecToTC(_58, _59, _5a) {
var _5b = Math.round(_58 * _59);
if (_5a) {
var _5c = Math.round(_59) / 15, _5d = Math.round(_59) * 60 - _5c, _5e = _5d * 10 + _5c, _5f = Math.floor(_5b / _5e), _5g = _5b % _5e;
_5b += 9 * _5c * _5f + (_5g > _5c ? _5c * Math.floor((_5g - _5c) / _5d) : 0);
}
var _5h = _5b % Math.round(_59);
var _5i = Math.floor(_5b / Math.round(_59));
var _5j = _5i % 60;
var _5k = Math.floor(_5i / 60) % 60;
var _5l = Math.floor(_5i / 3600);
function _5m(_5n) { return (_5n < 10 ? "0" : "") + _5n; }
return _5m(_5l) + ":" + _5m(_5k) + ":" + _5m(_5j) + ":" + _5m(_5h);
}
function bsCutMeasures(_5o, _5p) {
try {
var _5q = app.project.activeSequence;
if (!_5q) return "ERR:no_sequence";
if (!_5o) return "ERR:no_times";
app.enableQE();
var _5r = qe.project.getActiveSequence();
if (!_5r) return "ERR:qe_no_sequence";
var _5s = _5q.getSettings();
var _5t = 254016000000 / _5s.videoFrameRate.ticks;
var _5u = _5o.split(",");
var _5v = _5r.numVideoTracks;
var _5w = _5r.numAudioTracks;
var _5x = 0, _5y = [];
for (var _5z = 0; _5z < _5q.videoTracks.numTracks; _5z++) {
_5y[_5z] = [];
for (var _60 = 0; _60 < _5q.videoTracks[_5z].clips.numItems; _60++) {
var _61 = _5q.videoTracks[_5z].clips[_60];
if (cbNous(_61) || coEstStyle(_61) || coEstBase(_61)) _5y[_5z].push([_61.start.seconds, _61.end.seconds]);
}
}
function _62(_6e, _6f) {
var _6g = _5y[_6e] || [];
for (var _6h = 0; _6h < _6g.length; _6h++) if (_6f > _6g[_6h][0] && _6f < _6g[_6h][1]) return true;
return false;
}
var _63 = []; for (var _64 = 0; _64 < _5q.videoTracks.numTracks; _64++) for (var _65 = 0; _65 < _5q.videoTracks[_64].clips.numItems; _65++) _63.push([_5q.videoTracks[_64].clips[_65].start.seconds, _5q.videoTracks[_64].clips[_65].end.seconds]);
function _66(_6i) { for (var _6j = 0; _6j < _63.length; _6j++) if (_6i > _63[_6j][0] - 0.02 && _6i < _63[_6j][1] + 0.02) return true; return false; }
for (var _67 = 0; _67 < _5u.length; _67++) {
var _68 = parseFloat(_5u[_67]);
if (isNaN(_68) || _68 < 0) continue;
var _69 = bsSecToTC(_68, _5t, _5q.videoDisplayFormat === 102 || _5q.videoDisplayFormat === 106);
for (var _6a = 0; _6a < _5v; _6a++) {
var _6b = _5r.getVideoTrackAt(_6a);
if (_6b && !_62(_6a, _68)) _6b.razor(_69);
}
if (_5p === "1" || _5p === true) {
for (var _6c = 0; _6c < _5w; _6c++) {
var _6d = _5r.getAudioTrackAt(_6c);
if (_6d) _6d.razor(_69);
}
}
if (_66(_68)) _5x++;
}
if (!_5x) return "ERR:no_clip";
if (_5p === "1" || _5p === true) try { bsRattache(_5q); } catch (_6k) {}
return "OK:" + _5x;
} catch (_6l) {
return "ERR:" + _6l.toString();
}
}
function bsDuplicateSequence() {
try {
var _6m = app.project.activeSequence;
if (!_6m) return "ERR:no_sequence";
var _6n = app.project.sequences, _6o = {}, _6p;
for (_6p = 0; _6p < _6n.numSequences; _6p++) _6o[_6n[_6p].sequenceID] = 1;
_6m.clone();
_6n = app.project.sequences;
var _6q = null;
for (_6p = 0; _6p < _6n.numSequences; _6p++) if (!_6o[_6n[_6p].sequenceID]) _6q = _6n[_6p];
if (_6q) {
app.project.openSequence(_6q.sequenceID);
return "OK:" + _6q.name;
}
return "OK:copie creee (ouvre-la dans le panneau Projet)";
} catch (_6r) {
return "ERR:" + _6r.toString();
}
}
function bsCutAtPlayhead(_6s) {
try {
var _6t = app.project.activeSequence;
if (!_6t) return "ERR:no_sequence";
var _6u = _6t.getPlayerPosition();
return bsCutMeasures("" + _6u.seconds, _6s);
} catch (_6v) {
return "ERR:" + _6v.toString();
}
}
function bsGetProjectName() {
try {
if (!app.project) return "ERR:no_project";
return "OK:" + app.project.name;
} catch (_6w) {
return "ERR:" + _6w.toString();
}
}
function bsPing() {
try {
var _6x = app.project.activeSequence;
if (!_6x) return "ERR:no_sequence";
return "OK:" + _6x.name;
} catch (_6y) {
return "ERR:" + _6y.toString();
}
}
function bsGapTargetTracks(_6z) {
var _70 = _6z.getSelection();
var _71 = {}, _72 = false;
if (_70 && _70.length) {
for (var _73 = 0; _73 < _70.length; _73++) {
if (_70[_73] && _70[_73].nodeId != null) { _71[_70[_73].nodeId] = true; _72 = true; }
}
}
var _74 = [];
function _75(_76, _77) {
for (var _78 = 0; _78 < _76.numTracks; _78++) {
var _79 = _76[_78];
if (!_72) { _74.push({ track: _79, label: _77 + (_78 + 1) }); continue; }
for (var _7a = 0; _7a < _79.clips.numItems; _7a++) {
if (_79.clips[_7a] && _71[_79.clips[_7a].nodeId]) { _74.push({ track: _79, label: _77 + (_78 + 1) }); break; }
}
}
}
_75(_6z.videoTracks, "V");
_75(_6z.audioTracks, "A");
return { tracks: _74, hasSel: _72 };
}
function bsGapPlanForTrack(_7b) {
var _7c = [];
for (var _7d = 0; _7d < _7b.clips.numItems; _7d++) {
var _7e = false; try { _7e = _7b.clips[_7d].isAdjustmentLayer(); } catch (_7n) {}
if (_7b.clips[_7d].name.indexOf("RED ") === 0) _7e = true;
if (!_7e) _7c.push(_7b.clips[_7d]);
}
_7c.sort(function (_7o, _7p) { return _7o.start.seconds - _7p.start.seconds; });
var _7f = [], _7g = 0, _7h = 0, _7i = 0.0005;
if (_7c.length < 2) return { gaps: 0, recovered: 0, plan: _7f };
var _7j = _7c[0].end.seconds;
for (var _7k = 1; _7k < _7c.length; _7k++) {
var _7l = _7c[_7k];
var _7m = _7l.start.seconds - _7j;
if (_7m > _7i) { _7h += _7m; _7g++; }
if (_7h > _7i) _7f.push({ item: _7l, shift: -_7h, d: _7l.start.seconds, f: _7l.end.seconds });
_7j = _7l.end.seconds;
}
return { gaps: _7g, recovered: _7h, plan: _7f };
}
function bsCle(_7q, _7r) { var _7s = ""; try { _7s = _7q.projectItem.nodeId; } catch (_7t) {} return _7s ? _7s + "|" + Math.round(_7q.start.seconds / _7r) + "|" + Math.round(_7q.end.seconds / _7r) : ""; }
function bsCarteSons(_7u) {
var _7v = {}, _7w = Number(_7u.timebase) / 254016000000;
for (var _7x = 0; _7x < _7u.audioTracks.numTracks; _7x++) for (var _7y = 0; _7y < _7u.audioTracks[_7x].clips.numItems; _7y++) {
var _7z = _7u.audioTracks[_7x].clips[_7y], _80 = bsCle(_7z, _7w); if (_80) (_7v[_80] = _7v[_80] || []).push(_7z);
}
return { M: _7v, im: _7w };
}
function bsLies(_81, _82) {
var _83 = [], _84 = {}, _85;
_84[_81.nodeId] = 1;
function _86(_89) { if (_89 && !_84[_89.nodeId]) { _84[_89.nodeId] = 1; _83.push(_89); } }
try { var _87 = _81.getLinkedItems(); for (_85 = 0; _87 && _85 < _87.numItems; _85++) _86(_87[_85]); } catch (_8a) {}
var _88 = _82.M[bsCle(_81, _82.im)] || []; for (_85 = 0; _85 < _88.length; _85++) _86(_88[_85]);
return _83;
}
function bsRattache(_8b) {
if (typeof _8b.linkSelection !== "function") return 0;
var _8c = bsCarteSons(_8b), _8d = 0, _8e = [], _8f, _8g, _8h, _8i, _8j;
var _8k = []; for (_8f = 0; _8f < _8b.videoTracks.numTracks; _8f++) _8k.push(_8b.videoTracks[_8f]); for (_8f = 0; _8f < _8b.audioTracks.numTracks; _8f++) _8k.push(_8b.audioTracks[_8f]);
for (_8f = 0; _8f < _8k.length; _8f++) { _8i = _8k[_8f].clips; for (_8g = 0; _8g < _8i.numItems; _8g++) if (_8i[_8g].isSelected()) { _8e.push(_8i[_8g]); _8i[_8g].setSelected(false, false); } }
for (_8f = 0; _8f < _8b.videoTracks.numTracks; _8f++) {
_8i = _8b.videoTracks[_8f].clips;
for (_8g = 0; _8g < _8i.numItems; _8g++) {
_8j = _8i[_8g]; var _8l = null; try { _8l = _8j.getLinkedItems(); } catch (_8n) {}
if (_8l && _8l.numItems > 1) continue;
var _8m = _8c.M[bsCle(_8j, _8c.im)]; if (!_8m) continue;
_8j.setSelected(true, false); for (_8h = 0; _8h < _8m.length; _8h++) _8m[_8h].setSelected(true, false);
_8b.linkSelection(); _8d++;
_8j.setSelected(false, false); for (_8h = 0; _8h < _8m.length; _8h++) _8m[_8h].setSelected(false, false);
}
}
for (_8g = 0; _8g < _8e.length; _8g++) _8e[_8g].setSelected(true, false);
return _8d;
}
function bsGapPlans(_8o, _8p) {
var _8q = {}, _8r = [], _8s, _8t, _8u, _8v;
for (_8s = 0; _8s < _8o.tracks.length; _8s++) if (_8o.tracks[_8s].label.charAt(0) === "V") {
var _8w = _8o.tracks[_8s].track.clips;
for (_8t = 0; _8t < _8w.numItems; _8t++) { _8v = bsLies(_8w[_8t], _8p); for (_8u = 0; _8u < _8v.length; _8u++) _8q[_8v[_8u].nodeId] = 1; }
}
for (_8s = 0; _8s < _8o.tracks.length; _8s++) {
var _8x = _8o.tracks[_8s], _8y = false;
if (_8x.label.charAt(0) === "A") for (_8t = 0; _8t < _8x.track.clips.numItems && !_8y; _8t++) if (_8q[_8x.track.clips[_8t].nodeId]) _8y = true;
if (!_8y) _8r.push({ label: _8x.label, p: bsGapPlanForTrack(_8x.track) });
}
return _8r;
}
function bsPlanCommun(_8z) {
var _90 = Number(_8z.timebase) / 254016000000, _91 = bsCarteSons(_8z), _92 = [], _93 = [], _94 = {}, _95 = [], _96, _97, _98, _99, _9a, _9b, _9c;
for (_96 = 0; _96 < _8z.videoTracks.numTracks; _96++) {
_9a = [];
for (_97 = 0; _97 < _8z.videoTracks[_96].clips.numItems; _97++) {
_99 = _8z.videoTracks[_96].clips[_97];
_9b = { item: _99, d: _99.start.seconds, f: _99.end.seconds, red: rtEstRed(_99), calque: _99.name.indexOf("RED ") === 0 };
try { if (_99.isAdjustmentLayer()) _9b.calque = true; } catch (_9m) {}
_9b.ref = _9b.d; _9a.push(_9b);
if (!_9b.calque && !_9b.red) { _92.push(_9b); _9c = bsLies(_99, _91); for (_98 = 0; _98 < _9c.length; _98++) _94[_9c[_98].nodeId] = _9b.d; }
}
_93.push(_9a);
}
_92.sort(function (_9n, _9o) { return _9n.d - _9o.d; });
for (_96 = 0; _96 < _93.length; _96++) for (_97 = 0; _97 < _93[_96].length; _97++) if (_93[_96][_97].red) {
_9b = _93[_96][_97];
for (_98 = 0; _98 < _92.length; _98++) if (_92[_98].d >= _9b.d - _90 / 2 && _92[_98].d < Math.min(_9b.f, _9b.d + 12.5 * _90)) { _9b.ref = _92[_98].d; break; }
}
for (_96 = 0; _96 < _8z.audioTracks.numTracks; _96++) {
_9a = [];
for (_97 = 0; _97 < _8z.audioTracks[_96].clips.numItems; _97++) {
_99 = _8z.audioTracks[_96].clips[_97]; _9b = { item: _99, d: _99.start.seconds, f: _99.end.seconds };
_9b.ref = _94[_99.nodeId] !== undefined ? _94[_99.nodeId] : _9b.d;
if (_99.name.indexOf(SFX_NOM) === 0) { var _9d = true, _9e = null; for (_98 = 0; _98 < _92.length; _98++) { if (_92[_98].d <= _9b.d + _90 / 2 && _92[_98].f > _9b.d + _90 / 2) _9d = false; if (_92[_98].d > _9b.d && _92[_98].d < _9b.f && (_9e === null || _92[_98].d < _9e)) _9e = _92[_98].d; } if (_9d && _9e !== null) _9b.ref = _9e; }
_9a.push(_9b);
}
_93.push(_9a);
}
for (_96 = 0; _96 < _93.length; _96++) _93[_96].sort(function (_9p, _9q) { return _9p.d - _9q.d; });
var _9f = _92.length ? _92[0].f : 0;
for (_97 = 1; _97 < _92.length; _97++) { if (_92[_97].d - _9f > _90 / 2) _95.push({ b: _92[_97].d, a: _92[_97].d - _9f }); _9f = Math.max(_9f, _92[_97].f); }
function _9g(_9r) { var _9s = 0; for (var _9t = 0; _9t < _95.length; _9t++) if (!_95[_9t].non && _95[_9t].b <= _9r + _90 / 2) _9s += _95[_9t].a; return _9s; }
var _9h = 0, _9i, _9j;
for (_9i = 0; _9i < _95.length; _9i++) _95[_9i].non = true;
for (_9i = 0; _9i < _95.length; _9i++) {
_95[_9i].non = false; _9j = false;
for (_96 = 0; _96 < _93.length && !_9j; _96++) for (_97 = 1; _97 < _93[_96].length; _97++) if (_93[_96][_97].d - _9g(_93[_96][_97].ref) < _93[_96][_97 - 1].f - _9g(_93[_96][_97 - 1].ref) - _90 / 2) { _9j = true; break; }
if (_9j) { _95[_9i].non = true; _9h++; }
}
var _9k = 0, _9l = 0;
for (_9i = 0; _9i < _95.length; _9i++) if (!_95[_9i].non) { _9k++; _9l += _95[_9i].a; }
return { P: _93, n: _9k, s: _9l, laisses: _9h, recul: _9g, im: _90 };
}
function bsLaisses(_9u) { return _9u ? "  |  " + _9u + " vide(s) laisse(s) : un clip ou un son passe par-dessus" : ""; }
function bsCloseGapsPreview() {
try {
var _9v = app.project.activeSequence;
if (!_9v) return "ERR:no_sequence";
var _9w = bsGapTargetTracks(_9v);
if (!_9w.hasSel) {
var _9x = bsPlanCommun(_9v);
if (!_9x.n && !_9x.laisses) return "ERR:no_gaps_all";
return "OK:(tout le montage)  |  " + _9x.n + " vide(s) sans image, " + (Math.round(_9x.s * 100) / 100) + "s a recuperer" + bsLaisses(_9x.laisses);
}
var _9y = [], _9z = 0;
var _a0 = bsGapPlans(_9w, bsCarteSons(_9v));
for (var _a1 = 0; _a1 < _a0.length; _a1++) {
var _a2 = _a0[_a1].p;
if (_a2.gaps > 0) {
_9z += _a2.gaps;
_9y.push(_a0[_a1].label + " : " + _a2.gaps + " vide(s), " + (Math.round(_a2.recovered * 100) / 100) + "s a recuperer");
}
}
if (_9z === 0) return "ERR:no_gaps";
return "OK:(pistes selectionnees)  |  " + _9y.join("  |  ");
} catch (_a3) {
return "ERR:" + _a3.toString();
}
}
function bsCloseGaps() {
try {
var _a4 = app.project.activeSequence;
if (!_a4) return "ERR:no_sequence";
var _a5 = bsGapTargetTracks(_a4), _a6 = bsPhoto(_a4);
if (!_a5.hasSel) {
var _a7 = bsPlanCommun(_a4), _a8, _a9, _aa, _ab;
if (!_a7.n) return _a7.laisses ? "ERR:gaps_blocked" : "ERR:no_gaps_all";
for (_a8 = 0; _a8 < _a7.P.length; _a8++) for (_a9 = 0; _a9 < _a7.P[_a8].length; _a9++) {
_aa = _a7.P[_a8][_a9]; _ab = _a7.recul(_aa.ref);
if (_ab && Math.abs(_aa.item.start.seconds - _aa.d) < _a7.im / 2) _aa.item.move(-_ab);
}
bsGardeRetour(_a4, _a6);
return "OK:" + _a7.n + " vide(s) ferme(s) sur tout le montage, " + (Math.round(_a7.s * 100) / 100) + "s recuperes" + bsLaisses(_a7.laisses);
}
var _ac = 0, _ad = 0, _ae = 0;
var _af = bsCarteSons(_a4), _ag = bsGapPlans(_a5, _af), _ah = Number(_a4.timebase) / 254016000000, _ai, _aj, _ak, _al = [], _am = [];
for (_ai = 0; _ai < _ag.length; _ai++) if (_ag[_ai].label.charAt(0) === "V") _am = _am.concat(_ag[_ai].p.plan);
for (_ai = 0; _ai < _a4.videoTracks.numTracks; _ai++) for (_aj = 0; _aj < _a4.videoTracks[_ai].clips.numItems; _aj++) {
var _an = _a4.videoTracks[_ai].clips[_aj]; if (!rtEstRed(_an)) continue;
var _ao = _an.start.seconds, _a9 = _an.end.seconds, _ap = null, _aq = null;
for (_ak = 0; _ak < _am.length; _ak++) {
if (_am[_ak].d >= _ao - _ah / 2 && _am[_ak].d < Math.min(_a9, _ao + 12.5 * _ah) && (!_ap || _am[_ak].d < _ap.d)) _ap = _am[_ak];
if (_am[_ak].d <= _ao && _am[_ak].f > _ao) _aq = _am[_ak];
}
_ap = _ap || _aq; if (_ap) _al.push({ item: _an, y: _ao, shift: _ap.shift });
}
_al.sort(function (_b2, _b3) { return _b2.y - _b3.y; });
for (_ai = 0; _ai < _ag.length; _ai++) if (_ag[_ai].label.charAt(0) === "V") for (_aj = 0; _aj < _ag[_ai].p.plan.length; _aj++) _ag[_ai].p.plan[_aj].sons = bsLies(_ag[_ai].p.plan[_aj].item, _af);
var _ar = {}, _as = false, _at, _au, _av, _aw, _ax, _ay; for (_ai = 0; _ai < _ag.length; _ai++) if (_ag[_ai].p.gaps) for (_aj = 0; _aj < _ag[_ai].p.plan.length; _aj++) { _av = _ag[_ai].p.plan[_aj]; for (_ak = 0; _av.sons && _ak < _av.sons.length; _ak++) if (Math.abs(_av.sons[_ak].start.seconds - _av.d) < _ah / 2 && _ar[_av.sons[_ak].nodeId] === undefined) _ar[_av.sons[_ak].nodeId] = _av.shift; _ar[_av.item.nodeId] = _av.shift; }
for (_ai = 0; _ai < _al.length; _ai++) _ar[_al[_ai].item.nodeId] = _al[_ai].shift;
for (_ak = 0; _ak < 2; _ak++) { _at = _ak ? _a4.audioTracks : _a4.videoTracks; for (_ai = 0; _ai < _at.numTracks && !_as; _ai++) { _au = []; for (_aj = 0; _aj < _at[_ai].clips.numItems; _aj++) { _av = _at[_ai].clips[_aj]; _au.push({ d: _av.start.seconds, f: _av.end.seconds, s: _ar[_av.nodeId] || 0 }); } _au.sort(function (_b4, _b5) { return _b4.d - _b5.d; }); for (_aj = 0; _aj < _au.length && !_as; _aj++) if (_au[_aj].s) for (_aw = 0; _aw < _au.length; _aw++) { if (_aw === _aj || _au[_aw].s === _au[_aj].s) continue; _ax = _au[_aj].d + _au[_aj].s; _ay = _au[_aj].f + _au[_aj].s; if (_ax < _au[_aw].f + _au[_aw].s - _ah / 2 && _au[_aw].d + _au[_aw].s < _ay - _ah / 2) { _as = true; break; } } } }
if (_as) return "ERR:gaps_blocked";
for (_ai = 0; _ai < _ag.length; _ai++) {
var _az = _ag[_ai].p;
if (_az.gaps === 0) continue;
for (_aj = 0; _aj < _az.plan.length; _aj++) {
var _b0 = _az.plan[_aj], _b1 = _b0.sons || [];
_b0.item.move(_b0.shift);
for (_ak = 0; _ak < _b1.length; _ak++) if (Math.abs(_b1[_ak].start.seconds - _b0.d) < _ah / 2) _b1[_ak].move(_b0.shift);
}
_ac += _az.gaps;
_ad += _az.recovered;
_ae++;
}
for (_ai = 0; _ai < _al.length; _ai++) _al[_ai].item.move(_al[_ai].shift);
if (_ac === 0) return "ERR:no_gaps";
bsGardeRetour(_a4, _a6);
return "OK:" + _ac + " vide(s) ferme(s) sur " + _ae + " piste(s), " + (Math.round(_ad * 100) / 100) + "s recuperes";
} catch (_b6) {
return "ERR:" + _b6.toString();
}
}
var BS_DIR = (function () {
try { return File($.fileName).parent.fsName; } catch (_b7) { return ""; }
})();
function bsTrouveCadences() {
var _b8 = [];
if (BS_DIR) _b8.push(BS_DIR + "/cadences.txt");
try {
_b8.push(Folder.userData.fsName + "/Adobe/CEP/extensions/ClaudePanel/cadences.txt");
} catch (_bb) {}
_b8.push("F:/CLAUDE/PREMIERE/ClaudePanel/cadences.txt");
for (var _b9 = 0; _b9 < _b8.length; _b9++) {
var _ba = new File(_b8[_b9]);
if (_ba.exists) return { file: _ba, tries: _b8.join(" | ") };
}
return { file: null, tries: _b8.join(" | ") };
}
function bsLisCadences() {
var _bc = bsTrouveCadences();
if (!_bc.file) return { table: null, n: 0, err: "ERR:no_cadences_file:" + _bc.tries };
_bc.file.encoding = "UTF-8";
_bc.file.open("r");
var _bd = _bc.file.read();
_bc.file.close();
var _be = {}, _bf = 0, _bg = _bd.split(/[\r\n]+/);
for (var _bh = 0; _bh < _bg.length; _bh++) {
var _bi = _bg[_bh];
if (!_bi || _bi.charAt(0) === "#") continue;
var _bj = _bi.lastIndexOf("=");
if (_bj < 1) continue;
_be[_bi.substring(0, _bj).toUpperCase()] = _bi.substring(_bj + 1);
_bf++;
}
if (_bf === 0) return { table: null, n: 0, err: "ERR:cadences_vide" };
return { table: _be, n: _bf, err: null };
}
function bsCadencesDiag() {
try {
var _bk = bsTrouveCadences();
if (!_bk.file) return "OK:INTROUVABLE. Cherche dans : " + _bk.tries;
var _bl = bsLisCadences();
return "OK:Trouve -> " + _bk.file.fsName + " (" + _bl.n + " rushs)";
} catch (_bm) {
return "ERR:" + _bm.toString();
}
}
function bsListeMedias() {
try {
var _bn = app.project.activeSequence;
if (!_bn) return "ERR:no_sequence";
var _bo = {}, _bp = [];
for (var _bq = 0; _bq < _bn.videoTracks.numTracks; _bq++) {
var _br = _bn.videoTracks[_bq];
for (var _bs = 0; _bs < _br.clips.numItems; _bs++) {
var _bt = "";
try { var _bu = _br.clips[_bs].projectItem; if (_bu) _bt = String(_bu.getMediaPath()); } catch (_bv) {}
if (_bt && !_bo[_bt]) { _bo[_bt] = true; _bp.push(_bt); }
}
}
return "OK:" + _bp.join("\n");
} catch (_bw) {
return "ERR:" + _bw.toString();
}
}
function bsColorByCadence(_bx, _by) {
try {
var _bz = bsLisCadences();
if (_bz.err) return _bz.err;
var _c0 = _bz.table;
var _c1 = parseInt(_bx, 10), _c2 = parseInt(_by, 10);
if (isNaN(_c1) || isNaN(_c2)) return "ERR:bad_color";
var _c3 = 2;
if (typeof ProjectItemType !== "undefined" && ProjectItemType.BIN !== undefined) {
_c3 = ProjectItemType.BIN;
}
var _c4 = 0, _c5 = 0, _c6 = 0, _c7 = 0;
function _c8(_ca) {
if (!_ca) return "";
var _cb = String(_ca).replace(/\\/g, "/");
_cb = _cb.substring(_cb.lastIndexOf("/") + 1);
var _cc = _cb.lastIndexOf(".");
if (_cc > 0) _cb = _cb.substring(0, _cc);
return _cb.toUpperCase();
}
function _c9(_cd) {
var _ce = _cd.children;
for (var _cf = 0; _cf < _ce.numItems; _cf++) {
var _cg = _ce[_cf];
if (_cg.type === _c3) { _c9(_cg); continue; }
var _ch = _c0[_c8(_cg.name)];
if (_ch === undefined) {
try { _ch = _c0[_c8(_cg.getMediaPath())]; } catch (_ci) {}
}
if (_ch === undefined) { _c6++; continue; }
if (typeof _cg.setColorLabel !== "function") { _c7++; continue; }
if (_ch === "50")      { _cg.setColorLabel(_c1); _c4++; }
else if (_ch === "25") { _cg.setColorLabel(_c2); _c5++; }
else                   { _c6++; }
}
}
_c9(app.project.rootItem);
if (_c7 > 0 && _c4 + _c5 === 0) return "ERR:no_setcolorlabel";
return "OK:" + _c4 + "/" + _c5 + "/" + _c6;
} catch (_cj) {
return "ERR:" + _cj.toString();
}
}
function bsMembres(_ck, _cl) {
var _cm = [];
try {
var _cn = _ck.reflect;
var _co = [_cn.properties, _cn.methods];
for (var _cp = 0; _cp < _co.length; _cp++) {
var _cq = _co[_cp];
if (!_cq) continue;
for (var _cr = 0; _cr < _cq.length; _cr++) {
var _cs = String(_cq[_cr].name);
if (!_cl || _cl.test(_cs)) _cm.push(_cs);
}
}
} catch (_ct) {}
return _cm;
}
function bsDiagLabelApi() {
try {
var _cu = app.project.activeSequence;
if (!_cu) return "ERR:no_sequence";
var _cv = null;
for (var _cw = 0; _cw < _cu.videoTracks.numTracks && !_cv; _cw++) {
var _cx = _cu.videoTracks[_cw];
if (_cx.clips.numItems > 0) _cv = _cx.clips[0];
}
if (!_cv) return "ERR:no_clip";
var _cy = [];
_cy.push("TrackItem « " + _cv.name + " » :");
_cy.push("  setColorLabel = " + (typeof _cv.setColorLabel)
+ " | getColorLabel = " + (typeof _cv.getColorLabel)
+ " | setSelected = " + (typeof _cv.setSelected));
var _cz = bsMembres(_cv, /color|label|etiquette/i);
_cy.push("  membres couleur/label : " + (_cz.length ? _cz.join(", ") : "aucun"));
var _d0 = bsMembres(_cv, null);
_cy.push("  TOUS les membres (" + _d0.length + ") : " + (_d0.length ? _d0.join(", ") : "reflexion indisponible"));
try {
app.enableQE();
var _d1 = qe.project.getActiveSequence();
if (_d1) {
var _d2 = null;
for (var _d3 = 0; _d3 < _d1.numVideoTracks && !_d2; _d3++) {
var _d4 = _d1.getVideoTrackAt(_d3);
if (_d4 && _d4.numItems > 0) {
for (var _d5 = 0; _d5 < _d4.numItems && !_d2; _d5++) {
var _d6 = _d4.getItemAt(_d5);
if (_d6 && String(_d6.type) !== "Empty") _d2 = _d6;
}
}
}
if (_d2) {
_cy.push("QE item « " + _d2.name + " » (type " + _d2.type + ") :");
_cy.push("  setColorLabel = " + (typeof _d2.setColorLabel));
var _d7 = bsMembres(_d2, /color|label|etiquette/i);
_cy.push("  membres couleur/label : " + (_d7.length ? _d7.join(", ") : "aucun"));
var _d8 = bsMembres(_d2, null);
_cy.push("  TOUS les membres QE (" + _d8.length + ") : " + (_d8.length ? _d8.join(", ") : "reflexion indisponible"));
} else {
_cy.push("QE : aucun item trouve.");
}
} else {
_cy.push("QE : sequence inaccessible.");
}
} catch (_d9) {
_cy.push("QE : indisponible (" + _d9.toString() + ")");
}
return "OK:" + _cy.join("\n");
} catch (_da) {
return "ERR:" + _da.toString();
}
}
function bsColorTimeline(_db, _dc) {
try {
var _dd = app.project.activeSequence;
if (!_dd) return "ERR:no_sequence";
var _de = bsLisCadences();
if (_de.err) return _de.err;
var _df = _de.table;
var _dg = parseInt(_db, 10), _dh = parseInt(_dc, 10);
if (isNaN(_dg) || isNaN(_dh)) return "ERR:bad_color";
function _di(_e7) {
if (!_e7) return "";
var _e8 = String(_e7).replace(/\\/g, "/");
_e8 = _e8.substring(_e8.lastIndexOf("/") + 1);
var _e9 = _e8.lastIndexOf(".");
if (_e9 > 0) _e8 = _e8.substring(0, _e9);
return _e8.toUpperCase();
}
function _dj(_ea) {
var _eb;
try {
var _ec = _ea.projectItem;
if (_ec) {
_eb = _df[_di(_ec.name)];
if (_eb === undefined) {
try { _eb = _df[_di(_ec.getMediaPath())]; } catch (_ed) {}
}
}
} catch (_ee) {}
if (_eb === undefined) _eb = _df[_di(_ea.name)];
return _eb;
}
var _dk = 0, _dl = 0, _dm = 0, _dn = "aucune";
var _do = false;
for (var _dp = 0; _dp < _dd.videoTracks.numTracks && !_do; _dp++) {
var _dq = _dd.videoTracks[_dp];
if (_dq.clips.numItems > 0 && typeof _dq.clips[0].setColorLabel === "function") _do = true;
}
if (_do) {
_dn = "TrackItem";
for (var _dr = 0; _dr < _dd.videoTracks.numTracks; _dr++) {
var _ds = _dd.videoTracks[_dr];
for (var _dt = 0; _dt < _ds.clips.numItems; _dt++) {
var _du = _ds.clips[_dt];
var _dv = _dj(_du);
if (_dv === "50")      { _du.setColorLabel(_dg); _dk++; }
else if (_dv === "25") { _du.setColorLabel(_dh); _dl++; }
else                   { _dm++; }
}
}
return "OK:" + _dk + "/" + _dl + "/" + _dm + "/" + _dn;
}
app.enableQE();
var _dw = qe.project.getActiveSequence();
if (!_dw) return "ERR:qe_no_sequence";
var _dx = false;
for (var _dy = 0; _dy < _dw.numVideoTracks && !_dx; _dy++) {
var _dz = _dw.getVideoTrackAt(_dy);
if (!_dz) continue;
for (var _e0 = 0; _e0 < _dz.numItems && !_dx; _e0++) {
var _e1 = _dz.getItemAt(_e0);
if (_e1 && typeof _e1.setColorLabel === "function") _dx = true;
}
}
if (!_dx) return "ERR:no_timeline_label_api";
_dn = "QE";
for (var _e2 = 0; _e2 < _dw.numVideoTracks; _e2++) {
var _e3 = _dw.getVideoTrackAt(_e2);
if (!_e3) continue;
for (var _e4 = 0; _e4 < _e3.numItems; _e4++) {
var _e5 = _e3.getItemAt(_e4);
if (!_e5 || String(_e5.type) === "Empty") continue;
var _e6 = _df[_di(_e5.name)];
if (_e6 === "50")      { _e5.setColorLabel(_dg); _dk++; }
else if (_e6 === "25") { _e5.setColorLabel(_dh); _dl++; }
else                    { _dm++; }
}
}
return "OK:" + _dk + "/" + _dl + "/" + _dm + "/" + _dn;
} catch (_ef) {
return "ERR:" + _ef.toString();
}
}
function bsSelectByCadence(_eg) {
try {
var _eh = app.project.activeSequence, _ei = String(_eg) === "120", _ej = 0, _ek = 0, _el = 0, _em, _en, _eo, _ep, _eq = [];
if (!_eh) return "ERR:no_sequence";
for (_em = 0; _em < _eh.videoTracks.numTracks; _em++) for (_en = 0; _en < _eh.videoTracks[_em].clips.numItems; _en++) _eq.push(_eh.videoTracks[_em].clips[_en]);
if (!_eq.length) return "ERR:no_clip";
if (typeof _eq[0].setSelected !== "function") return "ERR:no_setselected";
for (_en = 0; _en < _eq.length; _en++) _eq[_en].setSelected(false, false);
for (_en = 0; _en < _eq.length; _en++) {
_eo = _eq[_en]; _ep = bsCadence(_eo); if (!_ep) continue;
if (!_ep.ips && !_ep.ralenti) { _el++; continue; }
if (_ei ? _ep.ralenti : (!_ep.ralenti && Math.abs(_ep.ips - _eg) < 0.02)) { _eo.setSelected(true, true); _ej++; }
else if (!_ei && _ep.ralenti && Math.abs(_ep.ips - _eg) < 0.02) _ek++;
}
if (_ej === 0 && !_ek) return _ei ? "ERR:aucun_ralenti" : "ERR:aucun_clip_cadence";
return "OK:" + _ej + "/" + _ek + "/" + _el;
} catch (_er) {
return "ERR:" + _er.toString();
}
}
var BS_ENTETES = {};
function bsEntete(_es) {
if (BS_ENTETES[_es] !== undefined) return BS_ENTETES[_es];
var _et = new File(_es), _eu = null, _ev = null;
if (!/\.(mp4|mov|m4v)$/i.test(_es) || !_et.exists) return null;
function _ew(_ey, _ez) { return _ey.charCodeAt(_ez) * 16777216 + _ey.charCodeAt(_ez + 1) * 65536 + _ey.charCodeAt(_ez + 2) * 256 + _ey.charCodeAt(_ez + 3); }
function _ex(_f0, _f1, _f2) {
var _f3 = _f0, _f4 = 0, _f5, _f6, _f7, _f8, _f9, _fa, _fb, _fc, _fd;
while (_f3 + 8 <= _f1 && _f4++ < 400 && !_eu) {
_et.seek(_f3, 0); _f5 = _et.read(16); if (_f5.length < 8) return;
_f6 = _ew(_f5, 0); _f7 = _f5.substr(4, 4); _f8 = 8;
if (_f6 === 1) { _f6 = _ew(_f5, 8) * 4294967296 + _ew(_f5, 12); _f8 = 16; }
if (_f6 === 0) _f6 = _f1 - _f3;
if (_f6 < _f8) return;
if (_f7 === "trak") _ev = {};
if (_f7 === "moov" || _f7 === "trak" || _f7 === "mdia" || _f7 === "minf" || _f7 === "stbl") {
_ex(_f3 + _f8, _f3 + _f6, _f2 + 1);
if (_f7 === "trak" && _ev.video && _ev.ips) { _eu = { ips: _ev.ips, l: _ev.l, h: _ev.h }; return; }
if (_f7 === "moov") return;
} else if (_ev && (_f7 === "tkhd" || _f7 === "mdhd" || _f7 === "hdlr" || _f7 === "stts")) {
_et.seek(_f3 + _f8, 0); _f9 = _et.read(Math.min(_f6 - _f8, _f7 === "stts" ? 80008 : 120));
if (_f7 === "tkhd") { _fa = _f9.charCodeAt(0) === 1 ? 88 : 76; _ev.l = _ew(_f9, _fa) / 65536; _ev.h = _ew(_f9, _fa + 4) / 65536; }
if (_f7 === "mdhd") _ev.base = _ew(_f9, _f9.charCodeAt(0) === 1 ? 20 : 12);
if (_f7 === "hdlr" && _f9.substr(8, 4) === "vide") _ev.video = true;
if (_f7 === "stts") { _fc = 0; _fd = 0; _fb = Math.min(_ew(_f9, 4), 10000); for (_fa = 0; _fa < _fb && 16 + _fa * 8 <= _f9.length; _fa++) { _fc += _ew(_f9, 8 + _fa * 8); _fd += _ew(_f9, 8 + _fa * 8) * _ew(_f9, 12 + _fa * 8); } if (_fd) _ev.ips = Math.round(_fc * _ev.base / _fd * 100) / 100; }
}
_f3 += _f6;
}
}
try { _et.encoding = "BINARY"; if (_et.open("r")) { _ex(0, 1e15, 0); _et.close(); } } catch (_fe) { try { _et.close(); } catch (_ff) {} }
if (_eu) BS_ENTETES[_es] = _eu;
return _eu;
}
function bsCadence(_fg) {
var _fh = null, _fi = "", _fj = null, _fk = 0, _fl, _fm, _fn;
try { _fh = _fg.projectItem; _fi = String(_fh.getMediaPath()); } catch (_fo) {}
if (!_fh || !_fi || !/\.(mp4|mov|m4v|mxf|avi|mts|m2ts)$/i.test(_fi) || /^(RED |3D \u00b7)/.test(_fg.name) || /[\\\/](RED (3D|Lumieres|PARTICULES)|OBJETS 3D RED|OVERLAYS RED|PACK OVERLAY[^\\\/]*)[\\\/]/i.test(_fi)) return null;
_fj = bsEntete(_fi);
if (_fj) return { ips: _fj.ips, ralenti: /\.mp4$/i.test(_fi) && Math.min(_fj.l, _fj.h) === 1080 };
_fm = _fi.replace(/\\/g, "/"); _fm = _fm.substring(_fm.lastIndexOf("/") + 1).replace(/\.[^.]*$/, "").toUpperCase();
try { _fn = bsLisCadences(); if (_fn.table && _fn.table[_fm]) _fk = parseFloat(_fn.table[_fm]); } catch (_fp) {}
if (!_fk) try { _fl = _fh.getFootageInterpretation(); _fk = Math.round(_fl.frameRate * 100) / 100; } catch (_fq) {}
return { ips: _fk, ralenti: false };
}
function bsCompteCadences() {
try {
var _fr = app.project.activeSequence, _fs = {}, _ft = [], _fu, _fv, _fw, _fx; if (!_fr) return "ERR:no_sequence";
for (_fu = 0; _fu < _fr.videoTracks.numTracks; _fu++) for (_fv = 0; _fv < _fr.videoTracks[_fu].clips.numItems; _fv++) { _fw = bsCadence(_fr.videoTracks[_fu].clips[_fv]); if (!_fw) continue; _fx = _fw.ralenti ? "R" : String(_fw.ips); _fs[_fx] = (_fs[_fx] || 0) + 1; }
for (_fx in _fs) if (_fs.hasOwnProperty(_fx)) _ft.push(_fx + "=" + _fs[_fx]);
return _ft.length ? "OK:" + _ft.join("|") : "ERR:no_clip";
} catch (_fy) { return "ERR:" + _fy.toString(); }
}
function bsColorPreview() {
try {
var _fz = bsLisCadences();
if (_fz.err) return _fz.err;
var _g0 = _fz.table, _g1 = _fz.n;
var _g2 = 2;
if (typeof ProjectItemType !== "undefined" && ProjectItemType.BIN !== undefined) {
_g2 = ProjectItemType.BIN;
}
var _g3 = 0, _g4 = 0, _g5 = 0;
function _g6(_g8) {
if (!_g8) return "";
var _g9 = String(_g8).replace(/\\/g, "/");
_g9 = _g9.substring(_g9.lastIndexOf("/") + 1);
var _ga = _g9.lastIndexOf(".");
if (_ga > 0) _g9 = _g9.substring(0, _ga);
return _g9.toUpperCase();
}
function _g7(_gb) {
var _gc = _gb.children;
for (var _gd = 0; _gd < _gc.numItems; _gd++) {
var _ge = _gc[_gd];
if (_ge.type === _g2) { _g7(_ge); continue; }
var _gf = _g0[_g6(_ge.name)];
if (_gf === undefined) {
try { _gf = _g0[_g6(_ge.getMediaPath())]; } catch (_gg) {}
}
if (_gf === "50")      _g3++;
else if (_gf === "25") _g4++;
else                   _g5++;
}
}
_g7(app.project.rootItem);
return "OK:" + _g3 + "/" + _g4 + "/" + _g5 + "/" + _g1;
} catch (_gh) {
return "ERR:" + _gh.toString();
}
}
var RT_FX = {
extension: ["AE.Impact_Grow_FX", ["Extension", "Grow"]], onde: ["AE.ADBE Wave Warp", ["Onde progressive", "Wave Warp"]],
sphere: ["AE.ADBE Spherize", ["Sphérisation", "Spherize"]], transfo: ["AE.ADBE Geometry", ["Transformation", "Transform"]],
dir: ["AE.ADBE Motion Blur", ["Flou directionnel (hérité)", "Directional Blur (Legacy)"]], flou: ["AE.ADBE Fast Blur", ["Flou accéléré", "Fast Blur"]],
niveaux: ["PR.ADBE Levels", ["Niveaux", "Levels"]], teinte: ["AE.ADBE Tint", ["Teinte", "Tint"]], inversion: ["AE.ADBE Invert", ["Inversion", "Invert"]],
ombre: ["AE.ADBE Drop Shadow", ["Ombre portée", "Drop Shadow"]],
tourbillon: ["AE.ADBE Twirl", ["Tourbillon (hérité)", "Twirl (Legacy)", "Tourbillon", "Twirl"]], rvb: ["AE.Impact_RGB_Split_FX", ["Fractionnement\u00a0RVB", "Fractionnement RVB", "RGB Split"]]
};
var RT_TICKS = 254016000000, RT_DOSSIER = "RED Transitions";
function rtJson(_gi) {
if (_gi === null || _gi === undefined) return "null";
if (typeof _gi === "number") return isFinite(_gi) ? String(_gi) : "null";
if (typeof _gi === "boolean") return _gi ? "true" : "false";
if (_gi instanceof Array) { var _gj = []; for (var _gk = 0; _gk < _gi.length; _gk++) _gj.push(rtJson(_gi[_gk])); return "[" + _gj.join(",") + "]"; }
if (typeof _gi === "object") { var _gl = []; for (var _gm in _gi) if (_gi.hasOwnProperty(_gm)) _gl.push('"' + _gm + '":' + rtJson(_gi[_gm])); return "{" + _gl.join(",") + "}"; }
return '"' + String(_gi).replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/[\r\n]+/g, " ") + '"';
}
function rtEstRed(_gn) { return _gn.name.indexOf("RED ") === 0 && _gn.isAdjustmentLayer(); }
function rtFins() {
var _go = app.project.activeSequence, _gp = [], _gq, _gr, _gs, _gt; if (!_go) return rtJson({ err: "Ouvre une séquence d'abord." });
for (_gq = 0; _gq < _go.videoTracks.numTracks; _gq++) for (_gr = 0; _gr < _go.videoTracks[_gq].clips.numItems; _gr++) { _gs = _go.videoTracks[_gq].clips[_gr]; if (!rtEstRed(_gs)) continue; _gt = _gs.components[0].properties[0]; _gp.push({ p: _gq, s: String(_gs.start.ticks), nom: _gs.name, deja: _gt.isTimeVarying() ? 1 : 0, v: _go.videoTracks[_gq].isLocked() ? 1 : 0 }); }
return rtJson({ id: _go.sequenceID, fps: RT_TICKS / Number(_go.timebase), L: _gp });
}
function rtAdoucit(_gu, _gv, _gw) {
var _gx = app.project.activeSequence, _gy = 0, _gz, _h0, _h1, _h2, _h3, _h4, _h5, _h6, _h7, _h8; if (!_gx || _gx.sequenceID !== _gu) return "ERR:La séquence a changé, recommence."; _h4 = Number(_gx.timebase);
for (_gz = 0; _gz < _gv.length; _gz++) try {
_h2 = null; for (_h0 = 0; _h0 < _gx.videoTracks[_gv[_gz].p].clips.numItems; _h0++) if (String(_gx.videoTracks[_gv[_gz].p].clips[_h0].start.ticks) === _gv[_gz].s) _h2 = _gx.videoTracks[_gv[_gz].p].clips[_h0];
if (!_h2 || !rtEstRed(_h2)) continue; _h3 = _h2.components[0].properties[0];
if (_gw) { _h3.setTimeVarying(false); _h3.setValue(100, true); _gy++; continue; }
if (_h3.isTimeVarying() || Number(_h3.getValue()) < 99.9) continue; _h5 = Math.round((Number(_h2.end.ticks) - Number(_h2.start.ticks)) / _h4); _h6 = Math.min(_gv[_gz].n, _h5 - 2); if (_h6 < 2) continue;
_h3.setTimeVarying(true);
for (_h1 = 0; _h1 <= _h6; _h1++) { _h7 = new Time(); _h7.seconds = _h2.inPoint.seconds + (_h5 - _h6 + _h1) * _h4 / RT_TICKS; _h8 = 1 - _h1 / _h6; _h3.addKey(_h7); _h3.setValueAtKey(_h7, 100 * _h8 * _h8 * (3 - 2 * _h8), _h1 === _h6); }
_gy++;
} catch (_h9) { return "ERR:" + _h9.toString() + " (" + _gy + " corrigées)"; }
return "OK:" + _gy;
}
function rtT(_ha) { var _hb = new Time(); _hb.ticks = String(Math.round(_ha)); return _hb; }
function rtDossier(_hc) {
var _hd = app.project.rootItem;
for (var _he = 0; _he < _hd.children.numItems; _he++) if (_hd.children[_he].name === RT_DOSSIER && _hd.children[_he].type === 2) return _hd.children[_he];
return _hc ? _hd.createBin(RT_DOSSIER) : null;
}
function rtNomModele(_hf) { return "RED calque " + _hf.frameSizeHorizontal + "x" + _hf.frameSizeVertical; }
function rtModele(_hg) {
var _hh = rtDossier(false); if (!_hh) return null;
for (var _hi = 0; _hi < _hh.children.numItems; _hi++) if (_hh.children[_hi].name === rtNomModele(_hg) && _hh.children[_hi].isAdjustmentLayer()) return _hh.children[_hi];
return null;
}
function rtEtat() {
try {
var _hj = app.project.activeSequence;
return rtJson({ projet: app.project.name, seq: _hj ? _hj.name : null, w: _hj ? Number(_hj.frameSizeHorizontal) : 0, h: _hj ? Number(_hj.frameSizeVertical) : 0, fps: _hj ? RT_TICKS / Number(_hj.timebase) : 0 });
} catch (_hk) { return rtJson({ err: _hk.toString() }); }
}
function rtAdj(_hl) { try { return _hl.isAdjustmentLayer(); } catch (_hm) { return false; } }
function rtOff(_hn) { try { return _hn.disabled === true; } catch (_ho) { return false; } }
function rtInfo(_hp, _hq) {
try {
var _hr = app.project.activeSequence;
if (!_hr) return rtJson({ err: "Ouvre une séquence d'abord." });
var _hs = Number(_hr.timebase), _ht = RT_TICKS / _hs, _hu = _hp ? Number(_hp) : Number(_hr.getPlayerPosition().ticks), _hv = _hs * Math.round(_ht * (_hq ? 0.5 : 0.12));
var _hw = null, _hx = [], _hy = -1, _hz = 0, _i0 = 0, _i1, _i2, _i3, _i4, _i5, _i6;
for (_i1 = _hr.videoTracks.numTracks - 1; _i1 >= 0; _i1--) {
var _i7 = _hr.videoTracks[_i1]; if (_i7.isMuted()) continue;
for (_i2 = 0; _i2 < _i7.clips.numItems; _i2++) {
_i3 = _i7.clips[_i2]; _i4 = Number(_i3.start.ticks); _i5 = Number(_i3.end.ticks); _i6 = Math.abs(_i4 - _hu);
var _i8 = _hu >= _i4 && _hu < _i5, _i9 = Math.abs(_i5 - _hu) <= _hv;
if (_i5 > _i0 && !rtEstRed(_i3)) _i0 = _i5;
if (!_i8 && !_i9 && _i6 > _hv) continue;
if (rtEstRed(_i3) || rtOff(_i3)) continue;
var _ia = rtAdj(_i3);
if (_i8) { if (_hy < 0) _hy = _i1; if (!_ia && !_hz) _hz = _i5; }
if (_ia) continue;
if (_i6 <= _hv && (!_hw || _i6 < _hw.e - _hs / 2)) _hw = { e: _i6, piste: _i1, d: _i4, f: _i5 };
if (_i9) _hx.push({ e: Math.abs(_i5 - _hu), piste: _i1, f: _i5 });
}
}
if (!_hz) _hy = -1;
_hx.sort(function (_ik, _il) { return _ik.e - _il.e; });
for (var _ib = 0; _ib < _hx.length; _ib++) {
var _ic = _hx[_ib]; if (_hw && !(_ic.e < _hs * 1.01 && _hw.e > _hs * 1.01)) break;
var _id = null;
for (_i1 = _ic.piste - 1; _i1 >= 0 && !_id; _i1--) {
if (_hr.videoTracks[_i1].isMuted()) continue;
for (_i2 = 0; _i2 < _hr.videoTracks[_i1].clips.numItems; _i2++) {
_i3 = _hr.videoTracks[_i1].clips[_i2]; _i4 = Number(_i3.start.ticks); _i5 = Number(_i3.end.ticks);
if (_i4 < _ic.f - _hs / 2 && _i5 > _ic.f + _hs / 2 && !rtOff(_i3) && !rtAdj(_i3)) { _id = { e: _ic.e, piste: _ic.piste, d: _ic.f, f: _i5 }; break; }
}
}
if (_id) { _hw = _id; break; }
}
var _ie = { fps: _ht, im: _hs, w: Number(_hr.frameSizeHorizontal), h: Number(_hr.frameSizeVertical), pos: String(_hu), sousPiste: _hy, apresIci: Math.round((_hz - _hu) / _hs), avant: 0, apres: 0, fin: String(_i0), modele: rtModele(_hr) ? true : false, sequence: _hr.name, id: _hr.sequenceID };
if (_hw) {
_ie.coupe = String(_hw.d); _ie.piste = _hw.piste; _ie.apres = Math.round((_hw.f - _hw.d) / _hs);
for (var _if = _hr.videoTracks.numTracks - 1; _if >= 0; _if--) {
if (_hr.videoTracks[_if].isMuted()) continue;
for (var _ig = 0; _ig < _hr.videoTracks[_if].clips.numItems; _ig++) {
var _ih = _hr.videoTracks[_if].clips[_ig], _ii = Number(_ih.start.ticks), _ij = Number(_ih.end.ticks);
if (_ii < _hw.d - _hs / 2 && _ij >= _hw.d - _hs / 2 && !rtEstRed(_ih) && !rtOff(_ih) && !rtAdj(_ih)) _ie.avant = Math.max(_ie.avant, Math.round((_hw.d - _ii) / _hs));
}
}
}
return rtJson(_ie);
} catch (_im) { return rtJson({ err: _im.toString() + " (ligne " + _im.line + ")" }); }
}
function rtModeleExport(_in) {
var _io = app.project.activeSequence, _ip = _io.sequenceID;
try {
app.enableQE();
var _iq = app.project.rootItem, _ir = {}, _is;
for (_is = 0; _is < _iq.children.numItems; _is++) _ir[_iq.children[_is].nodeId] = 1;
qe.project.newTransparentVideo(Number(_io.frameSizeHorizontal), Number(_io.frameSizeVertical), Number(_io.timebase), 1, 1);
var _it = null; for (_is = 0; _is < _iq.children.numItems; _is++) if (!_ir[_iq.children[_is].nodeId]) _it = _iq.children[_is];
if (!_it) return "ERR:Vidéo transparente non créée.";
_it.name = rtNomModele(_io);
app.project.createNewSequenceFromClips("RED_TMP", [_it], app.project.rootItem);
var _iu = app.project.activeSequence; if (_iu.name !== "RED_TMP") return "ERR:Séquence temporaire non créée.";
_iu.exportAsProject(_in);
app.project.deleteSequence(_iu);
var _iv = _iq.createBin("RED_TMP_BIN"); _it.moveBin(_iv); _iv.deleteBin();
rtRetour(_ip);
return "OK:" + rtNomModele(app.project.activeSequence);
} catch (_iw) { rtRetour(_ip); return "ERR:" + _iw.toString() + " (ligne " + _iw.line + ")"; }
}
function rtRetour(_ix) { for (var _iy = 0; _iy < app.project.sequences.numSequences; _iy++) if (app.project.sequences[_iy].sequenceID === _ix) { app.project.activeSequence = app.project.sequences[_iy]; return; } }
function rtModeleImport(_iz) {
var _j0 = app.project.activeSequence, _j1 = _j0.sequenceID, _j2 = rtNomModele(_j0);
try {
var _j3 = rtDossier(true);
app.project.importFiles([_iz], true, _j3, false);
function _j4(_j7) { for (var _j8 = _j7.children.numItems - 1; _j8 >= 0; _j8--) { var _j9 = _j7.children[_j8]; if (_j9.type === 2) _j4(_j9); else if (_j9.isSequence() && _j9.name === "RED_TMP") { for (var _ja = app.project.sequences.numSequences - 1; _ja >= 0; _ja--) if (app.project.sequences[_ja].projectItem.nodeId === _j9.nodeId) { app.project.deleteSequence(app.project.sequences[_ja]); break; } } else if (_j9.name === _j2 && _j7 !== _j3) _j9.moveBin(_j3); } }
_j4(_j3);
var _j5 = app.project.rootItem; for (var _j6 = _j5.children.numItems - 1; _j6 >= 0; _j6--) if (_j5.children[_j6].name === _j2) _j5.children[_j6].moveBin(_j3);
rtRetour(_j1);
return rtModele(app.project.activeSequence) ? "OK" : "ERR:Calque modèle introuvable après import.";
} catch (_jb) { rtRetour(_j1); return "ERR:" + _jb.toString() + " (ligne " + _jb.line + ")"; }
}
function rtAutreCoupe(_jc, _jd, _je, _jf) {
for (var _jg = 0; _jg < _jc.videoTracks.numTracks; _jg++) for (var _jh = 0; _jh < _jc.videoTracks[_jg].clips.numItems; _jh++) {
var _ji = _jc.videoTracks[_jg].clips[_jh], _jj = Number(_ji.start.ticks);
if (_jj >= _jd - _jf / 2 && _jj < _je - _jf / 2 && _ji.name.indexOf("RED ") !== 0 && !rtAdj(_ji)) return true;
}
return false;
}
function rtEnleve(_jk, _jl) {
try {
var _jm = app.project.activeSequence, _jn = Number(_jm.timebase), _jo = Number(_jk), _jp = 0, _jq = null;
for (var _jr = 0; _jr < _jm.videoTracks.numTracks; _jr++) for (var _js = _jm.videoTracks[_jr].clips.numItems - 1; _js >= 0; _js--) {
var _jt = _jm.videoTracks[_jr].clips[_js]; if (!rtEstRed(_jt)) continue;
if (Number(_jt.start.ticks) <= _jo + _jn / 2 && Number(_jt.end.ticks) > _jo + _jn / 2) { if (_jl) { if (_jo - Number(_jt.start.ticks) < RT_TICKS * 0.6 && !rtAutreCoupe(_jm, Number(_jt.start.ticks), _jo, _jn)) { _jt.remove(false, false); _jp++; } } else _jq = _jt; }
}
var _ju = null, _jv = 0, _jw = _jm.getSelection ? _jm.getSelection() : null; for (_js = 0; !_jl && _jw && _js < _jw.length; _js++) if (_jw[_js] && rtEstRed(_jw[_js])) { _ju = _jw[_js]; _jv++; } if (_jv === 1) _jq = _ju;
if (_jq) { _jq.remove(false, false); _jp = 1; }
return "OK:" + _jp;
} catch (_jx) { return "ERR:" + _jx.toString(); }
}
function rtSelection() {
try {
var _jy = app.project.activeSequence, _jz = _jy ? _jy.getSelection() : null, _k0 = null, _k1 = 0, _k2, _k3, _k4;
for (_k2 = 0; _jz && _k2 < _jz.length; _k2++) if (_jz[_k2] && rtEstRed(_jz[_k2])) { _k0 = _jz[_k2]; _k1++; }
if (_k1 !== 1) return rtJson({ n: _k1, tout: _jz ? _jz.length : 0 });
for (_k3 = 0; _k3 < _jy.videoTracks.numTracks; _k3++) for (_k4 = 0; _k4 < _jy.videoTracks[_k3].clips.numItems; _k4++) {
var _k5 = _jy.videoTracks[_k3].clips[_k4];
if (_k5.nodeId === _k0.nodeId) return rtJson({ n: 1, id: _jy.sequenceID, nom: _k5.name, start: String(_k5.start.ticks), piste: _k3, im: Number(_jy.timebase), ici: Number(_k5.start.ticks) <= Number(_jy.getPlayerPosition().ticks) && Number(_k5.end.ticks) >= Number(_jy.getPlayerPosition().ticks) });
}
return rtJson({ n: 0 });
} catch (_k6) { return rtJson({ n: 0, err: _k6.toString() }); }
}
var RT_REPERE = 4004;
function rtRepere(_k7) {
try {
var _k8 = _k7.getMarkers(), _k9 = _k8.getFirstMarker(); while (_k9) { if (Math.abs(_k9.start.seconds - RT_REPERE) < 0.001) return; _k9 = _k8.getNextMarker(_k9); }
_k9 = _k8.createMarker(RT_REPERE); _k9.name = "COUPE"; _k9.setColorByIndex(4);
} catch (_ka) {}
}
function rtDebuts() {
try {
var _kb = app.project.activeSequence, _kc = [], _kd = {}, _ke, _kf, _kg, _kh; if (!_kb) return rtJson({ err: "Ouvre une séquence d'abord." });
for (_ke = 0; _ke < _kb.videoTracks.numTracks; _ke++) { if (_kb.videoTracks[_ke].isMuted()) continue; for (_kf = 0; _kf < _kb.videoTracks[_ke].clips.numItems; _kf++) { _kg = _kb.videoTracks[_ke].clips[_kf]; if (!_kg.isSelected() || !coFilme(_kg)) continue; _kh = String(_kg.start.ticks); if (!_kd[_kh]) { _kd[_kh] = 1; _kc.push(_kh); } } }
_kc.sort(function (_ki, _kj) { return Number(_ki) - Number(_kj); });
return rtJson({ id: _kb.sequenceID, pos: String(_kb.getPlayerPosition().ticks), debuts: _kc });
} catch (_kk) { return rtJson({ err: _kk.toString() }); }
}
function rtEnleveSerie(_kl, _km) {
try {
var _kn = app.project.activeSequence, _ko = 0, _kp, _kq, _kr; if (!_kn || _kn.sequenceID !== _kl) return "ERR:Reviens sur la séquence de la série.";
for (_kp = 0; _kp < _km.length; _kp++) { if (_km[_kp][0] >= _kn.videoTracks.numTracks) continue; _kr = _kn.videoTracks[_km[_kp][0]].clips; for (_kq = _kr.numItems - 1; _kq >= 0; _kq--) if (rtEstRed(_kr[_kq]) && String(_kr[_kq].start.ticks) === String(_km[_kp][1])) { _kr[_kq].remove(false, false); _ko++; break; } }
return "OK:" + _ko;
} catch (_ks) { return "ERR:" + _ks.toString(); }
}
function rtPose(_kt) {
var _ku = null;
try {
var _kv = app.project.activeSequence, _kw = Number(_kv.timebase), _kx = Number(_kt.cible), _ky, _kz, _l0;
if (_kt.seq && _kt.seq !== _kv.sequenceID) return "ERR:La séquence a changé : double-clique sur la transition.";
var _l1 = rtModele(_kv); if (!_l1) return "ERR:Calque modèle absent.";
app.enableQE();
var _l2 = qe.project.getVideoEffectList(), _l3 = {}, _l4 = [];
for (_ky = 0; _ky < _l2.length; _ky++) _l3[(typeof _l2[_ky] === "string") ? _l2[_ky] : _l2[_ky].name] = 1;
for (_ky = 0; _ky < _kt.effets.length; _ky++) {
var _l5 = RT_FX[_kt.effets[_ky].n][1], _l6 = null; for (_kz = 0; _kz < _l5.length && !_l6; _kz++) if (_l3[_l5[_kz]]) _l6 = _l5[_kz];
if (!_l6) return "ERR:Effet absent de ce Premiere : " + _l5[0]; _l4.push(_l6);
}
var _l7 = null;
if (_kt.ancien && _kv.videoTracks.numTracks > _kt.ancien.piste) { var _l8 = _kv.videoTracks[_kt.ancien.piste].clips; for (_ky = 0; _ky < _l8.numItems; _ky++) if (String(_l8[_ky].start.ticks) === String(_kt.ancien.start) && rtEstRed(_l8[_ky])) _l7 = _l8[_ky]; }
if (_l7) _l7.remove(false, false);
var _l9 = _kx + _kt.de * _kw, _la = _kx + _kt.a * _kw, _lb = -1;
function _lc(_lz) { var _m0 = _kv.videoTracks[_lz].clips; for (var _m1 = 0; _m1 < _m0.numItems; _m1++) if (Number(_m0[_m1].start.ticks) < _la - _kw / 2 && Number(_m0[_m1].end.ticks) > _l9 + _kw / 2) return true; return false; }
function _ld(_m2) { var _m3 = _kv.videoTracks[_m2]; return !_m3.isLocked() && !_m3.isMuted(); }
if (_l7 && _kt.ancien.piste > _kt.piste && _kt.ancien.piste < _kv.videoTracks.numTracks && _ld(_kt.ancien.piste) && !_lc(_kt.ancien.piste)) _lb = _kt.ancien.piste;
var _le = _kt.piste, _lf = 0; for (_ky = _kt.piste + 1; _ky < _kv.videoTracks.numTracks; _ky++) for (_kz = 0; _kz < _kv.videoTracks[_ky].clips.numItems; _kz++) { var _lg = _kv.videoTracks[_ky].clips[_kz]; if (Number(_lg.start.ticks) < _la - _kw / 2 && Number(_lg.end.ticks) > _l9 + _kw / 2 && rtEstRed(_lg)) { _le = _ky; _lf++; } }
for (var _lh = _le + 1; _lh < _kv.videoTracks.numTracks && _lb < 0; _lh++) if (_ld(_lh) && !_lc(_lh)) _lb = _lh;
if (_lb < 0) {
var _li = _kv.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _li, 0);
if (_kv.videoTracks.numTracks <= _li) return "ERR:Ajoute une piste vidéo libre au-dessus."; _lb = _li;
}
rtRepere(_l1); _l1.setInPoint(RT_REPERE + (_l9 - _kx) / RT_TICKS, 4); _l1.setOutPoint(RT_REPERE + (_la - _kx) / RT_TICKS, 4);
var _lj = _kv.videoTracks[_lb]; _lj.overwriteClip(_l1, rtT(_l9));
for (_l0 = 0; _l0 < _lj.clips.numItems; _l0++) if (Math.abs(Number(_lj.clips[_l0].start.ticks) - _l9) < _kw / 2) _ku = _lj.clips[_l0];
if (!_ku) return "ERR:Calque non posé.";
if (Math.abs(Number(_ku.end.ticks) - _la) > _kw / 2) _ku.end = rtT(_la);
_ku.name = _kt.nom;
var _lk = qe.project.getActiveSequence().getVideoTrackAt(_lb), _ll = null;
for (_l0 = 0; _l0 < _lk.numItems; _l0++) { var _lm = _lk.getItemAt(_l0); if (_lm && _lm.type === "Clip" && String(_lm.start.ticks) === String(_ku.start.ticks)) { _ll = _lm; break; } }
if (!_ll) { _ku.remove(false, false); return "ERR:Calque introuvable."; }
for (_ky = 0; _ky < _l4.length; _ky++) _ll.addVideoEffect(qe.project.getVideoEffectByName(_l4[_ky]));
var _ln = _l4.length, _lo = _ku.inPoint.seconds, _lp = 0;
for (_ky = 0; _ky < _ln; _ky++) {
var _lq = _kt.effets[_ky], _lr = _ku.components[2 + _ln - 1 - _ky];
if (!_lr || _lr.matchName !== RT_FX[_lq.n][0]) { _ku.remove(false, false); return "ERR:Ordre des effets inattendu (" + _lq.n + ")."; }
for (_kz = 0; _kz < _lq.fixe.length; _kz++) { var _ls = _lq.fixe[_kz][1]; _lr.properties[_lq.fixe[_kz][0]].setValue(_ls === "oui" ? true : (_ls === "non" ? false : _ls), false); }
for (_kz = 0; _kz < _lq.anim.length; _kz++) {
var _lt = _lr.properties[_lq.anim[_kz][0]], _lu = _lq.anim[_kz][1];
if (_lu.length === 1) { _lt.setValue(_lu[0][1], false); continue; }
_lt.setTimeVarying(true);
for (_l0 = 0; _l0 < _lu.length; _l0++) { var _lv = new Time(); _lv.seconds = _lo + (_lu[_l0][0] - _kt.de) / _kt.fps; _lt.addKey(_lv); _lt.setValueAtKey(_lv, _lu[_l0][1], false); _lp++; }
}
}
if (_kt.fondu) { var _lw = _ku.components[0].properties[0]; _lw.setTimeVarying(true); for (_l0 = 0; _l0 < _kt.fondu.length; _l0++) { var _lx = new Time(); _lx.seconds = _lo + (_kt.fondu[_l0][0] - _kt.de) / _kt.fps; _lw.addKey(_lx); _lw.setValueAtKey(_lx, _kt.fondu[_l0][1], false); } }
try { var _ly = _kv.getSelection(); for (_ky = 0; _ly && _ky < _ly.length; _ky++) _ly[_ky].setSelected(false, false); _ku.setSelected(false, true); } catch (_m4) {}
return "OK:" + _lp + "/" + _lb + "/" + _ku.start.ticks + "/" + (_l7 ? 0 : _lf);
} catch (_m5) { try { if (_ku) _ku.remove(false, false); } catch (_m6) {} return "ERR:" + _m5.toString() + " (ligne " + _m5.line + ")"; }
}
var RT_SUITE = {};
function rtPetit(_m7) {
var _m8 = Number(_m7.frameSizeHorizontal), _m9 = Number(_m7.frameSizeVertical), _ma = 960 / Math.max(_m8, _m9), _mb = Math.round(_m8 * _ma / 2) * 2, _mc = Math.round(_m9 * _ma / 2) * 2, _md = "p" + _mb + "x" + _mc, _me = rtPreset("jpg"), _mf, _mg, _mh; if (_ma >= 1 || !_me) return _me;
if (RT_SUITE[_md] === null) return _me; if (RT_SUITE[_md] && new File(RT_SUITE[_md]).exists) return RT_SUITE[_md];
function _mi(_mj, _mk) { var _ml = _mg.indexOf(">" + _mj + "<"), _mm = _mg.lastIndexOf("<ParamValue>", _ml), _mn = _mg.lastIndexOf("<ExporterParam ", _ml); if (_ml < 0 || _mm < _mn) throw new Error(_mj); _mg = _mg.substring(0, _mm + 12) + _mk + _mg.substring(_mg.indexOf("</ParamValue>", _mm)); }
try {
_mf = new File(_me); _mf.encoding = "UTF-8"; _mf.open("r"); _mg = _mf.read(); _mf.close(); if (_mg.indexOf('Checksum="546147725">fwAAAA==<') < 0) throw new Error("format"); _mg = _mg.replace('Checksum="546147725">fwAAAA==<', 'Checksum="3062730125">fgAAAA==<'); _mi("ADBEVideoWidth", _mb); _mi("ADBEVideoHeight", _mc);
_mh = new File(Folder.temp.fsName + "/red-suite-" + _mb + "x" + _mc + ".epr"); _mh.encoding = "UTF-8"; _mh.open("w"); _mh.write(_mg); _mh.close(); return RT_SUITE[_md] = _mh.exists && _mh.length > 1000 ? _mh.fsName : null;
} catch (_mo) { RT_SUITE[_md] = null; return _me; }
}
function rtPreset(_mp) {
if (RT_SUITE[_mp] !== undefined) return RT_SUITE[_mp];
var _mq = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""), _mr = [_mq + "/MediaIO", _mq + "/Contents/MediaIO", _mq.replace(/\/[^\/]*$/, "") + "/MediaIO", _mq.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"], _ms = _mp === "png" ? "3F3F3F3F_504E4720/PNG" : "3F3F3F3F_4A504547/JPEG", _mt, _mu;
for (_mt = 0; _mt < _mr.length; _mt++) { _mu = new File(_mr[_mt] + "/systempresets/" + _ms + " Sequence (Match Source).epr"); if (_mu.exists) return RT_SUITE[_mp] = _mu.fsName; }
return RT_SUITE[_mp] = rtCherche(_mr, _mp);
}
function rtCherche(_mv, _mw) {
var _mx, _my, _mz, _n0, _n1 = _mw === "png" ? "PNG" : "JPEG";
for (_mx = 0; _mx < _mv.length; _mx++) try { _mz = new Folder(_mv[_mx] + "/systempresets"); if (!_mz.exists) continue; _mz = _mz.getFiles(); for (_my = 0; _my < _mz.length; _my++) { if (!(_mz[_my] instanceof Folder)) continue; _n0 = _mz[_my].getFiles(_n1 + " Sequence (Match Source)*.epr"); if (_n0.length) return _n0[0].fsName; } } catch (_n2) {}
return null;
}
function rtBilan() {
var _n3 = app.project.activeSequence, _n4 = ["premiere " + app.version, "systeme " + $.os, "chemin " + app.path, "suite " + rtPreset("jpg")];
if (_n3) { _n4.push("petite suite " + rtPetit(_n3)); _n4.push("sequence " + _n3.frameSizeHorizontal + "x" + _n3.frameSizeVertical + " " + Math.round(RT_TICKS / Number(_n3.timebase) * 100) / 100 + " ips, " + _n3.videoTracks.numTracks + " pistes"); }
return _n4.join("\n");
}
function rtPile(_n5) { return _n5 > 0 ? (Math.round(_n5 * RT_TICKS) + .5) / RT_TICKS : _n5; }
function rtSuite(_n6, _n7, _n8, _n9, _na, _nb) {
var _nc = _nb ? rtPetit(_n6) : rtPreset(_na), _nd = Number(_n6.timebase), _ne, _nf, _ng, _nh, _ni, _nj = true, _nk, _nl; if (!_nc) return false;
for (_ng = 0; _ng < _n9.length && !_ne; _ng++) if (_n9[_ng]) _ne = new Folder(_n9[_ng] + "_s");
try {
if (!_ne.exists && !_ne.create()) return false; _nk = Number(_n6.getInPoint()); _nl = Number(_n6.getOutPoint());
try { _n6.setInPoint((_n7 + _nd / 4) / RT_TICKS); _n6.setOutPoint((_n7 + (_n8 + .25) * _nd) / RT_TICKS);  _n6.exportAsMediaDirect(new File(_ne.fsName + "/im." + _na).fsName, _nc, 1); } catch (_nm) { _nj = false; }
try { _n6.setInPoint(rtPile(_nk)); _n6.setOutPoint(rtPile(_nl)); } catch (_nn) {}
_nf = _ne.getFiles("*." + _na); _nf.sort(function (_no, _np) { return parseInt(_no.name.replace(/\D/g, ""), 10) - parseInt(_np.name.replace(/\D/g, ""), 10); });
if (_nb && !_nf.length && _nc !== rtPreset(_na)) { for (_ng in RT_SUITE) if (RT_SUITE[_ng] === _nc) RT_SUITE[_ng] = null; return rtSuite(_n6, _n7, _n8, _n9, _na); }
if (_nf.length !== _n8) _nj = false;
for (_nh = 0; _nh < _nf.length; _nh++) {
if (!_nj || !_n9[_nh]) { _nf[_nh].remove(); continue; }
_ni = new File(_n9[_nh] + "." + _na); if (_ni.exists) _ni.remove(); if (!_nf[_nh].copy(_ni.fsName)) _nj = false; _nf[_nh].remove();
}
_ne.remove(); return _nj;
} catch (_nq) { return false; }
}
function rtPhotoPng(_nr) {
var _ns = app.project.activeSequence; if (rtSuite(_ns, Number(_ns.getPlayerPosition().ticks), 1, [_nr], "png")) return;
var _nt = new File(_nr).fsName, _nu = new File(_nt + ".png"), _nv = [_nt, _nt + ".png", _nr], _nw, _nx, _ny, _nz, _o0; if (_nu.exists) _nu.remove(); app.enableQE();
for (_nw = 0; _nw < _nv.length; _nw++) {
try { var _o1 = qe.project.getActiveSequence(); _o1.exportFramePNG(_o1.CTI.timecode, _nv[_nw]); } catch (_o2) { if (_nw === _nv.length - 1) throw _o2; }
for (_nx = 0; _nx < 8; _nx++) {
if (_nu.exists && _nu.length > 0) return;
_nz = [_nt, _nt + ".png.png"]; for (_ny = 0; _ny < 2; _ny++) { _o0 = new File(_nz[_ny]); if (_o0.exists && _o0.length > 0 && _o0.rename(_nu.name)) return; }
$.sleep(60);
}
}
throw new Error("Premiere n'a pas écrit l'image dans " + _nu.parent.fsName);
}
function rtImages(_o3, _o4) {
var _o5 = app.project.activeSequence, _o6 = null, _o7 = [];
function _o8() { for (var _oh = 0; _oh < _o7.length; _oh++) _o7[_oh].disabled = false; if (_o6 !== null) _o5.setPlayerPosition(String(_o6)); }
try {
var _o9 = eval("(" + rtInfo("", _o4) + ")"); if (_o9.err) return "ERR:" + _o9.err; if (!_o9.coupe) { if (_o9.sousPiste < 0) return "ERR:pas de plan"; _o9.coupe = _o9.pos; }
for (var _oa = 0; _oa < _o5.videoTracks.numTracks; _oa++) for (var _ob = 0; _ob < _o5.videoTracks[_oa].clips.numItems; _ob++) { var _oc = _o5.videoTracks[_oa].clips[_ob]; if (rtEstRed(_oc) && !_oc.disabled && Math.abs(Number(_oc.start.ticks) - Number(_o9.coupe)) < RT_TICKS * 20) { _oc.disabled = true; _o7.push(_oc); } }
app.enableQE(); _o6 = _o5.getPlayerPosition().ticks;
var _od = Number(_o5.timebase), _oe = Number(_o9.coupe);
var _of = [_oe - _od * Math.max(1, Math.min(Math.round(_o9.fps * .28), _o9.avant - 1)), _oe + _od * Math.max(0, Math.min(Math.round(_o9.fps * .8), _o9.apres - 2))];
if (_o9.avant < 1) _of[0] = _of[1];
for (var _og = 0; _og < 2; _og++) { _o5.setPlayerPosition(String(Math.round(_of[_og]))); rtPhotoPng(_o3 + "/red-apercu-" + (_og ? "b" : "a")); }
_o8();
return "OK";
} catch (_oi) { _o8(); return "ERR:" + _oi.toString(); }
}
var CO_NOM = "COLORI RED", CO_LUM = "AE.ADBE Lumetri", CO_CDL = "AE.ADBE AEASCCDL";
var CO_MARQUE = 37;
var CO_BASE = "COLORI 709";
function coEstBase(_oj) { return _oj.name.indexOf(CO_BASE) === 0 && rtAdj(_oj); }
function coEstStyle(_ok) { return _ok.name.indexOf(CO_NOM) === 0 && rtAdj(_ok); }
function coNotre(_ol) {
for (var _om = 0; _om < _ol.components.numItems; _om++) { var _on = _ol.components[_om]; if (_on.matchName !== CO_LUM) continue; try { if (Math.abs(Number(_on.properties[113].getValue()) - CO_MARQUE) < 0.01) return _on; } catch (_oo) {} }
return null;
}
function coPlan(_op, _oq) { var _or = app.project.activeSequence.videoTracks[_op]; if (!_or) return null; for (var _os = 0; _os < _or.clips.numItems; _os++) if (String(_or.clips[_os].start.ticks) === String(_oq)) return _or.clips[_os]; return null; }
function coQe(_ot, _ou) { app.enableQE(); var _ov = qe.project.getActiveSequence().getVideoTrackAt(_ot); for (var _ow = 0; _ow < _ov.numItems; _ow++) { var _ox = _ov.getItemAt(_ow); if (_ox && _ox.type === "Clip" && String(_ox.start.ticks) === String(_ou)) return _ox; } return null; }
function coEffet(_oy) { app.enableQE(); var _oz = qe.project.getVideoEffectList(), _p0, _p1; for (_p1 = 0; _p1 < _oy.length; _p1++) for (_p0 = 0; _p0 < _oz.length; _p0++) if ((typeof _oz[_p0] === "string" ? _oz[_p0] : _oz[_p0].name) === _oy[_p1]) return _oy[_p1]; return null; }
function coFilme(_p2) {
if (rtAdj(_p2) || rtOff(_p2) || rtEstRed(_p2) || lumEst(_p2) || poEst(_p2)) return false;
try { var _p3 = _p2.projectItem; if (!_p3) return false; return _p3.isSequence() || _p3.getMediaPath() !== ""; } catch (_p4) { return false; }
}
function coListe(_p5) {
try {
var _p6 = app.project.activeSequence; if (!_p6) return rtJson({ err: "Ouvre une séquence d'abord." });
var _p7 = [], _p8, _p9, _pa = 0, _pb = null, _pc = null;
for (_p8 = 0; _p8 < _p6.videoTracks.numTracks; _p8++) {
var _pd = _p6.videoTracks[_p8];
for (_p9 = 0; _p9 < _pd.clips.numItems; _p9++) {
var _pe = _pd.clips[_p9]; if (coEstStyle(_pe)) { _pb = _pe.name; continue; } if (coEstBase(_pe)) { _pc = Math.round(_pe.components[0].properties[0].getValue()); continue; }
if (!coFilme(_pe)) continue; if (Number(_pe.end.ticks) > _pa) _pa = Number(_pe.end.ticks);
if (_pd.isMuted() || _pd.isLocked() || (_p5 && !_pe.isSelected())) continue;
_p7.push({ p: _p8, s: String(_pe.start.ticks), e: String(_pe.end.ticks), nom: _pe.name, m: _pe.projectItem.nodeId, fait: coNotre(_pe) ? true : false });
}
}
_p7.sort(function (_pf, _pg) { return Number(_pf.s) - Number(_pg.s) || _pf.p - _pg.p; });
return rtJson({ id: _p6.sequenceID, nom: _p6.name, w: Number(_p6.frameSizeHorizontal), h: Number(_p6.frameSizeVertical), pos: String(_p6.getPlayerPosition().ticks), fin: String(_pa), style: _pb, base: _pc, modele: rtModele(_p6) ? true : false, plans: _p7 });
} catch (_ph) { return rtJson({ err: _ph.toString() + " (ligne " + _ph.line + ")" }); }
}
var CO_LU = {};
function coEgal(_pi, _pj) { return typeof _pi === "number" && typeof _pj === "number" ? Math.abs(_pi - _pj) <= 0.00002 * Math.max(1, Math.abs(_pj)) : _pi === _pj; }
function coNote(_pk, _pl, _pm) {
for (var _pn = 0; _pn < _pl.length; _pn++) {
var _po = _pk.properties[_pl[_pn][0]], _pp = _pk.matchName + "|" + _pl[_pn][0] + "|" + _pl[_pn][1], _pq; try { _pq = _po.getValue(); } catch (_pr) { _pq = undefined; }
if (coEgal(_pq, _pl[_pn][1]) || (CO_LU[_pp] !== undefined && coEgal(_pq, CO_LU[_pp]))) continue; _pm.push([_po, _pl[_pn][1], _pp, _pq]);
}
}
function coEcrisTout(_ps, _pt) {
for (var _pu = 0; _pu < _ps.length; _pu++) {
_ps[_pu][0].setValue(_ps[_pu][1], _pt && _pu === _ps.length - 1 ? true : false);
try { var _pv = _ps[_pu][0].getValue(); if (typeof _pv === "number" && !coEgal(_pv, _ps[_pu][1]) && !coEgal(_pv, _ps[_pu][3]) && Math.abs(_pv - _ps[_pu][1]) <= 0.51) CO_LU[_ps[_pu][2]] = _pv; } catch (_pw) {}
}
return _ps.length;
}
function coEcrit(_px, _py, _pz, _q0, _q1) {
var _q2 = coNotre(_px);
if (!_q2) {
var _q3 = _px.components.numItems, _q4 = coEffet(["Couleur Lumetri", "Lumetri Color"]), _q5 = coQe(_py, _pz);
if (!_q4 || !_q5) return "ERR:Effet Couleur Lumetri introuvable.";
_q5.addVideoEffect(qe.project.getVideoEffectByName(_q4));
if (_px.components.numItems !== _q3 + 1 || _px.components[2].matchName !== CO_LUM) return "ERR:Effet non posé.";
_q2 = _px.components[2]; _q2.properties[113].setValue(CO_MARQUE, false);
if (!coNotre(_px)) return "ERR:Effet non reconnu.";
}
var _q6 = _q1 || []; coNote(_q2, _q0, _q6); if (!_q1) coEcrisTout(_q6, false);
return "OK";
}
function coRegles(_q7, _q8) {
try {
var _q9 = app.project.activeSequence, _qa = [], _qb = 0, _qc = "", _qd, _qe, _qf; if (!_q9 || _q9.sequenceID !== _q7) return "ERR:La séquence a changé.";
for (_qd = 0; _qd < _q8.length; _qd++) { _qe = coPlan(_q8[_qd][0], _q8[_qd][1]); _qf = _qe ? coEcrit(_qe, _q8[_qd][0], _q8[_qd][1], _q8[_qd][2], _qa) : "ERR:Plan introuvable."; if (_qf === "OK") _qb++; else _qc = _qf; }
coEcrisTout(_qa, true); return _qb || !_qc ? "OK:" + _qb : _qc;
} catch (_qg) { return "ERR:" + _qg.toString(); }
}
function coRegle(_qh, _qi, _qj, _qk) {
try { var _ql = app.project.activeSequence; if (!_ql || _ql.sequenceID !== _qh) return "ERR:La séquence a changé."; var _qm = coPlan(_qi, _qj); if (!_qm) return "ERR:Plan introuvable."; return coEcrit(_qm, _qi, _qj, _qk); } catch (_qn) { return "ERR:" + _qn.toString(); }
}
function coRendu(_qo, _qp, _qq, _qr, _qs) {
var _qt = app.project.activeSequence, _qu = [], _qv = "OK";
try {
if (!_qt || _qt.sequenceID !== _qo) return "ERR:La séquence a changé."; var _qw = coPlan(_qp, _qq); if (!_qw) return "ERR:Plan introuvable.";
if (_qr) { _qv = coEcrit(_qw, _qp, _qq, _qr); if (_qv !== "OK") return _qv; }
var _qx = Number(_qt.timebase), _qy = Number(_qw.start.ticks) + Math.floor((Number(_qw.end.ticks) - Number(_qw.start.ticks)) / _qx / 2) * _qx;
for (var _qz = _qp + 1; _qz < _qt.videoTracks.numTracks; _qz++) for (var _r0 = 0; _r0 < _qt.videoTracks[_qz].clips.numItems; _r0++) { var _r1 = _qt.videoTracks[_qz].clips[_r0]; if (Number(_r1.start.ticks) <= _qy && Number(_r1.end.ticks) > _qy && !rtOff(_r1) && !coEstBase(_r1)) { _r1.disabled = true; _qu.push(_r1); } }
app.enableQE(); _qt.setPlayerPosition(String(_qy)); rtPhotoPng(_qs);
} catch (_r3) { _qv = "ERR:" + _r3.toString(); }
for (var _r2 = 0; _r2 < _qu.length; _r2++) try { _qu[_r2].disabled = false; } catch (_r4) {}
return _qv;
}
function coImage(_r5) {
var _r6 = app.project.activeSequence, _r7 = [], _r8 = "OK", _r9, _ra; if (!_r6) return "ERR:Ouvre une séquence d'abord.";
try {
for (_r9 = 0; _r9 < _r6.videoTracks.numTracks; _r9++) for (_ra = 0; _ra < _r6.videoTracks[_r9].clips.numItems; _ra++) { var _rb = _r6.videoTracks[_r9].clips[_ra]; if (coEstStyle(_rb) && !rtOff(_rb)) { _rb.disabled = true; _r7.push(_rb); } }
lumPhoto(_r5);
} catch (_rc) { _r8 = "ERR:" + _rc.toString(); }
for (_ra = 0; _ra < _r7.length; _ra++) try { _r7[_ra].disabled = false; } catch (_rd) {}
return _r8;
}
function coPos() { try { var _re = app.project.activeSequence; return _re ? "OK:" + _re.sequenceID + "|" + _re.getPlayerPosition().ticks : "NON"; } catch (_rf) { return "NON"; } }
function coVue(_rg) { try { var _rh = app.project.activeSequence; if (!_rh) return "NON"; app.enableQE(); lumPhoto(_rg); var _ri = coTrouveStyle(_rh), _rj = Number(_rh.getPlayerPosition().ticks); return "OK:" + (_ri && !rtOff(_ri.c) && !_rh.videoTracks[_ri.p].isMuted() && Number(_ri.c.start.ticks) <= _rj && Number(_ri.c.end.ticks) > _rj ? 1 : 0); } catch (_rk) { return "ERR:" + _rk.toString(); } }
function coVa(_rl) { try { app.project.activeSequence.setPlayerPosition(String(_rl)); return "OK"; } catch (_rm) { return "ERR:" + _rm.toString(); } }
function coEnleve(_rn) {
try {
var _ro = app.project.activeSequence, _rp = 0, _rq = 0, _rr, _rs, _rt; if (!_ro) return "ERR:Ouvre une séquence d'abord.";
for (_rr = 0; _rr < _ro.videoTracks.numTracks; _rr++) for (_rs = 0; _rs < _ro.videoTracks[_rr].clips.numItems; _rs++) {
var _ru = _ro.videoTracks[_rr].clips[_rs], _rv; if (rtAdj(_ru) || (_rn && !_ru.isSelected())) continue; _rv = coNotre(_ru); if (!_rv) continue;
var _rw = -1; for (_rt = 0; _rt < _ru.components.numItems; _rt++) if (_ru.components[_rt].matchName === CO_LUM) { _rw++; var _rx = _ru.components[_rt]; if (Math.abs(Number(_rx.properties[113].getValue()) - CO_MARQUE) < 0.01) break; }
var _ry = coQe(_rr, _ru.start.ticks), _rz = -1, _s0 = _ru.components.numItems;
for (_rt = 0; _ry && _rt < _ry.numComponents; _rt++) { var _s1 = _ry.getComponentAt(_rt); if (_s1 && /Lumetri/.test(String(_s1.name))) { _rz++; if (_rz === _rw) { try { _s1.remove(); } catch (_s3) {} break; } } }
if (_ru.components.numItems < _s0 && !coNotre(_ru)) { _rp++; continue; }
_rv = coNotre(_ru); if (_rv) { var _s2 = [14, 15, 19, 20, 21, 22, 24]; for (_rt = 0; _rt < _s2.length; _rt++) _rv.properties[_s2[_rt]].setValue(0, false); _rq++; }
}
return "OK:" + _rp + "/" + _rq;
} catch (_s4) { return "ERR:" + _s4.toString() + " (ligne " + _s4.line + ")"; }
}
function coVoir(_s5) {
try { var _s6 = app.project.activeSequence, _s7 = 0; for (var _s8 = 0; _s8 < _s6.videoTracks.numTracks; _s8++) for (var _s9 = 0; _s9 < _s6.videoTracks[_s8].clips.numItems; _s9++) { var _sa = _s6.videoTracks[_s8].clips[_s9]; if (coEstStyle(_sa)) { _sa.disabled = !_s5; _s7++; } } return "OK:" + _s7; } catch (_sb) { return "ERR:" + _sb.toString(); }
}
function coLutCherche() { try { var _sc = [Folder.myDocuments.fsName + "/LUT RED", Folder.desktop.fsName + "/Ressources/LUT conversion panasonic"], _sd, _se; for (_sd = 0; _sd < _sc.length; _sd++) { var _sf = new Folder(_sc[_sd]).getFiles("*.cube"), _sg = null; for (_se = 0; _sf && _se < _sf.length; _se++) if (!/^\._/.test(_sf[_se].name) && /v-?709/i.test(decodeURI(_sf[_se].name)) && !_sg) _sg = _sf[_se]; if (_sg) return "OK:" + _sg.fsName; } return "OK:"; } catch (_sh) { return "OK:"; } }
function coBaseModele(_si) { var _sj = rtDossier(false); if (!_sj) return null; for (var _sk = 0; _sk < _sj.children.numItems; _sk++) if (_sj.children[_sk].name === _si) return _sj.children[_sk]; return null; }
function coBasePret(_sl) { return coBaseModele(_sl) ? "OK:1" : "OK:0"; }
function coBaseImport(_sm, _sn) {
var _so = app.project.activeSequence.sequenceID;
try {
var _sp = rtDossier(true); app.project.importFiles([_sm], true, _sp, false);
function _sq(_st) { for (var _su = _st.children.numItems - 1; _su >= 0; _su--) { var _sv = _st.children[_su]; if (_sv.type === 2) _sq(_sv); else if (_sv.isSequence() && _sv.name === "RED_TMP") { for (var _sw = app.project.sequences.numSequences - 1; _sw >= 0; _sw--) if (app.project.sequences[_sw].projectItem.nodeId === _sv.nodeId) { app.project.deleteSequence(app.project.sequences[_sw]); break; } } else if (_sv.name === _sn && _st !== _sp) _sv.moveBin(_sp); } }
_sq(_sp); var _sr = app.project.rootItem; for (var _ss = _sr.children.numItems - 1; _ss >= 0; _ss--) if (_sr.children[_ss].name === _sn) _sr.children[_ss].moveBin(_sp);
rtRetour(_so); return coBaseModele(_sn) ? "OK" : "ERR:Calque 709 introuvable après import.";
} catch (_sx) { rtRetour(_so); return "ERR:" + _sx.toString() + " (ligne " + _sx.line + ")"; }
}
function coTrouveBase(_sy) { for (var _sz = 0; _sz < _sy.videoTracks.numTracks; _sz++) for (var _t0 = 0; _t0 < _sy.videoTracks[_sz].clips.numItems; _t0++) if (coEstBase(_sy.videoTracks[_sz].clips[_t0])) return { c: _sy.videoTracks[_sz].clips[_t0], p: _sz }; return null; }
function coBase(_t1) {
var _t2 = null;
try {
var _t3 = app.project.activeSequence, _t4, _t5, _t6; if (!_t3 || _t3.sequenceID !== _t1.id) return "ERR:La séquence a changé."; var _t7 = coTrouveBase(_t3), _t8 = _t7 ? _t7.c : null, _t9 = Number(_t3.timebase), _ta = Number(_t1.fin), _tb = _t7 ? _t7.p : -1;
if (_t1.nom && (!_t8 || _t8.projectItem.name !== _t1.nom)) {
var _tc = coBaseModele(_t1.nom), _td = -1; if (!_tc) return "ERR:Calque 709 absent."; if (!(_ta > 0)) return "ERR:La séquence est vide.";
if (_t8) { _t8.remove(false, false); _t8 = null; }
else {
for (_t5 = 0; _t5 < _t3.videoTracks.numTracks; _t5++) for (_t4 = 0; _t4 < _t3.videoTracks[_t5].clips.numItems; _t4++) { _t6 = _t3.videoTracks[_t5].clips[_t4]; if (coFilme(_t6) && !/\.(png|psd|ai|tif|tiff|jpg|jpeg|gif|mogrt)$/i.test(_t6.projectItem.getMediaPath())) _td = _t5; }
if (_td < 0) return "ERR:Aucun plan filmé dans cette séquence."; _tb = _td + 1;
if (_tb >= _t3.videoTracks.numTracks || _t3.videoTracks[_tb].clips.numItems || _t3.videoTracks[_tb].isLocked() || _t3.videoTracks[_tb].isMuted()) { var _te = _t3.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _tb, 0); if (_t3.videoTracks.numTracks <= _te || _t3.videoTracks[_tb].clips.numItems) return "ERR:Libère la piste vidéo juste au-dessus de tes plans."; }
}
_tc.setInPoint(0, 4); _tc.setOutPoint(_ta / RT_TICKS, 4); _t3.videoTracks[_tb].overwriteClip(_tc, rtT(0)); for (_t4 = 0; _t4 < _t3.videoTracks[_tb].clips.numItems; _t4++) if (_t3.videoTracks[_tb].clips[_t4].projectItem.name === _t1.nom) _t8 = _t3.videoTracks[_tb].clips[_t4]; if (!_t8) return "ERR:Calque non posé."; _t2 = _t8; _t8.name = CO_BASE + " " + _t1.lut;
}
if (!_t8) return "ERR:Pose d'abord la base 709."; if (_ta > 0 && Math.abs(Number(_t8.end.ticks) - _ta) > _t9 / 2) _t8.end = rtT(_ta);
var _tf = []; coNote(_t8.components[0], [[0, _t1.dose]], _tf); coEcrisTout(_tf, true); if (rtOff(_t8)) _t8.disabled = false; return "OK:" + (_t2 ? 1 : 0);
} catch (_tg) { try { if (_t2) _t2.remove(false, false); } catch (_th) {} return "ERR:" + _tg.toString() + " (ligne " + _tg.line + ")"; }
}
function coBaseEnleve() { try { var _ti = app.project.activeSequence, _tj = 0, _tk; while (_tj < 5000 && (_tk = coTrouveBase(_ti))) { _tk.c.remove(false, false); _tj++; } return "OK:" + _tj; } catch (_tl) { return "ERR:" + _tl.toString(); } }
function coTrouveStyle(_tm) { for (var _tn = _tm.videoTracks.numTracks - 1; _tn >= 0; _tn--) for (var _to = 0; _to < _tm.videoTracks[_tn].clips.numItems; _to++) if (coEstStyle(_tm.videoTracks[_tn].clips[_to])) return { c: _tm.videoTracks[_tn].clips[_to], p: _tn }; return null; }
function coStyleEnleve() { try { var _tp = app.project.activeSequence, _tq = 0, _tr; while (_tq < 5000 && (_tr = coTrouveStyle(_tp))) { _tr.c.remove(false, false); _tq++; } return "OK:" + _tq; } catch (_ts) { return "ERR:" + _ts.toString(); } }
function coTrouveFx(_tt, _tu) {
for (var _tv = 0; _tv < _tt.components.numItems; _tv++) { var _tw = _tt.components[_tv]; if (_tw.matchName !== _tu.m) continue; if (!_tu.sel || Math.abs(Number(_tw.properties[_tu.sel[0]].getValue()) - _tu.sel[1]) < 1) return { k: _tw, i: _tv }; }
return null;
}
function coPoseFx(_tx, _ty, _tz) {
var _u0 = _tx.components.numItems, _u1 = coQe(_ty, _tx.start.ticks); if (!_u1) return null; _u1.addVideoEffect(qe.project.getVideoEffectByName(_tz)); return _tx.components.numItems === _u0 + 1 ? _tx.components[2] : null;
}
function coNoteFx(_u2, _u3, _u4) {
var _u5, _u6 = []; for (_u5 = 0; _u5 < _u3.v.length; _u5++) if (_u3.on || _u3.v[_u5][1] === 0) _u6.push(_u3.v[_u5]); coNote(_u2, _u6, _u4); if (!_u3.coul || !_u3.on) return;
var _u7 = _u2.properties[_u3.coul[0]], _u8 = _u2.matchName + "|coul|" + _u3.coul.join(), _u9 = null; try { _u9 = String(_u7.getColorValue()); } catch (_ua) {}
if (_u9 !== null && (_u9 === "255," + _u3.coul.slice(1).join() || _u9 === CO_LU[_u8])) return; _u7.setColorValue(255, _u3.coul[1], _u3.coul[2], _u3.coul[3], false); try { CO_LU[_u8] = String(_u7.getColorValue()); } catch (_ub) {}
}
function coStyle(_uc) {
var _ud = null, _ue = null;
try {
var _uf = app.project.activeSequence, _ug, _uh, _ui, _uj; if (!_uf || _uf.sequenceID !== _uc.id) return "ERR:La séquence a changé.";
_ug = Number(_uf.timebase); var _uk = coTrouveStyle(_uf), _ul = _uk ? _uk.c : null, _um = _uc.fx || [], _un = _uk ? _uk.p : -1, _uo = 0, _up = Number(_uc.fin), _uq = [], _ur, _us;
if (_ul) {
var _ut = 1e9, _uu = false;
for (_uh = 0; _uh < _um.length; _uh++) { _us = coTrouveFx(_ul, _um[_uh]); if (_us) { if (_us.i > _ut) _uu = true; _ut = _us.i; } }
for (_uh = 0; _uh < _um.length; _uh++) if (_um[_uh].on && !coTrouveFx(_ul, _um[_uh])) { if (_um[_uh].avant) _uu = true; for (_ui = _uh + 1; _ui < _um.length; _ui++) if (coTrouveFx(_ul, _um[_ui])) _uu = true; }
if (_uu) { _ue = { d: Number(_ul.start.ticks), f: Number(_ul.end.ticks) }; if (_uf.videoTracks[_un].isLocked()) return "ERR:La piste du style est verrouillée."; }
}
if (_uc.vite && (!_ul || _ue)) return "ERR:relire";
if (!_ul || _ue) {
var _uv = rtModele(_uf), _uw = [coEffet(["ASC CDL"]), coEffet(["Couleur Lumetri", "Lumetri Color"])], _ux = -1;
if (!_uv) return "ERR:Calque modèle absent."; if (!_uw[0] || !_uw[1]) return "ERR:Effet couleur introuvable dans ce Premiere."; if (!(_up > 0)) return "ERR:La séquence est vide.";
if (_ue) { _uo = _ue.d; _up = _ue.f; _ul.remove(false, false); }
else {
for (_uj = 0; _uj < _uf.videoTracks.numTracks; _uj++) if (_uf.videoTracks[_uj].clips.numItems) _ux = _uj;
for (_uj = _ux + 1; _uj < _uf.videoTracks.numTracks && _un < 0; _uj++) if (!_uf.videoTracks[_uj].isLocked() && !_uf.videoTracks[_uj].isMuted()) _un = _uj;
if (_un < 0) { var _uy = _uf.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _uy, 0); if (_uf.videoTracks.numTracks <= _uy) return "ERR:Ajoute une piste vidéo en haut."; _un = _uy; }
}
_uv.setInPoint(0, 4); _uv.setOutPoint((_up - _uo) / RT_TICKS, 4); _uf.videoTracks[_un].overwriteClip(_uv, rtT(_uo)); _ul = null;
for (_uh = 0; _uh < _uf.videoTracks[_un].clips.numItems; _uh++) if (Math.abs(Number(_uf.videoTracks[_un].clips[_uh].start.ticks) - _uo) < _ug / 2) _ul = _uf.videoTracks[_un].clips[_uh];
if (!_ul) return "ERR:Calque non posé."; _ud = _ul;
if (Math.abs(Number(_ul.end.ticks) - _up) > _ug / 2) _ul.end = rtT(_up);
_ul.name = CO_NOM;
for (_uh = 0; _uh < _um.length; _uh++) if (_um[_uh].avant && _um[_uh].on) { _ur = coEffet(_um[_uh].noms); if (_ur) coPoseFx(_ul, _un, _ur); }
if (!coPoseFx(_ul, _un, _uw[0]) || !coPoseFx(_ul, _un, _uw[1])) { _ul.remove(false, false); return "ERR:Effets du style non posés."; }
}
for (_uh = 0; _uh < _um.length; _uh++) if (_um[_uh].on && !coTrouveFx(_ul, _um[_uh])) {
_ur = coEffet(_um[_uh].noms); _ui = _ur ? coPoseFx(_ul, _un, _ur) : null; if (!_ui) { _uq.push(_um[_uh].k); continue; } if (_um[_uh].sel) _ui.properties[_um[_uh].sel[0]].setValue(_um[_uh].sel[1], false);
}
var _uz = null, _v0 = null, _v1 = []; for (_ui = 0; _ui < _ul.components.numItems; _ui++) { if (_ul.components[_ui].matchName === CO_CDL) _uz = _ul.components[_ui]; if (_ul.components[_ui].matchName === CO_LUM) _v0 = _ul.components[_ui]; }
if (!_uz || !_v0) { if (_ud) _ud.remove(false, false); return "ERR:Effets du style introuvables."; }
for (_uh = 0; _uh < _uc.cdl.length; _uh++) coNote(_uz, [[_uh, _uc.cdl[_uh]]], _v1);
coNote(_v0, _uc.lum, _v1);
for (_uh = 0; _uh < _um.length; _uh++) if (_us = coTrouveFx(_ul, _um[_uh])) coNoteFx(_us.k, _um[_uh], _v1);
coNote(_ul.components[0], [[0, _uc.force]], _v1); coEcrisTout(_v1, true); if (_ul.name !== _uc.nom) _ul.name = _uc.nom; if (rtOff(_ul)) _ul.disabled = false;
return "OK:" + Math.round(Number(_ul.end.ticks) / _ug) + "/" + Math.round(Number(_uc.fin) / _ug) + "/" + _uq.join(",");
} catch (_v2) { try { if (_ud) _ud.remove(false, false); } catch (_v3) {} return "ERR:" + _v2.toString() + " (ligne " + _v2.line + ")"; }
}
var SFX_NOM = "SFX · ";
function sfxItem(_v4) {
var _v5 = app.project.rootItem, _v6 = null, _v7, _v8 = new File(_v4).fsName; for (_v7 = 0; _v7 < _v5.children.numItems; _v7++) if (_v5.children[_v7].name === "RED SFX" && _v5.children[_v7].type === 2) _v6 = _v5.children[_v7];
if (!_v6) _v6 = _v5.createBin("RED SFX");
function _v9() { for (var _vb = _v6.children.numItems - 1; _vb >= 0; _vb--) try { if (new File(_v6.children[_vb].getMediaPath()).fsName === _v8) return _v6.children[_vb]; } catch (_vc) {} return null; }
var _va = _v9(); if (_va) return _va; if (!new File(_v4).exists) return null; app.project.importFiles([_v8], true, _v6, false); return _v9();
}
function sfxTrouve(_vd, _ve, _vf) { if (_ve >= _vd.audioTracks.numTracks) return null; var _vg = _vd.audioTracks[_ve].clips; for (var _vh = 0; _vh < _vg.numItems; _vh++) if (String(_vg[_vh].start.ticks) === String(_vf) && _vg[_vh].name.indexOf(SFX_NOM) === 0) return _vg[_vh]; return null; }
function sfxPose(_vi) {
var _vj = null;
try {
var _vk = app.project.activeSequence, _vl, _vm; if (!_vk) return "ERR:Ouvre une séquence d'abord."; if (_vi.seq && _vi.seq !== _vk.sequenceID) return "ERR:La séquence a changé.";
var _vn = sfxItem(_vi.f); if (!_vn) return "ERR:Son introuvable : " + _vi.nom;
var _vo = Number(_vk.timebase), _vp = RT_TICKS, _vq = Number(_vi.cible), _vr = _vq - _vi.pic / _vi.v * _vp, _vs = 0; if (_vr < 0) { _vs = -_vr / _vp * _vi.v; _vr = 0; }
_vr = Math.round(_vr / _vo) * _vo; var _vt = _vr + (_vi.fin - _vs) / _vi.v * _vp, _vu = _vo * 4, _vv = _vr + (_vi.duree - _vs) * _vp; if (_vt - _vr < _vo * 2) return "ERR:Son trop court à cet endroit.";
var _vw = _vi.ancien ? sfxTrouve(_vk, _vi.ancien.piste, _vi.ancien.start) : null, _vx = _vw ? _vi.ancien.piste : -1; if (_vi.ancien && !_vw) return "ERR:Ce son a été déplacé ou enlevé : repose-le."; if (_vw) _vw.remove(false, false);
function _vy(_w8) { var _w9 = _vk.audioTracks[_w8]; try { if (_w9.isLocked() || _w9.isMuted()) return false; } catch (_wb) {} for (var _wa = 0; _wa < _w9.clips.numItems; _wa++) if (Number(_w9.clips[_wa].start.ticks) < Math.max(_vt, _vv) + _vu && Number(_w9.clips[_wa].end.ticks) > _vr - _vu) return false; return true; }
var _vz = _vx >= 0 && _vy(_vx) ? _vx : -1; for (_vm = 1; _vm < _vk.audioTracks.numTracks && _vz < 0; _vm++) if (_vy(_vm)) _vz = _vm;
app.enableQE(); if (_vz < 0) { var _w0 = _vk.audioTracks.numTracks; qe.project.getActiveSequence().addTracks(0, 0, 1, 1, _w0); if (_vk.audioTracks.numTracks <= _w0) return "ERR:Ajoute une piste audio libre."; _vz = _w0; }
_vn.setInPoint(_vs, 4); _vn.setOutPoint(_vi.duree, 4); var _w1 = _vk.audioTracks[_vz]; _w1.overwriteClip(_vn, rtT(_vr));
for (_vl = 0; _vl < _w1.clips.numItems; _vl++) if (Math.abs(Number(_w1.clips[_vl].start.ticks) - _vr) < _vo / 2) _vj = _w1.clips[_vl]; if (!_vj) return "ERR:Son non posé.";
_vj.name = SFX_NOM + _vi.nom; var _w2 = 1;
if (Math.abs(_vi.v - 1) > 0.004) {
var _w3 = qe.project.getActiveSequence().getAudioTrackAt(_vz), _w4 = null; for (_vl = 0; _vl < _w3.numItems; _vl++) { var _w5 = _w3.getItemAt(_vl); if (_w5 && _w5.type === "Clip" && String(_w5.start.ticks) === String(_vj.start.ticks)) _w4 = _w5; }
if (_w4) _w4.setSpeed(_vi.v, "", false, _vi.ton === true, false);
for (_vl = 0; _vl < _w1.clips.numItems; _vl++) if (Math.abs(Number(_w1.clips[_vl].start.ticks) - _vr) < _vo / 2) _vj = _w1.clips[_vl];
_w2 = Number(_vj.getSpeed()) || 1; if (Math.abs(_w2 - 1) < 0.004 && _w4) _w2 = _vi.v;
}
_vj.end = rtT(Number(_vj.start.ticks) + Math.max(_vo, Math.round((_vi.fin - _vs) / _w2 * _vp / _vo) * _vo));
var _w6 = _vq - (Number(_vj.start.ticks) + (_vi.pic - _vs) / _w2 * _vp); if (!_vs && Math.abs(_w6) > _vo / 2 && Math.abs(_w6) < _vu) { var _w7 = new Time(); _w7.ticks = String(Math.round(_w6 / _vo) * _vo); _vj.move(_w7); }
_vj.components[0].properties[1].setValue(Math.pow(10, (Math.min(15, _vi.db) - 15) / 20), true);
return "OK:" + _vz + "/" + _vj.start.ticks + "/" + Math.round((Number(_vj.start.ticks) + (_vi.pic - _vs) / _w2 * _vp - _vq) / _vp * 1000) + "/" + Math.round(_w2 * 100);
} catch (_wc) { try { if (_vj) _vj.remove(false, false); } catch (_wd) {} return "ERR:" + _wc.toString() + " (ligne " + _wc.line + ")"; }
}
function sfxEnleve(_we) {
try {
var _wf = app.project.activeSequence, _wg = 0, _wh, _wi, _wj; if (!_wf) return "ERR:Ouvre une séquence d'abord.";
if (_we) { for (_wh = 0; _wh < _we.length; _wh++) { _wj = sfxTrouve(_wf, _we[_wh][0], _we[_wh][1]); if (_wj) { _wj.remove(false, false); _wg++; } } return "OK:" + _wg; }
var _wk = Number(_wf.getPlayerPosition().ticks); for (_wi = _wf.audioTracks.numTracks - 1; _wi >= 0 && !_wg; _wi--) for (_wh = 0; _wh < _wf.audioTracks[_wi].clips.numItems; _wh++) { _wj = _wf.audioTracks[_wi].clips[_wh]; if (_wj.name.indexOf(SFX_NOM) === 0 && Number(_wj.start.ticks) <= _wk && Number(_wj.end.ticks) > _wk) { _wj.remove(false, false); _wg++; break; } }
return "OK:" + _wg;
} catch (_wl) { return "ERR:" + _wl.toString(); }
}
var LUM_NOM = "LUMIÈRE ";
function lumEst(_wm) { return _wm.name.indexOf(LUM_NOM) === 0; }
function lumDansPlan(_wn, _wo) {
for (var _wp = _wn.videoTracks.numTracks - 1; _wp >= 0; _wp--) { var _wq = _wn.videoTracks[_wp]; if (_wq.isMuted()) continue; for (var _wr = 0; _wr < _wq.clips.numItems; _wr++) { var _ws = _wq.clips[_wr]; if (Number(_ws.start.ticks) <= _wo && Number(_ws.end.ticks) > _wo && !lumEst(_ws) && coFilme(_ws)) return { c: _ws, p: _wp }; } }
return null;
}
function lumFiche(_wt, _wu, _wv) { return { p: _wv, s: String(_wu.start.ticks), e: String(_wu.end.ticks), nom: _wu.name }; }
function lumPlan(_ww) {
try {
var _wx = app.project.activeSequence; if (!_wx) return rtJson({ err: "Ouvre une séquence d'abord." });
var _wy = Number(_wx.getPlayerPosition().ticks), _wz = [], _x0, _x1, _x2, _x3 = null, _x4 = 0, _x5;
for (_x0 = 0; _x0 < _wx.videoTracks.numTracks; _x0++) for (_x1 = 0; _x1 < _wx.videoTracks[_x0].clips.numItems; _x1++) { _x2 = _wx.videoTracks[_x0].clips[_x1]; if (!_x2.isSelected()) continue; if (lumEst(_x2)) { _x4++; _x3 = { piste: _x0, start: String(_x2.start.ticks), nom: _x2.name }; } else if (_ww && coFilme(_x2)) _wz.push(lumFiche(_wx, _x2, _x0)); }
if (!_ww) { _x5 = lumDansPlan(_wx, _wy); if (_x5) _wz.push(lumFiche(_wx, _x5.c, _x5.p)); }
var _x6 = ""; try { _x6 = new File(app.project.path).parent.fsName; } catch (_x7) {}
return rtJson({ id: _wx.sequenceID, w: Number(_wx.frameSizeHorizontal), h: Number(_wx.frameSizeVertical), im: Number(_wx.timebase), fps: RT_TICKS / Number(_wx.timebase), pos: String(_wy), dossier: _x6, lum: _x4 === 1 ? _x3 : null, plans: _wz });
} catch (_x8) { return rtJson({ err: _x8.toString() + " (ligne " + _x8.line + ")" }); }
}
var lumJpg = true;
function lumPhoto(_x9, _xa) {
var _xb = app.project.activeSequence; if (rtSuite(_xb, Number(_xb.getPlayerPosition().ticks), 1, [_x9], "jpg", !_xa)) return;
if (lumJpg) { try {
var _xc = new File(_x9).fsName, _xd = new File(_xc + ".jpg"), _xe, _xf = new File(_xc), _xg = qe.project.getActiveSequence(); if (_xd.exists) _xd.remove(); _xg.exportFrameJPEG(_xg.CTI.timecode, _xc);
for (_xe = 0; _xe < 8; _xe++) { if (_xd.exists && _xd.length > 0) return; if (_xf.exists && _xf.length > 0 && _xf.rename(_xd.name)) return; $.sleep(40); }
} catch (_xh) {} lumJpg = false; }
rtPhotoPng(_x9);
}
function lumPhotos(_xi, _xj, _xk, _xl, _xm) {
var _xn = app.project.activeSequence, _xo = [], _xp = "OK", _xq, _xr = null, _xs, _xt, _xu;
try {
if (!_xn || _xn.sequenceID !== _xi) return "ERR:La séquence a changé."; var _xv = coPlan(_xj, _xk); if (!_xv) return "ERR:Le plan a bougé, recommence.";
var _xw = Number(_xn.timebase), _xx = Number(_xv.start.ticks), _xy = _xx + _xl[0] * _xw, _xz = _xx + (_xl[_xl.length - 1] + 1) * _xw; _xr = _xn.getPlayerPosition().ticks;
for (_xs = _xj + 1; _xs < _xn.videoTracks.numTracks; _xs++) for (_xt = 0; _xt < _xn.videoTracks[_xs].clips.numItems; _xt++) { _xq = _xn.videoTracks[_xs].clips[_xt]; if (Number(_xq.start.ticks) < _xz && Number(_xq.end.ticks) > _xy && !rtOff(_xq) && !coEstBase(_xq)) { _xq.disabled = true; _xo.push(_xq); } }
app.enableQE(); var _y0 = _xl[_xl.length - 1] - _xl[0] + 1, _y1 = []; for (_xt = 0; _xt < _y0; _xt++) _y1.push(null); for (_xt = 0; _xt < _xl.length; _xt++) _y1[_xl[_xt] - _xl[0]] = _xm + _xl[_xt];
if (_y0 > 3 * _xl.length || !rtSuite(_xn, _xy, _y0, _y1, "jpg", true)) for (_xt = 0; _xt < _xl.length; _xt++) { _xn.setPlayerPosition(String(_xx + _xl[_xt] * _xw)); lumPhoto(_xm + _xl[_xt]); }
} catch (_y2) { _xp = "ERR:" + _y2.toString(); }
for (_xu = 0; _xu < _xo.length; _xu++) try { _xo[_xu].disabled = false; } catch (_y3) {}
if (_xr !== null) try { _xn.setPlayerPosition(String(_xr)); } catch (_y4) {}
return _xp;
}
function lumItem(_y5) {
var _y6 = app.project.rootItem, _y7 = null, _y8, _y9 = new File(_y5).fsName; for (_y8 = 0; _y8 < _y6.children.numItems; _y8++) if (_y6.children[_y8].name === "RED LUMIÈRES" && _y6.children[_y8].type === 2) _y7 = _y6.children[_y8];
if (!_y7) _y7 = _y6.createBin("RED LUMIÈRES");
function _ya() { for (var _yc = _y7.children.numItems - 1; _yc >= 0; _yc--) try { if (new File(_y7.children[_yc].getMediaPath()).fsName === _y9) return _y7.children[_yc]; } catch (_yd) {} return null; }
var _yb = _ya(); if (_yb) return _yb; if (!new File(_y5).exists) return null; app.project.importFiles([_y9], true, _y7, false); return _ya();
}
function lumTrouve(_ye, _yf) { if (!_yf || _yf.piste >= _ye.videoTracks.numTracks) return null; var _yg = _ye.videoTracks[_yf.piste].clips; for (var _yh = 0; _yh < _yg.numItems; _yh++) if (String(_yg[_yh].start.ticks) === String(_yf.start) && lumEst(_yg[_yh])) return _yg[_yh]; return null; }
function lumGlow(_yi, _yj, _yk, _yl) {
var _ym = app.project.activeSequence, _yn, _yo, _yp, _yq = Number(_yj), _yr = Number(_yk), _ys, _yt; for (_yn = _yi + 1; _yn < _ym.videoTracks.numTracks; _yn++) { _yp = _ym.videoTracks[_yn].clips; var _yu = false; for (_yo = 0; _yo < _yp.numItems; _yo++) { _ys = _yp[_yo]; _yt = Math.min(_yr, Number(_ys.end.ticks)) - Math.max(_yq, Number(_ys.start.ticks)); if (_yt <= 0) continue; if (_ys.name === LUM_NOM + _yl && _yt > (_yr - _yq) / 2 && _yt > (Number(_ys.end.ticks) - Number(_ys.start.ticks)) / 2) return "OK:" + rtJson({ piste: _yn, start: String(_ys.start.ticks) }); if (!lumEst(_ys) && coFilme(_ys) && Math.abs(Number(_ys.start.ticks) - _yq) < Number(_ym.timebase)) _yu = true; } if (_yu) break; } return "OK:null";
}
function lumLa(_yv) { return lumTrouve(app.project.activeSequence, _yv) ? "OK:1" : "OK:0"; }
function lumPose(_yw) {
var _yx = null;
try {
var _yy = app.project.activeSequence, _yz, _z0, _z1; if (!_yy || _yy.sequenceID !== _yw.id) return "ERR:La séquence a changé."; var _z2 = coPlan(_yw.p, _yw.s); if (!_z2) return "ERR:Le plan a bougé, recommence.";
var _z3 = _yw.suite ? poItem(_yw.f, true, RT_TICKS / Number(_yy.timebase)) : lumItem(_yw.f); if (!_z3) return "ERR:Image de lumière introuvable.";
var _z4 = Number(_yy.timebase), _z5 = Number(_z2.start.ticks), _z6 = Number(_z2.end.ticks), _z7 = lumTrouve(_yy, _yw.ancien), _z8 = _z7 ? _yw.ancien.piste : -1; if (_z7) _z7.remove(false, false);
_z3.setInPoint(0, 4); _z3.setOutPoint((_z6 - _z5 - _z4 / 4) / RT_TICKS, 4); var _z9 = _z6;
function _za(_zj) { var _zk = _yy.videoTracks[_zj]; if (_zk.isLocked() || _zk.isMuted()) return false; for (var _zl = 0; _zl < _zk.clips.numItems; _zl++) if (Number(_zk.clips[_zl].start.ticks) < Math.max(_z6, _z9) - _z4 / 2 && Number(_zk.clips[_zl].end.ticks) > _z5 + _z4 / 2) return false; return true; }
var _zb = _z8 > _yw.p && _za(_z8) ? _z8 : -1; for (_z0 = _yw.p + 1; _z0 < _yy.videoTracks.numTracks && _zb < 0; _z0++) if (_za(_z0)) _zb = _z0;
if (_zb < 0) { app.enableQE(); var _zc = _yy.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _zc, 0); if (_yy.videoTracks.numTracks <= _zc) return "ERR:Ajoute une piste vidéo libre au-dessus."; _zb = _zc; }
var _zd = _yy.videoTracks[_zb]; _zd.overwriteClip(_z3, rtT(_z5)); for (_z1 = 0; _z1 < _zd.clips.numItems; _z1++) if (Math.abs(Number(_zd.clips[_z1].start.ticks) - _z5) < _z4 / 2) _yx = _zd.clips[_z1]; if (!_yx) return "ERR:Lumière non posée.";
_yx.end = rtT(_z6); if (Math.abs(Number(_yx.end.ticks) - _z6) > _z4) { _yx.remove(false, false); return "ERR:Longueur refusée par Premiere."; }
_yx.name = LUM_NOM + _yw.nom; var _ze = _yx.components[0], _zf = _yx.components[1], _zg = Number(_yx.inPoint.ticks);
_ze.properties[1].setValue(22, false); _zf.properties[1].setValue(_yw.ech, false); _zf.properties[4].setValue(_yw.rot, false);
function _zh(_zm, _zn, _zo) { if (_zn.length === 1) { _zm.setValue(_zo(_zn[0]), false); return; } _zm.setTimeVarying(true); for (var _zp = 0; _zp < _zn.length; _zp++) { var _zq = new Time(); _zq.ticks = String(Math.round(_zg + _zn[_zp][0] * _z4)); _zm.addKey(_zq); _zm.setValueAtKey(_zq, _zo(_zn[_zp]), _zp === _zn.length - 1); } }
_zh(_ze.properties[0], _yw.V, function (_zr) { return _zr[1]; }); _zh(_zf.properties[0], _yw.P, function (_zs) { return [_zs[1], _zs[2]]; });
try { var _zi = _yy.getSelection(); for (_yz = 0; _zi && _yz < _zi.length; _yz++) _zi[_yz].setSelected(false, false); _yx.setSelected(false, true); } catch (_zt) {}
return "OK:" + _zb + "/" + _yx.start.ticks;
} catch (_zu) { try { if (_yx) _yx.remove(false, false); } catch (_zv) {} return "ERR:" + _zu.toString() + " (ligne " + _zu.line + ")"; }
}
function lumEnleve() {
try {
var _zw = app.project.activeSequence, _zx = 0, _zy, _zz, _100; if (!_zw) return "ERR:Ouvre une séquence d'abord."; var _101 = Number(_zw.getPlayerPosition().ticks);
for (_zy = _zw.videoTracks.numTracks - 1; _zy >= 0; _zy--) for (_zz = _zw.videoTracks[_zy].clips.numItems - 1; _zz >= 0; _zz--) { _100 = _zw.videoTracks[_zy].clips[_zz]; if (lumEst(_100) && _100.isSelected()) { _100.remove(false, false); _zx++; } }
for (_zy = _zw.videoTracks.numTracks - 1; _zy >= 0 && !_zx; _zy--) for (_zz = 0; _zz < _zw.videoTracks[_zy].clips.numItems; _zz++) { _100 = _zw.videoTracks[_zy].clips[_zz]; if (lumEst(_100) && Number(_100.start.ticks) <= _101 && Number(_100.end.ticks) > _101) { _100.remove(false, false); _zx++; break; } }
return "OK:" + _zx;
} catch (_102) { return "ERR:" + _102.toString(); }
}
function cbCouleur(_103) { try { var _104 = _103.getColorValue(); return !!_104 && _104.length === 4; } catch (_105) { return false; } }
function cbPlan(_106, _107, _108) {
var _109 = { p: _107, s: String(_106.start.ticks), nom: _106.name, P: [] }, _10a, _10b, _10c, _10d, _10e, _10f, _10g, _10h = 1, _10i = false; try { _10h = Math.abs(_106.getSpeed()) || 1; _10i = !!_106.isSpeedReversed(); } catch (_10j) {}
_109.v = _10h; _109.tete = String(Math.round(Number(_106.inPoint.ticks) + _10h * (_10i ? Number(_106.end.ticks) - _108 : _108 - Number(_106.start.ticks))));
for (_10a = 0; _10a < _106.components.numItems; _10a++) for (_10b = 0; _10b < _106.components[_10a].properties.numItems; _10b++) {
_10e = _106.components[_10a].properties[_10b]; try { if (!_10e.isTimeVarying()) continue; _10d = _10e.getKeys(); if (!_10d || _10d.length < 2) continue; if (cbCouleur(_10e)) continue; _10g = []; for (_10c = 0; _10c < _10d.length && _10g; _10c++) { _10f = _10e.getValueAtKey(_10d[_10c]); if (typeof _10f === "number") _10g.push([String(_10d[_10c].ticks), _10f]); else if (_10f && _10f.length === 2 && typeof _10f[0] === "number") _10g.push([String(_10d[_10c].ticks), [_10f[0], _10f[1]]]); else _10g = null; } if (_10g) _109.P.push({ c: _10a, i: _10b, m: _106.components[_10a].matchName, n: _10e.displayName, K: _10g }); } catch (_10k) {}
}
return _109;
}
function cbNous(_10l) { return rtEstRed(_10l) || lumEst(_10l) || poEst(_10l) || /^3D( ·| FOND)/.test(_10l.name); }
function cbLit() {
try {
var _10m = app.project.activeSequence, _10n = [], _10o, _10p, _10q, _10r, _10s = 0; if (!_10m) return rtJson({ err: "Ouvre une séquence d'abord." }); var _10t = Number(_10m.getPlayerPosition().ticks);
for (_10o = 0; _10o < _10m.videoTracks.numTracks; _10o++) for (_10p = 0; _10p < _10m.videoTracks[_10o].clips.numItems && _10n.length < 40; _10p++) { _10q = _10m.videoTracks[_10o].clips[_10p]; if (_10q.isSelected() && !cbNous(_10q)) { _10s++; _10r = cbPlan(_10q, _10o, _10t); if (_10r.P.length) _10n.push(_10r); } }
for (_10o = _10m.videoTracks.numTracks - 1; _10o >= 0 && !_10s && !_10n.length; _10o--) if (!_10m.videoTracks[_10o].isMuted()) for (_10p = 0; _10p < _10m.videoTracks[_10o].clips.numItems; _10p++) { _10q = _10m.videoTracks[_10o].clips[_10p]; if (Number(_10q.start.ticks) <= _10t && Number(_10q.end.ticks) > _10t && !cbNous(_10q) && !rtOff(_10q)) { _10r = cbPlan(_10q, _10o, _10t); if (_10r.P.length) { _10n.push(_10r); break; } } }
return rtJson({ id: _10m.sequenceID, im: Number(_10m.timebase), choix: _10s, L: _10n });
} catch (_10u) { return rtJson({ err: _10u.toString() + " (ligne " + _10u.line + ")" }); }
}
function cbPose(_10v) {
try {
var _10w = app.project.activeSequence; if (!_10w || _10w.sequenceID !== _10v.id) return "ERR:La séquence a changé."; var _10x = _10w.videoTracks[_10v.p].clips, _10y = null, _10z, _110, _111 = 0; for (_10z = 0; _10z < _10x.numItems; _10z++) if (String(_10x[_10z].start.ticks) === String(_10v.s)) _10y = _10x[_10z];
var _112 = _10y && _10y.components[_10v.c]; if (!_112 || _112.matchName !== _10v.m) return "ERR:Le plan a changé, recommence."; var _113 = _112.properties[_10v.i], _114 = Number(_10w.timebase) / 4;
function _115(_11f) { var _11g = new Time(); _11g.ticks = String(Math.round(_11f)); return _11g; }
var _116 = _113.getKeys(), _117 = []; for (_110 = 0; _110 < _116.length; _110++) _117.push(Number(_116[_110].ticks));
try {
for (_10z = 0; _10z < _10v.S.length; _10z++) { var _118 = _10v.S[_10z], _119 = Number(_118[0]), _11a = Number(_118[1]), _11b = false; for (_110 = 0; _110 < _117.length; _110++) if (_117[_110] > _119 + _114 && _117[_110] < _11a - _114) { _11b = true; break; } if (_11b) _113.removeKeyRange(_115(_119 + _114), _115(_11a - _114), false); for (_110 = 0; _110 < _118[2].length; _110++) { var _11c = _115(_118[2][_110][0]); _113.addKey(_11c); _113.setValueAtKey(_11c, _118[2][_110][1], false); _111++; } }
} catch (_11h) {
for (_110 = 0; _110 <= _10z && _110 < _10v.S.length; _110++) try { _113.removeKeyRange(_115(Number(_10v.S[_110][0]) + _114), _115(Number(_10v.S[_110][1]) - _114), false); } catch (_11i) {} throw _11h;
}
_116 = _113.getKeys(); _113.setValueAtKey(_116[0], _113.getValueAtKey(_116[0]), true); var _11d = []; for (_110 = 0; _110 < _116.length; _110++) { var _11e = _113.getValueAtKey(_116[_110]); _11d.push([String(_116[_110].ticks), typeof _11e === "number" ? _11e : [_11e[0], _11e[1]]]); } return "OK:" + rtJson(_11d);
} catch (_11j) { return "ERR:" + _11j.toString() + " (ligne " + _11j.line + ")"; }
}
var D3_NOM = "3D · ", D3_FOND = "3D FOND";
function d3Est(_11k) { return _11k.name.indexOf(D3_NOM) === 0 || _11k.name.indexOf(D3_FOND) === 0; }
function d3Sous(_11l) {
var _11m = Number(_11l.getPlayerPosition().ticks), _11n, _11o, _11p, _11q, _11r = null, _11s = null;
for (_11q = 0; _11q < 2 && !_11r; _11q++) for (_11n = _11l.videoTracks.numTracks - 1; _11n >= 0 && !_11r; _11n--) for (_11o = 0; _11o < _11l.videoTracks[_11n].clips.numItems; _11o++) { _11p = _11l.videoTracks[_11n].clips[_11o]; if (_11p.name.indexOf(D3_NOM) === 0 && (_11q ? Number(_11p.start.ticks) <= _11m && Number(_11p.end.ticks) > _11m : _11p.isSelected())) { _11r = { c: _11p, p: _11n }; break; } }
for (_11n = _11l.videoTracks.numTracks - 1, _11q = null; _11n >= 0 && !_11q; _11n--) for (_11o = 0; _11o < _11l.videoTracks[_11n].clips.numItems; _11o++) { _11p = _11l.videoTracks[_11n].clips[_11o]; if (_11p.name.indexOf(D3_FOND) === 0 && _11p.isSelected()) { _11q = _11p; break; } }
if (_11q && !(_11r && _11r.c.isSelected())) for (_11n = 0; _11n < _11l.videoTracks.numTracks; _11n++) for (_11o = 0; _11o < _11l.videoTracks[_11n].clips.numItems; _11o++) { _11p = _11l.videoTracks[_11n].clips[_11o]; if (_11p.name.indexOf(D3_NOM) === 0 && String(_11p.start.ticks) === String(_11q.start.ticks)) _11r = { c: _11p, p: _11n }; }
if (!_11r) return null;
var _11t = [_11r.c], _11u = /\((\d+)\/(\d+)\)$/.exec(_11r.c.name), _11v = true, _11w = _11l.videoTracks[_11r.p].clips, _11x;
while (_11u && _11v) { _11v = false; for (_11o = 0; _11o < _11w.numItems; _11o++) { _11p = _11w[_11o]; _11x = /\((\d+)\/(\d+)\)$/.exec(_11p.name); if (!_11x || _11x[2] !== _11u[2] || _11p.name.indexOf(D3_NOM) !== 0) continue; if (String(_11p.end.ticks) === String(_11t[0].start.ticks) && Number(_11x[1]) === Number(/\((\d+)\//.exec(_11t[0].name)[1]) - 1) { _11t.unshift(_11p); _11v = true; } else if (String(_11p.start.ticks) === String(_11t[_11t.length - 1].end.ticks) && Number(_11x[1]) === Number(/\((\d+)\//.exec(_11t[_11t.length - 1].name)[1]) + 1) { _11t.push(_11p); _11v = true; } } }
for (_11n = _11r.p - 1; _11n >= 0 && !_11s; _11n--) for (_11o = 0; _11o < _11l.videoTracks[_11n].clips.numItems; _11o++) { _11p = _11l.videoTracks[_11n].clips[_11o]; if (_11p.name.indexOf(D3_FOND) === 0 && String(_11p.start.ticks) === String(_11t[0].start.ticks)) { _11s = { c: _11p, p: _11n }; break; } }
return { o: { c: _11t[0], p: _11r.p }, f: _11s, S: _11t };
}
function d3Info() {
try {
var _11y = app.project.activeSequence; if (!_11y) return rtJson({ err: "Ouvre une séquence d'abord." }); var _11z = "", _120 = d3Sous(_11y); try { _11z = new File(app.project.path).parent.fsName; } catch (_121) {}
return rtJson({ id: _11y.sequenceID, w: Number(_11y.frameSizeHorizontal), h: Number(_11y.frameSizeVertical), fps: RT_TICKS / Number(_11y.timebase), dossier: _11z, sur: _120 ? _120.o.c.name : "", vs: _120 ? String(_120.o.c.start.ticks) : "", pos: String(_11y.getPlayerPosition().ticks), modele: !!rtModele(_11y) });
} catch (_122) { return rtJson({ err: _122.toString() + " (ligne " + _122.line + ")" }); }
}
function d3Suit(_123) {
try {
var _124 = app.project.activeSequence, _125, _126 = null, _127, _128; if (!_124) return "NON"; try { _125 = _124.getSelection(); if (_125 && _125.length) _126 = _125[0]; } catch (_129) {}
_127 = _124.sequenceID + "|" + _124.getPlayerPosition().ticks + "|" + (_126 ? _126.nodeId + "|" + _126.start.ticks + "|" + _125.length : ""); if (_127 === _123) return "=";
_128 = d3Sous(_124); return rtJson({ cle: _127, seq: _124.sequenceID, pos: _124.getPlayerPosition().seconds, im: Number(_124.timebase) / RT_TICKS, sur: _128 ? { id: String(_128.S[0].nodeId), nom: _128.S[0].name, t0: _128.S[0].start.seconds, choisi: !!(_126 && d3Est(_126)) } : null });
} catch (_12a) { return "NON"; }
}
function d3Audio(_12b, _12c) {
try {
var _12d = app.project.activeSequence, _12e = [], _12f = {}, _12g, _12h, _12i, _12j, _12k, _12l; for (_12g = 0; _12g < _12d.audioTracks.numTracks; _12g++) { if (_12d.audioTracks[_12g].isMuted()) continue;
for (_12h = 0; _12h < _12d.audioTracks[_12g].clips.numItems; _12h++) { _12i = _12d.audioTracks[_12g].clips[_12h]; if (_12i.start.seconds >= _12c || _12i.end.seconds <= _12b || rtOff(_12i)) continue; _12j = ""; try { _12j = String(_12i.projectItem.getMediaPath()); } catch (_12m) {} if (!_12j) continue; _12k = _12j + "|" + _12i.start.ticks; if (_12f[_12k]) continue; _12f[_12k] = 1; _12l = 1; try { _12l = Number(_12i.getSpeed()) || 1; } catch (_12n) {} _12e.push({ f: _12j, a: _12i.start.seconds, b: _12i.end.seconds, e: _12i.inPoint.seconds, v: _12l }); } }
return rtJson({ L: _12e });
} catch (_12o) { return "ERR:" + _12o.toString(); }
}
function d3Retire(_12p) { for (var _12q = _12p.S.length - 1; _12q >= 0; _12q--) _12p.S[_12q].remove(false, false); if (_12p.f) _12p.f.c.remove(false, false); }
function d3Item(_12r) {
var _12s = app.project.rootItem, _12t = null, _12u, _12v = new File(_12r).fsName; for (_12u = 0; _12u < _12s.children.numItems; _12u++) if (_12s.children[_12u].name === "RED 3D" && _12s.children[_12u].type === 2) _12t = _12s.children[_12u];
if (!_12t) _12t = _12s.createBin("RED 3D");
function _12w() { for (var _12y = _12t.children.numItems - 1; _12y >= 0; _12y--) try { if (new File(_12t.children[_12y].getMediaPath()).fsName === _12v) return _12t.children[_12y]; } catch (_12z) {} return null; }
var _12x = _12w(); if (_12x) return _12x; if (!new File(_12r).exists) return null; app.project.importFiles([_12v], true, _12t, false); return _12w();
}
function d3Vue(_130) {
var _131 = app.project.activeSequence, _132 = null, _133 = "OK"; if (!_131) return "ERR:Ouvre une séquence d'abord.";
try {
var _134 = Number(_131.timebase), _135 = Number(_131.getPlayerPosition().ticks), _136, _137, _138, _139 = [], _13a, _13b, _13c, _13d;
for (_136 = 0; _136 < _131.videoTracks.numTracks; _136++) for (_137 = 0; _137 < _131.videoTracks[_136].clips.numItems; _137++) { _138 = _131.videoTracks[_136].clips[_137]; if (d3Est(_138) && !rtOff(_138)) _139.push([Number(_138.start.ticks), Number(_138.end.ticks)]); }
function _13e(_13f) { for (var _13g = 0; _13g < _139.length; _13g++) if (_139[_13g][0] <= _13f && _139[_13g][1] > _13f) return _139[_13g]; return null; }
for (_13b = 0; _13b < 2; _13b++) { _13a = _135; _13c = 0; while ((_13d = _13e(_13a)) && _13c++ < 200) _13a = _13b ? _13d[1] : _13d[0] - _134; if (_13a >= 0 && _13a < Number(_131.end) && !_13e(_13a)) break; _13a = _135; }
app.enableQE(); if (_13a !== _135) { _132 = _131.getPlayerPosition().ticks; _131.setPlayerPosition(String(_13a)); }
lumPhoto(_130);
} catch (_13h) { _133 = "ERR:" + _13h.toString(); }
if (_132 !== null) _131.setPlayerPosition(_132);
return _133;
}
function d3Pistes(_13i, _13j, _13k, _13l) {
var _13m = Number(_13i.timebase), _13n = -1, _13o = [], _13p, _13q, _13r;
for (_13p = 0; _13p < _13i.videoTracks.numTracks; _13p++) for (_13q = 0; _13q < _13i.videoTracks[_13p].clips.numItems; _13q++) { _13r = _13i.videoTracks[_13p].clips[_13q]; if (Number(_13r.start.ticks) < _13k - _13m / 2 && Number(_13r.end.ticks) > _13j + _13m / 2) _13n = _13p; }
for (_13p = _13n + 1; _13p < _13i.videoTracks.numTracks && _13o.length < _13l; _13p++) if (!_13i.videoTracks[_13p].isLocked() && !_13i.videoTracks[_13p].isMuted()) _13o.push(_13p);
while (_13o.length < _13l) { app.enableQE(); var _13s = _13i.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _13s, 0); if (_13i.videoTracks.numTracks <= _13s) return null; _13o.push(_13s); }
return _13o;
}
function d3Scene(_13t) {
var _13u = null, _13v;
try {
var _13w = app.project.activeSequence, _13x, _13y; if (!_13w || _13w.sequenceID !== _13t.id) return "ERR:La séquence a changé."; var _13z = d3Item(_13t.fo); if (!_13z) return "ERR:Fichier de la scène introuvable.";
var _140 = Number(_13w.timebase), _141 = Math.round(Number(_13w.getPlayerPosition().ticks) / _140) - _13t.avance, _142 = _141 * _140, _143, _144, _145, _146, _147;
if (_13t.remplace) { _13y = d3Sous(_13w); if (!_13y) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; _142 = Number(_13y.o.c.start.ticks); }
else if (_141 < 0) return "ERR:Il manque " + (-_141) + " images avant la tête de lecture : décale ton montage, ou choisis « Début ici ».";
if (_13y) d3Retire(_13y);
_143 = _142 + _13t.n * _140; _144 = d3Pistes(_13w, _142, _143, 1); if (!_144) return "ERR:Ajoute une piste vidéo libre au-dessus."; _145 = _13w.videoTracks[_144[0]];
_13z.setInPoint(0, 4); _13z.setOutPoint((_13t.n * _140 - _140 / 4) / RT_TICKS, 4); _145.overwriteClip(_13z, rtT(_142)); for (_13v = 0; _13v < _145.clips.numItems; _13v++) if (Math.abs(Number(_145.clips[_13v].start.ticks) - _142) < _140 / 2) _13u = _145.clips[_13v];
if (!_13u) return "ERR:Scène non posée."; _13u.end = rtT(_143); if (Math.abs(Number(_13u.end.ticks) - _143) > _140) throw new Error("Longueur refusée par Premiere."); _13u.name = D3_NOM + _13t.nom;
if (_13t.fondu > 0) { _146 = _13u.components[0].properties[0]; _146.setTimeVarying(true); for (_13v = 0; _13v < 2; _13v++) { _147 = new Time(); _147.ticks = String(Math.round(Number(_13u.inPoint.ticks) + (_13v ? _13t.n - 1 : Math.max(0, _13t.n - 1 - _13t.fondu)) * _140)); _146.addKey(_147); _146.setValueAtKey(_147, _13v ? 0 : 100, false); } }
try { var _148 = _13w.getSelection(); for (_13x = 0; _148 && _13x < _148.length; _13x++) _148[_13x].setSelected(false, false); } catch (_149) {} _13u.components[1].properties[1].setValue(_13t.ech, true);
return "OK:" + _144[0];
} catch (_14a) { if (_13u) try { _13u.remove(false, false); } catch (_14b) {} return "ERR:" + _14a.toString() + " (ligne " + _14a.line + ")"; }
}
function d3Pose(_14c) {
var _14d = [];
try {
var _14e = app.project.activeSequence, _14f, _14g, _14h; if (!_14e || _14e.sequenceID !== _14c.id) return "ERR:La séquence a changé.";
var _14i, _14j, _14k = _14c.ff ? d3Item(_14c.ff) : (_14c.deco ? rtModele(_14e) : null); for (_14f = 0; _14f < _14c.L.length; _14f++) if (!(_14c.L[_14f].it = d3Item(_14c.L[_14f].fo))) return "ERR:Fichier de l'objet introuvable : " + _14c.L[_14f].nom; if (_14c.ff && !_14k) return "ERR:Fichier du fond introuvable."; if (_14c.deco && !_14k) return "ERR:Calque modèle absent."; if (_14c.deco) rtRepere(_14k);
var _14l = Number(_14e.timebase), _14m = RT_TICKS, _14n = Math.round(Number(_14c.pos || _14e.getPlayerPosition().ticks) / _14l) * _14l, _14o = _14c.n, _14p = null, _14q = [], _14r = [];
if (_14c.remplace) { var _14s = d3Sous(_14e); if (!_14s) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; if (_14c.vs && String(_14s.o.c.start.ticks) !== _14c.vs) return "ERR:La tête de lecture ou la sélection a changé : remets-toi sur l'objet et recommence."; _14n = Number(_14s.o.c.start.ticks); try { _14p = _14s.o.c.components[1].properties[0].isTimeVarying() ? null : _14s.o.c.components[1].properties[0].getValue(); } catch (_15d) {} d3Retire(_14s); }
var _14t = _14n + _14o * _14l;
var _14u = _14k ? 2 : 1; _14q = d3Pistes(_14e, _14n, _14t, _14u); if (!_14q) return "ERR:Ajoute une piste vidéo libre au-dessus.";
function _14v(_15e, _15f, _15g, _15h, _15i, _15j) {
var _15k = _14n + _15i * _14l, _15l; _15l = _15k + _15j * _14l;
_15e.setInPoint(_15h, 4); _15e.setOutPoint(_15h + (_15j * _14l - _14l / 4) / _14m, 4); var _15m = _14e.videoTracks[_15f], _15n = null, _15o; _15m.overwriteClip(_15e, rtT(_15k)); for (_15o = 0; _15o < _15m.clips.numItems; _15o++) if (Math.abs(Number(_15m.clips[_15o].start.ticks) - _15k) < _14l / 2) _15n = _15m.clips[_15o];
if (!_15n) throw new Error("Objet non posé."); _14d.push(_15n); _15n.end = rtT(_15l); if (Math.abs(Number(_15n.end.ticks) - _15l) > _14l) throw new Error("Longueur refusée par Premiere."); _15n.name = _15g; return _15n;
}
function _14w(_15p, _15q, _15r) { var _15s = coEffet(RT_FX[_15r][1]), _15t = _15s ? coPoseFx(_15p, _15q, _15s) : null; if (!_15t || _15t.matchName !== RT_FX[_15r][0]) { _14r.push(RT_FX[_15r][1][0]); return null; } return _15t; }
function _14x(_15u) { for (var _15v = 1; _15v < _14j.length; _15v++) if (Math.abs(_14j[_15v][_15u] - _14j[0][_15u]) > 1e-3) return true; return false; }
function _14y(_15w, _15x, _15y, _15z) {
var _160 = Number(_15x.inPoint.ticks), _161, _162, _163 = false; for (_161 = 0; _161 < _15y.length; _161++) if (_14x(_15y[_161])) _163 = true; if (!_163) { _15w.setValue(_15z(_14j[0]), false); return; }
_15w.setTimeVarying(true); for (_161 = 0; _161 < _14j.length; _161++) { _162 = new Time(); _162.ticks = String(Math.round(_160 + _14j[_161][0] * _14l)); _15w.addKey(_162); _15w.setValueAtKey(_162, _15z(_14j[_161]), false); }
}
function _14z(_164, _165) { if (!_14x(6) && !(_14j[0][6] > 0)) return; var _166 = _14w(_164, _165, "teinte"); if (!_166) return; _166.properties[0].setColorValue(255, 255, 255, 255, false); _166.properties[1].setColorValue(255, 255, 255, 255, false); _14y(_166.properties[2], _164, [6], function (_167) { return _167[6]; }); }
if (_14c.deco) {
var _150 = _14v(_14k, _14q[0], D3_FOND, RT_REPERE, 0, _14o), _151;
function _152(_168, _169) { var _16a = Number(_150.inPoint.ticks), _16b = _14c.deco.K, _16c, _16d; if (_14o < 3) { _168.setValue(_169(1), false); return; } _168.setTimeVarying(true); for (_16c = 0; _16c < _16b.length; _16c++) { if (_16c && _16c < _16b.length - 1 && _16b[_16c - 1] === _16b[_16c] && _16b[_16c + 1] === _16b[_16c]) continue; _16d = new Time(); _16d.ticks = String(Math.round(_16a + _16c * _14l)); _168.addKey(_16d); _168.setValueAtKey(_16d, _169(_16b[_16c]), false); } }
if (_14c.deco.sombre > 0 && (_151 = _14w(_150, _14q[0], "niveaux"))) { _152(_151.properties[2], function (_16e) { return 16 * _16e * _14c.deco.sombre; }); _152(_151.properties[3], function (_16f) { return 255 - 239 * _16f * _14c.deco.sombre; }); }
if (_14c.deco.flou > 0 && (_151 = _14w(_150, _14q[0], "flou"))) { _151.properties[2].setValue(true, false); _152(_151.properties[0], function (_16g) { return _16g * _14c.deco.flou; }); }
} else if (_14k) { _14j = _14c.K; var _153 = _14v(_14k, _14q[0], D3_FOND, 0, 0, _14o), _154 = _153.components[1].properties[1], _155 = Number(_153.inPoint.ticks), _156, _157; _14z(_153, _14q[0]); if (_14o < 3) _154.setValue(_14c.echF * 1.04, false); else { _154.setTimeVarying(true); for (_156 = 0; _156 < 2; _156++) { _157 = new Time(); _157.ticks = String(Math.round(_155 + _156 * (_14o - 1) * _14l)); _154.addKey(_157); _154.setValueAtKey(_157, _14c.echF * (1.04 + _156 * 0.04 * _14o * _14l / _14m), false); } } }
var _158 = _14q[_14u - 1], _159, _15a;
for (_14i = 0; _14i < _14c.L.length; _14i++) {
_14j = _14c.L[_14i].K; _159 = _14v(_14c.L[_14i].it, _158, D3_NOM + _14c.L[_14i].nom, _14c.deb || 0, _14c.L[_14i].d, _14c.L[_14i].n); _159.components[1].properties[1].setValue(_14c.ech, false); if (_14p) try { _159.components[1].properties[0].setValue(_14p, false); } catch (_16h) {}
if (_14c.plein) { if (_15a = _14w(_159, _158, "teinte")) { _15a.properties[0].setColorValue(255, _14c.plein[0], _14c.plein[1], _14c.plein[2], false); _15a.properties[1].setColorValue(255, _14c.plein[0], _14c.plein[1], _14c.plein[2], false); _15a.properties[2].setValue(100, false); } }
else if (_14c.reflet > 0 && (_15a = _14w(_159, _158, "teinte"))) { _15a.properties[0].setColorValue(255, 0, 0, 0, false); _15a.properties[1].setColorValue(255, _14c.coul[0], _14c.coul[1], _14c.coul[2], false); _15a.properties[2].setValue(_14c.reflet, false); }
_14z(_159, _158);
if (_14x(7) && (_15a = _14w(_159, _158, "flou"))) _14y(_15a.properties[0], _159, [7], function (_16i) { return _16i[7]; });
if (_14c.ombre > 0 && (_15a = _14w(_159, _158, "ombre"))) { _15a.properties[0].setColorValue(255, 0, 0, 0, false); _15a.properties[1].setValue(_14c.ombre * 2.55, false); _15a.properties[2].setValue(180 - (_14c.miroir ? -1 : 1) * (_14c.angle || 0), false); _15a.properties[3].setValue(28, false); _15a.properties[4].setValue(60, false); }
if ((_14x(1) || _14x(2) || _14x(3) || _14x(4) || _14x(8) || Math.abs(_14j[0][8] - 1) > 0.001 || Math.abs(_14j[0][3] - 100) > 0.01 || Math.abs(_14j[0][4]) > 0.01 || _14j[0][1] || _14j[0][2] || _14c.miroir) && (_15a = _14w(_159, _158, "transfo"))) {
_15a.properties[0].setValue([0.5, 0.5], false); _15a.properties[2].setValue(false, false); _15a.properties[9].setValue(false, false); _15a.properties[10].setValue(200, false);
_14y(_15a.properties[1], _159, [1, 2], function (_16j) { return [0.5 + _16j[1], 0.5 + _16j[2]]; }); _14y(_15a.properties[3], _159, [3], function (_16k) { return Math.max(0.01, _16k[3]); }); _14y(_15a.properties[4], _159, [3, 8], function (_16l) { var _16m = _16l[3] * _16l[8] * (_14c.miroir ? -1 : 1); return Math.abs(_16m) < 0.01 ? 0.01 : _16m; }); _14y(_15a.properties[7], _159, [4], function (_16n) { return _16n[4]; });
}
if (_14x(5)) _14y(_159.components[0].properties[0], _159, [5], function (_16o) { return _16o[5]; });
}
try { var _15b = _14e.getSelection(); for (_14f = 0; _15b && _14f < _15b.length; _14f++) _15b[_14f].setSelected(false, false); } catch (_16p) {} _159.components[1].properties[1].setValue(_14c.ech, true);
for (_14f = _14r.length - 1; _14f > 0; _14f--) for (_14g = 0; _14g < _14f; _14g++) if (_14r[_14g] === _14r[_14f]) { _14r.splice(_14f, 1); break; } return "OK:" + _158 + "/" + _14r.join(", ");
} catch (_16q) { for (var _15c = 0; _15c < _14d.length; _15c++) try { _14d[_15c].remove(false, false); } catch (_16r) {} return "ERR:" + _16q.toString() + " (ligne " + _16q.line + ")"; }
}
function d3Enleve() {
try { var _16s = app.project.activeSequence; if (!_16s) return "ERR:Ouvre une séquence d'abord."; var _16t = d3Sous(_16s); if (!_16t) return "OK:0"; d3Retire(_16t); return "OK:" + _16t.S.length; } catch (_16u) { return "ERR:" + _16u.toString(); }
}
var PO_NOM = "PARTICULES · ", PO_OVE = "OVERLAY · ";
function poEst(_16v) { return _16v.name.indexOf(PO_NOM) === 0 || _16v.name.indexOf(PO_OVE) === 0; }
function poSous(_16w) {
var _16x = Number(_16w.getPlayerPosition().ticks), _16y = null, _16z, _170, _171, _172, _173, _174, _175 = true;
for (_16z = 0; _16z < 2 && !_16y; _16z++) for (_170 = _16w.videoTracks.numTracks - 1; _170 >= 0 && !_16y; _170--) for (_171 = 0; _171 < _16w.videoTracks[_170].clips.numItems; _171++) { _172 = _16w.videoTracks[_170].clips[_171]; if (poEst(_172) && (_16z ? Number(_172.start.ticks) <= _16x && Number(_172.end.ticks) > _16x : _172.isSelected())) { _16y = { c: _172, p: _170 }; break; } }
if (!_16y) return null; _174 = [_16y.c]; _173 = _16w.videoTracks[_16y.p].clips;
while (_175) { _175 = false; for (_171 = 0; _171 < _173.numItems; _171++) { _172 = _173[_171]; if (_172.name !== _16y.c.name || _172.projectItem.nodeId !== _16y.c.projectItem.nodeId) continue; if (String(_172.end.ticks) === String(_174[0].start.ticks)) { _174.unshift(_172); _175 = true; } else if (String(_172.start.ticks) === String(_174[_174.length - 1].end.ticks)) { _174.push(_172); _175 = true; } } }
return { S: _174, p: _16y.p };
}
function poIci() {
try { var _176 = app.project.activeSequence, _177 = Number(_176.getPlayerPosition().ticks), _178 = "OK:", _179, _17a, _17b; for (_179 = 0; _179 < _176.videoTracks.numTracks; _179++) for (_17a = 0; _17a < _176.videoTracks[_179].clips.numItems; _17a++) { _17b = _176.videoTracks[_179].clips[_17a]; if (Number(_17b.start.ticks) <= _177 && Number(_17b.end.ticks) > _177 && !rtOff(_17b)) { if (lumEst(_17b)) _178 += "L"; else if (poEst(_17b)) _178 += "P"; } } return _178; } catch (_17c) { return "OK:"; }
}
function poInfo() {
try {
var _17d = app.project.activeSequence, _17e, _17f = ""; if (!_17d) return "NON"; _17e = poSous(_17d); if (!_17e) return "RIEN"; try { _17f = new File(_17e.S[0].projectItem.getMediaPath()).name; } catch (_17g) {}
return rtJson({ nom: _17e.S[0].name, f: decodeURIComponent(_17f), s: String(_17e.S[0].start.ticks), e: String(_17e.S[_17e.S.length - 1].end.ticks), op: Number(_17e.S[0].components[0].properties[0].getValue()) });
} catch (_17h) { return "NON"; }
}
function poItem(_17i, _17j, _17k) {
var _17l = app.project.rootItem, _17m = null, _17n, _17o = new File(_17i).fsName, _17p, _17q, _17r = _17j ? "RED PARTICULES" : "RED OVERLAYS"; for (_17n = 0; _17n < _17l.children.numItems; _17n++) if (_17l.children[_17n].name === _17r && _17l.children[_17n].type === 2) _17m = _17l.children[_17n];
if (!_17m) _17m = _17l.createBin(_17r);
function _17s() { for (var _17t = _17m.children.numItems - 1; _17t >= 0; _17t--) try { if (new File(_17m.children[_17t].getMediaPath()).fsName === _17o) return _17m.children[_17t]; } catch (_17u) {} return null; }
_17p = _17s(); if (_17p) return _17p; if (!new File(_17i).exists) return null; app.project.importFiles([_17o], true, _17m, !!_17j); _17p = _17s(); if (!_17p) return null;
if (_17j) { _17q = _17p.getFootageInterpretation(); if (Math.abs(_17q.frameRate - _17k) > 0.0005) { _17q.frameRate = _17k; _17p.setFootageInterpretation(_17q); } }
try { _17p.setScaleToFrameSize(); } catch (_17v) {}
return _17p;
}
function poPose(_17w) {
var _17x = [], _17y, _17z = "";
try {
var _180 = app.project.activeSequence, _181, _182, _183, _184, _185, _186, _187, _188, _189, _18a, _18b, _18c; if (!_180 || _180.sequenceID !== _17w.id) return "ERR:La séquence a changé."; _182 = Number(_180.timebase);
_18a = poItem(_17w.f, _17w.suite, RT_TICKS / _182); if (!_18a) return "ERR:Fichier introuvable."; _183 = Number(_17w.s); _184 = Number(_17w.e);
if (_17w.suite) _186 = _17w.n; else { try { _18a.clearInPoint(); _18a.clearOutPoint(); } catch (_18e) {} _186 = Math.floor((_18a.getOutPoint().seconds - _18a.getInPoint().seconds) * RT_TICKS / _182 + 0.01); } if (!(_186 > 0)) return "ERR:Durée du fichier illisible.";
if ((_184 - _183) / _182 / _186 > 60) return "ERR:Trop long à remplir avec ce fichier : choisis un plan plus court.";
if (_17w.remplace) { _181 = poSous(_180); if (!_181) return "ERR:Mets la tête de lecture sur un calque déjà posé."; if (_17w.vs && (String(_181.S[0].start.ticks) !== _17w.vs || String(_181.S[_181.S.length - 1].end.ticks) !== _17w.ve)) return "ERR:La tête de lecture ou la sélection a changé : remets-toi sur le calque et recommence."; _187 = _181.p; _188 = _180.videoTracks[_187]; _18c = _188.isLocked(); for (_189 = 0; _189 < _188.clips.numItems; _189++) if (Number(_188.clips[_189].start.ticks) < _184 - _182 / 2 && Number(_188.clips[_189].end.ticks) > _183 + _182 / 2) { for (_185 = 0, _17y = false; _185 < _181.S.length; _185++) if (_181.S[_185].nodeId === _188.clips[_189].nodeId) _17y = true; if (!_17y) _18c = true; } _17y = null;
for (_189 = _181.S.length - 1; _189 >= 0; _189--) _181.S[_189].remove(false, false); _17z = " L'ancien a été retiré : fais Ctrl+Z pour le retrouver."; if (_18c) { _187 = d3Pistes(_180, _183, _184, 1); if (!_187) return "ERR:Ajoute une piste vidéo libre au-dessus." + _17z; _187 = _187[0]; } }
else { _187 = d3Pistes(_180, _183, _184, 1); if (!_187) return "ERR:Ajoute une piste vidéo libre au-dessus."; _187 = _187[0]; }
_188 = _180.videoTracks[_187]; try { var _18d = _180.getSelection(); for (_189 = 0; _18d && _189 < _18d.length; _189++) _18d[_189].setSelected(false, false); } catch (_18f) {}
for (_185 = _183; _185 < _184 - _182 / 2; _185 += _186 * _182) {
_18b = Math.min(_184, _185 + _186 * _182); _18a.setInPoint(0, 4); _18a.setOutPoint((_18b - _185 - _182 / 4) / RT_TICKS, 4); _188.overwriteClip(_18a, rtT(_185)); _17y = null; for (_189 = 0; _189 < _188.clips.numItems; _189++) if (Math.abs(Number(_188.clips[_189].start.ticks) - _185) < _182 / 2) _17y = _188.clips[_189];
if (!_17y) throw new Error("Calque non posé."); _17x.push(_17y); _17y.end = rtT(_18b); if (Math.abs(Number(_17y.end.ticks) - _18b) > _182) throw new Error("Longueur refusée par Premiere.");
_17y.name = (_17w.suite ? PO_NOM : PO_OVE) + _17w.nom; _17y.components[0].properties[1].setValue(_17w.fus, false); _17y.components[0].properties[0].setValue(_17w.op, false); _17y.components[1].properties[1].setValue(_17w.ech, _18b >= _184 - _182 / 2);
}
return "OK:" + _187 + "/" + _17x.length;
} catch (_18g) { for (_18c = 0; _18c < _17x.length; _18c++) try { _17x[_18c].remove(false, false); } catch (_18h) {} return "ERR:" + _18g.toString() + " (ligne " + _18g.line + ")." + _17z; }
}
function poEnleve() { try { var _18i = app.project.activeSequence, _18j, _18k; if (!_18i) return "ERR:Ouvre une séquence d'abord."; _18j = poSous(_18i); if (!_18j) return "OK:0"; for (_18k = _18j.S.length - 1; _18k >= 0; _18k--) _18j.S[_18k].remove(false, false); return "OK:1"; } catch (_18l) { return "ERR:" + _18l.toString(); } }
function mirInfo() {
try {
var _18m = [], _18n = ""; try { _18n = new File(app.project.path).parent.fsName; } catch (_18p) {}
function _18o(_18q) { for (var _18r = 0; _18r < _18q.children.numItems; _18r++) { var _18s = _18q.children[_18r]; if (_18s.type === 2) _18o(_18s); else if (_18s.type === 1) try { var _18t = _18s.getMediaPath(); if (_18t && _18m.length < 5000) _18m.push(String(_18t)); } catch (_18u) {} } }
_18o(app.project.rootItem); return rtJson({ dossier: _18n, medias: _18m });
} catch (_18v) { return rtJson({ err: _18v.toString() }); }
}
function mirImporte(_18w) {
try {
var _18x = app.project.rootItem, _18y = null, _18z, _190 = {}, _191 = null, _192 = app.project.sequences, _193 = 0; for (_18z = 0; _18z < _192.numSequences; _18z++) _190[_192[_18z].sequenceID] = 1;
for (_18z = 0; _18z < _18x.children.numItems; _18z++) if (_18x.children[_18z].name === "MIROIR" && _18x.children[_18z].type === 2) _18y = _18x.children[_18z]; if (!_18y) _18y = _18x.createBin("MIROIR");
app.project.importFiles([new File(_18w).fsName], true, _18y, false); _192 = app.project.sequences; for (_18z = 0; _18z < _192.numSequences; _18z++) if (!_190[_192[_18z].sequenceID]) _191 = _192[_18z];
if (!_191) return "ERR:Premiere n'a pas créé la séquence."; app.project.openSequence(_191.sequenceID); var _194 = 0, _195, _196;
for (_195 = 0; _195 < _191.videoTracks.numTracks; _195++) for (_196 = 0; _196 < _191.videoTracks[_195].clips.numItems; _196++) { _194++; try { if (_191.videoTracks[_195].clips[_196].projectItem.isOffline()) _193++; } catch (_197) {} }
return "OK:" + _194 + "/" + _193 + "/" + _191.name;
} catch (_198) { return "ERR:" + _198.toString() + " (ligne " + _198.line + ")"; }
}
function macInfos() {
try {
var _199 = app.project.activeSequence, _19a = [], _19b = [], _19c, _19d, _19e, _19f, _19g, _19h, _19i; if (!_199) return "ERR:Ouvre d'abord une séquence.";
for (_19g = 0; _19g < 2; _19g++) { _19f = _19g ? _199.audioTracks : _199.videoTracks; for (_19c = 0; _19c < _19f.numTracks; _19c++) for (_19d = 0; _19d < _19f[_19c].clips.numItems; _19d++) { if (_19a.length >= 1500) break; _19e = _19f[_19c].clips[_19d]; _19a.push([(_19g ? "A" : "V") + (_19c + 1), _19e.name, Math.round(_19e.start.seconds * 1000) / 1000, Math.round(_19e.end.seconds * 1000) / 1000, Math.round(_19e.inPoint.seconds * 1000) / 1000]); } }
try { _19h = _199.markers.getFirstMarker(); _19i = 0; while (_19h && _19i++ < 300) { _19b.push([Math.round(_19h.start.seconds * 1000) / 1000, _19h.name, _19h.comments]); _19h = _199.markers.getNextMarker(_19h); } } catch (_19j) {}
return rtJson({ projet: app.project.name, sequence: _199.name, id: _199.sequenceID, l: Number(_199.frameSizeHorizontal), h: Number(_199.frameSizeVertical), fps: RT_TICKS / Number(_199.timebase), tete: _199.getPlayerPosition().seconds, fin: Number(_199.end) / RT_TICKS, entree: Number(_199.getInPoint()), sortie: Number(_199.getOutPoint()), plans: _19a, marqueurs: _19b });
} catch (_19k) { return "ERR:" + _19k.toString() + " (ligne " + _19k.line + ")"; }
}
function macImage(_19l, _19m) {
var _19n = app.project.activeSequence, _19o, _19p = "OK"; if (!_19n) return "ERR:Ouvre d'abord une séquence."; _19o = _19n.getPlayerPosition().ticks;
try { app.enableQE(); if (_19l >= 0) _19n.setPlayerPosition(String(Math.round(_19l * RT_TICKS / Number(_19n.timebase)) * Number(_19n.timebase))); lumPhoto(_19m, true); } catch (_19q) { _19p = "ERR:" + _19q.toString(); }
if (_19l >= 0) _19n.setPlayerPosition(_19o);
return _19p;
}
function macVideo(_19r, _19s, _19t) {
var _19u = app.project.activeSequence, _19v = "ERR:Export impossible.", _19w = ["High Quality 720 HD.epr", "YouTube 720p HD.epr", "Vimeo 720p HD.epr", "02 - Match Source - Low bitrate.epr"], _19x, _19y, _19z, _1a0 = null, _1a1, _1a2, _1a3, _1a4; if (!_19u) return "ERR:Ouvre d'abord une séquence.";
_1a4 = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""); _19x = [_1a4 + "/MediaIO", _1a4 + "/Contents/MediaIO", _1a4.replace(/\/[^\/]*$/, "") + "/MediaIO", _1a4.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"];
for (_19y = 0; _19y < _19x.length && !_1a0; _19y++) for (_19z = 0; _19z < _19w.length && !_1a0; _19z++) { _1a1 = new File(_19x[_19y] + "/systempresets/4E49434B_48323634/" + _19w[_19z]); if (_1a1.exists) _1a0 = _1a1.fsName; }
if (!_1a0) return "ERR:Préréglage d'export introuvable (" + _1a4 + ")";
_1a2 = Number(_19u.getInPoint()); _1a3 = Number(_19u.getOutPoint());
try { _19u.setInPoint(rtPile(_19r)); _19u.setOutPoint(rtPile(_19s)); _1a1 = new File(_19t); _19v = _19u.exportAsMediaDirect(_1a1.fsName, _1a0, 1); _19v = _1a1.exists && _1a1.length > 1000 ? "OK" : "ERR:Premiere n'a pas exporté le passage : " + _19v; } catch (_1a5) { _19v = "ERR:" + _1a5.toString(); }
try { _19u.setInPoint(rtPile(_1a2)); _19u.setOutPoint(rtPile(_1a3)); } catch (_1a6) {}
return _19v;
}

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
function coEcrit(_pi, _pj, _pk, _pl) {
var _pm = coNotre(_pi), _pn;
if (!_pm) {
var _po = _pi.components.numItems, _pp = coEffet(["Couleur Lumetri", "Lumetri Color"]), _pq = coQe(_pj, _pk);
if (!_pp || !_pq) return "ERR:Effet Couleur Lumetri introuvable.";
_pq.addVideoEffect(qe.project.getVideoEffectByName(_pp));
if (_pi.components.numItems !== _po + 1 || _pi.components[2].matchName !== CO_LUM) return "ERR:Effet non posé.";
_pm = _pi.components[2]; _pm.properties[113].setValue(CO_MARQUE, false);
if (!coNotre(_pi)) return "ERR:Effet non reconnu.";
}
for (_pn = 0; _pn < _pl.length; _pn++) _pm.properties[_pl[_pn][0]].setValue(_pl[_pn][1], false);
return "OK";
}
function coRegle(_pr, _ps, _pt, _pu) {
try { var _pv = app.project.activeSequence; if (!_pv || _pv.sequenceID !== _pr) return "ERR:La séquence a changé."; var _pw = coPlan(_ps, _pt); if (!_pw) return "ERR:Plan introuvable."; return coEcrit(_pw, _ps, _pt, _pu); } catch (_px) { return "ERR:" + _px.toString(); }
}
function coRendu(_py, _pz, _q0, _q1, _q2) {
var _q3 = app.project.activeSequence, _q4 = [], _q5 = "OK";
try {
if (!_q3 || _q3.sequenceID !== _py) return "ERR:La séquence a changé."; var _q6 = coPlan(_pz, _q0); if (!_q6) return "ERR:Plan introuvable.";
if (_q1) { _q5 = coEcrit(_q6, _pz, _q0, _q1); if (_q5 !== "OK") return _q5; }
var _q7 = Number(_q3.timebase), _q8 = Number(_q6.start.ticks) + Math.floor((Number(_q6.end.ticks) - Number(_q6.start.ticks)) / _q7 / 2) * _q7;
for (var _q9 = _pz + 1; _q9 < _q3.videoTracks.numTracks; _q9++) for (var _qa = 0; _qa < _q3.videoTracks[_q9].clips.numItems; _qa++) { var _qb = _q3.videoTracks[_q9].clips[_qa]; if (Number(_qb.start.ticks) <= _q8 && Number(_qb.end.ticks) > _q8 && !rtOff(_qb) && !coEstBase(_qb)) { _qb.disabled = true; _q4.push(_qb); } }
app.enableQE(); _q3.setPlayerPosition(String(_q8)); rtPhotoPng(_q2);
} catch (_qd) { _q5 = "ERR:" + _qd.toString(); }
for (var _qc = 0; _qc < _q4.length; _qc++) try { _q4[_qc].disabled = false; } catch (_qe) {}
return _q5;
}
function coImage(_qf) {
var _qg = app.project.activeSequence, _qh = [], _qi = "OK", _qj, _qk; if (!_qg) return "ERR:Ouvre une séquence d'abord.";
try {
for (_qj = 0; _qj < _qg.videoTracks.numTracks; _qj++) for (_qk = 0; _qk < _qg.videoTracks[_qj].clips.numItems; _qk++) { var _ql = _qg.videoTracks[_qj].clips[_qk]; if (coEstStyle(_ql) && !rtOff(_ql)) { _ql.disabled = true; _qh.push(_ql); } }
rtPhotoPng(_qf);
} catch (_qm) { _qi = "ERR:" + _qm.toString(); }
for (_qk = 0; _qk < _qh.length; _qk++) try { _qh[_qk].disabled = false; } catch (_qn) {}
return _qi;
}
function coPos() { try { var _qo = app.project.activeSequence; return _qo ? "OK:" + _qo.sequenceID + "|" + _qo.getPlayerPosition().ticks : "NON"; } catch (_qp) { return "NON"; } }
function coVue(_qq) { try { var _qr = app.project.activeSequence; if (!_qr) return "NON"; app.enableQE(); lumPhoto(_qq); var _qs = coTrouveStyle(_qr); return "OK:" + (_qs && !rtOff(_qs.c) ? 1 : 0); } catch (_qt) { return "ERR:" + _qt.toString(); } }
function coVa(_qu) { try { app.project.activeSequence.setPlayerPosition(String(_qu)); return "OK"; } catch (_qv) { return "ERR:" + _qv.toString(); } }
function coEnleve(_qw) {
try {
var _qx = app.project.activeSequence, _qy = 0, _qz = 0, _r0, _r1, _r2; if (!_qx) return "ERR:Ouvre une séquence d'abord.";
for (_r0 = 0; _r0 < _qx.videoTracks.numTracks; _r0++) for (_r1 = 0; _r1 < _qx.videoTracks[_r0].clips.numItems; _r1++) {
var _r3 = _qx.videoTracks[_r0].clips[_r1], _r4; if (rtAdj(_r3) || (_qw && !_r3.isSelected())) continue; _r4 = coNotre(_r3); if (!_r4) continue;
var _r5 = -1; for (_r2 = 0; _r2 < _r3.components.numItems; _r2++) if (_r3.components[_r2].matchName === CO_LUM) { _r5++; var _r6 = _r3.components[_r2]; if (Math.abs(Number(_r6.properties[113].getValue()) - CO_MARQUE) < 0.01) break; }
var _r7 = coQe(_r0, _r3.start.ticks), _r8 = -1, _r9 = _r3.components.numItems;
for (_r2 = 0; _r7 && _r2 < _r7.numComponents; _r2++) { var _ra = _r7.getComponentAt(_r2); if (_ra && /Lumetri/.test(String(_ra.name))) { _r8++; if (_r8 === _r5) { try { _ra.remove(); } catch (_rc) {} break; } } }
if (_r3.components.numItems < _r9 && !coNotre(_r3)) { _qy++; continue; }
_r4 = coNotre(_r3); if (_r4) { var _rb = [14, 15, 19, 20, 21, 22, 24]; for (_r2 = 0; _r2 < _rb.length; _r2++) _r4.properties[_rb[_r2]].setValue(0, false); _qz++; }
}
return "OK:" + _qy + "/" + _qz;
} catch (_rd) { return "ERR:" + _rd.toString() + " (ligne " + _rd.line + ")"; }
}
function coVoir(_re) {
try { var _rf = app.project.activeSequence, _rg = 0; for (var _rh = 0; _rh < _rf.videoTracks.numTracks; _rh++) for (var _ri = 0; _ri < _rf.videoTracks[_rh].clips.numItems; _ri++) { var _rj = _rf.videoTracks[_rh].clips[_ri]; if (coEstStyle(_rj)) { _rj.disabled = !_re; _rg++; } } return "OK:" + _rg; } catch (_rk) { return "ERR:" + _rk.toString(); }
}
function coLutCherche() { try { var _rl = [Folder.myDocuments.fsName + "/LUT RED", Folder.desktop.fsName + "/Ressources/LUT conversion panasonic"], _rm, _rn; for (_rm = 0; _rm < _rl.length; _rm++) { var _ro = new Folder(_rl[_rm]).getFiles("*.cube"), _rp = null; for (_rn = 0; _ro && _rn < _ro.length; _rn++) if (!/^\._/.test(_ro[_rn].name) && /v-?709/i.test(decodeURI(_ro[_rn].name)) && !_rp) _rp = _ro[_rn]; if (_rp) return "OK:" + _rp.fsName; } return "OK:"; } catch (_rq) { return "OK:"; } }
function coBaseModele(_rr) { var _rs = rtDossier(false); if (!_rs) return null; for (var _rt = 0; _rt < _rs.children.numItems; _rt++) if (_rs.children[_rt].name === _rr) return _rs.children[_rt]; return null; }
function coBasePret(_ru) { return coBaseModele(_ru) ? "OK:1" : "OK:0"; }
function coBaseImport(_rv, _rw) {
var _rx = app.project.activeSequence.sequenceID;
try {
var _ry = rtDossier(true); app.project.importFiles([_rv], true, _ry, false);
function _rz(_s2) { for (var _s3 = _s2.children.numItems - 1; _s3 >= 0; _s3--) { var _s4 = _s2.children[_s3]; if (_s4.type === 2) _rz(_s4); else if (_s4.isSequence() && _s4.name === "RED_TMP") { for (var _s5 = app.project.sequences.numSequences - 1; _s5 >= 0; _s5--) if (app.project.sequences[_s5].projectItem.nodeId === _s4.nodeId) { app.project.deleteSequence(app.project.sequences[_s5]); break; } } else if (_s4.name === _rw && _s2 !== _ry) _s4.moveBin(_ry); } }
_rz(_ry); var _s0 = app.project.rootItem; for (var _s1 = _s0.children.numItems - 1; _s1 >= 0; _s1--) if (_s0.children[_s1].name === _rw) _s0.children[_s1].moveBin(_ry);
rtRetour(_rx); return coBaseModele(_rw) ? "OK" : "ERR:Calque 709 introuvable après import.";
} catch (_s6) { rtRetour(_rx); return "ERR:" + _s6.toString() + " (ligne " + _s6.line + ")"; }
}
function coTrouveBase(_s7) { for (var _s8 = 0; _s8 < _s7.videoTracks.numTracks; _s8++) for (var _s9 = 0; _s9 < _s7.videoTracks[_s8].clips.numItems; _s9++) if (coEstBase(_s7.videoTracks[_s8].clips[_s9])) return { c: _s7.videoTracks[_s8].clips[_s9], p: _s8 }; return null; }
function coBase(_sa) {
var _sb = null;
try {
var _sc = app.project.activeSequence, _sd, _se, _sf; if (!_sc || _sc.sequenceID !== _sa.id) return "ERR:La séquence a changé."; var _sg = coTrouveBase(_sc), _sh = _sg ? _sg.c : null, _si = Number(_sc.timebase), _sj = Number(_sa.fin), _sk = _sg ? _sg.p : -1;
if (_sa.nom && (!_sh || _sh.projectItem.name !== _sa.nom)) {
var _sl = coBaseModele(_sa.nom), _sm = -1; if (!_sl) return "ERR:Calque 709 absent."; if (!(_sj > 0)) return "ERR:La séquence est vide.";
if (_sh) { _sh.remove(false, false); _sh = null; }
else {
for (_se = 0; _se < _sc.videoTracks.numTracks; _se++) for (_sd = 0; _sd < _sc.videoTracks[_se].clips.numItems; _sd++) { _sf = _sc.videoTracks[_se].clips[_sd]; if (coFilme(_sf) && !/\.(png|psd|ai|tif|tiff|jpg|jpeg|gif|mogrt)$/i.test(_sf.projectItem.getMediaPath())) _sm = _se; }
if (_sm < 0) return "ERR:Aucun plan filmé dans cette séquence."; _sk = _sm + 1;
if (_sk >= _sc.videoTracks.numTracks || _sc.videoTracks[_sk].clips.numItems || _sc.videoTracks[_sk].isLocked() || _sc.videoTracks[_sk].isMuted()) { var _sn = _sc.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _sk, 0); if (_sc.videoTracks.numTracks <= _sn || _sc.videoTracks[_sk].clips.numItems) return "ERR:Libère la piste vidéo juste au-dessus de tes plans."; }
}
_sl.setInPoint(0, 4); _sl.setOutPoint(_sj / RT_TICKS, 4); _sc.videoTracks[_sk].overwriteClip(_sl, rtT(0)); for (_sd = 0; _sd < _sc.videoTracks[_sk].clips.numItems; _sd++) if (_sc.videoTracks[_sk].clips[_sd].projectItem.name === _sa.nom) _sh = _sc.videoTracks[_sk].clips[_sd]; if (!_sh) return "ERR:Calque non posé."; _sb = _sh; _sh.name = CO_BASE + " " + _sa.lut;
}
if (!_sh) return "ERR:Pose d'abord la base 709."; if (_sj > 0 && Math.abs(Number(_sh.end.ticks) - _sj) > _si / 2) _sh.end = rtT(_sj);
_sh.components[0].properties[0].setValue(_sa.dose, true); if (rtOff(_sh)) _sh.disabled = false; return "OK:" + (_sb ? 1 : 0);
} catch (_so) { try { if (_sb) _sb.remove(false, false); } catch (_sp) {} return "ERR:" + _so.toString() + " (ligne " + _so.line + ")"; }
}
function coBaseEnleve() { try { var _sq = app.project.activeSequence, _sr = 0, _ss; while (_sr < 5000 && (_ss = coTrouveBase(_sq))) { _ss.c.remove(false, false); _sr++; } return "OK:" + _sr; } catch (_st) { return "ERR:" + _st.toString(); } }
function coTrouveStyle(_su) { for (var _sv = _su.videoTracks.numTracks - 1; _sv >= 0; _sv--) for (var _sw = 0; _sw < _su.videoTracks[_sv].clips.numItems; _sw++) if (coEstStyle(_su.videoTracks[_sv].clips[_sw])) return { c: _su.videoTracks[_sv].clips[_sw], p: _sv }; return null; }
function coStyleEnleve() { try { var _sx = app.project.activeSequence, _sy = 0, _sz; while (_sy < 5000 && (_sz = coTrouveStyle(_sx))) { _sz.c.remove(false, false); _sy++; } return "OK:" + _sy; } catch (_t0) { return "ERR:" + _t0.toString(); } }
function coTrouveFx(_t1, _t2) {
for (var _t3 = 0; _t3 < _t1.components.numItems; _t3++) { var _t4 = _t1.components[_t3]; if (_t4.matchName !== _t2.m) continue; if (!_t2.sel || Math.abs(Number(_t4.properties[_t2.sel[0]].getValue()) - _t2.sel[1]) < 1) return { k: _t4, i: _t3 }; }
return null;
}
function coPoseFx(_t5, _t6, _t7) {
var _t8 = _t5.components.numItems, _t9 = coQe(_t6, _t5.start.ticks); if (!_t9) return null; _t9.addVideoEffect(qe.project.getVideoEffectByName(_t7)); return _t5.components.numItems === _t8 + 1 ? _t5.components[2] : null;
}
function coRegleFx(_ta, _tb) { var _tc; if (_tb.coul) _ta.properties[_tb.coul[0]].setColorValue(255, _tb.coul[1], _tb.coul[2], _tb.coul[3], false); for (_tc = 0; _tc < _tb.v.length; _tc++) _ta.properties[_tb.v[_tc][0]].setValue(_tb.v[_tc][1], false); }
function coStyle(_td) {
var _te = null, _tf = null;
try {
var _tg = app.project.activeSequence, _th, _ti, _tj, _tk; if (!_tg || _tg.sequenceID !== _td.id) return "ERR:La séquence a changé.";
_th = Number(_tg.timebase); var _tl = coTrouveStyle(_tg), _tm = _tl ? _tl.c : null, _tn = _td.fx || [], _to = _tl ? _tl.p : -1, _tp = 0, _tq = Number(_td.fin), _tr = [], _ts, _tt;
if (_tm) {
var _tu = 1e9, _tv = false;
for (_ti = 0; _ti < _tn.length; _ti++) { _tt = coTrouveFx(_tm, _tn[_ti]); if (_tt) { if (_tt.i > _tu) _tv = true; _tu = _tt.i; } }
for (_ti = 0; _ti < _tn.length; _ti++) if (_tn[_ti].on && !coTrouveFx(_tm, _tn[_ti])) { if (_tn[_ti].avant) _tv = true; for (_tj = _ti + 1; _tj < _tn.length; _tj++) if (coTrouveFx(_tm, _tn[_tj])) _tv = true; }
if (_tv) { _tf = { d: Number(_tm.start.ticks), f: Number(_tm.end.ticks) }; if (_tg.videoTracks[_to].isLocked()) return "ERR:La piste du style est verrouillée."; }
}
if (!_tm || _tf) {
var _tw = rtModele(_tg), _tx = [coEffet(["ASC CDL"]), coEffet(["Couleur Lumetri", "Lumetri Color"])], _ty = -1;
if (!_tw) return "ERR:Calque modèle absent."; if (!_tx[0] || !_tx[1]) return "ERR:Effet couleur introuvable dans ce Premiere."; if (!(_tq > 0)) return "ERR:La séquence est vide.";
if (_tf) { _tp = _tf.d; _tq = _tf.f; _tm.remove(false, false); }
else {
for (_tk = 0; _tk < _tg.videoTracks.numTracks; _tk++) if (_tg.videoTracks[_tk].clips.numItems) _ty = _tk;
for (_tk = _ty + 1; _tk < _tg.videoTracks.numTracks && _to < 0; _tk++) if (!_tg.videoTracks[_tk].isLocked() && !_tg.videoTracks[_tk].isMuted()) _to = _tk;
if (_to < 0) { var _tz = _tg.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _tz, 0); if (_tg.videoTracks.numTracks <= _tz) return "ERR:Ajoute une piste vidéo en haut."; _to = _tz; }
}
_tw.setInPoint(0, 4); _tw.setOutPoint((_tq - _tp) / RT_TICKS, 4); _tg.videoTracks[_to].overwriteClip(_tw, rtT(_tp)); _tm = null;
for (_ti = 0; _ti < _tg.videoTracks[_to].clips.numItems; _ti++) if (Math.abs(Number(_tg.videoTracks[_to].clips[_ti].start.ticks) - _tp) < _th / 2) _tm = _tg.videoTracks[_to].clips[_ti];
if (!_tm) return "ERR:Calque non posé."; _te = _tm;
if (Math.abs(Number(_tm.end.ticks) - _tq) > _th / 2) _tm.end = rtT(_tq);
_tm.name = CO_NOM;
for (_ti = 0; _ti < _tn.length; _ti++) if (_tn[_ti].avant && _tn[_ti].on) { _ts = coEffet(_tn[_ti].noms); if (_ts) coPoseFx(_tm, _to, _ts); }
if (!coPoseFx(_tm, _to, _tx[0]) || !coPoseFx(_tm, _to, _tx[1])) { _tm.remove(false, false); return "ERR:Effets du style non posés."; }
}
var _u0 = null, _u1 = null; for (_tj = 0; _tj < _tm.components.numItems; _tj++) { if (_tm.components[_tj].matchName === CO_CDL) _u0 = _tm.components[_tj]; if (_tm.components[_tj].matchName === CO_LUM) _u1 = _tm.components[_tj]; }
if (!_u0 || !_u1) { if (_te) _te.remove(false, false); return "ERR:Effets du style introuvables."; }
for (_ti = 0; _ti < _td.cdl.length; _ti++) _u0.properties[_ti].setValue(_td.cdl[_ti], false);
for (_ti = 0; _ti < _td.lum.length; _ti++) _u1.properties[_td.lum[_ti][0]].setValue(_td.lum[_ti][1], false);
for (_ti = 0; _ti < _tn.length; _ti++) {
_tt = coTrouveFx(_tm, _tn[_ti]); if (!_tt && !_tn[_ti].on) continue;
if (!_tt) { _ts = coEffet(_tn[_ti].noms); _tj = _ts ? coPoseFx(_tm, _to, _ts) : null; if (!_tj) { _tr.push(_tn[_ti].k); continue; } } else _tj = _tt.k;
coRegleFx(_tj, _tn[_ti]);
}
_tm.components[0].properties[0].setValue(_td.force, true); _tm.name = _td.nom; if (rtOff(_tm)) _tm.disabled = false;
return "OK:" + Math.round(Number(_tm.end.ticks) / _th) + "/" + Math.round(Number(_td.fin) / _th) + "/" + _tr.join(",");
} catch (_u2) { try { if (_te) _te.remove(false, false); } catch (_u3) {} return "ERR:" + _u2.toString() + " (ligne " + _u2.line + ")"; }
}
var SFX_NOM = "SFX · ";
function sfxItem(_u4) {
var _u5 = app.project.rootItem, _u6 = null, _u7, _u8 = new File(_u4).fsName; for (_u7 = 0; _u7 < _u5.children.numItems; _u7++) if (_u5.children[_u7].name === "RED SFX" && _u5.children[_u7].type === 2) _u6 = _u5.children[_u7];
if (!_u6) _u6 = _u5.createBin("RED SFX");
function _u9() { for (var _ub = _u6.children.numItems - 1; _ub >= 0; _ub--) try { if (new File(_u6.children[_ub].getMediaPath()).fsName === _u8) return _u6.children[_ub]; } catch (_uc) {} return null; }
var _ua = _u9(); if (_ua) return _ua; if (!new File(_u4).exists) return null; app.project.importFiles([_u8], true, _u6, false); return _u9();
}
function sfxTrouve(_ud, _ue, _uf) { if (_ue >= _ud.audioTracks.numTracks) return null; var _ug = _ud.audioTracks[_ue].clips; for (var _uh = 0; _uh < _ug.numItems; _uh++) if (String(_ug[_uh].start.ticks) === String(_uf) && _ug[_uh].name.indexOf(SFX_NOM) === 0) return _ug[_uh]; return null; }
function sfxPose(_ui) {
var _uj = null;
try {
var _uk = app.project.activeSequence, _ul, _um; if (!_uk) return "ERR:Ouvre une séquence d'abord."; if (_ui.seq && _ui.seq !== _uk.sequenceID) return "ERR:La séquence a changé.";
var _un = sfxItem(_ui.f); if (!_un) return "ERR:Son introuvable : " + _ui.nom;
var _uo = Number(_uk.timebase), _up = RT_TICKS, _uq = Number(_ui.cible), _ur = _uq - _ui.pic / _ui.v * _up, _us = 0; if (_ur < 0) { _us = -_ur / _up * _ui.v; _ur = 0; }
_ur = Math.round(_ur / _uo) * _uo; var _ut = _ur + (_ui.fin - _us) / _ui.v * _up, _uu = _uo * 4, _uv = _ur + (_ui.duree - _us) * _up; if (_ut - _ur < _uo * 2) return "ERR:Son trop court à cet endroit.";
var _uw = _ui.ancien ? sfxTrouve(_uk, _ui.ancien.piste, _ui.ancien.start) : null, _ux = _uw ? _ui.ancien.piste : -1; if (_ui.ancien && !_uw) return "ERR:Ce son a été déplacé ou enlevé : repose-le."; if (_uw) _uw.remove(false, false);
function _uy(_v8) { var _v9 = _uk.audioTracks[_v8]; try { if (_v9.isLocked() || _v9.isMuted()) return false; } catch (_vb) {} for (var _va = 0; _va < _v9.clips.numItems; _va++) if (Number(_v9.clips[_va].start.ticks) < Math.max(_ut, _uv) + _uu && Number(_v9.clips[_va].end.ticks) > _ur - _uu) return false; return true; }
var _uz = _ux >= 0 && _uy(_ux) ? _ux : -1; for (_um = 1; _um < _uk.audioTracks.numTracks && _uz < 0; _um++) if (_uy(_um)) _uz = _um;
app.enableQE(); if (_uz < 0) { var _v0 = _uk.audioTracks.numTracks; qe.project.getActiveSequence().addTracks(0, 0, 1, 1, _v0); if (_uk.audioTracks.numTracks <= _v0) return "ERR:Ajoute une piste audio libre."; _uz = _v0; }
_un.setInPoint(_us, 4); _un.setOutPoint(_ui.duree, 4); var _v1 = _uk.audioTracks[_uz]; _v1.overwriteClip(_un, rtT(_ur));
for (_ul = 0; _ul < _v1.clips.numItems; _ul++) if (Math.abs(Number(_v1.clips[_ul].start.ticks) - _ur) < _uo / 2) _uj = _v1.clips[_ul]; if (!_uj) return "ERR:Son non posé.";
_uj.name = SFX_NOM + _ui.nom; var _v2 = 1;
if (Math.abs(_ui.v - 1) > 0.004) {
var _v3 = qe.project.getActiveSequence().getAudioTrackAt(_uz), _v4 = null; for (_ul = 0; _ul < _v3.numItems; _ul++) { var _v5 = _v3.getItemAt(_ul); if (_v5 && _v5.type === "Clip" && String(_v5.start.ticks) === String(_uj.start.ticks)) _v4 = _v5; }
if (_v4) _v4.setSpeed(_ui.v, "", false, _ui.ton === true, false);
for (_ul = 0; _ul < _v1.clips.numItems; _ul++) if (Math.abs(Number(_v1.clips[_ul].start.ticks) - _ur) < _uo / 2) _uj = _v1.clips[_ul];
_v2 = Number(_uj.getSpeed()) || 1; if (Math.abs(_v2 - 1) < 0.004 && _v4) _v2 = _ui.v;
}
_uj.end = rtT(Number(_uj.start.ticks) + Math.max(_uo, Math.round((_ui.fin - _us) / _v2 * _up / _uo) * _uo));
var _v6 = _uq - (Number(_uj.start.ticks) + (_ui.pic - _us) / _v2 * _up); if (!_us && Math.abs(_v6) > _uo / 2 && Math.abs(_v6) < _uu) { var _v7 = new Time(); _v7.ticks = String(Math.round(_v6 / _uo) * _uo); _uj.move(_v7); }
_uj.components[0].properties[1].setValue(Math.pow(10, (Math.min(15, _ui.db) - 15) / 20), true);
return "OK:" + _uz + "/" + _uj.start.ticks + "/" + Math.round((Number(_uj.start.ticks) + (_ui.pic - _us) / _v2 * _up - _uq) / _up * 1000) + "/" + Math.round(_v2 * 100);
} catch (_vc) { try { if (_uj) _uj.remove(false, false); } catch (_vd) {} return "ERR:" + _vc.toString() + " (ligne " + _vc.line + ")"; }
}
function sfxEnleve(_ve) {
try {
var _vf = app.project.activeSequence, _vg = 0, _vh, _vi, _vj; if (!_vf) return "ERR:Ouvre une séquence d'abord.";
if (_ve) { for (_vh = 0; _vh < _ve.length; _vh++) { _vj = sfxTrouve(_vf, _ve[_vh][0], _ve[_vh][1]); if (_vj) { _vj.remove(false, false); _vg++; } } return "OK:" + _vg; }
var _vk = Number(_vf.getPlayerPosition().ticks); for (_vi = _vf.audioTracks.numTracks - 1; _vi >= 0 && !_vg; _vi--) for (_vh = 0; _vh < _vf.audioTracks[_vi].clips.numItems; _vh++) { _vj = _vf.audioTracks[_vi].clips[_vh]; if (_vj.name.indexOf(SFX_NOM) === 0 && Number(_vj.start.ticks) <= _vk && Number(_vj.end.ticks) > _vk) { _vj.remove(false, false); _vg++; break; } }
return "OK:" + _vg;
} catch (_vl) { return "ERR:" + _vl.toString(); }
}
var LUM_NOM = "LUMIÈRE ";
function lumEst(_vm) { return _vm.name.indexOf(LUM_NOM) === 0; }
function lumDansPlan(_vn, _vo) {
for (var _vp = _vn.videoTracks.numTracks - 1; _vp >= 0; _vp--) { var _vq = _vn.videoTracks[_vp]; if (_vq.isMuted()) continue; for (var _vr = 0; _vr < _vq.clips.numItems; _vr++) { var _vs = _vq.clips[_vr]; if (Number(_vs.start.ticks) <= _vo && Number(_vs.end.ticks) > _vo && !lumEst(_vs) && coFilme(_vs)) return { c: _vs, p: _vp }; } }
return null;
}
function lumFiche(_vt, _vu, _vv) { return { p: _vv, s: String(_vu.start.ticks), e: String(_vu.end.ticks), nom: _vu.name }; }
function lumPlan(_vw) {
try {
var _vx = app.project.activeSequence; if (!_vx) return rtJson({ err: "Ouvre une séquence d'abord." });
var _vy = Number(_vx.getPlayerPosition().ticks), _vz = [], _w0, _w1, _w2, _w3 = null, _w4 = 0, _w5;
for (_w0 = 0; _w0 < _vx.videoTracks.numTracks; _w0++) for (_w1 = 0; _w1 < _vx.videoTracks[_w0].clips.numItems; _w1++) { _w2 = _vx.videoTracks[_w0].clips[_w1]; if (!_w2.isSelected()) continue; if (lumEst(_w2)) { _w4++; _w3 = { piste: _w0, start: String(_w2.start.ticks), nom: _w2.name }; } else if (_vw && coFilme(_w2)) _vz.push(lumFiche(_vx, _w2, _w0)); }
if (!_vw) { _w5 = lumDansPlan(_vx, _vy); if (_w5) _vz.push(lumFiche(_vx, _w5.c, _w5.p)); }
var _w6 = ""; try { _w6 = new File(app.project.path).parent.fsName; } catch (_w7) {}
return rtJson({ id: _vx.sequenceID, w: Number(_vx.frameSizeHorizontal), h: Number(_vx.frameSizeVertical), im: Number(_vx.timebase), fps: RT_TICKS / Number(_vx.timebase), pos: String(_vy), dossier: _w6, lum: _w4 === 1 ? _w3 : null, plans: _vz });
} catch (_w8) { return rtJson({ err: _w8.toString() + " (ligne " + _w8.line + ")" }); }
}
var lumJpg = true;
function lumPhoto(_w9, _wa) {
var _wb = app.project.activeSequence; if (rtSuite(_wb, Number(_wb.getPlayerPosition().ticks), 1, [_w9], "jpg", !_wa)) return;
if (lumJpg) { try {
var _wc = new File(_w9).fsName, _wd = new File(_wc + ".jpg"), _we, _wf = new File(_wc), _wg = qe.project.getActiveSequence(); if (_wd.exists) _wd.remove(); _wg.exportFrameJPEG(_wg.CTI.timecode, _wc);
for (_we = 0; _we < 8; _we++) { if (_wd.exists && _wd.length > 0) return; if (_wf.exists && _wf.length > 0 && _wf.rename(_wd.name)) return; $.sleep(40); }
} catch (_wh) {} lumJpg = false; }
rtPhotoPng(_w9);
}
function lumPhotos(_wi, _wj, _wk, _wl, _wm) {
var _wn = app.project.activeSequence, _wo = [], _wp = "OK", _wq, _wr = null, _ws, _wt, _wu;
try {
if (!_wn || _wn.sequenceID !== _wi) return "ERR:La séquence a changé."; var _wv = coPlan(_wj, _wk); if (!_wv) return "ERR:Le plan a bougé, recommence.";
var _ww = Number(_wn.timebase), _wx = Number(_wv.start.ticks), _wy = _wx + _wl[0] * _ww, _wz = _wx + (_wl[_wl.length - 1] + 1) * _ww; _wr = _wn.getPlayerPosition().ticks;
for (_ws = _wj + 1; _ws < _wn.videoTracks.numTracks; _ws++) for (_wt = 0; _wt < _wn.videoTracks[_ws].clips.numItems; _wt++) { _wq = _wn.videoTracks[_ws].clips[_wt]; if (Number(_wq.start.ticks) < _wz && Number(_wq.end.ticks) > _wy && !rtOff(_wq) && !coEstBase(_wq)) { _wq.disabled = true; _wo.push(_wq); } }
app.enableQE(); var _x0 = _wl[_wl.length - 1] - _wl[0] + 1, _x1 = []; for (_wt = 0; _wt < _x0; _wt++) _x1.push(null); for (_wt = 0; _wt < _wl.length; _wt++) _x1[_wl[_wt] - _wl[0]] = _wm + _wl[_wt];
if (_x0 > 3 * _wl.length || !rtSuite(_wn, _wy, _x0, _x1, "jpg", true)) for (_wt = 0; _wt < _wl.length; _wt++) { _wn.setPlayerPosition(String(_wx + _wl[_wt] * _ww)); lumPhoto(_wm + _wl[_wt]); }
} catch (_x2) { _wp = "ERR:" + _x2.toString(); }
for (_wu = 0; _wu < _wo.length; _wu++) try { _wo[_wu].disabled = false; } catch (_x3) {}
if (_wr !== null) try { _wn.setPlayerPosition(String(_wr)); } catch (_x4) {}
return _wp;
}
function lumItem(_x5) {
var _x6 = app.project.rootItem, _x7 = null, _x8, _x9 = new File(_x5).fsName; for (_x8 = 0; _x8 < _x6.children.numItems; _x8++) if (_x6.children[_x8].name === "RED LUMIÈRES" && _x6.children[_x8].type === 2) _x7 = _x6.children[_x8];
if (!_x7) _x7 = _x6.createBin("RED LUMIÈRES");
function _xa() { for (var _xc = _x7.children.numItems - 1; _xc >= 0; _xc--) try { if (new File(_x7.children[_xc].getMediaPath()).fsName === _x9) return _x7.children[_xc]; } catch (_xd) {} return null; }
var _xb = _xa(); if (_xb) return _xb; if (!new File(_x5).exists) return null; app.project.importFiles([_x9], true, _x7, false); return _xa();
}
function lumTrouve(_xe, _xf) { if (!_xf || _xf.piste >= _xe.videoTracks.numTracks) return null; var _xg = _xe.videoTracks[_xf.piste].clips; for (var _xh = 0; _xh < _xg.numItems; _xh++) if (String(_xg[_xh].start.ticks) === String(_xf.start) && lumEst(_xg[_xh])) return _xg[_xh]; return null; }
function lumGlow(_xi, _xj, _xk) {
var _xl = app.project.activeSequence, _xm, _xn, _xo, _xp = Number(_xj), _xq = Number(_xk), _xr, _xs; for (_xm = _xi + 1; _xm < _xl.videoTracks.numTracks; _xm++) { _xo = _xl.videoTracks[_xm].clips; var _xt = false; for (_xn = 0; _xn < _xo.numItems; _xn++) { _xr = _xo[_xn]; _xs = Math.min(_xq, Number(_xr.end.ticks)) - Math.max(_xp, Number(_xr.start.ticks)); if (_xs <= 0) continue; if (_xr.name === LUM_NOM + "Glow" && _xs > (_xq - _xp) / 2 && _xs > (Number(_xr.end.ticks) - Number(_xr.start.ticks)) / 2) return "OK:" + rtJson({ piste: _xm, start: String(_xr.start.ticks) }); if (!lumEst(_xr) && coFilme(_xr) && Math.abs(Number(_xr.start.ticks) - _xp) < Number(_xl.timebase)) _xt = true; } if (_xt) break; } return "OK:null";
}
function lumLa(_xu) { return lumTrouve(app.project.activeSequence, _xu) ? "OK:1" : "OK:0"; }
function lumPose(_xv) {
var _xw = null;
try {
var _xx = app.project.activeSequence, _xy, _xz, _y0; if (!_xx || _xx.sequenceID !== _xv.id) return "ERR:La séquence a changé."; var _y1 = coPlan(_xv.p, _xv.s); if (!_y1) return "ERR:Le plan a bougé, recommence.";
var _y2 = _xv.suite ? poItem(_xv.f, true, RT_TICKS / Number(_xx.timebase)) : lumItem(_xv.f); if (!_y2) return "ERR:Image de lumière introuvable.";
var _y3 = Number(_xx.timebase), _y4 = Number(_y1.start.ticks), _y5 = Number(_y1.end.ticks), _y6 = lumTrouve(_xx, _xv.ancien), _y7 = _y6 ? _xv.ancien.piste : -1; if (_y6) _y6.remove(false, false);
_y2.setInPoint(0, 4); _y2.setOutPoint((_y5 - _y4 - _y3 / 4) / RT_TICKS, 4); var _y8 = _y5;
function _y9(_yi) { var _yj = _xx.videoTracks[_yi]; if (_yj.isLocked() || _yj.isMuted()) return false; for (var _yk = 0; _yk < _yj.clips.numItems; _yk++) if (Number(_yj.clips[_yk].start.ticks) < Math.max(_y5, _y8) - _y3 / 2 && Number(_yj.clips[_yk].end.ticks) > _y4 + _y3 / 2) return false; return true; }
var _ya = _y7 > _xv.p && _y9(_y7) ? _y7 : -1; for (_xz = _xv.p + 1; _xz < _xx.videoTracks.numTracks && _ya < 0; _xz++) if (_y9(_xz)) _ya = _xz;
if (_ya < 0) { app.enableQE(); var _yb = _xx.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _yb, 0); if (_xx.videoTracks.numTracks <= _yb) return "ERR:Ajoute une piste vidéo libre au-dessus."; _ya = _yb; }
var _yc = _xx.videoTracks[_ya]; _yc.overwriteClip(_y2, rtT(_y4)); for (_y0 = 0; _y0 < _yc.clips.numItems; _y0++) if (Math.abs(Number(_yc.clips[_y0].start.ticks) - _y4) < _y3 / 2) _xw = _yc.clips[_y0]; if (!_xw) return "ERR:Lumière non posée.";
_xw.end = rtT(_y5); if (Math.abs(Number(_xw.end.ticks) - _y5) > _y3) { _xw.remove(false, false); return "ERR:Longueur refusée par Premiere."; }
_xw.name = LUM_NOM + _xv.nom; var _yd = _xw.components[0], _ye = _xw.components[1], _yf = Number(_xw.inPoint.ticks);
_yd.properties[1].setValue(22, false); _ye.properties[1].setValue(_xv.ech, false); _ye.properties[4].setValue(_xv.rot, false);
function _yg(_yl, _ym, _yn) { if (_ym.length === 1) { _yl.setValue(_yn(_ym[0]), false); return; } _yl.setTimeVarying(true); for (var _yo = 0; _yo < _ym.length; _yo++) { var _yp = new Time(); _yp.ticks = String(Math.round(_yf + _ym[_yo][0] * _y3)); _yl.addKey(_yp); _yl.setValueAtKey(_yp, _yn(_ym[_yo]), _yo === _ym.length - 1); } }
_yg(_yd.properties[0], _xv.V, function (_yq) { return _yq[1]; }); _yg(_ye.properties[0], _xv.P, function (_yr) { return [_yr[1], _yr[2]]; });
try { var _yh = _xx.getSelection(); for (_xy = 0; _yh && _xy < _yh.length; _xy++) _yh[_xy].setSelected(false, false); _xw.setSelected(false, true); } catch (_ys) {}
return "OK:" + _ya + "/" + _xw.start.ticks;
} catch (_yt) { try { if (_xw) _xw.remove(false, false); } catch (_yu) {} return "ERR:" + _yt.toString() + " (ligne " + _yt.line + ")"; }
}
function lumEnleve() {
try {
var _yv = app.project.activeSequence, _yw = 0, _yx, _yy, _yz; if (!_yv) return "ERR:Ouvre une séquence d'abord."; var _z0 = Number(_yv.getPlayerPosition().ticks);
for (_yx = _yv.videoTracks.numTracks - 1; _yx >= 0; _yx--) for (_yy = _yv.videoTracks[_yx].clips.numItems - 1; _yy >= 0; _yy--) { _yz = _yv.videoTracks[_yx].clips[_yy]; if (lumEst(_yz) && _yz.isSelected()) { _yz.remove(false, false); _yw++; } }
for (_yx = _yv.videoTracks.numTracks - 1; _yx >= 0 && !_yw; _yx--) for (_yy = 0; _yy < _yv.videoTracks[_yx].clips.numItems; _yy++) { _yz = _yv.videoTracks[_yx].clips[_yy]; if (lumEst(_yz) && Number(_yz.start.ticks) <= _z0 && Number(_yz.end.ticks) > _z0) { _yz.remove(false, false); _yw++; break; } }
return "OK:" + _yw;
} catch (_z1) { return "ERR:" + _z1.toString(); }
}
function cbCouleur(_z2) { try { var _z3 = _z2.getColorValue(); return !!_z3 && _z3.length === 4; } catch (_z4) { return false; } }
function cbPlan(_z5, _z6, _z7) {
var _z8 = { p: _z6, s: String(_z5.start.ticks), nom: _z5.name, P: [] }, _z9, _za, _zb, _zc, _zd, _ze, _zf, _zg = 1, _zh = false; try { _zg = Math.abs(_z5.getSpeed()) || 1; _zh = !!_z5.isSpeedReversed(); } catch (_zi) {}
_z8.v = _zg; _z8.tete = String(Math.round(Number(_z5.inPoint.ticks) + _zg * (_zh ? Number(_z5.end.ticks) - _z7 : _z7 - Number(_z5.start.ticks))));
for (_z9 = 0; _z9 < _z5.components.numItems; _z9++) for (_za = 0; _za < _z5.components[_z9].properties.numItems; _za++) {
_zd = _z5.components[_z9].properties[_za]; try { if (!_zd.isTimeVarying()) continue; _zc = _zd.getKeys(); if (!_zc || _zc.length < 2) continue; if (cbCouleur(_zd)) continue; _zf = []; for (_zb = 0; _zb < _zc.length && _zf; _zb++) { _ze = _zd.getValueAtKey(_zc[_zb]); if (typeof _ze === "number") _zf.push([String(_zc[_zb].ticks), _ze]); else if (_ze && _ze.length === 2 && typeof _ze[0] === "number") _zf.push([String(_zc[_zb].ticks), [_ze[0], _ze[1]]]); else _zf = null; } if (_zf) _z8.P.push({ c: _z9, i: _za, m: _z5.components[_z9].matchName, n: _zd.displayName, K: _zf }); } catch (_zj) {}
}
return _z8;
}
function cbNous(_zk) { return rtEstRed(_zk) || lumEst(_zk) || poEst(_zk) || /^3D( ·| FOND)/.test(_zk.name); }
function cbLit() {
try {
var _zl = app.project.activeSequence, _zm = [], _zn, _zo, _zp, _zq, _zr = 0; if (!_zl) return rtJson({ err: "Ouvre une séquence d'abord." }); var _zs = Number(_zl.getPlayerPosition().ticks);
for (_zn = 0; _zn < _zl.videoTracks.numTracks; _zn++) for (_zo = 0; _zo < _zl.videoTracks[_zn].clips.numItems && _zm.length < 40; _zo++) { _zp = _zl.videoTracks[_zn].clips[_zo]; if (_zp.isSelected() && !cbNous(_zp)) { _zr++; _zq = cbPlan(_zp, _zn, _zs); if (_zq.P.length) _zm.push(_zq); } }
for (_zn = _zl.videoTracks.numTracks - 1; _zn >= 0 && !_zr && !_zm.length; _zn--) if (!_zl.videoTracks[_zn].isMuted()) for (_zo = 0; _zo < _zl.videoTracks[_zn].clips.numItems; _zo++) { _zp = _zl.videoTracks[_zn].clips[_zo]; if (Number(_zp.start.ticks) <= _zs && Number(_zp.end.ticks) > _zs && !cbNous(_zp) && !rtOff(_zp)) { _zq = cbPlan(_zp, _zn, _zs); if (_zq.P.length) { _zm.push(_zq); break; } } }
return rtJson({ id: _zl.sequenceID, im: Number(_zl.timebase), choix: _zr, L: _zm });
} catch (_zt) { return rtJson({ err: _zt.toString() + " (ligne " + _zt.line + ")" }); }
}
function cbPose(_zu) {
try {
var _zv = app.project.activeSequence; if (!_zv || _zv.sequenceID !== _zu.id) return "ERR:La séquence a changé."; var _zw = _zv.videoTracks[_zu.p].clips, _zx = null, _zy, _zz, _100 = 0; for (_zy = 0; _zy < _zw.numItems; _zy++) if (String(_zw[_zy].start.ticks) === String(_zu.s)) _zx = _zw[_zy];
var _101 = _zx && _zx.components[_zu.c]; if (!_101 || _101.matchName !== _zu.m) return "ERR:Le plan a changé, recommence."; var _102 = _101.properties[_zu.i], _103 = Number(_zv.timebase) / 4;
function _104(_10e) { var _10f = new Time(); _10f.ticks = String(Math.round(_10e)); return _10f; }
var _105 = _102.getKeys(), _106 = []; for (_zz = 0; _zz < _105.length; _zz++) _106.push(Number(_105[_zz].ticks));
try {
for (_zy = 0; _zy < _zu.S.length; _zy++) { var _107 = _zu.S[_zy], _108 = Number(_107[0]), _109 = Number(_107[1]), _10a = false; for (_zz = 0; _zz < _106.length; _zz++) if (_106[_zz] > _108 + _103 && _106[_zz] < _109 - _103) { _10a = true; break; } if (_10a) _102.removeKeyRange(_104(_108 + _103), _104(_109 - _103), false); for (_zz = 0; _zz < _107[2].length; _zz++) { var _10b = _104(_107[2][_zz][0]); _102.addKey(_10b); _102.setValueAtKey(_10b, _107[2][_zz][1], false); _100++; } }
} catch (_10g) {
for (_zz = 0; _zz <= _zy && _zz < _zu.S.length; _zz++) try { _102.removeKeyRange(_104(Number(_zu.S[_zz][0]) + _103), _104(Number(_zu.S[_zz][1]) - _103), false); } catch (_10h) {} throw _10g;
}
_105 = _102.getKeys(); _102.setValueAtKey(_105[0], _102.getValueAtKey(_105[0]), true); var _10c = []; for (_zz = 0; _zz < _105.length; _zz++) { var _10d = _102.getValueAtKey(_105[_zz]); _10c.push([String(_105[_zz].ticks), typeof _10d === "number" ? _10d : [_10d[0], _10d[1]]]); } return "OK:" + rtJson(_10c);
} catch (_10i) { return "ERR:" + _10i.toString() + " (ligne " + _10i.line + ")"; }
}
var D3_NOM = "3D · ", D3_FOND = "3D FOND";
function d3Est(_10j) { return _10j.name.indexOf(D3_NOM) === 0 || _10j.name.indexOf(D3_FOND) === 0; }
function d3Sous(_10k) {
var _10l = Number(_10k.getPlayerPosition().ticks), _10m, _10n, _10o, _10p, _10q = null, _10r = null;
for (_10p = 0; _10p < 2 && !_10q; _10p++) for (_10m = _10k.videoTracks.numTracks - 1; _10m >= 0 && !_10q; _10m--) for (_10n = 0; _10n < _10k.videoTracks[_10m].clips.numItems; _10n++) { _10o = _10k.videoTracks[_10m].clips[_10n]; if (_10o.name.indexOf(D3_NOM) === 0 && (_10p ? Number(_10o.start.ticks) <= _10l && Number(_10o.end.ticks) > _10l : _10o.isSelected())) { _10q = { c: _10o, p: _10m }; break; } }
for (_10m = _10k.videoTracks.numTracks - 1, _10p = null; _10m >= 0 && !_10p; _10m--) for (_10n = 0; _10n < _10k.videoTracks[_10m].clips.numItems; _10n++) { _10o = _10k.videoTracks[_10m].clips[_10n]; if (_10o.name.indexOf(D3_FOND) === 0 && _10o.isSelected()) { _10p = _10o; break; } }
if (_10p && !(_10q && _10q.c.isSelected())) for (_10m = 0; _10m < _10k.videoTracks.numTracks; _10m++) for (_10n = 0; _10n < _10k.videoTracks[_10m].clips.numItems; _10n++) { _10o = _10k.videoTracks[_10m].clips[_10n]; if (_10o.name.indexOf(D3_NOM) === 0 && String(_10o.start.ticks) === String(_10p.start.ticks)) _10q = { c: _10o, p: _10m }; }
if (!_10q) return null;
var _10s = [_10q.c], _10t = /\((\d+)\/(\d+)\)$/.exec(_10q.c.name), _10u = true, _10v = _10k.videoTracks[_10q.p].clips, _10w;
while (_10t && _10u) { _10u = false; for (_10n = 0; _10n < _10v.numItems; _10n++) { _10o = _10v[_10n]; _10w = /\((\d+)\/(\d+)\)$/.exec(_10o.name); if (!_10w || _10w[2] !== _10t[2] || _10o.name.indexOf(D3_NOM) !== 0) continue; if (String(_10o.end.ticks) === String(_10s[0].start.ticks) && Number(_10w[1]) === Number(/\((\d+)\//.exec(_10s[0].name)[1]) - 1) { _10s.unshift(_10o); _10u = true; } else if (String(_10o.start.ticks) === String(_10s[_10s.length - 1].end.ticks) && Number(_10w[1]) === Number(/\((\d+)\//.exec(_10s[_10s.length - 1].name)[1]) + 1) { _10s.push(_10o); _10u = true; } } }
for (_10m = _10q.p - 1; _10m >= 0 && !_10r; _10m--) for (_10n = 0; _10n < _10k.videoTracks[_10m].clips.numItems; _10n++) { _10o = _10k.videoTracks[_10m].clips[_10n]; if (_10o.name.indexOf(D3_FOND) === 0 && String(_10o.start.ticks) === String(_10s[0].start.ticks)) { _10r = { c: _10o, p: _10m }; break; } }
return { o: { c: _10s[0], p: _10q.p }, f: _10r, S: _10s };
}
function d3Info() {
try {
var _10x = app.project.activeSequence; if (!_10x) return rtJson({ err: "Ouvre une séquence d'abord." }); var _10y = "", _10z = d3Sous(_10x); try { _10y = new File(app.project.path).parent.fsName; } catch (_110) {}
return rtJson({ id: _10x.sequenceID, w: Number(_10x.frameSizeHorizontal), h: Number(_10x.frameSizeVertical), fps: RT_TICKS / Number(_10x.timebase), dossier: _10y, sur: _10z ? _10z.o.c.name : "", vs: _10z ? String(_10z.o.c.start.ticks) : "", pos: String(_10x.getPlayerPosition().ticks), modele: !!rtModele(_10x) });
} catch (_111) { return rtJson({ err: _111.toString() + " (ligne " + _111.line + ")" }); }
}
function d3Suit(_112) {
try {
var _113 = app.project.activeSequence, _114, _115 = null, _116, _117; if (!_113) return "NON"; try { _114 = _113.getSelection(); if (_114 && _114.length) _115 = _114[0]; } catch (_118) {}
_116 = _113.sequenceID + "|" + _113.getPlayerPosition().ticks + "|" + (_115 ? _115.nodeId + "|" + _115.start.ticks + "|" + _114.length : ""); if (_116 === _112) return "=";
_117 = d3Sous(_113); return rtJson({ cle: _116, seq: _113.sequenceID, pos: _113.getPlayerPosition().seconds, im: Number(_113.timebase) / RT_TICKS, sur: _117 ? { id: String(_117.S[0].nodeId), nom: _117.S[0].name, t0: _117.S[0].start.seconds, choisi: !!(_115 && d3Est(_115)) } : null });
} catch (_119) { return "NON"; }
}
function d3Audio(_11a, _11b) {
try {
var _11c = app.project.activeSequence, _11d = [], _11e = {}, _11f, _11g, _11h, _11i, _11j, _11k; for (_11f = 0; _11f < _11c.audioTracks.numTracks; _11f++) { if (_11c.audioTracks[_11f].isMuted()) continue;
for (_11g = 0; _11g < _11c.audioTracks[_11f].clips.numItems; _11g++) { _11h = _11c.audioTracks[_11f].clips[_11g]; if (_11h.start.seconds >= _11b || _11h.end.seconds <= _11a || rtOff(_11h)) continue; _11i = ""; try { _11i = String(_11h.projectItem.getMediaPath()); } catch (_11l) {} if (!_11i) continue; _11j = _11i + "|" + _11h.start.ticks; if (_11e[_11j]) continue; _11e[_11j] = 1; _11k = 1; try { _11k = Number(_11h.getSpeed()) || 1; } catch (_11m) {} _11d.push({ f: _11i, a: _11h.start.seconds, b: _11h.end.seconds, e: _11h.inPoint.seconds, v: _11k }); } }
return rtJson({ L: _11d });
} catch (_11n) { return "ERR:" + _11n.toString(); }
}
function d3Retire(_11o) { for (var _11p = _11o.S.length - 1; _11p >= 0; _11p--) _11o.S[_11p].remove(false, false); if (_11o.f) _11o.f.c.remove(false, false); }
function d3Item(_11q) {
var _11r = app.project.rootItem, _11s = null, _11t, _11u = new File(_11q).fsName; for (_11t = 0; _11t < _11r.children.numItems; _11t++) if (_11r.children[_11t].name === "RED 3D" && _11r.children[_11t].type === 2) _11s = _11r.children[_11t];
if (!_11s) _11s = _11r.createBin("RED 3D");
function _11v() { for (var _11x = _11s.children.numItems - 1; _11x >= 0; _11x--) try { if (new File(_11s.children[_11x].getMediaPath()).fsName === _11u) return _11s.children[_11x]; } catch (_11y) {} return null; }
var _11w = _11v(); if (_11w) return _11w; if (!new File(_11q).exists) return null; app.project.importFiles([_11u], true, _11s, false); return _11v();
}
function d3Vue(_11z) {
var _120 = app.project.activeSequence, _121 = null, _122 = "OK"; if (!_120) return "ERR:Ouvre une séquence d'abord.";
try {
var _123 = Number(_120.timebase), _124 = Number(_120.getPlayerPosition().ticks), _125, _126, _127, _128 = [], _129, _12a, _12b, _12c;
for (_125 = 0; _125 < _120.videoTracks.numTracks; _125++) for (_126 = 0; _126 < _120.videoTracks[_125].clips.numItems; _126++) { _127 = _120.videoTracks[_125].clips[_126]; if (d3Est(_127) && !rtOff(_127)) _128.push([Number(_127.start.ticks), Number(_127.end.ticks)]); }
function _12d(_12e) { for (var _12f = 0; _12f < _128.length; _12f++) if (_128[_12f][0] <= _12e && _128[_12f][1] > _12e) return _128[_12f]; return null; }
for (_12a = 0; _12a < 2; _12a++) { _129 = _124; _12b = 0; while ((_12c = _12d(_129)) && _12b++ < 200) _129 = _12a ? _12c[1] : _12c[0] - _123; if (_129 >= 0 && _129 < Number(_120.end) && !_12d(_129)) break; _129 = _124; }
app.enableQE(); if (_129 !== _124) { _121 = _120.getPlayerPosition().ticks; _120.setPlayerPosition(String(_129)); }
lumPhoto(_11z);
} catch (_12g) { _122 = "ERR:" + _12g.toString(); }
if (_121 !== null) _120.setPlayerPosition(_121);
return _122;
}
function d3Pistes(_12h, _12i, _12j, _12k) {
var _12l = Number(_12h.timebase), _12m = -1, _12n = [], _12o, _12p, _12q;
for (_12o = 0; _12o < _12h.videoTracks.numTracks; _12o++) for (_12p = 0; _12p < _12h.videoTracks[_12o].clips.numItems; _12p++) { _12q = _12h.videoTracks[_12o].clips[_12p]; if (Number(_12q.start.ticks) < _12j - _12l / 2 && Number(_12q.end.ticks) > _12i + _12l / 2) _12m = _12o; }
for (_12o = _12m + 1; _12o < _12h.videoTracks.numTracks && _12n.length < _12k; _12o++) if (!_12h.videoTracks[_12o].isLocked() && !_12h.videoTracks[_12o].isMuted()) _12n.push(_12o);
while (_12n.length < _12k) { app.enableQE(); var _12r = _12h.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _12r, 0); if (_12h.videoTracks.numTracks <= _12r) return null; _12n.push(_12r); }
return _12n;
}
function d3Scene(_12s) {
var _12t = null, _12u;
try {
var _12v = app.project.activeSequence, _12w, _12x; if (!_12v || _12v.sequenceID !== _12s.id) return "ERR:La séquence a changé."; var _12y = d3Item(_12s.fo); if (!_12y) return "ERR:Fichier de la scène introuvable.";
var _12z = Number(_12v.timebase), _130 = Math.round(Number(_12v.getPlayerPosition().ticks) / _12z) - _12s.avance, _131 = _130 * _12z, _132, _133, _134, _135, _136;
if (_12s.remplace) { _12x = d3Sous(_12v); if (!_12x) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; _131 = Number(_12x.o.c.start.ticks); }
else if (_130 < 0) return "ERR:Il manque " + (-_130) + " images avant la tête de lecture : décale ton montage, ou choisis « Début ici ».";
if (_12x) d3Retire(_12x);
_132 = _131 + _12s.n * _12z; _133 = d3Pistes(_12v, _131, _132, 1); if (!_133) return "ERR:Ajoute une piste vidéo libre au-dessus."; _134 = _12v.videoTracks[_133[0]];
_12y.setInPoint(0, 4); _12y.setOutPoint((_12s.n * _12z - _12z / 4) / RT_TICKS, 4); _134.overwriteClip(_12y, rtT(_131)); for (_12u = 0; _12u < _134.clips.numItems; _12u++) if (Math.abs(Number(_134.clips[_12u].start.ticks) - _131) < _12z / 2) _12t = _134.clips[_12u];
if (!_12t) return "ERR:Scène non posée."; _12t.end = rtT(_132); if (Math.abs(Number(_12t.end.ticks) - _132) > _12z) throw new Error("Longueur refusée par Premiere."); _12t.name = D3_NOM + _12s.nom;
if (_12s.fondu > 0) { _135 = _12t.components[0].properties[0]; _135.setTimeVarying(true); for (_12u = 0; _12u < 2; _12u++) { _136 = new Time(); _136.ticks = String(Math.round(Number(_12t.inPoint.ticks) + (_12u ? _12s.n - 1 : Math.max(0, _12s.n - 1 - _12s.fondu)) * _12z)); _135.addKey(_136); _135.setValueAtKey(_136, _12u ? 0 : 100, false); } }
try { var _137 = _12v.getSelection(); for (_12w = 0; _137 && _12w < _137.length; _12w++) _137[_12w].setSelected(false, false); } catch (_138) {} _12t.components[1].properties[1].setValue(_12s.ech, true);
return "OK:" + _133[0];
} catch (_139) { if (_12t) try { _12t.remove(false, false); } catch (_13a) {} return "ERR:" + _139.toString() + " (ligne " + _139.line + ")"; }
}
function d3Pose(_13b) {
var _13c = [];
try {
var _13d = app.project.activeSequence, _13e, _13f, _13g; if (!_13d || _13d.sequenceID !== _13b.id) return "ERR:La séquence a changé.";
var _13h, _13i, _13j = _13b.ff ? d3Item(_13b.ff) : (_13b.deco ? rtModele(_13d) : null); for (_13e = 0; _13e < _13b.L.length; _13e++) if (!(_13b.L[_13e].it = d3Item(_13b.L[_13e].fo))) return "ERR:Fichier de l'objet introuvable : " + _13b.L[_13e].nom; if (_13b.ff && !_13j) return "ERR:Fichier du fond introuvable."; if (_13b.deco && !_13j) return "ERR:Calque modèle absent."; if (_13b.deco) rtRepere(_13j);
var _13k = Number(_13d.timebase), _13l = RT_TICKS, _13m = Math.round(Number(_13b.pos || _13d.getPlayerPosition().ticks) / _13k) * _13k, _13n = _13b.n, _13o = null, _13p = [], _13q = [];
if (_13b.remplace) { var _13r = d3Sous(_13d); if (!_13r) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; if (_13b.vs && String(_13r.o.c.start.ticks) !== _13b.vs) return "ERR:La tête de lecture ou la sélection a changé : remets-toi sur l'objet et recommence."; _13m = Number(_13r.o.c.start.ticks); try { _13o = _13r.o.c.components[1].properties[0].isTimeVarying() ? null : _13r.o.c.components[1].properties[0].getValue(); } catch (_14c) {} d3Retire(_13r); }
var _13s = _13m + _13n * _13k;
var _13t = _13j ? 2 : 1; _13p = d3Pistes(_13d, _13m, _13s, _13t); if (!_13p) return "ERR:Ajoute une piste vidéo libre au-dessus.";
function _13u(_14d, _14e, _14f, _14g, _14h, _14i) {
var _14j = _13m + _14h * _13k, _14k; _14k = _14j + _14i * _13k;
_14d.setInPoint(_14g, 4); _14d.setOutPoint(_14g + (_14i * _13k - _13k / 4) / _13l, 4); var _14l = _13d.videoTracks[_14e], _14m = null, _14n; _14l.overwriteClip(_14d, rtT(_14j)); for (_14n = 0; _14n < _14l.clips.numItems; _14n++) if (Math.abs(Number(_14l.clips[_14n].start.ticks) - _14j) < _13k / 2) _14m = _14l.clips[_14n];
if (!_14m) throw new Error("Objet non posé."); _13c.push(_14m); _14m.end = rtT(_14k); if (Math.abs(Number(_14m.end.ticks) - _14k) > _13k) throw new Error("Longueur refusée par Premiere."); _14m.name = _14f; return _14m;
}
function _13v(_14o, _14p, _14q) { var _14r = coEffet(RT_FX[_14q][1]), _14s = _14r ? coPoseFx(_14o, _14p, _14r) : null; if (!_14s || _14s.matchName !== RT_FX[_14q][0]) { _13q.push(RT_FX[_14q][1][0]); return null; } return _14s; }
function _13w(_14t) { for (var _14u = 1; _14u < _13i.length; _14u++) if (Math.abs(_13i[_14u][_14t] - _13i[0][_14t]) > 1e-3) return true; return false; }
function _13x(_14v, _14w, _14x, _14y) {
var _14z = Number(_14w.inPoint.ticks), _150, _151, _152 = false; for (_150 = 0; _150 < _14x.length; _150++) if (_13w(_14x[_150])) _152 = true; if (!_152) { _14v.setValue(_14y(_13i[0]), false); return; }
_14v.setTimeVarying(true); for (_150 = 0; _150 < _13i.length; _150++) { _151 = new Time(); _151.ticks = String(Math.round(_14z + _13i[_150][0] * _13k)); _14v.addKey(_151); _14v.setValueAtKey(_151, _14y(_13i[_150]), false); }
}
function _13y(_153, _154) { if (!_13w(6) && !(_13i[0][6] > 0)) return; var _155 = _13v(_153, _154, "teinte"); if (!_155) return; _155.properties[0].setColorValue(255, 255, 255, 255, false); _155.properties[1].setColorValue(255, 255, 255, 255, false); _13x(_155.properties[2], _153, [6], function (_156) { return _156[6]; }); }
if (_13b.deco) {
var _13z = _13u(_13j, _13p[0], D3_FOND, RT_REPERE, 0, _13n), _140;
function _141(_157, _158) { var _159 = Number(_13z.inPoint.ticks), _15a = _13b.deco.K, _15b, _15c; if (_13n < 3) { _157.setValue(_158(1), false); return; } _157.setTimeVarying(true); for (_15b = 0; _15b < _15a.length; _15b++) { if (_15b && _15b < _15a.length - 1 && _15a[_15b - 1] === _15a[_15b] && _15a[_15b + 1] === _15a[_15b]) continue; _15c = new Time(); _15c.ticks = String(Math.round(_159 + _15b * _13k)); _157.addKey(_15c); _157.setValueAtKey(_15c, _158(_15a[_15b]), false); } }
if (_13b.deco.sombre > 0 && (_140 = _13v(_13z, _13p[0], "niveaux"))) { _141(_140.properties[2], function (_15d) { return 16 * _15d * _13b.deco.sombre; }); _141(_140.properties[3], function (_15e) { return 255 - 239 * _15e * _13b.deco.sombre; }); }
if (_13b.deco.flou > 0 && (_140 = _13v(_13z, _13p[0], "flou"))) { _140.properties[2].setValue(true, false); _141(_140.properties[0], function (_15f) { return _15f * _13b.deco.flou; }); }
} else if (_13j) { _13i = _13b.K; var _142 = _13u(_13j, _13p[0], D3_FOND, 0, 0, _13n), _143 = _142.components[1].properties[1], _144 = Number(_142.inPoint.ticks), _145, _146; _13y(_142, _13p[0]); if (_13n < 3) _143.setValue(_13b.echF * 1.04, false); else { _143.setTimeVarying(true); for (_145 = 0; _145 < 2; _145++) { _146 = new Time(); _146.ticks = String(Math.round(_144 + _145 * (_13n - 1) * _13k)); _143.addKey(_146); _143.setValueAtKey(_146, _13b.echF * (1.04 + _145 * 0.04 * _13n * _13k / _13l), false); } } }
var _147 = _13p[_13t - 1], _148, _149;
for (_13h = 0; _13h < _13b.L.length; _13h++) {
_13i = _13b.L[_13h].K; _148 = _13u(_13b.L[_13h].it, _147, D3_NOM + _13b.L[_13h].nom, _13b.deb || 0, _13b.L[_13h].d, _13b.L[_13h].n); _148.components[1].properties[1].setValue(_13b.ech, false); if (_13o) try { _148.components[1].properties[0].setValue(_13o, false); } catch (_15g) {}
if (_13b.plein) { if (_149 = _13v(_148, _147, "teinte")) { _149.properties[0].setColorValue(255, _13b.plein[0], _13b.plein[1], _13b.plein[2], false); _149.properties[1].setColorValue(255, _13b.plein[0], _13b.plein[1], _13b.plein[2], false); _149.properties[2].setValue(100, false); } }
else if (_13b.reflet > 0 && (_149 = _13v(_148, _147, "teinte"))) { _149.properties[0].setColorValue(255, 0, 0, 0, false); _149.properties[1].setColorValue(255, _13b.coul[0], _13b.coul[1], _13b.coul[2], false); _149.properties[2].setValue(_13b.reflet, false); }
_13y(_148, _147);
if (_13w(7) && (_149 = _13v(_148, _147, "flou"))) _13x(_149.properties[0], _148, [7], function (_15h) { return _15h[7]; });
if (_13b.ombre > 0 && (_149 = _13v(_148, _147, "ombre"))) { _149.properties[0].setColorValue(255, 0, 0, 0, false); _149.properties[1].setValue(_13b.ombre * 2.55, false); _149.properties[2].setValue(180 - (_13b.miroir ? -1 : 1) * (_13b.angle || 0), false); _149.properties[3].setValue(28, false); _149.properties[4].setValue(60, false); }
if ((_13w(1) || _13w(2) || _13w(3) || _13w(4) || _13w(8) || Math.abs(_13i[0][8] - 1) > 0.001 || Math.abs(_13i[0][3] - 100) > 0.01 || Math.abs(_13i[0][4]) > 0.01 || _13i[0][1] || _13i[0][2] || _13b.miroir) && (_149 = _13v(_148, _147, "transfo"))) {
_149.properties[0].setValue([0.5, 0.5], false); _149.properties[2].setValue(false, false); _149.properties[9].setValue(false, false); _149.properties[10].setValue(200, false);
_13x(_149.properties[1], _148, [1, 2], function (_15i) { return [0.5 + _15i[1], 0.5 + _15i[2]]; }); _13x(_149.properties[3], _148, [3], function (_15j) { return Math.max(0.01, _15j[3]); }); _13x(_149.properties[4], _148, [3, 8], function (_15k) { var _15l = _15k[3] * _15k[8] * (_13b.miroir ? -1 : 1); return Math.abs(_15l) < 0.01 ? 0.01 : _15l; }); _13x(_149.properties[7], _148, [4], function (_15m) { return _15m[4]; });
}
if (_13w(5)) _13x(_148.components[0].properties[0], _148, [5], function (_15n) { return _15n[5]; });
}
try { var _14a = _13d.getSelection(); for (_13e = 0; _14a && _13e < _14a.length; _13e++) _14a[_13e].setSelected(false, false); } catch (_15o) {} _148.components[1].properties[1].setValue(_13b.ech, true);
for (_13e = _13q.length - 1; _13e > 0; _13e--) for (_13f = 0; _13f < _13e; _13f++) if (_13q[_13f] === _13q[_13e]) { _13q.splice(_13e, 1); break; } return "OK:" + _147 + "/" + _13q.join(", ");
} catch (_15p) { for (var _14b = 0; _14b < _13c.length; _14b++) try { _13c[_14b].remove(false, false); } catch (_15q) {} return "ERR:" + _15p.toString() + " (ligne " + _15p.line + ")"; }
}
function d3Enleve() {
try { var _15r = app.project.activeSequence; if (!_15r) return "ERR:Ouvre une séquence d'abord."; var _15s = d3Sous(_15r); if (!_15s) return "OK:0"; d3Retire(_15s); return "OK:" + _15s.S.length; } catch (_15t) { return "ERR:" + _15t.toString(); }
}
var PO_NOM = "PARTICULES · ", PO_OVE = "OVERLAY · ";
function poEst(_15u) { return _15u.name.indexOf(PO_NOM) === 0 || _15u.name.indexOf(PO_OVE) === 0; }
function poSous(_15v) {
var _15w = Number(_15v.getPlayerPosition().ticks), _15x = null, _15y, _15z, _160, _161, _162, _163, _164 = true;
for (_15y = 0; _15y < 2 && !_15x; _15y++) for (_15z = _15v.videoTracks.numTracks - 1; _15z >= 0 && !_15x; _15z--) for (_160 = 0; _160 < _15v.videoTracks[_15z].clips.numItems; _160++) { _161 = _15v.videoTracks[_15z].clips[_160]; if (poEst(_161) && (_15y ? Number(_161.start.ticks) <= _15w && Number(_161.end.ticks) > _15w : _161.isSelected())) { _15x = { c: _161, p: _15z }; break; } }
if (!_15x) return null; _163 = [_15x.c]; _162 = _15v.videoTracks[_15x.p].clips;
while (_164) { _164 = false; for (_160 = 0; _160 < _162.numItems; _160++) { _161 = _162[_160]; if (_161.name !== _15x.c.name || _161.projectItem.nodeId !== _15x.c.projectItem.nodeId) continue; if (String(_161.end.ticks) === String(_163[0].start.ticks)) { _163.unshift(_161); _164 = true; } else if (String(_161.start.ticks) === String(_163[_163.length - 1].end.ticks)) { _163.push(_161); _164 = true; } } }
return { S: _163, p: _15x.p };
}
function poIci() {
try { var _165 = app.project.activeSequence, _166 = Number(_165.getPlayerPosition().ticks), _167 = "OK:", _168, _169, _16a; for (_168 = 0; _168 < _165.videoTracks.numTracks; _168++) for (_169 = 0; _169 < _165.videoTracks[_168].clips.numItems; _169++) { _16a = _165.videoTracks[_168].clips[_169]; if (Number(_16a.start.ticks) <= _166 && Number(_16a.end.ticks) > _166 && !rtOff(_16a)) { if (lumEst(_16a)) _167 += "L"; else if (poEst(_16a)) _167 += "P"; } } return _167; } catch (_16b) { return "OK:"; }
}
function poInfo() {
try {
var _16c = app.project.activeSequence, _16d, _16e = ""; if (!_16c) return "NON"; _16d = poSous(_16c); if (!_16d) return "RIEN"; try { _16e = new File(_16d.S[0].projectItem.getMediaPath()).name; } catch (_16f) {}
return rtJson({ nom: _16d.S[0].name, f: decodeURIComponent(_16e), s: String(_16d.S[0].start.ticks), e: String(_16d.S[_16d.S.length - 1].end.ticks), op: Number(_16d.S[0].components[0].properties[0].getValue()) });
} catch (_16g) { return "NON"; }
}
function poItem(_16h, _16i, _16j) {
var _16k = app.project.rootItem, _16l = null, _16m, _16n = new File(_16h).fsName, _16o, _16p, _16q = _16i ? "RED PARTICULES" : "RED OVERLAYS"; for (_16m = 0; _16m < _16k.children.numItems; _16m++) if (_16k.children[_16m].name === _16q && _16k.children[_16m].type === 2) _16l = _16k.children[_16m];
if (!_16l) _16l = _16k.createBin(_16q);
function _16r() { for (var _16s = _16l.children.numItems - 1; _16s >= 0; _16s--) try { if (new File(_16l.children[_16s].getMediaPath()).fsName === _16n) return _16l.children[_16s]; } catch (_16t) {} return null; }
_16o = _16r(); if (_16o) return _16o; if (!new File(_16h).exists) return null; app.project.importFiles([_16n], true, _16l, !!_16i); _16o = _16r(); if (!_16o) return null;
if (_16i) { _16p = _16o.getFootageInterpretation(); if (Math.abs(_16p.frameRate - _16j) > 0.0005) { _16p.frameRate = _16j; _16o.setFootageInterpretation(_16p); } }
try { _16o.setScaleToFrameSize(); } catch (_16u) {}
return _16o;
}
function poPose(_16v) {
var _16w = [], _16x, _16y = "";
try {
var _16z = app.project.activeSequence, _170, _171, _172, _173, _174, _175, _176, _177, _178, _179, _17a, _17b; if (!_16z || _16z.sequenceID !== _16v.id) return "ERR:La séquence a changé."; _171 = Number(_16z.timebase);
_179 = poItem(_16v.f, _16v.suite, RT_TICKS / _171); if (!_179) return "ERR:Fichier introuvable."; _172 = Number(_16v.s); _173 = Number(_16v.e);
if (_16v.suite) _175 = _16v.n; else { try { _179.clearInPoint(); _179.clearOutPoint(); } catch (_17d) {} _175 = Math.floor((_179.getOutPoint().seconds - _179.getInPoint().seconds) * RT_TICKS / _171 + 0.01); } if (!(_175 > 0)) return "ERR:Durée du fichier illisible.";
if ((_173 - _172) / _171 / _175 > 60) return "ERR:Trop long à remplir avec ce fichier : choisis un plan plus court.";
if (_16v.remplace) { _170 = poSous(_16z); if (!_170) return "ERR:Mets la tête de lecture sur un calque déjà posé."; if (_16v.vs && (String(_170.S[0].start.ticks) !== _16v.vs || String(_170.S[_170.S.length - 1].end.ticks) !== _16v.ve)) return "ERR:La tête de lecture ou la sélection a changé : remets-toi sur le calque et recommence."; _176 = _170.p; _177 = _16z.videoTracks[_176]; _17b = _177.isLocked(); for (_178 = 0; _178 < _177.clips.numItems; _178++) if (Number(_177.clips[_178].start.ticks) < _173 - _171 / 2 && Number(_177.clips[_178].end.ticks) > _172 + _171 / 2) { for (_174 = 0, _16x = false; _174 < _170.S.length; _174++) if (_170.S[_174].nodeId === _177.clips[_178].nodeId) _16x = true; if (!_16x) _17b = true; } _16x = null;
for (_178 = _170.S.length - 1; _178 >= 0; _178--) _170.S[_178].remove(false, false); _16y = " L'ancien a été retiré : fais Ctrl+Z pour le retrouver."; if (_17b) { _176 = d3Pistes(_16z, _172, _173, 1); if (!_176) return "ERR:Ajoute une piste vidéo libre au-dessus." + _16y; _176 = _176[0]; } }
else { _176 = d3Pistes(_16z, _172, _173, 1); if (!_176) return "ERR:Ajoute une piste vidéo libre au-dessus."; _176 = _176[0]; }
_177 = _16z.videoTracks[_176]; try { var _17c = _16z.getSelection(); for (_178 = 0; _17c && _178 < _17c.length; _178++) _17c[_178].setSelected(false, false); } catch (_17e) {}
for (_174 = _172; _174 < _173 - _171 / 2; _174 += _175 * _171) {
_17a = Math.min(_173, _174 + _175 * _171); _179.setInPoint(0, 4); _179.setOutPoint((_17a - _174 - _171 / 4) / RT_TICKS, 4); _177.overwriteClip(_179, rtT(_174)); _16x = null; for (_178 = 0; _178 < _177.clips.numItems; _178++) if (Math.abs(Number(_177.clips[_178].start.ticks) - _174) < _171 / 2) _16x = _177.clips[_178];
if (!_16x) throw new Error("Calque non posé."); _16w.push(_16x); _16x.end = rtT(_17a); if (Math.abs(Number(_16x.end.ticks) - _17a) > _171) throw new Error("Longueur refusée par Premiere.");
_16x.name = (_16v.suite ? PO_NOM : PO_OVE) + _16v.nom; _16x.components[0].properties[1].setValue(_16v.fus, false); _16x.components[0].properties[0].setValue(_16v.op, false); _16x.components[1].properties[1].setValue(_16v.ech, _17a >= _173 - _171 / 2);
}
return "OK:" + _176 + "/" + _16w.length;
} catch (_17f) { for (_17b = 0; _17b < _16w.length; _17b++) try { _16w[_17b].remove(false, false); } catch (_17g) {} return "ERR:" + _17f.toString() + " (ligne " + _17f.line + ")." + _16y; }
}
function poEnleve() { try { var _17h = app.project.activeSequence, _17i, _17j; if (!_17h) return "ERR:Ouvre une séquence d'abord."; _17i = poSous(_17h); if (!_17i) return "OK:0"; for (_17j = _17i.S.length - 1; _17j >= 0; _17j--) _17i.S[_17j].remove(false, false); return "OK:1"; } catch (_17k) { return "ERR:" + _17k.toString(); } }
function mirInfo() {
try {
var _17l = [], _17m = ""; try { _17m = new File(app.project.path).parent.fsName; } catch (_17o) {}
function _17n(_17p) { for (var _17q = 0; _17q < _17p.children.numItems; _17q++) { var _17r = _17p.children[_17q]; if (_17r.type === 2) _17n(_17r); else if (_17r.type === 1) try { var _17s = _17r.getMediaPath(); if (_17s && _17l.length < 5000) _17l.push(String(_17s)); } catch (_17t) {} } }
_17n(app.project.rootItem); return rtJson({ dossier: _17m, medias: _17l });
} catch (_17u) { return rtJson({ err: _17u.toString() }); }
}
function mirImporte(_17v) {
try {
var _17w = app.project.rootItem, _17x = null, _17y, _17z = {}, _180 = null, _181 = app.project.sequences, _182 = 0; for (_17y = 0; _17y < _181.numSequences; _17y++) _17z[_181[_17y].sequenceID] = 1;
for (_17y = 0; _17y < _17w.children.numItems; _17y++) if (_17w.children[_17y].name === "MIROIR" && _17w.children[_17y].type === 2) _17x = _17w.children[_17y]; if (!_17x) _17x = _17w.createBin("MIROIR");
app.project.importFiles([new File(_17v).fsName], true, _17x, false); _181 = app.project.sequences; for (_17y = 0; _17y < _181.numSequences; _17y++) if (!_17z[_181[_17y].sequenceID]) _180 = _181[_17y];
if (!_180) return "ERR:Premiere n'a pas créé la séquence."; app.project.openSequence(_180.sequenceID); var _183 = 0, _184, _185;
for (_184 = 0; _184 < _180.videoTracks.numTracks; _184++) for (_185 = 0; _185 < _180.videoTracks[_184].clips.numItems; _185++) { _183++; try { if (_180.videoTracks[_184].clips[_185].projectItem.isOffline()) _182++; } catch (_186) {} }
return "OK:" + _183 + "/" + _182 + "/" + _180.name;
} catch (_187) { return "ERR:" + _187.toString() + " (ligne " + _187.line + ")"; }
}
function macInfos() {
try {
var _188 = app.project.activeSequence, _189 = [], _18a = [], _18b, _18c, _18d, _18e, _18f, _18g, _18h; if (!_188) return "ERR:Ouvre d'abord une séquence.";
for (_18f = 0; _18f < 2; _18f++) { _18e = _18f ? _188.audioTracks : _188.videoTracks; for (_18b = 0; _18b < _18e.numTracks; _18b++) for (_18c = 0; _18c < _18e[_18b].clips.numItems; _18c++) { if (_189.length >= 1500) break; _18d = _18e[_18b].clips[_18c]; _189.push([(_18f ? "A" : "V") + (_18b + 1), _18d.name, Math.round(_18d.start.seconds * 1000) / 1000, Math.round(_18d.end.seconds * 1000) / 1000, Math.round(_18d.inPoint.seconds * 1000) / 1000]); } }
try { _18g = _188.markers.getFirstMarker(); _18h = 0; while (_18g && _18h++ < 300) { _18a.push([Math.round(_18g.start.seconds * 1000) / 1000, _18g.name, _18g.comments]); _18g = _188.markers.getNextMarker(_18g); } } catch (_18i) {}
return rtJson({ projet: app.project.name, sequence: _188.name, id: _188.sequenceID, l: Number(_188.frameSizeHorizontal), h: Number(_188.frameSizeVertical), fps: RT_TICKS / Number(_188.timebase), tete: _188.getPlayerPosition().seconds, fin: Number(_188.end) / RT_TICKS, entree: Number(_188.getInPoint()), sortie: Number(_188.getOutPoint()), plans: _189, marqueurs: _18a });
} catch (_18j) { return "ERR:" + _18j.toString() + " (ligne " + _18j.line + ")"; }
}
function macImage(_18k, _18l) {
var _18m = app.project.activeSequence, _18n, _18o = "OK"; if (!_18m) return "ERR:Ouvre d'abord une séquence."; _18n = _18m.getPlayerPosition().ticks;
try { app.enableQE(); if (_18k >= 0) _18m.setPlayerPosition(String(Math.round(_18k * RT_TICKS / Number(_18m.timebase)) * Number(_18m.timebase))); lumPhoto(_18l, true); } catch (_18p) { _18o = "ERR:" + _18p.toString(); }
if (_18k >= 0) _18m.setPlayerPosition(_18n);
return _18o;
}
function macVideo(_18q, _18r, _18s) {
var _18t = app.project.activeSequence, _18u = "ERR:Export impossible.", _18v = ["High Quality 720 HD.epr", "YouTube 720p HD.epr", "Vimeo 720p HD.epr", "02 - Match Source - Low bitrate.epr"], _18w, _18x, _18y, _18z = null, _190, _191, _192, _193; if (!_18t) return "ERR:Ouvre d'abord une séquence.";
_193 = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""); _18w = [_193 + "/MediaIO", _193 + "/Contents/MediaIO", _193.replace(/\/[^\/]*$/, "") + "/MediaIO", _193.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"];
for (_18x = 0; _18x < _18w.length && !_18z; _18x++) for (_18y = 0; _18y < _18v.length && !_18z; _18y++) { _190 = new File(_18w[_18x] + "/systempresets/4E49434B_48323634/" + _18v[_18y]); if (_190.exists) _18z = _190.fsName; }
if (!_18z) return "ERR:Préréglage d'export introuvable (" + _193 + ")";
_191 = Number(_18t.getInPoint()); _192 = Number(_18t.getOutPoint());
try { _18t.setInPoint(rtPile(_18q)); _18t.setOutPoint(rtPile(_18r)); _190 = new File(_18s); _18u = _18t.exportAsMediaDirect(_190.fsName, _18z, 1); _18u = _190.exists && _190.length > 1000 ? "OK" : "ERR:Premiere n'a pas exporté le passage : " + _18u; } catch (_194) { _18u = "ERR:" + _194.toString(); }
try { _18t.setInPoint(rtPile(_191)); _18t.setOutPoint(rtPile(_192)); } catch (_195) {}
return _18u;
}

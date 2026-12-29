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
try { if (Math.abs(_3h.outPoint.seconds - _3h.inPoint.seconds - _3q) > 0.1) { _3j.etat = "inverse"; return; } } catch (_3u) {}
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
try { if (rtEstRed(_33)) continue; } catch (_3v) {}
_34 = _32 ? [] : bsLies(_33, _2y); _35(_33, _34);
}
var _36 = [], _37 = {}, _38, _39, _3a = true, _3b, _3c, _3d;
for (_31 = 0; _31 < _2z.length; _31++) for (_32 = 0; _32 < _2z[_31].membres.length; _32++) _37[_2z[_31].membres[_32].nodeId] = _2z[_31];
for (_32 = 0; _32 < 2; _32++) { _3b = _32 ? _2u.audioTracks : _2u.videoTracks; for (_38 = 0; _38 < _3b.numTracks; _38++) { _34 = []; for (_31 = 0; _31 < _3b[_38].clips.numItems; _31++) { _39 = _3b[_38].clips[_31]; _34.push({ d: _39.start.seconds, f: _39.end.seconds, g: _37[_39.nodeId] || null }); } _36.push(_34); } }
function _3e(_3w) { return _3w && (_3w.etat === "ok" || _3w.etat === "rogne"); }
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
function bsPhoto(_3x) {
var _3y = [], _3z = [_3x.videoTracks, _3x.audioTracks], _40, _41, _42, _43;
for (_40 = 0; _40 < 2; _40++) for (_41 = 0; _41 < _3z[_40].numTracks; _41++) for (_42 = 0; _42 < _3z[_40][_41].clips.numItems; _42++) {
_43 = _3z[_40][_41].clips[_42]; _3y.push({ c: _43, id: _40 + "/" + _41 + "/" + _43.nodeId, d: _43.start.seconds, f: _43.end.seconds, i: _43.inPoint.seconds });
}
return _3y;
}
function bsMemePhoto(_44, _45, _46) {
if (_44.length !== _45.length) return false;
var _47 = {}, _48, _49; for (_48 = 0; _48 < _45.length; _48++) _47[_45[_48].id] = _45[_48];
for (_48 = 0; _48 < _44.length; _48++) { _49 = _47[_44[_48].id]; if (!_49 || Math.abs(_49.d - _44[_48].d) > _46 || Math.abs(_49.f - _44[_48].f) > _46) return false; }
return true;
}
function bsGardeRetour(_4a, _4b) { var _4c = bsPhoto(_4a); if (!bsMemePhoto(_4b, _4c, 0.001)) BS_RETOUR = { seq: _4a.sequenceID, avant: _4b, apres: _4c }; }
function bsRevenir() {
try {
var _4d = app.project.activeSequence, _4e = BS_RETOUR, _4f, _4g, _4h, _4i, _4j, _4k = 0, _4l = {}, _4m = [], _4n;
if (!_4e) return "ERR:retour_rien";
if (!_4d || _4d.sequenceID !== _4e.seq) return "ERR:retour_sequence";
_4j = Number(_4d.timebase) / 254016000000 / 2;
var _4o = bsPhoto(_4d); if (!bsMemePhoto(_4e.apres, _4o, _4j)) return "ERR:retour_change";
for (_4f = 0; _4f < _4e.avant.length; _4f++) _4l[_4e.avant[_4f].id] = _4e.avant[_4f];
for (_4f = 0; _4f < _4o.length; _4f++) { _4i = _4l[_4o[_4f].id]; if (!_4i) return "ERR:retour_change"; if (Math.abs(_4i.d - _4o[_4f].d) > _4j || Math.abs(_4i.f - _4o[_4f].f) > _4j) _4m.push({ c: _4o[_4f].c, y: _4i, dep: _4i.d - _4o[_4f].d, d: _4o[_4f].d }); }
_4m.sort(function (_4p, _4q) { if ((_4p.dep > 0) !== (_4q.dep > 0)) return _4p.dep > 0 ? -1 : 1; return _4p.dep > 0 ? _4q.d - _4p.d : _4p.d - _4q.d; });
for (_4f = 0; _4f < _4m.length; _4f++) {
_4i = _4m[_4f].y; _4g = _4m[_4f].c;
if (Math.abs(_4g.start.seconds - _4i.d) > _4j) _4g.move(_4i.d - _4g.start.seconds);
if (Math.abs(_4g.inPoint.seconds - _4i.i) > _4j) { _4h = new Time(); _4h.seconds = _4i.i; _4g.inPoint = _4h; }
if (Math.abs(_4g.end.seconds - _4i.f) > _4j) { _4h = new Time(); _4h.seconds = _4i.f; _4g.end = _4h; }
_4k++;
}
BS_RETOUR = null;
return bsMemePhoto(_4e.avant, bsPhoto(_4d), _4j) ? "OK:" + _4k : "ERR:retour_partiel";
} catch (_4r) { return "ERR:" + _4r.toString(); }
}
function bsCaleSelection(_4s, _4t) {
try {
var _4u = parseFloat(_4s), _4v = app.project.activeSequence, _4w, _4x, _4y, _4z, _50, _51, _52, _53 = [], _54 = false;
if (isNaN(_4u)) return "ERR:bad_anchor";
if (!_4v) return "ERR:no_sequence";
var _55 = bsPlanCalage(_4v, _4u);
if (!_55) return "ERR:no_selection";
for (_4w = 0; _4w < _55.G.length; _4w++) if (_55.G[_4w].marque) _54 = true;
if (!_54) return "ERR:no_marked_selection";
var _56 = _4t ? bsPhoto(_4v) : null;
for (_4w = 0; _4w < _55.G.length; _4w++) {
_4y = _55.G[_4w];
if (_4t && (_4y.etat === "ok" || _4y.etat === "rogne")) {
var _57 = []; for (_4x = 0; _4x < _4y.membres.length; _4x++) _57.push([_4y.membres[_4x].start.seconds, _4y.membres[_4x].end.seconds]);
for (_4x = 0; _4x < _4y.membres.length; _4x++) {
_4z = _4y.membres[_4x]; _50 = _57[_4x][0]; _51 = _57[_4x][1];
if (_50 + _4y.dep >= -_55.im / 2) { if (Math.abs(_4z.start.seconds - _50) < _55.im / 2) _4z.move(_4y.dep); continue; }
_52 = new Time(); _52.seconds = _4z.inPoint.seconds - (_50 + _4y.dep); _4z.inPoint = _52;
if (Math.abs(_4z.start.seconds) > _55.im / 2) _4z.move(-_4z.start.seconds);
_52 = new Time(); _52.seconds = _51 + _4y.dep; if (_4z.end.seconds > _52.seconds + _55.im / 2) _4z.end = _52;
}
}
_53.push(_4y.etat + "\t" + (Math.round(_4y.dep * 100) / 100) + "\t" + _4y.nom);
}
if (_4t) bsGardeRetour(_4v, _56);
return "OK:" + _53.join("\n");
} catch (_58) { return "ERR:" + _58.toString(); }
}
function bsSecToTC(_59, _5a, _5b) {
var _5c = Math.round(_59 * _5a);
if (_5b) {
var _5d = Math.round(_5a) / 15, _5e = Math.round(_5a) * 60 - _5d, _5f = _5e * 10 + _5d, _5g = Math.floor(_5c / _5f), _5h = _5c % _5f;
_5c += 9 * _5d * _5g + (_5h > _5d ? _5d * Math.floor((_5h - _5d) / _5e) : 0);
}
var _5i = _5c % Math.round(_5a);
var _5j = Math.floor(_5c / Math.round(_5a));
var _5k = _5j % 60;
var _5l = Math.floor(_5j / 60) % 60;
var _5m = Math.floor(_5j / 3600);
function _5n(_5o) { return (_5o < 10 ? "0" : "") + _5o; }
return _5n(_5m) + ":" + _5n(_5l) + ":" + _5n(_5k) + ":" + _5n(_5i);
}
function bsCutMeasures(_5p, _5q) {
try {
var _5r = app.project.activeSequence;
if (!_5r) return "ERR:no_sequence";
if (!_5p) return "ERR:no_times";
app.enableQE();
var _5s = qe.project.getActiveSequence();
if (!_5s) return "ERR:qe_no_sequence";
var _5t = _5r.getSettings();
var _5u = 254016000000 / _5t.videoFrameRate.ticks;
var _5v = _5r.videoDisplayFormat === 102 || _5r.videoDisplayFormat === 106, _5w = Number(_5r.zeroPoint) / 254016000000 || 0, _5x = false;
if (_5w && String(_5s.CTI.timecode).replace(/[;.,]/g, ":") === bsSecToTC(_5r.getPlayerPosition().seconds, _5u, _5v)) _5w = 0;
var _5y = _5p.split(",");
var _5z = _5s.numVideoTracks;
var _60 = _5s.numAudioTracks;
var _61 = 0, _62 = [];
for (var _63 = 0; _63 < _5r.videoTracks.numTracks; _63++) {
_62[_63] = [];
for (var _64 = 0; _64 < _5r.videoTracks[_63].clips.numItems; _64++) {
var _65 = _5r.videoTracks[_63].clips[_64];
if (cbNous(_65) || coEstStyle(_65) || coEstBase(_65)) _62[_63].push([_65.start.seconds, _65.end.seconds]);
}
}
function _66(_6l, _6m) {
var _6n = _62[_6l] || [];
for (var _6o = 0; _6o < _6n.length; _6o++) if (_6m > _6n[_6o][0] && _6m < _6n[_6o][1]) return true;
return false;
}
var _67 = []; for (var _68 = 0; _68 < _5r.videoTracks.numTracks; _68++) for (var _69 = 0; _69 < _5r.videoTracks[_68].clips.numItems; _69++) _67.push([_5r.videoTracks[_68].clips[_69].start.seconds, _5r.videoTracks[_68].clips[_69].end.seconds]);
function _6a(_6p) { for (var _6q = 0; _6q < _67.length; _6q++) if (_6p > _67[_6q][0] - 0.02 && _6p < _67[_6q][1] + 0.02) return true; return false; }
for (var _6b = 0; _6b < _5y.length; _6b++) {
var _6c = parseFloat(_5y[_6b]);
if (isNaN(_6c) || _6c < 0) continue;
var _6d = bsSecToTC(_6c + _5w, _5u, _5v), _6e = -1, _6f, _6g;
for (var _6h = 0; _6h < _5z; _6h++) {
var _6i = _5s.getVideoTrackAt(_6h);
if (!_6i || _66(_6h, _6c)) continue;
if (!_5x && _6e < 0 && _6h < _5r.videoTracks.numTracks && !_5r.videoTracks[_6h].isLocked()) { _6f = _5r.videoTracks[_6h].clips; for (_6g = 0; _6g < _6f.numItems; _6g++) if (_6f[_6g].start.seconds < _6c - 1.5 / _5u && _6f[_6g].end.seconds > _6c + 1.5 / _5u) _6e = _6h; }
_6i.razor(_6d);
}
if (_6e >= 0) {
_6f = _5r.videoTracks[_6e].clips; for (_6g = 0; _6g < _6f.numItems; _6g++) if (Math.abs(_6f[_6g].start.seconds - _6c) < 0.75 / _5u) _5x = true;
if (!_5x) return "ERR:coupe_ratee";
}
if (_5q === "1" || _5q === true) {
for (var _6j = 0; _6j < _60; _6j++) {
var _6k = _5s.getAudioTrackAt(_6j);
if (_6k) _6k.razor(_6d);
}
}
if (_6a(_6c)) _61++;
}
if (!_61) return "ERR:no_clip";
if (_5q === "1" || _5q === true) try { bsRattache(_5r); } catch (_6r) {}
return "OK:" + _61;
} catch (_6s) {
return "ERR:" + _6s.toString();
}
}
function bsDuplicateSequence() {
try {
var _6t = app.project.activeSequence;
if (!_6t) return "ERR:no_sequence";
var _6u = app.project.sequences, _6v = {}, _6w;
for (_6w = 0; _6w < _6u.numSequences; _6w++) _6v[_6u[_6w].sequenceID] = 1;
_6t.clone();
_6u = app.project.sequences;
var _6x = null;
for (_6w = 0; _6w < _6u.numSequences; _6w++) if (!_6v[_6u[_6w].sequenceID]) _6x = _6u[_6w];
if (_6x) {
app.project.openSequence(_6x.sequenceID);
return "OK:" + _6x.name;
}
return "OK:copie creee (ouvre-la dans le panneau Projet)";
} catch (_6y) {
return "ERR:" + _6y.toString();
}
}
function bsCutAtPlayhead(_6z) {
try {
var _70 = app.project.activeSequence;
if (!_70) return "ERR:no_sequence";
var _71 = _70.getPlayerPosition();
return bsCutMeasures("" + _71.seconds, _6z);
} catch (_72) {
return "ERR:" + _72.toString();
}
}
function bsGetProjectName() {
try {
if (!app.project) return "ERR:no_project";
return "OK:" + app.project.name;
} catch (_73) {
return "ERR:" + _73.toString();
}
}
function bsPing() {
try {
var _74 = app.project.activeSequence;
if (!_74) return "ERR:no_sequence";
return "OK:" + _74.name;
} catch (_75) {
return "ERR:" + _75.toString();
}
}
function bsGapTargetTracks(_76) {
var _77 = _76.getSelection();
var _78 = {}, _79 = false;
if (_77 && _77.length) {
for (var _7a = 0; _7a < _77.length; _7a++) {
if (_77[_7a] && _77[_7a].nodeId != null) { _78[_77[_7a].nodeId] = true; _79 = true; }
}
}
var _7b = [];
function _7c(_7d, _7e) {
for (var _7f = 0; _7f < _7d.numTracks; _7f++) {
var _7g = _7d[_7f];
if (!_79) { _7b.push({ track: _7g, label: _7e + (_7f + 1) }); continue; }
for (var _7h = 0; _7h < _7g.clips.numItems; _7h++) {
if (_7g.clips[_7h] && _78[_7g.clips[_7h].nodeId]) { _7b.push({ track: _7g, label: _7e + (_7f + 1) }); break; }
}
}
}
_7c(_76.videoTracks, "V");
_7c(_76.audioTracks, "A");
return { tracks: _7b, hasSel: _79 };
}
function bsGapPlanForTrack(_7i) {
var _7j = [];
for (var _7k = 0; _7k < _7i.clips.numItems; _7k++) {
var _7l = false; try { _7l = _7i.clips[_7k].isAdjustmentLayer(); } catch (_7u) {}
if (_7i.clips[_7k].name.indexOf("RED ") === 0) _7l = true;
if (!_7l) _7j.push(_7i.clips[_7k]);
}
_7j.sort(function (_7v, _7w) { return _7v.start.seconds - _7w.start.seconds; });
var _7m = [], _7n = 0, _7o = 0, _7p = 0.0005;
if (_7j.length < 2) return { gaps: 0, recovered: 0, plan: _7m };
var _7q = _7j[0].end.seconds;
for (var _7r = 1; _7r < _7j.length; _7r++) {
var _7s = _7j[_7r];
var _7t = _7s.start.seconds - _7q;
if (_7t > _7p) { _7o += _7t; _7n++; }
if (_7o > _7p) _7m.push({ item: _7s, shift: -_7o, d: _7s.start.seconds, f: _7s.end.seconds });
_7q = _7s.end.seconds;
}
return { gaps: _7n, recovered: _7o, plan: _7m };
}
function bsCle(_7x, _7y) { var _7z = ""; try { _7z = _7x.projectItem.nodeId; } catch (_80) {} return _7z ? _7z + "|" + Math.round(_7x.start.seconds / _7y) + "|" + Math.round(_7x.end.seconds / _7y) : ""; }
function bsCarteSons(_81) {
var _82 = {}, _83 = Number(_81.timebase) / 254016000000;
for (var _84 = 0; _84 < _81.audioTracks.numTracks; _84++) for (var _85 = 0; _85 < _81.audioTracks[_84].clips.numItems; _85++) {
var _86 = _81.audioTracks[_84].clips[_85], _87 = bsCle(_86, _83); if (_87) (_82[_87] = _82[_87] || []).push(_86);
}
return { M: _82, im: _83 };
}
function bsLies(_88, _89) {
var _8a = [], _8b = {}, _8c;
_8b[_88.nodeId] = 1;
function _8d(_8g) { if (_8g && !_8b[_8g.nodeId]) { _8b[_8g.nodeId] = 1; _8a.push(_8g); } }
try { var _8e = _88.getLinkedItems(); for (_8c = 0; _8e && _8c < _8e.numItems; _8c++) _8d(_8e[_8c]); } catch (_8h) {}
var _8f = _89.M[bsCle(_88, _89.im)] || []; for (_8c = 0; _8c < _8f.length; _8c++) _8d(_8f[_8c]);
return _8a;
}
function bsRattache(_8i) {
if (typeof _8i.linkSelection !== "function") return 0;
var _8j = bsCarteSons(_8i), _8k = 0, _8l = [], _8m, _8n, _8o, _8p, _8q;
var _8r = []; for (_8m = 0; _8m < _8i.videoTracks.numTracks; _8m++) _8r.push(_8i.videoTracks[_8m]); for (_8m = 0; _8m < _8i.audioTracks.numTracks; _8m++) _8r.push(_8i.audioTracks[_8m]);
for (_8m = 0; _8m < _8r.length; _8m++) { _8p = _8r[_8m].clips; for (_8n = 0; _8n < _8p.numItems; _8n++) if (_8p[_8n].isSelected()) { _8l.push(_8p[_8n]); _8p[_8n].setSelected(false, false); } }
for (_8m = 0; _8m < _8i.videoTracks.numTracks; _8m++) {
_8p = _8i.videoTracks[_8m].clips;
for (_8n = 0; _8n < _8p.numItems; _8n++) {
_8q = _8p[_8n]; var _8s = null; try { _8s = _8q.getLinkedItems(); } catch (_8u) {}
if (_8s && _8s.numItems > 1) continue;
var _8t = _8j.M[bsCle(_8q, _8j.im)]; if (!_8t) continue;
_8q.setSelected(true, false); for (_8o = 0; _8o < _8t.length; _8o++) _8t[_8o].setSelected(true, false);
_8i.linkSelection(); _8k++;
_8q.setSelected(false, false); for (_8o = 0; _8o < _8t.length; _8o++) _8t[_8o].setSelected(false, false);
}
}
for (_8n = 0; _8n < _8l.length; _8n++) _8l[_8n].setSelected(true, false);
return _8k;
}
function bsGapPlans(_8v, _8w) {
var _8x = {}, _8y = [], _8z, _90, _91, _92;
for (_8z = 0; _8z < _8v.tracks.length; _8z++) if (_8v.tracks[_8z].label.charAt(0) === "V") {
var _93 = _8v.tracks[_8z].track.clips;
for (_90 = 0; _90 < _93.numItems; _90++) { _92 = bsLies(_93[_90], _8w); for (_91 = 0; _91 < _92.length; _91++) _8x[_92[_91].nodeId] = 1; }
}
for (_8z = 0; _8z < _8v.tracks.length; _8z++) {
var _94 = _8v.tracks[_8z], _95 = false;
if (_94.label.charAt(0) === "A") for (_90 = 0; _90 < _94.track.clips.numItems && !_95; _90++) if (_8x[_94.track.clips[_90].nodeId]) _95 = true;
if (!_95) _8y.push({ label: _94.label, p: bsGapPlanForTrack(_94.track) });
}
return _8y;
}
function bsPlanCommun(_96) {
var _97 = Number(_96.timebase) / 254016000000, _98 = bsCarteSons(_96), _99 = [], _9a = [], _9b = {}, _9c = [], _9d, _9e, _9f, _9g, _9h, _9i, _9j;
for (_9d = 0; _9d < _96.videoTracks.numTracks; _9d++) {
_9h = [];
for (_9e = 0; _9e < _96.videoTracks[_9d].clips.numItems; _9e++) {
_9g = _96.videoTracks[_9d].clips[_9e];
_9i = { item: _9g, d: _9g.start.seconds, f: _9g.end.seconds, red: rtEstRed(_9g), calque: _9g.name.indexOf("RED ") === 0 };
try { if (_9g.isAdjustmentLayer()) _9i.calque = true; } catch (_9t) {}
_9i.ref = _9i.d; _9h.push(_9i);
if (!_9i.calque && !_9i.red) { _99.push(_9i); _9j = bsLies(_9g, _98); for (_9f = 0; _9f < _9j.length; _9f++) _9b[_9j[_9f].nodeId] = _9i.d; }
}
_9a.push(_9h);
}
_99.sort(function (_9u, _9v) { return _9u.d - _9v.d; });
for (_9d = 0; _9d < _9a.length; _9d++) for (_9e = 0; _9e < _9a[_9d].length; _9e++) if (_9a[_9d][_9e].red) {
_9i = _9a[_9d][_9e];
for (_9f = 0; _9f < _99.length; _9f++) if (_99[_9f].d >= _9i.d - _97 / 2 && _99[_9f].d < Math.min(_9i.f, _9i.d + 12.5 * _97)) { _9i.ref = _99[_9f].d; break; }
}
for (_9d = 0; _9d < _96.audioTracks.numTracks; _9d++) {
_9h = [];
for (_9e = 0; _9e < _96.audioTracks[_9d].clips.numItems; _9e++) {
_9g = _96.audioTracks[_9d].clips[_9e]; _9i = { item: _9g, d: _9g.start.seconds, f: _9g.end.seconds };
_9i.ref = _9b[_9g.nodeId] !== undefined ? _9b[_9g.nodeId] : _9i.d;
if (_9g.name.indexOf(SFX_NOM) === 0) { var _9k = true, _9l = null; for (_9f = 0; _9f < _99.length; _9f++) { if (_99[_9f].d <= _9i.d + _97 / 2 && _99[_9f].f > _9i.d + _97 / 2) _9k = false; if (_99[_9f].d > _9i.d && _99[_9f].d < _9i.f && (_9l === null || _99[_9f].d < _9l)) _9l = _99[_9f].d; } if (_9k && _9l !== null) _9i.ref = _9l; }
_9h.push(_9i);
}
_9a.push(_9h);
}
for (_9d = 0; _9d < _9a.length; _9d++) _9a[_9d].sort(function (_9w, _9x) { return _9w.d - _9x.d; });
var _9m = _99.length ? _99[0].f : 0;
for (_9e = 1; _9e < _99.length; _9e++) { if (_99[_9e].d - _9m > _97 / 2) _9c.push({ b: _99[_9e].d, a: _99[_9e].d - _9m }); _9m = Math.max(_9m, _99[_9e].f); }
function _9n(_9y) { var _9z = 0; for (var _a0 = 0; _a0 < _9c.length; _a0++) if (!_9c[_a0].non && _9c[_a0].b <= _9y + _97 / 2) _9z += _9c[_a0].a; return _9z; }
var _9o = 0, _9p, _9q;
for (_9p = 0; _9p < _9c.length; _9p++) _9c[_9p].non = true;
for (_9p = 0; _9p < _9c.length; _9p++) {
_9c[_9p].non = false; _9q = false;
for (_9d = 0; _9d < _9a.length && !_9q; _9d++) for (_9e = 1; _9e < _9a[_9d].length; _9e++) if (_9a[_9d][_9e].d - _9n(_9a[_9d][_9e].ref) < _9a[_9d][_9e - 1].f - _9n(_9a[_9d][_9e - 1].ref) - _97 / 2) { _9q = true; break; }
if (_9q) { _9c[_9p].non = true; _9o++; }
}
var _9r = 0, _9s = 0;
for (_9p = 0; _9p < _9c.length; _9p++) if (!_9c[_9p].non) { _9r++; _9s += _9c[_9p].a; }
return { P: _9a, n: _9r, s: _9s, laisses: _9o, recul: _9n, im: _97 };
}
function bsLaisses(_a1) { return _a1 ? "  |  " + _a1 + " vide(s) laisse(s) : un clip ou un son passe par-dessus" : ""; }
function bsCloseGapsPreview() {
try {
var _a2 = app.project.activeSequence;
if (!_a2) return "ERR:no_sequence";
var _a3 = bsGapTargetTracks(_a2);
if (!_a3.hasSel) {
var _a4 = bsPlanCommun(_a2);
if (!_a4.n && !_a4.laisses) return "ERR:no_gaps_all";
return "OK:(tout le montage)  |  " + _a4.n + " vide(s) sans image, " + (Math.round(_a4.s * 100) / 100) + "s a recuperer" + bsLaisses(_a4.laisses);
}
var _a5 = [], _a6 = 0;
var _a7 = bsGapPlans(_a3, bsCarteSons(_a2));
for (var _a8 = 0; _a8 < _a7.length; _a8++) {
var _a9 = _a7[_a8].p;
if (_a9.gaps > 0) {
_a6 += _a9.gaps;
_a5.push(_a7[_a8].label + " : " + _a9.gaps + " vide(s), " + (Math.round(_a9.recovered * 100) / 100) + "s a recuperer");
}
}
if (_a6 === 0) return "ERR:no_gaps";
return "OK:(pistes selectionnees)  |  " + _a5.join("  |  ");
} catch (_aa) {
return "ERR:" + _aa.toString();
}
}
function bsCloseGaps() {
try {
var _ab = app.project.activeSequence;
if (!_ab) return "ERR:no_sequence";
var _ac = bsGapTargetTracks(_ab), _ad = bsPhoto(_ab);
if (!_ac.hasSel) {
var _ae = bsPlanCommun(_ab), _af, _ag, _ah, _ai;
if (!_ae.n) return _ae.laisses ? "ERR:gaps_blocked" : "ERR:no_gaps_all";
for (_af = 0; _af < _ae.P.length; _af++) for (_ag = 0; _ag < _ae.P[_af].length; _ag++) {
_ah = _ae.P[_af][_ag]; _ai = _ae.recul(_ah.ref);
if (_ai && Math.abs(_ah.item.start.seconds - _ah.d) < _ae.im / 2) _ah.item.move(-_ai);
}
bsGardeRetour(_ab, _ad);
return "OK:" + _ae.n + " vide(s) ferme(s) sur tout le montage, " + (Math.round(_ae.s * 100) / 100) + "s recuperes" + bsLaisses(_ae.laisses);
}
var _aj = 0, _ak = 0, _al = 0;
var _am = bsCarteSons(_ab), _an = bsGapPlans(_ac, _am), _ao = Number(_ab.timebase) / 254016000000, _ap, _aq, _ar, _as = [], _at = [];
for (_ap = 0; _ap < _an.length; _ap++) if (_an[_ap].label.charAt(0) === "V") _at = _at.concat(_an[_ap].p.plan);
for (_ap = 0; _ap < _ab.videoTracks.numTracks; _ap++) for (_aq = 0; _aq < _ab.videoTracks[_ap].clips.numItems; _aq++) {
var _au = _ab.videoTracks[_ap].clips[_aq]; if (!rtEstRed(_au)) continue;
var _av = _au.start.seconds, _ag = _au.end.seconds, _aw = null, _ax = null;
for (_ar = 0; _ar < _at.length; _ar++) {
if (_at[_ar].d >= _av - _ao / 2 && _at[_ar].d < Math.min(_ag, _av + 12.5 * _ao) && (!_aw || _at[_ar].d < _aw.d)) _aw = _at[_ar];
if (_at[_ar].d <= _av && _at[_ar].f > _av) _ax = _at[_ar];
}
_aw = _aw || _ax; if (_aw) _as.push({ item: _au, y: _av, shift: _aw.shift });
}
_as.sort(function (_b9, _ba) { return _b9.y - _ba.y; });
for (_ap = 0; _ap < _an.length; _ap++) if (_an[_ap].label.charAt(0) === "V") for (_aq = 0; _aq < _an[_ap].p.plan.length; _aq++) _an[_ap].p.plan[_aq].sons = bsLies(_an[_ap].p.plan[_aq].item, _am);
var _ay = {}, _az = false, _b0, _b1, _b2, _b3, _b4, _b5; for (_ap = 0; _ap < _an.length; _ap++) if (_an[_ap].p.gaps) for (_aq = 0; _aq < _an[_ap].p.plan.length; _aq++) { _b2 = _an[_ap].p.plan[_aq]; for (_ar = 0; _b2.sons && _ar < _b2.sons.length; _ar++) if (Math.abs(_b2.sons[_ar].start.seconds - _b2.d) < _ao / 2 && _ay[_b2.sons[_ar].nodeId] === undefined) _ay[_b2.sons[_ar].nodeId] = _b2.shift; _ay[_b2.item.nodeId] = _b2.shift; }
for (_ap = 0; _ap < _as.length; _ap++) _ay[_as[_ap].item.nodeId] = _as[_ap].shift;
for (_ar = 0; _ar < 2; _ar++) { _b0 = _ar ? _ab.audioTracks : _ab.videoTracks; for (_ap = 0; _ap < _b0.numTracks && !_az; _ap++) { _b1 = []; for (_aq = 0; _aq < _b0[_ap].clips.numItems; _aq++) { _b2 = _b0[_ap].clips[_aq]; _b1.push({ d: _b2.start.seconds, f: _b2.end.seconds, s: _ay[_b2.nodeId] || 0 }); } _b1.sort(function (_bb, _bc) { return _bb.d - _bc.d; }); for (_aq = 0; _aq < _b1.length && !_az; _aq++) if (_b1[_aq].s) for (_b3 = 0; _b3 < _b1.length; _b3++) { if (_b3 === _aq || _b1[_b3].s === _b1[_aq].s) continue; _b4 = _b1[_aq].d + _b1[_aq].s; _b5 = _b1[_aq].f + _b1[_aq].s; if (_b4 < _b1[_b3].f + _b1[_b3].s - _ao / 2 && _b1[_b3].d + _b1[_b3].s < _b5 - _ao / 2) { _az = true; break; } } } }
if (_az) return "ERR:gaps_blocked";
for (_ap = 0; _ap < _an.length; _ap++) {
var _b6 = _an[_ap].p;
if (_b6.gaps === 0) continue;
for (_aq = 0; _aq < _b6.plan.length; _aq++) {
var _b7 = _b6.plan[_aq], _b8 = _b7.sons || [];
_b7.item.move(_b7.shift);
for (_ar = 0; _ar < _b8.length; _ar++) if (Math.abs(_b8[_ar].start.seconds - _b7.d) < _ao / 2) _b8[_ar].move(_b7.shift);
}
_aj += _b6.gaps;
_ak += _b6.recovered;
_al++;
}
for (_ap = 0; _ap < _as.length; _ap++) _as[_ap].item.move(_as[_ap].shift);
if (_aj === 0) return "ERR:no_gaps";
bsGardeRetour(_ab, _ad);
return "OK:" + _aj + " vide(s) ferme(s) sur " + _al + " piste(s), " + (Math.round(_ak * 100) / 100) + "s recuperes";
} catch (_bd) {
return "ERR:" + _bd.toString();
}
}
var BS_DIR = (function () {
try { return File($.fileName).parent.fsName; } catch (_be) { return ""; }
})();
function bsTrouveCadences() {
var _bf = [];
if (BS_DIR) _bf.push(BS_DIR + "/cadences.txt");
try {
_bf.push(Folder.userData.fsName + "/Adobe/CEP/extensions/ClaudePanel/cadences.txt");
} catch (_bi) {}
_bf.push("F:/CLAUDE/PREMIERE/ClaudePanel/cadences.txt");
for (var _bg = 0; _bg < _bf.length; _bg++) {
var _bh = new File(_bf[_bg]);
if (_bh.exists) return { file: _bh, tries: _bf.join(" | ") };
}
return { file: null, tries: _bf.join(" | ") };
}
function bsLisCadences() {
var _bj = bsTrouveCadences();
if (!_bj.file) return { table: null, n: 0, err: "ERR:no_cadences_file:" + _bj.tries };
_bj.file.encoding = "UTF-8";
_bj.file.open("r");
var _bk = _bj.file.read();
_bj.file.close();
var _bl = {}, _bm = 0, _bn = _bk.split(/[\r\n]+/);
for (var _bo = 0; _bo < _bn.length; _bo++) {
var _bp = _bn[_bo];
if (!_bp || _bp.charAt(0) === "#") continue;
var _bq = _bp.lastIndexOf("=");
if (_bq < 1) continue;
_bl[_bp.substring(0, _bq).toUpperCase()] = _bp.substring(_bq + 1);
_bm++;
}
if (_bm === 0) return { table: null, n: 0, err: "ERR:cadences_vide" };
return { table: _bl, n: _bm, err: null };
}
function bsCadencesDiag() {
try {
var _br = bsTrouveCadences();
if (!_br.file) return "OK:INTROUVABLE. Cherche dans : " + _br.tries;
var _bs = bsLisCadences();
return "OK:Trouve -> " + _br.file.fsName + " (" + _bs.n + " rushs)";
} catch (_bt) {
return "ERR:" + _bt.toString();
}
}
function bsListeMedias() {
try {
var _bu = app.project.activeSequence;
if (!_bu) return "ERR:no_sequence";
var _bv = {}, _bw = [];
for (var _bx = 0; _bx < _bu.videoTracks.numTracks; _bx++) {
var _by = _bu.videoTracks[_bx];
for (var _bz = 0; _bz < _by.clips.numItems; _bz++) {
var _c0 = "";
try { var _c1 = _by.clips[_bz].projectItem; if (_c1) _c0 = rtChemin(_c1.getMediaPath()); } catch (_c2) {}
if (_c0 && !_bv[_c0]) { _bv[_c0] = true; _bw.push(_c0); }
}
}
return "OK:" + _bw.join("\n");
} catch (_c3) {
return "ERR:" + _c3.toString();
}
}
function bsColorByCadence(_c4, _c5) {
try {
var _c6 = bsLisCadences();
if (_c6.err) return _c6.err;
var _c7 = _c6.table;
var _c8 = parseInt(_c4, 10), _c9 = parseInt(_c5, 10);
if (isNaN(_c8) || isNaN(_c9)) return "ERR:bad_color";
var _ca = 2;
if (typeof ProjectItemType !== "undefined" && ProjectItemType.BIN !== undefined) {
_ca = ProjectItemType.BIN;
}
var _cb = 0, _cc = 0, _cd = 0, _ce = 0;
function _cf(_ch) {
if (!_ch) return "";
var _ci = String(_ch).replace(/\\/g, "/");
_ci = _ci.substring(_ci.lastIndexOf("/") + 1);
var _cj = _ci.lastIndexOf(".");
if (_cj > 0) _ci = _ci.substring(0, _cj);
return _ci.toUpperCase();
}
function _cg(_ck) {
var _cl = _ck.children;
for (var _cm = 0; _cm < _cl.numItems; _cm++) {
var _cn = _cl[_cm];
if (_cn.type === _ca) { _cg(_cn); continue; }
var _co = _c7[_cf(_cn.name)];
if (_co === undefined) {
try { _co = _c7[_cf(_cn.getMediaPath())]; } catch (_cp) {}
}
if (_co === undefined) { _cd++; continue; }
if (typeof _cn.setColorLabel !== "function") { _ce++; continue; }
if (_co === "50")      { _cn.setColorLabel(_c8); _cb++; }
else if (_co === "25") { _cn.setColorLabel(_c9); _cc++; }
else                   { _cd++; }
}
}
_cg(app.project.rootItem);
if (_ce > 0 && _cb + _cc === 0) return "ERR:no_setcolorlabel";
return "OK:" + _cb + "/" + _cc + "/" + _cd;
} catch (_cq) {
return "ERR:" + _cq.toString();
}
}
function bsMembres(_cr, _cs) {
var _ct = [];
try {
var _cu = _cr.reflect;
var _cv = [_cu.properties, _cu.methods];
for (var _cw = 0; _cw < _cv.length; _cw++) {
var _cx = _cv[_cw];
if (!_cx) continue;
for (var _cy = 0; _cy < _cx.length; _cy++) {
var _cz = String(_cx[_cy].name);
if (!_cs || _cs.test(_cz)) _ct.push(_cz);
}
}
} catch (_d0) {}
return _ct;
}
function bsDiagLabelApi() {
try {
var _d1 = app.project.activeSequence;
if (!_d1) return "ERR:no_sequence";
var _d2 = null;
for (var _d3 = 0; _d3 < _d1.videoTracks.numTracks && !_d2; _d3++) {
var _d4 = _d1.videoTracks[_d3];
if (_d4.clips.numItems > 0) _d2 = _d4.clips[0];
}
if (!_d2) return "ERR:no_clip";
var _d5 = [];
_d5.push("TrackItem « " + _d2.name + " » :");
_d5.push("  setColorLabel = " + (typeof _d2.setColorLabel)
+ " | getColorLabel = " + (typeof _d2.getColorLabel)
+ " | setSelected = " + (typeof _d2.setSelected));
var _d6 = bsMembres(_d2, /color|label|etiquette/i);
_d5.push("  membres couleur/label : " + (_d6.length ? _d6.join(", ") : "aucun"));
var _d7 = bsMembres(_d2, null);
_d5.push("  TOUS les membres (" + _d7.length + ") : " + (_d7.length ? _d7.join(", ") : "reflexion indisponible"));
try {
app.enableQE();
var _d8 = qe.project.getActiveSequence();
if (_d8) {
var _d9 = null;
for (var _da = 0; _da < _d8.numVideoTracks && !_d9; _da++) {
var _db = _d8.getVideoTrackAt(_da);
if (_db && _db.numItems > 0) {
for (var _dc = 0; _dc < _db.numItems && !_d9; _dc++) {
var _dd = _db.getItemAt(_dc);
if (_dd && String(_dd.type) !== "Empty") _d9 = _dd;
}
}
}
if (_d9) {
_d5.push("QE item « " + _d9.name + " » (type " + _d9.type + ") :");
_d5.push("  setColorLabel = " + (typeof _d9.setColorLabel));
var _de = bsMembres(_d9, /color|label|etiquette/i);
_d5.push("  membres couleur/label : " + (_de.length ? _de.join(", ") : "aucun"));
var _df = bsMembres(_d9, null);
_d5.push("  TOUS les membres QE (" + _df.length + ") : " + (_df.length ? _df.join(", ") : "reflexion indisponible"));
} else {
_d5.push("QE : aucun item trouve.");
}
} else {
_d5.push("QE : sequence inaccessible.");
}
} catch (_dg) {
_d5.push("QE : indisponible (" + _dg.toString() + ")");
}
return "OK:" + _d5.join("\n");
} catch (_dh) {
return "ERR:" + _dh.toString();
}
}
function bsColorTimeline(_di, _dj) {
try {
var _dk = app.project.activeSequence;
if (!_dk) return "ERR:no_sequence";
var _dl = bsLisCadences();
if (_dl.err) return _dl.err;
var _dm = _dl.table;
var _dn = parseInt(_di, 10), _do = parseInt(_dj, 10);
if (isNaN(_dn) || isNaN(_do)) return "ERR:bad_color";
function _dp(_ee) {
if (!_ee) return "";
var _ef = String(_ee).replace(/\\/g, "/");
_ef = _ef.substring(_ef.lastIndexOf("/") + 1);
var _eg = _ef.lastIndexOf(".");
if (_eg > 0) _ef = _ef.substring(0, _eg);
return _ef.toUpperCase();
}
function _dq(_eh) {
var _ei;
try {
var _ej = _eh.projectItem;
if (_ej) {
_ei = _dm[_dp(_ej.name)];
if (_ei === undefined) {
try { _ei = _dm[_dp(_ej.getMediaPath())]; } catch (_ek) {}
}
}
} catch (_el) {}
if (_ei === undefined) _ei = _dm[_dp(_eh.name)];
return _ei;
}
var _dr = 0, _ds = 0, _dt = 0, _du = "aucune";
var _dv = false;
for (var _dw = 0; _dw < _dk.videoTracks.numTracks && !_dv; _dw++) {
var _dx = _dk.videoTracks[_dw];
if (_dx.clips.numItems > 0 && typeof _dx.clips[0].setColorLabel === "function") _dv = true;
}
if (_dv) {
_du = "TrackItem";
for (var _dy = 0; _dy < _dk.videoTracks.numTracks; _dy++) {
var _dz = _dk.videoTracks[_dy];
for (var _e0 = 0; _e0 < _dz.clips.numItems; _e0++) {
var _e1 = _dz.clips[_e0];
var _e2 = _dq(_e1);
if (_e2 === "50")      { _e1.setColorLabel(_dn); _dr++; }
else if (_e2 === "25") { _e1.setColorLabel(_do); _ds++; }
else                   { _dt++; }
}
}
return "OK:" + _dr + "/" + _ds + "/" + _dt + "/" + _du;
}
app.enableQE();
var _e3 = qe.project.getActiveSequence();
if (!_e3) return "ERR:qe_no_sequence";
var _e4 = false;
for (var _e5 = 0; _e5 < _e3.numVideoTracks && !_e4; _e5++) {
var _e6 = _e3.getVideoTrackAt(_e5);
if (!_e6) continue;
for (var _e7 = 0; _e7 < _e6.numItems && !_e4; _e7++) {
var _e8 = _e6.getItemAt(_e7);
if (_e8 && typeof _e8.setColorLabel === "function") _e4 = true;
}
}
if (!_e4) return "ERR:no_timeline_label_api";
_du = "QE";
for (var _e9 = 0; _e9 < _e3.numVideoTracks; _e9++) {
var _ea = _e3.getVideoTrackAt(_e9);
if (!_ea) continue;
for (var _eb = 0; _eb < _ea.numItems; _eb++) {
var _ec = _ea.getItemAt(_eb);
if (!_ec || String(_ec.type) === "Empty") continue;
var _ed = _dm[_dp(_ec.name)];
if (_ed === "50")      { _ec.setColorLabel(_dn); _dr++; }
else if (_ed === "25") { _ec.setColorLabel(_do); _ds++; }
else                    { _dt++; }
}
}
return "OK:" + _dr + "/" + _ds + "/" + _dt + "/" + _du;
} catch (_em) {
return "ERR:" + _em.toString();
}
}
function bsSelectByCadence(_en) {
try {
var _eo = app.project.activeSequence, _ep = String(_en) === "120", _eq = 0, _er = 0, _es = 0, _et, _eu, _ev, _ew, _ex = [];
if (!_eo) return "ERR:no_sequence";
for (_et = 0; _et < _eo.videoTracks.numTracks; _et++) for (_eu = 0; _eu < _eo.videoTracks[_et].clips.numItems; _eu++) _ex.push(_eo.videoTracks[_et].clips[_eu]);
if (!_ex.length) return "ERR:no_clip";
if (typeof _ex[0].setSelected !== "function") return "ERR:no_setselected";
for (_eu = 0; _eu < _ex.length; _eu++) _ex[_eu].setSelected(false, false);
for (_eu = 0; _eu < _ex.length; _eu++) {
_ev = _ex[_eu]; _ew = bsCadence(_ev); if (!_ew) continue;
if (!_ew.ips && !_ew.ralenti) { _es++; continue; }
if (_ep ? _ew.ralenti : (!_ew.ralenti && Math.abs(_ew.ips - _en) < 0.02)) { _ev.setSelected(true, true); _eq++; }
else if (!_ep && _ew.ralenti && Math.abs(_ew.ips - _en) < 0.02) _er++;
}
if (_eq === 0 && !_er) return _ep ? "ERR:aucun_ralenti" : "ERR:aucun_clip_cadence";
return "OK:" + _eq + "/" + _er + "/" + _es;
} catch (_ey) {
return "ERR:" + _ey.toString();
}
}
var BS_ENTETES = {};
function bsEntete(_ez) {
if (BS_ENTETES[_ez] !== undefined) return BS_ENTETES[_ez];
var _f0 = new File(_ez), _f1 = null, _f2 = null;
if (!/\.(mp4|mov|m4v)$/i.test(_ez) || !_f0.exists) return null;
function _f3(_f5, _f6) { return _f5.charCodeAt(_f6) * 16777216 + _f5.charCodeAt(_f6 + 1) * 65536 + _f5.charCodeAt(_f6 + 2) * 256 + _f5.charCodeAt(_f6 + 3); }
function _f4(_f7, _f8, _f9) {
var _fa = _f7, _fb = 0, _fc, _fd, _fe, _ff, _fg, _fh, _fi, _fj, _fk;
while (_fa + 8 <= _f8 && _fb++ < 400 && !_f1) {
_f0.seek(_fa, 0); _fc = _f0.read(16); if (_fc.length < 8) return;
_fd = _f3(_fc, 0); _fe = _fc.substr(4, 4); _ff = 8;
if (_fd === 1) { _fd = _f3(_fc, 8) * 4294967296 + _f3(_fc, 12); _ff = 16; }
if (_fd === 0) _fd = _f8 - _fa;
if (_fd < _ff) return;
if (_fe === "trak") _f2 = {};
if (_fe === "moov" || _fe === "trak" || _fe === "mdia" || _fe === "minf" || _fe === "stbl") {
_f4(_fa + _ff, _fa + _fd, _f9 + 1);
if (_fe === "trak" && _f2.video && _f2.ips) { _f1 = { ips: _f2.ips, l: _f2.l, h: _f2.h }; return; }
if (_fe === "moov") return;
} else if (_f2 && (_fe === "tkhd" || _fe === "mdhd" || _fe === "hdlr" || _fe === "stts")) {
_f0.seek(_fa + _ff, 0); _fg = _f0.read(Math.min(_fd - _ff, _fe === "stts" ? 80008 : 120));
if (_fe === "tkhd") { _fh = _fg.charCodeAt(0) === 1 ? 88 : 76; _f2.l = _f3(_fg, _fh) / 65536; _f2.h = _f3(_fg, _fh + 4) / 65536; }
if (_fe === "mdhd") _f2.base = _f3(_fg, _fg.charCodeAt(0) === 1 ? 20 : 12);
if (_fe === "hdlr" && _fg.substr(8, 4) === "vide") _f2.video = true;
if (_fe === "stts") { _fj = 0; _fk = 0; _fi = Math.min(_f3(_fg, 4), 10000); for (_fh = 0; _fh < _fi && 16 + _fh * 8 <= _fg.length; _fh++) { _fj += _f3(_fg, 8 + _fh * 8); _fk += _f3(_fg, 8 + _fh * 8) * _f3(_fg, 12 + _fh * 8); } if (_fk) _f2.ips = Math.round(_fj * _f2.base / _fk * 100) / 100; }
}
_fa += _fd;
}
}
try { _f0.encoding = "BINARY"; if (_f0.open("r")) { _f4(0, 1e15, 0); _f0.close(); } } catch (_fl) { try { _f0.close(); } catch (_fm) {} }
if (_f1) BS_ENTETES[_ez] = _f1;
return _f1;
}
function bsCadence(_fn) {
var _fo = null, _fp = "", _fq = null, _fr = 0, _fs, _ft, _fu;
try { _fo = _fn.projectItem; _fp = rtChemin(_fo.getMediaPath()); } catch (_fv) {}
if (!_fo || !_fp || !/\.(mp4|mov|m4v|mxf|avi|mts|m2ts)$/i.test(_fp) || /^(RED |3D \u00b7)/.test(_fn.name) || /[\\\/](RED (3D|Lumieres|PARTICULES)|OBJETS 3D RED|OVERLAYS RED|PACK OVERLAY[^\\\/]*)[\\\/]/i.test(_fp)) return null;
_fq = bsEntete(_fp);
if (_fq) return { ips: _fq.ips, ralenti: /\.mp4$/i.test(_fp) && Math.min(_fq.l, _fq.h) === 1080 };
_ft = _fp.replace(/\\/g, "/"); _ft = _ft.substring(_ft.lastIndexOf("/") + 1).replace(/\.[^.]*$/, "").toUpperCase();
try { _fu = bsLisCadences(); if (_fu.table && _fu.table[_ft]) _fr = parseFloat(_fu.table[_ft]); } catch (_fw) {}
if (!_fr) try { _fs = _fo.getFootageInterpretation(); _fr = Math.round(_fs.frameRate * 100) / 100; } catch (_fx) {}
return { ips: _fr, ralenti: false };
}
function bsCompteCadences() {
try {
var _fy = app.project.activeSequence, _fz = {}, _g0 = [], _g1, _g2, _g3, _g4; if (!_fy) return "ERR:no_sequence";
for (_g1 = 0; _g1 < _fy.videoTracks.numTracks; _g1++) for (_g2 = 0; _g2 < _fy.videoTracks[_g1].clips.numItems; _g2++) { _g3 = bsCadence(_fy.videoTracks[_g1].clips[_g2]); if (!_g3) continue; _g4 = _g3.ralenti ? "R" : String(_g3.ips); _fz[_g4] = (_fz[_g4] || 0) + 1; }
for (_g4 in _fz) if (_fz.hasOwnProperty(_g4)) _g0.push(_g4 + "=" + _fz[_g4]);
return _g0.length ? "OK:" + _g0.join("|") : "ERR:no_clip";
} catch (_g5) { return "ERR:" + _g5.toString(); }
}
function bsColorPreview() {
try {
var _g6 = bsLisCadences();
if (_g6.err) return _g6.err;
var _g7 = _g6.table, _g8 = _g6.n;
var _g9 = 2;
if (typeof ProjectItemType !== "undefined" && ProjectItemType.BIN !== undefined) {
_g9 = ProjectItemType.BIN;
}
var _ga = 0, _gb = 0, _gc = 0;
function _gd(_gf) {
if (!_gf) return "";
var _gg = String(_gf).replace(/\\/g, "/");
_gg = _gg.substring(_gg.lastIndexOf("/") + 1);
var _gh = _gg.lastIndexOf(".");
if (_gh > 0) _gg = _gg.substring(0, _gh);
return _gg.toUpperCase();
}
function _ge(_gi) {
var _gj = _gi.children;
for (var _gk = 0; _gk < _gj.numItems; _gk++) {
var _gl = _gj[_gk];
if (_gl.type === _g9) { _ge(_gl); continue; }
var _gm = _g7[_gd(_gl.name)];
if (_gm === undefined) {
try { _gm = _g7[_gd(_gl.getMediaPath())]; } catch (_gn) {}
}
if (_gm === "50")      _ga++;
else if (_gm === "25") _gb++;
else                   _gc++;
}
}
_ge(app.project.rootItem);
return "OK:" + _ga + "/" + _gb + "/" + _gc + "/" + _g8;
} catch (_go) {
return "ERR:" + _go.toString();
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
function rtJson(_gp) {
if (_gp === null || _gp === undefined) return "null";
if (typeof _gp === "number") return isFinite(_gp) ? String(_gp) : "null";
if (typeof _gp === "boolean") return _gp ? "true" : "false";
if (_gp instanceof Array) { var _gq = []; for (var _gr = 0; _gr < _gp.length; _gr++) _gq.push(rtJson(_gp[_gr])); return "[" + _gq.join(",") + "]"; }
if (typeof _gp === "object") { var _gs = []; for (var _gt in _gp) if (_gp.hasOwnProperty(_gt)) _gs.push('"' + _gt + '":' + rtJson(_gp[_gt])); return "{" + _gs.join(",") + "}"; }
return '"' + String(_gp).replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/[\x00-\x1f]+/g, " ") + '"';
}
function rtChemin(_gu) { return String(_gu).replace(/^\\\\\?\\UNC\\/i, "\\\\").replace(/^\\\\\?\\/, ""); }
function rtMeme(_gv, _gw) { return new File(rtChemin(_gv)).fsName.toLowerCase() === _gw.toLowerCase(); }
function rtEstRed(_gx) { return _gx.name.indexOf("RED ") === 0 && _gx.isAdjustmentLayer(); }
function rtFins() {
var _gy = app.project.activeSequence, _gz = [], _h0, _h1, _h2, _h3; if (!_gy) return rtJson({ err: "Ouvre une séquence d'abord." });
for (_h0 = 0; _h0 < _gy.videoTracks.numTracks; _h0++) for (_h1 = 0; _h1 < _gy.videoTracks[_h0].clips.numItems; _h1++) { _h2 = _gy.videoTracks[_h0].clips[_h1]; if (!rtEstRed(_h2)) continue; _h3 = _h2.components[0].properties[0]; _gz.push({ p: _h0, s: String(_h2.start.ticks), nom: _h2.name, deja: _h3.isTimeVarying() ? 1 : 0, v: _gy.videoTracks[_h0].isLocked() ? 1 : 0 }); }
return rtJson({ id: _gy.sequenceID, fps: RT_TICKS / Number(_gy.timebase), L: _gz });
}
function rtAdoucit(_h4, _h5, _h6) {
var _h7 = app.project.activeSequence, _h8 = 0, _h9, _ha, _hb, _hc, _hd, _he, _hf, _hg, _hh, _hi; if (!_h7 || _h7.sequenceID !== _h4) return "ERR:La séquence a changé, recommence."; _he = Number(_h7.timebase);
for (_h9 = 0; _h9 < _h5.length; _h9++) try {
_hc = null; for (_ha = 0; _ha < _h7.videoTracks[_h5[_h9].p].clips.numItems; _ha++) if (String(_h7.videoTracks[_h5[_h9].p].clips[_ha].start.ticks) === _h5[_h9].s) _hc = _h7.videoTracks[_h5[_h9].p].clips[_ha];
if (!_hc || !rtEstRed(_hc)) continue; _hd = _hc.components[0].properties[0];
if (_h6) { _hd.setTimeVarying(false); _hd.setValue(100, true); _h8++; continue; }
if (_hd.isTimeVarying() || Number(_hd.getValue()) < 99.9) continue; _hf = Math.round((Number(_hc.end.ticks) - Number(_hc.start.ticks)) / _he); _hg = Math.min(_h5[_h9].n, _hf - 2); if (_hg < 2) continue;
_hd.setTimeVarying(true);
for (_hb = 0; _hb <= _hg; _hb++) { _hh = new Time(); _hh.seconds = _hc.inPoint.seconds + (_hf - _hg + _hb) * _he / RT_TICKS; _hi = 1 - _hb / _hg; _hd.addKey(_hh); _hd.setValueAtKey(_hh, 100 * _hi * _hi * (3 - 2 * _hi), _hb === _hg); }
_h8++;
} catch (_hj) { return "ERR:" + _hj.toString() + " (" + _h8 + " corrigées)"; }
return "OK:" + _h8;
}
function rtT(_hk) { var _hl = new Time(); _hl.ticks = String(Math.round(_hk)); return _hl; }
function rtDossier(_hm) {
var _hn = app.project.rootItem;
for (var _ho = 0; _ho < _hn.children.numItems; _ho++) if (_hn.children[_ho].name === RT_DOSSIER && _hn.children[_ho].type === 2) return _hn.children[_ho];
return _hm ? _hn.createBin(RT_DOSSIER) : null;
}
function rtNomModele(_hp) { return "RED calque " + _hp.frameSizeHorizontal + "x" + _hp.frameSizeVertical; }
function rtModele(_hq) {
var _hr = rtDossier(false); if (!_hr) return null;
for (var _hs = 0; _hs < _hr.children.numItems; _hs++) if (_hr.children[_hs].name === rtNomModele(_hq) && _hr.children[_hs].isAdjustmentLayer()) return _hr.children[_hs];
return null;
}
function rtEtat() {
try {
var _ht = app.project.activeSequence;
return rtJson({ projet: app.project.name, seq: _ht ? _ht.name : null, w: _ht ? Number(_ht.frameSizeHorizontal) : 0, h: _ht ? Number(_ht.frameSizeVertical) : 0, fps: _ht ? RT_TICKS / Number(_ht.timebase) : 0 });
} catch (_hu) { return rtJson({ err: _hu.toString() }); }
}
function rtParNom(_hv, _hw) {
var _hx = _hv.videoTracks, _hy = [], _hz, _i0, _i1, _i2, _i3, _i4, _i5;
for (_hz = _hx.numTracks - 1; _hz >= 0; _hz--) { _i2 = _hx[_hz].clips; _i3 = _i2.numItems; for (_i0 = 0; _i0 < _i3; _i0++) { _i4 = _i2[_i0]; _i5 = _i4.name; for (_i1 = 0; _i1 < _hw.length; _i1++) if (_i5.indexOf(_hw[_i1]) === 0) { _hy.push({ c: _i4, p: _hz, nom: _i5 }); break; } } }
return _hy;
}
function rtAdj(_i6) { try { return _i6.isAdjustmentLayer(); } catch (_i7) { return false; } }
function rtOff(_i8) { try { return _i8.disabled === true; } catch (_i9) { return false; } }
function rtInfo(_ia, _ib) {
try {
var _ic = app.project.activeSequence;
if (!_ic) return rtJson({ err: "Ouvre une séquence d'abord." });
var _id = Number(_ic.timebase), _ie = RT_TICKS / _id, _if = _ia ? Number(_ia) : Number(_ic.getPlayerPosition().ticks), _ig = _id * Math.round(_ie * (_ib ? 0.5 : 0.12));
var _ih = null, _ii = [], _ij = -1, _ik = 0, _il = 0, _im, _in, _io, _ip, _iq, _ir;
for (_im = _ic.videoTracks.numTracks - 1; _im >= 0; _im--) {
var _is = _ic.videoTracks[_im], _it = _is.clips, _iu = _it.numItems; if (!_iu || _is.isMuted()) continue;
for (_in = 0; _in < _iu; _in++) {
_io = _it[_in]; _ip = Number(_io.start.ticks); _iq = Number(_io.end.ticks); _ir = Math.abs(_ip - _if);
var _iv = _if >= _ip && _if < _iq, _iw = Math.abs(_iq - _if) <= _ig;
if (_iq > _il && !rtEstRed(_io)) _il = _iq;
if (!_iv && !_iw && _ir > _ig) continue;
if (rtEstRed(_io) || rtOff(_io)) continue;
var _ix = rtAdj(_io);
if (_iv) { if (_ij < 0) _ij = _im; if (!_ix && !_ik) _ik = _iq; }
if (_ix) continue;
if (_ir <= _ig && (!_ih || _ir < _ih.e - _id / 2)) _ih = { e: _ir, piste: _im, d: _ip, f: _iq };
if (_iw) _ii.push({ e: Math.abs(_iq - _if), piste: _im, f: _iq });
}
}
if (!_ik) _ij = -1;
_ii.sort(function (_j9, _ja) { return _j9.e - _ja.e; });
for (var _iy = 0; _iy < _ii.length; _iy++) {
var _iz = _ii[_iy]; if (_ih && !(_iz.e < _id * 1.01 && _ih.e > _id * 1.01)) break;
var _j0 = null;
for (_im = _iz.piste - 1; _im >= 0 && !_j0; _im--) {
if (_ic.videoTracks[_im].isMuted()) continue;
for (_in = 0; _in < _ic.videoTracks[_im].clips.numItems; _in++) {
_io = _ic.videoTracks[_im].clips[_in]; _ip = Number(_io.start.ticks); _iq = Number(_io.end.ticks);
if (_ip < _iz.f - _id / 2 && _iq > _iz.f + _id / 2 && !rtOff(_io) && !rtAdj(_io)) { _j0 = { e: _iz.e, piste: _iz.piste, d: _iz.f, f: _iq }; break; }
}
}
if (_j0) { _ih = _j0; break; }
}
var _j1 = { fps: _ie, im: _id, w: Number(_ic.frameSizeHorizontal), h: Number(_ic.frameSizeVertical), pos: String(_if), sousPiste: _ij, apresIci: Math.round((_ik - _if) / _id), avant: 0, apres: 0, fin: String(_il), modele: rtModele(_ic) ? true : false, sequence: _ic.name, id: _ic.sequenceID };
if (_ih) {
_j1.coupe = String(_ih.d); _j1.piste = _ih.piste; _j1.apres = Math.round((_ih.f - _ih.d) / _id);
for (var _j2 = _ic.videoTracks.numTracks - 1; _j2 >= 0; _j2--) {
var _j3 = _ic.videoTracks[_j2].clips, _j4 = _j3.numItems; if (!_j4 || _ic.videoTracks[_j2].isMuted()) continue;
for (var _j5 = 0; _j5 < _j4; _j5++) {
var _j6 = _j3[_j5], _j7 = Number(_j6.start.ticks); if (_j7 >= _ih.d - _id / 2) continue; var _j8 = Number(_j6.end.ticks);
if (_j8 >= _ih.d - _id / 2 && !rtEstRed(_j6) && !rtOff(_j6) && !rtAdj(_j6)) _j1.avant = Math.max(_j1.avant, Math.round((_ih.d - _j7) / _id));
}
}
}
return rtJson(_j1);
} catch (_jb) { return rtJson({ err: _jb.toString() + " (ligne " + _jb.line + ")" }); }
}
function rtModeleExport(_jc) {
var _jd = app.project.activeSequence, _je = _jd.sequenceID;
try {
app.enableQE();
var _jf = app.project.rootItem, _jg = {}, _jh;
for (_jh = 0; _jh < _jf.children.numItems; _jh++) _jg[_jf.children[_jh].nodeId] = 1;
qe.project.newTransparentVideo(Number(_jd.frameSizeHorizontal), Number(_jd.frameSizeVertical), Number(_jd.timebase), 1, 1);
var _ji = null; for (_jh = 0; _jh < _jf.children.numItems; _jh++) if (!_jg[_jf.children[_jh].nodeId]) _ji = _jf.children[_jh];
if (!_ji) return "ERR:Vidéo transparente non créée.";
_ji.name = rtNomModele(_jd);
app.project.createNewSequenceFromClips("RED_TMP", [_ji], app.project.rootItem);
var _jj = app.project.activeSequence; if (_jj.name !== "RED_TMP") return "ERR:Séquence temporaire non créée.";
_jj.exportAsProject(_jc);
app.project.deleteSequence(_jj);
var _jk = _jf.createBin("RED_TMP_BIN"); _ji.moveBin(_jk); _jk.deleteBin();
rtRetour(_je);
return "OK:" + rtNomModele(app.project.activeSequence);
} catch (_jl) { rtRetour(_je); return "ERR:" + _jl.toString() + " (ligne " + _jl.line + ")"; }
}
function rtRetour(_jm) { for (var _jn = 0; _jn < app.project.sequences.numSequences; _jn++) if (app.project.sequences[_jn].sequenceID === _jm) { app.project.activeSequence = app.project.sequences[_jn]; return; } }
function rtModeleImport(_jo) {
var _jp = app.project.activeSequence, _jq = _jp.sequenceID, _jr = rtNomModele(_jp);
try {
var _js = rtDossier(true);
app.project.importFiles([_jo], true, _js, false);
function _jt(_jw) { for (var _jx = _jw.children.numItems - 1; _jx >= 0; _jx--) { var _jy = _jw.children[_jx]; if (_jy.type === 2) _jt(_jy); else if (_jy.isSequence() && _jy.name === "RED_TMP") { for (var _jz = app.project.sequences.numSequences - 1; _jz >= 0; _jz--) if (app.project.sequences[_jz].projectItem.nodeId === _jy.nodeId) { app.project.deleteSequence(app.project.sequences[_jz]); break; } } else if (_jy.name === _jr && _jw !== _js) _jy.moveBin(_js); } }
_jt(_js);
var _ju = app.project.rootItem; for (var _jv = _ju.children.numItems - 1; _jv >= 0; _jv--) if (_ju.children[_jv].name === _jr) _ju.children[_jv].moveBin(_js);
rtRetour(_jq);
return rtModele(app.project.activeSequence) ? "OK" : "ERR:Calque modèle introuvable après import.";
} catch (_k0) { rtRetour(_jq); return "ERR:" + _k0.toString() + " (ligne " + _k0.line + ")"; }
}
function rtAutreCoupe(_k1, _k2, _k3, _k4) {
for (var _k5 = 0; _k5 < _k1.videoTracks.numTracks; _k5++) for (var _k6 = 0; _k6 < _k1.videoTracks[_k5].clips.numItems; _k6++) {
var _k7 = _k1.videoTracks[_k5].clips[_k6], _k8 = Number(_k7.start.ticks);
if (_k8 >= _k2 - _k4 / 2 && _k8 < _k3 - _k4 / 2 && _k7.name.indexOf("RED ") !== 0 && !rtAdj(_k7)) return true;
}
return false;
}
function rtNeg(_k9) { return _k9.name.indexOf("RED + ") === 0; }
function rtOteNeg(_ka, _kb) { for (var _kc = 0; _kc < _ka.videoTracks.numTracks; _kc++) for (var _kd = _ka.videoTracks[_kc].clips, _ke = _kd.numItems - 1; _ke >= 0; _ke--) if (rtNeg(_kd[_ke]) && String(_kd[_ke].start.ticks) === String(_kb)) { _kd[_ke].remove(false, false); return 1; } return 0; }
function rtOte(_kf, _kg) { var _kh = String(_kg.start.ticks), _ki = _kg.name.indexOf("tirement") > 0; _kg.remove(false, false); if (_ki) rtOteNeg(_kf, _kh); }
function rtEnleve(_kj, _kk) {
try {
var _kl = app.project.activeSequence, _km = Number(_kl.timebase), _kn = Number(_kj), _ko = 0, _kp = null;
for (var _kq = 0; _kq < _kl.videoTracks.numTracks; _kq++) for (var _kr = _kl.videoTracks[_kq].clips.numItems - 1; _kr >= 0; _kr--) {
var _ks = _kl.videoTracks[_kq].clips[_kr]; if (!_ks || !rtEstRed(_ks) || rtNeg(_ks)) continue;
if (Number(_ks.start.ticks) <= _kn + _km / 2 && Number(_ks.end.ticks) > _kn + _km / 2) { if (_kk) { if (_kn - Number(_ks.start.ticks) < RT_TICKS * 0.6 && !rtAutreCoupe(_kl, Number(_ks.start.ticks), _kn, _km)) { rtOte(_kl, _ks); _ko++; } } else _kp = _ks; }
}
var _kt = null, _ku = 0, _kv = _kl.getSelection ? _kl.getSelection() : null; for (_kr = 0; !_kk && _kv && _kr < _kv.length; _kr++) if (_kv[_kr] && rtEstRed(_kv[_kr]) && !rtNeg(_kv[_kr])) { _kt = _kv[_kr]; _ku++; } if (_ku === 1) _kp = _kt;
if (_kp) { rtOte(_kl, _kp); _ko = 1; }
return "OK:" + _ko;
} catch (_kw) { return "ERR:" + _kw.toString(); }
}
function rtSelection() {
try {
var _kx = app.project.activeSequence, _ky = _kx ? _kx.getSelection() : null, _kz = null, _l0 = 0, _l1, _l2, _l3;
for (_l1 = 0; _ky && _l1 < _ky.length; _l1++) if (_ky[_l1] && rtEstRed(_ky[_l1]) && !rtNeg(_ky[_l1])) { _kz = _ky[_l1]; _l0++; }
if (_l0 !== 1) return rtJson({ n: _l0, tout: _ky ? _ky.length : 0 });
var _l4 = _kx.videoTracks, _l5, _l6, _l7 = _kz.nodeId;
for (_l2 = _l4.numTracks - 1; _l2 >= 0; _l2--) for (_l3 = 0, _l5 = _l4[_l2].clips, _l6 = _l5.numItems; _l3 < _l6; _l3++) {
var _l8 = _l5[_l3];
if (_l8.nodeId === _l7) return rtJson({ n: 1, id: _kx.sequenceID, nom: _l8.name, start: String(_l8.start.ticks), piste: _l2, im: Number(_kx.timebase), ici: Number(_l8.start.ticks) <= Number(_kx.getPlayerPosition().ticks) && Number(_l8.end.ticks) >= Number(_kx.getPlayerPosition().ticks) });
}
return rtJson({ n: 0 });
} catch (_l9) { return rtJson({ n: 0, err: _l9.toString() }); }
}
var RT_REPERE = 4004;
function rtRepere(_la) {
try {
var _lb = _la.getMarkers(), _lc = _lb.getFirstMarker(); while (_lc) { if (Math.abs(_lc.start.seconds - RT_REPERE) < 0.001) return; _lc = _lb.getNextMarker(_lc); }
_lc = _lb.createMarker(RT_REPERE); _lc.name = "COUPE"; _lc.setColorByIndex(4);
} catch (_ld) {}
}
function rtDebuts() {
try {
var _le = app.project.activeSequence, _lf = [], _lg = {}, _lh, _li, _lj, _lk; if (!_le) return rtJson({ err: "Ouvre une séquence d'abord." });
for (_lh = 0; _lh < _le.videoTracks.numTracks; _lh++) { if (_le.videoTracks[_lh].isMuted()) continue; for (_li = 0; _li < _le.videoTracks[_lh].clips.numItems; _li++) { _lj = _le.videoTracks[_lh].clips[_li]; if (!_lj.isSelected() || !coFilme(_lj)) continue; _lk = String(_lj.start.ticks); if (!_lg[_lk]) { _lg[_lk] = 1; _lf.push(_lk); } } }
_lf.sort(function (_ll, _lm) { return Number(_ll) - Number(_lm); });
return rtJson({ id: _le.sequenceID, pos: String(_le.getPlayerPosition().ticks), debuts: _lf });
} catch (_ln) { return rtJson({ err: _ln.toString() }); }
}
function rtEnleveSerie(_lo, _lp) {
try {
var _lq = app.project.activeSequence, _lr = 0, _ls, _lt, _lu; if (!_lq || _lq.sequenceID !== _lo) return "ERR:Reviens sur la séquence de la série.";
for (_ls = 0; _ls < _lp.length; _ls++) { if (_lp[_ls][0] >= _lq.videoTracks.numTracks) continue; _lu = _lq.videoTracks[_lp[_ls][0]].clips; for (_lt = _lu.numItems - 1; _lt >= 0; _lt--) if (rtEstRed(_lu[_lt]) && String(_lu[_lt].start.ticks) === String(_lp[_ls][1])) { rtOte(_lq, _lu[_lt]); _lr++; break; } }
return "OK:" + _lr;
} catch (_lv) { return "ERR:" + _lv.toString(); }
}
function rtPose(_lw) {
var _lx = null;
try {
var _ly = app.project.activeSequence, _lz = Number(_ly.timebase), _m0 = Number(_lw.cible), _m1, _m2, _m3;
if (_lw.seq && _lw.seq !== _ly.sequenceID) return "ERR:La séquence a changé : double-clique sur la transition.";
var _m4 = rtModele(_ly); if (!_m4) return "ERR:Calque modèle absent.";
app.enableQE();
var _m5 = qe.project.getVideoEffectList(), _m6 = {}, _m7 = [];
var _m8 = _lw.effets[_lw.effets.length - 1].n === "calque" ? _lw.effets.pop() : null;
for (_m1 = 0; _m1 < _m5.length; _m1++) _m6[(typeof _m5[_m1] === "string") ? _m5[_m1] : _m5[_m1].name] = 1;
for (_m1 = 0; _m1 < _lw.effets.length; _m1++) {
var _m9 = RT_FX[_lw.effets[_m1].n][1], _ma = null; for (_m2 = 0; _m2 < _m9.length && !_ma; _m2++) if (_m6[_m9[_m2]]) _ma = _m9[_m2];
if (!_ma) return "ERR:Effet absent de ce Premiere : " + _m9[0]; _m7.push(_ma);
}
var _mb = null;
if (_lw.ancien && _ly.videoTracks.numTracks > _lw.ancien.piste) { var _mc = _ly.videoTracks[_lw.ancien.piste].clips; for (_m1 = 0; _m1 < _mc.numItems; _m1++) if (String(_mc[_m1].start.ticks) === String(_lw.ancien.start) && rtEstRed(_mc[_m1])) _mb = _mc[_m1]; }
if (_mb) rtOte(_ly, _mb);
var _md = _m0 + _lw.de * _lz, _me = _m0 + _lw.a * _lz, _mf = -1;
function _mg(_n7) { var _n8 = _ly.videoTracks[_n7].clips; for (var _n9 = 0; _n9 < _n8.numItems; _n9++) if (Number(_n8[_n9].start.ticks) < _me - _lz / 2 && Number(_n8[_n9].end.ticks) > _md + _lz / 2) return true; return false; }
function _mh(_na) { var _nb = _ly.videoTracks[_na]; return !_nb.isLocked() && !_nb.isMuted(); }
if (_mb && !_lw.ancien.bas && _lw.ancien.piste > _lw.piste && _lw.ancien.piste < _ly.videoTracks.numTracks && _mh(_lw.ancien.piste) && !_mg(_lw.ancien.piste)) _mf = _lw.ancien.piste;
var _mi = _lw.piste, _mj = 0; for (_m1 = _lw.piste + 1; _m1 < _ly.videoTracks.numTracks; _m1++) for (_m2 = 0; _m2 < _ly.videoTracks[_m1].clips.numItems; _m2++) { var _mk = _ly.videoTracks[_m1].clips[_m2]; if (Number(_mk.start.ticks) < _me - _lz / 2 && Number(_mk.end.ticks) > _md + _lz / 2 && rtEstRed(_mk)) { _mi = _m1; if (!rtNeg(_mk)) _mj++; } }
for (var _ml = _mi + 1; _ml < _ly.videoTracks.numTracks && _mf < 0; _ml++) if (_mh(_ml) && !_mg(_ml)) _mf = _ml;
if (_mf < 0) {
var _mm = _ly.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _mm, 0);
if (_ly.videoTracks.numTracks <= _mm) return "ERR:Ajoute une piste vidéo libre au-dessus."; _mf = _mm;
}
rtRepere(_m4); _m4.setInPoint(RT_REPERE + (_md - _m0) / RT_TICKS, 4); _m4.setOutPoint(RT_REPERE + (_me - _m0) / RT_TICKS, 4);
var _mn = _ly.videoTracks[_mf]; _mn.overwriteClip(_m4, rtT(_md));
for (_m3 = 0; _m3 < _mn.clips.numItems; _m3++) if (Math.abs(Number(_mn.clips[_m3].start.ticks) - _md) < _lz / 2) _lx = _mn.clips[_m3];
if (!_lx) return "ERR:Calque non posé.";
if (Math.abs(Number(_lx.end.ticks) - _me) > _lz / 2) _lx.end = rtT(_me);
_lx.name = _lw.nom;
var _mo = qe.project.getActiveSequence().getVideoTrackAt(_mf), _mp = null;
for (_m3 = 0; _m3 < _mo.numItems; _m3++) { var _mq = _mo.getItemAt(_m3); if (_mq && _mq.type === "Clip" && String(_mq.start.ticks) === String(_lx.start.ticks)) { _mp = _mq; break; } }
if (!_mp) { _lx.remove(false, false); return "ERR:Calque introuvable."; }
for (_m1 = 0; _m1 < _m7.length; _m1++) _mp.addVideoEffect(qe.project.getVideoEffectByName(_m7[_m1]));
var _mr = _m7.length, _ms = _lx.inPoint.seconds, _mt = 0;
for (_m1 = 0; _m1 < _mr; _m1++) {
var _mu = _lw.effets[_m1], _mv = _lx.components[2 + _mr - 1 - _m1];
if (!_mv || _mv.matchName !== RT_FX[_mu.n][0]) { _lx.remove(false, false); return "ERR:Ordre des effets inattendu (" + _mu.n + ")."; }
for (_m2 = 0; _m2 < _mu.fixe.length; _m2++) { var _mw = _mu.fixe[_m2][1]; _mv.properties[_mu.fixe[_m2][0]].setValue(_mw === "oui" ? true : (_mw === "non" ? false : _mw), false); }
for (_m2 = 0; _m2 < _mu.anim.length; _m2++) {
var _mx = _mv.properties[_mu.anim[_m2][0]], _my = _mu.anim[_m2][1];
if (_my.length === 1) { _mx.setValue(_my[0][1], false); continue; }
_mx.setTimeVarying(true);
for (_m3 = 0; _m3 < _my.length; _m3++) { var _mz = new Time(); _mz.seconds = _ms + (_my[_m3][0] - _lw.de) / _lw.fps; _mx.addKey(_mz); _mx.setValueAtKey(_mz, _my[_m3][1], false); _mt++; }
}
}
if (_m8) {
var _n0 = _lx.components[1]; if (!_n0 || _n0.matchName !== "AE.ADBE Motion") { _lx.remove(false, false); return "ERR:Réglages du calque introuvables."; }
for (_m2 = 0; _m2 < _m8.fixe.length; _m2++) _n0.properties[_m8.fixe[_m2][0]].setValue(_m8.fixe[_m2][1], true);
for (_m2 = 0; _m2 < _m8.anim.length; _m2++) { var _n1 = _n0.properties[_m8.anim[_m2][0]], _n2 = _m8.anim[_m2][1]; if (_n2.length === 1) { _n1.setValue(_n2[0][1], false); continue; } _n1.setTimeVarying(true); for (_m3 = 0; _m3 < _n2.length; _m3++) { var _n3 = new Time(); _n3.seconds = _ms + (_n2[_m3][0] - _lw.de) / _lw.fps; _n1.addKey(_n3); _n1.setValueAtKey(_n3, _n2[_m3][1], false); _mt++; } }
}
if (_lw.fondu) { var _n4 = _lx.components[0].properties[0]; _n4.setTimeVarying(true); for (_m3 = 0; _m3 < _lw.fondu.length; _m3++) { var _n5 = new Time(); _n5.seconds = _ms + (_lw.fondu[_m3][0] - _lw.de) / _lw.fps; _n4.addKey(_n5); _n4.setValueAtKey(_n5, _lw.fondu[_m3][1], false); } }
try { var _n6 = _ly.getSelection(); for (_m1 = 0; _n6 && _m1 < _n6.length; _m1++) _n6[_m1].setSelected(false, false); _lx.setSelected(false, true); } catch (_nc) {}
return "OK:" + _mt + "/" + _mf + "/" + _lx.start.ticks + "/" + (_mb ? 0 : _mj);
} catch (_nd) { try { if (_lx) _lx.remove(false, false); } catch (_ne) {} return "ERR:" + _nd.toString() + " (ligne " + _nd.line + ")"; }
}
var RT_SUITE = {};
function rtPetit(_nf) {
var _ng = Number(_nf.frameSizeHorizontal), _nh = Number(_nf.frameSizeVertical), _ni = 960 / Math.max(_ng, _nh), _nj = Math.round(_ng * _ni / 2) * 2, _nk = Math.round(_nh * _ni / 2) * 2, _nl = "p" + _nj + "x" + _nk, _nm = rtPreset("jpg"), _nn, _no, _np; if (_ni >= 1 || !_nm) return _nm;
if (RT_SUITE[_nl] === null) return _nm; if (RT_SUITE[_nl] && new File(RT_SUITE[_nl]).exists) return RT_SUITE[_nl];
function _nq(_nr, _ns) { var _nt = _no.indexOf(">" + _nr + "<"), _nu = _no.lastIndexOf("<ParamValue>", _nt), _nv = _no.lastIndexOf("<ExporterParam ", _nt); if (_nt < 0 || _nu < _nv) throw new Error(_nr); _no = _no.substring(0, _nu + 12) + _ns + _no.substring(_no.indexOf("</ParamValue>", _nu)); }
try {
_nn = new File(_nm); _nn.encoding = "UTF-8"; _nn.open("r"); _no = _nn.read(); _nn.close(); if (_no.indexOf('Checksum="546147725">fwAAAA==<') < 0) throw new Error("format"); _no = _no.replace('Checksum="546147725">fwAAAA==<', 'Checksum="3062730125">fgAAAA==<'); _nq("ADBEVideoWidth", _nj); _nq("ADBEVideoHeight", _nk);
_np = new File(Folder.temp.fsName + "/red-suite-" + _nj + "x" + _nk + ".epr"); _np.encoding = "UTF-8"; _np.open("w"); _np.write(_no); _np.close(); return RT_SUITE[_nl] = _np.exists && _np.length > 1000 ? _np.fsName : null;
} catch (_nw) { RT_SUITE[_nl] = null; return _nm; }
}
function rtPreset(_nx) {
if (RT_SUITE[_nx] !== undefined) return RT_SUITE[_nx];
var _ny = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""), _nz = [_ny + "/MediaIO", _ny + "/Contents/MediaIO", _ny.replace(/\/[^\/]*$/, "") + "/MediaIO", _ny.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"], _o0 = _nx === "png" ? "3F3F3F3F_504E4720/PNG" : "3F3F3F3F_4A504547/JPEG", _o1, _o2;
for (_o1 = 0; _o1 < _nz.length; _o1++) { _o2 = new File(_nz[_o1] + "/systempresets/" + _o0 + " Sequence (Match Source).epr"); if (_o2.exists) return RT_SUITE[_nx] = _o2.fsName; }
return RT_SUITE[_nx] = rtCherche(_nz, _nx);
}
function rtCherche(_o3, _o4) {
var _o5, _o6, _o7, _o8, _o9 = _o4 === "png" ? "PNG" : "JPEG";
for (_o5 = 0; _o5 < _o3.length; _o5++) try { _o7 = new Folder(_o3[_o5] + "/systempresets"); if (!_o7.exists) continue; _o7 = _o7.getFiles(); for (_o6 = 0; _o6 < _o7.length; _o6++) { if (!(_o7[_o6] instanceof Folder)) continue; _o8 = _o7[_o6].getFiles(_o9 + " Sequence (Match Source)*.epr"); if (_o8.length) return _o8[0].fsName; } } catch (_oa) {}
return null;
}
function rtBilan() {
var _ob = app.project.activeSequence, _oc = ["premiere " + app.version, "systeme " + $.os, "chemin " + app.path, "suite " + rtPreset("jpg")];
if (_ob) { _oc.push("petite suite " + rtPetit(_ob)); _oc.push("sequence " + _ob.frameSizeHorizontal + "x" + _ob.frameSizeVertical + " " + Math.round(RT_TICKS / Number(_ob.timebase) * 100) / 100 + " ips, " + _ob.videoTracks.numTracks + " pistes"); }
return _oc.join("\n");
}
function rtPile(_od) { return _od > 0 ? (Math.round(_od * RT_TICKS) + .5) / RT_TICKS : _od; }
function rtSuite(_oe, _of, _og, _oh, _oi, _oj) {
var _ok = _oj ? rtPetit(_oe) : rtPreset(_oi), _ol = Number(_oe.timebase), _om, _on, _oo, _op, _oq, _or = true, _os, _ot; if (!_ok) return false;
for (_oo = 0; _oo < _oh.length && !_om; _oo++) if (_oh[_oo]) _om = new Folder(_oh[_oo] + "_s");
try {
if (!_om.exists && !_om.create()) return false; _os = Number(_oe.getInPoint()); _ot = Number(_oe.getOutPoint());
try { _oe.setInPoint((_of + _ol / 4) / RT_TICKS); _oe.setOutPoint((_of + (_og + .25) * _ol) / RT_TICKS);  _oe.exportAsMediaDirect(new File(_om.fsName + "/im." + _oi).fsName, _ok, 1); } catch (_ou) { _or = false; }
try { _oe.setInPoint(rtPile(_os)); _oe.setOutPoint(rtPile(_ot)); } catch (_ov) {}
_on = _om.getFiles("*." + _oi); _on.sort(function (_ow, _ox) { return parseInt(_ow.name.replace(/\D/g, ""), 10) - parseInt(_ox.name.replace(/\D/g, ""), 10); });
if (_oj && !_on.length && _ok !== rtPreset(_oi)) { for (_oo in RT_SUITE) if (RT_SUITE[_oo] === _ok) RT_SUITE[_oo] = null; return rtSuite(_oe, _of, _og, _oh, _oi); }
if (_on.length !== _og) _or = false;
for (_op = 0; _op < _on.length; _op++) {
if (!_or || !_oh[_op]) { _on[_op].remove(); continue; }
_oq = new File(_oh[_op] + "." + _oi); if (_oq.exists) _oq.remove(); if (!_on[_op].copy(_oq.fsName)) _or = false; _on[_op].remove();
}
_om.remove(); return _or;
} catch (_oy) { return false; }
}
function rtPhotoPng(_oz) {
var _p0 = app.project.activeSequence; if (rtSuite(_p0, Number(_p0.getPlayerPosition().ticks), 1, [_oz], "png")) return;
var _p1 = new File(_oz).fsName, _p2 = new File(_p1 + ".png"), _p3 = [_p1, _p1 + ".png", _oz], _p4, _p5, _p6, _p7, _p8; if (_p2.exists) _p2.remove(); app.enableQE();
for (_p4 = 0; _p4 < _p3.length; _p4++) {
try { var _p9 = qe.project.getActiveSequence(); _p9.exportFramePNG(_p9.CTI.timecode, _p3[_p4]); } catch (_pa) { if (_p4 === _p3.length - 1) throw _pa; }
for (_p5 = 0; _p5 < 8; _p5++) {
if (_p2.exists && _p2.length > 0) return;
_p7 = [_p1, _p1 + ".png.png"]; for (_p6 = 0; _p6 < 2; _p6++) { _p8 = new File(_p7[_p6]); if (_p8.exists && _p8.length > 0 && _p8.rename(decodeURI(_p2.name))) return; }
$.sleep(60);
}
}
throw new Error("Premiere n'a pas écrit l'image dans " + _p2.parent.fsName);
}
function rtImages(_pb, _pc) {
var _pd = app.project.activeSequence, _pe = null, _pf = [];
function _pg() { for (var _pp = 0; _pp < _pf.length; _pp++) _pf[_pp].disabled = false; if (_pe !== null) _pd.setPlayerPosition(String(_pe)); }
try {
var _ph = eval("(" + rtInfo("", _pc) + ")"); if (_ph.err) return "ERR:" + _ph.err; if (!_ph.coupe) { if (_ph.sousPiste < 0) return "ERR:pas de plan"; _ph.coupe = _ph.pos; }
for (var _pi = rtParNom(_pd, ["RED "]), _pj = _pi.length - 1; _pj >= 0; _pj--) { var _pk = _pi[_pj].c; if (rtEstRed(_pk) && !_pk.disabled && Math.abs(Number(_pk.start.ticks) - Number(_ph.coupe)) < RT_TICKS * 20) { _pk.disabled = true; _pf.push(_pk); } }
app.enableQE(); _pe = _pd.getPlayerPosition().ticks;
var _pl = Number(_pd.timebase), _pm = Number(_ph.coupe);
var _pn = [_pm - _pl * Math.max(1, Math.min(Math.round(_ph.fps * .28), _ph.avant - 1)), _pm + _pl * Math.max(0, Math.min(Math.round(_ph.fps * .8), _ph.apres - 2))];
if (_ph.avant < 1) _pn[0] = _pn[1];
for (var _po = 0; _po < 2; _po++) { _pd.setPlayerPosition(String(Math.round(_pn[_po]))); lumPhoto(_pb + "/red-apercu-" + (_po ? "b" : "a"), true); }
_pg();
return "OK";
} catch (_pq) { _pg(); return "ERR:" + _pq.toString(); }
}
var CO_NOM = "COLORI RED", CO_LUM = "AE.ADBE Lumetri", CO_CDL = "AE.ADBE AEASCCDL";
var CO_MARQUE = 37;
var CO_BASE = "COLORI 709", CO_TABLE = "RED style ";
function coEstBase(_pr) { return _pr.name.indexOf(CO_BASE) === 0 && rtAdj(_pr); }
function coEstStyle(_ps) { return _ps.name.indexOf(CO_NOM) === 0 && rtAdj(_ps); }
function coNotre(_pt) {
for (var _pu = 0; _pu < _pt.components.numItems; _pu++) { var _pv = _pt.components[_pu]; if (_pv.matchName !== CO_LUM) continue; try { if (Math.abs(Number(_pv.properties[113].getValue()) - CO_MARQUE) < 0.01) return _pv; } catch (_pw) {} }
return null;
}
function coPlan(_px, _py) { var _pz = app.project.activeSequence.videoTracks[_px]; if (!_pz) return null; for (var _q0 = 0; _q0 < _pz.clips.numItems; _q0++) if (String(_pz.clips[_q0].start.ticks) === String(_py)) return _pz.clips[_q0]; return null; }
function coQe(_q1, _q2) { app.enableQE(); var _q3 = qe.project.getActiveSequence().getVideoTrackAt(_q1); for (var _q4 = 0; _q4 < _q3.numItems; _q4++) { var _q5 = _q3.getItemAt(_q4); if (_q5 && _q5.type === "Clip" && String(_q5.start.ticks) === String(_q2)) return _q5; } return null; }
function coEffet(_q6) { app.enableQE(); var _q7 = qe.project.getVideoEffectList(), _q8, _q9; for (_q9 = 0; _q9 < _q6.length; _q9++) for (_q8 = 0; _q8 < _q7.length; _q8++) if ((typeof _q7[_q8] === "string" ? _q7[_q8] : _q7[_q8].name) === _q6[_q9]) return _q6[_q9]; return null; }
function coFilme(_qa) {
if (rtAdj(_qa) || rtOff(_qa) || rtEstRed(_qa) || lumEst(_qa) || poEst(_qa)) return false;
try { var _qb = _qa.projectItem; if (!_qb) return false; return _qb.isSequence() || _qb.getMediaPath() !== ""; } catch (_qc) { return false; }
}
function coLutDose(_qd, _qe, _qf) { var _qg = coLutPerso(_qd, _qe, coMilieu(_qd, _qf)); return _qg ? Math.round(_qg.components[0].properties[0].getValue()) : 0; }
function coMilieu(_qh, _qi) { var _qj = Number(_qh.timebase), _qk = Number(_qi.start.ticks); return _qk + Math.floor((Number(_qi.end.ticks) - _qk) / _qj / 2) * _qj; }
function coLutPerso(_ql, _qm, _qn) {
var _qo = null, _qp, _qq, _qr, _qs, _qt; for (_qp = _qm + 1; _qp < _ql.videoTracks.numTracks; _qp++) {
if (_ql.videoTracks[_qp].isMuted()) continue; _qs = _ql.videoTracks[_qp].clips;
for (_qq = 0; _qq < _qs.numItems; _qq++) {
_qt = _qs[_qq]; if (Number(_qt.start.ticks) > _qn || Number(_qt.end.ticks) <= _qn || rtOff(_qt)) continue; if (coEstBase(_qt)) return null;
if (_qo || !rtAdj(_qt) || coEstStyle(_qt) || rtEstRed(_qt) || lumEst(_qt) || poEst(_qt)) continue;
if (/(^|[^a-z])lut([^a-z]|$)|709/i.test(_qt.name + " " + (_qt.projectItem ? _qt.projectItem.name : ""))) { _qo = _qt; continue; }
for (_qr = 0; _qr < _qt.components.numItems; _qr++) if (_qt.components[_qr].matchName === CO_LUM || /LUT/.test(_qt.components[_qr].matchName)) { _qo = _qt; break; }
}
} return _qo;
}
function coListe(_qu) {
try {
var _qv = app.project.activeSequence; if (!_qv) return rtJson({ err: "Ouvre une séquence d'abord." });
var _qw = [], _qx, _qy, _qz = 0, _r0 = null, _r1 = null;
for (_qx = 0; _qx < _qv.videoTracks.numTracks; _qx++) {
var _r2 = _qv.videoTracks[_qx];
for (_qy = 0; _qy < _r2.clips.numItems; _qy++) {
var _r3 = _r2.clips[_qy]; if (coEstStyle(_r3)) { _r0 = _r3.name; continue; } if (coEstBase(_r3)) { _r1 = Math.round(_r3.components[0].properties[0].getValue()); continue; }
if (!coFilme(_r3)) continue; if (Number(_r3.end.ticks) > _qz) _qz = Number(_r3.end.ticks);
if (_r2.isMuted() || _r2.isLocked() || (_qu && !_r3.isSelected())) continue;
_qw.push({ p: _qx, s: String(_r3.start.ticks), e: String(_r3.end.ticks), nom: _r3.name, m: _r3.projectItem.nodeId, perso: coLutDose(_qv, _qx, _r3), fait: coNotre(_r3) ? true : false });
}
}
_qw.sort(function (_r4, _r5) { return Number(_r4.s) - Number(_r5.s) || _r4.p - _r5.p; });
return rtJson({ id: _qv.sequenceID, nom: _qv.name, w: Number(_qv.frameSizeHorizontal), h: Number(_qv.frameSizeVertical), pos: String(_qv.getPlayerPosition().ticks), fin: String(_qz), style: _r0, base: _r1, modele: rtModele(_qv) ? true : false, plans: _qw });
} catch (_r6) { return rtJson({ err: _r6.toString() + " (ligne " + _r6.line + ")" }); }
}
var CO_LU = {};
function coEgal(_r7, _r8) { return typeof _r7 === "number" && typeof _r8 === "number" ? Math.abs(_r7 - _r8) <= 0.00002 * Math.max(1, Math.abs(_r8)) : _r7 === _r8; }
function coNote(_r9, _ra, _rb) {
for (var _rc = 0; _rc < _ra.length; _rc++) {
var _rd = _r9.properties[_ra[_rc][0]], _re = _r9.matchName + "|" + _ra[_rc][0] + "|" + _ra[_rc][1], _rf; try { _rf = _rd.getValue(); } catch (_rg) { _rf = undefined; }
if (coEgal(_rf, _ra[_rc][1]) || (CO_LU[_re] !== undefined && coEgal(_rf, CO_LU[_re]))) continue; _rb.push([_rd, _ra[_rc][1], _re, _rf]);
}
}
function coEcrisTout(_rh, _ri) {
for (var _rj = 0; _rj < _rh.length; _rj++) {
_rh[_rj][0].setValue(_rh[_rj][1], _ri && _rj === _rh.length - 1 ? true : false);
try { var _rk = _rh[_rj][0].getValue(); if (typeof _rk === "number" && !coEgal(_rk, _rh[_rj][1]) && !coEgal(_rk, _rh[_rj][3]) && Math.abs(_rk - _rh[_rj][1]) <= 0.51) CO_LU[_rh[_rj][2]] = _rk; } catch (_rl) {}
}
return _rh.length;
}
function coEcrit(_rm, _rn, _ro, _rp, _rq) {
var _rr = coNotre(_rm);
if (!_rr) {
var _rs = _rm.components.numItems, _rt = coEffet(["Couleur Lumetri", "Lumetri Color"]), _ru = coQe(_rn, _ro);
if (!_rt || !_ru) return "ERR:Effet Couleur Lumetri introuvable.";
_ru.addVideoEffect(qe.project.getVideoEffectByName(_rt));
if (_rm.components.numItems !== _rs + 1 || _rm.components[2].matchName !== CO_LUM) return "ERR:Effet non posé.";
_rr = _rm.components[2]; _rr.properties[113].setValue(CO_MARQUE, false);
if (!coNotre(_rm)) return "ERR:Effet non reconnu.";
}
var _rv = _rq || []; coNote(_rr, _rp, _rv); if (!_rq) coEcrisTout(_rv, false);
return "OK";
}
function coRegles(_rw, _rx) {
try {
var _ry = app.project.activeSequence, _rz = [], _s0 = 0, _s1 = "", _s2, _s3, _s4; if (!_ry || _ry.sequenceID !== _rw) return "ERR:La séquence a changé.";
for (_s2 = 0; _s2 < _rx.length; _s2++) { _s3 = coPlan(_rx[_s2][0], _rx[_s2][1]); _s4 = _s3 ? coEcrit(_s3, _rx[_s2][0], _rx[_s2][1], _rx[_s2][2], _rz) : "ERR:Plan introuvable."; if (_s4 === "OK") _s0++; else _s1 = _s4; }
coEcrisTout(_rz, true); return _s0 || !_s1 ? "OK:" + _s0 : _s1;
} catch (_s5) { return "ERR:" + _s5.toString(); }
}
function coRegle(_s6, _s7, _s8, _s9) {
try { var _sa = app.project.activeSequence; if (!_sa || _sa.sequenceID !== _s6) return "ERR:La séquence a changé."; var _sb = coPlan(_s7, _s8); if (!_sb) return "ERR:Plan introuvable."; return coEcrit(_sb, _s7, _s8, _s9); } catch (_sc) { return "ERR:" + _sc.toString(); }
}
function coRendu(_sd, _se, _sf, _sg, _sh) {
var _si = app.project.activeSequence, _sj = [], _sk = "OK";
try {
if (!_si || _si.sequenceID !== _sd) return "ERR:La séquence a changé."; var _sl = coPlan(_se, _sf); if (!_sl) return "ERR:Plan introuvable.";
if (_sg) { _sk = coEcrit(_sl, _se, _sf, _sg); if (_sk !== "OK") return _sk; }
var _sm = coMilieu(_si, _sl), _sn = coLutPerso(_si, _se, _sm), _so = _sn ? _sn.nodeId : null;
for (var _sp = _se + 1; _sp < _si.videoTracks.numTracks; _sp++) for (var _sq = 0; _sq < _si.videoTracks[_sp].clips.numItems; _sq++) { var _sr = _si.videoTracks[_sp].clips[_sq]; if (Number(_sr.start.ticks) <= _sm && Number(_sr.end.ticks) > _sm && !rtOff(_sr) && !coEstBase(_sr) && !(_sn && _sr.nodeId === _so)) { _sr.disabled = true; _sj.push(_sr); } }
app.enableQE(); _si.setPlayerPosition(String(_sm)); rtPhotoPng(_sh);
} catch (_st) { _sk = "ERR:" + _st.toString(); }
for (var _ss = 0; _ss < _sj.length; _ss++) try { _sj[_ss].disabled = false; } catch (_su) {}
return _sk;
}
function coImage(_sv) {
var _sw = app.project.activeSequence, _sx = [], _sy = "OK", _sz, _t0; if (!_sw) return "ERR:Ouvre une séquence d'abord.";
try {
for (_sz = 0; _sz < _sw.videoTracks.numTracks; _sz++) for (_t0 = 0; _t0 < _sw.videoTracks[_sz].clips.numItems; _t0++) { var _t1 = _sw.videoTracks[_sz].clips[_t0]; if (coEstStyle(_t1) && !rtOff(_t1)) { _t1.disabled = true; _sx.push(_t1); } }
lumPhoto(_sv);
} catch (_t2) { _sy = "ERR:" + _t2.toString(); }
for (_t0 = 0; _t0 < _sx.length; _t0++) try { _sx[_t0].disabled = false; } catch (_t3) {}
return _sy;
}
function coPos() { try { var _t4 = app.project.activeSequence; return _t4 ? "OK:" + _t4.sequenceID + "|" + _t4.getPlayerPosition().ticks : "NON"; } catch (_t5) { return "NON"; } }
function coVue(_t6) { try { var _t7 = app.project.activeSequence; if (!_t7) return "NON"; app.enableQE(); lumPhoto(_t6); var _t8 = coTrouveStyle(_t7), _t9 = Number(_t7.getPlayerPosition().ticks); return "OK:" + (_t8 && !rtOff(_t8.c) && !_t7.videoTracks[_t8.p].isMuted() && Number(_t8.c.start.ticks) <= _t9 && Number(_t8.c.end.ticks) > _t9 ? 1 : 0); } catch (_ta) { return "ERR:" + _ta.toString(); } }
function coVa(_tb) { try { app.project.activeSequence.setPlayerPosition(String(_tb)); return "OK"; } catch (_tc) { return "ERR:" + _tc.toString(); } }
function coEnleve(_td, _te, _tf) {
try {
var _tg = app.project.activeSequence, _th = 0, _ti = 0, _tj, _tk, _tl; if (!_tg) return "ERR:Ouvre une séquence d'abord.";
for (_tj = 0; _tj < _tg.videoTracks.numTracks; _tj++) for (_tk = 0; _tk < _tg.videoTracks[_tj].clips.numItems; _tk++) {
var _tm = _tg.videoTracks[_tj].clips[_tk], _tn; if (rtAdj(_tm) || (_tf ? _tj !== _te || String(_tm.start.ticks) !== String(_tf) : _td && !_tm.isSelected())) continue; _tn = coNotre(_tm); if (!_tn) continue;
var _to = -1; for (_tl = 0; _tl < _tm.components.numItems; _tl++) if (_tm.components[_tl].matchName === CO_LUM) { _to++; var _tp = _tm.components[_tl]; if (Math.abs(Number(_tp.properties[113].getValue()) - CO_MARQUE) < 0.01) break; }
var _tq = coQe(_tj, _tm.start.ticks), _tr = -1, _ts = _tm.components.numItems;
for (_tl = 0; _tq && _tl < _tq.numComponents; _tl++) { var _tt = _tq.getComponentAt(_tl); if (_tt && /Lumetri/.test(String(_tt.name))) { _tr++; if (_tr === _to) { try { _tt.remove(); } catch (_tv) {} break; } } }
if (_tm.components.numItems < _ts && !coNotre(_tm)) { _th++; continue; }
_tn = coNotre(_tm); if (_tn) { var _tu = [14, 15, 19, 20, 21, 22, 24]; for (_tl = 0; _tl < _tu.length; _tl++) _tn.properties[_tu[_tl]].setValue(0, false); _ti++; }
}
return "OK:" + _th + "/" + _ti;
} catch (_tw) { return "ERR:" + _tw.toString() + " (ligne " + _tw.line + ")"; }
}
function coVoir(_tx) {
try { var _ty = app.project.activeSequence, _tz = 0; for (var _u0 = 0; _u0 < _ty.videoTracks.numTracks; _u0++) for (var _u1 = 0; _u1 < _ty.videoTracks[_u0].clips.numItems; _u1++) { var _u2 = _ty.videoTracks[_u0].clips[_u1]; if (coEstStyle(_u2)) { _u2.disabled = !_tx; _tz++; } } return "OK:" + _tz; } catch (_u3) { return "ERR:" + _u3.toString(); }
}
function coLutCherche() { try { var _u4 = [Folder.myDocuments.fsName + "/LUT RED", Folder.desktop.fsName + "/Ressources/LUT conversion panasonic"], _u5, _u6; for (_u5 = 0; _u5 < _u4.length; _u5++) { var _u7 = new Folder(_u4[_u5]).getFiles("*.cube"), _u8 = null; for (_u6 = 0; _u7 && _u6 < _u7.length; _u6++) if (!/^\._/.test(_u7[_u6].name) && /v-?709/i.test(decodeURI(_u7[_u6].name)) && !_u8) _u8 = _u7[_u6]; if (_u8) return "OK:" + _u8.fsName; } return "OK:"; } catch (_u9) { return "OK:"; } }
function coBaseModele(_ua) { var _ub = rtDossier(false); if (!_ub) return null; for (var _uc = 0; _uc < _ub.children.numItems; _uc++) if (_ub.children[_uc].name === _ua) return _ub.children[_uc]; return null; }
function coBasePret(_ud) { return coBaseModele(_ud) ? "OK:1" : "OK:0"; }
function coBaseImport(_ue, _uf) {
var _ug = app.project.activeSequence.sequenceID;
try {
var _uh = rtDossier(true); app.project.importFiles([_ue], true, _uh, false);
function _ui(_ul) { for (var _um = _ul.children.numItems - 1; _um >= 0; _um--) { var _un = _ul.children[_um]; if (_un.type === 2) _ui(_un); else if (_un.isSequence() && _un.name === "RED_TMP") { for (var _uo = app.project.sequences.numSequences - 1; _uo >= 0; _uo--) if (app.project.sequences[_uo].projectItem.nodeId === _un.nodeId) { app.project.deleteSequence(app.project.sequences[_uo]); break; } } else if (_un.name === _uf && _ul !== _uh) _un.moveBin(_uh); } }
_ui(_uh); var _uj = app.project.rootItem; for (var _uk = _uj.children.numItems - 1; _uk >= 0; _uk--) if (_uj.children[_uk].name === _uf) _uj.children[_uk].moveBin(_uh);
rtRetour(_ug); return coBaseModele(_uf) ? "OK" : "ERR:Calque 709 introuvable après import.";
} catch (_up) { rtRetour(_ug); return "ERR:" + _up.toString() + " (ligne " + _up.line + ")"; }
}
function coTrouveBase(_uq) { for (var _ur = 0; _ur < _uq.videoTracks.numTracks; _ur++) for (var _us = 0; _us < _uq.videoTracks[_ur].clips.numItems; _us++) if (coEstBase(_uq.videoTracks[_ur].clips[_us])) return { c: _uq.videoTracks[_ur].clips[_us], p: _ur }; return null; }
function coBase(_ut) {
var _uu = null;
try {
var _uv = app.project.activeSequence, _uw, _ux, _uy; if (!_uv || _uv.sequenceID !== _ut.id) return "ERR:La séquence a changé."; var _uz = coTrouveBase(_uv), _v0 = _uz ? _uz.c : null, _v1 = Number(_uv.timebase), _v2 = Number(_ut.fin), _v3 = _uz ? _uz.p : -1;
if (_ut.nom && (!_v0 || _v0.projectItem.name !== _ut.nom)) {
var _v4 = coBaseModele(_ut.nom), _v5 = -1; if (!_v4) return "ERR:Calque 709 absent."; if (!(_v2 > 0)) return "ERR:La séquence est vide.";
if (_v0) { _v0.remove(false, false); _v0 = null; }
else {
for (_ux = 0; _ux < _uv.videoTracks.numTracks; _ux++) for (_uw = 0; _uw < _uv.videoTracks[_ux].clips.numItems; _uw++) { _uy = _uv.videoTracks[_ux].clips[_uw]; if (coFilme(_uy) && !/\.(png|psd|ai|tif|tiff|jpg|jpeg|gif|mogrt)$/i.test(_uy.projectItem.getMediaPath())) _v5 = _ux; }
if (_v5 < 0) return "ERR:Aucun plan filmé dans cette séquence."; _v3 = _v5 + 1;
if (_v3 >= _uv.videoTracks.numTracks || _uv.videoTracks[_v3].clips.numItems || _uv.videoTracks[_v3].isLocked() || _uv.videoTracks[_v3].isMuted()) { var _v6 = _uv.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _v3, 0); if (_uv.videoTracks.numTracks <= _v6 || _uv.videoTracks[_v3].clips.numItems) return "ERR:Libère la piste vidéo juste au-dessus de tes plans."; }
}
_v4.setInPoint(0, 4); _v4.setOutPoint(_v2 / RT_TICKS, 4); _uv.videoTracks[_v3].overwriteClip(_v4, rtT(0)); for (_uw = 0; _uw < _uv.videoTracks[_v3].clips.numItems; _uw++) if (_uv.videoTracks[_v3].clips[_uw].projectItem.name === _ut.nom) _v0 = _uv.videoTracks[_v3].clips[_uw]; if (!_v0) return "ERR:Calque non posé."; _uu = _v0; _v0.name = CO_BASE + " " + _ut.lut;
}
if (!_v0) return "ERR:Pose d'abord la base 709."; if (_v2 > 0 && Math.abs(Number(_v0.end.ticks) - _v2) > _v1 / 2) _v0.end = rtT(_v2);
var _v7 = []; coNote(_v0.components[0], [[0, _ut.dose]], _v7); coEcrisTout(_v7, true); if (rtOff(_v0)) _v0.disabled = false; return "OK:" + (_uu ? 1 : 0);
} catch (_v8) { try { if (_uu) _uu.remove(false, false); } catch (_v9) {} return "ERR:" + _v8.toString() + " (ligne " + _v8.line + ")"; }
}
function coBaseEnleve() { try { var _va = app.project.activeSequence, _vb = 0, _vc; while (_vb < 5000 && (_vc = coTrouveBase(_va))) { _vc.c.remove(false, false); _vb++; } return "OK:" + _vb; } catch (_vd) { return "ERR:" + _vd.toString(); } }
function coTrouveStyle(_ve) { for (var _vf = _ve.videoTracks.numTracks - 1; _vf >= 0; _vf--) for (var _vg = 0; _vg < _ve.videoTracks[_vf].clips.numItems; _vg++) if (coEstStyle(_ve.videoTracks[_vf].clips[_vg])) return { c: _ve.videoTracks[_vf].clips[_vg], p: _vf }; return null; }
function coStyleEnleve() { try { var _vh = app.project.activeSequence, _vi = 0, _vj; while (_vi < 5000 && (_vj = coTrouveStyle(_vh))) { _vj.c.remove(false, false); _vi++; } return "OK:" + _vi; } catch (_vk) { return "ERR:" + _vk.toString(); } }
function coTrouveFx(_vl, _vm) {
for (var _vn = 0; _vn < _vl.components.numItems; _vn++) { var _vo = _vl.components[_vn]; if (_vo.matchName !== _vm.m) continue; if (!_vm.sel) return { k: _vo, i: _vn }; var _vp = Number(_vo.properties[_vm.sel[0]].getValue()); if (_vm.sel.length > 2 ? _vp >= _vm.sel[2] && _vp < _vm.sel[3] : Math.abs(_vp - _vm.sel[1]) < 1) return { k: _vo, i: _vn }; }
return null;
}
function coPoseFx(_vq, _vr, _vs) {
var _vt = _vq.components.numItems, _vu = coQe(_vr, _vq.start.ticks); if (!_vu) return null; _vu.addVideoEffect(qe.project.getVideoEffectByName(_vs)); return _vq.components.numItems === _vt + 1 ? _vq.components[2] : null;
}
function coNoteFx(_vv, _vw, _vx) {
var _vy, _vz = []; for (_vy = 0; _vy < _vw.v.length; _vy++) if (_vw.on || _vw.v[_vy][1] === 0) _vz.push(_vw.v[_vy]); coNote(_vv, _vz, _vx); if (!_vw.coul || !_vw.on) return;
var _w0 = _vv.properties[_vw.coul[0]], _w1 = _vv.matchName + "|coul|" + _vw.coul.join(), _w2 = null; try { _w2 = String(_w0.getColorValue()); } catch (_w3) {}
if (_w2 !== null && (_w2 === "255," + _vw.coul.slice(1).join() || _w2 === CO_LU[_w1])) return; _w0.setColorValue(255, _vw.coul[1], _vw.coul[2], _vw.coul[3], false); try { CO_LU[_w1] = String(_w0.getColorValue()); } catch (_w4) {}
}
function coStyle(_w5) {
var _w6 = null, _w7 = null;
try {
var _w8 = app.project.activeSequence, _w9, _wa, _wb, _wc; if (!_w8 || _w8.sequenceID !== _w5.id) return "ERR:La séquence a changé.";
_w9 = Number(_w8.timebase); var _wd = coTrouveStyle(_w8), _we = _wd ? _wd.c : null, _wf = _w5.fx || [], _wg = _wd ? _wd.p : -1, _wh = 0, _wi = Number(_w5.fin), _wj = [], _wk, _wl;
if (_we) {
var _wm = 1e9, _wn = false;
for (_wa = 0; _wa < _wf.length; _wa++) { _wl = coTrouveFx(_we, _wf[_wa]); if (_wl) { if (_wl.i > _wm) _wn = true; _wm = _wl.i; } }
for (_wa = 0; _wa < _wf.length; _wa++) if (_wf[_wa].on && !coTrouveFx(_we, _wf[_wa])) { if (_wf[_wa].avant) _wn = true; for (_wb = _wa + 1; _wb < _wf.length; _wb++) if (coTrouveFx(_we, _wf[_wb])) _wn = true; }
if (_wn) { _w7 = { d: Number(_we.start.ticks), f: Number(_we.end.ticks) }; if (_w8.videoTracks[_wg].isLocked()) return "ERR:La piste du style est verrouillée."; }
}
var _wo = _we && _we.projectItem ? String(_we.projectItem.name) : ""; if (_we && !_w7 && (_w5.modele ? _wo !== _w5.modele : _wo.indexOf(CO_TABLE) === 0)) { _w7 = { d: Number(_we.start.ticks), f: Number(_we.end.ticks) }; if (_w8.videoTracks[_wg].isLocked()) return "ERR:La piste du style est verrouillée."; }
if (_w5.vite && (!_we || _w7)) return "ERR:relire";
if (!_we || _w7) {
var _wp = _w5.modele ? coBaseModele(_w5.modele) : rtModele(_w8), _wq = [coEffet(["ASC CDL"]), coEffet(["Couleur Lumetri", "Lumetri Color"])], _wr = -1;
if (!_wp) return "ERR:Calque modèle absent."; if (!_wq[0] || !_wq[1]) return "ERR:Effet couleur introuvable dans ce Premiere."; if (!(_wi > 0)) return "ERR:La séquence est vide.";
if (_w7) { _wh = _w7.d; _wi = _w7.f; _we.remove(false, false); }
else {
for (_wc = 0; _wc < _w8.videoTracks.numTracks; _wc++) if (_w8.videoTracks[_wc].clips.numItems) _wr = _wc;
for (_wc = _wr + 1; _wc < _w8.videoTracks.numTracks && _wg < 0; _wc++) if (!_w8.videoTracks[_wc].isLocked() && !_w8.videoTracks[_wc].isMuted()) _wg = _wc;
if (_wg < 0) { var _ws = _w8.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _ws, 0); if (_w8.videoTracks.numTracks <= _ws) return "ERR:Ajoute une piste vidéo en haut."; _wg = _ws; }
}
_wp.setInPoint(0, 4); _wp.setOutPoint((_wi - _wh) / RT_TICKS, 4); _w8.videoTracks[_wg].overwriteClip(_wp, rtT(_wh)); _we = null;
for (_wa = 0; _wa < _w8.videoTracks[_wg].clips.numItems; _wa++) if (Math.abs(Number(_w8.videoTracks[_wg].clips[_wa].start.ticks) - _wh) < _w9 / 2) _we = _w8.videoTracks[_wg].clips[_wa];
if (!_we) return "ERR:Calque non posé."; _w6 = _we;
if (Math.abs(Number(_we.end.ticks) - _wi) > _w9 / 2) _we.end = rtT(_wi);
_we.name = CO_NOM;
for (_wa = 0; _wa < _wf.length; _wa++) if (_wf[_wa].avant && _wf[_wa].on) { _wk = coEffet(_wf[_wa].noms); if (_wk) coPoseFx(_we, _wg, _wk); }
if (!coPoseFx(_we, _wg, _wq[0]) || !coPoseFx(_we, _wg, _wq[1])) { _we.remove(false, false); return "ERR:Effets du style non posés."; }
}
for (_wa = 0; _wa < _wf.length; _wa++) if (_wf[_wa].on && !coTrouveFx(_we, _wf[_wa])) {
_wk = coEffet(_wf[_wa].noms); _wb = _wk ? coPoseFx(_we, _wg, _wk) : null; if (!_wb) { _wj.push(_wf[_wa].k); continue; } if (_wf[_wa].sel) _wb.properties[_wf[_wa].sel[0]].setValue(_wf[_wa].sel[1], false);
}
var _wt = null, _wu = null, _wv = []; for (_wb = 0; _wb < _we.components.numItems; _wb++) { if (_we.components[_wb].matchName === CO_CDL) _wt = _we.components[_wb]; if (_we.components[_wb].matchName === CO_LUM) _wu = _we.components[_wb]; }
if (!_wt || !_wu) { if (_w6) _w6.remove(false, false); return "ERR:Effets du style introuvables."; }
for (_wa = 0; _wa < _w5.cdl.length; _wa++) coNote(_wt, [[_wa, _w5.cdl[_wa]]], _wv);
coNote(_wu, _w5.lum, _wv);
for (_wa = 0; _wa < _wf.length; _wa++) if (_wl = coTrouveFx(_we, _wf[_wa])) coNoteFx(_wl.k, _wf[_wa], _wv);
coNote(_we.components[0], [[0, _w5.force]], _wv); coEcrisTout(_wv, true); if (_w5.vite !== 2 && _we.name !== _w5.nom) _we.name = _w5.nom;  if (rtOff(_we)) _we.disabled = false;
return "OK:" + Math.round(Number(_we.end.ticks) / _w9) + "/" + Math.round(Number(_w5.fin) / _w9) + "/" + _wj.join(",");
} catch (_ww) { try { if (_w6) _w6.remove(false, false); } catch (_wx) {} return "ERR:" + _ww.toString() + " (ligne " + _ww.line + ")"; }
}
var SFX_NOM = "SFX · ";
function sfxItem(_wy) {
var _wz = app.project.rootItem, _x0 = null, _x1, _x2 = new File(_wy).fsName; for (_x1 = 0; _x1 < _wz.children.numItems; _x1++) if (_wz.children[_x1].name === "RED SFX" && _wz.children[_x1].type === 2) _x0 = _wz.children[_x1];
if (!_x0) _x0 = _wz.createBin("RED SFX");
function _x3() { for (var _x5 = _x0.children.numItems - 1; _x5 >= 0; _x5--) try { if (rtMeme(_x0.children[_x5].getMediaPath(), _x2)) return _x0.children[_x5]; } catch (_x6) {} return null; }
var _x4 = _x3(); if (_x4) return _x4; if (!new File(_wy).exists) return null; app.project.importFiles([_x2], true, _x0, false); return _x3();
}
function sfxTrouve(_x7, _x8, _x9) { if (_x8 >= _x7.audioTracks.numTracks) return null; var _xa = _x7.audioTracks[_x8].clips; for (var _xb = 0; _xb < _xa.numItems; _xb++) if (String(_xa[_xb].start.ticks) === String(_x9) && _xa[_xb].name.indexOf(SFX_NOM) === 0) return _xa[_xb]; return null; }
function sfxPose(_xc) {
var _xd = null;
try {
var _xe = app.project.activeSequence, _xf, _xg; if (!_xe) return "ERR:Ouvre une séquence d'abord."; if (_xc.seq && _xc.seq !== _xe.sequenceID) return "ERR:La séquence a changé.";
var _xh = sfxItem(_xc.f); if (!_xh) return "ERR:Son introuvable : " + _xc.nom;
var _xi = Number(_xe.timebase), _xj = RT_TICKS, _xk = Number(_xc.cible), _xl = _xk - _xc.pic / _xc.v * _xj, _xm = 0; if (_xl < 0) { _xm = -_xl / _xj * _xc.v; _xl = 0; }
_xl = Math.round(_xl / _xi) * _xi; var _xn = _xl + (_xc.fin - _xm) / _xc.v * _xj, _xo = _xi * 4, _xp = _xl + (_xc.duree - _xm) * _xj; if (_xn - _xl < _xi * 2) return "ERR:Son trop court à cet endroit.";
var _xq = _xc.ancien ? sfxTrouve(_xe, _xc.ancien.piste, _xc.ancien.start) : null, _xr = _xq ? _xc.ancien.piste : -1; if (_xc.ancien && !_xq) return "ERR:Ce son a été déplacé ou enlevé : repose-le."; if (_xq) _xq.remove(false, false);
function _xs(_y2) { var _y3 = _xe.audioTracks[_y2]; try { if (_y3.isLocked() || _y3.isMuted()) return false; } catch (_y5) {} for (var _y4 = 0; _y4 < _y3.clips.numItems; _y4++) if (Number(_y3.clips[_y4].start.ticks) < Math.max(_xn, _xp) + _xo && Number(_y3.clips[_y4].end.ticks) > _xl - _xo) return false; return true; }
var _xt = _xr >= 0 && _xs(_xr) ? _xr : -1; for (_xg = 1; _xg < _xe.audioTracks.numTracks && _xt < 0; _xg++) if (_xs(_xg)) _xt = _xg;
app.enableQE(); if (_xt < 0) { var _xu = _xe.audioTracks.numTracks; qe.project.getActiveSequence().addTracks(0, 0, 1, 1, _xu); if (_xe.audioTracks.numTracks <= _xu) return "ERR:Ajoute une piste audio libre."; _xt = _xu; }
_xh.setInPoint(_xm, 4); _xh.setOutPoint(_xc.duree, 4); var _xv = _xe.audioTracks[_xt]; _xv.overwriteClip(_xh, rtT(_xl));
for (_xf = 0; _xf < _xv.clips.numItems; _xf++) if (Math.abs(Number(_xv.clips[_xf].start.ticks) - _xl) < _xi / 2) _xd = _xv.clips[_xf]; if (!_xd) return "ERR:Son non posé.";
_xd.name = SFX_NOM + _xc.nom; var _xw = 1;
if (Math.abs(_xc.v - 1) > 0.004) {
var _xx = qe.project.getActiveSequence().getAudioTrackAt(_xt), _xy = null; for (_xf = 0; _xf < _xx.numItems; _xf++) { var _xz = _xx.getItemAt(_xf); if (_xz && _xz.type === "Clip" && String(_xz.start.ticks) === String(_xd.start.ticks)) _xy = _xz; }
if (_xy) _xy.setSpeed(_xc.v, "", false, _xc.ton === true, false);
for (_xf = 0; _xf < _xv.clips.numItems; _xf++) if (Math.abs(Number(_xv.clips[_xf].start.ticks) - _xl) < _xi / 2) _xd = _xv.clips[_xf];
_xw = Number(_xd.getSpeed()) || 1; if (Math.abs(_xw - 1) < 0.004 && _xy) _xw = _xc.v;
}
_xd.end = rtT(Number(_xd.start.ticks) + Math.max(_xi, Math.round((_xc.fin - _xm) / _xw * _xj / _xi) * _xi));
var _y0 = _xk - (Number(_xd.start.ticks) + (_xc.pic - _xm) / _xw * _xj); if (!_xm && Math.abs(_y0) > _xi / 2 && Math.abs(_y0) < _xo) { var _y1 = new Time(); _y1.ticks = String(Math.round(_y0 / _xi) * _xi); _xd.move(_y1); }
_xd.components[0].properties[1].setValue(Math.pow(10, (Math.min(15, _xc.db) - 15) / 20), true);
return "OK:" + _xt + "/" + _xd.start.ticks + "/" + Math.round((Number(_xd.start.ticks) + (_xc.pic - _xm) / _xw * _xj - _xk) / _xj * 1000) + "/" + Math.round(_xw * 100);
} catch (_y6) { try { if (_xd) _xd.remove(false, false); } catch (_y7) {} return "ERR:" + _y6.toString() + " (ligne " + _y6.line + ")"; }
}
function sfxEnleve(_y8) {
try {
var _y9 = app.project.activeSequence, _ya = 0, _yb, _yc, _yd; if (!_y9) return "ERR:Ouvre une séquence d'abord.";
if (_y8) { for (_yb = 0; _yb < _y8.length; _yb++) { _yd = sfxTrouve(_y9, _y8[_yb][0], _y8[_yb][1]); if (_yd) { _yd.remove(false, false); _ya++; } } return "OK:" + _ya; }
var _ye = Number(_y9.getPlayerPosition().ticks); for (_yc = _y9.audioTracks.numTracks - 1; _yc >= 0 && !_ya; _yc--) for (_yb = 0; _yb < _y9.audioTracks[_yc].clips.numItems; _yb++) { _yd = _y9.audioTracks[_yc].clips[_yb]; if (_yd.name.indexOf(SFX_NOM) === 0 && Number(_yd.start.ticks) <= _ye && Number(_yd.end.ticks) > _ye) { _yd.remove(false, false); _ya++; break; } }
return "OK:" + _ya;
} catch (_yf) { return "ERR:" + _yf.toString(); }
}
var LUM_NOM = "LUMIÈRE ";
function lumEst(_yg) { return _yg.name.indexOf(LUM_NOM) === 0; }
function lumDansPlan(_yh, _yi) {
for (var _yj = _yh.videoTracks.numTracks - 1; _yj >= 0; _yj--) { var _yk = _yh.videoTracks[_yj]; if (_yk.isMuted()) continue; for (var _yl = 0; _yl < _yk.clips.numItems; _yl++) { var _ym = _yk.clips[_yl]; if (Number(_ym.start.ticks) <= _yi && Number(_ym.end.ticks) > _yi && !lumEst(_ym) && coFilme(_ym)) return { c: _ym, p: _yj }; } }
return null;
}
function lumFiche(_yn, _yo, _yp) { return { p: _yp, s: String(_yo.start.ticks), e: String(_yo.end.ticks), nom: _yo.name }; }
function rtChoisi(_yq, _yr) { try { var _ys = _yq.getSelection(), _yt; if (!_ys) return true; for (_yt = 0; _yt < _ys.length; _yt++) if (_ys[_yt] && _yr(_ys[_yt])) return true; return false; } catch (_yu) { return true; } }
function lumPlan(_yv) {
try {
var _yw = app.project.activeSequence; if (!_yw) return rtJson({ err: "Ouvre une séquence d'abord." });
var _yx = Number(_yw.getPlayerPosition().ticks), _yy = [], _yz, _z0, _z1, _z2 = null, _z3 = 0, _z4 = null, _z5 = "", _z6 = _yw.videoTracks, _z7 = _z6.numTracks, _z8, _z9, _za, _zb = _yv || rtChoisi(_yw, lumEst);
for (_yz = 0; _yz < _z7; _yz++) {
_z8 = _z6[_yz].clips; _z9 = _z8.numItems; if (!_z9) continue; _za = _z6[_yz].isMuted();
for (_z0 = 0; _z0 < _z9; _z0++) {
_z1 = _z8[_z0];
if (_zb && _z1.isSelected()) { if (lumEst(_z1)) { _z3++; _z2 = { piste: _yz, start: String(_z1.start.ticks), nom: _z1.name }; } else if (_yv && coFilme(_z1)) _yy.push(lumFiche(_yw, _z1, _yz)); }
if (_yv || Number(_z1.start.ticks) > _yx || Number(_z1.end.ticks) <= _yx) continue;
if (lumEst(_z1)) { if (!rtOff(_z1)) _z5 += "L"; continue; } if (poEst(_z1)) { if (!rtOff(_z1)) _z5 += "P"; continue; }
if (!_za && !(_z4 && _z4.p === _yz) && coFilme(_z1)) _z4 = { c: _z1, p: _yz };
}
}
if (_z4) _yy.push(lumFiche(_yw, _z4.c, _z4.p));
var _zc = ""; try { _zc = new File(rtChemin(app.project.path)).parent.fsName; } catch (_zd) {}
return rtJson({ id: _yw.sequenceID, w: Number(_yw.frameSizeHorizontal), h: Number(_yw.frameSizeVertical), im: Number(_yw.timebase), fps: RT_TICKS / Number(_yw.timebase), pos: String(_yx), dossier: _zc, lum: _z3 === 1 ? _z2 : null, ici: _yv ? null : _z5, plans: _yy });
} catch (_ze) { return rtJson({ err: _ze.toString() + " (ligne " + _ze.line + ")" }); }
}
var lumJpg = true;
function lumPhoto(_zf, _zg) {
var _zh = app.project.activeSequence; if (rtSuite(_zh, Number(_zh.getPlayerPosition().ticks), 1, [_zf], "jpg", !_zg)) return;
if (lumJpg) { try {
var _zi = new File(_zf).fsName, _zj = new File(_zi + ".jpg"), _zk, _zl = new File(_zi), _zm = qe.project.getActiveSequence(); if (_zj.exists) _zj.remove(); _zm.exportFrameJPEG(_zm.CTI.timecode, _zi);
for (_zk = 0; _zk < 8; _zk++) { if (_zj.exists && _zj.length > 0) return; if (_zl.exists && _zl.length > 0 && _zl.rename(decodeURI(_zj.name))) return; $.sleep(40); }
} catch (_zn) {} lumJpg = false; }
rtPhotoPng(_zf);
}
function lumVue(_zo) { try { if (!app.project.activeSequence) return "NON"; app.enableQE(); lumPhoto(_zo); return "OK"; } catch (_zp) { return "ERR:" + _zp.toString(); } }
function lumPhotos(_zq, _zr, _zs, _zt, _zu) {
var _zv = app.project.activeSequence, _zw = [], _zx = "OK", _zy, _zz = null, _100, _101, _102;
try {
if (!_zv || _zv.sequenceID !== _zq) return "ERR:La séquence a changé."; var _103 = coPlan(_zr, _zs); if (!_103) return "ERR:Le plan a bougé, recommence.";
var _104 = Number(_zv.timebase), _105 = Number(_103.start.ticks), _106 = _105 + _zt[0] * _104, _107 = _105 + (_zt[_zt.length - 1] + 1) * _104; _zz = _zv.getPlayerPosition().ticks;
for (_100 = _zr + 1; _100 < _zv.videoTracks.numTracks; _100++) for (_101 = 0; _101 < _zv.videoTracks[_100].clips.numItems; _101++) { _zy = _zv.videoTracks[_100].clips[_101]; if (Number(_zy.start.ticks) < _107 && Number(_zy.end.ticks) > _106 && !rtOff(_zy) && !coEstBase(_zy)) { _zy.disabled = true; _zw.push(_zy); } }
app.enableQE(); var _108 = _zt[_zt.length - 1] - _zt[0] + 1, _109 = []; for (_101 = 0; _101 < _108; _101++) _109.push(null); for (_101 = 0; _101 < _zt.length; _101++) _109[_zt[_101] - _zt[0]] = _zu + _zt[_101];
if (_108 > 3 * _zt.length || !rtSuite(_zv, _106, _108, _109, "jpg", true)) for (_101 = 0; _101 < _zt.length; _101++) { _zv.setPlayerPosition(String(_105 + _zt[_101] * _104)); lumPhoto(_zu + _zt[_101]); }
} catch (_10a) { _zx = "ERR:" + _10a.toString(); }
for (_102 = 0; _102 < _zw.length; _102++) try { _zw[_102].disabled = false; } catch (_10b) {}
if (_zz !== null) try { _zv.setPlayerPosition(String(_zz)); } catch (_10c) {}
return _zx;
}
function lumItem(_10d) {
var _10e = app.project.rootItem, _10f = null, _10g, _10h = new File(_10d).fsName; for (_10g = 0; _10g < _10e.children.numItems; _10g++) if (_10e.children[_10g].name === "RED LUMIÈRES" && _10e.children[_10g].type === 2) _10f = _10e.children[_10g];
if (!_10f) _10f = _10e.createBin("RED LUMIÈRES");
function _10i() { for (var _10k = _10f.children.numItems - 1; _10k >= 0; _10k--) try { if (rtMeme(_10f.children[_10k].getMediaPath(), _10h)) return _10f.children[_10k]; } catch (_10l) {} return null; }
var _10j = _10i(); if (_10j) return _10j; if (!new File(_10d).exists) return null; app.project.importFiles([_10h], true, _10f, false); return _10i();
}
function lumTrouve(_10m, _10n) { if (!_10n || _10n.piste >= _10m.videoTracks.numTracks) return null; var _10o = _10m.videoTracks[_10n.piste].clips; for (var _10p = 0; _10p < _10o.numItems; _10p++) if (String(_10o[_10p].start.ticks) === String(_10n.start) && lumEst(_10o[_10p])) return _10o[_10p]; return null; }
function lumGlow(_10q, _10r, _10s, _10t) {
var _10u = app.project.activeSequence, _10v, _10w, _10x, _10y = Number(_10r), _10z = Number(_10s), _110, _111; for (_10v = _10q + 1; _10v < _10u.videoTracks.numTracks; _10v++) { _10x = _10u.videoTracks[_10v].clips; var _112 = false; for (_10w = 0; _10w < _10x.numItems; _10w++) { _110 = _10x[_10w]; _111 = Math.min(_10z, Number(_110.end.ticks)) - Math.max(_10y, Number(_110.start.ticks)); if (_111 <= 0) continue; if (_110.name === LUM_NOM + _10t && _111 > (_10z - _10y) / 2 && _111 > (Number(_110.end.ticks) - Number(_110.start.ticks)) / 2) return "OK:" + rtJson({ piste: _10v, start: String(_110.start.ticks) }); if (!lumEst(_110) && coFilme(_110) && Math.abs(Number(_110.start.ticks) - _10y) < Number(_10u.timebase)) _112 = true; } if (_112) break; } return "OK:null";
}
function lumLa(_113) { return lumTrouve(app.project.activeSequence, _113) ? "OK:1" : "OK:0"; }
function lumPose(_114) {
var _115 = null;
try {
var _116 = app.project.activeSequence, _117, _118, _119; if (!_116 || _116.sequenceID !== _114.id) return "ERR:La séquence a changé."; var _11a = coPlan(_114.p, _114.s); if (!_11a) return "ERR:Le plan a bougé, recommence.";
var _11b = _114.suite ? poItem(_114.f, true, RT_TICKS / Number(_116.timebase)) : lumItem(_114.f); if (!_11b) return "ERR:Image de lumière introuvable.";
var _11c = Number(_116.timebase), _11d = Number(_11a.start.ticks), _11e = Number(_11a.end.ticks), _11f = lumTrouve(_116, _114.ancien), _11g = _11f ? _114.ancien.piste : -1; if (_11f) _11f.remove(false, false);
_11b.setInPoint(0, 4); _11b.setOutPoint((_11e - _11d - _11c / 4) / RT_TICKS, 4); var _11h = _11e;
function _11i(_11r) { var _11s = _116.videoTracks[_11r]; if (_11s.isLocked() || _11s.isMuted()) return false; for (var _11t = 0; _11t < _11s.clips.numItems; _11t++) if (Number(_11s.clips[_11t].start.ticks) < Math.max(_11e, _11h) - _11c / 2 && Number(_11s.clips[_11t].end.ticks) > _11d + _11c / 2) return false; return true; }
var _11j = _11g > _114.p && _11i(_11g) ? _11g : -1; for (_118 = _114.p + 1; _118 < _116.videoTracks.numTracks && _11j < 0; _118++) if (_11i(_118)) _11j = _118;
if (_11j < 0) { app.enableQE(); var _11k = _116.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _11k, 0); if (_116.videoTracks.numTracks <= _11k) return "ERR:Ajoute une piste vidéo libre au-dessus."; _11j = _11k; }
var _11l = _116.videoTracks[_11j]; _11l.overwriteClip(_11b, rtT(_11d)); for (_119 = 0; _119 < _11l.clips.numItems; _119++) if (Math.abs(Number(_11l.clips[_119].start.ticks) - _11d) < _11c / 2) _115 = _11l.clips[_119]; if (!_115) return "ERR:Lumière non posée.";
_115.end = rtT(_11e); if (Math.abs(Number(_115.end.ticks) - _11e) > _11c) { _115.remove(false, false); return "ERR:Longueur refusée par Premiere."; }
_115.name = LUM_NOM + _114.nom; var _11m = _115.components[0], _11n = _115.components[1], _11o = Number(_115.inPoint.ticks);
_11m.properties[1].setValue(22, false); _11n.properties[1].setValue(_114.ech, false); _11n.properties[4].setValue(_114.rot, false);
function _11p(_11u, _11v, _11w) { if (_11v.length === 1) { _11u.setValue(_11w(_11v[0]), false); return; } _11u.setTimeVarying(true); for (var _11x = 0; _11x < _11v.length; _11x++) { var _11y = new Time(); _11y.ticks = String(Math.round(_11o + _11v[_11x][0] * _11c)); _11u.addKey(_11y); _11u.setValueAtKey(_11y, _11w(_11v[_11x]), _11x === _11v.length - 1); } }
_11p(_11m.properties[0], _114.V, function (_11z) { return _11z[1]; }); _11p(_11n.properties[0], _114.P, function (_120) { return [_120[1], _120[2]]; });
try { var _11q = _116.getSelection(); for (_117 = 0; _11q && _117 < _11q.length; _117++) _11q[_117].setSelected(false, false); _115.setSelected(false, true); } catch (_121) {}
return "OK:" + _11j + "/" + _115.start.ticks;
} catch (_122) { try { if (_115) _115.remove(false, false); } catch (_123) {} return "ERR:" + _122.toString() + " (ligne " + _122.line + ")"; }
}
function lumEnleve() {
try {
var _124 = app.project.activeSequence, _125 = 0, _126, _127, _128; if (!_124) return "ERR:Ouvre une séquence d'abord."; var _129 = Number(_124.getPlayerPosition().ticks);
for (_126 = _124.videoTracks.numTracks - 1; _126 >= 0; _126--) for (_127 = _124.videoTracks[_126].clips.numItems - 1; _127 >= 0; _127--) { _128 = _124.videoTracks[_126].clips[_127]; if (lumEst(_128) && _128.isSelected()) { _128.remove(false, false); _125++; } }
for (_126 = _124.videoTracks.numTracks - 1; _126 >= 0 && !_125; _126--) for (_127 = 0; _127 < _124.videoTracks[_126].clips.numItems; _127++) { _128 = _124.videoTracks[_126].clips[_127]; if (lumEst(_128) && Number(_128.start.ticks) <= _129 && Number(_128.end.ticks) > _129) { _128.remove(false, false); _125++; break; } }
return "OK:" + _125;
} catch (_12a) { return "ERR:" + _12a.toString(); }
}
function cbCouleur(_12b) { try { var _12c = _12b.getColorValue(); return !!_12c && _12c.length === 4; } catch (_12d) { return false; } }
function cbPlan(_12e, _12f, _12g) {
var _12h = { p: _12f, s: String(_12e.start.ticks), nom: _12e.name, P: [] }, _12i, _12j, _12k, _12l, _12m, _12n, _12o, _12p = 1, _12q = false; try { _12p = Math.abs(_12e.getSpeed()) || 1; _12q = !!_12e.isSpeedReversed(); } catch (_12r) {}
try { _12h.inv = _12q || Math.abs(Number(_12e.outPoint.ticks) - Number(_12e.inPoint.ticks) - Number(_12e.end.ticks) + Number(_12e.start.ticks)) > RT_TICKS / 10; } catch (_12s) {}
_12h.a = Math.round(_12p * Number(_12e.inPoint.ticks)); _12h.z = _12h.a + Math.round(_12p * (Number(_12e.end.ticks) - Number(_12e.start.ticks)));
_12h.v = _12p; _12h.tete = String(Math.round(_12p * (Number(_12e.inPoint.ticks) + (_12q ? Number(_12e.end.ticks) - _12g : _12g - Number(_12e.start.ticks)))));
for (_12i = 0; _12i < _12e.components.numItems; _12i++) for (_12j = 0; _12j < _12e.components[_12i].properties.numItems; _12j++) {
_12m = _12e.components[_12i].properties[_12j]; try { if (!_12m.isTimeVarying()) continue; _12l = _12m.getKeys(); if (!_12l || _12l.length < 2) continue; if (cbCouleur(_12m)) continue; _12o = []; for (_12k = 0; _12k < _12l.length && _12o; _12k++) { _12n = _12m.getValueAtKey(_12l[_12k]); if (typeof _12n === "number") _12o.push([String(_12l[_12k].ticks), _12n]); else if (_12n && _12n.length === 2 && typeof _12n[0] === "number") _12o.push([String(_12l[_12k].ticks), [_12n[0], _12n[1]]]); else _12o = null; } if (_12o) _12h.P.push({ c: _12i, i: _12j, m: _12e.components[_12i].matchName, n: _12m.displayName, K: _12o }); } catch (_12t) {}
}
return _12h;
}
function cbNous(_12u) { return rtEstRed(_12u) || lumEst(_12u) || poEst(_12u) || /^3D( ·| FOND)/.test(_12u.name); }
function cbLit() {
try {
var _12v = app.project.activeSequence, _12w = [], _12x, _12y, _12z, _130, _131 = 0; if (!_12v) return rtJson({ err: "Ouvre une séquence d'abord." }); var _132 = Number(_12v.getPlayerPosition().ticks);
for (_12x = 0; _12x < _12v.videoTracks.numTracks; _12x++) for (_12y = 0; _12y < _12v.videoTracks[_12x].clips.numItems && _12w.length < 40; _12y++) { _12z = _12v.videoTracks[_12x].clips[_12y]; if (_12z.isSelected() && !cbNous(_12z)) { _131++; _130 = cbPlan(_12z, _12x, _132); if (_130.P.length) _12w.push(_130); } }
for (_12x = _12v.videoTracks.numTracks - 1; _12x >= 0 && !_131 && !_12w.length; _12x--) if (!_12v.videoTracks[_12x].isMuted()) for (_12y = 0; _12y < _12v.videoTracks[_12x].clips.numItems; _12y++) { _12z = _12v.videoTracks[_12x].clips[_12y]; if (Number(_12z.start.ticks) <= _132 && Number(_12z.end.ticks) > _132 && !cbNous(_12z) && !rtOff(_12z)) { _130 = cbPlan(_12z, _12x, _132); if (_130.P.length) { _12w.push(_130); break; } } }
return rtJson({ id: _12v.sequenceID, im: Number(_12v.timebase), choix: _131, L: _12w });
} catch (_133) { return rtJson({ err: _133.toString() + " (ligne " + _133.line + ")" }); }
}
function cbPose(_134) {
try {
var _135 = app.project.activeSequence; if (!_135 || _135.sequenceID !== _134.id) return "ERR:La séquence a changé."; var _136 = _135.videoTracks[_134.p].clips, _137 = null, _138, _139, _13a = 0; for (_138 = 0; _138 < _136.numItems; _138++) if (String(_136[_138].start.ticks) === String(_134.s)) _137 = _136[_138];
var _13b = _137 && _137.components[_134.c]; if (!_13b || _13b.matchName !== _134.m) return "ERR:Le plan a changé, recommence."; var _13c = _13b.properties[_134.i], _13d = Number(_135.timebase) / 4;
function _13e(_13r) { var _13s = new Time(); _13s.ticks = String(Math.round(_13r)); return _13s; }
var _13f = _13c.getKeys(), _13g = []; for (_139 = 0; _139 < _13f.length; _139++) _13g.push(Number(_13f[_139].ticks));
if (_134.B) {
var _13h = _13e(Number(_134.B.a)), _13i = _13e(Number(_134.B.z)), _13j = _13e(_134.B.n);
try { _13c.removeKeyRange(_13h, _13i, false); _13c.addKey(_13j); _13c.setValueAtKey(_13j, _134.B.v, false); } catch (_13t) { try { _13c.removeKeyRange(_13h, _13i, false); } catch (_13u) {} _13j = _13e(_134.B.t); _13c.addKey(_13j); _13c.setValueAtKey(_13j, _134.B.v, true); throw _13t; }
_13f = _13c.getKeys(); _13g = []; for (_139 = 0; _139 < _13f.length; _139++) _13g.push(Number(_13f[_139].ticks));
}
try {
for (_138 = 0; _138 < _134.S.length; _138++) { var _13k = _134.S[_138], _13l = Number(_13k[0]), _13m = Number(_13k[1]), _13n = false; for (_139 = 0; _139 < _13g.length; _139++) if (_13g[_139] > _13l + _13d && _13g[_139] < _13m - _13d) { _13n = true; break; } if (_13n) _13c.removeKeyRange(_13e(_13l + _13d), _13e(_13m - _13d), false); for (_139 = 0; _139 < _13k[2].length; _139++) { var _13o = _13e(_13k[2][_139][0]); _13c.addKey(_13o); _13c.setValueAtKey(_13o, _13k[2][_139][1], false); _13a++; } }
} catch (_13v) {
for (_139 = 0; _139 <= _138 && _139 < _134.S.length; _139++) try { _13c.removeKeyRange(_13e(Number(_134.S[_139][0]) + _13d), _13e(Number(_134.S[_139][1]) - _13d), false); } catch (_13w) {} throw _13v;
}
_13f = _13c.getKeys(); _13c.setValueAtKey(_13f[0], _13c.getValueAtKey(_13f[0]), true); var _13p = []; for (_139 = 0; _139 < _13f.length; _139++) { var _13q = _13c.getValueAtKey(_13f[_139]); _13p.push([String(_13f[_139].ticks), typeof _13q === "number" ? _13q : [_13q[0], _13q[1]]]); } return "OK:" + rtJson(_13p);
} catch (_13x) { return "ERR:" + _13x.toString() + " (ligne " + _13x.line + ")"; }
}
function cbmLit() {
try {
var _13y = app.project.activeSequence, _13z = [], _140, _141, _142, _143 = 0; if (!_13y) return rtJson({ err: "Ouvre une séquence d'abord." }); var _144 = Number(_13y.getPlayerPosition().ticks);
function _145(_146, _147) {
var _148 = cbPlan(_146, _147, _144), _149, _14a, _14b, _14c, _14d = -1; for (_149 = 0; _149 < _146.components.numItems; _149++) if (_146.components[_149].matchName === "AE.ADBE Motion") { _14d = _149; break; } if (_14d < 0) return; _14b = _146.components[_14d]; _148.c = _14d; _148.V = {}; _148.K = {}; _148.uni = true; try { _148.uni = !!_14b.properties[3].getValue(); } catch (_14j) {}
for (_149 = 0; _149 < 3; _149++) { _14a = [0, 1, 4][_149]; _14c = _14b.properties[_14a]; if (_14c.isTimeVarying()) { var _14e = _14c.getKeys(), _14f = []; for (var _14g = 0; _14e && _14g < _14e.length; _14g++) { var _14h = _14c.getValueAtKey(_14e[_14g]); _14f.push([String(_14e[_14g].ticks), typeof _14h === "number" ? _14h : [_14h[0], _14h[1]]]); } _148.K[_14a] = _14f; } else { var _14i = _14c.getValue(); _148.V[_14a] = typeof _14i === "number" ? _14i : [_14i[0], _14i[1]]; } }
_148.dans = Number(_146.start.ticks) <= _144 && Number(_146.end.ticks) > _144; delete _148.P; _13z.push(_148);
}
for (_140 = 0; _140 < _13y.videoTracks.numTracks; _140++) for (_141 = 0; _141 < _13y.videoTracks[_140].clips.numItems && _13z.length < 60; _141++) { _142 = _13y.videoTracks[_140].clips[_141]; if (_142.isSelected() && !cbNous(_142)) { _143++; _145(_142, _140); } }
for (_140 = _13y.videoTracks.numTracks - 1; _140 >= 0 && !_143 && !_13z.length; _140--) if (!_13y.videoTracks[_140].isMuted()) for (_141 = 0; _141 < _13y.videoTracks[_140].clips.numItems; _141++) { _142 = _13y.videoTracks[_140].clips[_141]; if (Number(_142.start.ticks) <= _144 && Number(_142.end.ticks) > _144 && !cbNous(_142) && !rtOff(_142)) { _145(_142, _140); break; } }
return rtJson({ id: _13y.sequenceID, im: Number(_13y.timebase), L: _13z });
} catch (_14k) { return rtJson({ err: _14k.toString() + " (ligne " + _14k.line + ")" }); }
}
function cbmPose(_14l) {
var _14m = null;
try {
var _14n = app.project.activeSequence; if (!_14n || _14n.sequenceID !== _14l.id) return "ERR:La séquence a changé."; var _14o = _14n.videoTracks[_14l.p].clips, _14p = null, _14q, _14r, _14s; for (_14q = 0; _14q < _14o.numItems; _14q++) if (String(_14o[_14q].start.ticks) === String(_14l.s)) _14p = _14o[_14q];
var _14t = _14p && _14p.components[_14l.c]; if (!_14t || _14t.matchName !== "AE.ADBE Motion") return "ERR:Le plan a changé, recommence."; _14m = _14t.properties[_14l.i];
if (_14m.isTimeVarying()) _14m.setTimeVarying(false); if (!_14l.K) { _14m.setValue(_14l.base, true); return "OK:[]"; }
_14m.setValue(_14l.base, false); _14m.setTimeVarying(true); var _14u = {}, _14v = Number(_14n.timebase) / 8, _14w, _14x = [], _14y;
for (_14r = 0; _14r < _14l.K.length; _14r++) { var _14z = new Time(); _14z.ticks = String(_14l.K[_14r][0]); _14m.addKey(_14z); _14m.setValueAtKey(_14z, _14l.K[_14r][1], false); }
_14w = _14m.getKeys(); for (_14q = _14w.length - 1; _14q >= 0; _14q--) { _14y = false; for (_14r = 0; _14r < _14l.K.length && !_14y; _14r++) _14y = Math.abs(Number(_14w[_14q].ticks) - Number(_14l.K[_14r][0])) < _14v; if (!_14y) _14m.removeKey(_14w[_14q]); }
_14w = _14m.getKeys(); _14m.setValueAtKey(_14w[0], _14m.getValueAtKey(_14w[0]), true); for (_14r = 0; _14r < _14w.length; _14r++) { var _150 = _14m.getValueAtKey(_14w[_14r]); _14x.push([String(_14w[_14r].ticks), typeof _150 === "number" ? _150 : [_150[0], _150[1]]]); } return "OK:" + rtJson(_14x);
} catch (_151) { try { _14m.setTimeVarying(false); _14m.setValue(_14l.base, true); } catch (_152) {} return "ERR:" + _151.toString() + " (ligne " + _151.line + ")"; }
}
var D3_NOM = "3D · ", D3_FOND = "3D FOND";
function d3Est(_153) { return _153.name.indexOf(D3_NOM) === 0 || _153.name.indexOf(D3_FOND) === 0; }
function d3Sous(_154) {
var _155 = Number(_154.getPlayerPosition().ticks), _156, _157, _158, _159 = null, _15a = null, _15b = rtParNom(_154, [D3_NOM, D3_FOND]), _15c; if (!_15b.length) return null;
function _15d(_15i) { return _15i.nom.indexOf(D3_NOM) === 0; }
for (_158 = 0; _158 < 2 && !_159; _158++) for (_156 = 0; _156 < _15b.length; _156++) { _157 = _15b[_156].c; if (_15d(_15b[_156]) && (_158 ? Number(_157.start.ticks) <= _155 && Number(_157.end.ticks) > _155 : _157.isSelected())) { _159 = _15b[_156]; break; } }
for (_156 = 0, _158 = null; _156 < _15b.length && !_158; _156++) if (!_15d(_15b[_156]) && _15b[_156].c.isSelected()) _158 = _15b[_156].c;
if (_158 && !(_159 && _159.c.isSelected())) for (_156 = 0, _15c = null; _156 < _15b.length; _156++) if (_15d(_15b[_156]) && String(_15b[_156].c.start.ticks) === String(_158.start.ticks) && (!_15c || _15c.p === _15b[_156].p)) _159 = _15c = _15b[_156];
if (!_159) return null;
var _15e = [_159.c], _15f = /\((\d+)\/(\d+)\)$/.exec(_159.c.name), _15g = true, _15h;
while (_15f && _15g) { _15g = false; for (_156 = 0; _156 < _15b.length; _156++) { if (_15b[_156].p !== _159.p || !_15d(_15b[_156])) continue; _157 = _15b[_156].c; _15h = /\((\d+)\/(\d+)\)$/.exec(_15b[_156].nom); if (!_15h || _15h[2] !== _15f[2]) continue; if (String(_157.end.ticks) === String(_15e[0].start.ticks) && Number(_15h[1]) === Number(/\((\d+)\//.exec(_15e[0].name)[1]) - 1) { _15e.unshift(_157); _15g = true; } else if (String(_157.start.ticks) === String(_15e[_15e.length - 1].end.ticks) && Number(_15h[1]) === Number(/\((\d+)\//.exec(_15e[_15e.length - 1].name)[1]) + 1) { _15e.push(_157); _15g = true; } } }
for (_156 = 0; _156 < _15b.length && !_15a; _156++) if (_15b[_156].p < _159.p && !_15d(_15b[_156]) && String(_15b[_156].c.start.ticks) === String(_15e[0].start.ticks)) _15a = _15b[_156];
return { o: { c: _15e[0], p: _159.p }, f: _15a, S: _15e };
}
function d3Info() {
try {
var _15j = app.project.activeSequence; if (!_15j) return rtJson({ err: "Ouvre une séquence d'abord." }); var _15k = "", _15l = d3Sous(_15j); try { _15k = new File(rtChemin(app.project.path)).parent.fsName; } catch (_15m) {}
return rtJson({ id: _15j.sequenceID, w: Number(_15j.frameSizeHorizontal), h: Number(_15j.frameSizeVertical), fps: RT_TICKS / Number(_15j.timebase), dossier: _15k, sur: _15l ? _15l.o.c.name : "", vs: _15l ? String(_15l.o.c.start.ticks) : "", pos: String(_15j.getPlayerPosition().ticks), modele: !!rtModele(_15j) });
} catch (_15n) { return rtJson({ err: _15n.toString() + " (ligne " + _15n.line + ")" }); }
}
function d3Suit(_15o) {
try {
var _15p = app.project.activeSequence, _15q, _15r = null, _15s, _15t; if (!_15p) return "NON"; try { _15q = _15p.getSelection(); if (_15q && _15q.length) _15r = _15q[0]; } catch (_15u) {}
_15s = _15p.sequenceID + "|" + _15p.getPlayerPosition().ticks + "|" + (_15r ? _15r.nodeId + "|" + _15r.start.ticks + "|" + _15q.length : ""); if (_15s === _15o) return "=";
_15t = d3Sous(_15p); return rtJson({ cle: _15s, seq: _15p.sequenceID, pos: _15p.getPlayerPosition().seconds, im: Number(_15p.timebase) / RT_TICKS, sur: _15t ? { id: String(_15t.S[0].nodeId), nom: _15t.S[0].name, t0: _15t.S[0].start.seconds, choisi: !!(_15r && d3Est(_15r)) } : null });
} catch (_15v) { return "NON"; }
}
function d3Audio(_15w, _15x) {
try {
var _15y = app.project.activeSequence, _15z = [], _160 = {}, _161, _162, _163, _164, _165, _166; for (_161 = 0; _161 < _15y.audioTracks.numTracks; _161++) { if (_15y.audioTracks[_161].isMuted()) continue;
for (_162 = 0; _162 < _15y.audioTracks[_161].clips.numItems; _162++) { _163 = _15y.audioTracks[_161].clips[_162]; if (_163.start.seconds >= _15x || _163.end.seconds <= _15w || rtOff(_163)) continue; _164 = ""; try { _164 = rtChemin(_163.projectItem.getMediaPath()); } catch (_167) {} if (!_164) continue; _165 = _164 + "|" + _163.start.ticks; if (_160[_165]) continue; _160[_165] = 1; _166 = 1; try { _166 = Number(_163.getSpeed()) || 1; } catch (_168) {} _15z.push({ f: _164, a: _163.start.seconds, b: _163.end.seconds, e: _163.inPoint.seconds * _166, v: _166 }); } }
return rtJson({ L: _15z });
} catch (_169) { return "ERR:" + _169.toString(); }
}
function d3Retire(_16a) { for (var _16b = _16a.S.length - 1; _16b >= 0; _16b--) _16a.S[_16b].remove(false, false); if (_16a.f) _16a.f.c.remove(false, false); }
function d3Item(_16c) {
var _16d = app.project.rootItem, _16e = null, _16f, _16g = new File(_16c).fsName; for (_16f = 0; _16f < _16d.children.numItems; _16f++) if (_16d.children[_16f].name === "RED 3D" && _16d.children[_16f].type === 2) _16e = _16d.children[_16f];
if (!_16e) _16e = _16d.createBin("RED 3D");
function _16h() { for (var _16j = _16e.children.numItems - 1; _16j >= 0; _16j--) try { if (rtMeme(_16e.children[_16j].getMediaPath(), _16g)) return _16e.children[_16j]; } catch (_16k) {} return null; }
var _16i = _16h(); if (_16i) return _16i; if (!new File(_16c).exists) return null; app.project.importFiles([_16g], true, _16e, false); return _16h();
}
function d3Vue(_16l) {
var _16m = app.project.activeSequence, _16n = null, _16o = "OK"; if (!_16m) return "ERR:Ouvre une séquence d'abord.";
try {
var _16p = Number(_16m.timebase), _16q = Number(_16m.getPlayerPosition().ticks), _16r, _16s, _16t = [], _16u, _16v, _16w, _16x, _16y = rtParNom(_16m, [D3_NOM, D3_FOND]);
for (_16r = _16y.length - 1; _16r >= 0; _16r--) { _16s = _16y[_16r].c; if (!rtOff(_16s)) _16t.push([Number(_16s.start.ticks), Number(_16s.end.ticks)]); }
function _16z(_170) { for (var _171 = 0; _171 < _16t.length; _171++) if (_16t[_171][0] <= _170 && _16t[_171][1] > _170) return _16t[_171]; return null; }
for (_16v = 0; _16v < 2; _16v++) { _16u = _16q; _16w = 0; while ((_16x = _16z(_16u)) && _16w++ < 200) _16u = _16v ? _16x[1] : _16x[0] - _16p; if (_16u >= 0 && _16u < Number(_16m.end) && !_16z(_16u)) break; _16u = _16q; }
app.enableQE(); if (_16u !== _16q) { _16n = _16m.getPlayerPosition().ticks; _16m.setPlayerPosition(String(_16u)); }
lumPhoto(_16l);
} catch (_172) { _16o = "ERR:" + _172.toString(); }
if (_16n !== null) _16m.setPlayerPosition(_16n);
return _16o;
}
function d3Pistes(_173, _174, _175, _176) {
var _177 = Number(_173.timebase), _178 = -1, _179 = [], _17a, _17b, _17c;
for (_17a = 0; _17a < _173.videoTracks.numTracks; _17a++) for (_17b = 0; _17b < _173.videoTracks[_17a].clips.numItems; _17b++) { _17c = _173.videoTracks[_17a].clips[_17b]; if (Number(_17c.start.ticks) < _175 - _177 / 2 && Number(_17c.end.ticks) > _174 + _177 / 2) _178 = _17a; }
for (_17a = _178 + 1; _17a < _173.videoTracks.numTracks && _179.length < _176; _17a++) if (!_173.videoTracks[_17a].isLocked() && !_173.videoTracks[_17a].isMuted()) _179.push(_17a);
while (_179.length < _176) { app.enableQE(); var _17d = _173.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _17d, 0); if (_173.videoTracks.numTracks <= _17d) return null; _179.push(_17d); }
return _179;
}
function d3Scene(_17e) {
var _17f = null, _17g;
try {
var _17h = app.project.activeSequence, _17i, _17j; if (!_17h || _17h.sequenceID !== _17e.id) return "ERR:La séquence a changé."; var _17k = d3Item(_17e.fo); if (!_17k) return "ERR:Fichier de la scène introuvable.";
var _17l = Number(_17h.timebase), _17m = Math.round(Number(_17h.getPlayerPosition().ticks) / _17l) - _17e.avance, _17n = _17m * _17l, _17o, _17p, _17q, _17r, _17s;
if (_17e.remplace) { _17j = d3Sous(_17h); if (!_17j) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; _17n = Number(_17j.o.c.start.ticks); }
else if (_17m < 0) return "ERR:Il manque " + (-_17m) + " images avant la tête de lecture : décale ton montage, ou choisis « Début ici ».";
if (_17j) d3Retire(_17j);
_17o = _17n + _17e.n * _17l; _17p = d3Pistes(_17h, _17n, _17o, 1); if (!_17p) return "ERR:Ajoute une piste vidéo libre au-dessus."; _17q = _17h.videoTracks[_17p[0]];
_17k.setInPoint(0, 4); _17k.setOutPoint((_17e.n * _17l - _17l / 4) / RT_TICKS, 4); _17q.overwriteClip(_17k, rtT(_17n)); for (_17g = 0; _17g < _17q.clips.numItems; _17g++) if (Math.abs(Number(_17q.clips[_17g].start.ticks) - _17n) < _17l / 2) _17f = _17q.clips[_17g];
if (!_17f) return "ERR:Scène non posée."; _17f.end = rtT(_17o); if (Math.abs(Number(_17f.end.ticks) - _17o) > _17l) throw new Error("Longueur refusée par Premiere."); _17f.name = D3_NOM + _17e.nom;
if (_17e.fondu > 0) { _17r = _17f.components[0].properties[0]; _17r.setTimeVarying(true); for (_17g = 0; _17g < 2; _17g++) { _17s = new Time(); _17s.ticks = String(Math.round(Number(_17f.inPoint.ticks) + (_17g ? _17e.n - 1 : Math.max(0, _17e.n - 1 - _17e.fondu)) * _17l)); _17r.addKey(_17s); _17r.setValueAtKey(_17s, _17g ? 0 : 100, false); } }
try { var _17t = _17h.getSelection(); for (_17i = 0; _17t && _17i < _17t.length; _17i++) _17t[_17i].setSelected(false, false); } catch (_17u) {} _17f.components[1].properties[1].setValue(_17e.ech, true);
return "OK:" + _17p[0];
} catch (_17v) { if (_17f) try { _17f.remove(false, false); } catch (_17w) {} return "ERR:" + _17v.toString() + " (ligne " + _17v.line + ")"; }
}
function d3Pose(_17x) {
var _17y = [];
try {
var _17z = app.project.activeSequence, _180, _181, _182; if (!_17z || _17z.sequenceID !== _17x.id) return "ERR:La séquence a changé.";
var _183, _184, _185 = _17x.ff ? d3Item(_17x.ff) : (_17x.deco ? rtModele(_17z) : null); for (_180 = 0; _180 < _17x.L.length; _180++) if (!(_17x.L[_180].it = d3Item(_17x.L[_180].fo))) return "ERR:Fichier de l'objet introuvable : " + _17x.L[_180].nom; if (_17x.ff && !_185) return "ERR:Fichier du fond introuvable."; if (_17x.deco && !_185) return "ERR:Calque modèle absent."; if (_17x.deco) rtRepere(_185);
var _186 = Number(_17z.timebase), _187 = RT_TICKS, _188 = Math.round(Number(_17x.pos || _17z.getPlayerPosition().ticks) / _186) * _186, _189 = _17x.n, _18a = null, _18b = [], _18c = [];
if (_17x.remplace) { var _18d = d3Sous(_17z); if (!_18d) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; if (_17x.vs && String(_18d.o.c.start.ticks) !== _17x.vs) return "ERR:La tête de lecture ou la sélection a changé : remets-toi sur l'objet et recommence."; _188 = Number(_18d.o.c.start.ticks); try { _18a = _18d.o.c.components[1].properties[0].isTimeVarying() ? null : _18d.o.c.components[1].properties[0].getValue(); } catch (_18y) {} d3Retire(_18d); }
var _18e = _188 + _189 * _186;
var _18f = _185 ? 2 : 1; _18b = d3Pistes(_17z, _188, _18e, _18f); if (!_18b) return "ERR:Ajoute une piste vidéo libre au-dessus.";
function _18g(_18z, _190, _191, _192, _193, _194) {
var _195 = _188 + _193 * _186, _196; _196 = _195 + _194 * _186;
_18z.setInPoint(_192, 4); _18z.setOutPoint(_192 + (_194 * _186 - _186 / 4) / _187, 4); var _197 = _17z.videoTracks[_190], _198 = null, _199; _197.overwriteClip(_18z, rtT(_195)); for (_199 = 0; _199 < _197.clips.numItems; _199++) if (Math.abs(Number(_197.clips[_199].start.ticks) - _195) < _186 / 2) _198 = _197.clips[_199];
if (!_198) throw new Error("Objet non posé."); _17y.push(_198); _198.end = rtT(_196); if (Math.abs(Number(_198.end.ticks) - _196) > _186) throw new Error("Longueur refusée par Premiere."); _198.name = _191; return _198;
}
function _18h(_19a, _19b, _19c) { var _19d = coEffet(RT_FX[_19c][1]), _19e = _19d ? coPoseFx(_19a, _19b, _19d) : null; if (!_19e || _19e.matchName !== RT_FX[_19c][0]) { _18c.push(RT_FX[_19c][1][0]); return null; } return _19e; }
function _18i(_19f) { for (var _19g = 1; _19g < _184.length; _19g++) if (Math.abs(_184[_19g][_19f] - _184[0][_19f]) > 1e-3) return true; return false; }
function _18j(_19h, _19i, _19j, _19k) {
var _19l = Number(_19i.inPoint.ticks), _19m, _19n, _19o = false; for (_19m = 0; _19m < _19j.length; _19m++) if (_18i(_19j[_19m])) _19o = true; if (!_19o) { _19h.setValue(_19k(_184[0]), false); return; }
_19h.setTimeVarying(true); for (_19m = 0; _19m < _184.length; _19m++) { _19n = new Time(); _19n.ticks = String(Math.round(_19l + _184[_19m][0] * _186)); _19h.addKey(_19n); _19h.setValueAtKey(_19n, _19k(_184[_19m]), false); }
}
function _18k(_19p, _19q) { if (!_18i(6) && !(_184[0][6] > 0)) return; var _19r = _18h(_19p, _19q, "teinte"); if (!_19r) return; _19r.properties[0].setColorValue(255, 255, 255, 255, false); _19r.properties[1].setColorValue(255, 255, 255, 255, false); _18j(_19r.properties[2], _19p, [6], function (_19s) { return _19s[6]; }); }
if (_17x.deco) {
var _18l = _18g(_185, _18b[0], D3_FOND, RT_REPERE, 0, _189), _18m;
function _18n(_19t, _19u) { var _19v = Number(_18l.inPoint.ticks), _19w = _17x.deco.K, _19x, _19y; if (_189 < 3) { _19t.setValue(_19u(1), false); return; } _19t.setTimeVarying(true); for (_19x = 0; _19x < _19w.length; _19x++) { if (_19x && _19x < _19w.length - 1 && _19w[_19x - 1] === _19w[_19x] && _19w[_19x + 1] === _19w[_19x]) continue; _19y = new Time(); _19y.ticks = String(Math.round(_19v + _19x * _186)); _19t.addKey(_19y); _19t.setValueAtKey(_19y, _19u(_19w[_19x]), false); } }
if (_17x.deco.sombre > 0 && (_18m = _18h(_18l, _18b[0], "niveaux"))) { _18n(_18m.properties[2], function (_19z) { return 16 * _19z * _17x.deco.sombre; }); _18n(_18m.properties[3], function (_1a0) { return 255 - 239 * _1a0 * _17x.deco.sombre; }); }
if (_17x.deco.flou > 0 && (_18m = _18h(_18l, _18b[0], "flou"))) { _18m.properties[2].setValue(true, false); _18n(_18m.properties[0], function (_1a1) { return _1a1 * _17x.deco.flou; }); }
} else if (_185) { _184 = _17x.K; var _18o = _18g(_185, _18b[0], D3_FOND, 0, 0, _189), _18p = _18o.components[1].properties[1], _18q = Number(_18o.inPoint.ticks), _18r, _18s; _18k(_18o, _18b[0]); if (_189 < 3) _18p.setValue(_17x.echF * 1.04, false); else { _18p.setTimeVarying(true); for (_18r = 0; _18r < 2; _18r++) { _18s = new Time(); _18s.ticks = String(Math.round(_18q + _18r * (_189 - 1) * _186)); _18p.addKey(_18s); _18p.setValueAtKey(_18s, _17x.echF * (1.04 + _18r * 0.04 * _189 * _186 / _187), false); } } }
var _18t = _18b[_18f - 1], _18u, _18v;
for (_183 = 0; _183 < _17x.L.length; _183++) {
_184 = _17x.L[_183].K; _18u = _18g(_17x.L[_183].it, _18t, D3_NOM + _17x.L[_183].nom, _17x.deb || 0, _17x.L[_183].d, _17x.L[_183].n); _18u.components[1].properties[1].setValue(_17x.ech, false); if (_18a) try { _18u.components[1].properties[0].setValue(_18a, false); } catch (_1a2) {}
if (_17x.plein) { if (_18v = _18h(_18u, _18t, "teinte")) { _18v.properties[0].setColorValue(255, _17x.plein[0], _17x.plein[1], _17x.plein[2], false); _18v.properties[1].setColorValue(255, _17x.plein[0], _17x.plein[1], _17x.plein[2], false); _18v.properties[2].setValue(100, false); } }
else if (_17x.reflet > 0 && (_18v = _18h(_18u, _18t, "teinte"))) { _18v.properties[0].setColorValue(255, 0, 0, 0, false); _18v.properties[1].setColorValue(255, _17x.coul[0], _17x.coul[1], _17x.coul[2], false); _18v.properties[2].setValue(_17x.reflet, false); }
_18k(_18u, _18t);
if (_18i(7) && (_18v = _18h(_18u, _18t, "flou"))) _18j(_18v.properties[0], _18u, [7], function (_1a3) { return _1a3[7]; });
if (_17x.ombre > 0 && (_18v = _18h(_18u, _18t, "ombre"))) { _18v.properties[0].setColorValue(255, 0, 0, 0, false); _18v.properties[1].setValue(_17x.ombre * 2.55, false); _18v.properties[2].setValue(180 - (_17x.miroir ? -1 : 1) * (_17x.angle || 0), false); _18v.properties[3].setValue(28, false); _18v.properties[4].setValue(60, false); }
if ((_18i(1) || _18i(2) || _18i(3) || _18i(4) || _18i(8) || Math.abs(_184[0][8] - 1) > 0.001 || Math.abs(_184[0][3] - 100) > 0.01 || Math.abs(_184[0][4]) > 0.01 || _184[0][1] || _184[0][2] || _17x.miroir) && (_18v = _18h(_18u, _18t, "transfo"))) {
_18v.properties[0].setValue([0.5, 0.5], false); _18v.properties[2].setValue(false, false); _18v.properties[9].setValue(false, false); _18v.properties[10].setValue(200, false);
_18j(_18v.properties[1], _18u, [1, 2], function (_1a4) { return [0.5 + _1a4[1], 0.5 + _1a4[2]]; }); _18j(_18v.properties[3], _18u, [3], function (_1a5) { return Math.max(0.01, _1a5[3]); }); _18j(_18v.properties[4], _18u, [3, 8], function (_1a6) { var _1a7 = _1a6[3] * _1a6[8] * (_17x.miroir ? -1 : 1); return Math.abs(_1a7) < 0.01 ? 0.01 : _1a7; }); _18j(_18v.properties[7], _18u, [4], function (_1a8) { return _1a8[4]; });
}
if (_18i(5)) _18j(_18u.components[0].properties[0], _18u, [5], function (_1a9) { return _1a9[5]; });
}
try { var _18w = _17z.getSelection(); for (_180 = 0; _18w && _180 < _18w.length; _180++) _18w[_180].setSelected(false, false); } catch (_1aa) {} _18u.components[1].properties[1].setValue(_17x.ech, true);
for (_180 = _18c.length - 1; _180 > 0; _180--) for (_181 = 0; _181 < _180; _181++) if (_18c[_181] === _18c[_180]) { _18c.splice(_180, 1); break; } return "OK:" + _18t + "/" + _18c.join(", ");
} catch (_1ab) { for (var _18x = 0; _18x < _17y.length; _18x++) try { _17y[_18x].remove(false, false); } catch (_1ac) {} return "ERR:" + _1ab.toString() + " (ligne " + _1ab.line + ")"; }
}
function d3Enleve() {
try { var _1ad = app.project.activeSequence; if (!_1ad) return "ERR:Ouvre une séquence d'abord."; var _1ae = d3Sous(_1ad); if (!_1ae) return "OK:0"; d3Retire(_1ae); return "OK:" + _1ae.S.length; } catch (_1af) { return "ERR:" + _1af.toString(); }
}
var PO_NOM = "PARTICULES · ", PO_OVE = "OVERLAY · ", PO_REG = "OVERLAY IMAGE · ";
function poEst(_1ag) { return _1ag.name.indexOf(PO_NOM) === 0 || _1ag.name.indexOf(PO_OVE) === 0 || _1ag.name.indexOf(PO_REG) === 0 || _1ag.name.indexOf(SIL_NOM) === 0; }
function poSous(_1ah) {
var _1ai = Number(_1ah.getPlayerPosition().ticks), _1aj = null, _1ak, _1al, _1am, _1an, _1ao = true, _1ap = rtParNom(_1ah, [PO_NOM, PO_OVE]);
for (_1ak = 0; _1ak < 2 && !_1aj; _1ak++) for (_1al = 0; _1al < _1ap.length; _1al++) { _1am = _1ap[_1al].c; if (_1ak ? Number(_1am.start.ticks) <= _1ai && Number(_1am.end.ticks) > _1ai : _1am.isSelected()) { _1aj = _1ap[_1al]; break; } }
if (!_1aj) return null; _1an = [_1aj.c];
while (_1ao) { _1ao = false; for (_1al = 0; _1al < _1ap.length; _1al++) { _1am = _1ap[_1al].c; if (_1ap[_1al].p !== _1aj.p || _1ap[_1al].nom !== _1aj.nom || _1am.projectItem.nodeId !== _1aj.c.projectItem.nodeId) continue; if (String(_1am.end.ticks) === String(_1an[0].start.ticks)) { _1an.unshift(_1am); _1ao = true; } else if (String(_1am.start.ticks) === String(_1an[_1an.length - 1].end.ticks)) { _1an.push(_1am); _1ao = true; } } }
return { S: _1an, p: _1aj.p, R: poRegardDe(_1ah, _1an, _1aj.p) };
}
function poRegardDe(_1aq, _1ar, _1as) {
if (_1ar[0].name.indexOf(PO_OVE) !== 0) return null; var _1at = PO_REG + _1ar[0].name.slice(PO_OVE.length), _1au = Number(_1ar[0].start.ticks), _1av = Number(_1ar[_1ar.length - 1].end.ticks), _1aw = rtParNom(_1aq, [_1at]), _1ax, _1ay, _1az, _1b0, _1b1 = null;
for (_1ax = 0; _1ax < _1aw.length; _1ax++) { _1ay = _1aw[_1ax].c; if (_1aw[_1ax].p >= _1as || _1ay.name !== _1at || !rtAdj(_1ay)) continue; _1az = Number(_1ay.start.ticks); _1b0 = Number(_1ay.end.ticks); if (Math.min(_1av, _1b0) - Math.max(_1au, _1az) > (_1b0 - _1az) / 2 && (!_1b1 || _1aw[_1ax].p > _1b1.p)) _1b1 = _1aw[_1ax]; }
return _1b1;
}
function poTemps(_1b2, _1b3) {
var _1b4 = {}, _1b5 = null, _1b6, _1b7, _1b8, _1b9, _1ba, _1bb, _1bc; _1b3 /= RT_TICKS;
for (_1b7 = 0; _1b7 < _1b2.audioTracks.numTracks; _1b7++) for (_1b8 = 0; _1b8 < _1b2.audioTracks[_1b7].clips.numItems; _1b8++) { _1b9 = _1b2.audioTracks[_1b7].clips[_1b8]; _1ba = ""; try { _1ba = String(_1b9.projectItem.getMediaPath()); } catch (_1bd) {} if (!/\.(wav|mp3|aiff?|m4a|aac|flac)$/i.test(_1ba) || _1b9.name.indexOf(SFX_NOM) === 0 || rtOff(_1b9)) continue; if (!_1b4[_1ba]) _1b4[_1ba] = { d: 0, L: [] }; _1b4[_1ba].d += _1b9.end.seconds - _1b9.start.seconds; _1b4[_1ba].L.push(_1b9); }
for (_1b6 in _1b4) if (_1b4.hasOwnProperty(_1b6) && _1b4[_1b6].d >= 8 && (!_1b5 || _1b4[_1b6].d > _1b5.d)) _1b5 = _1b4[_1b6]; if (!_1b5) return _1b3;
for (_1b7 = 0; _1b7 < _1b5.L.length; _1b7++) { _1b9 = _1b5.L[_1b7]; _1bc = _1b9.start.seconds <= _1b3 + .001 ? _1b3 - _1b9.start.seconds : 1e6 + _1b9.start.seconds - _1b3; if (!_1bb || (_1b9.end.seconds > _1b3 ? _1bc : _1bc + 1e5) < _1bb.d) _1bb = { d: _1b9.end.seconds > _1b3 ? _1bc : _1bc + 1e5, c: _1b9 }; }
return Math.max(0, _1bb.c.inPoint.seconds + _1b3 - _1bb.c.start.seconds);
}
function poRegard(_1be, _1bf, _1bg, _1bh, _1bi) {
var _1bj = rtModele(_1be), _1bk = Number(_1be.timebase), _1bl = _1be.videoTracks[_1bg], _1bm = null, _1bn, _1bo, _1bp, _1bq, _1br, _1bs, _1bt; if (!_1bj) throw new Error("Calque modèle absent.");
for (_1bn = 0; _1bn < _1bf.fx.length; _1bn++) if (!coEffet(_1bf.fx[_1bn].noms)) throw new Error("Effet absent de ce Premiere : " + _1bf.fx[_1bn].noms[0]);
_1bj.setInPoint(0, 4); _1bj.setOutPoint((_1bi - _1bh) / RT_TICKS, 4); _1bl.overwriteClip(_1bj, rtT(_1bh)); for (_1bn = 0; _1bn < _1bl.clips.numItems; _1bn++) if (Math.abs(Number(_1bl.clips[_1bn].start.ticks) - _1bh) < _1bk / 2) _1bm = _1bl.clips[_1bn]; if (!_1bm) throw new Error("Calque d'effets non posé.");
try {
_1bm.name = PO_REG + _1bf.nom; if (Math.abs(Number(_1bm.end.ticks) - _1bi) > _1bk / 2) _1bm.end = rtT(_1bi);
for (_1bn = 0; _1bn < _1bf.fx.length; _1bn++) {
_1br = _1bf.fx[_1bn]; _1bp = coPoseFx(_1bm, _1bg, coEffet(_1br.noms)); if (!_1bp || _1bp.matchName !== _1br.m) throw new Error("Effet non posé : " + _1br.noms[0]);
for (_1bo = 0; _1br.v && _1bo < _1br.v.length; _1bo++) _1bp.properties[_1br.v[_1bo][0]].setValue(_1br.v[_1bo][1], false);
for (_1bo = 0; _1br.coul && _1bo < _1br.coul.length; _1bo++) _1bp.properties[_1br.coul[_1bo][0]].setColorValue(255, _1br.coul[_1bo][1], _1br.coul[_1bo][2], _1br.coul[_1bo][3], false);
for (_1bo = 0; _1br.anim && _1bo < _1br.anim.length; _1bo++) { _1bs = _1bp.properties[_1br.anim[_1bo][0]]; _1bs.setTimeVarying(true); for (_1bq = 0; _1bq < _1br.anim[_1bo][1].length; _1bq++) { _1bt = new Time(); _1bt.seconds = _1bm.inPoint.seconds + _1br.anim[_1bo][1][_1bq][0] * _1bk / RT_TICKS; _1bs.addKey(_1bt); _1bs.setValueAtKey(_1bt, _1br.anim[_1bo][1][_1bq][1], false); } }
}
_1bm.components[0].properties[0].setValue(_1bf.op, true);
} catch (_1bu) { _1bm.remove(false, false); throw _1bu; }
return _1bm;
}
function poIci() {
try { var _1bv = app.project.activeSequence, _1bw = Number(_1bv.getPlayerPosition().ticks), _1bx = "OK:", _1by, _1bz, _1c0; for (_1by = 0; _1by < _1bv.videoTracks.numTracks; _1by++) for (_1bz = 0; _1bz < _1bv.videoTracks[_1by].clips.numItems; _1bz++) { _1c0 = _1bv.videoTracks[_1by].clips[_1bz]; if (Number(_1c0.start.ticks) <= _1bw && Number(_1c0.end.ticks) > _1bw && !rtOff(_1c0)) { if (lumEst(_1c0)) _1bx += "L"; else if (poEst(_1c0)) _1bx += "P"; } } return _1bx; } catch (_1c1) { return "OK:"; }
}
function poInfo() {
try {
var _1c2 = app.project.activeSequence, _1c3, _1c4 = ""; if (!_1c2) return "NON"; _1c3 = poSous(_1c2); if (!_1c3) return "RIEN"; try { _1c4 = new File(_1c3.S[0].projectItem.getMediaPath()).name; } catch (_1c5) {}
return rtJson({ nom: _1c3.S[0].name, f: decodeURIComponent(_1c4), s: String(_1c3.S[0].start.ticks), e: String(_1c3.S[_1c3.S.length - 1].end.ticks), op: Number(_1c3.S[0].components[0].properties[0].getValue()) });
} catch (_1c6) { return "NON"; }
}
function poItem(_1c7, _1c8, _1c9) {
var _1ca = app.project.rootItem, _1cb = null, _1cc, _1cd = new File(_1c7).fsName, _1ce, _1cf, _1cg = _1c8 ? "RED PARTICULES" : "RED OVERLAYS"; for (_1cc = 0; _1cc < _1ca.children.numItems; _1cc++) if (_1ca.children[_1cc].name === _1cg && _1ca.children[_1cc].type === 2) _1cb = _1ca.children[_1cc];
if (!_1cb) _1cb = _1ca.createBin(_1cg);
function _1ch() { for (var _1ci = _1cb.children.numItems - 1; _1ci >= 0; _1ci--) try { if (rtMeme(_1cb.children[_1ci].getMediaPath(), _1cd)) return _1cb.children[_1ci]; } catch (_1cj) {} return null; }
_1ce = _1ch(); if (_1ce) return _1ce; if (!new File(_1c7).exists) return null; app.project.importFiles([_1cd], true, _1cb, !!_1c8); _1ce = _1ch(); if (!_1ce) return null;
if (_1c8) { _1cf = _1ce.getFootageInterpretation(); if (Math.abs(_1cf.frameRate - _1c9) > 0.0005) { _1cf.frameRate = _1c9; _1ce.setFootageInterpretation(_1cf); } }
try { _1ce.setScaleToFrameSize(); } catch (_1ck) {}
return _1ce;
}
function poPose(_1cl) {
var _1cm = [], _1cn, _1co = "", _1cp = -1;
try {
var _1cq = app.project.activeSequence, _1cr, _1cs, _1ct, _1cu, _1cv, _1cw, _1cx, _1cy, _1cz, _1d0, _1d1, _1d2; if (!_1cq || _1cq.sequenceID !== _1cl.id) return "ERR:La séquence a changé."; _1cs = Number(_1cq.timebase);
_1d0 = poItem(_1cl.f, _1cl.suite, RT_TICKS / _1cs); if (!_1d0) return "ERR:Fichier introuvable."; _1ct = Number(_1cl.s); _1cu = Number(_1cl.e);
if (_1cl.suite) _1cw = _1cl.n; else { try { _1d0.clearInPoint(); _1d0.clearOutPoint(); } catch (_1d5) {} _1cw = Math.floor((_1d0.getOutPoint().seconds - _1d0.getInPoint().seconds) * RT_TICKS / _1cs + 0.01); } if (!(_1cw > 0)) return "ERR:Durée du fichier illisible.";
if ((_1cu - _1ct) / _1cs / _1cw > 60) return "ERR:Trop long à remplir avec ce fichier : choisis un plan plus court.";
if (_1cl.remplace) { _1cr = poSous(_1cq); if (!_1cr) return "ERR:Mets la tête de lecture sur un calque déjà posé."; if (_1cl.vs && (String(_1cr.S[0].start.ticks) !== _1cl.vs || String(_1cr.S[_1cr.S.length - 1].end.ticks) !== _1cl.ve)) return "ERR:La tête de lecture ou la sélection a changé : remets-toi sur le calque et recommence."; _1cx = _1cr.p; _1cy = _1cq.videoTracks[_1cx]; _1d2 = _1cy.isLocked() || !!_1cl.regard && !_1cr.R; if (_1cr.R) { _1cp = _1cr.R.p; if (_1cq.videoTracks[_1cp].isLocked()) return "ERR:La piste V" + (_1cp + 1) + " est verrouillée."; } for (_1cz = 0; _1cz < _1cy.clips.numItems; _1cz++) if (Number(_1cy.clips[_1cz].start.ticks) < _1cu - _1cs / 2 && Number(_1cy.clips[_1cz].end.ticks) > _1ct + _1cs / 2) { for (_1cv = 0, _1cn = false; _1cv < _1cr.S.length; _1cv++) if (_1cr.S[_1cv].nodeId === _1cy.clips[_1cz].nodeId) _1cn = true; if (!_1cn) _1d2 = true; } _1cn = null;
for (_1cz = _1cr.S.length - 1; _1cz >= 0; _1cz--) _1cr.S[_1cz].remove(false, false); if (_1cr.R) _1cr.R.c.remove(false, false); _1co = " L'ancien a été retiré : fais Ctrl+Z pour le retrouver."; if (_1d2) { _1cx = d3Pistes(_1cq, _1ct, _1cu, _1cl.regard ? 2 : 1); if (!_1cx) return "ERR:Ajoute une piste vidéo libre au-dessus." + _1co; _1cp = _1cx[0]; _1cx = _1cx[_1cx.length - 1]; } }
else { _1cx = d3Pistes(_1cq, _1ct, _1cu, _1cl.regard ? 2 : 1); if (!_1cx) return "ERR:Ajoute une piste vidéo libre au-dessus."; _1cp = _1cx[0]; _1cx = _1cx[_1cx.length - 1]; }
_1cy = _1cq.videoTracks[_1cx]; try { var _1d3 = _1cq.getSelection(); for (_1cz = 0; _1d3 && _1cz < _1d3.length; _1cz++) _1d3[_1cz].setSelected(false, false); } catch (_1d6) {}
if (_1cl.regard) { _1cl.regard.nom = _1cl.nom; _1cl.regard.op = _1cl.op; _1cm.push(poRegard(_1cq, _1cl.regard, _1cp, _1ct, _1cu)); }
var _1d4 = _1cl.regard ? Math.round(poTemps(_1cq, _1ct) * RT_TICKS / _1cs) % _1cw : 0;
for (_1cv = _1ct; _1cv < _1cu - _1cs / 2; _1cv = _1d1, _1d4 = 0) {
_1d1 = Math.min(_1cu, _1cv + (_1cw - _1d4) * _1cs); _1d0.setInPoint((_1d4 + (_1d4 ? .25 : 0)) * _1cs / RT_TICKS, 4); _1d0.setOutPoint((_1d4 * _1cs + _1d1 - _1cv - _1cs / 4) / RT_TICKS, 4); _1cy.overwriteClip(_1d0, rtT(_1cv)); _1cn = null; for (_1cz = 0; _1cz < _1cy.clips.numItems; _1cz++) if (Math.abs(Number(_1cy.clips[_1cz].start.ticks) - _1cv) < _1cs / 2) _1cn = _1cy.clips[_1cz];
if (!_1cn) throw new Error("Calque non posé."); _1cm.push(_1cn); _1cn.end = rtT(_1d1); if (Math.abs(Number(_1cn.end.ticks) - _1d1) > _1cs) throw new Error("Longueur refusée par Premiere.");
_1cn.name = (_1cl.suite ? PO_NOM : PO_OVE) + _1cl.nom; _1cn.components[0].properties[1].setValue(_1cl.fus, false); _1cn.components[0].properties[0].setValue(_1cl.op, false); _1cn.components[1].properties[1].setValue(_1cl.ech, _1d1 >= _1cu - _1cs / 2);
}
return "OK:" + _1cx + "/" + (_1cm.length - (_1cl.regard ? 1 : 0));
} catch (_1d7) { for (_1d2 = 0; _1d2 < _1cm.length; _1d2++) try { _1cm[_1d2].remove(false, false); } catch (_1d8) {} return "ERR:" + _1d7.toString() + " (ligne " + _1d7.line + ")." + _1co; }
}
function poEnleve() { try { var _1d9 = app.project.activeSequence, _1da, _1db; if (!_1d9) return "ERR:Ouvre une séquence d'abord."; _1da = poSous(_1d9); if (!_1da) return "OK:0"; for (_1db = _1da.S.length - 1; _1db >= 0; _1db--) _1da.S[_1db].remove(false, false); if (_1da.R) _1da.R.c.remove(false, false); return "OK:1"; } catch (_1dc) { return "ERR:" + _1dc.toString(); } }
var PAS_NOM = "PASSAGE · ";
function pasLa(_1dd, _1de) {
var _1df = rtParNom(_1dd, [PAS_NOM]), _1dg, _1dh = Number(_1dd.timebase); for (_1dg = 0; _1dg < _1df.length; _1dg++) if (Number(_1df[_1dg].c.start.ticks) < _1de + _1dh && Number(_1df[_1dg].c.end.ticks) > _1de - _1dh) return _1df[_1dg]; return null;
}
function pasImages(_1di, _1dj, _1dk, _1dl, _1dm, _1dn) {
var _1do = app.project.activeSequence, _1dp = [], _1dq = [], _1dr, _1ds, _1dt, _1du = "OK", _1dv = null, _1dw;
try {
if (!_1do || _1do.sequenceID !== _1di) return "ERR:La séquence a changé."; _1dj = Number(_1dj); _1dw = Number(_1do.timebase); _1dr = rtParNom(_1do, [PAS_NOM, "RED "]);
for (_1ds = 0; _1ds < _1dr.length; _1ds++) { _1dt = _1dr[_1ds].c; if ((_1dr[_1ds].nom.indexOf(PAS_NOM) === 0 || rtEstRed(_1dt)) && !rtOff(_1dt) && Number(_1dt.start.ticks) < _1dj + _1dw && Number(_1dt.end.ticks) > _1dj - _1dw) { _1dt.disabled = true; _1dp.push(_1dt); } }
for (_1ds = 0; _1ds < _1dl; _1ds++) _1dq.push(_1dm + (_1dk + _1ds)); app.enableQE();
if (!rtSuite(_1do, _1dj + _1dk * _1dw, _1dl, _1dq, "jpg", _1dn)) { _1dv = _1do.getPlayerPosition().ticks; for (_1ds = 0; _1ds < _1dl; _1ds++) { _1do.setPlayerPosition(String(_1dj + (_1dk + _1ds) * _1dw)); lumPhoto(_1dq[_1ds], !_1dn); } }
} catch (_1dx) { _1du = "ERR:" + _1dx.toString(); }
for (_1ds = 0; _1ds < _1dp.length; _1ds++) try { _1dp[_1ds].disabled = false; } catch (_1dy) {}
if (_1dv !== null) try { _1do.setPlayerPosition(String(_1dv)); } catch (_1dz) {}
return _1du;
}
function pasPose(_1e0) {
var _1e1 = null;
try {
var _1e2 = app.project.activeSequence, _1e3, _1e4, _1e5, _1e6, _1e7, _1e8, _1e9, _1ea = false, _1eb, _1ec, _1ed; if (!_1e2 || _1e2.sequenceID !== _1e0.id) return "ERR:La séquence a changé."; _1e3 = Number(_1e2.timebase); _1e6 = Number(_1e0.x);
for (_1e7 = 0; _1e7 < _1e2.videoTracks.numTracks && !_1ea; _1e7++) for (_1e8 = 0; _1e8 < _1e2.videoTracks[_1e7].clips.numItems; _1e8++) if (Math.abs(Number(_1e2.videoTracks[_1e7].clips[_1e8].start.ticks) - _1e6) < _1e3 / 2) { _1ea = true; break; }
if (!_1ea) return "ERR:La coupe a bougé : ferme et rouvre le passage."; _1ed = poItem(_1e0.f, true, RT_TICKS / _1e3); if (!_1ed) return "ERR:Film introuvable.";
_1e4 = _1e6 + _1e0.de * _1e3; _1e5 = _1e4 + _1e0.n * _1e3; _1eb = pasLa(_1e2, _1e6); if (_1eb) _1eb.c.remove(false, false); _1ec = d3Pistes(_1e2, _1e4, _1e5, 1); if (!_1ec) return "ERR:Ajoute une piste vidéo libre au-dessus."; _1e9 = _1e2.videoTracks[_1ec[0]];
_1ed.setInPoint(0, 4); _1ed.setOutPoint((_1e0.n - .25) * _1e3 / RT_TICKS, 4); _1e9.overwriteClip(_1ed, rtT(_1e4)); for (_1e7 = 0; _1e7 < _1e9.clips.numItems; _1e7++) if (Math.abs(Number(_1e9.clips[_1e7].start.ticks) - _1e4) < _1e3 / 2) _1e1 = _1e9.clips[_1e7]; if (!_1e1) return "ERR:Passage non posé.";
_1e1.end = rtT(_1e5); if (Math.abs(Number(_1e1.end.ticks) - _1e5) > _1e3 / 2) { _1e1.remove(false, false); return "ERR:Longueur refusée par Premiere."; } _1e1.name = PAS_NOM + "dans l'objet";
try { var _1ee = _1e2.getSelection(); for (_1e7 = 0; _1ee && _1e7 < _1ee.length; _1e7++) _1ee[_1e7].setSelected(false, false); _1e1.setSelected(false, true); } catch (_1ef) {}
return "OK:" + _1ec[0];
} catch (_1eg) { try { if (_1e1) _1e1.remove(false, false); } catch (_1eh) {} return "ERR:" + _1eg.toString() + " (ligne " + _1eg.line + ")"; }
}
function pasEnleve(_1ei, _1ej) { try { var _1ek = app.project.activeSequence, _1el; if (!_1ek || _1ek.sequenceID !== _1ei) return "ERR:La séquence a changé."; _1el = pasLa(_1ek, Number(_1ej)); if (!_1el) return "OK:0"; _1el.c.remove(false, true); return "OK:1"; } catch (_1em) { return "ERR:" + _1em.toString(); } }
function mirInfo() {
try {
var _1en = [], _1eo = ""; try { _1eo = new File(rtChemin(app.project.path)).parent.fsName; } catch (_1eq) {}
function _1ep(_1er) { for (var _1es = 0; _1es < _1er.children.numItems; _1es++) { var _1et = _1er.children[_1es]; if (_1et.type === 2) _1ep(_1et); else if (_1et.type === 1) try { var _1eu = _1et.getMediaPath(); if (_1eu && _1en.length < 5000) _1en.push(rtChemin(_1eu)); } catch (_1ev) {} } }
_1ep(app.project.rootItem); return rtJson({ dossier: _1eo, medias: _1en });
} catch (_1ew) { return rtJson({ err: _1ew.toString() }); }
}
function mirImporte(_1ex) {
try {
var _1ey = app.project.rootItem, _1ez = null, _1f0, _1f1 = {}, _1f2 = null, _1f3 = app.project.sequences, _1f4 = 0; for (_1f0 = 0; _1f0 < _1f3.numSequences; _1f0++) _1f1[_1f3[_1f0].sequenceID] = 1;
for (_1f0 = 0; _1f0 < _1ey.children.numItems; _1f0++) if (_1ey.children[_1f0].name === "MIROIR" && _1ey.children[_1f0].type === 2) _1ez = _1ey.children[_1f0]; if (!_1ez) _1ez = _1ey.createBin("MIROIR");
app.project.importFiles([new File(_1ex).fsName], true, _1ez, false); _1f3 = app.project.sequences; for (_1f0 = 0; _1f0 < _1f3.numSequences; _1f0++) if (!_1f1[_1f3[_1f0].sequenceID]) _1f2 = _1f3[_1f0];
if (!_1f2) return "ERR:Premiere n'a pas créé la séquence."; app.project.openSequence(_1f2.sequenceID); var _1f5 = 0, _1f6, _1f7;
for (_1f6 = 0; _1f6 < _1f2.videoTracks.numTracks; _1f6++) for (_1f7 = 0; _1f7 < _1f2.videoTracks[_1f6].clips.numItems; _1f7++) { _1f5++; try { if (_1f2.videoTracks[_1f6].clips[_1f7].projectItem.isOffline()) _1f4++; } catch (_1f8) {} }
return "OK:" + _1f5 + "/" + _1f4 + "/" + _1f2.name;
} catch (_1f9) { return "ERR:" + _1f9.toString() + " (ligne " + _1f9.line + ")"; }
}
function mirDuree(_1fa) { var _1fb; try { _1fb = /"Column\.Intrinsic\.MediaDuration"[^}]*?"ColumnValue":"(\d+)"/.exec(String(_1fa.getProjectColumnsMetadata())); } catch (_1fc) {} return _1fb ? Number(_1fb[1]) / RT_TICKS : 0; }
function mirFilm(_1fd) { return /\.(mp4|mov|m4v|mxf|mts|m2ts|avi|braw|r3d|webm|mpg|mpeg|3gp|insv)$/i.test(_1fd); }
function mirSequence(_1fe) {
try {
var _1ff = app.project.activeSequence, _1fg = [], _1fh = [], _1fi = [], _1fj = [], _1fk = { effets: 0, textes: 0, images: 0, sequences: 0, absents: 0, inverses: 0 }, _1fl = {}, _1fm = {}, _1fn = {}, _1fo, _1fp, _1fq, _1fr, _1fs, _1ft = [], _1fu = 0; if (!_1ff) return "ERR:Ouvre d'abord une séquence.";
function _1fv(_1fx, _1fy) {
var _1fz = rtChemin(_1fy).toLowerCase(), _1g0, _1g1, _1g2 = 1; if (_1fm[_1fz] !== undefined) return _1fm[_1fz]; _1g0 = rtChemin(_1fy).replace(/\\/g, "/").split("/"); _1g1 = _1g0[_1g0.length - 1].replace(/\.[^.]*$/, "").replace(/[\/\\:*?"<>|#%&]/g, "_"); _1fr = _1g1; while (_1fn[_1fr.toLowerCase()]) _1fr = _1g1 + " (" + (++_1g2) + ")"; _1fn[_1fr.toLowerCase()] = 1;
_1fh.push({ nom: _1fr, chemin: rtChemin(_1fy), id: String(_1fx.nodeId), duree: mirDuree(_1fx), dossier: _1g0.length > 1 ? _1g0[_1g0.length - 2] : "" }); return _1fm[_1fz] = _1fh.length - 1;
}
for (_1fo = 0; _1fo < _1ff.videoTracks.numTracks; _1fo++) for (_1fp = 0; _1fp < _1ff.videoTracks[_1fo].clips.numItems; _1fp++) {
_1fq = _1ff.videoTracks[_1fo].clips[_1fp]; if (lumEst(_1fq) || poEst(_1fq) || d3Est(_1fq) || rtEstRed(_1fq) || rtAdj(_1fq)) { _1fk.effets++; continue; } try { if (_1fq.projectItem && _1fq.projectItem.isSequence()) { _1fk.sequences++; continue; } } catch (_1g3) {}
_1fs = expMedia(_1fq); if (!_1fs) { if (expTexte(_1fq)) _1fk.textes++; else _1fk.images++; continue; } if (!mirFilm(_1fs)) { _1fk.images++; continue; } try { if (_1fq.projectItem.isOffline()) { _1fk.absents++; continue; } } catch (_1g4) {}
var _1fw = 1; try { _1fw = Math.abs(Number(_1fq.getSpeed())) || 1; if (_1fq.isSpeedReversed()) _1fk.inverses++; } catch (_1g5) {}
_1fi.push({ m: _1fv(_1fq.projectItem, _1fs), p: _1fo + 1, d: _1fq.start.seconds, f: _1fq.end.seconds, e: _1fq.inPoint.seconds * _1fw, v: Math.round(_1fw * 10000) / 100, x: rtOff(_1fq) || _1ff.videoTracks[_1fo].isMuted() ? 1 : 0 });
}
if (_1fe) (function _1g6(_1g7) { for (var _1g8 = 0; _1g8 < _1g7.children.numItems; _1g8++) { var _1g9 = _1g7.children[_1g8], _1ga; if (_1g9.type === 2) { _1g6(_1g9); continue; } if (_1g9.type !== 1) continue; try { if (_1g9.isSequence() || _1g9.isOffline()) continue; _1ga = _1g9.getMediaPath(); if (_1ga && mirFilm(_1ga) && !/[\/\\](OVERLAYS RED|POUSSIERE RED|PROXIES|PROXY|OBJETS 3D RED)[\/\\]/i.test(_1ga) && !/^RED /.test(_1g7.name) && _1fh.length < 400) _1fv(_1g9, _1ga); } catch (_1gb) {} } })(app.project.rootItem);
for (_1fo = 0; _1fo < _1ff.audioTracks.numTracks; _1fo++) if (!_1ff.audioTracks[_1fo].isMuted()) for (_1fp = 0; _1fp < _1ff.audioTracks[_1fo].clips.numItems; _1fp++) { _1fq = _1ff.audioTracks[_1fo].clips[_1fp]; if (rtOff(_1fq)) continue; _1fs = expMedia(_1fq); if (_1fs && !mirFilm(_1fs) && _1fq.start.seconds < .001 && _1fq.inPoint.seconds < .001) { _1fs = rtChemin(_1fs); for (_1fr = 0; _1fr < _1ft.length; _1fr++) if (_1ft[_1fr] === _1fs) break; if (_1fr === _1ft.length) _1ft.push(_1fs); } else _1fu++; }
try { _1fs = _1ff.markers.getFirstMarker(); while (_1fs && _1fj.length < 3000) { _1fj.push([_1fs.start.seconds, _1fs.name]); _1fs = _1ff.markers.getNextMarker(_1fs); } } catch (_1gc) {}
return rtJson({ id: _1ff.sequenceID, projet: String(app.project.name).replace(/\.prproj$/i, ""), nom: _1ff.name, w: Number(_1ff.frameSizeHorizontal), h: Number(_1ff.frameSizeVertical), fps: RT_TICKS / Number(_1ff.timebase), fin: Number(_1ff.end) / RT_TICKS, M: _1fh, C: _1fi, K: _1fj, X: _1fk, musique: _1ft.length === 1 && !_1fu ? _1ft[0] : "" });
} catch (_1gd) { return "ERR:" + _1gd.toString() + " (ligne " + _1gd.line + ")"; }
}
function mirPresets(_1ge) {
var _1gf = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""), _1gg = [_1gf + "/MediaIO", _1gf + "/Contents/MediaIO", _1gf.replace(/\/[^\/]*$/, "") + "/MediaIO", _1gf.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"], _1gh, _1gi, _1gj; for (_1gi = 0; _1gi < _1ge.length; _1gi++) for (_1gh = 0; _1gh < _1gg.length; _1gh++) { _1gj = new File(_1gg[_1gh] + "/systempresets/" + _1ge[_1gi]); if (_1gj.exists) return _1gj; } return null;
}
function mirSon(_1gk, _1gl) {
var _1gm = app.project.activeSequence, _1gn = mirPresets(["3F3F3F3F_57415645/Waveform Audio 48kHz 16-bit.epr"]), _1go, _1gp; if (!_1gm || _1gm.sequenceID !== _1gk) return "ERR:La séquence a changé, recommence."; if (!_1gn) return "ERR:Réglage du son introuvable dans ce Premiere.";
try { _1gp = new File(_1gl); _1go = _1gm.exportAsMediaDirect(_1gp.fsName, _1gn.fsName, 0); _1gp = new File(_1gp.fsName); return _1gp.exists && _1gp.length > 1000 ? "OK:" + _1gp.length : "ERR:Le son n'est pas sorti (" + _1go + ")."; } catch (_1gq) { return "ERR:" + _1gq.toString(); }
}
function mirTailles(_1gr) { var _1gs = [], _1gt, _1gu; for (_1gt = 0; _1gt < _1gr.length; _1gt++) { _1gu = new File(_1gr[_1gt]); _1gs.push(_1gu.exists ? _1gu.length : 0); } return rtJson(_1gs); }
function mirRange(_1gv, _1gw) { try { var _1gx = new File(_1gv), _1gy = new File(_1gw), _1gz = _1gx.length; if (_1gy.exists) _1gy.remove(); if (!_1gx.copy(_1gy.fsName)) return "ERR:Copie vers ECHANGE-RED impossible : " + _1gx.error; _1gy = new File(_1gy.fsName); if (_1gy.length !== _1gz) return "ERR:Copie incomplète : disque plein ?"; _1gx.remove(); return "OK"; } catch (_1h0) { return "ERR:" + _1h0.toString(); } }
function mirCopie(_1h1, _1h2, _1h3) {
var _1h4 = app.project.activeSequence, _1h5 = null, _1h6 = null, _1h7, _1h8 = {}, _1h9 = app.project.sequences, _1ha = "ERR:Copie impossible.", _1hb, _1hc, _1hd, _1he, _1hf, _1hg, _1hh, _1hi, _1hj, _1hk = false; if (!_1h4 || _1h4.sequenceID !== _1h1) return "ERR:La séquence a changé, recommence.";
(function _1hm(_1hn) { for (var _1ho = 0; _1ho < _1hn.children.numItems && !_1h5; _1ho++) { var _1hp = _1hn.children[_1ho]; if (_1hp.type === 2) _1hm(_1hp); else if (String(_1hp.nodeId) === _1h2) _1h5 = _1hp; } })(app.project.rootItem); if (!_1h5) return "ERR:Rush introuvable dans le projet.";
try {
_1hi = _1h5.getInPoint(); _1hj = _1h5.getOutPoint(); _1he = mirDuree(_1h5); if (_1he && (_1hi.seconds > .001 || _1hj.seconds < _1he - .05)) { _1hk = true; _1h5.clearInPoint(); _1h5.clearOutPoint(); }
for (_1h7 = 0; _1h7 < _1h9.numSequences; _1h7++) _1h8[_1h9[_1h7].sequenceID] = 1; app.project.createNewSequenceFromClips("RED_TMP", [_1h5], app.project.rootItem); _1h9 = app.project.sequences; for (_1h7 = 0; _1h7 < _1h9.numSequences; _1h7++) if (!_1h8[_1h9[_1h7].sequenceID]) _1h6 = _1h9[_1h7]; if (!_1h6) throw new Error("séquence provisoire non créée");
_1hg = Number(_1h6.frameSizeHorizontal); _1hh = Number(_1h6.frameSizeVertical); _1hf = Math.min(1, 432 / Math.min(_1hg, _1hh)); _1hc = mirPresets(["4E49434B_48323634/High Quality 720 HD.epr", "4E49434B_48323634/YouTube 720p HD.epr", "4E49434B_48323634/Vimeo 720p HD.epr"]); if (!_1hc) throw new Error("réglage de base introuvable dans ce Premiere");
_1hc.encoding = "UTF-8"; _1hc.open("r"); _1hd = _1hc.read(); _1hc.close();
function _1hl(_1hq, _1hr) { var _1hs = _1hd.indexOf(">" + _1hq + "<"), _1ht = _1hd.lastIndexOf("<ExporterParam ", _1hs), _1hu = _1hd.indexOf("</ExporterParam>", _1hs), _1hv = _1hs < 0 ? -1 : _1hd.indexOf("<ParamValue>", _1ht); if (_1hv < 0 || _1hv > _1hu) throw new Error("réglage " + _1hq); _1hd = _1hd.substring(0, _1hv + 12) + _1hr + _1hd.substring(_1hd.indexOf("</ParamValue>", _1hv)); }
_1hl("ADBEVideoWidth", Math.round(_1hg * _1hf / 2) * 2); _1hl("ADBEVideoHeight", Math.round(_1hh * _1hf / 2) * 2); _1hl("ADBEVideoFPS", String(_1h6.timebase)); _1hl("ADBEVideoTargetBitrate", "2."); try { _1hl("ADBEVideoMaxBitrate", "3."); } catch (_1hw) {}
_1he = new File(Folder.temp.fsName + "/red-miroir-copie.epr"); _1he.encoding = "UTF-8"; _1he.open("w"); _1he.write(_1hd); _1he.close(); _1hb = new File(_1h3); if (_1hb.exists) _1hb.remove();
_1ha = _1h6.exportAsMediaDirect(_1hb.fsName, _1he.fsName, 0); _1hb = new File(_1hb.fsName); _1ha = _1hb.exists && _1hb.length > 1000 ? "OK:" + rtJson({ o: _1hb.length, w: _1hg, h: _1hh, fps: RT_TICKS / Number(_1h6.timebase), son: _1h6.audioTracks.numTracks && _1h6.audioTracks[0].clips.numItems ? 1 : 0 }) : "ERR:Export refusé par Premiere (" + _1ha + ").";
} catch (_1hx) { _1ha = "ERR:" + _1hx.toString() + " (ligne " + _1hx.line + ")"; }
try { if (_1h6) app.project.deleteSequence(_1h6); } catch (_1hy) {} try { if (_1hk) { _1h5.setInPoint(_1hi.seconds, 4); _1h5.setOutPoint(_1hj.seconds, 4); } } catch (_1hz) {} try { app.project.openSequence(_1h1); } catch (_1i0) {}
return _1ha;
}
var SIL_NOM = "SILHOUETTE · ";
function silChoisi(_1i1) {
var _1i2 = Number(_1i1.getPlayerPosition().ticks), _1i3, _1i4, _1i5, _1i6 = [], _1i7 = []; for (_1i3 = 0; _1i3 < _1i1.videoTracks.numTracks; _1i3++) for (_1i4 = 0; _1i4 < _1i1.videoTracks[_1i3].clips.numItems; _1i4++) { _1i5 = _1i1.videoTracks[_1i3].clips[_1i4]; if (Number(_1i5.start.ticks) > _1i2 || Number(_1i5.end.ticks) <= _1i2 || !coFilme(_1i5)) continue; _1i6.push({ c: _1i5, p: _1i3 }); if (_1i5.isSelected()) _1i7.push({ c: _1i5, p: _1i3 }); }
if (_1i7.length === 1 && _1i7[0].p > 0) return _1i7[0]; return _1i6.length > 1 ? _1i6[_1i6.length - 1] : null;
}
function silLa(_1i8, _1i9) { var _1ia = rtParNom(_1i8, [SIL_NOM]), _1ib, _1ic = []; for (_1ib = 0; _1ib < _1ia.length; _1ib++) if (Number(_1ia[_1ib].c.start.ticks) <= _1i9 && Number(_1ia[_1ib].c.end.ticks) > _1i9) _1ic.push(_1ia[_1ib].c); return _1ic; }
function silEnleve() { try { var _1id = app.project.activeSequence, _1ie, _1if; if (!_1id) return "ERR:Ouvre une séquence d'abord."; _1ie = silLa(_1id, Number(_1id.getPlayerPosition().ticks)); for (_1if = _1ie.length - 1; _1if >= 0; _1if--) _1ie[_1if].remove(false, false); return "OK:" + _1ie.length; } catch (_1ig) { return "ERR:" + _1ig.toString(); } }
function silDecoupe(_1ih, _1ii) {
var _1ij = "", _1ik, _1il = app.project.rootItem, _1im = null, _1in, _1io, _1ip = [], _1iq = [], _1ir = Number(_1ih.getInPoint()), _1is = Number(_1ih.getOutPoint()), _1it; try { _1ij = String(_1ii.c.nodeId); } catch (_1iu) {}
_1ik = "RED DECOUPE " + _1ij + " " + Math.round(_1ii.c.start.seconds * 100) + "-" + Math.round(_1ii.c.end.seconds * 100);
for (_1in = 0; _1in < _1il.children.numItems; _1in++) if (_1il.children[_1in].name === "RED SILHOUETTES" && _1il.children[_1in].type === 2) _1im = _1il.children[_1in]; if (!_1im) _1im = _1il.createBin("RED SILHOUETTES");
try {
for (_1io = 0; _1io < _1ih.videoTracks.numTracks; _1io++) { _1ip.push(_1ih.videoTracks[_1io].isTargeted()); _1ih.videoTracks[_1io].setTargeted(_1io === _1ii.p, true); } for (_1io = 0; _1io < _1ih.audioTracks.numTracks; _1io++) { _1iq.push(_1ih.audioTracks[_1io].isTargeted()); _1ih.audioTracks[_1io].setTargeted(false, true); }
_1ih.setInPoint(rtPile(_1ii.c.start.seconds)); _1ih.setOutPoint(rtPile(_1ii.c.end.seconds)); _1it = _1ih.createSubsequence(false);
} finally {
for (_1io = 0; _1io < _1ip.length; _1io++) _1ih.videoTracks[_1io].setTargeted(_1ip[_1io], true); for (_1io = 0; _1io < _1iq.length; _1io++) _1ih.audioTracks[_1io].setTargeted(_1iq[_1io], true); _1ih.setInPoint(_1ir > 0 ? rtPile(_1ir) : _1ir); _1ih.setOutPoint(_1is > 0 ? rtPile(_1is) : _1is);
}
if (_1it) for (_1io = 0; _1io < _1it.videoTracks.numTracks; _1io++) if (_1it.videoTracks[_1io].clips.numItems && _1it.videoTracks[_1io].isMuted()) _1it.videoTracks[_1io].setMute(0);
if (!_1it || !_1it.projectItem) throw new Error("Premiere n'a pas pu isoler le plan découpé"); _1it.name = _1ik; try { _1it.projectItem.moveBin(_1im); } catch (_1iv) {} return _1it.projectItem;
}
function silPistes(_1iw, _1ix, _1iy, _1iz) {
var _1j0 = Number(_1iw.timebase), _1j1, _1j2, _1j3, _1j4 = _1iw.videoTracks.numTracks > _1ix + 3, _1j5 = _1iw.videoTracks.numTracks;
for (_1j1 = _1ix + 1; _1j4 && _1j1 <= _1ix + 3; _1j1++) { if (_1iw.videoTracks[_1j1].isLocked() || _1iw.videoTracks[_1j1].isMuted()) _1j4 = false; _1j3 = _1iw.videoTracks[_1j1].clips; for (_1j2 = 0; _1j4 && _1j2 < _1j3.numItems; _1j2++) if (Number(_1j3[_1j2].start.ticks) < _1iz - _1j0 / 2 && Number(_1j3[_1j2].end.ticks) > _1iy + _1j0 / 2) _1j4 = false; }
if (!_1j4) { app.enableQE(); qe.project.getActiveSequence().addTracks(3, _1ix + 1, 0); if (_1iw.videoTracks.numTracks !== _1j5 + 3) return null; for (_1j1 = _1ix + 1; _1j1 <= _1ix + 3; _1j1++) if (_1iw.videoTracks[_1j1].clips.numItems) return null; }
return [_1ix + 1, _1ix + 2, _1ix + 3];
}
function silSons(_1j6, _1j7, _1j8) {
var _1j9, _1ja, _1jb; for (_1j9 = 0; _1j9 < _1j8.length; _1j9++) _1j7.getAudioTrackAt(_1j9).setLock(_1j8[_1j9]);
for (_1j9 = _1j6.audioTracks.numTracks - 1; _1j9 >= _1j8.length; _1j9--) { _1jb = _1j6.audioTracks[_1j9].clips; for (_1ja = _1jb.numItems - 1; _1ja >= 0; _1ja--) if (_1jb[_1ja].name.indexOf("RED DECOUPE") === 0 || _1jb[_1ja].name.indexOf(SIL_NOM) === 0) _1jb[_1ja].remove(false, false); if (!_1jb.numItems) _1j7.removeAudioTrack(_1j9); }
}
function silPose(_1jc) {
var _1jd = [], _1je = app.project.activeSequence, _1jf, _1jg, _1jh, _1ji, _1jj, _1jk, _1jl, _1jm, _1jn, _1jo, _1jp, _1jq, _1jr, _1js = [], _1jt, _1ju = 0;
try {
if (!_1je || _1je.sequenceID !== _1jc.id) return "ERR:La séquence a changé."; _1jf = Number(_1je.timebase); _1jg = Number(_1je.getPlayerPosition().ticks); _1jg = Math.round(_1jg / _1jf) * _1jf; _1jh = silChoisi(_1je); if (!_1jh) return "ERR:plan";
if (!coEffet(["Teinte", "Tint"]) || !coEffet(["Flou accéléré", "Fast Blur"])) return "ERR:Effet Teinte ou Flou accéléré absent de ce Premiere.";
_1jp = _1jg; _1jq = Math.min(_1jp + _1jc.n * _1jf, Number(_1jh.c.end.ticks)); _1jo = Math.round((_1jq - _1jp) / _1jf); if (_1jo < 3) return "ERR:Trop près de la fin du plan découpé : recule un peu la tête de lecture."; _1jr = (_1jp - Number(_1jh.c.start.ticks)) / RT_TICKS;
_1jj = silLa(_1je, _1jg); _1ji = silDecoupe(_1je, _1jh); for (_1jl = _1jj.length - 1; _1jl >= 0; _1jl--) _1jj[_1jl].remove(false, false);
_1jk = silPistes(_1je, _1jh.p, _1jp, _1jq); if (!_1jk) throw new Error("Ajoute 3 pistes vidéo juste au-dessus du plan découpé.");
app.enableQE(); _1jt = qe.project.getActiveSequence(); for (_1jl = 0; _1jl < _1je.audioTracks.numTracks; _1jl++) { _1js.push(_1je.audioTracks[_1jl].isLocked()); _1jt.getAudioTrackAt(_1jl).setLock(true); }
for (_1jm = 0; _1jm < 3; _1jm++) {
_1ji.setInPoint(_1jr + .25 * _1jf / RT_TICKS, 4); _1ji.setOutPoint(_1jr + (_1jo - .25) * _1jf / RT_TICKS, 4); var _1jv = _1je.videoTracks[_1jk[_1jm]]; _1jv.overwriteClip(_1ji, rtT(_1jp)); _1jn = null; for (_1jl = 0; _1jl < _1jv.clips.numItems; _1jl++) if (Math.abs(Number(_1jv.clips[_1jl].start.ticks) - _1jp) < _1jf / 2) _1jn = _1jv.clips[_1jl]; if (!_1jn) throw new Error("Calque non posé."); _1jd.push(_1jn);
_1jn.end = rtT(_1jq); _1jn.name = SIL_NOM + ["lueur", "lumière", "personne"][_1jm]; if (_1jm === 2) continue;
var _1jw = coPoseFx(_1jn, _1jk[_1jm], coEffet(["Teinte", "Tint"])), _1jx = _1jm ? _1jc.sil : _1jc.halo; if (!_1jw) throw new Error("Teinte non posée."); _1jw.properties[0].setColorValue(255, _1jx[0], _1jx[1], _1jx[2], false); _1jw.properties[1].setColorValue(255, _1jx[0], _1jx[1], _1jx[2], false); _1jw.properties[2].setValue(100, false);
_1jw = coPoseFx(_1jn, _1jk[_1jm], coEffet(["Flou accéléré", "Fast Blur"])); if (!_1jw) throw new Error("Flou non posé."); _1jw.properties[0].setValue((_1jm ? 5 : 95) * _1jc.ech, false); _1jw.properties[2].setValue(false, false);
_1jn.components[0].properties[1].setValue(22, false); var _1jy = _1jn.components[1].properties[0], _1jz = _1jn.components[0].properties[0], _1k0, _1k1; _1jy.setTimeVarying(true); _1jz.setTimeVarying(true);
for (_1k1 = 0; _1k1 < _1jo; _1k1++) { _1k0 = new Time(); _1k0.seconds = _1jn.inPoint.seconds + _1k1 * _1jf / RT_TICKS; _1jy.addKey(_1k0); _1jy.setValueAtKey(_1k0, [.5 + _1jc.X[_1k1], .5], false); _1jz.addKey(_1k0); _1jz.setValueAtKey(_1k0, _1jc.O[_1k1], _1jm === 1 && _1k1 === _1jo - 1); }
}
silSons(_1je, _1jt, _1js);
return "OK:" + (_1jk[2] + 1) + "/" + _1jo + "/" + _1jh.c.name;
} catch (_1k2) { for (_1jl = _1jd.length - 1; _1jl >= 0; _1jl--) try { _1jd[_1jl].remove(false, false); } catch (_1k3) {} if (_1jt) try { silSons(_1je, _1jt, _1js); } catch (_1k4) {} return "ERR:" + _1k2.toString() + " (ligne " + _1k2.line + ")"; }
}
function expInfo() {
try {
var _1k5 = app.project.activeSequence, _1k6 = "", _1k7, _1k8, _1k9; if (!_1k5) return "ERR:Ouvre d'abord une séquence."; try { _1k9 = new File(rtChemin(app.project.path)); if (_1k9.exists) _1k6 = _1k9.parent.fsName; } catch (_1ka) {}
_1k7 = Number(_1k5.getInPoint()); _1k8 = Number(_1k5.getOutPoint()); _1k9 = Number(_1k5.end) / RT_TICKS; if (!(_1k7 >= 0)) _1k7 = 0; if (!(_1k8 > _1k7) || _1k8 > _1k9) _1k8 = _1k9;
return rtJson({ id: _1k5.sequenceID, nom: _1k5.name, w: Number(_1k5.frameSizeHorizontal), h: Number(_1k5.frameSizeVertical), fps: RT_TICKS / Number(_1k5.timebase), fin: _1k9, entree: _1k7, sortie: _1k8, dossier: _1k6 });
} catch (_1kb) { return "ERR:" + _1kb.toString() + " (ligne " + _1kb.line + ")"; }
}
function expTexte(_1kc) { var _1kd; try { if (_1kc.getMGTComponent && _1kc.getMGTComponent()) return true; } catch (_1ke) {} for (_1kd = 0; _1kd < _1kc.components.numItems; _1kd++) if (/ADBE (Text|Type|Capsule|Title)/.test(_1kc.components[_1kd].matchName)) return true; return false; }
function expMedia(_1kf) { try { return _1kf.projectItem && _1kf.projectItem.getMediaPath() || ""; } catch (_1kg) { return ""; } }
function expControle(_1kh, _1ki) {
try {
var _1kj = app.project.activeSequence, _1kk, _1kl, _1km, _1kn = [], _1ko = [], _1kp = [], _1kq, _1kr, _1ks, _1kt, _1ku, _1kv, _1kw, _1kx, _1ky = 0, _1kz; if (!_1kj) return "ERR:Ouvre d'abord une séquence."; _1kk = Number(_1kj.timebase); _1kl = Math.round(_1kh * RT_TICKS); _1km = Math.round(_1ki * RT_TICKS);
for (_1kq = 0; _1kq < _1kj.videoTracks.numTracks; _1kq++) {
_1kx = _1kj.videoTracks[_1kq]; if (_1kx.isMuted()) { for (_1kr = 0, _1kz = 0; _1kr < _1kx.clips.numItems; _1kr++) if (Number(_1kx.clips[_1kr].end.ticks) > _1kl && Number(_1kx.clips[_1kr].start.ticks) < _1km) _1kz++; if (_1kz) _1kn.push(["piste", String(_1kl), _1kz, "V" + (_1kq + 1)]); continue; }
for (_1kr = 0; _1kr < _1kx.clips.numItems; _1kr++) {
_1ks = _1kx.clips[_1kr]; _1kt = Number(_1ks.start.ticks); _1ku = Number(_1ks.end.ticks); if (_1ku <= _1kl || _1kt >= _1km) continue; _1kw = Math.max(_1kt, _1kl);
if (rtOff(_1ks)) { _1kn.push(["eteint", String(_1kw), Math.round((_1ku - _1kt) / _1kk), _1ks.name]); continue; }
if (rtAdj(_1ks)) continue; _1kv = expMedia(_1ks); if (_1kv) try { if (_1ks.projectItem.isOffline()) _1kn.push(["absent", String(_1kw), Math.round((_1ku - _1kt) / _1kk), _1ks.name]); } catch (_1l1) {}
if (lumEst(_1ks) || poEst(_1ks) || d3Est(_1ks)) continue; if (!_1kv && expTexte(_1ks)) { _1kp.push([_1kt, _1ku, _1ks.name]); continue; }
_1ko.push([_1kt, _1ku]); if (_1ku - _1kt < _1kk * 2.5) _1kn.push(["court", String(_1kw), Math.round((_1ku - _1kt) / _1kk), _1ks.name]);
}
}
for (_1kq = 0; _1kq < _1kj.audioTracks.numTracks; _1kq++) { if (_1kj.audioTracks[_1kq].isMuted()) continue; for (_1kr = 0; _1kr < _1kj.audioTracks[_1kq].clips.numItems; _1kr++) { _1ks = _1kj.audioTracks[_1kq].clips[_1kr]; if (rtOff(_1ks)) continue; _1kt = Number(_1ks.start.ticks); _1ku = Number(_1ks.end.ticks); if (_1ku <= _1kl || _1kt >= _1km) continue; _1ky = Math.max(_1ky, _1ku); _1kv = expMedia(_1ks); if (_1kv) try { if (_1ks.projectItem.isOffline()) _1kn.push(["absent", String(Math.max(_1kt, _1kl)), Math.round((_1ku - _1kt) / _1kk), _1ks.name]); } catch (_1l2) {} } }
function _1l0(_1l3, _1l4) { return _1l3[0] - _1l4[0]; }
_1ko.sort(_1l0); for (_1kr = 0, _1kv = _1kl; _1kr <= _1ko.length; _1kr++) { _1kt = _1kr < _1ko.length ? _1ko[_1kr][0] : _1km; if (_1kt - _1kv > _1kk * .5) _1kn.push(["vide", String(_1kv), Math.round((_1kt - _1kv) / _1kk), ""]); if (_1kr < _1ko.length) _1kv = Math.max(_1kv, _1ko[_1kr][1]); }
_1kp.sort(_1l0); for (_1kr = 1, _1ks = _1kp[0]; _1kr < _1kp.length; _1kr++) { _1ku = Math.min(_1ks[1], _1kp[_1kr][1]); if (_1ku - _1kp[_1kr][0] > _1kk * .5) _1kn.push(["textes", String(Math.max(_1kp[_1kr][0], _1kl)), Math.round((_1ku - _1kp[_1kr][0]) / _1kk), _1kp[_1kr][2]]); if (_1kp[_1kr][1] > _1ks[1]) _1ks = _1kp[_1kr]; }
if (!_1ky) _1kn.push(["muet", String(_1kl), 0, ""]); else if (_1km - _1ky > RT_TICKS) _1kn.push(["finson", String(_1ky), Math.round((_1km - _1ky) / _1kk), ""]);
_1kn.sort(function (_1l5, _1l6) { return Number(_1l5[1]) - Number(_1l6[1]); }); return rtJson({ id: _1kj.sequenceID, im: _1kk, L: _1kn });
} catch (_1l7) { return "ERR:" + _1l7.toString() + " (ligne " + _1l7.line + ")"; }
}
function expReglage(_1l8, _1l9) {
var _1la = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""), _1lb = [_1la + "/MediaIO", _1la + "/Contents/MediaIO", _1la.replace(/\/[^\/]*$/, "") + "/MediaIO", _1la.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"], _1lc = _1l8.master ? ["3F3F3F3F_4D6F6F56/Apple ProRes 422 HQ.epr"] : ["4E49434B_48323634/YouTube 2160p 4K.epr", "4E49434B_48323634/High Quality 2160 4K.epr", "4E49434B_48323634/Vimeo 2160p 4k.epr"], _1ld, _1le, _1lf = null, _1lg, _1lh;
function _1li(_1lj, _1lk) { var _1ll = _1lg.indexOf(">" + _1lj + "<"), _1lm = _1lg.lastIndexOf("<ExporterParam ", _1ll), _1ln = _1lg.indexOf("</ExporterParam>", _1ll), _1lo = _1ll < 0 ? -1 : _1lg.indexOf("<ParamValue>", _1lm); if (_1lo < 0 || _1lo > _1ln) throw new Error("réglage " + _1lj); _1lg = _1lg.substring(0, _1lo + 12) + _1lk + _1lg.substring(_1lg.indexOf("</ParamValue>", _1lo)); }
for (_1le = 0; _1le < _1lc.length && !_1lf; _1le++) for (_1ld = 0; _1ld < _1lb.length && !_1lf; _1ld++) { _1lh = new File(_1lb[_1ld] + "/systempresets/" + _1lc[_1le]); if (_1lh.exists) _1lf = _1lh; }
if (!_1lf) throw new Error("réglage de base introuvable dans ce Premiere");
_1lf.encoding = "UTF-8"; _1lf.open("r"); _1lg = _1lf.read(); _1lf.close(); _1li("ADBEVideoWidth", _1l8.w); _1li("ADBEVideoHeight", _1l8.h); _1li("ADBEVideoFPS", String(_1l9.timebase));
if (!_1l8.master) { _1li("ADBEVideoBitrateEncoding", 1); _1li("ADBEVideoTargetBitrate", _1l8.debit + "."); _1li("ADBEVideoMaxBitrate", Math.round(_1l8.debit * 1.35) + "."); }
_1lg = _1lg.replace("<UseMaximumRenderQuality>false<", "<UseMaximumRenderQuality>true<");
_1lh = new File(Folder.temp.fsName + "/red-export-" + (_1l8.master ? "master" : _1l8.debit) + "-" + _1l8.w + "x" + _1l8.h + ".epr"); _1lh.encoding = "UTF-8"; _1lh.open("w"); _1lh.write(_1lg); _1lh.close(); if (!_1lh.exists || _1lh.length < 1000) throw new Error("réglage non écrit"); return _1lh.fsName;
}
function expFait(_1lp) {
try {
var _1lq = app.project.activeSequence, _1lr, _1ls, _1lt, _1lu = 1, _1lv = _1lp.master ? ".mov" : ".mp4", _1lw; if (!_1lq || _1lq.sequenceID !== _1lp.id) return "ERR:La séquence a changé, recommence.";
_1ls = new Folder(_1lp.dossier); if (!_1ls.exists && !_1ls.create()) return "ERR:Dossier impossible à créer : " + _1lp.dossier; _1lr = expReglage(_1lp, _1lq);
do { _1lt = new File(_1ls.fsName + "/" + _1lp.nom + (_1lu > 1 ? " " + _1lu : "") + _1lv); _1lu++; } while (_1lt.exists);
_1lw = _1lq.exportAsMediaDirect(_1lt.fsName, _1lr, _1lp.entre ? 1 : 0); _1lt = new File(_1lt.fsName); if (!_1lt.exists || _1lt.length < 1000) return "ERR:Export arrêté ou refusé par Premiere (" + _1lw + ").";
return "OK:" + _1lt.length + "|" + _1lt.fsName;
} catch (_1lx) { return "ERR:" + _1lx.toString() + " (ligne " + _1lx.line + ")"; }
}
function expOuvre(_1ly) { try { return new Folder(_1ly).execute() ? "OK" : "ERR"; } catch (_1lz) { return "ERR:" + _1lz.toString(); } }
function macInfos() {
try {
var _1m0 = app.project.activeSequence, _1m1 = [], _1m2 = [], _1m3, _1m4, _1m5, _1m6, _1m7, _1m8, _1m9; if (!_1m0) return "ERR:Ouvre d'abord une séquence.";
for (_1m7 = 0; _1m7 < 2; _1m7++) { _1m6 = _1m7 ? _1m0.audioTracks : _1m0.videoTracks; for (_1m3 = 0; _1m3 < _1m6.numTracks; _1m3++) for (_1m4 = 0; _1m4 < _1m6[_1m3].clips.numItems; _1m4++) { if (_1m1.length >= 1500) break; _1m5 = _1m6[_1m3].clips[_1m4]; _1m1.push([(_1m7 ? "A" : "V") + (_1m3 + 1), _1m5.name, Math.round(_1m5.start.seconds * 1000) / 1000, Math.round(_1m5.end.seconds * 1000) / 1000, Math.round(_1m5.inPoint.seconds * 1000) / 1000]); } }
try { _1m8 = _1m0.markers.getFirstMarker(); _1m9 = 0; while (_1m8 && _1m9++ < 300) { _1m2.push([Math.round(_1m8.start.seconds * 1000) / 1000, _1m8.name, _1m8.comments]); _1m8 = _1m0.markers.getNextMarker(_1m8); } } catch (_1ma) {}
return rtJson({ projet: app.project.name, sequence: _1m0.name, id: _1m0.sequenceID, l: Number(_1m0.frameSizeHorizontal), h: Number(_1m0.frameSizeVertical), fps: RT_TICKS / Number(_1m0.timebase), tete: _1m0.getPlayerPosition().seconds, fin: Number(_1m0.end) / RT_TICKS, entree: Number(_1m0.getInPoint()), sortie: Number(_1m0.getOutPoint()), plans: _1m1, marqueurs: _1m2 });
} catch (_1mb) { return "ERR:" + _1mb.toString() + " (ligne " + _1mb.line + ")"; }
}
function macImage(_1mc, _1md) {
var _1me = app.project.activeSequence, _1mf, _1mg = "OK"; if (!_1me) return "ERR:Ouvre d'abord une séquence."; _1mf = _1me.getPlayerPosition().ticks;
try { app.enableQE(); if (_1mc >= 0) _1me.setPlayerPosition(String(Math.round(_1mc * RT_TICKS / Number(_1me.timebase)) * Number(_1me.timebase))); lumPhoto(_1md, true); } catch (_1mh) { _1mg = "ERR:" + _1mh.toString(); }
if (_1mc >= 0) _1me.setPlayerPosition(_1mf);
return _1mg;
}
function macVideo(_1mi, _1mj, _1mk) {
var _1ml = app.project.activeSequence, _1mm = "ERR:Export impossible.", _1mn = ["High Quality 720 HD.epr", "YouTube 720p HD.epr", "Vimeo 720p HD.epr", "02 - Match Source - Low bitrate.epr"], _1mo, _1mp, _1mq, _1mr = null, _1ms, _1mt, _1mu, _1mv; if (!_1ml) return "ERR:Ouvre d'abord une séquence.";
_1mv = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""); _1mo = [_1mv + "/MediaIO", _1mv + "/Contents/MediaIO", _1mv.replace(/\/[^\/]*$/, "") + "/MediaIO", _1mv.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"];
for (_1mp = 0; _1mp < _1mo.length && !_1mr; _1mp++) for (_1mq = 0; _1mq < _1mn.length && !_1mr; _1mq++) { _1ms = new File(_1mo[_1mp] + "/systempresets/4E49434B_48323634/" + _1mn[_1mq]); if (_1ms.exists) _1mr = _1ms.fsName; }
if (!_1mr) return "ERR:Préréglage d'export introuvable (" + _1mv + ")";
_1mt = Number(_1ml.getInPoint()); _1mu = Number(_1ml.getOutPoint());
try { _1ml.setInPoint(rtPile(_1mi)); _1ml.setOutPoint(rtPile(_1mj)); _1ms = new File(_1mk); _1mm = _1ml.exportAsMediaDirect(_1ms.fsName, _1mr, 1); _1mm = _1ms.exists && _1ms.length > 1000 ? "OK" : "ERR:Premiere n'a pas exporté le passage : " + _1mm; } catch (_1mw) { _1mm = "ERR:" + _1mw.toString(); }
try { _1ml.setInPoint(rtPile(_1mt)); _1ml.setOutPoint(rtPile(_1mu)); } catch (_1mx) {}
return _1mm;
}

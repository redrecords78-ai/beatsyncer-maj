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
function rtEnleve(_k9, _ka) {
try {
var _kb = app.project.activeSequence, _kc = Number(_kb.timebase), _kd = Number(_k9), _ke = 0, _kf = null;
for (var _kg = 0; _kg < _kb.videoTracks.numTracks; _kg++) for (var _kh = _kb.videoTracks[_kg].clips.numItems - 1; _kh >= 0; _kh--) {
var _ki = _kb.videoTracks[_kg].clips[_kh]; if (!rtEstRed(_ki)) continue;
if (Number(_ki.start.ticks) <= _kd + _kc / 2 && Number(_ki.end.ticks) > _kd + _kc / 2) { if (_ka) { if (_kd - Number(_ki.start.ticks) < RT_TICKS * 0.6 && !rtAutreCoupe(_kb, Number(_ki.start.ticks), _kd, _kc)) { _ki.remove(false, false); _ke++; } } else _kf = _ki; }
}
var _kj = null, _kk = 0, _kl = _kb.getSelection ? _kb.getSelection() : null; for (_kh = 0; !_ka && _kl && _kh < _kl.length; _kh++) if (_kl[_kh] && rtEstRed(_kl[_kh])) { _kj = _kl[_kh]; _kk++; } if (_kk === 1) _kf = _kj;
if (_kf) { _kf.remove(false, false); _ke = 1; }
return "OK:" + _ke;
} catch (_km) { return "ERR:" + _km.toString(); }
}
function rtSelection() {
try {
var _kn = app.project.activeSequence, _ko = _kn ? _kn.getSelection() : null, _kp = null, _kq = 0, _kr, _ks, _kt;
for (_kr = 0; _ko && _kr < _ko.length; _kr++) if (_ko[_kr] && rtEstRed(_ko[_kr])) { _kp = _ko[_kr]; _kq++; }
if (_kq !== 1) return rtJson({ n: _kq, tout: _ko ? _ko.length : 0 });
var _ku = _kn.videoTracks, _kv, _kw, _kx = _kp.nodeId;
for (_ks = _ku.numTracks - 1; _ks >= 0; _ks--) for (_kt = 0, _kv = _ku[_ks].clips, _kw = _kv.numItems; _kt < _kw; _kt++) {
var _ky = _kv[_kt];
if (_ky.nodeId === _kx) return rtJson({ n: 1, id: _kn.sequenceID, nom: _ky.name, start: String(_ky.start.ticks), piste: _ks, im: Number(_kn.timebase), ici: Number(_ky.start.ticks) <= Number(_kn.getPlayerPosition().ticks) && Number(_ky.end.ticks) >= Number(_kn.getPlayerPosition().ticks) });
}
return rtJson({ n: 0 });
} catch (_kz) { return rtJson({ n: 0, err: _kz.toString() }); }
}
var RT_REPERE = 4004;
function rtRepere(_l0) {
try {
var _l1 = _l0.getMarkers(), _l2 = _l1.getFirstMarker(); while (_l2) { if (Math.abs(_l2.start.seconds - RT_REPERE) < 0.001) return; _l2 = _l1.getNextMarker(_l2); }
_l2 = _l1.createMarker(RT_REPERE); _l2.name = "COUPE"; _l2.setColorByIndex(4);
} catch (_l3) {}
}
function rtDebuts() {
try {
var _l4 = app.project.activeSequence, _l5 = [], _l6 = {}, _l7, _l8, _l9, _la; if (!_l4) return rtJson({ err: "Ouvre une séquence d'abord." });
for (_l7 = 0; _l7 < _l4.videoTracks.numTracks; _l7++) { if (_l4.videoTracks[_l7].isMuted()) continue; for (_l8 = 0; _l8 < _l4.videoTracks[_l7].clips.numItems; _l8++) { _l9 = _l4.videoTracks[_l7].clips[_l8]; if (!_l9.isSelected() || !coFilme(_l9)) continue; _la = String(_l9.start.ticks); if (!_l6[_la]) { _l6[_la] = 1; _l5.push(_la); } } }
_l5.sort(function (_lb, _lc) { return Number(_lb) - Number(_lc); });
return rtJson({ id: _l4.sequenceID, pos: String(_l4.getPlayerPosition().ticks), debuts: _l5 });
} catch (_ld) { return rtJson({ err: _ld.toString() }); }
}
function rtEnleveSerie(_le, _lf) {
try {
var _lg = app.project.activeSequence, _lh = 0, _li, _lj, _lk; if (!_lg || _lg.sequenceID !== _le) return "ERR:Reviens sur la séquence de la série.";
for (_li = 0; _li < _lf.length; _li++) { if (_lf[_li][0] >= _lg.videoTracks.numTracks) continue; _lk = _lg.videoTracks[_lf[_li][0]].clips; for (_lj = _lk.numItems - 1; _lj >= 0; _lj--) if (rtEstRed(_lk[_lj]) && String(_lk[_lj].start.ticks) === String(_lf[_li][1])) { _lk[_lj].remove(false, false); _lh++; break; } }
return "OK:" + _lh;
} catch (_ll) { return "ERR:" + _ll.toString(); }
}
function rtPose(_lm) {
var _ln = null;
try {
var _lo = app.project.activeSequence, _lp = Number(_lo.timebase), _lq = Number(_lm.cible), _lr, _ls, _lt;
if (_lm.seq && _lm.seq !== _lo.sequenceID) return "ERR:La séquence a changé : double-clique sur la transition.";
var _lu = rtModele(_lo); if (!_lu) return "ERR:Calque modèle absent.";
app.enableQE();
var _lv = qe.project.getVideoEffectList(), _lw = {}, _lx = [];
var _ly = _lm.effets[_lm.effets.length - 1].n === "calque" ? _lm.effets.pop() : null;
for (_lr = 0; _lr < _lv.length; _lr++) _lw[(typeof _lv[_lr] === "string") ? _lv[_lr] : _lv[_lr].name] = 1;
for (_lr = 0; _lr < _lm.effets.length; _lr++) {
var _lz = RT_FX[_lm.effets[_lr].n][1], _m0 = null; for (_ls = 0; _ls < _lz.length && !_m0; _ls++) if (_lw[_lz[_ls]]) _m0 = _lz[_ls];
if (!_m0) return "ERR:Effet absent de ce Premiere : " + _lz[0]; _lx.push(_m0);
}
var _m1 = null;
if (_lm.ancien && _lo.videoTracks.numTracks > _lm.ancien.piste) { var _m2 = _lo.videoTracks[_lm.ancien.piste].clips; for (_lr = 0; _lr < _m2.numItems; _lr++) if (String(_m2[_lr].start.ticks) === String(_lm.ancien.start) && rtEstRed(_m2[_lr])) _m1 = _m2[_lr]; }
if (_m1) _m1.remove(false, false);
var _m3 = _lq + _lm.de * _lp, _m4 = _lq + _lm.a * _lp, _m5 = -1;
function _m6(_mx) { var _my = _lo.videoTracks[_mx].clips; for (var _mz = 0; _mz < _my.numItems; _mz++) if (Number(_my[_mz].start.ticks) < _m4 - _lp / 2 && Number(_my[_mz].end.ticks) > _m3 + _lp / 2) return true; return false; }
function _m7(_n0) { var _n1 = _lo.videoTracks[_n0]; return !_n1.isLocked() && !_n1.isMuted(); }
if (_m1 && _lm.ancien.piste > _lm.piste && _lm.ancien.piste < _lo.videoTracks.numTracks && _m7(_lm.ancien.piste) && !_m6(_lm.ancien.piste)) _m5 = _lm.ancien.piste;
var _m8 = _lm.piste, _m9 = 0; for (_lr = _lm.piste + 1; _lr < _lo.videoTracks.numTracks; _lr++) for (_ls = 0; _ls < _lo.videoTracks[_lr].clips.numItems; _ls++) { var _ma = _lo.videoTracks[_lr].clips[_ls]; if (Number(_ma.start.ticks) < _m4 - _lp / 2 && Number(_ma.end.ticks) > _m3 + _lp / 2 && rtEstRed(_ma)) { _m8 = _lr; _m9++; } }
for (var _mb = _m8 + 1; _mb < _lo.videoTracks.numTracks && _m5 < 0; _mb++) if (_m7(_mb) && !_m6(_mb)) _m5 = _mb;
if (_m5 < 0) {
var _mc = _lo.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _mc, 0);
if (_lo.videoTracks.numTracks <= _mc) return "ERR:Ajoute une piste vidéo libre au-dessus."; _m5 = _mc;
}
rtRepere(_lu); _lu.setInPoint(RT_REPERE + (_m3 - _lq) / RT_TICKS, 4); _lu.setOutPoint(RT_REPERE + (_m4 - _lq) / RT_TICKS, 4);
var _md = _lo.videoTracks[_m5]; _md.overwriteClip(_lu, rtT(_m3));
for (_lt = 0; _lt < _md.clips.numItems; _lt++) if (Math.abs(Number(_md.clips[_lt].start.ticks) - _m3) < _lp / 2) _ln = _md.clips[_lt];
if (!_ln) return "ERR:Calque non posé.";
if (Math.abs(Number(_ln.end.ticks) - _m4) > _lp / 2) _ln.end = rtT(_m4);
_ln.name = _lm.nom;
var _me = qe.project.getActiveSequence().getVideoTrackAt(_m5), _mf = null;
for (_lt = 0; _lt < _me.numItems; _lt++) { var _mg = _me.getItemAt(_lt); if (_mg && _mg.type === "Clip" && String(_mg.start.ticks) === String(_ln.start.ticks)) { _mf = _mg; break; } }
if (!_mf) { _ln.remove(false, false); return "ERR:Calque introuvable."; }
for (_lr = 0; _lr < _lx.length; _lr++) _mf.addVideoEffect(qe.project.getVideoEffectByName(_lx[_lr]));
var _mh = _lx.length, _mi = _ln.inPoint.seconds, _mj = 0;
for (_lr = 0; _lr < _mh; _lr++) {
var _mk = _lm.effets[_lr], _ml = _ln.components[2 + _mh - 1 - _lr];
if (!_ml || _ml.matchName !== RT_FX[_mk.n][0]) { _ln.remove(false, false); return "ERR:Ordre des effets inattendu (" + _mk.n + ")."; }
for (_ls = 0; _ls < _mk.fixe.length; _ls++) { var _mm = _mk.fixe[_ls][1]; _ml.properties[_mk.fixe[_ls][0]].setValue(_mm === "oui" ? true : (_mm === "non" ? false : _mm), false); }
for (_ls = 0; _ls < _mk.anim.length; _ls++) {
var _mn = _ml.properties[_mk.anim[_ls][0]], _mo = _mk.anim[_ls][1];
if (_mo.length === 1) { _mn.setValue(_mo[0][1], false); continue; }
_mn.setTimeVarying(true);
for (_lt = 0; _lt < _mo.length; _lt++) { var _mp = new Time(); _mp.seconds = _mi + (_mo[_lt][0] - _lm.de) / _lm.fps; _mn.addKey(_mp); _mn.setValueAtKey(_mp, _mo[_lt][1], false); _mj++; }
}
}
if (_ly) {
var _mq = _ln.components[1]; if (!_mq || _mq.matchName !== "AE.ADBE Motion") { _ln.remove(false, false); return "ERR:Réglages du calque introuvables."; }
for (_ls = 0; _ls < _ly.fixe.length; _ls++) _mq.properties[_ly.fixe[_ls][0]].setValue(_ly.fixe[_ls][1], true);
for (_ls = 0; _ls < _ly.anim.length; _ls++) { var _mr = _mq.properties[_ly.anim[_ls][0]], _ms = _ly.anim[_ls][1]; if (_ms.length === 1) { _mr.setValue(_ms[0][1], false); continue; } _mr.setTimeVarying(true); for (_lt = 0; _lt < _ms.length; _lt++) { var _mt = new Time(); _mt.seconds = _mi + (_ms[_lt][0] - _lm.de) / _lm.fps; _mr.addKey(_mt); _mr.setValueAtKey(_mt, _ms[_lt][1], false); _mj++; } }
}
if (_lm.fondu) { var _mu = _ln.components[0].properties[0]; _mu.setTimeVarying(true); for (_lt = 0; _lt < _lm.fondu.length; _lt++) { var _mv = new Time(); _mv.seconds = _mi + (_lm.fondu[_lt][0] - _lm.de) / _lm.fps; _mu.addKey(_mv); _mu.setValueAtKey(_mv, _lm.fondu[_lt][1], false); } }
try { var _mw = _lo.getSelection(); for (_lr = 0; _mw && _lr < _mw.length; _lr++) _mw[_lr].setSelected(false, false); _ln.setSelected(false, true); } catch (_n2) {}
return "OK:" + _mj + "/" + _m5 + "/" + _ln.start.ticks + "/" + (_m1 ? 0 : _m9);
} catch (_n3) { try { if (_ln) _ln.remove(false, false); } catch (_n4) {} return "ERR:" + _n3.toString() + " (ligne " + _n3.line + ")"; }
}
var RT_SUITE = {};
function rtPetit(_n5) {
var _n6 = Number(_n5.frameSizeHorizontal), _n7 = Number(_n5.frameSizeVertical), _n8 = 960 / Math.max(_n6, _n7), _n9 = Math.round(_n6 * _n8 / 2) * 2, _na = Math.round(_n7 * _n8 / 2) * 2, _nb = "p" + _n9 + "x" + _na, _nc = rtPreset("jpg"), _nd, _ne, _nf; if (_n8 >= 1 || !_nc) return _nc;
if (RT_SUITE[_nb] === null) return _nc; if (RT_SUITE[_nb] && new File(RT_SUITE[_nb]).exists) return RT_SUITE[_nb];
function _ng(_nh, _ni) { var _nj = _ne.indexOf(">" + _nh + "<"), _nk = _ne.lastIndexOf("<ParamValue>", _nj), _nl = _ne.lastIndexOf("<ExporterParam ", _nj); if (_nj < 0 || _nk < _nl) throw new Error(_nh); _ne = _ne.substring(0, _nk + 12) + _ni + _ne.substring(_ne.indexOf("</ParamValue>", _nk)); }
try {
_nd = new File(_nc); _nd.encoding = "UTF-8"; _nd.open("r"); _ne = _nd.read(); _nd.close(); if (_ne.indexOf('Checksum="546147725">fwAAAA==<') < 0) throw new Error("format"); _ne = _ne.replace('Checksum="546147725">fwAAAA==<', 'Checksum="3062730125">fgAAAA==<'); _ng("ADBEVideoWidth", _n9); _ng("ADBEVideoHeight", _na);
_nf = new File(Folder.temp.fsName + "/red-suite-" + _n9 + "x" + _na + ".epr"); _nf.encoding = "UTF-8"; _nf.open("w"); _nf.write(_ne); _nf.close(); return RT_SUITE[_nb] = _nf.exists && _nf.length > 1000 ? _nf.fsName : null;
} catch (_nm) { RT_SUITE[_nb] = null; return _nc; }
}
function rtPreset(_nn) {
if (RT_SUITE[_nn] !== undefined) return RT_SUITE[_nn];
var _no = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""), _np = [_no + "/MediaIO", _no + "/Contents/MediaIO", _no.replace(/\/[^\/]*$/, "") + "/MediaIO", _no.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"], _nq = _nn === "png" ? "3F3F3F3F_504E4720/PNG" : "3F3F3F3F_4A504547/JPEG", _nr, _ns;
for (_nr = 0; _nr < _np.length; _nr++) { _ns = new File(_np[_nr] + "/systempresets/" + _nq + " Sequence (Match Source).epr"); if (_ns.exists) return RT_SUITE[_nn] = _ns.fsName; }
return RT_SUITE[_nn] = rtCherche(_np, _nn);
}
function rtCherche(_nt, _nu) {
var _nv, _nw, _nx, _ny, _nz = _nu === "png" ? "PNG" : "JPEG";
for (_nv = 0; _nv < _nt.length; _nv++) try { _nx = new Folder(_nt[_nv] + "/systempresets"); if (!_nx.exists) continue; _nx = _nx.getFiles(); for (_nw = 0; _nw < _nx.length; _nw++) { if (!(_nx[_nw] instanceof Folder)) continue; _ny = _nx[_nw].getFiles(_nz + " Sequence (Match Source)*.epr"); if (_ny.length) return _ny[0].fsName; } } catch (_o0) {}
return null;
}
function rtBilan() {
var _o1 = app.project.activeSequence, _o2 = ["premiere " + app.version, "systeme " + $.os, "chemin " + app.path, "suite " + rtPreset("jpg")];
if (_o1) { _o2.push("petite suite " + rtPetit(_o1)); _o2.push("sequence " + _o1.frameSizeHorizontal + "x" + _o1.frameSizeVertical + " " + Math.round(RT_TICKS / Number(_o1.timebase) * 100) / 100 + " ips, " + _o1.videoTracks.numTracks + " pistes"); }
return _o2.join("\n");
}
function rtPile(_o3) { return _o3 > 0 ? (Math.round(_o3 * RT_TICKS) + .5) / RT_TICKS : _o3; }
function rtSuite(_o4, _o5, _o6, _o7, _o8, _o9) {
var _oa = _o9 ? rtPetit(_o4) : rtPreset(_o8), _ob = Number(_o4.timebase), _oc, _od, _oe, _of, _og, _oh = true, _oi, _oj; if (!_oa) return false;
for (_oe = 0; _oe < _o7.length && !_oc; _oe++) if (_o7[_oe]) _oc = new Folder(_o7[_oe] + "_s");
try {
if (!_oc.exists && !_oc.create()) return false; _oi = Number(_o4.getInPoint()); _oj = Number(_o4.getOutPoint());
try { _o4.setInPoint((_o5 + _ob / 4) / RT_TICKS); _o4.setOutPoint((_o5 + (_o6 + .25) * _ob) / RT_TICKS);  _o4.exportAsMediaDirect(new File(_oc.fsName + "/im." + _o8).fsName, _oa, 1); } catch (_ok) { _oh = false; }
try { _o4.setInPoint(rtPile(_oi)); _o4.setOutPoint(rtPile(_oj)); } catch (_ol) {}
_od = _oc.getFiles("*." + _o8); _od.sort(function (_om, _on) { return parseInt(_om.name.replace(/\D/g, ""), 10) - parseInt(_on.name.replace(/\D/g, ""), 10); });
if (_o9 && !_od.length && _oa !== rtPreset(_o8)) { for (_oe in RT_SUITE) if (RT_SUITE[_oe] === _oa) RT_SUITE[_oe] = null; return rtSuite(_o4, _o5, _o6, _o7, _o8); }
if (_od.length !== _o6) _oh = false;
for (_of = 0; _of < _od.length; _of++) {
if (!_oh || !_o7[_of]) { _od[_of].remove(); continue; }
_og = new File(_o7[_of] + "." + _o8); if (_og.exists) _og.remove(); if (!_od[_of].copy(_og.fsName)) _oh = false; _od[_of].remove();
}
_oc.remove(); return _oh;
} catch (_oo) { return false; }
}
function rtPhotoPng(_op) {
var _oq = app.project.activeSequence; if (rtSuite(_oq, Number(_oq.getPlayerPosition().ticks), 1, [_op], "png")) return;
var _or = new File(_op).fsName, _os = new File(_or + ".png"), _ot = [_or, _or + ".png", _op], _ou, _ov, _ow, _ox, _oy; if (_os.exists) _os.remove(); app.enableQE();
for (_ou = 0; _ou < _ot.length; _ou++) {
try { var _oz = qe.project.getActiveSequence(); _oz.exportFramePNG(_oz.CTI.timecode, _ot[_ou]); } catch (_p0) { if (_ou === _ot.length - 1) throw _p0; }
for (_ov = 0; _ov < 8; _ov++) {
if (_os.exists && _os.length > 0) return;
_ox = [_or, _or + ".png.png"]; for (_ow = 0; _ow < 2; _ow++) { _oy = new File(_ox[_ow]); if (_oy.exists && _oy.length > 0 && _oy.rename(decodeURI(_os.name))) return; }
$.sleep(60);
}
}
throw new Error("Premiere n'a pas écrit l'image dans " + _os.parent.fsName);
}
function rtImages(_p1, _p2) {
var _p3 = app.project.activeSequence, _p4 = null, _p5 = [];
function _p6() { for (var _pf = 0; _pf < _p5.length; _pf++) _p5[_pf].disabled = false; if (_p4 !== null) _p3.setPlayerPosition(String(_p4)); }
try {
var _p7 = eval("(" + rtInfo("", _p2) + ")"); if (_p7.err) return "ERR:" + _p7.err; if (!_p7.coupe) { if (_p7.sousPiste < 0) return "ERR:pas de plan"; _p7.coupe = _p7.pos; }
for (var _p8 = rtParNom(_p3, ["RED "]), _p9 = _p8.length - 1; _p9 >= 0; _p9--) { var _pa = _p8[_p9].c; if (rtEstRed(_pa) && !_pa.disabled && Math.abs(Number(_pa.start.ticks) - Number(_p7.coupe)) < RT_TICKS * 20) { _pa.disabled = true; _p5.push(_pa); } }
app.enableQE(); _p4 = _p3.getPlayerPosition().ticks;
var _pb = Number(_p3.timebase), _pc = Number(_p7.coupe);
var _pd = [_pc - _pb * Math.max(1, Math.min(Math.round(_p7.fps * .28), _p7.avant - 1)), _pc + _pb * Math.max(0, Math.min(Math.round(_p7.fps * .8), _p7.apres - 2))];
if (_p7.avant < 1) _pd[0] = _pd[1];
for (var _pe = 0; _pe < 2; _pe++) { _p3.setPlayerPosition(String(Math.round(_pd[_pe]))); lumPhoto(_p1 + "/red-apercu-" + (_pe ? "b" : "a"), true); }
_p6();
return "OK";
} catch (_pg) { _p6(); return "ERR:" + _pg.toString(); }
}
var CO_NOM = "COLORI RED", CO_LUM = "AE.ADBE Lumetri", CO_CDL = "AE.ADBE AEASCCDL";
var CO_MARQUE = 37;
var CO_BASE = "COLORI 709";
function coEstBase(_ph) { return _ph.name.indexOf(CO_BASE) === 0 && rtAdj(_ph); }
function coEstStyle(_pi) { return _pi.name.indexOf(CO_NOM) === 0 && rtAdj(_pi); }
function coNotre(_pj) {
for (var _pk = 0; _pk < _pj.components.numItems; _pk++) { var _pl = _pj.components[_pk]; if (_pl.matchName !== CO_LUM) continue; try { if (Math.abs(Number(_pl.properties[113].getValue()) - CO_MARQUE) < 0.01) return _pl; } catch (_pm) {} }
return null;
}
function coPlan(_pn, _po) { var _pp = app.project.activeSequence.videoTracks[_pn]; if (!_pp) return null; for (var _pq = 0; _pq < _pp.clips.numItems; _pq++) if (String(_pp.clips[_pq].start.ticks) === String(_po)) return _pp.clips[_pq]; return null; }
function coQe(_pr, _ps) { app.enableQE(); var _pt = qe.project.getActiveSequence().getVideoTrackAt(_pr); for (var _pu = 0; _pu < _pt.numItems; _pu++) { var _pv = _pt.getItemAt(_pu); if (_pv && _pv.type === "Clip" && String(_pv.start.ticks) === String(_ps)) return _pv; } return null; }
function coEffet(_pw) { app.enableQE(); var _px = qe.project.getVideoEffectList(), _py, _pz; for (_pz = 0; _pz < _pw.length; _pz++) for (_py = 0; _py < _px.length; _py++) if ((typeof _px[_py] === "string" ? _px[_py] : _px[_py].name) === _pw[_pz]) return _pw[_pz]; return null; }
function coFilme(_q0) {
if (rtAdj(_q0) || rtOff(_q0) || rtEstRed(_q0) || lumEst(_q0) || poEst(_q0)) return false;
try { var _q1 = _q0.projectItem; if (!_q1) return false; return _q1.isSequence() || _q1.getMediaPath() !== ""; } catch (_q2) { return false; }
}
function coListe(_q3) {
try {
var _q4 = app.project.activeSequence; if (!_q4) return rtJson({ err: "Ouvre une séquence d'abord." });
var _q5 = [], _q6, _q7, _q8 = 0, _q9 = null, _qa = null;
for (_q6 = 0; _q6 < _q4.videoTracks.numTracks; _q6++) {
var _qb = _q4.videoTracks[_q6];
for (_q7 = 0; _q7 < _qb.clips.numItems; _q7++) {
var _qc = _qb.clips[_q7]; if (coEstStyle(_qc)) { _q9 = _qc.name; continue; } if (coEstBase(_qc)) { _qa = Math.round(_qc.components[0].properties[0].getValue()); continue; }
if (!coFilme(_qc)) continue; if (Number(_qc.end.ticks) > _q8) _q8 = Number(_qc.end.ticks);
if (_qb.isMuted() || _qb.isLocked() || (_q3 && !_qc.isSelected())) continue;
_q5.push({ p: _q6, s: String(_qc.start.ticks), e: String(_qc.end.ticks), nom: _qc.name, m: _qc.projectItem.nodeId, fait: coNotre(_qc) ? true : false });
}
}
_q5.sort(function (_qd, _qe) { return Number(_qd.s) - Number(_qe.s) || _qd.p - _qe.p; });
return rtJson({ id: _q4.sequenceID, nom: _q4.name, w: Number(_q4.frameSizeHorizontal), h: Number(_q4.frameSizeVertical), pos: String(_q4.getPlayerPosition().ticks), fin: String(_q8), style: _q9, base: _qa, modele: rtModele(_q4) ? true : false, plans: _q5 });
} catch (_qf) { return rtJson({ err: _qf.toString() + " (ligne " + _qf.line + ")" }); }
}
var CO_LU = {};
function coEgal(_qg, _qh) { return typeof _qg === "number" && typeof _qh === "number" ? Math.abs(_qg - _qh) <= 0.00002 * Math.max(1, Math.abs(_qh)) : _qg === _qh; }
function coNote(_qi, _qj, _qk) {
for (var _ql = 0; _ql < _qj.length; _ql++) {
var _qm = _qi.properties[_qj[_ql][0]], _qn = _qi.matchName + "|" + _qj[_ql][0] + "|" + _qj[_ql][1], _qo; try { _qo = _qm.getValue(); } catch (_qp) { _qo = undefined; }
if (coEgal(_qo, _qj[_ql][1]) || (CO_LU[_qn] !== undefined && coEgal(_qo, CO_LU[_qn]))) continue; _qk.push([_qm, _qj[_ql][1], _qn, _qo]);
}
}
function coEcrisTout(_qq, _qr) {
for (var _qs = 0; _qs < _qq.length; _qs++) {
_qq[_qs][0].setValue(_qq[_qs][1], _qr && _qs === _qq.length - 1 ? true : false);
try { var _qt = _qq[_qs][0].getValue(); if (typeof _qt === "number" && !coEgal(_qt, _qq[_qs][1]) && !coEgal(_qt, _qq[_qs][3]) && Math.abs(_qt - _qq[_qs][1]) <= 0.51) CO_LU[_qq[_qs][2]] = _qt; } catch (_qu) {}
}
return _qq.length;
}
function coEcrit(_qv, _qw, _qx, _qy, _qz) {
var _r0 = coNotre(_qv);
if (!_r0) {
var _r1 = _qv.components.numItems, _r2 = coEffet(["Couleur Lumetri", "Lumetri Color"]), _r3 = coQe(_qw, _qx);
if (!_r2 || !_r3) return "ERR:Effet Couleur Lumetri introuvable.";
_r3.addVideoEffect(qe.project.getVideoEffectByName(_r2));
if (_qv.components.numItems !== _r1 + 1 || _qv.components[2].matchName !== CO_LUM) return "ERR:Effet non posé.";
_r0 = _qv.components[2]; _r0.properties[113].setValue(CO_MARQUE, false);
if (!coNotre(_qv)) return "ERR:Effet non reconnu.";
}
var _r4 = _qz || []; coNote(_r0, _qy, _r4); if (!_qz) coEcrisTout(_r4, false);
return "OK";
}
function coRegles(_r5, _r6) {
try {
var _r7 = app.project.activeSequence, _r8 = [], _r9 = 0, _ra = "", _rb, _rc, _rd; if (!_r7 || _r7.sequenceID !== _r5) return "ERR:La séquence a changé.";
for (_rb = 0; _rb < _r6.length; _rb++) { _rc = coPlan(_r6[_rb][0], _r6[_rb][1]); _rd = _rc ? coEcrit(_rc, _r6[_rb][0], _r6[_rb][1], _r6[_rb][2], _r8) : "ERR:Plan introuvable."; if (_rd === "OK") _r9++; else _ra = _rd; }
coEcrisTout(_r8, true); return _r9 || !_ra ? "OK:" + _r9 : _ra;
} catch (_re) { return "ERR:" + _re.toString(); }
}
function coRegle(_rf, _rg, _rh, _ri) {
try { var _rj = app.project.activeSequence; if (!_rj || _rj.sequenceID !== _rf) return "ERR:La séquence a changé."; var _rk = coPlan(_rg, _rh); if (!_rk) return "ERR:Plan introuvable."; return coEcrit(_rk, _rg, _rh, _ri); } catch (_rl) { return "ERR:" + _rl.toString(); }
}
function coRendu(_rm, _rn, _ro, _rp, _rq) {
var _rr = app.project.activeSequence, _rs = [], _rt = "OK";
try {
if (!_rr || _rr.sequenceID !== _rm) return "ERR:La séquence a changé."; var _ru = coPlan(_rn, _ro); if (!_ru) return "ERR:Plan introuvable.";
if (_rp) { _rt = coEcrit(_ru, _rn, _ro, _rp); if (_rt !== "OK") return _rt; }
var _rv = Number(_rr.timebase), _rw = Number(_ru.start.ticks) + Math.floor((Number(_ru.end.ticks) - Number(_ru.start.ticks)) / _rv / 2) * _rv;
for (var _rx = _rn + 1; _rx < _rr.videoTracks.numTracks; _rx++) for (var _ry = 0; _ry < _rr.videoTracks[_rx].clips.numItems; _ry++) { var _rz = _rr.videoTracks[_rx].clips[_ry]; if (Number(_rz.start.ticks) <= _rw && Number(_rz.end.ticks) > _rw && !rtOff(_rz) && !coEstBase(_rz)) { _rz.disabled = true; _rs.push(_rz); } }
app.enableQE(); _rr.setPlayerPosition(String(_rw)); rtPhotoPng(_rq);
} catch (_s1) { _rt = "ERR:" + _s1.toString(); }
for (var _s0 = 0; _s0 < _rs.length; _s0++) try { _rs[_s0].disabled = false; } catch (_s2) {}
return _rt;
}
function coImage(_s3) {
var _s4 = app.project.activeSequence, _s5 = [], _s6 = "OK", _s7, _s8; if (!_s4) return "ERR:Ouvre une séquence d'abord.";
try {
for (_s7 = 0; _s7 < _s4.videoTracks.numTracks; _s7++) for (_s8 = 0; _s8 < _s4.videoTracks[_s7].clips.numItems; _s8++) { var _s9 = _s4.videoTracks[_s7].clips[_s8]; if (coEstStyle(_s9) && !rtOff(_s9)) { _s9.disabled = true; _s5.push(_s9); } }
lumPhoto(_s3);
} catch (_sa) { _s6 = "ERR:" + _sa.toString(); }
for (_s8 = 0; _s8 < _s5.length; _s8++) try { _s5[_s8].disabled = false; } catch (_sb) {}
return _s6;
}
function coPos() { try { var _sc = app.project.activeSequence; return _sc ? "OK:" + _sc.sequenceID + "|" + _sc.getPlayerPosition().ticks : "NON"; } catch (_sd) { return "NON"; } }
function coVue(_se) { try { var _sf = app.project.activeSequence; if (!_sf) return "NON"; app.enableQE(); lumPhoto(_se); var _sg = coTrouveStyle(_sf), _sh = Number(_sf.getPlayerPosition().ticks); return "OK:" + (_sg && !rtOff(_sg.c) && !_sf.videoTracks[_sg.p].isMuted() && Number(_sg.c.start.ticks) <= _sh && Number(_sg.c.end.ticks) > _sh ? 1 : 0); } catch (_si) { return "ERR:" + _si.toString(); } }
function coVa(_sj) { try { app.project.activeSequence.setPlayerPosition(String(_sj)); return "OK"; } catch (_sk) { return "ERR:" + _sk.toString(); } }
function coEnleve(_sl) {
try {
var _sm = app.project.activeSequence, _sn = 0, _so = 0, _sp, _sq, _sr; if (!_sm) return "ERR:Ouvre une séquence d'abord.";
for (_sp = 0; _sp < _sm.videoTracks.numTracks; _sp++) for (_sq = 0; _sq < _sm.videoTracks[_sp].clips.numItems; _sq++) {
var _ss = _sm.videoTracks[_sp].clips[_sq], _st; if (rtAdj(_ss) || (_sl && !_ss.isSelected())) continue; _st = coNotre(_ss); if (!_st) continue;
var _su = -1; for (_sr = 0; _sr < _ss.components.numItems; _sr++) if (_ss.components[_sr].matchName === CO_LUM) { _su++; var _sv = _ss.components[_sr]; if (Math.abs(Number(_sv.properties[113].getValue()) - CO_MARQUE) < 0.01) break; }
var _sw = coQe(_sp, _ss.start.ticks), _sx = -1, _sy = _ss.components.numItems;
for (_sr = 0; _sw && _sr < _sw.numComponents; _sr++) { var _sz = _sw.getComponentAt(_sr); if (_sz && /Lumetri/.test(String(_sz.name))) { _sx++; if (_sx === _su) { try { _sz.remove(); } catch (_t1) {} break; } } }
if (_ss.components.numItems < _sy && !coNotre(_ss)) { _sn++; continue; }
_st = coNotre(_ss); if (_st) { var _t0 = [14, 15, 19, 20, 21, 22, 24]; for (_sr = 0; _sr < _t0.length; _sr++) _st.properties[_t0[_sr]].setValue(0, false); _so++; }
}
return "OK:" + _sn + "/" + _so;
} catch (_t2) { return "ERR:" + _t2.toString() + " (ligne " + _t2.line + ")"; }
}
function coVoir(_t3) {
try { var _t4 = app.project.activeSequence, _t5 = 0; for (var _t6 = 0; _t6 < _t4.videoTracks.numTracks; _t6++) for (var _t7 = 0; _t7 < _t4.videoTracks[_t6].clips.numItems; _t7++) { var _t8 = _t4.videoTracks[_t6].clips[_t7]; if (coEstStyle(_t8)) { _t8.disabled = !_t3; _t5++; } } return "OK:" + _t5; } catch (_t9) { return "ERR:" + _t9.toString(); }
}
function coLutCherche() { try { var _ta = [Folder.myDocuments.fsName + "/LUT RED", Folder.desktop.fsName + "/Ressources/LUT conversion panasonic"], _tb, _tc; for (_tb = 0; _tb < _ta.length; _tb++) { var _td = new Folder(_ta[_tb]).getFiles("*.cube"), _te = null; for (_tc = 0; _td && _tc < _td.length; _tc++) if (!/^\._/.test(_td[_tc].name) && /v-?709/i.test(decodeURI(_td[_tc].name)) && !_te) _te = _td[_tc]; if (_te) return "OK:" + _te.fsName; } return "OK:"; } catch (_tf) { return "OK:"; } }
function coBaseModele(_tg) { var _th = rtDossier(false); if (!_th) return null; for (var _ti = 0; _ti < _th.children.numItems; _ti++) if (_th.children[_ti].name === _tg) return _th.children[_ti]; return null; }
function coBasePret(_tj) { return coBaseModele(_tj) ? "OK:1" : "OK:0"; }
function coBaseImport(_tk, _tl) {
var _tm = app.project.activeSequence.sequenceID;
try {
var _tn = rtDossier(true); app.project.importFiles([_tk], true, _tn, false);
function _to(_tr) { for (var _ts = _tr.children.numItems - 1; _ts >= 0; _ts--) { var _tt = _tr.children[_ts]; if (_tt.type === 2) _to(_tt); else if (_tt.isSequence() && _tt.name === "RED_TMP") { for (var _tu = app.project.sequences.numSequences - 1; _tu >= 0; _tu--) if (app.project.sequences[_tu].projectItem.nodeId === _tt.nodeId) { app.project.deleteSequence(app.project.sequences[_tu]); break; } } else if (_tt.name === _tl && _tr !== _tn) _tt.moveBin(_tn); } }
_to(_tn); var _tp = app.project.rootItem; for (var _tq = _tp.children.numItems - 1; _tq >= 0; _tq--) if (_tp.children[_tq].name === _tl) _tp.children[_tq].moveBin(_tn);
rtRetour(_tm); return coBaseModele(_tl) ? "OK" : "ERR:Calque 709 introuvable après import.";
} catch (_tv) { rtRetour(_tm); return "ERR:" + _tv.toString() + " (ligne " + _tv.line + ")"; }
}
function coTrouveBase(_tw) { for (var _tx = 0; _tx < _tw.videoTracks.numTracks; _tx++) for (var _ty = 0; _ty < _tw.videoTracks[_tx].clips.numItems; _ty++) if (coEstBase(_tw.videoTracks[_tx].clips[_ty])) return { c: _tw.videoTracks[_tx].clips[_ty], p: _tx }; return null; }
function coBase(_tz) {
var _u0 = null;
try {
var _u1 = app.project.activeSequence, _u2, _u3, _u4; if (!_u1 || _u1.sequenceID !== _tz.id) return "ERR:La séquence a changé."; var _u5 = coTrouveBase(_u1), _u6 = _u5 ? _u5.c : null, _u7 = Number(_u1.timebase), _u8 = Number(_tz.fin), _u9 = _u5 ? _u5.p : -1;
if (_tz.nom && (!_u6 || _u6.projectItem.name !== _tz.nom)) {
var _ua = coBaseModele(_tz.nom), _ub = -1; if (!_ua) return "ERR:Calque 709 absent."; if (!(_u8 > 0)) return "ERR:La séquence est vide.";
if (_u6) { _u6.remove(false, false); _u6 = null; }
else {
for (_u3 = 0; _u3 < _u1.videoTracks.numTracks; _u3++) for (_u2 = 0; _u2 < _u1.videoTracks[_u3].clips.numItems; _u2++) { _u4 = _u1.videoTracks[_u3].clips[_u2]; if (coFilme(_u4) && !/\.(png|psd|ai|tif|tiff|jpg|jpeg|gif|mogrt)$/i.test(_u4.projectItem.getMediaPath())) _ub = _u3; }
if (_ub < 0) return "ERR:Aucun plan filmé dans cette séquence."; _u9 = _ub + 1;
if (_u9 >= _u1.videoTracks.numTracks || _u1.videoTracks[_u9].clips.numItems || _u1.videoTracks[_u9].isLocked() || _u1.videoTracks[_u9].isMuted()) { var _uc = _u1.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _u9, 0); if (_u1.videoTracks.numTracks <= _uc || _u1.videoTracks[_u9].clips.numItems) return "ERR:Libère la piste vidéo juste au-dessus de tes plans."; }
}
_ua.setInPoint(0, 4); _ua.setOutPoint(_u8 / RT_TICKS, 4); _u1.videoTracks[_u9].overwriteClip(_ua, rtT(0)); for (_u2 = 0; _u2 < _u1.videoTracks[_u9].clips.numItems; _u2++) if (_u1.videoTracks[_u9].clips[_u2].projectItem.name === _tz.nom) _u6 = _u1.videoTracks[_u9].clips[_u2]; if (!_u6) return "ERR:Calque non posé."; _u0 = _u6; _u6.name = CO_BASE + " " + _tz.lut;
}
if (!_u6) return "ERR:Pose d'abord la base 709."; if (_u8 > 0 && Math.abs(Number(_u6.end.ticks) - _u8) > _u7 / 2) _u6.end = rtT(_u8);
var _ud = []; coNote(_u6.components[0], [[0, _tz.dose]], _ud); coEcrisTout(_ud, true); if (rtOff(_u6)) _u6.disabled = false; return "OK:" + (_u0 ? 1 : 0);
} catch (_ue) { try { if (_u0) _u0.remove(false, false); } catch (_uf) {} return "ERR:" + _ue.toString() + " (ligne " + _ue.line + ")"; }
}
function coBaseEnleve() { try { var _ug = app.project.activeSequence, _uh = 0, _ui; while (_uh < 5000 && (_ui = coTrouveBase(_ug))) { _ui.c.remove(false, false); _uh++; } return "OK:" + _uh; } catch (_uj) { return "ERR:" + _uj.toString(); } }
function coTrouveStyle(_uk) { for (var _ul = _uk.videoTracks.numTracks - 1; _ul >= 0; _ul--) for (var _um = 0; _um < _uk.videoTracks[_ul].clips.numItems; _um++) if (coEstStyle(_uk.videoTracks[_ul].clips[_um])) return { c: _uk.videoTracks[_ul].clips[_um], p: _ul }; return null; }
function coStyleEnleve() { try { var _un = app.project.activeSequence, _uo = 0, _up; while (_uo < 5000 && (_up = coTrouveStyle(_un))) { _up.c.remove(false, false); _uo++; } return "OK:" + _uo; } catch (_uq) { return "ERR:" + _uq.toString(); } }
function coTrouveFx(_ur, _us) {
for (var _ut = 0; _ut < _ur.components.numItems; _ut++) { var _uu = _ur.components[_ut]; if (_uu.matchName !== _us.m) continue; if (!_us.sel || Math.abs(Number(_uu.properties[_us.sel[0]].getValue()) - _us.sel[1]) < 1) return { k: _uu, i: _ut }; }
return null;
}
function coPoseFx(_uv, _uw, _ux) {
var _uy = _uv.components.numItems, _uz = coQe(_uw, _uv.start.ticks); if (!_uz) return null; _uz.addVideoEffect(qe.project.getVideoEffectByName(_ux)); return _uv.components.numItems === _uy + 1 ? _uv.components[2] : null;
}
function coNoteFx(_v0, _v1, _v2) {
var _v3, _v4 = []; for (_v3 = 0; _v3 < _v1.v.length; _v3++) if (_v1.on || _v1.v[_v3][1] === 0) _v4.push(_v1.v[_v3]); coNote(_v0, _v4, _v2); if (!_v1.coul || !_v1.on) return;
var _v5 = _v0.properties[_v1.coul[0]], _v6 = _v0.matchName + "|coul|" + _v1.coul.join(), _v7 = null; try { _v7 = String(_v5.getColorValue()); } catch (_v8) {}
if (_v7 !== null && (_v7 === "255," + _v1.coul.slice(1).join() || _v7 === CO_LU[_v6])) return; _v5.setColorValue(255, _v1.coul[1], _v1.coul[2], _v1.coul[3], false); try { CO_LU[_v6] = String(_v5.getColorValue()); } catch (_v9) {}
}
function coStyle(_va) {
var _vb = null, _vc = null;
try {
var _vd = app.project.activeSequence, _ve, _vf, _vg, _vh; if (!_vd || _vd.sequenceID !== _va.id) return "ERR:La séquence a changé.";
_ve = Number(_vd.timebase); var _vi = coTrouveStyle(_vd), _vj = _vi ? _vi.c : null, _vk = _va.fx || [], _vl = _vi ? _vi.p : -1, _vm = 0, _vn = Number(_va.fin), _vo = [], _vp, _vq;
if (_vj) {
var _vr = 1e9, _vs = false;
for (_vf = 0; _vf < _vk.length; _vf++) { _vq = coTrouveFx(_vj, _vk[_vf]); if (_vq) { if (_vq.i > _vr) _vs = true; _vr = _vq.i; } }
for (_vf = 0; _vf < _vk.length; _vf++) if (_vk[_vf].on && !coTrouveFx(_vj, _vk[_vf])) { if (_vk[_vf].avant) _vs = true; for (_vg = _vf + 1; _vg < _vk.length; _vg++) if (coTrouveFx(_vj, _vk[_vg])) _vs = true; }
if (_vs) { _vc = { d: Number(_vj.start.ticks), f: Number(_vj.end.ticks) }; if (_vd.videoTracks[_vl].isLocked()) return "ERR:La piste du style est verrouillée."; }
}
if (_va.vite && (!_vj || _vc)) return "ERR:relire";
if (!_vj || _vc) {
var _vt = rtModele(_vd), _vu = [coEffet(["ASC CDL"]), coEffet(["Couleur Lumetri", "Lumetri Color"])], _vv = -1;
if (!_vt) return "ERR:Calque modèle absent."; if (!_vu[0] || !_vu[1]) return "ERR:Effet couleur introuvable dans ce Premiere."; if (!(_vn > 0)) return "ERR:La séquence est vide.";
if (_vc) { _vm = _vc.d; _vn = _vc.f; _vj.remove(false, false); }
else {
for (_vh = 0; _vh < _vd.videoTracks.numTracks; _vh++) if (_vd.videoTracks[_vh].clips.numItems) _vv = _vh;
for (_vh = _vv + 1; _vh < _vd.videoTracks.numTracks && _vl < 0; _vh++) if (!_vd.videoTracks[_vh].isLocked() && !_vd.videoTracks[_vh].isMuted()) _vl = _vh;
if (_vl < 0) { var _vw = _vd.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _vw, 0); if (_vd.videoTracks.numTracks <= _vw) return "ERR:Ajoute une piste vidéo en haut."; _vl = _vw; }
}
_vt.setInPoint(0, 4); _vt.setOutPoint((_vn - _vm) / RT_TICKS, 4); _vd.videoTracks[_vl].overwriteClip(_vt, rtT(_vm)); _vj = null;
for (_vf = 0; _vf < _vd.videoTracks[_vl].clips.numItems; _vf++) if (Math.abs(Number(_vd.videoTracks[_vl].clips[_vf].start.ticks) - _vm) < _ve / 2) _vj = _vd.videoTracks[_vl].clips[_vf];
if (!_vj) return "ERR:Calque non posé."; _vb = _vj;
if (Math.abs(Number(_vj.end.ticks) - _vn) > _ve / 2) _vj.end = rtT(_vn);
_vj.name = CO_NOM;
for (_vf = 0; _vf < _vk.length; _vf++) if (_vk[_vf].avant && _vk[_vf].on) { _vp = coEffet(_vk[_vf].noms); if (_vp) coPoseFx(_vj, _vl, _vp); }
if (!coPoseFx(_vj, _vl, _vu[0]) || !coPoseFx(_vj, _vl, _vu[1])) { _vj.remove(false, false); return "ERR:Effets du style non posés."; }
}
for (_vf = 0; _vf < _vk.length; _vf++) if (_vk[_vf].on && !coTrouveFx(_vj, _vk[_vf])) {
_vp = coEffet(_vk[_vf].noms); _vg = _vp ? coPoseFx(_vj, _vl, _vp) : null; if (!_vg) { _vo.push(_vk[_vf].k); continue; } if (_vk[_vf].sel) _vg.properties[_vk[_vf].sel[0]].setValue(_vk[_vf].sel[1], false);
}
var _vx = null, _vy = null, _vz = []; for (_vg = 0; _vg < _vj.components.numItems; _vg++) { if (_vj.components[_vg].matchName === CO_CDL) _vx = _vj.components[_vg]; if (_vj.components[_vg].matchName === CO_LUM) _vy = _vj.components[_vg]; }
if (!_vx || !_vy) { if (_vb) _vb.remove(false, false); return "ERR:Effets du style introuvables."; }
for (_vf = 0; _vf < _va.cdl.length; _vf++) coNote(_vx, [[_vf, _va.cdl[_vf]]], _vz);
coNote(_vy, _va.lum, _vz);
for (_vf = 0; _vf < _vk.length; _vf++) if (_vq = coTrouveFx(_vj, _vk[_vf])) coNoteFx(_vq.k, _vk[_vf], _vz);
coNote(_vj.components[0], [[0, _va.force]], _vz); coEcrisTout(_vz, true); if (_vj.name !== _va.nom) _vj.name = _va.nom; if (rtOff(_vj)) _vj.disabled = false;
return "OK:" + Math.round(Number(_vj.end.ticks) / _ve) + "/" + Math.round(Number(_va.fin) / _ve) + "/" + _vo.join(",");
} catch (_w0) { try { if (_vb) _vb.remove(false, false); } catch (_w1) {} return "ERR:" + _w0.toString() + " (ligne " + _w0.line + ")"; }
}
var SFX_NOM = "SFX · ";
function sfxItem(_w2) {
var _w3 = app.project.rootItem, _w4 = null, _w5, _w6 = new File(_w2).fsName; for (_w5 = 0; _w5 < _w3.children.numItems; _w5++) if (_w3.children[_w5].name === "RED SFX" && _w3.children[_w5].type === 2) _w4 = _w3.children[_w5];
if (!_w4) _w4 = _w3.createBin("RED SFX");
function _w7() { for (var _w9 = _w4.children.numItems - 1; _w9 >= 0; _w9--) try { if (rtMeme(_w4.children[_w9].getMediaPath(), _w6)) return _w4.children[_w9]; } catch (_wa) {} return null; }
var _w8 = _w7(); if (_w8) return _w8; if (!new File(_w2).exists) return null; app.project.importFiles([_w6], true, _w4, false); return _w7();
}
function sfxTrouve(_wb, _wc, _wd) { if (_wc >= _wb.audioTracks.numTracks) return null; var _we = _wb.audioTracks[_wc].clips; for (var _wf = 0; _wf < _we.numItems; _wf++) if (String(_we[_wf].start.ticks) === String(_wd) && _we[_wf].name.indexOf(SFX_NOM) === 0) return _we[_wf]; return null; }
function sfxPose(_wg) {
var _wh = null;
try {
var _wi = app.project.activeSequence, _wj, _wk; if (!_wi) return "ERR:Ouvre une séquence d'abord."; if (_wg.seq && _wg.seq !== _wi.sequenceID) return "ERR:La séquence a changé.";
var _wl = sfxItem(_wg.f); if (!_wl) return "ERR:Son introuvable : " + _wg.nom;
var _wm = Number(_wi.timebase), _wn = RT_TICKS, _wo = Number(_wg.cible), _wp = _wo - _wg.pic / _wg.v * _wn, _wq = 0; if (_wp < 0) { _wq = -_wp / _wn * _wg.v; _wp = 0; }
_wp = Math.round(_wp / _wm) * _wm; var _wr = _wp + (_wg.fin - _wq) / _wg.v * _wn, _ws = _wm * 4, _wt = _wp + (_wg.duree - _wq) * _wn; if (_wr - _wp < _wm * 2) return "ERR:Son trop court à cet endroit.";
var _wu = _wg.ancien ? sfxTrouve(_wi, _wg.ancien.piste, _wg.ancien.start) : null, _wv = _wu ? _wg.ancien.piste : -1; if (_wg.ancien && !_wu) return "ERR:Ce son a été déplacé ou enlevé : repose-le."; if (_wu) _wu.remove(false, false);
function _ww(_x6) { var _x7 = _wi.audioTracks[_x6]; try { if (_x7.isLocked() || _x7.isMuted()) return false; } catch (_x9) {} for (var _x8 = 0; _x8 < _x7.clips.numItems; _x8++) if (Number(_x7.clips[_x8].start.ticks) < Math.max(_wr, _wt) + _ws && Number(_x7.clips[_x8].end.ticks) > _wp - _ws) return false; return true; }
var _wx = _wv >= 0 && _ww(_wv) ? _wv : -1; for (_wk = 1; _wk < _wi.audioTracks.numTracks && _wx < 0; _wk++) if (_ww(_wk)) _wx = _wk;
app.enableQE(); if (_wx < 0) { var _wy = _wi.audioTracks.numTracks; qe.project.getActiveSequence().addTracks(0, 0, 1, 1, _wy); if (_wi.audioTracks.numTracks <= _wy) return "ERR:Ajoute une piste audio libre."; _wx = _wy; }
_wl.setInPoint(_wq, 4); _wl.setOutPoint(_wg.duree, 4); var _wz = _wi.audioTracks[_wx]; _wz.overwriteClip(_wl, rtT(_wp));
for (_wj = 0; _wj < _wz.clips.numItems; _wj++) if (Math.abs(Number(_wz.clips[_wj].start.ticks) - _wp) < _wm / 2) _wh = _wz.clips[_wj]; if (!_wh) return "ERR:Son non posé.";
_wh.name = SFX_NOM + _wg.nom; var _x0 = 1;
if (Math.abs(_wg.v - 1) > 0.004) {
var _x1 = qe.project.getActiveSequence().getAudioTrackAt(_wx), _x2 = null; for (_wj = 0; _wj < _x1.numItems; _wj++) { var _x3 = _x1.getItemAt(_wj); if (_x3 && _x3.type === "Clip" && String(_x3.start.ticks) === String(_wh.start.ticks)) _x2 = _x3; }
if (_x2) _x2.setSpeed(_wg.v, "", false, _wg.ton === true, false);
for (_wj = 0; _wj < _wz.clips.numItems; _wj++) if (Math.abs(Number(_wz.clips[_wj].start.ticks) - _wp) < _wm / 2) _wh = _wz.clips[_wj];
_x0 = Number(_wh.getSpeed()) || 1; if (Math.abs(_x0 - 1) < 0.004 && _x2) _x0 = _wg.v;
}
_wh.end = rtT(Number(_wh.start.ticks) + Math.max(_wm, Math.round((_wg.fin - _wq) / _x0 * _wn / _wm) * _wm));
var _x4 = _wo - (Number(_wh.start.ticks) + (_wg.pic - _wq) / _x0 * _wn); if (!_wq && Math.abs(_x4) > _wm / 2 && Math.abs(_x4) < _ws) { var _x5 = new Time(); _x5.ticks = String(Math.round(_x4 / _wm) * _wm); _wh.move(_x5); }
_wh.components[0].properties[1].setValue(Math.pow(10, (Math.min(15, _wg.db) - 15) / 20), true);
return "OK:" + _wx + "/" + _wh.start.ticks + "/" + Math.round((Number(_wh.start.ticks) + (_wg.pic - _wq) / _x0 * _wn - _wo) / _wn * 1000) + "/" + Math.round(_x0 * 100);
} catch (_xa) { try { if (_wh) _wh.remove(false, false); } catch (_xb) {} return "ERR:" + _xa.toString() + " (ligne " + _xa.line + ")"; }
}
function sfxEnleve(_xc) {
try {
var _xd = app.project.activeSequence, _xe = 0, _xf, _xg, _xh; if (!_xd) return "ERR:Ouvre une séquence d'abord.";
if (_xc) { for (_xf = 0; _xf < _xc.length; _xf++) { _xh = sfxTrouve(_xd, _xc[_xf][0], _xc[_xf][1]); if (_xh) { _xh.remove(false, false); _xe++; } } return "OK:" + _xe; }
var _xi = Number(_xd.getPlayerPosition().ticks); for (_xg = _xd.audioTracks.numTracks - 1; _xg >= 0 && !_xe; _xg--) for (_xf = 0; _xf < _xd.audioTracks[_xg].clips.numItems; _xf++) { _xh = _xd.audioTracks[_xg].clips[_xf]; if (_xh.name.indexOf(SFX_NOM) === 0 && Number(_xh.start.ticks) <= _xi && Number(_xh.end.ticks) > _xi) { _xh.remove(false, false); _xe++; break; } }
return "OK:" + _xe;
} catch (_xj) { return "ERR:" + _xj.toString(); }
}
var LUM_NOM = "LUMIÈRE ";
function lumEst(_xk) { return _xk.name.indexOf(LUM_NOM) === 0; }
function lumDansPlan(_xl, _xm) {
for (var _xn = _xl.videoTracks.numTracks - 1; _xn >= 0; _xn--) { var _xo = _xl.videoTracks[_xn]; if (_xo.isMuted()) continue; for (var _xp = 0; _xp < _xo.clips.numItems; _xp++) { var _xq = _xo.clips[_xp]; if (Number(_xq.start.ticks) <= _xm && Number(_xq.end.ticks) > _xm && !lumEst(_xq) && coFilme(_xq)) return { c: _xq, p: _xn }; } }
return null;
}
function lumFiche(_xr, _xs, _xt) { return { p: _xt, s: String(_xs.start.ticks), e: String(_xs.end.ticks), nom: _xs.name }; }
function rtChoisi(_xu, _xv) { try { var _xw = _xu.getSelection(), _xx; if (!_xw) return true; for (_xx = 0; _xx < _xw.length; _xx++) if (_xw[_xx] && _xv(_xw[_xx])) return true; return false; } catch (_xy) { return true; } }
function lumPlan(_xz) {
try {
var _y0 = app.project.activeSequence; if (!_y0) return rtJson({ err: "Ouvre une séquence d'abord." });
var _y1 = Number(_y0.getPlayerPosition().ticks), _y2 = [], _y3, _y4, _y5, _y6 = null, _y7 = 0, _y8 = null, _y9 = "", _ya = _y0.videoTracks, _yb = _ya.numTracks, _yc, _yd, _ye, _yf = _xz || rtChoisi(_y0, lumEst);
for (_y3 = 0; _y3 < _yb; _y3++) {
_yc = _ya[_y3].clips; _yd = _yc.numItems; if (!_yd) continue; _ye = _ya[_y3].isMuted();
for (_y4 = 0; _y4 < _yd; _y4++) {
_y5 = _yc[_y4];
if (_yf && _y5.isSelected()) { if (lumEst(_y5)) { _y7++; _y6 = { piste: _y3, start: String(_y5.start.ticks), nom: _y5.name }; } else if (_xz && coFilme(_y5)) _y2.push(lumFiche(_y0, _y5, _y3)); }
if (_xz || Number(_y5.start.ticks) > _y1 || Number(_y5.end.ticks) <= _y1) continue;
if (lumEst(_y5)) { if (!rtOff(_y5)) _y9 += "L"; continue; } if (poEst(_y5)) { if (!rtOff(_y5)) _y9 += "P"; continue; }
if (!_ye && !(_y8 && _y8.p === _y3) && coFilme(_y5)) _y8 = { c: _y5, p: _y3 };
}
}
if (_y8) _y2.push(lumFiche(_y0, _y8.c, _y8.p));
var _yg = ""; try { _yg = new File(rtChemin(app.project.path)).parent.fsName; } catch (_yh) {}
return rtJson({ id: _y0.sequenceID, w: Number(_y0.frameSizeHorizontal), h: Number(_y0.frameSizeVertical), im: Number(_y0.timebase), fps: RT_TICKS / Number(_y0.timebase), pos: String(_y1), dossier: _yg, lum: _y7 === 1 ? _y6 : null, ici: _xz ? null : _y9, plans: _y2 });
} catch (_yi) { return rtJson({ err: _yi.toString() + " (ligne " + _yi.line + ")" }); }
}
var lumJpg = true;
function lumPhoto(_yj, _yk) {
var _yl = app.project.activeSequence; if (rtSuite(_yl, Number(_yl.getPlayerPosition().ticks), 1, [_yj], "jpg", !_yk)) return;
if (lumJpg) { try {
var _ym = new File(_yj).fsName, _yn = new File(_ym + ".jpg"), _yo, _yp = new File(_ym), _yq = qe.project.getActiveSequence(); if (_yn.exists) _yn.remove(); _yq.exportFrameJPEG(_yq.CTI.timecode, _ym);
for (_yo = 0; _yo < 8; _yo++) { if (_yn.exists && _yn.length > 0) return; if (_yp.exists && _yp.length > 0 && _yp.rename(decodeURI(_yn.name))) return; $.sleep(40); }
} catch (_yr) {} lumJpg = false; }
rtPhotoPng(_yj);
}
function lumVue(_ys) { try { if (!app.project.activeSequence) return "NON"; app.enableQE(); lumPhoto(_ys); return "OK"; } catch (_yt) { return "ERR:" + _yt.toString(); } }
function lumPhotos(_yu, _yv, _yw, _yx, _yy) {
var _yz = app.project.activeSequence, _z0 = [], _z1 = "OK", _z2, _z3 = null, _z4, _z5, _z6;
try {
if (!_yz || _yz.sequenceID !== _yu) return "ERR:La séquence a changé."; var _z7 = coPlan(_yv, _yw); if (!_z7) return "ERR:Le plan a bougé, recommence.";
var _z8 = Number(_yz.timebase), _z9 = Number(_z7.start.ticks), _za = _z9 + _yx[0] * _z8, _zb = _z9 + (_yx[_yx.length - 1] + 1) * _z8; _z3 = _yz.getPlayerPosition().ticks;
for (_z4 = _yv + 1; _z4 < _yz.videoTracks.numTracks; _z4++) for (_z5 = 0; _z5 < _yz.videoTracks[_z4].clips.numItems; _z5++) { _z2 = _yz.videoTracks[_z4].clips[_z5]; if (Number(_z2.start.ticks) < _zb && Number(_z2.end.ticks) > _za && !rtOff(_z2) && !coEstBase(_z2)) { _z2.disabled = true; _z0.push(_z2); } }
app.enableQE(); var _zc = _yx[_yx.length - 1] - _yx[0] + 1, _zd = []; for (_z5 = 0; _z5 < _zc; _z5++) _zd.push(null); for (_z5 = 0; _z5 < _yx.length; _z5++) _zd[_yx[_z5] - _yx[0]] = _yy + _yx[_z5];
if (_zc > 3 * _yx.length || !rtSuite(_yz, _za, _zc, _zd, "jpg", true)) for (_z5 = 0; _z5 < _yx.length; _z5++) { _yz.setPlayerPosition(String(_z9 + _yx[_z5] * _z8)); lumPhoto(_yy + _yx[_z5]); }
} catch (_ze) { _z1 = "ERR:" + _ze.toString(); }
for (_z6 = 0; _z6 < _z0.length; _z6++) try { _z0[_z6].disabled = false; } catch (_zf) {}
if (_z3 !== null) try { _yz.setPlayerPosition(String(_z3)); } catch (_zg) {}
return _z1;
}
function lumItem(_zh) {
var _zi = app.project.rootItem, _zj = null, _zk, _zl = new File(_zh).fsName; for (_zk = 0; _zk < _zi.children.numItems; _zk++) if (_zi.children[_zk].name === "RED LUMIÈRES" && _zi.children[_zk].type === 2) _zj = _zi.children[_zk];
if (!_zj) _zj = _zi.createBin("RED LUMIÈRES");
function _zm() { for (var _zo = _zj.children.numItems - 1; _zo >= 0; _zo--) try { if (rtMeme(_zj.children[_zo].getMediaPath(), _zl)) return _zj.children[_zo]; } catch (_zp) {} return null; }
var _zn = _zm(); if (_zn) return _zn; if (!new File(_zh).exists) return null; app.project.importFiles([_zl], true, _zj, false); return _zm();
}
function lumTrouve(_zq, _zr) { if (!_zr || _zr.piste >= _zq.videoTracks.numTracks) return null; var _zs = _zq.videoTracks[_zr.piste].clips; for (var _zt = 0; _zt < _zs.numItems; _zt++) if (String(_zs[_zt].start.ticks) === String(_zr.start) && lumEst(_zs[_zt])) return _zs[_zt]; return null; }
function lumGlow(_zu, _zv, _zw, _zx) {
var _zy = app.project.activeSequence, _zz, _100, _101, _102 = Number(_zv), _103 = Number(_zw), _104, _105; for (_zz = _zu + 1; _zz < _zy.videoTracks.numTracks; _zz++) { _101 = _zy.videoTracks[_zz].clips; var _106 = false; for (_100 = 0; _100 < _101.numItems; _100++) { _104 = _101[_100]; _105 = Math.min(_103, Number(_104.end.ticks)) - Math.max(_102, Number(_104.start.ticks)); if (_105 <= 0) continue; if (_104.name === LUM_NOM + _zx && _105 > (_103 - _102) / 2 && _105 > (Number(_104.end.ticks) - Number(_104.start.ticks)) / 2) return "OK:" + rtJson({ piste: _zz, start: String(_104.start.ticks) }); if (!lumEst(_104) && coFilme(_104) && Math.abs(Number(_104.start.ticks) - _102) < Number(_zy.timebase)) _106 = true; } if (_106) break; } return "OK:null";
}
function lumLa(_107) { return lumTrouve(app.project.activeSequence, _107) ? "OK:1" : "OK:0"; }
function lumPose(_108) {
var _109 = null;
try {
var _10a = app.project.activeSequence, _10b, _10c, _10d; if (!_10a || _10a.sequenceID !== _108.id) return "ERR:La séquence a changé."; var _10e = coPlan(_108.p, _108.s); if (!_10e) return "ERR:Le plan a bougé, recommence.";
var _10f = _108.suite ? poItem(_108.f, true, RT_TICKS / Number(_10a.timebase)) : lumItem(_108.f); if (!_10f) return "ERR:Image de lumière introuvable.";
var _10g = Number(_10a.timebase), _10h = Number(_10e.start.ticks), _10i = Number(_10e.end.ticks), _10j = lumTrouve(_10a, _108.ancien), _10k = _10j ? _108.ancien.piste : -1; if (_10j) _10j.remove(false, false);
_10f.setInPoint(0, 4); _10f.setOutPoint((_10i - _10h - _10g / 4) / RT_TICKS, 4); var _10l = _10i;
function _10m(_10v) { var _10w = _10a.videoTracks[_10v]; if (_10w.isLocked() || _10w.isMuted()) return false; for (var _10x = 0; _10x < _10w.clips.numItems; _10x++) if (Number(_10w.clips[_10x].start.ticks) < Math.max(_10i, _10l) - _10g / 2 && Number(_10w.clips[_10x].end.ticks) > _10h + _10g / 2) return false; return true; }
var _10n = _10k > _108.p && _10m(_10k) ? _10k : -1; for (_10c = _108.p + 1; _10c < _10a.videoTracks.numTracks && _10n < 0; _10c++) if (_10m(_10c)) _10n = _10c;
if (_10n < 0) { app.enableQE(); var _10o = _10a.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _10o, 0); if (_10a.videoTracks.numTracks <= _10o) return "ERR:Ajoute une piste vidéo libre au-dessus."; _10n = _10o; }
var _10p = _10a.videoTracks[_10n]; _10p.overwriteClip(_10f, rtT(_10h)); for (_10d = 0; _10d < _10p.clips.numItems; _10d++) if (Math.abs(Number(_10p.clips[_10d].start.ticks) - _10h) < _10g / 2) _109 = _10p.clips[_10d]; if (!_109) return "ERR:Lumière non posée.";
_109.end = rtT(_10i); if (Math.abs(Number(_109.end.ticks) - _10i) > _10g) { _109.remove(false, false); return "ERR:Longueur refusée par Premiere."; }
_109.name = LUM_NOM + _108.nom; var _10q = _109.components[0], _10r = _109.components[1], _10s = Number(_109.inPoint.ticks);
_10q.properties[1].setValue(22, false); _10r.properties[1].setValue(_108.ech, false); _10r.properties[4].setValue(_108.rot, false);
function _10t(_10y, _10z, _110) { if (_10z.length === 1) { _10y.setValue(_110(_10z[0]), false); return; } _10y.setTimeVarying(true); for (var _111 = 0; _111 < _10z.length; _111++) { var _112 = new Time(); _112.ticks = String(Math.round(_10s + _10z[_111][0] * _10g)); _10y.addKey(_112); _10y.setValueAtKey(_112, _110(_10z[_111]), _111 === _10z.length - 1); } }
_10t(_10q.properties[0], _108.V, function (_113) { return _113[1]; }); _10t(_10r.properties[0], _108.P, function (_114) { return [_114[1], _114[2]]; });
try { var _10u = _10a.getSelection(); for (_10b = 0; _10u && _10b < _10u.length; _10b++) _10u[_10b].setSelected(false, false); _109.setSelected(false, true); } catch (_115) {}
return "OK:" + _10n + "/" + _109.start.ticks;
} catch (_116) { try { if (_109) _109.remove(false, false); } catch (_117) {} return "ERR:" + _116.toString() + " (ligne " + _116.line + ")"; }
}
function lumEnleve() {
try {
var _118 = app.project.activeSequence, _119 = 0, _11a, _11b, _11c; if (!_118) return "ERR:Ouvre une séquence d'abord."; var _11d = Number(_118.getPlayerPosition().ticks);
for (_11a = _118.videoTracks.numTracks - 1; _11a >= 0; _11a--) for (_11b = _118.videoTracks[_11a].clips.numItems - 1; _11b >= 0; _11b--) { _11c = _118.videoTracks[_11a].clips[_11b]; if (lumEst(_11c) && _11c.isSelected()) { _11c.remove(false, false); _119++; } }
for (_11a = _118.videoTracks.numTracks - 1; _11a >= 0 && !_119; _11a--) for (_11b = 0; _11b < _118.videoTracks[_11a].clips.numItems; _11b++) { _11c = _118.videoTracks[_11a].clips[_11b]; if (lumEst(_11c) && Number(_11c.start.ticks) <= _11d && Number(_11c.end.ticks) > _11d) { _11c.remove(false, false); _119++; break; } }
return "OK:" + _119;
} catch (_11e) { return "ERR:" + _11e.toString(); }
}
function cbCouleur(_11f) { try { var _11g = _11f.getColorValue(); return !!_11g && _11g.length === 4; } catch (_11h) { return false; } }
function cbPlan(_11i, _11j, _11k) {
var _11l = { p: _11j, s: String(_11i.start.ticks), nom: _11i.name, P: [] }, _11m, _11n, _11o, _11p, _11q, _11r, _11s, _11t = 1, _11u = false; try { _11t = Math.abs(_11i.getSpeed()) || 1; _11u = !!_11i.isSpeedReversed(); } catch (_11v) {}
try { _11l.inv = _11u || Math.abs(Number(_11i.outPoint.ticks) - Number(_11i.inPoint.ticks) - Number(_11i.end.ticks) + Number(_11i.start.ticks)) > RT_TICKS / 10; } catch (_11w) {}
_11l.v = _11t; _11l.tete = String(Math.round(_11t * (Number(_11i.inPoint.ticks) + (_11u ? Number(_11i.end.ticks) - _11k : _11k - Number(_11i.start.ticks)))));
for (_11m = 0; _11m < _11i.components.numItems; _11m++) for (_11n = 0; _11n < _11i.components[_11m].properties.numItems; _11n++) {
_11q = _11i.components[_11m].properties[_11n]; try { if (!_11q.isTimeVarying()) continue; _11p = _11q.getKeys(); if (!_11p || _11p.length < 2) continue; if (cbCouleur(_11q)) continue; _11s = []; for (_11o = 0; _11o < _11p.length && _11s; _11o++) { _11r = _11q.getValueAtKey(_11p[_11o]); if (typeof _11r === "number") _11s.push([String(_11p[_11o].ticks), _11r]); else if (_11r && _11r.length === 2 && typeof _11r[0] === "number") _11s.push([String(_11p[_11o].ticks), [_11r[0], _11r[1]]]); else _11s = null; } if (_11s) _11l.P.push({ c: _11m, i: _11n, m: _11i.components[_11m].matchName, n: _11q.displayName, K: _11s }); } catch (_11x) {}
}
return _11l;
}
function cbNous(_11y) { return rtEstRed(_11y) || lumEst(_11y) || poEst(_11y) || /^3D( ·| FOND)/.test(_11y.name); }
function cbLit() {
try {
var _11z = app.project.activeSequence, _120 = [], _121, _122, _123, _124, _125 = 0; if (!_11z) return rtJson({ err: "Ouvre une séquence d'abord." }); var _126 = Number(_11z.getPlayerPosition().ticks);
for (_121 = 0; _121 < _11z.videoTracks.numTracks; _121++) for (_122 = 0; _122 < _11z.videoTracks[_121].clips.numItems && _120.length < 40; _122++) { _123 = _11z.videoTracks[_121].clips[_122]; if (_123.isSelected() && !cbNous(_123)) { _125++; _124 = cbPlan(_123, _121, _126); if (_124.P.length) _120.push(_124); } }
for (_121 = _11z.videoTracks.numTracks - 1; _121 >= 0 && !_125 && !_120.length; _121--) if (!_11z.videoTracks[_121].isMuted()) for (_122 = 0; _122 < _11z.videoTracks[_121].clips.numItems; _122++) { _123 = _11z.videoTracks[_121].clips[_122]; if (Number(_123.start.ticks) <= _126 && Number(_123.end.ticks) > _126 && !cbNous(_123) && !rtOff(_123)) { _124 = cbPlan(_123, _121, _126); if (_124.P.length) { _120.push(_124); break; } } }
return rtJson({ id: _11z.sequenceID, im: Number(_11z.timebase), choix: _125, L: _120 });
} catch (_127) { return rtJson({ err: _127.toString() + " (ligne " + _127.line + ")" }); }
}
function cbPose(_128) {
try {
var _129 = app.project.activeSequence; if (!_129 || _129.sequenceID !== _128.id) return "ERR:La séquence a changé."; var _12a = _129.videoTracks[_128.p].clips, _12b = null, _12c, _12d, _12e = 0; for (_12c = 0; _12c < _12a.numItems; _12c++) if (String(_12a[_12c].start.ticks) === String(_128.s)) _12b = _12a[_12c];
var _12f = _12b && _12b.components[_128.c]; if (!_12f || _12f.matchName !== _128.m) return "ERR:Le plan a changé, recommence."; var _12g = _12f.properties[_128.i], _12h = Number(_129.timebase) / 4;
function _12i(_12s) { var _12t = new Time(); _12t.ticks = String(Math.round(_12s)); return _12t; }
var _12j = _12g.getKeys(), _12k = []; for (_12d = 0; _12d < _12j.length; _12d++) _12k.push(Number(_12j[_12d].ticks));
try {
for (_12c = 0; _12c < _128.S.length; _12c++) { var _12l = _128.S[_12c], _12m = Number(_12l[0]), _12n = Number(_12l[1]), _12o = false; for (_12d = 0; _12d < _12k.length; _12d++) if (_12k[_12d] > _12m + _12h && _12k[_12d] < _12n - _12h) { _12o = true; break; } if (_12o) _12g.removeKeyRange(_12i(_12m + _12h), _12i(_12n - _12h), false); for (_12d = 0; _12d < _12l[2].length; _12d++) { var _12p = _12i(_12l[2][_12d][0]); _12g.addKey(_12p); _12g.setValueAtKey(_12p, _12l[2][_12d][1], false); _12e++; } }
} catch (_12u) {
for (_12d = 0; _12d <= _12c && _12d < _128.S.length; _12d++) try { _12g.removeKeyRange(_12i(Number(_128.S[_12d][0]) + _12h), _12i(Number(_128.S[_12d][1]) - _12h), false); } catch (_12v) {} throw _12u;
}
_12j = _12g.getKeys(); _12g.setValueAtKey(_12j[0], _12g.getValueAtKey(_12j[0]), true); var _12q = []; for (_12d = 0; _12d < _12j.length; _12d++) { var _12r = _12g.getValueAtKey(_12j[_12d]); _12q.push([String(_12j[_12d].ticks), typeof _12r === "number" ? _12r : [_12r[0], _12r[1]]]); } return "OK:" + rtJson(_12q);
} catch (_12w) { return "ERR:" + _12w.toString() + " (ligne " + _12w.line + ")"; }
}
var D3_NOM = "3D · ", D3_FOND = "3D FOND";
function d3Est(_12x) { return _12x.name.indexOf(D3_NOM) === 0 || _12x.name.indexOf(D3_FOND) === 0; }
function d3Sous(_12y) {
var _12z = Number(_12y.getPlayerPosition().ticks), _130, _131, _132, _133 = null, _134 = null, _135 = rtParNom(_12y, [D3_NOM, D3_FOND]), _136; if (!_135.length) return null;
function _137(_13c) { return _13c.nom.indexOf(D3_NOM) === 0; }
for (_132 = 0; _132 < 2 && !_133; _132++) for (_130 = 0; _130 < _135.length; _130++) { _131 = _135[_130].c; if (_137(_135[_130]) && (_132 ? Number(_131.start.ticks) <= _12z && Number(_131.end.ticks) > _12z : _131.isSelected())) { _133 = _135[_130]; break; } }
for (_130 = 0, _132 = null; _130 < _135.length && !_132; _130++) if (!_137(_135[_130]) && _135[_130].c.isSelected()) _132 = _135[_130].c;
if (_132 && !(_133 && _133.c.isSelected())) for (_130 = 0, _136 = null; _130 < _135.length; _130++) if (_137(_135[_130]) && String(_135[_130].c.start.ticks) === String(_132.start.ticks) && (!_136 || _136.p === _135[_130].p)) _133 = _136 = _135[_130];
if (!_133) return null;
var _138 = [_133.c], _139 = /\((\d+)\/(\d+)\)$/.exec(_133.c.name), _13a = true, _13b;
while (_139 && _13a) { _13a = false; for (_130 = 0; _130 < _135.length; _130++) { if (_135[_130].p !== _133.p || !_137(_135[_130])) continue; _131 = _135[_130].c; _13b = /\((\d+)\/(\d+)\)$/.exec(_135[_130].nom); if (!_13b || _13b[2] !== _139[2]) continue; if (String(_131.end.ticks) === String(_138[0].start.ticks) && Number(_13b[1]) === Number(/\((\d+)\//.exec(_138[0].name)[1]) - 1) { _138.unshift(_131); _13a = true; } else if (String(_131.start.ticks) === String(_138[_138.length - 1].end.ticks) && Number(_13b[1]) === Number(/\((\d+)\//.exec(_138[_138.length - 1].name)[1]) + 1) { _138.push(_131); _13a = true; } } }
for (_130 = 0; _130 < _135.length && !_134; _130++) if (_135[_130].p < _133.p && !_137(_135[_130]) && String(_135[_130].c.start.ticks) === String(_138[0].start.ticks)) _134 = _135[_130];
return { o: { c: _138[0], p: _133.p }, f: _134, S: _138 };
}
function d3Info() {
try {
var _13d = app.project.activeSequence; if (!_13d) return rtJson({ err: "Ouvre une séquence d'abord." }); var _13e = "", _13f = d3Sous(_13d); try { _13e = new File(rtChemin(app.project.path)).parent.fsName; } catch (_13g) {}
return rtJson({ id: _13d.sequenceID, w: Number(_13d.frameSizeHorizontal), h: Number(_13d.frameSizeVertical), fps: RT_TICKS / Number(_13d.timebase), dossier: _13e, sur: _13f ? _13f.o.c.name : "", vs: _13f ? String(_13f.o.c.start.ticks) : "", pos: String(_13d.getPlayerPosition().ticks), modele: !!rtModele(_13d) });
} catch (_13h) { return rtJson({ err: _13h.toString() + " (ligne " + _13h.line + ")" }); }
}
function d3Suit(_13i) {
try {
var _13j = app.project.activeSequence, _13k, _13l = null, _13m, _13n; if (!_13j) return "NON"; try { _13k = _13j.getSelection(); if (_13k && _13k.length) _13l = _13k[0]; } catch (_13o) {}
_13m = _13j.sequenceID + "|" + _13j.getPlayerPosition().ticks + "|" + (_13l ? _13l.nodeId + "|" + _13l.start.ticks + "|" + _13k.length : ""); if (_13m === _13i) return "=";
_13n = d3Sous(_13j); return rtJson({ cle: _13m, seq: _13j.sequenceID, pos: _13j.getPlayerPosition().seconds, im: Number(_13j.timebase) / RT_TICKS, sur: _13n ? { id: String(_13n.S[0].nodeId), nom: _13n.S[0].name, t0: _13n.S[0].start.seconds, choisi: !!(_13l && d3Est(_13l)) } : null });
} catch (_13p) { return "NON"; }
}
function d3Audio(_13q, _13r) {
try {
var _13s = app.project.activeSequence, _13t = [], _13u = {}, _13v, _13w, _13x, _13y, _13z, _140; for (_13v = 0; _13v < _13s.audioTracks.numTracks; _13v++) { if (_13s.audioTracks[_13v].isMuted()) continue;
for (_13w = 0; _13w < _13s.audioTracks[_13v].clips.numItems; _13w++) { _13x = _13s.audioTracks[_13v].clips[_13w]; if (_13x.start.seconds >= _13r || _13x.end.seconds <= _13q || rtOff(_13x)) continue; _13y = ""; try { _13y = rtChemin(_13x.projectItem.getMediaPath()); } catch (_141) {} if (!_13y) continue; _13z = _13y + "|" + _13x.start.ticks; if (_13u[_13z]) continue; _13u[_13z] = 1; _140 = 1; try { _140 = Number(_13x.getSpeed()) || 1; } catch (_142) {} _13t.push({ f: _13y, a: _13x.start.seconds, b: _13x.end.seconds, e: _13x.inPoint.seconds * _140, v: _140 }); } }
return rtJson({ L: _13t });
} catch (_143) { return "ERR:" + _143.toString(); }
}
function d3Retire(_144) { for (var _145 = _144.S.length - 1; _145 >= 0; _145--) _144.S[_145].remove(false, false); if (_144.f) _144.f.c.remove(false, false); }
function d3Item(_146) {
var _147 = app.project.rootItem, _148 = null, _149, _14a = new File(_146).fsName; for (_149 = 0; _149 < _147.children.numItems; _149++) if (_147.children[_149].name === "RED 3D" && _147.children[_149].type === 2) _148 = _147.children[_149];
if (!_148) _148 = _147.createBin("RED 3D");
function _14b() { for (var _14d = _148.children.numItems - 1; _14d >= 0; _14d--) try { if (rtMeme(_148.children[_14d].getMediaPath(), _14a)) return _148.children[_14d]; } catch (_14e) {} return null; }
var _14c = _14b(); if (_14c) return _14c; if (!new File(_146).exists) return null; app.project.importFiles([_14a], true, _148, false); return _14b();
}
function d3Vue(_14f) {
var _14g = app.project.activeSequence, _14h = null, _14i = "OK"; if (!_14g) return "ERR:Ouvre une séquence d'abord.";
try {
var _14j = Number(_14g.timebase), _14k = Number(_14g.getPlayerPosition().ticks), _14l, _14m, _14n = [], _14o, _14p, _14q, _14r, _14s = rtParNom(_14g, [D3_NOM, D3_FOND]);
for (_14l = _14s.length - 1; _14l >= 0; _14l--) { _14m = _14s[_14l].c; if (!rtOff(_14m)) _14n.push([Number(_14m.start.ticks), Number(_14m.end.ticks)]); }
function _14t(_14u) { for (var _14v = 0; _14v < _14n.length; _14v++) if (_14n[_14v][0] <= _14u && _14n[_14v][1] > _14u) return _14n[_14v]; return null; }
for (_14p = 0; _14p < 2; _14p++) { _14o = _14k; _14q = 0; while ((_14r = _14t(_14o)) && _14q++ < 200) _14o = _14p ? _14r[1] : _14r[0] - _14j; if (_14o >= 0 && _14o < Number(_14g.end) && !_14t(_14o)) break; _14o = _14k; }
app.enableQE(); if (_14o !== _14k) { _14h = _14g.getPlayerPosition().ticks; _14g.setPlayerPosition(String(_14o)); }
lumPhoto(_14f);
} catch (_14w) { _14i = "ERR:" + _14w.toString(); }
if (_14h !== null) _14g.setPlayerPosition(_14h);
return _14i;
}
function d3Pistes(_14x, _14y, _14z, _150) {
var _151 = Number(_14x.timebase), _152 = -1, _153 = [], _154, _155, _156;
for (_154 = 0; _154 < _14x.videoTracks.numTracks; _154++) for (_155 = 0; _155 < _14x.videoTracks[_154].clips.numItems; _155++) { _156 = _14x.videoTracks[_154].clips[_155]; if (Number(_156.start.ticks) < _14z - _151 / 2 && Number(_156.end.ticks) > _14y + _151 / 2) _152 = _154; }
for (_154 = _152 + 1; _154 < _14x.videoTracks.numTracks && _153.length < _150; _154++) if (!_14x.videoTracks[_154].isLocked() && !_14x.videoTracks[_154].isMuted()) _153.push(_154);
while (_153.length < _150) { app.enableQE(); var _157 = _14x.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _157, 0); if (_14x.videoTracks.numTracks <= _157) return null; _153.push(_157); }
return _153;
}
function d3Scene(_158) {
var _159 = null, _15a;
try {
var _15b = app.project.activeSequence, _15c, _15d; if (!_15b || _15b.sequenceID !== _158.id) return "ERR:La séquence a changé."; var _15e = d3Item(_158.fo); if (!_15e) return "ERR:Fichier de la scène introuvable.";
var _15f = Number(_15b.timebase), _15g = Math.round(Number(_15b.getPlayerPosition().ticks) / _15f) - _158.avance, _15h = _15g * _15f, _15i, _15j, _15k, _15l, _15m;
if (_158.remplace) { _15d = d3Sous(_15b); if (!_15d) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; _15h = Number(_15d.o.c.start.ticks); }
else if (_15g < 0) return "ERR:Il manque " + (-_15g) + " images avant la tête de lecture : décale ton montage, ou choisis « Début ici ».";
if (_15d) d3Retire(_15d);
_15i = _15h + _158.n * _15f; _15j = d3Pistes(_15b, _15h, _15i, 1); if (!_15j) return "ERR:Ajoute une piste vidéo libre au-dessus."; _15k = _15b.videoTracks[_15j[0]];
_15e.setInPoint(0, 4); _15e.setOutPoint((_158.n * _15f - _15f / 4) / RT_TICKS, 4); _15k.overwriteClip(_15e, rtT(_15h)); for (_15a = 0; _15a < _15k.clips.numItems; _15a++) if (Math.abs(Number(_15k.clips[_15a].start.ticks) - _15h) < _15f / 2) _159 = _15k.clips[_15a];
if (!_159) return "ERR:Scène non posée."; _159.end = rtT(_15i); if (Math.abs(Number(_159.end.ticks) - _15i) > _15f) throw new Error("Longueur refusée par Premiere."); _159.name = D3_NOM + _158.nom;
if (_158.fondu > 0) { _15l = _159.components[0].properties[0]; _15l.setTimeVarying(true); for (_15a = 0; _15a < 2; _15a++) { _15m = new Time(); _15m.ticks = String(Math.round(Number(_159.inPoint.ticks) + (_15a ? _158.n - 1 : Math.max(0, _158.n - 1 - _158.fondu)) * _15f)); _15l.addKey(_15m); _15l.setValueAtKey(_15m, _15a ? 0 : 100, false); } }
try { var _15n = _15b.getSelection(); for (_15c = 0; _15n && _15c < _15n.length; _15c++) _15n[_15c].setSelected(false, false); } catch (_15o) {} _159.components[1].properties[1].setValue(_158.ech, true);
return "OK:" + _15j[0];
} catch (_15p) { if (_159) try { _159.remove(false, false); } catch (_15q) {} return "ERR:" + _15p.toString() + " (ligne " + _15p.line + ")"; }
}
function d3Pose(_15r) {
var _15s = [];
try {
var _15t = app.project.activeSequence, _15u, _15v, _15w; if (!_15t || _15t.sequenceID !== _15r.id) return "ERR:La séquence a changé.";
var _15x, _15y, _15z = _15r.ff ? d3Item(_15r.ff) : (_15r.deco ? rtModele(_15t) : null); for (_15u = 0; _15u < _15r.L.length; _15u++) if (!(_15r.L[_15u].it = d3Item(_15r.L[_15u].fo))) return "ERR:Fichier de l'objet introuvable : " + _15r.L[_15u].nom; if (_15r.ff && !_15z) return "ERR:Fichier du fond introuvable."; if (_15r.deco && !_15z) return "ERR:Calque modèle absent."; if (_15r.deco) rtRepere(_15z);
var _160 = Number(_15t.timebase), _161 = RT_TICKS, _162 = Math.round(Number(_15r.pos || _15t.getPlayerPosition().ticks) / _160) * _160, _163 = _15r.n, _164 = null, _165 = [], _166 = [];
if (_15r.remplace) { var _167 = d3Sous(_15t); if (!_167) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; if (_15r.vs && String(_167.o.c.start.ticks) !== _15r.vs) return "ERR:La tête de lecture ou la sélection a changé : remets-toi sur l'objet et recommence."; _162 = Number(_167.o.c.start.ticks); try { _164 = _167.o.c.components[1].properties[0].isTimeVarying() ? null : _167.o.c.components[1].properties[0].getValue(); } catch (_16s) {} d3Retire(_167); }
var _168 = _162 + _163 * _160;
var _169 = _15z ? 2 : 1; _165 = d3Pistes(_15t, _162, _168, _169); if (!_165) return "ERR:Ajoute une piste vidéo libre au-dessus.";
function _16a(_16t, _16u, _16v, _16w, _16x, _16y) {
var _16z = _162 + _16x * _160, _170; _170 = _16z + _16y * _160;
_16t.setInPoint(_16w, 4); _16t.setOutPoint(_16w + (_16y * _160 - _160 / 4) / _161, 4); var _171 = _15t.videoTracks[_16u], _172 = null, _173; _171.overwriteClip(_16t, rtT(_16z)); for (_173 = 0; _173 < _171.clips.numItems; _173++) if (Math.abs(Number(_171.clips[_173].start.ticks) - _16z) < _160 / 2) _172 = _171.clips[_173];
if (!_172) throw new Error("Objet non posé."); _15s.push(_172); _172.end = rtT(_170); if (Math.abs(Number(_172.end.ticks) - _170) > _160) throw new Error("Longueur refusée par Premiere."); _172.name = _16v; return _172;
}
function _16b(_174, _175, _176) { var _177 = coEffet(RT_FX[_176][1]), _178 = _177 ? coPoseFx(_174, _175, _177) : null; if (!_178 || _178.matchName !== RT_FX[_176][0]) { _166.push(RT_FX[_176][1][0]); return null; } return _178; }
function _16c(_179) { for (var _17a = 1; _17a < _15y.length; _17a++) if (Math.abs(_15y[_17a][_179] - _15y[0][_179]) > 1e-3) return true; return false; }
function _16d(_17b, _17c, _17d, _17e) {
var _17f = Number(_17c.inPoint.ticks), _17g, _17h, _17i = false; for (_17g = 0; _17g < _17d.length; _17g++) if (_16c(_17d[_17g])) _17i = true; if (!_17i) { _17b.setValue(_17e(_15y[0]), false); return; }
_17b.setTimeVarying(true); for (_17g = 0; _17g < _15y.length; _17g++) { _17h = new Time(); _17h.ticks = String(Math.round(_17f + _15y[_17g][0] * _160)); _17b.addKey(_17h); _17b.setValueAtKey(_17h, _17e(_15y[_17g]), false); }
}
function _16e(_17j, _17k) { if (!_16c(6) && !(_15y[0][6] > 0)) return; var _17l = _16b(_17j, _17k, "teinte"); if (!_17l) return; _17l.properties[0].setColorValue(255, 255, 255, 255, false); _17l.properties[1].setColorValue(255, 255, 255, 255, false); _16d(_17l.properties[2], _17j, [6], function (_17m) { return _17m[6]; }); }
if (_15r.deco) {
var _16f = _16a(_15z, _165[0], D3_FOND, RT_REPERE, 0, _163), _16g;
function _16h(_17n, _17o) { var _17p = Number(_16f.inPoint.ticks), _17q = _15r.deco.K, _17r, _17s; if (_163 < 3) { _17n.setValue(_17o(1), false); return; } _17n.setTimeVarying(true); for (_17r = 0; _17r < _17q.length; _17r++) { if (_17r && _17r < _17q.length - 1 && _17q[_17r - 1] === _17q[_17r] && _17q[_17r + 1] === _17q[_17r]) continue; _17s = new Time(); _17s.ticks = String(Math.round(_17p + _17r * _160)); _17n.addKey(_17s); _17n.setValueAtKey(_17s, _17o(_17q[_17r]), false); } }
if (_15r.deco.sombre > 0 && (_16g = _16b(_16f, _165[0], "niveaux"))) { _16h(_16g.properties[2], function (_17t) { return 16 * _17t * _15r.deco.sombre; }); _16h(_16g.properties[3], function (_17u) { return 255 - 239 * _17u * _15r.deco.sombre; }); }
if (_15r.deco.flou > 0 && (_16g = _16b(_16f, _165[0], "flou"))) { _16g.properties[2].setValue(true, false); _16h(_16g.properties[0], function (_17v) { return _17v * _15r.deco.flou; }); }
} else if (_15z) { _15y = _15r.K; var _16i = _16a(_15z, _165[0], D3_FOND, 0, 0, _163), _16j = _16i.components[1].properties[1], _16k = Number(_16i.inPoint.ticks), _16l, _16m; _16e(_16i, _165[0]); if (_163 < 3) _16j.setValue(_15r.echF * 1.04, false); else { _16j.setTimeVarying(true); for (_16l = 0; _16l < 2; _16l++) { _16m = new Time(); _16m.ticks = String(Math.round(_16k + _16l * (_163 - 1) * _160)); _16j.addKey(_16m); _16j.setValueAtKey(_16m, _15r.echF * (1.04 + _16l * 0.04 * _163 * _160 / _161), false); } } }
var _16n = _165[_169 - 1], _16o, _16p;
for (_15x = 0; _15x < _15r.L.length; _15x++) {
_15y = _15r.L[_15x].K; _16o = _16a(_15r.L[_15x].it, _16n, D3_NOM + _15r.L[_15x].nom, _15r.deb || 0, _15r.L[_15x].d, _15r.L[_15x].n); _16o.components[1].properties[1].setValue(_15r.ech, false); if (_164) try { _16o.components[1].properties[0].setValue(_164, false); } catch (_17w) {}
if (_15r.plein) { if (_16p = _16b(_16o, _16n, "teinte")) { _16p.properties[0].setColorValue(255, _15r.plein[0], _15r.plein[1], _15r.plein[2], false); _16p.properties[1].setColorValue(255, _15r.plein[0], _15r.plein[1], _15r.plein[2], false); _16p.properties[2].setValue(100, false); } }
else if (_15r.reflet > 0 && (_16p = _16b(_16o, _16n, "teinte"))) { _16p.properties[0].setColorValue(255, 0, 0, 0, false); _16p.properties[1].setColorValue(255, _15r.coul[0], _15r.coul[1], _15r.coul[2], false); _16p.properties[2].setValue(_15r.reflet, false); }
_16e(_16o, _16n);
if (_16c(7) && (_16p = _16b(_16o, _16n, "flou"))) _16d(_16p.properties[0], _16o, [7], function (_17x) { return _17x[7]; });
if (_15r.ombre > 0 && (_16p = _16b(_16o, _16n, "ombre"))) { _16p.properties[0].setColorValue(255, 0, 0, 0, false); _16p.properties[1].setValue(_15r.ombre * 2.55, false); _16p.properties[2].setValue(180 - (_15r.miroir ? -1 : 1) * (_15r.angle || 0), false); _16p.properties[3].setValue(28, false); _16p.properties[4].setValue(60, false); }
if ((_16c(1) || _16c(2) || _16c(3) || _16c(4) || _16c(8) || Math.abs(_15y[0][8] - 1) > 0.001 || Math.abs(_15y[0][3] - 100) > 0.01 || Math.abs(_15y[0][4]) > 0.01 || _15y[0][1] || _15y[0][2] || _15r.miroir) && (_16p = _16b(_16o, _16n, "transfo"))) {
_16p.properties[0].setValue([0.5, 0.5], false); _16p.properties[2].setValue(false, false); _16p.properties[9].setValue(false, false); _16p.properties[10].setValue(200, false);
_16d(_16p.properties[1], _16o, [1, 2], function (_17y) { return [0.5 + _17y[1], 0.5 + _17y[2]]; }); _16d(_16p.properties[3], _16o, [3], function (_17z) { return Math.max(0.01, _17z[3]); }); _16d(_16p.properties[4], _16o, [3, 8], function (_180) { var _181 = _180[3] * _180[8] * (_15r.miroir ? -1 : 1); return Math.abs(_181) < 0.01 ? 0.01 : _181; }); _16d(_16p.properties[7], _16o, [4], function (_182) { return _182[4]; });
}
if (_16c(5)) _16d(_16o.components[0].properties[0], _16o, [5], function (_183) { return _183[5]; });
}
try { var _16q = _15t.getSelection(); for (_15u = 0; _16q && _15u < _16q.length; _15u++) _16q[_15u].setSelected(false, false); } catch (_184) {} _16o.components[1].properties[1].setValue(_15r.ech, true);
for (_15u = _166.length - 1; _15u > 0; _15u--) for (_15v = 0; _15v < _15u; _15v++) if (_166[_15v] === _166[_15u]) { _166.splice(_15u, 1); break; } return "OK:" + _16n + "/" + _166.join(", ");
} catch (_185) { for (var _16r = 0; _16r < _15s.length; _16r++) try { _15s[_16r].remove(false, false); } catch (_186) {} return "ERR:" + _185.toString() + " (ligne " + _185.line + ")"; }
}
function d3Enleve() {
try { var _187 = app.project.activeSequence; if (!_187) return "ERR:Ouvre une séquence d'abord."; var _188 = d3Sous(_187); if (!_188) return "OK:0"; d3Retire(_188); return "OK:" + _188.S.length; } catch (_189) { return "ERR:" + _189.toString(); }
}
var PO_NOM = "PARTICULES · ", PO_OVE = "OVERLAY · ";
function poEst(_18a) { return _18a.name.indexOf(PO_NOM) === 0 || _18a.name.indexOf(PO_OVE) === 0; }
function poSous(_18b) {
var _18c = Number(_18b.getPlayerPosition().ticks), _18d = null, _18e, _18f, _18g, _18h, _18i = true, _18j = rtParNom(_18b, [PO_NOM, PO_OVE]);
for (_18e = 0; _18e < 2 && !_18d; _18e++) for (_18f = 0; _18f < _18j.length; _18f++) { _18g = _18j[_18f].c; if (_18e ? Number(_18g.start.ticks) <= _18c && Number(_18g.end.ticks) > _18c : _18g.isSelected()) { _18d = _18j[_18f]; break; } }
if (!_18d) return null; _18h = [_18d.c];
while (_18i) { _18i = false; for (_18f = 0; _18f < _18j.length; _18f++) { _18g = _18j[_18f].c; if (_18j[_18f].p !== _18d.p || _18j[_18f].nom !== _18d.nom || _18g.projectItem.nodeId !== _18d.c.projectItem.nodeId) continue; if (String(_18g.end.ticks) === String(_18h[0].start.ticks)) { _18h.unshift(_18g); _18i = true; } else if (String(_18g.start.ticks) === String(_18h[_18h.length - 1].end.ticks)) { _18h.push(_18g); _18i = true; } } }
return { S: _18h, p: _18d.p };
}
function poIci() {
try { var _18k = app.project.activeSequence, _18l = Number(_18k.getPlayerPosition().ticks), _18m = "OK:", _18n, _18o, _18p; for (_18n = 0; _18n < _18k.videoTracks.numTracks; _18n++) for (_18o = 0; _18o < _18k.videoTracks[_18n].clips.numItems; _18o++) { _18p = _18k.videoTracks[_18n].clips[_18o]; if (Number(_18p.start.ticks) <= _18l && Number(_18p.end.ticks) > _18l && !rtOff(_18p)) { if (lumEst(_18p)) _18m += "L"; else if (poEst(_18p)) _18m += "P"; } } return _18m; } catch (_18q) { return "OK:"; }
}
function poInfo() {
try {
var _18r = app.project.activeSequence, _18s, _18t = ""; if (!_18r) return "NON"; _18s = poSous(_18r); if (!_18s) return "RIEN"; try { _18t = new File(_18s.S[0].projectItem.getMediaPath()).name; } catch (_18u) {}
return rtJson({ nom: _18s.S[0].name, f: decodeURIComponent(_18t), s: String(_18s.S[0].start.ticks), e: String(_18s.S[_18s.S.length - 1].end.ticks), op: Number(_18s.S[0].components[0].properties[0].getValue()) });
} catch (_18v) { return "NON"; }
}
function poItem(_18w, _18x, _18y) {
var _18z = app.project.rootItem, _190 = null, _191, _192 = new File(_18w).fsName, _193, _194, _195 = _18x ? "RED PARTICULES" : "RED OVERLAYS"; for (_191 = 0; _191 < _18z.children.numItems; _191++) if (_18z.children[_191].name === _195 && _18z.children[_191].type === 2) _190 = _18z.children[_191];
if (!_190) _190 = _18z.createBin(_195);
function _196() { for (var _197 = _190.children.numItems - 1; _197 >= 0; _197--) try { if (rtMeme(_190.children[_197].getMediaPath(), _192)) return _190.children[_197]; } catch (_198) {} return null; }
_193 = _196(); if (_193) return _193; if (!new File(_18w).exists) return null; app.project.importFiles([_192], true, _190, !!_18x); _193 = _196(); if (!_193) return null;
if (_18x) { _194 = _193.getFootageInterpretation(); if (Math.abs(_194.frameRate - _18y) > 0.0005) { _194.frameRate = _18y; _193.setFootageInterpretation(_194); } }
try { _193.setScaleToFrameSize(); } catch (_199) {}
return _193;
}
function poPose(_19a) {
var _19b = [], _19c, _19d = "";
try {
var _19e = app.project.activeSequence, _19f, _19g, _19h, _19i, _19j, _19k, _19l, _19m, _19n, _19o, _19p, _19q; if (!_19e || _19e.sequenceID !== _19a.id) return "ERR:La séquence a changé."; _19g = Number(_19e.timebase);
_19o = poItem(_19a.f, _19a.suite, RT_TICKS / _19g); if (!_19o) return "ERR:Fichier introuvable."; _19h = Number(_19a.s); _19i = Number(_19a.e);
if (_19a.suite) _19k = _19a.n; else { try { _19o.clearInPoint(); _19o.clearOutPoint(); } catch (_19s) {} _19k = Math.floor((_19o.getOutPoint().seconds - _19o.getInPoint().seconds) * RT_TICKS / _19g + 0.01); } if (!(_19k > 0)) return "ERR:Durée du fichier illisible.";
if ((_19i - _19h) / _19g / _19k > 60) return "ERR:Trop long à remplir avec ce fichier : choisis un plan plus court.";
if (_19a.remplace) { _19f = poSous(_19e); if (!_19f) return "ERR:Mets la tête de lecture sur un calque déjà posé."; if (_19a.vs && (String(_19f.S[0].start.ticks) !== _19a.vs || String(_19f.S[_19f.S.length - 1].end.ticks) !== _19a.ve)) return "ERR:La tête de lecture ou la sélection a changé : remets-toi sur le calque et recommence."; _19l = _19f.p; _19m = _19e.videoTracks[_19l]; _19q = _19m.isLocked(); for (_19n = 0; _19n < _19m.clips.numItems; _19n++) if (Number(_19m.clips[_19n].start.ticks) < _19i - _19g / 2 && Number(_19m.clips[_19n].end.ticks) > _19h + _19g / 2) { for (_19j = 0, _19c = false; _19j < _19f.S.length; _19j++) if (_19f.S[_19j].nodeId === _19m.clips[_19n].nodeId) _19c = true; if (!_19c) _19q = true; } _19c = null;
for (_19n = _19f.S.length - 1; _19n >= 0; _19n--) _19f.S[_19n].remove(false, false); _19d = " L'ancien a été retiré : fais Ctrl+Z pour le retrouver."; if (_19q) { _19l = d3Pistes(_19e, _19h, _19i, 1); if (!_19l) return "ERR:Ajoute une piste vidéo libre au-dessus." + _19d; _19l = _19l[0]; } }
else { _19l = d3Pistes(_19e, _19h, _19i, 1); if (!_19l) return "ERR:Ajoute une piste vidéo libre au-dessus."; _19l = _19l[0]; }
_19m = _19e.videoTracks[_19l]; try { var _19r = _19e.getSelection(); for (_19n = 0; _19r && _19n < _19r.length; _19n++) _19r[_19n].setSelected(false, false); } catch (_19t) {}
for (_19j = _19h; _19j < _19i - _19g / 2; _19j += _19k * _19g) {
_19p = Math.min(_19i, _19j + _19k * _19g); _19o.setInPoint(0, 4); _19o.setOutPoint((_19p - _19j - _19g / 4) / RT_TICKS, 4); _19m.overwriteClip(_19o, rtT(_19j)); _19c = null; for (_19n = 0; _19n < _19m.clips.numItems; _19n++) if (Math.abs(Number(_19m.clips[_19n].start.ticks) - _19j) < _19g / 2) _19c = _19m.clips[_19n];
if (!_19c) throw new Error("Calque non posé."); _19b.push(_19c); _19c.end = rtT(_19p); if (Math.abs(Number(_19c.end.ticks) - _19p) > _19g) throw new Error("Longueur refusée par Premiere.");
_19c.name = (_19a.suite ? PO_NOM : PO_OVE) + _19a.nom; _19c.components[0].properties[1].setValue(_19a.fus, false); _19c.components[0].properties[0].setValue(_19a.op, false); _19c.components[1].properties[1].setValue(_19a.ech, _19p >= _19i - _19g / 2);
}
return "OK:" + _19l + "/" + _19b.length;
} catch (_19u) { for (_19q = 0; _19q < _19b.length; _19q++) try { _19b[_19q].remove(false, false); } catch (_19v) {} return "ERR:" + _19u.toString() + " (ligne " + _19u.line + ")." + _19d; }
}
function poEnleve() { try { var _19w = app.project.activeSequence, _19x, _19y; if (!_19w) return "ERR:Ouvre une séquence d'abord."; _19x = poSous(_19w); if (!_19x) return "OK:0"; for (_19y = _19x.S.length - 1; _19y >= 0; _19y--) _19x.S[_19y].remove(false, false); return "OK:1"; } catch (_19z) { return "ERR:" + _19z.toString(); } }
function mirInfo() {
try {
var _1a0 = [], _1a1 = ""; try { _1a1 = new File(rtChemin(app.project.path)).parent.fsName; } catch (_1a3) {}
function _1a2(_1a4) { for (var _1a5 = 0; _1a5 < _1a4.children.numItems; _1a5++) { var _1a6 = _1a4.children[_1a5]; if (_1a6.type === 2) _1a2(_1a6); else if (_1a6.type === 1) try { var _1a7 = _1a6.getMediaPath(); if (_1a7 && _1a0.length < 5000) _1a0.push(rtChemin(_1a7)); } catch (_1a8) {} } }
_1a2(app.project.rootItem); return rtJson({ dossier: _1a1, medias: _1a0 });
} catch (_1a9) { return rtJson({ err: _1a9.toString() }); }
}
function mirImporte(_1aa) {
try {
var _1ab = app.project.rootItem, _1ac = null, _1ad, _1ae = {}, _1af = null, _1ag = app.project.sequences, _1ah = 0; for (_1ad = 0; _1ad < _1ag.numSequences; _1ad++) _1ae[_1ag[_1ad].sequenceID] = 1;
for (_1ad = 0; _1ad < _1ab.children.numItems; _1ad++) if (_1ab.children[_1ad].name === "MIROIR" && _1ab.children[_1ad].type === 2) _1ac = _1ab.children[_1ad]; if (!_1ac) _1ac = _1ab.createBin("MIROIR");
app.project.importFiles([new File(_1aa).fsName], true, _1ac, false); _1ag = app.project.sequences; for (_1ad = 0; _1ad < _1ag.numSequences; _1ad++) if (!_1ae[_1ag[_1ad].sequenceID]) _1af = _1ag[_1ad];
if (!_1af) return "ERR:Premiere n'a pas créé la séquence."; app.project.openSequence(_1af.sequenceID); var _1ai = 0, _1aj, _1ak;
for (_1aj = 0; _1aj < _1af.videoTracks.numTracks; _1aj++) for (_1ak = 0; _1ak < _1af.videoTracks[_1aj].clips.numItems; _1ak++) { _1ai++; try { if (_1af.videoTracks[_1aj].clips[_1ak].projectItem.isOffline()) _1ah++; } catch (_1al) {} }
return "OK:" + _1ai + "/" + _1ah + "/" + _1af.name;
} catch (_1am) { return "ERR:" + _1am.toString() + " (ligne " + _1am.line + ")"; }
}
function macInfos() {
try {
var _1an = app.project.activeSequence, _1ao = [], _1ap = [], _1aq, _1ar, _1as, _1at, _1au, _1av, _1aw; if (!_1an) return "ERR:Ouvre d'abord une séquence.";
for (_1au = 0; _1au < 2; _1au++) { _1at = _1au ? _1an.audioTracks : _1an.videoTracks; for (_1aq = 0; _1aq < _1at.numTracks; _1aq++) for (_1ar = 0; _1ar < _1at[_1aq].clips.numItems; _1ar++) { if (_1ao.length >= 1500) break; _1as = _1at[_1aq].clips[_1ar]; _1ao.push([(_1au ? "A" : "V") + (_1aq + 1), _1as.name, Math.round(_1as.start.seconds * 1000) / 1000, Math.round(_1as.end.seconds * 1000) / 1000, Math.round(_1as.inPoint.seconds * 1000) / 1000]); } }
try { _1av = _1an.markers.getFirstMarker(); _1aw = 0; while (_1av && _1aw++ < 300) { _1ap.push([Math.round(_1av.start.seconds * 1000) / 1000, _1av.name, _1av.comments]); _1av = _1an.markers.getNextMarker(_1av); } } catch (_1ax) {}
return rtJson({ projet: app.project.name, sequence: _1an.name, id: _1an.sequenceID, l: Number(_1an.frameSizeHorizontal), h: Number(_1an.frameSizeVertical), fps: RT_TICKS / Number(_1an.timebase), tete: _1an.getPlayerPosition().seconds, fin: Number(_1an.end) / RT_TICKS, entree: Number(_1an.getInPoint()), sortie: Number(_1an.getOutPoint()), plans: _1ao, marqueurs: _1ap });
} catch (_1ay) { return "ERR:" + _1ay.toString() + " (ligne " + _1ay.line + ")"; }
}
function macImage(_1az, _1b0) {
var _1b1 = app.project.activeSequence, _1b2, _1b3 = "OK"; if (!_1b1) return "ERR:Ouvre d'abord une séquence."; _1b2 = _1b1.getPlayerPosition().ticks;
try { app.enableQE(); if (_1az >= 0) _1b1.setPlayerPosition(String(Math.round(_1az * RT_TICKS / Number(_1b1.timebase)) * Number(_1b1.timebase))); lumPhoto(_1b0, true); } catch (_1b4) { _1b3 = "ERR:" + _1b4.toString(); }
if (_1az >= 0) _1b1.setPlayerPosition(_1b2);
return _1b3;
}
function macVideo(_1b5, _1b6, _1b7) {
var _1b8 = app.project.activeSequence, _1b9 = "ERR:Export impossible.", _1ba = ["High Quality 720 HD.epr", "YouTube 720p HD.epr", "Vimeo 720p HD.epr", "02 - Match Source - Low bitrate.epr"], _1bb, _1bc, _1bd, _1be = null, _1bf, _1bg, _1bh, _1bi; if (!_1b8) return "ERR:Ouvre d'abord une séquence.";
_1bi = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""); _1bb = [_1bi + "/MediaIO", _1bi + "/Contents/MediaIO", _1bi.replace(/\/[^\/]*$/, "") + "/MediaIO", _1bi.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"];
for (_1bc = 0; _1bc < _1bb.length && !_1be; _1bc++) for (_1bd = 0; _1bd < _1ba.length && !_1be; _1bd++) { _1bf = new File(_1bb[_1bc] + "/systempresets/4E49434B_48323634/" + _1ba[_1bd]); if (_1bf.exists) _1be = _1bf.fsName; }
if (!_1be) return "ERR:Préréglage d'export introuvable (" + _1bi + ")";
_1bg = Number(_1b8.getInPoint()); _1bh = Number(_1b8.getOutPoint());
try { _1b8.setInPoint(rtPile(_1b5)); _1b8.setOutPoint(rtPile(_1b6)); _1bf = new File(_1b7); _1b9 = _1b8.exportAsMediaDirect(_1bf.fsName, _1be, 1); _1b9 = _1bf.exists && _1bf.length > 1000 ? "OK" : "ERR:Premiere n'a pas exporté le passage : " + _1b9; } catch (_1bj) { _1b9 = "ERR:" + _1bj.toString(); }
try { _1b8.setInPoint(rtPile(_1bg)); _1b8.setOutPoint(rtPile(_1bh)); } catch (_1bk) {}
return _1b9;
}

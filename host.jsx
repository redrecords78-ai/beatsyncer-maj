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
function rtSuite(_oe, _of, _og, _oh, _oi, _oj, _ok, _ol) {
var _om = _ok || (_oj ? rtPetit(_oe) : rtPreset(_oi)), _on = Number(_oe.timebase), _oo, _op, _oq, _or, _os, _ot = true, _ou, _ov; if (!_om) return false;
for (_oq = 0; _oq < _oh.length && !_oo; _oq++) if (_oh[_oq]) _oo = new Folder(_oh[_oq] + "_s");
try {
if (!_oo.exists && !_oo.create()) return false; _ou = Number(_oe.getInPoint()); _ov = Number(_oe.getOutPoint());
try { _oe.setInPoint((_of + _on / 4) / RT_TICKS); _oe.setOutPoint((_of + (_og + (_ol || .25)) * _on) / RT_TICKS);  _oe.exportAsMediaDirect(new File(_oo.fsName + "/im." + _oi).fsName, _om, 1); } catch (_ow) { _ot = false; }
try { _oe.setInPoint(rtPile(_ou)); _oe.setOutPoint(rtPile(_ov)); } catch (_ox) {}
_op = _oo.getFiles("*." + _oi); _op.sort(function (_oy, _oz) { return parseInt(_oy.name.replace(/\D/g, ""), 10) - parseInt(_oz.name.replace(/\D/g, ""), 10); });
if (_oj && !_op.length && _om !== rtPreset(_oi)) { for (_oq in RT_SUITE) if (RT_SUITE[_oq] === _om) RT_SUITE[_oq] = null; return rtSuite(_oe, _of, _og, _oh, _oi); }
if (_ot && !_ol && _op.length === _og - 1) { for (_or = 0; _or < _op.length; _or++) _op[_or].remove(); return rtSuite(_oe, _of, _og, _oh, _oi, _oj, _ok, .45); }
if (_op.length !== _og) _ot = false;
for (_or = 0; _or < _op.length; _or++) {
if (!_ot || !_oh[_or]) { _op[_or].remove(); continue; }
_os = new File(_oh[_or] + "." + _oi); if (_os.exists) _os.remove(); if (!_op[_or].copy(_os.fsName)) _ot = false; _op[_or].remove();
}
_oo.remove(); return _ot;
} catch (_p0) { return false; }
}
function rtPhotoPng(_p1) {
var _p2 = app.project.activeSequence; if (rtSuite(_p2, Number(_p2.getPlayerPosition().ticks), 1, [_p1], "png")) return;
var _p3 = new File(_p1).fsName, _p4 = new File(_p3 + ".png"), _p5 = [_p3, _p3 + ".png", _p1], _p6, _p7, _p8, _p9, _pa; if (_p4.exists) _p4.remove(); app.enableQE();
for (_p6 = 0; _p6 < _p5.length; _p6++) {
try { var _pb = qe.project.getActiveSequence(); _pb.exportFramePNG(_pb.CTI.timecode, _p5[_p6]); } catch (_pc) { if (_p6 === _p5.length - 1) throw _pc; }
for (_p7 = 0; _p7 < 8; _p7++) {
if (_p4.exists && _p4.length > 0) return;
_p9 = [_p3, _p3 + ".png.png"]; for (_p8 = 0; _p8 < 2; _p8++) { _pa = new File(_p9[_p8]); if (_pa.exists && _pa.length > 0 && _pa.rename(decodeURI(_p4.name))) return; }
$.sleep(60);
}
}
throw new Error("Premiere n'a pas écrit l'image dans " + _p4.parent.fsName);
}
function rtImages(_pd, _pe) {
var _pf = app.project.activeSequence, _pg = null, _ph = [];
function _pi() { for (var _pr = 0; _pr < _ph.length; _pr++) _ph[_pr].disabled = false; if (_pg !== null) _pf.setPlayerPosition(String(_pg)); }
try {
var _pj = eval("(" + rtInfo("", _pe) + ")"); if (_pj.err) return "ERR:" + _pj.err; if (!_pj.coupe) { if (_pj.sousPiste < 0) return "ERR:pas de plan"; _pj.coupe = _pj.pos; }
for (var _pk = rtParNom(_pf, ["RED "]), _pl = _pk.length - 1; _pl >= 0; _pl--) { var _pm = _pk[_pl].c; if (rtEstRed(_pm) && !_pm.disabled && Math.abs(Number(_pm.start.ticks) - Number(_pj.coupe)) < RT_TICKS * 20) { _pm.disabled = true; _ph.push(_pm); } }
app.enableQE(); _pg = _pf.getPlayerPosition().ticks;
var _pn = Number(_pf.timebase), _po = Number(_pj.coupe);
var _pp = [_po - _pn * Math.max(1, Math.min(Math.round(_pj.fps * .28), _pj.avant - 1)), _po + _pn * Math.max(0, Math.min(Math.round(_pj.fps * .8), _pj.apres - 2))];
if (_pj.avant < 1) _pp[0] = _pp[1];
for (var _pq = 0; _pq < 2; _pq++) { _pf.setPlayerPosition(String(Math.round(_pp[_pq]))); lumPhoto(_pd + "/red-apercu-" + (_pq ? "b" : "a"), true); }
_pi();
return "OK";
} catch (_ps) { _pi(); return "ERR:" + _ps.toString(); }
}
var CO_NOM = "COLORI RED", CO_LUM = "AE.ADBE Lumetri", CO_CDL = "AE.ADBE AEASCCDL";
var CO_MARQUE = 37;
var CO_BASE = "COLORI 709", CO_TABLE = "RED style ";
function coEstBase(_pt) { return _pt.name.indexOf(CO_BASE) === 0 && rtAdj(_pt); }
function coEstStyle(_pu) { return _pu.name.indexOf(CO_NOM) === 0 && rtAdj(_pu); }
function coNotre(_pv) {
for (var _pw = 0; _pw < _pv.components.numItems; _pw++) { var _px = _pv.components[_pw]; if (_px.matchName !== CO_LUM) continue; try { if (Math.abs(Number(_px.properties[113].getValue()) - CO_MARQUE) < 0.01) return _px; } catch (_py) {} }
return null;
}
function coPlan(_pz, _q0) { var _q1 = app.project.activeSequence.videoTracks[_pz]; if (!_q1) return null; for (var _q2 = 0; _q2 < _q1.clips.numItems; _q2++) if (String(_q1.clips[_q2].start.ticks) === String(_q0)) return _q1.clips[_q2]; return null; }
function coQe(_q3, _q4) { app.enableQE(); var _q5 = qe.project.getActiveSequence().getVideoTrackAt(_q3); for (var _q6 = 0; _q6 < _q5.numItems; _q6++) { var _q7 = _q5.getItemAt(_q6); if (_q7 && _q7.type === "Clip" && String(_q7.start.ticks) === String(_q4)) return _q7; } return null; }
function coEffet(_q8) { app.enableQE(); var _q9 = qe.project.getVideoEffectList(), _qa, _qb; for (_qb = 0; _qb < _q8.length; _qb++) for (_qa = 0; _qa < _q9.length; _qa++) if ((typeof _q9[_qa] === "string" ? _q9[_qa] : _q9[_qa].name) === _q8[_qb]) return _q8[_qb]; return null; }
function coFilme(_qc) {
if (rtAdj(_qc) || rtOff(_qc) || rtEstRed(_qc) || lumEst(_qc) || poEst(_qc)) return false;
try { var _qd = _qc.projectItem; if (!_qd) return false; return _qd.isSequence() || _qd.getMediaPath() !== ""; } catch (_qe) { return false; }
}
function coLutDose(_qf, _qg, _qh) { var _qi = coLutPerso(_qf, _qg, coMilieu(_qf, _qh)); return _qi ? Math.round(_qi.components[0].properties[0].getValue()) : 0; }
function coMilieu(_qj, _qk) { var _ql = Number(_qj.timebase), _qm = Number(_qk.start.ticks); return _qm + Math.floor((Number(_qk.end.ticks) - _qm) / _ql / 2) * _ql; }
function coLutPerso(_qn, _qo, _qp) {
var _qq = null, _qr, _qs, _qt, _qu, _qv; for (_qr = _qo + 1; _qr < _qn.videoTracks.numTracks; _qr++) {
if (_qn.videoTracks[_qr].isMuted()) continue; _qu = _qn.videoTracks[_qr].clips;
for (_qs = 0; _qs < _qu.numItems; _qs++) {
_qv = _qu[_qs]; if (Number(_qv.start.ticks) > _qp || Number(_qv.end.ticks) <= _qp || rtOff(_qv)) continue; if (coEstBase(_qv)) return null;
if (_qq || !rtAdj(_qv) || coEstStyle(_qv) || rtEstRed(_qv) || lumEst(_qv) || poEst(_qv)) continue;
if (/(^|[^a-z])lut([^a-z]|$)|709/i.test(_qv.name + " " + (_qv.projectItem ? _qv.projectItem.name : ""))) { _qq = _qv; continue; }
for (_qt = 0; _qt < _qv.components.numItems; _qt++) if (_qv.components[_qt].matchName === CO_LUM || /LUT/.test(_qv.components[_qt].matchName)) { _qq = _qv; break; }
}
} return _qq;
}
function coListe(_qw) {
try {
var _qx = app.project.activeSequence; if (!_qx) return rtJson({ err: "Ouvre une séquence d'abord." });
var _qy = [], _qz, _r0, _r1 = 0, _r2 = null, _r3 = null;
for (_qz = 0; _qz < _qx.videoTracks.numTracks; _qz++) {
var _r4 = _qx.videoTracks[_qz];
for (_r0 = 0; _r0 < _r4.clips.numItems; _r0++) {
var _r5 = _r4.clips[_r0]; if (coEstStyle(_r5)) { _r2 = _r5.name; continue; } if (coEstBase(_r5)) { _r3 = Math.round(_r5.components[0].properties[0].getValue()); continue; }
if (!coFilme(_r5)) continue; if (Number(_r5.end.ticks) > _r1) _r1 = Number(_r5.end.ticks);
if (_r4.isMuted() || _r4.isLocked() || (_qw && !_r5.isSelected())) continue;
_qy.push({ p: _qz, s: String(_r5.start.ticks), e: String(_r5.end.ticks), nom: _r5.name, m: _r5.projectItem.nodeId, perso: coLutDose(_qx, _qz, _r5), fait: coNotre(_r5) ? true : false });
}
}
_qy.sort(function (_r6, _r7) { return Number(_r6.s) - Number(_r7.s) || _r6.p - _r7.p; });
var _r4 = 0; try { _r4 = Number(_qx.getSettings().workingColorSpace.transferCharacteristic); } catch (_r8) {}
return rtJson({ id: _qx.sequenceID, nom: _qx.name, w: Number(_qx.frameSizeHorizontal), h: Number(_qx.frameSizeVertical), hdr: _r4 === 16 || _r4 === 18, pos: String(_qx.getPlayerPosition().ticks), fin: String(_r1), style: _r2, base: _r3, modele: rtModele(_qx) ? true : false, plans: _qy });
} catch (_r9) { return rtJson({ err: _r9.toString() + " (ligne " + _r9.line + ")" }); }
}
var CO_LU = {};
function coEgal(_ra, _rb) { return typeof _ra === "number" && typeof _rb === "number" ? Math.abs(_ra - _rb) <= 0.00002 * Math.max(1, Math.abs(_rb)) : _ra === _rb; }
function coNote(_rc, _rd, _re) {
for (var _rf = 0; _rf < _rd.length; _rf++) {
var _rg = _rc.properties[_rd[_rf][0]], _rh = _rc.matchName + "|" + _rd[_rf][0] + "|" + _rd[_rf][1], _ri; try { _ri = _rg.getValue(); } catch (_rj) { _ri = undefined; }
if (coEgal(_ri, _rd[_rf][1]) || (CO_LU[_rh] !== undefined && coEgal(_ri, CO_LU[_rh]))) continue; _re.push([_rg, _rd[_rf][1], _rh, _ri]);
}
}
function coEcrisTout(_rk, _rl) {
for (var _rm = 0; _rm < _rk.length; _rm++) {
_rk[_rm][0].setValue(_rk[_rm][1], _rl && _rm === _rk.length - 1 ? true : false);
try { var _rn = _rk[_rm][0].getValue(); if (typeof _rn === "number" && !coEgal(_rn, _rk[_rm][1]) && !coEgal(_rn, _rk[_rm][3]) && Math.abs(_rn - _rk[_rm][1]) <= 0.51) CO_LU[_rk[_rm][2]] = _rn; } catch (_ro) {}
}
return _rk.length;
}
function coEcrit(_rp, _rq, _rr, _rs, _rt) {
var _ru = coNotre(_rp);
if (!_ru) {
var _rv = _rp.components.numItems, _rw = coEffet(["Couleur Lumetri", "Lumetri Color"]), _rx = coQe(_rq, _rr);
if (!_rw || !_rx) return "ERR:Effet Couleur Lumetri introuvable.";
_rx.addVideoEffect(qe.project.getVideoEffectByName(_rw));
if (_rp.components.numItems !== _rv + 1 || _rp.components[2].matchName !== CO_LUM) return "ERR:Effet non posé.";
_ru = _rp.components[2]; _ru.properties[113].setValue(CO_MARQUE, false);
if (!coNotre(_rp)) return "ERR:Effet non reconnu.";
}
var _ry = _rt || []; coNote(_ru, _rs, _ry); if (!_rt) coEcrisTout(_ry, false);
return "OK";
}
function coRegles(_rz, _s0) {
try {
var _s1 = app.project.activeSequence, _s2 = [], _s3 = 0, _s4 = "", _s5, _s6, _s7; if (!_s1 || _s1.sequenceID !== _rz) return "ERR:La séquence a changé.";
for (_s5 = 0; _s5 < _s0.length; _s5++) { _s6 = coPlan(_s0[_s5][0], _s0[_s5][1]); _s7 = _s6 ? coEcrit(_s6, _s0[_s5][0], _s0[_s5][1], _s0[_s5][2], _s2) : "ERR:Plan introuvable."; if (_s7 === "OK") _s3++; else _s4 = _s7; }
coEcrisTout(_s2, true); return _s3 || !_s4 ? "OK:" + _s3 : _s4;
} catch (_s8) { return "ERR:" + _s8.toString(); }
}
function coRegle(_s9, _sa, _sb, _sc) {
try { var _sd = app.project.activeSequence; if (!_sd || _sd.sequenceID !== _s9) return "ERR:La séquence a changé."; var _se = coPlan(_sa, _sb); if (!_se) return "ERR:Plan introuvable."; return coEcrit(_se, _sa, _sb, _sc); } catch (_sf) { return "ERR:" + _sf.toString(); }
}
function coRendu(_sg, _sh, _si, _sj, _sk) {
var _sl = app.project.activeSequence, _sm = [], _sn = "OK";
try {
if (!_sl || _sl.sequenceID !== _sg) return "ERR:La séquence a changé."; var _so = coPlan(_sh, _si); if (!_so) return "ERR:Plan introuvable.";
if (_sj) { _sn = coEcrit(_so, _sh, _si, _sj); if (_sn !== "OK") return _sn; }
var _sp = coMilieu(_sl, _so), _sq = coLutPerso(_sl, _sh, _sp), _sr = _sq ? _sq.nodeId : null;
for (var _ss = _sh + 1; _ss < _sl.videoTracks.numTracks; _ss++) for (var _st = 0; _st < _sl.videoTracks[_ss].clips.numItems; _st++) { var _su = _sl.videoTracks[_ss].clips[_st]; if (Number(_su.start.ticks) <= _sp && Number(_su.end.ticks) > _sp && !rtOff(_su) && !coEstBase(_su) && !(_sq && _su.nodeId === _sr)) { _su.disabled = true; _sm.push(_su); } }
app.enableQE(); _sl.setPlayerPosition(String(_sp)); rtPhotoPng(_sk);
} catch (_sw) { _sn = "ERR:" + _sw.toString(); }
for (var _sv = 0; _sv < _sm.length; _sv++) try { _sm[_sv].disabled = false; } catch (_sx) {}
return _sn;
}
function coImage(_sy) {
var _sz = app.project.activeSequence, _t0 = [], _t1 = "OK", _t2, _t3; if (!_sz) return "ERR:Ouvre une séquence d'abord.";
try {
for (_t2 = 0; _t2 < _sz.videoTracks.numTracks; _t2++) for (_t3 = 0; _t3 < _sz.videoTracks[_t2].clips.numItems; _t3++) { var _t4 = _sz.videoTracks[_t2].clips[_t3]; if (coEstStyle(_t4) && !rtOff(_t4)) { _t4.disabled = true; _t0.push(_t4); } }
lumPhoto(_sy);
} catch (_t5) { _t1 = "ERR:" + _t5.toString(); }
for (_t3 = 0; _t3 < _t0.length; _t3++) try { _t0[_t3].disabled = false; } catch (_t6) {}
return _t1;
}
function coPos() { try { var _t7 = app.project.activeSequence; return _t7 ? "OK:" + _t7.sequenceID + "|" + _t7.getPlayerPosition().ticks : "NON"; } catch (_t8) { return "NON"; } }
function coVue(_t9) { try { var _ta = app.project.activeSequence; if (!_ta) return "NON"; app.enableQE(); lumPhoto(_t9); var _tb = coTrouveStyle(_ta), _tc = Number(_ta.getPlayerPosition().ticks); return "OK:" + (_tb && !rtOff(_tb.c) && !_ta.videoTracks[_tb.p].isMuted() && Number(_tb.c.start.ticks) <= _tc && Number(_tb.c.end.ticks) > _tc ? 1 : 0); } catch (_td) { return "ERR:" + _td.toString(); } }
function coVa(_te) { try { app.project.activeSequence.setPlayerPosition(String(_te)); return "OK"; } catch (_tf) { return "ERR:" + _tf.toString(); } }
function coEnleve(_tg, _th, _ti) {
try {
var _tj = app.project.activeSequence, _tk = 0, _tl = 0, _tm, _tn, _to; if (!_tj) return "ERR:Ouvre une séquence d'abord.";
for (_tm = 0; _tm < _tj.videoTracks.numTracks; _tm++) for (_tn = 0; _tn < _tj.videoTracks[_tm].clips.numItems; _tn++) {
var _tp = _tj.videoTracks[_tm].clips[_tn], _tq; if (rtAdj(_tp) || (_ti ? _tm !== _th || String(_tp.start.ticks) !== String(_ti) : _tg && !_tp.isSelected())) continue; _tq = coNotre(_tp); if (!_tq) continue;
var _tr = -1; for (_to = 0; _to < _tp.components.numItems; _to++) if (_tp.components[_to].matchName === CO_LUM) { _tr++; var _ts = _tp.components[_to]; if (Math.abs(Number(_ts.properties[113].getValue()) - CO_MARQUE) < 0.01) break; }
var _tt = coQe(_tm, _tp.start.ticks), _tu = -1, _tv = _tp.components.numItems;
for (_to = 0; _tt && _to < _tt.numComponents; _to++) { var _tw = _tt.getComponentAt(_to); if (_tw && /Lumetri/.test(String(_tw.name))) { _tu++; if (_tu === _tr) { try { _tw.remove(); } catch (_ty) {} break; } } }
if (_tp.components.numItems < _tv && !coNotre(_tp)) { _tk++; continue; }
_tq = coNotre(_tp); if (_tq) { var _tx = [14, 15, 19, 20, 21, 22, 24]; for (_to = 0; _to < _tx.length; _to++) _tq.properties[_tx[_to]].setValue(0, false); _tl++; }
}
return "OK:" + _tk + "/" + _tl;
} catch (_tz) { return "ERR:" + _tz.toString() + " (ligne " + _tz.line + ")"; }
}
function coVoir(_u0) {
try { var _u1 = app.project.activeSequence, _u2 = 0; for (var _u3 = 0; _u3 < _u1.videoTracks.numTracks; _u3++) for (var _u4 = 0; _u4 < _u1.videoTracks[_u3].clips.numItems; _u4++) { var _u5 = _u1.videoTracks[_u3].clips[_u4]; if (coEstStyle(_u5)) { _u5.disabled = !_u0; _u2++; } } return "OK:" + _u2; } catch (_u6) { return "ERR:" + _u6.toString(); }
}
function coLutCherche() { try { var _u7 = [Folder.myDocuments.fsName + "/LUT RED", Folder.desktop.fsName + "/Ressources/LUT conversion panasonic"], _u8, _u9; for (_u8 = 0; _u8 < _u7.length; _u8++) { var _ua = new Folder(_u7[_u8]).getFiles("*.cube"), _ub = null; for (_u9 = 0; _ua && _u9 < _ua.length; _u9++) if (!/^\._/.test(_ua[_u9].name) && /v-?709/i.test(decodeURI(_ua[_u9].name)) && !_ub) _ub = _ua[_u9]; if (_ub) return "OK:" + _ub.fsName; } return "OK:"; } catch (_uc) { return "OK:"; } }
function coBaseModele(_ud) { var _ue = rtDossier(false); if (!_ue) return null; for (var _uf = 0; _uf < _ue.children.numItems; _uf++) if (_ue.children[_uf].name === _ud) return _ue.children[_uf]; return null; }
function coBasePret(_ug) { return coBaseModele(_ug) ? "OK:1" : "OK:0"; }
function coBaseImport(_uh, _ui) {
var _uj = app.project.activeSequence.sequenceID;
try {
var _uk = rtDossier(true); app.project.importFiles([_uh], true, _uk, false);
function _ul(_uo) { for (var _up = _uo.children.numItems - 1; _up >= 0; _up--) { var _uq = _uo.children[_up]; if (_uq.type === 2) _ul(_uq); else if (_uq.isSequence() && _uq.name === "RED_TMP") { for (var _ur = app.project.sequences.numSequences - 1; _ur >= 0; _ur--) if (app.project.sequences[_ur].projectItem.nodeId === _uq.nodeId) { app.project.deleteSequence(app.project.sequences[_ur]); break; } } else if (_uq.name === _ui && _uo !== _uk) _uq.moveBin(_uk); } }
_ul(_uk); var _um = app.project.rootItem; for (var _un = _um.children.numItems - 1; _un >= 0; _un--) if (_um.children[_un].name === _ui) _um.children[_un].moveBin(_uk);
rtRetour(_uj); return coBaseModele(_ui) ? "OK" : "ERR:Calque 709 introuvable après import.";
} catch (_us) { rtRetour(_uj); return "ERR:" + _us.toString() + " (ligne " + _us.line + ")"; }
}
function coTrouveBase(_ut) { for (var _uu = 0; _uu < _ut.videoTracks.numTracks; _uu++) for (var _uv = 0; _uv < _ut.videoTracks[_uu].clips.numItems; _uv++) if (coEstBase(_ut.videoTracks[_uu].clips[_uv])) return { c: _ut.videoTracks[_uu].clips[_uv], p: _uu }; return null; }
function coBase(_uw) {
var _ux = null;
try {
var _uy = app.project.activeSequence, _uz, _v0, _v1; if (!_uy || _uy.sequenceID !== _uw.id) return "ERR:La séquence a changé."; var _v2 = coTrouveBase(_uy), _v3 = _v2 ? _v2.c : null, _v4 = Number(_uy.timebase), _v5 = Number(_uw.fin), _v6 = _v2 ? _v2.p : -1;
if (_uw.nom && (!_v3 || _v3.projectItem.name !== _uw.nom)) {
var _v7 = coBaseModele(_uw.nom), _v8 = -1; if (!_v7) return "ERR:Calque 709 absent."; if (!(_v5 > 0)) return "ERR:La séquence est vide.";
if (_v3) { _v3.remove(false, false); _v3 = null; }
else {
for (_v0 = 0; _v0 < _uy.videoTracks.numTracks; _v0++) for (_uz = 0; _uz < _uy.videoTracks[_v0].clips.numItems; _uz++) { _v1 = _uy.videoTracks[_v0].clips[_uz]; if (coFilme(_v1) && !/\.(png|psd|ai|tif|tiff|jpg|jpeg|gif|mogrt)$/i.test(_v1.projectItem.getMediaPath())) _v8 = _v0; }
if (_v8 < 0) return "ERR:Aucun plan filmé dans cette séquence."; _v6 = _v8 + 1;
if (_v6 >= _uy.videoTracks.numTracks || _uy.videoTracks[_v6].clips.numItems || _uy.videoTracks[_v6].isLocked() || _uy.videoTracks[_v6].isMuted()) { var _v9 = _uy.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _v6, 0); if (_uy.videoTracks.numTracks <= _v9 || _uy.videoTracks[_v6].clips.numItems) return "ERR:Libère la piste vidéo juste au-dessus de tes plans."; }
}
_v7.setInPoint(0, 4); _v7.setOutPoint(_v5 / RT_TICKS, 4); _uy.videoTracks[_v6].overwriteClip(_v7, rtT(0)); for (_uz = 0; _uz < _uy.videoTracks[_v6].clips.numItems; _uz++) if (_uy.videoTracks[_v6].clips[_uz].projectItem.name === _uw.nom) _v3 = _uy.videoTracks[_v6].clips[_uz]; if (!_v3) return "ERR:Calque non posé."; _ux = _v3; _v3.name = CO_BASE + " " + _uw.lut;
}
if (!_v3) return "ERR:Pose d'abord la base 709."; if (_v5 > 0 && Math.abs(Number(_v3.end.ticks) - _v5) > _v4 / 2) _v3.end = rtT(_v5);
var _va = []; coNote(_v3.components[0], [[0, _uw.dose]], _va); coEcrisTout(_va, true); if (rtOff(_v3)) _v3.disabled = false; return "OK:" + (_ux ? 1 : 0);
} catch (_vb) { try { if (_ux) _ux.remove(false, false); } catch (_vc) {} return "ERR:" + _vb.toString() + " (ligne " + _vb.line + ")"; }
}
function coBaseEnleve() { try { var _vd = app.project.activeSequence, _ve = 0, _vf; while (_ve < 5000 && (_vf = coTrouveBase(_vd))) { _vf.c.remove(false, false); _ve++; } return "OK:" + _ve; } catch (_vg) { return "ERR:" + _vg.toString(); } }
function coTrouveStyle(_vh) { for (var _vi = _vh.videoTracks.numTracks - 1; _vi >= 0; _vi--) for (var _vj = 0; _vj < _vh.videoTracks[_vi].clips.numItems; _vj++) if (coEstStyle(_vh.videoTracks[_vi].clips[_vj])) return { c: _vh.videoTracks[_vi].clips[_vj], p: _vi }; return null; }
function coStyleEnleve() { try { var _vk = app.project.activeSequence, _vl = 0, _vm; while (_vl < 5000 && (_vm = coTrouveStyle(_vk))) { _vm.c.remove(false, false); _vl++; } return "OK:" + _vl; } catch (_vn) { return "ERR:" + _vn.toString(); } }
function coTrouveFx(_vo, _vp) {
for (var _vq = 0; _vq < _vo.components.numItems; _vq++) { var _vr = _vo.components[_vq]; if (_vr.matchName !== _vp.m) continue; if (!_vp.sel) return { k: _vr, i: _vq }; var _vs = Number(_vr.properties[_vp.sel[0]].getValue()); if (_vp.sel.length > 2 ? _vs >= _vp.sel[2] && _vs < _vp.sel[3] : Math.abs(_vs - _vp.sel[1]) < 1) return { k: _vr, i: _vq }; }
return null;
}
function coPoseFx(_vt, _vu, _vv) {
var _vw = _vt.components.numItems, _vx = coQe(_vu, _vt.start.ticks); if (!_vx) return null; _vx.addVideoEffect(qe.project.getVideoEffectByName(_vv)); return _vt.components.numItems === _vw + 1 ? _vt.components[2] : null;
}
function coNoteFx(_vy, _vz, _w0) {
var _w1, _w2 = []; for (_w1 = 0; _w1 < _vz.v.length; _w1++) if (_vz.on || _vz.v[_w1][1] === 0) _w2.push(_vz.v[_w1]); coNote(_vy, _w2, _w0); if (!_vz.coul || !_vz.on) return;
var _w3 = _vy.properties[_vz.coul[0]], _w4 = _vy.matchName + "|coul|" + _vz.coul.join(), _w5 = null; try { _w5 = String(_w3.getColorValue()); } catch (_w6) {}
if (_w5 !== null && (_w5 === "255," + _vz.coul.slice(1).join() || _w5 === CO_LU[_w4])) return; _w3.setColorValue(255, _vz.coul[1], _vz.coul[2], _vz.coul[3], false); try { CO_LU[_w4] = String(_w3.getColorValue()); } catch (_w7) {}
}
function coStyle(_w8) {
var _w9 = null, _wa = null;
try {
var _wb = app.project.activeSequence, _wc, _wd, _we, _wf; if (!_wb || _wb.sequenceID !== _w8.id) return "ERR:La séquence a changé.";
_wc = Number(_wb.timebase); var _wg = coTrouveStyle(_wb), _wh = _wg ? _wg.c : null, _wi = _w8.fx || [], _wj = _wg ? _wg.p : -1, _wk = 0, _wl = Number(_w8.fin), _wm = [], _wn, _wo;
if (_wh) {
var _wp = 1e9, _wq = false;
for (_wd = 0; _wd < _wi.length; _wd++) { _wo = coTrouveFx(_wh, _wi[_wd]); if (_wo) { if (_wo.i > _wp) _wq = true; _wp = _wo.i; } }
for (_wd = 0; _wd < _wi.length; _wd++) if (_wi[_wd].on && !coTrouveFx(_wh, _wi[_wd])) { if (_wi[_wd].avant) _wq = true; for (_we = _wd + 1; _we < _wi.length; _we++) if (coTrouveFx(_wh, _wi[_we])) _wq = true; }
if (_wq) { _wa = { d: Number(_wh.start.ticks), f: Number(_wh.end.ticks) }; if (_wb.videoTracks[_wj].isLocked()) return "ERR:La piste du style est verrouillée."; }
}
var _wr = _wh && _wh.projectItem ? String(_wh.projectItem.name) : ""; if (_wh && !_wa && (_w8.modele ? _wr !== _w8.modele : _wr.indexOf(CO_TABLE) === 0)) { _wa = { d: Number(_wh.start.ticks), f: Number(_wh.end.ticks) }; if (_wb.videoTracks[_wj].isLocked()) return "ERR:La piste du style est verrouillée."; }
if (_w8.vite && (!_wh || _wa)) return "ERR:relire";
if (!_wh || _wa) {
var _ws = _w8.modele ? coBaseModele(_w8.modele) : rtModele(_wb), _wt = [coEffet(["ASC CDL"]), coEffet(["Couleur Lumetri", "Lumetri Color"])], _wu = -1;
if (!_ws) return "ERR:Calque modèle absent."; if (!_wt[0] || !_wt[1]) return "ERR:Effet couleur introuvable dans ce Premiere."; if (!(_wl > 0)) return "ERR:La séquence est vide.";
if (_wa) { _wk = _wa.d; _wl = _wa.f; _wh.remove(false, false); }
else {
for (_wf = 0; _wf < _wb.videoTracks.numTracks; _wf++) if (_wb.videoTracks[_wf].clips.numItems) _wu = _wf;
for (_wf = _wu + 1; _wf < _wb.videoTracks.numTracks && _wj < 0; _wf++) if (!_wb.videoTracks[_wf].isLocked() && !_wb.videoTracks[_wf].isMuted()) _wj = _wf;
if (_wj < 0) { var _wv = _wb.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _wv, 0); if (_wb.videoTracks.numTracks <= _wv) return "ERR:Ajoute une piste vidéo en haut."; _wj = _wv; }
}
_ws.setInPoint(0, 4); _ws.setOutPoint((_wl - _wk) / RT_TICKS, 4); _wb.videoTracks[_wj].overwriteClip(_ws, rtT(_wk)); _wh = null;
for (_wd = 0; _wd < _wb.videoTracks[_wj].clips.numItems; _wd++) if (Math.abs(Number(_wb.videoTracks[_wj].clips[_wd].start.ticks) - _wk) < _wc / 2) _wh = _wb.videoTracks[_wj].clips[_wd];
if (!_wh) return "ERR:Calque non posé."; _w9 = _wh;
if (Math.abs(Number(_wh.end.ticks) - _wl) > _wc / 2) _wh.end = rtT(_wl);
_wh.name = CO_NOM;
for (_wd = 0; _wd < _wi.length; _wd++) if (_wi[_wd].avant && _wi[_wd].on) { _wn = coEffet(_wi[_wd].noms); if (_wn) coPoseFx(_wh, _wj, _wn); }
if (!coPoseFx(_wh, _wj, _wt[0]) || !coPoseFx(_wh, _wj, _wt[1])) { _wh.remove(false, false); return "ERR:Effets du style non posés."; }
}
for (_wd = 0; _wd < _wi.length; _wd++) if (_wi[_wd].on && !coTrouveFx(_wh, _wi[_wd])) {
_wn = coEffet(_wi[_wd].noms); _we = _wn ? coPoseFx(_wh, _wj, _wn) : null; if (!_we) { _wm.push(_wi[_wd].k); continue; } if (_wi[_wd].sel) _we.properties[_wi[_wd].sel[0]].setValue(_wi[_wd].sel[1], false);
}
var _ww = null, _wx = null, _wy = []; for (_we = 0; _we < _wh.components.numItems; _we++) { if (_wh.components[_we].matchName === CO_CDL) _ww = _wh.components[_we]; if (_wh.components[_we].matchName === CO_LUM) _wx = _wh.components[_we]; }
if (!_ww || !_wx) { if (_w9) _w9.remove(false, false); return "ERR:Effets du style introuvables."; }
for (_wd = 0; _wd < _w8.cdl.length; _wd++) coNote(_ww, [[_wd, _w8.cdl[_wd]]], _wy);
coNote(_wx, _w8.lum, _wy);
for (_wd = 0; _wd < _wi.length; _wd++) if (_wo = coTrouveFx(_wh, _wi[_wd])) coNoteFx(_wo.k, _wi[_wd], _wy);
coNote(_wh.components[0], [[0, _w8.force]], _wy); coEcrisTout(_wy, true); if (_w8.vite !== 2 && _wh.name !== _w8.nom) _wh.name = _w8.nom;  if (rtOff(_wh)) _wh.disabled = false;
return "OK:" + Math.round(Number(_wh.end.ticks) / _wc) + "/" + Math.round(Number(_w8.fin) / _wc) + "/" + _wm.join(",");
} catch (_wz) { try { if (_w9) _w9.remove(false, false); } catch (_x0) {} return "ERR:" + _wz.toString() + " (ligne " + _wz.line + ")"; }
}
var SFX_NOM = "SFX · ";
function sfxItem(_x1) {
var _x2 = app.project.rootItem, _x3 = null, _x4, _x5 = new File(_x1).fsName; for (_x4 = 0; _x4 < _x2.children.numItems; _x4++) if (_x2.children[_x4].name === "RED SFX" && _x2.children[_x4].type === 2) _x3 = _x2.children[_x4];
if (!_x3) _x3 = _x2.createBin("RED SFX");
function _x6() { for (var _x8 = _x3.children.numItems - 1; _x8 >= 0; _x8--) try { if (rtMeme(_x3.children[_x8].getMediaPath(), _x5)) return _x3.children[_x8]; } catch (_x9) {} return null; }
var _x7 = _x6(); if (_x7) return _x7; if (!new File(_x1).exists) return null; app.project.importFiles([_x5], true, _x3, false); return _x6();
}
function sfxTrouve(_xa, _xb, _xc) { if (_xb >= _xa.audioTracks.numTracks) return null; var _xd = _xa.audioTracks[_xb].clips; for (var _xe = 0; _xe < _xd.numItems; _xe++) if (String(_xd[_xe].start.ticks) === String(_xc) && _xd[_xe].name.indexOf(SFX_NOM) === 0) return _xd[_xe]; return null; }
function sfxPose(_xf) {
var _xg = null;
try {
var _xh = app.project.activeSequence, _xi, _xj; if (!_xh) return "ERR:Ouvre une séquence d'abord."; if (_xf.seq && _xf.seq !== _xh.sequenceID) return "ERR:La séquence a changé.";
var _xk = sfxItem(_xf.f); if (!_xk) return "ERR:Son introuvable : " + _xf.nom;
var _xl = Number(_xh.timebase), _xm = RT_TICKS, _xn = Number(_xf.cible), _xo = _xn - _xf.pic / _xf.v * _xm, _xp = 0; if (_xo < 0) { _xp = -_xo / _xm * _xf.v; _xo = 0; }
_xo = Math.round(_xo / _xl) * _xl; var _xq = _xo + (_xf.fin - _xp) / _xf.v * _xm, _xr = _xl * 4, _xs = _xo + (_xf.duree - _xp) * _xm; if (_xq - _xo < _xl * 2) return "ERR:Son trop court à cet endroit.";
var _xt = _xf.ancien ? sfxTrouve(_xh, _xf.ancien.piste, _xf.ancien.start) : null, _xu = _xt ? _xf.ancien.piste : -1; if (_xf.ancien && !_xt) return "ERR:Ce son a été déplacé ou enlevé : repose-le."; if (_xt) _xt.remove(false, false);
function _xv(_y5) { var _y6 = _xh.audioTracks[_y5]; try { if (_y6.isLocked() || _y6.isMuted()) return false; } catch (_y8) {} for (var _y7 = 0; _y7 < _y6.clips.numItems; _y7++) if (Number(_y6.clips[_y7].start.ticks) < Math.max(_xq, _xs) + _xr && Number(_y6.clips[_y7].end.ticks) > _xo - _xr) return false; return true; }
var _xw = _xu >= 0 && _xv(_xu) ? _xu : -1; for (_xj = 1; _xj < _xh.audioTracks.numTracks && _xw < 0; _xj++) if (_xv(_xj)) _xw = _xj;
app.enableQE(); if (_xw < 0) { var _xx = _xh.audioTracks.numTracks; qe.project.getActiveSequence().addTracks(0, 0, 1, 1, _xx); if (_xh.audioTracks.numTracks <= _xx) return "ERR:Ajoute une piste audio libre."; _xw = _xx; }
_xk.setInPoint(_xp, 4); _xk.setOutPoint(_xf.duree, 4); var _xy = _xh.audioTracks[_xw]; _xy.overwriteClip(_xk, rtT(_xo));
for (_xi = 0; _xi < _xy.clips.numItems; _xi++) if (Math.abs(Number(_xy.clips[_xi].start.ticks) - _xo) < _xl / 2) _xg = _xy.clips[_xi]; if (!_xg) return "ERR:Son non posé.";
_xg.name = SFX_NOM + _xf.nom; var _xz = 1;
if (Math.abs(_xf.v - 1) > 0.004) {
var _y0 = qe.project.getActiveSequence().getAudioTrackAt(_xw), _y1 = null; for (_xi = 0; _xi < _y0.numItems; _xi++) { var _y2 = _y0.getItemAt(_xi); if (_y2 && _y2.type === "Clip" && String(_y2.start.ticks) === String(_xg.start.ticks)) _y1 = _y2; }
if (_y1) _y1.setSpeed(_xf.v, "", false, _xf.ton === true, false);
for (_xi = 0; _xi < _xy.clips.numItems; _xi++) if (Math.abs(Number(_xy.clips[_xi].start.ticks) - _xo) < _xl / 2) _xg = _xy.clips[_xi];
_xz = Number(_xg.getSpeed()) || 1; if (Math.abs(_xz - 1) < 0.004 && _y1) _xz = _xf.v;
}
_xg.end = rtT(Number(_xg.start.ticks) + Math.max(_xl, Math.round((_xf.fin - _xp) / _xz * _xm / _xl) * _xl));
var _y3 = _xn - (Number(_xg.start.ticks) + (_xf.pic - _xp) / _xz * _xm); if (!_xp && Math.abs(_y3) > _xl / 2 && Math.abs(_y3) < _xr) { var _y4 = new Time(); _y4.ticks = String(Math.round(_y3 / _xl) * _xl); _xg.move(_y4); }
_xg.components[0].properties[1].setValue(Math.pow(10, (Math.min(15, _xf.db) - 15) / 20), true);
return "OK:" + _xw + "/" + _xg.start.ticks + "/" + Math.round((Number(_xg.start.ticks) + (_xf.pic - _xp) / _xz * _xm - _xn) / _xm * 1000) + "/" + Math.round(_xz * 100);
} catch (_y9) { try { if (_xg) _xg.remove(false, false); } catch (_ya) {} return "ERR:" + _y9.toString() + " (ligne " + _y9.line + ")"; }
}
function sfxEnleve(_yb) {
try {
var _yc = app.project.activeSequence, _yd = 0, _ye, _yf, _yg; if (!_yc) return "ERR:Ouvre une séquence d'abord.";
if (_yb) { for (_ye = 0; _ye < _yb.length; _ye++) { _yg = sfxTrouve(_yc, _yb[_ye][0], _yb[_ye][1]); if (_yg) { _yg.remove(false, false); _yd++; } } return "OK:" + _yd; }
var _yh = Number(_yc.getPlayerPosition().ticks); for (_yf = _yc.audioTracks.numTracks - 1; _yf >= 0 && !_yd; _yf--) for (_ye = 0; _ye < _yc.audioTracks[_yf].clips.numItems; _ye++) { _yg = _yc.audioTracks[_yf].clips[_ye]; if (_yg.name.indexOf(SFX_NOM) === 0 && Number(_yg.start.ticks) <= _yh && Number(_yg.end.ticks) > _yh) { _yg.remove(false, false); _yd++; break; } }
return "OK:" + _yd;
} catch (_yi) { return "ERR:" + _yi.toString(); }
}
var LUM_NOM = "LUMIÈRE ";
function lumEst(_yj) { return _yj.name.indexOf(LUM_NOM) === 0; }
function lumDansPlan(_yk, _yl) {
for (var _ym = _yk.videoTracks.numTracks - 1; _ym >= 0; _ym--) { var _yn = _yk.videoTracks[_ym]; if (_yn.isMuted()) continue; for (var _yo = 0; _yo < _yn.clips.numItems; _yo++) { var _yp = _yn.clips[_yo]; if (Number(_yp.start.ticks) <= _yl && Number(_yp.end.ticks) > _yl && !lumEst(_yp) && coFilme(_yp)) return { c: _yp, p: _ym }; } }
return null;
}
function lumFiche(_yq, _yr, _ys) { return { p: _ys, s: String(_yr.start.ticks), e: String(_yr.end.ticks), nom: _yr.name }; }
function rtChoisi(_yt, _yu) { try { var _yv = _yt.getSelection(), _yw; if (!_yv) return true; for (_yw = 0; _yw < _yv.length; _yw++) if (_yv[_yw] && _yu(_yv[_yw])) return true; return false; } catch (_yx) { return true; } }
function lumPlan(_yy) {
try {
var _yz = app.project.activeSequence; if (!_yz) return rtJson({ err: "Ouvre une séquence d'abord." });
var _z0 = Number(_yz.getPlayerPosition().ticks), _z1 = [], _z2, _z3, _z4, _z5 = null, _z6 = 0, _z7 = null, _z8 = "", _z9 = _yz.videoTracks, _za = _z9.numTracks, _zb, _zc, _zd, _ze = _yy || rtChoisi(_yz, lumEst);
for (_z2 = 0; _z2 < _za; _z2++) {
_zb = _z9[_z2].clips; _zc = _zb.numItems; if (!_zc) continue; _zd = _z9[_z2].isMuted();
for (_z3 = 0; _z3 < _zc; _z3++) {
_z4 = _zb[_z3];
if (_ze && _z4.isSelected()) { if (lumEst(_z4)) { _z6++; _z5 = { piste: _z2, start: String(_z4.start.ticks), nom: _z4.name }; } else if (_yy && coFilme(_z4)) _z1.push(lumFiche(_yz, _z4, _z2)); }
if (_yy || Number(_z4.start.ticks) > _z0 || Number(_z4.end.ticks) <= _z0) continue;
if (lumEst(_z4)) { if (!rtOff(_z4)) _z8 += "L"; continue; } if (poEst(_z4)) { if (!rtOff(_z4)) _z8 += "P"; continue; }
if (!_zd && !(_z7 && _z7.p === _z2) && coFilme(_z4)) _z7 = { c: _z4, p: _z2 };
}
}
if (_z7) _z1.push(lumFiche(_yz, _z7.c, _z7.p));
var _zf = ""; try { _zf = new File(rtChemin(app.project.path)).parent.fsName; } catch (_zh) {}
var _zg = 0; try { _zg = Number(_yz.getSettings().workingColorSpace.transferCharacteristic); } catch (_zi) {}
return rtJson({ id: _yz.sequenceID, w: Number(_yz.frameSizeHorizontal), h: Number(_yz.frameSizeVertical), im: Number(_yz.timebase), fps: RT_TICKS / Number(_yz.timebase), pos: String(_z0), dossier: _zf, hdr: _zg === 16 || _zg === 18, lum: _z6 === 1 ? _z5 : null, ici: _yy ? null : _z8, plans: _z1 });
} catch (_zj) { return rtJson({ err: _zj.toString() + " (ligne " + _zj.line + ")" }); }
}
var lumJpg = true;
function lumPhoto(_zk, _zl) {
var _zm = app.project.activeSequence; if (rtSuite(_zm, Number(_zm.getPlayerPosition().ticks), 1, [_zk], "jpg", !_zl)) return;
if (lumJpg) { try {
var _zn = new File(_zk).fsName, _zo = new File(_zn + ".jpg"), _zp, _zq = new File(_zn), _zr = qe.project.getActiveSequence(); if (_zo.exists) _zo.remove(); _zr.exportFrameJPEG(_zr.CTI.timecode, _zn);
for (_zp = 0; _zp < 8; _zp++) { if (_zo.exists && _zo.length > 0) return; if (_zq.exists && _zq.length > 0 && _zq.rename(decodeURI(_zo.name))) return; $.sleep(40); }
} catch (_zs) {} lumJpg = false; }
rtPhotoPng(_zk);
}
function lumVue(_zt) { try { if (!app.project.activeSequence) return "NON"; app.enableQE(); lumPhoto(_zt); return "OK"; } catch (_zu) { return "ERR:" + _zu.toString(); } }
function lumPhotos(_zv, _zw, _zx, _zy, _zz) {
var _100 = app.project.activeSequence, _101 = [], _102 = "OK", _103, _104 = null, _105, _106, _107;
try {
if (!_100 || _100.sequenceID !== _zv) return "ERR:La séquence a changé."; var _108 = coPlan(_zw, _zx); if (!_108) return "ERR:Le plan a bougé, recommence.";
var _109 = Number(_100.timebase), _10a = Number(_108.start.ticks), _10b = _10a + _zy[0] * _109, _10c = _10a + (_zy[_zy.length - 1] + 1) * _109; _104 = _100.getPlayerPosition().ticks;
for (_105 = _zw + 1; _105 < _100.videoTracks.numTracks; _105++) for (_106 = 0; _106 < _100.videoTracks[_105].clips.numItems; _106++) { _103 = _100.videoTracks[_105].clips[_106]; if (Number(_103.start.ticks) < _10c && Number(_103.end.ticks) > _10b && !rtOff(_103) && !coEstBase(_103)) { _103.disabled = true; _101.push(_103); } }
app.enableQE(); var _10d = _zy[_zy.length - 1] - _zy[0] + 1, _10e = []; for (_106 = 0; _106 < _10d; _106++) _10e.push(null); for (_106 = 0; _106 < _zy.length; _106++) _10e[_zy[_106] - _zy[0]] = _zz + _zy[_106];
if (_10d > 3 * _zy.length || !rtSuite(_100, _10b, _10d, _10e, "jpg", true)) for (_106 = 0; _106 < _zy.length; _106++) { _100.setPlayerPosition(String(_10a + _zy[_106] * _109)); lumPhoto(_zz + _zy[_106]); }
} catch (_10f) { _102 = "ERR:" + _10f.toString(); }
for (_107 = 0; _107 < _101.length; _107++) try { _101[_107].disabled = false; } catch (_10g) {}
if (_104 !== null) try { _100.setPlayerPosition(String(_104)); } catch (_10h) {}
return _102;
}
function lumItem(_10i) {
var _10j = app.project.rootItem, _10k = null, _10l, _10m = new File(_10i).fsName; for (_10l = 0; _10l < _10j.children.numItems; _10l++) if (_10j.children[_10l].name === "RED LUMIÈRES" && _10j.children[_10l].type === 2) _10k = _10j.children[_10l];
if (!_10k) _10k = _10j.createBin("RED LUMIÈRES");
function _10n() { for (var _10p = _10k.children.numItems - 1; _10p >= 0; _10p--) try { if (rtMeme(_10k.children[_10p].getMediaPath(), _10m)) return _10k.children[_10p]; } catch (_10q) {} return null; }
var _10o = _10n(); if (_10o) return _10o; if (!new File(_10i).exists) return null; app.project.importFiles([_10m], true, _10k, false); return _10n();
}
function lumTrouve(_10r, _10s) { if (!_10s || _10s.piste >= _10r.videoTracks.numTracks) return null; var _10t = _10r.videoTracks[_10s.piste].clips; for (var _10u = 0; _10u < _10t.numItems; _10u++) if (String(_10t[_10u].start.ticks) === String(_10s.start) && lumEst(_10t[_10u])) return _10t[_10u]; return null; }
function lumGlow(_10v, _10w, _10x, _10y) {
var _10z = app.project.activeSequence, _110, _111, _112, _113 = Number(_10w), _114 = Number(_10x), _115, _116; for (_110 = _10v + 1; _110 < _10z.videoTracks.numTracks; _110++) { _112 = _10z.videoTracks[_110].clips; var _117 = false; for (_111 = 0; _111 < _112.numItems; _111++) { _115 = _112[_111]; _116 = Math.min(_114, Number(_115.end.ticks)) - Math.max(_113, Number(_115.start.ticks)); if (_116 <= 0) continue; if (_115.name === LUM_NOM + _10y && _116 > (_114 - _113) / 2 && _116 > (Number(_115.end.ticks) - Number(_115.start.ticks)) / 2) return "OK:" + rtJson({ piste: _110, start: String(_115.start.ticks) }); if (!lumEst(_115) && coFilme(_115) && Math.abs(Number(_115.start.ticks) - _113) < Number(_10z.timebase)) _117 = true; } if (_117) break; } return "OK:null";
}
function lumLa(_118) { return lumTrouve(app.project.activeSequence, _118) ? "OK:1" : "OK:0"; }
function lumPose(_119) {
var _11a = null;
try {
var _11b = app.project.activeSequence, _11c, _11d, _11e; if (!_11b || _11b.sequenceID !== _119.id) return "ERR:La séquence a changé."; var _11f = coPlan(_119.p, _119.s); if (!_11f) return "ERR:Le plan a bougé, recommence.";
var _11g = _119.suite ? poItem(_119.f, true, RT_TICKS / Number(_11b.timebase)) : lumItem(_119.f); if (!_11g) return "ERR:Image de lumière introuvable.";
var _11h = Number(_11b.timebase), _11i = Number(_11f.start.ticks), _11j = Number(_11f.end.ticks), _11k = lumTrouve(_11b, _119.ancien), _11l = _11k ? _119.ancien.piste : -1; if (_11k) _11k.remove(false, false);
_11g.setInPoint(0, 4); _11g.setOutPoint((_11j - _11i - _11h / 4) / RT_TICKS, 4); var _11m = _11j;
function _11n(_11w) { var _11x = _11b.videoTracks[_11w]; if (_11x.isLocked() || _11x.isMuted()) return false; for (var _11y = 0; _11y < _11x.clips.numItems; _11y++) if (Number(_11x.clips[_11y].start.ticks) < Math.max(_11j, _11m) - _11h / 2 && Number(_11x.clips[_11y].end.ticks) > _11i + _11h / 2) return false; return true; }
var _11o = _11l > _119.p && _11n(_11l) ? _11l : -1; for (_11d = _119.p + 1; _11d < _11b.videoTracks.numTracks && _11o < 0; _11d++) if (_11n(_11d)) _11o = _11d;
if (_11o < 0) { app.enableQE(); var _11p = _11b.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _11p, 0); if (_11b.videoTracks.numTracks <= _11p) return "ERR:Ajoute une piste vidéo libre au-dessus."; _11o = _11p; }
var _11q = _11b.videoTracks[_11o]; _11q.overwriteClip(_11g, rtT(_11i)); for (_11e = 0; _11e < _11q.clips.numItems; _11e++) if (Math.abs(Number(_11q.clips[_11e].start.ticks) - _11i) < _11h / 2) _11a = _11q.clips[_11e]; if (!_11a) return "ERR:Lumière non posée.";
_11a.end = rtT(_11j); if (Math.abs(Number(_11a.end.ticks) - _11j) > _11h) { _11a.remove(false, false); return "ERR:Longueur refusée par Premiere."; }
_11a.name = LUM_NOM + _119.nom; var _11r = _11a.components[0], _11s = _11a.components[1], _11t = Number(_11a.inPoint.ticks);
_11r.properties[1].setValue(22, false); _11s.properties[1].setValue(_119.ech, false); _11s.properties[4].setValue(_119.rot, false);
function _11u(_11z, _120, _121) { if (_120.length === 1) { _11z.setValue(_121(_120[0]), false); return; } _11z.setTimeVarying(true); for (var _122 = 0; _122 < _120.length; _122++) { var _123 = new Time(); _123.ticks = String(Math.round(_11t + _120[_122][0] * _11h)); _11z.addKey(_123); _11z.setValueAtKey(_123, _121(_120[_122]), _122 === _120.length - 1); } }
_11u(_11r.properties[0], _119.V, function (_124) { return _124[1]; }); _11u(_11s.properties[0], _119.P, function (_125) { return [_125[1], _125[2]]; });
try { var _11v = _11b.getSelection(); for (_11c = 0; _11v && _11c < _11v.length; _11c++) _11v[_11c].setSelected(false, false); _11a.setSelected(false, true); } catch (_126) {}
return "OK:" + _11o + "/" + _11a.start.ticks;
} catch (_127) { try { if (_11a) _11a.remove(false, false); } catch (_128) {} return "ERR:" + _127.toString() + " (ligne " + _127.line + ")"; }
}
function lumEnleve() {
try {
var _129 = app.project.activeSequence, _12a = 0, _12b, _12c, _12d; if (!_129) return "ERR:Ouvre une séquence d'abord."; var _12e = Number(_129.getPlayerPosition().ticks);
for (_12b = _129.videoTracks.numTracks - 1; _12b >= 0; _12b--) for (_12c = _129.videoTracks[_12b].clips.numItems - 1; _12c >= 0; _12c--) { _12d = _129.videoTracks[_12b].clips[_12c]; if (lumEst(_12d) && _12d.isSelected()) { _12d.remove(false, false); _12a++; } }
for (_12b = _129.videoTracks.numTracks - 1; _12b >= 0 && !_12a; _12b--) for (_12c = 0; _12c < _129.videoTracks[_12b].clips.numItems; _12c++) { _12d = _129.videoTracks[_12b].clips[_12c]; if (lumEst(_12d) && Number(_12d.start.ticks) <= _12e && Number(_12d.end.ticks) > _12e) { _12d.remove(false, false); _12a++; break; } }
return "OK:" + _12a;
} catch (_12f) { return "ERR:" + _12f.toString(); }
}
function cbCouleur(_12g) { try { var _12h = _12g.getColorValue(); return !!_12h && _12h.length === 4; } catch (_12i) { return false; } }
function cbPlan(_12j, _12k, _12l) {
var _12m = { p: _12k, s: String(_12j.start.ticks), nom: _12j.name, P: [] }, _12n, _12o, _12p, _12q, _12r, _12s, _12t, _12u = 1, _12v = false; try { _12u = Math.abs(_12j.getSpeed()) || 1; _12v = !!_12j.isSpeedReversed(); } catch (_12w) {}
try { _12m.inv = _12v || Math.abs(Number(_12j.outPoint.ticks) - Number(_12j.inPoint.ticks) - Number(_12j.end.ticks) + Number(_12j.start.ticks)) > RT_TICKS / 10; } catch (_12x) {}
_12m.a = Math.round(_12u * Number(_12j.inPoint.ticks)); _12m.z = _12m.a + Math.round(_12u * (Number(_12j.end.ticks) - Number(_12j.start.ticks)));
_12m.v = _12u; _12m.tete = String(Math.round(_12u * (Number(_12j.inPoint.ticks) + (_12v ? Number(_12j.end.ticks) - _12l : _12l - Number(_12j.start.ticks)))));
for (_12n = 0; _12n < _12j.components.numItems; _12n++) for (_12o = 0; _12o < _12j.components[_12n].properties.numItems; _12o++) {
_12r = _12j.components[_12n].properties[_12o]; try { if (!_12r.isTimeVarying()) continue; _12q = _12r.getKeys(); if (!_12q || _12q.length < 2) continue; if (cbCouleur(_12r)) continue; _12t = []; for (_12p = 0; _12p < _12q.length && _12t; _12p++) { _12s = _12r.getValueAtKey(_12q[_12p]); if (typeof _12s === "number") _12t.push([String(_12q[_12p].ticks), _12s]); else if (_12s && _12s.length === 2 && typeof _12s[0] === "number") _12t.push([String(_12q[_12p].ticks), [_12s[0], _12s[1]]]); else _12t = null; } if (_12t) _12m.P.push({ c: _12n, i: _12o, m: _12j.components[_12n].matchName, n: _12r.displayName, K: _12t }); } catch (_12y) {}
}
return _12m;
}
function cbNous(_12z) { return rtEstRed(_12z) || shuEst(_12z) || lumEst(_12z) || poEst(_12z) || /^3D( ·| FOND)/.test(_12z.name); }
function cbLit() {
try {
var _130 = app.project.activeSequence, _131 = [], _132, _133, _134, _135, _136 = 0; if (!_130) return rtJson({ err: "Ouvre une séquence d'abord." }); var _137 = Number(_130.getPlayerPosition().ticks);
for (_132 = 0; _132 < _130.videoTracks.numTracks; _132++) for (_133 = 0; _133 < _130.videoTracks[_132].clips.numItems && _131.length < 40; _133++) { _134 = _130.videoTracks[_132].clips[_133]; if (_134.isSelected() && !cbNous(_134)) { _136++; _135 = cbPlan(_134, _132, _137); if (_135.P.length) _131.push(_135); } }
for (_132 = _130.videoTracks.numTracks - 1; _132 >= 0 && !_136 && !_131.length; _132--) if (!_130.videoTracks[_132].isMuted()) for (_133 = 0; _133 < _130.videoTracks[_132].clips.numItems; _133++) { _134 = _130.videoTracks[_132].clips[_133]; if (Number(_134.start.ticks) <= _137 && Number(_134.end.ticks) > _137 && !cbNous(_134) && !rtOff(_134)) { _135 = cbPlan(_134, _132, _137); if (_135.P.length) { _131.push(_135); break; } } }
return rtJson({ id: _130.sequenceID, im: Number(_130.timebase), choix: _136, L: _131 });
} catch (_138) { return rtJson({ err: _138.toString() + " (ligne " + _138.line + ")" }); }
}
function cbPose(_139) {
try {
var _13a = app.project.activeSequence; if (!_13a || _13a.sequenceID !== _139.id) return "ERR:La séquence a changé."; var _13b = _13a.videoTracks[_139.p].clips, _13c = null, _13d, _13e, _13f = 0; for (_13d = 0; _13d < _13b.numItems; _13d++) if (String(_13b[_13d].start.ticks) === String(_139.s)) _13c = _13b[_13d];
var _13g = _13c && _13c.components[_139.c]; if (!_13g || _13g.matchName !== _139.m) return "ERR:Le plan a changé, recommence."; var _13h = _13g.properties[_139.i], _13i = Number(_13a.timebase) / 4;
function _13j(_13w) { var _13x = new Time(); _13x.ticks = String(Math.round(_13w)); return _13x; }
var _13k = _13h.getKeys(), _13l = []; for (_13e = 0; _13e < _13k.length; _13e++) _13l.push(Number(_13k[_13e].ticks));
if (_139.B) {
var _13m = _13j(Number(_139.B.a)), _13n = _13j(Number(_139.B.z)), _13o = _13j(_139.B.n);
try { _13h.removeKeyRange(_13m, _13n, false); _13h.addKey(_13o); _13h.setValueAtKey(_13o, _139.B.v, false); } catch (_13y) { try { _13h.removeKeyRange(_13m, _13n, false); } catch (_13z) {} _13o = _13j(_139.B.t); _13h.addKey(_13o); _13h.setValueAtKey(_13o, _139.B.v, true); throw _13y; }
_13k = _13h.getKeys(); _13l = []; for (_13e = 0; _13e < _13k.length; _13e++) _13l.push(Number(_13k[_13e].ticks));
}
try {
for (_13d = 0; _13d < _139.S.length; _13d++) { var _13p = _139.S[_13d], _13q = Number(_13p[0]), _13r = Number(_13p[1]), _13s = false; for (_13e = 0; _13e < _13l.length; _13e++) if (_13l[_13e] > _13q + _13i && _13l[_13e] < _13r - _13i) { _13s = true; break; } if (_13s) _13h.removeKeyRange(_13j(_13q + _13i), _13j(_13r - _13i), false); for (_13e = 0; _13e < _13p[2].length; _13e++) { var _13t = _13j(_13p[2][_13e][0]); _13h.addKey(_13t); _13h.setValueAtKey(_13t, _13p[2][_13e][1], false); _13f++; } }
} catch (_140) {
for (_13e = 0; _13e <= _13d && _13e < _139.S.length; _13e++) try { _13h.removeKeyRange(_13j(Number(_139.S[_13e][0]) + _13i), _13j(Number(_139.S[_13e][1]) - _13i), false); } catch (_141) {} throw _140;
}
_13k = _13h.getKeys(); _13h.setValueAtKey(_13k[0], _13h.getValueAtKey(_13k[0]), true); var _13u = []; for (_13e = 0; _13e < _13k.length; _13e++) { var _13v = _13h.getValueAtKey(_13k[_13e]); _13u.push([String(_13k[_13e].ticks), typeof _13v === "number" ? _13v : [_13v[0], _13v[1]]]); } return "OK:" + rtJson(_13u);
} catch (_142) { return "ERR:" + _142.toString() + " (ligne " + _142.line + ")"; }
}
function cbmLit() {
try {
var _143 = app.project.activeSequence, _144 = [], _145, _146, _147, _148 = 0; if (!_143) return rtJson({ err: "Ouvre une séquence d'abord." }); var _149 = Number(_143.getPlayerPosition().ticks);
function _14a(_14b, _14c) {
var _14d = cbPlan(_14b, _14c, _149), _14e, _14f, _14g, _14h, _14i = -1; for (_14e = 0; _14e < _14b.components.numItems; _14e++) if (_14b.components[_14e].matchName === "AE.ADBE Motion") { _14i = _14e; break; } if (_14i < 0) return; _14g = _14b.components[_14i]; _14d.c = _14i; _14d.V = {}; _14d.K = {}; _14d.uni = true; try { _14d.uni = !!_14g.properties[3].getValue(); } catch (_14o) {}
for (_14e = 0; _14e < 3; _14e++) { _14f = [0, 1, 4][_14e]; _14h = _14g.properties[_14f]; if (_14h.isTimeVarying()) { var _14j = _14h.getKeys(), _14k = []; for (var _14l = 0; _14j && _14l < _14j.length; _14l++) { var _14m = _14h.getValueAtKey(_14j[_14l]); _14k.push([String(_14j[_14l].ticks), typeof _14m === "number" ? _14m : [_14m[0], _14m[1]]]); } _14d.K[_14f] = _14k; } else { var _14n = _14h.getValue(); _14d.V[_14f] = typeof _14n === "number" ? _14n : [_14n[0], _14n[1]]; } }
_14d.dans = Number(_14b.start.ticks) <= _149 && Number(_14b.end.ticks) > _149; delete _14d.P; _144.push(_14d);
}
for (_145 = 0; _145 < _143.videoTracks.numTracks; _145++) for (_146 = 0; _146 < _143.videoTracks[_145].clips.numItems && _144.length < 60; _146++) { _147 = _143.videoTracks[_145].clips[_146]; if (_147.isSelected() && !cbNous(_147)) { _148++; _14a(_147, _145); } }
for (_145 = _143.videoTracks.numTracks - 1; _145 >= 0 && !_148 && !_144.length; _145--) if (!_143.videoTracks[_145].isMuted()) for (_146 = 0; _146 < _143.videoTracks[_145].clips.numItems; _146++) { _147 = _143.videoTracks[_145].clips[_146]; if (Number(_147.start.ticks) <= _149 && Number(_147.end.ticks) > _149 && !cbNous(_147) && !rtOff(_147)) { _14a(_147, _145); break; } }
return rtJson({ id: _143.sequenceID, im: Number(_143.timebase), L: _144 });
} catch (_14p) { return rtJson({ err: _14p.toString() + " (ligne " + _14p.line + ")" }); }
}
function cbmPose(_14q) {
var _14r = null;
try {
var _14s = app.project.activeSequence; if (!_14s || _14s.sequenceID !== _14q.id) return "ERR:La séquence a changé."; var _14t = _14s.videoTracks[_14q.p].clips, _14u = null, _14v, _14w, _14x; for (_14v = 0; _14v < _14t.numItems; _14v++) if (String(_14t[_14v].start.ticks) === String(_14q.s)) _14u = _14t[_14v];
var _14y = _14u && _14u.components[_14q.c]; if (!_14y || _14y.matchName !== "AE.ADBE Motion") return "ERR:Le plan a changé, recommence."; _14r = _14y.properties[_14q.i];
if (_14r.isTimeVarying()) _14r.setTimeVarying(false); if (!_14q.K) { _14r.setValue(_14q.base, true); return "OK:[]"; }
_14r.setValue(_14q.base, false); _14r.setTimeVarying(true); var _14z = {}, _150 = Number(_14s.timebase) / 8, _151, _152 = [], _153;
for (_14w = 0; _14w < _14q.K.length; _14w++) { var _154 = new Time(); _154.ticks = String(_14q.K[_14w][0]); _14r.addKey(_154); _14r.setValueAtKey(_154, _14q.K[_14w][1], false); }
_151 = _14r.getKeys(); for (_14v = _151.length - 1; _14v >= 0; _14v--) { _153 = false; for (_14w = 0; _14w < _14q.K.length && !_153; _14w++) _153 = Math.abs(Number(_151[_14v].ticks) - Number(_14q.K[_14w][0])) < _150; if (!_153) _14r.removeKey(_151[_14v]); }
_151 = _14r.getKeys(); _14r.setValueAtKey(_151[0], _14r.getValueAtKey(_151[0]), true); for (_14w = 0; _14w < _151.length; _14w++) { var _155 = _14r.getValueAtKey(_151[_14w]); _152.push([String(_151[_14w].ticks), typeof _155 === "number" ? _155 : [_155[0], _155[1]]]); } return "OK:" + rtJson(_152);
} catch (_156) { try { _14r.setTimeVarying(false); _14r.setValue(_14q.base, true); } catch (_157) {} return "ERR:" + _156.toString() + " (ligne " + _156.line + ")"; }
}
var SHU_NOM = "LOW SHUTTER";
function shuEst(_158) { return _158.name.indexOf(SHU_NOM) === 0 && rtAdj(_158); }
function shuVieux(_159, _15a, _15b) {
var _15c = [], _15d, _15e, _15f, _15g, _15h, _15i; for (_15d = 0; _15d < _159.videoTracks.numTracks; _15d++) { _15f = _159.videoTracks[_15d].clips; for (_15e = 0; _15e < _15f.numItems; _15e++) { if (!shuEst(_15f[_15e])) continue; _15g = Number(_15f[_15e].start.ticks); _15h = Number(_15f[_15e].end.ticks); _15i = Math.min(_15b, _15h) - Math.max(_15a, _15g); if (_15i > (_15h - _15g) / 2) _15c.push({ c: _15f[_15e], p: _15d }); } } return _15c;
}
function shuPose(_15j) {
var _15k = null, _15l = 0;
try {
var _15m = app.project.activeSequence, _15n, _15o, _15p; if (!_15m || _15m.sequenceID !== _15j.id) return "ERR:La séquence a changé."; var _15q = Number(_15m.timebase), _15r = rtModele(_15m); if (!_15r) return "ERR:Calque modèle absent.";
var _15s = _15j.F.length ? coEffet(["Echo", "Écho"]) : 1, _15t = _15j.ips ? coEffet(["Postérisation temporelle", "Posterize Time"]) : 1; if (!_15s || !_15t) return "ERR:Effet absent de ce Premiere : " + (_15s ? "Postérisation temporelle" : "Echo"); if (!_15j.F.length && !_15j.ips) return "ERR:Monte la traînée ou la saccade.";
for (_15n = 0; _15n < _15j.L.length; _15n++) if (!coPlan(_15j.L[_15n][0], _15j.L[_15n][1])) return "ERR:Un plan a bougé, recommence.";
app.enableQE();
for (_15n = 0; _15n < _15j.L.length; _15n++) {
var _15u = coPlan(_15j.L[_15n][0], _15j.L[_15n][1]), _15v = Number(_15u.start.ticks), _15w = Number(_15u.end.ticks), _15x = shuVieux(_15m, _15v, _15w), _15y = -1; _15k = null;
for (_15o = 0; _15o < _15x.length; _15o++) { if (_15m.videoTracks[_15x[_15o].p].isLocked()) return "ERR:La piste du low shutter est verrouillée."; _15x[_15o].c.remove(false, false); }
for (_15p = _15j.L[_15n][0] + 1; _15p < _15m.videoTracks.numTracks && _15y < 0; _15p++) { var _15z = _15m.videoTracks[_15p], _160 = !_15z.isLocked() && !_15z.isMuted(); for (_15o = 0; _160 && _15o < _15z.clips.numItems; _15o++) if (Number(_15z.clips[_15o].start.ticks) < _15w - _15q / 2 && Number(_15z.clips[_15o].end.ticks) > _15v + _15q / 2) _160 = false; if (_160) _15y = _15p; }
if (_15y < 0) { var _161 = _15m.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _161, 0); if (_15m.videoTracks.numTracks <= _161) return "ERR:Ajoute une piste vidéo libre au-dessus."; _15y = _161; }
_15r.setInPoint(0, 4); _15r.setOutPoint((_15w - _15v) / RT_TICKS, 4); var _162 = _15m.videoTracks[_15y]; _162.overwriteClip(_15r, rtT(_15v));
for (_15o = 0; _15o < _162.clips.numItems; _15o++) if (Math.abs(Number(_162.clips[_15o].start.ticks) - _15v) < _15q / 2) _15k = _162.clips[_15o]; if (!_15k) return "ERR:Calque non posé.";
if (Math.abs(Number(_15k.end.ticks) - _15w) > _15q / 2) _15k.end = rtT(_15w); _15k.name = SHU_NOM;
for (var _163 = 0, _164 = _15j.pas || 1, _165 = Math.round((_15w - _15v) / _15q), _166 = Number(_15k.inPoint.ticks); _163 < _15j.F.length; _164 *= _15j.F[_163], _163++) {
var _167 = coPoseFx(_15k, _15y, _15s), _168 = _167 && _167.properties, _169, _16a, _16b, _16c; if (!_167 || _167.matchName !== "AE.ADBE Echo") { _15k.remove(false, false); return "ERR:Effet Echo non posé."; }
_168[0].setValue(_164 * _15q / RT_TICKS, false); _168[3].setValue(1, false); _168[4].setValue(6, false); _168[1].setTimeVarying(true); _168[2].setTimeVarying(true);
for (_169 = _15j.F[_163] - 1; _169 >= 0; _169--) { _16b = [_169 === _15j.F[_163] - 1 ? 0 : Math.max(0, _165 - (_169 + 1) * _164), _165 - 1 - _169 * _164]; if (_16b[1] < 0) continue; for (_16a = 0; _16a < 2; _16a++) { if (_16a && _16b[1] <= _16b[0]) continue; _16c = new Time(); _16c.ticks = String(Math.round(_166 + _16b[_16a] * _15q)); _168[1].addKey(_16c); _168[1].setValueAtKey(_16c, _169, false); _168[2].addKey(_16c); _168[2].setValueAtKey(_16c, _169 ? 1 / (_169 + 1) + 0.002 : 1, false); } }
}
if (_15j.ips) { var _16d = coPoseFx(_15k, _15y, _15t); if (!_16d || _16d.matchName !== "AE.ADBE Posterize Time") { _15k.remove(false, false); return "ERR:Effet de saccade non posé."; } _16d.properties[0].setValue(_15j.ips, true); }
_15l++; _15k = null;
}
return "OK:" + _15l;
} catch (_16e) { try { if (_15k) _15k.remove(false, false); } catch (_16f) {} return "ERR:" + _16e.toString() + " (ligne " + _16e.line + ")"; }
}
function shuEnleve() {
try {
var _16g = app.project.activeSequence, _16h = 0, _16i, _16j, _16k, _16l, _16m = [], _16n, _16o; if (!_16g) return "ERR:Ouvre une séquence d'abord."; _16o = Number(_16g.getPlayerPosition().ticks);
for (_16i = 0; _16i < _16g.videoTracks.numTracks; _16i++) { _16l = _16g.videoTracks[_16i].clips; for (_16j = 0; _16j < _16l.numItems; _16j++) if (_16l[_16j].isSelected()) { if (shuEst(_16l[_16j])) _16m.push(_16l[_16j]); else if (coFilme(_16l[_16j])) { _16n = shuVieux(_16g, Number(_16l[_16j].start.ticks), Number(_16l[_16j].end.ticks)); for (_16k = 0; _16k < _16n.length; _16k++) _16m.push(_16n[_16k].c); } } }
if (!_16m.length) for (_16i = _16g.videoTracks.numTracks - 1; _16i >= 0 && !_16m.length; _16i--) { _16l = _16g.videoTracks[_16i].clips; for (_16j = 0; _16j < _16l.numItems; _16j++) if (shuEst(_16l[_16j]) && Number(_16l[_16j].start.ticks) <= _16o && Number(_16l[_16j].end.ticks) > _16o) _16m.push(_16l[_16j]); }
for (_16j = 0; _16j < _16m.length; _16j++) try { _16m[_16j].remove(false, false); _16h++; } catch (_16p) {} return "OK:" + _16h;
} catch (_16q) { return "ERR:" + _16q.toString(); }
}
var D3_NOM = "3D · ", D3_FOND = "3D FOND";
function d3Est(_16r) { return _16r.name.indexOf(D3_NOM) === 0 || _16r.name.indexOf(D3_FOND) === 0; }
function d3Sous(_16s) {
var _16t = Number(_16s.getPlayerPosition().ticks), _16u, _16v, _16w, _16x = null, _16y = null, _16z = rtParNom(_16s, [D3_NOM, D3_FOND]), _170; if (!_16z.length) return null;
function _171(_176) { return _176.nom.indexOf(D3_NOM) === 0; }
for (_16w = 0; _16w < 2 && !_16x; _16w++) for (_16u = 0; _16u < _16z.length; _16u++) { _16v = _16z[_16u].c; if (_171(_16z[_16u]) && (_16w ? Number(_16v.start.ticks) <= _16t && Number(_16v.end.ticks) > _16t : _16v.isSelected())) { _16x = _16z[_16u]; break; } }
for (_16u = 0, _16w = null; _16u < _16z.length && !_16w; _16u++) if (!_171(_16z[_16u]) && _16z[_16u].c.isSelected()) _16w = _16z[_16u].c;
if (_16w && !(_16x && _16x.c.isSelected())) for (_16u = 0, _170 = null; _16u < _16z.length; _16u++) if (_171(_16z[_16u]) && String(_16z[_16u].c.start.ticks) === String(_16w.start.ticks) && (!_170 || _170.p === _16z[_16u].p)) _16x = _170 = _16z[_16u];
if (!_16x) return null;
var _172 = [_16x.c], _173 = /\((\d+)\/(\d+)\)$/.exec(_16x.c.name), _174 = true, _175;
while (_173 && _174) { _174 = false; for (_16u = 0; _16u < _16z.length; _16u++) { if (_16z[_16u].p !== _16x.p || !_171(_16z[_16u])) continue; _16v = _16z[_16u].c; _175 = /\((\d+)\/(\d+)\)$/.exec(_16z[_16u].nom); if (!_175 || _175[2] !== _173[2]) continue; if (String(_16v.end.ticks) === String(_172[0].start.ticks) && Number(_175[1]) === Number(/\((\d+)\//.exec(_172[0].name)[1]) - 1) { _172.unshift(_16v); _174 = true; } else if (String(_16v.start.ticks) === String(_172[_172.length - 1].end.ticks) && Number(_175[1]) === Number(/\((\d+)\//.exec(_172[_172.length - 1].name)[1]) + 1) { _172.push(_16v); _174 = true; } } }
for (_16u = 0; _16u < _16z.length && !_16y; _16u++) if (_16z[_16u].p < _16x.p && !_171(_16z[_16u]) && String(_16z[_16u].c.start.ticks) === String(_172[0].start.ticks)) _16y = _16z[_16u];
return { o: { c: _172[0], p: _16x.p }, f: _16y, S: _172 };
}
function d3Info() {
try {
var _177 = app.project.activeSequence; if (!_177) return rtJson({ err: "Ouvre une séquence d'abord." }); var _178 = "", _179 = d3Sous(_177); try { _178 = new File(rtChemin(app.project.path)).parent.fsName; } catch (_17a) {}
return rtJson({ id: _177.sequenceID, w: Number(_177.frameSizeHorizontal), h: Number(_177.frameSizeVertical), fps: RT_TICKS / Number(_177.timebase), dossier: _178, sur: _179 ? _179.o.c.name : "", vs: _179 ? String(_179.o.c.start.ticks) : "", pos: String(_177.getPlayerPosition().ticks), modele: !!rtModele(_177) });
} catch (_17b) { return rtJson({ err: _17b.toString() + " (ligne " + _17b.line + ")" }); }
}
function d3Suit(_17c) {
try {
var _17d = app.project.activeSequence, _17e, _17f = null, _17g, _17h; if (!_17d) return "NON"; try { _17e = _17d.getSelection(); if (_17e && _17e.length) _17f = _17e[0]; } catch (_17i) {}
_17g = _17d.sequenceID + "|" + _17d.getPlayerPosition().ticks + "|" + (_17f ? _17f.nodeId + "|" + _17f.start.ticks + "|" + _17e.length : ""); if (_17g === _17c) return "=";
_17h = d3Sous(_17d); return rtJson({ cle: _17g, seq: _17d.sequenceID, pos: _17d.getPlayerPosition().seconds, im: Number(_17d.timebase) / RT_TICKS, sur: _17h ? { id: String(_17h.S[0].nodeId), nom: _17h.S[0].name, t0: _17h.S[0].start.seconds, choisi: !!(_17f && d3Est(_17f)) } : null });
} catch (_17j) { return "NON"; }
}
function d3Audio(_17k, _17l) {
try {
var _17m = app.project.activeSequence, _17n = [], _17o = {}, _17p, _17q, _17r, _17s, _17t, _17u; for (_17p = 0; _17p < _17m.audioTracks.numTracks; _17p++) { if (_17m.audioTracks[_17p].isMuted()) continue;
for (_17q = 0; _17q < _17m.audioTracks[_17p].clips.numItems; _17q++) { _17r = _17m.audioTracks[_17p].clips[_17q]; if (_17r.start.seconds >= _17l || _17r.end.seconds <= _17k || rtOff(_17r)) continue; _17s = ""; try { _17s = rtChemin(_17r.projectItem.getMediaPath()); } catch (_17v) {} if (!_17s) continue; _17t = _17s + "|" + _17r.start.ticks; if (_17o[_17t]) continue; _17o[_17t] = 1; _17u = 1; try { _17u = Number(_17r.getSpeed()) || 1; } catch (_17w) {} _17n.push({ f: _17s, a: _17r.start.seconds, b: _17r.end.seconds, e: _17r.inPoint.seconds * _17u, v: _17u }); } }
return rtJson({ L: _17n });
} catch (_17x) { return "ERR:" + _17x.toString(); }
}
function d3Retire(_17y) { for (var _17z = _17y.S.length - 1; _17z >= 0; _17z--) _17y.S[_17z].remove(false, false); if (_17y.f) _17y.f.c.remove(false, false); }
function d3Item(_180) {
var _181 = app.project.rootItem, _182 = null, _183, _184 = new File(_180).fsName; for (_183 = 0; _183 < _181.children.numItems; _183++) if (_181.children[_183].name === "RED 3D" && _181.children[_183].type === 2) _182 = _181.children[_183];
if (!_182) _182 = _181.createBin("RED 3D");
function _185() { for (var _187 = _182.children.numItems - 1; _187 >= 0; _187--) try { if (rtMeme(_182.children[_187].getMediaPath(), _184)) return _182.children[_187]; } catch (_188) {} return null; }
var _186 = _185(); if (_186) return _186; if (!new File(_180).exists) return null; app.project.importFiles([_184], true, _182, false); return _185();
}
function d3Vue(_189) {
var _18a = app.project.activeSequence, _18b = null, _18c = "OK"; if (!_18a) return "ERR:Ouvre une séquence d'abord.";
try {
var _18d = Number(_18a.timebase), _18e = Number(_18a.getPlayerPosition().ticks), _18f, _18g, _18h = [], _18i, _18j, _18k, _18l, _18m = rtParNom(_18a, [D3_NOM, D3_FOND]);
for (_18f = _18m.length - 1; _18f >= 0; _18f--) { _18g = _18m[_18f].c; if (!rtOff(_18g)) _18h.push([Number(_18g.start.ticks), Number(_18g.end.ticks)]); }
function _18n(_18o) { for (var _18p = 0; _18p < _18h.length; _18p++) if (_18h[_18p][0] <= _18o && _18h[_18p][1] > _18o) return _18h[_18p]; return null; }
for (_18j = 0; _18j < 2; _18j++) { _18i = _18e; _18k = 0; while ((_18l = _18n(_18i)) && _18k++ < 200) _18i = _18j ? _18l[1] : _18l[0] - _18d; if (_18i >= 0 && _18i < Number(_18a.end) && !_18n(_18i)) break; _18i = _18e; }
app.enableQE(); if (_18i !== _18e) { _18b = _18a.getPlayerPosition().ticks; _18a.setPlayerPosition(String(_18i)); }
lumPhoto(_189);
} catch (_18q) { _18c = "ERR:" + _18q.toString(); }
if (_18b !== null) _18a.setPlayerPosition(_18b);
return _18c;
}
function d3Pistes(_18r, _18s, _18t, _18u) {
var _18v = Number(_18r.timebase), _18w = -1, _18x = [], _18y, _18z, _190;
for (_18y = 0; _18y < _18r.videoTracks.numTracks; _18y++) for (_18z = 0; _18z < _18r.videoTracks[_18y].clips.numItems; _18z++) { _190 = _18r.videoTracks[_18y].clips[_18z]; if (Number(_190.start.ticks) < _18t - _18v / 2 && Number(_190.end.ticks) > _18s + _18v / 2) _18w = _18y; }
for (_18y = _18w + 1; _18y < _18r.videoTracks.numTracks && _18x.length < _18u; _18y++) if (!_18r.videoTracks[_18y].isLocked() && !_18r.videoTracks[_18y].isMuted()) _18x.push(_18y);
while (_18x.length < _18u) { app.enableQE(); var _191 = _18r.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _191, 0); if (_18r.videoTracks.numTracks <= _191) return null; _18x.push(_191); }
return _18x;
}
function d3Scene(_192) {
var _193 = null, _194;
try {
var _195 = app.project.activeSequence, _196, _197; if (!_195 || _195.sequenceID !== _192.id) return "ERR:La séquence a changé."; var _198 = d3Item(_192.fo); if (!_198) return "ERR:Fichier de la scène introuvable.";
var _199 = Number(_195.timebase), _19a = Math.round(Number(_195.getPlayerPosition().ticks) / _199) - _192.avance, _19b = _19a * _199, _19c, _19d, _19e, _19f, _19g;
if (_192.remplace) { _197 = d3Sous(_195); if (!_197) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; _19b = Number(_197.o.c.start.ticks); }
else if (_19a < 0) return "ERR:Il manque " + (-_19a) + " images avant la tête de lecture : décale ton montage, ou choisis « Début ici ».";
if (_197) d3Retire(_197);
_19c = _19b + _192.n * _199; _19d = d3Pistes(_195, _19b, _19c, 1); if (!_19d) return "ERR:Ajoute une piste vidéo libre au-dessus."; _19e = _195.videoTracks[_19d[0]];
_198.setInPoint(0, 4); _198.setOutPoint((_192.n * _199 - _199 / 4) / RT_TICKS, 4); _19e.overwriteClip(_198, rtT(_19b)); for (_194 = 0; _194 < _19e.clips.numItems; _194++) if (Math.abs(Number(_19e.clips[_194].start.ticks) - _19b) < _199 / 2) _193 = _19e.clips[_194];
if (!_193) return "ERR:Scène non posée."; _193.end = rtT(_19c); if (Math.abs(Number(_193.end.ticks) - _19c) > _199) throw new Error("Longueur refusée par Premiere."); _193.name = D3_NOM + _192.nom;
if (_192.fondu > 0) { _19f = _193.components[0].properties[0]; _19f.setTimeVarying(true); for (_194 = 0; _194 < 2; _194++) { _19g = new Time(); _19g.ticks = String(Math.round(Number(_193.inPoint.ticks) + (_194 ? _192.n - 1 : Math.max(0, _192.n - 1 - _192.fondu)) * _199)); _19f.addKey(_19g); _19f.setValueAtKey(_19g, _194 ? 0 : 100, false); } }
try { var _19h = _195.getSelection(); for (_196 = 0; _19h && _196 < _19h.length; _196++) _19h[_196].setSelected(false, false); } catch (_19i) {} _193.components[1].properties[1].setValue(_192.ech, true);
return "OK:" + _19d[0];
} catch (_19j) { if (_193) try { _193.remove(false, false); } catch (_19k) {} return "ERR:" + _19j.toString() + " (ligne " + _19j.line + ")"; }
}
function d3Pose(_19l) {
var _19m = [];
try {
var _19n = app.project.activeSequence, _19o, _19p, _19q; if (!_19n || _19n.sequenceID !== _19l.id) return "ERR:La séquence a changé.";
var _19r, _19s, _19t = _19l.ff ? d3Item(_19l.ff) : (_19l.deco ? rtModele(_19n) : null); for (_19o = 0; _19o < _19l.L.length; _19o++) if (!(_19l.L[_19o].it = d3Item(_19l.L[_19o].fo))) return "ERR:Fichier de l'objet introuvable : " + _19l.L[_19o].nom; if (_19l.ff && !_19t) return "ERR:Fichier du fond introuvable."; if (_19l.deco && !_19t) return "ERR:Calque modèle absent."; if (_19l.deco) rtRepere(_19t);
var _19u = Number(_19n.timebase), _19v = RT_TICKS, _19w = Math.round(Number(_19l.pos || _19n.getPlayerPosition().ticks) / _19u) * _19u, _19x = _19l.n, _19y = null, _19z = [], _1a0 = [];
if (_19l.remplace) { var _1a1 = d3Sous(_19n); if (!_1a1) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; if (_19l.vs && String(_1a1.o.c.start.ticks) !== _19l.vs) return "ERR:La tête de lecture ou la sélection a changé : remets-toi sur l'objet et recommence."; _19w = Number(_1a1.o.c.start.ticks); try { _19y = _1a1.o.c.components[1].properties[0].isTimeVarying() ? null : _1a1.o.c.components[1].properties[0].getValue(); } catch (_1am) {} d3Retire(_1a1); }
var _1a2 = _19w + _19x * _19u;
var _1a3 = _19t ? 2 : 1; _19z = d3Pistes(_19n, _19w, _1a2, _1a3); if (!_19z) return "ERR:Ajoute une piste vidéo libre au-dessus.";
function _1a4(_1an, _1ao, _1ap, _1aq, _1ar, _1as) {
var _1at = _19w + _1ar * _19u, _1au; _1au = _1at + _1as * _19u;
_1an.setInPoint(_1aq, 4); _1an.setOutPoint(_1aq + (_1as * _19u - _19u / 4) / _19v, 4); var _1av = _19n.videoTracks[_1ao], _1aw = null, _1ax; _1av.overwriteClip(_1an, rtT(_1at)); for (_1ax = 0; _1ax < _1av.clips.numItems; _1ax++) if (Math.abs(Number(_1av.clips[_1ax].start.ticks) - _1at) < _19u / 2) _1aw = _1av.clips[_1ax];
if (!_1aw) throw new Error("Objet non posé."); _19m.push(_1aw); _1aw.end = rtT(_1au); if (Math.abs(Number(_1aw.end.ticks) - _1au) > _19u) throw new Error("Longueur refusée par Premiere."); _1aw.name = _1ap; return _1aw;
}
function _1a5(_1ay, _1az, _1b0) { var _1b1 = coEffet(RT_FX[_1b0][1]), _1b2 = _1b1 ? coPoseFx(_1ay, _1az, _1b1) : null; if (!_1b2 || _1b2.matchName !== RT_FX[_1b0][0]) { _1a0.push(RT_FX[_1b0][1][0]); return null; } return _1b2; }
function _1a6(_1b3) { for (var _1b4 = 1; _1b4 < _19s.length; _1b4++) if (Math.abs(_19s[_1b4][_1b3] - _19s[0][_1b3]) > 1e-3) return true; return false; }
function _1a7(_1b5, _1b6, _1b7, _1b8) {
var _1b9 = Number(_1b6.inPoint.ticks), _1ba, _1bb, _1bc = false; for (_1ba = 0; _1ba < _1b7.length; _1ba++) if (_1a6(_1b7[_1ba])) _1bc = true; if (!_1bc) { _1b5.setValue(_1b8(_19s[0]), false); return; }
_1b5.setTimeVarying(true); for (_1ba = 0; _1ba < _19s.length; _1ba++) { _1bb = new Time(); _1bb.ticks = String(Math.round(_1b9 + _19s[_1ba][0] * _19u)); _1b5.addKey(_1bb); _1b5.setValueAtKey(_1bb, _1b8(_19s[_1ba]), false); }
}
function _1a8(_1bd, _1be) { if (!_1a6(6) && !(_19s[0][6] > 0)) return; var _1bf = _1a5(_1bd, _1be, "teinte"); if (!_1bf) return; _1bf.properties[0].setColorValue(255, 255, 255, 255, false); _1bf.properties[1].setColorValue(255, 255, 255, 255, false); _1a7(_1bf.properties[2], _1bd, [6], function (_1bg) { return _1bg[6]; }); }
if (_19l.deco) {
var _1a9 = _1a4(_19t, _19z[0], D3_FOND, RT_REPERE, 0, _19x), _1aa;
function _1ab(_1bh, _1bi) { var _1bj = Number(_1a9.inPoint.ticks), _1bk = _19l.deco.K, _1bl, _1bm; if (_19x < 3) { _1bh.setValue(_1bi(1), false); return; } _1bh.setTimeVarying(true); for (_1bl = 0; _1bl < _1bk.length; _1bl++) { if (_1bl && _1bl < _1bk.length - 1 && _1bk[_1bl - 1] === _1bk[_1bl] && _1bk[_1bl + 1] === _1bk[_1bl]) continue; _1bm = new Time(); _1bm.ticks = String(Math.round(_1bj + _1bl * _19u)); _1bh.addKey(_1bm); _1bh.setValueAtKey(_1bm, _1bi(_1bk[_1bl]), false); } }
if (_19l.deco.sombre > 0 && (_1aa = _1a5(_1a9, _19z[0], "niveaux"))) { _1ab(_1aa.properties[2], function (_1bn) { return 16 * _1bn * _19l.deco.sombre; }); _1ab(_1aa.properties[3], function (_1bo) { return 255 - 239 * _1bo * _19l.deco.sombre; }); }
if (_19l.deco.flou > 0 && (_1aa = _1a5(_1a9, _19z[0], "flou"))) { _1aa.properties[2].setValue(true, false); _1ab(_1aa.properties[0], function (_1bp) { return _1bp * _19l.deco.flou; }); }
} else if (_19t) { _19s = _19l.K; var _1ac = _1a4(_19t, _19z[0], D3_FOND, 0, 0, _19x), _1ad = _1ac.components[1].properties[1], _1ae = Number(_1ac.inPoint.ticks), _1af, _1ag; _1a8(_1ac, _19z[0]); if (_19x < 3) _1ad.setValue(_19l.echF * 1.04, false); else { _1ad.setTimeVarying(true); for (_1af = 0; _1af < 2; _1af++) { _1ag = new Time(); _1ag.ticks = String(Math.round(_1ae + _1af * (_19x - 1) * _19u)); _1ad.addKey(_1ag); _1ad.setValueAtKey(_1ag, _19l.echF * (1.04 + _1af * 0.04 * _19x * _19u / _19v), false); } } }
var _1ah = _19z[_1a3 - 1], _1ai, _1aj;
for (_19r = 0; _19r < _19l.L.length; _19r++) {
_19s = _19l.L[_19r].K; _1ai = _1a4(_19l.L[_19r].it, _1ah, D3_NOM + _19l.L[_19r].nom, _19l.deb || 0, _19l.L[_19r].d, _19l.L[_19r].n); _1ai.components[1].properties[1].setValue(_19l.ech, false); if (_19y) try { _1ai.components[1].properties[0].setValue(_19y, false); } catch (_1bq) {}
if (_19l.plein) { if (_1aj = _1a5(_1ai, _1ah, "teinte")) { _1aj.properties[0].setColorValue(255, _19l.plein[0], _19l.plein[1], _19l.plein[2], false); _1aj.properties[1].setColorValue(255, _19l.plein[0], _19l.plein[1], _19l.plein[2], false); _1aj.properties[2].setValue(100, false); } }
else if (_19l.reflet > 0 && (_1aj = _1a5(_1ai, _1ah, "teinte"))) { _1aj.properties[0].setColorValue(255, 0, 0, 0, false); _1aj.properties[1].setColorValue(255, _19l.coul[0], _19l.coul[1], _19l.coul[2], false); _1aj.properties[2].setValue(_19l.reflet, false); }
_1a8(_1ai, _1ah);
if (_1a6(7) && (_1aj = _1a5(_1ai, _1ah, "flou"))) _1a7(_1aj.properties[0], _1ai, [7], function (_1br) { return _1br[7]; });
if (_19l.ombre > 0 && (_1aj = _1a5(_1ai, _1ah, "ombre"))) { _1aj.properties[0].setColorValue(255, 0, 0, 0, false); _1aj.properties[1].setValue(_19l.ombre * 2.55, false); _1aj.properties[2].setValue(180 - (_19l.miroir ? -1 : 1) * (_19l.angle || 0), false); _1aj.properties[3].setValue(28, false); _1aj.properties[4].setValue(60, false); }
if ((_1a6(1) || _1a6(2) || _1a6(3) || _1a6(4) || _1a6(8) || Math.abs(_19s[0][8] - 1) > 0.001 || Math.abs(_19s[0][3] - 100) > 0.01 || Math.abs(_19s[0][4]) > 0.01 || _19s[0][1] || _19s[0][2] || _19l.miroir) && (_1aj = _1a5(_1ai, _1ah, "transfo"))) {
_1aj.properties[0].setValue([0.5, 0.5], false); _1aj.properties[2].setValue(false, false); _1aj.properties[9].setValue(false, false); _1aj.properties[10].setValue(200, false);
_1a7(_1aj.properties[1], _1ai, [1, 2], function (_1bs) { return [0.5 + _1bs[1], 0.5 + _1bs[2]]; }); _1a7(_1aj.properties[3], _1ai, [3], function (_1bt) { return Math.max(0.01, _1bt[3]); }); _1a7(_1aj.properties[4], _1ai, [3, 8], function (_1bu) { var _1bv = _1bu[3] * _1bu[8] * (_19l.miroir ? -1 : 1); return Math.abs(_1bv) < 0.01 ? 0.01 : _1bv; }); _1a7(_1aj.properties[7], _1ai, [4], function (_1bw) { return _1bw[4]; });
}
if (_1a6(5)) _1a7(_1ai.components[0].properties[0], _1ai, [5], function (_1bx) { return _1bx[5]; });
}
try { var _1ak = _19n.getSelection(); for (_19o = 0; _1ak && _19o < _1ak.length; _19o++) _1ak[_19o].setSelected(false, false); } catch (_1by) {} _1ai.components[1].properties[1].setValue(_19l.ech, true);
for (_19o = _1a0.length - 1; _19o > 0; _19o--) for (_19p = 0; _19p < _19o; _19p++) if (_1a0[_19p] === _1a0[_19o]) { _1a0.splice(_19o, 1); break; } return "OK:" + _1ah + "/" + _1a0.join(", ");
} catch (_1bz) { for (var _1al = 0; _1al < _19m.length; _1al++) try { _19m[_1al].remove(false, false); } catch (_1c0) {} return "ERR:" + _1bz.toString() + " (ligne " + _1bz.line + ")"; }
}
function d3Enleve() {
try { var _1c1 = app.project.activeSequence; if (!_1c1) return "ERR:Ouvre une séquence d'abord."; var _1c2 = d3Sous(_1c1); if (!_1c2) return "OK:0"; d3Retire(_1c2); return "OK:" + _1c2.S.length; } catch (_1c3) { return "ERR:" + _1c3.toString(); }
}
var PO_NOM = "PARTICULES · ", PO_OVE = "OVERLAY · ", PO_REG = "OVERLAY IMAGE · ";
function poEst(_1c4) { return _1c4.name.indexOf(PO_NOM) === 0 || _1c4.name.indexOf(PO_OVE) === 0 || _1c4.name.indexOf(PO_REG) === 0 || _1c4.name.indexOf(SIL_NOM) === 0; }
function poSous(_1c5) {
var _1c6 = Number(_1c5.getPlayerPosition().ticks), _1c7 = null, _1c8, _1c9, _1ca, _1cb, _1cc = true, _1cd = rtParNom(_1c5, [PO_NOM, PO_OVE]);
for (_1c8 = 0; _1c8 < 2 && !_1c7; _1c8++) for (_1c9 = 0; _1c9 < _1cd.length; _1c9++) { _1ca = _1cd[_1c9].c; if (_1c8 ? Number(_1ca.start.ticks) <= _1c6 && Number(_1ca.end.ticks) > _1c6 : _1ca.isSelected()) { _1c7 = _1cd[_1c9]; break; } }
if (!_1c7) return null; _1cb = [_1c7.c];
while (_1cc) { _1cc = false; for (_1c9 = 0; _1c9 < _1cd.length; _1c9++) { _1ca = _1cd[_1c9].c; if (_1cd[_1c9].p !== _1c7.p || _1cd[_1c9].nom !== _1c7.nom || _1ca.projectItem.nodeId !== _1c7.c.projectItem.nodeId) continue; if (String(_1ca.end.ticks) === String(_1cb[0].start.ticks)) { _1cb.unshift(_1ca); _1cc = true; } else if (String(_1ca.start.ticks) === String(_1cb[_1cb.length - 1].end.ticks)) { _1cb.push(_1ca); _1cc = true; } } }
return { S: _1cb, p: _1c7.p, R: poRegardDe(_1c5, _1cb, _1c7.p) };
}
function poRegardDe(_1ce, _1cf, _1cg) {
if (_1cf[0].name.indexOf(PO_OVE) !== 0) return null; var _1ch = PO_REG + _1cf[0].name.slice(PO_OVE.length), _1ci = Number(_1cf[0].start.ticks), _1cj = Number(_1cf[_1cf.length - 1].end.ticks), _1ck = rtParNom(_1ce, [_1ch]), _1cl, _1cm, _1cn, _1co, _1cp = null;
for (_1cl = 0; _1cl < _1ck.length; _1cl++) { _1cm = _1ck[_1cl].c; if (_1ck[_1cl].p >= _1cg || _1cm.name !== _1ch || !rtAdj(_1cm)) continue; _1cn = Number(_1cm.start.ticks); _1co = Number(_1cm.end.ticks); if (Math.min(_1cj, _1co) - Math.max(_1ci, _1cn) > (_1co - _1cn) / 2 && (!_1cp || _1ck[_1cl].p > _1cp.p)) _1cp = _1ck[_1cl]; }
return _1cp;
}
function poTemps(_1cq, _1cr) {
var _1cs = {}, _1ct = null, _1cu, _1cv, _1cw, _1cx, _1cy, _1cz, _1d0; _1cr /= RT_TICKS;
for (_1cv = 0; _1cv < _1cq.audioTracks.numTracks; _1cv++) for (_1cw = 0; _1cw < _1cq.audioTracks[_1cv].clips.numItems; _1cw++) { _1cx = _1cq.audioTracks[_1cv].clips[_1cw]; _1cy = ""; try { _1cy = String(_1cx.projectItem.getMediaPath()); } catch (_1d1) {} if (!/\.(wav|mp3|aiff?|m4a|aac|flac)$/i.test(_1cy) || _1cx.name.indexOf(SFX_NOM) === 0 || rtOff(_1cx)) continue; if (!_1cs[_1cy]) _1cs[_1cy] = { d: 0, L: [] }; _1cs[_1cy].d += _1cx.end.seconds - _1cx.start.seconds; _1cs[_1cy].L.push(_1cx); }
for (_1cu in _1cs) if (_1cs.hasOwnProperty(_1cu) && _1cs[_1cu].d >= 8 && (!_1ct || _1cs[_1cu].d > _1ct.d)) _1ct = _1cs[_1cu]; if (!_1ct) return _1cr;
for (_1cv = 0; _1cv < _1ct.L.length; _1cv++) { _1cx = _1ct.L[_1cv]; _1d0 = _1cx.start.seconds <= _1cr + .001 ? _1cr - _1cx.start.seconds : 1e6 + _1cx.start.seconds - _1cr; if (!_1cz || (_1cx.end.seconds > _1cr ? _1d0 : _1d0 + 1e5) < _1cz.d) _1cz = { d: _1cx.end.seconds > _1cr ? _1d0 : _1d0 + 1e5, c: _1cx }; }
return Math.max(0, _1cz.c.inPoint.seconds + _1cr - _1cz.c.start.seconds);
}
function poRegard(_1d2, _1d3, _1d4, _1d5, _1d6) {
var _1d7 = rtModele(_1d2), _1d8 = Number(_1d2.timebase), _1d9 = _1d2.videoTracks[_1d4], _1da = null, _1db, _1dc, _1dd, _1de, _1df, _1dg, _1dh; if (!_1d7) throw new Error("Calque modèle absent.");
for (_1db = 0; _1db < _1d3.fx.length; _1db++) if (!coEffet(_1d3.fx[_1db].noms)) throw new Error("Effet absent de ce Premiere : " + _1d3.fx[_1db].noms[0]);
_1d7.setInPoint(0, 4); _1d7.setOutPoint((_1d6 - _1d5) / RT_TICKS, 4); _1d9.overwriteClip(_1d7, rtT(_1d5)); for (_1db = 0; _1db < _1d9.clips.numItems; _1db++) if (Math.abs(Number(_1d9.clips[_1db].start.ticks) - _1d5) < _1d8 / 2) _1da = _1d9.clips[_1db]; if (!_1da) throw new Error("Calque d'effets non posé.");
try {
_1da.name = PO_REG + _1d3.nom; if (Math.abs(Number(_1da.end.ticks) - _1d6) > _1d8 / 2) _1da.end = rtT(_1d6);
for (_1db = 0; _1db < _1d3.fx.length; _1db++) {
_1df = _1d3.fx[_1db]; _1dd = coPoseFx(_1da, _1d4, coEffet(_1df.noms)); if (!_1dd || _1dd.matchName !== _1df.m) throw new Error("Effet non posé : " + _1df.noms[0]);
for (_1dc = 0; _1df.v && _1dc < _1df.v.length; _1dc++) _1dd.properties[_1df.v[_1dc][0]].setValue(_1df.v[_1dc][1], false);
for (_1dc = 0; _1df.coul && _1dc < _1df.coul.length; _1dc++) _1dd.properties[_1df.coul[_1dc][0]].setColorValue(255, _1df.coul[_1dc][1], _1df.coul[_1dc][2], _1df.coul[_1dc][3], false);
for (_1dc = 0; _1df.anim && _1dc < _1df.anim.length; _1dc++) { _1dg = _1dd.properties[_1df.anim[_1dc][0]]; _1dg.setTimeVarying(true); for (_1de = 0; _1de < _1df.anim[_1dc][1].length; _1de++) { _1dh = new Time(); _1dh.seconds = _1da.inPoint.seconds + _1df.anim[_1dc][1][_1de][0] * _1d8 / RT_TICKS; _1dg.addKey(_1dh); _1dg.setValueAtKey(_1dh, _1df.anim[_1dc][1][_1de][1], false); } }
}
_1da.components[0].properties[0].setValue(_1d3.op, true);
} catch (_1di) { _1da.remove(false, false); throw _1di; }
return _1da;
}
function poIci() {
try { var _1dj = app.project.activeSequence, _1dk = Number(_1dj.getPlayerPosition().ticks), _1dl = "OK:", _1dm, _1dn, _1do; for (_1dm = 0; _1dm < _1dj.videoTracks.numTracks; _1dm++) for (_1dn = 0; _1dn < _1dj.videoTracks[_1dm].clips.numItems; _1dn++) { _1do = _1dj.videoTracks[_1dm].clips[_1dn]; if (Number(_1do.start.ticks) <= _1dk && Number(_1do.end.ticks) > _1dk && !rtOff(_1do)) { if (lumEst(_1do)) _1dl += "L"; else if (poEst(_1do)) _1dl += "P"; } } return _1dl; } catch (_1dp) { return "OK:"; }
}
function poInfo() {
try {
var _1dq = app.project.activeSequence, _1dr, _1ds = ""; if (!_1dq) return "NON"; _1dr = poSous(_1dq); if (!_1dr) return "RIEN"; try { _1ds = new File(_1dr.S[0].projectItem.getMediaPath()).name; } catch (_1dt) {}
return rtJson({ nom: _1dr.S[0].name, f: decodeURIComponent(_1ds), s: String(_1dr.S[0].start.ticks), e: String(_1dr.S[_1dr.S.length - 1].end.ticks), op: Number(_1dr.S[0].components[0].properties[0].getValue()) });
} catch (_1du) { return "NON"; }
}
function poItem(_1dv, _1dw, _1dx) {
var _1dy = app.project.rootItem, _1dz = null, _1e0, _1e1 = new File(_1dv).fsName, _1e2, _1e3, _1e4 = _1dw ? "RED PARTICULES" : "RED OVERLAYS"; for (_1e0 = 0; _1e0 < _1dy.children.numItems; _1e0++) if (_1dy.children[_1e0].name === _1e4 && _1dy.children[_1e0].type === 2) _1dz = _1dy.children[_1e0];
if (!_1dz) _1dz = _1dy.createBin(_1e4);
function _1e5() { for (var _1e6 = _1dz.children.numItems - 1; _1e6 >= 0; _1e6--) try { if (rtMeme(_1dz.children[_1e6].getMediaPath(), _1e1)) return _1dz.children[_1e6]; } catch (_1e7) {} return null; }
_1e2 = _1e5(); if (_1e2) return _1e2; if (!new File(_1dv).exists) return null; app.project.importFiles([_1e1], true, _1dz, !!_1dw); _1e2 = _1e5(); if (!_1e2) return null;
if (_1dw) { _1e3 = _1e2.getFootageInterpretation(); if (Math.abs(_1e3.frameRate - _1dx) > 0.0005) { _1e3.frameRate = _1dx; _1e2.setFootageInterpretation(_1e3); } }
try { _1e2.setScaleToFrameSize(); } catch (_1e8) {}
return _1e2;
}
function poPose(_1e9) {
var _1ea = [], _1eb, _1ec = "", _1ed = -1;
try {
var _1ee = app.project.activeSequence, _1ef, _1eg, _1eh, _1ei, _1ej, _1ek, _1el, _1em, _1en, _1eo, _1ep, _1eq; if (!_1ee || _1ee.sequenceID !== _1e9.id) return "ERR:La séquence a changé."; _1eg = Number(_1ee.timebase);
_1eo = poItem(_1e9.f, _1e9.suite, RT_TICKS / _1eg); if (!_1eo) return "ERR:Fichier introuvable."; _1eh = Number(_1e9.s); _1ei = Number(_1e9.e);
if (_1e9.suite) _1ek = _1e9.n; else { try { _1eo.clearInPoint(); _1eo.clearOutPoint(); } catch (_1et) {} _1ek = Math.floor((_1eo.getOutPoint().seconds - _1eo.getInPoint().seconds) * RT_TICKS / _1eg + 0.01); } if (!(_1ek > 0)) return "ERR:Durée du fichier illisible.";
if ((_1ei - _1eh) / _1eg / _1ek > 60) return "ERR:Trop long à remplir avec ce fichier : choisis un plan plus court.";
if (_1e9.remplace) { _1ef = poSous(_1ee); if (!_1ef) return "ERR:Mets la tête de lecture sur un calque déjà posé."; if (_1e9.vs && (String(_1ef.S[0].start.ticks) !== _1e9.vs || String(_1ef.S[_1ef.S.length - 1].end.ticks) !== _1e9.ve)) return "ERR:La tête de lecture ou la sélection a changé : remets-toi sur le calque et recommence."; _1el = _1ef.p; _1em = _1ee.videoTracks[_1el]; _1eq = _1em.isLocked() || !!_1e9.regard && !_1ef.R; if (_1ef.R) { _1ed = _1ef.R.p; if (_1ee.videoTracks[_1ed].isLocked()) return "ERR:La piste V" + (_1ed + 1) + " est verrouillée."; } for (_1en = 0; _1en < _1em.clips.numItems; _1en++) if (Number(_1em.clips[_1en].start.ticks) < _1ei - _1eg / 2 && Number(_1em.clips[_1en].end.ticks) > _1eh + _1eg / 2) { for (_1ej = 0, _1eb = false; _1ej < _1ef.S.length; _1ej++) if (_1ef.S[_1ej].nodeId === _1em.clips[_1en].nodeId) _1eb = true; if (!_1eb) _1eq = true; } _1eb = null;
for (_1en = _1ef.S.length - 1; _1en >= 0; _1en--) _1ef.S[_1en].remove(false, false); if (_1ef.R) _1ef.R.c.remove(false, false); _1ec = " L'ancien a été retiré : fais Ctrl+Z pour le retrouver."; if (_1eq) { _1el = d3Pistes(_1ee, _1eh, _1ei, _1e9.regard ? 2 : 1); if (!_1el) return "ERR:Ajoute une piste vidéo libre au-dessus." + _1ec; _1ed = _1el[0]; _1el = _1el[_1el.length - 1]; } }
else { _1el = d3Pistes(_1ee, _1eh, _1ei, _1e9.regard ? 2 : 1); if (!_1el) return "ERR:Ajoute une piste vidéo libre au-dessus."; _1ed = _1el[0]; _1el = _1el[_1el.length - 1]; }
_1em = _1ee.videoTracks[_1el]; try { var _1er = _1ee.getSelection(); for (_1en = 0; _1er && _1en < _1er.length; _1en++) _1er[_1en].setSelected(false, false); } catch (_1eu) {}
if (_1e9.regard) { _1e9.regard.nom = _1e9.nom; _1e9.regard.op = _1e9.op; _1ea.push(poRegard(_1ee, _1e9.regard, _1ed, _1eh, _1ei)); }
var _1es = _1e9.regard ? Math.round(poTemps(_1ee, _1eh) * RT_TICKS / _1eg) % _1ek : 0;
for (_1ej = _1eh; _1ej < _1ei - _1eg / 2; _1ej = _1ep, _1es = 0) {
_1ep = Math.min(_1ei, _1ej + (_1ek - _1es) * _1eg); _1eo.setInPoint((_1es + (_1es ? .25 : 0)) * _1eg / RT_TICKS, 4); _1eo.setOutPoint((_1es * _1eg + _1ep - _1ej - _1eg / 4) / RT_TICKS, 4); _1em.overwriteClip(_1eo, rtT(_1ej)); _1eb = null; for (_1en = 0; _1en < _1em.clips.numItems; _1en++) if (Math.abs(Number(_1em.clips[_1en].start.ticks) - _1ej) < _1eg / 2) _1eb = _1em.clips[_1en];
if (!_1eb) throw new Error("Calque non posé."); _1ea.push(_1eb); _1eb.end = rtT(_1ep); if (Math.abs(Number(_1eb.end.ticks) - _1ep) > _1eg) throw new Error("Longueur refusée par Premiere.");
_1eb.name = (_1e9.suite ? PO_NOM : PO_OVE) + _1e9.nom; _1eb.components[0].properties[1].setValue(_1e9.fus, false); _1eb.components[0].properties[0].setValue(_1e9.op, false); _1eb.components[1].properties[1].setValue(_1e9.ech, _1ep >= _1ei - _1eg / 2);
}
return "OK:" + _1el + "/" + (_1ea.length - (_1e9.regard ? 1 : 0));
} catch (_1ev) { for (_1eq = 0; _1eq < _1ea.length; _1eq++) try { _1ea[_1eq].remove(false, false); } catch (_1ew) {} return "ERR:" + _1ev.toString() + " (ligne " + _1ev.line + ")." + _1ec; }
}
function poEnleve() { try { var _1ex = app.project.activeSequence, _1ey, _1ez; if (!_1ex) return "ERR:Ouvre une séquence d'abord."; _1ey = poSous(_1ex); if (!_1ey) return "OK:0"; for (_1ez = _1ey.S.length - 1; _1ez >= 0; _1ez--) _1ey.S[_1ez].remove(false, false); if (_1ey.R) _1ey.R.c.remove(false, false); return "OK:1"; } catch (_1f0) { return "ERR:" + _1f0.toString(); } }
var PAS_NOM = "PASSAGE · ";
function pasLa(_1f1, _1f2) {
var _1f3 = rtParNom(_1f1, [PAS_NOM]), _1f4, _1f5 = Number(_1f1.timebase); for (_1f4 = 0; _1f4 < _1f3.length; _1f4++) if (Number(_1f3[_1f4].c.start.ticks) < _1f2 + _1f5 && Number(_1f3[_1f4].c.end.ticks) > _1f2 - _1f5) return _1f3[_1f4]; return null;
}
function pasImages(_1f6, _1f7, _1f8, _1f9, _1fa, _1fb) {
var _1fc = app.project.activeSequence, _1fd = [], _1fe = [], _1ff, _1fg, _1fh, _1fi = "OK", _1fj = null, _1fk;
try {
if (!_1fc || _1fc.sequenceID !== _1f6) return "ERR:La séquence a changé."; _1f7 = Number(_1f7); _1fk = Number(_1fc.timebase); _1ff = rtParNom(_1fc, [PAS_NOM, "RED "]);
for (_1fg = 0; _1fg < _1ff.length; _1fg++) { _1fh = _1ff[_1fg].c; if ((_1ff[_1fg].nom.indexOf(PAS_NOM) === 0 || rtEstRed(_1fh)) && !rtOff(_1fh) && Number(_1fh.start.ticks) < _1f7 + _1fk && Number(_1fh.end.ticks) > _1f7 - _1fk) { _1fh.disabled = true; _1fd.push(_1fh); } }
for (_1fg = 0; _1fg < _1f9; _1fg++) _1fe.push(_1fa + (_1f8 + _1fg)); app.enableQE();
if (!rtSuite(_1fc, _1f7 + _1f8 * _1fk, _1f9, _1fe, "jpg", _1fb)) { _1fj = _1fc.getPlayerPosition().ticks; for (_1fg = 0; _1fg < _1f9; _1fg++) { _1fc.setPlayerPosition(String(_1f7 + (_1f8 + _1fg) * _1fk)); lumPhoto(_1fe[_1fg], !_1fb); } }
} catch (_1fl) { _1fi = "ERR:" + _1fl.toString(); }
for (_1fg = 0; _1fg < _1fd.length; _1fg++) try { _1fd[_1fg].disabled = false; } catch (_1fm) {}
if (_1fj !== null) try { _1fc.setPlayerPosition(String(_1fj)); } catch (_1fn) {}
return _1fi;
}
function pasPose(_1fo) {
var _1fp = null;
try {
var _1fq = app.project.activeSequence, _1fr, _1fs, _1ft, _1fu, _1fv, _1fw, _1fx, _1fy = false, _1fz, _1g0, _1g1; if (!_1fq || _1fq.sequenceID !== _1fo.id) return "ERR:La séquence a changé."; _1fr = Number(_1fq.timebase); _1fu = Number(_1fo.x);
for (_1fv = 0; _1fv < _1fq.videoTracks.numTracks && !_1fy; _1fv++) for (_1fw = 0; _1fw < _1fq.videoTracks[_1fv].clips.numItems; _1fw++) if (Math.abs(Number(_1fq.videoTracks[_1fv].clips[_1fw].start.ticks) - _1fu) < _1fr / 2) { _1fy = true; break; }
if (!_1fy) return "ERR:La coupe a bougé : ferme et rouvre le passage."; _1g1 = poItem(_1fo.f, true, RT_TICKS / _1fr); if (!_1g1) return "ERR:Film introuvable.";
_1fs = _1fu + _1fo.de * _1fr; _1ft = _1fs + _1fo.n * _1fr; _1fz = pasLa(_1fq, _1fu); if (_1fz) _1fz.c.remove(false, false); _1g0 = d3Pistes(_1fq, _1fs, _1ft, 1); if (!_1g0) return "ERR:Ajoute une piste vidéo libre au-dessus."; _1fx = _1fq.videoTracks[_1g0[0]];
_1g1.setInPoint(0, 4); _1g1.setOutPoint((_1fo.n - .25) * _1fr / RT_TICKS, 4); _1fx.overwriteClip(_1g1, rtT(_1fs)); for (_1fv = 0; _1fv < _1fx.clips.numItems; _1fv++) if (Math.abs(Number(_1fx.clips[_1fv].start.ticks) - _1fs) < _1fr / 2) _1fp = _1fx.clips[_1fv]; if (!_1fp) return "ERR:Passage non posé.";
_1fp.end = rtT(_1ft); if (Math.abs(Number(_1fp.end.ticks) - _1ft) > _1fr / 2) { _1fp.remove(false, false); return "ERR:Longueur refusée par Premiere."; } _1fp.name = PAS_NOM + "dans l'objet";
try { var _1g2 = _1fq.getSelection(); for (_1fv = 0; _1g2 && _1fv < _1g2.length; _1fv++) _1g2[_1fv].setSelected(false, false); _1fp.setSelected(false, true); } catch (_1g3) {}
return "OK:" + _1g0[0];
} catch (_1g4) { try { if (_1fp) _1fp.remove(false, false); } catch (_1g5) {} return "ERR:" + _1g4.toString() + " (ligne " + _1g4.line + ")"; }
}
function pasEnleve(_1g6, _1g7) { try { var _1g8 = app.project.activeSequence, _1g9; if (!_1g8 || _1g8.sequenceID !== _1g6) return "ERR:La séquence a changé."; _1g9 = pasLa(_1g8, Number(_1g7)); if (!_1g9) return "OK:0"; _1g9.c.remove(false, true); return "OK:1"; } catch (_1ga) { return "ERR:" + _1ga.toString(); } }
var DEC_NOM = "DÉCOUPE · ";
function decLa(_1gb, _1gc, _1gd) { var _1ge = rtParNom(_1gb, [DEC_NOM]), _1gf = [], _1gg, _1gh = Number(_1gb.timebase); for (_1gg = 0; _1gg < _1ge.length; _1gg++) if (Number(_1ge[_1gg].c.start.ticks) < _1gd - _1gh / 2 && Number(_1ge[_1gg].c.end.ticks) > _1gc + _1gh / 2) _1gf.push(_1ge[_1gg].c); return _1gf; }
function decAvant(_1gi, _1gj) { var _1gk = Number(_1gi.timebase), _1gl, _1gm, _1gn, _1go, _1gp = _1gj; for (_1gl = 0; _1gl < _1gi.videoTracks.numTracks; _1gl++) { if (_1gi.videoTracks[_1gl].isMuted()) continue; _1go = _1gi.videoTracks[_1gl].clips; for (_1gm = 0; _1gm < _1go.numItems; _1gm++) { _1gn = _1go[_1gm]; if (Number(_1gn.start.ticks) > _1gj + _1gk / 2 || Number(_1gn.end.ticks) <= _1gj + _1gk / 2 || _1gn.name.indexOf(DEC_NOM) === 0 || !coFilme(_1gn)) continue; _1gp = Math.min(_1gp, Number(_1gn.start.ticks)); } } return Math.round((_1gj - _1gp) / _1gk); }
function decInfo() {
try {
var _1gq = app.project.activeSequence, _1gr, _1gs, _1gt, _1gu, _1gv, _1gw, _1gx = null, _1gy = "", _1gz = 0, _1h0 = null, _1h1; if (!_1gq) return rtJson({ err: "Ouvre une séquence d'abord." }); _1gs = Number(_1gq.timebase); _1gr = Math.floor(Number(_1gq.getPlayerPosition().ticks) / _1gs + 0.01) * _1gs;
for (_1gt = _1gq.videoTracks.numTracks - 1; _1gt >= 0; _1gt--) { if (_1gq.videoTracks[_1gt].isMuted()) continue; _1gw = _1gq.videoTracks[_1gt].clips; for (_1gu = 0; _1gu < _1gw.numItems; _1gu++) { _1gv = _1gw[_1gu]; if (Number(_1gv.start.ticks) > _1gr + _1gs / 2 || Number(_1gv.end.ticks) <= _1gr + _1gs / 2 || _1gv.name.indexOf(DEC_NOM) === 0 || !coFilme(_1gv)) continue; if (!_1gx || (_1gv.isSelected() && !_1gx.c.isSelected())) _1gx = { c: _1gv, p: _1gt }; } }
if (!_1gx) return rtJson({ err: "Mets la tête de lecture sur le plan que tu as découpé." });
try { _1gy = new File(rtChemin(app.project.path)).parent.fsName; } catch (_1h2) {} try { _1gz = Number(_1gq.getSettings().workingColorSpace.transferCharacteristic); } catch (_1h3) {}
_1h1 = Number(_1gx.c.end.ticks); _1h0 = decSur(_1gq, _1h1); if (_1h0 && Math.abs(Number(_1h0.c.start.ticks) - _1h1) > _1gs / 2) _1h0 = null;
return rtJson({ p2: _1h0 ? _1h0.p : -1, s2: _1h0 ? String(_1h0.c.start.ticks) : "", n2: _1h0 ? Math.round((Number(_1h0.c.end.ticks) - _1h1) / _1gs) : 0, id: _1gq.sequenceID, w: Number(_1gq.frameSizeHorizontal), h: Number(_1gq.frameSizeVertical), im: _1gs, fps: RT_TICKS / _1gs, x: String(_1gr), p: _1gx.p, s: String(_1gx.c.start.ticks), nom: _1gx.c.name, avant: decAvant(_1gq, _1gr), reste: Math.round((Number(_1gx.c.end.ticks) - _1gr) / _1gs), dossier: _1gy, hdr: _1gz === 16 || _1gz === 18, pose: decLa(_1gq, _1gr, _1gr + _1gs).length });
} catch (_1h4) { return rtJson({ err: _1h4.toString() + " (ligne " + _1h4.line + ")" }); }
}
function decSource(_1h5) {
var _1h6, _1h7 = Number(_1h5.timebase), _1h8, _1h9, _1ha, _1hb, _1hc = null; _1h6 = Math.floor(Number(_1h5.getPlayerPosition().ticks) / _1h7 + 0.01) * _1h7;
for (_1h8 = _1h5.videoTracks.numTracks - 1; _1h8 >= 0; _1h8--) { if (_1h5.videoTracks[_1h8].isMuted()) continue; _1hb = _1h5.videoTracks[_1h8].clips; for (_1h9 = 0; _1h9 < _1hb.numItems; _1h9++) { _1ha = _1hb[_1h9]; if (Number(_1ha.start.ticks) > _1h6 + _1h7 / 2 || Number(_1ha.end.ticks) <= _1h6 + _1h7 / 2 || _1ha.name.indexOf(DEC_NOM) === 0 || !coFilme(_1ha)) continue; if (!_1hc || (_1ha.isSelected() && !_1hc.c.isSelected())) _1hc = { c: _1ha, p: _1h8, x: _1h6, im: _1h7 }; } }
return _1hc;
}
function decPlan() {
try {
var _1hd = app.project.activeSequence, _1he, _1hf, _1hg, _1hh, _1hi, _1hj = 1; if (!_1hd) return rtJson({ err: "Ouvre une séquence d'abord." }); _1he = decSource(_1hd); if (!_1he) return rtJson({ err: "Mets la tête de lecture sur le plan à découper." }); _1hf = _1he.c;
if (_1hf.name.indexOf(DEC_COPIE) === 0) return rtJson({ err: "Ce plan est déjà préparé : découpe la personne, puis choisis un effet." });
try { if (_1hf.projectItem.isSequence()) return rtJson({ err: "C'est une séquence imbriquée : duplique-la toi-même au-dessus (Alt + glisser)." }); } catch (_1hk) {} try { _1hj = _1hf.getSpeed(); } catch (_1hl) {} try { if (_1hf.isSpeedReversed()) _1hj = -1; } catch (_1hm) {}
if (Math.abs(_1hj - 1) > .001) return rtJson({ err: "Ce plan est ralenti, accéléré ou à l'envers : duplique-le toi-même au-dessus (Alt + glisser)." });
for (_1hg = 0; _1hg < _1hf.components.numItems; _1hg++) { _1hi = _1hf.components[_1hg]; if (_1hi.matchName !== "AE.ADBE Motion" && _1hi.matchName !== "AE.ADBE Opacity") continue; for (_1hh = 0; _1hh < _1hi.properties.numItems; _1hh++) if (_1hi.properties[_1hh].isTimeVarying()) return rtJson({ err: "Ce plan a déjà des images clés de mouvement : duplique-le toi-même au-dessus (Alt + glisser)." }); }
return rtJson({ id: _1hd.sequenceID, x: String(_1he.x), p: _1he.p, s: String(_1hf.start.ticks), nom: _1hf.name, fps: RT_TICKS / _1he.im, reste: Math.round((Number(_1hf.end.ticks) - _1he.x) / _1he.im) });
} catch (_1hn) { return rtJson({ err: _1hn.toString() + " (ligne " + _1hn.line + ")" }); }
}
var DEC_COPIE = "À DÉCOUPER · ";
function decPhoto(_1ho, _1hp, _1hq) { try { var _1hr = app.project.activeSequence; if (!_1hr || _1hr.sequenceID !== _1ho) return "ERR:La séquence a changé."; return rtSuite(_1hr, Number(_1hp), 1, [_1hq], "png") ? "OK" : "ERR:Premiere n'a pas donné l'image."; } catch (_1hs) { return "ERR:" + _1hs.toString(); } }
function decCopie(_1ht) {
var _1hu = null, _1hv = null;
try {
var _1hw = app.project.activeSequence, _1hx, _1hy, _1hz, _1i0, _1i1, _1i2, _1i3, _1i4, _1i5, _1i6, _1i7, _1i8, _1i9, _1ia = app.project.rootItem, _1ib = null, _1ic, _1id, _1ie; if (!_1hw || _1hw.sequenceID !== _1ht.id) return "ERR:La séquence a changé."; _1hx = decSource(_1hw); if (!_1hx || _1hx.p !== _1ht.p || String(_1hx.c.start.ticks) !== _1ht.s) return "ERR:Le plan a bougé, recommence."; _1hy = _1hx.c; _1hz = _1hx.im; _1i0 = Number(_1ht.x); _1i1 = _1i0 + _1ht.n * _1hz;
_1i7 = _1ht.p + 1; _1i8 = _1hw.videoTracks.numTracks > _1i7; if (_1i8) { _1ic = _1hw.videoTracks[_1i7]; if (_1ic.isLocked() || _1ic.isMuted()) _1i8 = false; _1i6 = _1ic.clips; for (_1i3 = 0; _1i8 && _1i3 < _1i6.numItems; _1i3++) if (Number(_1i6[_1i3].start.ticks) < _1i1 - _1hz / 2 && Number(_1i6[_1i3].end.ticks) > _1i0 + _1hz / 2) _1i8 = false; }
if (!_1i8) { _1i9 = _1hw.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _1i7, 0); if (_1hw.videoTracks.numTracks !== _1i9 + 1 || _1hw.videoTracks[_1i7].clips.numItems) return "ERR:Ajoute une piste vidéo juste au-dessus du plan."; }
for (_1i3 = 0; _1i3 < _1ia.children.numItems; _1i3++) if (_1ia.children[_1i3].name === "RED DECOUPES" && _1ia.children[_1i3].type === 2) _1ib = _1ia.children[_1i3]; if (!_1ib) _1ib = _1ia.createBin("RED DECOUPES");
_1i2 = Number(_1hy.inPoint.ticks) + _1i0 - Number(_1hy.start.ticks); _1hv = _1hy.projectItem.createSubClip(DEC_COPIE + _1hy.name, String(_1i2), String(_1i2 + _1ht.n * _1hz), 0, 1, 0); if (!_1hv) return "ERR:Premiere n'a pas pu copier ce plan."; try { _1hv.moveBin(_1ib); } catch (_1ig) {}
_1ic = _1hw.videoTracks[_1i7]; _1ic.overwriteClip(_1hv, rtT(_1i0)); for (_1i3 = 0; _1i3 < _1ic.clips.numItems; _1i3++) if (Math.abs(Number(_1ic.clips[_1i3].start.ticks) - _1i0) < _1hz / 2) _1hu = _1ic.clips[_1i3]; if (!_1hu) return "ERR:Copie non posée."; if (Math.abs(Number(_1hu.end.ticks) - _1i1) > _1hz / 2) _1hu.end = rtT(_1i1); _1hu.name = DEC_COPIE + _1hy.name;
for (_1i4 = 0; _1i4 < _1hy.components.numItems; _1i4++) { _1id = _1hy.components[_1i4]; if (_1id.matchName !== "AE.ADBE Motion" && _1id.matchName !== "AE.ADBE Opacity") continue; _1ie = null; for (_1i5 = 0; _1i5 < _1hu.components.numItems; _1i5++) if (_1hu.components[_1i5].matchName === _1id.matchName) _1ie = _1hu.components[_1i5]; for (_1i5 = 0; _1ie && _1i5 < _1id.properties.numItems; _1i5++) try { _1ie.properties[_1i5].setValue(_1id.properties[_1i5].getValue(), true); } catch (_1ih) {} }
try { var _1if = _1hw.getSelection(); for (_1i3 = 0; _1if && _1i3 < _1if.length; _1i3++) _1if[_1i3].setSelected(false, false); _1hu.setSelected(true, true); } catch (_1ii) {}
return "OK:" + _1i7;
} catch (_1ij) { try { if (_1hu) _1hu.remove(false, false); } catch (_1ik) {} return "ERR:" + _1ij.toString() + " (ligne " + _1ij.line + ")"; }
}
function decCopieOte(_1il, _1im) { try { var _1in = app.project.activeSequence, _1io, _1ip, _1iq; if (!_1in || _1in.sequenceID !== _1il) return "ERR"; _1iq = Number(_1in.timebase); _1io = rtParNom(_1in, [DEC_COPIE]); for (_1ip = 0; _1ip < _1io.length; _1ip++) if (Math.abs(Number(_1io[_1ip].c.start.ticks) - Number(_1im)) < _1iq / 2) _1io[_1ip].c.remove(false, false); return "OK"; } catch (_1ir) { return "ERR:" + _1ir.toString(); } }
function decAlphaReglage() { var _1is = rtPreset("png"), _1it; if (!_1is) return null; _1it = new File(String(_1is).replace("Sequence (", "Sequence with Alpha (")); return _1it.exists && _1it.fsName !== _1is ? _1it.fsName : null; }
function decImages(_1iu) {
var _1iv = app.project.activeSequence, _1iw, _1ix = [], _1iy = [], _1iz = [], _1j0, _1j1, _1j2, _1j3 = null, _1j4, _1j5 = "OK", _1j6;
try {
if (!_1iv || _1iv.sequenceID !== _1iu.id) return "ERR:La séquence a changé : ferme et rouvre l'effet."; _1j6 = Number(_1iv.timebase); _1j4 = Number(_1iu.x) + _1iu.de * _1j6; _1iw = _1iv.videoTracks;
_1j2 = _1iw[_1iu.p] ? _1iw[_1iu.p].clips : null; _1j1 = false; for (_1j0 = 0; _1j2 && _1j0 < _1j2.numItems; _1j0++) if (String(_1j2[_1j0].start.ticks) === _1iu.s) _1j1 = true; if (!_1j1) return "ERR:Le plan découpé a bougé : ferme et rouvre l'effet.";
if (_1iu.alpha) { _1j3 = decAlphaReglage(); if (!_1j3) return "ERR:Le réglage d'export PNG avec transparence est introuvable dans ce Premiere."; }
_1j2 = decLa(_1iv, _1j4, _1j4 + _1iu.nb * _1j6); for (_1j0 = 0; _1j0 < _1j2.length; _1j0++) if (!rtOff(_1j2[_1j0])) { _1j2[_1j0].disabled = true; _1iy.push(_1j2[_1j0]); }
if (_1iu.alpha) for (_1j1 = 0; _1j1 < _1iw.numTracks; _1j1++) if (_1j1 !== _1iu.p && !_1iw[_1j1].isMuted()) { _1ix.push(_1j1); _1iw[_1j1].setMute(1); }
for (_1j0 = 0; _1j0 < _1iu.nb; _1j0++) _1iz.push(_1iu.f + (_1iu.de + _1j0)); if (!rtSuite(_1iv, _1j4, _1iu.nb, _1iz, "png", false, _1j3)) _1j5 = "ERR:Premiere n'a pas donné les images.";
} catch (_1j7) { _1j5 = "ERR:" + _1j7.toString() + " (ligne " + _1j7.line + ")"; }
for (_1j0 = 0; _1j0 < _1ix.length; _1j0++) try { _1iw[_1ix[_1j0]].setMute(0); } catch (_1j8) {}
for (_1j0 = 0; _1j0 < _1iy.length; _1j0++) try { _1iy[_1j0].disabled = false; } catch (_1j9) {}
return _1j5;
}
function decSur(_1ja, _1jb) { var _1jc = Number(_1ja.timebase), _1jd, _1je, _1jf, _1jg; for (_1jd = _1ja.videoTracks.numTracks - 1; _1jd >= 0; _1jd--) { if (_1ja.videoTracks[_1jd].isMuted()) continue; _1jg = _1ja.videoTracks[_1jd].clips; for (_1je = 0; _1je < _1jg.numItems; _1je++) { _1jf = _1jg[_1je]; if (Number(_1jf.start.ticks) > _1jb + _1jc / 2 || Number(_1jf.end.ticks) <= _1jb + _1jc / 2 || _1jf.name.indexOf(DEC_NOM) === 0 || !coFilme(_1jf)) continue; return { c: _1jf, p: _1jd }; } } return null; }
function decCoupe() {
try {
var _1jh = app.project.activeSequence, _1ji, _1jj, _1jk, _1jl, _1jm, _1jn, _1jo = [], _1jp, _1jq, _1jr = "", _1js = 0; if (!_1jh) return rtJson({ err: "Ouvre une séquence d'abord." }); _1ji = Number(_1jh.timebase); _1jj = Math.floor(Number(_1jh.getPlayerPosition().ticks) / _1ji + .01) * _1ji;
for (_1jk = 0; _1jk < _1jh.videoTracks.numTracks; _1jk++) { _1jm = _1jh.videoTracks[_1jk].clips; for (_1jl = 0; _1jl < _1jm.numItems; _1jl++) { _1jn = Number(_1jm[_1jl].start.ticks); if (Math.abs(_1jn - _1jj) < 12.5 * _1ji && _1jm[_1jl].name.indexOf(DEC_NOM) !== 0) _1jo.push(_1jn); } } _1jo.sort(function (_1jt, _1ju) { return Math.abs(_1jt - _1jj) - Math.abs(_1ju - _1jj); });
for (_1jl = 0; _1jl < _1jo.length; _1jl++) { _1jp = decSur(_1jh, _1jo[_1jl] - _1ji); _1jq = decSur(_1jh, _1jo[_1jl]); if (_1jp && _1jq && Math.abs(Number(_1jp.c.end.ticks) - _1jo[_1jl]) < _1ji / 2 && Math.abs(Number(_1jq.c.start.ticks) - _1jo[_1jl]) < _1ji / 2) break; }
if (_1jl >= _1jo.length) return rtJson({ err: "Mets la tête de lecture sur la coupe entre tes deux plans découpés (les deux copies découpées doivent se toucher)." });
try { _1jr = new File(rtChemin(app.project.path)).parent.fsName; } catch (_1jv) {} try { _1js = Number(_1jh.getSettings().workingColorSpace.transferCharacteristic); } catch (_1jw) {}
return rtJson({ id: _1jh.sequenceID, w: Number(_1jh.frameSizeHorizontal), h: Number(_1jh.frameSizeVertical), im: _1ji, fps: RT_TICKS / _1ji, k: String(_1jo[_1jl]), p: _1jp.p, s: String(_1jp.c.start.ticks), nom: _1jp.c.name, p2: _1jq.p, s2: String(_1jq.c.start.ticks), nom2: _1jq.c.name, av: Math.round((_1jo[_1jl] - Number(_1jp.c.start.ticks)) / _1ji), ap: Math.round((Number(_1jq.c.end.ticks) - _1jo[_1jl]) / _1ji), dossier: _1jr, hdr: _1js === 16 || _1js === 18 });
} catch (_1jx) { return rtJson({ err: _1jx.toString() + " (ligne " + _1jx.line + ")" }); }
}
function decFondInfo() {
try {
var _1jy = app.project.activeSequence, _1jz, _1k0 = 0; if (!_1jy) return rtJson({ err: "Ouvre une séquence d'abord." }); _1jz = decSource(_1jy); if (!_1jz) return rtJson({ err: "Mets la tête de lecture sur le plan qui servira de décor." });
try { _1k0 = Number(_1jy.getSettings().workingColorSpace.transferCharacteristic); } catch (_1k1) {}
return rtJson({ id: _1jy.sequenceID, x: String(_1jz.x), s: String(_1jz.c.start.ticks), nom: _1jz.c.name, fps: RT_TICKS / _1jz.im, w: Number(_1jy.frameSizeHorizontal), h: Number(_1jy.frameSizeVertical), reste: Math.round((Number(_1jz.c.end.ticks) - _1jz.x) / _1jz.im), hdr: _1k0 === 16 || _1k0 === 18 });
} catch (_1k2) { return rtJson({ err: _1k2.toString() + " (ligne " + _1k2.line + ")" }); }
}
function decFondPrend(_1k3) {
var _1k4 = [], _1k5, _1k6, _1k7 = [], _1k8 = "OK", _1k9, _1ka, _1kb;
try {
_1k9 = app.project.activeSequence; if (!_1k9 || _1k9.sequenceID !== _1k3.id) return "ERR:La séquence a changé, recommence."; _1kb = Number(_1k9.timebase); _1ka = Number(_1k3.x) + _1k3.de * _1kb;
_1k6 = decLa(_1k9, _1ka, _1ka + _1k3.nb * _1kb); for (_1k5 = 0; _1k5 < _1k6.length; _1k5++) if (!rtOff(_1k6[_1k5])) { _1k6[_1k5].disabled = true; _1k4.push(_1k6[_1k5]); }
for (_1k5 = 0; _1k5 < _1k3.nb; _1k5++) _1k7.push(_1k3.f + (_1k3.de + _1k5)); if (!rtSuite(_1k9, _1ka, _1k3.nb, _1k7, "jpg")) _1k8 = "ERR:Premiere n'a pas donné les images de ce plan.";
} catch (_1kc) { _1k8 = "ERR:" + _1kc.toString() + " (ligne " + _1kc.line + ")"; }
for (_1k5 = 0; _1k5 < _1k4.length; _1k5++) try { _1k4[_1k5].disabled = false; } catch (_1kd) {}
return _1k8;
}
function decRevient(_1ke, _1kf) { try { if (!app.project.activeSequence || app.project.activeSequence.sequenceID !== _1ke) app.project.openSequence(_1ke); var _1kg = app.project.activeSequence; if (!_1kg || _1kg.sequenceID !== _1ke) return "ERR:Rouvre la séquence du plan découpé."; _1kg.setPlayerPosition(String(_1kf)); return "OK"; } catch (_1kh) { return "ERR:" + _1kh.toString(); } }
function decPose(_1ki) {
var _1kj = null;
try {
var _1kk = app.project.activeSequence, _1kl, _1km, _1kn, _1ko, _1kp, _1kq, _1kr, _1ks; if (!_1kk || _1kk.sequenceID !== _1ki.id) return "ERR:La séquence a changé."; _1kl = Number(_1kk.timebase); _1km = Number(_1ki.x); _1kn = _1km + _1ki.n * _1kl;
_1kr = poItem(_1ki.f, true, RT_TICKS / _1kl); if (!_1kr) return "ERR:Images introuvables."; try { _1kr.setOverrideColorSpace(_1kk.getSettings().workingColorSpace); } catch (_1kt) {}
_1ks = decLa(_1kk, _1km, _1kn); for (_1ko = 0; _1ko < _1ks.length; _1ko++) _1ks[_1ko].remove(false, false); _1kq = d3Pistes(_1kk, _1km, _1kn, 1); if (!_1kq) return "ERR:Ajoute une piste vidéo libre au-dessus."; _1kp = _1kk.videoTracks[_1kq[0]];
_1kr.setInPoint(0, 4); _1kr.setOutPoint((_1ki.n - .25) * _1kl / RT_TICKS, 4); _1kp.overwriteClip(_1kr, rtT(_1km)); for (_1ko = 0; _1ko < _1kp.clips.numItems; _1ko++) if (Math.abs(Number(_1kp.clips[_1ko].start.ticks) - _1km) < _1kl / 2) _1kj = _1kp.clips[_1ko]; if (!_1kj) return "ERR:Effet non posé.";
_1kj.end = rtT(_1kn); if (Math.abs(Number(_1kj.end.ticks) - _1kn) > _1kl / 2) { _1kj.remove(false, false); return "ERR:Longueur refusée par Premiere."; } _1kj.name = DEC_NOM + _1ki.nom; return "OK:" + _1kq[0];
} catch (_1ku) { try { if (_1kj) _1kj.remove(false, false); } catch (_1kv) {} return "ERR:" + _1ku.toString() + " (ligne " + _1ku.line + ")"; }
}
function decEnleve() { try { var _1kw = app.project.activeSequence, _1kx, _1ky, _1kz, _1l0; if (!_1kw) return "ERR:Ouvre une séquence d'abord."; _1ky = Number(_1kw.timebase); _1kx = Number(_1kw.getPlayerPosition().ticks); _1kz = decLa(_1kw, _1kx, _1kx + _1ky); for (_1l0 = 0; _1l0 < _1kz.length; _1l0++) _1kz[_1l0].remove(false, true); return "OK:" + _1kz.length; } catch (_1l1) { return "ERR:" + _1l1.toString(); } }
function mirInfo() {
try {
var _1l2 = [], _1l3 = ""; try { _1l3 = new File(rtChemin(app.project.path)).parent.fsName; } catch (_1l5) {}
function _1l4(_1l6) { for (var _1l7 = 0; _1l7 < _1l6.children.numItems; _1l7++) { var _1l8 = _1l6.children[_1l7]; if (_1l8.type === 2) _1l4(_1l8); else if (_1l8.type === 1) try { var _1l9 = _1l8.getMediaPath(); if (_1l9 && _1l2.length < 5000) _1l2.push(rtChemin(_1l9)); } catch (_1la) {} } }
_1l4(app.project.rootItem); return rtJson({ dossier: _1l3, medias: _1l2 });
} catch (_1lb) { return rtJson({ err: _1lb.toString() }); }
}
function mirImporte(_1lc) {
try {
var _1ld = app.project.rootItem, _1le = null, _1lf, _1lg = {}, _1lh = null, _1li = app.project.sequences, _1lj = 0; for (_1lf = 0; _1lf < _1li.numSequences; _1lf++) _1lg[_1li[_1lf].sequenceID] = 1;
for (_1lf = 0; _1lf < _1ld.children.numItems; _1lf++) if (_1ld.children[_1lf].name === "MIROIR" && _1ld.children[_1lf].type === 2) _1le = _1ld.children[_1lf]; if (!_1le) _1le = _1ld.createBin("MIROIR");
app.project.importFiles([new File(_1lc).fsName], true, _1le, false); _1li = app.project.sequences; for (_1lf = 0; _1lf < _1li.numSequences; _1lf++) if (!_1lg[_1li[_1lf].sequenceID]) _1lh = _1li[_1lf];
if (!_1lh) return "ERR:Premiere n'a pas créé la séquence."; app.project.openSequence(_1lh.sequenceID); var _1lk = 0, _1ll, _1lm;
for (_1ll = 0; _1ll < _1lh.videoTracks.numTracks; _1ll++) for (_1lm = 0; _1lm < _1lh.videoTracks[_1ll].clips.numItems; _1lm++) { _1lk++; try { if (_1lh.videoTracks[_1ll].clips[_1lm].projectItem.isOffline()) _1lj++; } catch (_1ln) {} }
return "OK:" + _1lk + "/" + _1lj + "/" + _1lh.name;
} catch (_1lo) { return "ERR:" + _1lo.toString() + " (ligne " + _1lo.line + ")"; }
}
function mirDuree(_1lp) { var _1lq; try { _1lq = /"Column\.Intrinsic\.MediaDuration"[^}]*?"ColumnValue":"(\d+)"/.exec(String(_1lp.getProjectColumnsMetadata())); } catch (_1lr) {} return _1lq ? Number(_1lq[1]) / RT_TICKS : 0; }
function mirFilm(_1ls) { return /\.(mp4|mov|m4v|mxf|mts|m2ts|avi|braw|r3d|webm|mpg|mpeg|3gp|insv)$/i.test(_1ls); }
function mirSequence(_1lt) {
try {
var _1lu = app.project.activeSequence, _1lv = [], _1lw = [], _1lx = [], _1ly = [], _1lz = { effets: 0, textes: 0, images: 0, sequences: 0, absents: 0, inverses: 0 }, _1m0 = {}, _1m1 = {}, _1m2 = {}, _1m3, _1m4, _1m5, _1m6, _1m7, _1m8 = [], _1m9 = 0; if (!_1lu) return "ERR:Ouvre d'abord une séquence.";
function _1ma(_1mc, _1md) {
var _1me = rtChemin(_1md).toLowerCase(), _1mf, _1mg, _1mh = 1; if (_1m1[_1me] !== undefined) return _1m1[_1me]; _1mf = rtChemin(_1md).replace(/\\/g, "/").split("/"); _1mg = _1mf[_1mf.length - 1].replace(/\.[^.]*$/, "").replace(/[\/\\:*?"<>|#%&]/g, "_"); _1m6 = _1mg; while (_1m2[_1m6.toLowerCase()]) _1m6 = _1mg + " (" + (++_1mh) + ")"; _1m2[_1m6.toLowerCase()] = 1;
_1lw.push({ nom: _1m6, chemin: rtChemin(_1md), id: String(_1mc.nodeId), duree: mirDuree(_1mc), dossier: _1mf.length > 1 ? _1mf[_1mf.length - 2] : "" }); return _1m1[_1me] = _1lw.length - 1;
}
for (_1m3 = 0; _1m3 < _1lu.videoTracks.numTracks; _1m3++) for (_1m4 = 0; _1m4 < _1lu.videoTracks[_1m3].clips.numItems; _1m4++) {
_1m5 = _1lu.videoTracks[_1m3].clips[_1m4]; if (lumEst(_1m5) || poEst(_1m5) || d3Est(_1m5) || rtEstRed(_1m5) || rtAdj(_1m5)) { _1lz.effets++; continue; } try { if (_1m5.projectItem && _1m5.projectItem.isSequence()) { _1lz.sequences++; continue; } } catch (_1mi) {}
_1m7 = expMedia(_1m5); if (!_1m7) { if (expTexte(_1m5)) _1lz.textes++; else _1lz.images++; continue; } if (!mirFilm(_1m7)) { _1lz.images++; continue; } try { if (_1m5.projectItem.isOffline()) { _1lz.absents++; continue; } } catch (_1mj) {}
var _1mb = 1; try { _1mb = Math.abs(Number(_1m5.getSpeed())) || 1; if (_1m5.isSpeedReversed()) _1lz.inverses++; } catch (_1mk) {}
_1lx.push({ m: _1ma(_1m5.projectItem, _1m7), p: _1m3 + 1, d: _1m5.start.seconds, f: _1m5.end.seconds, e: _1m5.inPoint.seconds * _1mb, v: Math.round(_1mb * 10000) / 100, x: rtOff(_1m5) || _1lu.videoTracks[_1m3].isMuted() ? 1 : 0 });
}
if (_1lt) (function _1ml(_1mm) { for (var _1mn = 0; _1mn < _1mm.children.numItems; _1mn++) { var _1mo = _1mm.children[_1mn], _1mp; if (_1mo.type === 2) { _1ml(_1mo); continue; } if (_1mo.type !== 1) continue; try { if (_1mo.isSequence() || _1mo.isOffline()) continue; _1mp = _1mo.getMediaPath(); if (_1mp && mirFilm(_1mp) && !/[\/\\](OVERLAYS RED|POUSSIERE RED|PROXIES|PROXY|OBJETS 3D RED)[\/\\]/i.test(_1mp) && !/^RED /.test(_1mm.name) && _1lw.length < 400) _1ma(_1mo, _1mp); } catch (_1mq) {} } })(app.project.rootItem);
for (_1m3 = 0; _1m3 < _1lu.audioTracks.numTracks; _1m3++) if (!_1lu.audioTracks[_1m3].isMuted()) for (_1m4 = 0; _1m4 < _1lu.audioTracks[_1m3].clips.numItems; _1m4++) { _1m5 = _1lu.audioTracks[_1m3].clips[_1m4]; if (rtOff(_1m5)) continue; _1m7 = expMedia(_1m5); if (_1m7 && !mirFilm(_1m7) && _1m5.start.seconds < .001 && _1m5.inPoint.seconds < .001) { _1m7 = rtChemin(_1m7); for (_1m6 = 0; _1m6 < _1m8.length; _1m6++) if (_1m8[_1m6] === _1m7) break; if (_1m6 === _1m8.length) _1m8.push(_1m7); } else _1m9++; }
try { _1m7 = _1lu.markers.getFirstMarker(); while (_1m7 && _1ly.length < 3000) { _1ly.push([_1m7.start.seconds, _1m7.name]); _1m7 = _1lu.markers.getNextMarker(_1m7); } } catch (_1mr) {}
return rtJson({ id: _1lu.sequenceID, projet: String(app.project.name).replace(/\.prproj$/i, ""), nom: _1lu.name, w: Number(_1lu.frameSizeHorizontal), h: Number(_1lu.frameSizeVertical), fps: RT_TICKS / Number(_1lu.timebase), fin: Number(_1lu.end) / RT_TICKS, M: _1lw, C: _1lx, K: _1ly, X: _1lz, musique: _1m8.length === 1 && !_1m9 ? _1m8[0] : "" });
} catch (_1ms) { return "ERR:" + _1ms.toString() + " (ligne " + _1ms.line + ")"; }
}
function mirPresets(_1mt) {
var _1mu = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""), _1mv = [_1mu + "/MediaIO", _1mu + "/Contents/MediaIO", _1mu.replace(/\/[^\/]*$/, "") + "/MediaIO", _1mu.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"], _1mw, _1mx, _1my; for (_1mx = 0; _1mx < _1mt.length; _1mx++) for (_1mw = 0; _1mw < _1mv.length; _1mw++) { _1my = new File(_1mv[_1mw] + "/systempresets/" + _1mt[_1mx]); if (_1my.exists) return _1my; } return null;
}
function mirSon(_1mz, _1n0) {
var _1n1 = app.project.activeSequence, _1n2 = mirPresets(["3F3F3F3F_57415645/Waveform Audio 48kHz 16-bit.epr"]), _1n3, _1n4; if (!_1n1 || _1n1.sequenceID !== _1mz) return "ERR:La séquence a changé, recommence."; if (!_1n2) return "ERR:Réglage du son introuvable dans ce Premiere.";
try { _1n4 = new File(_1n0); _1n3 = _1n1.exportAsMediaDirect(_1n4.fsName, _1n2.fsName, 0); _1n4 = new File(_1n4.fsName); return _1n4.exists && _1n4.length > 1000 ? "OK:" + _1n4.length : "ERR:Le son n'est pas sorti (" + _1n3 + ")."; } catch (_1n5) { return "ERR:" + _1n5.toString(); }
}
function mirTailles(_1n6) { var _1n7 = [], _1n8, _1n9; for (_1n8 = 0; _1n8 < _1n6.length; _1n8++) { _1n9 = new File(_1n6[_1n8]); _1n7.push(_1n9.exists ? _1n9.length : 0); } return rtJson(_1n7); }
function mirRange(_1na, _1nb) { try { var _1nc = new File(_1na), _1nd = new File(_1nb), _1ne = _1nc.length; if (_1nd.exists) _1nd.remove(); if (!_1nc.copy(_1nd.fsName)) return "ERR:Copie vers ECHANGE-RED impossible : " + _1nc.error; _1nd = new File(_1nd.fsName); if (_1nd.length !== _1ne) return "ERR:Copie incomplète : disque plein ?"; _1nc.remove(); return "OK"; } catch (_1nf) { return "ERR:" + _1nf.toString(); } }
function mirCopie(_1ng, _1nh, _1ni) {
var _1nj = app.project.activeSequence, _1nk = null, _1nl = null, _1nm, _1nn = {}, _1no = app.project.sequences, _1np = "ERR:Copie impossible.", _1nq, _1nr, _1ns, _1nt, _1nu, _1nv, _1nw, _1nx, _1ny, _1nz = false; if (!_1nj || _1nj.sequenceID !== _1ng) return "ERR:La séquence a changé, recommence.";
(function _1o1(_1o2) { for (var _1o3 = 0; _1o3 < _1o2.children.numItems && !_1nk; _1o3++) { var _1o4 = _1o2.children[_1o3]; if (_1o4.type === 2) _1o1(_1o4); else if (String(_1o4.nodeId) === _1nh) _1nk = _1o4; } })(app.project.rootItem); if (!_1nk) return "ERR:Rush introuvable dans le projet.";
try {
_1nx = _1nk.getInPoint(); _1ny = _1nk.getOutPoint(); _1nt = mirDuree(_1nk); if (_1nt && (_1nx.seconds > .001 || _1ny.seconds < _1nt - .05)) { _1nz = true; _1nk.clearInPoint(); _1nk.clearOutPoint(); }
for (_1nm = 0; _1nm < _1no.numSequences; _1nm++) _1nn[_1no[_1nm].sequenceID] = 1; app.project.createNewSequenceFromClips("RED_TMP", [_1nk], app.project.rootItem); _1no = app.project.sequences; for (_1nm = 0; _1nm < _1no.numSequences; _1nm++) if (!_1nn[_1no[_1nm].sequenceID]) _1nl = _1no[_1nm]; if (!_1nl) throw new Error("séquence provisoire non créée");
_1nv = Number(_1nl.frameSizeHorizontal); _1nw = Number(_1nl.frameSizeVertical); _1nu = Math.min(1, 432 / Math.min(_1nv, _1nw)); _1nr = mirPresets(["4E49434B_48323634/High Quality 720 HD.epr", "4E49434B_48323634/YouTube 720p HD.epr", "4E49434B_48323634/Vimeo 720p HD.epr"]); if (!_1nr) throw new Error("réglage de base introuvable dans ce Premiere");
_1nr.encoding = "UTF-8"; _1nr.open("r"); _1ns = _1nr.read(); _1nr.close();
function _1o0(_1o5, _1o6) { var _1o7 = _1ns.indexOf(">" + _1o5 + "<"), _1o8 = _1ns.lastIndexOf("<ExporterParam ", _1o7), _1o9 = _1ns.indexOf("</ExporterParam>", _1o7), _1oa = _1o7 < 0 ? -1 : _1ns.indexOf("<ParamValue>", _1o8); if (_1oa < 0 || _1oa > _1o9) throw new Error("réglage " + _1o5); _1ns = _1ns.substring(0, _1oa + 12) + _1o6 + _1ns.substring(_1ns.indexOf("</ParamValue>", _1oa)); }
_1o0("ADBEVideoWidth", Math.round(_1nv * _1nu / 2) * 2); _1o0("ADBEVideoHeight", Math.round(_1nw * _1nu / 2) * 2); _1o0("ADBEVideoFPS", String(_1nl.timebase)); _1o0("ADBEVideoTargetBitrate", "2."); try { _1o0("ADBEVideoMaxBitrate", "3."); } catch (_1ob) {}
_1nt = new File(Folder.temp.fsName + "/red-miroir-copie.epr"); _1nt.encoding = "UTF-8"; _1nt.open("w"); _1nt.write(_1ns); _1nt.close(); _1nq = new File(_1ni); if (_1nq.exists) _1nq.remove();
_1np = _1nl.exportAsMediaDirect(_1nq.fsName, _1nt.fsName, 0); _1nq = new File(_1nq.fsName); _1np = _1nq.exists && _1nq.length > 1000 ? "OK:" + rtJson({ o: _1nq.length, w: _1nv, h: _1nw, fps: RT_TICKS / Number(_1nl.timebase), son: _1nl.audioTracks.numTracks && _1nl.audioTracks[0].clips.numItems ? 1 : 0 }) : "ERR:Export refusé par Premiere (" + _1np + ").";
} catch (_1oc) { _1np = "ERR:" + _1oc.toString() + " (ligne " + _1oc.line + ")"; }
try { if (_1nl) app.project.deleteSequence(_1nl); } catch (_1od) {} try { if (_1nz) { _1nk.setInPoint(_1nx.seconds, 4); _1nk.setOutPoint(_1ny.seconds, 4); } } catch (_1oe) {} try { app.project.openSequence(_1ng); } catch (_1of) {}
return _1np;
}
var SIL_NOM = "SILHOUETTE · ";
function silChoisi(_1og) {
var _1oh = Number(_1og.getPlayerPosition().ticks), _1oi, _1oj, _1ok, _1ol = [], _1om = []; for (_1oi = 0; _1oi < _1og.videoTracks.numTracks; _1oi++) for (_1oj = 0; _1oj < _1og.videoTracks[_1oi].clips.numItems; _1oj++) { _1ok = _1og.videoTracks[_1oi].clips[_1oj]; if (Number(_1ok.start.ticks) > _1oh || Number(_1ok.end.ticks) <= _1oh || !coFilme(_1ok)) continue; _1ol.push({ c: _1ok, p: _1oi }); if (_1ok.isSelected()) _1om.push({ c: _1ok, p: _1oi }); }
if (_1om.length === 1 && _1om[0].p > 0) return _1om[0]; return _1ol.length > 1 ? _1ol[_1ol.length - 1] : null;
}
function silLa(_1on, _1oo) { var _1op = rtParNom(_1on, [SIL_NOM]), _1oq, _1or = []; for (_1oq = 0; _1oq < _1op.length; _1oq++) if (Number(_1op[_1oq].c.start.ticks) <= _1oo && Number(_1op[_1oq].c.end.ticks) > _1oo) _1or.push(_1op[_1oq].c); return _1or; }
function silEnleve() { try { var _1os = app.project.activeSequence, _1ot, _1ou; if (!_1os) return "ERR:Ouvre une séquence d'abord."; _1ot = silLa(_1os, Number(_1os.getPlayerPosition().ticks)); for (_1ou = _1ot.length - 1; _1ou >= 0; _1ou--) _1ot[_1ou].remove(false, false); return "OK:" + _1ot.length; } catch (_1ov) { return "ERR:" + _1ov.toString(); } }
function silDecoupe(_1ow, _1ox) {
var _1oy = "", _1oz, _1p0 = app.project.rootItem, _1p1 = null, _1p2, _1p3, _1p4 = [], _1p5 = [], _1p6 = Number(_1ow.getInPoint()), _1p7 = Number(_1ow.getOutPoint()), _1p8; try { _1oy = String(_1ox.c.nodeId); } catch (_1p9) {}
_1oz = "RED DECOUPE " + _1oy + " " + Math.round(_1ox.c.start.seconds * 100) + "-" + Math.round(_1ox.c.end.seconds * 100);
for (_1p2 = 0; _1p2 < _1p0.children.numItems; _1p2++) if (_1p0.children[_1p2].name === "RED SILHOUETTES" && _1p0.children[_1p2].type === 2) _1p1 = _1p0.children[_1p2]; if (!_1p1) _1p1 = _1p0.createBin("RED SILHOUETTES");
try {
for (_1p3 = 0; _1p3 < _1ow.videoTracks.numTracks; _1p3++) { _1p4.push(_1ow.videoTracks[_1p3].isTargeted()); _1ow.videoTracks[_1p3].setTargeted(_1p3 === _1ox.p, true); } for (_1p3 = 0; _1p3 < _1ow.audioTracks.numTracks; _1p3++) { _1p5.push(_1ow.audioTracks[_1p3].isTargeted()); _1ow.audioTracks[_1p3].setTargeted(false, true); }
_1ow.setInPoint(rtPile(_1ox.c.start.seconds)); _1ow.setOutPoint(rtPile(_1ox.c.end.seconds)); _1p8 = _1ow.createSubsequence(false);
} finally {
for (_1p3 = 0; _1p3 < _1p4.length; _1p3++) _1ow.videoTracks[_1p3].setTargeted(_1p4[_1p3], true); for (_1p3 = 0; _1p3 < _1p5.length; _1p3++) _1ow.audioTracks[_1p3].setTargeted(_1p5[_1p3], true); _1ow.setInPoint(_1p6 > 0 ? rtPile(_1p6) : _1p6); _1ow.setOutPoint(_1p7 > 0 ? rtPile(_1p7) : _1p7);
}
if (_1p8) for (_1p3 = 0; _1p3 < _1p8.videoTracks.numTracks; _1p3++) if (_1p8.videoTracks[_1p3].clips.numItems && _1p8.videoTracks[_1p3].isMuted()) _1p8.videoTracks[_1p3].setMute(0);
if (!_1p8 || !_1p8.projectItem) throw new Error("Premiere n'a pas pu isoler le plan découpé"); _1p8.name = _1oz; try { _1p8.projectItem.moveBin(_1p1); } catch (_1pa) {} return _1p8.projectItem;
}
function silPistes(_1pb, _1pc, _1pd, _1pe) {
var _1pf = Number(_1pb.timebase), _1pg, _1ph, _1pi, _1pj = _1pb.videoTracks.numTracks > _1pc + 3, _1pk = _1pb.videoTracks.numTracks;
for (_1pg = _1pc + 1; _1pj && _1pg <= _1pc + 3; _1pg++) { if (_1pb.videoTracks[_1pg].isLocked() || _1pb.videoTracks[_1pg].isMuted()) _1pj = false; _1pi = _1pb.videoTracks[_1pg].clips; for (_1ph = 0; _1pj && _1ph < _1pi.numItems; _1ph++) if (Number(_1pi[_1ph].start.ticks) < _1pe - _1pf / 2 && Number(_1pi[_1ph].end.ticks) > _1pd + _1pf / 2) _1pj = false; }
if (!_1pj) { app.enableQE(); qe.project.getActiveSequence().addTracks(3, _1pc + 1, 0); if (_1pb.videoTracks.numTracks !== _1pk + 3) return null; for (_1pg = _1pc + 1; _1pg <= _1pc + 3; _1pg++) if (_1pb.videoTracks[_1pg].clips.numItems) return null; }
return [_1pc + 1, _1pc + 2, _1pc + 3];
}
function silSons(_1pl, _1pm, _1pn) {
var _1po, _1pp, _1pq; for (_1po = 0; _1po < _1pn.length; _1po++) _1pm.getAudioTrackAt(_1po).setLock(_1pn[_1po]);
for (_1po = _1pl.audioTracks.numTracks - 1; _1po >= _1pn.length; _1po--) { _1pq = _1pl.audioTracks[_1po].clips; for (_1pp = _1pq.numItems - 1; _1pp >= 0; _1pp--) if (_1pq[_1pp].name.indexOf("RED DECOUPE") === 0 || _1pq[_1pp].name.indexOf(SIL_NOM) === 0) _1pq[_1pp].remove(false, false); if (!_1pq.numItems) _1pm.removeAudioTrack(_1po); }
}
function silPose(_1pr) {
var _1ps = [], _1pt = app.project.activeSequence, _1pu, _1pv, _1pw, _1px, _1py, _1pz, _1q0, _1q1, _1q2, _1q3, _1q4, _1q5, _1q6, _1q7 = [], _1q8, _1q9 = 0;
try {
if (!_1pt || _1pt.sequenceID !== _1pr.id) return "ERR:La séquence a changé."; _1pu = Number(_1pt.timebase); _1pv = Number(_1pt.getPlayerPosition().ticks); _1pv = Math.round(_1pv / _1pu) * _1pu; _1pw = silChoisi(_1pt); if (!_1pw) return "ERR:plan";
if (!coEffet(["Teinte", "Tint"]) || !coEffet(["Flou accéléré", "Fast Blur"])) return "ERR:Effet Teinte ou Flou accéléré absent de ce Premiere.";
_1q4 = _1pv; _1q5 = Math.min(_1q4 + _1pr.n * _1pu, Number(_1pw.c.end.ticks)); _1q3 = Math.round((_1q5 - _1q4) / _1pu); if (_1q3 < 3) return "ERR:Trop près de la fin du plan découpé : recule un peu la tête de lecture."; _1q6 = (_1q4 - Number(_1pw.c.start.ticks)) / RT_TICKS;
_1py = silLa(_1pt, _1pv); _1px = silDecoupe(_1pt, _1pw); for (_1q0 = _1py.length - 1; _1q0 >= 0; _1q0--) _1py[_1q0].remove(false, false);
_1pz = silPistes(_1pt, _1pw.p, _1q4, _1q5); if (!_1pz) throw new Error("Ajoute 3 pistes vidéo juste au-dessus du plan découpé.");
app.enableQE(); _1q8 = qe.project.getActiveSequence(); for (_1q0 = 0; _1q0 < _1pt.audioTracks.numTracks; _1q0++) { _1q7.push(_1pt.audioTracks[_1q0].isLocked()); _1q8.getAudioTrackAt(_1q0).setLock(true); }
for (_1q1 = 0; _1q1 < 3; _1q1++) {
_1px.setInPoint(_1q6 + .25 * _1pu / RT_TICKS, 4); _1px.setOutPoint(_1q6 + (_1q3 - .25) * _1pu / RT_TICKS, 4); var _1qa = _1pt.videoTracks[_1pz[_1q1]]; _1qa.overwriteClip(_1px, rtT(_1q4)); _1q2 = null; for (_1q0 = 0; _1q0 < _1qa.clips.numItems; _1q0++) if (Math.abs(Number(_1qa.clips[_1q0].start.ticks) - _1q4) < _1pu / 2) _1q2 = _1qa.clips[_1q0]; if (!_1q2) throw new Error("Calque non posé."); _1ps.push(_1q2);
_1q2.end = rtT(_1q5); _1q2.name = SIL_NOM + ["lueur", "lumière", "personne"][_1q1]; if (_1q1 === 2) continue;
var _1qb = coPoseFx(_1q2, _1pz[_1q1], coEffet(["Teinte", "Tint"])), _1qc = _1q1 ? _1pr.sil : _1pr.halo; if (!_1qb) throw new Error("Teinte non posée."); _1qb.properties[0].setColorValue(255, _1qc[0], _1qc[1], _1qc[2], false); _1qb.properties[1].setColorValue(255, _1qc[0], _1qc[1], _1qc[2], false); _1qb.properties[2].setValue(100, false);
_1qb = coPoseFx(_1q2, _1pz[_1q1], coEffet(["Flou accéléré", "Fast Blur"])); if (!_1qb) throw new Error("Flou non posé."); _1qb.properties[0].setValue((_1q1 ? 5 : 95) * _1pr.ech, false); _1qb.properties[2].setValue(false, false);
_1q2.components[0].properties[1].setValue(22, false); var _1qd = _1q2.components[1].properties[0], _1qe = _1q2.components[0].properties[0], _1qf, _1qg; _1qd.setTimeVarying(true); _1qe.setTimeVarying(true);
for (_1qg = 0; _1qg < _1q3; _1qg++) { _1qf = new Time(); _1qf.seconds = _1q2.inPoint.seconds + _1qg * _1pu / RT_TICKS; _1qd.addKey(_1qf); _1qd.setValueAtKey(_1qf, [.5 + _1pr.X[_1qg], .5], false); _1qe.addKey(_1qf); _1qe.setValueAtKey(_1qf, _1pr.O[_1qg], _1q1 === 1 && _1qg === _1q3 - 1); }
}
silSons(_1pt, _1q8, _1q7);
return "OK:" + (_1pz[2] + 1) + "/" + _1q3 + "/" + _1pw.c.name;
} catch (_1qh) { for (_1q0 = _1ps.length - 1; _1q0 >= 0; _1q0--) try { _1ps[_1q0].remove(false, false); } catch (_1qi) {} if (_1q8) try { silSons(_1pt, _1q8, _1q7); } catch (_1qj) {} return "ERR:" + _1qh.toString() + " (ligne " + _1qh.line + ")"; }
}
function expInfo() {
try {
var _1qk = app.project.activeSequence, _1ql = "", _1qm, _1qn, _1qo; if (!_1qk) return "ERR:Ouvre d'abord une séquence."; try { _1qo = new File(rtChemin(app.project.path)); if (_1qo.exists) _1ql = _1qo.parent.fsName; } catch (_1qp) {}
_1qm = Number(_1qk.getInPoint()); _1qn = Number(_1qk.getOutPoint()); _1qo = Number(_1qk.end) / RT_TICKS; if (!(_1qm >= 0)) _1qm = 0; if (!(_1qn > _1qm) || _1qn > _1qo) _1qn = _1qo;
return rtJson({ id: _1qk.sequenceID, nom: _1qk.name, w: Number(_1qk.frameSizeHorizontal), h: Number(_1qk.frameSizeVertical), fps: RT_TICKS / Number(_1qk.timebase), fin: _1qo, entree: _1qm, sortie: _1qn, dossier: _1ql });
} catch (_1qq) { return "ERR:" + _1qq.toString() + " (ligne " + _1qq.line + ")"; }
}
function expTexte(_1qr) { var _1qs; try { if (_1qr.getMGTComponent && _1qr.getMGTComponent()) return true; } catch (_1qt) {} for (_1qs = 0; _1qs < _1qr.components.numItems; _1qs++) if (/ADBE (Text|Type|Capsule|Title)/.test(_1qr.components[_1qs].matchName)) return true; return false; }
function expMedia(_1qu) { try { return _1qu.projectItem && _1qu.projectItem.getMediaPath() || ""; } catch (_1qv) { return ""; } }
function expControle(_1qw, _1qx) {
try {
var _1qy = app.project.activeSequence, _1qz, _1r0, _1r1, _1r2 = [], _1r3 = [], _1r4 = [], _1r5, _1r6, _1r7, _1r8, _1r9, _1ra, _1rb, _1rc, _1rd = 0, _1re; if (!_1qy) return "ERR:Ouvre d'abord une séquence."; _1qz = Number(_1qy.timebase); _1r0 = Math.round(_1qw * RT_TICKS); _1r1 = Math.round(_1qx * RT_TICKS);
for (_1r5 = 0; _1r5 < _1qy.videoTracks.numTracks; _1r5++) {
_1rc = _1qy.videoTracks[_1r5]; if (_1rc.isMuted()) { for (_1r6 = 0, _1re = 0; _1r6 < _1rc.clips.numItems; _1r6++) if (Number(_1rc.clips[_1r6].end.ticks) > _1r0 && Number(_1rc.clips[_1r6].start.ticks) < _1r1) _1re++; if (_1re) _1r2.push(["piste", String(_1r0), _1re, "V" + (_1r5 + 1)]); continue; }
for (_1r6 = 0; _1r6 < _1rc.clips.numItems; _1r6++) {
_1r7 = _1rc.clips[_1r6]; _1r8 = Number(_1r7.start.ticks); _1r9 = Number(_1r7.end.ticks); if (_1r9 <= _1r0 || _1r8 >= _1r1) continue; _1rb = Math.max(_1r8, _1r0);
if (rtOff(_1r7)) { _1r2.push(["eteint", String(_1rb), Math.round((_1r9 - _1r8) / _1qz), _1r7.name]); continue; }
if (rtAdj(_1r7)) continue; _1ra = expMedia(_1r7); if (_1ra) try { if (_1r7.projectItem.isOffline()) _1r2.push(["absent", String(_1rb), Math.round((_1r9 - _1r8) / _1qz), _1r7.name]); } catch (_1rg) {}
if (lumEst(_1r7) || poEst(_1r7) || d3Est(_1r7)) continue; if (!_1ra && expTexte(_1r7)) { _1r4.push([_1r8, _1r9, _1r7.name]); continue; }
_1r3.push([_1r8, _1r9]); if (_1r9 - _1r8 < _1qz * 2.5) _1r2.push(["court", String(_1rb), Math.round((_1r9 - _1r8) / _1qz), _1r7.name]);
}
}
for (_1r5 = 0; _1r5 < _1qy.audioTracks.numTracks; _1r5++) { if (_1qy.audioTracks[_1r5].isMuted()) continue; for (_1r6 = 0; _1r6 < _1qy.audioTracks[_1r5].clips.numItems; _1r6++) { _1r7 = _1qy.audioTracks[_1r5].clips[_1r6]; if (rtOff(_1r7)) continue; _1r8 = Number(_1r7.start.ticks); _1r9 = Number(_1r7.end.ticks); if (_1r9 <= _1r0 || _1r8 >= _1r1) continue; _1rd = Math.max(_1rd, _1r9); _1ra = expMedia(_1r7); if (_1ra) try { if (_1r7.projectItem.isOffline()) _1r2.push(["absent", String(Math.max(_1r8, _1r0)), Math.round((_1r9 - _1r8) / _1qz), _1r7.name]); } catch (_1rh) {} } }
function _1rf(_1ri, _1rj) { return _1ri[0] - _1rj[0]; }
_1r3.sort(_1rf); for (_1r6 = 0, _1ra = _1r0; _1r6 <= _1r3.length; _1r6++) { _1r8 = _1r6 < _1r3.length ? _1r3[_1r6][0] : _1r1; if (_1r8 - _1ra > _1qz * .5) _1r2.push(["vide", String(_1ra), Math.round((_1r8 - _1ra) / _1qz), ""]); if (_1r6 < _1r3.length) _1ra = Math.max(_1ra, _1r3[_1r6][1]); }
_1r4.sort(_1rf); for (_1r6 = 1, _1r7 = _1r4[0]; _1r6 < _1r4.length; _1r6++) { _1r9 = Math.min(_1r7[1], _1r4[_1r6][1]); if (_1r9 - _1r4[_1r6][0] > _1qz * .5) _1r2.push(["textes", String(Math.max(_1r4[_1r6][0], _1r0)), Math.round((_1r9 - _1r4[_1r6][0]) / _1qz), _1r4[_1r6][2]]); if (_1r4[_1r6][1] > _1r7[1]) _1r7 = _1r4[_1r6]; }
if (!_1rd) _1r2.push(["muet", String(_1r0), 0, ""]); else if (_1r1 - _1rd > RT_TICKS) _1r2.push(["finson", String(_1rd), Math.round((_1r1 - _1rd) / _1qz), ""]);
_1r2.sort(function (_1rk, _1rl) { return Number(_1rk[1]) - Number(_1rl[1]); }); return rtJson({ id: _1qy.sequenceID, im: _1qz, L: _1r2 });
} catch (_1rm) { return "ERR:" + _1rm.toString() + " (ligne " + _1rm.line + ")"; }
}
function expReglage(_1rn, _1ro) {
var _1rp = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""), _1rq = [_1rp + "/MediaIO", _1rp + "/Contents/MediaIO", _1rp.replace(/\/[^\/]*$/, "") + "/MediaIO", _1rp.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"], _1rr = _1rn.master ? ["3F3F3F3F_4D6F6F56/Apple ProRes 422 HQ.epr"] : ["4E49434B_48323634/YouTube 2160p 4K.epr", "4E49434B_48323634/High Quality 2160 4K.epr", "4E49434B_48323634/Vimeo 2160p 4k.epr"], _1rs, _1rt, _1ru = null, _1rv, _1rw;
function _1rx(_1ry, _1rz) { var _1s0 = _1rv.indexOf(">" + _1ry + "<"), _1s1 = _1rv.lastIndexOf("<ExporterParam ", _1s0), _1s2 = _1rv.indexOf("</ExporterParam>", _1s0), _1s3 = _1s0 < 0 ? -1 : _1rv.indexOf("<ParamValue>", _1s1); if (_1s3 < 0 || _1s3 > _1s2) throw new Error("réglage " + _1ry); _1rv = _1rv.substring(0, _1s3 + 12) + _1rz + _1rv.substring(_1rv.indexOf("</ParamValue>", _1s3)); }
for (_1rt = 0; _1rt < _1rr.length && !_1ru; _1rt++) for (_1rs = 0; _1rs < _1rq.length && !_1ru; _1rs++) { _1rw = new File(_1rq[_1rs] + "/systempresets/" + _1rr[_1rt]); if (_1rw.exists) _1ru = _1rw; }
if (!_1ru) throw new Error("réglage de base introuvable dans ce Premiere");
_1ru.encoding = "UTF-8"; _1ru.open("r"); _1rv = _1ru.read(); _1ru.close(); _1rx("ADBEVideoWidth", _1rn.w); _1rx("ADBEVideoHeight", _1rn.h); _1rx("ADBEVideoFPS", String(_1ro.timebase));
if (!_1rn.master) { _1rx("ADBEVideoBitrateEncoding", 1); _1rx("ADBEVideoTargetBitrate", _1rn.debit + "."); _1rx("ADBEVideoMaxBitrate", Math.round(_1rn.debit * 1.35) + "."); }
_1rv = _1rv.replace("<UseMaximumRenderQuality>false<", "<UseMaximumRenderQuality>true<");
_1rw = new File(Folder.temp.fsName + "/red-export-" + (_1rn.master ? "master" : _1rn.debit) + "-" + _1rn.w + "x" + _1rn.h + ".epr"); _1rw.encoding = "UTF-8"; _1rw.open("w"); _1rw.write(_1rv); _1rw.close(); if (!_1rw.exists || _1rw.length < 1000) throw new Error("réglage non écrit"); return _1rw.fsName;
}
function expFait(_1s4) {
try {
var _1s5 = app.project.activeSequence, _1s6, _1s7, _1s8, _1s9 = 1, _1sa = _1s4.master ? ".mov" : ".mp4", _1sb; if (!_1s5 || _1s5.sequenceID !== _1s4.id) return "ERR:La séquence a changé, recommence.";
_1s7 = new Folder(_1s4.dossier); if (!_1s7.exists && !_1s7.create()) return "ERR:Dossier impossible à créer : " + _1s4.dossier; _1s6 = expReglage(_1s4, _1s5);
do { _1s8 = new File(_1s7.fsName + "/" + _1s4.nom + (_1s9 > 1 ? " " + _1s9 : "") + _1sa); _1s9++; } while (_1s8.exists);
_1sb = _1s5.exportAsMediaDirect(_1s8.fsName, _1s6, _1s4.entre ? 1 : 0); _1s8 = new File(_1s8.fsName); if (!_1s8.exists || _1s8.length < 1000) return "ERR:Export arrêté ou refusé par Premiere (" + _1sb + ").";
return "OK:" + _1s8.length + "|" + _1s8.fsName;
} catch (_1sc) { return "ERR:" + _1sc.toString() + " (ligne " + _1sc.line + ")"; }
}
function expOuvre(_1sd) { try { return new Folder(_1sd).execute() ? "OK" : "ERR"; } catch (_1se) { return "ERR:" + _1se.toString(); } }
function macInfos() {
try {
var _1sf = app.project.activeSequence, _1sg = [], _1sh = [], _1si, _1sj, _1sk, _1sl, _1sm, _1sn, _1so; if (!_1sf) return "ERR:Ouvre d'abord une séquence.";
for (_1sm = 0; _1sm < 2; _1sm++) { _1sl = _1sm ? _1sf.audioTracks : _1sf.videoTracks; for (_1si = 0; _1si < _1sl.numTracks; _1si++) for (_1sj = 0; _1sj < _1sl[_1si].clips.numItems; _1sj++) { if (_1sg.length >= 1500) break; _1sk = _1sl[_1si].clips[_1sj]; _1sg.push([(_1sm ? "A" : "V") + (_1si + 1), _1sk.name, Math.round(_1sk.start.seconds * 1000) / 1000, Math.round(_1sk.end.seconds * 1000) / 1000, Math.round(_1sk.inPoint.seconds * 1000) / 1000]); } }
try { _1sn = _1sf.markers.getFirstMarker(); _1so = 0; while (_1sn && _1so++ < 300) { _1sh.push([Math.round(_1sn.start.seconds * 1000) / 1000, _1sn.name, _1sn.comments]); _1sn = _1sf.markers.getNextMarker(_1sn); } } catch (_1sp) {}
return rtJson({ projet: app.project.name, sequence: _1sf.name, id: _1sf.sequenceID, l: Number(_1sf.frameSizeHorizontal), h: Number(_1sf.frameSizeVertical), fps: RT_TICKS / Number(_1sf.timebase), tete: _1sf.getPlayerPosition().seconds, fin: Number(_1sf.end) / RT_TICKS, entree: Number(_1sf.getInPoint()), sortie: Number(_1sf.getOutPoint()), plans: _1sg, marqueurs: _1sh });
} catch (_1sq) { return "ERR:" + _1sq.toString() + " (ligne " + _1sq.line + ")"; }
}
function macImage(_1sr, _1ss) {
var _1st = app.project.activeSequence, _1su, _1sv = "OK"; if (!_1st) return "ERR:Ouvre d'abord une séquence."; _1su = _1st.getPlayerPosition().ticks;
try { app.enableQE(); if (_1sr >= 0) _1st.setPlayerPosition(String(Math.round(_1sr * RT_TICKS / Number(_1st.timebase)) * Number(_1st.timebase))); lumPhoto(_1ss, true); } catch (_1sw) { _1sv = "ERR:" + _1sw.toString(); }
if (_1sr >= 0) _1st.setPlayerPosition(_1su);
return _1sv;
}
function macVideo(_1sx, _1sy, _1sz) {
var _1t0 = app.project.activeSequence, _1t1 = "ERR:Export impossible.", _1t2 = ["High Quality 720 HD.epr", "YouTube 720p HD.epr", "Vimeo 720p HD.epr", "02 - Match Source - Low bitrate.epr"], _1t3, _1t4, _1t5, _1t6 = null, _1t7, _1t8, _1t9, _1ta; if (!_1t0) return "ERR:Ouvre d'abord une séquence.";
_1ta = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""); _1t3 = [_1ta + "/MediaIO", _1ta + "/Contents/MediaIO", _1ta.replace(/\/[^\/]*$/, "") + "/MediaIO", _1ta.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"];
for (_1t4 = 0; _1t4 < _1t3.length && !_1t6; _1t4++) for (_1t5 = 0; _1t5 < _1t2.length && !_1t6; _1t5++) { _1t7 = new File(_1t3[_1t4] + "/systempresets/4E49434B_48323634/" + _1t2[_1t5]); if (_1t7.exists) _1t6 = _1t7.fsName; }
if (!_1t6) return "ERR:Préréglage d'export introuvable (" + _1ta + ")";
_1t8 = Number(_1t0.getInPoint()); _1t9 = Number(_1t0.getOutPoint());
try { _1t0.setInPoint(rtPile(_1sx)); _1t0.setOutPoint(rtPile(_1sy)); _1t7 = new File(_1sz); _1t1 = _1t0.exportAsMediaDirect(_1t7.fsName, _1t6, 1); _1t1 = _1t7.exists && _1t7.length > 1000 ? "OK" : "ERR:Premiere n'a pas exporté le passage : " + _1t1; } catch (_1tb) { _1t1 = "ERR:" + _1tb.toString(); }
try { _1t0.setInPoint(rtPile(_1t8)); _1t0.setOutPoint(rtPile(_1t9)); } catch (_1tc) {}
return _1t1;
}

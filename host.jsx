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
var _om = _ok || (_oj ? rtPetit(_oe) : rtPreset(_oi)), _on = Number(_oe.timebase), _oo, _op, _oq, _or, _os, _ot, _ou = true, _ov, _ow; if (!_om) return false;
for (_oq = 0; _oq < _oh.length && !_oo; _oq++) if (_oh[_oq]) _oo = new Folder(_ot = _oh[_oq] + "_s");
for (_oq = 1; _oo.exists && _oq < 99; _oq++) _oo = new Folder(_ot + _oq);
try {
if (!_oo.exists && !_oo.create()) return false; _ov = Number(_oe.getInPoint()); _ow = Number(_oe.getOutPoint());
try { _oe.setInPoint((_of + _on / 4) / RT_TICKS); _oe.setOutPoint((_of + (_og + (_ol || .25)) * _on) / RT_TICKS);  _oe.exportAsMediaDirect(new File(_oo.fsName + "/im." + _oi).fsName, _om, 1); } catch (_ox) { _ou = false; }
try { _oe.setInPoint(rtPile(_ov)); _oe.setOutPoint(rtPile(_ow)); } catch (_oy) {}
_op = _oo.getFiles("*." + _oi); _op.sort(function (_oz, _p0) { return parseInt(_oz.name.replace(/\D/g, ""), 10) - parseInt(_p0.name.replace(/\D/g, ""), 10); });
if (_oj && !_op.length && _om !== rtPreset(_oi)) { for (_oq in RT_SUITE) if (RT_SUITE[_oq] === _om) RT_SUITE[_oq] = null; _oo.remove(); return rtSuite(_oe, _of, _og, _oh, _oi); }
if (_ou && !_ol && _op.length === _og - 1) { for (_or = 0; _or < _op.length; _or++) _op[_or].remove(); _oo.remove(); return rtSuite(_oe, _of, _og, _oh, _oi, _oj, _ok, .45); }
if (_op.length !== _og) _ou = false;
for (_or = 0; _or < _op.length; _or++) {
if (!_ou || !_oh[_or]) { _op[_or].remove(); continue; }
_os = new File(_oh[_or] + "." + _oi); if (_os.exists) _os.remove(); if (!_op[_or].copy(_os.fsName)) _ou = false; _op[_or].remove();
}
_oo.remove(); return _ou;
} catch (_p1) { return false; }
}
function rtPhotoPng(_p2) {
var _p3 = app.project.activeSequence; if (rtSuite(_p3, Number(_p3.getPlayerPosition().ticks), 1, [_p2], "png")) return;
var _p4 = new File(_p2).fsName, _p5 = new File(_p4 + ".png"), _p6 = [_p4, _p4 + ".png", _p2], _p7, _p8, _p9, _pa, _pb; if (_p5.exists) _p5.remove(); app.enableQE();
for (_p7 = 0; _p7 < _p6.length; _p7++) {
try { var _pc = qe.project.getActiveSequence(); _pc.exportFramePNG(_pc.CTI.timecode, _p6[_p7]); } catch (_pd) { if (_p7 === _p6.length - 1) throw _pd; }
for (_p8 = 0; _p8 < 8; _p8++) {
if (_p5.exists && _p5.length > 0) return;
_pa = [_p4, _p4 + ".png.png"]; for (_p9 = 0; _p9 < 2; _p9++) { _pb = new File(_pa[_p9]); if (_pb.exists && _pb.length > 0 && _pb.rename(decodeURI(_p5.name))) return; }
$.sleep(60);
}
}
throw new Error("Premiere n'a pas écrit l'image dans " + _p5.parent.fsName);
}
function rtImages(_pe, _pf) {
var _pg = app.project.activeSequence, _ph = null, _pi = [];
function _pj() { for (var _ps = 0; _ps < _pi.length; _ps++) _pi[_ps].disabled = false; if (_ph !== null) _pg.setPlayerPosition(String(_ph)); }
try {
var _pk = eval("(" + rtInfo("", _pf) + ")"); if (_pk.err) return "ERR:" + _pk.err; if (!_pk.coupe) { if (_pk.sousPiste < 0) return "ERR:pas de plan"; _pk.coupe = _pk.pos; }
for (var _pl = rtParNom(_pg, ["RED "]), _pm = _pl.length - 1; _pm >= 0; _pm--) { var _pn = _pl[_pm].c; if (rtEstRed(_pn) && !_pn.disabled && Math.abs(Number(_pn.start.ticks) - Number(_pk.coupe)) < RT_TICKS * 20) { _pn.disabled = true; _pi.push(_pn); } }
app.enableQE(); _ph = _pg.getPlayerPosition().ticks;
var _po = Number(_pg.timebase), _pp = Number(_pk.coupe);
var _pq = [_pp - _po * Math.max(1, Math.min(Math.round(_pk.fps * .28), _pk.avant - 1)), _pp + _po * Math.max(0, Math.min(Math.round(_pk.fps * .8), _pk.apres - 2))];
if (_pk.avant < 1) _pq[0] = _pq[1];
for (var _pr = 0; _pr < 2; _pr++) { _pg.setPlayerPosition(String(Math.round(_pq[_pr]))); lumPhoto(_pe + "/red-apercu-" + (_pr ? "b" : "a"), true); }
_pj();
return "OK";
} catch (_pt) { _pj(); return "ERR:" + _pt.toString(); }
}
var CO_NOM = "COLORI RED", CO_LUM = "AE.ADBE Lumetri", CO_CDL = "AE.ADBE AEASCCDL";
var CO_MARQUE = 37;
var CO_BASE = "COLORI 709", CO_TABLE = "RED style ";
function coEstBase(_pu) { return _pu.name.indexOf(CO_BASE) === 0 && rtAdj(_pu); }
function coEstStyle(_pv) { return _pv.name.indexOf(CO_NOM) === 0 && rtAdj(_pv); }
function coNotre(_pw) {
for (var _px = 0; _px < _pw.components.numItems; _px++) { var _py = _pw.components[_px]; if (_py.matchName !== CO_LUM) continue; try { if (Math.abs(Number(_py.properties[113].getValue()) - CO_MARQUE) < 0.01) return _py; } catch (_pz) {} }
return null;
}
function coPlan(_q0, _q1) { var _q2 = app.project.activeSequence.videoTracks[_q0]; if (!_q2) return null; for (var _q3 = 0; _q3 < _q2.clips.numItems; _q3++) if (String(_q2.clips[_q3].start.ticks) === String(_q1)) return _q2.clips[_q3]; return null; }
function coQe(_q4, _q5) { app.enableQE(); var _q6 = qe.project.getActiveSequence().getVideoTrackAt(_q4); for (var _q7 = 0; _q7 < _q6.numItems; _q7++) { var _q8 = _q6.getItemAt(_q7); if (_q8 && _q8.type === "Clip" && String(_q8.start.ticks) === String(_q5)) return _q8; } return null; }
function coEffet(_q9) { app.enableQE(); var _qa = qe.project.getVideoEffectList(), _qb, _qc; for (_qc = 0; _qc < _q9.length; _qc++) for (_qb = 0; _qb < _qa.length; _qb++) if ((typeof _qa[_qb] === "string" ? _qa[_qb] : _qa[_qb].name) === _q9[_qc]) return _q9[_qc]; return null; }
function coFilme(_qd) {
if (rtAdj(_qd) || rtOff(_qd) || rtEstRed(_qd) || lumEst(_qd) || poEst(_qd)) return false;
try { var _qe = _qd.projectItem; if (!_qe) return false; return _qe.isSequence() || _qe.getMediaPath() !== ""; } catch (_qf) { return false; }
}
function coLutDose(_qg, _qh, _qi) { var _qj = coLutPerso(_qg, _qh, coMilieu(_qg, _qi)); return _qj ? Math.round(_qj.components[0].properties[0].getValue()) : 0; }
function coMilieu(_qk, _ql) { var _qm = Number(_qk.timebase), _qn = Number(_ql.start.ticks); return _qn + Math.floor((Number(_ql.end.ticks) - _qn) / _qm / 2) * _qm; }
function coLutPerso(_qo, _qp, _qq) {
var _qr = null, _qs, _qt, _qu, _qv, _qw; for (_qs = _qp + 1; _qs < _qo.videoTracks.numTracks; _qs++) {
if (_qo.videoTracks[_qs].isMuted()) continue; _qv = _qo.videoTracks[_qs].clips;
for (_qt = 0; _qt < _qv.numItems; _qt++) {
_qw = _qv[_qt]; if (Number(_qw.start.ticks) > _qq || Number(_qw.end.ticks) <= _qq || rtOff(_qw)) continue; if (coEstBase(_qw)) return null;
if (_qr || !rtAdj(_qw) || coEstStyle(_qw) || rtEstRed(_qw) || lumEst(_qw) || poEst(_qw)) continue;
if (/(^|[^a-z])lut([^a-z]|$)|709/i.test(_qw.name + " " + (_qw.projectItem ? _qw.projectItem.name : ""))) { _qr = _qw; continue; }
for (_qu = 0; _qu < _qw.components.numItems; _qu++) if (_qw.components[_qu].matchName === CO_LUM || /LUT/.test(_qw.components[_qu].matchName)) { _qr = _qw; break; }
}
} return _qr;
}
function coListe(_qx) {
try {
var _qy = app.project.activeSequence; if (!_qy) return rtJson({ err: "Ouvre une séquence d'abord." });
var _qz = [], _r0, _r1, _r2 = 0, _r3 = null, _r4 = null;
for (_r0 = 0; _r0 < _qy.videoTracks.numTracks; _r0++) {
var _r5 = _qy.videoTracks[_r0];
for (_r1 = 0; _r1 < _r5.clips.numItems; _r1++) {
var _r6 = _r5.clips[_r1]; if (coEstStyle(_r6)) { _r3 = _r6.name; continue; } if (coEstBase(_r6)) { _r4 = Math.round(_r6.components[0].properties[0].getValue()); continue; }
if (!coFilme(_r6)) continue; if (Number(_r6.end.ticks) > _r2) _r2 = Number(_r6.end.ticks);
if (_r5.isMuted() || _r5.isLocked() || (_qx && !_r6.isSelected())) continue;
_qz.push({ p: _r0, s: String(_r6.start.ticks), e: String(_r6.end.ticks), nom: _r6.name, m: _r6.projectItem.nodeId, perso: coLutDose(_qy, _r0, _r6), fait: coNotre(_r6) ? true : false });
}
}
_qz.sort(function (_r7, _r8) { return Number(_r7.s) - Number(_r8.s) || _r7.p - _r8.p; });
var _r5 = 0; try { _r5 = Number(_qy.getSettings().workingColorSpace.transferCharacteristic); } catch (_r9) {}
return rtJson({ id: _qy.sequenceID, nom: _qy.name, w: Number(_qy.frameSizeHorizontal), h: Number(_qy.frameSizeVertical), hdr: _r5 === 16 || _r5 === 18, pos: String(_qy.getPlayerPosition().ticks), fin: String(_r2), style: _r3, base: _r4, modele: rtModele(_qy) ? true : false, plans: _qz });
} catch (_ra) { return rtJson({ err: _ra.toString() + " (ligne " + _ra.line + ")" }); }
}
var CO_LU = {};
function coEgal(_rb, _rc) { return typeof _rb === "number" && typeof _rc === "number" ? Math.abs(_rb - _rc) <= 0.00002 * Math.max(1, Math.abs(_rc)) : _rb === _rc; }
function coNote(_rd, _re, _rf) {
for (var _rg = 0; _rg < _re.length; _rg++) {
var _rh = _rd.properties[_re[_rg][0]], _ri = _rd.matchName + "|" + _re[_rg][0] + "|" + _re[_rg][1], _rj; try { _rj = _rh.getValue(); } catch (_rk) { _rj = undefined; }
if (coEgal(_rj, _re[_rg][1]) || (CO_LU[_ri] !== undefined && coEgal(_rj, CO_LU[_ri]))) continue; _rf.push([_rh, _re[_rg][1], _ri, _rj]);
}
}
function coEcrisTout(_rl, _rm) {
for (var _rn = 0; _rn < _rl.length; _rn++) {
_rl[_rn][0].setValue(_rl[_rn][1], _rm && _rn === _rl.length - 1 ? true : false);
try { var _ro = _rl[_rn][0].getValue(); if (typeof _ro === "number" && !coEgal(_ro, _rl[_rn][1]) && !coEgal(_ro, _rl[_rn][3]) && Math.abs(_ro - _rl[_rn][1]) <= 0.51) CO_LU[_rl[_rn][2]] = _ro; } catch (_rp) {}
}
return _rl.length;
}
function coEcrit(_rq, _rr, _rs, _rt, _ru) {
var _rv = coNotre(_rq);
if (!_rv) {
var _rw = _rq.components.numItems, _rx = coEffet(["Couleur Lumetri", "Lumetri Color"]), _ry = coQe(_rr, _rs);
if (!_rx || !_ry) return "ERR:Effet Couleur Lumetri introuvable.";
_ry.addVideoEffect(qe.project.getVideoEffectByName(_rx));
if (_rq.components.numItems !== _rw + 1 || _rq.components[2].matchName !== CO_LUM) return "ERR:Effet non posé.";
_rv = _rq.components[2]; _rv.properties[113].setValue(CO_MARQUE, false);
if (!coNotre(_rq)) return "ERR:Effet non reconnu.";
}
var _rz = _ru || []; coNote(_rv, _rt, _rz); if (!_ru) coEcrisTout(_rz, false);
return "OK";
}
function coRegles(_s0, _s1) {
try {
var _s2 = app.project.activeSequence, _s3 = [], _s4 = 0, _s5 = "", _s6, _s7, _s8; if (!_s2 || _s2.sequenceID !== _s0) return "ERR:La séquence a changé.";
for (_s6 = 0; _s6 < _s1.length; _s6++) { _s7 = coPlan(_s1[_s6][0], _s1[_s6][1]); _s8 = _s7 ? coEcrit(_s7, _s1[_s6][0], _s1[_s6][1], _s1[_s6][2], _s3) : "ERR:Plan introuvable."; if (_s8 === "OK") _s4++; else _s5 = _s8; }
coEcrisTout(_s3, true); return _s4 || !_s5 ? "OK:" + _s4 : _s5;
} catch (_s9) { return "ERR:" + _s9.toString(); }
}
function coRegle(_sa, _sb, _sc, _sd) {
try { var _se = app.project.activeSequence; if (!_se || _se.sequenceID !== _sa) return "ERR:La séquence a changé."; var _sf = coPlan(_sb, _sc); if (!_sf) return "ERR:Plan introuvable."; return coEcrit(_sf, _sb, _sc, _sd); } catch (_sg) { return "ERR:" + _sg.toString(); }
}
function coRendu(_sh, _si, _sj, _sk, _sl) {
var _sm = app.project.activeSequence, _sn = [], _so = "OK";
try {
if (!_sm || _sm.sequenceID !== _sh) return "ERR:La séquence a changé."; var _sp = coPlan(_si, _sj); if (!_sp) return "ERR:Plan introuvable.";
if (_sk) { _so = coEcrit(_sp, _si, _sj, _sk); if (_so !== "OK") return _so; }
var _sq = coMilieu(_sm, _sp), _sr = coLutPerso(_sm, _si, _sq), _ss = _sr ? _sr.nodeId : null;
for (var _st = _si + 1; _st < _sm.videoTracks.numTracks; _st++) for (var _su = 0; _su < _sm.videoTracks[_st].clips.numItems; _su++) { var _sv = _sm.videoTracks[_st].clips[_su]; if (Number(_sv.start.ticks) <= _sq && Number(_sv.end.ticks) > _sq && !rtOff(_sv) && !coEstBase(_sv) && !(_sr && _sv.nodeId === _ss)) { _sv.disabled = true; _sn.push(_sv); } }
app.enableQE(); _sm.setPlayerPosition(String(_sq)); rtPhotoPng(_sl);
} catch (_sx) { _so = "ERR:" + _sx.toString(); }
for (var _sw = 0; _sw < _sn.length; _sw++) try { _sn[_sw].disabled = false; } catch (_sy) {}
return _so;
}
function coImage(_sz) {
var _t0 = app.project.activeSequence, _t1 = [], _t2 = "OK", _t3, _t4; if (!_t0) return "ERR:Ouvre une séquence d'abord.";
try {
for (_t3 = 0; _t3 < _t0.videoTracks.numTracks; _t3++) for (_t4 = 0; _t4 < _t0.videoTracks[_t3].clips.numItems; _t4++) { var _t5 = _t0.videoTracks[_t3].clips[_t4]; if (coEstStyle(_t5) && !rtOff(_t5)) { _t5.disabled = true; _t1.push(_t5); } }
lumPhoto(_sz);
} catch (_t6) { _t2 = "ERR:" + _t6.toString(); }
for (_t4 = 0; _t4 < _t1.length; _t4++) try { _t1[_t4].disabled = false; } catch (_t7) {}
return _t2;
}
function coPos() { try { var _t8 = app.project.activeSequence; return _t8 ? "OK:" + _t8.sequenceID + "|" + _t8.getPlayerPosition().ticks : "NON"; } catch (_t9) { return "NON"; } }
function coVue(_ta) { try { var _tb = app.project.activeSequence; if (!_tb) return "NON"; app.enableQE(); lumPhoto(_ta); var _tc = coTrouveStyle(_tb), _td = Number(_tb.getPlayerPosition().ticks); return "OK:" + (_tc && !rtOff(_tc.c) && !_tb.videoTracks[_tc.p].isMuted() && Number(_tc.c.start.ticks) <= _td && Number(_tc.c.end.ticks) > _td ? 1 : 0); } catch (_te) { return "ERR:" + _te.toString(); } }
function coVa(_tf) { try { app.project.activeSequence.setPlayerPosition(String(_tf)); return "OK"; } catch (_tg) { return "ERR:" + _tg.toString(); } }
function coEnleve(_th, _ti, _tj) {
try {
var _tk = app.project.activeSequence, _tl = 0, _tm = 0, _tn, _to, _tp; if (!_tk) return "ERR:Ouvre une séquence d'abord.";
for (_tn = 0; _tn < _tk.videoTracks.numTracks; _tn++) for (_to = 0; _to < _tk.videoTracks[_tn].clips.numItems; _to++) {
var _tq = _tk.videoTracks[_tn].clips[_to], _tr; if (rtAdj(_tq) || (_tj ? _tn !== _ti || String(_tq.start.ticks) !== String(_tj) : _th && !_tq.isSelected())) continue; _tr = coNotre(_tq); if (!_tr) continue;
var _ts = -1; for (_tp = 0; _tp < _tq.components.numItems; _tp++) if (_tq.components[_tp].matchName === CO_LUM) { _ts++; var _tt = _tq.components[_tp]; if (Math.abs(Number(_tt.properties[113].getValue()) - CO_MARQUE) < 0.01) break; }
var _tu = coQe(_tn, _tq.start.ticks), _tv = -1, _tw = _tq.components.numItems;
for (_tp = 0; _tu && _tp < _tu.numComponents; _tp++) { var _tx = _tu.getComponentAt(_tp); if (_tx && /Lumetri/.test(String(_tx.name))) { _tv++; if (_tv === _ts) { try { _tx.remove(); } catch (_tz) {} break; } } }
if (_tq.components.numItems < _tw && !coNotre(_tq)) { _tl++; continue; }
_tr = coNotre(_tq); if (_tr) { var _ty = [14, 15, 19, 20, 21, 22, 24]; for (_tp = 0; _tp < _ty.length; _tp++) _tr.properties[_ty[_tp]].setValue(0, false); _tm++; }
}
return "OK:" + _tl + "/" + _tm;
} catch (_u0) { return "ERR:" + _u0.toString() + " (ligne " + _u0.line + ")"; }
}
function coVoir(_u1) {
try { var _u2 = app.project.activeSequence, _u3 = 0; for (var _u4 = 0; _u4 < _u2.videoTracks.numTracks; _u4++) for (var _u5 = 0; _u5 < _u2.videoTracks[_u4].clips.numItems; _u5++) { var _u6 = _u2.videoTracks[_u4].clips[_u5]; if (coEstStyle(_u6)) { _u6.disabled = !_u1; _u3++; } } return "OK:" + _u3; } catch (_u7) { return "ERR:" + _u7.toString(); }
}
function coLutCherche() { try { var _u8 = [Folder.myDocuments.fsName + "/LUT RED", Folder.desktop.fsName + "/Ressources/LUT conversion panasonic"], _u9, _ua; for (_u9 = 0; _u9 < _u8.length; _u9++) { var _ub = new Folder(_u8[_u9]).getFiles("*.cube"), _uc = null; for (_ua = 0; _ub && _ua < _ub.length; _ua++) if (!/^\._/.test(_ub[_ua].name) && /v-?709/i.test(decodeURI(_ub[_ua].name)) && !_uc) _uc = _ub[_ua]; if (_uc) return "OK:" + _uc.fsName; } return "OK:"; } catch (_ud) { return "OK:"; } }
function coBaseModele(_ue) { var _uf = rtDossier(false); if (!_uf) return null; for (var _ug = 0; _ug < _uf.children.numItems; _ug++) if (_uf.children[_ug].name === _ue) return _uf.children[_ug]; return null; }
function coBasePret(_uh) { return coBaseModele(_uh) ? "OK:1" : "OK:0"; }
function coBaseImport(_ui, _uj) {
var _uk = app.project.activeSequence.sequenceID;
try {
var _ul = rtDossier(true); app.project.importFiles([_ui], true, _ul, false);
function _um(_up) { for (var _uq = _up.children.numItems - 1; _uq >= 0; _uq--) { var _ur = _up.children[_uq]; if (_ur.type === 2) _um(_ur); else if (_ur.isSequence() && _ur.name === "RED_TMP") { for (var _us = app.project.sequences.numSequences - 1; _us >= 0; _us--) if (app.project.sequences[_us].projectItem.nodeId === _ur.nodeId) { app.project.deleteSequence(app.project.sequences[_us]); break; } } else if (_ur.name === _uj && _up !== _ul) _ur.moveBin(_ul); } }
_um(_ul); var _un = app.project.rootItem; for (var _uo = _un.children.numItems - 1; _uo >= 0; _uo--) if (_un.children[_uo].name === _uj) _un.children[_uo].moveBin(_ul);
rtRetour(_uk); return coBaseModele(_uj) ? "OK" : "ERR:Calque 709 introuvable après import.";
} catch (_ut) { rtRetour(_uk); return "ERR:" + _ut.toString() + " (ligne " + _ut.line + ")"; }
}
function coTrouveBase(_uu) { for (var _uv = 0; _uv < _uu.videoTracks.numTracks; _uv++) for (var _uw = 0; _uw < _uu.videoTracks[_uv].clips.numItems; _uw++) if (coEstBase(_uu.videoTracks[_uv].clips[_uw])) return { c: _uu.videoTracks[_uv].clips[_uw], p: _uv }; return null; }
function coBase(_ux) {
var _uy = null;
try {
var _uz = app.project.activeSequence, _v0, _v1, _v2; if (!_uz || _uz.sequenceID !== _ux.id) return "ERR:La séquence a changé."; var _v3 = coTrouveBase(_uz), _v4 = _v3 ? _v3.c : null, _v5 = Number(_uz.timebase), _v6 = Number(_ux.fin), _v7 = _v3 ? _v3.p : -1;
if (_ux.nom && (!_v4 || _v4.projectItem.name !== _ux.nom)) {
var _v8 = coBaseModele(_ux.nom), _v9 = -1; if (!_v8) return "ERR:Calque 709 absent."; if (!(_v6 > 0)) return "ERR:La séquence est vide.";
if (_v4) { _v4.remove(false, false); _v4 = null; }
else {
for (_v1 = 0; _v1 < _uz.videoTracks.numTracks; _v1++) for (_v0 = 0; _v0 < _uz.videoTracks[_v1].clips.numItems; _v0++) { _v2 = _uz.videoTracks[_v1].clips[_v0]; if (coFilme(_v2) && !/\.(png|psd|ai|tif|tiff|jpg|jpeg|gif|mogrt)$/i.test(_v2.projectItem.getMediaPath())) _v9 = _v1; }
if (_v9 < 0) return "ERR:Aucun plan filmé dans cette séquence."; _v7 = _v9 + 1;
if (_v7 >= _uz.videoTracks.numTracks || _uz.videoTracks[_v7].clips.numItems || _uz.videoTracks[_v7].isLocked() || _uz.videoTracks[_v7].isMuted()) { var _va = _uz.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _v7, 0); if (_uz.videoTracks.numTracks <= _va || _uz.videoTracks[_v7].clips.numItems) return "ERR:Libère la piste vidéo juste au-dessus de tes plans."; }
}
_v8.setInPoint(0, 4); _v8.setOutPoint(_v6 / RT_TICKS, 4); _uz.videoTracks[_v7].overwriteClip(_v8, rtT(0)); for (_v0 = 0; _v0 < _uz.videoTracks[_v7].clips.numItems; _v0++) if (_uz.videoTracks[_v7].clips[_v0].projectItem.name === _ux.nom) _v4 = _uz.videoTracks[_v7].clips[_v0]; if (!_v4) return "ERR:Calque non posé."; _uy = _v4; _v4.name = CO_BASE + " " + _ux.lut;
}
if (!_v4) return "ERR:Pose d'abord la base 709."; if (_v6 > 0 && Math.abs(Number(_v4.end.ticks) - _v6) > _v5 / 2) _v4.end = rtT(_v6);
var _vb = []; coNote(_v4.components[0], [[0, _ux.dose]], _vb); coEcrisTout(_vb, true); if (rtOff(_v4)) _v4.disabled = false; return "OK:" + (_uy ? 1 : 0);
} catch (_vc) { try { if (_uy) _uy.remove(false, false); } catch (_vd) {} return "ERR:" + _vc.toString() + " (ligne " + _vc.line + ")"; }
}
function coBaseEnleve() { try { var _ve = app.project.activeSequence, _vf = 0, _vg; while (_vf < 5000 && (_vg = coTrouveBase(_ve))) { _vg.c.remove(false, false); _vf++; } return "OK:" + _vf; } catch (_vh) { return "ERR:" + _vh.toString(); } }
function coTrouveStyle(_vi) { for (var _vj = _vi.videoTracks.numTracks - 1; _vj >= 0; _vj--) for (var _vk = 0; _vk < _vi.videoTracks[_vj].clips.numItems; _vk++) if (coEstStyle(_vi.videoTracks[_vj].clips[_vk])) return { c: _vi.videoTracks[_vj].clips[_vk], p: _vj }; return null; }
function coStyleEnleve() { try { var _vl = app.project.activeSequence, _vm = 0, _vn; while (_vm < 5000 && (_vn = coTrouveStyle(_vl))) { _vn.c.remove(false, false); _vm++; } return "OK:" + _vm; } catch (_vo) { return "ERR:" + _vo.toString(); } }
function coTrouveFx(_vp, _vq) {
for (var _vr = 0; _vr < _vp.components.numItems; _vr++) { var _vs = _vp.components[_vr]; if (_vs.matchName !== _vq.m) continue; if (!_vq.sel) return { k: _vs, i: _vr }; var _vt = Number(_vs.properties[_vq.sel[0]].getValue()); if (_vq.sel.length > 2 ? _vt >= _vq.sel[2] && _vt < _vq.sel[3] : Math.abs(_vt - _vq.sel[1]) < 1) return { k: _vs, i: _vr }; }
return null;
}
function coPoseFx(_vu, _vv, _vw) {
var _vx = _vu.components.numItems, _vy = coQe(_vv, _vu.start.ticks); if (!_vy) return null; _vy.addVideoEffect(qe.project.getVideoEffectByName(_vw)); return _vu.components.numItems === _vx + 1 ? _vu.components[2] : null;
}
function coNoteFx(_vz, _w0, _w1) {
var _w2, _w3 = []; for (_w2 = 0; _w2 < _w0.v.length; _w2++) if (_w0.on || _w0.v[_w2][1] === 0) _w3.push(_w0.v[_w2]); coNote(_vz, _w3, _w1); if (!_w0.coul || !_w0.on) return;
var _w4 = _vz.properties[_w0.coul[0]], _w5 = _vz.matchName + "|coul|" + _w0.coul.join(), _w6 = null; try { _w6 = String(_w4.getColorValue()); } catch (_w7) {}
if (_w6 !== null && (_w6 === "255," + _w0.coul.slice(1).join() || _w6 === CO_LU[_w5])) return; _w4.setColorValue(255, _w0.coul[1], _w0.coul[2], _w0.coul[3], false); try { CO_LU[_w5] = String(_w4.getColorValue()); } catch (_w8) {}
}
function coStyle(_w9) {
var _wa = null, _wb = null;
try {
var _wc = app.project.activeSequence, _wd, _we, _wf, _wg; if (!_wc || _wc.sequenceID !== _w9.id) return "ERR:La séquence a changé.";
_wd = Number(_wc.timebase); var _wh = coTrouveStyle(_wc), _wi = _wh ? _wh.c : null, _wj = _w9.fx || [], _wk = _wh ? _wh.p : -1, _wl = 0, _wm = Number(_w9.fin), _wn = [], _wo, _wp;
if (_wi) {
var _wq = 1e9, _wr = false;
for (_we = 0; _we < _wj.length; _we++) { _wp = coTrouveFx(_wi, _wj[_we]); if (_wp) { if (_wp.i > _wq) _wr = true; _wq = _wp.i; } }
for (_we = 0; _we < _wj.length; _we++) if (_wj[_we].on && !coTrouveFx(_wi, _wj[_we])) { if (_wj[_we].avant) _wr = true; for (_wf = _we + 1; _wf < _wj.length; _wf++) if (coTrouveFx(_wi, _wj[_wf])) _wr = true; }
if (_wr) { _wb = { d: Number(_wi.start.ticks), f: Number(_wi.end.ticks) }; if (_wc.videoTracks[_wk].isLocked()) return "ERR:La piste du style est verrouillée."; }
}
var _ws = _wi && _wi.projectItem ? String(_wi.projectItem.name) : ""; if (_wi && !_wb && (_w9.modele ? _ws !== _w9.modele : _ws.indexOf(CO_TABLE) === 0)) { _wb = { d: Number(_wi.start.ticks), f: Number(_wi.end.ticks) }; if (_wc.videoTracks[_wk].isLocked()) return "ERR:La piste du style est verrouillée."; }
if (_w9.vite && (!_wi || _wb)) return "ERR:relire";
if (!_wi || _wb) {
var _wt = _w9.modele ? coBaseModele(_w9.modele) : rtModele(_wc), _wu = [coEffet(["ASC CDL"]), coEffet(["Couleur Lumetri", "Lumetri Color"])], _wv = -1;
if (!_wt) return "ERR:Calque modèle absent."; if (!_wu[0] || !_wu[1]) return "ERR:Effet couleur introuvable dans ce Premiere."; if (!(_wm > 0)) return "ERR:La séquence est vide.";
if (_wb) { _wl = _wb.d; _wm = _wb.f; _wi.remove(false, false); }
else {
for (_wg = 0; _wg < _wc.videoTracks.numTracks; _wg++) if (_wc.videoTracks[_wg].clips.numItems) _wv = _wg;
for (_wg = _wv + 1; _wg < _wc.videoTracks.numTracks && _wk < 0; _wg++) if (!_wc.videoTracks[_wg].isLocked() && !_wc.videoTracks[_wg].isMuted()) _wk = _wg;
if (_wk < 0) { var _ww = _wc.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _ww, 0); if (_wc.videoTracks.numTracks <= _ww) return "ERR:Ajoute une piste vidéo en haut."; _wk = _ww; }
}
_wt.setInPoint(0, 4); _wt.setOutPoint((_wm - _wl) / RT_TICKS, 4); _wc.videoTracks[_wk].overwriteClip(_wt, rtT(_wl)); _wi = null;
for (_we = 0; _we < _wc.videoTracks[_wk].clips.numItems; _we++) if (Math.abs(Number(_wc.videoTracks[_wk].clips[_we].start.ticks) - _wl) < _wd / 2) _wi = _wc.videoTracks[_wk].clips[_we];
if (!_wi) return "ERR:Calque non posé."; _wa = _wi;
if (Math.abs(Number(_wi.end.ticks) - _wm) > _wd / 2) _wi.end = rtT(_wm);
_wi.name = CO_NOM;
for (_we = 0; _we < _wj.length; _we++) if (_wj[_we].avant && _wj[_we].on) { _wo = coEffet(_wj[_we].noms); if (_wo) coPoseFx(_wi, _wk, _wo); }
if (!coPoseFx(_wi, _wk, _wu[0]) || !coPoseFx(_wi, _wk, _wu[1])) { _wi.remove(false, false); return "ERR:Effets du style non posés."; }
}
for (_we = 0; _we < _wj.length; _we++) if (_wj[_we].on && !coTrouveFx(_wi, _wj[_we])) {
_wo = coEffet(_wj[_we].noms); _wf = _wo ? coPoseFx(_wi, _wk, _wo) : null; if (!_wf) { _wn.push(_wj[_we].k); continue; } if (_wj[_we].sel) _wf.properties[_wj[_we].sel[0]].setValue(_wj[_we].sel[1], false);
}
var _wx = null, _wy = null, _wz = []; for (_wf = 0; _wf < _wi.components.numItems; _wf++) { if (_wi.components[_wf].matchName === CO_CDL) _wx = _wi.components[_wf]; if (_wi.components[_wf].matchName === CO_LUM) _wy = _wi.components[_wf]; }
if (!_wx || !_wy) { if (_wa) _wa.remove(false, false); return "ERR:Effets du style introuvables."; }
for (_we = 0; _we < _w9.cdl.length; _we++) coNote(_wx, [[_we, _w9.cdl[_we]]], _wz);
coNote(_wy, _w9.lum, _wz);
for (_we = 0; _we < _wj.length; _we++) if (_wp = coTrouveFx(_wi, _wj[_we])) coNoteFx(_wp.k, _wj[_we], _wz);
coNote(_wi.components[0], [[0, _w9.force]], _wz); coEcrisTout(_wz, true); if (_w9.vite !== 2 && _wi.name !== _w9.nom) _wi.name = _w9.nom;  if (rtOff(_wi)) _wi.disabled = false;
return "OK:" + Math.round(Number(_wi.end.ticks) / _wd) + "/" + Math.round(Number(_w9.fin) / _wd) + "/" + _wn.join(",");
} catch (_x0) { try { if (_wa) _wa.remove(false, false); } catch (_x1) {} return "ERR:" + _x0.toString() + " (ligne " + _x0.line + ")"; }
}
var SFX_NOM = "SFX · ";
function sfxItem(_x2) {
var _x3 = app.project.rootItem, _x4 = null, _x5, _x6 = new File(_x2).fsName; for (_x5 = 0; _x5 < _x3.children.numItems; _x5++) if (_x3.children[_x5].name === "RED SFX" && _x3.children[_x5].type === 2) _x4 = _x3.children[_x5];
if (!_x4) _x4 = _x3.createBin("RED SFX");
function _x7() { for (var _x9 = _x4.children.numItems - 1; _x9 >= 0; _x9--) try { if (rtMeme(_x4.children[_x9].getMediaPath(), _x6)) return _x4.children[_x9]; } catch (_xa) {} return null; }
var _x8 = _x7(); if (_x8) return _x8; if (!new File(_x2).exists) return null; app.project.importFiles([_x6], true, _x4, false); return _x7();
}
function sfxTrouve(_xb, _xc, _xd) { if (_xc >= _xb.audioTracks.numTracks) return null; var _xe = _xb.audioTracks[_xc].clips; for (var _xf = 0; _xf < _xe.numItems; _xf++) if (String(_xe[_xf].start.ticks) === String(_xd) && _xe[_xf].name.indexOf(SFX_NOM) === 0) return _xe[_xf]; return null; }
function sfxPose(_xg) {
var _xh = null;
try {
var _xi = app.project.activeSequence, _xj, _xk; if (!_xi) return "ERR:Ouvre une séquence d'abord."; if (_xg.seq && _xg.seq !== _xi.sequenceID) return "ERR:La séquence a changé.";
var _xl = sfxItem(_xg.f); if (!_xl) return "ERR:Son introuvable : " + _xg.nom;
var _xm = Number(_xi.timebase), _xn = RT_TICKS, _xo = Number(_xg.cible), _xp = _xo - _xg.pic / _xg.v * _xn, _xq = 0; if (_xp < 0) { _xq = -_xp / _xn * _xg.v; _xp = 0; }
_xp = Math.round(_xp / _xm) * _xm; var _xr = _xp + (_xg.fin - _xq) / _xg.v * _xn, _xs = _xm * 4, _xt = _xp + (_xg.duree - _xq) * _xn; if (_xr - _xp < _xm * 2) return "ERR:Son trop court à cet endroit.";
var _xu = _xg.ancien ? sfxTrouve(_xi, _xg.ancien.piste, _xg.ancien.start) : null, _xv = _xu ? _xg.ancien.piste : -1; if (_xg.ancien && !_xu) return "ERR:Ce son a été déplacé ou enlevé : repose-le."; if (_xu) _xu.remove(false, false);
function _xw(_y6) { var _y7 = _xi.audioTracks[_y6]; try { if (_y7.isLocked() || _y7.isMuted()) return false; } catch (_y9) {} for (var _y8 = 0; _y8 < _y7.clips.numItems; _y8++) if (Number(_y7.clips[_y8].start.ticks) < Math.max(_xr, _xt) + _xs && Number(_y7.clips[_y8].end.ticks) > _xp - _xs) return false; return true; }
var _xx = _xv >= 0 && _xw(_xv) ? _xv : -1; for (_xk = 1; _xk < _xi.audioTracks.numTracks && _xx < 0; _xk++) if (_xw(_xk)) _xx = _xk;
app.enableQE(); if (_xx < 0) { var _xy = _xi.audioTracks.numTracks; qe.project.getActiveSequence().addTracks(0, 0, 1, 1, _xy); if (_xi.audioTracks.numTracks <= _xy) return "ERR:Ajoute une piste audio libre."; _xx = _xy; }
_xl.setInPoint(_xq, 4); _xl.setOutPoint(_xg.duree, 4); var _xz = _xi.audioTracks[_xx]; _xz.overwriteClip(_xl, rtT(_xp));
for (_xj = 0; _xj < _xz.clips.numItems; _xj++) if (Math.abs(Number(_xz.clips[_xj].start.ticks) - _xp) < _xm / 2) _xh = _xz.clips[_xj]; if (!_xh) return "ERR:Son non posé.";
_xh.name = SFX_NOM + _xg.nom; var _y0 = 1;
if (Math.abs(_xg.v - 1) > 0.004) {
var _y1 = qe.project.getActiveSequence().getAudioTrackAt(_xx), _y2 = null; for (_xj = 0; _xj < _y1.numItems; _xj++) { var _y3 = _y1.getItemAt(_xj); if (_y3 && _y3.type === "Clip" && String(_y3.start.ticks) === String(_xh.start.ticks)) _y2 = _y3; }
if (_y2) _y2.setSpeed(_xg.v, "", false, _xg.ton === true, false);
for (_xj = 0; _xj < _xz.clips.numItems; _xj++) if (Math.abs(Number(_xz.clips[_xj].start.ticks) - _xp) < _xm / 2) _xh = _xz.clips[_xj];
_y0 = Number(_xh.getSpeed()) || 1; if (Math.abs(_y0 - 1) < 0.004 && _y2) _y0 = _xg.v;
}
_xh.end = rtT(Number(_xh.start.ticks) + Math.max(_xm, Math.round((_xg.fin - _xq) / _y0 * _xn / _xm) * _xm));
var _y4 = _xo - (Number(_xh.start.ticks) + (_xg.pic - _xq) / _y0 * _xn); if (!_xq && Math.abs(_y4) > _xm / 2 && Math.abs(_y4) < _xs) { var _y5 = new Time(); _y5.ticks = String(Math.round(_y4 / _xm) * _xm); _xh.move(_y5); }
_xh.components[0].properties[1].setValue(Math.pow(10, (Math.min(15, _xg.db) - 15) / 20), true);
return "OK:" + _xx + "/" + _xh.start.ticks + "/" + Math.round((Number(_xh.start.ticks) + (_xg.pic - _xq) / _y0 * _xn - _xo) / _xn * 1000) + "/" + Math.round(_y0 * 100);
} catch (_ya) { try { if (_xh) _xh.remove(false, false); } catch (_yb) {} return "ERR:" + _ya.toString() + " (ligne " + _ya.line + ")"; }
}
function sfxEnleve(_yc) {
try {
var _yd = app.project.activeSequence, _ye = 0, _yf, _yg, _yh; if (!_yd) return "ERR:Ouvre une séquence d'abord.";
if (_yc) { for (_yf = 0; _yf < _yc.length; _yf++) { _yh = sfxTrouve(_yd, _yc[_yf][0], _yc[_yf][1]); if (_yh) { _yh.remove(false, false); _ye++; } } return "OK:" + _ye; }
var _yi = Number(_yd.getPlayerPosition().ticks); for (_yg = _yd.audioTracks.numTracks - 1; _yg >= 0 && !_ye; _yg--) for (_yf = 0; _yf < _yd.audioTracks[_yg].clips.numItems; _yf++) { _yh = _yd.audioTracks[_yg].clips[_yf]; if (_yh.name.indexOf(SFX_NOM) === 0 && Number(_yh.start.ticks) <= _yi && Number(_yh.end.ticks) > _yi) { _yh.remove(false, false); _ye++; break; } }
return "OK:" + _ye;
} catch (_yj) { return "ERR:" + _yj.toString(); }
}
var LUM_NOM = "LUMIÈRE ";
function lumEst(_yk) { return _yk.name.indexOf(LUM_NOM) === 0; }
function lumDansPlan(_yl, _ym) {
for (var _yn = _yl.videoTracks.numTracks - 1; _yn >= 0; _yn--) { var _yo = _yl.videoTracks[_yn]; if (_yo.isMuted()) continue; for (var _yp = 0; _yp < _yo.clips.numItems; _yp++) { var _yq = _yo.clips[_yp]; if (Number(_yq.start.ticks) <= _ym && Number(_yq.end.ticks) > _ym && !lumEst(_yq) && coFilme(_yq)) return { c: _yq, p: _yn }; } }
return null;
}
function lumFiche(_yr, _ys, _yt) { return { p: _yt, s: String(_ys.start.ticks), e: String(_ys.end.ticks), nom: _ys.name }; }
function rtChoisi(_yu, _yv) { try { var _yw = _yu.getSelection(), _yx; if (!_yw) return true; for (_yx = 0; _yx < _yw.length; _yx++) if (_yw[_yx] && _yv(_yw[_yx])) return true; return false; } catch (_yy) { return true; } }
function lumPlan(_yz) {
try {
var _z0 = app.project.activeSequence; if (!_z0) return rtJson({ err: "Ouvre une séquence d'abord." });
var _z1 = Number(_z0.getPlayerPosition().ticks), _z2 = [], _z3, _z4, _z5, _z6 = null, _z7 = 0, _z8 = null, _z9 = "", _za = _z0.videoTracks, _zb = _za.numTracks, _zc, _zd, _ze, _zf = _yz || rtChoisi(_z0, lumEst);
for (_z3 = 0; _z3 < _zb; _z3++) {
_zc = _za[_z3].clips; _zd = _zc.numItems; if (!_zd) continue; _ze = _za[_z3].isMuted();
for (_z4 = 0; _z4 < _zd; _z4++) {
_z5 = _zc[_z4];
if (_zf && _z5.isSelected()) { if (lumEst(_z5)) { _z7++; _z6 = { piste: _z3, start: String(_z5.start.ticks), nom: _z5.name }; } else if (_yz && coFilme(_z5)) _z2.push(lumFiche(_z0, _z5, _z3)); }
if (_yz || Number(_z5.start.ticks) > _z1 || Number(_z5.end.ticks) <= _z1) continue;
if (lumEst(_z5)) { if (!rtOff(_z5)) _z9 += "L"; continue; } if (poEst(_z5)) { if (!rtOff(_z5)) _z9 += "P"; continue; }
if (!_ze && !(_z8 && _z8.p === _z3) && coFilme(_z5)) _z8 = { c: _z5, p: _z3 };
}
}
if (_z8) _z2.push(lumFiche(_z0, _z8.c, _z8.p));
var _zg = ""; try { _zg = new File(rtChemin(app.project.path)).parent.fsName; } catch (_zi) {}
var _zh = 0; try { _zh = Number(_z0.getSettings().workingColorSpace.transferCharacteristic); } catch (_zj) {}
return rtJson({ id: _z0.sequenceID, w: Number(_z0.frameSizeHorizontal), h: Number(_z0.frameSizeVertical), im: Number(_z0.timebase), fps: RT_TICKS / Number(_z0.timebase), pos: String(_z1), dossier: _zg, hdr: _zh === 16 || _zh === 18, lum: _z7 === 1 ? _z6 : null, ici: _yz ? null : _z9, plans: _z2 });
} catch (_zk) { return rtJson({ err: _zk.toString() + " (ligne " + _zk.line + ")" }); }
}
var lumJpg = true;
function lumPhoto(_zl, _zm) {
var _zn = app.project.activeSequence; if (rtSuite(_zn, Number(_zn.getPlayerPosition().ticks), 1, [_zl], "jpg", !_zm)) return;
if (lumJpg) { try {
var _zo = new File(_zl).fsName, _zp = new File(_zo + ".jpg"), _zq, _zr = new File(_zo), _zs = qe.project.getActiveSequence(); if (_zp.exists) _zp.remove(); _zs.exportFrameJPEG(_zs.CTI.timecode, _zo);
for (_zq = 0; _zq < 8; _zq++) { if (_zp.exists && _zp.length > 0) return; if (_zr.exists && _zr.length > 0 && _zr.rename(decodeURI(_zp.name))) return; $.sleep(40); }
} catch (_zt) {} lumJpg = false; }
rtPhotoPng(_zl);
}
function lumVue(_zu) { try { if (!app.project.activeSequence) return "NON"; app.enableQE(); lumPhoto(_zu); return "OK"; } catch (_zv) { return "ERR:" + _zv.toString(); } }
function lumPhotos(_zw, _zx, _zy, _zz, _100) {
var _101 = app.project.activeSequence, _102 = [], _103 = "OK", _104, _105 = null, _106, _107, _108;
try {
if (!_101 || _101.sequenceID !== _zw) return "ERR:La séquence a changé."; var _109 = coPlan(_zx, _zy); if (!_109) return "ERR:Le plan a bougé, recommence.";
var _10a = Number(_101.timebase), _10b = Number(_109.start.ticks), _10c = _10b + _zz[0] * _10a, _10d = _10b + (_zz[_zz.length - 1] + 1) * _10a; _105 = _101.getPlayerPosition().ticks;
for (_106 = _zx + 1; _106 < _101.videoTracks.numTracks; _106++) for (_107 = 0; _107 < _101.videoTracks[_106].clips.numItems; _107++) { _104 = _101.videoTracks[_106].clips[_107]; if (Number(_104.start.ticks) < _10d && Number(_104.end.ticks) > _10c && !rtOff(_104) && !coEstBase(_104)) { _104.disabled = true; _102.push(_104); } }
app.enableQE(); var _10e = _zz[_zz.length - 1] - _zz[0] + 1, _10f = []; for (_107 = 0; _107 < _10e; _107++) _10f.push(null); for (_107 = 0; _107 < _zz.length; _107++) _10f[_zz[_107] - _zz[0]] = _100 + _zz[_107];
if (_10e > 3 * _zz.length || !rtSuite(_101, _10c, _10e, _10f, "jpg", true)) for (_107 = 0; _107 < _zz.length; _107++) { _101.setPlayerPosition(String(_10b + _zz[_107] * _10a)); lumPhoto(_100 + _zz[_107]); }
} catch (_10g) { _103 = "ERR:" + _10g.toString(); }
for (_108 = 0; _108 < _102.length; _108++) try { _102[_108].disabled = false; } catch (_10h) {}
if (_105 !== null) try { _101.setPlayerPosition(String(_105)); } catch (_10i) {}
return _103;
}
function lumItem(_10j) {
var _10k = app.project.rootItem, _10l = null, _10m, _10n = new File(_10j).fsName; for (_10m = 0; _10m < _10k.children.numItems; _10m++) if (_10k.children[_10m].name === "RED LUMIÈRES" && _10k.children[_10m].type === 2) _10l = _10k.children[_10m];
if (!_10l) _10l = _10k.createBin("RED LUMIÈRES");
function _10o() { for (var _10q = _10l.children.numItems - 1; _10q >= 0; _10q--) try { if (rtMeme(_10l.children[_10q].getMediaPath(), _10n)) return _10l.children[_10q]; } catch (_10r) {} return null; }
var _10p = _10o(); if (_10p) return _10p; if (!new File(_10j).exists) return null; app.project.importFiles([_10n], true, _10l, false); return _10o();
}
function lumTrouve(_10s, _10t) { if (!_10t || _10t.piste >= _10s.videoTracks.numTracks) return null; var _10u = _10s.videoTracks[_10t.piste].clips; for (var _10v = 0; _10v < _10u.numItems; _10v++) if (String(_10u[_10v].start.ticks) === String(_10t.start) && lumEst(_10u[_10v])) return _10u[_10v]; return null; }
function lumGlow(_10w, _10x, _10y, _10z) {
var _110 = app.project.activeSequence, _111, _112, _113, _114 = Number(_10x), _115 = Number(_10y), _116, _117; for (_111 = _10w + 1; _111 < _110.videoTracks.numTracks; _111++) { _113 = _110.videoTracks[_111].clips; var _118 = false; for (_112 = 0; _112 < _113.numItems; _112++) { _116 = _113[_112]; _117 = Math.min(_115, Number(_116.end.ticks)) - Math.max(_114, Number(_116.start.ticks)); if (_117 <= 0) continue; if (_116.name === LUM_NOM + _10z && _117 > (_115 - _114) / 2 && _117 > (Number(_116.end.ticks) - Number(_116.start.ticks)) / 2) return "OK:" + rtJson({ piste: _111, start: String(_116.start.ticks) }); if (!lumEst(_116) && coFilme(_116) && Math.abs(Number(_116.start.ticks) - _114) < Number(_110.timebase)) _118 = true; } if (_118) break; } return "OK:null";
}
function lumLa(_119) { return lumTrouve(app.project.activeSequence, _119) ? "OK:1" : "OK:0"; }
function lumPose(_11a) {
var _11b = null;
try {
var _11c = app.project.activeSequence, _11d, _11e, _11f; if (!_11c || _11c.sequenceID !== _11a.id) return "ERR:La séquence a changé."; var _11g = coPlan(_11a.p, _11a.s); if (!_11g) return "ERR:Le plan a bougé, recommence.";
var _11h = _11a.suite ? poItem(_11a.f, true, RT_TICKS / Number(_11c.timebase)) : lumItem(_11a.f); if (!_11h) return "ERR:Image de lumière introuvable.";
var _11i = Number(_11c.timebase), _11j = Number(_11g.start.ticks), _11k = Number(_11g.end.ticks), _11l = lumTrouve(_11c, _11a.ancien), _11m = _11l ? _11a.ancien.piste : -1; if (_11l) _11l.remove(false, false);
_11h.setInPoint(0, 4); _11h.setOutPoint((_11k - _11j - _11i / 4) / RT_TICKS, 4); var _11n = _11k;
function _11o(_11x) { var _11y = _11c.videoTracks[_11x]; if (_11y.isLocked() || _11y.isMuted()) return false; for (var _11z = 0; _11z < _11y.clips.numItems; _11z++) if (Number(_11y.clips[_11z].start.ticks) < Math.max(_11k, _11n) - _11i / 2 && Number(_11y.clips[_11z].end.ticks) > _11j + _11i / 2) return false; return true; }
var _11p = _11m > _11a.p && _11o(_11m) ? _11m : -1; for (_11e = _11a.p + 1; _11e < _11c.videoTracks.numTracks && _11p < 0; _11e++) if (_11o(_11e)) _11p = _11e;
if (_11p < 0) { app.enableQE(); var _11q = _11c.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _11q, 0); if (_11c.videoTracks.numTracks <= _11q) return "ERR:Ajoute une piste vidéo libre au-dessus."; _11p = _11q; }
var _11r = _11c.videoTracks[_11p]; _11r.overwriteClip(_11h, rtT(_11j)); for (_11f = 0; _11f < _11r.clips.numItems; _11f++) if (Math.abs(Number(_11r.clips[_11f].start.ticks) - _11j) < _11i / 2) _11b = _11r.clips[_11f]; if (!_11b) return "ERR:Lumière non posée.";
_11b.end = rtT(_11k); if (Math.abs(Number(_11b.end.ticks) - _11k) > _11i) { _11b.remove(false, false); return "ERR:Longueur refusée par Premiere."; }
_11b.name = LUM_NOM + _11a.nom; var _11s = _11b.components[0], _11t = _11b.components[1], _11u = Number(_11b.inPoint.ticks);
_11s.properties[1].setValue(22, false); _11t.properties[1].setValue(_11a.ech, false); _11t.properties[4].setValue(_11a.rot, false);
function _11v(_120, _121, _122) { if (_121.length === 1) { _120.setValue(_122(_121[0]), false); return; } _120.setTimeVarying(true); for (var _123 = 0; _123 < _121.length; _123++) { var _124 = new Time(); _124.ticks = String(Math.round(_11u + _121[_123][0] * _11i)); _120.addKey(_124); _120.setValueAtKey(_124, _122(_121[_123]), _123 === _121.length - 1); } }
_11v(_11s.properties[0], _11a.V, function (_125) { return _125[1]; }); _11v(_11t.properties[0], _11a.P, function (_126) { return [_126[1], _126[2]]; });
try { var _11w = _11c.getSelection(); for (_11d = 0; _11w && _11d < _11w.length; _11d++) _11w[_11d].setSelected(false, false); _11b.setSelected(false, true); } catch (_127) {}
return "OK:" + _11p + "/" + _11b.start.ticks;
} catch (_128) { try { if (_11b) _11b.remove(false, false); } catch (_129) {} return "ERR:" + _128.toString() + " (ligne " + _128.line + ")"; }
}
function lumEnleve() {
try {
var _12a = app.project.activeSequence, _12b = 0, _12c, _12d, _12e; if (!_12a) return "ERR:Ouvre une séquence d'abord."; var _12f = Number(_12a.getPlayerPosition().ticks);
for (_12c = _12a.videoTracks.numTracks - 1; _12c >= 0; _12c--) for (_12d = _12a.videoTracks[_12c].clips.numItems - 1; _12d >= 0; _12d--) { _12e = _12a.videoTracks[_12c].clips[_12d]; if (lumEst(_12e) && _12e.isSelected()) { _12e.remove(false, false); _12b++; } }
for (_12c = _12a.videoTracks.numTracks - 1; _12c >= 0 && !_12b; _12c--) for (_12d = 0; _12d < _12a.videoTracks[_12c].clips.numItems; _12d++) { _12e = _12a.videoTracks[_12c].clips[_12d]; if (lumEst(_12e) && Number(_12e.start.ticks) <= _12f && Number(_12e.end.ticks) > _12f) { _12e.remove(false, false); _12b++; break; } }
return "OK:" + _12b;
} catch (_12g) { return "ERR:" + _12g.toString(); }
}
function cbCouleur(_12h) { try { var _12i = _12h.getColorValue(); return !!_12i && _12i.length === 4; } catch (_12j) { return false; } }
function cbPlan(_12k, _12l, _12m) {
var _12n = { p: _12l, s: String(_12k.start.ticks), nom: _12k.name, P: [] }, _12o, _12p, _12q, _12r, _12s, _12t, _12u, _12v = 1, _12w = false; try { _12v = Math.abs(_12k.getSpeed()) || 1; _12w = !!_12k.isSpeedReversed(); } catch (_12x) {}
try { _12n.inv = _12w || Math.abs(Number(_12k.outPoint.ticks) - Number(_12k.inPoint.ticks) - Number(_12k.end.ticks) + Number(_12k.start.ticks)) > RT_TICKS / 10; } catch (_12y) {}
_12n.a = Math.round(_12v * Number(_12k.inPoint.ticks)); _12n.z = _12n.a + Math.round(_12v * (Number(_12k.end.ticks) - Number(_12k.start.ticks)));
_12n.v = _12v; _12n.tete = String(Math.round(_12v * (Number(_12k.inPoint.ticks) + (_12w ? Number(_12k.end.ticks) - _12m : _12m - Number(_12k.start.ticks)))));
for (_12o = 0; _12o < _12k.components.numItems; _12o++) for (_12p = 0; _12p < _12k.components[_12o].properties.numItems; _12p++) {
_12s = _12k.components[_12o].properties[_12p]; try { if (!_12s.isTimeVarying()) continue; _12r = _12s.getKeys(); if (!_12r || _12r.length < 2) continue; if (cbCouleur(_12s)) continue; _12u = []; for (_12q = 0; _12q < _12r.length && _12u; _12q++) { _12t = _12s.getValueAtKey(_12r[_12q]); if (typeof _12t === "number") _12u.push([String(_12r[_12q].ticks), _12t]); else if (_12t && _12t.length === 2 && typeof _12t[0] === "number") _12u.push([String(_12r[_12q].ticks), [_12t[0], _12t[1]]]); else _12u = null; } if (_12u) _12n.P.push({ c: _12o, i: _12p, m: _12k.components[_12o].matchName, n: _12s.displayName, K: _12u }); } catch (_12z) {}
}
return _12n;
}
function cbNous(_130) { return rtEstRed(_130) || shuEst(_130) || lumEst(_130) || poEst(_130) || /^3D( ·| FOND)/.test(_130.name); }
function cbLit() {
try {
var _131 = app.project.activeSequence, _132 = [], _133, _134, _135, _136, _137 = 0; if (!_131) return rtJson({ err: "Ouvre une séquence d'abord." }); var _138 = Number(_131.getPlayerPosition().ticks);
for (_133 = 0; _133 < _131.videoTracks.numTracks; _133++) for (_134 = 0; _134 < _131.videoTracks[_133].clips.numItems && _132.length < 40; _134++) { _135 = _131.videoTracks[_133].clips[_134]; if (_135.isSelected() && !cbNous(_135)) { _137++; _136 = cbPlan(_135, _133, _138); if (_136.P.length) _132.push(_136); } }
for (_133 = _131.videoTracks.numTracks - 1; _133 >= 0 && !_137 && !_132.length; _133--) if (!_131.videoTracks[_133].isMuted()) for (_134 = 0; _134 < _131.videoTracks[_133].clips.numItems; _134++) { _135 = _131.videoTracks[_133].clips[_134]; if (Number(_135.start.ticks) <= _138 && Number(_135.end.ticks) > _138 && !cbNous(_135) && !rtOff(_135)) { _136 = cbPlan(_135, _133, _138); if (_136.P.length) { _132.push(_136); break; } } }
return rtJson({ id: _131.sequenceID, im: Number(_131.timebase), choix: _137, L: _132 });
} catch (_139) { return rtJson({ err: _139.toString() + " (ligne " + _139.line + ")" }); }
}
function cbPose(_13a) {
try {
var _13b = app.project.activeSequence; if (!_13b || _13b.sequenceID !== _13a.id) return "ERR:La séquence a changé."; var _13c = _13b.videoTracks[_13a.p].clips, _13d = null, _13e, _13f, _13g = 0; for (_13e = 0; _13e < _13c.numItems; _13e++) if (String(_13c[_13e].start.ticks) === String(_13a.s)) _13d = _13c[_13e];
var _13h = _13d && _13d.components[_13a.c]; if (!_13h || _13h.matchName !== _13a.m) return "ERR:Le plan a changé, recommence."; var _13i = _13h.properties[_13a.i], _13j = Number(_13b.timebase) / 4;
function _13k(_13x) { var _13y = new Time(); _13y.ticks = String(Math.round(_13x)); return _13y; }
var _13l = _13i.getKeys(), _13m = []; for (_13f = 0; _13f < _13l.length; _13f++) _13m.push(Number(_13l[_13f].ticks));
if (_13a.B) {
var _13n = _13k(Number(_13a.B.a)), _13o = _13k(Number(_13a.B.z)), _13p = _13k(_13a.B.n);
try { _13i.removeKeyRange(_13n, _13o, false); _13i.addKey(_13p); _13i.setValueAtKey(_13p, _13a.B.v, false); } catch (_13z) { try { _13i.removeKeyRange(_13n, _13o, false); } catch (_140) {} _13p = _13k(_13a.B.t); _13i.addKey(_13p); _13i.setValueAtKey(_13p, _13a.B.v, true); throw _13z; }
_13l = _13i.getKeys(); _13m = []; for (_13f = 0; _13f < _13l.length; _13f++) _13m.push(Number(_13l[_13f].ticks));
}
try {
for (_13e = 0; _13e < _13a.S.length; _13e++) { var _13q = _13a.S[_13e], _13r = Number(_13q[0]), _13s = Number(_13q[1]), _13t = false; for (_13f = 0; _13f < _13m.length; _13f++) if (_13m[_13f] > _13r + _13j && _13m[_13f] < _13s - _13j) { _13t = true; break; } if (_13t) _13i.removeKeyRange(_13k(_13r + _13j), _13k(_13s - _13j), false); for (_13f = 0; _13f < _13q[2].length; _13f++) { var _13u = _13k(_13q[2][_13f][0]); _13i.addKey(_13u); _13i.setValueAtKey(_13u, _13q[2][_13f][1], false); _13g++; } }
} catch (_141) {
for (_13f = 0; _13f <= _13e && _13f < _13a.S.length; _13f++) try { _13i.removeKeyRange(_13k(Number(_13a.S[_13f][0]) + _13j), _13k(Number(_13a.S[_13f][1]) - _13j), false); } catch (_142) {} throw _141;
}
_13l = _13i.getKeys(); _13i.setValueAtKey(_13l[0], _13i.getValueAtKey(_13l[0]), true); var _13v = []; for (_13f = 0; _13f < _13l.length; _13f++) { var _13w = _13i.getValueAtKey(_13l[_13f]); _13v.push([String(_13l[_13f].ticks), typeof _13w === "number" ? _13w : [_13w[0], _13w[1]]]); } return "OK:" + rtJson(_13v);
} catch (_143) { return "ERR:" + _143.toString() + " (ligne " + _143.line + ")"; }
}
function cbmLit() {
try {
var _144 = app.project.activeSequence, _145 = [], _146, _147, _148, _149 = 0; if (!_144) return rtJson({ err: "Ouvre une séquence d'abord." }); var _14a = Number(_144.getPlayerPosition().ticks);
function _14b(_14c, _14d) {
var _14e = cbPlan(_14c, _14d, _14a), _14f, _14g, _14h, _14i, _14j = -1; for (_14f = 0; _14f < _14c.components.numItems; _14f++) if (_14c.components[_14f].matchName === "AE.ADBE Motion") { _14j = _14f; break; } if (_14j < 0) return; _14h = _14c.components[_14j]; _14e.c = _14j; _14e.V = {}; _14e.K = {}; _14e.uni = true; try { _14e.uni = !!_14h.properties[3].getValue(); } catch (_14p) {}
for (_14f = 0; _14f < 3; _14f++) { _14g = [0, 1, 4][_14f]; _14i = _14h.properties[_14g]; if (_14i.isTimeVarying()) { var _14k = _14i.getKeys(), _14l = []; for (var _14m = 0; _14k && _14m < _14k.length; _14m++) { var _14n = _14i.getValueAtKey(_14k[_14m]); _14l.push([String(_14k[_14m].ticks), typeof _14n === "number" ? _14n : [_14n[0], _14n[1]]]); } _14e.K[_14g] = _14l; } else { var _14o = _14i.getValue(); _14e.V[_14g] = typeof _14o === "number" ? _14o : [_14o[0], _14o[1]]; } }
_14e.dans = Number(_14c.start.ticks) <= _14a && Number(_14c.end.ticks) > _14a; delete _14e.P; _145.push(_14e);
}
for (_146 = 0; _146 < _144.videoTracks.numTracks; _146++) for (_147 = 0; _147 < _144.videoTracks[_146].clips.numItems && _145.length < 60; _147++) { _148 = _144.videoTracks[_146].clips[_147]; if (_148.isSelected() && !cbNous(_148)) { _149++; _14b(_148, _146); } }
for (_146 = _144.videoTracks.numTracks - 1; _146 >= 0 && !_149 && !_145.length; _146--) if (!_144.videoTracks[_146].isMuted()) for (_147 = 0; _147 < _144.videoTracks[_146].clips.numItems; _147++) { _148 = _144.videoTracks[_146].clips[_147]; if (Number(_148.start.ticks) <= _14a && Number(_148.end.ticks) > _14a && !cbNous(_148) && !rtOff(_148)) { _14b(_148, _146); break; } }
return rtJson({ id: _144.sequenceID, im: Number(_144.timebase), L: _145 });
} catch (_14q) { return rtJson({ err: _14q.toString() + " (ligne " + _14q.line + ")" }); }
}
function cbmPose(_14r) {
var _14s = null;
try {
var _14t = app.project.activeSequence; if (!_14t || _14t.sequenceID !== _14r.id) return "ERR:La séquence a changé."; var _14u = _14t.videoTracks[_14r.p].clips, _14v = null, _14w, _14x, _14y; for (_14w = 0; _14w < _14u.numItems; _14w++) if (String(_14u[_14w].start.ticks) === String(_14r.s)) _14v = _14u[_14w];
var _14z = _14v && _14v.components[_14r.c]; if (!_14z || _14z.matchName !== "AE.ADBE Motion") return "ERR:Le plan a changé, recommence."; _14s = _14z.properties[_14r.i];
if (_14s.isTimeVarying()) _14s.setTimeVarying(false); if (!_14r.K) { _14s.setValue(_14r.base, true); return "OK:[]"; }
_14s.setValue(_14r.base, false); _14s.setTimeVarying(true); var _150 = {}, _151 = Number(_14t.timebase) / 8, _152, _153 = [], _154;
for (_14x = 0; _14x < _14r.K.length; _14x++) { var _155 = new Time(); _155.ticks = String(_14r.K[_14x][0]); _14s.addKey(_155); _14s.setValueAtKey(_155, _14r.K[_14x][1], false); }
_152 = _14s.getKeys(); for (_14w = _152.length - 1; _14w >= 0; _14w--) { _154 = false; for (_14x = 0; _14x < _14r.K.length && !_154; _14x++) _154 = Math.abs(Number(_152[_14w].ticks) - Number(_14r.K[_14x][0])) < _151; if (!_154) _14s.removeKey(_152[_14w]); }
_152 = _14s.getKeys(); _14s.setValueAtKey(_152[0], _14s.getValueAtKey(_152[0]), true); for (_14x = 0; _14x < _152.length; _14x++) { var _156 = _14s.getValueAtKey(_152[_14x]); _153.push([String(_152[_14x].ticks), typeof _156 === "number" ? _156 : [_156[0], _156[1]]]); } return "OK:" + rtJson(_153);
} catch (_157) { try { _14s.setTimeVarying(false); _14s.setValue(_14r.base, true); } catch (_158) {} return "ERR:" + _157.toString() + " (ligne " + _157.line + ")"; }
}
var SHU_NOM = "LOW SHUTTER";
function shuEst(_159) { return _159.name.indexOf(SHU_NOM) === 0 && rtAdj(_159); }
function shuVieux(_15a, _15b, _15c) {
var _15d = [], _15e, _15f, _15g, _15h, _15i, _15j; for (_15e = 0; _15e < _15a.videoTracks.numTracks; _15e++) { _15g = _15a.videoTracks[_15e].clips; for (_15f = 0; _15f < _15g.numItems; _15f++) { if (!shuEst(_15g[_15f])) continue; _15h = Number(_15g[_15f].start.ticks); _15i = Number(_15g[_15f].end.ticks); _15j = Math.min(_15c, _15i) - Math.max(_15b, _15h); if (_15j > (_15i - _15h) / 2) _15d.push({ c: _15g[_15f], p: _15e }); } } return _15d;
}
function shuPose(_15k) {
var _15l = null, _15m = 0;
try {
var _15n = app.project.activeSequence, _15o, _15p, _15q; if (!_15n || _15n.sequenceID !== _15k.id) return "ERR:La séquence a changé."; var _15r = Number(_15n.timebase), _15s = rtModele(_15n); if (!_15s) return "ERR:Calque modèle absent.";
var _15t = _15k.F.length ? coEffet(["Echo", "Écho"]) : 1, _15u = _15k.ips ? coEffet(["Postérisation temporelle", "Posterize Time"]) : 1; if (!_15t || !_15u) return "ERR:Effet absent de ce Premiere : " + (_15t ? "Postérisation temporelle" : "Echo"); if (!_15k.F.length && !_15k.ips) return "ERR:Monte la traînée ou la saccade.";
for (_15o = 0; _15o < _15k.L.length; _15o++) if (!coPlan(_15k.L[_15o][0], _15k.L[_15o][1])) return "ERR:Un plan a bougé, recommence.";
app.enableQE();
for (_15o = 0; _15o < _15k.L.length; _15o++) {
var _15v = coPlan(_15k.L[_15o][0], _15k.L[_15o][1]), _15w = Number(_15v.start.ticks), _15x = Number(_15v.end.ticks), _15y = shuVieux(_15n, _15w, _15x), _15z = -1; _15l = null;
for (_15p = 0; _15p < _15y.length; _15p++) { if (_15n.videoTracks[_15y[_15p].p].isLocked()) return "ERR:La piste du low shutter est verrouillée."; _15y[_15p].c.remove(false, false); }
for (_15q = _15k.L[_15o][0] + 1; _15q < _15n.videoTracks.numTracks && _15z < 0; _15q++) { var _160 = _15n.videoTracks[_15q], _161 = !_160.isLocked() && !_160.isMuted(); for (_15p = 0; _161 && _15p < _160.clips.numItems; _15p++) if (Number(_160.clips[_15p].start.ticks) < _15x - _15r / 2 && Number(_160.clips[_15p].end.ticks) > _15w + _15r / 2) _161 = false; if (_161) _15z = _15q; }
if (_15z < 0) { var _162 = _15n.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _162, 0); if (_15n.videoTracks.numTracks <= _162) return "ERR:Ajoute une piste vidéo libre au-dessus."; _15z = _162; }
_15s.setInPoint(0, 4); _15s.setOutPoint((_15x - _15w) / RT_TICKS, 4); var _163 = _15n.videoTracks[_15z]; _163.overwriteClip(_15s, rtT(_15w));
for (_15p = 0; _15p < _163.clips.numItems; _15p++) if (Math.abs(Number(_163.clips[_15p].start.ticks) - _15w) < _15r / 2) _15l = _163.clips[_15p]; if (!_15l) return "ERR:Calque non posé.";
if (Math.abs(Number(_15l.end.ticks) - _15x) > _15r / 2) _15l.end = rtT(_15x); _15l.name = SHU_NOM;
for (var _164 = 0, _165 = _15k.pas || 1, _166 = Math.round((_15x - _15w) / _15r), _167 = Number(_15l.inPoint.ticks); _164 < _15k.F.length; _165 *= _15k.F[_164], _164++) {
var _168 = coPoseFx(_15l, _15z, _15t), _169 = _168 && _168.properties, _16a, _16b, _16c, _16d; if (!_168 || _168.matchName !== "AE.ADBE Echo") { _15l.remove(false, false); return "ERR:Effet Echo non posé."; }
_169[0].setValue(_165 * _15r / RT_TICKS, false); _169[3].setValue(1, false); _169[4].setValue(6, false); _169[1].setTimeVarying(true); _169[2].setTimeVarying(true);
for (_16a = _15k.F[_164] - 1; _16a >= 0; _16a--) { _16c = [_16a === _15k.F[_164] - 1 ? 0 : Math.max(0, _166 - (_16a + 1) * _165), _166 - 1 - _16a * _165]; if (_16c[1] < 0) continue; for (_16b = 0; _16b < 2; _16b++) { if (_16b && _16c[1] <= _16c[0]) continue; _16d = new Time(); _16d.ticks = String(Math.round(_167 + _16c[_16b] * _15r)); _169[1].addKey(_16d); _169[1].setValueAtKey(_16d, _16a, false); _169[2].addKey(_16d); _169[2].setValueAtKey(_16d, _16a ? 1 / (_16a + 1) + 0.002 : 1, false); } }
}
if (_15k.ips) { var _16e = coPoseFx(_15l, _15z, _15u); if (!_16e || _16e.matchName !== "AE.ADBE Posterize Time") { _15l.remove(false, false); return "ERR:Effet de saccade non posé."; } _16e.properties[0].setValue(_15k.ips, true); }
_15m++; _15l = null;
}
return "OK:" + _15m;
} catch (_16f) { try { if (_15l) _15l.remove(false, false); } catch (_16g) {} return "ERR:" + _16f.toString() + " (ligne " + _16f.line + ")"; }
}
function shuEnleve() {
try {
var _16h = app.project.activeSequence, _16i = 0, _16j, _16k, _16l, _16m, _16n = [], _16o, _16p; if (!_16h) return "ERR:Ouvre une séquence d'abord."; _16p = Number(_16h.getPlayerPosition().ticks);
for (_16j = 0; _16j < _16h.videoTracks.numTracks; _16j++) { _16m = _16h.videoTracks[_16j].clips; for (_16k = 0; _16k < _16m.numItems; _16k++) if (_16m[_16k].isSelected()) { if (shuEst(_16m[_16k])) _16n.push(_16m[_16k]); else if (coFilme(_16m[_16k])) { _16o = shuVieux(_16h, Number(_16m[_16k].start.ticks), Number(_16m[_16k].end.ticks)); for (_16l = 0; _16l < _16o.length; _16l++) _16n.push(_16o[_16l].c); } } }
if (!_16n.length) for (_16j = _16h.videoTracks.numTracks - 1; _16j >= 0 && !_16n.length; _16j--) { _16m = _16h.videoTracks[_16j].clips; for (_16k = 0; _16k < _16m.numItems; _16k++) if (shuEst(_16m[_16k]) && Number(_16m[_16k].start.ticks) <= _16p && Number(_16m[_16k].end.ticks) > _16p) _16n.push(_16m[_16k]); }
for (_16k = 0; _16k < _16n.length; _16k++) try { _16n[_16k].remove(false, false); _16i++; } catch (_16q) {} return "OK:" + _16i;
} catch (_16r) { return "ERR:" + _16r.toString(); }
}
var D3_NOM = "3D · ", D3_FOND = "3D FOND";
function d3Est(_16s) { return _16s.name.indexOf(D3_NOM) === 0 || _16s.name.indexOf(D3_FOND) === 0; }
function d3Sous(_16t) {
var _16u = Number(_16t.getPlayerPosition().ticks), _16v, _16w, _16x, _16y = null, _16z = null, _170 = rtParNom(_16t, [D3_NOM, D3_FOND]), _171; if (!_170.length) return null;
function _172(_177) { return _177.nom.indexOf(D3_NOM) === 0; }
for (_16x = 0; _16x < 2 && !_16y; _16x++) for (_16v = 0; _16v < _170.length; _16v++) { _16w = _170[_16v].c; if (_172(_170[_16v]) && (_16x ? Number(_16w.start.ticks) <= _16u && Number(_16w.end.ticks) > _16u : _16w.isSelected())) { _16y = _170[_16v]; break; } }
for (_16v = 0, _16x = null; _16v < _170.length && !_16x; _16v++) if (!_172(_170[_16v]) && _170[_16v].c.isSelected()) _16x = _170[_16v].c;
if (_16x && !(_16y && _16y.c.isSelected())) for (_16v = 0, _171 = null; _16v < _170.length; _16v++) if (_172(_170[_16v]) && String(_170[_16v].c.start.ticks) === String(_16x.start.ticks) && (!_171 || _171.p === _170[_16v].p)) _16y = _171 = _170[_16v];
if (!_16y) return null;
var _173 = [_16y.c], _174 = /\((\d+)\/(\d+)\)$/.exec(_16y.c.name), _175 = true, _176;
while (_174 && _175) { _175 = false; for (_16v = 0; _16v < _170.length; _16v++) { if (_170[_16v].p !== _16y.p || !_172(_170[_16v])) continue; _16w = _170[_16v].c; _176 = /\((\d+)\/(\d+)\)$/.exec(_170[_16v].nom); if (!_176 || _176[2] !== _174[2]) continue; if (String(_16w.end.ticks) === String(_173[0].start.ticks) && Number(_176[1]) === Number(/\((\d+)\//.exec(_173[0].name)[1]) - 1) { _173.unshift(_16w); _175 = true; } else if (String(_16w.start.ticks) === String(_173[_173.length - 1].end.ticks) && Number(_176[1]) === Number(/\((\d+)\//.exec(_173[_173.length - 1].name)[1]) + 1) { _173.push(_16w); _175 = true; } } }
for (_16v = 0; _16v < _170.length && !_16z; _16v++) if (_170[_16v].p < _16y.p && !_172(_170[_16v]) && String(_170[_16v].c.start.ticks) === String(_173[0].start.ticks)) _16z = _170[_16v];
return { o: { c: _173[0], p: _16y.p }, f: _16z, S: _173 };
}
function d3Info() {
try {
var _178 = app.project.activeSequence; if (!_178) return rtJson({ err: "Ouvre une séquence d'abord." }); var _179 = "", _17a = d3Sous(_178); try { _179 = new File(rtChemin(app.project.path)).parent.fsName; } catch (_17b) {}
return rtJson({ id: _178.sequenceID, w: Number(_178.frameSizeHorizontal), h: Number(_178.frameSizeVertical), fps: RT_TICKS / Number(_178.timebase), dossier: _179, sur: _17a ? _17a.o.c.name : "", vs: _17a ? String(_17a.o.c.start.ticks) : "", pos: String(_178.getPlayerPosition().ticks), modele: !!rtModele(_178) });
} catch (_17c) { return rtJson({ err: _17c.toString() + " (ligne " + _17c.line + ")" }); }
}
function d3Suit(_17d) {
try {
var _17e = app.project.activeSequence, _17f, _17g = null, _17h, _17i; if (!_17e) return "NON"; try { _17f = _17e.getSelection(); if (_17f && _17f.length) _17g = _17f[0]; } catch (_17j) {}
_17h = _17e.sequenceID + "|" + _17e.getPlayerPosition().ticks + "|" + (_17g ? _17g.nodeId + "|" + _17g.start.ticks + "|" + _17f.length : ""); if (_17h === _17d) return "=";
_17i = d3Sous(_17e); return rtJson({ cle: _17h, seq: _17e.sequenceID, pos: _17e.getPlayerPosition().seconds, im: Number(_17e.timebase) / RT_TICKS, sur: _17i ? { id: String(_17i.S[0].nodeId), nom: _17i.S[0].name, t0: _17i.S[0].start.seconds, choisi: !!(_17g && d3Est(_17g)) } : null });
} catch (_17k) { return "NON"; }
}
function d3Audio(_17l, _17m) {
try {
var _17n = app.project.activeSequence, _17o = [], _17p = {}, _17q, _17r, _17s, _17t, _17u, _17v; for (_17q = 0; _17q < _17n.audioTracks.numTracks; _17q++) { if (_17n.audioTracks[_17q].isMuted()) continue;
for (_17r = 0; _17r < _17n.audioTracks[_17q].clips.numItems; _17r++) { _17s = _17n.audioTracks[_17q].clips[_17r]; if (_17s.start.seconds >= _17m || _17s.end.seconds <= _17l || rtOff(_17s)) continue; _17t = ""; try { _17t = rtChemin(_17s.projectItem.getMediaPath()); } catch (_17w) {} if (!_17t) continue; _17u = _17t + "|" + _17s.start.ticks; if (_17p[_17u]) continue; _17p[_17u] = 1; _17v = 1; try { _17v = Number(_17s.getSpeed()) || 1; } catch (_17x) {} _17o.push({ f: _17t, a: _17s.start.seconds, b: _17s.end.seconds, e: _17s.inPoint.seconds * _17v, v: _17v }); } }
return rtJson({ L: _17o });
} catch (_17y) { return "ERR:" + _17y.toString(); }
}
function d3Retire(_17z) { for (var _180 = _17z.S.length - 1; _180 >= 0; _180--) _17z.S[_180].remove(false, false); if (_17z.f) _17z.f.c.remove(false, false); }
function d3Item(_181) {
var _182 = app.project.rootItem, _183 = null, _184, _185 = new File(_181).fsName; for (_184 = 0; _184 < _182.children.numItems; _184++) if (_182.children[_184].name === "RED 3D" && _182.children[_184].type === 2) _183 = _182.children[_184];
if (!_183) _183 = _182.createBin("RED 3D");
function _186() { for (var _188 = _183.children.numItems - 1; _188 >= 0; _188--) try { if (rtMeme(_183.children[_188].getMediaPath(), _185)) return _183.children[_188]; } catch (_189) {} return null; }
var _187 = _186(); if (_187) return _187; if (!new File(_181).exists) return null; app.project.importFiles([_185], true, _183, false); return _186();
}
function d3Vue(_18a) {
var _18b = app.project.activeSequence, _18c = null, _18d = "OK"; if (!_18b) return "ERR:Ouvre une séquence d'abord.";
try {
var _18e = Number(_18b.timebase), _18f = Number(_18b.getPlayerPosition().ticks), _18g, _18h, _18i = [], _18j, _18k, _18l, _18m, _18n = rtParNom(_18b, [D3_NOM, D3_FOND]);
for (_18g = _18n.length - 1; _18g >= 0; _18g--) { _18h = _18n[_18g].c; if (!rtOff(_18h)) _18i.push([Number(_18h.start.ticks), Number(_18h.end.ticks)]); }
function _18o(_18p) { for (var _18q = 0; _18q < _18i.length; _18q++) if (_18i[_18q][0] <= _18p && _18i[_18q][1] > _18p) return _18i[_18q]; return null; }
for (_18k = 0; _18k < 2; _18k++) { _18j = _18f; _18l = 0; while ((_18m = _18o(_18j)) && _18l++ < 200) _18j = _18k ? _18m[1] : _18m[0] - _18e; if (_18j >= 0 && _18j < Number(_18b.end) && !_18o(_18j)) break; _18j = _18f; }
app.enableQE(); if (_18j !== _18f) { _18c = _18b.getPlayerPosition().ticks; _18b.setPlayerPosition(String(_18j)); }
lumPhoto(_18a);
} catch (_18r) { _18d = "ERR:" + _18r.toString(); }
if (_18c !== null) _18b.setPlayerPosition(_18c);
return _18d;
}
function d3Pistes(_18s, _18t, _18u, _18v) {
var _18w = Number(_18s.timebase), _18x = -1, _18y = [], _18z, _190, _191;
for (_18z = 0; _18z < _18s.videoTracks.numTracks; _18z++) for (_190 = 0; _190 < _18s.videoTracks[_18z].clips.numItems; _190++) { _191 = _18s.videoTracks[_18z].clips[_190]; if (Number(_191.start.ticks) < _18u - _18w / 2 && Number(_191.end.ticks) > _18t + _18w / 2) _18x = _18z; }
for (_18z = _18x + 1; _18z < _18s.videoTracks.numTracks && _18y.length < _18v; _18z++) if (!_18s.videoTracks[_18z].isLocked() && !_18s.videoTracks[_18z].isMuted()) _18y.push(_18z);
while (_18y.length < _18v) { app.enableQE(); var _192 = _18s.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _192, 0); if (_18s.videoTracks.numTracks <= _192) return null; _18y.push(_192); }
return _18y;
}
function d3Scene(_193) {
var _194 = null, _195;
try {
var _196 = app.project.activeSequence, _197, _198; if (!_196 || _196.sequenceID !== _193.id) return "ERR:La séquence a changé."; var _199 = d3Item(_193.fo); if (!_199) return "ERR:Fichier de la scène introuvable.";
var _19a = Number(_196.timebase), _19b = Math.round(Number(_196.getPlayerPosition().ticks) / _19a) - _193.avance, _19c = _19b * _19a, _19d, _19e, _19f, _19g, _19h;
if (_193.remplace) { _198 = d3Sous(_196); if (!_198) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; _19c = Number(_198.o.c.start.ticks); }
else if (_19b < 0) return "ERR:Il manque " + (-_19b) + " images avant la tête de lecture : décale ton montage, ou choisis « Début ici ».";
if (_198) d3Retire(_198);
_19d = _19c + _193.n * _19a; _19e = d3Pistes(_196, _19c, _19d, 1); if (!_19e) return "ERR:Ajoute une piste vidéo libre au-dessus."; _19f = _196.videoTracks[_19e[0]];
_199.setInPoint(0, 4); _199.setOutPoint((_193.n * _19a - _19a / 4) / RT_TICKS, 4); _19f.overwriteClip(_199, rtT(_19c)); for (_195 = 0; _195 < _19f.clips.numItems; _195++) if (Math.abs(Number(_19f.clips[_195].start.ticks) - _19c) < _19a / 2) _194 = _19f.clips[_195];
if (!_194) return "ERR:Scène non posée."; _194.end = rtT(_19d); if (Math.abs(Number(_194.end.ticks) - _19d) > _19a) throw new Error("Longueur refusée par Premiere."); _194.name = D3_NOM + _193.nom;
if (_193.fondu > 0) { _19g = _194.components[0].properties[0]; _19g.setTimeVarying(true); for (_195 = 0; _195 < 2; _195++) { _19h = new Time(); _19h.ticks = String(Math.round(Number(_194.inPoint.ticks) + (_195 ? _193.n - 1 : Math.max(0, _193.n - 1 - _193.fondu)) * _19a)); _19g.addKey(_19h); _19g.setValueAtKey(_19h, _195 ? 0 : 100, false); } }
try { var _19i = _196.getSelection(); for (_197 = 0; _19i && _197 < _19i.length; _197++) _19i[_197].setSelected(false, false); } catch (_19j) {} _194.components[1].properties[1].setValue(_193.ech, true);
return "OK:" + _19e[0];
} catch (_19k) { if (_194) try { _194.remove(false, false); } catch (_19l) {} return "ERR:" + _19k.toString() + " (ligne " + _19k.line + ")"; }
}
function d3Pose(_19m) {
var _19n = [];
try {
var _19o = app.project.activeSequence, _19p, _19q, _19r; if (!_19o || _19o.sequenceID !== _19m.id) return "ERR:La séquence a changé.";
var _19s, _19t, _19u = _19m.ff ? d3Item(_19m.ff) : (_19m.deco ? rtModele(_19o) : null); for (_19p = 0; _19p < _19m.L.length; _19p++) if (!(_19m.L[_19p].it = d3Item(_19m.L[_19p].fo))) return "ERR:Fichier de l'objet introuvable : " + _19m.L[_19p].nom; if (_19m.ff && !_19u) return "ERR:Fichier du fond introuvable."; if (_19m.deco && !_19u) return "ERR:Calque modèle absent."; if (_19m.deco) rtRepere(_19u);
var _19v = Number(_19o.timebase), _19w = RT_TICKS, _19x = Math.round(Number(_19m.pos || _19o.getPlayerPosition().ticks) / _19v) * _19v, _19y = _19m.n, _19z = null, _1a0 = [], _1a1 = [];
if (_19m.remplace) { var _1a2 = d3Sous(_19o); if (!_1a2) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; if (_19m.vs && String(_1a2.o.c.start.ticks) !== _19m.vs) return "ERR:La tête de lecture ou la sélection a changé : remets-toi sur l'objet et recommence."; _19x = Number(_1a2.o.c.start.ticks); try { _19z = _1a2.o.c.components[1].properties[0].isTimeVarying() ? null : _1a2.o.c.components[1].properties[0].getValue(); } catch (_1an) {} d3Retire(_1a2); }
var _1a3 = _19x + _19y * _19v;
var _1a4 = _19u ? 2 : 1; _1a0 = d3Pistes(_19o, _19x, _1a3, _1a4); if (!_1a0) return "ERR:Ajoute une piste vidéo libre au-dessus.";
function _1a5(_1ao, _1ap, _1aq, _1ar, _1as, _1at) {
var _1au = _19x + _1as * _19v, _1av; _1av = _1au + _1at * _19v;
_1ao.setInPoint(_1ar, 4); _1ao.setOutPoint(_1ar + (_1at * _19v - _19v / 4) / _19w, 4); var _1aw = _19o.videoTracks[_1ap], _1ax = null, _1ay; _1aw.overwriteClip(_1ao, rtT(_1au)); for (_1ay = 0; _1ay < _1aw.clips.numItems; _1ay++) if (Math.abs(Number(_1aw.clips[_1ay].start.ticks) - _1au) < _19v / 2) _1ax = _1aw.clips[_1ay];
if (!_1ax) throw new Error("Objet non posé."); _19n.push(_1ax); _1ax.end = rtT(_1av); if (Math.abs(Number(_1ax.end.ticks) - _1av) > _19v) throw new Error("Longueur refusée par Premiere."); _1ax.name = _1aq; return _1ax;
}
function _1a6(_1az, _1b0, _1b1) { var _1b2 = coEffet(RT_FX[_1b1][1]), _1b3 = _1b2 ? coPoseFx(_1az, _1b0, _1b2) : null; if (!_1b3 || _1b3.matchName !== RT_FX[_1b1][0]) { _1a1.push(RT_FX[_1b1][1][0]); return null; } return _1b3; }
function _1a7(_1b4) { for (var _1b5 = 1; _1b5 < _19t.length; _1b5++) if (Math.abs(_19t[_1b5][_1b4] - _19t[0][_1b4]) > 1e-3) return true; return false; }
function _1a8(_1b6, _1b7, _1b8, _1b9) {
var _1ba = Number(_1b7.inPoint.ticks), _1bb, _1bc, _1bd = false; for (_1bb = 0; _1bb < _1b8.length; _1bb++) if (_1a7(_1b8[_1bb])) _1bd = true; if (!_1bd) { _1b6.setValue(_1b9(_19t[0]), false); return; }
_1b6.setTimeVarying(true); for (_1bb = 0; _1bb < _19t.length; _1bb++) { _1bc = new Time(); _1bc.ticks = String(Math.round(_1ba + _19t[_1bb][0] * _19v)); _1b6.addKey(_1bc); _1b6.setValueAtKey(_1bc, _1b9(_19t[_1bb]), false); }
}
function _1a9(_1be, _1bf) { if (!_1a7(6) && !(_19t[0][6] > 0)) return; var _1bg = _1a6(_1be, _1bf, "teinte"); if (!_1bg) return; _1bg.properties[0].setColorValue(255, 255, 255, 255, false); _1bg.properties[1].setColorValue(255, 255, 255, 255, false); _1a8(_1bg.properties[2], _1be, [6], function (_1bh) { return _1bh[6]; }); }
if (_19m.deco) {
var _1aa = _1a5(_19u, _1a0[0], D3_FOND, RT_REPERE, 0, _19y), _1ab;
function _1ac(_1bi, _1bj) { var _1bk = Number(_1aa.inPoint.ticks), _1bl = _19m.deco.K, _1bm, _1bn; if (_19y < 3) { _1bi.setValue(_1bj(1), false); return; } _1bi.setTimeVarying(true); for (_1bm = 0; _1bm < _1bl.length; _1bm++) { if (_1bm && _1bm < _1bl.length - 1 && _1bl[_1bm - 1] === _1bl[_1bm] && _1bl[_1bm + 1] === _1bl[_1bm]) continue; _1bn = new Time(); _1bn.ticks = String(Math.round(_1bk + _1bm * _19v)); _1bi.addKey(_1bn); _1bi.setValueAtKey(_1bn, _1bj(_1bl[_1bm]), false); } }
if (_19m.deco.sombre > 0 && (_1ab = _1a6(_1aa, _1a0[0], "niveaux"))) { _1ac(_1ab.properties[2], function (_1bo) { return 16 * _1bo * _19m.deco.sombre; }); _1ac(_1ab.properties[3], function (_1bp) { return 255 - 239 * _1bp * _19m.deco.sombre; }); }
if (_19m.deco.flou > 0 && (_1ab = _1a6(_1aa, _1a0[0], "flou"))) { _1ab.properties[2].setValue(true, false); _1ac(_1ab.properties[0], function (_1bq) { return _1bq * _19m.deco.flou; }); }
} else if (_19u) { _19t = _19m.K; var _1ad = _1a5(_19u, _1a0[0], D3_FOND, 0, 0, _19y), _1ae = _1ad.components[1].properties[1], _1af = Number(_1ad.inPoint.ticks), _1ag, _1ah; _1a9(_1ad, _1a0[0]); if (_19y < 3) _1ae.setValue(_19m.echF * 1.04, false); else { _1ae.setTimeVarying(true); for (_1ag = 0; _1ag < 2; _1ag++) { _1ah = new Time(); _1ah.ticks = String(Math.round(_1af + _1ag * (_19y - 1) * _19v)); _1ae.addKey(_1ah); _1ae.setValueAtKey(_1ah, _19m.echF * (1.04 + _1ag * 0.04 * _19y * _19v / _19w), false); } } }
var _1ai = _1a0[_1a4 - 1], _1aj, _1ak;
for (_19s = 0; _19s < _19m.L.length; _19s++) {
_19t = _19m.L[_19s].K; _1aj = _1a5(_19m.L[_19s].it, _1ai, D3_NOM + _19m.L[_19s].nom, _19m.deb || 0, _19m.L[_19s].d, _19m.L[_19s].n); _1aj.components[1].properties[1].setValue(_19m.ech, false); if (_19z) try { _1aj.components[1].properties[0].setValue(_19z, false); } catch (_1br) {}
if (_19m.plein) { if (_1ak = _1a6(_1aj, _1ai, "teinte")) { _1ak.properties[0].setColorValue(255, _19m.plein[0], _19m.plein[1], _19m.plein[2], false); _1ak.properties[1].setColorValue(255, _19m.plein[0], _19m.plein[1], _19m.plein[2], false); _1ak.properties[2].setValue(100, false); } }
else if (_19m.reflet > 0 && (_1ak = _1a6(_1aj, _1ai, "teinte"))) { _1ak.properties[0].setColorValue(255, 0, 0, 0, false); _1ak.properties[1].setColorValue(255, _19m.coul[0], _19m.coul[1], _19m.coul[2], false); _1ak.properties[2].setValue(_19m.reflet, false); }
_1a9(_1aj, _1ai);
if (_1a7(7) && (_1ak = _1a6(_1aj, _1ai, "flou"))) _1a8(_1ak.properties[0], _1aj, [7], function (_1bs) { return _1bs[7]; });
if (_19m.ombre > 0 && (_1ak = _1a6(_1aj, _1ai, "ombre"))) { _1ak.properties[0].setColorValue(255, 0, 0, 0, false); _1ak.properties[1].setValue(_19m.ombre * 2.55, false); _1ak.properties[2].setValue(180 - (_19m.miroir ? -1 : 1) * (_19m.angle || 0), false); _1ak.properties[3].setValue(28, false); _1ak.properties[4].setValue(60, false); }
if ((_1a7(1) || _1a7(2) || _1a7(3) || _1a7(4) || _1a7(8) || Math.abs(_19t[0][8] - 1) > 0.001 || Math.abs(_19t[0][3] - 100) > 0.01 || Math.abs(_19t[0][4]) > 0.01 || _19t[0][1] || _19t[0][2] || _19m.miroir) && (_1ak = _1a6(_1aj, _1ai, "transfo"))) {
_1ak.properties[0].setValue([0.5, 0.5], false); _1ak.properties[2].setValue(false, false); _1ak.properties[9].setValue(false, false); _1ak.properties[10].setValue(200, false);
_1a8(_1ak.properties[1], _1aj, [1, 2], function (_1bt) { return [0.5 + _1bt[1], 0.5 + _1bt[2]]; }); _1a8(_1ak.properties[3], _1aj, [3], function (_1bu) { return Math.max(0.01, _1bu[3]); }); _1a8(_1ak.properties[4], _1aj, [3, 8], function (_1bv) { var _1bw = _1bv[3] * _1bv[8] * (_19m.miroir ? -1 : 1); return Math.abs(_1bw) < 0.01 ? 0.01 : _1bw; }); _1a8(_1ak.properties[7], _1aj, [4], function (_1bx) { return _1bx[4]; });
}
if (_1a7(5)) _1a8(_1aj.components[0].properties[0], _1aj, [5], function (_1by) { return _1by[5]; });
}
try { var _1al = _19o.getSelection(); for (_19p = 0; _1al && _19p < _1al.length; _19p++) _1al[_19p].setSelected(false, false); } catch (_1bz) {} _1aj.components[1].properties[1].setValue(_19m.ech, true);
for (_19p = _1a1.length - 1; _19p > 0; _19p--) for (_19q = 0; _19q < _19p; _19q++) if (_1a1[_19q] === _1a1[_19p]) { _1a1.splice(_19p, 1); break; } return "OK:" + _1ai + "/" + _1a1.join(", ");
} catch (_1c0) { for (var _1am = 0; _1am < _19n.length; _1am++) try { _19n[_1am].remove(false, false); } catch (_1c1) {} return "ERR:" + _1c0.toString() + " (ligne " + _1c0.line + ")"; }
}
function d3Enleve() {
try { var _1c2 = app.project.activeSequence; if (!_1c2) return "ERR:Ouvre une séquence d'abord."; var _1c3 = d3Sous(_1c2); if (!_1c3) return "OK:0"; d3Retire(_1c3); return "OK:" + _1c3.S.length; } catch (_1c4) { return "ERR:" + _1c4.toString(); }
}
var PO_NOM = "PARTICULES · ", PO_OVE = "OVERLAY · ", PO_REG = "OVERLAY IMAGE · ";
function poEst(_1c5) { return _1c5.name.indexOf(PO_NOM) === 0 || _1c5.name.indexOf(PO_OVE) === 0 || _1c5.name.indexOf(PO_REG) === 0 || _1c5.name.indexOf(SIL_NOM) === 0; }
function poSous(_1c6) {
var _1c7 = Number(_1c6.getPlayerPosition().ticks), _1c8 = null, _1c9, _1ca, _1cb, _1cc, _1cd = true, _1ce = rtParNom(_1c6, [PO_NOM, PO_OVE]);
for (_1c9 = 0; _1c9 < 2 && !_1c8; _1c9++) for (_1ca = 0; _1ca < _1ce.length; _1ca++) { _1cb = _1ce[_1ca].c; if (_1c9 ? Number(_1cb.start.ticks) <= _1c7 && Number(_1cb.end.ticks) > _1c7 : _1cb.isSelected()) { _1c8 = _1ce[_1ca]; break; } }
if (!_1c8) return null; _1cc = [_1c8.c];
while (_1cd) { _1cd = false; for (_1ca = 0; _1ca < _1ce.length; _1ca++) { _1cb = _1ce[_1ca].c; if (_1ce[_1ca].p !== _1c8.p || _1ce[_1ca].nom !== _1c8.nom || _1cb.projectItem.nodeId !== _1c8.c.projectItem.nodeId) continue; if (String(_1cb.end.ticks) === String(_1cc[0].start.ticks)) { _1cc.unshift(_1cb); _1cd = true; } else if (String(_1cb.start.ticks) === String(_1cc[_1cc.length - 1].end.ticks)) { _1cc.push(_1cb); _1cd = true; } } }
return { S: _1cc, p: _1c8.p, R: poRegardDe(_1c6, _1cc, _1c8.p) };
}
function poRegardDe(_1cf, _1cg, _1ch) {
if (_1cg[0].name.indexOf(PO_OVE) !== 0) return null; var _1ci = PO_REG + _1cg[0].name.slice(PO_OVE.length), _1cj = Number(_1cg[0].start.ticks), _1ck = Number(_1cg[_1cg.length - 1].end.ticks), _1cl = rtParNom(_1cf, [_1ci]), _1cm, _1cn, _1co, _1cp, _1cq = null;
for (_1cm = 0; _1cm < _1cl.length; _1cm++) { _1cn = _1cl[_1cm].c; if (_1cl[_1cm].p >= _1ch || _1cn.name !== _1ci || !rtAdj(_1cn)) continue; _1co = Number(_1cn.start.ticks); _1cp = Number(_1cn.end.ticks); if (Math.min(_1ck, _1cp) - Math.max(_1cj, _1co) > (_1cp - _1co) / 2 && (!_1cq || _1cl[_1cm].p > _1cq.p)) _1cq = _1cl[_1cm]; }
return _1cq;
}
function poTemps(_1cr, _1cs) {
var _1ct = {}, _1cu = null, _1cv, _1cw, _1cx, _1cy, _1cz, _1d0, _1d1; _1cs /= RT_TICKS;
for (_1cw = 0; _1cw < _1cr.audioTracks.numTracks; _1cw++) for (_1cx = 0; _1cx < _1cr.audioTracks[_1cw].clips.numItems; _1cx++) { _1cy = _1cr.audioTracks[_1cw].clips[_1cx]; _1cz = ""; try { _1cz = String(_1cy.projectItem.getMediaPath()); } catch (_1d2) {} if (!/\.(wav|mp3|aiff?|m4a|aac|flac)$/i.test(_1cz) || _1cy.name.indexOf(SFX_NOM) === 0 || rtOff(_1cy)) continue; if (!_1ct[_1cz]) _1ct[_1cz] = { d: 0, L: [] }; _1ct[_1cz].d += _1cy.end.seconds - _1cy.start.seconds; _1ct[_1cz].L.push(_1cy); }
for (_1cv in _1ct) if (_1ct.hasOwnProperty(_1cv) && _1ct[_1cv].d >= 8 && (!_1cu || _1ct[_1cv].d > _1cu.d)) _1cu = _1ct[_1cv]; if (!_1cu) return _1cs;
for (_1cw = 0; _1cw < _1cu.L.length; _1cw++) { _1cy = _1cu.L[_1cw]; _1d1 = _1cy.start.seconds <= _1cs + .001 ? _1cs - _1cy.start.seconds : 1e6 + _1cy.start.seconds - _1cs; if (!_1d0 || (_1cy.end.seconds > _1cs ? _1d1 : _1d1 + 1e5) < _1d0.d) _1d0 = { d: _1cy.end.seconds > _1cs ? _1d1 : _1d1 + 1e5, c: _1cy }; }
return Math.max(0, _1d0.c.inPoint.seconds + _1cs - _1d0.c.start.seconds);
}
function poRegard(_1d3, _1d4, _1d5, _1d6, _1d7) {
var _1d8 = rtModele(_1d3), _1d9 = Number(_1d3.timebase), _1da = _1d3.videoTracks[_1d5], _1db = null, _1dc, _1dd, _1de, _1df, _1dg, _1dh, _1di; if (!_1d8) throw new Error("Calque modèle absent.");
for (_1dc = 0; _1dc < _1d4.fx.length; _1dc++) if (!coEffet(_1d4.fx[_1dc].noms)) throw new Error("Effet absent de ce Premiere : " + _1d4.fx[_1dc].noms[0]);
_1d8.setInPoint(0, 4); _1d8.setOutPoint((_1d7 - _1d6) / RT_TICKS, 4); _1da.overwriteClip(_1d8, rtT(_1d6)); for (_1dc = 0; _1dc < _1da.clips.numItems; _1dc++) if (Math.abs(Number(_1da.clips[_1dc].start.ticks) - _1d6) < _1d9 / 2) _1db = _1da.clips[_1dc]; if (!_1db) throw new Error("Calque d'effets non posé.");
try {
_1db.name = PO_REG + _1d4.nom; if (Math.abs(Number(_1db.end.ticks) - _1d7) > _1d9 / 2) _1db.end = rtT(_1d7);
for (_1dc = 0; _1dc < _1d4.fx.length; _1dc++) {
_1dg = _1d4.fx[_1dc]; _1de = coPoseFx(_1db, _1d5, coEffet(_1dg.noms)); if (!_1de || _1de.matchName !== _1dg.m) throw new Error("Effet non posé : " + _1dg.noms[0]);
for (_1dd = 0; _1dg.v && _1dd < _1dg.v.length; _1dd++) _1de.properties[_1dg.v[_1dd][0]].setValue(_1dg.v[_1dd][1], false);
for (_1dd = 0; _1dg.coul && _1dd < _1dg.coul.length; _1dd++) _1de.properties[_1dg.coul[_1dd][0]].setColorValue(255, _1dg.coul[_1dd][1], _1dg.coul[_1dd][2], _1dg.coul[_1dd][3], false);
for (_1dd = 0; _1dg.anim && _1dd < _1dg.anim.length; _1dd++) { _1dh = _1de.properties[_1dg.anim[_1dd][0]]; _1dh.setTimeVarying(true); for (_1df = 0; _1df < _1dg.anim[_1dd][1].length; _1df++) { _1di = new Time(); _1di.seconds = _1db.inPoint.seconds + _1dg.anim[_1dd][1][_1df][0] * _1d9 / RT_TICKS; _1dh.addKey(_1di); _1dh.setValueAtKey(_1di, _1dg.anim[_1dd][1][_1df][1], false); } }
}
_1db.components[0].properties[0].setValue(_1d4.op, true);
} catch (_1dj) { _1db.remove(false, false); throw _1dj; }
return _1db;
}
function poIci() {
try { var _1dk = app.project.activeSequence, _1dl = Number(_1dk.getPlayerPosition().ticks), _1dm = "OK:", _1dn, _1do, _1dp; for (_1dn = 0; _1dn < _1dk.videoTracks.numTracks; _1dn++) for (_1do = 0; _1do < _1dk.videoTracks[_1dn].clips.numItems; _1do++) { _1dp = _1dk.videoTracks[_1dn].clips[_1do]; if (Number(_1dp.start.ticks) <= _1dl && Number(_1dp.end.ticks) > _1dl && !rtOff(_1dp)) { if (lumEst(_1dp)) _1dm += "L"; else if (poEst(_1dp)) _1dm += "P"; } } return _1dm; } catch (_1dq) { return "OK:"; }
}
function poInfo() {
try {
var _1dr = app.project.activeSequence, _1ds, _1dt = ""; if (!_1dr) return "NON"; _1ds = poSous(_1dr); if (!_1ds) return "RIEN"; try { _1dt = new File(_1ds.S[0].projectItem.getMediaPath()).name; } catch (_1du) {}
return rtJson({ nom: _1ds.S[0].name, f: decodeURIComponent(_1dt), s: String(_1ds.S[0].start.ticks), e: String(_1ds.S[_1ds.S.length - 1].end.ticks), op: Number(_1ds.S[0].components[0].properties[0].getValue()) });
} catch (_1dv) { return "NON"; }
}
function poItem(_1dw, _1dx, _1dy) {
var _1dz = app.project.rootItem, _1e0 = null, _1e1, _1e2 = new File(_1dw).fsName, _1e3, _1e4, _1e5 = _1dx ? "RED PARTICULES" : "RED OVERLAYS"; for (_1e1 = 0; _1e1 < _1dz.children.numItems; _1e1++) if (_1dz.children[_1e1].name === _1e5 && _1dz.children[_1e1].type === 2) _1e0 = _1dz.children[_1e1];
if (!_1e0) _1e0 = _1dz.createBin(_1e5);
function _1e6() { for (var _1e7 = _1e0.children.numItems - 1; _1e7 >= 0; _1e7--) try { if (rtMeme(_1e0.children[_1e7].getMediaPath(), _1e2)) return _1e0.children[_1e7]; } catch (_1e8) {} return null; }
_1e3 = _1e6(); if (_1e3) return _1e3; if (!new File(_1dw).exists) return null; app.project.importFiles([_1e2], true, _1e0, !!_1dx); _1e3 = _1e6(); if (!_1e3) return null;
if (_1dx) { _1e4 = _1e3.getFootageInterpretation(); if (Math.abs(_1e4.frameRate - _1dy) > 0.0005) { _1e4.frameRate = _1dy; _1e3.setFootageInterpretation(_1e4); } }
try { _1e3.setScaleToFrameSize(); } catch (_1e9) {}
return _1e3;
}
function poPose(_1ea) {
var _1eb = [], _1ec, _1ed = "", _1ee = -1;
try {
var _1ef = app.project.activeSequence, _1eg, _1eh, _1ei, _1ej, _1ek, _1el, _1em, _1en, _1eo, _1ep, _1eq, _1er; if (!_1ef || _1ef.sequenceID !== _1ea.id) return "ERR:La séquence a changé."; _1eh = Number(_1ef.timebase);
_1ep = poItem(_1ea.f, _1ea.suite, RT_TICKS / _1eh); if (!_1ep) return "ERR:Fichier introuvable."; _1ei = Number(_1ea.s); _1ej = Number(_1ea.e);
if (_1ea.suite) _1el = _1ea.n; else { try { _1ep.clearInPoint(); _1ep.clearOutPoint(); } catch (_1eu) {} _1el = Math.floor((_1ep.getOutPoint().seconds - _1ep.getInPoint().seconds) * RT_TICKS / _1eh + 0.01); } if (!(_1el > 0)) return "ERR:Durée du fichier illisible.";
if ((_1ej - _1ei) / _1eh / _1el > 60) return "ERR:Trop long à remplir avec ce fichier : choisis un plan plus court.";
if (_1ea.remplace) { _1eg = poSous(_1ef); if (!_1eg) return "ERR:Mets la tête de lecture sur un calque déjà posé."; if (_1ea.vs && (String(_1eg.S[0].start.ticks) !== _1ea.vs || String(_1eg.S[_1eg.S.length - 1].end.ticks) !== _1ea.ve)) return "ERR:La tête de lecture ou la sélection a changé : remets-toi sur le calque et recommence."; _1em = _1eg.p; _1en = _1ef.videoTracks[_1em]; _1er = _1en.isLocked() || !!_1ea.regard && !_1eg.R; if (_1eg.R) { _1ee = _1eg.R.p; if (_1ef.videoTracks[_1ee].isLocked()) return "ERR:La piste V" + (_1ee + 1) + " est verrouillée."; } for (_1eo = 0; _1eo < _1en.clips.numItems; _1eo++) if (Number(_1en.clips[_1eo].start.ticks) < _1ej - _1eh / 2 && Number(_1en.clips[_1eo].end.ticks) > _1ei + _1eh / 2) { for (_1ek = 0, _1ec = false; _1ek < _1eg.S.length; _1ek++) if (_1eg.S[_1ek].nodeId === _1en.clips[_1eo].nodeId) _1ec = true; if (!_1ec) _1er = true; } _1ec = null;
for (_1eo = _1eg.S.length - 1; _1eo >= 0; _1eo--) _1eg.S[_1eo].remove(false, false); if (_1eg.R) _1eg.R.c.remove(false, false); _1ed = " L'ancien a été retiré : fais Ctrl+Z pour le retrouver."; if (_1er) { _1em = d3Pistes(_1ef, _1ei, _1ej, _1ea.regard ? 2 : 1); if (!_1em) return "ERR:Ajoute une piste vidéo libre au-dessus." + _1ed; _1ee = _1em[0]; _1em = _1em[_1em.length - 1]; } }
else { _1em = d3Pistes(_1ef, _1ei, _1ej, _1ea.regard ? 2 : 1); if (!_1em) return "ERR:Ajoute une piste vidéo libre au-dessus."; _1ee = _1em[0]; _1em = _1em[_1em.length - 1]; }
_1en = _1ef.videoTracks[_1em]; try { var _1es = _1ef.getSelection(); for (_1eo = 0; _1es && _1eo < _1es.length; _1eo++) _1es[_1eo].setSelected(false, false); } catch (_1ev) {}
if (_1ea.regard) { _1ea.regard.nom = _1ea.nom; _1ea.regard.op = _1ea.op; _1eb.push(poRegard(_1ef, _1ea.regard, _1ee, _1ei, _1ej)); }
var _1et = _1ea.regard ? Math.round(poTemps(_1ef, _1ei) * RT_TICKS / _1eh) % _1el : 0;
for (_1ek = _1ei; _1ek < _1ej - _1eh / 2; _1ek = _1eq, _1et = 0) {
_1eq = Math.min(_1ej, _1ek + (_1el - _1et) * _1eh); _1ep.setInPoint((_1et + (_1et ? .25 : 0)) * _1eh / RT_TICKS, 4); _1ep.setOutPoint((_1et * _1eh + _1eq - _1ek - _1eh / 4) / RT_TICKS, 4); _1en.overwriteClip(_1ep, rtT(_1ek)); _1ec = null; for (_1eo = 0; _1eo < _1en.clips.numItems; _1eo++) if (Math.abs(Number(_1en.clips[_1eo].start.ticks) - _1ek) < _1eh / 2) _1ec = _1en.clips[_1eo];
if (!_1ec) throw new Error("Calque non posé."); _1eb.push(_1ec); _1ec.end = rtT(_1eq); if (Math.abs(Number(_1ec.end.ticks) - _1eq) > _1eh) throw new Error("Longueur refusée par Premiere.");
_1ec.name = (_1ea.suite ? PO_NOM : PO_OVE) + _1ea.nom; _1ec.components[0].properties[1].setValue(_1ea.fus, false); _1ec.components[0].properties[0].setValue(_1ea.op, false); _1ec.components[1].properties[1].setValue(_1ea.ech, _1eq >= _1ej - _1eh / 2);
}
return "OK:" + _1em + "/" + (_1eb.length - (_1ea.regard ? 1 : 0));
} catch (_1ew) { for (_1er = 0; _1er < _1eb.length; _1er++) try { _1eb[_1er].remove(false, false); } catch (_1ex) {} return "ERR:" + _1ew.toString() + " (ligne " + _1ew.line + ")." + _1ed; }
}
function poEnleve() { try { var _1ey = app.project.activeSequence, _1ez, _1f0; if (!_1ey) return "ERR:Ouvre une séquence d'abord."; _1ez = poSous(_1ey); if (!_1ez) return "OK:0"; for (_1f0 = _1ez.S.length - 1; _1f0 >= 0; _1f0--) _1ez.S[_1f0].remove(false, false); if (_1ez.R) _1ez.R.c.remove(false, false); return "OK:1"; } catch (_1f1) { return "ERR:" + _1f1.toString(); } }
var PAS_NOM = "PASSAGE · ";
function pasLa(_1f2, _1f3) {
var _1f4 = rtParNom(_1f2, [PAS_NOM]), _1f5, _1f6 = Number(_1f2.timebase); for (_1f5 = 0; _1f5 < _1f4.length; _1f5++) if (Number(_1f4[_1f5].c.start.ticks) < _1f3 + _1f6 && Number(_1f4[_1f5].c.end.ticks) > _1f3 - _1f6) return _1f4[_1f5]; return null;
}
function pasImages(_1f7, _1f8, _1f9, _1fa, _1fb, _1fc) {
var _1fd = app.project.activeSequence, _1fe = [], _1ff = [], _1fg, _1fh, _1fi, _1fj = "OK", _1fk = null, _1fl;
try {
if (!_1fd || _1fd.sequenceID !== _1f7) return "ERR:La séquence a changé."; _1f8 = Number(_1f8); _1fl = Number(_1fd.timebase); _1fg = rtParNom(_1fd, [PAS_NOM, "RED "]);
for (_1fh = 0; _1fh < _1fg.length; _1fh++) { _1fi = _1fg[_1fh].c; if ((_1fg[_1fh].nom.indexOf(PAS_NOM) === 0 || rtEstRed(_1fi)) && !rtOff(_1fi) && Number(_1fi.start.ticks) < _1f8 + _1fl && Number(_1fi.end.ticks) > _1f8 - _1fl) { _1fi.disabled = true; _1fe.push(_1fi); } }
for (_1fh = 0; _1fh < _1fa; _1fh++) _1ff.push(_1fb + (_1f9 + _1fh)); app.enableQE();
if (!rtSuite(_1fd, _1f8 + _1f9 * _1fl, _1fa, _1ff, "jpg", _1fc)) { _1fk = _1fd.getPlayerPosition().ticks; for (_1fh = 0; _1fh < _1fa; _1fh++) { _1fd.setPlayerPosition(String(_1f8 + (_1f9 + _1fh) * _1fl)); lumPhoto(_1ff[_1fh], !_1fc); } }
} catch (_1fm) { _1fj = "ERR:" + _1fm.toString(); }
for (_1fh = 0; _1fh < _1fe.length; _1fh++) try { _1fe[_1fh].disabled = false; } catch (_1fn) {}
if (_1fk !== null) try { _1fd.setPlayerPosition(String(_1fk)); } catch (_1fo) {}
return _1fj;
}
function pasPose(_1fp) {
var _1fq = null;
try {
var _1fr = app.project.activeSequence, _1fs, _1ft, _1fu, _1fv, _1fw, _1fx, _1fy, _1fz = false, _1g0, _1g1, _1g2; if (!_1fr || _1fr.sequenceID !== _1fp.id) return "ERR:La séquence a changé."; _1fs = Number(_1fr.timebase); _1fv = Number(_1fp.x);
for (_1fw = 0; _1fw < _1fr.videoTracks.numTracks && !_1fz; _1fw++) for (_1fx = 0; _1fx < _1fr.videoTracks[_1fw].clips.numItems; _1fx++) if (Math.abs(Number(_1fr.videoTracks[_1fw].clips[_1fx].start.ticks) - _1fv) < _1fs / 2) { _1fz = true; break; }
if (!_1fz) return "ERR:La coupe a bougé : ferme et rouvre le passage."; _1g2 = poItem(_1fp.f, true, RT_TICKS / _1fs); if (!_1g2) return "ERR:Film introuvable.";
_1ft = _1fv + _1fp.de * _1fs; _1fu = _1ft + _1fp.n * _1fs; _1g0 = pasLa(_1fr, _1fv); if (_1g0) _1g0.c.remove(false, false); _1g1 = d3Pistes(_1fr, _1ft, _1fu, 1); if (!_1g1) return "ERR:Ajoute une piste vidéo libre au-dessus."; _1fy = _1fr.videoTracks[_1g1[0]];
_1g2.setInPoint(0, 4); _1g2.setOutPoint((_1fp.n - .25) * _1fs / RT_TICKS, 4); _1fy.overwriteClip(_1g2, rtT(_1ft)); for (_1fw = 0; _1fw < _1fy.clips.numItems; _1fw++) if (Math.abs(Number(_1fy.clips[_1fw].start.ticks) - _1ft) < _1fs / 2) _1fq = _1fy.clips[_1fw]; if (!_1fq) return "ERR:Passage non posé.";
_1fq.end = rtT(_1fu); if (Math.abs(Number(_1fq.end.ticks) - _1fu) > _1fs / 2) { _1fq.remove(false, false); return "ERR:Longueur refusée par Premiere."; } _1fq.name = PAS_NOM + "dans l'objet";
try { var _1g3 = _1fr.getSelection(); for (_1fw = 0; _1g3 && _1fw < _1g3.length; _1fw++) _1g3[_1fw].setSelected(false, false); _1fq.setSelected(false, true); } catch (_1g4) {}
return "OK:" + _1g1[0];
} catch (_1g5) { try { if (_1fq) _1fq.remove(false, false); } catch (_1g6) {} return "ERR:" + _1g5.toString() + " (ligne " + _1g5.line + ")"; }
}
function pasEnleve(_1g7, _1g8) { try { var _1g9 = app.project.activeSequence, _1ga; if (!_1g9 || _1g9.sequenceID !== _1g7) return "ERR:La séquence a changé."; _1ga = pasLa(_1g9, Number(_1g8)); if (!_1ga) return "OK:0"; _1ga.c.remove(false, true); return "OK:1"; } catch (_1gb) { return "ERR:" + _1gb.toString(); } }
var DEC_NOM = "DÉCOUPE · ";
function decLa(_1gc, _1gd, _1ge) { var _1gf = rtParNom(_1gc, [DEC_NOM]), _1gg = [], _1gh, _1gi = Number(_1gc.timebase); for (_1gh = 0; _1gh < _1gf.length; _1gh++) if (Number(_1gf[_1gh].c.start.ticks) < _1ge - _1gi / 2 && Number(_1gf[_1gh].c.end.ticks) > _1gd + _1gi / 2) _1gg.push(_1gf[_1gh].c); return _1gg; }
function decAvant(_1gj, _1gk) { var _1gl = Number(_1gj.timebase), _1gm, _1gn, _1go, _1gp, _1gq = _1gk; for (_1gm = 0; _1gm < _1gj.videoTracks.numTracks; _1gm++) { if (_1gj.videoTracks[_1gm].isMuted()) continue; _1gp = _1gj.videoTracks[_1gm].clips; for (_1gn = 0; _1gn < _1gp.numItems; _1gn++) { _1go = _1gp[_1gn]; if (Number(_1go.start.ticks) > _1gk + _1gl / 2 || Number(_1go.end.ticks) <= _1gk + _1gl / 2 || _1go.name.indexOf(DEC_NOM) === 0 || !coFilme(_1go)) continue; _1gq = Math.min(_1gq, Number(_1go.start.ticks)); } } return Math.round((_1gk - _1gq) / _1gl); }
function decInfo() {
try {
var _1gr = app.project.activeSequence, _1gs, _1gt, _1gu, _1gv, _1gw, _1gx, _1gy = null, _1gz = "", _1h0 = 0, _1h1 = null, _1h2; if (!_1gr) return rtJson({ err: "Ouvre une séquence d'abord." }); _1gt = Number(_1gr.timebase); _1gs = Math.floor(Number(_1gr.getPlayerPosition().ticks) / _1gt + 0.01) * _1gt;
for (_1gu = _1gr.videoTracks.numTracks - 1; _1gu >= 0; _1gu--) { if (_1gr.videoTracks[_1gu].isMuted()) continue; _1gx = _1gr.videoTracks[_1gu].clips; for (_1gv = 0; _1gv < _1gx.numItems; _1gv++) { _1gw = _1gx[_1gv]; if (Number(_1gw.start.ticks) > _1gs + _1gt / 2 || Number(_1gw.end.ticks) <= _1gs + _1gt / 2 || _1gw.name.indexOf(DEC_NOM) === 0 || !coFilme(_1gw)) continue; if (!_1gy || (_1gw.isSelected() && !_1gy.c.isSelected())) _1gy = { c: _1gw, p: _1gu }; } }
if (!_1gy) return rtJson({ err: "Mets la tête de lecture sur le plan que tu as découpé." });
try { _1gz = new File(rtChemin(app.project.path)).parent.fsName; } catch (_1h3) {} try { _1h0 = Number(_1gr.getSettings().workingColorSpace.transferCharacteristic); } catch (_1h4) {}
_1h2 = Number(_1gy.c.end.ticks); _1h1 = decSur(_1gr, _1h2); if (_1h1 && Math.abs(Number(_1h1.c.start.ticks) - _1h2) > _1gt / 2) _1h1 = null;
return rtJson({ p2: _1h1 ? _1h1.p : -1, s2: _1h1 ? String(_1h1.c.start.ticks) : "", n2: _1h1 ? Math.round((Number(_1h1.c.end.ticks) - _1h2) / _1gt) : 0, id: _1gr.sequenceID, w: Number(_1gr.frameSizeHorizontal), h: Number(_1gr.frameSizeVertical), im: _1gt, fps: RT_TICKS / _1gt, x: String(_1gs), p: _1gy.p, s: String(_1gy.c.start.ticks), nom: _1gy.c.name, avant: decAvant(_1gr, _1gs), reste: Math.round((Number(_1gy.c.end.ticks) - _1gs) / _1gt), dossier: _1gz, hdr: _1h0 === 16 || _1h0 === 18, pose: decLa(_1gr, _1gs, _1gs + _1gt).length });
} catch (_1h5) { return rtJson({ err: _1h5.toString() + " (ligne " + _1h5.line + ")" }); }
}
function decSource(_1h6) {
var _1h7, _1h8 = Number(_1h6.timebase), _1h9, _1ha, _1hb, _1hc, _1hd = null; _1h7 = Math.floor(Number(_1h6.getPlayerPosition().ticks) / _1h8 + 0.01) * _1h8;
for (_1h9 = _1h6.videoTracks.numTracks - 1; _1h9 >= 0; _1h9--) { if (_1h6.videoTracks[_1h9].isMuted()) continue; _1hc = _1h6.videoTracks[_1h9].clips; for (_1ha = 0; _1ha < _1hc.numItems; _1ha++) { _1hb = _1hc[_1ha]; if (Number(_1hb.start.ticks) > _1h7 + _1h8 / 2 || Number(_1hb.end.ticks) <= _1h7 + _1h8 / 2 || _1hb.name.indexOf(DEC_NOM) === 0 || !coFilme(_1hb)) continue; if (!_1hd || (_1hb.isSelected() && !_1hd.c.isSelected())) _1hd = { c: _1hb, p: _1h9, x: _1h7, im: _1h8 }; } }
return _1hd;
}
function decDouble(_1he, _1hf) {
var _1hg, _1hh, _1hi, _1hj, _1hk = "", _1hl, _1hm = Number(_1hf.c.inPoint.ticks) - Number(_1hf.c.start.ticks); try { _1hk = String(_1hf.c.projectItem.getMediaPath()); } catch (_1hn) {} if (!_1hk) return false;
for (_1hg = 0; _1hg < _1he.videoTracks.numTracks; _1hg++) { if (_1hg === _1hf.p || _1he.videoTracks[_1hg].isMuted()) continue; _1hi = _1he.videoTracks[_1hg].clips; for (_1hh = 0; _1hh < _1hi.numItems; _1hh++) { _1hj = _1hi[_1hh]; if (Number(_1hj.start.ticks) > _1hf.x + _1hf.im / 2 || Number(_1hj.end.ticks) <= _1hf.x + _1hf.im / 2 || _1hj.disabled || _1hj.name.indexOf(DEC_NOM) === 0) continue; _1hl = ""; try { _1hl = String(_1hj.projectItem.getMediaPath()); } catch (_1ho) {} if (_1hl === _1hk && Math.abs(Number(_1hj.inPoint.ticks) - Number(_1hj.start.ticks) - _1hm) < _1hf.im * 1.5) return true; } }
return false;
}
function decPlan() {
try {
var _1hp = app.project.activeSequence, _1hq, _1hr, _1hs, _1ht, _1hu, _1hv = 1; if (!_1hp) return rtJson({ err: "Ouvre une séquence d'abord." }); _1hq = decSource(_1hp); if (!_1hq) return rtJson({ err: "Mets la tête de lecture sur le plan à découper." }); _1hr = _1hq.c;
if (_1hr.name.indexOf(DEC_COPIE) === 0) return rtJson({ err: "Ce plan est déjà préparé : découpe la personne, puis choisis un effet." });
if (decDouble(_1hp, _1hq)) return rtJson({ err: "Ton plan est déjà dupliqué, pas besoin de ce bouton. Une fois la personne découpée sur la copie du dessus, clique directement sur l'effet." });
try { if (_1hr.projectItem.isSequence()) return rtJson({ err: "C'est une séquence imbriquée : duplique-la toi-même au-dessus (Alt + glisser)." }); } catch (_1hw) {} try { _1hv = _1hr.getSpeed(); } catch (_1hx) {} try { if (_1hr.isSpeedReversed()) _1hv = -1; } catch (_1hy) {}
if (Math.abs(_1hv - 1) > .001) return rtJson({ err: "Ce plan est ralenti, accéléré ou à l'envers : duplique-le toi-même au-dessus (Alt + glisser)." });
for (_1hs = 0; _1hs < _1hr.components.numItems; _1hs++) { _1hu = _1hr.components[_1hs]; for (_1ht = 0; _1ht < _1hu.properties.numItems; _1ht++) if (_1hu.properties[_1ht].isTimeVarying()) return rtJson({ err: "Ce plan a déjà des images clés : duplique-le toi-même au-dessus (Alt + glisser)." }); }
return rtJson({ id: _1hp.sequenceID, x: String(_1hq.x), p: _1hq.p, s: String(_1hr.start.ticks), nom: _1hr.name, fps: RT_TICKS / _1hq.im, reste: Math.round((Number(_1hr.end.ticks) - _1hq.x) / _1hq.im) });
} catch (_1hz) { return rtJson({ err: _1hz.toString() + " (ligne " + _1hz.line + ")" }); }
}
var DEC_COPIE = "À DÉCOUPER · ";
function decPhoto(_1i0, _1i1, _1i2) { try { var _1i3 = app.project.activeSequence; if (!_1i3 || _1i3.sequenceID !== _1i0) return "ERR:La séquence a changé."; return rtSuite(_1i3, Number(_1i1), 1, [_1i2], "png") ? "OK" : "ERR:Premiere n'a pas donné l'image."; } catch (_1i4) { return "ERR:" + _1i4.toString(); } }
function decFixe(_1i5) { return _1i5.matchName === "AE.ADBE Motion" || _1i5.matchName === "AE.ADBE Opacity"; }
function decEffets(_1i6, _1i7, _1i8, _1i9) {
var _1ia = [], _1ib = [], _1ic, _1id, _1ie, _1if, _1ig, _1ih, _1ii, _1ij, _1ik = null; for (_1ic = 0; _1ic < _1i6.components.numItems; _1ic++) if (!decFixe(_1i6.components[_1ic])) _1ia.push(_1i6.components[_1ic]); if (!_1ia.length) return 0;
_1if = coQe(_1i8, _1i7.start.ticks); if (!_1if) return 0;
for (_1ic = _1ia.length - 1; _1ic >= 0; _1ic--) { _1ie = _1i7.components.numItems; _1if.addVideoEffect(qe.project.getVideoEffectByName(_1ia[_1ic].displayName)); if (_1i7.components.numItems !== _1ie + 1) return 0; }
for (_1ic = 0; _1ic < _1i7.components.numItems; _1ic++) if (!decFixe(_1i7.components[_1ic])) _1ib.push(_1i7.components[_1ic]);
for (_1ic = 0; _1ic < _1ia.length; _1ic++) { _1ii = _1ia[_1ic].properties; _1ij = _1ib[_1ic].properties; if (_1ia[_1ic].matchName !== _1ib[_1ic].matchName || _1ii.numItems !== _1ij.numItems) return 0;
for (_1id = 0; _1id < _1ii.numItems; _1id++) try { _1ig = _1ii[_1id].getValue(); _1ih = _1ij[_1id].getValue(); if (String(_1ig) === String(_1ih)) continue; if (typeof _1ig === "number" && Math.abs(_1ig) > 65535) { _1ig = _1ii[_1id].getColorValue(); _1ij[_1id].setColorValue(_1ig[0], _1ig[1], _1ig[2], _1ig[3], false); } else _1ij[_1id].setValue(_1ig, false); _1ik = [_1ij[_1id], _1ig]; } catch (_1il) {} }
if (_1ik && !(_1ik[1] instanceof Array && _1ik[1].length === 4)) try { _1ik[0].setValue(_1ik[1], true); } catch (_1im) {}
return _1ia.length;
}
function decCopie(_1in) {
var _1io = null, _1ip = null;
try {
var _1iq = app.project.activeSequence, _1ir, _1is, _1it, _1iu, _1iv, _1iw, _1ix, _1iy, _1iz, _1j0, _1j1, _1j2, _1j3, _1j4 = app.project.rootItem, _1j5 = null, _1j6, _1j7, _1j8; if (!_1iq || _1iq.sequenceID !== _1in.id) return "ERR:La séquence a changé."; _1ir = decSource(_1iq); if (!_1ir || _1ir.p !== _1in.p || String(_1ir.c.start.ticks) !== _1in.s) return "ERR:Le plan a bougé, recommence."; _1is = _1ir.c; _1it = _1ir.im; _1iu = Number(_1in.x); _1iv = _1iu + _1in.n * _1it;
_1j1 = _1in.p + 1; _1j2 = _1iq.videoTracks.numTracks > _1j1; if (_1j2) { _1j6 = _1iq.videoTracks[_1j1]; if (_1j6.isLocked() || _1j6.isMuted()) _1j2 = false; _1j0 = _1j6.clips; for (_1ix = 0; _1j2 && _1ix < _1j0.numItems; _1ix++) if (Number(_1j0[_1ix].start.ticks) < _1iv - _1it / 2 && Number(_1j0[_1ix].end.ticks) > _1iu + _1it / 2) _1j2 = false; }
if (!_1j2) { _1j3 = _1iq.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _1j1, 0); if (_1iq.videoTracks.numTracks !== _1j3 + 1 || _1iq.videoTracks[_1j1].clips.numItems) return "ERR:Ajoute une piste vidéo juste au-dessus du plan."; }
for (_1ix = 0; _1ix < _1j4.children.numItems; _1ix++) if (_1j4.children[_1ix].name === "RED DECOUPES" && _1j4.children[_1ix].type === 2) _1j5 = _1j4.children[_1ix]; if (!_1j5) _1j5 = _1j4.createBin("RED DECOUPES");
_1iw = Number(_1is.inPoint.ticks) + _1iu - Number(_1is.start.ticks); _1ip = _1is.projectItem.createSubClip(DEC_COPIE + _1is.name, String(_1iw), String(_1iw + _1in.n * _1it), 0, 1, 0); if (!_1ip) return "ERR:Premiere n'a pas pu copier ce plan."; try { _1ip.moveBin(_1j5); } catch (_1ja) {}
_1j6 = _1iq.videoTracks[_1j1]; _1j6.overwriteClip(_1ip, rtT(_1iu)); for (_1ix = 0; _1ix < _1j6.clips.numItems; _1ix++) if (Math.abs(Number(_1j6.clips[_1ix].start.ticks) - _1iu) < _1it / 2) _1io = _1j6.clips[_1ix]; if (!_1io) return "ERR:Copie non posée."; if (Math.abs(Number(_1io.end.ticks) - _1iv) > _1it / 2) _1io.end = rtT(_1iv); _1io.name = DEC_COPIE + _1is.name;
decEffets(_1is, _1io, _1j1, _1iu);
for (_1iy = 0; _1iy < _1is.components.numItems; _1iy++) { _1j7 = _1is.components[_1iy]; if (_1j7.matchName !== "AE.ADBE Motion" && _1j7.matchName !== "AE.ADBE Opacity") continue; _1j8 = null; for (_1iz = 0; _1iz < _1io.components.numItems; _1iz++) if (_1io.components[_1iz].matchName === _1j7.matchName) _1j8 = _1io.components[_1iz]; for (_1iz = 0; _1j8 && _1iz < _1j7.properties.numItems; _1iz++) try { _1j8.properties[_1iz].setValue(_1j7.properties[_1iz].getValue(), true); } catch (_1jb) {} }
try { var _1j9 = _1iq.getSelection(); for (_1ix = 0; _1j9 && _1ix < _1j9.length; _1ix++) _1j9[_1ix].setSelected(false, false); _1io.setSelected(true, true); } catch (_1jc) {}
return "OK:" + _1j1;
} catch (_1jd) { try { if (_1io) _1io.remove(false, false); } catch (_1je) {} return "ERR:" + _1jd.toString() + " (ligne " + _1jd.line + ")"; }
}
function decCopieOte(_1jf, _1jg) { try { var _1jh = app.project.activeSequence, _1ji, _1jj, _1jk; if (!_1jh || _1jh.sequenceID !== _1jf) return "ERR"; _1jk = Number(_1jh.timebase); _1ji = rtParNom(_1jh, [DEC_COPIE]); for (_1jj = 0; _1jj < _1ji.length; _1jj++) if (Math.abs(Number(_1ji[_1jj].c.start.ticks) - Number(_1jg)) < _1jk / 2) _1ji[_1jj].c.remove(false, false); return "OK"; } catch (_1jl) { return "ERR:" + _1jl.toString(); } }
function decAlphaReglage() { var _1jm = rtPreset("png"), _1jn; if (!_1jm) return null; _1jn = new File(String(_1jm).replace("Sequence (", "Sequence with Alpha (")); return _1jn.exists && _1jn.fsName !== _1jm ? _1jn.fsName : null; }
function decImages(_1jo) {
var _1jp = app.project.activeSequence, _1jq, _1jr = [], _1js = [], _1jt = [], _1ju, _1jv, _1jw, _1jx = null, _1jy, _1jz = "OK", _1k0;
try {
if (!_1jp || _1jp.sequenceID !== _1jo.id) return "ERR:La séquence a changé : ferme et rouvre l'effet."; _1k0 = Number(_1jp.timebase); _1jy = Number(_1jo.x) + _1jo.de * _1k0; _1jq = _1jp.videoTracks;
_1jw = _1jq[_1jo.p] ? _1jq[_1jo.p].clips : null; _1jv = false; for (_1ju = 0; _1jw && _1ju < _1jw.numItems; _1ju++) if (String(_1jw[_1ju].start.ticks) === _1jo.s) _1jv = true; if (!_1jv) return "ERR:Le plan découpé a bougé : ferme et rouvre l'effet.";
if (_1jo.alpha) { _1jx = decAlphaReglage(); if (!_1jx) return "ERR:Le réglage d'export PNG avec transparence est introuvable dans ce Premiere."; }
_1jw = decLa(_1jp, _1jy, _1jy + _1jo.nb * _1k0); for (_1ju = 0; _1ju < _1jw.length; _1ju++) if (!rtOff(_1jw[_1ju])) { _1jw[_1ju].disabled = true; _1js.push(_1jw[_1ju]); }
if (_1jo.alpha) for (_1jv = 0; _1jv < _1jq.numTracks; _1jv++) if (_1jv !== _1jo.p && !_1jq[_1jv].isMuted()) { _1jr.push(_1jv); _1jq[_1jv].setMute(1); }
for (_1ju = 0; _1ju < _1jo.nb; _1ju++) _1jt.push(_1jo.f + (_1jo.de + _1ju)); if (!rtSuite(_1jp, _1jy, _1jo.nb, _1jt, "png", false, _1jx)) _1jz = "ERR:Premiere n'a pas donné les images.";
} catch (_1k1) { _1jz = "ERR:" + _1k1.toString() + " (ligne " + _1k1.line + ")"; }
for (_1ju = 0; _1ju < _1jr.length; _1ju++) try { _1jq[_1jr[_1ju]].setMute(0); } catch (_1k2) {}
for (_1ju = 0; _1ju < _1js.length; _1ju++) try { _1js[_1ju].disabled = false; } catch (_1k3) {}
return _1jz;
}
function decSur(_1k4, _1k5) { var _1k6 = Number(_1k4.timebase), _1k7, _1k8, _1k9, _1ka; for (_1k7 = _1k4.videoTracks.numTracks - 1; _1k7 >= 0; _1k7--) { if (_1k4.videoTracks[_1k7].isMuted()) continue; _1ka = _1k4.videoTracks[_1k7].clips; for (_1k8 = 0; _1k8 < _1ka.numItems; _1k8++) { _1k9 = _1ka[_1k8]; if (Number(_1k9.start.ticks) > _1k5 + _1k6 / 2 || Number(_1k9.end.ticks) <= _1k5 + _1k6 / 2 || _1k9.name.indexOf(DEC_NOM) === 0 || !coFilme(_1k9)) continue; return { c: _1k9, p: _1k7 }; } } return null; }
function decCoupe() {
try {
var _1kb = app.project.activeSequence, _1kc, _1kd, _1ke, _1kf, _1kg, _1kh, _1ki = [], _1kj, _1kk, _1kl = "", _1km = 0; if (!_1kb) return rtJson({ err: "Ouvre une séquence d'abord." }); _1kc = Number(_1kb.timebase); _1kd = Math.floor(Number(_1kb.getPlayerPosition().ticks) / _1kc + .01) * _1kc;
for (_1ke = 0; _1ke < _1kb.videoTracks.numTracks; _1ke++) { _1kg = _1kb.videoTracks[_1ke].clips; for (_1kf = 0; _1kf < _1kg.numItems; _1kf++) { _1kh = Number(_1kg[_1kf].start.ticks); if (Math.abs(_1kh - _1kd) < 12.5 * _1kc && _1kg[_1kf].name.indexOf(DEC_NOM) !== 0) _1ki.push(_1kh); } } _1ki.sort(function (_1kn, _1ko) { return Math.abs(_1kn - _1kd) - Math.abs(_1ko - _1kd); });
for (_1kf = 0; _1kf < _1ki.length; _1kf++) { _1kj = decSur(_1kb, _1ki[_1kf] - _1kc); _1kk = decSur(_1kb, _1ki[_1kf]); if (_1kj && _1kk && Math.abs(Number(_1kj.c.end.ticks) - _1ki[_1kf]) < _1kc / 2 && Math.abs(Number(_1kk.c.start.ticks) - _1ki[_1kf]) < _1kc / 2) break; }
if (_1kf >= _1ki.length) return rtJson({ err: "Mets la tête de lecture sur la coupe entre tes deux plans découpés (les deux copies découpées doivent se toucher)." });
try { _1kl = new File(rtChemin(app.project.path)).parent.fsName; } catch (_1kp) {} try { _1km = Number(_1kb.getSettings().workingColorSpace.transferCharacteristic); } catch (_1kq) {}
return rtJson({ id: _1kb.sequenceID, w: Number(_1kb.frameSizeHorizontal), h: Number(_1kb.frameSizeVertical), im: _1kc, fps: RT_TICKS / _1kc, k: String(_1ki[_1kf]), p: _1kj.p, s: String(_1kj.c.start.ticks), nom: _1kj.c.name, p2: _1kk.p, s2: String(_1kk.c.start.ticks), nom2: _1kk.c.name, av: Math.round((_1ki[_1kf] - Number(_1kj.c.start.ticks)) / _1kc), ap: Math.round((Number(_1kk.c.end.ticks) - _1ki[_1kf]) / _1kc), dossier: _1kl, hdr: _1km === 16 || _1km === 18 });
} catch (_1kr) { return rtJson({ err: _1kr.toString() + " (ligne " + _1kr.line + ")" }); }
}
function decFondInfo() {
try {
var _1ks = app.project.activeSequence, _1kt, _1ku = 0; if (!_1ks) return rtJson({ err: "Ouvre une séquence d'abord." }); _1kt = decSource(_1ks); if (!_1kt) return rtJson({ err: "Mets la tête de lecture sur le plan qui servira de décor." });
try { _1ku = Number(_1ks.getSettings().workingColorSpace.transferCharacteristic); } catch (_1kv) {}
return rtJson({ id: _1ks.sequenceID, x: String(_1kt.x), s: String(_1kt.c.start.ticks), nom: _1kt.c.name, fps: RT_TICKS / _1kt.im, w: Number(_1ks.frameSizeHorizontal), h: Number(_1ks.frameSizeVertical), reste: Math.round((Number(_1kt.c.end.ticks) - _1kt.x) / _1kt.im), hdr: _1ku === 16 || _1ku === 18 });
} catch (_1kw) { return rtJson({ err: _1kw.toString() + " (ligne " + _1kw.line + ")" }); }
}
function decFondPrend(_1kx) {
var _1ky = [], _1kz, _1l0, _1l1 = [], _1l2 = "OK", _1l3, _1l4, _1l5;
try {
_1l3 = app.project.activeSequence; if (!_1l3 || _1l3.sequenceID !== _1kx.id) return "ERR:La séquence a changé, recommence."; _1l5 = Number(_1l3.timebase); _1l4 = Number(_1kx.x) + _1kx.de * _1l5;
_1l0 = decLa(_1l3, _1l4, _1l4 + _1kx.nb * _1l5); for (_1kz = 0; _1kz < _1l0.length; _1kz++) if (!rtOff(_1l0[_1kz])) { _1l0[_1kz].disabled = true; _1ky.push(_1l0[_1kz]); }
for (_1kz = 0; _1kz < _1kx.nb; _1kz++) _1l1.push(_1kx.f + (_1kx.de + _1kz)); if (!rtSuite(_1l3, _1l4, _1kx.nb, _1l1, "jpg")) _1l2 = "ERR:Premiere n'a pas donné les images de ce plan.";
} catch (_1l6) { _1l2 = "ERR:" + _1l6.toString() + " (ligne " + _1l6.line + ")"; }
for (_1kz = 0; _1kz < _1ky.length; _1kz++) try { _1ky[_1kz].disabled = false; } catch (_1l7) {}
return _1l2;
}
function decRevient(_1l8, _1l9) { try { if (!app.project.activeSequence || app.project.activeSequence.sequenceID !== _1l8) app.project.openSequence(_1l8); var _1la = app.project.activeSequence; if (!_1la || _1la.sequenceID !== _1l8) return "ERR:Rouvre la séquence du plan découpé."; _1la.setPlayerPosition(String(_1l9)); return "OK"; } catch (_1lb) { return "ERR:" + _1lb.toString(); } }
var CAL_NOM = "FISHEYE · à étirer";
function calPose(_1lc) {
var _1ld = null;
try {
var _1le = app.project.activeSequence, _1lf, _1lg, _1lh, _1li, _1lj, _1lk, _1ll, _1lm, _1ln, _1lo = null, _1lp, _1lq, _1lr, _1ls, _1lt, _1lu, _1lv, _1lw = 0; if (!_1le) return "ERR:Ouvre une séquence d'abord."; _1lf = Number(_1le.timebase); _1lt = Number(_1le.frameSizeHorizontal); _1lu = Number(_1le.frameSizeVertical); _1ll = rtModele(_1le); if (!_1ll) return "ERR:Calque modèle absent.";
_1lg = Math.floor(Number(_1le.getPlayerPosition().ticks) / _1lf + .01) * _1lf; for (_1li = 0; _1li < _1le.videoTracks.numTracks; _1li++) for (_1lj = 0; _1lj < _1le.videoTracks[_1li].clips.numItems; _1lj++) _1lw = Math.max(_1lw, Number(_1le.videoTracks[_1li].clips[_1lj].end.ticks));
if (_1lw <= _1lg + _1lf / 2) return "ERR:Mets la tête de lecture sur la vidéo."; _1lh = Math.min(_1lw, _1lg + Math.round(_1lc.sec * RT_TICKS / _1lf) * _1lf); _1lm = d3Pistes(_1le, _1lg, _1lh, 1); if (!_1lm) return "ERR:Ajoute une piste vidéo libre au-dessus."; _1ln = _1le.videoTracks[_1lm[0]];
_1ll.setInPoint(RT_REPERE + 60, 4); _1ll.setOutPoint(RT_REPERE + 60 + (_1lh - _1lg) / RT_TICKS, 4); _1ln.overwriteClip(_1ll, rtT(_1lg)); for (_1li = 0; _1li < _1ln.clips.numItems; _1li++) if (Math.abs(Number(_1ln.clips[_1li].start.ticks) - _1lg) < _1lf / 2) _1ld = _1ln.clips[_1li]; if (!_1ld) return "ERR:Calque non posé."; if (Math.abs(Number(_1ld.end.ticks) - _1lh) > _1lf / 2) _1ld.end = rtT(_1lh); _1ld.name = CAL_NOM;
app.enableQE(); _1lp = qe.project.getActiveSequence().getVideoTrackAt(_1lm[0]); for (_1lk = 0; _1lk < _1lp.numItems; _1lk++) { _1li = _1lp.getItemAt(_1lk); if (_1li && _1li.type === "Clip" && String(_1li.start.ticks) === String(_1ld.start.ticks)) _1lo = _1li; } if (!_1lo) { _1ld.remove(false, false); return "ERR:Calque introuvable."; }
for (_1lk = 0; _1lk < _1lc.fx.length; _1lk++) {
_1lr = _1ld.components.numItems; for (_1lj = 0; _1lj < _1lc.fx[_1lk].n.length && _1ld.components.numItems === _1lr; _1lj++) try { _1lq = qe.project.getVideoEffectByName(_1lc.fx[_1lk].n[_1lj]); if (_1lq) _1lo.addVideoEffect(_1lq); } catch (_1m1) {}
_1ls = _1ld.components.numItems === _1lr + 1 ? _1ld.components[2] : null; if (!_1ls || _1ls.matchName !== _1lc.fx[_1lk].m) { if (_1lc.fx[_1lk].plus) { if (_1ls) { _1ld.remove(false, false); return "ERR:Effet inattendu : " + _1ls.matchName; } continue; } _1ld.remove(false, false); return "ERR:Effet absent de ce Premiere : " + _1lc.fx[_1lk].n[0]; }
_1lv = _1lc.fx[_1lk].v; for (_1lj = 0; _1lj < _1lv.length; _1lj++) if (_1lv[_1lj][1] === "noir") _1ls.properties[_1lv[_1lj][0]].setColorValue(255, 0, 0, 0, false); else _1ls.properties[_1lv[_1lj][0]].setValue(_1lv[_1lj][1], _1lj === _1lv.length - 1);
_1lv = _1lc.fx[_1lk].cles || []; for (_1lj = 0; _1lj < _1lv.length; _1lj++) { var _1lx = _1ls.properties[_1lv[_1lj][0]], _1ly, _1lz; _1lx.setTimeVarying(true); for (_1ly = 0; _1ly < _1lv[_1lj][1].length; _1ly++) { _1lz = new Time(); _1lz.seconds = _1ld.inPoint.seconds + _1lv[_1lj][1][_1ly][0]; _1lx.addKey(_1lz); _1lx.setValueAtKey(_1lz, _1lv[_1lj][1][_1ly][1], false); } }
}
try { var _1m0 = _1le.getSelection(); for (_1li = 0; _1m0 && _1li < _1m0.length; _1li++) _1m0[_1li].setSelected(false, false); _1ld.setSelected(true, true); } catch (_1m2) {}
return "OK:" + _1lm[0] + "/" + Math.round((_1lh - _1lg) / _1lf);
} catch (_1m3) { try { if (_1ld) _1ld.remove(false, false); } catch (_1m4) {} return "ERR:" + _1m3.toString() + " (ligne " + _1m3.line + ")"; }
}
function decPose(_1m5) {
var _1m6 = null;
try {
var _1m7 = app.project.activeSequence, _1m8, _1m9, _1ma, _1mb, _1mc, _1md, _1me, _1mf; if (!_1m7 || _1m7.sequenceID !== _1m5.id) return "ERR:La séquence a changé."; _1m8 = Number(_1m7.timebase); _1m9 = Number(_1m5.x); _1ma = _1m9 + _1m5.n * _1m8;
_1me = poItem(_1m5.f, true, RT_TICKS / _1m8); if (!_1me) return "ERR:Images introuvables."; try { _1me.setOverrideColorSpace(_1m7.getSettings().workingColorSpace); } catch (_1mg) {}
_1mf = decLa(_1m7, _1m9, _1ma); for (_1mb = 0; _1mb < _1mf.length; _1mb++) _1mf[_1mb].remove(false, false); _1md = d3Pistes(_1m7, _1m9, _1ma, 1); if (!_1md) return "ERR:Ajoute une piste vidéo libre au-dessus."; _1mc = _1m7.videoTracks[_1md[0]];
_1me.setInPoint(0, 4); _1me.setOutPoint((_1m5.n - .25) * _1m8 / RT_TICKS, 4); _1mc.overwriteClip(_1me, rtT(_1m9)); for (_1mb = 0; _1mb < _1mc.clips.numItems; _1mb++) if (Math.abs(Number(_1mc.clips[_1mb].start.ticks) - _1m9) < _1m8 / 2) _1m6 = _1mc.clips[_1mb]; if (!_1m6) return "ERR:Effet non posé.";
_1m6.end = rtT(_1ma); if (Math.abs(Number(_1m6.end.ticks) - _1ma) > _1m8 / 2) { _1m6.remove(false, false); return "ERR:Longueur refusée par Premiere."; } _1m6.name = DEC_NOM + _1m5.nom; return "OK:" + _1md[0];
} catch (_1mh) { try { if (_1m6) _1m6.remove(false, false); } catch (_1mi) {} return "ERR:" + _1mh.toString() + " (ligne " + _1mh.line + ")"; }
}
function decEnleve() { try { var _1mj = app.project.activeSequence, _1mk, _1ml, _1mm, _1mn; if (!_1mj) return "ERR:Ouvre une séquence d'abord."; _1ml = Number(_1mj.timebase); _1mk = Number(_1mj.getPlayerPosition().ticks); _1mm = decLa(_1mj, _1mk, _1mk + _1ml); for (_1mn = 0; _1mn < _1mm.length; _1mn++) _1mm[_1mn].remove(false, true); return "OK:" + _1mm.length; } catch (_1mo) { return "ERR:" + _1mo.toString(); } }
function mirInfo() {
try {
var _1mp = [], _1mq = ""; try { _1mq = new File(rtChemin(app.project.path)).parent.fsName; } catch (_1ms) {}
function _1mr(_1mt) { for (var _1mu = 0; _1mu < _1mt.children.numItems; _1mu++) { var _1mv = _1mt.children[_1mu]; if (_1mv.type === 2) _1mr(_1mv); else if (_1mv.type === 1) try { var _1mw = _1mv.getMediaPath(); if (_1mw && _1mp.length < 5000) _1mp.push(rtChemin(_1mw)); } catch (_1mx) {} } }
_1mr(app.project.rootItem); return rtJson({ dossier: _1mq, medias: _1mp });
} catch (_1my) { return rtJson({ err: _1my.toString() }); }
}
function mirImporte(_1mz) {
try {
var _1n0 = app.project.rootItem, _1n1 = null, _1n2, _1n3 = {}, _1n4 = null, _1n5 = app.project.sequences, _1n6 = 0; for (_1n2 = 0; _1n2 < _1n5.numSequences; _1n2++) _1n3[_1n5[_1n2].sequenceID] = 1;
for (_1n2 = 0; _1n2 < _1n0.children.numItems; _1n2++) if (_1n0.children[_1n2].name === "MIROIR" && _1n0.children[_1n2].type === 2) _1n1 = _1n0.children[_1n2]; if (!_1n1) _1n1 = _1n0.createBin("MIROIR");
app.project.importFiles([new File(_1mz).fsName], true, _1n1, false); _1n5 = app.project.sequences; for (_1n2 = 0; _1n2 < _1n5.numSequences; _1n2++) if (!_1n3[_1n5[_1n2].sequenceID]) _1n4 = _1n5[_1n2];
if (!_1n4) return "ERR:Premiere n'a pas créé la séquence."; app.project.openSequence(_1n4.sequenceID); var _1n7 = 0, _1n8, _1n9;
for (_1n8 = 0; _1n8 < _1n4.videoTracks.numTracks; _1n8++) for (_1n9 = 0; _1n9 < _1n4.videoTracks[_1n8].clips.numItems; _1n9++) { _1n7++; try { if (_1n4.videoTracks[_1n8].clips[_1n9].projectItem.isOffline()) _1n6++; } catch (_1na) {} }
return "OK:" + _1n7 + "/" + _1n6 + "/" + _1n4.name;
} catch (_1nb) { return "ERR:" + _1nb.toString() + " (ligne " + _1nb.line + ")"; }
}
function mirDuree(_1nc) { var _1nd; try { _1nd = /"Column\.Intrinsic\.MediaDuration"[^}]*?"ColumnValue":"(\d+)"/.exec(String(_1nc.getProjectColumnsMetadata())); } catch (_1ne) {} return _1nd ? Number(_1nd[1]) / RT_TICKS : 0; }
function mirFilm(_1nf) { return /\.(mp4|mov|m4v|mxf|mts|m2ts|avi|braw|r3d|webm|mpg|mpeg|3gp|insv)$/i.test(_1nf); }
function mirSequence(_1ng) {
try {
var _1nh = app.project.activeSequence, _1ni = [], _1nj = [], _1nk = [], _1nl = [], _1nm = { effets: 0, textes: 0, images: 0, sequences: 0, absents: 0, inverses: 0 }, _1nn = {}, _1no = {}, _1np = {}, _1nq, _1nr, _1ns, _1nt, _1nu, _1nv = [], _1nw = 0; if (!_1nh) return "ERR:Ouvre d'abord une séquence.";
function _1nx(_1nz, _1o0) {
var _1o1 = rtChemin(_1o0).toLowerCase(), _1o2, _1o3, _1o4 = 1; if (_1no[_1o1] !== undefined) return _1no[_1o1]; _1o2 = rtChemin(_1o0).replace(/\\/g, "/").split("/"); _1o3 = _1o2[_1o2.length - 1].replace(/\.[^.]*$/, "").replace(/[\/\\:*?"<>|#%&]/g, "_"); _1nt = _1o3; while (_1np[_1nt.toLowerCase()]) _1nt = _1o3 + " (" + (++_1o4) + ")"; _1np[_1nt.toLowerCase()] = 1;
_1nj.push({ nom: _1nt, chemin: rtChemin(_1o0), id: String(_1nz.nodeId), duree: mirDuree(_1nz), dossier: _1o2.length > 1 ? _1o2[_1o2.length - 2] : "" }); return _1no[_1o1] = _1nj.length - 1;
}
for (_1nq = 0; _1nq < _1nh.videoTracks.numTracks; _1nq++) for (_1nr = 0; _1nr < _1nh.videoTracks[_1nq].clips.numItems; _1nr++) {
_1ns = _1nh.videoTracks[_1nq].clips[_1nr]; if (lumEst(_1ns) || poEst(_1ns) || d3Est(_1ns) || rtEstRed(_1ns) || rtAdj(_1ns)) { _1nm.effets++; continue; } try { if (_1ns.projectItem && _1ns.projectItem.isSequence()) { _1nm.sequences++; continue; } } catch (_1o5) {}
_1nu = expMedia(_1ns); if (!_1nu) { if (expTexte(_1ns)) _1nm.textes++; else _1nm.images++; continue; } if (!mirFilm(_1nu)) { _1nm.images++; continue; } try { if (_1ns.projectItem.isOffline()) { _1nm.absents++; continue; } } catch (_1o6) {}
var _1ny = 1; try { _1ny = Math.abs(Number(_1ns.getSpeed())) || 1; if (_1ns.isSpeedReversed()) _1nm.inverses++; } catch (_1o7) {}
_1nk.push({ m: _1nx(_1ns.projectItem, _1nu), p: _1nq + 1, d: _1ns.start.seconds, f: _1ns.end.seconds, e: _1ns.inPoint.seconds * _1ny, v: Math.round(_1ny * 10000) / 100, x: rtOff(_1ns) || _1nh.videoTracks[_1nq].isMuted() ? 1 : 0 });
}
if (_1ng) (function _1o8(_1o9) { for (var _1oa = 0; _1oa < _1o9.children.numItems; _1oa++) { var _1ob = _1o9.children[_1oa], _1oc; if (_1ob.type === 2) { _1o8(_1ob); continue; } if (_1ob.type !== 1) continue; try { if (_1ob.isSequence() || _1ob.isOffline()) continue; _1oc = _1ob.getMediaPath(); if (_1oc && mirFilm(_1oc) && !/[\/\\](OVERLAYS RED|POUSSIERE RED|PROXIES|PROXY|OBJETS 3D RED)[\/\\]/i.test(_1oc) && !/^RED /.test(_1o9.name) && _1nj.length < 400) _1nx(_1ob, _1oc); } catch (_1od) {} } })(app.project.rootItem);
for (_1nq = 0; _1nq < _1nh.audioTracks.numTracks; _1nq++) if (!_1nh.audioTracks[_1nq].isMuted()) for (_1nr = 0; _1nr < _1nh.audioTracks[_1nq].clips.numItems; _1nr++) { _1ns = _1nh.audioTracks[_1nq].clips[_1nr]; if (rtOff(_1ns)) continue; _1nu = expMedia(_1ns); if (_1nu && !mirFilm(_1nu) && _1ns.start.seconds < .001 && _1ns.inPoint.seconds < .001) { _1nu = rtChemin(_1nu); for (_1nt = 0; _1nt < _1nv.length; _1nt++) if (_1nv[_1nt] === _1nu) break; if (_1nt === _1nv.length) _1nv.push(_1nu); } else _1nw++; }
try { _1nu = _1nh.markers.getFirstMarker(); while (_1nu && _1nl.length < 3000) { _1nl.push([_1nu.start.seconds, _1nu.name]); _1nu = _1nh.markers.getNextMarker(_1nu); } } catch (_1oe) {}
return rtJson({ id: _1nh.sequenceID, projet: String(app.project.name).replace(/\.prproj$/i, ""), nom: _1nh.name, w: Number(_1nh.frameSizeHorizontal), h: Number(_1nh.frameSizeVertical), fps: RT_TICKS / Number(_1nh.timebase), fin: Number(_1nh.end) / RT_TICKS, M: _1nj, C: _1nk, K: _1nl, X: _1nm, musique: _1nv.length === 1 && !_1nw ? _1nv[0] : "" });
} catch (_1of) { return "ERR:" + _1of.toString() + " (ligne " + _1of.line + ")"; }
}
function mirPresets(_1og) {
var _1oh = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""), _1oi = [_1oh + "/MediaIO", _1oh + "/Contents/MediaIO", _1oh.replace(/\/[^\/]*$/, "") + "/MediaIO", _1oh.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"], _1oj, _1ok, _1ol; for (_1ok = 0; _1ok < _1og.length; _1ok++) for (_1oj = 0; _1oj < _1oi.length; _1oj++) { _1ol = new File(_1oi[_1oj] + "/systempresets/" + _1og[_1ok]); if (_1ol.exists) return _1ol; } return null;
}
function mirSon(_1om, _1on) {
var _1oo = app.project.activeSequence, _1op = mirPresets(["3F3F3F3F_57415645/Waveform Audio 48kHz 16-bit.epr"]), _1oq, _1or; if (!_1oo || _1oo.sequenceID !== _1om) return "ERR:La séquence a changé, recommence."; if (!_1op) return "ERR:Réglage du son introuvable dans ce Premiere.";
try { _1or = new File(_1on); _1oq = _1oo.exportAsMediaDirect(_1or.fsName, _1op.fsName, 0); _1or = new File(_1or.fsName); return _1or.exists && _1or.length > 1000 ? "OK:" + _1or.length : "ERR:Le son n'est pas sorti (" + _1oq + ")."; } catch (_1os) { return "ERR:" + _1os.toString(); }
}
function mirTailles(_1ot) { var _1ou = [], _1ov, _1ow; for (_1ov = 0; _1ov < _1ot.length; _1ov++) { _1ow = new File(_1ot[_1ov]); _1ou.push(_1ow.exists ? _1ow.length : 0); } return rtJson(_1ou); }
function mirRange(_1ox, _1oy) { try { var _1oz = new File(_1ox), _1p0 = new File(_1oy), _1p1 = _1oz.length; if (_1p0.exists) _1p0.remove(); if (!_1oz.copy(_1p0.fsName)) return "ERR:Copie vers ECHANGE-RED impossible : " + _1oz.error; _1p0 = new File(_1p0.fsName); if (_1p0.length !== _1p1) return "ERR:Copie incomplète : disque plein ?"; _1oz.remove(); return "OK"; } catch (_1p2) { return "ERR:" + _1p2.toString(); } }
function mirCopie(_1p3, _1p4, _1p5) {
var _1p6 = app.project.activeSequence, _1p7 = null, _1p8 = null, _1p9, _1pa = {}, _1pb = app.project.sequences, _1pc = "ERR:Copie impossible.", _1pd, _1pe, _1pf, _1pg, _1ph, _1pi, _1pj, _1pk, _1pl, _1pm = false; if (!_1p6 || _1p6.sequenceID !== _1p3) return "ERR:La séquence a changé, recommence.";
(function _1po(_1pp) { for (var _1pq = 0; _1pq < _1pp.children.numItems && !_1p7; _1pq++) { var _1pr = _1pp.children[_1pq]; if (_1pr.type === 2) _1po(_1pr); else if (String(_1pr.nodeId) === _1p4) _1p7 = _1pr; } })(app.project.rootItem); if (!_1p7) return "ERR:Rush introuvable dans le projet.";
try {
_1pk = _1p7.getInPoint(); _1pl = _1p7.getOutPoint(); _1pg = mirDuree(_1p7); if (_1pg && (_1pk.seconds > .001 || _1pl.seconds < _1pg - .05)) { _1pm = true; _1p7.clearInPoint(); _1p7.clearOutPoint(); }
for (_1p9 = 0; _1p9 < _1pb.numSequences; _1p9++) _1pa[_1pb[_1p9].sequenceID] = 1; app.project.createNewSequenceFromClips("RED_TMP", [_1p7], app.project.rootItem); _1pb = app.project.sequences; for (_1p9 = 0; _1p9 < _1pb.numSequences; _1p9++) if (!_1pa[_1pb[_1p9].sequenceID]) _1p8 = _1pb[_1p9]; if (!_1p8) throw new Error("séquence provisoire non créée");
_1pi = Number(_1p8.frameSizeHorizontal); _1pj = Number(_1p8.frameSizeVertical); _1ph = Math.min(1, 432 / Math.min(_1pi, _1pj)); _1pe = mirPresets(["4E49434B_48323634/High Quality 720 HD.epr", "4E49434B_48323634/YouTube 720p HD.epr", "4E49434B_48323634/Vimeo 720p HD.epr"]); if (!_1pe) throw new Error("réglage de base introuvable dans ce Premiere");
_1pe.encoding = "UTF-8"; _1pe.open("r"); _1pf = _1pe.read(); _1pe.close();
function _1pn(_1ps, _1pt) { var _1pu = _1pf.indexOf(">" + _1ps + "<"), _1pv = _1pf.lastIndexOf("<ExporterParam ", _1pu), _1pw = _1pf.indexOf("</ExporterParam>", _1pu), _1px = _1pu < 0 ? -1 : _1pf.indexOf("<ParamValue>", _1pv); if (_1px < 0 || _1px > _1pw) throw new Error("réglage " + _1ps); _1pf = _1pf.substring(0, _1px + 12) + _1pt + _1pf.substring(_1pf.indexOf("</ParamValue>", _1px)); }
_1pn("ADBEVideoWidth", Math.round(_1pi * _1ph / 2) * 2); _1pn("ADBEVideoHeight", Math.round(_1pj * _1ph / 2) * 2); _1pn("ADBEVideoFPS", String(_1p8.timebase)); _1pn("ADBEVideoTargetBitrate", "2."); try { _1pn("ADBEVideoMaxBitrate", "3."); } catch (_1py) {}
_1pg = new File(Folder.temp.fsName + "/red-miroir-copie.epr"); _1pg.encoding = "UTF-8"; _1pg.open("w"); _1pg.write(_1pf); _1pg.close(); _1pd = new File(_1p5); if (_1pd.exists) _1pd.remove();
_1pc = _1p8.exportAsMediaDirect(_1pd.fsName, _1pg.fsName, 0); _1pd = new File(_1pd.fsName); _1pc = _1pd.exists && _1pd.length > 1000 ? "OK:" + rtJson({ o: _1pd.length, w: _1pi, h: _1pj, fps: RT_TICKS / Number(_1p8.timebase), son: _1p8.audioTracks.numTracks && _1p8.audioTracks[0].clips.numItems ? 1 : 0 }) : "ERR:Export refusé par Premiere (" + _1pc + ").";
} catch (_1pz) { _1pc = "ERR:" + _1pz.toString() + " (ligne " + _1pz.line + ")"; }
try { if (_1p8) app.project.deleteSequence(_1p8); } catch (_1q0) {} try { if (_1pm) { _1p7.setInPoint(_1pk.seconds, 4); _1p7.setOutPoint(_1pl.seconds, 4); } } catch (_1q1) {} try { app.project.openSequence(_1p3); } catch (_1q2) {}
return _1pc;
}
var SIL_NOM = "SILHOUETTE · ";
function silChoisi(_1q3) {
var _1q4 = Number(_1q3.getPlayerPosition().ticks), _1q5, _1q6, _1q7, _1q8 = [], _1q9 = []; for (_1q5 = 0; _1q5 < _1q3.videoTracks.numTracks; _1q5++) for (_1q6 = 0; _1q6 < _1q3.videoTracks[_1q5].clips.numItems; _1q6++) { _1q7 = _1q3.videoTracks[_1q5].clips[_1q6]; if (Number(_1q7.start.ticks) > _1q4 || Number(_1q7.end.ticks) <= _1q4 || !coFilme(_1q7)) continue; _1q8.push({ c: _1q7, p: _1q5 }); if (_1q7.isSelected()) _1q9.push({ c: _1q7, p: _1q5 }); }
if (_1q9.length === 1 && _1q9[0].p > 0) return _1q9[0]; return _1q8.length > 1 ? _1q8[_1q8.length - 1] : null;
}
function silLa(_1qa, _1qb) { var _1qc = rtParNom(_1qa, [SIL_NOM]), _1qd, _1qe = []; for (_1qd = 0; _1qd < _1qc.length; _1qd++) if (Number(_1qc[_1qd].c.start.ticks) <= _1qb && Number(_1qc[_1qd].c.end.ticks) > _1qb) _1qe.push(_1qc[_1qd].c); return _1qe; }
function silEnleve() { try { var _1qf = app.project.activeSequence, _1qg, _1qh; if (!_1qf) return "ERR:Ouvre une séquence d'abord."; _1qg = silLa(_1qf, Number(_1qf.getPlayerPosition().ticks)); for (_1qh = _1qg.length - 1; _1qh >= 0; _1qh--) _1qg[_1qh].remove(false, false); return "OK:" + _1qg.length; } catch (_1qi) { return "ERR:" + _1qi.toString(); } }
function silDecoupe(_1qj, _1qk) {
var _1ql = "", _1qm, _1qn = app.project.rootItem, _1qo = null, _1qp, _1qq, _1qr = [], _1qs = [], _1qt = Number(_1qj.getInPoint()), _1qu = Number(_1qj.getOutPoint()), _1qv; try { _1ql = String(_1qk.c.nodeId); } catch (_1qw) {}
_1qm = "RED DECOUPE " + _1ql + " " + Math.round(_1qk.c.start.seconds * 100) + "-" + Math.round(_1qk.c.end.seconds * 100);
for (_1qp = 0; _1qp < _1qn.children.numItems; _1qp++) if (_1qn.children[_1qp].name === "RED SILHOUETTES" && _1qn.children[_1qp].type === 2) _1qo = _1qn.children[_1qp]; if (!_1qo) _1qo = _1qn.createBin("RED SILHOUETTES");
try {
for (_1qq = 0; _1qq < _1qj.videoTracks.numTracks; _1qq++) { _1qr.push(_1qj.videoTracks[_1qq].isTargeted()); _1qj.videoTracks[_1qq].setTargeted(_1qq === _1qk.p, true); } for (_1qq = 0; _1qq < _1qj.audioTracks.numTracks; _1qq++) { _1qs.push(_1qj.audioTracks[_1qq].isTargeted()); _1qj.audioTracks[_1qq].setTargeted(false, true); }
_1qj.setInPoint(rtPile(_1qk.c.start.seconds)); _1qj.setOutPoint(rtPile(_1qk.c.end.seconds)); _1qv = _1qj.createSubsequence(false);
} finally {
for (_1qq = 0; _1qq < _1qr.length; _1qq++) _1qj.videoTracks[_1qq].setTargeted(_1qr[_1qq], true); for (_1qq = 0; _1qq < _1qs.length; _1qq++) _1qj.audioTracks[_1qq].setTargeted(_1qs[_1qq], true); _1qj.setInPoint(_1qt > 0 ? rtPile(_1qt) : _1qt); _1qj.setOutPoint(_1qu > 0 ? rtPile(_1qu) : _1qu);
}
if (_1qv) for (_1qq = 0; _1qq < _1qv.videoTracks.numTracks; _1qq++) if (_1qv.videoTracks[_1qq].clips.numItems && _1qv.videoTracks[_1qq].isMuted()) _1qv.videoTracks[_1qq].setMute(0);
if (!_1qv || !_1qv.projectItem) throw new Error("Premiere n'a pas pu isoler le plan découpé"); _1qv.name = _1qm; try { _1qv.projectItem.moveBin(_1qo); } catch (_1qx) {} return _1qv.projectItem;
}
function silPistes(_1qy, _1qz, _1r0, _1r1) {
var _1r2 = Number(_1qy.timebase), _1r3, _1r4, _1r5, _1r6 = _1qy.videoTracks.numTracks > _1qz + 3, _1r7 = _1qy.videoTracks.numTracks;
for (_1r3 = _1qz + 1; _1r6 && _1r3 <= _1qz + 3; _1r3++) { if (_1qy.videoTracks[_1r3].isLocked() || _1qy.videoTracks[_1r3].isMuted()) _1r6 = false; _1r5 = _1qy.videoTracks[_1r3].clips; for (_1r4 = 0; _1r6 && _1r4 < _1r5.numItems; _1r4++) if (Number(_1r5[_1r4].start.ticks) < _1r1 - _1r2 / 2 && Number(_1r5[_1r4].end.ticks) > _1r0 + _1r2 / 2) _1r6 = false; }
if (!_1r6) { app.enableQE(); qe.project.getActiveSequence().addTracks(3, _1qz + 1, 0); if (_1qy.videoTracks.numTracks !== _1r7 + 3) return null; for (_1r3 = _1qz + 1; _1r3 <= _1qz + 3; _1r3++) if (_1qy.videoTracks[_1r3].clips.numItems) return null; }
return [_1qz + 1, _1qz + 2, _1qz + 3];
}
function silSons(_1r8, _1r9, _1ra) {
var _1rb, _1rc, _1rd; for (_1rb = 0; _1rb < _1ra.length; _1rb++) _1r9.getAudioTrackAt(_1rb).setLock(_1ra[_1rb]);
for (_1rb = _1r8.audioTracks.numTracks - 1; _1rb >= _1ra.length; _1rb--) { _1rd = _1r8.audioTracks[_1rb].clips; for (_1rc = _1rd.numItems - 1; _1rc >= 0; _1rc--) if (_1rd[_1rc].name.indexOf("RED DECOUPE") === 0 || _1rd[_1rc].name.indexOf(SIL_NOM) === 0) _1rd[_1rc].remove(false, false); if (!_1rd.numItems) _1r9.removeAudioTrack(_1rb); }
}
function silPose(_1re) {
var _1rf = [], _1rg = app.project.activeSequence, _1rh, _1ri, _1rj, _1rk, _1rl, _1rm, _1rn, _1ro, _1rp, _1rq, _1rr, _1rs, _1rt, _1ru = [], _1rv, _1rw = 0;
try {
if (!_1rg || _1rg.sequenceID !== _1re.id) return "ERR:La séquence a changé."; _1rh = Number(_1rg.timebase); _1ri = Number(_1rg.getPlayerPosition().ticks); _1ri = Math.round(_1ri / _1rh) * _1rh; _1rj = silChoisi(_1rg); if (!_1rj) return "ERR:plan";
if (!coEffet(["Teinte", "Tint"]) || !coEffet(["Flou accéléré", "Fast Blur"])) return "ERR:Effet Teinte ou Flou accéléré absent de ce Premiere.";
_1rr = _1ri; _1rs = Math.min(_1rr + _1re.n * _1rh, Number(_1rj.c.end.ticks)); _1rq = Math.round((_1rs - _1rr) / _1rh); if (_1rq < 3) return "ERR:Trop près de la fin du plan découpé : recule un peu la tête de lecture."; _1rt = (_1rr - Number(_1rj.c.start.ticks)) / RT_TICKS;
_1rl = silLa(_1rg, _1ri); _1rk = silDecoupe(_1rg, _1rj); for (_1rn = _1rl.length - 1; _1rn >= 0; _1rn--) _1rl[_1rn].remove(false, false);
_1rm = silPistes(_1rg, _1rj.p, _1rr, _1rs); if (!_1rm) throw new Error("Ajoute 3 pistes vidéo juste au-dessus du plan découpé.");
app.enableQE(); _1rv = qe.project.getActiveSequence(); for (_1rn = 0; _1rn < _1rg.audioTracks.numTracks; _1rn++) { _1ru.push(_1rg.audioTracks[_1rn].isLocked()); _1rv.getAudioTrackAt(_1rn).setLock(true); }
for (_1ro = 0; _1ro < 3; _1ro++) {
_1rk.setInPoint(_1rt + .25 * _1rh / RT_TICKS, 4); _1rk.setOutPoint(_1rt + (_1rq - .25) * _1rh / RT_TICKS, 4); var _1rx = _1rg.videoTracks[_1rm[_1ro]]; _1rx.overwriteClip(_1rk, rtT(_1rr)); _1rp = null; for (_1rn = 0; _1rn < _1rx.clips.numItems; _1rn++) if (Math.abs(Number(_1rx.clips[_1rn].start.ticks) - _1rr) < _1rh / 2) _1rp = _1rx.clips[_1rn]; if (!_1rp) throw new Error("Calque non posé."); _1rf.push(_1rp);
_1rp.end = rtT(_1rs); _1rp.name = SIL_NOM + ["lueur", "lumière", "personne"][_1ro]; if (_1ro === 2) continue;
var _1ry = coPoseFx(_1rp, _1rm[_1ro], coEffet(["Teinte", "Tint"])), _1rz = _1ro ? _1re.sil : _1re.halo; if (!_1ry) throw new Error("Teinte non posée."); _1ry.properties[0].setColorValue(255, _1rz[0], _1rz[1], _1rz[2], false); _1ry.properties[1].setColorValue(255, _1rz[0], _1rz[1], _1rz[2], false); _1ry.properties[2].setValue(100, false);
_1ry = coPoseFx(_1rp, _1rm[_1ro], coEffet(["Flou accéléré", "Fast Blur"])); if (!_1ry) throw new Error("Flou non posé."); _1ry.properties[0].setValue((_1ro ? 5 : 95) * _1re.ech, false); _1ry.properties[2].setValue(false, false);
_1rp.components[0].properties[1].setValue(22, false); var _1s0 = _1rp.components[1].properties[0], _1s1 = _1rp.components[0].properties[0], _1s2, _1s3; _1s0.setTimeVarying(true); _1s1.setTimeVarying(true);
for (_1s3 = 0; _1s3 < _1rq; _1s3++) { _1s2 = new Time(); _1s2.seconds = _1rp.inPoint.seconds + _1s3 * _1rh / RT_TICKS; _1s0.addKey(_1s2); _1s0.setValueAtKey(_1s2, [.5 + _1re.X[_1s3], .5], false); _1s1.addKey(_1s2); _1s1.setValueAtKey(_1s2, _1re.O[_1s3], _1ro === 1 && _1s3 === _1rq - 1); }
}
silSons(_1rg, _1rv, _1ru);
return "OK:" + (_1rm[2] + 1) + "/" + _1rq + "/" + _1rj.c.name;
} catch (_1s4) { for (_1rn = _1rf.length - 1; _1rn >= 0; _1rn--) try { _1rf[_1rn].remove(false, false); } catch (_1s5) {} if (_1rv) try { silSons(_1rg, _1rv, _1ru); } catch (_1s6) {} return "ERR:" + _1s4.toString() + " (ligne " + _1s4.line + ")"; }
}
function expInfo() {
try {
var _1s7 = app.project.activeSequence, _1s8 = "", _1s9, _1sa, _1sb; if (!_1s7) return "ERR:Ouvre d'abord une séquence."; try { _1sb = new File(rtChemin(app.project.path)); if (_1sb.exists) _1s8 = _1sb.parent.fsName; } catch (_1sc) {}
_1s9 = Number(_1s7.getInPoint()); _1sa = Number(_1s7.getOutPoint()); _1sb = Number(_1s7.end) / RT_TICKS; if (!(_1s9 >= 0)) _1s9 = 0; if (!(_1sa > _1s9) || _1sa > _1sb) _1sa = _1sb;
return rtJson({ id: _1s7.sequenceID, nom: _1s7.name, w: Number(_1s7.frameSizeHorizontal), h: Number(_1s7.frameSizeVertical), fps: RT_TICKS / Number(_1s7.timebase), fin: _1sb, entree: _1s9, sortie: _1sa, dossier: _1s8 });
} catch (_1sd) { return "ERR:" + _1sd.toString() + " (ligne " + _1sd.line + ")"; }
}
function expTexte(_1se) { var _1sf; try { if (_1se.getMGTComponent && _1se.getMGTComponent()) return true; } catch (_1sg) {} for (_1sf = 0; _1sf < _1se.components.numItems; _1sf++) if (/ADBE (Text|Type|Capsule|Title)/.test(_1se.components[_1sf].matchName)) return true; return false; }
function expMedia(_1sh) { try { return _1sh.projectItem && _1sh.projectItem.getMediaPath() || ""; } catch (_1si) { return ""; } }
function expControle(_1sj, _1sk) {
try {
var _1sl = app.project.activeSequence, _1sm, _1sn, _1so, _1sp = [], _1sq = [], _1sr = [], _1ss, _1st, _1su, _1sv, _1sw, _1sx, _1sy, _1sz, _1t0 = 0, _1t1; if (!_1sl) return "ERR:Ouvre d'abord une séquence."; _1sm = Number(_1sl.timebase); _1sn = Math.round(_1sj * RT_TICKS); _1so = Math.round(_1sk * RT_TICKS);
for (_1ss = 0; _1ss < _1sl.videoTracks.numTracks; _1ss++) {
_1sz = _1sl.videoTracks[_1ss]; if (_1sz.isMuted()) { for (_1st = 0, _1t1 = 0; _1st < _1sz.clips.numItems; _1st++) if (Number(_1sz.clips[_1st].end.ticks) > _1sn && Number(_1sz.clips[_1st].start.ticks) < _1so) _1t1++; if (_1t1) _1sp.push(["piste", String(_1sn), _1t1, "V" + (_1ss + 1)]); continue; }
for (_1st = 0; _1st < _1sz.clips.numItems; _1st++) {
_1su = _1sz.clips[_1st]; _1sv = Number(_1su.start.ticks); _1sw = Number(_1su.end.ticks); if (_1sw <= _1sn || _1sv >= _1so) continue; _1sy = Math.max(_1sv, _1sn);
if (rtOff(_1su)) { _1sp.push(["eteint", String(_1sy), Math.round((_1sw - _1sv) / _1sm), _1su.name]); continue; }
if (rtAdj(_1su)) continue; _1sx = expMedia(_1su); if (_1sx) try { if (_1su.projectItem.isOffline()) _1sp.push(["absent", String(_1sy), Math.round((_1sw - _1sv) / _1sm), _1su.name]); } catch (_1t3) {}
if (lumEst(_1su) || poEst(_1su) || d3Est(_1su)) continue; if (!_1sx && expTexte(_1su)) { _1sr.push([_1sv, _1sw, _1su.name]); continue; }
_1sq.push([_1sv, _1sw]); if (_1sw - _1sv < _1sm * 2.5) _1sp.push(["court", String(_1sy), Math.round((_1sw - _1sv) / _1sm), _1su.name]);
}
}
for (_1ss = 0; _1ss < _1sl.audioTracks.numTracks; _1ss++) { if (_1sl.audioTracks[_1ss].isMuted()) continue; for (_1st = 0; _1st < _1sl.audioTracks[_1ss].clips.numItems; _1st++) { _1su = _1sl.audioTracks[_1ss].clips[_1st]; if (rtOff(_1su)) continue; _1sv = Number(_1su.start.ticks); _1sw = Number(_1su.end.ticks); if (_1sw <= _1sn || _1sv >= _1so) continue; _1t0 = Math.max(_1t0, _1sw); _1sx = expMedia(_1su); if (_1sx) try { if (_1su.projectItem.isOffline()) _1sp.push(["absent", String(Math.max(_1sv, _1sn)), Math.round((_1sw - _1sv) / _1sm), _1su.name]); } catch (_1t4) {} } }
function _1t2(_1t5, _1t6) { return _1t5[0] - _1t6[0]; }
_1sq.sort(_1t2); for (_1st = 0, _1sx = _1sn; _1st <= _1sq.length; _1st++) { _1sv = _1st < _1sq.length ? _1sq[_1st][0] : _1so; if (_1sv - _1sx > _1sm * .5) _1sp.push(["vide", String(_1sx), Math.round((_1sv - _1sx) / _1sm), ""]); if (_1st < _1sq.length) _1sx = Math.max(_1sx, _1sq[_1st][1]); }
_1sr.sort(_1t2); for (_1st = 1, _1su = _1sr[0]; _1st < _1sr.length; _1st++) { _1sw = Math.min(_1su[1], _1sr[_1st][1]); if (_1sw - _1sr[_1st][0] > _1sm * .5) _1sp.push(["textes", String(Math.max(_1sr[_1st][0], _1sn)), Math.round((_1sw - _1sr[_1st][0]) / _1sm), _1sr[_1st][2]]); if (_1sr[_1st][1] > _1su[1]) _1su = _1sr[_1st]; }
if (!_1t0) _1sp.push(["muet", String(_1sn), 0, ""]); else if (_1so - _1t0 > RT_TICKS) _1sp.push(["finson", String(_1t0), Math.round((_1so - _1t0) / _1sm), ""]);
_1sp.sort(function (_1t7, _1t8) { return Number(_1t7[1]) - Number(_1t8[1]); }); return rtJson({ id: _1sl.sequenceID, im: _1sm, L: _1sp });
} catch (_1t9) { return "ERR:" + _1t9.toString() + " (ligne " + _1t9.line + ")"; }
}
function expReglage(_1ta, _1tb) {
var _1tc = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""), _1td = [_1tc + "/MediaIO", _1tc + "/Contents/MediaIO", _1tc.replace(/\/[^\/]*$/, "") + "/MediaIO", _1tc.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"], _1te = _1ta.master ? ["3F3F3F3F_4D6F6F56/Apple ProRes 422 HQ.epr"] : ["4E49434B_48323634/YouTube 2160p 4K.epr", "4E49434B_48323634/High Quality 2160 4K.epr", "4E49434B_48323634/Vimeo 2160p 4k.epr"], _1tf, _1tg, _1th = null, _1ti, _1tj;
function _1tk(_1tl, _1tm) { var _1tn = _1ti.indexOf(">" + _1tl + "<"), _1to = _1ti.lastIndexOf("<ExporterParam ", _1tn), _1tp = _1ti.indexOf("</ExporterParam>", _1tn), _1tq = _1tn < 0 ? -1 : _1ti.indexOf("<ParamValue>", _1to); if (_1tq < 0 || _1tq > _1tp) throw new Error("réglage " + _1tl); _1ti = _1ti.substring(0, _1tq + 12) + _1tm + _1ti.substring(_1ti.indexOf("</ParamValue>", _1tq)); }
for (_1tg = 0; _1tg < _1te.length && !_1th; _1tg++) for (_1tf = 0; _1tf < _1td.length && !_1th; _1tf++) { _1tj = new File(_1td[_1tf] + "/systempresets/" + _1te[_1tg]); if (_1tj.exists) _1th = _1tj; }
if (!_1th) throw new Error("réglage de base introuvable dans ce Premiere");
_1th.encoding = "UTF-8"; _1th.open("r"); _1ti = _1th.read(); _1th.close(); _1tk("ADBEVideoWidth", _1ta.w); _1tk("ADBEVideoHeight", _1ta.h); _1tk("ADBEVideoFPS", String(_1tb.timebase));
if (!_1ta.master) { _1tk("ADBEVideoBitrateEncoding", 1); _1tk("ADBEVideoTargetBitrate", _1ta.debit + "."); _1tk("ADBEVideoMaxBitrate", Math.round(_1ta.debit * 1.35) + "."); }
_1ti = _1ti.replace("<UseMaximumRenderQuality>false<", "<UseMaximumRenderQuality>true<");
_1tj = new File(Folder.temp.fsName + "/red-export-" + (_1ta.master ? "master" : _1ta.debit) + "-" + _1ta.w + "x" + _1ta.h + ".epr"); _1tj.encoding = "UTF-8"; _1tj.open("w"); _1tj.write(_1ti); _1tj.close(); if (!_1tj.exists || _1tj.length < 1000) throw new Error("réglage non écrit"); return _1tj.fsName;
}
function expFait(_1tr) {
try {
var _1ts = app.project.activeSequence, _1tt, _1tu, _1tv, _1tw = 1, _1tx = _1tr.master ? ".mov" : ".mp4", _1ty; if (!_1ts || _1ts.sequenceID !== _1tr.id) return "ERR:La séquence a changé, recommence.";
_1tu = new Folder(_1tr.dossier); if (!_1tu.exists && !_1tu.create()) return "ERR:Dossier impossible à créer : " + _1tr.dossier; _1tt = expReglage(_1tr, _1ts);
do { _1tv = new File(_1tu.fsName + "/" + _1tr.nom + (_1tw > 1 ? " " + _1tw : "") + _1tx); _1tw++; } while (_1tv.exists);
_1ty = _1ts.exportAsMediaDirect(_1tv.fsName, _1tt, _1tr.entre ? 1 : 0); _1tv = new File(_1tv.fsName); if (!_1tv.exists || _1tv.length < 1000) return "ERR:Export arrêté ou refusé par Premiere (" + _1ty + ").";
return "OK:" + _1tv.length + "|" + _1tv.fsName;
} catch (_1tz) { return "ERR:" + _1tz.toString() + " (ligne " + _1tz.line + ")"; }
}
function expOuvre(_1u0) { try { return new Folder(_1u0).execute() ? "OK" : "ERR"; } catch (_1u1) { return "ERR:" + _1u1.toString(); } }
function macInfos() {
try {
var _1u2 = app.project.activeSequence, _1u3 = [], _1u4 = [], _1u5, _1u6, _1u7, _1u8, _1u9, _1ua, _1ub; if (!_1u2) return "ERR:Ouvre d'abord une séquence.";
for (_1u9 = 0; _1u9 < 2; _1u9++) { _1u8 = _1u9 ? _1u2.audioTracks : _1u2.videoTracks; for (_1u5 = 0; _1u5 < _1u8.numTracks; _1u5++) for (_1u6 = 0; _1u6 < _1u8[_1u5].clips.numItems; _1u6++) { if (_1u3.length >= 1500) break; _1u7 = _1u8[_1u5].clips[_1u6]; _1u3.push([(_1u9 ? "A" : "V") + (_1u5 + 1), _1u7.name, Math.round(_1u7.start.seconds * 1000) / 1000, Math.round(_1u7.end.seconds * 1000) / 1000, Math.round(_1u7.inPoint.seconds * 1000) / 1000]); } }
try { _1ua = _1u2.markers.getFirstMarker(); _1ub = 0; while (_1ua && _1ub++ < 300) { _1u4.push([Math.round(_1ua.start.seconds * 1000) / 1000, _1ua.name, _1ua.comments]); _1ua = _1u2.markers.getNextMarker(_1ua); } } catch (_1uc) {}
return rtJson({ projet: app.project.name, sequence: _1u2.name, id: _1u2.sequenceID, l: Number(_1u2.frameSizeHorizontal), h: Number(_1u2.frameSizeVertical), fps: RT_TICKS / Number(_1u2.timebase), tete: _1u2.getPlayerPosition().seconds, fin: Number(_1u2.end) / RT_TICKS, entree: Number(_1u2.getInPoint()), sortie: Number(_1u2.getOutPoint()), plans: _1u3, marqueurs: _1u4 });
} catch (_1ud) { return "ERR:" + _1ud.toString() + " (ligne " + _1ud.line + ")"; }
}
function macImage(_1ue, _1uf) {
var _1ug = app.project.activeSequence, _1uh, _1ui = "OK"; if (!_1ug) return "ERR:Ouvre d'abord une séquence."; _1uh = _1ug.getPlayerPosition().ticks;
try { app.enableQE(); if (_1ue >= 0) _1ug.setPlayerPosition(String(Math.round(_1ue * RT_TICKS / Number(_1ug.timebase)) * Number(_1ug.timebase))); lumPhoto(_1uf, true); } catch (_1uj) { _1ui = "ERR:" + _1uj.toString(); }
if (_1ue >= 0) _1ug.setPlayerPosition(_1uh);
return _1ui;
}
function macVideo(_1uk, _1ul, _1um) {
var _1un = app.project.activeSequence, _1uo = "ERR:Export impossible.", _1up = ["High Quality 720 HD.epr", "YouTube 720p HD.epr", "Vimeo 720p HD.epr", "02 - Match Source - Low bitrate.epr"], _1uq, _1ur, _1us, _1ut = null, _1uu, _1uv, _1uw, _1ux; if (!_1un) return "ERR:Ouvre d'abord une séquence.";
_1ux = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""); _1uq = [_1ux + "/MediaIO", _1ux + "/Contents/MediaIO", _1ux.replace(/\/[^\/]*$/, "") + "/MediaIO", _1ux.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"];
for (_1ur = 0; _1ur < _1uq.length && !_1ut; _1ur++) for (_1us = 0; _1us < _1up.length && !_1ut; _1us++) { _1uu = new File(_1uq[_1ur] + "/systempresets/4E49434B_48323634/" + _1up[_1us]); if (_1uu.exists) _1ut = _1uu.fsName; }
if (!_1ut) return "ERR:Préréglage d'export introuvable (" + _1ux + ")";
_1uv = Number(_1un.getInPoint()); _1uw = Number(_1un.getOutPoint());
try { _1un.setInPoint(rtPile(_1uk)); _1un.setOutPoint(rtPile(_1ul)); _1uu = new File(_1um); _1uo = _1un.exportAsMediaDirect(_1uu.fsName, _1ut, 1); _1uo = _1uu.exists && _1uu.length > 1000 ? "OK" : "ERR:Premiere n'a pas exporté le passage : " + _1uo; } catch (_1uy) { _1uo = "ERR:" + _1uy.toString(); }
try { _1un.setInPoint(rtPile(_1uv)); _1un.setOutPoint(rtPile(_1uw)); } catch (_1uz) {}
return _1uo;
}

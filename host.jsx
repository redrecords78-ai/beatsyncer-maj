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
for (_lr = 0; _lr < _lv.length; _lr++) _lw[(typeof _lv[_lr] === "string") ? _lv[_lr] : _lv[_lr].name] = 1;
for (_lr = 0; _lr < _lm.effets.length; _lr++) {
var _ly = RT_FX[_lm.effets[_lr].n][1], _lz = null; for (_ls = 0; _ls < _ly.length && !_lz; _ls++) if (_lw[_ly[_ls]]) _lz = _ly[_ls];
if (!_lz) return "ERR:Effet absent de ce Premiere : " + _ly[0]; _lx.push(_lz);
}
var _m0 = null;
if (_lm.ancien && _lo.videoTracks.numTracks > _lm.ancien.piste) { var _m1 = _lo.videoTracks[_lm.ancien.piste].clips; for (_lr = 0; _lr < _m1.numItems; _lr++) if (String(_m1[_lr].start.ticks) === String(_lm.ancien.start) && rtEstRed(_m1[_lr])) _m0 = _m1[_lr]; }
if (_m0) _m0.remove(false, false);
var _m2 = _lq + _lm.de * _lp, _m3 = _lq + _lm.a * _lp, _m4 = -1;
function _m5(_ms) { var _mt = _lo.videoTracks[_ms].clips; for (var _mu = 0; _mu < _mt.numItems; _mu++) if (Number(_mt[_mu].start.ticks) < _m3 - _lp / 2 && Number(_mt[_mu].end.ticks) > _m2 + _lp / 2) return true; return false; }
function _m6(_mv) { var _mw = _lo.videoTracks[_mv]; return !_mw.isLocked() && !_mw.isMuted(); }
if (_m0 && _lm.ancien.piste > _lm.piste && _lm.ancien.piste < _lo.videoTracks.numTracks && _m6(_lm.ancien.piste) && !_m5(_lm.ancien.piste)) _m4 = _lm.ancien.piste;
var _m7 = _lm.piste, _m8 = 0; for (_lr = _lm.piste + 1; _lr < _lo.videoTracks.numTracks; _lr++) for (_ls = 0; _ls < _lo.videoTracks[_lr].clips.numItems; _ls++) { var _m9 = _lo.videoTracks[_lr].clips[_ls]; if (Number(_m9.start.ticks) < _m3 - _lp / 2 && Number(_m9.end.ticks) > _m2 + _lp / 2 && rtEstRed(_m9)) { _m7 = _lr; _m8++; } }
for (var _ma = _m7 + 1; _ma < _lo.videoTracks.numTracks && _m4 < 0; _ma++) if (_m6(_ma) && !_m5(_ma)) _m4 = _ma;
if (_m4 < 0) {
var _mb = _lo.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _mb, 0);
if (_lo.videoTracks.numTracks <= _mb) return "ERR:Ajoute une piste vidéo libre au-dessus."; _m4 = _mb;
}
rtRepere(_lu); _lu.setInPoint(RT_REPERE + (_m2 - _lq) / RT_TICKS, 4); _lu.setOutPoint(RT_REPERE + (_m3 - _lq) / RT_TICKS, 4);
var _mc = _lo.videoTracks[_m4]; _mc.overwriteClip(_lu, rtT(_m2));
for (_lt = 0; _lt < _mc.clips.numItems; _lt++) if (Math.abs(Number(_mc.clips[_lt].start.ticks) - _m2) < _lp / 2) _ln = _mc.clips[_lt];
if (!_ln) return "ERR:Calque non posé.";
if (Math.abs(Number(_ln.end.ticks) - _m3) > _lp / 2) _ln.end = rtT(_m3);
_ln.name = _lm.nom;
var _md = qe.project.getActiveSequence().getVideoTrackAt(_m4), _me = null;
for (_lt = 0; _lt < _md.numItems; _lt++) { var _mf = _md.getItemAt(_lt); if (_mf && _mf.type === "Clip" && String(_mf.start.ticks) === String(_ln.start.ticks)) { _me = _mf; break; } }
if (!_me) { _ln.remove(false, false); return "ERR:Calque introuvable."; }
for (_lr = 0; _lr < _lx.length; _lr++) _me.addVideoEffect(qe.project.getVideoEffectByName(_lx[_lr]));
var _mg = _lx.length, _mh = _ln.inPoint.seconds, _mi = 0;
for (_lr = 0; _lr < _mg; _lr++) {
var _mj = _lm.effets[_lr], _mk = _ln.components[2 + _mg - 1 - _lr];
if (!_mk || _mk.matchName !== RT_FX[_mj.n][0]) { _ln.remove(false, false); return "ERR:Ordre des effets inattendu (" + _mj.n + ")."; }
for (_ls = 0; _ls < _mj.fixe.length; _ls++) { var _ml = _mj.fixe[_ls][1]; _mk.properties[_mj.fixe[_ls][0]].setValue(_ml === "oui" ? true : (_ml === "non" ? false : _ml), false); }
for (_ls = 0; _ls < _mj.anim.length; _ls++) {
var _mm = _mk.properties[_mj.anim[_ls][0]], _mn = _mj.anim[_ls][1];
if (_mn.length === 1) { _mm.setValue(_mn[0][1], false); continue; }
_mm.setTimeVarying(true);
for (_lt = 0; _lt < _mn.length; _lt++) { var _mo = new Time(); _mo.seconds = _mh + (_mn[_lt][0] - _lm.de) / _lm.fps; _mm.addKey(_mo); _mm.setValueAtKey(_mo, _mn[_lt][1], false); _mi++; }
}
}
if (_lm.fondu) { var _mp = _ln.components[0].properties[0]; _mp.setTimeVarying(true); for (_lt = 0; _lt < _lm.fondu.length; _lt++) { var _mq = new Time(); _mq.seconds = _mh + (_lm.fondu[_lt][0] - _lm.de) / _lm.fps; _mp.addKey(_mq); _mp.setValueAtKey(_mq, _lm.fondu[_lt][1], false); } }
try { var _mr = _lo.getSelection(); for (_lr = 0; _mr && _lr < _mr.length; _lr++) _mr[_lr].setSelected(false, false); _ln.setSelected(false, true); } catch (_mx) {}
return "OK:" + _mi + "/" + _m4 + "/" + _ln.start.ticks + "/" + (_m0 ? 0 : _m8);
} catch (_my) { try { if (_ln) _ln.remove(false, false); } catch (_mz) {} return "ERR:" + _my.toString() + " (ligne " + _my.line + ")"; }
}
var RT_SUITE = {};
function rtPetit(_n0) {
var _n1 = Number(_n0.frameSizeHorizontal), _n2 = Number(_n0.frameSizeVertical), _n3 = 960 / Math.max(_n1, _n2), _n4 = Math.round(_n1 * _n3 / 2) * 2, _n5 = Math.round(_n2 * _n3 / 2) * 2, _n6 = "p" + _n4 + "x" + _n5, _n7 = rtPreset("jpg"), _n8, _n9, _na; if (_n3 >= 1 || !_n7) return _n7;
if (RT_SUITE[_n6] === null) return _n7; if (RT_SUITE[_n6] && new File(RT_SUITE[_n6]).exists) return RT_SUITE[_n6];
function _nb(_nc, _nd) { var _ne = _n9.indexOf(">" + _nc + "<"), _nf = _n9.lastIndexOf("<ParamValue>", _ne), _ng = _n9.lastIndexOf("<ExporterParam ", _ne); if (_ne < 0 || _nf < _ng) throw new Error(_nc); _n9 = _n9.substring(0, _nf + 12) + _nd + _n9.substring(_n9.indexOf("</ParamValue>", _nf)); }
try {
_n8 = new File(_n7); _n8.encoding = "UTF-8"; _n8.open("r"); _n9 = _n8.read(); _n8.close(); if (_n9.indexOf('Checksum="546147725">fwAAAA==<') < 0) throw new Error("format"); _n9 = _n9.replace('Checksum="546147725">fwAAAA==<', 'Checksum="3062730125">fgAAAA==<'); _nb("ADBEVideoWidth", _n4); _nb("ADBEVideoHeight", _n5);
_na = new File(Folder.temp.fsName + "/red-suite-" + _n4 + "x" + _n5 + ".epr"); _na.encoding = "UTF-8"; _na.open("w"); _na.write(_n9); _na.close(); return RT_SUITE[_n6] = _na.exists && _na.length > 1000 ? _na.fsName : null;
} catch (_nh) { RT_SUITE[_n6] = null; return _n7; }
}
function rtPreset(_ni) {
if (RT_SUITE[_ni] !== undefined) return RT_SUITE[_ni];
var _nj = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""), _nk = [_nj + "/MediaIO", _nj + "/Contents/MediaIO", _nj.replace(/\/[^\/]*$/, "") + "/MediaIO", _nj.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"], _nl = _ni === "png" ? "3F3F3F3F_504E4720/PNG" : "3F3F3F3F_4A504547/JPEG", _nm, _nn;
for (_nm = 0; _nm < _nk.length; _nm++) { _nn = new File(_nk[_nm] + "/systempresets/" + _nl + " Sequence (Match Source).epr"); if (_nn.exists) return RT_SUITE[_ni] = _nn.fsName; }
return RT_SUITE[_ni] = rtCherche(_nk, _ni);
}
function rtCherche(_no, _np) {
var _nq, _nr, _ns, _nt, _nu = _np === "png" ? "PNG" : "JPEG";
for (_nq = 0; _nq < _no.length; _nq++) try { _ns = new Folder(_no[_nq] + "/systempresets"); if (!_ns.exists) continue; _ns = _ns.getFiles(); for (_nr = 0; _nr < _ns.length; _nr++) { if (!(_ns[_nr] instanceof Folder)) continue; _nt = _ns[_nr].getFiles(_nu + " Sequence (Match Source)*.epr"); if (_nt.length) return _nt[0].fsName; } } catch (_nv) {}
return null;
}
function rtBilan() {
var _nw = app.project.activeSequence, _nx = ["premiere " + app.version, "systeme " + $.os, "chemin " + app.path, "suite " + rtPreset("jpg")];
if (_nw) { _nx.push("petite suite " + rtPetit(_nw)); _nx.push("sequence " + _nw.frameSizeHorizontal + "x" + _nw.frameSizeVertical + " " + Math.round(RT_TICKS / Number(_nw.timebase) * 100) / 100 + " ips, " + _nw.videoTracks.numTracks + " pistes"); }
return _nx.join("\n");
}
function rtPile(_ny) { return _ny > 0 ? (Math.round(_ny * RT_TICKS) + .5) / RT_TICKS : _ny; }
function rtSuite(_nz, _o0, _o1, _o2, _o3, _o4) {
var _o5 = _o4 ? rtPetit(_nz) : rtPreset(_o3), _o6 = Number(_nz.timebase), _o7, _o8, _o9, _oa, _ob, _oc = true, _od, _oe; if (!_o5) return false;
for (_o9 = 0; _o9 < _o2.length && !_o7; _o9++) if (_o2[_o9]) _o7 = new Folder(_o2[_o9] + "_s");
try {
if (!_o7.exists && !_o7.create()) return false; _od = Number(_nz.getInPoint()); _oe = Number(_nz.getOutPoint());
try { _nz.setInPoint((_o0 + _o6 / 4) / RT_TICKS); _nz.setOutPoint((_o0 + (_o1 + .25) * _o6) / RT_TICKS);  _nz.exportAsMediaDirect(new File(_o7.fsName + "/im." + _o3).fsName, _o5, 1); } catch (_of) { _oc = false; }
try { _nz.setInPoint(rtPile(_od)); _nz.setOutPoint(rtPile(_oe)); } catch (_og) {}
_o8 = _o7.getFiles("*." + _o3); _o8.sort(function (_oh, _oi) { return parseInt(_oh.name.replace(/\D/g, ""), 10) - parseInt(_oi.name.replace(/\D/g, ""), 10); });
if (_o4 && !_o8.length && _o5 !== rtPreset(_o3)) { for (_o9 in RT_SUITE) if (RT_SUITE[_o9] === _o5) RT_SUITE[_o9] = null; return rtSuite(_nz, _o0, _o1, _o2, _o3); }
if (_o8.length !== _o1) _oc = false;
for (_oa = 0; _oa < _o8.length; _oa++) {
if (!_oc || !_o2[_oa]) { _o8[_oa].remove(); continue; }
_ob = new File(_o2[_oa] + "." + _o3); if (_ob.exists) _ob.remove(); if (!_o8[_oa].copy(_ob.fsName)) _oc = false; _o8[_oa].remove();
}
_o7.remove(); return _oc;
} catch (_oj) { return false; }
}
function rtPhotoPng(_ok) {
var _ol = app.project.activeSequence; if (rtSuite(_ol, Number(_ol.getPlayerPosition().ticks), 1, [_ok], "png")) return;
var _om = new File(_ok).fsName, _on = new File(_om + ".png"), _oo = [_om, _om + ".png", _ok], _op, _oq, _or, _os, _ot; if (_on.exists) _on.remove(); app.enableQE();
for (_op = 0; _op < _oo.length; _op++) {
try { var _ou = qe.project.getActiveSequence(); _ou.exportFramePNG(_ou.CTI.timecode, _oo[_op]); } catch (_ov) { if (_op === _oo.length - 1) throw _ov; }
for (_oq = 0; _oq < 8; _oq++) {
if (_on.exists && _on.length > 0) return;
_os = [_om, _om + ".png.png"]; for (_or = 0; _or < 2; _or++) { _ot = new File(_os[_or]); if (_ot.exists && _ot.length > 0 && _ot.rename(decodeURI(_on.name))) return; }
$.sleep(60);
}
}
throw new Error("Premiere n'a pas écrit l'image dans " + _on.parent.fsName);
}
function rtImages(_ow, _ox) {
var _oy = app.project.activeSequence, _oz = null, _p0 = [];
function _p1() { for (var _pa = 0; _pa < _p0.length; _pa++) _p0[_pa].disabled = false; if (_oz !== null) _oy.setPlayerPosition(String(_oz)); }
try {
var _p2 = eval("(" + rtInfo("", _ox) + ")"); if (_p2.err) return "ERR:" + _p2.err; if (!_p2.coupe) { if (_p2.sousPiste < 0) return "ERR:pas de plan"; _p2.coupe = _p2.pos; }
for (var _p3 = rtParNom(_oy, ["RED "]), _p4 = _p3.length - 1; _p4 >= 0; _p4--) { var _p5 = _p3[_p4].c; if (rtEstRed(_p5) && !_p5.disabled && Math.abs(Number(_p5.start.ticks) - Number(_p2.coupe)) < RT_TICKS * 20) { _p5.disabled = true; _p0.push(_p5); } }
app.enableQE(); _oz = _oy.getPlayerPosition().ticks;
var _p6 = Number(_oy.timebase), _p7 = Number(_p2.coupe);
var _p8 = [_p7 - _p6 * Math.max(1, Math.min(Math.round(_p2.fps * .28), _p2.avant - 1)), _p7 + _p6 * Math.max(0, Math.min(Math.round(_p2.fps * .8), _p2.apres - 2))];
if (_p2.avant < 1) _p8[0] = _p8[1];
for (var _p9 = 0; _p9 < 2; _p9++) { _oy.setPlayerPosition(String(Math.round(_p8[_p9]))); lumPhoto(_ow + "/red-apercu-" + (_p9 ? "b" : "a"), true); }
_p1();
return "OK";
} catch (_pb) { _p1(); return "ERR:" + _pb.toString(); }
}
var CO_NOM = "COLORI RED", CO_LUM = "AE.ADBE Lumetri", CO_CDL = "AE.ADBE AEASCCDL";
var CO_MARQUE = 37;
var CO_BASE = "COLORI 709";
function coEstBase(_pc) { return _pc.name.indexOf(CO_BASE) === 0 && rtAdj(_pc); }
function coEstStyle(_pd) { return _pd.name.indexOf(CO_NOM) === 0 && rtAdj(_pd); }
function coNotre(_pe) {
for (var _pf = 0; _pf < _pe.components.numItems; _pf++) { var _pg = _pe.components[_pf]; if (_pg.matchName !== CO_LUM) continue; try { if (Math.abs(Number(_pg.properties[113].getValue()) - CO_MARQUE) < 0.01) return _pg; } catch (_ph) {} }
return null;
}
function coPlan(_pi, _pj) { var _pk = app.project.activeSequence.videoTracks[_pi]; if (!_pk) return null; for (var _pl = 0; _pl < _pk.clips.numItems; _pl++) if (String(_pk.clips[_pl].start.ticks) === String(_pj)) return _pk.clips[_pl]; return null; }
function coQe(_pm, _pn) { app.enableQE(); var _po = qe.project.getActiveSequence().getVideoTrackAt(_pm); for (var _pp = 0; _pp < _po.numItems; _pp++) { var _pq = _po.getItemAt(_pp); if (_pq && _pq.type === "Clip" && String(_pq.start.ticks) === String(_pn)) return _pq; } return null; }
function coEffet(_pr) { app.enableQE(); var _ps = qe.project.getVideoEffectList(), _pt, _pu; for (_pu = 0; _pu < _pr.length; _pu++) for (_pt = 0; _pt < _ps.length; _pt++) if ((typeof _ps[_pt] === "string" ? _ps[_pt] : _ps[_pt].name) === _pr[_pu]) return _pr[_pu]; return null; }
function coFilme(_pv) {
if (rtAdj(_pv) || rtOff(_pv) || rtEstRed(_pv) || lumEst(_pv) || poEst(_pv)) return false;
try { var _pw = _pv.projectItem; if (!_pw) return false; return _pw.isSequence() || _pw.getMediaPath() !== ""; } catch (_px) { return false; }
}
function coListe(_py) {
try {
var _pz = app.project.activeSequence; if (!_pz) return rtJson({ err: "Ouvre une séquence d'abord." });
var _q0 = [], _q1, _q2, _q3 = 0, _q4 = null, _q5 = null;
for (_q1 = 0; _q1 < _pz.videoTracks.numTracks; _q1++) {
var _q6 = _pz.videoTracks[_q1];
for (_q2 = 0; _q2 < _q6.clips.numItems; _q2++) {
var _q7 = _q6.clips[_q2]; if (coEstStyle(_q7)) { _q4 = _q7.name; continue; } if (coEstBase(_q7)) { _q5 = Math.round(_q7.components[0].properties[0].getValue()); continue; }
if (!coFilme(_q7)) continue; if (Number(_q7.end.ticks) > _q3) _q3 = Number(_q7.end.ticks);
if (_q6.isMuted() || _q6.isLocked() || (_py && !_q7.isSelected())) continue;
_q0.push({ p: _q1, s: String(_q7.start.ticks), e: String(_q7.end.ticks), nom: _q7.name, m: _q7.projectItem.nodeId, fait: coNotre(_q7) ? true : false });
}
}
_q0.sort(function (_q8, _q9) { return Number(_q8.s) - Number(_q9.s) || _q8.p - _q9.p; });
return rtJson({ id: _pz.sequenceID, nom: _pz.name, w: Number(_pz.frameSizeHorizontal), h: Number(_pz.frameSizeVertical), pos: String(_pz.getPlayerPosition().ticks), fin: String(_q3), style: _q4, base: _q5, modele: rtModele(_pz) ? true : false, plans: _q0 });
} catch (_qa) { return rtJson({ err: _qa.toString() + " (ligne " + _qa.line + ")" }); }
}
var CO_LU = {};
function coEgal(_qb, _qc) { return typeof _qb === "number" && typeof _qc === "number" ? Math.abs(_qb - _qc) <= 0.00002 * Math.max(1, Math.abs(_qc)) : _qb === _qc; }
function coNote(_qd, _qe, _qf) {
for (var _qg = 0; _qg < _qe.length; _qg++) {
var _qh = _qd.properties[_qe[_qg][0]], _qi = _qd.matchName + "|" + _qe[_qg][0] + "|" + _qe[_qg][1], _qj; try { _qj = _qh.getValue(); } catch (_qk) { _qj = undefined; }
if (coEgal(_qj, _qe[_qg][1]) || (CO_LU[_qi] !== undefined && coEgal(_qj, CO_LU[_qi]))) continue; _qf.push([_qh, _qe[_qg][1], _qi, _qj]);
}
}
function coEcrisTout(_ql, _qm) {
for (var _qn = 0; _qn < _ql.length; _qn++) {
_ql[_qn][0].setValue(_ql[_qn][1], _qm && _qn === _ql.length - 1 ? true : false);
try { var _qo = _ql[_qn][0].getValue(); if (typeof _qo === "number" && !coEgal(_qo, _ql[_qn][1]) && !coEgal(_qo, _ql[_qn][3]) && Math.abs(_qo - _ql[_qn][1]) <= 0.51) CO_LU[_ql[_qn][2]] = _qo; } catch (_qp) {}
}
return _ql.length;
}
function coEcrit(_qq, _qr, _qs, _qt, _qu) {
var _qv = coNotre(_qq);
if (!_qv) {
var _qw = _qq.components.numItems, _qx = coEffet(["Couleur Lumetri", "Lumetri Color"]), _qy = coQe(_qr, _qs);
if (!_qx || !_qy) return "ERR:Effet Couleur Lumetri introuvable.";
_qy.addVideoEffect(qe.project.getVideoEffectByName(_qx));
if (_qq.components.numItems !== _qw + 1 || _qq.components[2].matchName !== CO_LUM) return "ERR:Effet non posé.";
_qv = _qq.components[2]; _qv.properties[113].setValue(CO_MARQUE, false);
if (!coNotre(_qq)) return "ERR:Effet non reconnu.";
}
var _qz = _qu || []; coNote(_qv, _qt, _qz); if (!_qu) coEcrisTout(_qz, false);
return "OK";
}
function coRegles(_r0, _r1) {
try {
var _r2 = app.project.activeSequence, _r3 = [], _r4 = 0, _r5 = "", _r6, _r7, _r8; if (!_r2 || _r2.sequenceID !== _r0) return "ERR:La séquence a changé.";
for (_r6 = 0; _r6 < _r1.length; _r6++) { _r7 = coPlan(_r1[_r6][0], _r1[_r6][1]); _r8 = _r7 ? coEcrit(_r7, _r1[_r6][0], _r1[_r6][1], _r1[_r6][2], _r3) : "ERR:Plan introuvable."; if (_r8 === "OK") _r4++; else _r5 = _r8; }
coEcrisTout(_r3, true); return _r4 || !_r5 ? "OK:" + _r4 : _r5;
} catch (_r9) { return "ERR:" + _r9.toString(); }
}
function coRegle(_ra, _rb, _rc, _rd) {
try { var _re = app.project.activeSequence; if (!_re || _re.sequenceID !== _ra) return "ERR:La séquence a changé."; var _rf = coPlan(_rb, _rc); if (!_rf) return "ERR:Plan introuvable."; return coEcrit(_rf, _rb, _rc, _rd); } catch (_rg) { return "ERR:" + _rg.toString(); }
}
function coRendu(_rh, _ri, _rj, _rk, _rl) {
var _rm = app.project.activeSequence, _rn = [], _ro = "OK";
try {
if (!_rm || _rm.sequenceID !== _rh) return "ERR:La séquence a changé."; var _rp = coPlan(_ri, _rj); if (!_rp) return "ERR:Plan introuvable.";
if (_rk) { _ro = coEcrit(_rp, _ri, _rj, _rk); if (_ro !== "OK") return _ro; }
var _rq = Number(_rm.timebase), _rr = Number(_rp.start.ticks) + Math.floor((Number(_rp.end.ticks) - Number(_rp.start.ticks)) / _rq / 2) * _rq;
for (var _rs = _ri + 1; _rs < _rm.videoTracks.numTracks; _rs++) for (var _rt = 0; _rt < _rm.videoTracks[_rs].clips.numItems; _rt++) { var _ru = _rm.videoTracks[_rs].clips[_rt]; if (Number(_ru.start.ticks) <= _rr && Number(_ru.end.ticks) > _rr && !rtOff(_ru) && !coEstBase(_ru)) { _ru.disabled = true; _rn.push(_ru); } }
app.enableQE(); _rm.setPlayerPosition(String(_rr)); rtPhotoPng(_rl);
} catch (_rw) { _ro = "ERR:" + _rw.toString(); }
for (var _rv = 0; _rv < _rn.length; _rv++) try { _rn[_rv].disabled = false; } catch (_rx) {}
return _ro;
}
function coImage(_ry) {
var _rz = app.project.activeSequence, _s0 = [], _s1 = "OK", _s2, _s3; if (!_rz) return "ERR:Ouvre une séquence d'abord.";
try {
for (_s2 = 0; _s2 < _rz.videoTracks.numTracks; _s2++) for (_s3 = 0; _s3 < _rz.videoTracks[_s2].clips.numItems; _s3++) { var _s4 = _rz.videoTracks[_s2].clips[_s3]; if (coEstStyle(_s4) && !rtOff(_s4)) { _s4.disabled = true; _s0.push(_s4); } }
lumPhoto(_ry);
} catch (_s5) { _s1 = "ERR:" + _s5.toString(); }
for (_s3 = 0; _s3 < _s0.length; _s3++) try { _s0[_s3].disabled = false; } catch (_s6) {}
return _s1;
}
function coPos() { try { var _s7 = app.project.activeSequence; return _s7 ? "OK:" + _s7.sequenceID + "|" + _s7.getPlayerPosition().ticks : "NON"; } catch (_s8) { return "NON"; } }
function coVue(_s9) { try { var _sa = app.project.activeSequence; if (!_sa) return "NON"; app.enableQE(); lumPhoto(_s9); var _sb = coTrouveStyle(_sa), _sc = Number(_sa.getPlayerPosition().ticks); return "OK:" + (_sb && !rtOff(_sb.c) && !_sa.videoTracks[_sb.p].isMuted() && Number(_sb.c.start.ticks) <= _sc && Number(_sb.c.end.ticks) > _sc ? 1 : 0); } catch (_sd) { return "ERR:" + _sd.toString(); } }
function coVa(_se) { try { app.project.activeSequence.setPlayerPosition(String(_se)); return "OK"; } catch (_sf) { return "ERR:" + _sf.toString(); } }
function coEnleve(_sg) {
try {
var _sh = app.project.activeSequence, _si = 0, _sj = 0, _sk, _sl, _sm; if (!_sh) return "ERR:Ouvre une séquence d'abord.";
for (_sk = 0; _sk < _sh.videoTracks.numTracks; _sk++) for (_sl = 0; _sl < _sh.videoTracks[_sk].clips.numItems; _sl++) {
var _sn = _sh.videoTracks[_sk].clips[_sl], _so; if (rtAdj(_sn) || (_sg && !_sn.isSelected())) continue; _so = coNotre(_sn); if (!_so) continue;
var _sp = -1; for (_sm = 0; _sm < _sn.components.numItems; _sm++) if (_sn.components[_sm].matchName === CO_LUM) { _sp++; var _sq = _sn.components[_sm]; if (Math.abs(Number(_sq.properties[113].getValue()) - CO_MARQUE) < 0.01) break; }
var _sr = coQe(_sk, _sn.start.ticks), _ss = -1, _st = _sn.components.numItems;
for (_sm = 0; _sr && _sm < _sr.numComponents; _sm++) { var _su = _sr.getComponentAt(_sm); if (_su && /Lumetri/.test(String(_su.name))) { _ss++; if (_ss === _sp) { try { _su.remove(); } catch (_sw) {} break; } } }
if (_sn.components.numItems < _st && !coNotre(_sn)) { _si++; continue; }
_so = coNotre(_sn); if (_so) { var _sv = [14, 15, 19, 20, 21, 22, 24]; for (_sm = 0; _sm < _sv.length; _sm++) _so.properties[_sv[_sm]].setValue(0, false); _sj++; }
}
return "OK:" + _si + "/" + _sj;
} catch (_sx) { return "ERR:" + _sx.toString() + " (ligne " + _sx.line + ")"; }
}
function coVoir(_sy) {
try { var _sz = app.project.activeSequence, _t0 = 0; for (var _t1 = 0; _t1 < _sz.videoTracks.numTracks; _t1++) for (var _t2 = 0; _t2 < _sz.videoTracks[_t1].clips.numItems; _t2++) { var _t3 = _sz.videoTracks[_t1].clips[_t2]; if (coEstStyle(_t3)) { _t3.disabled = !_sy; _t0++; } } return "OK:" + _t0; } catch (_t4) { return "ERR:" + _t4.toString(); }
}
function coLutCherche() { try { var _t5 = [Folder.myDocuments.fsName + "/LUT RED", Folder.desktop.fsName + "/Ressources/LUT conversion panasonic"], _t6, _t7; for (_t6 = 0; _t6 < _t5.length; _t6++) { var _t8 = new Folder(_t5[_t6]).getFiles("*.cube"), _t9 = null; for (_t7 = 0; _t8 && _t7 < _t8.length; _t7++) if (!/^\._/.test(_t8[_t7].name) && /v-?709/i.test(decodeURI(_t8[_t7].name)) && !_t9) _t9 = _t8[_t7]; if (_t9) return "OK:" + _t9.fsName; } return "OK:"; } catch (_ta) { return "OK:"; } }
function coBaseModele(_tb) { var _tc = rtDossier(false); if (!_tc) return null; for (var _td = 0; _td < _tc.children.numItems; _td++) if (_tc.children[_td].name === _tb) return _tc.children[_td]; return null; }
function coBasePret(_te) { return coBaseModele(_te) ? "OK:1" : "OK:0"; }
function coBaseImport(_tf, _tg) {
var _th = app.project.activeSequence.sequenceID;
try {
var _ti = rtDossier(true); app.project.importFiles([_tf], true, _ti, false);
function _tj(_tm) { for (var _tn = _tm.children.numItems - 1; _tn >= 0; _tn--) { var _to = _tm.children[_tn]; if (_to.type === 2) _tj(_to); else if (_to.isSequence() && _to.name === "RED_TMP") { for (var _tp = app.project.sequences.numSequences - 1; _tp >= 0; _tp--) if (app.project.sequences[_tp].projectItem.nodeId === _to.nodeId) { app.project.deleteSequence(app.project.sequences[_tp]); break; } } else if (_to.name === _tg && _tm !== _ti) _to.moveBin(_ti); } }
_tj(_ti); var _tk = app.project.rootItem; for (var _tl = _tk.children.numItems - 1; _tl >= 0; _tl--) if (_tk.children[_tl].name === _tg) _tk.children[_tl].moveBin(_ti);
rtRetour(_th); return coBaseModele(_tg) ? "OK" : "ERR:Calque 709 introuvable après import.";
} catch (_tq) { rtRetour(_th); return "ERR:" + _tq.toString() + " (ligne " + _tq.line + ")"; }
}
function coTrouveBase(_tr) { for (var _ts = 0; _ts < _tr.videoTracks.numTracks; _ts++) for (var _tt = 0; _tt < _tr.videoTracks[_ts].clips.numItems; _tt++) if (coEstBase(_tr.videoTracks[_ts].clips[_tt])) return { c: _tr.videoTracks[_ts].clips[_tt], p: _ts }; return null; }
function coBase(_tu) {
var _tv = null;
try {
var _tw = app.project.activeSequence, _tx, _ty, _tz; if (!_tw || _tw.sequenceID !== _tu.id) return "ERR:La séquence a changé."; var _u0 = coTrouveBase(_tw), _u1 = _u0 ? _u0.c : null, _u2 = Number(_tw.timebase), _u3 = Number(_tu.fin), _u4 = _u0 ? _u0.p : -1;
if (_tu.nom && (!_u1 || _u1.projectItem.name !== _tu.nom)) {
var _u5 = coBaseModele(_tu.nom), _u6 = -1; if (!_u5) return "ERR:Calque 709 absent."; if (!(_u3 > 0)) return "ERR:La séquence est vide.";
if (_u1) { _u1.remove(false, false); _u1 = null; }
else {
for (_ty = 0; _ty < _tw.videoTracks.numTracks; _ty++) for (_tx = 0; _tx < _tw.videoTracks[_ty].clips.numItems; _tx++) { _tz = _tw.videoTracks[_ty].clips[_tx]; if (coFilme(_tz) && !/\.(png|psd|ai|tif|tiff|jpg|jpeg|gif|mogrt)$/i.test(_tz.projectItem.getMediaPath())) _u6 = _ty; }
if (_u6 < 0) return "ERR:Aucun plan filmé dans cette séquence."; _u4 = _u6 + 1;
if (_u4 >= _tw.videoTracks.numTracks || _tw.videoTracks[_u4].clips.numItems || _tw.videoTracks[_u4].isLocked() || _tw.videoTracks[_u4].isMuted()) { var _u7 = _tw.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _u4, 0); if (_tw.videoTracks.numTracks <= _u7 || _tw.videoTracks[_u4].clips.numItems) return "ERR:Libère la piste vidéo juste au-dessus de tes plans."; }
}
_u5.setInPoint(0, 4); _u5.setOutPoint(_u3 / RT_TICKS, 4); _tw.videoTracks[_u4].overwriteClip(_u5, rtT(0)); for (_tx = 0; _tx < _tw.videoTracks[_u4].clips.numItems; _tx++) if (_tw.videoTracks[_u4].clips[_tx].projectItem.name === _tu.nom) _u1 = _tw.videoTracks[_u4].clips[_tx]; if (!_u1) return "ERR:Calque non posé."; _tv = _u1; _u1.name = CO_BASE + " " + _tu.lut;
}
if (!_u1) return "ERR:Pose d'abord la base 709."; if (_u3 > 0 && Math.abs(Number(_u1.end.ticks) - _u3) > _u2 / 2) _u1.end = rtT(_u3);
var _u8 = []; coNote(_u1.components[0], [[0, _tu.dose]], _u8); coEcrisTout(_u8, true); if (rtOff(_u1)) _u1.disabled = false; return "OK:" + (_tv ? 1 : 0);
} catch (_u9) { try { if (_tv) _tv.remove(false, false); } catch (_ua) {} return "ERR:" + _u9.toString() + " (ligne " + _u9.line + ")"; }
}
function coBaseEnleve() { try { var _ub = app.project.activeSequence, _uc = 0, _ud; while (_uc < 5000 && (_ud = coTrouveBase(_ub))) { _ud.c.remove(false, false); _uc++; } return "OK:" + _uc; } catch (_ue) { return "ERR:" + _ue.toString(); } }
function coTrouveStyle(_uf) { for (var _ug = _uf.videoTracks.numTracks - 1; _ug >= 0; _ug--) for (var _uh = 0; _uh < _uf.videoTracks[_ug].clips.numItems; _uh++) if (coEstStyle(_uf.videoTracks[_ug].clips[_uh])) return { c: _uf.videoTracks[_ug].clips[_uh], p: _ug }; return null; }
function coStyleEnleve() { try { var _ui = app.project.activeSequence, _uj = 0, _uk; while (_uj < 5000 && (_uk = coTrouveStyle(_ui))) { _uk.c.remove(false, false); _uj++; } return "OK:" + _uj; } catch (_ul) { return "ERR:" + _ul.toString(); } }
function coTrouveFx(_um, _un) {
for (var _uo = 0; _uo < _um.components.numItems; _uo++) { var _up = _um.components[_uo]; if (_up.matchName !== _un.m) continue; if (!_un.sel || Math.abs(Number(_up.properties[_un.sel[0]].getValue()) - _un.sel[1]) < 1) return { k: _up, i: _uo }; }
return null;
}
function coPoseFx(_uq, _ur, _us) {
var _ut = _uq.components.numItems, _uu = coQe(_ur, _uq.start.ticks); if (!_uu) return null; _uu.addVideoEffect(qe.project.getVideoEffectByName(_us)); return _uq.components.numItems === _ut + 1 ? _uq.components[2] : null;
}
function coNoteFx(_uv, _uw, _ux) {
var _uy, _uz = []; for (_uy = 0; _uy < _uw.v.length; _uy++) if (_uw.on || _uw.v[_uy][1] === 0) _uz.push(_uw.v[_uy]); coNote(_uv, _uz, _ux); if (!_uw.coul || !_uw.on) return;
var _v0 = _uv.properties[_uw.coul[0]], _v1 = _uv.matchName + "|coul|" + _uw.coul.join(), _v2 = null; try { _v2 = String(_v0.getColorValue()); } catch (_v3) {}
if (_v2 !== null && (_v2 === "255," + _uw.coul.slice(1).join() || _v2 === CO_LU[_v1])) return; _v0.setColorValue(255, _uw.coul[1], _uw.coul[2], _uw.coul[3], false); try { CO_LU[_v1] = String(_v0.getColorValue()); } catch (_v4) {}
}
function coStyle(_v5) {
var _v6 = null, _v7 = null;
try {
var _v8 = app.project.activeSequence, _v9, _va, _vb, _vc; if (!_v8 || _v8.sequenceID !== _v5.id) return "ERR:La séquence a changé.";
_v9 = Number(_v8.timebase); var _vd = coTrouveStyle(_v8), _ve = _vd ? _vd.c : null, _vf = _v5.fx || [], _vg = _vd ? _vd.p : -1, _vh = 0, _vi = Number(_v5.fin), _vj = [], _vk, _vl;
if (_ve) {
var _vm = 1e9, _vn = false;
for (_va = 0; _va < _vf.length; _va++) { _vl = coTrouveFx(_ve, _vf[_va]); if (_vl) { if (_vl.i > _vm) _vn = true; _vm = _vl.i; } }
for (_va = 0; _va < _vf.length; _va++) if (_vf[_va].on && !coTrouveFx(_ve, _vf[_va])) { if (_vf[_va].avant) _vn = true; for (_vb = _va + 1; _vb < _vf.length; _vb++) if (coTrouveFx(_ve, _vf[_vb])) _vn = true; }
if (_vn) { _v7 = { d: Number(_ve.start.ticks), f: Number(_ve.end.ticks) }; if (_v8.videoTracks[_vg].isLocked()) return "ERR:La piste du style est verrouillée."; }
}
if (_v5.vite && (!_ve || _v7)) return "ERR:relire";
if (!_ve || _v7) {
var _vo = rtModele(_v8), _vp = [coEffet(["ASC CDL"]), coEffet(["Couleur Lumetri", "Lumetri Color"])], _vq = -1;
if (!_vo) return "ERR:Calque modèle absent."; if (!_vp[0] || !_vp[1]) return "ERR:Effet couleur introuvable dans ce Premiere."; if (!(_vi > 0)) return "ERR:La séquence est vide.";
if (_v7) { _vh = _v7.d; _vi = _v7.f; _ve.remove(false, false); }
else {
for (_vc = 0; _vc < _v8.videoTracks.numTracks; _vc++) if (_v8.videoTracks[_vc].clips.numItems) _vq = _vc;
for (_vc = _vq + 1; _vc < _v8.videoTracks.numTracks && _vg < 0; _vc++) if (!_v8.videoTracks[_vc].isLocked() && !_v8.videoTracks[_vc].isMuted()) _vg = _vc;
if (_vg < 0) { var _vr = _v8.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _vr, 0); if (_v8.videoTracks.numTracks <= _vr) return "ERR:Ajoute une piste vidéo en haut."; _vg = _vr; }
}
_vo.setInPoint(0, 4); _vo.setOutPoint((_vi - _vh) / RT_TICKS, 4); _v8.videoTracks[_vg].overwriteClip(_vo, rtT(_vh)); _ve = null;
for (_va = 0; _va < _v8.videoTracks[_vg].clips.numItems; _va++) if (Math.abs(Number(_v8.videoTracks[_vg].clips[_va].start.ticks) - _vh) < _v9 / 2) _ve = _v8.videoTracks[_vg].clips[_va];
if (!_ve) return "ERR:Calque non posé."; _v6 = _ve;
if (Math.abs(Number(_ve.end.ticks) - _vi) > _v9 / 2) _ve.end = rtT(_vi);
_ve.name = CO_NOM;
for (_va = 0; _va < _vf.length; _va++) if (_vf[_va].avant && _vf[_va].on) { _vk = coEffet(_vf[_va].noms); if (_vk) coPoseFx(_ve, _vg, _vk); }
if (!coPoseFx(_ve, _vg, _vp[0]) || !coPoseFx(_ve, _vg, _vp[1])) { _ve.remove(false, false); return "ERR:Effets du style non posés."; }
}
for (_va = 0; _va < _vf.length; _va++) if (_vf[_va].on && !coTrouveFx(_ve, _vf[_va])) {
_vk = coEffet(_vf[_va].noms); _vb = _vk ? coPoseFx(_ve, _vg, _vk) : null; if (!_vb) { _vj.push(_vf[_va].k); continue; } if (_vf[_va].sel) _vb.properties[_vf[_va].sel[0]].setValue(_vf[_va].sel[1], false);
}
var _vs = null, _vt = null, _vu = []; for (_vb = 0; _vb < _ve.components.numItems; _vb++) { if (_ve.components[_vb].matchName === CO_CDL) _vs = _ve.components[_vb]; if (_ve.components[_vb].matchName === CO_LUM) _vt = _ve.components[_vb]; }
if (!_vs || !_vt) { if (_v6) _v6.remove(false, false); return "ERR:Effets du style introuvables."; }
for (_va = 0; _va < _v5.cdl.length; _va++) coNote(_vs, [[_va, _v5.cdl[_va]]], _vu);
coNote(_vt, _v5.lum, _vu);
for (_va = 0; _va < _vf.length; _va++) if (_vl = coTrouveFx(_ve, _vf[_va])) coNoteFx(_vl.k, _vf[_va], _vu);
coNote(_ve.components[0], [[0, _v5.force]], _vu); coEcrisTout(_vu, true); if (_ve.name !== _v5.nom) _ve.name = _v5.nom; if (rtOff(_ve)) _ve.disabled = false;
return "OK:" + Math.round(Number(_ve.end.ticks) / _v9) + "/" + Math.round(Number(_v5.fin) / _v9) + "/" + _vj.join(",");
} catch (_vv) { try { if (_v6) _v6.remove(false, false); } catch (_vw) {} return "ERR:" + _vv.toString() + " (ligne " + _vv.line + ")"; }
}
var SFX_NOM = "SFX · ";
function sfxItem(_vx) {
var _vy = app.project.rootItem, _vz = null, _w0, _w1 = new File(_vx).fsName; for (_w0 = 0; _w0 < _vy.children.numItems; _w0++) if (_vy.children[_w0].name === "RED SFX" && _vy.children[_w0].type === 2) _vz = _vy.children[_w0];
if (!_vz) _vz = _vy.createBin("RED SFX");
function _w2() { for (var _w4 = _vz.children.numItems - 1; _w4 >= 0; _w4--) try { if (rtMeme(_vz.children[_w4].getMediaPath(), _w1)) return _vz.children[_w4]; } catch (_w5) {} return null; }
var _w3 = _w2(); if (_w3) return _w3; if (!new File(_vx).exists) return null; app.project.importFiles([_w1], true, _vz, false); return _w2();
}
function sfxTrouve(_w6, _w7, _w8) { if (_w7 >= _w6.audioTracks.numTracks) return null; var _w9 = _w6.audioTracks[_w7].clips; for (var _wa = 0; _wa < _w9.numItems; _wa++) if (String(_w9[_wa].start.ticks) === String(_w8) && _w9[_wa].name.indexOf(SFX_NOM) === 0) return _w9[_wa]; return null; }
function sfxPose(_wb) {
var _wc = null;
try {
var _wd = app.project.activeSequence, _we, _wf; if (!_wd) return "ERR:Ouvre une séquence d'abord."; if (_wb.seq && _wb.seq !== _wd.sequenceID) return "ERR:La séquence a changé.";
var _wg = sfxItem(_wb.f); if (!_wg) return "ERR:Son introuvable : " + _wb.nom;
var _wh = Number(_wd.timebase), _wi = RT_TICKS, _wj = Number(_wb.cible), _wk = _wj - _wb.pic / _wb.v * _wi, _wl = 0; if (_wk < 0) { _wl = -_wk / _wi * _wb.v; _wk = 0; }
_wk = Math.round(_wk / _wh) * _wh; var _wm = _wk + (_wb.fin - _wl) / _wb.v * _wi, _wn = _wh * 4, _wo = _wk + (_wb.duree - _wl) * _wi; if (_wm - _wk < _wh * 2) return "ERR:Son trop court à cet endroit.";
var _wp = _wb.ancien ? sfxTrouve(_wd, _wb.ancien.piste, _wb.ancien.start) : null, _wq = _wp ? _wb.ancien.piste : -1; if (_wb.ancien && !_wp) return "ERR:Ce son a été déplacé ou enlevé : repose-le."; if (_wp) _wp.remove(false, false);
function _wr(_x1) { var _x2 = _wd.audioTracks[_x1]; try { if (_x2.isLocked() || _x2.isMuted()) return false; } catch (_x4) {} for (var _x3 = 0; _x3 < _x2.clips.numItems; _x3++) if (Number(_x2.clips[_x3].start.ticks) < Math.max(_wm, _wo) + _wn && Number(_x2.clips[_x3].end.ticks) > _wk - _wn) return false; return true; }
var _ws = _wq >= 0 && _wr(_wq) ? _wq : -1; for (_wf = 1; _wf < _wd.audioTracks.numTracks && _ws < 0; _wf++) if (_wr(_wf)) _ws = _wf;
app.enableQE(); if (_ws < 0) { var _wt = _wd.audioTracks.numTracks; qe.project.getActiveSequence().addTracks(0, 0, 1, 1, _wt); if (_wd.audioTracks.numTracks <= _wt) return "ERR:Ajoute une piste audio libre."; _ws = _wt; }
_wg.setInPoint(_wl, 4); _wg.setOutPoint(_wb.duree, 4); var _wu = _wd.audioTracks[_ws]; _wu.overwriteClip(_wg, rtT(_wk));
for (_we = 0; _we < _wu.clips.numItems; _we++) if (Math.abs(Number(_wu.clips[_we].start.ticks) - _wk) < _wh / 2) _wc = _wu.clips[_we]; if (!_wc) return "ERR:Son non posé.";
_wc.name = SFX_NOM + _wb.nom; var _wv = 1;
if (Math.abs(_wb.v - 1) > 0.004) {
var _ww = qe.project.getActiveSequence().getAudioTrackAt(_ws), _wx = null; for (_we = 0; _we < _ww.numItems; _we++) { var _wy = _ww.getItemAt(_we); if (_wy && _wy.type === "Clip" && String(_wy.start.ticks) === String(_wc.start.ticks)) _wx = _wy; }
if (_wx) _wx.setSpeed(_wb.v, "", false, _wb.ton === true, false);
for (_we = 0; _we < _wu.clips.numItems; _we++) if (Math.abs(Number(_wu.clips[_we].start.ticks) - _wk) < _wh / 2) _wc = _wu.clips[_we];
_wv = Number(_wc.getSpeed()) || 1; if (Math.abs(_wv - 1) < 0.004 && _wx) _wv = _wb.v;
}
_wc.end = rtT(Number(_wc.start.ticks) + Math.max(_wh, Math.round((_wb.fin - _wl) / _wv * _wi / _wh) * _wh));
var _wz = _wj - (Number(_wc.start.ticks) + (_wb.pic - _wl) / _wv * _wi); if (!_wl && Math.abs(_wz) > _wh / 2 && Math.abs(_wz) < _wn) { var _x0 = new Time(); _x0.ticks = String(Math.round(_wz / _wh) * _wh); _wc.move(_x0); }
_wc.components[0].properties[1].setValue(Math.pow(10, (Math.min(15, _wb.db) - 15) / 20), true);
return "OK:" + _ws + "/" + _wc.start.ticks + "/" + Math.round((Number(_wc.start.ticks) + (_wb.pic - _wl) / _wv * _wi - _wj) / _wi * 1000) + "/" + Math.round(_wv * 100);
} catch (_x5) { try { if (_wc) _wc.remove(false, false); } catch (_x6) {} return "ERR:" + _x5.toString() + " (ligne " + _x5.line + ")"; }
}
function sfxEnleve(_x7) {
try {
var _x8 = app.project.activeSequence, _x9 = 0, _xa, _xb, _xc; if (!_x8) return "ERR:Ouvre une séquence d'abord.";
if (_x7) { for (_xa = 0; _xa < _x7.length; _xa++) { _xc = sfxTrouve(_x8, _x7[_xa][0], _x7[_xa][1]); if (_xc) { _xc.remove(false, false); _x9++; } } return "OK:" + _x9; }
var _xd = Number(_x8.getPlayerPosition().ticks); for (_xb = _x8.audioTracks.numTracks - 1; _xb >= 0 && !_x9; _xb--) for (_xa = 0; _xa < _x8.audioTracks[_xb].clips.numItems; _xa++) { _xc = _x8.audioTracks[_xb].clips[_xa]; if (_xc.name.indexOf(SFX_NOM) === 0 && Number(_xc.start.ticks) <= _xd && Number(_xc.end.ticks) > _xd) { _xc.remove(false, false); _x9++; break; } }
return "OK:" + _x9;
} catch (_xe) { return "ERR:" + _xe.toString(); }
}
var LUM_NOM = "LUMIÈRE ";
function lumEst(_xf) { return _xf.name.indexOf(LUM_NOM) === 0; }
function lumDansPlan(_xg, _xh) {
for (var _xi = _xg.videoTracks.numTracks - 1; _xi >= 0; _xi--) { var _xj = _xg.videoTracks[_xi]; if (_xj.isMuted()) continue; for (var _xk = 0; _xk < _xj.clips.numItems; _xk++) { var _xl = _xj.clips[_xk]; if (Number(_xl.start.ticks) <= _xh && Number(_xl.end.ticks) > _xh && !lumEst(_xl) && coFilme(_xl)) return { c: _xl, p: _xi }; } }
return null;
}
function lumFiche(_xm, _xn, _xo) { return { p: _xo, s: String(_xn.start.ticks), e: String(_xn.end.ticks), nom: _xn.name }; }
function rtChoisi(_xp, _xq) { try { var _xr = _xp.getSelection(), _xs; if (!_xr) return true; for (_xs = 0; _xs < _xr.length; _xs++) if (_xr[_xs] && _xq(_xr[_xs])) return true; return false; } catch (_xt) { return true; } }
function lumPlan(_xu) {
try {
var _xv = app.project.activeSequence; if (!_xv) return rtJson({ err: "Ouvre une séquence d'abord." });
var _xw = Number(_xv.getPlayerPosition().ticks), _xx = [], _xy, _xz, _y0, _y1 = null, _y2 = 0, _y3 = null, _y4 = "", _y5 = _xv.videoTracks, _y6 = _y5.numTracks, _y7, _y8, _y9, _ya = _xu || rtChoisi(_xv, lumEst);
for (_xy = 0; _xy < _y6; _xy++) {
_y7 = _y5[_xy].clips; _y8 = _y7.numItems; if (!_y8) continue; _y9 = _y5[_xy].isMuted();
for (_xz = 0; _xz < _y8; _xz++) {
_y0 = _y7[_xz];
if (_ya && _y0.isSelected()) { if (lumEst(_y0)) { _y2++; _y1 = { piste: _xy, start: String(_y0.start.ticks), nom: _y0.name }; } else if (_xu && coFilme(_y0)) _xx.push(lumFiche(_xv, _y0, _xy)); }
if (_xu || Number(_y0.start.ticks) > _xw || Number(_y0.end.ticks) <= _xw) continue;
if (lumEst(_y0)) { if (!rtOff(_y0)) _y4 += "L"; continue; } if (poEst(_y0)) { if (!rtOff(_y0)) _y4 += "P"; continue; }
if (!_y9 && !(_y3 && _y3.p === _xy) && coFilme(_y0)) _y3 = { c: _y0, p: _xy };
}
}
if (_y3) _xx.push(lumFiche(_xv, _y3.c, _y3.p));
var _yb = ""; try { _yb = new File(rtChemin(app.project.path)).parent.fsName; } catch (_yc) {}
return rtJson({ id: _xv.sequenceID, w: Number(_xv.frameSizeHorizontal), h: Number(_xv.frameSizeVertical), im: Number(_xv.timebase), fps: RT_TICKS / Number(_xv.timebase), pos: String(_xw), dossier: _yb, lum: _y2 === 1 ? _y1 : null, ici: _xu ? null : _y4, plans: _xx });
} catch (_yd) { return rtJson({ err: _yd.toString() + " (ligne " + _yd.line + ")" }); }
}
var lumJpg = true;
function lumPhoto(_ye, _yf) {
var _yg = app.project.activeSequence; if (rtSuite(_yg, Number(_yg.getPlayerPosition().ticks), 1, [_ye], "jpg", !_yf)) return;
if (lumJpg) { try {
var _yh = new File(_ye).fsName, _yi = new File(_yh + ".jpg"), _yj, _yk = new File(_yh), _yl = qe.project.getActiveSequence(); if (_yi.exists) _yi.remove(); _yl.exportFrameJPEG(_yl.CTI.timecode, _yh);
for (_yj = 0; _yj < 8; _yj++) { if (_yi.exists && _yi.length > 0) return; if (_yk.exists && _yk.length > 0 && _yk.rename(decodeURI(_yi.name))) return; $.sleep(40); }
} catch (_ym) {} lumJpg = false; }
rtPhotoPng(_ye);
}
function lumVue(_yn) { try { if (!app.project.activeSequence) return "NON"; app.enableQE(); lumPhoto(_yn); return "OK"; } catch (_yo) { return "ERR:" + _yo.toString(); } }
function lumPhotos(_yp, _yq, _yr, _ys, _yt) {
var _yu = app.project.activeSequence, _yv = [], _yw = "OK", _yx, _yy = null, _yz, _z0, _z1;
try {
if (!_yu || _yu.sequenceID !== _yp) return "ERR:La séquence a changé."; var _z2 = coPlan(_yq, _yr); if (!_z2) return "ERR:Le plan a bougé, recommence.";
var _z3 = Number(_yu.timebase), _z4 = Number(_z2.start.ticks), _z5 = _z4 + _ys[0] * _z3, _z6 = _z4 + (_ys[_ys.length - 1] + 1) * _z3; _yy = _yu.getPlayerPosition().ticks;
for (_yz = _yq + 1; _yz < _yu.videoTracks.numTracks; _yz++) for (_z0 = 0; _z0 < _yu.videoTracks[_yz].clips.numItems; _z0++) { _yx = _yu.videoTracks[_yz].clips[_z0]; if (Number(_yx.start.ticks) < _z6 && Number(_yx.end.ticks) > _z5 && !rtOff(_yx) && !coEstBase(_yx)) { _yx.disabled = true; _yv.push(_yx); } }
app.enableQE(); var _z7 = _ys[_ys.length - 1] - _ys[0] + 1, _z8 = []; for (_z0 = 0; _z0 < _z7; _z0++) _z8.push(null); for (_z0 = 0; _z0 < _ys.length; _z0++) _z8[_ys[_z0] - _ys[0]] = _yt + _ys[_z0];
if (_z7 > 3 * _ys.length || !rtSuite(_yu, _z5, _z7, _z8, "jpg", true)) for (_z0 = 0; _z0 < _ys.length; _z0++) { _yu.setPlayerPosition(String(_z4 + _ys[_z0] * _z3)); lumPhoto(_yt + _ys[_z0]); }
} catch (_z9) { _yw = "ERR:" + _z9.toString(); }
for (_z1 = 0; _z1 < _yv.length; _z1++) try { _yv[_z1].disabled = false; } catch (_za) {}
if (_yy !== null) try { _yu.setPlayerPosition(String(_yy)); } catch (_zb) {}
return _yw;
}
function lumItem(_zc) {
var _zd = app.project.rootItem, _ze = null, _zf, _zg = new File(_zc).fsName; for (_zf = 0; _zf < _zd.children.numItems; _zf++) if (_zd.children[_zf].name === "RED LUMIÈRES" && _zd.children[_zf].type === 2) _ze = _zd.children[_zf];
if (!_ze) _ze = _zd.createBin("RED LUMIÈRES");
function _zh() { for (var _zj = _ze.children.numItems - 1; _zj >= 0; _zj--) try { if (rtMeme(_ze.children[_zj].getMediaPath(), _zg)) return _ze.children[_zj]; } catch (_zk) {} return null; }
var _zi = _zh(); if (_zi) return _zi; if (!new File(_zc).exists) return null; app.project.importFiles([_zg], true, _ze, false); return _zh();
}
function lumTrouve(_zl, _zm) { if (!_zm || _zm.piste >= _zl.videoTracks.numTracks) return null; var _zn = _zl.videoTracks[_zm.piste].clips; for (var _zo = 0; _zo < _zn.numItems; _zo++) if (String(_zn[_zo].start.ticks) === String(_zm.start) && lumEst(_zn[_zo])) return _zn[_zo]; return null; }
function lumGlow(_zp, _zq, _zr, _zs) {
var _zt = app.project.activeSequence, _zu, _zv, _zw, _zx = Number(_zq), _zy = Number(_zr), _zz, _100; for (_zu = _zp + 1; _zu < _zt.videoTracks.numTracks; _zu++) { _zw = _zt.videoTracks[_zu].clips; var _101 = false; for (_zv = 0; _zv < _zw.numItems; _zv++) { _zz = _zw[_zv]; _100 = Math.min(_zy, Number(_zz.end.ticks)) - Math.max(_zx, Number(_zz.start.ticks)); if (_100 <= 0) continue; if (_zz.name === LUM_NOM + _zs && _100 > (_zy - _zx) / 2 && _100 > (Number(_zz.end.ticks) - Number(_zz.start.ticks)) / 2) return "OK:" + rtJson({ piste: _zu, start: String(_zz.start.ticks) }); if (!lumEst(_zz) && coFilme(_zz) && Math.abs(Number(_zz.start.ticks) - _zx) < Number(_zt.timebase)) _101 = true; } if (_101) break; } return "OK:null";
}
function lumLa(_102) { return lumTrouve(app.project.activeSequence, _102) ? "OK:1" : "OK:0"; }
function lumPose(_103) {
var _104 = null;
try {
var _105 = app.project.activeSequence, _106, _107, _108; if (!_105 || _105.sequenceID !== _103.id) return "ERR:La séquence a changé."; var _109 = coPlan(_103.p, _103.s); if (!_109) return "ERR:Le plan a bougé, recommence.";
var _10a = _103.suite ? poItem(_103.f, true, RT_TICKS / Number(_105.timebase)) : lumItem(_103.f); if (!_10a) return "ERR:Image de lumière introuvable.";
var _10b = Number(_105.timebase), _10c = Number(_109.start.ticks), _10d = Number(_109.end.ticks), _10e = lumTrouve(_105, _103.ancien), _10f = _10e ? _103.ancien.piste : -1; if (_10e) _10e.remove(false, false);
_10a.setInPoint(0, 4); _10a.setOutPoint((_10d - _10c - _10b / 4) / RT_TICKS, 4); var _10g = _10d;
function _10h(_10q) { var _10r = _105.videoTracks[_10q]; if (_10r.isLocked() || _10r.isMuted()) return false; for (var _10s = 0; _10s < _10r.clips.numItems; _10s++) if (Number(_10r.clips[_10s].start.ticks) < Math.max(_10d, _10g) - _10b / 2 && Number(_10r.clips[_10s].end.ticks) > _10c + _10b / 2) return false; return true; }
var _10i = _10f > _103.p && _10h(_10f) ? _10f : -1; for (_107 = _103.p + 1; _107 < _105.videoTracks.numTracks && _10i < 0; _107++) if (_10h(_107)) _10i = _107;
if (_10i < 0) { app.enableQE(); var _10j = _105.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _10j, 0); if (_105.videoTracks.numTracks <= _10j) return "ERR:Ajoute une piste vidéo libre au-dessus."; _10i = _10j; }
var _10k = _105.videoTracks[_10i]; _10k.overwriteClip(_10a, rtT(_10c)); for (_108 = 0; _108 < _10k.clips.numItems; _108++) if (Math.abs(Number(_10k.clips[_108].start.ticks) - _10c) < _10b / 2) _104 = _10k.clips[_108]; if (!_104) return "ERR:Lumière non posée.";
_104.end = rtT(_10d); if (Math.abs(Number(_104.end.ticks) - _10d) > _10b) { _104.remove(false, false); return "ERR:Longueur refusée par Premiere."; }
_104.name = LUM_NOM + _103.nom; var _10l = _104.components[0], _10m = _104.components[1], _10n = Number(_104.inPoint.ticks);
_10l.properties[1].setValue(22, false); _10m.properties[1].setValue(_103.ech, false); _10m.properties[4].setValue(_103.rot, false);
function _10o(_10t, _10u, _10v) { if (_10u.length === 1) { _10t.setValue(_10v(_10u[0]), false); return; } _10t.setTimeVarying(true); for (var _10w = 0; _10w < _10u.length; _10w++) { var _10x = new Time(); _10x.ticks = String(Math.round(_10n + _10u[_10w][0] * _10b)); _10t.addKey(_10x); _10t.setValueAtKey(_10x, _10v(_10u[_10w]), _10w === _10u.length - 1); } }
_10o(_10l.properties[0], _103.V, function (_10y) { return _10y[1]; }); _10o(_10m.properties[0], _103.P, function (_10z) { return [_10z[1], _10z[2]]; });
try { var _10p = _105.getSelection(); for (_106 = 0; _10p && _106 < _10p.length; _106++) _10p[_106].setSelected(false, false); _104.setSelected(false, true); } catch (_110) {}
return "OK:" + _10i + "/" + _104.start.ticks;
} catch (_111) { try { if (_104) _104.remove(false, false); } catch (_112) {} return "ERR:" + _111.toString() + " (ligne " + _111.line + ")"; }
}
function lumEnleve() {
try {
var _113 = app.project.activeSequence, _114 = 0, _115, _116, _117; if (!_113) return "ERR:Ouvre une séquence d'abord."; var _118 = Number(_113.getPlayerPosition().ticks);
for (_115 = _113.videoTracks.numTracks - 1; _115 >= 0; _115--) for (_116 = _113.videoTracks[_115].clips.numItems - 1; _116 >= 0; _116--) { _117 = _113.videoTracks[_115].clips[_116]; if (lumEst(_117) && _117.isSelected()) { _117.remove(false, false); _114++; } }
for (_115 = _113.videoTracks.numTracks - 1; _115 >= 0 && !_114; _115--) for (_116 = 0; _116 < _113.videoTracks[_115].clips.numItems; _116++) { _117 = _113.videoTracks[_115].clips[_116]; if (lumEst(_117) && Number(_117.start.ticks) <= _118 && Number(_117.end.ticks) > _118) { _117.remove(false, false); _114++; break; } }
return "OK:" + _114;
} catch (_119) { return "ERR:" + _119.toString(); }
}
function cbCouleur(_11a) { try { var _11b = _11a.getColorValue(); return !!_11b && _11b.length === 4; } catch (_11c) { return false; } }
function cbPlan(_11d, _11e, _11f) {
var _11g = { p: _11e, s: String(_11d.start.ticks), nom: _11d.name, P: [] }, _11h, _11i, _11j, _11k, _11l, _11m, _11n, _11o = 1, _11p = false; try { _11o = Math.abs(_11d.getSpeed()) || 1; _11p = !!_11d.isSpeedReversed(); } catch (_11q) {}
try { _11g.inv = _11p || Math.abs(Number(_11d.outPoint.ticks) - Number(_11d.inPoint.ticks) - Number(_11d.end.ticks) + Number(_11d.start.ticks)) > RT_TICKS / 10; } catch (_11r) {}
_11g.v = _11o; _11g.tete = String(Math.round(_11o * (Number(_11d.inPoint.ticks) + (_11p ? Number(_11d.end.ticks) - _11f : _11f - Number(_11d.start.ticks)))));
for (_11h = 0; _11h < _11d.components.numItems; _11h++) for (_11i = 0; _11i < _11d.components[_11h].properties.numItems; _11i++) {
_11l = _11d.components[_11h].properties[_11i]; try { if (!_11l.isTimeVarying()) continue; _11k = _11l.getKeys(); if (!_11k || _11k.length < 2) continue; if (cbCouleur(_11l)) continue; _11n = []; for (_11j = 0; _11j < _11k.length && _11n; _11j++) { _11m = _11l.getValueAtKey(_11k[_11j]); if (typeof _11m === "number") _11n.push([String(_11k[_11j].ticks), _11m]); else if (_11m && _11m.length === 2 && typeof _11m[0] === "number") _11n.push([String(_11k[_11j].ticks), [_11m[0], _11m[1]]]); else _11n = null; } if (_11n) _11g.P.push({ c: _11h, i: _11i, m: _11d.components[_11h].matchName, n: _11l.displayName, K: _11n }); } catch (_11s) {}
}
return _11g;
}
function cbNous(_11t) { return rtEstRed(_11t) || lumEst(_11t) || poEst(_11t) || /^3D( ·| FOND)/.test(_11t.name); }
function cbLit() {
try {
var _11u = app.project.activeSequence, _11v = [], _11w, _11x, _11y, _11z, _120 = 0; if (!_11u) return rtJson({ err: "Ouvre une séquence d'abord." }); var _121 = Number(_11u.getPlayerPosition().ticks);
for (_11w = 0; _11w < _11u.videoTracks.numTracks; _11w++) for (_11x = 0; _11x < _11u.videoTracks[_11w].clips.numItems && _11v.length < 40; _11x++) { _11y = _11u.videoTracks[_11w].clips[_11x]; if (_11y.isSelected() && !cbNous(_11y)) { _120++; _11z = cbPlan(_11y, _11w, _121); if (_11z.P.length) _11v.push(_11z); } }
for (_11w = _11u.videoTracks.numTracks - 1; _11w >= 0 && !_120 && !_11v.length; _11w--) if (!_11u.videoTracks[_11w].isMuted()) for (_11x = 0; _11x < _11u.videoTracks[_11w].clips.numItems; _11x++) { _11y = _11u.videoTracks[_11w].clips[_11x]; if (Number(_11y.start.ticks) <= _121 && Number(_11y.end.ticks) > _121 && !cbNous(_11y) && !rtOff(_11y)) { _11z = cbPlan(_11y, _11w, _121); if (_11z.P.length) { _11v.push(_11z); break; } } }
return rtJson({ id: _11u.sequenceID, im: Number(_11u.timebase), choix: _120, L: _11v });
} catch (_122) { return rtJson({ err: _122.toString() + " (ligne " + _122.line + ")" }); }
}
function cbPose(_123) {
try {
var _124 = app.project.activeSequence; if (!_124 || _124.sequenceID !== _123.id) return "ERR:La séquence a changé."; var _125 = _124.videoTracks[_123.p].clips, _126 = null, _127, _128, _129 = 0; for (_127 = 0; _127 < _125.numItems; _127++) if (String(_125[_127].start.ticks) === String(_123.s)) _126 = _125[_127];
var _12a = _126 && _126.components[_123.c]; if (!_12a || _12a.matchName !== _123.m) return "ERR:Le plan a changé, recommence."; var _12b = _12a.properties[_123.i], _12c = Number(_124.timebase) / 4;
function _12d(_12n) { var _12o = new Time(); _12o.ticks = String(Math.round(_12n)); return _12o; }
var _12e = _12b.getKeys(), _12f = []; for (_128 = 0; _128 < _12e.length; _128++) _12f.push(Number(_12e[_128].ticks));
try {
for (_127 = 0; _127 < _123.S.length; _127++) { var _12g = _123.S[_127], _12h = Number(_12g[0]), _12i = Number(_12g[1]), _12j = false; for (_128 = 0; _128 < _12f.length; _128++) if (_12f[_128] > _12h + _12c && _12f[_128] < _12i - _12c) { _12j = true; break; } if (_12j) _12b.removeKeyRange(_12d(_12h + _12c), _12d(_12i - _12c), false); for (_128 = 0; _128 < _12g[2].length; _128++) { var _12k = _12d(_12g[2][_128][0]); _12b.addKey(_12k); _12b.setValueAtKey(_12k, _12g[2][_128][1], false); _129++; } }
} catch (_12p) {
for (_128 = 0; _128 <= _127 && _128 < _123.S.length; _128++) try { _12b.removeKeyRange(_12d(Number(_123.S[_128][0]) + _12c), _12d(Number(_123.S[_128][1]) - _12c), false); } catch (_12q) {} throw _12p;
}
_12e = _12b.getKeys(); _12b.setValueAtKey(_12e[0], _12b.getValueAtKey(_12e[0]), true); var _12l = []; for (_128 = 0; _128 < _12e.length; _128++) { var _12m = _12b.getValueAtKey(_12e[_128]); _12l.push([String(_12e[_128].ticks), typeof _12m === "number" ? _12m : [_12m[0], _12m[1]]]); } return "OK:" + rtJson(_12l);
} catch (_12r) { return "ERR:" + _12r.toString() + " (ligne " + _12r.line + ")"; }
}
var D3_NOM = "3D · ", D3_FOND = "3D FOND";
function d3Est(_12s) { return _12s.name.indexOf(D3_NOM) === 0 || _12s.name.indexOf(D3_FOND) === 0; }
function d3Sous(_12t) {
var _12u = Number(_12t.getPlayerPosition().ticks), _12v, _12w, _12x, _12y = null, _12z = null, _130 = rtParNom(_12t, [D3_NOM, D3_FOND]), _131; if (!_130.length) return null;
function _132(_137) { return _137.nom.indexOf(D3_NOM) === 0; }
for (_12x = 0; _12x < 2 && !_12y; _12x++) for (_12v = 0; _12v < _130.length; _12v++) { _12w = _130[_12v].c; if (_132(_130[_12v]) && (_12x ? Number(_12w.start.ticks) <= _12u && Number(_12w.end.ticks) > _12u : _12w.isSelected())) { _12y = _130[_12v]; break; } }
for (_12v = 0, _12x = null; _12v < _130.length && !_12x; _12v++) if (!_132(_130[_12v]) && _130[_12v].c.isSelected()) _12x = _130[_12v].c;
if (_12x && !(_12y && _12y.c.isSelected())) for (_12v = 0, _131 = null; _12v < _130.length; _12v++) if (_132(_130[_12v]) && String(_130[_12v].c.start.ticks) === String(_12x.start.ticks) && (!_131 || _131.p === _130[_12v].p)) _12y = _131 = _130[_12v];
if (!_12y) return null;
var _133 = [_12y.c], _134 = /\((\d+)\/(\d+)\)$/.exec(_12y.c.name), _135 = true, _136;
while (_134 && _135) { _135 = false; for (_12v = 0; _12v < _130.length; _12v++) { if (_130[_12v].p !== _12y.p || !_132(_130[_12v])) continue; _12w = _130[_12v].c; _136 = /\((\d+)\/(\d+)\)$/.exec(_130[_12v].nom); if (!_136 || _136[2] !== _134[2]) continue; if (String(_12w.end.ticks) === String(_133[0].start.ticks) && Number(_136[1]) === Number(/\((\d+)\//.exec(_133[0].name)[1]) - 1) { _133.unshift(_12w); _135 = true; } else if (String(_12w.start.ticks) === String(_133[_133.length - 1].end.ticks) && Number(_136[1]) === Number(/\((\d+)\//.exec(_133[_133.length - 1].name)[1]) + 1) { _133.push(_12w); _135 = true; } } }
for (_12v = 0; _12v < _130.length && !_12z; _12v++) if (_130[_12v].p < _12y.p && !_132(_130[_12v]) && String(_130[_12v].c.start.ticks) === String(_133[0].start.ticks)) _12z = _130[_12v];
return { o: { c: _133[0], p: _12y.p }, f: _12z, S: _133 };
}
function d3Info() {
try {
var _138 = app.project.activeSequence; if (!_138) return rtJson({ err: "Ouvre une séquence d'abord." }); var _139 = "", _13a = d3Sous(_138); try { _139 = new File(rtChemin(app.project.path)).parent.fsName; } catch (_13b) {}
return rtJson({ id: _138.sequenceID, w: Number(_138.frameSizeHorizontal), h: Number(_138.frameSizeVertical), fps: RT_TICKS / Number(_138.timebase), dossier: _139, sur: _13a ? _13a.o.c.name : "", vs: _13a ? String(_13a.o.c.start.ticks) : "", pos: String(_138.getPlayerPosition().ticks), modele: !!rtModele(_138) });
} catch (_13c) { return rtJson({ err: _13c.toString() + " (ligne " + _13c.line + ")" }); }
}
function d3Suit(_13d) {
try {
var _13e = app.project.activeSequence, _13f, _13g = null, _13h, _13i; if (!_13e) return "NON"; try { _13f = _13e.getSelection(); if (_13f && _13f.length) _13g = _13f[0]; } catch (_13j) {}
_13h = _13e.sequenceID + "|" + _13e.getPlayerPosition().ticks + "|" + (_13g ? _13g.nodeId + "|" + _13g.start.ticks + "|" + _13f.length : ""); if (_13h === _13d) return "=";
_13i = d3Sous(_13e); return rtJson({ cle: _13h, seq: _13e.sequenceID, pos: _13e.getPlayerPosition().seconds, im: Number(_13e.timebase) / RT_TICKS, sur: _13i ? { id: String(_13i.S[0].nodeId), nom: _13i.S[0].name, t0: _13i.S[0].start.seconds, choisi: !!(_13g && d3Est(_13g)) } : null });
} catch (_13k) { return "NON"; }
}
function d3Audio(_13l, _13m) {
try {
var _13n = app.project.activeSequence, _13o = [], _13p = {}, _13q, _13r, _13s, _13t, _13u, _13v; for (_13q = 0; _13q < _13n.audioTracks.numTracks; _13q++) { if (_13n.audioTracks[_13q].isMuted()) continue;
for (_13r = 0; _13r < _13n.audioTracks[_13q].clips.numItems; _13r++) { _13s = _13n.audioTracks[_13q].clips[_13r]; if (_13s.start.seconds >= _13m || _13s.end.seconds <= _13l || rtOff(_13s)) continue; _13t = ""; try { _13t = rtChemin(_13s.projectItem.getMediaPath()); } catch (_13w) {} if (!_13t) continue; _13u = _13t + "|" + _13s.start.ticks; if (_13p[_13u]) continue; _13p[_13u] = 1; _13v = 1; try { _13v = Number(_13s.getSpeed()) || 1; } catch (_13x) {} _13o.push({ f: _13t, a: _13s.start.seconds, b: _13s.end.seconds, e: _13s.inPoint.seconds * _13v, v: _13v }); } }
return rtJson({ L: _13o });
} catch (_13y) { return "ERR:" + _13y.toString(); }
}
function d3Retire(_13z) { for (var _140 = _13z.S.length - 1; _140 >= 0; _140--) _13z.S[_140].remove(false, false); if (_13z.f) _13z.f.c.remove(false, false); }
function d3Item(_141) {
var _142 = app.project.rootItem, _143 = null, _144, _145 = new File(_141).fsName; for (_144 = 0; _144 < _142.children.numItems; _144++) if (_142.children[_144].name === "RED 3D" && _142.children[_144].type === 2) _143 = _142.children[_144];
if (!_143) _143 = _142.createBin("RED 3D");
function _146() { for (var _148 = _143.children.numItems - 1; _148 >= 0; _148--) try { if (rtMeme(_143.children[_148].getMediaPath(), _145)) return _143.children[_148]; } catch (_149) {} return null; }
var _147 = _146(); if (_147) return _147; if (!new File(_141).exists) return null; app.project.importFiles([_145], true, _143, false); return _146();
}
function d3Vue(_14a) {
var _14b = app.project.activeSequence, _14c = null, _14d = "OK"; if (!_14b) return "ERR:Ouvre une séquence d'abord.";
try {
var _14e = Number(_14b.timebase), _14f = Number(_14b.getPlayerPosition().ticks), _14g, _14h, _14i = [], _14j, _14k, _14l, _14m, _14n = rtParNom(_14b, [D3_NOM, D3_FOND]);
for (_14g = _14n.length - 1; _14g >= 0; _14g--) { _14h = _14n[_14g].c; if (!rtOff(_14h)) _14i.push([Number(_14h.start.ticks), Number(_14h.end.ticks)]); }
function _14o(_14p) { for (var _14q = 0; _14q < _14i.length; _14q++) if (_14i[_14q][0] <= _14p && _14i[_14q][1] > _14p) return _14i[_14q]; return null; }
for (_14k = 0; _14k < 2; _14k++) { _14j = _14f; _14l = 0; while ((_14m = _14o(_14j)) && _14l++ < 200) _14j = _14k ? _14m[1] : _14m[0] - _14e; if (_14j >= 0 && _14j < Number(_14b.end) && !_14o(_14j)) break; _14j = _14f; }
app.enableQE(); if (_14j !== _14f) { _14c = _14b.getPlayerPosition().ticks; _14b.setPlayerPosition(String(_14j)); }
lumPhoto(_14a);
} catch (_14r) { _14d = "ERR:" + _14r.toString(); }
if (_14c !== null) _14b.setPlayerPosition(_14c);
return _14d;
}
function d3Pistes(_14s, _14t, _14u, _14v) {
var _14w = Number(_14s.timebase), _14x = -1, _14y = [], _14z, _150, _151;
for (_14z = 0; _14z < _14s.videoTracks.numTracks; _14z++) for (_150 = 0; _150 < _14s.videoTracks[_14z].clips.numItems; _150++) { _151 = _14s.videoTracks[_14z].clips[_150]; if (Number(_151.start.ticks) < _14u - _14w / 2 && Number(_151.end.ticks) > _14t + _14w / 2) _14x = _14z; }
for (_14z = _14x + 1; _14z < _14s.videoTracks.numTracks && _14y.length < _14v; _14z++) if (!_14s.videoTracks[_14z].isLocked() && !_14s.videoTracks[_14z].isMuted()) _14y.push(_14z);
while (_14y.length < _14v) { app.enableQE(); var _152 = _14s.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _152, 0); if (_14s.videoTracks.numTracks <= _152) return null; _14y.push(_152); }
return _14y;
}
function d3Scene(_153) {
var _154 = null, _155;
try {
var _156 = app.project.activeSequence, _157, _158; if (!_156 || _156.sequenceID !== _153.id) return "ERR:La séquence a changé."; var _159 = d3Item(_153.fo); if (!_159) return "ERR:Fichier de la scène introuvable.";
var _15a = Number(_156.timebase), _15b = Math.round(Number(_156.getPlayerPosition().ticks) / _15a) - _153.avance, _15c = _15b * _15a, _15d, _15e, _15f, _15g, _15h;
if (_153.remplace) { _158 = d3Sous(_156); if (!_158) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; _15c = Number(_158.o.c.start.ticks); }
else if (_15b < 0) return "ERR:Il manque " + (-_15b) + " images avant la tête de lecture : décale ton montage, ou choisis « Début ici ».";
if (_158) d3Retire(_158);
_15d = _15c + _153.n * _15a; _15e = d3Pistes(_156, _15c, _15d, 1); if (!_15e) return "ERR:Ajoute une piste vidéo libre au-dessus."; _15f = _156.videoTracks[_15e[0]];
_159.setInPoint(0, 4); _159.setOutPoint((_153.n * _15a - _15a / 4) / RT_TICKS, 4); _15f.overwriteClip(_159, rtT(_15c)); for (_155 = 0; _155 < _15f.clips.numItems; _155++) if (Math.abs(Number(_15f.clips[_155].start.ticks) - _15c) < _15a / 2) _154 = _15f.clips[_155];
if (!_154) return "ERR:Scène non posée."; _154.end = rtT(_15d); if (Math.abs(Number(_154.end.ticks) - _15d) > _15a) throw new Error("Longueur refusée par Premiere."); _154.name = D3_NOM + _153.nom;
if (_153.fondu > 0) { _15g = _154.components[0].properties[0]; _15g.setTimeVarying(true); for (_155 = 0; _155 < 2; _155++) { _15h = new Time(); _15h.ticks = String(Math.round(Number(_154.inPoint.ticks) + (_155 ? _153.n - 1 : Math.max(0, _153.n - 1 - _153.fondu)) * _15a)); _15g.addKey(_15h); _15g.setValueAtKey(_15h, _155 ? 0 : 100, false); } }
try { var _15i = _156.getSelection(); for (_157 = 0; _15i && _157 < _15i.length; _157++) _15i[_157].setSelected(false, false); } catch (_15j) {} _154.components[1].properties[1].setValue(_153.ech, true);
return "OK:" + _15e[0];
} catch (_15k) { if (_154) try { _154.remove(false, false); } catch (_15l) {} return "ERR:" + _15k.toString() + " (ligne " + _15k.line + ")"; }
}
function d3Pose(_15m) {
var _15n = [];
try {
var _15o = app.project.activeSequence, _15p, _15q, _15r; if (!_15o || _15o.sequenceID !== _15m.id) return "ERR:La séquence a changé.";
var _15s, _15t, _15u = _15m.ff ? d3Item(_15m.ff) : (_15m.deco ? rtModele(_15o) : null); for (_15p = 0; _15p < _15m.L.length; _15p++) if (!(_15m.L[_15p].it = d3Item(_15m.L[_15p].fo))) return "ERR:Fichier de l'objet introuvable : " + _15m.L[_15p].nom; if (_15m.ff && !_15u) return "ERR:Fichier du fond introuvable."; if (_15m.deco && !_15u) return "ERR:Calque modèle absent."; if (_15m.deco) rtRepere(_15u);
var _15v = Number(_15o.timebase), _15w = RT_TICKS, _15x = Math.round(Number(_15m.pos || _15o.getPlayerPosition().ticks) / _15v) * _15v, _15y = _15m.n, _15z = null, _160 = [], _161 = [];
if (_15m.remplace) { var _162 = d3Sous(_15o); if (!_162) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; if (_15m.vs && String(_162.o.c.start.ticks) !== _15m.vs) return "ERR:La tête de lecture ou la sélection a changé : remets-toi sur l'objet et recommence."; _15x = Number(_162.o.c.start.ticks); try { _15z = _162.o.c.components[1].properties[0].isTimeVarying() ? null : _162.o.c.components[1].properties[0].getValue(); } catch (_16n) {} d3Retire(_162); }
var _163 = _15x + _15y * _15v;
var _164 = _15u ? 2 : 1; _160 = d3Pistes(_15o, _15x, _163, _164); if (!_160) return "ERR:Ajoute une piste vidéo libre au-dessus.";
function _165(_16o, _16p, _16q, _16r, _16s, _16t) {
var _16u = _15x + _16s * _15v, _16v; _16v = _16u + _16t * _15v;
_16o.setInPoint(_16r, 4); _16o.setOutPoint(_16r + (_16t * _15v - _15v / 4) / _15w, 4); var _16w = _15o.videoTracks[_16p], _16x = null, _16y; _16w.overwriteClip(_16o, rtT(_16u)); for (_16y = 0; _16y < _16w.clips.numItems; _16y++) if (Math.abs(Number(_16w.clips[_16y].start.ticks) - _16u) < _15v / 2) _16x = _16w.clips[_16y];
if (!_16x) throw new Error("Objet non posé."); _15n.push(_16x); _16x.end = rtT(_16v); if (Math.abs(Number(_16x.end.ticks) - _16v) > _15v) throw new Error("Longueur refusée par Premiere."); _16x.name = _16q; return _16x;
}
function _166(_16z, _170, _171) { var _172 = coEffet(RT_FX[_171][1]), _173 = _172 ? coPoseFx(_16z, _170, _172) : null; if (!_173 || _173.matchName !== RT_FX[_171][0]) { _161.push(RT_FX[_171][1][0]); return null; } return _173; }
function _167(_174) { for (var _175 = 1; _175 < _15t.length; _175++) if (Math.abs(_15t[_175][_174] - _15t[0][_174]) > 1e-3) return true; return false; }
function _168(_176, _177, _178, _179) {
var _17a = Number(_177.inPoint.ticks), _17b, _17c, _17d = false; for (_17b = 0; _17b < _178.length; _17b++) if (_167(_178[_17b])) _17d = true; if (!_17d) { _176.setValue(_179(_15t[0]), false); return; }
_176.setTimeVarying(true); for (_17b = 0; _17b < _15t.length; _17b++) { _17c = new Time(); _17c.ticks = String(Math.round(_17a + _15t[_17b][0] * _15v)); _176.addKey(_17c); _176.setValueAtKey(_17c, _179(_15t[_17b]), false); }
}
function _169(_17e, _17f) { if (!_167(6) && !(_15t[0][6] > 0)) return; var _17g = _166(_17e, _17f, "teinte"); if (!_17g) return; _17g.properties[0].setColorValue(255, 255, 255, 255, false); _17g.properties[1].setColorValue(255, 255, 255, 255, false); _168(_17g.properties[2], _17e, [6], function (_17h) { return _17h[6]; }); }
if (_15m.deco) {
var _16a = _165(_15u, _160[0], D3_FOND, RT_REPERE, 0, _15y), _16b;
function _16c(_17i, _17j) { var _17k = Number(_16a.inPoint.ticks), _17l = _15m.deco.K, _17m, _17n; if (_15y < 3) { _17i.setValue(_17j(1), false); return; } _17i.setTimeVarying(true); for (_17m = 0; _17m < _17l.length; _17m++) { if (_17m && _17m < _17l.length - 1 && _17l[_17m - 1] === _17l[_17m] && _17l[_17m + 1] === _17l[_17m]) continue; _17n = new Time(); _17n.ticks = String(Math.round(_17k + _17m * _15v)); _17i.addKey(_17n); _17i.setValueAtKey(_17n, _17j(_17l[_17m]), false); } }
if (_15m.deco.sombre > 0 && (_16b = _166(_16a, _160[0], "niveaux"))) { _16c(_16b.properties[2], function (_17o) { return 16 * _17o * _15m.deco.sombre; }); _16c(_16b.properties[3], function (_17p) { return 255 - 239 * _17p * _15m.deco.sombre; }); }
if (_15m.deco.flou > 0 && (_16b = _166(_16a, _160[0], "flou"))) { _16b.properties[2].setValue(true, false); _16c(_16b.properties[0], function (_17q) { return _17q * _15m.deco.flou; }); }
} else if (_15u) { _15t = _15m.K; var _16d = _165(_15u, _160[0], D3_FOND, 0, 0, _15y), _16e = _16d.components[1].properties[1], _16f = Number(_16d.inPoint.ticks), _16g, _16h; _169(_16d, _160[0]); if (_15y < 3) _16e.setValue(_15m.echF * 1.04, false); else { _16e.setTimeVarying(true); for (_16g = 0; _16g < 2; _16g++) { _16h = new Time(); _16h.ticks = String(Math.round(_16f + _16g * (_15y - 1) * _15v)); _16e.addKey(_16h); _16e.setValueAtKey(_16h, _15m.echF * (1.04 + _16g * 0.04 * _15y * _15v / _15w), false); } } }
var _16i = _160[_164 - 1], _16j, _16k;
for (_15s = 0; _15s < _15m.L.length; _15s++) {
_15t = _15m.L[_15s].K; _16j = _165(_15m.L[_15s].it, _16i, D3_NOM + _15m.L[_15s].nom, _15m.deb || 0, _15m.L[_15s].d, _15m.L[_15s].n); _16j.components[1].properties[1].setValue(_15m.ech, false); if (_15z) try { _16j.components[1].properties[0].setValue(_15z, false); } catch (_17r) {}
if (_15m.plein) { if (_16k = _166(_16j, _16i, "teinte")) { _16k.properties[0].setColorValue(255, _15m.plein[0], _15m.plein[1], _15m.plein[2], false); _16k.properties[1].setColorValue(255, _15m.plein[0], _15m.plein[1], _15m.plein[2], false); _16k.properties[2].setValue(100, false); } }
else if (_15m.reflet > 0 && (_16k = _166(_16j, _16i, "teinte"))) { _16k.properties[0].setColorValue(255, 0, 0, 0, false); _16k.properties[1].setColorValue(255, _15m.coul[0], _15m.coul[1], _15m.coul[2], false); _16k.properties[2].setValue(_15m.reflet, false); }
_169(_16j, _16i);
if (_167(7) && (_16k = _166(_16j, _16i, "flou"))) _168(_16k.properties[0], _16j, [7], function (_17s) { return _17s[7]; });
if (_15m.ombre > 0 && (_16k = _166(_16j, _16i, "ombre"))) { _16k.properties[0].setColorValue(255, 0, 0, 0, false); _16k.properties[1].setValue(_15m.ombre * 2.55, false); _16k.properties[2].setValue(180 - (_15m.miroir ? -1 : 1) * (_15m.angle || 0), false); _16k.properties[3].setValue(28, false); _16k.properties[4].setValue(60, false); }
if ((_167(1) || _167(2) || _167(3) || _167(4) || _167(8) || Math.abs(_15t[0][8] - 1) > 0.001 || Math.abs(_15t[0][3] - 100) > 0.01 || Math.abs(_15t[0][4]) > 0.01 || _15t[0][1] || _15t[0][2] || _15m.miroir) && (_16k = _166(_16j, _16i, "transfo"))) {
_16k.properties[0].setValue([0.5, 0.5], false); _16k.properties[2].setValue(false, false); _16k.properties[9].setValue(false, false); _16k.properties[10].setValue(200, false);
_168(_16k.properties[1], _16j, [1, 2], function (_17t) { return [0.5 + _17t[1], 0.5 + _17t[2]]; }); _168(_16k.properties[3], _16j, [3], function (_17u) { return Math.max(0.01, _17u[3]); }); _168(_16k.properties[4], _16j, [3, 8], function (_17v) { var _17w = _17v[3] * _17v[8] * (_15m.miroir ? -1 : 1); return Math.abs(_17w) < 0.01 ? 0.01 : _17w; }); _168(_16k.properties[7], _16j, [4], function (_17x) { return _17x[4]; });
}
if (_167(5)) _168(_16j.components[0].properties[0], _16j, [5], function (_17y) { return _17y[5]; });
}
try { var _16l = _15o.getSelection(); for (_15p = 0; _16l && _15p < _16l.length; _15p++) _16l[_15p].setSelected(false, false); } catch (_17z) {} _16j.components[1].properties[1].setValue(_15m.ech, true);
for (_15p = _161.length - 1; _15p > 0; _15p--) for (_15q = 0; _15q < _15p; _15q++) if (_161[_15q] === _161[_15p]) { _161.splice(_15p, 1); break; } return "OK:" + _16i + "/" + _161.join(", ");
} catch (_180) { for (var _16m = 0; _16m < _15n.length; _16m++) try { _15n[_16m].remove(false, false); } catch (_181) {} return "ERR:" + _180.toString() + " (ligne " + _180.line + ")"; }
}
function d3Enleve() {
try { var _182 = app.project.activeSequence; if (!_182) return "ERR:Ouvre une séquence d'abord."; var _183 = d3Sous(_182); if (!_183) return "OK:0"; d3Retire(_183); return "OK:" + _183.S.length; } catch (_184) { return "ERR:" + _184.toString(); }
}
var PO_NOM = "PARTICULES · ", PO_OVE = "OVERLAY · ";
function poEst(_185) { return _185.name.indexOf(PO_NOM) === 0 || _185.name.indexOf(PO_OVE) === 0; }
function poSous(_186) {
var _187 = Number(_186.getPlayerPosition().ticks), _188 = null, _189, _18a, _18b, _18c, _18d = true, _18e = rtParNom(_186, [PO_NOM, PO_OVE]);
for (_189 = 0; _189 < 2 && !_188; _189++) for (_18a = 0; _18a < _18e.length; _18a++) { _18b = _18e[_18a].c; if (_189 ? Number(_18b.start.ticks) <= _187 && Number(_18b.end.ticks) > _187 : _18b.isSelected()) { _188 = _18e[_18a]; break; } }
if (!_188) return null; _18c = [_188.c];
while (_18d) { _18d = false; for (_18a = 0; _18a < _18e.length; _18a++) { _18b = _18e[_18a].c; if (_18e[_18a].p !== _188.p || _18e[_18a].nom !== _188.nom || _18b.projectItem.nodeId !== _188.c.projectItem.nodeId) continue; if (String(_18b.end.ticks) === String(_18c[0].start.ticks)) { _18c.unshift(_18b); _18d = true; } else if (String(_18b.start.ticks) === String(_18c[_18c.length - 1].end.ticks)) { _18c.push(_18b); _18d = true; } } }
return { S: _18c, p: _188.p };
}
function poIci() {
try { var _18f = app.project.activeSequence, _18g = Number(_18f.getPlayerPosition().ticks), _18h = "OK:", _18i, _18j, _18k; for (_18i = 0; _18i < _18f.videoTracks.numTracks; _18i++) for (_18j = 0; _18j < _18f.videoTracks[_18i].clips.numItems; _18j++) { _18k = _18f.videoTracks[_18i].clips[_18j]; if (Number(_18k.start.ticks) <= _18g && Number(_18k.end.ticks) > _18g && !rtOff(_18k)) { if (lumEst(_18k)) _18h += "L"; else if (poEst(_18k)) _18h += "P"; } } return _18h; } catch (_18l) { return "OK:"; }
}
function poInfo() {
try {
var _18m = app.project.activeSequence, _18n, _18o = ""; if (!_18m) return "NON"; _18n = poSous(_18m); if (!_18n) return "RIEN"; try { _18o = new File(_18n.S[0].projectItem.getMediaPath()).name; } catch (_18p) {}
return rtJson({ nom: _18n.S[0].name, f: decodeURIComponent(_18o), s: String(_18n.S[0].start.ticks), e: String(_18n.S[_18n.S.length - 1].end.ticks), op: Number(_18n.S[0].components[0].properties[0].getValue()) });
} catch (_18q) { return "NON"; }
}
function poItem(_18r, _18s, _18t) {
var _18u = app.project.rootItem, _18v = null, _18w, _18x = new File(_18r).fsName, _18y, _18z, _190 = _18s ? "RED PARTICULES" : "RED OVERLAYS"; for (_18w = 0; _18w < _18u.children.numItems; _18w++) if (_18u.children[_18w].name === _190 && _18u.children[_18w].type === 2) _18v = _18u.children[_18w];
if (!_18v) _18v = _18u.createBin(_190);
function _191() { for (var _192 = _18v.children.numItems - 1; _192 >= 0; _192--) try { if (rtMeme(_18v.children[_192].getMediaPath(), _18x)) return _18v.children[_192]; } catch (_193) {} return null; }
_18y = _191(); if (_18y) return _18y; if (!new File(_18r).exists) return null; app.project.importFiles([_18x], true, _18v, !!_18s); _18y = _191(); if (!_18y) return null;
if (_18s) { _18z = _18y.getFootageInterpretation(); if (Math.abs(_18z.frameRate - _18t) > 0.0005) { _18z.frameRate = _18t; _18y.setFootageInterpretation(_18z); } }
try { _18y.setScaleToFrameSize(); } catch (_194) {}
return _18y;
}
function poPose(_195) {
var _196 = [], _197, _198 = "";
try {
var _199 = app.project.activeSequence, _19a, _19b, _19c, _19d, _19e, _19f, _19g, _19h, _19i, _19j, _19k, _19l; if (!_199 || _199.sequenceID !== _195.id) return "ERR:La séquence a changé."; _19b = Number(_199.timebase);
_19j = poItem(_195.f, _195.suite, RT_TICKS / _19b); if (!_19j) return "ERR:Fichier introuvable."; _19c = Number(_195.s); _19d = Number(_195.e);
if (_195.suite) _19f = _195.n; else { try { _19j.clearInPoint(); _19j.clearOutPoint(); } catch (_19n) {} _19f = Math.floor((_19j.getOutPoint().seconds - _19j.getInPoint().seconds) * RT_TICKS / _19b + 0.01); } if (!(_19f > 0)) return "ERR:Durée du fichier illisible.";
if ((_19d - _19c) / _19b / _19f > 60) return "ERR:Trop long à remplir avec ce fichier : choisis un plan plus court.";
if (_195.remplace) { _19a = poSous(_199); if (!_19a) return "ERR:Mets la tête de lecture sur un calque déjà posé."; if (_195.vs && (String(_19a.S[0].start.ticks) !== _195.vs || String(_19a.S[_19a.S.length - 1].end.ticks) !== _195.ve)) return "ERR:La tête de lecture ou la sélection a changé : remets-toi sur le calque et recommence."; _19g = _19a.p; _19h = _199.videoTracks[_19g]; _19l = _19h.isLocked(); for (_19i = 0; _19i < _19h.clips.numItems; _19i++) if (Number(_19h.clips[_19i].start.ticks) < _19d - _19b / 2 && Number(_19h.clips[_19i].end.ticks) > _19c + _19b / 2) { for (_19e = 0, _197 = false; _19e < _19a.S.length; _19e++) if (_19a.S[_19e].nodeId === _19h.clips[_19i].nodeId) _197 = true; if (!_197) _19l = true; } _197 = null;
for (_19i = _19a.S.length - 1; _19i >= 0; _19i--) _19a.S[_19i].remove(false, false); _198 = " L'ancien a été retiré : fais Ctrl+Z pour le retrouver."; if (_19l) { _19g = d3Pistes(_199, _19c, _19d, 1); if (!_19g) return "ERR:Ajoute une piste vidéo libre au-dessus." + _198; _19g = _19g[0]; } }
else { _19g = d3Pistes(_199, _19c, _19d, 1); if (!_19g) return "ERR:Ajoute une piste vidéo libre au-dessus."; _19g = _19g[0]; }
_19h = _199.videoTracks[_19g]; try { var _19m = _199.getSelection(); for (_19i = 0; _19m && _19i < _19m.length; _19i++) _19m[_19i].setSelected(false, false); } catch (_19o) {}
for (_19e = _19c; _19e < _19d - _19b / 2; _19e += _19f * _19b) {
_19k = Math.min(_19d, _19e + _19f * _19b); _19j.setInPoint(0, 4); _19j.setOutPoint((_19k - _19e - _19b / 4) / RT_TICKS, 4); _19h.overwriteClip(_19j, rtT(_19e)); _197 = null; for (_19i = 0; _19i < _19h.clips.numItems; _19i++) if (Math.abs(Number(_19h.clips[_19i].start.ticks) - _19e) < _19b / 2) _197 = _19h.clips[_19i];
if (!_197) throw new Error("Calque non posé."); _196.push(_197); _197.end = rtT(_19k); if (Math.abs(Number(_197.end.ticks) - _19k) > _19b) throw new Error("Longueur refusée par Premiere.");
_197.name = (_195.suite ? PO_NOM : PO_OVE) + _195.nom; _197.components[0].properties[1].setValue(_195.fus, false); _197.components[0].properties[0].setValue(_195.op, false); _197.components[1].properties[1].setValue(_195.ech, _19k >= _19d - _19b / 2);
}
return "OK:" + _19g + "/" + _196.length;
} catch (_19p) { for (_19l = 0; _19l < _196.length; _19l++) try { _196[_19l].remove(false, false); } catch (_19q) {} return "ERR:" + _19p.toString() + " (ligne " + _19p.line + ")." + _198; }
}
function poEnleve() { try { var _19r = app.project.activeSequence, _19s, _19t; if (!_19r) return "ERR:Ouvre une séquence d'abord."; _19s = poSous(_19r); if (!_19s) return "OK:0"; for (_19t = _19s.S.length - 1; _19t >= 0; _19t--) _19s.S[_19t].remove(false, false); return "OK:1"; } catch (_19u) { return "ERR:" + _19u.toString(); } }
function mirInfo() {
try {
var _19v = [], _19w = ""; try { _19w = new File(rtChemin(app.project.path)).parent.fsName; } catch (_19y) {}
function _19x(_19z) { for (var _1a0 = 0; _1a0 < _19z.children.numItems; _1a0++) { var _1a1 = _19z.children[_1a0]; if (_1a1.type === 2) _19x(_1a1); else if (_1a1.type === 1) try { var _1a2 = _1a1.getMediaPath(); if (_1a2 && _19v.length < 5000) _19v.push(rtChemin(_1a2)); } catch (_1a3) {} } }
_19x(app.project.rootItem); return rtJson({ dossier: _19w, medias: _19v });
} catch (_1a4) { return rtJson({ err: _1a4.toString() }); }
}
function mirImporte(_1a5) {
try {
var _1a6 = app.project.rootItem, _1a7 = null, _1a8, _1a9 = {}, _1aa = null, _1ab = app.project.sequences, _1ac = 0; for (_1a8 = 0; _1a8 < _1ab.numSequences; _1a8++) _1a9[_1ab[_1a8].sequenceID] = 1;
for (_1a8 = 0; _1a8 < _1a6.children.numItems; _1a8++) if (_1a6.children[_1a8].name === "MIROIR" && _1a6.children[_1a8].type === 2) _1a7 = _1a6.children[_1a8]; if (!_1a7) _1a7 = _1a6.createBin("MIROIR");
app.project.importFiles([new File(_1a5).fsName], true, _1a7, false); _1ab = app.project.sequences; for (_1a8 = 0; _1a8 < _1ab.numSequences; _1a8++) if (!_1a9[_1ab[_1a8].sequenceID]) _1aa = _1ab[_1a8];
if (!_1aa) return "ERR:Premiere n'a pas créé la séquence."; app.project.openSequence(_1aa.sequenceID); var _1ad = 0, _1ae, _1af;
for (_1ae = 0; _1ae < _1aa.videoTracks.numTracks; _1ae++) for (_1af = 0; _1af < _1aa.videoTracks[_1ae].clips.numItems; _1af++) { _1ad++; try { if (_1aa.videoTracks[_1ae].clips[_1af].projectItem.isOffline()) _1ac++; } catch (_1ag) {} }
return "OK:" + _1ad + "/" + _1ac + "/" + _1aa.name;
} catch (_1ah) { return "ERR:" + _1ah.toString() + " (ligne " + _1ah.line + ")"; }
}
function macInfos() {
try {
var _1ai = app.project.activeSequence, _1aj = [], _1ak = [], _1al, _1am, _1an, _1ao, _1ap, _1aq, _1ar; if (!_1ai) return "ERR:Ouvre d'abord une séquence.";
for (_1ap = 0; _1ap < 2; _1ap++) { _1ao = _1ap ? _1ai.audioTracks : _1ai.videoTracks; for (_1al = 0; _1al < _1ao.numTracks; _1al++) for (_1am = 0; _1am < _1ao[_1al].clips.numItems; _1am++) { if (_1aj.length >= 1500) break; _1an = _1ao[_1al].clips[_1am]; _1aj.push([(_1ap ? "A" : "V") + (_1al + 1), _1an.name, Math.round(_1an.start.seconds * 1000) / 1000, Math.round(_1an.end.seconds * 1000) / 1000, Math.round(_1an.inPoint.seconds * 1000) / 1000]); } }
try { _1aq = _1ai.markers.getFirstMarker(); _1ar = 0; while (_1aq && _1ar++ < 300) { _1ak.push([Math.round(_1aq.start.seconds * 1000) / 1000, _1aq.name, _1aq.comments]); _1aq = _1ai.markers.getNextMarker(_1aq); } } catch (_1as) {}
return rtJson({ projet: app.project.name, sequence: _1ai.name, id: _1ai.sequenceID, l: Number(_1ai.frameSizeHorizontal), h: Number(_1ai.frameSizeVertical), fps: RT_TICKS / Number(_1ai.timebase), tete: _1ai.getPlayerPosition().seconds, fin: Number(_1ai.end) / RT_TICKS, entree: Number(_1ai.getInPoint()), sortie: Number(_1ai.getOutPoint()), plans: _1aj, marqueurs: _1ak });
} catch (_1at) { return "ERR:" + _1at.toString() + " (ligne " + _1at.line + ")"; }
}
function macImage(_1au, _1av) {
var _1aw = app.project.activeSequence, _1ax, _1ay = "OK"; if (!_1aw) return "ERR:Ouvre d'abord une séquence."; _1ax = _1aw.getPlayerPosition().ticks;
try { app.enableQE(); if (_1au >= 0) _1aw.setPlayerPosition(String(Math.round(_1au * RT_TICKS / Number(_1aw.timebase)) * Number(_1aw.timebase))); lumPhoto(_1av, true); } catch (_1az) { _1ay = "ERR:" + _1az.toString(); }
if (_1au >= 0) _1aw.setPlayerPosition(_1ax);
return _1ay;
}
function macVideo(_1b0, _1b1, _1b2) {
var _1b3 = app.project.activeSequence, _1b4 = "ERR:Export impossible.", _1b5 = ["High Quality 720 HD.epr", "YouTube 720p HD.epr", "Vimeo 720p HD.epr", "02 - Match Source - Low bitrate.epr"], _1b6, _1b7, _1b8, _1b9 = null, _1ba, _1bb, _1bc, _1bd; if (!_1b3) return "ERR:Ouvre d'abord une séquence.";
_1bd = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""); _1b6 = [_1bd + "/MediaIO", _1bd + "/Contents/MediaIO", _1bd.replace(/\/[^\/]*$/, "") + "/MediaIO", _1bd.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"];
for (_1b7 = 0; _1b7 < _1b6.length && !_1b9; _1b7++) for (_1b8 = 0; _1b8 < _1b5.length && !_1b9; _1b8++) { _1ba = new File(_1b6[_1b7] + "/systempresets/4E49434B_48323634/" + _1b5[_1b8]); if (_1ba.exists) _1b9 = _1ba.fsName; }
if (!_1b9) return "ERR:Préréglage d'export introuvable (" + _1bd + ")";
_1bb = Number(_1b3.getInPoint()); _1bc = Number(_1b3.getOutPoint());
try { _1b3.setInPoint(rtPile(_1b0)); _1b3.setOutPoint(rtPile(_1b1)); _1ba = new File(_1b2); _1b4 = _1b3.exportAsMediaDirect(_1ba.fsName, _1b9, 1); _1b4 = _1ba.exists && _1ba.length > 1000 ? "OK" : "ERR:Premiere n'a pas exporté le passage : " + _1b4; } catch (_1be) { _1b4 = "ERR:" + _1be.toString(); }
try { _1b3.setInPoint(rtPile(_1bb)); _1b3.setOutPoint(rtPile(_1bc)); } catch (_1bf) {}
return _1b4;
}

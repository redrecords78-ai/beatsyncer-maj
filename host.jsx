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
function bsFamille(_en) { if (!(_en > 0)) return ""; if (_en < 36) return "25"; if (_en < 75) return "50"; return "120"; }
function bsSelectByCadence(_eo) {
try {
var _ep = app.project.activeSequence, _eq = String(_eo) === "120", _er = 0, _es = 0, _et = 0, _eu, _ev, _ew, _ex, _ey, _ez = [];
if (!_ep) return "ERR:no_sequence";
for (_eu = 0; _eu < _ep.videoTracks.numTracks; _eu++) for (_ev = 0; _ev < _ep.videoTracks[_eu].clips.numItems; _ev++) _ez.push(_ep.videoTracks[_eu].clips[_ev]);
if (!_ez.length) return "ERR:no_clip";
if (typeof _ez[0].setSelected !== "function") return "ERR:no_setselected";
for (_ev = 0; _ev < _ez.length; _ev++) _ez[_ev].setSelected(false, false);
for (_ev = 0; _ev < _ez.length; _ev++) {
_ew = _ez[_ev]; _ex = bsCadence(_ew); if (!_ex) continue;
if (!_ex.ips && !_ex.ralenti) { _et++; continue; }
_ey = bsFamille(_ex.ips); if (_eq ? _ex.ralenti || _ey === "120" : !_ex.ralenti && _ey === String(_eo)) { _ew.setSelected(true, true); _er++; }
else if (!_eq && _ex.ralenti && _ey === String(_eo)) _es++;
}
if (_er === 0 && !_es) return _eq ? "ERR:aucun_ralenti" : "ERR:aucun_clip_cadence";
return "OK:" + _er + "/" + _es + "/" + _et;
} catch (_f0) {
return "ERR:" + _f0.toString();
}
}
var BS_ENTETES = {};
function bsEntete(_f1) {
if (BS_ENTETES[_f1] !== undefined) return BS_ENTETES[_f1];
var _f2 = new File(_f1), _f3 = null, _f4 = null;
if (!/\.(mp4|mov|m4v)$/i.test(_f1) || !_f2.exists) return null;
function _f5(_f7, _f8) { return _f7.charCodeAt(_f8) * 16777216 + _f7.charCodeAt(_f8 + 1) * 65536 + _f7.charCodeAt(_f8 + 2) * 256 + _f7.charCodeAt(_f8 + 3); }
function _f6(_f9, _fa, _fb) {
var _fc = _f9, _fd = 0, _fe, _ff, _fg, _fh, _fi, _fj, _fk, _fl, _fm;
while (_fc + 8 <= _fa && _fd++ < 400 && !_f3) {
_f2.seek(_fc, 0); _fe = _f2.read(16); if (_fe.length < 8) return;
_ff = _f5(_fe, 0); _fg = _fe.substr(4, 4); _fh = 8;
if (_ff === 1) { _ff = _f5(_fe, 8) * 4294967296 + _f5(_fe, 12); _fh = 16; }
if (_ff === 0) _ff = _fa - _fc;
if (_ff < _fh) return;
if (_fg === "trak") _f4 = {};
if (_fg === "moov" || _fg === "trak" || _fg === "mdia" || _fg === "minf" || _fg === "stbl") {
_f6(_fc + _fh, _fc + _ff, _fb + 1);
if (_fg === "trak" && _f4.video && _f4.ips) { _f3 = { ips: _f4.ips, l: _f4.l, h: _f4.h }; return; }
if (_fg === "moov") return;
} else if (_f4 && (_fg === "tkhd" || _fg === "mdhd" || _fg === "hdlr" || _fg === "stts")) {
_f2.seek(_fc + _fh, 0); _fi = _f2.read(Math.min(_ff - _fh, _fg === "stts" ? 80008 : 120));
if (_fg === "tkhd") { _fj = _fi.charCodeAt(0) === 1 ? 88 : 76; _f4.l = _f5(_fi, _fj) / 65536; _f4.h = _f5(_fi, _fj + 4) / 65536; }
if (_fg === "mdhd") _f4.base = _f5(_fi, _fi.charCodeAt(0) === 1 ? 20 : 12);
if (_fg === "hdlr" && _fi.substr(8, 4) === "vide") _f4.video = true;
if (_fg === "stts") { _fl = 0; _fm = 0; _fk = Math.min(_f5(_fi, 4), 10000); for (_fj = 0; _fj < _fk && 16 + _fj * 8 <= _fi.length; _fj++) { _fl += _f5(_fi, 8 + _fj * 8); _fm += _f5(_fi, 8 + _fj * 8) * _f5(_fi, 12 + _fj * 8); } if (_fm) _f4.ips = Math.round(_fl * _f4.base / _fm * 100) / 100; }
}
_fc += _ff;
}
}
try { _f2.encoding = "BINARY"; if (_f2.open("r")) { _f6(0, 1e15, 0); _f2.close(); } } catch (_fn) { try { _f2.close(); } catch (_fo) {} }
if (_f3) BS_ENTETES[_f1] = _f3;
return _f3;
}
function bsCadence(_fp) {
var _fq = null, _fr = "", _fs = null, _ft = 0, _fu, _fv, _fw;
try { _fq = _fp.projectItem; _fr = rtChemin(_fq.getMediaPath()); } catch (_fx) {}
if (!_fq || !_fr || !/\.(mp4|mov|m4v|mxf|avi|mts|m2ts)$/i.test(_fr) || /^(RED |3D \u00b7)/.test(_fp.name) || /[\\\/](RED (3D|Lumieres|PARTICULES)|OBJETS 3D RED|OVERLAYS RED|PACK OVERLAY[^\\\/]*)[\\\/]/i.test(_fr)) return null;
_fs = bsEntete(_fr);
if (_fs) return { ips: _fs.ips, ralenti: /\.mp4$/i.test(_fr) && Math.min(_fs.l, _fs.h) === 1080 };
_fv = _fr.replace(/\\/g, "/"); _fv = _fv.substring(_fv.lastIndexOf("/") + 1).replace(/\.[^.]*$/, "").toUpperCase();
try { _fw = bsLisCadences(); if (_fw.table && _fw.table[_fv]) _ft = parseFloat(_fw.table[_fv]); } catch (_fy) {}
if (!_ft) try { _fu = _fq.getFootageInterpretation(); _ft = Math.round(_fu.frameRate * 100) / 100; } catch (_fz) {}
return { ips: _ft, ralenti: false };
}
function bsCompteCadences() {
try {
var _g0 = app.project.activeSequence, _g1 = {}, _g2 = [], _g3, _g4, _g5, _g6; if (!_g0) return "ERR:no_sequence";
for (_g3 = 0; _g3 < _g0.videoTracks.numTracks; _g3++) for (_g4 = 0; _g4 < _g0.videoTracks[_g3].clips.numItems; _g4++) { _g5 = bsCadence(_g0.videoTracks[_g3].clips[_g4]); if (!_g5) continue; _g6 = _g5.ralenti ? "R" : String(_g5.ips); _g1[_g6] = (_g1[_g6] || 0) + 1; }
for (_g6 in _g1) if (_g1.hasOwnProperty(_g6)) _g2.push(_g6 + "=" + _g1[_g6]);
return _g2.length ? "OK:" + _g2.join("|") : "ERR:no_clip";
} catch (_g7) { return "ERR:" + _g7.toString(); }
}
function bsColorPreview() {
try {
var _g8 = bsLisCadences();
if (_g8.err) return _g8.err;
var _g9 = _g8.table, _ga = _g8.n;
var _gb = 2;
if (typeof ProjectItemType !== "undefined" && ProjectItemType.BIN !== undefined) {
_gb = ProjectItemType.BIN;
}
var _gc = 0, _gd = 0, _ge = 0;
function _gf(_gh) {
if (!_gh) return "";
var _gi = String(_gh).replace(/\\/g, "/");
_gi = _gi.substring(_gi.lastIndexOf("/") + 1);
var _gj = _gi.lastIndexOf(".");
if (_gj > 0) _gi = _gi.substring(0, _gj);
return _gi.toUpperCase();
}
function _gg(_gk) {
var _gl = _gk.children;
for (var _gm = 0; _gm < _gl.numItems; _gm++) {
var _gn = _gl[_gm];
if (_gn.type === _gb) { _gg(_gn); continue; }
var _go = _g9[_gf(_gn.name)];
if (_go === undefined) {
try { _go = _g9[_gf(_gn.getMediaPath())]; } catch (_gp) {}
}
if (_go === "50")      _gc++;
else if (_go === "25") _gd++;
else                   _ge++;
}
}
_gg(app.project.rootItem);
return "OK:" + _gc + "/" + _gd + "/" + _ge + "/" + _ga;
} catch (_gq) {
return "ERR:" + _gq.toString();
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
function rtJson(_gr) {
if (_gr === null || _gr === undefined) return "null";
if (typeof _gr === "number") return isFinite(_gr) ? String(_gr) : "null";
if (typeof _gr === "boolean") return _gr ? "true" : "false";
if (_gr instanceof Array) { var _gs = []; for (var _gt = 0; _gt < _gr.length; _gt++) _gs.push(rtJson(_gr[_gt])); return "[" + _gs.join(",") + "]"; }
if (typeof _gr === "object") { var _gu = []; for (var _gv in _gr) if (_gr.hasOwnProperty(_gv)) _gu.push('"' + _gv + '":' + rtJson(_gr[_gv])); return "{" + _gu.join(",") + "}"; }
return '"' + String(_gr).replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/[\x00-\x1f]+/g, " ") + '"';
}
function rtChemin(_gw) { return String(_gw).replace(/^\\\\\?\\UNC\\/i, "\\\\").replace(/^\\\\\?\\/, ""); }
function rtMeme(_gx, _gy) { return new File(rtChemin(_gx)).fsName.toLowerCase() === _gy.toLowerCase(); }
function rtEstRed(_gz) { return _gz.name.indexOf("RED ") === 0 && _gz.isAdjustmentLayer(); }
function rtFins() {
var _h0 = app.project.activeSequence, _h1 = [], _h2, _h3, _h4, _h5; if (!_h0) return rtJson({ err: "Ouvre une séquence d'abord." });
for (_h2 = 0; _h2 < _h0.videoTracks.numTracks; _h2++) for (_h3 = 0; _h3 < _h0.videoTracks[_h2].clips.numItems; _h3++) { _h4 = _h0.videoTracks[_h2].clips[_h3]; if (!rtEstRed(_h4)) continue; _h5 = _h4.components[0].properties[0]; _h1.push({ p: _h2, s: String(_h4.start.ticks), nom: _h4.name, deja: _h5.isTimeVarying() ? 1 : 0, v: _h0.videoTracks[_h2].isLocked() ? 1 : 0 }); }
return rtJson({ id: _h0.sequenceID, fps: RT_TICKS / Number(_h0.timebase), L: _h1 });
}
function rtAdoucit(_h6, _h7, _h8) {
var _h9 = app.project.activeSequence, _ha = 0, _hb, _hc, _hd, _he, _hf, _hg, _hh, _hi, _hj, _hk; if (!_h9 || _h9.sequenceID !== _h6) return "ERR:La séquence a changé, recommence."; _hg = Number(_h9.timebase);
for (_hb = 0; _hb < _h7.length; _hb++) try {
_he = null; for (_hc = 0; _hc < _h9.videoTracks[_h7[_hb].p].clips.numItems; _hc++) if (String(_h9.videoTracks[_h7[_hb].p].clips[_hc].start.ticks) === _h7[_hb].s) _he = _h9.videoTracks[_h7[_hb].p].clips[_hc];
if (!_he || !rtEstRed(_he)) continue; _hf = _he.components[0].properties[0];
if (_h8) { _hf.setTimeVarying(false); _hf.setValue(100, true); _ha++; continue; }
if (_hf.isTimeVarying() || Number(_hf.getValue()) < 99.9) continue; _hh = Math.round((Number(_he.end.ticks) - Number(_he.start.ticks)) / _hg); _hi = Math.min(_h7[_hb].n, _hh - 2); if (_hi < 2) continue;
_hf.setTimeVarying(true);
for (_hd = 0; _hd <= _hi; _hd++) { _hj = new Time(); _hj.seconds = _he.inPoint.seconds + (_hh - _hi + _hd) * _hg / RT_TICKS; _hk = 1 - _hd / _hi; _hf.addKey(_hj); _hf.setValueAtKey(_hj, 100 * _hk * _hk * (3 - 2 * _hk), _hd === _hi); }
_ha++;
} catch (_hl) { return "ERR:" + _hl.toString() + " (" + _ha + " corrigées)"; }
return "OK:" + _ha;
}
function rtT(_hm) { var _hn = new Time(); _hn.ticks = String(Math.round(_hm)); return _hn; }
function rtDossier(_ho) {
var _hp = app.project.rootItem;
for (var _hq = 0; _hq < _hp.children.numItems; _hq++) if (_hp.children[_hq].name === RT_DOSSIER && _hp.children[_hq].type === 2) return _hp.children[_hq];
return _ho ? _hp.createBin(RT_DOSSIER) : null;
}
function rtNomModele(_hr) { return "RED calque " + _hr.frameSizeHorizontal + "x" + _hr.frameSizeVertical; }
function rtModele(_hs) {
var _ht = rtDossier(false); if (!_ht) return null;
for (var _hu = 0; _hu < _ht.children.numItems; _hu++) if (_ht.children[_hu].name === rtNomModele(_hs) && _ht.children[_hu].isAdjustmentLayer()) return _ht.children[_hu];
return null;
}
function rtEtat() {
try {
var _hv = app.project.activeSequence;
return rtJson({ projet: app.project.name, seq: _hv ? _hv.name : null, w: _hv ? Number(_hv.frameSizeHorizontal) : 0, h: _hv ? Number(_hv.frameSizeVertical) : 0, fps: _hv ? RT_TICKS / Number(_hv.timebase) : 0 });
} catch (_hw) { return rtJson({ err: _hw.toString() }); }
}
function rtParNom(_hx, _hy) {
var _hz = _hx.videoTracks, _i0 = [], _i1, _i2, _i3, _i4, _i5, _i6, _i7;
for (_i1 = _hz.numTracks - 1; _i1 >= 0; _i1--) { _i4 = _hz[_i1].clips; _i5 = _i4.numItems; for (_i2 = 0; _i2 < _i5; _i2++) { _i6 = _i4[_i2]; _i7 = _i6.name; for (_i3 = 0; _i3 < _hy.length; _i3++) if (_i7.indexOf(_hy[_i3]) === 0) { _i0.push({ c: _i6, p: _i1, nom: _i7 }); break; } } }
return _i0;
}
function rtAdj(_i8) { try { return _i8.isAdjustmentLayer(); } catch (_i9) { return false; } }
function rtOff(_ia) { try { return _ia.disabled === true; } catch (_ib) { return false; } }
function rtInfo(_ic, _id) {
try {
var _ie = app.project.activeSequence;
if (!_ie) return rtJson({ err: "Ouvre une séquence d'abord." });
var _if = Number(_ie.timebase), _ig = RT_TICKS / _if, _ih = _ic ? Number(_ic) : Number(_ie.getPlayerPosition().ticks), _ii = _if * Math.round(_ig * (_id ? 0.5 : 0.12));
var _ij = null, _ik = [], _il = -1, _im = 0, _in = 0, _io, _ip, _iq, _ir, _is, _it;
for (_io = _ie.videoTracks.numTracks - 1; _io >= 0; _io--) {
var _iu = _ie.videoTracks[_io], _iv = _iu.clips, _iw = _iv.numItems; if (!_iw || _iu.isMuted()) continue;
for (_ip = 0; _ip < _iw; _ip++) {
_iq = _iv[_ip]; _ir = Number(_iq.start.ticks); _is = Number(_iq.end.ticks); _it = Math.abs(_ir - _ih);
var _ix = _ih >= _ir && _ih < _is, _iy = Math.abs(_is - _ih) <= _ii;
if (_is > _in && !rtEstRed(_iq)) _in = _is;
if (!_ix && !_iy && _it > _ii) continue;
if (rtEstRed(_iq) || rtOff(_iq)) continue;
var _iz = rtAdj(_iq);
if (_ix) { if (_il < 0) _il = _io; if (!_iz && !_im) _im = _is; }
if (_iz) continue;
if (_it <= _ii && (!_ij || _it < _ij.e - _if / 2)) _ij = { e: _it, piste: _io, d: _ir, f: _is };
if (_iy) _ik.push({ e: Math.abs(_is - _ih), piste: _io, f: _is });
}
}
if (!_im) _il = -1;
_ik.sort(function (_jb, _jc) { return _jb.e - _jc.e; });
for (var _j0 = 0; _j0 < _ik.length; _j0++) {
var _j1 = _ik[_j0]; if (_ij && !(_j1.e < _if * 1.01 && _ij.e > _if * 1.01)) break;
var _j2 = null;
for (_io = _j1.piste - 1; _io >= 0 && !_j2; _io--) {
if (_ie.videoTracks[_io].isMuted()) continue;
for (_ip = 0; _ip < _ie.videoTracks[_io].clips.numItems; _ip++) {
_iq = _ie.videoTracks[_io].clips[_ip]; _ir = Number(_iq.start.ticks); _is = Number(_iq.end.ticks);
if (_ir < _j1.f - _if / 2 && _is > _j1.f + _if / 2 && !rtOff(_iq) && !rtAdj(_iq)) { _j2 = { e: _j1.e, piste: _j1.piste, d: _j1.f, f: _is }; break; }
}
}
if (_j2) { _ij = _j2; break; }
}
var _j3 = { fps: _ig, im: _if, w: Number(_ie.frameSizeHorizontal), h: Number(_ie.frameSizeVertical), pos: String(_ih), sousPiste: _il, apresIci: Math.round((_im - _ih) / _if), avant: 0, apres: 0, fin: String(_in), modele: rtModele(_ie) ? true : false, sequence: _ie.name, id: _ie.sequenceID };
if (_ij) {
_j3.coupe = String(_ij.d); _j3.piste = _ij.piste; _j3.apres = Math.round((_ij.f - _ij.d) / _if);
for (var _j4 = _ie.videoTracks.numTracks - 1; _j4 >= 0; _j4--) {
var _j5 = _ie.videoTracks[_j4].clips, _j6 = _j5.numItems; if (!_j6 || _ie.videoTracks[_j4].isMuted()) continue;
for (var _j7 = 0; _j7 < _j6; _j7++) {
var _j8 = _j5[_j7], _j9 = Number(_j8.start.ticks); if (_j9 >= _ij.d - _if / 2) continue; var _ja = Number(_j8.end.ticks);
if (_ja >= _ij.d - _if / 2 && !rtEstRed(_j8) && !rtOff(_j8) && !rtAdj(_j8)) _j3.avant = Math.max(_j3.avant, Math.round((_ij.d - _j9) / _if));
}
}
}
return rtJson(_j3);
} catch (_jd) { return rtJson({ err: _jd.toString() + " (ligne " + _jd.line + ")" }); }
}
function rtModeleExport(_je) {
var _jf = app.project.activeSequence, _jg = _jf.sequenceID;
try {
app.enableQE();
var _jh = app.project.rootItem, _ji = {}, _jj;
for (_jj = 0; _jj < _jh.children.numItems; _jj++) _ji[_jh.children[_jj].nodeId] = 1;
qe.project.newTransparentVideo(Number(_jf.frameSizeHorizontal), Number(_jf.frameSizeVertical), Number(_jf.timebase), 1, 1);
var _jk = null; for (_jj = 0; _jj < _jh.children.numItems; _jj++) if (!_ji[_jh.children[_jj].nodeId]) _jk = _jh.children[_jj];
if (!_jk) return "ERR:Vidéo transparente non créée.";
_jk.name = rtNomModele(_jf);
app.project.createNewSequenceFromClips("RED_TMP", [_jk], app.project.rootItem);
var _jl = app.project.activeSequence; if (_jl.name !== "RED_TMP") return "ERR:Séquence temporaire non créée.";
_jl.exportAsProject(_je);
app.project.deleteSequence(_jl);
var _jm = _jh.createBin("RED_TMP_BIN"); _jk.moveBin(_jm); _jm.deleteBin();
rtRetour(_jg);
return "OK:" + rtNomModele(app.project.activeSequence);
} catch (_jn) { rtRetour(_jg); return "ERR:" + _jn.toString() + " (ligne " + _jn.line + ")"; }
}
function rtRetour(_jo) { for (var _jp = 0; _jp < app.project.sequences.numSequences; _jp++) if (app.project.sequences[_jp].sequenceID === _jo) { app.project.activeSequence = app.project.sequences[_jp]; return; } }
function rtModeleImport(_jq) {
var _jr = app.project.activeSequence, _js = _jr.sequenceID, _jt = rtNomModele(_jr);
try {
var _ju = rtDossier(true);
app.project.importFiles([_jq], true, _ju, false);
function _jv(_jy) { for (var _jz = _jy.children.numItems - 1; _jz >= 0; _jz--) { var _k0 = _jy.children[_jz]; if (_k0.type === 2) _jv(_k0); else if (_k0.isSequence() && _k0.name === "RED_TMP") { for (var _k1 = app.project.sequences.numSequences - 1; _k1 >= 0; _k1--) if (app.project.sequences[_k1].projectItem.nodeId === _k0.nodeId) { app.project.deleteSequence(app.project.sequences[_k1]); break; } } else if (_k0.name === _jt && _jy !== _ju) _k0.moveBin(_ju); } }
_jv(_ju);
var _jw = app.project.rootItem; for (var _jx = _jw.children.numItems - 1; _jx >= 0; _jx--) if (_jw.children[_jx].name === _jt) _jw.children[_jx].moveBin(_ju);
rtRetour(_js);
return rtModele(app.project.activeSequence) ? "OK" : "ERR:Calque modèle introuvable après import.";
} catch (_k2) { rtRetour(_js); return "ERR:" + _k2.toString() + " (ligne " + _k2.line + ")"; }
}
function rtAutreCoupe(_k3, _k4, _k5, _k6) {
for (var _k7 = 0; _k7 < _k3.videoTracks.numTracks; _k7++) for (var _k8 = 0; _k8 < _k3.videoTracks[_k7].clips.numItems; _k8++) {
var _k9 = _k3.videoTracks[_k7].clips[_k8], _ka = Number(_k9.start.ticks);
if (_ka >= _k4 - _k6 / 2 && _ka < _k5 - _k6 / 2 && _k9.name.indexOf("RED ") !== 0 && !rtAdj(_k9)) return true;
}
return false;
}
function rtNeg(_kb) { return _kb.name.indexOf("RED + ") === 0; }
function rtOteNeg(_kc, _kd) { for (var _ke = 0; _ke < _kc.videoTracks.numTracks; _ke++) for (var _kf = _kc.videoTracks[_ke].clips, _kg = _kf.numItems - 1; _kg >= 0; _kg--) if (rtNeg(_kf[_kg]) && String(_kf[_kg].start.ticks) === String(_kd)) { _kf[_kg].remove(false, false); return 1; } return 0; }
function rtOte(_kh, _ki) { var _kj = String(_ki.start.ticks), _kk = _ki.name.indexOf("tirement") > 0; _ki.remove(false, false); if (_kk) rtOteNeg(_kh, _kj); }
function rtEnleve(_kl, _km) {
try {
var _kn = app.project.activeSequence, _ko = Number(_kn.timebase), _kp = Number(_kl), _kq = 0, _kr = null;
for (var _ks = 0; _ks < _kn.videoTracks.numTracks; _ks++) for (var _kt = _kn.videoTracks[_ks].clips.numItems - 1; _kt >= 0; _kt--) {
var _ku = _kn.videoTracks[_ks].clips[_kt]; if (!_ku || !rtEstRed(_ku) || rtNeg(_ku)) continue;
if (Number(_ku.start.ticks) <= _kp + _ko / 2 && Number(_ku.end.ticks) > _kp + _ko / 2) { if (_km) { if (_kp - Number(_ku.start.ticks) < RT_TICKS * 0.6 && !rtAutreCoupe(_kn, Number(_ku.start.ticks), _kp, _ko)) { rtOte(_kn, _ku); _kq++; } } else _kr = _ku; }
}
var _kv = null, _kw = 0, _kx = _kn.getSelection ? _kn.getSelection() : null; for (_kt = 0; !_km && _kx && _kt < _kx.length; _kt++) if (_kx[_kt] && rtEstRed(_kx[_kt]) && !rtNeg(_kx[_kt])) { _kv = _kx[_kt]; _kw++; } if (_kw === 1) _kr = _kv;
if (_kr) { rtOte(_kn, _kr); _kq = 1; }
return "OK:" + _kq;
} catch (_ky) { return "ERR:" + _ky.toString(); }
}
function rtSelection() {
try {
var _kz = app.project.activeSequence, _l0 = _kz ? _kz.getSelection() : null, _l1 = null, _l2 = 0, _l3, _l4, _l5;
for (_l3 = 0; _l0 && _l3 < _l0.length; _l3++) if (_l0[_l3] && rtEstRed(_l0[_l3]) && !rtNeg(_l0[_l3])) { _l1 = _l0[_l3]; _l2++; }
if (_l2 !== 1) return rtJson({ n: _l2, tout: _l0 ? _l0.length : 0 });
var _l6 = _kz.videoTracks, _l7, _l8, _l9 = _l1.nodeId;
for (_l4 = _l6.numTracks - 1; _l4 >= 0; _l4--) for (_l5 = 0, _l7 = _l6[_l4].clips, _l8 = _l7.numItems; _l5 < _l8; _l5++) {
var _la = _l7[_l5];
if (_la.nodeId === _l9) return rtJson({ n: 1, id: _kz.sequenceID, nom: _la.name, start: String(_la.start.ticks), piste: _l4, im: Number(_kz.timebase), ici: Number(_la.start.ticks) <= Number(_kz.getPlayerPosition().ticks) && Number(_la.end.ticks) >= Number(_kz.getPlayerPosition().ticks) });
}
return rtJson({ n: 0 });
} catch (_lb) { return rtJson({ n: 0, err: _lb.toString() }); }
}
var RT_REPERE = 4004;
function rtRepere(_lc) {
try {
var _ld = _lc.getMarkers(), _le = _ld.getFirstMarker(); while (_le) { if (Math.abs(_le.start.seconds - RT_REPERE) < 0.001) return; _le = _ld.getNextMarker(_le); }
_le = _ld.createMarker(RT_REPERE); _le.name = "COUPE"; _le.setColorByIndex(4);
} catch (_lf) {}
}
function rtDebuts() {
try {
var _lg = app.project.activeSequence, _lh = [], _li = {}, _lj, _lk, _ll, _lm; if (!_lg) return rtJson({ err: "Ouvre une séquence d'abord." });
for (_lj = 0; _lj < _lg.videoTracks.numTracks; _lj++) { if (_lg.videoTracks[_lj].isMuted()) continue; for (_lk = 0; _lk < _lg.videoTracks[_lj].clips.numItems; _lk++) { _ll = _lg.videoTracks[_lj].clips[_lk]; if (!_ll.isSelected() || !coFilme(_ll)) continue; _lm = String(_ll.start.ticks); if (!_li[_lm]) { _li[_lm] = 1; _lh.push(_lm); } } }
_lh.sort(function (_ln, _lo) { return Number(_ln) - Number(_lo); });
return rtJson({ id: _lg.sequenceID, pos: String(_lg.getPlayerPosition().ticks), debuts: _lh });
} catch (_lp) { return rtJson({ err: _lp.toString() }); }
}
function rtEnleveSerie(_lq, _lr) {
try {
var _ls = app.project.activeSequence, _lt = 0, _lu, _lv, _lw; if (!_ls || _ls.sequenceID !== _lq) return "ERR:Reviens sur la séquence de la série.";
for (_lu = 0; _lu < _lr.length; _lu++) { if (_lr[_lu][0] >= _ls.videoTracks.numTracks) continue; _lw = _ls.videoTracks[_lr[_lu][0]].clips; for (_lv = _lw.numItems - 1; _lv >= 0; _lv--) if (rtEstRed(_lw[_lv]) && String(_lw[_lv].start.ticks) === String(_lr[_lu][1])) { rtOte(_ls, _lw[_lv]); _lt++; break; } }
return "OK:" + _lt;
} catch (_lx) { return "ERR:" + _lx.toString(); }
}
function rtPose(_ly) {
var _lz = null;
try {
var _m0 = app.project.activeSequence, _m1 = Number(_m0.timebase), _m2 = Number(_ly.cible), _m3, _m4, _m5;
if (_ly.seq && _ly.seq !== _m0.sequenceID) return "ERR:La séquence a changé : double-clique sur la transition.";
var _m6 = rtModele(_m0); if (!_m6) return "ERR:Calque modèle absent.";
app.enableQE();
var _m7 = qe.project.getVideoEffectList(), _m8 = {}, _m9 = [];
var _ma = _ly.effets[_ly.effets.length - 1].n === "calque" ? _ly.effets.pop() : null;
for (_m3 = 0; _m3 < _m7.length; _m3++) _m8[(typeof _m7[_m3] === "string") ? _m7[_m3] : _m7[_m3].name] = 1;
for (_m3 = 0; _m3 < _ly.effets.length; _m3++) {
var _mb = RT_FX[_ly.effets[_m3].n][1], _mc = null; for (_m4 = 0; _m4 < _mb.length && !_mc; _m4++) if (_m8[_mb[_m4]]) _mc = _mb[_m4];
if (!_mc) return "ERR:Effet absent de ce Premiere : " + _mb[0]; _m9.push(_mc);
}
var _md = null;
if (_ly.ancien && _m0.videoTracks.numTracks > _ly.ancien.piste) { var _me = _m0.videoTracks[_ly.ancien.piste].clips; for (_m3 = 0; _m3 < _me.numItems; _m3++) if (String(_me[_m3].start.ticks) === String(_ly.ancien.start) && rtEstRed(_me[_m3])) _md = _me[_m3]; }
if (_md) rtOte(_m0, _md);
var _mf = _m2 + _ly.de * _m1, _mg = _m2 + _ly.a * _m1, _mh = -1;
function _mi(_n9) { var _na = _m0.videoTracks[_n9].clips; for (var _nb = 0; _nb < _na.numItems; _nb++) if (Number(_na[_nb].start.ticks) < _mg - _m1 / 2 && Number(_na[_nb].end.ticks) > _mf + _m1 / 2) return true; return false; }
function _mj(_nc) { var _nd = _m0.videoTracks[_nc]; return !_nd.isLocked() && !_nd.isMuted(); }
if (_md && !_ly.ancien.bas && _ly.ancien.piste > _ly.piste && _ly.ancien.piste < _m0.videoTracks.numTracks && _mj(_ly.ancien.piste) && !_mi(_ly.ancien.piste)) _mh = _ly.ancien.piste;
var _mk = _ly.piste, _ml = 0; for (_m3 = _ly.piste + 1; _m3 < _m0.videoTracks.numTracks; _m3++) for (_m4 = 0; _m4 < _m0.videoTracks[_m3].clips.numItems; _m4++) { var _mm = _m0.videoTracks[_m3].clips[_m4]; if (Number(_mm.start.ticks) < _mg - _m1 / 2 && Number(_mm.end.ticks) > _mf + _m1 / 2 && rtEstRed(_mm)) { _mk = _m3; if (!rtNeg(_mm)) _ml++; } }
for (var _mn = _mk + 1; _mn < _m0.videoTracks.numTracks && _mh < 0; _mn++) if (_mj(_mn) && !_mi(_mn)) _mh = _mn;
if (_mh < 0) {
var _mo = _m0.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _mo, 0);
if (_m0.videoTracks.numTracks <= _mo) return "ERR:Ajoute une piste vidéo libre au-dessus."; _mh = _mo;
}
rtRepere(_m6); _m6.setInPoint(RT_REPERE + (_mf - _m2) / RT_TICKS, 4); _m6.setOutPoint(RT_REPERE + (_mg - _m2) / RT_TICKS, 4);
var _mp = _m0.videoTracks[_mh]; _mp.overwriteClip(_m6, rtT(_mf));
for (_m5 = 0; _m5 < _mp.clips.numItems; _m5++) if (Math.abs(Number(_mp.clips[_m5].start.ticks) - _mf) < _m1 / 2) _lz = _mp.clips[_m5];
if (!_lz) return "ERR:Calque non posé.";
if (Math.abs(Number(_lz.end.ticks) - _mg) > _m1 / 2) _lz.end = rtT(_mg);
_lz.name = _ly.nom;
var _mq = qe.project.getActiveSequence().getVideoTrackAt(_mh), _mr = null;
for (_m5 = 0; _m5 < _mq.numItems; _m5++) { var _ms = _mq.getItemAt(_m5); if (_ms && _ms.type === "Clip" && String(_ms.start.ticks) === String(_lz.start.ticks)) { _mr = _ms; break; } }
if (!_mr) { _lz.remove(false, false); return "ERR:Calque introuvable."; }
for (_m3 = 0; _m3 < _m9.length; _m3++) _mr.addVideoEffect(qe.project.getVideoEffectByName(_m9[_m3]));
var _mt = _m9.length, _mu = _lz.inPoint.seconds, _mv = 0;
for (_m3 = 0; _m3 < _mt; _m3++) {
var _mw = _ly.effets[_m3], _mx = _lz.components[2 + _mt - 1 - _m3];
if (!_mx || _mx.matchName !== RT_FX[_mw.n][0]) { _lz.remove(false, false); return "ERR:Ordre des effets inattendu (" + _mw.n + ")."; }
for (_m4 = 0; _m4 < _mw.fixe.length; _m4++) { var _my = _mw.fixe[_m4][1]; _mx.properties[_mw.fixe[_m4][0]].setValue(_my === "oui" ? true : (_my === "non" ? false : _my), false); }
for (_m4 = 0; _m4 < _mw.anim.length; _m4++) {
var _mz = _mx.properties[_mw.anim[_m4][0]], _n0 = _mw.anim[_m4][1];
if (_n0.length === 1) { _mz.setValue(_n0[0][1], false); continue; }
_mz.setTimeVarying(true);
for (_m5 = 0; _m5 < _n0.length; _m5++) { var _n1 = new Time(); _n1.seconds = _mu + (_n0[_m5][0] - _ly.de) / _ly.fps; _mz.addKey(_n1); _mz.setValueAtKey(_n1, _n0[_m5][1], false); _mv++; }
}
}
if (_ma) {
var _n2 = _lz.components[1]; if (!_n2 || _n2.matchName !== "AE.ADBE Motion") { _lz.remove(false, false); return "ERR:Réglages du calque introuvables."; }
for (_m4 = 0; _m4 < _ma.fixe.length; _m4++) _n2.properties[_ma.fixe[_m4][0]].setValue(_ma.fixe[_m4][1], true);
for (_m4 = 0; _m4 < _ma.anim.length; _m4++) { var _n3 = _n2.properties[_ma.anim[_m4][0]], _n4 = _ma.anim[_m4][1]; if (_n4.length === 1) { _n3.setValue(_n4[0][1], false); continue; } _n3.setTimeVarying(true); for (_m5 = 0; _m5 < _n4.length; _m5++) { var _n5 = new Time(); _n5.seconds = _mu + (_n4[_m5][0] - _ly.de) / _ly.fps; _n3.addKey(_n5); _n3.setValueAtKey(_n5, _n4[_m5][1], false); _mv++; } }
}
if (_ly.fondu) { var _n6 = _lz.components[0].properties[0]; _n6.setTimeVarying(true); for (_m5 = 0; _m5 < _ly.fondu.length; _m5++) { var _n7 = new Time(); _n7.seconds = _mu + (_ly.fondu[_m5][0] - _ly.de) / _ly.fps; _n6.addKey(_n7); _n6.setValueAtKey(_n7, _ly.fondu[_m5][1], false); } }
try { var _n8 = _m0.getSelection(); for (_m3 = 0; _n8 && _m3 < _n8.length; _m3++) _n8[_m3].setSelected(false, false); _lz.setSelected(false, true); } catch (_ne) {}
return "OK:" + _mv + "/" + _mh + "/" + _lz.start.ticks + "/" + (_md ? 0 : _ml);
} catch (_nf) { try { if (_lz) _lz.remove(false, false); } catch (_ng) {} return "ERR:" + _nf.toString() + " (ligne " + _nf.line + ")"; }
}
var RT_SUITE = {};
function rtPetit(_nh) {
var _ni = Number(_nh.frameSizeHorizontal), _nj = Number(_nh.frameSizeVertical), _nk = 960 / Math.max(_ni, _nj), _nl = Math.round(_ni * _nk / 2) * 2, _nm = Math.round(_nj * _nk / 2) * 2, _nn = "p" + _nl + "x" + _nm, _no = rtPreset("jpg"), _np, _nq, _nr; if (_nk >= 1 || !_no) return _no;
if (RT_SUITE[_nn] === null) return _no; if (RT_SUITE[_nn] && new File(RT_SUITE[_nn]).exists) return RT_SUITE[_nn];
function _ns(_nt, _nu) { var _nv = _nq.indexOf(">" + _nt + "<"), _nw = _nq.lastIndexOf("<ParamValue>", _nv), _nx = _nq.lastIndexOf("<ExporterParam ", _nv); if (_nv < 0 || _nw < _nx) throw new Error(_nt); _nq = _nq.substring(0, _nw + 12) + _nu + _nq.substring(_nq.indexOf("</ParamValue>", _nw)); }
try {
_np = new File(_no); _np.encoding = "UTF-8"; _np.open("r"); _nq = _np.read(); _np.close(); if (_nq.indexOf('Checksum="546147725">fwAAAA==<') < 0) throw new Error("format"); _nq = _nq.replace('Checksum="546147725">fwAAAA==<', 'Checksum="3062730125">fgAAAA==<'); _ns("ADBEVideoWidth", _nl); _ns("ADBEVideoHeight", _nm);
_nr = new File(Folder.temp.fsName + "/red-suite-" + _nl + "x" + _nm + ".epr"); _nr.encoding = "UTF-8"; _nr.open("w"); _nr.write(_nq); _nr.close(); return RT_SUITE[_nn] = _nr.exists && _nr.length > 1000 ? _nr.fsName : null;
} catch (_ny) { RT_SUITE[_nn] = null; return _no; }
}
function rtPreset(_nz) {
if (RT_SUITE[_nz] !== undefined) return RT_SUITE[_nz];
var _o0 = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""), _o1 = [_o0 + "/MediaIO", _o0 + "/Contents/MediaIO", _o0.replace(/\/[^\/]*$/, "") + "/MediaIO", _o0.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"], _o2 = _nz === "png" ? "3F3F3F3F_504E4720/PNG" : "3F3F3F3F_4A504547/JPEG", _o3, _o4;
for (_o3 = 0; _o3 < _o1.length; _o3++) { _o4 = new File(_o1[_o3] + "/systempresets/" + _o2 + " Sequence (Match Source).epr"); if (_o4.exists) return RT_SUITE[_nz] = _o4.fsName; }
return RT_SUITE[_nz] = rtCherche(_o1, _nz);
}
function rtCherche(_o5, _o6) {
var _o7, _o8, _o9, _oa, _ob = _o6 === "png" ? "PNG" : "JPEG";
for (_o7 = 0; _o7 < _o5.length; _o7++) try { _o9 = new Folder(_o5[_o7] + "/systempresets"); if (!_o9.exists) continue; _o9 = _o9.getFiles(); for (_o8 = 0; _o8 < _o9.length; _o8++) { if (!(_o9[_o8] instanceof Folder)) continue; _oa = _o9[_o8].getFiles(_ob + " Sequence (Match Source)*.epr"); if (_oa.length) return _oa[0].fsName; } } catch (_oc) {}
return null;
}
function rtBilan() {
var _od = app.project.activeSequence, _oe = ["premiere " + app.version, "systeme " + $.os, "chemin " + app.path, "suite " + rtPreset("jpg")];
if (_od) { _oe.push("petite suite " + rtPetit(_od)); _oe.push("sequence " + _od.frameSizeHorizontal + "x" + _od.frameSizeVertical + " " + Math.round(RT_TICKS / Number(_od.timebase) * 100) / 100 + " ips, " + _od.videoTracks.numTracks + " pistes"); }
return _oe.join("\n");
}
function rtPile(_of) { return _of > 0 ? (Math.round(_of * RT_TICKS) + .5) / RT_TICKS : _of; }
function rtSuite(_og, _oh, _oi, _oj, _ok, _ol, _om, _on) {
var _oo = _om || (_ol ? rtPetit(_og) : rtPreset(_ok)), _op = Number(_og.timebase), _oq, _or, _os, _ot, _ou, _ov, _ow = true, _ox, _oy; if (!_oo) return false;
for (_os = 0; _os < _oj.length && !_oq; _os++) if (_oj[_os]) _oq = new Folder(_ov = _oj[_os] + "_s");
for (_os = 1; _oq.exists && _os < 99; _os++) _oq = new Folder(_ov + _os);
try {
if (!_oq.exists && !_oq.create()) return false; _ox = Number(_og.getInPoint()); _oy = Number(_og.getOutPoint());
try { _og.setInPoint((_oh + _op / 4) / RT_TICKS); _og.setOutPoint((_oh + (_oi + (_on || .25)) * _op) / RT_TICKS);  _og.exportAsMediaDirect(new File(_oq.fsName + "/im." + _ok).fsName, _oo, 1); } catch (_oz) { _ow = false; }
try { _og.setInPoint(rtPile(_ox)); _og.setOutPoint(rtPile(_oy)); } catch (_p0) {}
_or = _oq.getFiles("*." + _ok); _or.sort(function (_p1, _p2) { return parseInt(_p1.name.replace(/\D/g, ""), 10) - parseInt(_p2.name.replace(/\D/g, ""), 10); });
if (_ol && !_or.length && _oo !== rtPreset(_ok)) { for (_os in RT_SUITE) if (RT_SUITE[_os] === _oo) RT_SUITE[_os] = null; _oq.remove(); return rtSuite(_og, _oh, _oi, _oj, _ok); }
if (_ow && !_on && _or.length === _oi - 1) { for (_ot = 0; _ot < _or.length; _ot++) _or[_ot].remove(); _oq.remove(); return rtSuite(_og, _oh, _oi, _oj, _ok, _ol, _om, .45); }
if (_or.length !== _oi) _ow = false;
for (_ot = 0; _ot < _or.length; _ot++) {
if (!_ow || !_oj[_ot]) { _or[_ot].remove(); continue; }
_ou = new File(_oj[_ot] + "." + _ok); if (_ou.exists) _ou.remove(); if (!_or[_ot].copy(_ou.fsName)) _ow = false; _or[_ot].remove();
}
_oq.remove(); return _ow;
} catch (_p3) { return false; }
}
function rtPhotoPng(_p4) {
var _p5 = app.project.activeSequence; if (rtSuite(_p5, Number(_p5.getPlayerPosition().ticks), 1, [_p4], "png")) return;
var _p6 = new File(_p4).fsName, _p7 = new File(_p6 + ".png"), _p8 = [_p6, _p6 + ".png", _p4], _p9, _pa, _pb, _pc, _pd; if (_p7.exists) _p7.remove(); app.enableQE();
for (_p9 = 0; _p9 < _p8.length; _p9++) {
try { var _pe = qe.project.getActiveSequence(); _pe.exportFramePNG(_pe.CTI.timecode, _p8[_p9]); } catch (_pf) { if (_p9 === _p8.length - 1) throw _pf; }
for (_pa = 0; _pa < 8; _pa++) {
if (_p7.exists && _p7.length > 0) return;
_pc = [_p6, _p6 + ".png.png"]; for (_pb = 0; _pb < 2; _pb++) { _pd = new File(_pc[_pb]); if (_pd.exists && _pd.length > 0 && _pd.rename(decodeURI(_p7.name))) return; }
$.sleep(60);
}
}
throw new Error("Premiere n'a pas écrit l'image dans " + _p7.parent.fsName);
}
function rtImages(_pg, _ph) {
var _pi = app.project.activeSequence, _pj = null, _pk = [];
function _pl() { for (var _pu = 0; _pu < _pk.length; _pu++) _pk[_pu].disabled = false; if (_pj !== null) _pi.setPlayerPosition(String(_pj)); }
try {
var _pm = eval("(" + rtInfo("", _ph) + ")"); if (_pm.err) return "ERR:" + _pm.err; if (!_pm.coupe) { if (_pm.sousPiste < 0) return "ERR:pas de plan"; _pm.coupe = _pm.pos; }
for (var _pn = rtParNom(_pi, ["RED "]), _po = _pn.length - 1; _po >= 0; _po--) { var _pp = _pn[_po].c; if (rtEstRed(_pp) && !_pp.disabled && Math.abs(Number(_pp.start.ticks) - Number(_pm.coupe)) < RT_TICKS * 20) { _pp.disabled = true; _pk.push(_pp); } }
app.enableQE(); _pj = _pi.getPlayerPosition().ticks;
var _pq = Number(_pi.timebase), _pr = Number(_pm.coupe);
var _ps = [_pr - _pq * Math.max(1, Math.min(Math.round(_pm.fps * .28), _pm.avant - 1)), _pr + _pq * Math.max(0, Math.min(Math.round(_pm.fps * .8), _pm.apres - 2))];
if (_pm.avant < 1) _ps[0] = _ps[1];
for (var _pt = 0; _pt < 2; _pt++) { _pi.setPlayerPosition(String(Math.round(_ps[_pt]))); lumPhoto(_pg + "/red-apercu-" + (_pt ? "b" : "a"), true); }
_pl();
return "OK";
} catch (_pv) { _pl(); return "ERR:" + _pv.toString(); }
}
var CO_NOM = "COLORI RED", CO_LUM = "AE.ADBE Lumetri", CO_CDL = "AE.ADBE AEASCCDL";
var CO_MARQUE = 37;
var CO_BASE = "COLORI 709", CO_TABLE = "RED style ";
function coEstBase(_pw) { return _pw.name.indexOf(CO_BASE) === 0 && rtAdj(_pw); }
function coEstStyle(_px) { return _px.name.indexOf(CO_NOM) === 0 && rtAdj(_px); }
function coNotre(_py) {
for (var _pz = 0; _pz < _py.components.numItems; _pz++) { var _q0 = _py.components[_pz]; if (_q0.matchName !== CO_LUM) continue; try { if (Math.abs(Number(_q0.properties[113].getValue()) - CO_MARQUE) < 0.01) return _q0; } catch (_q1) {} }
return null;
}
function coPlan(_q2, _q3) { var _q4 = app.project.activeSequence.videoTracks[_q2]; if (!_q4) return null; for (var _q5 = 0; _q5 < _q4.clips.numItems; _q5++) if (String(_q4.clips[_q5].start.ticks) === String(_q3)) return _q4.clips[_q5]; return null; }
function coQe(_q6, _q7) { app.enableQE(); var _q8 = qe.project.getActiveSequence().getVideoTrackAt(_q6); for (var _q9 = 0; _q9 < _q8.numItems; _q9++) { var _qa = _q8.getItemAt(_q9); if (_qa && _qa.type === "Clip" && String(_qa.start.ticks) === String(_q7)) return _qa; } return null; }
function coEffet(_qb) { app.enableQE(); var _qc = qe.project.getVideoEffectList(), _qd, _qe; for (_qe = 0; _qe < _qb.length; _qe++) for (_qd = 0; _qd < _qc.length; _qd++) if ((typeof _qc[_qd] === "string" ? _qc[_qd] : _qc[_qd].name) === _qb[_qe]) return _qb[_qe]; return null; }
function coFilme(_qf) {
if (rtAdj(_qf) || rtOff(_qf) || rtEstRed(_qf) || lumEst(_qf) || poEst(_qf)) return false;
try { var _qg = _qf.projectItem; if (!_qg) return false; return _qg.isSequence() || _qg.getMediaPath() !== ""; } catch (_qh) { return false; }
}
function coLutDose(_qi, _qj, _qk) { var _ql = coLutPerso(_qi, _qj, coMilieu(_qi, _qk)); return _ql ? Math.round(_ql.components[0].properties[0].getValue()) : 0; }
function coMilieu(_qm, _qn) { var _qo = Number(_qm.timebase), _qp = Number(_qn.start.ticks); return _qp + Math.floor((Number(_qn.end.ticks) - _qp) / _qo / 2) * _qo; }
function coLutPerso(_qq, _qr, _qs) {
var _qt = null, _qu, _qv, _qw, _qx, _qy; for (_qu = _qr + 1; _qu < _qq.videoTracks.numTracks; _qu++) {
if (_qq.videoTracks[_qu].isMuted()) continue; _qx = _qq.videoTracks[_qu].clips;
for (_qv = 0; _qv < _qx.numItems; _qv++) {
_qy = _qx[_qv]; if (Number(_qy.start.ticks) > _qs || Number(_qy.end.ticks) <= _qs || rtOff(_qy)) continue; if (coEstBase(_qy)) return null;
if (_qt || !rtAdj(_qy) || coEstStyle(_qy) || rtEstRed(_qy) || lumEst(_qy) || poEst(_qy)) continue;
if (/(^|[^a-z])lut([^a-z]|$)|709/i.test(_qy.name + " " + (_qy.projectItem ? _qy.projectItem.name : ""))) { _qt = _qy; continue; }
for (_qw = 0; _qw < _qy.components.numItems; _qw++) if (_qy.components[_qw].matchName === CO_LUM || /LUT/.test(_qy.components[_qw].matchName)) { _qt = _qy; break; }
}
} return _qt;
}
function coListe(_qz) {
try {
var _r0 = app.project.activeSequence; if (!_r0) return rtJson({ err: "Ouvre une séquence d'abord." });
var _r1 = [], _r2, _r3, _r4 = 0, _r5 = null, _r6 = null;
for (_r2 = 0; _r2 < _r0.videoTracks.numTracks; _r2++) {
var _r7 = _r0.videoTracks[_r2];
for (_r3 = 0; _r3 < _r7.clips.numItems; _r3++) {
var _r8 = _r7.clips[_r3]; if (coEstStyle(_r8)) { _r5 = _r8.name; continue; } if (coEstBase(_r8)) { _r6 = Math.round(_r8.components[0].properties[0].getValue()); continue; }
if (!coFilme(_r8)) continue; if (Number(_r8.end.ticks) > _r4) _r4 = Number(_r8.end.ticks);
if (_r7.isMuted() || _r7.isLocked() || (_qz && !_r8.isSelected())) continue;
_r1.push({ p: _r2, s: String(_r8.start.ticks), e: String(_r8.end.ticks), nom: _r8.name, m: _r8.projectItem.nodeId, perso: coLutDose(_r0, _r2, _r8), fait: coNotre(_r8) ? true : false });
}
}
_r1.sort(function (_r9, _ra) { return Number(_r9.s) - Number(_ra.s) || _r9.p - _ra.p; });
var _r7 = 0; try { _r7 = Number(_r0.getSettings().workingColorSpace.transferCharacteristic); } catch (_rb) {}
return rtJson({ id: _r0.sequenceID, nom: _r0.name, w: Number(_r0.frameSizeHorizontal), h: Number(_r0.frameSizeVertical), hdr: _r7 === 16 || _r7 === 18, pos: String(_r0.getPlayerPosition().ticks), fin: String(_r4), style: _r5, base: _r6, modele: rtModele(_r0) ? true : false, plans: _r1 });
} catch (_rc) { return rtJson({ err: _rc.toString() + " (ligne " + _rc.line + ")" }); }
}
var CO_LU = {};
function coEgal(_rd, _re) { return typeof _rd === "number" && typeof _re === "number" ? Math.abs(_rd - _re) <= 0.00002 * Math.max(1, Math.abs(_re)) : _rd === _re; }
function coNote(_rf, _rg, _rh) {
for (var _ri = 0; _ri < _rg.length; _ri++) {
var _rj = _rf.properties[_rg[_ri][0]], _rk = _rf.matchName + "|" + _rg[_ri][0] + "|" + _rg[_ri][1], _rl; try { _rl = _rj.getValue(); } catch (_rm) { _rl = undefined; }
if (coEgal(_rl, _rg[_ri][1]) || (CO_LU[_rk] !== undefined && coEgal(_rl, CO_LU[_rk]))) continue; _rh.push([_rj, _rg[_ri][1], _rk, _rl]);
}
}
function coEcrisTout(_rn, _ro) {
for (var _rp = 0; _rp < _rn.length; _rp++) {
_rn[_rp][0].setValue(_rn[_rp][1], _ro && _rp === _rn.length - 1 ? true : false);
try { var _rq = _rn[_rp][0].getValue(); if (typeof _rq === "number" && !coEgal(_rq, _rn[_rp][1]) && !coEgal(_rq, _rn[_rp][3]) && Math.abs(_rq - _rn[_rp][1]) <= 0.51) CO_LU[_rn[_rp][2]] = _rq; } catch (_rr) {}
}
return _rn.length;
}
function coEcrit(_rs, _rt, _ru, _rv, _rw) {
var _rx = coNotre(_rs);
if (!_rx) {
var _ry = _rs.components.numItems, _rz = coEffet(["Couleur Lumetri", "Lumetri Color"]), _s0 = coQe(_rt, _ru);
if (!_rz || !_s0) return "ERR:Effet Couleur Lumetri introuvable.";
_s0.addVideoEffect(qe.project.getVideoEffectByName(_rz));
if (_rs.components.numItems !== _ry + 1 || _rs.components[2].matchName !== CO_LUM) return "ERR:Effet non posé.";
_rx = _rs.components[2]; _rx.properties[113].setValue(CO_MARQUE, false);
if (!coNotre(_rs)) return "ERR:Effet non reconnu.";
}
var _s1 = _rw || []; coNote(_rx, _rv, _s1); if (!_rw) coEcrisTout(_s1, false);
return "OK";
}
function coRegles(_s2, _s3) {
try {
var _s4 = app.project.activeSequence, _s5 = [], _s6 = 0, _s7 = "", _s8, _s9, _sa; if (!_s4 || _s4.sequenceID !== _s2) return "ERR:La séquence a changé.";
for (_s8 = 0; _s8 < _s3.length; _s8++) { _s9 = coPlan(_s3[_s8][0], _s3[_s8][1]); _sa = _s9 ? coEcrit(_s9, _s3[_s8][0], _s3[_s8][1], _s3[_s8][2], _s5) : "ERR:Plan introuvable."; if (_sa === "OK") _s6++; else _s7 = _sa; }
coEcrisTout(_s5, true); return _s6 || !_s7 ? "OK:" + _s6 : _s7;
} catch (_sb) { return "ERR:" + _sb.toString(); }
}
function coRegle(_sc, _sd, _se, _sf) {
try { var _sg = app.project.activeSequence; if (!_sg || _sg.sequenceID !== _sc) return "ERR:La séquence a changé."; var _sh = coPlan(_sd, _se); if (!_sh) return "ERR:Plan introuvable."; return coEcrit(_sh, _sd, _se, _sf); } catch (_si) { return "ERR:" + _si.toString(); }
}
function coRendu(_sj, _sk, _sl, _sm, _sn) {
var _so = app.project.activeSequence, _sp = [], _sq = "OK";
try {
if (!_so || _so.sequenceID !== _sj) return "ERR:La séquence a changé."; var _sr = coPlan(_sk, _sl); if (!_sr) return "ERR:Plan introuvable.";
if (_sm) { _sq = coEcrit(_sr, _sk, _sl, _sm); if (_sq !== "OK") return _sq; }
var _ss = coMilieu(_so, _sr), _st = coLutPerso(_so, _sk, _ss), _su = _st ? _st.nodeId : null;
for (var _sv = _sk + 1; _sv < _so.videoTracks.numTracks; _sv++) for (var _sw = 0; _sw < _so.videoTracks[_sv].clips.numItems; _sw++) { var _sx = _so.videoTracks[_sv].clips[_sw]; if (Number(_sx.start.ticks) <= _ss && Number(_sx.end.ticks) > _ss && !rtOff(_sx) && !coEstBase(_sx) && !(_st && _sx.nodeId === _su)) { _sx.disabled = true; _sp.push(_sx); } }
app.enableQE(); _so.setPlayerPosition(String(_ss)); rtPhotoPng(_sn);
} catch (_sz) { _sq = "ERR:" + _sz.toString(); }
for (var _sy = 0; _sy < _sp.length; _sy++) try { _sp[_sy].disabled = false; } catch (_t0) {}
return _sq;
}
function coImage(_t1) {
var _t2 = app.project.activeSequence, _t3 = [], _t4 = "OK", _t5, _t6; if (!_t2) return "ERR:Ouvre une séquence d'abord.";
try {
for (_t5 = 0; _t5 < _t2.videoTracks.numTracks; _t5++) for (_t6 = 0; _t6 < _t2.videoTracks[_t5].clips.numItems; _t6++) { var _t7 = _t2.videoTracks[_t5].clips[_t6]; if (coEstStyle(_t7) && !rtOff(_t7)) { _t7.disabled = true; _t3.push(_t7); } }
lumPhoto(_t1);
} catch (_t8) { _t4 = "ERR:" + _t8.toString(); }
for (_t6 = 0; _t6 < _t3.length; _t6++) try { _t3[_t6].disabled = false; } catch (_t9) {}
return _t4;
}
function coPos() { try { var _ta = app.project.activeSequence; return _ta ? "OK:" + _ta.sequenceID + "|" + _ta.getPlayerPosition().ticks : "NON"; } catch (_tb) { return "NON"; } }
function coVue(_tc, _td) { try { var _te = app.project.activeSequence; if (!_te) return "NON"; app.enableQE(); lumPhoto(_tc); var _tf = Number(_te.getPlayerPosition().ticks), _tg = 0, _th, _ti, _tj; for (_th = _te.videoTracks.numTracks - 1; _td && _th >= 0 && _tg !== 1; _th--) if (!_te.videoTracks[_th].isMuted()) for (_ti = 0; _ti < _te.videoTracks[_th].clips.numItems; _ti++) { _tj = _te.videoTracks[_th].clips[_ti]; if (Number(_tj.start.ticks) > _tf || Number(_tj.end.ticks) <= _tf || rtOff(_tj) || !coEstStyle(_tj)) continue; if (_tj.nodeId === _td) { if (_tg === 0) _tg = 1; else return "OK:2"; } else _tg = -1; } return "OK:" + (_tg === 1 ? 1 : 0);  } catch (_tk) { return "ERR:" + _tk.toString(); } }
function coVa(_tl) { try { app.project.activeSequence.setPlayerPosition(String(_tl)); return "OK"; } catch (_tm) { return "ERR:" + _tm.toString(); } }
function coEnleve(_tn, _to, _tp) {
try {
var _tq = app.project.activeSequence, _tr = 0, _ts = 0, _tt, _tu, _tv; if (!_tq) return "ERR:Ouvre une séquence d'abord.";
for (_tt = 0; _tt < _tq.videoTracks.numTracks; _tt++) for (_tu = 0; _tu < _tq.videoTracks[_tt].clips.numItems; _tu++) {
var _tw = _tq.videoTracks[_tt].clips[_tu], _tx; if (rtAdj(_tw) || (_tp ? _tt !== _to || String(_tw.start.ticks) !== String(_tp) : _tn && !_tw.isSelected())) continue; _tx = coNotre(_tw); if (!_tx) continue;
var _ty = -1; for (_tv = 0; _tv < _tw.components.numItems; _tv++) if (_tw.components[_tv].matchName === CO_LUM) { _ty++; var _tz = _tw.components[_tv]; if (Math.abs(Number(_tz.properties[113].getValue()) - CO_MARQUE) < 0.01) break; }
var _u0 = coQe(_tt, _tw.start.ticks), _u1 = -1, _u2 = _tw.components.numItems;
for (_tv = 0; _u0 && _tv < _u0.numComponents; _tv++) { var _u3 = _u0.getComponentAt(_tv); if (_u3 && /Lumetri/.test(String(_u3.name))) { _u1++; if (_u1 === _ty) { try { _u3.remove(); } catch (_u5) {} break; } } }
if (_tw.components.numItems < _u2 && !coNotre(_tw)) { _tr++; continue; }
_tx = coNotre(_tw); if (_tx) { var _u4 = [14, 15, 19, 20, 21, 22, 24]; for (_tv = 0; _tv < _u4.length; _tv++) _tx.properties[_u4[_tv]].setValue(0, false); _ts++; }
}
return "OK:" + _tr + "/" + _ts;
} catch (_u6) { return "ERR:" + _u6.toString() + " (ligne " + _u6.line + ")"; }
}
function coVoir(_u7) {
try { var _u8 = app.project.activeSequence, _u9 = 0; for (var _ua = 0; _ua < _u8.videoTracks.numTracks; _ua++) for (var _ub = 0; _ub < _u8.videoTracks[_ua].clips.numItems; _ub++) { var _uc = _u8.videoTracks[_ua].clips[_ub]; if (coEstStyle(_uc)) { _uc.disabled = !_u7; _u9++; } } return "OK:" + _u9; } catch (_ud) { return "ERR:" + _ud.toString(); }
}
function coLutCherche() { try { var _ue = [Folder.myDocuments.fsName + "/LUT RED", Folder.desktop.fsName + "/Ressources/LUT conversion panasonic"], _uf, _ug; for (_uf = 0; _uf < _ue.length; _uf++) { var _uh = new Folder(_ue[_uf]).getFiles("*.cube"), _ui = null; for (_ug = 0; _uh && _ug < _uh.length; _ug++) if (!/^\._/.test(_uh[_ug].name) && /v-?709/i.test(decodeURI(_uh[_ug].name)) && !_ui) _ui = _uh[_ug]; if (_ui) return "OK:" + _ui.fsName; } return "OK:"; } catch (_uj) { return "OK:"; } }
function coBaseModele(_uk) { var _ul = rtDossier(false); if (!_ul) return null; for (var _um = 0; _um < _ul.children.numItems; _um++) if (_ul.children[_um].name === _uk) return _ul.children[_um]; return null; }
function coBasePret(_un) { return coBaseModele(_un) ? "OK:1" : "OK:0"; }
function coBaseImport(_uo, _up) {
var _uq = app.project.activeSequence.sequenceID;
try {
var _ur = rtDossier(true); app.project.importFiles([_uo], true, _ur, false);
function _us(_uv) { for (var _uw = _uv.children.numItems - 1; _uw >= 0; _uw--) { var _ux = _uv.children[_uw]; if (_ux.type === 2) _us(_ux); else if (_ux.isSequence() && _ux.name === "RED_TMP") { for (var _uy = app.project.sequences.numSequences - 1; _uy >= 0; _uy--) if (app.project.sequences[_uy].projectItem.nodeId === _ux.nodeId) { app.project.deleteSequence(app.project.sequences[_uy]); break; } } else if (_ux.name === _up && _uv !== _ur) _ux.moveBin(_ur); } }
_us(_ur); var _ut = app.project.rootItem; for (var _uu = _ut.children.numItems - 1; _uu >= 0; _uu--) if (_ut.children[_uu].name === _up) _ut.children[_uu].moveBin(_ur);
rtRetour(_uq); return coBaseModele(_up) ? "OK" : "ERR:Calque 709 introuvable après import.";
} catch (_uz) { rtRetour(_uq); return "ERR:" + _uz.toString() + " (ligne " + _uz.line + ")"; }
}
function coTrouveBase(_v0) { for (var _v1 = 0; _v1 < _v0.videoTracks.numTracks; _v1++) for (var _v2 = 0; _v2 < _v0.videoTracks[_v1].clips.numItems; _v2++) if (coEstBase(_v0.videoTracks[_v1].clips[_v2])) return { c: _v0.videoTracks[_v1].clips[_v2], p: _v1 }; return null; }
function coBase(_v3) {
var _v4 = null;
try {
var _v5 = app.project.activeSequence, _v6, _v7, _v8; if (!_v5 || _v5.sequenceID !== _v3.id) return "ERR:La séquence a changé."; var _v9 = coTrouveBase(_v5), _va = _v9 ? _v9.c : null, _vb = Number(_v5.timebase), _vc = Number(_v3.fin), _vd = _v9 ? _v9.p : -1;
if (_v3.nom && (!_va || _va.projectItem.name !== _v3.nom)) {
var _ve = coBaseModele(_v3.nom), _vf = -1; if (!_ve) return "ERR:Calque 709 absent."; if (!(_vc > 0)) return "ERR:La séquence est vide.";
if (_va) { _va.remove(false, false); _va = null; }
else {
for (_v7 = 0; _v7 < _v5.videoTracks.numTracks; _v7++) for (_v6 = 0; _v6 < _v5.videoTracks[_v7].clips.numItems; _v6++) { _v8 = _v5.videoTracks[_v7].clips[_v6]; if (coFilme(_v8) && !/\.(png|psd|ai|tif|tiff|jpg|jpeg|gif|mogrt)$/i.test(_v8.projectItem.getMediaPath())) _vf = _v7; }
if (_vf < 0) return "ERR:Aucun plan filmé dans cette séquence."; _vd = _vf + 1;
if (_vd >= _v5.videoTracks.numTracks || _v5.videoTracks[_vd].clips.numItems || _v5.videoTracks[_vd].isLocked() || _v5.videoTracks[_vd].isMuted()) { var _vg = _v5.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _vd, 0); if (_v5.videoTracks.numTracks <= _vg || _v5.videoTracks[_vd].clips.numItems) return "ERR:Libère la piste vidéo juste au-dessus de tes plans."; }
}
_ve.setInPoint(0, 4); _ve.setOutPoint(_vc / RT_TICKS, 4); _v5.videoTracks[_vd].overwriteClip(_ve, rtT(0)); for (_v6 = 0; _v6 < _v5.videoTracks[_vd].clips.numItems; _v6++) if (_v5.videoTracks[_vd].clips[_v6].projectItem.name === _v3.nom) _va = _v5.videoTracks[_vd].clips[_v6]; if (!_va) return "ERR:Calque non posé."; _v4 = _va; _va.name = CO_BASE + " " + _v3.lut;
}
if (!_va) return "ERR:Pose d'abord la base 709."; if (_vc > 0 && Math.abs(Number(_va.end.ticks) - _vc) > _vb / 2) _va.end = rtT(_vc);
var _vh = []; coNote(_va.components[0], [[0, _v3.dose]], _vh); coEcrisTout(_vh, true); if (rtOff(_va)) _va.disabled = false; return "OK:" + (_v4 ? 1 : 0);
} catch (_vi) { try { if (_v4) _v4.remove(false, false); } catch (_vj) {} return "ERR:" + _vi.toString() + " (ligne " + _vi.line + ")"; }
}
function coBaseEnleve() { try { var _vk = app.project.activeSequence, _vl = 0, _vm; while (_vl < 5000 && (_vm = coTrouveBase(_vk))) { _vm.c.remove(false, false); _vl++; } return "OK:" + _vl; } catch (_vn) { return "ERR:" + _vn.toString(); } }
function coSelection() {
try {
var _vo = app.project.activeSequence, _vp = _vo ? _vo.getSelection() : null, _vq = 0, _vr = null, _vs; if (!_vo) return rtJson({ n: 0 });
for (_vs = 0; _vp && _vs < _vp.length; _vs++) if (_vp[_vs] && coEstStyle(_vp[_vs])) { _vr = _vp[_vs]; _vq++; }
return _vq === 1 ? rtJson({ n: 1, id: _vo.sequenceID, qui: _vr.nodeId, nom: _vr.name, de: _vr.start.seconds, a: _vr.end.seconds }) : rtJson({ n: _vq, id: _vo.sequenceID, tout: _vp ? _vp.length : 0 });
} catch (_vt) { return rtJson({ err: _vt.toString() }); }
}
function coChoisit(_vu, _vv) { try { var _vw = _vu.getSelection(); for (var _vx = 0; _vw && _vx < _vw.length; _vx++) _vw[_vx].setSelected(false, false); _vv.setSelected(true, true); } catch (_vy) {} }
function coTrouveStyle(_vz, _w0) { for (var _w1 = _vz.videoTracks.numTracks - 1; _w1 >= 0; _w1--) for (var _w2 = 0; _w2 < _vz.videoTracks[_w1].clips.numItems; _w2++) if (coEstStyle(_vz.videoTracks[_w1].clips[_w2]) && (!_w0 || _vz.videoTracks[_w1].clips[_w2].nodeId === _w0)) return { c: _vz.videoTracks[_w1].clips[_w2], p: _w1 }; return null; }
function coStyleEnleve(_w3) {
try { var _w4 = app.project.activeSequence, _w5 = 0, _w6, _w7, _w8; for (_w7 = 0; _w7 < _w4.videoTracks.numTracks; _w7++) for (_w8 = 0; _w8 < _w4.videoTracks[_w7].clips.numItems; _w8++) if (coEstStyle(_w4.videoTracks[_w7].clips[_w8])) _w5++; if (!_w5) return "OK:0"; if (!_w3 && _w5 > 1) return "ERR:Clique d'abord sur le calque à enlever : il y en a " + _w5 + "."; _w6 = coTrouveStyle(_w4, _w3); if (!_w6) return "ERR:Ce calque n'est plus là."; if (_w4.videoTracks[_w6.p].isLocked()) return "ERR:La piste de ce calque est verrouillée."; _w6.c.remove(false, false); return "OK:1"; } catch (_w9) { return "ERR:" + _w9.toString(); } }
function coTrouveFx(_wa, _wb) {
for (var _wc = 0; _wc < _wa.components.numItems; _wc++) { var _wd = _wa.components[_wc]; if (_wd.matchName !== _wb.m) continue; if (!_wb.sel) return { k: _wd, i: _wc }; var _we = Number(_wd.properties[_wb.sel[0]].getValue()); if (_wb.sel.length > 2 ? _we >= _wb.sel[2] && _we < _wb.sel[3] : Math.abs(_we - _wb.sel[1]) < 1) return { k: _wd, i: _wc }; }
return null;
}
function coPoseFx(_wf, _wg, _wh) {
var _wi = _wf.components.numItems, _wj = coQe(_wg, _wf.start.ticks); if (!_wj) return null; _wj.addVideoEffect(qe.project.getVideoEffectByName(_wh)); return _wf.components.numItems === _wi + 1 ? _wf.components[2] : null;
}
function coNoteFx(_wk, _wl, _wm) {
var _wn, _wo = []; for (_wn = 0; _wn < _wl.v.length; _wn++) if (_wl.on || _wl.v[_wn][1] === 0) _wo.push(_wl.v[_wn]); coNote(_wk, _wo, _wm); if (!_wl.coul || !_wl.on) return;
var _wp = _wk.properties[_wl.coul[0]], _wq = _wk.matchName + "|coul|" + _wl.coul.join(), _wr = null; try { _wr = String(_wp.getColorValue()); } catch (_ws) {}
if (_wr !== null && (_wr === "255," + _wl.coul.slice(1).join() || _wr === CO_LU[_wq])) return; _wp.setColorValue(255, _wl.coul[1], _wl.coul[2], _wl.coul[3], false); try { CO_LU[_wq] = String(_wp.getColorValue()); } catch (_wt) {}
}
function coStyle(_wu) {
var _wv = null, _ww = null;
try {
var _wx = app.project.activeSequence, _wy, _wz, _x0, _x1; if (!_wx || _wx.sequenceID !== _wu.id) return "ERR:La séquence a changé.";
_wy = Number(_wx.timebase); var _x2 = _wu.cible ? coTrouveStyle(_wx, _wu.cible) : null, _x3 = _x2 ? _x2.c : null, _x4 = _wu.fx || [], _x5 = _x2 ? _x2.p : -1, _x6 = 0, _x7 = Number(_wu.fin), _x8 = [], _x9, _xa;
if (_x3) {
var _xb = 1e9, _xc = false;
for (_wz = 0; _wz < _x4.length; _wz++) { _xa = coTrouveFx(_x3, _x4[_wz]); if (_xa) { if (_xa.i > _xb) _xc = true; _xb = _xa.i; } }
for (_wz = 0; _wz < _x4.length; _wz++) if (_x4[_wz].on && !coTrouveFx(_x3, _x4[_wz])) { if (_x4[_wz].avant) _xc = true; for (_x0 = _wz + 1; _x0 < _x4.length; _x0++) if (coTrouveFx(_x3, _x4[_x0])) _xc = true; }
if (_xc) { _ww = { d: Number(_x3.start.ticks), f: Number(_x3.end.ticks) }; if (_wx.videoTracks[_x5].isLocked()) return "ERR:La piste du style est verrouillée."; }
}
var _xd = _x3 && _x3.projectItem ? String(_x3.projectItem.name) : ""; if (_x3 && !_ww && (_wu.modele ? _xd !== _wu.modele : _xd.indexOf(CO_TABLE) === 0)) { _ww = { d: Number(_x3.start.ticks), f: Number(_x3.end.ticks) }; if (_wx.videoTracks[_x5].isLocked()) return "ERR:La piste du style est verrouillée."; }
if (_wu.vite && (!_x3 || _ww)) return "ERR:relire"; if (_wu.cible && !_x3) return "ERR:perdu";
if (!_x3 || _ww) {
var _xe = _wu.modele ? coBaseModele(_wu.modele) : rtModele(_wx), _xf = [coEffet(["ASC CDL"]), coEffet(["Couleur Lumetri", "Lumetri Color"])], _xg = -1;
if (!_xe) return "ERR:Calque modèle absent."; if (!_xf[0] || !_xf[1]) return "ERR:Effet couleur introuvable dans ce Premiere."; if (!(_x7 > 0)) return "ERR:La séquence est vide.";
if (_ww) { _x6 = _ww.d; _x7 = _ww.f; _x3.remove(false, false); }
else {
for (_x1 = 0; _x1 < _wx.videoTracks.numTracks; _x1++) if (_wx.videoTracks[_x1].clips.numItems) _xg = _x1;
for (_x1 = _xg + 1; _x1 < _wx.videoTracks.numTracks && _x5 < 0; _x1++) if (!_wx.videoTracks[_x1].isLocked() && !_wx.videoTracks[_x1].isMuted()) _x5 = _x1;
if (_x5 < 0) { var _xh = _wx.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _xh, 0); if (_wx.videoTracks.numTracks <= _xh) return "ERR:Ajoute une piste vidéo en haut."; _x5 = _xh; }
}
_xe.setInPoint(0, 4); _xe.setOutPoint((_x7 - _x6) / RT_TICKS, 4); _wx.videoTracks[_x5].overwriteClip(_xe, rtT(_x6)); _x3 = null;
for (_wz = 0; _wz < _wx.videoTracks[_x5].clips.numItems; _wz++) if (Math.abs(Number(_wx.videoTracks[_x5].clips[_wz].start.ticks) - _x6) < _wy / 2) _x3 = _wx.videoTracks[_x5].clips[_wz];
if (!_x3) return "ERR:Calque non posé."; _wv = _x3;
if (Math.abs(Number(_x3.end.ticks) - _x7) > _wy / 2) _x3.end = rtT(_x7);
_x3.name = CO_NOM;
for (_wz = 0; _wz < _x4.length; _wz++) if (_x4[_wz].avant && _x4[_wz].on) { _x9 = coEffet(_x4[_wz].noms); if (_x9) coPoseFx(_x3, _x5, _x9); }
if (!coPoseFx(_x3, _x5, _xf[0]) || !coPoseFx(_x3, _x5, _xf[1])) { _x3.remove(false, false); return "ERR:Effets du style non posés."; }
}
for (_wz = 0; _wz < _x4.length; _wz++) if (_x4[_wz].on && !coTrouveFx(_x3, _x4[_wz])) {
_x9 = coEffet(_x4[_wz].noms); _x0 = _x9 ? coPoseFx(_x3, _x5, _x9) : null; if (!_x0) { _x8.push(_x4[_wz].k); continue; } if (_x4[_wz].sel) _x0.properties[_x4[_wz].sel[0]].setValue(_x4[_wz].sel[1], false);
}
var _xi = null, _xj = null, _xk = []; for (_x0 = 0; _x0 < _x3.components.numItems; _x0++) { if (_x3.components[_x0].matchName === CO_CDL) _xi = _x3.components[_x0]; if (_x3.components[_x0].matchName === CO_LUM) _xj = _x3.components[_x0]; }
if (!_xi || !_xj) { if (_wv) _wv.remove(false, false); return "ERR:Effets du style introuvables."; }
for (_wz = 0; _wz < _wu.cdl.length; _wz++) coNote(_xi, [[_wz, _wu.cdl[_wz]]], _xk);
coNote(_xj, _wu.lum, _xk);
for (_wz = 0; _wz < _x4.length; _wz++) if (_xa = coTrouveFx(_x3, _x4[_wz])) coNoteFx(_xa.k, _x4[_wz], _xk);
coNote(_x3.components[0], [[0, _wu.force]], _xk); coEcrisTout(_xk, true); if (_wu.vite !== 2 && _x3.name !== _wu.nom) _x3.name = _wu.nom;  if (rtOff(_x3)) _x3.disabled = false; if (_wv) coChoisit(_wx, _x3);
return "OK:" + (_wv && !_ww ? 1 : 0) + "/" + _x3.nodeId + "/" + _x8.join(",") + "/" + _x3.start.seconds + "/" + _x3.end.seconds;
} catch (_xl) { try { if (_wv) _wv.remove(false, false); } catch (_xm) {} return "ERR:" + _xl.toString() + " (ligne " + _xl.line + ")"; }
}
var SFX_NOM = "SFX · ";
function sfxItem(_xn) {
var _xo = app.project.rootItem, _xp = null, _xq, _xr = new File(_xn).fsName; for (_xq = 0; _xq < _xo.children.numItems; _xq++) if (_xo.children[_xq].name === "RED SFX" && _xo.children[_xq].type === 2) _xp = _xo.children[_xq];
if (!_xp) _xp = _xo.createBin("RED SFX");
function _xs() { for (var _xu = _xp.children.numItems - 1; _xu >= 0; _xu--) try { if (rtMeme(_xp.children[_xu].getMediaPath(), _xr)) return _xp.children[_xu]; } catch (_xv) {} return null; }
var _xt = _xs(); if (_xt) return _xt; if (!new File(_xn).exists) return null; app.project.importFiles([_xr], true, _xp, false); return _xs();
}
function sfxTrouve(_xw, _xx, _xy) { if (_xx >= _xw.audioTracks.numTracks) return null; var _xz = _xw.audioTracks[_xx].clips; for (var _y0 = 0; _y0 < _xz.numItems; _y0++) if (String(_xz[_y0].start.ticks) === String(_xy) && _xz[_y0].name.indexOf(SFX_NOM) === 0) return _xz[_y0]; return null; }
function sfxPose(_y1) {
var _y2 = null;
try {
var _y3 = app.project.activeSequence, _y4, _y5; if (!_y3) return "ERR:Ouvre une séquence d'abord."; if (_y1.seq && _y1.seq !== _y3.sequenceID) return "ERR:La séquence a changé.";
var _y6 = sfxItem(_y1.f); if (!_y6) return "ERR:Son introuvable : " + _y1.nom;
var _y7 = Number(_y3.timebase), _y8 = RT_TICKS, _y9 = Number(_y1.cible), _ya = _y9 - _y1.pic / _y1.v * _y8, _yb = 0; if (_ya < 0) { _yb = -_ya / _y8 * _y1.v; _ya = 0; }
_ya = Math.round(_ya / _y7) * _y7; var _yc = _ya + (_y1.fin - _yb) / _y1.v * _y8, _yd = _y7 * 4, _ye = _ya + (_y1.duree - _yb) * _y8; if (_yc - _ya < _y7 * 2) return "ERR:Son trop court à cet endroit.";
var _yf = _y1.ancien ? sfxTrouve(_y3, _y1.ancien.piste, _y1.ancien.start) : null, _yg = _yf ? _y1.ancien.piste : -1; if (_y1.ancien && !_yf) return "ERR:Ce son a été déplacé ou enlevé : repose-le."; if (_yf) _yf.remove(false, false);
function _yh(_yr) { var _ys = _y3.audioTracks[_yr]; try { if (_ys.isLocked() || _ys.isMuted()) return false; } catch (_yu) {} for (var _yt = 0; _yt < _ys.clips.numItems; _yt++) if (Number(_ys.clips[_yt].start.ticks) < Math.max(_yc, _ye) + _yd && Number(_ys.clips[_yt].end.ticks) > _ya - _yd) return false; return true; }
var _yi = _yg >= 0 && _yh(_yg) ? _yg : -1; for (_y5 = 1; _y5 < _y3.audioTracks.numTracks && _yi < 0; _y5++) if (_yh(_y5)) _yi = _y5;
app.enableQE(); if (_yi < 0) { var _yj = _y3.audioTracks.numTracks; qe.project.getActiveSequence().addTracks(0, 0, 1, 1, _yj); if (_y3.audioTracks.numTracks <= _yj) return "ERR:Ajoute une piste audio libre."; _yi = _yj; }
_y6.setInPoint(_yb, 4); _y6.setOutPoint(_y1.duree, 4); var _yk = _y3.audioTracks[_yi]; _yk.overwriteClip(_y6, rtT(_ya));
for (_y4 = 0; _y4 < _yk.clips.numItems; _y4++) if (Math.abs(Number(_yk.clips[_y4].start.ticks) - _ya) < _y7 / 2) _y2 = _yk.clips[_y4]; if (!_y2) return "ERR:Son non posé.";
_y2.name = SFX_NOM + _y1.nom; var _yl = 1;
if (Math.abs(_y1.v - 1) > 0.004) {
var _ym = qe.project.getActiveSequence().getAudioTrackAt(_yi), _yn = null; for (_y4 = 0; _y4 < _ym.numItems; _y4++) { var _yo = _ym.getItemAt(_y4); if (_yo && _yo.type === "Clip" && String(_yo.start.ticks) === String(_y2.start.ticks)) _yn = _yo; }
if (_yn) _yn.setSpeed(_y1.v, "", false, _y1.ton === true, false);
for (_y4 = 0; _y4 < _yk.clips.numItems; _y4++) if (Math.abs(Number(_yk.clips[_y4].start.ticks) - _ya) < _y7 / 2) _y2 = _yk.clips[_y4];
_yl = Number(_y2.getSpeed()) || 1; if (Math.abs(_yl - 1) < 0.004 && _yn) _yl = _y1.v;
}
_y2.end = rtT(Number(_y2.start.ticks) + Math.max(_y7, Math.round((_y1.fin - _yb) / _yl * _y8 / _y7) * _y7));
var _yp = _y9 - (Number(_y2.start.ticks) + (_y1.pic - _yb) / _yl * _y8); if (!_yb && Math.abs(_yp) > _y7 / 2 && Math.abs(_yp) < _yd) { var _yq = new Time(); _yq.ticks = String(Math.round(_yp / _y7) * _y7); _y2.move(_yq); }
_y2.components[0].properties[1].setValue(Math.pow(10, (Math.min(15, _y1.db) - 15) / 20), true);
return "OK:" + _yi + "/" + _y2.start.ticks + "/" + Math.round((Number(_y2.start.ticks) + (_y1.pic - _yb) / _yl * _y8 - _y9) / _y8 * 1000) + "/" + Math.round(_yl * 100);
} catch (_yv) { try { if (_y2) _y2.remove(false, false); } catch (_yw) {} return "ERR:" + _yv.toString() + " (ligne " + _yv.line + ")"; }
}
function sfxEnleve(_yx) {
try {
var _yy = app.project.activeSequence, _yz = 0, _z0, _z1, _z2; if (!_yy) return "ERR:Ouvre une séquence d'abord.";
if (_yx) { for (_z0 = 0; _z0 < _yx.length; _z0++) { _z2 = sfxTrouve(_yy, _yx[_z0][0], _yx[_z0][1]); if (_z2) { _z2.remove(false, false); _yz++; } } return "OK:" + _yz; }
var _z3 = Number(_yy.getPlayerPosition().ticks); for (_z1 = _yy.audioTracks.numTracks - 1; _z1 >= 0 && !_yz; _z1--) for (_z0 = 0; _z0 < _yy.audioTracks[_z1].clips.numItems; _z0++) { _z2 = _yy.audioTracks[_z1].clips[_z0]; if (_z2.name.indexOf(SFX_NOM) === 0 && Number(_z2.start.ticks) <= _z3 && Number(_z2.end.ticks) > _z3) { _z2.remove(false, false); _yz++; break; } }
return "OK:" + _yz;
} catch (_z4) { return "ERR:" + _z4.toString(); }
}
var LUM_NOM = "LUMIÈRE ";
function lumEst(_z5) { return _z5.name.indexOf(LUM_NOM) === 0; }
function lumDansPlan(_z6, _z7) {
for (var _z8 = _z6.videoTracks.numTracks - 1; _z8 >= 0; _z8--) { var _z9 = _z6.videoTracks[_z8]; if (_z9.isMuted()) continue; for (var _za = 0; _za < _z9.clips.numItems; _za++) { var _zb = _z9.clips[_za]; if (Number(_zb.start.ticks) <= _z7 && Number(_zb.end.ticks) > _z7 && !lumEst(_zb) && coFilme(_zb)) return { c: _zb, p: _z8 }; } }
return null;
}
function lumFiche(_zc, _zd, _ze) { return { p: _ze, s: String(_zd.start.ticks), e: String(_zd.end.ticks), nom: _zd.name }; }
function rtChoisi(_zf, _zg) { try { var _zh = _zf.getSelection(), _zi; if (!_zh) return true; for (_zi = 0; _zi < _zh.length; _zi++) if (_zh[_zi] && _zg(_zh[_zi])) return true; return false; } catch (_zj) { return true; } }
function lumPlan(_zk) {
try {
var _zl = app.project.activeSequence; if (!_zl) return rtJson({ err: "Ouvre une séquence d'abord." });
var _zm = Number(_zl.getPlayerPosition().ticks), _zn = [], _zo, _zp, _zq, _zr = null, _zs = 0, _zt = null, _zu = "", _zv = _zl.videoTracks, _zw = _zv.numTracks, _zx, _zy, _zz, _100 = _zk || rtChoisi(_zl, lumEst);
for (_zo = 0; _zo < _zw; _zo++) {
_zx = _zv[_zo].clips; _zy = _zx.numItems; if (!_zy) continue; _zz = _zv[_zo].isMuted();
for (_zp = 0; _zp < _zy; _zp++) {
_zq = _zx[_zp];
if (_100 && _zq.isSelected()) { if (lumEst(_zq)) { _zs++; _zr = { piste: _zo, start: String(_zq.start.ticks), nom: _zq.name }; } else if (_zk && coFilme(_zq)) _zn.push(lumFiche(_zl, _zq, _zo)); }
if (_zk || Number(_zq.start.ticks) > _zm || Number(_zq.end.ticks) <= _zm) continue;
if (lumEst(_zq)) { if (!rtOff(_zq)) _zu += "L"; continue; } if (poEst(_zq)) { if (!rtOff(_zq)) _zu += "P"; continue; }
if (!_zz && !(_zt && _zt.p === _zo) && coFilme(_zq)) _zt = { c: _zq, p: _zo };
}
}
if (_zt) _zn.push(lumFiche(_zl, _zt.c, _zt.p));
var _101 = ""; try { _101 = new File(rtChemin(app.project.path)).parent.fsName; } catch (_103) {}
var _102 = 0; try { _102 = Number(_zl.getSettings().workingColorSpace.transferCharacteristic); } catch (_104) {}
return rtJson({ id: _zl.sequenceID, w: Number(_zl.frameSizeHorizontal), h: Number(_zl.frameSizeVertical), im: Number(_zl.timebase), fps: RT_TICKS / Number(_zl.timebase), pos: String(_zm), dossier: _101, hdr: _102 === 16 || _102 === 18, lum: _zs === 1 ? _zr : null, ici: _zk ? null : _zu, plans: _zn });
} catch (_105) { return rtJson({ err: _105.toString() + " (ligne " + _105.line + ")" }); }
}
var lumJpg = true;
function lumPhoto(_106, _107) {
var _108 = app.project.activeSequence; if (rtSuite(_108, Number(_108.getPlayerPosition().ticks), 1, [_106], "jpg", !_107)) return;
if (lumJpg) { try {
var _109 = new File(_106).fsName, _10a = new File(_109 + ".jpg"), _10b, _10c = new File(_109), _10d = qe.project.getActiveSequence(); if (_10a.exists) _10a.remove(); _10d.exportFrameJPEG(_10d.CTI.timecode, _109);
for (_10b = 0; _10b < 8; _10b++) { if (_10a.exists && _10a.length > 0) return; if (_10c.exists && _10c.length > 0 && _10c.rename(decodeURI(_10a.name))) return; $.sleep(40); }
} catch (_10e) {} lumJpg = false; }
rtPhotoPng(_106);
}
function lumVue(_10f) { try { if (!app.project.activeSequence) return "NON"; app.enableQE(); lumPhoto(_10f); return "OK"; } catch (_10g) { return "ERR:" + _10g.toString(); } }
function lumPhotos(_10h, _10i, _10j, _10k, _10l) {
var _10m = app.project.activeSequence, _10n = [], _10o = "OK", _10p, _10q = null, _10r, _10s, _10t;
try {
if (!_10m || _10m.sequenceID !== _10h) return "ERR:La séquence a changé."; var _10u = coPlan(_10i, _10j); if (!_10u) return "ERR:Le plan a bougé, recommence.";
var _10v = Number(_10m.timebase), _10w = Number(_10u.start.ticks), _10x = _10w + _10k[0] * _10v, _10y = _10w + (_10k[_10k.length - 1] + 1) * _10v; _10q = _10m.getPlayerPosition().ticks;
for (_10r = _10i + 1; _10r < _10m.videoTracks.numTracks; _10r++) for (_10s = 0; _10s < _10m.videoTracks[_10r].clips.numItems; _10s++) { _10p = _10m.videoTracks[_10r].clips[_10s]; if (Number(_10p.start.ticks) < _10y && Number(_10p.end.ticks) > _10x && !rtOff(_10p) && !coEstBase(_10p)) { _10p.disabled = true; _10n.push(_10p); } }
app.enableQE(); var _10z = _10k[_10k.length - 1] - _10k[0] + 1, _110 = []; for (_10s = 0; _10s < _10z; _10s++) _110.push(null); for (_10s = 0; _10s < _10k.length; _10s++) _110[_10k[_10s] - _10k[0]] = _10l + _10k[_10s];
if (_10z > 3 * _10k.length || !rtSuite(_10m, _10x, _10z, _110, "jpg", true)) for (_10s = 0; _10s < _10k.length; _10s++) { _10m.setPlayerPosition(String(_10w + _10k[_10s] * _10v)); lumPhoto(_10l + _10k[_10s]); }
} catch (_111) { _10o = "ERR:" + _111.toString(); }
for (_10t = 0; _10t < _10n.length; _10t++) try { _10n[_10t].disabled = false; } catch (_112) {}
if (_10q !== null) try { _10m.setPlayerPosition(String(_10q)); } catch (_113) {}
return _10o;
}
function lumItem(_114) {
var _115 = app.project.rootItem, _116 = null, _117, _118 = new File(_114).fsName; for (_117 = 0; _117 < _115.children.numItems; _117++) if (_115.children[_117].name === "RED LUMIÈRES" && _115.children[_117].type === 2) _116 = _115.children[_117];
if (!_116) _116 = _115.createBin("RED LUMIÈRES");
function _119() { for (var _11b = _116.children.numItems - 1; _11b >= 0; _11b--) try { if (rtMeme(_116.children[_11b].getMediaPath(), _118)) return _116.children[_11b]; } catch (_11c) {} return null; }
var _11a = _119(); if (_11a) return _11a; if (!new File(_114).exists) return null; app.project.importFiles([_118], true, _116, false); return _119();
}
function lumTrouve(_11d, _11e) { if (!_11e || _11e.piste >= _11d.videoTracks.numTracks) return null; var _11f = _11d.videoTracks[_11e.piste].clips; for (var _11g = 0; _11g < _11f.numItems; _11g++) if (String(_11f[_11g].start.ticks) === String(_11e.start) && lumEst(_11f[_11g])) return _11f[_11g]; return null; }
function lumGlow(_11h, _11i, _11j, _11k) {
var _11l = app.project.activeSequence, _11m, _11n, _11o, _11p = Number(_11i), _11q = Number(_11j), _11r, _11s; for (_11m = _11h + 1; _11m < _11l.videoTracks.numTracks; _11m++) { _11o = _11l.videoTracks[_11m].clips; var _11t = false; for (_11n = 0; _11n < _11o.numItems; _11n++) { _11r = _11o[_11n]; _11s = Math.min(_11q, Number(_11r.end.ticks)) - Math.max(_11p, Number(_11r.start.ticks)); if (_11s <= 0) continue; if (_11r.name === LUM_NOM + _11k && _11s > (_11q - _11p) / 2 && _11s > (Number(_11r.end.ticks) - Number(_11r.start.ticks)) / 2) return "OK:" + rtJson({ piste: _11m, start: String(_11r.start.ticks) }); if (!lumEst(_11r) && coFilme(_11r) && Math.abs(Number(_11r.start.ticks) - _11p) < Number(_11l.timebase)) _11t = true; } if (_11t) break; } return "OK:null";
}
function lumLa(_11u) { return lumTrouve(app.project.activeSequence, _11u) ? "OK:1" : "OK:0"; }
function lumPose(_11v) {
var _11w = null;
try {
var _11x = app.project.activeSequence, _11y, _11z, _120; if (!_11x || _11x.sequenceID !== _11v.id) return "ERR:La séquence a changé."; var _121 = coPlan(_11v.p, _11v.s); if (!_121) return "ERR:Le plan a bougé, recommence.";
var _122 = _11v.suite ? poItem(_11v.f, true, RT_TICKS / Number(_11x.timebase)) : lumItem(_11v.f); if (!_122) return "ERR:Image de lumière introuvable.";
var _123 = Number(_11x.timebase), _124 = Number(_121.start.ticks), _125 = Number(_121.end.ticks), _126 = lumTrouve(_11x, _11v.ancien), _127 = _126 ? _11v.ancien.piste : -1; if (_126) _126.remove(false, false);
_122.setInPoint(0, 4); _122.setOutPoint((_125 - _124 - _123 / 4) / RT_TICKS, 4); var _128 = _125;
function _129(_12i) { var _12j = _11x.videoTracks[_12i]; if (_12j.isLocked() || _12j.isMuted()) return false; for (var _12k = 0; _12k < _12j.clips.numItems; _12k++) if (Number(_12j.clips[_12k].start.ticks) < Math.max(_125, _128) - _123 / 2 && Number(_12j.clips[_12k].end.ticks) > _124 + _123 / 2) return false; return true; }
var _12a = _127 > _11v.p && _129(_127) ? _127 : -1; for (_11z = _11v.p + 1; _11z < _11x.videoTracks.numTracks && _12a < 0; _11z++) if (_129(_11z)) _12a = _11z;
if (_12a < 0) { app.enableQE(); var _12b = _11x.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _12b, 0); if (_11x.videoTracks.numTracks <= _12b) return "ERR:Ajoute une piste vidéo libre au-dessus."; _12a = _12b; }
var _12c = _11x.videoTracks[_12a]; _12c.overwriteClip(_122, rtT(_124)); for (_120 = 0; _120 < _12c.clips.numItems; _120++) if (Math.abs(Number(_12c.clips[_120].start.ticks) - _124) < _123 / 2) _11w = _12c.clips[_120]; if (!_11w) return "ERR:Lumière non posée.";
_11w.end = rtT(_125); if (Math.abs(Number(_11w.end.ticks) - _125) > _123) { _11w.remove(false, false); return "ERR:Longueur refusée par Premiere."; }
_11w.name = LUM_NOM + _11v.nom; var _12d = _11w.components[0], _12e = _11w.components[1], _12f = Number(_11w.inPoint.ticks);
_12d.properties[1].setValue(22, false); _12e.properties[1].setValue(_11v.ech, false); _12e.properties[4].setValue(_11v.rot, false);
function _12g(_12l, _12m, _12n) { if (_12m.length === 1) { _12l.setValue(_12n(_12m[0]), false); return; } _12l.setTimeVarying(true); for (var _12o = 0; _12o < _12m.length; _12o++) { var _12p = new Time(); _12p.ticks = String(Math.round(_12f + _12m[_12o][0] * _123)); _12l.addKey(_12p); _12l.setValueAtKey(_12p, _12n(_12m[_12o]), _12o === _12m.length - 1); } }
_12g(_12d.properties[0], _11v.V, function (_12q) { return _12q[1]; }); _12g(_12e.properties[0], _11v.P, function (_12r) { return [_12r[1], _12r[2]]; });
try { var _12h = _11x.getSelection(); for (_11y = 0; _12h && _11y < _12h.length; _11y++) _12h[_11y].setSelected(false, false); _11w.setSelected(false, true); } catch (_12s) {}
return "OK:" + _12a + "/" + _11w.start.ticks;
} catch (_12t) { try { if (_11w) _11w.remove(false, false); } catch (_12u) {} return "ERR:" + _12t.toString() + " (ligne " + _12t.line + ")"; }
}
function lumEnleve() {
try {
var _12v = app.project.activeSequence, _12w = 0, _12x, _12y, _12z; if (!_12v) return "ERR:Ouvre une séquence d'abord."; var _130 = Number(_12v.getPlayerPosition().ticks);
for (_12x = _12v.videoTracks.numTracks - 1; _12x >= 0; _12x--) for (_12y = _12v.videoTracks[_12x].clips.numItems - 1; _12y >= 0; _12y--) { _12z = _12v.videoTracks[_12x].clips[_12y]; if (lumEst(_12z) && _12z.isSelected()) { _12z.remove(false, false); _12w++; } }
for (_12x = _12v.videoTracks.numTracks - 1; _12x >= 0 && !_12w; _12x--) for (_12y = 0; _12y < _12v.videoTracks[_12x].clips.numItems; _12y++) { _12z = _12v.videoTracks[_12x].clips[_12y]; if (lumEst(_12z) && Number(_12z.start.ticks) <= _130 && Number(_12z.end.ticks) > _130) { _12z.remove(false, false); _12w++; break; } }
return "OK:" + _12w;
} catch (_131) { return "ERR:" + _131.toString(); }
}
function cbCouleur(_132) { try { var _133 = _132.getColorValue(); return !!_133 && _133.length === 4; } catch (_134) { return false; } }
function cbPlan(_135, _136, _137) {
var _138 = { p: _136, s: String(_135.start.ticks), nom: _135.name, P: [] }, _139, _13a, _13b, _13c, _13d, _13e, _13f, _13g = 1, _13h = false; try { _13g = Math.abs(_135.getSpeed()) || 1; _13h = !!_135.isSpeedReversed(); } catch (_13i) {}
try { _138.inv = _13h || Math.abs(Number(_135.outPoint.ticks) - Number(_135.inPoint.ticks) - Number(_135.end.ticks) + Number(_135.start.ticks)) > RT_TICKS / 10; } catch (_13j) {}
_138.a = Math.round(_13g * Number(_135.inPoint.ticks)); _138.z = _138.a + Math.round(_13g * (Number(_135.end.ticks) - Number(_135.start.ticks)));
_138.v = _13g; _138.tete = String(Math.round(_13g * (Number(_135.inPoint.ticks) + (_13h ? Number(_135.end.ticks) - _137 : _137 - Number(_135.start.ticks)))));
for (_139 = 0; _139 < _135.components.numItems; _139++) for (_13a = 0; _13a < _135.components[_139].properties.numItems; _13a++) {
_13d = _135.components[_139].properties[_13a]; try { if (!_13d.isTimeVarying()) continue; _13c = _13d.getKeys(); if (!_13c || _13c.length < 2) continue; if (cbCouleur(_13d)) continue; _13f = []; for (_13b = 0; _13b < _13c.length && _13f; _13b++) { _13e = _13d.getValueAtKey(_13c[_13b]); if (typeof _13e === "number") _13f.push([String(_13c[_13b].ticks), _13e]); else if (_13e && _13e.length === 2 && typeof _13e[0] === "number") _13f.push([String(_13c[_13b].ticks), [_13e[0], _13e[1]]]); else _13f = null; } if (_13f) _138.P.push({ c: _139, i: _13a, m: _135.components[_139].matchName, n: _13d.displayName, K: _13f }); } catch (_13k) {}
}
return _138;
}
function cbNous(_13l) { return rtEstRed(_13l) || shuEst(_13l) || lumEst(_13l) || poEst(_13l) || /^3D( ·| FOND)/.test(_13l.name); }
function cbLit() {
try {
var _13m = app.project.activeSequence, _13n = [], _13o, _13p, _13q, _13r, _13s = 0; if (!_13m) return rtJson({ err: "Ouvre une séquence d'abord." }); var _13t = Number(_13m.getPlayerPosition().ticks);
for (_13o = 0; _13o < _13m.videoTracks.numTracks; _13o++) for (_13p = 0; _13p < _13m.videoTracks[_13o].clips.numItems && _13n.length < 40; _13p++) { _13q = _13m.videoTracks[_13o].clips[_13p]; if (_13q.isSelected() && !cbNous(_13q)) { _13s++; _13r = cbPlan(_13q, _13o, _13t); if (_13r.P.length) _13n.push(_13r); } }
for (_13o = _13m.videoTracks.numTracks - 1; _13o >= 0 && !_13s && !_13n.length; _13o--) if (!_13m.videoTracks[_13o].isMuted()) for (_13p = 0; _13p < _13m.videoTracks[_13o].clips.numItems; _13p++) { _13q = _13m.videoTracks[_13o].clips[_13p]; if (Number(_13q.start.ticks) <= _13t && Number(_13q.end.ticks) > _13t && !cbNous(_13q) && !rtOff(_13q)) { _13r = cbPlan(_13q, _13o, _13t); if (_13r.P.length) { _13n.push(_13r); break; } } }
return rtJson({ id: _13m.sequenceID, im: Number(_13m.timebase), choix: _13s, L: _13n });
} catch (_13u) { return rtJson({ err: _13u.toString() + " (ligne " + _13u.line + ")" }); }
}
function cbPose(_13v) {
try {
var _13w = app.project.activeSequence; if (!_13w || _13w.sequenceID !== _13v.id) return "ERR:La séquence a changé."; var _13x = _13w.videoTracks[_13v.p].clips, _13y = null, _13z, _140, _141 = 0; for (_13z = 0; _13z < _13x.numItems; _13z++) if (String(_13x[_13z].start.ticks) === String(_13v.s)) _13y = _13x[_13z];
var _142 = _13y && _13y.components[_13v.c]; if (!_142 || _142.matchName !== _13v.m) return "ERR:Le plan a changé, recommence."; var _143 = _142.properties[_13v.i], _144 = Number(_13w.timebase) / 4;
function _145(_14i) { var _14j = new Time(); _14j.ticks = String(Math.round(_14i)); return _14j; }
var _146 = _143.getKeys(), _147 = []; for (_140 = 0; _140 < _146.length; _140++) _147.push(Number(_146[_140].ticks));
if (_13v.B) {
var _148 = _145(Number(_13v.B.a)), _149 = _145(Number(_13v.B.z)), _14a = _145(_13v.B.n);
try { _143.removeKeyRange(_148, _149, false); _143.addKey(_14a); _143.setValueAtKey(_14a, _13v.B.v, false); } catch (_14k) { try { _143.removeKeyRange(_148, _149, false); } catch (_14l) {} _14a = _145(_13v.B.t); _143.addKey(_14a); _143.setValueAtKey(_14a, _13v.B.v, true); throw _14k; }
_146 = _143.getKeys(); _147 = []; for (_140 = 0; _140 < _146.length; _140++) _147.push(Number(_146[_140].ticks));
}
try {
for (_13z = 0; _13z < _13v.S.length; _13z++) { var _14b = _13v.S[_13z], _14c = Number(_14b[0]), _14d = Number(_14b[1]), _14e = false; for (_140 = 0; _140 < _147.length; _140++) if (_147[_140] > _14c + _144 && _147[_140] < _14d - _144) { _14e = true; break; } if (_14e) _143.removeKeyRange(_145(_14c + _144), _145(_14d - _144), false); for (_140 = 0; _140 < _14b[2].length; _140++) { var _14f = _145(_14b[2][_140][0]); _143.addKey(_14f); _143.setValueAtKey(_14f, _14b[2][_140][1], false); _141++; } }
} catch (_14m) {
for (_140 = 0; _140 <= _13z && _140 < _13v.S.length; _140++) try { _143.removeKeyRange(_145(Number(_13v.S[_140][0]) + _144), _145(Number(_13v.S[_140][1]) - _144), false); } catch (_14n) {} throw _14m;
}
_146 = _143.getKeys(); _143.setValueAtKey(_146[0], _143.getValueAtKey(_146[0]), true); var _14g = []; for (_140 = 0; _140 < _146.length; _140++) { var _14h = _143.getValueAtKey(_146[_140]); _14g.push([String(_146[_140].ticks), typeof _14h === "number" ? _14h : [_14h[0], _14h[1]]]); } return "OK:" + rtJson(_14g);
} catch (_14o) { return "ERR:" + _14o.toString() + " (ligne " + _14o.line + ")"; }
}
function cbmLit() {
try {
var _14p = app.project.activeSequence, _14q = [], _14r, _14s, _14t, _14u = 0; if (!_14p) return rtJson({ err: "Ouvre une séquence d'abord." }); var _14v = Number(_14p.getPlayerPosition().ticks);
function _14w(_14x, _14y) {
var _14z = cbPlan(_14x, _14y, _14v), _150, _151, _152, _153, _154 = -1; for (_150 = 0; _150 < _14x.components.numItems; _150++) if (_14x.components[_150].matchName === "AE.ADBE Motion") { _154 = _150; break; } if (_154 < 0) return; _152 = _14x.components[_154]; _14z.c = _154; _14z.V = {}; _14z.K = {}; _14z.uni = true; try { _14z.uni = !!_152.properties[3].getValue(); } catch (_15a) {}
for (_150 = 0; _150 < 3; _150++) { _151 = [0, 1, 4][_150]; _153 = _152.properties[_151]; if (_153.isTimeVarying()) { var _155 = _153.getKeys(), _156 = []; for (var _157 = 0; _155 && _157 < _155.length; _157++) { var _158 = _153.getValueAtKey(_155[_157]); _156.push([String(_155[_157].ticks), typeof _158 === "number" ? _158 : [_158[0], _158[1]]]); } _14z.K[_151] = _156; } else { var _159 = _153.getValue(); _14z.V[_151] = typeof _159 === "number" ? _159 : [_159[0], _159[1]]; } }
_14z.dans = Number(_14x.start.ticks) <= _14v && Number(_14x.end.ticks) > _14v; delete _14z.P; _14q.push(_14z);
}
for (_14r = 0; _14r < _14p.videoTracks.numTracks; _14r++) for (_14s = 0; _14s < _14p.videoTracks[_14r].clips.numItems && _14q.length < 60; _14s++) { _14t = _14p.videoTracks[_14r].clips[_14s]; if (_14t.isSelected() && !cbNous(_14t)) { _14u++; _14w(_14t, _14r); } }
for (_14r = _14p.videoTracks.numTracks - 1; _14r >= 0 && !_14u && !_14q.length; _14r--) if (!_14p.videoTracks[_14r].isMuted()) for (_14s = 0; _14s < _14p.videoTracks[_14r].clips.numItems; _14s++) { _14t = _14p.videoTracks[_14r].clips[_14s]; if (Number(_14t.start.ticks) <= _14v && Number(_14t.end.ticks) > _14v && !cbNous(_14t) && !rtOff(_14t)) { _14w(_14t, _14r); break; } }
return rtJson({ id: _14p.sequenceID, im: Number(_14p.timebase), L: _14q });
} catch (_15b) { return rtJson({ err: _15b.toString() + " (ligne " + _15b.line + ")" }); }
}
function cbmPose(_15c) {
var _15d = null;
try {
var _15e = app.project.activeSequence; if (!_15e || _15e.sequenceID !== _15c.id) return "ERR:La séquence a changé."; var _15f = _15e.videoTracks[_15c.p].clips, _15g = null, _15h, _15i, _15j; for (_15h = 0; _15h < _15f.numItems; _15h++) if (String(_15f[_15h].start.ticks) === String(_15c.s)) _15g = _15f[_15h];
var _15k = _15g && _15g.components[_15c.c]; if (!_15k || _15k.matchName !== "AE.ADBE Motion") return "ERR:Le plan a changé, recommence."; _15d = _15k.properties[_15c.i];
if (_15d.isTimeVarying()) _15d.setTimeVarying(false); if (!_15c.K) { _15d.setValue(_15c.base, true); return "OK:[]"; }
_15d.setValue(_15c.base, false); _15d.setTimeVarying(true); var _15l = {}, _15m = Number(_15e.timebase) / 8, _15n, _15o = [], _15p;
for (_15i = 0; _15i < _15c.K.length; _15i++) { var _15q = new Time(); _15q.ticks = String(_15c.K[_15i][0]); _15d.addKey(_15q); _15d.setValueAtKey(_15q, _15c.K[_15i][1], false); }
_15n = _15d.getKeys(); for (_15h = _15n.length - 1; _15h >= 0; _15h--) { _15p = false; for (_15i = 0; _15i < _15c.K.length && !_15p; _15i++) _15p = Math.abs(Number(_15n[_15h].ticks) - Number(_15c.K[_15i][0])) < _15m; if (!_15p) _15d.removeKey(_15n[_15h]); }
_15n = _15d.getKeys(); _15d.setValueAtKey(_15n[0], _15d.getValueAtKey(_15n[0]), true); for (_15i = 0; _15i < _15n.length; _15i++) { var _15r = _15d.getValueAtKey(_15n[_15i]); _15o.push([String(_15n[_15i].ticks), typeof _15r === "number" ? _15r : [_15r[0], _15r[1]]]); } return "OK:" + rtJson(_15o);
} catch (_15s) { try { _15d.setTimeVarying(false); _15d.setValue(_15c.base, true); } catch (_15t) {} return "ERR:" + _15s.toString() + " (ligne " + _15s.line + ")"; }
}
var SHU_NOM = "LOW SHUTTER";
function shuEst(_15u) { return _15u.name.indexOf(SHU_NOM) === 0 && rtAdj(_15u); }
function shuVieux(_15v, _15w, _15x) {
var _15y = [], _15z, _160, _161, _162, _163, _164; for (_15z = 0; _15z < _15v.videoTracks.numTracks; _15z++) { _161 = _15v.videoTracks[_15z].clips; for (_160 = 0; _160 < _161.numItems; _160++) { if (!shuEst(_161[_160])) continue; _162 = Number(_161[_160].start.ticks); _163 = Number(_161[_160].end.ticks); _164 = Math.min(_15x, _163) - Math.max(_15w, _162); if (_164 > (_163 - _162) / 2) _15y.push({ c: _161[_160], p: _15z }); } } return _15y;
}
function shuPose(_165) {
var _166 = null, _167 = 0;
try {
var _168 = app.project.activeSequence, _169, _16a, _16b; if (!_168 || _168.sequenceID !== _165.id) return "ERR:La séquence a changé."; var _16c = Number(_168.timebase), _16d = rtModele(_168); if (!_16d) return "ERR:Calque modèle absent.";
var _16e = _165.F.length ? coEffet(["Echo", "Écho"]) : 1, _16f = _165.ips ? coEffet(["Postérisation temporelle", "Posterize Time"]) : 1; if (!_16e || !_16f) return "ERR:Effet absent de ce Premiere : " + (_16e ? "Postérisation temporelle" : "Echo"); if (!_165.F.length && !_165.ips) return "ERR:Monte la traînée ou la saccade.";
for (_169 = 0; _169 < _165.L.length; _169++) if (!coPlan(_165.L[_169][0], _165.L[_169][1])) return "ERR:Un plan a bougé, recommence.";
app.enableQE();
for (_169 = 0; _169 < _165.L.length; _169++) {
var _16g = coPlan(_165.L[_169][0], _165.L[_169][1]), _16h = Number(_16g.start.ticks), _16i = Number(_16g.end.ticks), _16j = shuVieux(_168, _16h, _16i), _16k = -1; _166 = null;
for (_16a = 0; _16a < _16j.length; _16a++) { if (_168.videoTracks[_16j[_16a].p].isLocked()) return "ERR:La piste du low shutter est verrouillée."; _16j[_16a].c.remove(false, false); }
for (_16b = _165.L[_169][0] + 1; _16b < _168.videoTracks.numTracks && _16k < 0; _16b++) { var _16l = _168.videoTracks[_16b], _16m = !_16l.isLocked() && !_16l.isMuted(); for (_16a = 0; _16m && _16a < _16l.clips.numItems; _16a++) if (Number(_16l.clips[_16a].start.ticks) < _16i - _16c / 2 && Number(_16l.clips[_16a].end.ticks) > _16h + _16c / 2) _16m = false; if (_16m) _16k = _16b; }
if (_16k < 0) { var _16n = _168.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _16n, 0); if (_168.videoTracks.numTracks <= _16n) return "ERR:Ajoute une piste vidéo libre au-dessus."; _16k = _16n; }
_16d.setInPoint(0, 4); _16d.setOutPoint((_16i - _16h) / RT_TICKS, 4); var _16o = _168.videoTracks[_16k]; _16o.overwriteClip(_16d, rtT(_16h));
for (_16a = 0; _16a < _16o.clips.numItems; _16a++) if (Math.abs(Number(_16o.clips[_16a].start.ticks) - _16h) < _16c / 2) _166 = _16o.clips[_16a]; if (!_166) return "ERR:Calque non posé.";
if (Math.abs(Number(_166.end.ticks) - _16i) > _16c / 2) _166.end = rtT(_16i); _166.name = SHU_NOM;
for (var _16p = 0, _16q = _165.pas || 1, _16r = Math.round((_16i - _16h) / _16c), _16s = Number(_166.inPoint.ticks); _16p < _165.F.length; _16q *= _165.F[_16p], _16p++) {
var _16t = coPoseFx(_166, _16k, _16e), _16u = _16t && _16t.properties, _16v, _16w, _16x, _16y; if (!_16t || _16t.matchName !== "AE.ADBE Echo") { _166.remove(false, false); return "ERR:Effet Echo non posé."; }
_16u[0].setValue(_16q * _16c / RT_TICKS, false); _16u[3].setValue(1, false); _16u[4].setValue(6, false); _16u[1].setTimeVarying(true); _16u[2].setTimeVarying(true);
for (_16v = _165.F[_16p] - 1; _16v >= 0; _16v--) { _16x = [_16v === _165.F[_16p] - 1 ? 0 : Math.max(0, _16r - (_16v + 1) * _16q), _16r - 1 - _16v * _16q]; if (_16x[1] < 0) continue; for (_16w = 0; _16w < 2; _16w++) { if (_16w && _16x[1] <= _16x[0]) continue; _16y = new Time(); _16y.ticks = String(Math.round(_16s + _16x[_16w] * _16c)); _16u[1].addKey(_16y); _16u[1].setValueAtKey(_16y, _16v, false); _16u[2].addKey(_16y); _16u[2].setValueAtKey(_16y, _16v ? 1 / (_16v + 1) + 0.002 : 1, false); } }
}
if (_165.ips) { var _16z = coPoseFx(_166, _16k, _16f); if (!_16z || _16z.matchName !== "AE.ADBE Posterize Time") { _166.remove(false, false); return "ERR:Effet de saccade non posé."; } _16z.properties[0].setValue(_165.ips, true); }
_167++; _166 = null;
}
return "OK:" + _167;
} catch (_170) { try { if (_166) _166.remove(false, false); } catch (_171) {} return "ERR:" + _170.toString() + " (ligne " + _170.line + ")"; }
}
function shuEnleve() {
try {
var _172 = app.project.activeSequence, _173 = 0, _174, _175, _176, _177, _178 = [], _179, _17a; if (!_172) return "ERR:Ouvre une séquence d'abord."; _17a = Number(_172.getPlayerPosition().ticks);
for (_174 = 0; _174 < _172.videoTracks.numTracks; _174++) { _177 = _172.videoTracks[_174].clips; for (_175 = 0; _175 < _177.numItems; _175++) if (_177[_175].isSelected()) { if (shuEst(_177[_175])) _178.push(_177[_175]); else if (coFilme(_177[_175])) { _179 = shuVieux(_172, Number(_177[_175].start.ticks), Number(_177[_175].end.ticks)); for (_176 = 0; _176 < _179.length; _176++) _178.push(_179[_176].c); } } }
if (!_178.length) for (_174 = _172.videoTracks.numTracks - 1; _174 >= 0 && !_178.length; _174--) { _177 = _172.videoTracks[_174].clips; for (_175 = 0; _175 < _177.numItems; _175++) if (shuEst(_177[_175]) && Number(_177[_175].start.ticks) <= _17a && Number(_177[_175].end.ticks) > _17a) _178.push(_177[_175]); }
for (_175 = 0; _175 < _178.length; _175++) try { _178[_175].remove(false, false); _173++; } catch (_17b) {} return "OK:" + _173;
} catch (_17c) { return "ERR:" + _17c.toString(); }
}
var D3_NOM = "3D · ", D3_FOND = "3D FOND";
function d3Est(_17d) { return _17d.name.indexOf(D3_NOM) === 0 || _17d.name.indexOf(D3_FOND) === 0; }
function d3Sous(_17e) {
var _17f = Number(_17e.getPlayerPosition().ticks), _17g, _17h, _17i, _17j = null, _17k = null, _17l = rtParNom(_17e, [D3_NOM, D3_FOND]), _17m; if (!_17l.length) return null;
function _17n(_17s) { return _17s.nom.indexOf(D3_NOM) === 0; }
for (_17i = 0; _17i < 2 && !_17j; _17i++) for (_17g = 0; _17g < _17l.length; _17g++) { _17h = _17l[_17g].c; if (_17n(_17l[_17g]) && (_17i ? Number(_17h.start.ticks) <= _17f && Number(_17h.end.ticks) > _17f : _17h.isSelected())) { _17j = _17l[_17g]; break; } }
for (_17g = 0, _17i = null; _17g < _17l.length && !_17i; _17g++) if (!_17n(_17l[_17g]) && _17l[_17g].c.isSelected()) _17i = _17l[_17g].c;
if (_17i && !(_17j && _17j.c.isSelected())) for (_17g = 0, _17m = null; _17g < _17l.length; _17g++) if (_17n(_17l[_17g]) && String(_17l[_17g].c.start.ticks) === String(_17i.start.ticks) && (!_17m || _17m.p === _17l[_17g].p)) _17j = _17m = _17l[_17g];
if (!_17j) return null;
var _17o = [_17j.c], _17p = /\((\d+)\/(\d+)\)$/.exec(_17j.c.name), _17q = true, _17r;
while (_17p && _17q) { _17q = false; for (_17g = 0; _17g < _17l.length; _17g++) { if (_17l[_17g].p !== _17j.p || !_17n(_17l[_17g])) continue; _17h = _17l[_17g].c; _17r = /\((\d+)\/(\d+)\)$/.exec(_17l[_17g].nom); if (!_17r || _17r[2] !== _17p[2]) continue; if (String(_17h.end.ticks) === String(_17o[0].start.ticks) && Number(_17r[1]) === Number(/\((\d+)\//.exec(_17o[0].name)[1]) - 1) { _17o.unshift(_17h); _17q = true; } else if (String(_17h.start.ticks) === String(_17o[_17o.length - 1].end.ticks) && Number(_17r[1]) === Number(/\((\d+)\//.exec(_17o[_17o.length - 1].name)[1]) + 1) { _17o.push(_17h); _17q = true; } } }
for (_17g = 0; _17g < _17l.length && !_17k; _17g++) if (_17l[_17g].p < _17j.p && !_17n(_17l[_17g]) && String(_17l[_17g].c.start.ticks) === String(_17o[0].start.ticks)) _17k = _17l[_17g];
return { o: { c: _17o[0], p: _17j.p }, f: _17k, S: _17o };
}
function d3Info() {
try {
var _17t = app.project.activeSequence; if (!_17t) return rtJson({ err: "Ouvre une séquence d'abord." }); var _17u = "", _17v = d3Sous(_17t); try { _17u = new File(rtChemin(app.project.path)).parent.fsName; } catch (_17w) {}
return rtJson({ id: _17t.sequenceID, w: Number(_17t.frameSizeHorizontal), h: Number(_17t.frameSizeVertical), fps: RT_TICKS / Number(_17t.timebase), dossier: _17u, sur: _17v ? _17v.o.c.name : "", vs: _17v ? String(_17v.o.c.start.ticks) : "", pos: String(_17t.getPlayerPosition().ticks), modele: !!rtModele(_17t) });
} catch (_17x) { return rtJson({ err: _17x.toString() + " (ligne " + _17x.line + ")" }); }
}
function d3Suit(_17y) {
try {
var _17z = app.project.activeSequence, _180, _181 = null, _182, _183; if (!_17z) return "NON"; try { _180 = _17z.getSelection(); if (_180 && _180.length) _181 = _180[0]; } catch (_184) {}
_182 = _17z.sequenceID + "|" + _17z.getPlayerPosition().ticks + "|" + (_181 ? _181.nodeId + "|" + _181.start.ticks + "|" + _180.length : ""); if (_182 === _17y) return "=";
_183 = d3Sous(_17z); return rtJson({ cle: _182, seq: _17z.sequenceID, pos: _17z.getPlayerPosition().seconds, im: Number(_17z.timebase) / RT_TICKS, sur: _183 ? { id: String(_183.S[0].nodeId), nom: _183.S[0].name, t0: _183.S[0].start.seconds, choisi: !!(_181 && d3Est(_181)) } : null });
} catch (_185) { return "NON"; }
}
function d3Audio(_186, _187) {
try {
var _188 = app.project.activeSequence, _189 = [], _18a = {}, _18b, _18c, _18d, _18e, _18f, _18g; for (_18b = 0; _18b < _188.audioTracks.numTracks; _18b++) { if (_188.audioTracks[_18b].isMuted()) continue;
for (_18c = 0; _18c < _188.audioTracks[_18b].clips.numItems; _18c++) { _18d = _188.audioTracks[_18b].clips[_18c]; if (_18d.start.seconds >= _187 || _18d.end.seconds <= _186 || rtOff(_18d)) continue; _18e = ""; try { _18e = rtChemin(_18d.projectItem.getMediaPath()); } catch (_18h) {} if (!_18e) continue; _18f = _18e + "|" + _18d.start.ticks; if (_18a[_18f]) continue; _18a[_18f] = 1; _18g = 1; try { _18g = Number(_18d.getSpeed()) || 1; } catch (_18i) {} _189.push({ f: _18e, a: _18d.start.seconds, b: _18d.end.seconds, e: _18d.inPoint.seconds * _18g, v: _18g }); } }
return rtJson({ L: _189 });
} catch (_18j) { return "ERR:" + _18j.toString(); }
}
function d3Retire(_18k) { for (var _18l = _18k.S.length - 1; _18l >= 0; _18l--) _18k.S[_18l].remove(false, false); if (_18k.f) _18k.f.c.remove(false, false); }
function d3Item(_18m) {
var _18n = app.project.rootItem, _18o = null, _18p, _18q = new File(_18m).fsName; for (_18p = 0; _18p < _18n.children.numItems; _18p++) if (_18n.children[_18p].name === "RED 3D" && _18n.children[_18p].type === 2) _18o = _18n.children[_18p];
if (!_18o) _18o = _18n.createBin("RED 3D");
function _18r() { for (var _18t = _18o.children.numItems - 1; _18t >= 0; _18t--) try { if (rtMeme(_18o.children[_18t].getMediaPath(), _18q)) return _18o.children[_18t]; } catch (_18u) {} return null; }
var _18s = _18r(); if (_18s) return _18s; if (!new File(_18m).exists) return null; app.project.importFiles([_18q], true, _18o, false); return _18r();
}
function d3Vue(_18v) {
var _18w = app.project.activeSequence, _18x = null, _18y = "OK"; if (!_18w) return "ERR:Ouvre une séquence d'abord.";
try {
var _18z = Number(_18w.timebase), _190 = Number(_18w.getPlayerPosition().ticks), _191, _192, _193 = [], _194, _195, _196, _197, _198 = rtParNom(_18w, [D3_NOM, D3_FOND]);
for (_191 = _198.length - 1; _191 >= 0; _191--) { _192 = _198[_191].c; if (!rtOff(_192)) _193.push([Number(_192.start.ticks), Number(_192.end.ticks)]); }
function _199(_19a) { for (var _19b = 0; _19b < _193.length; _19b++) if (_193[_19b][0] <= _19a && _193[_19b][1] > _19a) return _193[_19b]; return null; }
for (_195 = 0; _195 < 2; _195++) { _194 = _190; _196 = 0; while ((_197 = _199(_194)) && _196++ < 200) _194 = _195 ? _197[1] : _197[0] - _18z; if (_194 >= 0 && _194 < Number(_18w.end) && !_199(_194)) break; _194 = _190; }
app.enableQE(); if (_194 !== _190) { _18x = _18w.getPlayerPosition().ticks; _18w.setPlayerPosition(String(_194)); }
lumPhoto(_18v);
} catch (_19c) { _18y = "ERR:" + _19c.toString(); }
if (_18x !== null) _18w.setPlayerPosition(_18x);
return _18y;
}
function d3Pistes(_19d, _19e, _19f, _19g) {
var _19h = Number(_19d.timebase), _19i = -1, _19j = [], _19k, _19l, _19m;
for (_19k = 0; _19k < _19d.videoTracks.numTracks; _19k++) for (_19l = 0; _19l < _19d.videoTracks[_19k].clips.numItems; _19l++) { _19m = _19d.videoTracks[_19k].clips[_19l]; if (Number(_19m.start.ticks) < _19f - _19h / 2 && Number(_19m.end.ticks) > _19e + _19h / 2) _19i = _19k; }
for (_19k = _19i + 1; _19k < _19d.videoTracks.numTracks && _19j.length < _19g; _19k++) if (!_19d.videoTracks[_19k].isLocked() && !_19d.videoTracks[_19k].isMuted()) _19j.push(_19k);
while (_19j.length < _19g) { app.enableQE(); var _19n = _19d.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _19n, 0); if (_19d.videoTracks.numTracks <= _19n) return null; _19j.push(_19n); }
return _19j;
}
function d3Scene(_19o) {
var _19p = null, _19q;
try {
var _19r = app.project.activeSequence, _19s, _19t; if (!_19r || _19r.sequenceID !== _19o.id) return "ERR:La séquence a changé."; var _19u = d3Item(_19o.fo); if (!_19u) return "ERR:Fichier de la scène introuvable.";
var _19v = Number(_19r.timebase), _19w = Math.round(Number(_19r.getPlayerPosition().ticks) / _19v) - _19o.avance, _19x = _19w * _19v, _19y, _19z, _1a0, _1a1, _1a2;
if (_19o.remplace) { _19t = d3Sous(_19r); if (!_19t) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; _19x = Number(_19t.o.c.start.ticks); }
else if (_19w < 0) return "ERR:Il manque " + (-_19w) + " images avant la tête de lecture : décale ton montage, ou choisis « Début ici ».";
if (_19t) d3Retire(_19t);
_19y = _19x + _19o.n * _19v; _19z = d3Pistes(_19r, _19x, _19y, 1); if (!_19z) return "ERR:Ajoute une piste vidéo libre au-dessus."; _1a0 = _19r.videoTracks[_19z[0]];
_19u.setInPoint(0, 4); _19u.setOutPoint((_19o.n * _19v - _19v / 4) / RT_TICKS, 4); _1a0.overwriteClip(_19u, rtT(_19x)); for (_19q = 0; _19q < _1a0.clips.numItems; _19q++) if (Math.abs(Number(_1a0.clips[_19q].start.ticks) - _19x) < _19v / 2) _19p = _1a0.clips[_19q];
if (!_19p) return "ERR:Scène non posée."; _19p.end = rtT(_19y); if (Math.abs(Number(_19p.end.ticks) - _19y) > _19v) throw new Error("Longueur refusée par Premiere."); _19p.name = D3_NOM + _19o.nom;
if (_19o.fondu > 0) { _1a1 = _19p.components[0].properties[0]; _1a1.setTimeVarying(true); for (_19q = 0; _19q < 2; _19q++) { _1a2 = new Time(); _1a2.ticks = String(Math.round(Number(_19p.inPoint.ticks) + (_19q ? _19o.n - 1 : Math.max(0, _19o.n - 1 - _19o.fondu)) * _19v)); _1a1.addKey(_1a2); _1a1.setValueAtKey(_1a2, _19q ? 0 : 100, false); } }
try { var _1a3 = _19r.getSelection(); for (_19s = 0; _1a3 && _19s < _1a3.length; _19s++) _1a3[_19s].setSelected(false, false); } catch (_1a4) {} _19p.components[1].properties[1].setValue(_19o.ech, true);
return "OK:" + _19z[0];
} catch (_1a5) { if (_19p) try { _19p.remove(false, false); } catch (_1a6) {} return "ERR:" + _1a5.toString() + " (ligne " + _1a5.line + ")"; }
}
function d3Pose(_1a7) {
var _1a8 = [];
try {
var _1a9 = app.project.activeSequence, _1aa, _1ab, _1ac; if (!_1a9 || _1a9.sequenceID !== _1a7.id) return "ERR:La séquence a changé.";
var _1ad, _1ae, _1af = _1a7.ff ? d3Item(_1a7.ff) : (_1a7.deco ? rtModele(_1a9) : null); for (_1aa = 0; _1aa < _1a7.L.length; _1aa++) if (!(_1a7.L[_1aa].it = d3Item(_1a7.L[_1aa].fo))) return "ERR:Fichier de l'objet introuvable : " + _1a7.L[_1aa].nom; if (_1a7.ff && !_1af) return "ERR:Fichier du fond introuvable."; if (_1a7.deco && !_1af) return "ERR:Calque modèle absent."; if (_1a7.deco) rtRepere(_1af);
var _1ag = Number(_1a9.timebase), _1ah = RT_TICKS, _1ai = Math.round(Number(_1a7.pos || _1a9.getPlayerPosition().ticks) / _1ag) * _1ag, _1aj = _1a7.n, _1ak = null, _1al = [], _1am = [];
if (_1a7.remplace) { var _1an = d3Sous(_1a9); if (!_1an) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; if (_1a7.vs && String(_1an.o.c.start.ticks) !== _1a7.vs) return "ERR:La tête de lecture ou la sélection a changé : remets-toi sur l'objet et recommence."; _1ai = Number(_1an.o.c.start.ticks); try { _1ak = _1an.o.c.components[1].properties[0].isTimeVarying() ? null : _1an.o.c.components[1].properties[0].getValue(); } catch (_1b8) {} d3Retire(_1an); }
var _1ao = _1ai + _1aj * _1ag;
var _1ap = _1af ? 2 : 1; _1al = d3Pistes(_1a9, _1ai, _1ao, _1ap); if (!_1al) return "ERR:Ajoute une piste vidéo libre au-dessus.";
function _1aq(_1b9, _1ba, _1bb, _1bc, _1bd, _1be) {
var _1bf = _1ai + _1bd * _1ag, _1bg; _1bg = _1bf + _1be * _1ag;
_1b9.setInPoint(_1bc, 4); _1b9.setOutPoint(_1bc + (_1be * _1ag - _1ag / 4) / _1ah, 4); var _1bh = _1a9.videoTracks[_1ba], _1bi = null, _1bj; _1bh.overwriteClip(_1b9, rtT(_1bf)); for (_1bj = 0; _1bj < _1bh.clips.numItems; _1bj++) if (Math.abs(Number(_1bh.clips[_1bj].start.ticks) - _1bf) < _1ag / 2) _1bi = _1bh.clips[_1bj];
if (!_1bi) throw new Error("Objet non posé."); _1a8.push(_1bi); _1bi.end = rtT(_1bg); if (Math.abs(Number(_1bi.end.ticks) - _1bg) > _1ag) throw new Error("Longueur refusée par Premiere."); _1bi.name = _1bb; return _1bi;
}
function _1ar(_1bk, _1bl, _1bm) { var _1bn = coEffet(RT_FX[_1bm][1]), _1bo = _1bn ? coPoseFx(_1bk, _1bl, _1bn) : null; if (!_1bo || _1bo.matchName !== RT_FX[_1bm][0]) { _1am.push(RT_FX[_1bm][1][0]); return null; } return _1bo; }
function _1as(_1bp) { for (var _1bq = 1; _1bq < _1ae.length; _1bq++) if (Math.abs(_1ae[_1bq][_1bp] - _1ae[0][_1bp]) > 1e-3) return true; return false; }
function _1at(_1br, _1bs, _1bt, _1bu) {
var _1bv = Number(_1bs.inPoint.ticks), _1bw, _1bx, _1by = false; for (_1bw = 0; _1bw < _1bt.length; _1bw++) if (_1as(_1bt[_1bw])) _1by = true; if (!_1by) { _1br.setValue(_1bu(_1ae[0]), false); return; }
_1br.setTimeVarying(true); for (_1bw = 0; _1bw < _1ae.length; _1bw++) { _1bx = new Time(); _1bx.ticks = String(Math.round(_1bv + _1ae[_1bw][0] * _1ag)); _1br.addKey(_1bx); _1br.setValueAtKey(_1bx, _1bu(_1ae[_1bw]), false); }
}
function _1au(_1bz, _1c0) { if (!_1as(6) && !(_1ae[0][6] > 0)) return; var _1c1 = _1ar(_1bz, _1c0, "teinte"); if (!_1c1) return; _1c1.properties[0].setColorValue(255, 255, 255, 255, false); _1c1.properties[1].setColorValue(255, 255, 255, 255, false); _1at(_1c1.properties[2], _1bz, [6], function (_1c2) { return _1c2[6]; }); }
if (_1a7.deco) {
var _1av = _1aq(_1af, _1al[0], D3_FOND, RT_REPERE, 0, _1aj), _1aw;
function _1ax(_1c3, _1c4) { var _1c5 = Number(_1av.inPoint.ticks), _1c6 = _1a7.deco.K, _1c7, _1c8; if (_1aj < 3) { _1c3.setValue(_1c4(1), false); return; } _1c3.setTimeVarying(true); for (_1c7 = 0; _1c7 < _1c6.length; _1c7++) { if (_1c7 && _1c7 < _1c6.length - 1 && _1c6[_1c7 - 1] === _1c6[_1c7] && _1c6[_1c7 + 1] === _1c6[_1c7]) continue; _1c8 = new Time(); _1c8.ticks = String(Math.round(_1c5 + _1c7 * _1ag)); _1c3.addKey(_1c8); _1c3.setValueAtKey(_1c8, _1c4(_1c6[_1c7]), false); } }
if (_1a7.deco.sombre > 0 && (_1aw = _1ar(_1av, _1al[0], "niveaux"))) { _1ax(_1aw.properties[2], function (_1c9) { return 16 * _1c9 * _1a7.deco.sombre; }); _1ax(_1aw.properties[3], function (_1ca) { return 255 - 239 * _1ca * _1a7.deco.sombre; }); }
if (_1a7.deco.flou > 0 && (_1aw = _1ar(_1av, _1al[0], "flou"))) { _1aw.properties[2].setValue(true, false); _1ax(_1aw.properties[0], function (_1cb) { return _1cb * _1a7.deco.flou; }); }
} else if (_1af) { _1ae = _1a7.K; var _1ay = _1aq(_1af, _1al[0], D3_FOND, 0, 0, _1aj), _1az = _1ay.components[1].properties[1], _1b0 = Number(_1ay.inPoint.ticks), _1b1, _1b2; _1au(_1ay, _1al[0]); if (_1aj < 3) _1az.setValue(_1a7.echF * 1.04, false); else { _1az.setTimeVarying(true); for (_1b1 = 0; _1b1 < 2; _1b1++) { _1b2 = new Time(); _1b2.ticks = String(Math.round(_1b0 + _1b1 * (_1aj - 1) * _1ag)); _1az.addKey(_1b2); _1az.setValueAtKey(_1b2, _1a7.echF * (1.04 + _1b1 * 0.04 * _1aj * _1ag / _1ah), false); } } }
var _1b3 = _1al[_1ap - 1], _1b4, _1b5;
for (_1ad = 0; _1ad < _1a7.L.length; _1ad++) {
_1ae = _1a7.L[_1ad].K; _1b4 = _1aq(_1a7.L[_1ad].it, _1b3, D3_NOM + _1a7.L[_1ad].nom, _1a7.deb || 0, _1a7.L[_1ad].d, _1a7.L[_1ad].n); _1b4.components[1].properties[1].setValue(_1a7.ech, false); if (_1ak) try { _1b4.components[1].properties[0].setValue(_1ak, false); } catch (_1cc) {}
if (_1a7.plein) { if (_1b5 = _1ar(_1b4, _1b3, "teinte")) { _1b5.properties[0].setColorValue(255, _1a7.plein[0], _1a7.plein[1], _1a7.plein[2], false); _1b5.properties[1].setColorValue(255, _1a7.plein[0], _1a7.plein[1], _1a7.plein[2], false); _1b5.properties[2].setValue(100, false); } }
else if (_1a7.reflet > 0 && (_1b5 = _1ar(_1b4, _1b3, "teinte"))) { _1b5.properties[0].setColorValue(255, 0, 0, 0, false); _1b5.properties[1].setColorValue(255, _1a7.coul[0], _1a7.coul[1], _1a7.coul[2], false); _1b5.properties[2].setValue(_1a7.reflet, false); }
_1au(_1b4, _1b3);
if (_1as(7) && (_1b5 = _1ar(_1b4, _1b3, "flou"))) _1at(_1b5.properties[0], _1b4, [7], function (_1cd) { return _1cd[7]; });
if (_1a7.ombre > 0 && (_1b5 = _1ar(_1b4, _1b3, "ombre"))) { _1b5.properties[0].setColorValue(255, 0, 0, 0, false); _1b5.properties[1].setValue(_1a7.ombre * 2.55, false); _1b5.properties[2].setValue(180 - (_1a7.miroir ? -1 : 1) * (_1a7.angle || 0), false); _1b5.properties[3].setValue(28, false); _1b5.properties[4].setValue(60, false); }
if ((_1as(1) || _1as(2) || _1as(3) || _1as(4) || _1as(8) || Math.abs(_1ae[0][8] - 1) > 0.001 || Math.abs(_1ae[0][3] - 100) > 0.01 || Math.abs(_1ae[0][4]) > 0.01 || _1ae[0][1] || _1ae[0][2] || _1a7.miroir) && (_1b5 = _1ar(_1b4, _1b3, "transfo"))) {
_1b5.properties[0].setValue([0.5, 0.5], false); _1b5.properties[2].setValue(false, false); _1b5.properties[9].setValue(false, false); _1b5.properties[10].setValue(200, false);
_1at(_1b5.properties[1], _1b4, [1, 2], function (_1ce) { return [0.5 + _1ce[1], 0.5 + _1ce[2]]; }); _1at(_1b5.properties[3], _1b4, [3], function (_1cf) { return Math.max(0.01, _1cf[3]); }); _1at(_1b5.properties[4], _1b4, [3, 8], function (_1cg) { var _1ch = _1cg[3] * _1cg[8] * (_1a7.miroir ? -1 : 1); return Math.abs(_1ch) < 0.01 ? 0.01 : _1ch; }); _1at(_1b5.properties[7], _1b4, [4], function (_1ci) { return _1ci[4]; });
}
if (_1as(5)) _1at(_1b4.components[0].properties[0], _1b4, [5], function (_1cj) { return _1cj[5]; });
}
try { var _1b6 = _1a9.getSelection(); for (_1aa = 0; _1b6 && _1aa < _1b6.length; _1aa++) _1b6[_1aa].setSelected(false, false); } catch (_1ck) {} _1b4.components[1].properties[1].setValue(_1a7.ech, true);
for (_1aa = _1am.length - 1; _1aa > 0; _1aa--) for (_1ab = 0; _1ab < _1aa; _1ab++) if (_1am[_1ab] === _1am[_1aa]) { _1am.splice(_1aa, 1); break; } return "OK:" + _1b3 + "/" + _1am.join(", ");
} catch (_1cl) { for (var _1b7 = 0; _1b7 < _1a8.length; _1b7++) try { _1a8[_1b7].remove(false, false); } catch (_1cm) {} return "ERR:" + _1cl.toString() + " (ligne " + _1cl.line + ")"; }
}
function d3Enleve() {
try { var _1cn = app.project.activeSequence; if (!_1cn) return "ERR:Ouvre une séquence d'abord."; var _1co = d3Sous(_1cn); if (!_1co) return "OK:0"; d3Retire(_1co); return "OK:" + _1co.S.length; } catch (_1cp) { return "ERR:" + _1cp.toString(); }
}
var PO_NOM = "PARTICULES · ", PO_OVE = "OVERLAY · ", PO_REG = "OVERLAY IMAGE · ";
function poEst(_1cq) { return _1cq.name.indexOf(PO_NOM) === 0 || _1cq.name.indexOf(PO_OVE) === 0 || _1cq.name.indexOf(PO_REG) === 0 || _1cq.name.indexOf(SIL_NOM) === 0; }
function poSous(_1cr) {
var _1cs = Number(_1cr.getPlayerPosition().ticks), _1ct = null, _1cu, _1cv, _1cw, _1cx, _1cy = true, _1cz = rtParNom(_1cr, [PO_NOM, PO_OVE]);
for (_1cu = 0; _1cu < 2 && !_1ct; _1cu++) for (_1cv = 0; _1cv < _1cz.length; _1cv++) { _1cw = _1cz[_1cv].c; if (_1cu ? Number(_1cw.start.ticks) <= _1cs && Number(_1cw.end.ticks) > _1cs : _1cw.isSelected()) { _1ct = _1cz[_1cv]; break; } }
if (!_1ct) return null; _1cx = [_1ct.c];
while (_1cy) { _1cy = false; for (_1cv = 0; _1cv < _1cz.length; _1cv++) { _1cw = _1cz[_1cv].c; if (_1cz[_1cv].p !== _1ct.p || _1cz[_1cv].nom !== _1ct.nom || _1cw.projectItem.nodeId !== _1ct.c.projectItem.nodeId) continue; if (String(_1cw.end.ticks) === String(_1cx[0].start.ticks)) { _1cx.unshift(_1cw); _1cy = true; } else if (String(_1cw.start.ticks) === String(_1cx[_1cx.length - 1].end.ticks)) { _1cx.push(_1cw); _1cy = true; } } }
return { S: _1cx, p: _1ct.p, R: poRegardDe(_1cr, _1cx, _1ct.p) };
}
function poRegardDe(_1d0, _1d1, _1d2) {
if (_1d1[0].name.indexOf(PO_OVE) !== 0) return null; var _1d3 = PO_REG + _1d1[0].name.slice(PO_OVE.length), _1d4 = Number(_1d1[0].start.ticks), _1d5 = Number(_1d1[_1d1.length - 1].end.ticks), _1d6 = rtParNom(_1d0, [_1d3]), _1d7, _1d8, _1d9, _1da, _1db = null;
for (_1d7 = 0; _1d7 < _1d6.length; _1d7++) { _1d8 = _1d6[_1d7].c; if (_1d6[_1d7].p >= _1d2 || _1d8.name !== _1d3 || !rtAdj(_1d8)) continue; _1d9 = Number(_1d8.start.ticks); _1da = Number(_1d8.end.ticks); if (Math.min(_1d5, _1da) - Math.max(_1d4, _1d9) > (_1da - _1d9) / 2 && (!_1db || _1d6[_1d7].p > _1db.p)) _1db = _1d6[_1d7]; }
return _1db;
}
function poTemps(_1dc, _1dd) {
var _1de = {}, _1df = null, _1dg, _1dh, _1di, _1dj, _1dk, _1dl, _1dm; _1dd /= RT_TICKS;
for (_1dh = 0; _1dh < _1dc.audioTracks.numTracks; _1dh++) for (_1di = 0; _1di < _1dc.audioTracks[_1dh].clips.numItems; _1di++) { _1dj = _1dc.audioTracks[_1dh].clips[_1di]; _1dk = ""; try { _1dk = String(_1dj.projectItem.getMediaPath()); } catch (_1dn) {} if (!/\.(wav|mp3|aiff?|m4a|aac|flac)$/i.test(_1dk) || _1dj.name.indexOf(SFX_NOM) === 0 || rtOff(_1dj)) continue; if (!_1de[_1dk]) _1de[_1dk] = { d: 0, L: [] }; _1de[_1dk].d += _1dj.end.seconds - _1dj.start.seconds; _1de[_1dk].L.push(_1dj); }
for (_1dg in _1de) if (_1de.hasOwnProperty(_1dg) && _1de[_1dg].d >= 8 && (!_1df || _1de[_1dg].d > _1df.d)) _1df = _1de[_1dg]; if (!_1df) return _1dd;
for (_1dh = 0; _1dh < _1df.L.length; _1dh++) { _1dj = _1df.L[_1dh]; _1dm = _1dj.start.seconds <= _1dd + .001 ? _1dd - _1dj.start.seconds : 1e6 + _1dj.start.seconds - _1dd; if (!_1dl || (_1dj.end.seconds > _1dd ? _1dm : _1dm + 1e5) < _1dl.d) _1dl = { d: _1dj.end.seconds > _1dd ? _1dm : _1dm + 1e5, c: _1dj }; }
return Math.max(0, _1dl.c.inPoint.seconds + _1dd - _1dl.c.start.seconds);
}
function poRegard(_1do, _1dp, _1dq, _1dr, _1ds) {
var _1dt = rtModele(_1do), _1du = Number(_1do.timebase), _1dv = _1do.videoTracks[_1dq], _1dw = null, _1dx, _1dy, _1dz, _1e0, _1e1, _1e2, _1e3; if (!_1dt) throw new Error("Calque modèle absent.");
for (_1dx = 0; _1dx < _1dp.fx.length; _1dx++) if (!coEffet(_1dp.fx[_1dx].noms)) throw new Error("Effet absent de ce Premiere : " + _1dp.fx[_1dx].noms[0]);
_1dt.setInPoint(0, 4); _1dt.setOutPoint((_1ds - _1dr) / RT_TICKS, 4); _1dv.overwriteClip(_1dt, rtT(_1dr)); for (_1dx = 0; _1dx < _1dv.clips.numItems; _1dx++) if (Math.abs(Number(_1dv.clips[_1dx].start.ticks) - _1dr) < _1du / 2) _1dw = _1dv.clips[_1dx]; if (!_1dw) throw new Error("Calque d'effets non posé.");
try {
_1dw.name = PO_REG + _1dp.nom; if (Math.abs(Number(_1dw.end.ticks) - _1ds) > _1du / 2) _1dw.end = rtT(_1ds);
for (_1dx = 0; _1dx < _1dp.fx.length; _1dx++) {
_1e1 = _1dp.fx[_1dx]; _1dz = coPoseFx(_1dw, _1dq, coEffet(_1e1.noms)); if (!_1dz || _1dz.matchName !== _1e1.m) throw new Error("Effet non posé : " + _1e1.noms[0]);
for (_1dy = 0; _1e1.v && _1dy < _1e1.v.length; _1dy++) _1dz.properties[_1e1.v[_1dy][0]].setValue(_1e1.v[_1dy][1], false);
for (_1dy = 0; _1e1.coul && _1dy < _1e1.coul.length; _1dy++) _1dz.properties[_1e1.coul[_1dy][0]].setColorValue(255, _1e1.coul[_1dy][1], _1e1.coul[_1dy][2], _1e1.coul[_1dy][3], false);
for (_1dy = 0; _1e1.anim && _1dy < _1e1.anim.length; _1dy++) { _1e2 = _1dz.properties[_1e1.anim[_1dy][0]]; _1e2.setTimeVarying(true); for (_1e0 = 0; _1e0 < _1e1.anim[_1dy][1].length; _1e0++) { _1e3 = new Time(); _1e3.seconds = _1dw.inPoint.seconds + _1e1.anim[_1dy][1][_1e0][0] * _1du / RT_TICKS; _1e2.addKey(_1e3); _1e2.setValueAtKey(_1e3, _1e1.anim[_1dy][1][_1e0][1], false); } }
}
_1dw.components[0].properties[0].setValue(_1dp.op, true);
} catch (_1e4) { _1dw.remove(false, false); throw _1e4; }
return _1dw;
}
function poIci() {
try { var _1e5 = app.project.activeSequence, _1e6 = Number(_1e5.getPlayerPosition().ticks), _1e7 = "OK:", _1e8, _1e9, _1ea; for (_1e8 = 0; _1e8 < _1e5.videoTracks.numTracks; _1e8++) for (_1e9 = 0; _1e9 < _1e5.videoTracks[_1e8].clips.numItems; _1e9++) { _1ea = _1e5.videoTracks[_1e8].clips[_1e9]; if (Number(_1ea.start.ticks) <= _1e6 && Number(_1ea.end.ticks) > _1e6 && !rtOff(_1ea)) { if (lumEst(_1ea)) _1e7 += "L"; else if (poEst(_1ea)) _1e7 += "P"; } } return _1e7; } catch (_1eb) { return "OK:"; }
}
function poInfo() {
try {
var _1ec = app.project.activeSequence, _1ed, _1ee = ""; if (!_1ec) return "NON"; _1ed = poSous(_1ec); if (!_1ed) return "RIEN"; try { _1ee = new File(_1ed.S[0].projectItem.getMediaPath()).name; } catch (_1ef) {}
return rtJson({ nom: _1ed.S[0].name, f: decodeURIComponent(_1ee), s: String(_1ed.S[0].start.ticks), e: String(_1ed.S[_1ed.S.length - 1].end.ticks), op: Number(_1ed.S[0].components[0].properties[0].getValue()) });
} catch (_1eg) { return "NON"; }
}
function poItem(_1eh, _1ei, _1ej) {
var _1ek = app.project.rootItem, _1el = null, _1em, _1en = new File(_1eh).fsName, _1eo, _1ep, _1eq = _1ei ? "RED PARTICULES" : "RED OVERLAYS"; for (_1em = 0; _1em < _1ek.children.numItems; _1em++) if (_1ek.children[_1em].name === _1eq && _1ek.children[_1em].type === 2) _1el = _1ek.children[_1em];
if (!_1el) _1el = _1ek.createBin(_1eq);
function _1er() { for (var _1es = _1el.children.numItems - 1; _1es >= 0; _1es--) try { if (rtMeme(_1el.children[_1es].getMediaPath(), _1en)) return _1el.children[_1es]; } catch (_1et) {} return null; }
_1eo = _1er(); if (_1eo) return _1eo; if (!new File(_1eh).exists) return null; app.project.importFiles([_1en], true, _1el, !!_1ei); _1eo = _1er(); if (!_1eo) return null;
if (_1ei) { _1ep = _1eo.getFootageInterpretation(); if (Math.abs(_1ep.frameRate - _1ej) > 0.0005) { _1ep.frameRate = _1ej; _1eo.setFootageInterpretation(_1ep); } }
try { _1eo.setScaleToFrameSize(); } catch (_1eu) {}
return _1eo;
}
function poPose(_1ev) {
var _1ew = [], _1ex, _1ey = "", _1ez = -1;
try {
var _1f0 = app.project.activeSequence, _1f1, _1f2, _1f3, _1f4, _1f5, _1f6, _1f7, _1f8, _1f9, _1fa, _1fb, _1fc; if (!_1f0 || _1f0.sequenceID !== _1ev.id) return "ERR:La séquence a changé."; _1f2 = Number(_1f0.timebase);
_1fa = poItem(_1ev.f, _1ev.suite, RT_TICKS / _1f2); if (!_1fa) return "ERR:Fichier introuvable."; _1f3 = Number(_1ev.s); _1f4 = Number(_1ev.e);
if (_1ev.suite) _1f6 = _1ev.n; else { try { _1fa.clearInPoint(); _1fa.clearOutPoint(); } catch (_1ff) {} _1f6 = Math.floor((_1fa.getOutPoint().seconds - _1fa.getInPoint().seconds) * RT_TICKS / _1f2 + 0.01); } if (!(_1f6 > 0)) return "ERR:Durée du fichier illisible.";
if ((_1f4 - _1f3) / _1f2 / _1f6 > 60) return "ERR:Trop long à remplir avec ce fichier : choisis un plan plus court.";
if (_1ev.remplace) { _1f1 = poSous(_1f0); if (!_1f1) return "ERR:Mets la tête de lecture sur un calque déjà posé."; if (_1ev.vs && (String(_1f1.S[0].start.ticks) !== _1ev.vs || String(_1f1.S[_1f1.S.length - 1].end.ticks) !== _1ev.ve)) return "ERR:La tête de lecture ou la sélection a changé : remets-toi sur le calque et recommence."; _1f7 = _1f1.p; _1f8 = _1f0.videoTracks[_1f7]; _1fc = _1f8.isLocked() || !!_1ev.regard && !_1f1.R; if (_1f1.R) { _1ez = _1f1.R.p; if (_1f0.videoTracks[_1ez].isLocked()) return "ERR:La piste V" + (_1ez + 1) + " est verrouillée."; } for (_1f9 = 0; _1f9 < _1f8.clips.numItems; _1f9++) if (Number(_1f8.clips[_1f9].start.ticks) < _1f4 - _1f2 / 2 && Number(_1f8.clips[_1f9].end.ticks) > _1f3 + _1f2 / 2) { for (_1f5 = 0, _1ex = false; _1f5 < _1f1.S.length; _1f5++) if (_1f1.S[_1f5].nodeId === _1f8.clips[_1f9].nodeId) _1ex = true; if (!_1ex) _1fc = true; } _1ex = null;
for (_1f9 = _1f1.S.length - 1; _1f9 >= 0; _1f9--) _1f1.S[_1f9].remove(false, false); if (_1f1.R) _1f1.R.c.remove(false, false); _1ey = " L'ancien a été retiré : fais Ctrl+Z pour le retrouver."; if (_1fc) { _1f7 = d3Pistes(_1f0, _1f3, _1f4, _1ev.regard ? 2 : 1); if (!_1f7) return "ERR:Ajoute une piste vidéo libre au-dessus." + _1ey; _1ez = _1f7[0]; _1f7 = _1f7[_1f7.length - 1]; } }
else { _1f7 = d3Pistes(_1f0, _1f3, _1f4, _1ev.regard ? 2 : 1); if (!_1f7) return "ERR:Ajoute une piste vidéo libre au-dessus."; _1ez = _1f7[0]; _1f7 = _1f7[_1f7.length - 1]; }
_1f8 = _1f0.videoTracks[_1f7]; try { var _1fd = _1f0.getSelection(); for (_1f9 = 0; _1fd && _1f9 < _1fd.length; _1f9++) _1fd[_1f9].setSelected(false, false); } catch (_1fg) {}
if (_1ev.regard) { _1ev.regard.nom = _1ev.nom; _1ev.regard.op = _1ev.op; _1ew.push(poRegard(_1f0, _1ev.regard, _1ez, _1f3, _1f4)); }
var _1fe = _1ev.regard ? Math.round(poTemps(_1f0, _1f3) * RT_TICKS / _1f2) % _1f6 : 0;
for (_1f5 = _1f3; _1f5 < _1f4 - _1f2 / 2; _1f5 = _1fb, _1fe = 0) {
_1fb = Math.min(_1f4, _1f5 + (_1f6 - _1fe) * _1f2); _1fa.setInPoint((_1fe + (_1fe ? .25 : 0)) * _1f2 / RT_TICKS, 4); _1fa.setOutPoint((_1fe * _1f2 + _1fb - _1f5 - _1f2 / 4) / RT_TICKS, 4); _1f8.overwriteClip(_1fa, rtT(_1f5)); _1ex = null; for (_1f9 = 0; _1f9 < _1f8.clips.numItems; _1f9++) if (Math.abs(Number(_1f8.clips[_1f9].start.ticks) - _1f5) < _1f2 / 2) _1ex = _1f8.clips[_1f9];
if (!_1ex) throw new Error("Calque non posé."); _1ew.push(_1ex); _1ex.end = rtT(_1fb); if (Math.abs(Number(_1ex.end.ticks) - _1fb) > _1f2) throw new Error("Longueur refusée par Premiere.");
_1ex.name = (_1ev.suite ? PO_NOM : PO_OVE) + _1ev.nom; _1ex.components[0].properties[1].setValue(_1ev.fus, false); _1ex.components[0].properties[0].setValue(_1ev.op, false); _1ex.components[1].properties[1].setValue(_1ev.ech, _1fb >= _1f4 - _1f2 / 2);
}
return "OK:" + _1f7 + "/" + (_1ew.length - (_1ev.regard ? 1 : 0));
} catch (_1fh) { for (_1fc = 0; _1fc < _1ew.length; _1fc++) try { _1ew[_1fc].remove(false, false); } catch (_1fi) {} return "ERR:" + _1fh.toString() + " (ligne " + _1fh.line + ")." + _1ey; }
}
function poEnleve() { try { var _1fj = app.project.activeSequence, _1fk, _1fl; if (!_1fj) return "ERR:Ouvre une séquence d'abord."; _1fk = poSous(_1fj); if (!_1fk) return "OK:0"; for (_1fl = _1fk.S.length - 1; _1fl >= 0; _1fl--) _1fk.S[_1fl].remove(false, false); if (_1fk.R) _1fk.R.c.remove(false, false); return "OK:1"; } catch (_1fm) { return "ERR:" + _1fm.toString(); } }
var PAS_NOM = "PASSAGE · ";
function pasLa(_1fn, _1fo) {
var _1fp = rtParNom(_1fn, [PAS_NOM]), _1fq, _1fr = Number(_1fn.timebase); for (_1fq = 0; _1fq < _1fp.length; _1fq++) if (Number(_1fp[_1fq].c.start.ticks) < _1fo + _1fr && Number(_1fp[_1fq].c.end.ticks) > _1fo - _1fr) return _1fp[_1fq]; return null;
}
function pasImages(_1fs, _1ft, _1fu, _1fv, _1fw, _1fx) {
var _1fy = app.project.activeSequence, _1fz = [], _1g0 = [], _1g1, _1g2, _1g3, _1g4 = "OK", _1g5 = null, _1g6;
try {
if (!_1fy || _1fy.sequenceID !== _1fs) return "ERR:La séquence a changé."; _1ft = Number(_1ft); _1g6 = Number(_1fy.timebase); _1g1 = rtParNom(_1fy, [PAS_NOM, "RED "]);
for (_1g2 = 0; _1g2 < _1g1.length; _1g2++) { _1g3 = _1g1[_1g2].c; if ((_1g1[_1g2].nom.indexOf(PAS_NOM) === 0 || rtEstRed(_1g3)) && !rtOff(_1g3) && Number(_1g3.start.ticks) < _1ft + _1g6 && Number(_1g3.end.ticks) > _1ft - _1g6) { _1g3.disabled = true; _1fz.push(_1g3); } }
for (_1g2 = 0; _1g2 < _1fv; _1g2++) _1g0.push(_1fw + (_1fu + _1g2)); app.enableQE();
if (!rtSuite(_1fy, _1ft + _1fu * _1g6, _1fv, _1g0, "jpg", _1fx)) { _1g5 = _1fy.getPlayerPosition().ticks; for (_1g2 = 0; _1g2 < _1fv; _1g2++) { _1fy.setPlayerPosition(String(_1ft + (_1fu + _1g2) * _1g6)); lumPhoto(_1g0[_1g2], !_1fx); } }
} catch (_1g7) { _1g4 = "ERR:" + _1g7.toString(); }
for (_1g2 = 0; _1g2 < _1fz.length; _1g2++) try { _1fz[_1g2].disabled = false; } catch (_1g8) {}
if (_1g5 !== null) try { _1fy.setPlayerPosition(String(_1g5)); } catch (_1g9) {}
return _1g4;
}
function pasPose(_1ga) {
var _1gb = null;
try {
var _1gc = app.project.activeSequence, _1gd, _1ge, _1gf, _1gg, _1gh, _1gi, _1gj, _1gk = false, _1gl, _1gm, _1gn; if (!_1gc || _1gc.sequenceID !== _1ga.id) return "ERR:La séquence a changé."; _1gd = Number(_1gc.timebase); _1gg = Number(_1ga.x);
for (_1gh = 0; _1gh < _1gc.videoTracks.numTracks && !_1gk; _1gh++) for (_1gi = 0; _1gi < _1gc.videoTracks[_1gh].clips.numItems; _1gi++) if (Math.abs(Number(_1gc.videoTracks[_1gh].clips[_1gi].start.ticks) - _1gg) < _1gd / 2) { _1gk = true; break; }
if (!_1gk) return "ERR:La coupe a bougé : ferme et rouvre le passage."; _1gn = poItem(_1ga.f, true, RT_TICKS / _1gd); if (!_1gn) return "ERR:Film introuvable.";
_1ge = _1gg + _1ga.de * _1gd; _1gf = _1ge + _1ga.n * _1gd; _1gl = pasLa(_1gc, _1gg); if (_1gl) _1gl.c.remove(false, false); _1gm = d3Pistes(_1gc, _1ge, _1gf, 1); if (!_1gm) return "ERR:Ajoute une piste vidéo libre au-dessus."; _1gj = _1gc.videoTracks[_1gm[0]];
_1gn.setInPoint(0, 4); _1gn.setOutPoint((_1ga.n - .25) * _1gd / RT_TICKS, 4); _1gj.overwriteClip(_1gn, rtT(_1ge)); for (_1gh = 0; _1gh < _1gj.clips.numItems; _1gh++) if (Math.abs(Number(_1gj.clips[_1gh].start.ticks) - _1ge) < _1gd / 2) _1gb = _1gj.clips[_1gh]; if (!_1gb) return "ERR:Passage non posé.";
_1gb.end = rtT(_1gf); if (Math.abs(Number(_1gb.end.ticks) - _1gf) > _1gd / 2) { _1gb.remove(false, false); return "ERR:Longueur refusée par Premiere."; } _1gb.name = PAS_NOM + "dans l'objet";
try { var _1go = _1gc.getSelection(); for (_1gh = 0; _1go && _1gh < _1go.length; _1gh++) _1go[_1gh].setSelected(false, false); _1gb.setSelected(false, true); } catch (_1gp) {}
return "OK:" + _1gm[0];
} catch (_1gq) { try { if (_1gb) _1gb.remove(false, false); } catch (_1gr) {} return "ERR:" + _1gq.toString() + " (ligne " + _1gq.line + ")"; }
}
function pasEnleve(_1gs, _1gt) { try { var _1gu = app.project.activeSequence, _1gv; if (!_1gu || _1gu.sequenceID !== _1gs) return "ERR:La séquence a changé."; _1gv = pasLa(_1gu, Number(_1gt)); if (!_1gv) return "OK:0"; _1gv.c.remove(false, true); return "OK:1"; } catch (_1gw) { return "ERR:" + _1gw.toString(); } }
var DEC_NOM = "DÉCOUPE · ";
function decLa(_1gx, _1gy, _1gz, _1h0) { var _1h1 = rtParNom(_1gx, [DEC_NOM + (_1h0 || "")]), _1h2 = [], _1h3, _1h4 = Number(_1gx.timebase); for (_1h3 = 0; _1h3 < _1h1.length; _1h3++) if (Number(_1h1[_1h3].c.start.ticks) < _1gz - _1h4 / 2 && Number(_1h1[_1h3].c.end.ticks) > _1gy + _1h4 / 2) _1h2.push(_1h1[_1h3].c); return _1h2; }
function decAvant(_1h5, _1h6) { var _1h7 = Number(_1h5.timebase), _1h8, _1h9, _1ha, _1hb, _1hc = _1h6; for (_1h8 = 0; _1h8 < _1h5.videoTracks.numTracks; _1h8++) { if (_1h5.videoTracks[_1h8].isMuted()) continue; _1hb = _1h5.videoTracks[_1h8].clips; for (_1h9 = 0; _1h9 < _1hb.numItems; _1h9++) { _1ha = _1hb[_1h9]; if (Number(_1ha.start.ticks) > _1h6 + _1h7 / 2 || Number(_1ha.end.ticks) <= _1h6 + _1h7 / 2 || _1ha.name.indexOf(DEC_NOM) === 0 || !coFilme(_1ha)) continue; _1hc = Math.min(_1hc, Number(_1ha.start.ticks)); } } return Math.round((_1h6 - _1hc) / _1h7); }
function decInfo() {
try {
var _1hd = app.project.activeSequence, _1he, _1hf, _1hg, _1hh, _1hi, _1hj, _1hk = null, _1hl = "", _1hm = 0, _1hn = null, _1ho; if (!_1hd) return rtJson({ err: "Ouvre une séquence d'abord." }); _1hf = Number(_1hd.timebase); _1he = Math.floor(Number(_1hd.getPlayerPosition().ticks) / _1hf + 0.01) * _1hf;
for (_1hg = _1hd.videoTracks.numTracks - 1; _1hg >= 0; _1hg--) { if (_1hd.videoTracks[_1hg].isMuted()) continue; _1hj = _1hd.videoTracks[_1hg].clips; for (_1hh = 0; _1hh < _1hj.numItems; _1hh++) { _1hi = _1hj[_1hh]; if (Number(_1hi.start.ticks) > _1he + _1hf / 2 || Number(_1hi.end.ticks) <= _1he + _1hf / 2 || _1hi.name.indexOf(DEC_NOM) === 0 || !coFilme(_1hi)) continue; if (!_1hk || (_1hi.isSelected() && !_1hk.c.isSelected())) _1hk = { c: _1hi, p: _1hg }; } }
if (!_1hk) return rtJson({ err: "Mets la tête de lecture sur le plan que tu as découpé." });
try { _1hl = new File(rtChemin(app.project.path)).parent.fsName; } catch (_1hp) {} try { _1hm = Number(_1hd.getSettings().workingColorSpace.transferCharacteristic); } catch (_1hq) {}
_1ho = Number(_1hk.c.end.ticks); _1hn = decSur(_1hd, _1ho); if (_1hn && Math.abs(Number(_1hn.c.start.ticks) - _1ho) > _1hf / 2) _1hn = null;
return rtJson({ p2: _1hn ? _1hn.p : -1, s2: _1hn ? String(_1hn.c.start.ticks) : "", n2: _1hn ? Math.round((Number(_1hn.c.end.ticks) - _1ho) / _1hf) : 0, id: _1hd.sequenceID, w: Number(_1hd.frameSizeHorizontal), h: Number(_1hd.frameSizeVertical), im: _1hf, fps: RT_TICKS / _1hf, x: String(_1he), p: _1hk.p, s: String(_1hk.c.start.ticks), nom: _1hk.c.name, avant: decAvant(_1hd, _1he), reste: Math.round((Number(_1hk.c.end.ticks) - _1he) / _1hf), dossier: _1hl, hdr: _1hm === 16 || _1hm === 18, pose: decLa(_1hd, _1he, _1he + _1hf).length });
} catch (_1hr) { return rtJson({ err: _1hr.toString() + " (ligne " + _1hr.line + ")" }); }
}
function decSource(_1hs) {
var _1ht, _1hu = Number(_1hs.timebase), _1hv, _1hw, _1hx, _1hy, _1hz = null; _1ht = Math.floor(Number(_1hs.getPlayerPosition().ticks) / _1hu + 0.01) * _1hu;
for (_1hv = _1hs.videoTracks.numTracks - 1; _1hv >= 0; _1hv--) { if (_1hs.videoTracks[_1hv].isMuted()) continue; _1hy = _1hs.videoTracks[_1hv].clips; for (_1hw = 0; _1hw < _1hy.numItems; _1hw++) { _1hx = _1hy[_1hw]; if (Number(_1hx.start.ticks) > _1ht + _1hu / 2 || Number(_1hx.end.ticks) <= _1ht + _1hu / 2 || _1hx.name.indexOf(DEC_NOM) === 0 || !coFilme(_1hx)) continue; if (!_1hz || (_1hx.isSelected() && !_1hz.c.isSelected())) _1hz = { c: _1hx, p: _1hv, x: _1ht, im: _1hu }; } }
return _1hz;
}
function decDouble(_1i0, _1i1) {
var _1i2, _1i3, _1i4, _1i5, _1i6 = "", _1i7, _1i8 = Number(_1i1.c.inPoint.ticks) - Number(_1i1.c.start.ticks); try { _1i6 = String(_1i1.c.projectItem.getMediaPath()); } catch (_1i9) {} if (!_1i6) return false;
for (_1i2 = 0; _1i2 < _1i0.videoTracks.numTracks; _1i2++) { if (_1i2 === _1i1.p || _1i0.videoTracks[_1i2].isMuted()) continue; _1i4 = _1i0.videoTracks[_1i2].clips; for (_1i3 = 0; _1i3 < _1i4.numItems; _1i3++) { _1i5 = _1i4[_1i3]; if (Number(_1i5.start.ticks) > _1i1.x + _1i1.im / 2 || Number(_1i5.end.ticks) <= _1i1.x + _1i1.im / 2 || _1i5.disabled || _1i5.name.indexOf(DEC_NOM) === 0) continue; _1i7 = ""; try { _1i7 = String(_1i5.projectItem.getMediaPath()); } catch (_1ia) {} if (_1i7 === _1i6 && Math.abs(Number(_1i5.inPoint.ticks) - Number(_1i5.start.ticks) - _1i8) < _1i1.im * 1.5) return true; } }
return false;
}
function decPlan() {
try {
var _1ib = app.project.activeSequence, _1ic, _1id, _1ie, _1if, _1ig, _1ih = 1; if (!_1ib) return rtJson({ err: "Ouvre une séquence d'abord." }); _1ic = decSource(_1ib); if (!_1ic) return rtJson({ err: "Mets la tête de lecture sur le plan à découper." }); _1id = _1ic.c;
if (_1id.name.indexOf(DEC_COPIE) === 0) return rtJson({ err: "Ce plan est déjà préparé : découpe la personne, puis choisis un effet." });
if (decDouble(_1ib, _1ic)) return rtJson({ err: "Ton plan est déjà dupliqué, pas besoin de ce bouton. Une fois la personne découpée sur la copie du dessus, clique directement sur l'effet." });
try { if (_1id.projectItem.isSequence()) return rtJson({ err: "C'est une séquence imbriquée : duplique-la toi-même au-dessus (Alt + glisser)." }); } catch (_1ii) {} try { _1ih = _1id.getSpeed(); } catch (_1ij) {} try { if (_1id.isSpeedReversed()) _1ih = -1; } catch (_1ik) {}
if (Math.abs(_1ih - 1) > .001) return rtJson({ err: "Ce plan est ralenti, accéléré ou à l'envers : duplique-le toi-même au-dessus (Alt + glisser)." });
for (_1ie = 0; _1ie < _1id.components.numItems; _1ie++) { _1ig = _1id.components[_1ie]; for (_1if = 0; _1if < _1ig.properties.numItems; _1if++) if (_1ig.properties[_1if].isTimeVarying()) return rtJson({ err: "Ce plan a déjà des images clés : duplique-le toi-même au-dessus (Alt + glisser)." }); }
return rtJson({ id: _1ib.sequenceID, x: String(_1ic.x), p: _1ic.p, s: String(_1id.start.ticks), nom: _1id.name, fps: RT_TICKS / _1ic.im, reste: Math.round((Number(_1id.end.ticks) - _1ic.x) / _1ic.im) });
} catch (_1il) { return rtJson({ err: _1il.toString() + " (ligne " + _1il.line + ")" }); }
}
var DEC_COPIE = "À DÉCOUPER · ";
function decPhoto(_1im, _1in, _1io) { try { var _1ip = app.project.activeSequence; if (!_1ip || _1ip.sequenceID !== _1im) return "ERR:La séquence a changé."; return rtSuite(_1ip, Number(_1in), 1, [_1io], "png") ? "OK" : "ERR:Premiere n'a pas donné l'image."; } catch (_1iq) { return "ERR:" + _1iq.toString(); } }
function decFixe(_1ir) { return _1ir.matchName === "AE.ADBE Motion" || _1ir.matchName === "AE.ADBE Opacity"; }
function decEffets(_1is, _1it, _1iu, _1iv) {
var _1iw = [], _1ix = [], _1iy, _1iz, _1j0, _1j1, _1j2, _1j3, _1j4, _1j5, _1j6 = null; for (_1iy = 0; _1iy < _1is.components.numItems; _1iy++) if (!decFixe(_1is.components[_1iy])) _1iw.push(_1is.components[_1iy]); if (!_1iw.length) return 0;
_1j1 = coQe(_1iu, _1it.start.ticks); if (!_1j1) return 0;
for (_1iy = _1iw.length - 1; _1iy >= 0; _1iy--) { _1j0 = _1it.components.numItems; _1j1.addVideoEffect(qe.project.getVideoEffectByName(_1iw[_1iy].displayName)); if (_1it.components.numItems !== _1j0 + 1) return 0; }
for (_1iy = 0; _1iy < _1it.components.numItems; _1iy++) if (!decFixe(_1it.components[_1iy])) _1ix.push(_1it.components[_1iy]);
for (_1iy = 0; _1iy < _1iw.length; _1iy++) { _1j4 = _1iw[_1iy].properties; _1j5 = _1ix[_1iy].properties; if (_1iw[_1iy].matchName !== _1ix[_1iy].matchName || _1j4.numItems !== _1j5.numItems) return 0;
for (_1iz = 0; _1iz < _1j4.numItems; _1iz++) try { _1j2 = _1j4[_1iz].getValue(); _1j3 = _1j5[_1iz].getValue(); if (String(_1j2) === String(_1j3)) continue; if (typeof _1j2 === "number" && Math.abs(_1j2) > 65535) { _1j2 = _1j4[_1iz].getColorValue(); _1j5[_1iz].setColorValue(_1j2[0], _1j2[1], _1j2[2], _1j2[3], false); } else _1j5[_1iz].setValue(_1j2, false); _1j6 = [_1j5[_1iz], _1j2]; } catch (_1j7) {} }
if (_1j6 && !(_1j6[1] instanceof Array && _1j6[1].length === 4)) try { _1j6[0].setValue(_1j6[1], true); } catch (_1j8) {}
return _1iw.length;
}
function decCopie(_1j9) {
var _1ja = null, _1jb = null;
try {
var _1jc = app.project.activeSequence, _1jd, _1je, _1jf, _1jg, _1jh, _1ji, _1jj, _1jk, _1jl, _1jm, _1jn, _1jo, _1jp, _1jq = app.project.rootItem, _1jr = null, _1js, _1jt, _1ju; if (!_1jc || _1jc.sequenceID !== _1j9.id) return "ERR:La séquence a changé."; _1jd = decSource(_1jc); if (!_1jd || _1jd.p !== _1j9.p || String(_1jd.c.start.ticks) !== _1j9.s) return "ERR:Le plan a bougé, recommence."; _1je = _1jd.c; _1jf = _1jd.im; _1jg = Number(_1j9.x); _1jh = _1jg + _1j9.n * _1jf;
_1jn = _1j9.p + 1; _1jo = _1jc.videoTracks.numTracks > _1jn; if (_1jo) { _1js = _1jc.videoTracks[_1jn]; if (_1js.isLocked() || _1js.isMuted()) _1jo = false; _1jm = _1js.clips; for (_1jj = 0; _1jo && _1jj < _1jm.numItems; _1jj++) if (Number(_1jm[_1jj].start.ticks) < _1jh - _1jf / 2 && Number(_1jm[_1jj].end.ticks) > _1jg + _1jf / 2) _1jo = false; }
if (!_1jo) { _1jp = _1jc.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _1jn, 0); if (_1jc.videoTracks.numTracks !== _1jp + 1 || _1jc.videoTracks[_1jn].clips.numItems) return "ERR:Ajoute une piste vidéo juste au-dessus du plan."; }
for (_1jj = 0; _1jj < _1jq.children.numItems; _1jj++) if (_1jq.children[_1jj].name === "RED DECOUPES" && _1jq.children[_1jj].type === 2) _1jr = _1jq.children[_1jj]; if (!_1jr) _1jr = _1jq.createBin("RED DECOUPES");
_1ji = Number(_1je.inPoint.ticks) + _1jg - Number(_1je.start.ticks); _1jb = _1je.projectItem.createSubClip(DEC_COPIE + _1je.name, String(_1ji), String(_1ji + _1j9.n * _1jf), 0, 1, 0); if (!_1jb) return "ERR:Premiere n'a pas pu copier ce plan."; try { _1jb.moveBin(_1jr); } catch (_1jw) {}
_1js = _1jc.videoTracks[_1jn]; _1js.overwriteClip(_1jb, rtT(_1jg)); for (_1jj = 0; _1jj < _1js.clips.numItems; _1jj++) if (Math.abs(Number(_1js.clips[_1jj].start.ticks) - _1jg) < _1jf / 2) _1ja = _1js.clips[_1jj]; if (!_1ja) return "ERR:Copie non posée."; if (Math.abs(Number(_1ja.end.ticks) - _1jh) > _1jf / 2) _1ja.end = rtT(_1jh); _1ja.name = DEC_COPIE + _1je.name;
decEffets(_1je, _1ja, _1jn, _1jg);
for (_1jk = 0; _1jk < _1je.components.numItems; _1jk++) { _1jt = _1je.components[_1jk]; if (_1jt.matchName !== "AE.ADBE Motion" && _1jt.matchName !== "AE.ADBE Opacity") continue; _1ju = null; for (_1jl = 0; _1jl < _1ja.components.numItems; _1jl++) if (_1ja.components[_1jl].matchName === _1jt.matchName) _1ju = _1ja.components[_1jl]; for (_1jl = 0; _1ju && _1jl < _1jt.properties.numItems; _1jl++) try { _1ju.properties[_1jl].setValue(_1jt.properties[_1jl].getValue(), true); } catch (_1jx) {} }
try { var _1jv = _1jc.getSelection(); for (_1jj = 0; _1jv && _1jj < _1jv.length; _1jj++) _1jv[_1jj].setSelected(false, false); _1ja.setSelected(true, true); } catch (_1jy) {}
return "OK:" + _1jn;
} catch (_1jz) { try { if (_1ja) _1ja.remove(false, false); } catch (_1k0) {} return "ERR:" + _1jz.toString() + " (ligne " + _1jz.line + ")"; }
}
function decCopieOte(_1k1, _1k2) { try { var _1k3 = app.project.activeSequence, _1k4, _1k5, _1k6; if (!_1k3 || _1k3.sequenceID !== _1k1) return "ERR"; _1k6 = Number(_1k3.timebase); _1k4 = rtParNom(_1k3, [DEC_COPIE]); for (_1k5 = 0; _1k5 < _1k4.length; _1k5++) if (Math.abs(Number(_1k4[_1k5].c.start.ticks) - Number(_1k2)) < _1k6 / 2) _1k4[_1k5].c.remove(false, false); return "OK"; } catch (_1k7) { return "ERR:" + _1k7.toString(); } }
function decAlphaReglage() { var _1k8 = rtPreset("png"), _1k9; if (!_1k8) return null; _1k9 = new File(String(_1k8).replace("Sequence (", "Sequence with Alpha (")); return _1k9.exists && _1k9.fsName !== _1k8 ? _1k9.fsName : null; }
function decImages(_1ka) {
var _1kb = app.project.activeSequence, _1kc, _1kd = [], _1ke = [], _1kf = [], _1kg, _1kh, _1ki, _1kj = null, _1kk, _1kl = "OK", _1km;
try {
if (!_1kb || _1kb.sequenceID !== _1ka.id) return "ERR:La séquence a changé : ferme et rouvre l'effet."; _1km = Number(_1kb.timebase); _1kk = Number(_1ka.x) + _1ka.de * _1km; _1kc = _1kb.videoTracks;
_1ki = _1kc[_1ka.p] ? _1kc[_1ka.p].clips : null; _1kh = false; for (_1kg = 0; _1ki && _1kg < _1ki.numItems; _1kg++) if (String(_1ki[_1kg].start.ticks) === _1ka.s) _1kh = true; if (!_1kh) return "ERR:Le plan découpé a bougé : ferme et rouvre l'effet.";
if (_1ka.alpha) { _1kj = decAlphaReglage(); if (!_1kj) return "ERR:Le réglage d'export PNG avec transparence est introuvable dans ce Premiere."; }
_1ki = decLa(_1kb, _1kk, _1kk + _1ka.nb * _1km, _1ka.que); for (_1kg = 0; _1kg < _1ki.length; _1kg++) if (!rtOff(_1ki[_1kg])) { _1ki[_1kg].disabled = true; _1ke.push(_1ki[_1kg]); }
if (_1ka.alpha) for (_1kh = 0; _1kh < _1kc.numTracks; _1kh++) if (_1kh !== _1ka.p && !_1kc[_1kh].isMuted()) { _1kd.push(_1kh); _1kc[_1kh].setMute(1); }
for (_1kg = 0; _1kg < _1ka.nb; _1kg++) _1kf.push(_1ka.f + (_1ka.de + _1kg)); if (!rtSuite(_1kb, _1kk, _1ka.nb, _1kf, _1ka.petit ? "jpg" : "png", !!_1ka.petit, _1kj)) _1kl = "ERR:Premiere n'a pas donné les images.";
} catch (_1kn) { _1kl = "ERR:" + _1kn.toString() + " (ligne " + _1kn.line + ")"; }
for (_1kg = 0; _1kg < _1kd.length; _1kg++) try { _1kc[_1kd[_1kg]].setMute(0); } catch (_1ko) {}
for (_1kg = 0; _1kg < _1ke.length; _1kg++) try { _1ke[_1kg].disabled = false; } catch (_1kp) {}
return _1kl;
}
function decSur(_1kq, _1kr) { var _1ks = Number(_1kq.timebase), _1kt, _1ku, _1kv, _1kw; for (_1kt = _1kq.videoTracks.numTracks - 1; _1kt >= 0; _1kt--) { if (_1kq.videoTracks[_1kt].isMuted()) continue; _1kw = _1kq.videoTracks[_1kt].clips; for (_1ku = 0; _1ku < _1kw.numItems; _1ku++) { _1kv = _1kw[_1ku]; if (Number(_1kv.start.ticks) > _1kr + _1ks / 2 || Number(_1kv.end.ticks) <= _1kr + _1ks / 2 || _1kv.name.indexOf(DEC_NOM) === 0 || !coFilme(_1kv)) continue; return { c: _1kv, p: _1kt }; } } return null; }
function decCoupe() {
try {
var _1kx = app.project.activeSequence, _1ky, _1kz, _1l0, _1l1, _1l2, _1l3, _1l4 = [], _1l5, _1l6, _1l7 = "", _1l8 = 0; if (!_1kx) return rtJson({ err: "Ouvre une séquence d'abord." }); _1ky = Number(_1kx.timebase); _1kz = Math.floor(Number(_1kx.getPlayerPosition().ticks) / _1ky + .01) * _1ky;
for (_1l0 = 0; _1l0 < _1kx.videoTracks.numTracks; _1l0++) { _1l2 = _1kx.videoTracks[_1l0].clips; for (_1l1 = 0; _1l1 < _1l2.numItems; _1l1++) { _1l3 = Number(_1l2[_1l1].start.ticks); if (Math.abs(_1l3 - _1kz) < 12.5 * _1ky && _1l2[_1l1].name.indexOf(DEC_NOM) !== 0) _1l4.push(_1l3); } } _1l4.sort(function (_1l9, _1la) { return Math.abs(_1l9 - _1kz) - Math.abs(_1la - _1kz); });
for (_1l1 = 0; _1l1 < _1l4.length; _1l1++) { _1l5 = decSur(_1kx, _1l4[_1l1] - _1ky); _1l6 = decSur(_1kx, _1l4[_1l1]); if (_1l5 && _1l6 && Math.abs(Number(_1l5.c.end.ticks) - _1l4[_1l1]) < _1ky / 2 && Math.abs(Number(_1l6.c.start.ticks) - _1l4[_1l1]) < _1ky / 2) break; }
if (_1l1 >= _1l4.length) return rtJson({ err: "Mets la tête de lecture sur la coupe entre tes deux plans découpés (les deux copies découpées doivent se toucher)." });
try { _1l7 = new File(rtChemin(app.project.path)).parent.fsName; } catch (_1lb) {} try { _1l8 = Number(_1kx.getSettings().workingColorSpace.transferCharacteristic); } catch (_1lc) {}
return rtJson({ id: _1kx.sequenceID, w: Number(_1kx.frameSizeHorizontal), h: Number(_1kx.frameSizeVertical), im: _1ky, fps: RT_TICKS / _1ky, k: String(_1l4[_1l1]), p: _1l5.p, s: String(_1l5.c.start.ticks), nom: _1l5.c.name, p2: _1l6.p, s2: String(_1l6.c.start.ticks), nom2: _1l6.c.name, av: Math.round((_1l4[_1l1] - Number(_1l5.c.start.ticks)) / _1ky), ap: Math.round((Number(_1l6.c.end.ticks) - _1l4[_1l1]) / _1ky), dossier: _1l7, hdr: _1l8 === 16 || _1l8 === 18 });
} catch (_1ld) { return rtJson({ err: _1ld.toString() + " (ligne " + _1ld.line + ")" }); }
}
function decFondInfo() {
try {
var _1le = app.project.activeSequence, _1lf, _1lg = 0; if (!_1le) return rtJson({ err: "Ouvre une séquence d'abord." }); _1lf = decSource(_1le); if (!_1lf) return rtJson({ err: "Mets la tête de lecture sur le plan qui servira de décor." });
try { _1lg = Number(_1le.getSettings().workingColorSpace.transferCharacteristic); } catch (_1lh) {}
return rtJson({ id: _1le.sequenceID, x: String(_1lf.x), s: String(_1lf.c.start.ticks), nom: _1lf.c.name, fps: RT_TICKS / _1lf.im, w: Number(_1le.frameSizeHorizontal), h: Number(_1le.frameSizeVertical), reste: Math.round((Number(_1lf.c.end.ticks) - _1lf.x) / _1lf.im), hdr: _1lg === 16 || _1lg === 18 });
} catch (_1li) { return rtJson({ err: _1li.toString() + " (ligne " + _1li.line + ")" }); }
}
function decFondPrend(_1lj) {
var _1lk = [], _1ll, _1lm, _1ln = [], _1lo = "OK", _1lp, _1lq, _1lr;
try {
_1lp = app.project.activeSequence; if (!_1lp || _1lp.sequenceID !== _1lj.id) return "ERR:La séquence a changé, recommence."; _1lr = Number(_1lp.timebase); _1lq = Number(_1lj.x) + _1lj.de * _1lr;
_1lm = decLa(_1lp, _1lq, _1lq + _1lj.nb * _1lr); for (_1ll = 0; _1ll < _1lm.length; _1ll++) if (!rtOff(_1lm[_1ll])) { _1lm[_1ll].disabled = true; _1lk.push(_1lm[_1ll]); }
for (_1ll = 0; _1ll < _1lj.nb; _1ll++) _1ln.push(_1lj.f + (_1lj.de + _1ll)); if (!rtSuite(_1lp, _1lq, _1lj.nb, _1ln, "jpg")) _1lo = "ERR:Premiere n'a pas donné les images de ce plan.";
} catch (_1ls) { _1lo = "ERR:" + _1ls.toString() + " (ligne " + _1ls.line + ")"; }
for (_1ll = 0; _1ll < _1lk.length; _1ll++) try { _1lk[_1ll].disabled = false; } catch (_1lt) {}
return _1lo;
}
function decRevient(_1lu, _1lv) { try { if (!app.project.activeSequence || app.project.activeSequence.sequenceID !== _1lu) app.project.openSequence(_1lu); var _1lw = app.project.activeSequence; if (!_1lw || _1lw.sequenceID !== _1lu) return "ERR:Rouvre la séquence du plan découpé."; _1lw.setPlayerPosition(String(_1lv)); return "OK"; } catch (_1lx) { return "ERR:" + _1lx.toString(); } }
var CAL_NOM = "FISHEYE · à étirer";
function calPose(_1ly) {
var _1lz = null;
try {
var _1m0 = app.project.activeSequence, _1m1, _1m2, _1m3, _1m4, _1m5, _1m6, _1m7, _1m8, _1m9, _1ma = null, _1mb, _1mc, _1md, _1me, _1mf, _1mg, _1mh, _1mi = 0; if (!_1m0) return "ERR:Ouvre une séquence d'abord."; _1m1 = Number(_1m0.timebase); _1mf = Number(_1m0.frameSizeHorizontal); _1mg = Number(_1m0.frameSizeVertical); _1m7 = rtModele(_1m0); if (!_1m7) return "ERR:Calque modèle absent.";
_1m2 = Math.floor(Number(_1m0.getPlayerPosition().ticks) / _1m1 + .01) * _1m1; for (_1m4 = 0; _1m4 < _1m0.videoTracks.numTracks; _1m4++) for (_1m5 = 0; _1m5 < _1m0.videoTracks[_1m4].clips.numItems; _1m5++) _1mi = Math.max(_1mi, Number(_1m0.videoTracks[_1m4].clips[_1m5].end.ticks));
if (_1mi <= _1m2 + _1m1 / 2) return "ERR:Mets la tête de lecture sur la vidéo."; _1m3 = Math.min(_1mi, _1m2 + Math.round(_1ly.sec * RT_TICKS / _1m1) * _1m1); _1m8 = d3Pistes(_1m0, _1m2, _1m3, 1); if (!_1m8) return "ERR:Ajoute une piste vidéo libre au-dessus."; _1m9 = _1m0.videoTracks[_1m8[0]];
_1m7.setInPoint(RT_REPERE + 60, 4); _1m7.setOutPoint(RT_REPERE + 60 + (_1m3 - _1m2) / RT_TICKS, 4); _1m9.overwriteClip(_1m7, rtT(_1m2)); for (_1m4 = 0; _1m4 < _1m9.clips.numItems; _1m4++) if (Math.abs(Number(_1m9.clips[_1m4].start.ticks) - _1m2) < _1m1 / 2) _1lz = _1m9.clips[_1m4]; if (!_1lz) return "ERR:Calque non posé."; if (Math.abs(Number(_1lz.end.ticks) - _1m3) > _1m1 / 2) _1lz.end = rtT(_1m3); _1lz.name = CAL_NOM;
app.enableQE(); _1mb = qe.project.getActiveSequence().getVideoTrackAt(_1m8[0]); for (_1m6 = 0; _1m6 < _1mb.numItems; _1m6++) { _1m4 = _1mb.getItemAt(_1m6); if (_1m4 && _1m4.type === "Clip" && String(_1m4.start.ticks) === String(_1lz.start.ticks)) _1ma = _1m4; } if (!_1ma) { _1lz.remove(false, false); return "ERR:Calque introuvable."; }
for (_1m6 = 0; _1m6 < _1ly.fx.length; _1m6++) {
_1md = _1lz.components.numItems; for (_1m5 = 0; _1m5 < _1ly.fx[_1m6].n.length && _1lz.components.numItems === _1md; _1m5++) try { _1mc = qe.project.getVideoEffectByName(_1ly.fx[_1m6].n[_1m5]); if (_1mc) _1ma.addVideoEffect(_1mc); } catch (_1mn) {}
_1me = _1lz.components.numItems === _1md + 1 ? _1lz.components[2] : null; if (!_1me || _1me.matchName !== _1ly.fx[_1m6].m) { if (_1ly.fx[_1m6].plus) { if (_1me) { _1lz.remove(false, false); return "ERR:Effet inattendu : " + _1me.matchName; } continue; } _1lz.remove(false, false); return "ERR:Effet absent de ce Premiere : " + _1ly.fx[_1m6].n[0]; }
_1mh = _1ly.fx[_1m6].v; for (_1m5 = 0; _1m5 < _1mh.length; _1m5++) if (_1mh[_1m5][1] === "noir") _1me.properties[_1mh[_1m5][0]].setColorValue(255, 0, 0, 0, false); else _1me.properties[_1mh[_1m5][0]].setValue(_1mh[_1m5][1], _1m5 === _1mh.length - 1);
_1mh = _1ly.fx[_1m6].cles || []; for (_1m5 = 0; _1m5 < _1mh.length; _1m5++) { var _1mj = _1me.properties[_1mh[_1m5][0]], _1mk, _1ml; _1mj.setTimeVarying(true); for (_1mk = 0; _1mk < _1mh[_1m5][1].length; _1mk++) { _1ml = new Time(); _1ml.seconds = _1lz.inPoint.seconds + _1mh[_1m5][1][_1mk][0]; _1mj.addKey(_1ml); _1mj.setValueAtKey(_1ml, _1mh[_1m5][1][_1mk][1], false); } }
}
try { var _1mm = _1m0.getSelection(); for (_1m4 = 0; _1mm && _1m4 < _1mm.length; _1m4++) _1mm[_1m4].setSelected(false, false); _1lz.setSelected(true, true); } catch (_1mo) {}
return "OK:" + _1m8[0] + "/" + Math.round((_1m3 - _1m2) / _1m1);
} catch (_1mp) { try { if (_1lz) _1lz.remove(false, false); } catch (_1mq) {} return "ERR:" + _1mp.toString() + " (ligne " + _1mp.line + ")"; }
}
function decPose(_1mr) {
var _1ms = null;
try {
var _1mt = app.project.activeSequence, _1mu, _1mv, _1mw, _1mx, _1my, _1mz, _1n0, _1n1; if (!_1mt || _1mt.sequenceID !== _1mr.id) return "ERR:La séquence a changé."; _1mu = Number(_1mt.timebase); _1mv = Number(_1mr.x); _1mw = _1mv + _1mr.n * _1mu;
_1n0 = poItem(_1mr.f, true, RT_TICKS / _1mu); if (!_1n0) return "ERR:Images introuvables."; try { _1n0.setOverrideColorSpace(_1mt.getSettings().workingColorSpace); } catch (_1n2) {}
_1n1 = decLa(_1mt, _1mv, _1mw, _1mr.que); for (_1mx = 0; _1mx < _1n1.length; _1mx++) _1n1[_1mx].remove(false, false); _1mz = d3Pistes(_1mt, _1mv, _1mw, 1); if (!_1mz) return "ERR:Ajoute une piste vidéo libre au-dessus."; _1my = _1mt.videoTracks[_1mz[0]];
_1n0.setInPoint(0, 4); _1n0.setOutPoint((_1mr.n - .25) * _1mu / RT_TICKS, 4); _1my.overwriteClip(_1n0, rtT(_1mv)); for (_1mx = 0; _1mx < _1my.clips.numItems; _1mx++) if (Math.abs(Number(_1my.clips[_1mx].start.ticks) - _1mv) < _1mu / 2) _1ms = _1my.clips[_1mx]; if (!_1ms) return "ERR:Effet non posé.";
_1ms.end = rtT(_1mw); if (Math.abs(Number(_1ms.end.ticks) - _1mw) > _1mu / 2) { _1ms.remove(false, false); return "ERR:Longueur refusée par Premiere."; } _1ms.name = DEC_NOM + _1mr.nom; return "OK:" + _1mz[0];
} catch (_1n3) { try { if (_1ms) _1ms.remove(false, false); } catch (_1n4) {} return "ERR:" + _1n3.toString() + " (ligne " + _1n3.line + ")"; }
}
function rafInfo() {
try {
var _1n5 = app.project.activeSequence, _1n6, _1n7, _1n8, _1n9, _1na, _1nb, _1nc = [], _1nd = [], _1ne = [], _1nf, _1ng, _1nh, _1ni, _1nj = "", _1nk = 0, _1nl = null; if (!_1n5) return rtJson({ err: "Ouvre une séquence d'abord." }); _1n6 = Number(_1n5.timebase);
for (_1n7 = 0; _1n7 < _1n5.videoTracks.numTracks; _1n7++) { if (_1n5.videoTracks[_1n7].isMuted()) continue; _1na = _1n5.videoTracks[_1n7].clips; for (_1n8 = 0; _1n8 < _1na.numItems; _1n8++) { _1nb = _1na[_1n8]; if (!_1nb.isSelected() || _1nb.name.indexOf(DEC_NOM) === 0 || !coFilme(_1nb)) continue; _1nf = Number(_1nb.start.ticks); _1ng = Number(_1nb.end.ticks); _1nc.push([_1nf, _1ng]); _1nd.push(_1nf); _1nd.push(_1ng); if (!_1nl || _1nf < _1nl.a) _1nl = { a: _1nf, p: _1n7, s: String(_1nb.start.ticks) }; } }
if (_1nc.length < 2) return rtJson({ err: "Sélectionne dans la timeline les plans de ta rafale (au moins deux, collés), puis rouvre." });
_1nd.sort(function (_1nm, _1nn) { return _1nm - _1nn; }); _1nh = _1nd[0]; _1ne.push(0);
for (_1n8 = 1; _1n8 < _1nd.length; _1n8++) { if (_1nd[_1n8] - _1nd[_1n8 - 1] < _1n6 / 2) continue; _1nf = (_1nd[_1n8] + _1nd[_1n8 - 1]) / 2; _1ni = false; for (_1n9 = 0; _1n9 < _1nc.length; _1n9++) if (_1nc[_1n9][0] < _1nf && _1nc[_1n9][1] > _1nf) _1ni = true; if (!_1ni) return rtJson({ err: "Il y a un trou entre tes plans : ils doivent se toucher." }); _1ne.push(Math.round((_1nd[_1n8] - _1nh) / _1n6)); }
try { _1nj = new File(rtChemin(app.project.path)).parent.fsName; } catch (_1no) {} try { _1nk = Number(_1n5.getSettings().workingColorSpace.transferCharacteristic); } catch (_1np) {}
return rtJson({ id: _1n5.sequenceID, w: Number(_1n5.frameSizeHorizontal), h: Number(_1n5.frameSizeVertical), fps: RT_TICKS / _1n6, x: String(_1nh), p: _1nl.p, s: _1nl.s, K: _1ne, dossier: _1nj, hdr: _1nk === 16 || _1nk === 18 });
} catch (_1nq) { return rtJson({ err: _1nq.toString() + " (ligne " + _1nq.line + ")" }); }
}
function rafOte(_1nr, _1ns) { try { var _1nt = app.project.activeSequence, _1nu, _1nv, _1nw; if (!_1nt) return "ERR:Ouvre une séquence d'abord."; _1nw = Number(_1nt.timebase); _1nr = _1nr ? Number(_1nr) : Number(_1nt.getPlayerPosition().ticks); _1nu = decLa(_1nt, _1nr, _1nr + (_1ns || 1) * _1nw, "Rafale"); for (_1nv = 0; _1nv < _1nu.length; _1nv++) _1nu[_1nv].remove(false, true); return "OK:" + _1nu.length; } catch (_1nx) { return "ERR:" + _1nx.toString(); } }
function decEnleve() { try { var _1ny = app.project.activeSequence, _1nz, _1o0, _1o1, _1o2; if (!_1ny) return "ERR:Ouvre une séquence d'abord."; _1o0 = Number(_1ny.timebase); _1nz = Number(_1ny.getPlayerPosition().ticks); _1o1 = decLa(_1ny, _1nz, _1nz + _1o0); for (_1o2 = 0; _1o2 < _1o1.length; _1o2++) _1o1[_1o2].remove(false, true); return "OK:" + _1o1.length; } catch (_1o3) { return "ERR:" + _1o3.toString(); } }
var ST_NOM = "SOUS-TITRES · ";
function stInfo() {
try {
var _1o4 = app.project.activeSequence, _1o5, _1o6 = "", _1o7 = 0, _1o8 = 0; if (!_1o4) return rtJson({ err: "Ouvre une séquence d'abord." }); _1o5 = Number(_1o4.timebase);
try { _1o6 = new File(rtChemin(app.project.path)).parent.fsName; } catch (_1o9) {} if (!app.project.path) _1o6 = ""; try { _1o7 = Number(_1o4.getSettings().workingColorSpace.transferCharacteristic); } catch (_1oa) {} try { _1o8 = Number(_1o4.zeroPoint) / RT_TICKS; } catch (_1ob) {}
return rtJson({ id: _1o4.sequenceID, w: Number(_1o4.frameSizeHorizontal), h: Number(_1o4.frameSizeVertical), im: _1o5, fps: RT_TICKS / _1o5, x: String(_1o4.getPlayerPosition().ticks), zero: _1o8 || 0, dossier: _1o6, hdr: _1o7 === 16 || _1o7 === 18 });
} catch (_1oc) { return rtJson({ err: _1oc.toString() + " (ligne " + _1oc.line + ")" }); }
}
function stChemin(_1od) { try { return rtChemin(_1od.projectItem.getMediaPath()).replace(/\\/g, "/"); } catch (_1oe) { return ""; } }
function stPoses(_1of, _1og) { var _1oh = rtParNom(_1of, [ST_NOM]), _1oi = [], _1oj, _1ok; for (_1oj = 0; _1oj < _1oh.length; _1oj++) { _1ok = stChemin(_1oh[_1oj].c); if (_1ok.indexOf("/" + _1og + "/") >= 0) _1oi.push({ c: _1oh[_1oj].c, p: _1oh[_1oj].p, f: _1ok }); } return _1oi; }
function stVue(_1ol) {
var _1om = [], _1on, _1oo = "OK", _1op, _1oq = Number(_1ol.x), _1or, _1os;
try {
_1os = app.project.activeSequence; if (!_1os || _1os.sequenceID !== _1ol.id) return "NON"; if (Math.abs(Number(_1os.getPlayerPosition().ticks) - _1oq) > 1) _1os.setPlayerPosition(String(_1oq));
_1op = rtParNom(_1os, [ST_NOM]); for (_1on = 0; _1on < _1op.length; _1on++) { _1or = _1op[_1on].c; if (!rtOff(_1or) && Number(_1or.start.ticks) <= _1oq && Number(_1or.end.ticks) > _1oq) { _1or.disabled = true; _1om.push(_1or); } } app.enableQE(); lumPhoto(_1ol.f);
} catch (_1ot) { _1oo = "ERR:" + _1ot.toString(); }
for (_1on = 0; _1on < _1om.length; _1on++) try { _1om[_1on].disabled = false; } catch (_1ou) {} return _1oo;
}
function stPrepare(_1ov) {
try {
var _1ow = app.project.activeSequence, _1ox, _1oy, _1oz, _1p0, _1p1 = {}, _1p2 = [], _1p3 = -1, _1p4, _1p5, _1p6, _1p7, _1p8; if (!_1ow || _1ow.sequenceID !== _1ov.id) return "ERR:La séquence a changé."; _1p0 = Number(_1ow.timebase); _1ox = stPoses(_1ow, _1ov.set);
function _1p9(_1pa) { return _1pa.substr(_1pa.lastIndexOf("/") + 1); }
for (_1oy = 0; _1oy < _1ox.length; _1oy++) if (_1ow.videoTracks[_1ox[_1oy].p].isLocked()) return "ERR:La piste V" + (_1ox[_1oy].p + 1) + " est verrouillée.";
for (_1oy = 0; _1oy < _1ox.length; _1oy++) {
_1p4 = false; _1p5 = _1ox[_1oy].c;
for (_1oz = 0; _1oz < _1ov.L.length && !_1p4; _1oz++) if (!_1p1[_1oz] && _1p9(_1ox[_1oy].f) === _1p9(_1ov.L[_1oz].f) && Math.abs(Number(_1p5.start.ticks) - Number(_1ov.L[_1oz].x)) < _1p0 / 2 && Math.abs(Number(_1p5.end.ticks) - Number(_1ov.L[_1oz].x) - _1ov.L[_1oz].n * _1p0) < _1p0 / 2) { _1p4 = true; _1p1[_1oz] = 1; }
if (_1p4 || _1p3 < 0) _1p3 = _1ox[_1oy].p; if (!_1p4) _1p5.remove(false, false);
}
for (_1oz = 0; _1oz < _1ov.L.length; _1oz++) if (!_1p1[_1oz]) _1p2.push(_1oz);
if (_1p3 < 0) { _1p7 = Number(_1ov.L[0].x); _1p5 = _1ov.L[_1ov.L.length - 1]; _1p8 = Number(_1p5.x) + _1p5.n * _1p0; _1p6 = d3Pistes(_1ow, _1p7, _1p8, 1); if (!_1p6) return "ERR:Ajoute une piste vidéo libre au-dessus."; _1p3 = _1p6[0]; }
return "OK:" + rtJson({ manque: _1p2, p: _1p3 });
} catch (_1pb) { return "ERR:" + _1pb.toString() + " (ligne " + _1pb.line + ")"; }
}
function stItem(_1pc, _1pd) {
var _1pe = app.project.rootItem, _1pf = null, _1pg, _1ph = new File(_1pc).fsName, _1pi = null, _1pj; for (_1pg = 0; _1pg < _1pe.children.numItems; _1pg++) if (_1pe.children[_1pg].name === "RED SOUS-TITRES" && _1pe.children[_1pg].type === 2) _1pf = _1pe.children[_1pg]; if (!_1pf) _1pf = _1pe.createBin("RED SOUS-TITRES");
function _1pk() { for (var _1pl = _1pf.children.numItems - 1; _1pl >= 0; _1pl--) try { if (rtMeme(_1pf.children[_1pl].getMediaPath(), _1ph)) return _1pf.children[_1pl]; } catch (_1pm) {} return null; }
_1pi = _1pk(); if (_1pi) return _1pi; if (!new File(_1pc).exists) return null; app.project.importFiles([_1ph], true, _1pf, true); _1pi = _1pk(); if (!_1pi) return null;
_1pj = _1pi.getFootageInterpretation(); if (Math.abs(_1pj.frameRate - _1pd) > 0.0005) { _1pj.frameRate = _1pd; _1pi.setFootageInterpretation(_1pj); } try { _1pi.setScaleToFrameSize(); } catch (_1pn) {} return _1pi;
}
function stPoseUn(_1po) {
var _1pp = null;
try {
var _1pq = app.project.activeSequence, _1pr, _1ps, _1pt, _1pu, _1pv, _1pw, _1px, _1py; if (!_1pq || _1pq.sequenceID !== _1po.id) return "ERR:La séquence a changé."; _1pr = Number(_1pq.timebase); _1ps = Number(_1po.x); _1pt = _1ps + _1po.n * _1pr;
_1px = stItem(_1po.f, RT_TICKS / _1pr); if (!_1px) return "ERR:Images introuvables."; try { _1px.setOverrideColorSpace(_1pq.getSettings().workingColorSpace); } catch (_1pz) {}
_1pv = _1pq.videoTracks[_1po.p]; _1py = !!_1pv && !_1pv.isLocked(); for (_1pu = 0; _1py && _1pu < _1pv.clips.numItems; _1pu++) if (Number(_1pv.clips[_1pu].start.ticks) < _1pt - _1pr / 2 && Number(_1pv.clips[_1pu].end.ticks) > _1ps + _1pr / 2) _1py = false;
if (!_1py) { _1pw = d3Pistes(_1pq, _1ps, _1pt, 1); if (!_1pw) return "ERR:Ajoute une piste vidéo libre au-dessus."; _1pv = _1pq.videoTracks[_1pw[0]]; }
_1px.setInPoint(0, 4); _1px.setOutPoint((_1po.n - .25) * _1pr / RT_TICKS, 4); _1pv.overwriteClip(_1px, rtT(_1ps)); for (_1pu = 0; _1pu < _1pv.clips.numItems; _1pu++) if (Math.abs(Number(_1pv.clips[_1pu].start.ticks) - _1ps) < _1pr / 2) _1pp = _1pv.clips[_1pu]; if (!_1pp) return "ERR:Phrase non posée.";
_1pp.end = rtT(_1pt); if (Math.abs(Number(_1pp.end.ticks) - _1pt) > _1pr / 2) { _1pp.remove(false, false); return "ERR:Longueur refusée par Premiere."; } _1pp.name = _1po.nom; return "OK";
} catch (_1q0) { try { if (_1pp) _1pp.remove(false, false); } catch (_1q1) {} return "ERR:" + _1q0.toString() + " (ligne " + _1q0.line + ")"; }
}
function stEnleve(_1q2) { try { var _1q3 = app.project.activeSequence, _1q4, _1q5; if (!_1q3) return "ERR:Ouvre une séquence d'abord."; _1q4 = stPoses(_1q3, _1q2); for (_1q5 = 0; _1q5 < _1q4.length; _1q5++) _1q4[_1q5].c.remove(false, false); return "OK:" + _1q4.length; } catch (_1q6) { return "ERR:" + _1q6.toString(); } }
function mirInfo() {
try {
var _1q7 = [], _1q8 = ""; try { _1q8 = new File(rtChemin(app.project.path)).parent.fsName; } catch (_1qa) {}
function _1q9(_1qb) { for (var _1qc = 0; _1qc < _1qb.children.numItems; _1qc++) { var _1qd = _1qb.children[_1qc]; if (_1qd.type === 2) _1q9(_1qd); else if (_1qd.type === 1) try { var _1qe = _1qd.getMediaPath(); if (_1qe && _1q7.length < 5000) _1q7.push(rtChemin(_1qe)); } catch (_1qf) {} } }
_1q9(app.project.rootItem); return rtJson({ dossier: _1q8, medias: _1q7 });
} catch (_1qg) { return rtJson({ err: _1qg.toString() }); }
}
function mirImporte(_1qh) {
try {
var _1qi = app.project.rootItem, _1qj = null, _1qk, _1ql = {}, _1qm = null, _1qn = app.project.sequences, _1qo = 0; for (_1qk = 0; _1qk < _1qn.numSequences; _1qk++) _1ql[_1qn[_1qk].sequenceID] = 1;
for (_1qk = 0; _1qk < _1qi.children.numItems; _1qk++) if (_1qi.children[_1qk].name === "MIROIR" && _1qi.children[_1qk].type === 2) _1qj = _1qi.children[_1qk]; if (!_1qj) _1qj = _1qi.createBin("MIROIR");
app.project.importFiles([new File(_1qh).fsName], true, _1qj, false); _1qn = app.project.sequences; for (_1qk = 0; _1qk < _1qn.numSequences; _1qk++) if (!_1ql[_1qn[_1qk].sequenceID]) _1qm = _1qn[_1qk];
if (!_1qm) return "ERR:Premiere n'a pas créé la séquence."; app.project.openSequence(_1qm.sequenceID); var _1qp = 0, _1qq, _1qr;
for (_1qq = 0; _1qq < _1qm.videoTracks.numTracks; _1qq++) for (_1qr = 0; _1qr < _1qm.videoTracks[_1qq].clips.numItems; _1qr++) { _1qp++; try { if (_1qm.videoTracks[_1qq].clips[_1qr].projectItem.isOffline()) _1qo++; } catch (_1qs) {} }
return "OK:" + _1qp + "/" + _1qo + "/" + _1qm.name;
} catch (_1qt) { return "ERR:" + _1qt.toString() + " (ligne " + _1qt.line + ")"; }
}
function mirDuree(_1qu) { var _1qv; try { _1qv = /"Column\.Intrinsic\.MediaDuration"[^}]*?"ColumnValue":"(\d+)"/.exec(String(_1qu.getProjectColumnsMetadata())); } catch (_1qw) {} return _1qv ? Number(_1qv[1]) / RT_TICKS : 0; }
function mirFilm(_1qx) { return /\.(mp4|mov|m4v|mxf|mts|m2ts|avi|braw|r3d|webm|mpg|mpeg|3gp|insv)$/i.test(_1qx); }
function mirSequence(_1qy) {
try {
var _1qz = app.project.activeSequence, _1r0 = [], _1r1 = [], _1r2 = [], _1r3 = [], _1r4 = { effets: 0, textes: 0, images: 0, sequences: 0, absents: 0, inverses: 0 }, _1r5 = {}, _1r6 = {}, _1r7 = {}, _1r8, _1r9, _1ra, _1rb, _1rc, _1rd = [], _1re = 0; if (!_1qz) return "ERR:Ouvre d'abord une séquence.";
function _1rf(_1rh, _1ri) {
var _1rj = rtChemin(_1ri).toLowerCase(), _1rk, _1rl, _1rm = 1; if (_1r6[_1rj] !== undefined) return _1r6[_1rj]; _1rk = rtChemin(_1ri).replace(/\\/g, "/").split("/"); _1rl = _1rk[_1rk.length - 1].replace(/\.[^.]*$/, "").replace(/[\/\\:*?"<>|#%&]/g, "_"); _1rb = _1rl; while (_1r7[_1rb.toLowerCase()]) _1rb = _1rl + " (" + (++_1rm) + ")"; _1r7[_1rb.toLowerCase()] = 1;
_1r1.push({ nom: _1rb, chemin: rtChemin(_1ri), id: String(_1rh.nodeId), duree: mirDuree(_1rh), dossier: _1rk.length > 1 ? _1rk[_1rk.length - 2] : "" }); return _1r6[_1rj] = _1r1.length - 1;
}
for (_1r8 = 0; _1r8 < _1qz.videoTracks.numTracks; _1r8++) for (_1r9 = 0; _1r9 < _1qz.videoTracks[_1r8].clips.numItems; _1r9++) {
_1ra = _1qz.videoTracks[_1r8].clips[_1r9]; if (lumEst(_1ra) || poEst(_1ra) || d3Est(_1ra) || rtEstRed(_1ra) || rtAdj(_1ra)) { _1r4.effets++; continue; } try { if (_1ra.projectItem && _1ra.projectItem.isSequence()) { _1r4.sequences++; continue; } } catch (_1rn) {}
_1rc = expMedia(_1ra); if (!_1rc) { if (expTexte(_1ra)) _1r4.textes++; else _1r4.images++; continue; } if (!mirFilm(_1rc)) { _1r4.images++; continue; } try { if (_1ra.projectItem.isOffline()) { _1r4.absents++; continue; } } catch (_1ro) {}
var _1rg = 1; try { _1rg = Math.abs(Number(_1ra.getSpeed())) || 1; if (_1ra.isSpeedReversed()) _1r4.inverses++; } catch (_1rp) {}
_1r2.push({ m: _1rf(_1ra.projectItem, _1rc), p: _1r8 + 1, d: _1ra.start.seconds, f: _1ra.end.seconds, e: _1ra.inPoint.seconds * _1rg, v: Math.round(_1rg * 10000) / 100, x: rtOff(_1ra) || _1qz.videoTracks[_1r8].isMuted() ? 1 : 0 });
}
if (_1qy) (function _1rq(_1rr) { for (var _1rs = 0; _1rs < _1rr.children.numItems; _1rs++) { var _1rt = _1rr.children[_1rs], _1ru; if (_1rt.type === 2) { _1rq(_1rt); continue; } if (_1rt.type !== 1) continue; try { if (_1rt.isSequence() || _1rt.isOffline()) continue; _1ru = _1rt.getMediaPath(); if (_1ru && mirFilm(_1ru) && !/[\/\\](OVERLAYS RED|POUSSIERE RED|PROXIES|PROXY|OBJETS 3D RED)[\/\\]/i.test(_1ru) && !/^RED /.test(_1rr.name) && _1r1.length < 400) _1rf(_1rt, _1ru); } catch (_1rv) {} } })(app.project.rootItem);
for (_1r8 = 0; _1r8 < _1qz.audioTracks.numTracks; _1r8++) if (!_1qz.audioTracks[_1r8].isMuted()) for (_1r9 = 0; _1r9 < _1qz.audioTracks[_1r8].clips.numItems; _1r9++) { _1ra = _1qz.audioTracks[_1r8].clips[_1r9]; if (rtOff(_1ra)) continue; _1rc = expMedia(_1ra); if (_1rc && !mirFilm(_1rc) && _1ra.start.seconds < .001 && _1ra.inPoint.seconds < .001) { _1rc = rtChemin(_1rc); for (_1rb = 0; _1rb < _1rd.length; _1rb++) if (_1rd[_1rb] === _1rc) break; if (_1rb === _1rd.length) _1rd.push(_1rc); } else _1re++; }
try { _1rc = _1qz.markers.getFirstMarker(); while (_1rc && _1r3.length < 3000) { _1r3.push([_1rc.start.seconds, _1rc.name]); _1rc = _1qz.markers.getNextMarker(_1rc); } } catch (_1rw) {}
return rtJson({ id: _1qz.sequenceID, projet: String(app.project.name).replace(/\.prproj$/i, ""), nom: _1qz.name, w: Number(_1qz.frameSizeHorizontal), h: Number(_1qz.frameSizeVertical), fps: RT_TICKS / Number(_1qz.timebase), fin: Number(_1qz.end) / RT_TICKS, M: _1r1, C: _1r2, K: _1r3, X: _1r4, musique: _1rd.length === 1 && !_1re ? _1rd[0] : "" });
} catch (_1rx) { return "ERR:" + _1rx.toString() + " (ligne " + _1rx.line + ")"; }
}
function mirPresets(_1ry) {
var _1rz = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""), _1s0 = [_1rz + "/MediaIO", _1rz + "/Contents/MediaIO", _1rz.replace(/\/[^\/]*$/, "") + "/MediaIO", _1rz.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"], _1s1, _1s2, _1s3; for (_1s2 = 0; _1s2 < _1ry.length; _1s2++) for (_1s1 = 0; _1s1 < _1s0.length; _1s1++) { _1s3 = new File(_1s0[_1s1] + "/systempresets/" + _1ry[_1s2]); if (_1s3.exists) return _1s3; } return null;
}
function mirSon(_1s4, _1s5) {
var _1s6 = app.project.activeSequence, _1s7 = mirPresets(["3F3F3F3F_57415645/Waveform Audio 48kHz 16-bit.epr"]), _1s8, _1s9; if (!_1s6 || _1s6.sequenceID !== _1s4) return "ERR:La séquence a changé, recommence."; if (!_1s7) return "ERR:Réglage du son introuvable dans ce Premiere.";
try { _1s9 = new File(_1s5); _1s8 = _1s6.exportAsMediaDirect(_1s9.fsName, _1s7.fsName, 0); _1s9 = new File(_1s9.fsName); return _1s9.exists && _1s9.length > 1000 ? "OK:" + _1s9.length : "ERR:Le son n'est pas sorti (" + _1s8 + ")."; } catch (_1sa) { return "ERR:" + _1sa.toString(); }
}
function mirTailles(_1sb) { var _1sc = [], _1sd, _1se; for (_1sd = 0; _1sd < _1sb.length; _1sd++) { _1se = new File(_1sb[_1sd]); _1sc.push(_1se.exists ? _1se.length : 0); } return rtJson(_1sc); }
function mirRange(_1sf, _1sg) { try { var _1sh = new File(_1sf), _1si = new File(_1sg), _1sj = _1sh.length; if (_1si.exists) _1si.remove(); if (!_1sh.copy(_1si.fsName)) return "ERR:Copie vers ECHANGE-RED impossible : " + _1sh.error; _1si = new File(_1si.fsName); if (_1si.length !== _1sj) return "ERR:Copie incomplète : disque plein ?"; _1sh.remove(); return "OK"; } catch (_1sk) { return "ERR:" + _1sk.toString(); } }
function mirCopie(_1sl, _1sm, _1sn) {
var _1so = app.project.activeSequence, _1sp = null, _1sq = null, _1sr, _1ss = {}, _1st = app.project.sequences, _1su = "ERR:Copie impossible.", _1sv, _1sw, _1sx, _1sy, _1sz, _1t0, _1t1, _1t2, _1t3, _1t4 = false; if (!_1so || _1so.sequenceID !== _1sl) return "ERR:La séquence a changé, recommence.";
(function _1t6(_1t7) { for (var _1t8 = 0; _1t8 < _1t7.children.numItems && !_1sp; _1t8++) { var _1t9 = _1t7.children[_1t8]; if (_1t9.type === 2) _1t6(_1t9); else if (String(_1t9.nodeId) === _1sm) _1sp = _1t9; } })(app.project.rootItem); if (!_1sp) return "ERR:Rush introuvable dans le projet.";
try {
_1t2 = _1sp.getInPoint(); _1t3 = _1sp.getOutPoint(); _1sy = mirDuree(_1sp); if (_1sy && (_1t2.seconds > .001 || _1t3.seconds < _1sy - .05)) { _1t4 = true; _1sp.clearInPoint(); _1sp.clearOutPoint(); }
for (_1sr = 0; _1sr < _1st.numSequences; _1sr++) _1ss[_1st[_1sr].sequenceID] = 1; app.project.createNewSequenceFromClips("RED_TMP", [_1sp], app.project.rootItem); _1st = app.project.sequences; for (_1sr = 0; _1sr < _1st.numSequences; _1sr++) if (!_1ss[_1st[_1sr].sequenceID]) _1sq = _1st[_1sr]; if (!_1sq) throw new Error("séquence provisoire non créée");
_1t0 = Number(_1sq.frameSizeHorizontal); _1t1 = Number(_1sq.frameSizeVertical); _1sz = Math.min(1, 432 / Math.min(_1t0, _1t1)); _1sw = mirPresets(["4E49434B_48323634/High Quality 720 HD.epr", "4E49434B_48323634/YouTube 720p HD.epr", "4E49434B_48323634/Vimeo 720p HD.epr"]); if (!_1sw) throw new Error("réglage de base introuvable dans ce Premiere");
_1sw.encoding = "UTF-8"; _1sw.open("r"); _1sx = _1sw.read(); _1sw.close();
function _1t5(_1ta, _1tb) { var _1tc = _1sx.indexOf(">" + _1ta + "<"), _1td = _1sx.lastIndexOf("<ExporterParam ", _1tc), _1te = _1sx.indexOf("</ExporterParam>", _1tc), _1tf = _1tc < 0 ? -1 : _1sx.indexOf("<ParamValue>", _1td); if (_1tf < 0 || _1tf > _1te) throw new Error("réglage " + _1ta); _1sx = _1sx.substring(0, _1tf + 12) + _1tb + _1sx.substring(_1sx.indexOf("</ParamValue>", _1tf)); }
_1t5("ADBEVideoWidth", Math.round(_1t0 * _1sz / 2) * 2); _1t5("ADBEVideoHeight", Math.round(_1t1 * _1sz / 2) * 2); _1t5("ADBEVideoFPS", String(_1sq.timebase)); _1t5("ADBEVideoTargetBitrate", "2."); try { _1t5("ADBEVideoMaxBitrate", "3."); } catch (_1tg) {}
_1sy = new File(Folder.temp.fsName + "/red-miroir-copie.epr"); _1sy.encoding = "UTF-8"; _1sy.open("w"); _1sy.write(_1sx); _1sy.close(); _1sv = new File(_1sn); if (_1sv.exists) _1sv.remove();
_1su = _1sq.exportAsMediaDirect(_1sv.fsName, _1sy.fsName, 0); _1sv = new File(_1sv.fsName); _1su = _1sv.exists && _1sv.length > 1000 ? "OK:" + rtJson({ o: _1sv.length, w: _1t0, h: _1t1, fps: RT_TICKS / Number(_1sq.timebase), son: _1sq.audioTracks.numTracks && _1sq.audioTracks[0].clips.numItems ? 1 : 0 }) : "ERR:Export refusé par Premiere (" + _1su + ").";
} catch (_1th) { _1su = "ERR:" + _1th.toString() + " (ligne " + _1th.line + ")"; }
try { if (_1sq) app.project.deleteSequence(_1sq); } catch (_1ti) {} try { if (_1t4) { _1sp.setInPoint(_1t2.seconds, 4); _1sp.setOutPoint(_1t3.seconds, 4); } } catch (_1tj) {} try { app.project.openSequence(_1sl); } catch (_1tk) {}
return _1su;
}
var SIL_NOM = "SILHOUETTE · ";
function silChoisi(_1tl) {
var _1tm = Number(_1tl.getPlayerPosition().ticks), _1tn, _1to, _1tp, _1tq = [], _1tr = []; for (_1tn = 0; _1tn < _1tl.videoTracks.numTracks; _1tn++) for (_1to = 0; _1to < _1tl.videoTracks[_1tn].clips.numItems; _1to++) { _1tp = _1tl.videoTracks[_1tn].clips[_1to]; if (Number(_1tp.start.ticks) > _1tm || Number(_1tp.end.ticks) <= _1tm || !coFilme(_1tp)) continue; _1tq.push({ c: _1tp, p: _1tn }); if (_1tp.isSelected()) _1tr.push({ c: _1tp, p: _1tn }); }
if (_1tr.length === 1 && _1tr[0].p > 0) return _1tr[0]; return _1tq.length > 1 ? _1tq[_1tq.length - 1] : null;
}
function silLa(_1ts, _1tt) { var _1tu = rtParNom(_1ts, [SIL_NOM]), _1tv, _1tw = []; for (_1tv = 0; _1tv < _1tu.length; _1tv++) if (Number(_1tu[_1tv].c.start.ticks) <= _1tt && Number(_1tu[_1tv].c.end.ticks) > _1tt) _1tw.push(_1tu[_1tv].c); return _1tw; }
function silEnleve() { try { var _1tx = app.project.activeSequence, _1ty, _1tz; if (!_1tx) return "ERR:Ouvre une séquence d'abord."; _1ty = silLa(_1tx, Number(_1tx.getPlayerPosition().ticks)); for (_1tz = _1ty.length - 1; _1tz >= 0; _1tz--) _1ty[_1tz].remove(false, false); return "OK:" + _1ty.length; } catch (_1u0) { return "ERR:" + _1u0.toString(); } }
function silDecoupe(_1u1, _1u2) {
var _1u3 = "", _1u4, _1u5 = app.project.rootItem, _1u6 = null, _1u7, _1u8, _1u9 = [], _1ua = [], _1ub = Number(_1u1.getInPoint()), _1uc = Number(_1u1.getOutPoint()), _1ud; try { _1u3 = String(_1u2.c.nodeId); } catch (_1ue) {}
_1u4 = "RED DECOUPE " + _1u3 + " " + Math.round(_1u2.c.start.seconds * 100) + "-" + Math.round(_1u2.c.end.seconds * 100);
for (_1u7 = 0; _1u7 < _1u5.children.numItems; _1u7++) if (_1u5.children[_1u7].name === "RED SILHOUETTES" && _1u5.children[_1u7].type === 2) _1u6 = _1u5.children[_1u7]; if (!_1u6) _1u6 = _1u5.createBin("RED SILHOUETTES");
try {
for (_1u8 = 0; _1u8 < _1u1.videoTracks.numTracks; _1u8++) { _1u9.push(_1u1.videoTracks[_1u8].isTargeted()); _1u1.videoTracks[_1u8].setTargeted(_1u8 === _1u2.p, true); } for (_1u8 = 0; _1u8 < _1u1.audioTracks.numTracks; _1u8++) { _1ua.push(_1u1.audioTracks[_1u8].isTargeted()); _1u1.audioTracks[_1u8].setTargeted(false, true); }
_1u1.setInPoint(rtPile(_1u2.c.start.seconds)); _1u1.setOutPoint(rtPile(_1u2.c.end.seconds)); _1ud = _1u1.createSubsequence(false);
} finally {
for (_1u8 = 0; _1u8 < _1u9.length; _1u8++) _1u1.videoTracks[_1u8].setTargeted(_1u9[_1u8], true); for (_1u8 = 0; _1u8 < _1ua.length; _1u8++) _1u1.audioTracks[_1u8].setTargeted(_1ua[_1u8], true); _1u1.setInPoint(_1ub > 0 ? rtPile(_1ub) : _1ub); _1u1.setOutPoint(_1uc > 0 ? rtPile(_1uc) : _1uc);
}
if (_1ud) for (_1u8 = 0; _1u8 < _1ud.videoTracks.numTracks; _1u8++) if (_1ud.videoTracks[_1u8].clips.numItems && _1ud.videoTracks[_1u8].isMuted()) _1ud.videoTracks[_1u8].setMute(0);
if (!_1ud || !_1ud.projectItem) throw new Error("Premiere n'a pas pu isoler le plan découpé"); _1ud.name = _1u4; try { _1ud.projectItem.moveBin(_1u6); } catch (_1uf) {} return _1ud.projectItem;
}
function silPistes(_1ug, _1uh, _1ui, _1uj) {
var _1uk = Number(_1ug.timebase), _1ul, _1um, _1un, _1uo = _1ug.videoTracks.numTracks > _1uh + 3, _1up = _1ug.videoTracks.numTracks;
for (_1ul = _1uh + 1; _1uo && _1ul <= _1uh + 3; _1ul++) { if (_1ug.videoTracks[_1ul].isLocked() || _1ug.videoTracks[_1ul].isMuted()) _1uo = false; _1un = _1ug.videoTracks[_1ul].clips; for (_1um = 0; _1uo && _1um < _1un.numItems; _1um++) if (Number(_1un[_1um].start.ticks) < _1uj - _1uk / 2 && Number(_1un[_1um].end.ticks) > _1ui + _1uk / 2) _1uo = false; }
if (!_1uo) { app.enableQE(); qe.project.getActiveSequence().addTracks(3, _1uh + 1, 0); if (_1ug.videoTracks.numTracks !== _1up + 3) return null; for (_1ul = _1uh + 1; _1ul <= _1uh + 3; _1ul++) if (_1ug.videoTracks[_1ul].clips.numItems) return null; }
return [_1uh + 1, _1uh + 2, _1uh + 3];
}
function silSons(_1uq, _1ur, _1us) {
var _1ut, _1uu, _1uv; for (_1ut = 0; _1ut < _1us.length; _1ut++) _1ur.getAudioTrackAt(_1ut).setLock(_1us[_1ut]);
for (_1ut = _1uq.audioTracks.numTracks - 1; _1ut >= _1us.length; _1ut--) { _1uv = _1uq.audioTracks[_1ut].clips; for (_1uu = _1uv.numItems - 1; _1uu >= 0; _1uu--) if (_1uv[_1uu].name.indexOf("RED DECOUPE") === 0 || _1uv[_1uu].name.indexOf(SIL_NOM) === 0) _1uv[_1uu].remove(false, false); if (!_1uv.numItems) _1ur.removeAudioTrack(_1ut); }
}
function silPose(_1uw) {
var _1ux = [], _1uy = app.project.activeSequence, _1uz, _1v0, _1v1, _1v2, _1v3, _1v4, _1v5, _1v6, _1v7, _1v8, _1v9, _1va, _1vb, _1vc = [], _1vd, _1ve = 0;
try {
if (!_1uy || _1uy.sequenceID !== _1uw.id) return "ERR:La séquence a changé."; _1uz = Number(_1uy.timebase); _1v0 = Number(_1uy.getPlayerPosition().ticks); _1v0 = Math.round(_1v0 / _1uz) * _1uz; _1v1 = silChoisi(_1uy); if (!_1v1) return "ERR:plan";
if (!coEffet(["Teinte", "Tint"]) || !coEffet(["Flou accéléré", "Fast Blur"])) return "ERR:Effet Teinte ou Flou accéléré absent de ce Premiere.";
_1v9 = _1v0; _1va = Math.min(_1v9 + _1uw.n * _1uz, Number(_1v1.c.end.ticks)); _1v8 = Math.round((_1va - _1v9) / _1uz); if (_1v8 < 3) return "ERR:Trop près de la fin du plan découpé : recule un peu la tête de lecture."; _1vb = (_1v9 - Number(_1v1.c.start.ticks)) / RT_TICKS;
_1v3 = silLa(_1uy, _1v0); _1v2 = silDecoupe(_1uy, _1v1); for (_1v5 = _1v3.length - 1; _1v5 >= 0; _1v5--) _1v3[_1v5].remove(false, false);
_1v4 = silPistes(_1uy, _1v1.p, _1v9, _1va); if (!_1v4) throw new Error("Ajoute 3 pistes vidéo juste au-dessus du plan découpé.");
app.enableQE(); _1vd = qe.project.getActiveSequence(); for (_1v5 = 0; _1v5 < _1uy.audioTracks.numTracks; _1v5++) { _1vc.push(_1uy.audioTracks[_1v5].isLocked()); _1vd.getAudioTrackAt(_1v5).setLock(true); }
for (_1v6 = 0; _1v6 < 3; _1v6++) {
_1v2.setInPoint(_1vb + .25 * _1uz / RT_TICKS, 4); _1v2.setOutPoint(_1vb + (_1v8 - .25) * _1uz / RT_TICKS, 4); var _1vf = _1uy.videoTracks[_1v4[_1v6]]; _1vf.overwriteClip(_1v2, rtT(_1v9)); _1v7 = null; for (_1v5 = 0; _1v5 < _1vf.clips.numItems; _1v5++) if (Math.abs(Number(_1vf.clips[_1v5].start.ticks) - _1v9) < _1uz / 2) _1v7 = _1vf.clips[_1v5]; if (!_1v7) throw new Error("Calque non posé."); _1ux.push(_1v7);
_1v7.end = rtT(_1va); _1v7.name = SIL_NOM + ["lueur", "lumière", "personne"][_1v6]; if (_1v6 === 2) continue;
var _1vg = coPoseFx(_1v7, _1v4[_1v6], coEffet(["Teinte", "Tint"])), _1vh = _1v6 ? _1uw.sil : _1uw.halo; if (!_1vg) throw new Error("Teinte non posée."); _1vg.properties[0].setColorValue(255, _1vh[0], _1vh[1], _1vh[2], false); _1vg.properties[1].setColorValue(255, _1vh[0], _1vh[1], _1vh[2], false); _1vg.properties[2].setValue(100, false);
_1vg = coPoseFx(_1v7, _1v4[_1v6], coEffet(["Flou accéléré", "Fast Blur"])); if (!_1vg) throw new Error("Flou non posé."); _1vg.properties[0].setValue((_1v6 ? 5 : 95) * _1uw.ech, false); _1vg.properties[2].setValue(false, false);
_1v7.components[0].properties[1].setValue(22, false); var _1vi = _1v7.components[1].properties[0], _1vj = _1v7.components[0].properties[0], _1vk, _1vl; _1vi.setTimeVarying(true); _1vj.setTimeVarying(true);
for (_1vl = 0; _1vl < _1v8; _1vl++) { _1vk = new Time(); _1vk.seconds = _1v7.inPoint.seconds + _1vl * _1uz / RT_TICKS; _1vi.addKey(_1vk); _1vi.setValueAtKey(_1vk, [.5 + _1uw.X[_1vl], .5], false); _1vj.addKey(_1vk); _1vj.setValueAtKey(_1vk, _1uw.O[_1vl], _1v6 === 1 && _1vl === _1v8 - 1); }
}
silSons(_1uy, _1vd, _1vc);
return "OK:" + (_1v4[2] + 1) + "/" + _1v8 + "/" + _1v1.c.name;
} catch (_1vm) { for (_1v5 = _1ux.length - 1; _1v5 >= 0; _1v5--) try { _1ux[_1v5].remove(false, false); } catch (_1vn) {} if (_1vd) try { silSons(_1uy, _1vd, _1vc); } catch (_1vo) {} return "ERR:" + _1vm.toString() + " (ligne " + _1vm.line + ")"; }
}
function expInfo() {
try {
var _1vp = app.project.activeSequence, _1vq = "", _1vr, _1vs, _1vt; if (!_1vp) return "ERR:Ouvre d'abord une séquence."; try { _1vt = new File(rtChemin(app.project.path)); if (_1vt.exists) _1vq = _1vt.parent.fsName; } catch (_1vu) {}
_1vr = Number(_1vp.getInPoint()); _1vs = Number(_1vp.getOutPoint()); _1vt = Number(_1vp.end) / RT_TICKS; if (!(_1vr >= 0)) _1vr = 0; if (!(_1vs > _1vr) || _1vs > _1vt) _1vs = _1vt;
return rtJson({ id: _1vp.sequenceID, nom: _1vp.name, w: Number(_1vp.frameSizeHorizontal), h: Number(_1vp.frameSizeVertical), fps: RT_TICKS / Number(_1vp.timebase), fin: _1vt, entree: _1vr, sortie: _1vs, dossier: _1vq });
} catch (_1vv) { return "ERR:" + _1vv.toString() + " (ligne " + _1vv.line + ")"; }
}
function expTexte(_1vw) { var _1vx; try { if (_1vw.getMGTComponent && _1vw.getMGTComponent()) return true; } catch (_1vy) {} for (_1vx = 0; _1vx < _1vw.components.numItems; _1vx++) if (/ADBE (Text|Type|Capsule|Title)/.test(_1vw.components[_1vx].matchName)) return true; return false; }
function expMedia(_1vz) { try { return _1vz.projectItem && _1vz.projectItem.getMediaPath() || ""; } catch (_1w0) { return ""; } }
function expControle(_1w1, _1w2) {
try {
var _1w3 = app.project.activeSequence, _1w4, _1w5, _1w6, _1w7 = [], _1w8 = [], _1w9 = [], _1wa, _1wb, _1wc, _1wd, _1we, _1wf, _1wg, _1wh, _1wi = 0, _1wj; if (!_1w3) return "ERR:Ouvre d'abord une séquence."; _1w4 = Number(_1w3.timebase); _1w5 = Math.round(_1w1 * RT_TICKS); _1w6 = Math.round(_1w2 * RT_TICKS);
for (_1wa = 0; _1wa < _1w3.videoTracks.numTracks; _1wa++) {
_1wh = _1w3.videoTracks[_1wa]; if (_1wh.isMuted()) { for (_1wb = 0, _1wj = 0; _1wb < _1wh.clips.numItems; _1wb++) if (Number(_1wh.clips[_1wb].end.ticks) > _1w5 && Number(_1wh.clips[_1wb].start.ticks) < _1w6) _1wj++; if (_1wj) _1w7.push(["piste", String(_1w5), _1wj, "V" + (_1wa + 1)]); continue; }
for (_1wb = 0; _1wb < _1wh.clips.numItems; _1wb++) {
_1wc = _1wh.clips[_1wb]; _1wd = Number(_1wc.start.ticks); _1we = Number(_1wc.end.ticks); if (_1we <= _1w5 || _1wd >= _1w6) continue; _1wg = Math.max(_1wd, _1w5);
if (rtOff(_1wc)) { _1w7.push(["eteint", String(_1wg), Math.round((_1we - _1wd) / _1w4), _1wc.name]); continue; }
if (rtAdj(_1wc)) continue; _1wf = expMedia(_1wc); if (_1wf) try { if (_1wc.projectItem.isOffline()) _1w7.push(["absent", String(_1wg), Math.round((_1we - _1wd) / _1w4), _1wc.name]); } catch (_1wl) {}
if (lumEst(_1wc) || poEst(_1wc) || d3Est(_1wc)) continue; if (!_1wf && expTexte(_1wc)) { _1w9.push([_1wd, _1we, _1wc.name]); continue; }
_1w8.push([_1wd, _1we]); if (_1we - _1wd < _1w4 * 2.5) _1w7.push(["court", String(_1wg), Math.round((_1we - _1wd) / _1w4), _1wc.name]);
}
}
for (_1wa = 0; _1wa < _1w3.audioTracks.numTracks; _1wa++) { if (_1w3.audioTracks[_1wa].isMuted()) continue; for (_1wb = 0; _1wb < _1w3.audioTracks[_1wa].clips.numItems; _1wb++) { _1wc = _1w3.audioTracks[_1wa].clips[_1wb]; if (rtOff(_1wc)) continue; _1wd = Number(_1wc.start.ticks); _1we = Number(_1wc.end.ticks); if (_1we <= _1w5 || _1wd >= _1w6) continue; _1wi = Math.max(_1wi, _1we); _1wf = expMedia(_1wc); if (_1wf) try { if (_1wc.projectItem.isOffline()) _1w7.push(["absent", String(Math.max(_1wd, _1w5)), Math.round((_1we - _1wd) / _1w4), _1wc.name]); } catch (_1wm) {} } }
function _1wk(_1wn, _1wo) { return _1wn[0] - _1wo[0]; }
_1w8.sort(_1wk); for (_1wb = 0, _1wf = _1w5; _1wb <= _1w8.length; _1wb++) { _1wd = _1wb < _1w8.length ? _1w8[_1wb][0] : _1w6; if (_1wd - _1wf > _1w4 * .5) _1w7.push(["vide", String(_1wf), Math.round((_1wd - _1wf) / _1w4), ""]); if (_1wb < _1w8.length) _1wf = Math.max(_1wf, _1w8[_1wb][1]); }
_1w9.sort(_1wk); for (_1wb = 1, _1wc = _1w9[0]; _1wb < _1w9.length; _1wb++) { _1we = Math.min(_1wc[1], _1w9[_1wb][1]); if (_1we - _1w9[_1wb][0] > _1w4 * .5) _1w7.push(["textes", String(Math.max(_1w9[_1wb][0], _1w5)), Math.round((_1we - _1w9[_1wb][0]) / _1w4), _1w9[_1wb][2]]); if (_1w9[_1wb][1] > _1wc[1]) _1wc = _1w9[_1wb]; }
if (!_1wi) _1w7.push(["muet", String(_1w5), 0, ""]); else if (_1w6 - _1wi > RT_TICKS) _1w7.push(["finson", String(_1wi), Math.round((_1w6 - _1wi) / _1w4), ""]);
_1w7.sort(function (_1wp, _1wq) { return Number(_1wp[1]) - Number(_1wq[1]); }); return rtJson({ id: _1w3.sequenceID, im: _1w4, L: _1w7 });
} catch (_1wr) { return "ERR:" + _1wr.toString() + " (ligne " + _1wr.line + ")"; }
}
function expReglage(_1ws, _1wt) {
var _1wu = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""), _1wv = [_1wu + "/MediaIO", _1wu + "/Contents/MediaIO", _1wu.replace(/\/[^\/]*$/, "") + "/MediaIO", _1wu.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"], _1ww = _1ws.master ? ["3F3F3F3F_4D6F6F56/Apple ProRes 422 HQ.epr"] : ["4E49434B_48323634/YouTube 2160p 4K.epr", "4E49434B_48323634/High Quality 2160 4K.epr", "4E49434B_48323634/Vimeo 2160p 4k.epr"], _1wx, _1wy, _1wz = null, _1x0, _1x1;
function _1x2(_1x3, _1x4) { var _1x5 = _1x0.indexOf(">" + _1x3 + "<"), _1x6 = _1x0.lastIndexOf("<ExporterParam ", _1x5), _1x7 = _1x0.indexOf("</ExporterParam>", _1x5), _1x8 = _1x5 < 0 ? -1 : _1x0.indexOf("<ParamValue>", _1x6); if (_1x8 < 0 || _1x8 > _1x7) throw new Error("réglage " + _1x3); _1x0 = _1x0.substring(0, _1x8 + 12) + _1x4 + _1x0.substring(_1x0.indexOf("</ParamValue>", _1x8)); }
for (_1wy = 0; _1wy < _1ww.length && !_1wz; _1wy++) for (_1wx = 0; _1wx < _1wv.length && !_1wz; _1wx++) { _1x1 = new File(_1wv[_1wx] + "/systempresets/" + _1ww[_1wy]); if (_1x1.exists) _1wz = _1x1; }
if (!_1wz) throw new Error("réglage de base introuvable dans ce Premiere");
_1wz.encoding = "UTF-8"; _1wz.open("r"); _1x0 = _1wz.read(); _1wz.close(); _1x2("ADBEVideoWidth", _1ws.w); _1x2("ADBEVideoHeight", _1ws.h); _1x2("ADBEVideoFPS", String(_1wt.timebase));
if (!_1ws.master) { _1x2("ADBEVideoBitrateEncoding", 1); _1x2("ADBEVideoTargetBitrate", _1ws.debit + "."); _1x2("ADBEVideoMaxBitrate", Math.round(_1ws.debit * 1.35) + "."); }
_1x0 = _1x0.replace("<UseMaximumRenderQuality>false<", "<UseMaximumRenderQuality>true<");
_1x1 = new File(Folder.temp.fsName + "/red-export-" + (_1ws.master ? "master" : _1ws.debit) + "-" + _1ws.w + "x" + _1ws.h + ".epr"); _1x1.encoding = "UTF-8"; _1x1.open("w"); _1x1.write(_1x0); _1x1.close(); if (!_1x1.exists || _1x1.length < 1000) throw new Error("réglage non écrit"); return _1x1.fsName;
}
function expFait(_1x9) {
try {
var _1xa = app.project.activeSequence, _1xb, _1xc, _1xd, _1xe = 1, _1xf = _1x9.master ? ".mov" : ".mp4", _1xg; if (!_1xa || _1xa.sequenceID !== _1x9.id) return "ERR:La séquence a changé, recommence.";
_1xc = new Folder(_1x9.dossier); if (!_1xc.exists && !_1xc.create()) return "ERR:Dossier impossible à créer : " + _1x9.dossier; _1xb = expReglage(_1x9, _1xa);
do { _1xd = new File(_1xc.fsName + "/" + _1x9.nom + (_1xe > 1 ? " " + _1xe : "") + _1xf); _1xe++; } while (_1xd.exists);
_1xg = _1xa.exportAsMediaDirect(_1xd.fsName, _1xb, _1x9.entre ? 1 : 0); _1xd = new File(_1xd.fsName); if (!_1xd.exists || _1xd.length < 1000) return "ERR:Export arrêté ou refusé par Premiere (" + _1xg + ").";
return "OK:" + _1xd.length + "|" + _1xd.fsName;
} catch (_1xh) { return "ERR:" + _1xh.toString() + " (ligne " + _1xh.line + ")"; }
}
function expOuvre(_1xi) { try { return new Folder(_1xi).execute() ? "OK" : "ERR"; } catch (_1xj) { return "ERR:" + _1xj.toString(); } }
function macInfos() {
try {
var _1xk = app.project.activeSequence, _1xl = [], _1xm = [], _1xn, _1xo, _1xp, _1xq, _1xr, _1xs, _1xt; if (!_1xk) return "ERR:Ouvre d'abord une séquence.";
for (_1xr = 0; _1xr < 2; _1xr++) { _1xq = _1xr ? _1xk.audioTracks : _1xk.videoTracks; for (_1xn = 0; _1xn < _1xq.numTracks; _1xn++) for (_1xo = 0; _1xo < _1xq[_1xn].clips.numItems; _1xo++) { if (_1xl.length >= 1500) break; _1xp = _1xq[_1xn].clips[_1xo]; _1xl.push([(_1xr ? "A" : "V") + (_1xn + 1), _1xp.name, Math.round(_1xp.start.seconds * 1000) / 1000, Math.round(_1xp.end.seconds * 1000) / 1000, Math.round(_1xp.inPoint.seconds * 1000) / 1000]); } }
try { _1xs = _1xk.markers.getFirstMarker(); _1xt = 0; while (_1xs && _1xt++ < 300) { _1xm.push([Math.round(_1xs.start.seconds * 1000) / 1000, _1xs.name, _1xs.comments]); _1xs = _1xk.markers.getNextMarker(_1xs); } } catch (_1xu) {}
return rtJson({ projet: app.project.name, sequence: _1xk.name, id: _1xk.sequenceID, l: Number(_1xk.frameSizeHorizontal), h: Number(_1xk.frameSizeVertical), fps: RT_TICKS / Number(_1xk.timebase), tete: _1xk.getPlayerPosition().seconds, fin: Number(_1xk.end) / RT_TICKS, entree: Number(_1xk.getInPoint()), sortie: Number(_1xk.getOutPoint()), plans: _1xl, marqueurs: _1xm });
} catch (_1xv) { return "ERR:" + _1xv.toString() + " (ligne " + _1xv.line + ")"; }
}
function macImage(_1xw, _1xx) {
var _1xy = app.project.activeSequence, _1xz, _1y0 = "OK"; if (!_1xy) return "ERR:Ouvre d'abord une séquence."; _1xz = _1xy.getPlayerPosition().ticks;
try { app.enableQE(); if (_1xw >= 0) _1xy.setPlayerPosition(String(Math.round(_1xw * RT_TICKS / Number(_1xy.timebase)) * Number(_1xy.timebase))); lumPhoto(_1xx, true); } catch (_1y1) { _1y0 = "ERR:" + _1y1.toString(); }
if (_1xw >= 0) _1xy.setPlayerPosition(_1xz);
return _1y0;
}
function macVideo(_1y2, _1y3, _1y4) {
var _1y5 = app.project.activeSequence, _1y6 = "ERR:Export impossible.", _1y7 = ["High Quality 720 HD.epr", "YouTube 720p HD.epr", "Vimeo 720p HD.epr", "02 - Match Source - Low bitrate.epr"], _1y8, _1y9, _1ya, _1yb = null, _1yc, _1yd, _1ye, _1yf; if (!_1y5) return "ERR:Ouvre d'abord une séquence.";
_1yf = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""); _1y8 = [_1yf + "/MediaIO", _1yf + "/Contents/MediaIO", _1yf.replace(/\/[^\/]*$/, "") + "/MediaIO", _1yf.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"];
for (_1y9 = 0; _1y9 < _1y8.length && !_1yb; _1y9++) for (_1ya = 0; _1ya < _1y7.length && !_1yb; _1ya++) { _1yc = new File(_1y8[_1y9] + "/systempresets/4E49434B_48323634/" + _1y7[_1ya]); if (_1yc.exists) _1yb = _1yc.fsName; }
if (!_1yb) return "ERR:Préréglage d'export introuvable (" + _1yf + ")";
_1yd = Number(_1y5.getInPoint()); _1ye = Number(_1y5.getOutPoint());
try { _1y5.setInPoint(rtPile(_1y2)); _1y5.setOutPoint(rtPile(_1y3)); _1yc = new File(_1y4); _1y6 = _1y5.exportAsMediaDirect(_1yc.fsName, _1yb, 1); _1y6 = _1yc.exists && _1yc.length > 1000 ? "OK" : "ERR:Premiere n'a pas exporté le passage : " + _1y6; } catch (_1yg) { _1y6 = "ERR:" + _1yg.toString(); }
try { _1y5.setInPoint(rtPile(_1yd)); _1y5.setOutPoint(rtPile(_1ye)); } catch (_1yh) {}
return _1y6;
}

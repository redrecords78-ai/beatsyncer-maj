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
function bsCaleSelection(_3w, _3x) {
try {
var _3y = parseFloat(_3w), _3z = app.project.activeSequence, _40, _41, _42, _43, _44, _45, _46, _47 = [], _48 = false;
if (isNaN(_3y)) return "ERR:bad_anchor";
if (!_3z) return "ERR:no_sequence";
var _49 = bsPlanCalage(_3z, _3y);
if (!_49) return "ERR:no_selection";
for (_40 = 0; _40 < _49.G.length; _40++) if (_49.G[_40].marque) _48 = true;
if (!_48) return "ERR:no_marked_selection";
for (_40 = 0; _40 < _49.G.length; _40++) {
_42 = _49.G[_40];
if (_3x && (_42.etat === "ok" || _42.etat === "rogne")) {
var _4a = []; for (_41 = 0; _41 < _42.membres.length; _41++) _4a.push([_42.membres[_41].start.seconds, _42.membres[_41].end.seconds]);
for (_41 = 0; _41 < _42.membres.length; _41++) {
_43 = _42.membres[_41]; _44 = _4a[_41][0]; _45 = _4a[_41][1];
if (_44 + _42.dep >= -_49.im / 2) { if (Math.abs(_43.start.seconds - _44) < _49.im / 2) _43.move(_42.dep); continue; }
_46 = new Time(); _46.seconds = _43.inPoint.seconds - (_44 + _42.dep); _43.inPoint = _46;
if (Math.abs(_43.start.seconds) > _49.im / 2) _43.move(-_43.start.seconds);
_46 = new Time(); _46.seconds = _45 + _42.dep; if (_43.end.seconds > _46.seconds + _49.im / 2) _43.end = _46;
}
}
_47.push(_42.etat + "\t" + (Math.round(_42.dep * 100) / 100) + "\t" + _42.nom);
}
return "OK:" + _47.join("\n");
} catch (_4b) { return "ERR:" + _4b.toString(); }
}
function bsSecToTC(_4c, _4d, _4e) {
var _4f = Math.round(_4c * _4d);
if (_4e) {
var _4g = Math.round(_4d) / 15, _4h = Math.round(_4d) * 60 - _4g, _4i = _4h * 10 + _4g, _4j = Math.floor(_4f / _4i), _4k = _4f % _4i;
_4f += 9 * _4g * _4j + (_4k > _4g ? _4g * Math.floor((_4k - _4g) / _4h) : 0);
}
var _4l = _4f % Math.round(_4d);
var _4m = Math.floor(_4f / Math.round(_4d));
var _4n = _4m % 60;
var _4o = Math.floor(_4m / 60) % 60;
var _4p = Math.floor(_4m / 3600);
function _4q(_4r) { return (_4r < 10 ? "0" : "") + _4r; }
return _4q(_4p) + ":" + _4q(_4o) + ":" + _4q(_4n) + ":" + _4q(_4l);
}
function bsCutMeasures(_4s, _4t) {
try {
var _4u = app.project.activeSequence;
if (!_4u) return "ERR:no_sequence";
if (!_4s) return "ERR:no_times";
app.enableQE();
var _4v = qe.project.getActiveSequence();
if (!_4v) return "ERR:qe_no_sequence";
var _4w = _4u.getSettings();
var _4x = 254016000000 / _4w.videoFrameRate.ticks;
var _4y = _4s.split(",");
var _4z = _4v.numVideoTracks;
var _50 = _4v.numAudioTracks;
var _51 = 0, _52 = [];
for (var _53 = 0; _53 < _4u.videoTracks.numTracks; _53++) {
_52[_53] = [];
for (var _54 = 0; _54 < _4u.videoTracks[_53].clips.numItems; _54++) {
var _55 = _4u.videoTracks[_53].clips[_54];
if (rtEstRed(_55)) _52[_53].push([_55.start.seconds, _55.end.seconds]);
}
}
function _56(_5e, _5f) {
var _5g = _52[_5e] || [];
for (var _5h = 0; _5h < _5g.length; _5h++) if (_5f > _5g[_5h][0] && _5f < _5g[_5h][1]) return true;
return false;
}
for (var _57 = 0; _57 < _4y.length; _57++) {
var _58 = parseFloat(_4y[_57]);
if (isNaN(_58) || _58 < 0) continue;
var _59 = bsSecToTC(_58, _4x, _4u.videoDisplayFormat === 102 || _4u.videoDisplayFormat === 106);
for (var _5a = 0; _5a < _4z; _5a++) {
var _5b = _4v.getVideoTrackAt(_5a);
if (_5b && !_56(_5a, _58)) _5b.razor(_59);
}
if (_4t === "1" || _4t === true) {
for (var _5c = 0; _5c < _50; _5c++) {
var _5d = _4v.getAudioTrackAt(_5c);
if (_5d) _5d.razor(_59);
}
}
_51++;
}
if (_4t === "1" || _4t === true) try { bsRattache(_4u); } catch (_5i) {}
return "OK:" + _51;
} catch (_5j) {
return "ERR:" + _5j.toString();
}
}
function bsDuplicateSequence() {
try {
var _5k = app.project.activeSequence;
if (!_5k) return "ERR:no_sequence";
var _5l = app.project.sequences, _5m = {}, _5n;
for (_5n = 0; _5n < _5l.numSequences; _5n++) _5m[_5l[_5n].sequenceID] = 1;
_5k.clone();
_5l = app.project.sequences;
var _5o = null;
for (_5n = 0; _5n < _5l.numSequences; _5n++) if (!_5m[_5l[_5n].sequenceID]) _5o = _5l[_5n];
if (_5o) {
app.project.openSequence(_5o.sequenceID);
return "OK:" + _5o.name;
}
return "OK:copie creee (ouvre-la dans le panneau Projet)";
} catch (_5p) {
return "ERR:" + _5p.toString();
}
}
function bsCutAtPlayhead(_5q) {
try {
var _5r = app.project.activeSequence;
if (!_5r) return "ERR:no_sequence";
var _5s = _5r.getPlayerPosition();
return bsCutMeasures("" + _5s.seconds, _5q);
} catch (_5t) {
return "ERR:" + _5t.toString();
}
}
function bsGetProjectName() {
try {
if (!app.project) return "ERR:no_project";
return "OK:" + app.project.name;
} catch (_5u) {
return "ERR:" + _5u.toString();
}
}
function bsPing() {
try {
var _5v = app.project.activeSequence;
if (!_5v) return "ERR:no_sequence";
return "OK:" + _5v.name;
} catch (_5w) {
return "ERR:" + _5w.toString();
}
}
function bsGapTargetTracks(_5x) {
var _5y = _5x.getSelection();
var _5z = {}, _60 = false;
if (_5y && _5y.length) {
for (var _61 = 0; _61 < _5y.length; _61++) {
if (_5y[_61] && _5y[_61].nodeId != null) { _5z[_5y[_61].nodeId] = true; _60 = true; }
}
}
var _62 = [];
function _63(_64, _65) {
for (var _66 = 0; _66 < _64.numTracks; _66++) {
var _67 = _64[_66];
if (!_60) { _62.push({ track: _67, label: _65 + (_66 + 1) }); continue; }
for (var _68 = 0; _68 < _67.clips.numItems; _68++) {
if (_67.clips[_68] && _5z[_67.clips[_68].nodeId]) { _62.push({ track: _67, label: _65 + (_66 + 1) }); break; }
}
}
}
_63(_5x.videoTracks, "V");
_63(_5x.audioTracks, "A");
return { tracks: _62, hasSel: _60 };
}
function bsGapPlanForTrack(_69) {
var _6a = [];
for (var _6b = 0; _6b < _69.clips.numItems; _6b++) {
var _6c = false; try { _6c = _69.clips[_6b].isAdjustmentLayer(); } catch (_6l) {}
if (_69.clips[_6b].name.indexOf("RED ") === 0) _6c = true;
if (!_6c) _6a.push(_69.clips[_6b]);
}
_6a.sort(function (_6m, _6n) { return _6m.start.seconds - _6n.start.seconds; });
var _6d = [], _6e = 0, _6f = 0, _6g = 0.0005;
if (_6a.length < 2) return { gaps: 0, recovered: 0, plan: _6d };
var _6h = _6a[0].end.seconds;
for (var _6i = 1; _6i < _6a.length; _6i++) {
var _6j = _6a[_6i];
var _6k = _6j.start.seconds - _6h;
if (_6k > _6g) { _6f += _6k; _6e++; }
if (_6f > _6g) _6d.push({ item: _6j, shift: -_6f, d: _6j.start.seconds, f: _6j.end.seconds });
_6h = _6j.end.seconds;
}
return { gaps: _6e, recovered: _6f, plan: _6d };
}
function bsCle(_6o, _6p) { var _6q = ""; try { _6q = _6o.projectItem.nodeId; } catch (_6r) {} return _6q ? _6q + "|" + Math.round(_6o.start.seconds / _6p) + "|" + Math.round(_6o.end.seconds / _6p) : ""; }
function bsCarteSons(_6s) {
var _6t = {}, _6u = Number(_6s.timebase) / 254016000000;
for (var _6v = 0; _6v < _6s.audioTracks.numTracks; _6v++) for (var _6w = 0; _6w < _6s.audioTracks[_6v].clips.numItems; _6w++) {
var _6x = _6s.audioTracks[_6v].clips[_6w], _6y = bsCle(_6x, _6u); if (_6y) (_6t[_6y] = _6t[_6y] || []).push(_6x);
}
return { M: _6t, im: _6u };
}
function bsLies(_6z, _70) {
var _71 = [], _72 = {}, _73;
_72[_6z.nodeId] = 1;
function _74(_77) { if (_77 && !_72[_77.nodeId]) { _72[_77.nodeId] = 1; _71.push(_77); } }
try { var _75 = _6z.getLinkedItems(); for (_73 = 0; _75 && _73 < _75.numItems; _73++) _74(_75[_73]); } catch (_78) {}
var _76 = _70.M[bsCle(_6z, _70.im)] || []; for (_73 = 0; _73 < _76.length; _73++) _74(_76[_73]);
return _71;
}
function bsRattache(_79) {
if (typeof _79.linkSelection !== "function") return 0;
var _7a = bsCarteSons(_79), _7b = 0, _7c = [], _7d, _7e, _7f, _7g, _7h;
var _7i = []; for (_7d = 0; _7d < _79.videoTracks.numTracks; _7d++) _7i.push(_79.videoTracks[_7d]); for (_7d = 0; _7d < _79.audioTracks.numTracks; _7d++) _7i.push(_79.audioTracks[_7d]);
for (_7d = 0; _7d < _7i.length; _7d++) { _7g = _7i[_7d].clips; for (_7e = 0; _7e < _7g.numItems; _7e++) if (_7g[_7e].isSelected()) { _7c.push(_7g[_7e]); _7g[_7e].setSelected(false, false); } }
for (_7d = 0; _7d < _79.videoTracks.numTracks; _7d++) {
_7g = _79.videoTracks[_7d].clips;
for (_7e = 0; _7e < _7g.numItems; _7e++) {
_7h = _7g[_7e]; var _7j = null; try { _7j = _7h.getLinkedItems(); } catch (_7l) {}
if (_7j && _7j.numItems > 1) continue;
var _7k = _7a.M[bsCle(_7h, _7a.im)]; if (!_7k) continue;
_7h.setSelected(true, false); for (_7f = 0; _7f < _7k.length; _7f++) _7k[_7f].setSelected(true, false);
_79.linkSelection(); _7b++;
_7h.setSelected(false, false); for (_7f = 0; _7f < _7k.length; _7f++) _7k[_7f].setSelected(false, false);
}
}
for (_7e = 0; _7e < _7c.length; _7e++) _7c[_7e].setSelected(true, false);
return _7b;
}
function bsGapPlans(_7m, _7n) {
var _7o = {}, _7p = [], _7q, _7r, _7s, _7t;
for (_7q = 0; _7q < _7m.tracks.length; _7q++) if (_7m.tracks[_7q].label.charAt(0) === "V") {
var _7u = _7m.tracks[_7q].track.clips;
for (_7r = 0; _7r < _7u.numItems; _7r++) { _7t = bsLies(_7u[_7r], _7n); for (_7s = 0; _7s < _7t.length; _7s++) _7o[_7t[_7s].nodeId] = 1; }
}
for (_7q = 0; _7q < _7m.tracks.length; _7q++) {
var _7v = _7m.tracks[_7q], _7w = false;
if (_7v.label.charAt(0) === "A") for (_7r = 0; _7r < _7v.track.clips.numItems && !_7w; _7r++) if (_7o[_7v.track.clips[_7r].nodeId]) _7w = true;
if (!_7w) _7p.push({ label: _7v.label, p: bsGapPlanForTrack(_7v.track) });
}
return _7p;
}
function bsPlanCommun(_7x) {
var _7y = Number(_7x.timebase) / 254016000000, _7z = bsCarteSons(_7x), _80 = [], _81 = [], _82 = {}, _83 = [], _84, _85, _86, _87, _88, _89, _8a;
for (_84 = 0; _84 < _7x.videoTracks.numTracks; _84++) {
_88 = [];
for (_85 = 0; _85 < _7x.videoTracks[_84].clips.numItems; _85++) {
_87 = _7x.videoTracks[_84].clips[_85];
_89 = { item: _87, d: _87.start.seconds, f: _87.end.seconds, red: rtEstRed(_87), calque: _87.name.indexOf("RED ") === 0 };
try { if (_87.isAdjustmentLayer()) _89.calque = true; } catch (_8i) {}
_89.ref = _89.d; _88.push(_89);
if (!_89.calque && !_89.red) { _80.push(_89); _8a = bsLies(_87, _7z); for (_86 = 0; _86 < _8a.length; _86++) _82[_8a[_86].nodeId] = _89.d; }
}
_81.push(_88);
}
_80.sort(function (_8j, _8k) { return _8j.d - _8k.d; });
for (_84 = 0; _84 < _81.length; _84++) for (_85 = 0; _85 < _81[_84].length; _85++) if (_81[_84][_85].red) {
_89 = _81[_84][_85];
for (_86 = 0; _86 < _80.length; _86++) if (_80[_86].d >= _89.d - _7y / 2 && _80[_86].d < Math.min(_89.f, _89.d + 12.5 * _7y)) { _89.ref = _80[_86].d; break; }
}
for (_84 = 0; _84 < _7x.audioTracks.numTracks; _84++) {
_88 = [];
for (_85 = 0; _85 < _7x.audioTracks[_84].clips.numItems; _85++) {
_87 = _7x.audioTracks[_84].clips[_85]; _89 = { item: _87, d: _87.start.seconds, f: _87.end.seconds };
_89.ref = _82[_87.nodeId] !== undefined ? _82[_87.nodeId] : _89.d; _88.push(_89);
}
_81.push(_88);
}
for (_84 = 0; _84 < _81.length; _84++) _81[_84].sort(function (_8l, _8m) { return _8l.d - _8m.d; });
var _8b = _80.length ? _80[0].f : 0;
for (_85 = 1; _85 < _80.length; _85++) { if (_80[_85].d - _8b > _7y / 2) _83.push({ b: _80[_85].d, a: _80[_85].d - _8b }); _8b = Math.max(_8b, _80[_85].f); }
function _8c(_8n) { var _8o = 0; for (var _8p = 0; _8p < _83.length; _8p++) if (!_83[_8p].non && _83[_8p].b <= _8n + _7y / 2) _8o += _83[_8p].a; return _8o; }
var _8d = 0, _8e, _8f;
for (_8e = 0; _8e < _83.length; _8e++) _83[_8e].non = true;
for (_8e = 0; _8e < _83.length; _8e++) {
_83[_8e].non = false; _8f = false;
for (_84 = 0; _84 < _81.length && !_8f; _84++) for (_85 = 1; _85 < _81[_84].length; _85++) if (_81[_84][_85].d - _8c(_81[_84][_85].ref) < _81[_84][_85 - 1].f - _8c(_81[_84][_85 - 1].ref) - _7y / 2) { _8f = true; break; }
if (_8f) { _83[_8e].non = true; _8d++; }
}
var _8g = 0, _8h = 0;
for (_8e = 0; _8e < _83.length; _8e++) if (!_83[_8e].non) { _8g++; _8h += _83[_8e].a; }
return { P: _81, n: _8g, s: _8h, laisses: _8d, recul: _8c, im: _7y };
}
function bsLaisses(_8q) { return _8q ? "  |  " + _8q + " vide(s) laisse(s) : un clip ou un son passe par-dessus" : ""; }
function bsCloseGapsPreview() {
try {
var _8r = app.project.activeSequence;
if (!_8r) return "ERR:no_sequence";
var _8s = bsGapTargetTracks(_8r);
if (!_8s.hasSel) {
var _8t = bsPlanCommun(_8r);
if (!_8t.n && !_8t.laisses) return "ERR:no_gaps_all";
return "OK:(tout le montage)  |  " + _8t.n + " vide(s) sans image, " + (Math.round(_8t.s * 100) / 100) + "s a recuperer" + bsLaisses(_8t.laisses);
}
var _8u = [], _8v = 0;
var _8w = bsGapPlans(_8s, bsCarteSons(_8r));
for (var _8x = 0; _8x < _8w.length; _8x++) {
var _8y = _8w[_8x].p;
if (_8y.gaps > 0) {
_8v += _8y.gaps;
_8u.push(_8w[_8x].label + " : " + _8y.gaps + " vide(s), " + (Math.round(_8y.recovered * 100) / 100) + "s a recuperer");
}
}
if (_8v === 0) return "ERR:no_gaps";
return "OK:(pistes selectionnees)  |  " + _8u.join("  |  ");
} catch (_8z) {
return "ERR:" + _8z.toString();
}
}
function bsCloseGaps() {
try {
var _90 = app.project.activeSequence;
if (!_90) return "ERR:no_sequence";
var _91 = bsGapTargetTracks(_90);
if (!_91.hasSel) {
var _92 = bsPlanCommun(_90), _93, _94, _95, _96;
if (!_92.n) return _92.laisses ? "ERR:gaps_blocked" : "ERR:no_gaps_all";
for (_93 = 0; _93 < _92.P.length; _93++) for (_94 = 0; _94 < _92.P[_93].length; _94++) {
_95 = _92.P[_93][_94]; _96 = _92.recul(_95.ref);
if (_96 && Math.abs(_95.item.start.seconds - _95.d) < _92.im / 2) _95.item.move(-_96);
}
return "OK:" + _92.n + " vide(s) ferme(s) sur tout le montage, " + (Math.round(_92.s * 100) / 100) + "s recuperes" + bsLaisses(_92.laisses);
}
var _97 = 0, _98 = 0, _99 = 0;
var _9a = bsCarteSons(_90), _9b = bsGapPlans(_91, _9a), _9c = Number(_90.timebase) / 254016000000, _9d, _9e, _9f, _9g = [], _9h = [];
for (_9d = 0; _9d < _9b.length; _9d++) if (_9b[_9d].label.charAt(0) === "V") _9h = _9h.concat(_9b[_9d].p.plan);
for (_9d = 0; _9d < _90.videoTracks.numTracks; _9d++) for (_9e = 0; _9e < _90.videoTracks[_9d].clips.numItems; _9e++) {
var _9i = _90.videoTracks[_9d].clips[_9e]; if (!rtEstRed(_9i)) continue;
var _9j = _9i.start.seconds, _94 = _9i.end.seconds, _9k = null, _9l = null;
for (_9f = 0; _9f < _9h.length; _9f++) {
if (_9h[_9f].d >= _9j - _9c / 2 && _9h[_9f].d < Math.min(_94, _9j + 12.5 * _9c) && (!_9k || _9h[_9f].d < _9k.d)) _9k = _9h[_9f];
if (_9h[_9f].d <= _9j && _9h[_9f].f > _9j) _9l = _9h[_9f];
}
_9k = _9k || _9l; if (_9k) _9g.push({ item: _9i, y: _9j, shift: _9k.shift });
}
_9g.sort(function (_9p, _9q) { return _9p.y - _9q.y; });
for (_9d = 0; _9d < _9b.length; _9d++) if (_9b[_9d].label.charAt(0) === "V") for (_9e = 0; _9e < _9b[_9d].p.plan.length; _9e++) _9b[_9d].p.plan[_9e].sons = bsLies(_9b[_9d].p.plan[_9e].item, _9a);
for (_9d = 0; _9d < _9b.length; _9d++) {
var _9m = _9b[_9d].p;
if (_9m.gaps === 0) continue;
for (_9e = 0; _9e < _9m.plan.length; _9e++) {
var _9n = _9m.plan[_9e], _9o = _9n.sons || [];
_9n.item.move(_9n.shift);
for (_9f = 0; _9f < _9o.length; _9f++) if (Math.abs(_9o[_9f].start.seconds - _9n.d) < _9c / 2) _9o[_9f].move(_9n.shift);
}
_97 += _9m.gaps;
_98 += _9m.recovered;
_99++;
}
for (_9d = 0; _9d < _9g.length; _9d++) _9g[_9d].item.move(_9g[_9d].shift);
if (_97 === 0) return "ERR:no_gaps";
return "OK:" + _97 + " vide(s) ferme(s) sur " + _99 + " piste(s), " + (Math.round(_98 * 100) / 100) + "s recuperes";
} catch (_9r) {
return "ERR:" + _9r.toString();
}
}
var BS_DIR = (function () {
try { return File($.fileName).parent.fsName; } catch (_9s) { return ""; }
})();
function bsTrouveCadences() {
var _9t = [];
if (BS_DIR) _9t.push(BS_DIR + "/cadences.txt");
try {
_9t.push(Folder.userData.fsName + "/Adobe/CEP/extensions/ClaudePanel/cadences.txt");
} catch (_9w) {}
_9t.push("F:/CLAUDE/PREMIERE/ClaudePanel/cadences.txt");
for (var _9u = 0; _9u < _9t.length; _9u++) {
var _9v = new File(_9t[_9u]);
if (_9v.exists) return { file: _9v, tries: _9t.join(" | ") };
}
return { file: null, tries: _9t.join(" | ") };
}
function bsLisCadences() {
var _9x = bsTrouveCadences();
if (!_9x.file) return { table: null, n: 0, err: "ERR:no_cadences_file:" + _9x.tries };
_9x.file.encoding = "UTF-8";
_9x.file.open("r");
var _9y = _9x.file.read();
_9x.file.close();
var _9z = {}, _a0 = 0, _a1 = _9y.split(/[\r\n]+/);
for (var _a2 = 0; _a2 < _a1.length; _a2++) {
var _a3 = _a1[_a2];
if (!_a3 || _a3.charAt(0) === "#") continue;
var _a4 = _a3.lastIndexOf("=");
if (_a4 < 1) continue;
_9z[_a3.substring(0, _a4).toUpperCase()] = _a3.substring(_a4 + 1);
_a0++;
}
if (_a0 === 0) return { table: null, n: 0, err: "ERR:cadences_vide" };
return { table: _9z, n: _a0, err: null };
}
function bsCadencesDiag() {
try {
var _a5 = bsTrouveCadences();
if (!_a5.file) return "OK:INTROUVABLE. Cherche dans : " + _a5.tries;
var _a6 = bsLisCadences();
return "OK:Trouve -> " + _a5.file.fsName + " (" + _a6.n + " rushs)";
} catch (_a7) {
return "ERR:" + _a7.toString();
}
}
function bsListeMedias() {
try {
var _a8 = app.project.activeSequence;
if (!_a8) return "ERR:no_sequence";
var _a9 = {}, _aa = [];
for (var _ab = 0; _ab < _a8.videoTracks.numTracks; _ab++) {
var _ac = _a8.videoTracks[_ab];
for (var _ad = 0; _ad < _ac.clips.numItems; _ad++) {
var _ae = "";
try { var _af = _ac.clips[_ad].projectItem; if (_af) _ae = String(_af.getMediaPath()); } catch (_ag) {}
if (_ae && !_a9[_ae]) { _a9[_ae] = true; _aa.push(_ae); }
}
}
return "OK:" + _aa.join("\n");
} catch (_ah) {
return "ERR:" + _ah.toString();
}
}
function bsColorByCadence(_ai, _aj) {
try {
var _ak = bsLisCadences();
if (_ak.err) return _ak.err;
var _al = _ak.table;
var _am = parseInt(_ai, 10), _an = parseInt(_aj, 10);
if (isNaN(_am) || isNaN(_an)) return "ERR:bad_color";
var _ao = 2;
if (typeof ProjectItemType !== "undefined" && ProjectItemType.BIN !== undefined) {
_ao = ProjectItemType.BIN;
}
var _ap = 0, _aq = 0, _ar = 0, _as = 0;
function _at(_av) {
if (!_av) return "";
var _aw = String(_av).replace(/\\/g, "/");
_aw = _aw.substring(_aw.lastIndexOf("/") + 1);
var _ax = _aw.lastIndexOf(".");
if (_ax > 0) _aw = _aw.substring(0, _ax);
return _aw.toUpperCase();
}
function _au(_ay) {
var _az = _ay.children;
for (var _b0 = 0; _b0 < _az.numItems; _b0++) {
var _b1 = _az[_b0];
if (_b1.type === _ao) { _au(_b1); continue; }
var _b2 = _al[_at(_b1.name)];
if (_b2 === undefined) {
try { _b2 = _al[_at(_b1.getMediaPath())]; } catch (_b3) {}
}
if (_b2 === undefined) { _ar++; continue; }
if (typeof _b1.setColorLabel !== "function") { _as++; continue; }
if (_b2 === "50")      { _b1.setColorLabel(_am); _ap++; }
else if (_b2 === "25") { _b1.setColorLabel(_an); _aq++; }
else                   { _ar++; }
}
}
_au(app.project.rootItem);
if (_as > 0 && _ap + _aq === 0) return "ERR:no_setcolorlabel";
return "OK:" + _ap + "/" + _aq + "/" + _ar;
} catch (_b4) {
return "ERR:" + _b4.toString();
}
}
function bsMembres(_b5, _b6) {
var _b7 = [];
try {
var _b8 = _b5.reflect;
var _b9 = [_b8.properties, _b8.methods];
for (var _ba = 0; _ba < _b9.length; _ba++) {
var _bb = _b9[_ba];
if (!_bb) continue;
for (var _bc = 0; _bc < _bb.length; _bc++) {
var _bd = String(_bb[_bc].name);
if (!_b6 || _b6.test(_bd)) _b7.push(_bd);
}
}
} catch (_be) {}
return _b7;
}
function bsDiagLabelApi() {
try {
var _bf = app.project.activeSequence;
if (!_bf) return "ERR:no_sequence";
var _bg = null;
for (var _bh = 0; _bh < _bf.videoTracks.numTracks && !_bg; _bh++) {
var _bi = _bf.videoTracks[_bh];
if (_bi.clips.numItems > 0) _bg = _bi.clips[0];
}
if (!_bg) return "ERR:no_clip";
var _bj = [];
_bj.push("TrackItem « " + _bg.name + " » :");
_bj.push("  setColorLabel = " + (typeof _bg.setColorLabel)
+ " | getColorLabel = " + (typeof _bg.getColorLabel)
+ " | setSelected = " + (typeof _bg.setSelected));
var _bk = bsMembres(_bg, /color|label|etiquette/i);
_bj.push("  membres couleur/label : " + (_bk.length ? _bk.join(", ") : "aucun"));
var _bl = bsMembres(_bg, null);
_bj.push("  TOUS les membres (" + _bl.length + ") : " + (_bl.length ? _bl.join(", ") : "reflexion indisponible"));
try {
app.enableQE();
var _bm = qe.project.getActiveSequence();
if (_bm) {
var _bn = null;
for (var _bo = 0; _bo < _bm.numVideoTracks && !_bn; _bo++) {
var _bp = _bm.getVideoTrackAt(_bo);
if (_bp && _bp.numItems > 0) {
for (var _bq = 0; _bq < _bp.numItems && !_bn; _bq++) {
var _br = _bp.getItemAt(_bq);
if (_br && String(_br.type) !== "Empty") _bn = _br;
}
}
}
if (_bn) {
_bj.push("QE item « " + _bn.name + " » (type " + _bn.type + ") :");
_bj.push("  setColorLabel = " + (typeof _bn.setColorLabel));
var _bs = bsMembres(_bn, /color|label|etiquette/i);
_bj.push("  membres couleur/label : " + (_bs.length ? _bs.join(", ") : "aucun"));
var _bt = bsMembres(_bn, null);
_bj.push("  TOUS les membres QE (" + _bt.length + ") : " + (_bt.length ? _bt.join(", ") : "reflexion indisponible"));
} else {
_bj.push("QE : aucun item trouve.");
}
} else {
_bj.push("QE : sequence inaccessible.");
}
} catch (_bu) {
_bj.push("QE : indisponible (" + _bu.toString() + ")");
}
return "OK:" + _bj.join("\n");
} catch (_bv) {
return "ERR:" + _bv.toString();
}
}
function bsColorTimeline(_bw, _bx) {
try {
var _by = app.project.activeSequence;
if (!_by) return "ERR:no_sequence";
var _bz = bsLisCadences();
if (_bz.err) return _bz.err;
var _c0 = _bz.table;
var _c1 = parseInt(_bw, 10), _c2 = parseInt(_bx, 10);
if (isNaN(_c1) || isNaN(_c2)) return "ERR:bad_color";
function _c3(_cs) {
if (!_cs) return "";
var _ct = String(_cs).replace(/\\/g, "/");
_ct = _ct.substring(_ct.lastIndexOf("/") + 1);
var _cu = _ct.lastIndexOf(".");
if (_cu > 0) _ct = _ct.substring(0, _cu);
return _ct.toUpperCase();
}
function _c4(_cv) {
var _cw;
try {
var _cx = _cv.projectItem;
if (_cx) {
_cw = _c0[_c3(_cx.name)];
if (_cw === undefined) {
try { _cw = _c0[_c3(_cx.getMediaPath())]; } catch (_cy) {}
}
}
} catch (_cz) {}
if (_cw === undefined) _cw = _c0[_c3(_cv.name)];
return _cw;
}
var _c5 = 0, _c6 = 0, _c7 = 0, _c8 = "aucune";
var _c9 = false;
for (var _ca = 0; _ca < _by.videoTracks.numTracks && !_c9; _ca++) {
var _cb = _by.videoTracks[_ca];
if (_cb.clips.numItems > 0 && typeof _cb.clips[0].setColorLabel === "function") _c9 = true;
}
if (_c9) {
_c8 = "TrackItem";
for (var _cc = 0; _cc < _by.videoTracks.numTracks; _cc++) {
var _cd = _by.videoTracks[_cc];
for (var _ce = 0; _ce < _cd.clips.numItems; _ce++) {
var _cf = _cd.clips[_ce];
var _cg = _c4(_cf);
if (_cg === "50")      { _cf.setColorLabel(_c1); _c5++; }
else if (_cg === "25") { _cf.setColorLabel(_c2); _c6++; }
else                   { _c7++; }
}
}
return "OK:" + _c5 + "/" + _c6 + "/" + _c7 + "/" + _c8;
}
app.enableQE();
var _ch = qe.project.getActiveSequence();
if (!_ch) return "ERR:qe_no_sequence";
var _ci = false;
for (var _cj = 0; _cj < _ch.numVideoTracks && !_ci; _cj++) {
var _ck = _ch.getVideoTrackAt(_cj);
if (!_ck) continue;
for (var _cl = 0; _cl < _ck.numItems && !_ci; _cl++) {
var _cm = _ck.getItemAt(_cl);
if (_cm && typeof _cm.setColorLabel === "function") _ci = true;
}
}
if (!_ci) return "ERR:no_timeline_label_api";
_c8 = "QE";
for (var _cn = 0; _cn < _ch.numVideoTracks; _cn++) {
var _co = _ch.getVideoTrackAt(_cn);
if (!_co) continue;
for (var _cp = 0; _cp < _co.numItems; _cp++) {
var _cq = _co.getItemAt(_cp);
if (!_cq || String(_cq.type) === "Empty") continue;
var _cr = _c0[_c3(_cq.name)];
if (_cr === "50")      { _cq.setColorLabel(_c1); _c5++; }
else if (_cr === "25") { _cq.setColorLabel(_c2); _c6++; }
else                    { _c7++; }
}
}
return "OK:" + _c5 + "/" + _c6 + "/" + _c7 + "/" + _c8;
} catch (_d0) {
return "ERR:" + _d0.toString();
}
}
function bsSelectByCadence(_d1) {
try {
var _d2 = app.project.activeSequence;
if (!_d2) return "ERR:no_sequence";
var _d3 = (String(_d1) === "120" ||
String(_d1).toUpperCase() === "RALENTI");
var _d4 = null;
if (!_d3) {
var _d5 = bsLisCadences();
if (_d5.err) return _d5.err;
_d4 = _d5.table;
}
function _d6(_dk) {
var _dl = "";
try {
var _dm = _dk.projectItem;
if (_dm) {
try { _dl = String(_dm.getMediaPath()); } catch (_dn) {}
if (!_dl) _dl = String(_dm.name);
}
} catch (_do) {}
if (!_dl) _dl = String(_dk.name);
return /\.mp4\s*$/i.test(_dl);
}
function _d7(_dp) {
if (!_dp) return "";
var _dq = String(_dp).replace(/\\/g, "/");
_dq = _dq.substring(_dq.lastIndexOf("/") + 1);
var _dr = _dq.lastIndexOf(".");
if (_dr > 0) _dq = _dq.substring(0, _dr);
return _dq.toUpperCase();
}
function _d8(_ds) {
var _dt;
try {
var _du = _ds.projectItem;
if (_du) {
_dt = _d4[_d7(_du.name)];
if (_dt === undefined) {
try { _dt = _d4[_d7(_du.getMediaPath())]; } catch (_dv) {}
}
}
} catch (_dw) {}
if (_dt === undefined) _dt = _d4[_d7(_ds.name)];
return _dt;
}
var _d9 = null;
for (var _da = 0; _da < _d2.videoTracks.numTracks && !_d9; _da++) {
if (_d2.videoTracks[_da].clips.numItems > 0) _d9 = _d2.videoTracks[_da].clips[0];
}
if (!_d9) return "ERR:no_clip";
if (typeof _d9.setSelected !== "function") return "ERR:no_setselected";
var _db = 0;
for (var _dc = 0; _dc < _d2.videoTracks.numTracks; _dc++) {
var _dd = _d2.videoTracks[_dc];
for (var _de = 0; _de < _dd.clips.numItems; _de++) {
_dd.clips[_de].setSelected(false, false);
}
}
for (var _df = 0; _df < _d2.videoTracks.numTracks; _df++) {
var _dg = _d2.videoTracks[_df];
for (var _dh = 0; _dh < _dg.clips.numItems; _dh++) {
var _di = _dg.clips[_dh];
var _dj = _d3 ? _d6(_di)
: (_d8(_di) === String(_d1));
if (_dj) {
_di.setSelected(true, true);
_db++;
}
}
}
if (_db === 0) return _d3 ? "ERR:aucun_ralenti" : "ERR:aucun_clip_cadence";
return "OK:" + _db;
} catch (_dx) {
return "ERR:" + _dx.toString();
}
}
function bsColorPreview() {
try {
var _dy = bsLisCadences();
if (_dy.err) return _dy.err;
var _dz = _dy.table, _e0 = _dy.n;
var _e1 = 2;
if (typeof ProjectItemType !== "undefined" && ProjectItemType.BIN !== undefined) {
_e1 = ProjectItemType.BIN;
}
var _e2 = 0, _e3 = 0, _e4 = 0;
function _e5(_e7) {
if (!_e7) return "";
var _e8 = String(_e7).replace(/\\/g, "/");
_e8 = _e8.substring(_e8.lastIndexOf("/") + 1);
var _e9 = _e8.lastIndexOf(".");
if (_e9 > 0) _e8 = _e8.substring(0, _e9);
return _e8.toUpperCase();
}
function _e6(_ea) {
var _eb = _ea.children;
for (var _ec = 0; _ec < _eb.numItems; _ec++) {
var _ed = _eb[_ec];
if (_ed.type === _e1) { _e6(_ed); continue; }
var _ee = _dz[_e5(_ed.name)];
if (_ee === undefined) {
try { _ee = _dz[_e5(_ed.getMediaPath())]; } catch (_ef) {}
}
if (_ee === "50")      _e2++;
else if (_ee === "25") _e3++;
else                   _e4++;
}
}
_e6(app.project.rootItem);
return "OK:" + _e2 + "/" + _e3 + "/" + _e4 + "/" + _e0;
} catch (_eg) {
return "ERR:" + _eg.toString();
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
function rtJson(_eh) {
if (_eh === null || _eh === undefined) return "null";
if (typeof _eh === "number") return isFinite(_eh) ? String(_eh) : "null";
if (typeof _eh === "boolean") return _eh ? "true" : "false";
if (_eh instanceof Array) { var _ei = []; for (var _ej = 0; _ej < _eh.length; _ej++) _ei.push(rtJson(_eh[_ej])); return "[" + _ei.join(",") + "]"; }
if (typeof _eh === "object") { var _ek = []; for (var _el in _eh) if (_eh.hasOwnProperty(_el)) _ek.push('"' + _el + '":' + rtJson(_eh[_el])); return "{" + _ek.join(",") + "}"; }
return '"' + String(_eh).replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/[\r\n]+/g, " ") + '"';
}
function rtEstRed(_em) { return _em.name.indexOf("RED ") === 0 && _em.isAdjustmentLayer(); }
function rtFins() {
var _en = app.project.activeSequence, _eo = [], _ep, _eq, _er, _es; if (!_en) return rtJson({ err: "Ouvre une séquence d'abord." });
for (_ep = 0; _ep < _en.videoTracks.numTracks; _ep++) for (_eq = 0; _eq < _en.videoTracks[_ep].clips.numItems; _eq++) { _er = _en.videoTracks[_ep].clips[_eq]; if (!rtEstRed(_er)) continue; _es = _er.components[0].properties[0]; _eo.push({ p: _ep, s: String(_er.start.ticks), nom: _er.name, deja: _es.isTimeVarying() ? 1 : 0, v: _en.videoTracks[_ep].isLocked() ? 1 : 0 }); }
return rtJson({ id: _en.sequenceID, fps: RT_TICKS / Number(_en.timebase), L: _eo });
}
function rtAdoucit(_et, _eu, _ev) {
var _ew = app.project.activeSequence, _ex = 0, _ey, _ez, _f0, _f1, _f2, _f3, _f4, _f5, _f6, _f7; if (!_ew || _ew.sequenceID !== _et) return "ERR:La séquence a changé, recommence."; _f3 = Number(_ew.timebase);
for (_ey = 0; _ey < _eu.length; _ey++) try {
_f1 = null; for (_ez = 0; _ez < _ew.videoTracks[_eu[_ey].p].clips.numItems; _ez++) if (String(_ew.videoTracks[_eu[_ey].p].clips[_ez].start.ticks) === _eu[_ey].s) _f1 = _ew.videoTracks[_eu[_ey].p].clips[_ez];
if (!_f1 || !rtEstRed(_f1)) continue; _f2 = _f1.components[0].properties[0];
if (_ev) { _f2.setTimeVarying(false); _f2.setValue(100, true); _ex++; continue; }
if (_f2.isTimeVarying() || Number(_f2.getValue()) < 99.9) continue; _f4 = Math.round((Number(_f1.end.ticks) - Number(_f1.start.ticks)) / _f3); _f5 = Math.min(_eu[_ey].n, _f4 - 2); if (_f5 < 2) continue;
_f2.setTimeVarying(true);
for (_f0 = 0; _f0 <= _f5; _f0++) { _f6 = new Time(); _f6.seconds = _f1.inPoint.seconds + (_f4 - _f5 + _f0) * _f3 / RT_TICKS; _f7 = 1 - _f0 / _f5; _f2.addKey(_f6); _f2.setValueAtKey(_f6, 100 * _f7 * _f7 * (3 - 2 * _f7), _f0 === _f5); }
_ex++;
} catch (_f8) { return "ERR:" + _f8.toString() + " (" + _ex + " corrigées)"; }
return "OK:" + _ex;
}
function rtT(_f9) { var _fa = new Time(); _fa.ticks = String(Math.round(_f9)); return _fa; }
function rtDossier(_fb) {
var _fc = app.project.rootItem;
for (var _fd = 0; _fd < _fc.children.numItems; _fd++) if (_fc.children[_fd].name === RT_DOSSIER && _fc.children[_fd].type === 2) return _fc.children[_fd];
return _fb ? _fc.createBin(RT_DOSSIER) : null;
}
function rtNomModele(_fe) { return "RED calque " + _fe.frameSizeHorizontal + "x" + _fe.frameSizeVertical; }
function rtModele(_ff) {
var _fg = rtDossier(false); if (!_fg) return null;
for (var _fh = 0; _fh < _fg.children.numItems; _fh++) if (_fg.children[_fh].name === rtNomModele(_ff) && _fg.children[_fh].isAdjustmentLayer()) return _fg.children[_fh];
return null;
}
function rtEtat() {
try {
var _fi = app.project.activeSequence;
return rtJson({ projet: app.project.name, seq: _fi ? _fi.name : null, w: _fi ? Number(_fi.frameSizeHorizontal) : 0, h: _fi ? Number(_fi.frameSizeVertical) : 0, fps: _fi ? RT_TICKS / Number(_fi.timebase) : 0 });
} catch (_fj) { return rtJson({ err: _fj.toString() }); }
}
function rtAdj(_fk) { try { return _fk.isAdjustmentLayer(); } catch (_fl) { return false; } }
function rtOff(_fm) { try { return _fm.disabled === true; } catch (_fn) { return false; } }
function rtInfo(_fo) {
try {
var _fp = app.project.activeSequence;
if (!_fp) return rtJson({ err: "Ouvre une séquence d'abord." });
var _fq = Number(_fp.timebase), _fr = RT_TICKS / _fq, _fs = _fo ? Number(_fo) : Number(_fp.getPlayerPosition().ticks), _ft = _fq * Math.round(_fr * 0.5);
var _fu = null, _fv = [], _fw = -1, _fx = 0, _fy = 0, _fz, _g0, _g1, _g2, _g3, _g4;
for (_fz = _fp.videoTracks.numTracks - 1; _fz >= 0; _fz--) {
var _g5 = _fp.videoTracks[_fz]; if (_g5.isMuted()) continue;
for (_g0 = 0; _g0 < _g5.clips.numItems; _g0++) {
_g1 = _g5.clips[_g0]; _g2 = Number(_g1.start.ticks); _g3 = Number(_g1.end.ticks); _g4 = Math.abs(_g2 - _fs);
var _g6 = _fs >= _g2 && _fs < _g3, _g7 = Math.abs(_g3 - _fs) <= _ft;
if (_g3 > _fy && !rtEstRed(_g1)) _fy = _g3;
if (!_g6 && !_g7 && _g4 > _ft) continue;
if (rtEstRed(_g1) || rtOff(_g1)) continue;
var _g8 = rtAdj(_g1);
if (_g6) { if (_fw < 0) _fw = _fz; if (!_g8 && !_fx) _fx = _g3; }
if (_g8) continue;
if (_g4 <= _ft && (!_fu || _g4 < _fu.e - _fq / 2)) _fu = { e: _g4, piste: _fz, d: _g2, f: _g3 };
if (_g7) _fv.push({ e: Math.abs(_g3 - _fs), piste: _fz, f: _g3 });
}
}
if (!_fx) _fw = -1;
_fv.sort(function (_gi, _gj) { return _gi.e - _gj.e; });
for (var _g9 = 0; _g9 < _fv.length; _g9++) {
var _ga = _fv[_g9]; if (_fu && !(_ga.e < _fq * 1.01 && _fu.e > _fq * 1.01)) break;
var _gb = null;
for (_fz = _ga.piste - 1; _fz >= 0 && !_gb; _fz--) {
if (_fp.videoTracks[_fz].isMuted()) continue;
for (_g0 = 0; _g0 < _fp.videoTracks[_fz].clips.numItems; _g0++) {
_g1 = _fp.videoTracks[_fz].clips[_g0]; _g2 = Number(_g1.start.ticks); _g3 = Number(_g1.end.ticks);
if (_g2 < _ga.f - _fq / 2 && _g3 > _ga.f + _fq / 2 && !rtOff(_g1) && !rtAdj(_g1)) { _gb = { e: _ga.e, piste: _ga.piste, d: _ga.f, f: _g3 }; break; }
}
}
if (_gb) { _fu = _gb; break; }
}
var _gc = { fps: _fr, im: _fq, w: Number(_fp.frameSizeHorizontal), h: Number(_fp.frameSizeVertical), pos: String(_fs), sousPiste: _fw, apresIci: Math.round((_fx - _fs) / _fq), avant: 0, apres: 0, fin: String(_fy), modele: rtModele(_fp) ? true : false, sequence: _fp.name, id: _fp.sequenceID };
if (_fu) {
_gc.coupe = String(_fu.d); _gc.piste = _fu.piste; _gc.apres = Math.round((_fu.f - _fu.d) / _fq);
for (var _gd = _fp.videoTracks.numTracks - 1; _gd >= 0; _gd--) {
if (_fp.videoTracks[_gd].isMuted()) continue;
for (var _ge = 0; _ge < _fp.videoTracks[_gd].clips.numItems; _ge++) {
var _gf = _fp.videoTracks[_gd].clips[_ge], _gg = Number(_gf.start.ticks), _gh = Number(_gf.end.ticks);
if (_gg < _fu.d - _fq / 2 && _gh >= _fu.d - _fq / 2 && !rtEstRed(_gf) && !rtOff(_gf) && !rtAdj(_gf)) _gc.avant = Math.max(_gc.avant, Math.round((_fu.d - _gg) / _fq));
}
}
}
return rtJson(_gc);
} catch (_gk) { return rtJson({ err: _gk.toString() + " (ligne " + _gk.line + ")" }); }
}
function rtModeleExport(_gl) {
var _gm = app.project.activeSequence, _gn = _gm.sequenceID;
try {
app.enableQE();
var _go = app.project.rootItem, _gp = {}, _gq;
for (_gq = 0; _gq < _go.children.numItems; _gq++) _gp[_go.children[_gq].nodeId] = 1;
qe.project.newTransparentVideo(Number(_gm.frameSizeHorizontal), Number(_gm.frameSizeVertical), Number(_gm.timebase), 1, 1);
var _gr = null; for (_gq = 0; _gq < _go.children.numItems; _gq++) if (!_gp[_go.children[_gq].nodeId]) _gr = _go.children[_gq];
if (!_gr) return "ERR:Vidéo transparente non créée.";
_gr.name = rtNomModele(_gm);
app.project.createNewSequenceFromClips("RED_TMP", [_gr], app.project.rootItem);
var _gs = app.project.activeSequence; if (_gs.name !== "RED_TMP") return "ERR:Séquence temporaire non créée.";
_gs.exportAsProject(_gl);
app.project.deleteSequence(_gs);
var _gt = _go.createBin("RED_TMP_BIN"); _gr.moveBin(_gt); _gt.deleteBin();
rtRetour(_gn);
return "OK:" + rtNomModele(app.project.activeSequence);
} catch (_gu) { rtRetour(_gn); return "ERR:" + _gu.toString() + " (ligne " + _gu.line + ")"; }
}
function rtRetour(_gv) { for (var _gw = 0; _gw < app.project.sequences.numSequences; _gw++) if (app.project.sequences[_gw].sequenceID === _gv) { app.project.activeSequence = app.project.sequences[_gw]; return; } }
function rtModeleImport(_gx) {
var _gy = app.project.activeSequence, _gz = _gy.sequenceID, _h0 = rtNomModele(_gy);
try {
var _h1 = rtDossier(true);
app.project.importFiles([_gx], true, _h1, false);
function _h2(_h5) { for (var _h6 = _h5.children.numItems - 1; _h6 >= 0; _h6--) { var _h7 = _h5.children[_h6]; if (_h7.type === 2) _h2(_h7); else if (_h7.isSequence() && _h7.name === "RED_TMP") { for (var _h8 = app.project.sequences.numSequences - 1; _h8 >= 0; _h8--) if (app.project.sequences[_h8].projectItem.nodeId === _h7.nodeId) { app.project.deleteSequence(app.project.sequences[_h8]); break; } } else if (_h7.name === _h0 && _h5 !== _h1) _h7.moveBin(_h1); } }
_h2(_h1);
var _h3 = app.project.rootItem; for (var _h4 = _h3.children.numItems - 1; _h4 >= 0; _h4--) if (_h3.children[_h4].name === _h0) _h3.children[_h4].moveBin(_h1);
rtRetour(_gz);
return rtModele(app.project.activeSequence) ? "OK" : "ERR:Calque modèle introuvable après import.";
} catch (_h9) { rtRetour(_gz); return "ERR:" + _h9.toString() + " (ligne " + _h9.line + ")"; }
}
function rtAutreCoupe(_ha, _hb, _hc, _hd) {
for (var _he = 0; _he < _ha.videoTracks.numTracks; _he++) for (var _hf = 0; _hf < _ha.videoTracks[_he].clips.numItems; _hf++) {
var _hg = _ha.videoTracks[_he].clips[_hf], _hh = Number(_hg.start.ticks);
if (_hh >= _hb - _hd / 2 && _hh < _hc - _hd / 2 && _hg.name.indexOf("RED ") !== 0 && !rtAdj(_hg)) return true;
}
return false;
}
function rtEnleve(_hi, _hj) {
try {
var _hk = app.project.activeSequence, _hl = Number(_hk.timebase), _hm = Number(_hi), _hn = 0, _ho = null;
for (var _hp = 0; _hp < _hk.videoTracks.numTracks; _hp++) for (var _hq = _hk.videoTracks[_hp].clips.numItems - 1; _hq >= 0; _hq--) {
var _hr = _hk.videoTracks[_hp].clips[_hq]; if (!rtEstRed(_hr)) continue;
if (Number(_hr.start.ticks) <= _hm + _hl / 2 && Number(_hr.end.ticks) > _hm + _hl / 2) { if (_hj) { if (_hm - Number(_hr.start.ticks) < RT_TICKS * 0.6 && !rtAutreCoupe(_hk, Number(_hr.start.ticks), _hm, _hl)) { _hr.remove(false, false); _hn++; } } else _ho = _hr; }
}
var _hs = null, _ht = 0, _hu = _hk.getSelection ? _hk.getSelection() : null; for (_hq = 0; !_hj && _hu && _hq < _hu.length; _hq++) if (_hu[_hq] && rtEstRed(_hu[_hq])) { _hs = _hu[_hq]; _ht++; } if (_ht === 1) _ho = _hs;
if (_ho) { _ho.remove(false, false); _hn = 1; }
return "OK:" + _hn;
} catch (_hv) { return "ERR:" + _hv.toString(); }
}
function rtSelection() {
try {
var _hw = app.project.activeSequence, _hx = _hw ? _hw.getSelection() : null, _hy = null, _hz = 0, _i0, _i1, _i2;
for (_i0 = 0; _hx && _i0 < _hx.length; _i0++) if (_hx[_i0] && rtEstRed(_hx[_i0])) { _hy = _hx[_i0]; _hz++; }
if (_hz !== 1) return rtJson({ n: _hz, tout: _hx ? _hx.length : 0 });
for (_i1 = 0; _i1 < _hw.videoTracks.numTracks; _i1++) for (_i2 = 0; _i2 < _hw.videoTracks[_i1].clips.numItems; _i2++) {
var _i3 = _hw.videoTracks[_i1].clips[_i2];
if (_i3.nodeId === _hy.nodeId) return rtJson({ n: 1, id: _hw.sequenceID, nom: _i3.name, start: String(_i3.start.ticks), piste: _i1, im: Number(_hw.timebase) });
}
return rtJson({ n: 0 });
} catch (_i4) { return rtJson({ n: 0, err: _i4.toString() }); }
}
var RT_REPERE = 4004;
function rtRepere(_i5) {
try {
var _i6 = _i5.getMarkers(), _i7 = _i6.getFirstMarker(); while (_i7) { if (Math.abs(_i7.start.seconds - RT_REPERE) < 0.001) return; _i7 = _i6.getNextMarker(_i7); }
_i7 = _i6.createMarker(RT_REPERE); _i7.name = "COUPE"; _i7.setColorByIndex(4);
} catch (_i8) {}
}
function rtDebuts() {
try {
var _i9 = app.project.activeSequence, _ia = [], _ib = {}, _ic, _id, _ie, _if; if (!_i9) return rtJson({ err: "Ouvre une séquence d'abord." });
for (_ic = 0; _ic < _i9.videoTracks.numTracks; _ic++) { if (_i9.videoTracks[_ic].isMuted()) continue; for (_id = 0; _id < _i9.videoTracks[_ic].clips.numItems; _id++) { _ie = _i9.videoTracks[_ic].clips[_id]; if (!_ie.isSelected() || !coFilme(_ie)) continue; _if = String(_ie.start.ticks); if (!_ib[_if]) { _ib[_if] = 1; _ia.push(_if); } } }
_ia.sort(function (_ig, _ih) { return Number(_ig) - Number(_ih); });
return rtJson({ id: _i9.sequenceID, pos: String(_i9.getPlayerPosition().ticks), debuts: _ia });
} catch (_ii) { return rtJson({ err: _ii.toString() }); }
}
function rtEnleveSerie(_ij, _ik) {
try {
var _il = app.project.activeSequence, _im = 0, _in, _io, _ip; if (!_il || _il.sequenceID !== _ij) return "ERR:Reviens sur la séquence de la série.";
for (_in = 0; _in < _ik.length; _in++) { if (_ik[_in][0] >= _il.videoTracks.numTracks) continue; _ip = _il.videoTracks[_ik[_in][0]].clips; for (_io = _ip.numItems - 1; _io >= 0; _io--) if (rtEstRed(_ip[_io]) && String(_ip[_io].start.ticks) === String(_ik[_in][1])) { _ip[_io].remove(false, false); _im++; break; } }
return "OK:" + _im;
} catch (_iq) { return "ERR:" + _iq.toString(); }
}
function rtPose(_ir) {
var _is = null;
try {
var _it = app.project.activeSequence, _iu = Number(_it.timebase), _iv = Number(_ir.cible), _iw, _ix, _iy;
if (_ir.seq && _ir.seq !== _it.sequenceID) return "ERR:La séquence a changé : double-clique sur la transition.";
var _iz = rtModele(_it); if (!_iz) return "ERR:Calque modèle absent.";
app.enableQE();
var _j0 = qe.project.getVideoEffectList(), _j1 = {}, _j2 = [];
for (_iw = 0; _iw < _j0.length; _iw++) _j1[(typeof _j0[_iw] === "string") ? _j0[_iw] : _j0[_iw].name] = 1;
for (_iw = 0; _iw < _ir.effets.length; _iw++) {
var _j3 = RT_FX[_ir.effets[_iw].n][1], _j4 = null; for (_ix = 0; _ix < _j3.length && !_j4; _ix++) if (_j1[_j3[_ix]]) _j4 = _j3[_ix];
if (!_j4) return "ERR:Effet absent de ce Premiere : " + _j3[0]; _j2.push(_j4);
}
var _j5 = null;
if (_ir.ancien && _it.videoTracks.numTracks > _ir.ancien.piste) { var _j6 = _it.videoTracks[_ir.ancien.piste].clips; for (_iw = 0; _iw < _j6.numItems; _iw++) if (String(_j6[_iw].start.ticks) === String(_ir.ancien.start) && rtEstRed(_j6[_iw])) _j5 = _j6[_iw]; }
if (_j5) _j5.remove(false, false);
var _j7 = _iv + _ir.de * _iu, _j8 = _iv + _ir.a * _iu, _j9 = -1;
function _ja(_jx) { var _jy = _it.videoTracks[_jx].clips; for (var _jz = 0; _jz < _jy.numItems; _jz++) if (Number(_jy[_jz].start.ticks) < _j8 - _iu / 2 && Number(_jy[_jz].end.ticks) > _j7 + _iu / 2) return true; return false; }
function _jb(_k0) { var _k1 = _it.videoTracks[_k0]; return !_k1.isLocked() && !_k1.isMuted(); }
if (_j5 && _ir.ancien.piste > _ir.piste && _ir.ancien.piste < _it.videoTracks.numTracks && _jb(_ir.ancien.piste) && !_ja(_ir.ancien.piste)) _j9 = _ir.ancien.piste;
var _jc = _ir.piste, _jd = 0; for (_iw = _ir.piste + 1; _iw < _it.videoTracks.numTracks; _iw++) for (_ix = 0; _ix < _it.videoTracks[_iw].clips.numItems; _ix++) { var _je = _it.videoTracks[_iw].clips[_ix]; if (Number(_je.start.ticks) < _j8 - _iu / 2 && Number(_je.end.ticks) > _j7 + _iu / 2 && rtEstRed(_je)) { _jc = _iw; _jd++; } }
for (var _jf = _jc + 1; _jf < _it.videoTracks.numTracks && _j9 < 0; _jf++) if (_jb(_jf) && !_ja(_jf)) _j9 = _jf;
if (_j9 < 0) {
var _jg = _it.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _jg, 0);
if (_it.videoTracks.numTracks <= _jg) return "ERR:Ajoute une piste vidéo libre au-dessus."; _j9 = _jg;
}
rtRepere(_iz); _iz.setInPoint(RT_REPERE + (_j7 - _iv) / RT_TICKS, 4); _iz.setOutPoint(RT_REPERE + (_j8 - _iv) / RT_TICKS, 4);
var _jh = _it.videoTracks[_j9]; _jh.overwriteClip(_iz, rtT(_j7));
for (_iy = 0; _iy < _jh.clips.numItems; _iy++) if (Math.abs(Number(_jh.clips[_iy].start.ticks) - _j7) < _iu / 2) _is = _jh.clips[_iy];
if (!_is) return "ERR:Calque non posé.";
if (Math.abs(Number(_is.end.ticks) - _j8) > _iu / 2) _is.end = rtT(_j8);
_is.name = _ir.nom;
var _ji = qe.project.getActiveSequence().getVideoTrackAt(_j9), _jj = null;
for (_iy = 0; _iy < _ji.numItems; _iy++) { var _jk = _ji.getItemAt(_iy); if (_jk && _jk.type === "Clip" && String(_jk.start.ticks) === String(_is.start.ticks)) { _jj = _jk; break; } }
if (!_jj) { _is.remove(false, false); return "ERR:Calque introuvable."; }
for (_iw = 0; _iw < _j2.length; _iw++) _jj.addVideoEffect(qe.project.getVideoEffectByName(_j2[_iw]));
var _jl = _j2.length, _jm = _is.inPoint.seconds, _jn = 0;
for (_iw = 0; _iw < _jl; _iw++) {
var _jo = _ir.effets[_iw], _jp = _is.components[2 + _jl - 1 - _iw];
if (!_jp || _jp.matchName !== RT_FX[_jo.n][0]) { _is.remove(false, false); return "ERR:Ordre des effets inattendu (" + _jo.n + ")."; }
for (_ix = 0; _ix < _jo.fixe.length; _ix++) { var _jq = _jo.fixe[_ix][1]; _jp.properties[_jo.fixe[_ix][0]].setValue(_jq === "oui" ? true : (_jq === "non" ? false : _jq), false); }
for (_ix = 0; _ix < _jo.anim.length; _ix++) {
var _jr = _jp.properties[_jo.anim[_ix][0]], _js = _jo.anim[_ix][1];
if (_js.length === 1) { _jr.setValue(_js[0][1], false); continue; }
_jr.setTimeVarying(true);
for (_iy = 0; _iy < _js.length; _iy++) { var _jt = new Time(); _jt.seconds = _jm + (_js[_iy][0] - _ir.de) / _ir.fps; _jr.addKey(_jt); _jr.setValueAtKey(_jt, _js[_iy][1], false); _jn++; }
}
}
if (_ir.fondu) { var _ju = _is.components[0].properties[0]; _ju.setTimeVarying(true); for (_iy = 0; _iy < _ir.fondu.length; _iy++) { var _jv = new Time(); _jv.seconds = _jm + (_ir.fondu[_iy][0] - _ir.de) / _ir.fps; _ju.addKey(_jv); _ju.setValueAtKey(_jv, _ir.fondu[_iy][1], false); } }
try { var _jw = _it.getSelection(); for (_iw = 0; _jw && _iw < _jw.length; _iw++) _jw[_iw].setSelected(false, false); _is.setSelected(false, true); } catch (_k2) {}
return "OK:" + _jn + "/" + _j9 + "/" + _is.start.ticks + "/" + (_j5 ? 0 : _jd);
} catch (_k3) { try { if (_is) _is.remove(false, false); } catch (_k4) {} return "ERR:" + _k3.toString() + " (ligne " + _k3.line + ")"; }
}
var RT_SUITE = {};
function rtPetit(_k5) {
var _k6 = Number(_k5.frameSizeHorizontal), _k7 = Number(_k5.frameSizeVertical), _k8 = 960 / Math.max(_k6, _k7), _k9 = Math.round(_k6 * _k8 / 2) * 2, _ka = Math.round(_k7 * _k8 / 2) * 2, _kb = "p" + _k9 + "x" + _ka, _kc = rtPreset("jpg"), _kd, _ke, _kf; if (_k8 >= 1 || !_kc) return _kc;
if (RT_SUITE[_kb] === null) return _kc; if (RT_SUITE[_kb] && new File(RT_SUITE[_kb]).exists) return RT_SUITE[_kb];
function _kg(_kh, _ki) { var _kj = _ke.indexOf(">" + _kh + "<"), _kk = _ke.lastIndexOf("<ParamValue>", _kj), _kl = _ke.lastIndexOf("<ExporterParam ", _kj); if (_kj < 0 || _kk < _kl) throw new Error(_kh); _ke = _ke.substring(0, _kk + 12) + _ki + _ke.substring(_ke.indexOf("</ParamValue>", _kk)); }
try {
_kd = new File(_kc); _kd.encoding = "UTF-8"; _kd.open("r"); _ke = _kd.read(); _kd.close(); if (_ke.indexOf('Checksum="546147725">fwAAAA==<') < 0) throw new Error("format"); _ke = _ke.replace('Checksum="546147725">fwAAAA==<', 'Checksum="3062730125">fgAAAA==<'); _kg("ADBEVideoWidth", _k9); _kg("ADBEVideoHeight", _ka);
_kf = new File(Folder.temp.fsName + "/red-suite-" + _k9 + "x" + _ka + ".epr"); _kf.encoding = "UTF-8"; _kf.open("w"); _kf.write(_ke); _kf.close(); return RT_SUITE[_kb] = _kf.exists && _kf.length > 1000 ? _kf.fsName : null;
} catch (_km) { RT_SUITE[_kb] = null; return _kc; }
}
function rtPreset(_kn) {
if (RT_SUITE[_kn] !== undefined) return RT_SUITE[_kn];
var _ko = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""), _kp = [_ko + "/MediaIO", _ko + "/Contents/MediaIO", _ko.replace(/\/[^\/]*$/, "") + "/MediaIO", _ko.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"], _kq = _kn === "png" ? "3F3F3F3F_504E4720/PNG" : "3F3F3F3F_4A504547/JPEG", _kr, _ks;
for (_kr = 0; _kr < _kp.length; _kr++) { _ks = new File(_kp[_kr] + "/systempresets/" + _kq + " Sequence (Match Source).epr"); if (_ks.exists) return RT_SUITE[_kn] = _ks.fsName; }
return RT_SUITE[_kn] = rtCherche(_kp, _kn);
}
function rtCherche(_kt, _ku) {
var _kv, _kw, _kx, _ky, _kz = _ku === "png" ? "PNG" : "JPEG";
for (_kv = 0; _kv < _kt.length; _kv++) try { _kx = new Folder(_kt[_kv] + "/systempresets"); if (!_kx.exists) continue; _kx = _kx.getFiles(); for (_kw = 0; _kw < _kx.length; _kw++) { if (!(_kx[_kw] instanceof Folder)) continue; _ky = _kx[_kw].getFiles(_kz + " Sequence (Match Source)*.epr"); if (_ky.length) return _ky[0].fsName; } } catch (_l0) {}
return null;
}
function rtBilan() {
var _l1 = app.project.activeSequence, _l2 = ["premiere " + app.version, "systeme " + $.os, "chemin " + app.path, "suite " + rtPreset("jpg")];
if (_l1) { _l2.push("petite suite " + rtPetit(_l1)); _l2.push("sequence " + _l1.frameSizeHorizontal + "x" + _l1.frameSizeVertical + " " + Math.round(RT_TICKS / Number(_l1.timebase) * 100) / 100 + " ips, " + _l1.videoTracks.numTracks + " pistes"); }
return _l2.join("\n");
}
function rtPile(_l3) { return _l3 > 0 ? (Math.round(_l3 * RT_TICKS) + .5) / RT_TICKS : _l3; }
function rtSuite(_l4, _l5, _l6, _l7, _l8, _l9) {
var _la = _l9 ? rtPetit(_l4) : rtPreset(_l8), _lb = Number(_l4.timebase), _lc, _ld, _le, _lf, _lg, _lh = true, _li, _lj; if (!_la) return false;
for (_le = 0; _le < _l7.length && !_lc; _le++) if (_l7[_le]) _lc = new Folder(_l7[_le] + "_s");
try {
if (!_lc.exists && !_lc.create()) return false; _li = Number(_l4.getInPoint()); _lj = Number(_l4.getOutPoint());
try { _l4.setInPoint((_l5 + _lb / 4) / RT_TICKS); _l4.setOutPoint((_l5 + (_l6 + .25) * _lb) / RT_TICKS);  _l4.exportAsMediaDirect(new File(_lc.fsName + "/im." + _l8).fsName, _la, 1); } catch (_lk) { _lh = false; }
try { _l4.setInPoint(rtPile(_li)); _l4.setOutPoint(rtPile(_lj)); } catch (_ll) {}
_ld = _lc.getFiles("*." + _l8); _ld.sort(function (_lm, _ln) { return parseInt(_lm.name.replace(/\D/g, ""), 10) - parseInt(_ln.name.replace(/\D/g, ""), 10); });
if (_l9 && !_ld.length && _la !== rtPreset(_l8)) { for (_le in RT_SUITE) if (RT_SUITE[_le] === _la) RT_SUITE[_le] = null; return rtSuite(_l4, _l5, _l6, _l7, _l8); }
if (_ld.length !== _l6) _lh = false;
for (_lf = 0; _lf < _ld.length; _lf++) {
if (!_lh || !_l7[_lf]) { _ld[_lf].remove(); continue; }
_lg = new File(_l7[_lf] + "." + _l8); if (_lg.exists) _lg.remove(); if (!_ld[_lf].copy(_lg.fsName)) _lh = false; _ld[_lf].remove();
}
_lc.remove(); return _lh;
} catch (_lo) { return false; }
}
function rtPhotoPng(_lp) {
var _lq = app.project.activeSequence; if (rtSuite(_lq, Number(_lq.getPlayerPosition().ticks), 1, [_lp], "png")) return;
var _lr = new File(_lp).fsName, _ls = new File(_lr + ".png"), _lt = [_lr, _lr + ".png", _lp], _lu, _lv, _lw, _lx, _ly; if (_ls.exists) _ls.remove(); app.enableQE();
for (_lu = 0; _lu < _lt.length; _lu++) {
try { var _lz = qe.project.getActiveSequence(); _lz.exportFramePNG(_lz.CTI.timecode, _lt[_lu]); } catch (_m0) { if (_lu === _lt.length - 1) throw _m0; }
for (_lv = 0; _lv < 8; _lv++) {
if (_ls.exists && _ls.length > 0) return;
_lx = [_lr, _lr + ".png.png"]; for (_lw = 0; _lw < 2; _lw++) { _ly = new File(_lx[_lw]); if (_ly.exists && _ly.length > 0 && _ly.rename(_ls.name)) return; }
$.sleep(60);
}
}
throw new Error("Premiere n'a pas écrit l'image dans " + _ls.parent.fsName);
}
function rtImages(_m1) {
var _m2 = app.project.activeSequence, _m3 = null, _m4 = [];
function _m5() { for (var _me = 0; _me < _m4.length; _me++) _m4[_me].disabled = false; if (_m3 !== null) _m2.setPlayerPosition(String(_m3)); }
try {
var _m6 = eval("(" + rtInfo() + ")"); if (_m6.err) return "ERR:" + _m6.err; if (!_m6.coupe) { if (_m6.sousPiste < 0) return "ERR:pas de plan"; _m6.coupe = _m6.pos; }
for (var _m7 = 0; _m7 < _m2.videoTracks.numTracks; _m7++) for (var _m8 = 0; _m8 < _m2.videoTracks[_m7].clips.numItems; _m8++) { var _m9 = _m2.videoTracks[_m7].clips[_m8]; if (rtEstRed(_m9) && !_m9.disabled && Math.abs(Number(_m9.start.ticks) - Number(_m6.coupe)) < RT_TICKS * 20) { _m9.disabled = true; _m4.push(_m9); } }
app.enableQE(); _m3 = _m2.getPlayerPosition().ticks;
var _ma = Number(_m2.timebase), _mb = Number(_m6.coupe);
var _mc = [_mb - _ma * Math.max(1, Math.min(Math.round(_m6.fps * .28), _m6.avant - 1)), _mb + _ma * Math.max(0, Math.min(Math.round(_m6.fps * .8), _m6.apres - 2))];
if (_m6.avant < 1) _mc[0] = _mc[1];
for (var _md = 0; _md < 2; _md++) { _m2.setPlayerPosition(String(Math.round(_mc[_md]))); rtPhotoPng(_m1 + "/red-apercu-" + (_md ? "b" : "a")); }
_m5();
return "OK";
} catch (_mf) { _m5(); return "ERR:" + _mf.toString(); }
}
var CO_NOM = "COLORI RED", CO_LUM = "AE.ADBE Lumetri", CO_CDL = "AE.ADBE AEASCCDL";
var CO_MARQUE = 37;
var CO_BASE = "COLORI 709";
function coEstBase(_mg) { return _mg.name.indexOf(CO_BASE) === 0 && rtAdj(_mg); }
function coEstStyle(_mh) { return _mh.name.indexOf(CO_NOM) === 0 && rtAdj(_mh); }
function coNotre(_mi) {
for (var _mj = 0; _mj < _mi.components.numItems; _mj++) { var _mk = _mi.components[_mj]; if (_mk.matchName !== CO_LUM) continue; try { if (Math.abs(Number(_mk.properties[113].getValue()) - CO_MARQUE) < 0.01) return _mk; } catch (_ml) {} }
return null;
}
function coPlan(_mm, _mn) { var _mo = app.project.activeSequence.videoTracks[_mm]; if (!_mo) return null; for (var _mp = 0; _mp < _mo.clips.numItems; _mp++) if (String(_mo.clips[_mp].start.ticks) === String(_mn)) return _mo.clips[_mp]; return null; }
function coQe(_mq, _mr) { app.enableQE(); var _ms = qe.project.getActiveSequence().getVideoTrackAt(_mq); for (var _mt = 0; _mt < _ms.numItems; _mt++) { var _mu = _ms.getItemAt(_mt); if (_mu && _mu.type === "Clip" && String(_mu.start.ticks) === String(_mr)) return _mu; } return null; }
function coEffet(_mv) { app.enableQE(); var _mw = qe.project.getVideoEffectList(), _mx, _my; for (_my = 0; _my < _mv.length; _my++) for (_mx = 0; _mx < _mw.length; _mx++) if ((typeof _mw[_mx] === "string" ? _mw[_mx] : _mw[_mx].name) === _mv[_my]) return _mv[_my]; return null; }
function coFilme(_mz) {
if (rtAdj(_mz) || rtOff(_mz) || rtEstRed(_mz) || lumEst(_mz) || poEst(_mz)) return false;
try { var _n0 = _mz.projectItem; if (!_n0) return false; return _n0.isSequence() || _n0.getMediaPath() !== ""; } catch (_n1) { return false; }
}
function coListe(_n2) {
try {
var _n3 = app.project.activeSequence; if (!_n3) return rtJson({ err: "Ouvre une séquence d'abord." });
var _n4 = [], _n5, _n6, _n7 = 0, _n8 = null, _n9 = null;
for (_n5 = 0; _n5 < _n3.videoTracks.numTracks; _n5++) {
var _na = _n3.videoTracks[_n5];
for (_n6 = 0; _n6 < _na.clips.numItems; _n6++) {
var _nb = _na.clips[_n6]; if (coEstStyle(_nb)) { _n8 = _nb.name; continue; } if (coEstBase(_nb)) { _n9 = Math.round(_nb.components[0].properties[0].getValue()); continue; }
if (!coFilme(_nb)) continue; if (Number(_nb.end.ticks) > _n7) _n7 = Number(_nb.end.ticks);
if (_na.isMuted() || _na.isLocked() || (_n2 && !_nb.isSelected())) continue;
_n4.push({ p: _n5, s: String(_nb.start.ticks), e: String(_nb.end.ticks), nom: _nb.name, m: _nb.projectItem.nodeId, fait: coNotre(_nb) ? true : false });
}
}
_n4.sort(function (_nc, _nd) { return Number(_nc.s) - Number(_nd.s) || _nc.p - _nd.p; });
return rtJson({ id: _n3.sequenceID, nom: _n3.name, w: Number(_n3.frameSizeHorizontal), h: Number(_n3.frameSizeVertical), pos: String(_n3.getPlayerPosition().ticks), fin: String(_n7), style: _n8, base: _n9, modele: rtModele(_n3) ? true : false, plans: _n4 });
} catch (_ne) { return rtJson({ err: _ne.toString() + " (ligne " + _ne.line + ")" }); }
}
function coEcrit(_nf, _ng, _nh, _ni) {
var _nj = coNotre(_nf), _nk;
if (!_nj) {
var _nl = _nf.components.numItems, _nm = coEffet(["Couleur Lumetri", "Lumetri Color"]), _nn = coQe(_ng, _nh);
if (!_nm || !_nn) return "ERR:Effet Couleur Lumetri introuvable.";
_nn.addVideoEffect(qe.project.getVideoEffectByName(_nm));
if (_nf.components.numItems !== _nl + 1 || _nf.components[2].matchName !== CO_LUM) return "ERR:Effet non posé.";
_nj = _nf.components[2]; _nj.properties[113].setValue(CO_MARQUE, false);
if (!coNotre(_nf)) return "ERR:Effet non reconnu.";
}
for (_nk = 0; _nk < _ni.length; _nk++) _nj.properties[_ni[_nk][0]].setValue(_ni[_nk][1], false);
return "OK";
}
function coRegle(_no, _np, _nq, _nr) {
try { var _ns = app.project.activeSequence; if (!_ns || _ns.sequenceID !== _no) return "ERR:La séquence a changé."; var _nt = coPlan(_np, _nq); if (!_nt) return "ERR:Plan introuvable."; return coEcrit(_nt, _np, _nq, _nr); } catch (_nu) { return "ERR:" + _nu.toString(); }
}
function coRendu(_nv, _nw, _nx, _ny, _nz) {
var _o0 = app.project.activeSequence, _o1 = [], _o2 = "OK";
try {
if (!_o0 || _o0.sequenceID !== _nv) return "ERR:La séquence a changé."; var _o3 = coPlan(_nw, _nx); if (!_o3) return "ERR:Plan introuvable.";
if (_ny) { _o2 = coEcrit(_o3, _nw, _nx, _ny); if (_o2 !== "OK") return _o2; }
var _o4 = Number(_o0.timebase), _o5 = Number(_o3.start.ticks) + Math.floor((Number(_o3.end.ticks) - Number(_o3.start.ticks)) / _o4 / 2) * _o4;
for (var _o6 = _nw + 1; _o6 < _o0.videoTracks.numTracks; _o6++) for (var _o7 = 0; _o7 < _o0.videoTracks[_o6].clips.numItems; _o7++) { var _o8 = _o0.videoTracks[_o6].clips[_o7]; if (Number(_o8.start.ticks) <= _o5 && Number(_o8.end.ticks) > _o5 && !rtOff(_o8) && !coEstBase(_o8)) { _o8.disabled = true; _o1.push(_o8); } }
app.enableQE(); _o0.setPlayerPosition(String(_o5)); rtPhotoPng(_nz);
} catch (_oa) { _o2 = "ERR:" + _oa.toString(); }
for (var _o9 = 0; _o9 < _o1.length; _o9++) try { _o1[_o9].disabled = false; } catch (_ob) {}
return _o2;
}
function coImage(_oc) {
var _od = app.project.activeSequence, _oe = [], _of = "OK", _og, _oh; if (!_od) return "ERR:Ouvre une séquence d'abord.";
try {
for (_og = 0; _og < _od.videoTracks.numTracks; _og++) for (_oh = 0; _oh < _od.videoTracks[_og].clips.numItems; _oh++) { var _oi = _od.videoTracks[_og].clips[_oh]; if (coEstStyle(_oi) && !rtOff(_oi)) { _oi.disabled = true; _oe.push(_oi); } }
rtPhotoPng(_oc);
} catch (_oj) { _of = "ERR:" + _oj.toString(); }
for (_oh = 0; _oh < _oe.length; _oh++) try { _oe[_oh].disabled = false; } catch (_ok) {}
return _of;
}
function coPos() { try { var _ol = app.project.activeSequence; return _ol ? "OK:" + _ol.sequenceID + "|" + _ol.getPlayerPosition().ticks : "NON"; } catch (_om) { return "NON"; } }
function coVue(_on) { try { var _oo = app.project.activeSequence; if (!_oo) return "NON"; app.enableQE(); lumPhoto(_on); var _op = coTrouveStyle(_oo); return "OK:" + (_op && !rtOff(_op.c) ? 1 : 0); } catch (_oq) { return "ERR:" + _oq.toString(); } }
function coVa(_or) { try { app.project.activeSequence.setPlayerPosition(String(_or)); return "OK"; } catch (_os) { return "ERR:" + _os.toString(); } }
function coEnleve(_ot) {
try {
var _ou = app.project.activeSequence, _ov = 0, _ow = 0, _ox, _oy, _oz; if (!_ou) return "ERR:Ouvre une séquence d'abord.";
for (_ox = 0; _ox < _ou.videoTracks.numTracks; _ox++) for (_oy = 0; _oy < _ou.videoTracks[_ox].clips.numItems; _oy++) {
var _p0 = _ou.videoTracks[_ox].clips[_oy], _p1; if (rtAdj(_p0) || (_ot && !_p0.isSelected())) continue; _p1 = coNotre(_p0); if (!_p1) continue;
var _p2 = -1; for (_oz = 0; _oz < _p0.components.numItems; _oz++) if (_p0.components[_oz].matchName === CO_LUM) { _p2++; var _p3 = _p0.components[_oz]; if (Math.abs(Number(_p3.properties[113].getValue()) - CO_MARQUE) < 0.01) break; }
var _p4 = coQe(_ox, _p0.start.ticks), _p5 = -1, _p6 = _p0.components.numItems;
for (_oz = 0; _p4 && _oz < _p4.numComponents; _oz++) { var _p7 = _p4.getComponentAt(_oz); if (_p7 && /Lumetri/.test(String(_p7.name))) { _p5++; if (_p5 === _p2) { try { _p7.remove(); } catch (_p9) {} break; } } }
if (_p0.components.numItems < _p6 && !coNotre(_p0)) { _ov++; continue; }
_p1 = coNotre(_p0); if (_p1) { var _p8 = [14, 15, 19, 20, 21, 22, 24]; for (_oz = 0; _oz < _p8.length; _oz++) _p1.properties[_p8[_oz]].setValue(0, false); _ow++; }
}
return "OK:" + _ov + "/" + _ow;
} catch (_pa) { return "ERR:" + _pa.toString() + " (ligne " + _pa.line + ")"; }
}
function coVoir(_pb) {
try { var _pc = app.project.activeSequence, _pd = 0; for (var _pe = 0; _pe < _pc.videoTracks.numTracks; _pe++) for (var _pf = 0; _pf < _pc.videoTracks[_pe].clips.numItems; _pf++) { var _pg = _pc.videoTracks[_pe].clips[_pf]; if (coEstStyle(_pg)) { _pg.disabled = !_pb; _pd++; } } return "OK:" + _pd; } catch (_ph) { return "ERR:" + _ph.toString(); }
}
function coLutCherche() { try { var _pi = [Folder.myDocuments.fsName + "/LUT RED", Folder.desktop.fsName + "/Ressources/LUT conversion panasonic"], _pj, _pk; for (_pj = 0; _pj < _pi.length; _pj++) { var _pl = new Folder(_pi[_pj]).getFiles("*.cube"), _pm = null; for (_pk = 0; _pl && _pk < _pl.length; _pk++) if (!/^\._/.test(_pl[_pk].name) && /v-?709/i.test(decodeURI(_pl[_pk].name)) && !_pm) _pm = _pl[_pk]; if (_pm) return "OK:" + _pm.fsName; } return "OK:"; } catch (_pn) { return "OK:"; } }
function coBaseModele(_po) { var _pp = rtDossier(false); if (!_pp) return null; for (var _pq = 0; _pq < _pp.children.numItems; _pq++) if (_pp.children[_pq].name === _po) return _pp.children[_pq]; return null; }
function coBasePret(_pr) { return coBaseModele(_pr) ? "OK:1" : "OK:0"; }
function coBaseImport(_ps, _pt) {
var _pu = app.project.activeSequence.sequenceID;
try {
var _pv = rtDossier(true); app.project.importFiles([_ps], true, _pv, false);
function _pw(_pz) { for (var _q0 = _pz.children.numItems - 1; _q0 >= 0; _q0--) { var _q1 = _pz.children[_q0]; if (_q1.type === 2) _pw(_q1); else if (_q1.isSequence() && _q1.name === "RED_TMP") { for (var _q2 = app.project.sequences.numSequences - 1; _q2 >= 0; _q2--) if (app.project.sequences[_q2].projectItem.nodeId === _q1.nodeId) { app.project.deleteSequence(app.project.sequences[_q2]); break; } } else if (_q1.name === _pt && _pz !== _pv) _q1.moveBin(_pv); } }
_pw(_pv); var _px = app.project.rootItem; for (var _py = _px.children.numItems - 1; _py >= 0; _py--) if (_px.children[_py].name === _pt) _px.children[_py].moveBin(_pv);
rtRetour(_pu); return coBaseModele(_pt) ? "OK" : "ERR:Calque 709 introuvable après import.";
} catch (_q3) { rtRetour(_pu); return "ERR:" + _q3.toString() + " (ligne " + _q3.line + ")"; }
}
function coTrouveBase(_q4) { for (var _q5 = 0; _q5 < _q4.videoTracks.numTracks; _q5++) for (var _q6 = 0; _q6 < _q4.videoTracks[_q5].clips.numItems; _q6++) if (coEstBase(_q4.videoTracks[_q5].clips[_q6])) return { c: _q4.videoTracks[_q5].clips[_q6], p: _q5 }; return null; }
function coBase(_q7) {
var _q8 = null;
try {
var _q9 = app.project.activeSequence, _qa, _qb, _qc; if (!_q9 || _q9.sequenceID !== _q7.id) return "ERR:La séquence a changé."; var _qd = coTrouveBase(_q9), _qe = _qd ? _qd.c : null, _qf = Number(_q9.timebase), _qg = Number(_q7.fin), _qh = _qd ? _qd.p : -1;
if (_q7.nom && (!_qe || _qe.projectItem.name !== _q7.nom)) {
var _qi = coBaseModele(_q7.nom), _qj = -1; if (!_qi) return "ERR:Calque 709 absent."; if (!(_qg > 0)) return "ERR:La séquence est vide.";
if (_qe) { _qe.remove(false, false); _qe = null; }
else {
for (_qb = 0; _qb < _q9.videoTracks.numTracks; _qb++) for (_qa = 0; _qa < _q9.videoTracks[_qb].clips.numItems; _qa++) { _qc = _q9.videoTracks[_qb].clips[_qa]; if (coFilme(_qc) && !/\.(png|psd|ai|tif|tiff|jpg|jpeg|gif|mogrt)$/i.test(_qc.projectItem.getMediaPath())) _qj = _qb; }
if (_qj < 0) return "ERR:Aucun plan filmé dans cette séquence."; _qh = _qj + 1;
if (_qh >= _q9.videoTracks.numTracks || _q9.videoTracks[_qh].clips.numItems || _q9.videoTracks[_qh].isLocked() || _q9.videoTracks[_qh].isMuted()) { var _qk = _q9.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _qh, 0); if (_q9.videoTracks.numTracks <= _qk || _q9.videoTracks[_qh].clips.numItems) return "ERR:Libère la piste vidéo juste au-dessus de tes plans."; }
}
_qi.setInPoint(0, 4); _qi.setOutPoint(_qg / RT_TICKS, 4); _q9.videoTracks[_qh].overwriteClip(_qi, rtT(0)); for (_qa = 0; _qa < _q9.videoTracks[_qh].clips.numItems; _qa++) if (_q9.videoTracks[_qh].clips[_qa].projectItem.name === _q7.nom) _qe = _q9.videoTracks[_qh].clips[_qa]; if (!_qe) return "ERR:Calque non posé."; _q8 = _qe; _qe.name = CO_BASE + " " + _q7.lut;
}
if (!_qe) return "ERR:Pose d'abord la base 709."; if (_qg > 0 && Math.abs(Number(_qe.end.ticks) - _qg) > _qf / 2) _qe.end = rtT(_qg);
_qe.components[0].properties[0].setValue(_q7.dose, true); if (rtOff(_qe)) _qe.disabled = false; return "OK:" + (_q8 ? 1 : 0);
} catch (_ql) { try { if (_q8) _q8.remove(false, false); } catch (_qm) {} return "ERR:" + _ql.toString() + " (ligne " + _ql.line + ")"; }
}
function coBaseEnleve() { try { var _qn = app.project.activeSequence, _qo = 0, _qp; while (_qo < 20 && (_qp = coTrouveBase(_qn))) { _qp.c.remove(false, false); _qo++; } return "OK:" + _qo; } catch (_qq) { return "ERR:" + _qq.toString(); } }
function coTrouveStyle(_qr) { for (var _qs = _qr.videoTracks.numTracks - 1; _qs >= 0; _qs--) for (var _qt = 0; _qt < _qr.videoTracks[_qs].clips.numItems; _qt++) if (coEstStyle(_qr.videoTracks[_qs].clips[_qt])) return { c: _qr.videoTracks[_qs].clips[_qt], p: _qs }; return null; }
function coStyleEnleve() { try { var _qu = app.project.activeSequence, _qv = 0, _qw; while (_qv < 20 && (_qw = coTrouveStyle(_qu))) { _qw.c.remove(false, false); _qv++; } return "OK:" + _qv; } catch (_qx) { return "ERR:" + _qx.toString(); } }
function coTrouveFx(_qy, _qz) {
for (var _r0 = 0; _r0 < _qy.components.numItems; _r0++) { var _r1 = _qy.components[_r0]; if (_r1.matchName !== _qz.m) continue; if (!_qz.sel || Math.abs(Number(_r1.properties[_qz.sel[0]].getValue()) - _qz.sel[1]) < 1) return { k: _r1, i: _r0 }; }
return null;
}
function coPoseFx(_r2, _r3, _r4) {
var _r5 = _r2.components.numItems, _r6 = coQe(_r3, _r2.start.ticks); if (!_r6) return null; _r6.addVideoEffect(qe.project.getVideoEffectByName(_r4)); return _r2.components.numItems === _r5 + 1 ? _r2.components[2] : null;
}
function coRegleFx(_r7, _r8) { var _r9; if (_r8.coul) _r7.properties[_r8.coul[0]].setColorValue(255, _r8.coul[1], _r8.coul[2], _r8.coul[3], false); for (_r9 = 0; _r9 < _r8.v.length; _r9++) _r7.properties[_r8.v[_r9][0]].setValue(_r8.v[_r9][1], false); }
function coStyle(_ra) {
var _rb = null, _rc = null;
try {
var _rd = app.project.activeSequence, _re, _rf, _rg, _rh; if (!_rd || _rd.sequenceID !== _ra.id) return "ERR:La séquence a changé.";
_re = Number(_rd.timebase); var _ri = coTrouveStyle(_rd), _rj = _ri ? _ri.c : null, _rk = _ra.fx || [], _rl = _ri ? _ri.p : -1, _rm = 0, _rn = Number(_ra.fin), _ro = [], _rp, _rq;
if (_rj) {
var _rr = 1e9, _rs = false;
for (_rf = 0; _rf < _rk.length; _rf++) { _rq = coTrouveFx(_rj, _rk[_rf]); if (_rq) { if (_rq.i > _rr) _rs = true; _rr = _rq.i; } }
for (_rf = 0; _rf < _rk.length; _rf++) if (_rk[_rf].on && !coTrouveFx(_rj, _rk[_rf])) { if (_rk[_rf].avant) _rs = true; for (_rg = _rf + 1; _rg < _rk.length; _rg++) if (coTrouveFx(_rj, _rk[_rg])) _rs = true; }
if (_rs) { _rc = { d: Number(_rj.start.ticks), f: Number(_rj.end.ticks) }; if (_rd.videoTracks[_rl].isLocked()) return "ERR:La piste du style est verrouillée."; }
}
if (!_rj || _rc) {
var _rt = rtModele(_rd), _ru = [coEffet(["ASC CDL"]), coEffet(["Couleur Lumetri", "Lumetri Color"])], _rv = -1;
if (!_rt) return "ERR:Calque modèle absent."; if (!_ru[0] || !_ru[1]) return "ERR:Effet couleur introuvable dans ce Premiere."; if (!(_rn > 0)) return "ERR:La séquence est vide.";
if (_rc) { _rm = _rc.d; _rn = _rc.f; _rj.remove(false, false); }
else {
for (_rh = 0; _rh < _rd.videoTracks.numTracks; _rh++) if (_rd.videoTracks[_rh].clips.numItems) _rv = _rh;
for (_rh = _rv + 1; _rh < _rd.videoTracks.numTracks && _rl < 0; _rh++) if (!_rd.videoTracks[_rh].isLocked() && !_rd.videoTracks[_rh].isMuted()) _rl = _rh;
if (_rl < 0) { var _rw = _rd.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _rw, 0); if (_rd.videoTracks.numTracks <= _rw) return "ERR:Ajoute une piste vidéo en haut."; _rl = _rw; }
}
_rt.setInPoint(0, 4); _rt.setOutPoint((_rn - _rm) / RT_TICKS, 4); _rd.videoTracks[_rl].overwriteClip(_rt, rtT(_rm)); _rj = null;
for (_rf = 0; _rf < _rd.videoTracks[_rl].clips.numItems; _rf++) if (Math.abs(Number(_rd.videoTracks[_rl].clips[_rf].start.ticks) - _rm) < _re / 2) _rj = _rd.videoTracks[_rl].clips[_rf];
if (!_rj) return "ERR:Calque non posé."; _rb = _rj;
if (Math.abs(Number(_rj.end.ticks) - _rn) > _re / 2) _rj.end = rtT(_rn);
_rj.name = CO_NOM;
for (_rf = 0; _rf < _rk.length; _rf++) if (_rk[_rf].avant && _rk[_rf].on) { _rp = coEffet(_rk[_rf].noms); if (_rp) coPoseFx(_rj, _rl, _rp); }
if (!coPoseFx(_rj, _rl, _ru[0]) || !coPoseFx(_rj, _rl, _ru[1])) { _rj.remove(false, false); return "ERR:Effets du style non posés."; }
}
var _rx = null, _ry = null; for (_rg = 0; _rg < _rj.components.numItems; _rg++) { if (_rj.components[_rg].matchName === CO_CDL) _rx = _rj.components[_rg]; if (_rj.components[_rg].matchName === CO_LUM) _ry = _rj.components[_rg]; }
if (!_rx || !_ry) { if (_rb) _rb.remove(false, false); return "ERR:Effets du style introuvables."; }
for (_rf = 0; _rf < _ra.cdl.length; _rf++) _rx.properties[_rf].setValue(_ra.cdl[_rf], false);
for (_rf = 0; _rf < _ra.lum.length; _rf++) _ry.properties[_ra.lum[_rf][0]].setValue(_ra.lum[_rf][1], false);
for (_rf = 0; _rf < _rk.length; _rf++) {
_rq = coTrouveFx(_rj, _rk[_rf]); if (!_rq && !_rk[_rf].on) continue;
if (!_rq) { _rp = coEffet(_rk[_rf].noms); _rg = _rp ? coPoseFx(_rj, _rl, _rp) : null; if (!_rg) { _ro.push(_rk[_rf].k); continue; } } else _rg = _rq.k;
coRegleFx(_rg, _rk[_rf]);
}
_rj.components[0].properties[0].setValue(_ra.force, true); _rj.name = _ra.nom; if (rtOff(_rj)) _rj.disabled = false;
return "OK:" + Math.round(Number(_rj.end.ticks) / _re) + "/" + Math.round(Number(_ra.fin) / _re) + "/" + _ro.join(",");
} catch (_rz) { try { if (_rb) _rb.remove(false, false); } catch (_s0) {} return "ERR:" + _rz.toString() + " (ligne " + _rz.line + ")"; }
}
var SFX_NOM = "SFX · ";
function sfxItem(_s1) {
var _s2 = app.project.rootItem, _s3 = null, _s4, _s5 = new File(_s1).fsName; for (_s4 = 0; _s4 < _s2.children.numItems; _s4++) if (_s2.children[_s4].name === "RED SFX" && _s2.children[_s4].type === 2) _s3 = _s2.children[_s4];
if (!_s3) _s3 = _s2.createBin("RED SFX");
function _s6() { for (var _s8 = _s3.children.numItems - 1; _s8 >= 0; _s8--) try { if (new File(_s3.children[_s8].getMediaPath()).fsName === _s5) return _s3.children[_s8]; } catch (_s9) {} return null; }
var _s7 = _s6(); if (_s7) return _s7; if (!new File(_s1).exists) return null; app.project.importFiles([_s5], true, _s3, false); return _s6();
}
function sfxTrouve(_sa, _sb, _sc) { if (_sb >= _sa.audioTracks.numTracks) return null; var _sd = _sa.audioTracks[_sb].clips; for (var _se = 0; _se < _sd.numItems; _se++) if (String(_sd[_se].start.ticks) === String(_sc) && _sd[_se].name.indexOf(SFX_NOM) === 0) return _sd[_se]; return null; }
function sfxPose(_sf) {
var _sg = null;
try {
var _sh = app.project.activeSequence, _si, _sj; if (!_sh) return "ERR:Ouvre une séquence d'abord."; if (_sf.seq && _sf.seq !== _sh.sequenceID) return "ERR:La séquence a changé.";
var _sk = sfxItem(_sf.f); if (!_sk) return "ERR:Son introuvable : " + _sf.nom;
var _sl = Number(_sh.timebase), _sm = RT_TICKS, _sn = Number(_sf.cible), _so = _sn - _sf.pic / _sf.v * _sm, _sp = 0; if (_so < 0) { _sp = -_so / _sm * _sf.v; _so = 0; }
_so = Math.round(_so / _sl) * _sl; var _sq = _so + (_sf.fin - _sp) / _sf.v * _sm, _sr = _sl * 4, _ss = _so + (_sf.duree - _sp) * _sm; if (_sq - _so < _sl * 2) return "ERR:Son trop court à cet endroit.";
var _st = _sf.ancien ? sfxTrouve(_sh, _sf.ancien.piste, _sf.ancien.start) : null, _su = _st ? _sf.ancien.piste : -1; if (_st) _st.remove(false, false);
function _sv(_t5) { var _t6 = _sh.audioTracks[_t5]; try { if (_t6.isLocked() || _t6.isMuted()) return false; } catch (_t8) {} for (var _t7 = 0; _t7 < _t6.clips.numItems; _t7++) if (Number(_t6.clips[_t7].start.ticks) < Math.max(_sq, _ss) + _sr && Number(_t6.clips[_t7].end.ticks) > _so - _sr) return false; return true; }
var _sw = _su >= 0 && _sv(_su) ? _su : -1; for (_sj = 1; _sj < _sh.audioTracks.numTracks && _sw < 0; _sj++) if (_sv(_sj)) _sw = _sj;
app.enableQE(); if (_sw < 0) { var _sx = _sh.audioTracks.numTracks; qe.project.getActiveSequence().addTracks(0, 0, 1, 1, _sx); if (_sh.audioTracks.numTracks <= _sx) return "ERR:Ajoute une piste audio libre."; _sw = _sx; }
_sk.setInPoint(_sp, 4); _sk.setOutPoint(_sf.duree, 4); var _sy = _sh.audioTracks[_sw]; _sy.overwriteClip(_sk, rtT(_so));
for (_si = 0; _si < _sy.clips.numItems; _si++) if (Math.abs(Number(_sy.clips[_si].start.ticks) - _so) < _sl / 2) _sg = _sy.clips[_si]; if (!_sg) return "ERR:Son non posé.";
_sg.name = SFX_NOM + _sf.nom; var _sz = 1;
if (Math.abs(_sf.v - 1) > 0.004) {
var _t0 = qe.project.getActiveSequence().getAudioTrackAt(_sw), _t1 = null; for (_si = 0; _si < _t0.numItems; _si++) { var _t2 = _t0.getItemAt(_si); if (_t2 && _t2.type === "Clip" && String(_t2.start.ticks) === String(_sg.start.ticks)) _t1 = _t2; }
if (_t1) _t1.setSpeed(_sf.v, "", false, _sf.ton === true, false);
_sz = Number(_sg.getSpeed()) || 1; if (Math.abs(_sz - 1) < 0.004 && _t1) _sz = _sf.v;
}
_sg.end = rtT(Number(_sg.start.ticks) + Math.max(_sl, Math.round((_sf.fin - _sp) / _sz * _sm / _sl) * _sl));
var _t3 = _sn - (Number(_sg.start.ticks) + (_sf.pic - _sp) / _sz * _sm); if (!_sp && Math.abs(_t3) > _sl / 2 && Math.abs(_t3) < _sr) { var _t4 = new Time(); _t4.ticks = String(Math.round(_t3 / _sl) * _sl); _sg.move(_t4); }
_sg.components[0].properties[1].setValue(Math.pow(10, (Math.min(15, _sf.db) - 15) / 20), true);
return "OK:" + _sw + "/" + _sg.start.ticks + "/" + Math.round((Number(_sg.start.ticks) + (_sf.pic - _sp) / _sz * _sm - _sn) / _sm * 1000) + "/" + Math.round(_sz * 100);
} catch (_t9) { try { if (_sg) _sg.remove(false, false); } catch (_ta) {} return "ERR:" + _t9.toString() + " (ligne " + _t9.line + ")"; }
}
function sfxEnleve(_tb) {
try {
var _tc = app.project.activeSequence, _td = 0, _te, _tf, _tg; if (!_tc) return "ERR:Ouvre une séquence d'abord.";
if (_tb) { for (_te = 0; _te < _tb.length; _te++) { _tg = sfxTrouve(_tc, _tb[_te][0], _tb[_te][1]); if (_tg) { _tg.remove(false, false); _td++; } } return "OK:" + _td; }
var _th = Number(_tc.getPlayerPosition().ticks); for (_tf = _tc.audioTracks.numTracks - 1; _tf >= 0 && !_td; _tf--) for (_te = 0; _te < _tc.audioTracks[_tf].clips.numItems; _te++) { _tg = _tc.audioTracks[_tf].clips[_te]; if (_tg.name.indexOf(SFX_NOM) === 0 && Number(_tg.start.ticks) <= _th && Number(_tg.end.ticks) > _th) { _tg.remove(false, false); _td++; break; } }
return "OK:" + _td;
} catch (_ti) { return "ERR:" + _ti.toString(); }
}
var LUM_NOM = "LUMIÈRE ";
function lumEst(_tj) { return _tj.name.indexOf(LUM_NOM) === 0; }
function lumDansPlan(_tk, _tl) {
for (var _tm = _tk.videoTracks.numTracks - 1; _tm >= 0; _tm--) { var _tn = _tk.videoTracks[_tm]; if (_tn.isMuted()) continue; for (var _to = 0; _to < _tn.clips.numItems; _to++) { var _tp = _tn.clips[_to]; if (Number(_tp.start.ticks) <= _tl && Number(_tp.end.ticks) > _tl && !lumEst(_tp) && coFilme(_tp)) return { c: _tp, p: _tm }; } }
return null;
}
function lumFiche(_tq, _tr, _ts) { return { p: _ts, s: String(_tr.start.ticks), e: String(_tr.end.ticks), nom: _tr.name }; }
function lumPlan(_tt) {
try {
var _tu = app.project.activeSequence; if (!_tu) return rtJson({ err: "Ouvre une séquence d'abord." });
var _tv = Number(_tu.getPlayerPosition().ticks), _tw = [], _tx, _ty, _tz, _u0 = null, _u1 = 0, _u2;
for (_tx = 0; _tx < _tu.videoTracks.numTracks; _tx++) for (_ty = 0; _ty < _tu.videoTracks[_tx].clips.numItems; _ty++) { _tz = _tu.videoTracks[_tx].clips[_ty]; if (!_tz.isSelected()) continue; if (lumEst(_tz)) { _u1++; _u0 = { piste: _tx, start: String(_tz.start.ticks), nom: _tz.name }; } else if (_tt && coFilme(_tz)) _tw.push(lumFiche(_tu, _tz, _tx)); }
if (!_tt) { _u2 = lumDansPlan(_tu, _tv); if (_u2) _tw.push(lumFiche(_tu, _u2.c, _u2.p)); }
var _u3 = ""; try { _u3 = new File(app.project.path).parent.fsName; } catch (_u4) {}
return rtJson({ id: _tu.sequenceID, w: Number(_tu.frameSizeHorizontal), h: Number(_tu.frameSizeVertical), im: Number(_tu.timebase), fps: RT_TICKS / Number(_tu.timebase), pos: String(_tv), dossier: _u3, lum: _u1 === 1 ? _u0 : null, plans: _tw });
} catch (_u5) { return rtJson({ err: _u5.toString() + " (ligne " + _u5.line + ")" }); }
}
var lumJpg = true;
function lumPhoto(_u6, _u7) {
var _u8 = app.project.activeSequence; if (rtSuite(_u8, Number(_u8.getPlayerPosition().ticks), 1, [_u6], "jpg", !_u7)) return;
if (lumJpg) { try {
var _u9 = new File(_u6).fsName, _ua = new File(_u9 + ".jpg"), _ub, _uc = new File(_u9), _ud = qe.project.getActiveSequence(); if (_ua.exists) _ua.remove(); _ud.exportFrameJPEG(_ud.CTI.timecode, _u9);
for (_ub = 0; _ub < 8; _ub++) { if (_ua.exists && _ua.length > 0) return; if (_uc.exists && _uc.length > 0 && _uc.rename(_ua.name)) return; $.sleep(40); }
} catch (_ue) {} lumJpg = false; }
rtPhotoPng(_u6);
}
function lumPhotos(_uf, _ug, _uh, _ui, _uj) {
var _uk = app.project.activeSequence, _ul = [], _um = "OK", _un, _uo = null, _up, _uq, _ur;
try {
if (!_uk || _uk.sequenceID !== _uf) return "ERR:La séquence a changé."; var _us = coPlan(_ug, _uh); if (!_us) return "ERR:Le plan a bougé, recommence.";
var _ut = Number(_uk.timebase), _uu = Number(_us.start.ticks), _uv = _uu + _ui[0] * _ut, _uw = _uu + (_ui[_ui.length - 1] + 1) * _ut; _uo = _uk.getPlayerPosition().ticks;
for (_up = _ug + 1; _up < _uk.videoTracks.numTracks; _up++) for (_uq = 0; _uq < _uk.videoTracks[_up].clips.numItems; _uq++) { _un = _uk.videoTracks[_up].clips[_uq]; if (Number(_un.start.ticks) < _uw && Number(_un.end.ticks) > _uv && !rtOff(_un) && !coEstBase(_un)) { _un.disabled = true; _ul.push(_un); } }
app.enableQE(); var _ux = _ui[_ui.length - 1] - _ui[0] + 1, _uy = []; for (_uq = 0; _uq < _ux; _uq++) _uy.push(null); for (_uq = 0; _uq < _ui.length; _uq++) _uy[_ui[_uq] - _ui[0]] = _uj + _ui[_uq];
if (_ux > 3 * _ui.length || !rtSuite(_uk, _uv, _ux, _uy, "jpg", true)) for (_uq = 0; _uq < _ui.length; _uq++) { _uk.setPlayerPosition(String(_uu + _ui[_uq] * _ut)); lumPhoto(_uj + _ui[_uq]); }
} catch (_uz) { _um = "ERR:" + _uz.toString(); }
for (_ur = 0; _ur < _ul.length; _ur++) try { _ul[_ur].disabled = false; } catch (_v0) {}
if (_uo !== null) try { _uk.setPlayerPosition(String(_uo)); } catch (_v1) {}
return _um;
}
function lumItem(_v2) {
var _v3 = app.project.rootItem, _v4 = null, _v5, _v6 = new File(_v2).fsName; for (_v5 = 0; _v5 < _v3.children.numItems; _v5++) if (_v3.children[_v5].name === "RED LUMIÈRES" && _v3.children[_v5].type === 2) _v4 = _v3.children[_v5];
if (!_v4) _v4 = _v3.createBin("RED LUMIÈRES");
function _v7() { for (var _v9 = _v4.children.numItems - 1; _v9 >= 0; _v9--) try { if (new File(_v4.children[_v9].getMediaPath()).fsName === _v6) return _v4.children[_v9]; } catch (_va) {} return null; }
var _v8 = _v7(); if (_v8) return _v8; if (!new File(_v2).exists) return null; app.project.importFiles([_v6], true, _v4, false); return _v7();
}
function lumTrouve(_vb, _vc) { if (!_vc || _vc.piste >= _vb.videoTracks.numTracks) return null; var _vd = _vb.videoTracks[_vc.piste].clips; for (var _ve = 0; _ve < _vd.numItems; _ve++) if (String(_vd[_ve].start.ticks) === String(_vc.start) && lumEst(_vd[_ve])) return _vd[_ve]; return null; }
function lumPose(_vf) {
var _vg = null;
try {
var _vh = app.project.activeSequence, _vi, _vj, _vk; if (!_vh || _vh.sequenceID !== _vf.id) return "ERR:La séquence a changé."; var _vl = coPlan(_vf.p, _vf.s); if (!_vl) return "ERR:Le plan a bougé, recommence.";
var _vm = _vf.suite ? poItem(_vf.f, true, RT_TICKS / Number(_vh.timebase)) : lumItem(_vf.f); if (!_vm) return "ERR:Image de lumière introuvable.";
var _vn = Number(_vh.timebase), _vo = Number(_vl.start.ticks), _vp = Number(_vl.end.ticks), _vq = lumTrouve(_vh, _vf.ancien), _vr = _vq ? _vf.ancien.piste : -1; if (_vq) _vq.remove(false, false);
_vm.setInPoint(0, 4); _vm.setOutPoint((_vp - _vo - _vn / 4) / RT_TICKS, 4); var _vs = _vp;
function _vt(_w2) { var _w3 = _vh.videoTracks[_w2]; if (_w3.isLocked() || _w3.isMuted()) return false; for (var _w4 = 0; _w4 < _w3.clips.numItems; _w4++) if (Number(_w3.clips[_w4].start.ticks) < Math.max(_vp, _vs) - _vn / 2 && Number(_w3.clips[_w4].end.ticks) > _vo + _vn / 2) return false; return true; }
var _vu = _vr > _vf.p && _vt(_vr) ? _vr : -1; for (_vj = _vf.p + 1; _vj < _vh.videoTracks.numTracks && _vu < 0; _vj++) if (_vt(_vj)) _vu = _vj;
if (_vu < 0) { app.enableQE(); var _vv = _vh.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _vv, 0); if (_vh.videoTracks.numTracks <= _vv) return "ERR:Ajoute une piste vidéo libre au-dessus."; _vu = _vv; }
var _vw = _vh.videoTracks[_vu]; _vw.overwriteClip(_vm, rtT(_vo)); for (_vk = 0; _vk < _vw.clips.numItems; _vk++) if (Math.abs(Number(_vw.clips[_vk].start.ticks) - _vo) < _vn / 2) _vg = _vw.clips[_vk]; if (!_vg) return "ERR:Lumière non posée.";
_vg.end = rtT(_vp); if (Math.abs(Number(_vg.end.ticks) - _vp) > _vn) { _vg.remove(false, false); return "ERR:Longueur refusée par Premiere."; }
_vg.name = LUM_NOM + _vf.nom; var _vx = _vg.components[0], _vy = _vg.components[1], _vz = Number(_vg.inPoint.ticks);
_vx.properties[1].setValue(22, false); _vy.properties[1].setValue(_vf.ech, false); _vy.properties[4].setValue(_vf.rot, false);
function _w0(_w5, _w6, _w7) { if (_w6.length === 1) { _w5.setValue(_w7(_w6[0]), false); return; } _w5.setTimeVarying(true); for (var _w8 = 0; _w8 < _w6.length; _w8++) { var _w9 = new Time(); _w9.ticks = String(Math.round(_vz + _w6[_w8][0] * _vn)); _w5.addKey(_w9); _w5.setValueAtKey(_w9, _w7(_w6[_w8]), _w8 === _w6.length - 1); } }
_w0(_vx.properties[0], _vf.V, function (_wa) { return _wa[1]; }); _w0(_vy.properties[0], _vf.P, function (_wb) { return [_wb[1], _wb[2]]; });
try { var _w1 = _vh.getSelection(); for (_vi = 0; _w1 && _vi < _w1.length; _vi++) _w1[_vi].setSelected(false, false); _vg.setSelected(false, true); } catch (_wc) {}
return "OK:" + _vu + "/" + _vg.start.ticks;
} catch (_wd) { try { if (_vg) _vg.remove(false, false); } catch (_we) {} return "ERR:" + _wd.toString() + " (ligne " + _wd.line + ")"; }
}
function lumEnleve() {
try {
var _wf = app.project.activeSequence, _wg = 0, _wh, _wi, _wj; if (!_wf) return "ERR:Ouvre une séquence d'abord."; var _wk = Number(_wf.getPlayerPosition().ticks);
for (_wh = _wf.videoTracks.numTracks - 1; _wh >= 0; _wh--) for (_wi = _wf.videoTracks[_wh].clips.numItems - 1; _wi >= 0; _wi--) { _wj = _wf.videoTracks[_wh].clips[_wi]; if (lumEst(_wj) && _wj.isSelected()) { _wj.remove(false, false); _wg++; } }
for (_wh = _wf.videoTracks.numTracks - 1; _wh >= 0 && !_wg; _wh--) for (_wi = 0; _wi < _wf.videoTracks[_wh].clips.numItems; _wi++) { _wj = _wf.videoTracks[_wh].clips[_wi]; if (lumEst(_wj) && Number(_wj.start.ticks) <= _wk && Number(_wj.end.ticks) > _wk) { _wj.remove(false, false); _wg++; break; } }
return "OK:" + _wg;
} catch (_wl) { return "ERR:" + _wl.toString(); }
}
var D3_NOM = "3D · ", D3_FOND = "3D FOND";
function d3Est(_wm) { return _wm.name.indexOf(D3_NOM) === 0 || _wm.name.indexOf(D3_FOND) === 0; }
function d3Sous(_wn) {
var _wo = Number(_wn.getPlayerPosition().ticks), _wp, _wq, _wr, _ws, _wt = null, _wu = null;
for (_ws = 0; _ws < 2 && !_wt; _ws++) for (_wp = _wn.videoTracks.numTracks - 1; _wp >= 0 && !_wt; _wp--) for (_wq = 0; _wq < _wn.videoTracks[_wp].clips.numItems; _wq++) { _wr = _wn.videoTracks[_wp].clips[_wq]; if (_wr.name.indexOf(D3_NOM) === 0 && (_ws ? Number(_wr.start.ticks) <= _wo && Number(_wr.end.ticks) > _wo : _wr.isSelected())) { _wt = { c: _wr, p: _wp }; break; } }
for (_wp = _wn.videoTracks.numTracks - 1, _ws = null; _wp >= 0 && !_ws; _wp--) for (_wq = 0; _wq < _wn.videoTracks[_wp].clips.numItems; _wq++) { _wr = _wn.videoTracks[_wp].clips[_wq]; if (_wr.name.indexOf(D3_FOND) === 0 && _wr.isSelected()) { _ws = _wr; break; } }
if (_ws && !(_wt && _wt.c.isSelected())) for (_wp = 0; _wp < _wn.videoTracks.numTracks; _wp++) for (_wq = 0; _wq < _wn.videoTracks[_wp].clips.numItems; _wq++) { _wr = _wn.videoTracks[_wp].clips[_wq]; if (_wr.name.indexOf(D3_NOM) === 0 && String(_wr.start.ticks) === String(_ws.start.ticks)) _wt = { c: _wr, p: _wp }; }
if (!_wt) return null;
var _wv = [_wt.c], _ww = /\((\d+)\/(\d+)\)$/.exec(_wt.c.name), _wx = true, _wy = _wn.videoTracks[_wt.p].clips, _wz;
while (_ww && _wx) { _wx = false; for (_wq = 0; _wq < _wy.numItems; _wq++) { _wr = _wy[_wq]; _wz = /\((\d+)\/(\d+)\)$/.exec(_wr.name); if (!_wz || _wz[2] !== _ww[2] || _wr.name.indexOf(D3_NOM) !== 0) continue; if (String(_wr.end.ticks) === String(_wv[0].start.ticks) && Number(_wz[1]) === Number(/\((\d+)\//.exec(_wv[0].name)[1]) - 1) { _wv.unshift(_wr); _wx = true; } else if (String(_wr.start.ticks) === String(_wv[_wv.length - 1].end.ticks) && Number(_wz[1]) === Number(/\((\d+)\//.exec(_wv[_wv.length - 1].name)[1]) + 1) { _wv.push(_wr); _wx = true; } } }
for (_wp = _wt.p - 1; _wp >= 0 && !_wu; _wp--) for (_wq = 0; _wq < _wn.videoTracks[_wp].clips.numItems; _wq++) { _wr = _wn.videoTracks[_wp].clips[_wq]; if (_wr.name.indexOf(D3_FOND) === 0 && String(_wr.start.ticks) === String(_wv[0].start.ticks)) { _wu = { c: _wr, p: _wp }; break; } }
return { o: { c: _wv[0], p: _wt.p }, f: _wu, S: _wv };
}
function d3Info() {
try {
var _x0 = app.project.activeSequence; if (!_x0) return rtJson({ err: "Ouvre une séquence d'abord." }); var _x1 = "", _x2 = d3Sous(_x0); try { _x1 = new File(app.project.path).parent.fsName; } catch (_x3) {}
return rtJson({ id: _x0.sequenceID, w: Number(_x0.frameSizeHorizontal), h: Number(_x0.frameSizeVertical), fps: RT_TICKS / Number(_x0.timebase), dossier: _x1, sur: _x2 ? _x2.o.c.name : "", modele: !!rtModele(_x0) });
} catch (_x4) { return rtJson({ err: _x4.toString() + " (ligne " + _x4.line + ")" }); }
}
function d3Suit(_x5) {
try {
var _x6 = app.project.activeSequence, _x7, _x8 = null, _x9, _xa; if (!_x6) return "NON"; try { _x7 = _x6.getSelection(); if (_x7 && _x7.length) _x8 = _x7[0]; } catch (_xb) {}
_x9 = _x6.sequenceID + "|" + _x6.getPlayerPosition().ticks + "|" + (_x8 ? _x8.nodeId + "|" + _x8.start.ticks + "|" + _x7.length : ""); if (_x9 === _x5) return "=";
_xa = d3Sous(_x6); return rtJson({ cle: _x9, seq: _x6.sequenceID, pos: _x6.getPlayerPosition().seconds, im: Number(_x6.timebase) / RT_TICKS, sur: _xa ? { id: String(_xa.S[0].nodeId), nom: _xa.S[0].name, t0: _xa.S[0].start.seconds, choisi: !!(_x8 && d3Est(_x8)) } : null });
} catch (_xc) { return "NON"; }
}
function d3Audio(_xd, _xe) {
try {
var _xf = app.project.activeSequence, _xg = [], _xh = {}, _xi, _xj, _xk, _xl, _xm, _xn; for (_xi = 0; _xi < _xf.audioTracks.numTracks; _xi++) { if (_xf.audioTracks[_xi].isMuted()) continue;
for (_xj = 0; _xj < _xf.audioTracks[_xi].clips.numItems; _xj++) { _xk = _xf.audioTracks[_xi].clips[_xj]; if (_xk.start.seconds >= _xe || _xk.end.seconds <= _xd || rtOff(_xk)) continue; _xl = ""; try { _xl = String(_xk.projectItem.getMediaPath()); } catch (_xo) {} if (!_xl) continue; _xm = _xl + "|" + _xk.start.ticks; if (_xh[_xm]) continue; _xh[_xm] = 1; _xn = 1; try { _xn = Number(_xk.getSpeed()) || 1; } catch (_xp) {} _xg.push({ f: _xl, a: _xk.start.seconds, b: _xk.end.seconds, e: _xk.inPoint.seconds, v: _xn }); } }
return rtJson({ L: _xg });
} catch (_xq) { return "ERR:" + _xq.toString(); }
}
function d3Retire(_xr) { for (var _xs = _xr.S.length - 1; _xs >= 0; _xs--) _xr.S[_xs].remove(false, false); if (_xr.f) _xr.f.c.remove(false, false); }
function d3Item(_xt) {
var _xu = app.project.rootItem, _xv = null, _xw, _xx = new File(_xt).fsName; for (_xw = 0; _xw < _xu.children.numItems; _xw++) if (_xu.children[_xw].name === "RED 3D" && _xu.children[_xw].type === 2) _xv = _xu.children[_xw];
if (!_xv) _xv = _xu.createBin("RED 3D");
function _xy() { for (var _y0 = _xv.children.numItems - 1; _y0 >= 0; _y0--) try { if (new File(_xv.children[_y0].getMediaPath()).fsName === _xx) return _xv.children[_y0]; } catch (_y1) {} return null; }
var _xz = _xy(); if (_xz) return _xz; if (!new File(_xt).exists) return null; app.project.importFiles([_xx], true, _xv, false); return _xy();
}
function d3Vue(_y2) {
var _y3 = app.project.activeSequence, _y4 = null, _y5 = "OK"; if (!_y3) return "ERR:Ouvre une séquence d'abord.";
try {
var _y6 = Number(_y3.timebase), _y7 = Number(_y3.getPlayerPosition().ticks), _y8, _y9, _ya, _yb = [], _yc, _yd, _ye, _yf;
for (_y8 = 0; _y8 < _y3.videoTracks.numTracks; _y8++) for (_y9 = 0; _y9 < _y3.videoTracks[_y8].clips.numItems; _y9++) { _ya = _y3.videoTracks[_y8].clips[_y9]; if (d3Est(_ya) && !rtOff(_ya)) _yb.push([Number(_ya.start.ticks), Number(_ya.end.ticks)]); }
function _yg(_yh) { for (var _yi = 0; _yi < _yb.length; _yi++) if (_yb[_yi][0] <= _yh && _yb[_yi][1] > _yh) return _yb[_yi]; return null; }
for (_yd = 0; _yd < 2; _yd++) { _yc = _y7; _ye = 0; while ((_yf = _yg(_yc)) && _ye++ < 200) _yc = _yd ? _yf[1] : _yf[0] - _y6; if (_yc >= 0 && _yc < Number(_y3.end) && !_yg(_yc)) break; _yc = _y7; }
app.enableQE(); if (_yc !== _y7) { _y4 = _y3.getPlayerPosition().ticks; _y3.setPlayerPosition(String(_yc)); }
lumPhoto(_y2);
} catch (_yj) { _y5 = "ERR:" + _yj.toString(); }
if (_y4 !== null) _y3.setPlayerPosition(_y4);
return _y5;
}
function d3Pistes(_yk, _yl, _ym, _yn) {
var _yo = Number(_yk.timebase), _yp = -1, _yq = [], _yr, _ys, _yt;
for (_yr = 0; _yr < _yk.videoTracks.numTracks; _yr++) for (_ys = 0; _ys < _yk.videoTracks[_yr].clips.numItems; _ys++) { _yt = _yk.videoTracks[_yr].clips[_ys]; if (Number(_yt.start.ticks) < _ym - _yo / 2 && Number(_yt.end.ticks) > _yl + _yo / 2) _yp = _yr; }
for (_yr = _yp + 1; _yr < _yk.videoTracks.numTracks && _yq.length < _yn; _yr++) if (!_yk.videoTracks[_yr].isLocked() && !_yk.videoTracks[_yr].isMuted()) _yq.push(_yr);
while (_yq.length < _yn) { app.enableQE(); var _yu = _yk.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _yu, 0); if (_yk.videoTracks.numTracks <= _yu) return null; _yq.push(_yu); }
return _yq;
}
function d3Scene(_yv) {
var _yw = null, _yx;
try {
var _yy = app.project.activeSequence, _yz, _z0; if (!_yy || _yy.sequenceID !== _yv.id) return "ERR:La séquence a changé."; var _z1 = d3Item(_yv.fo); if (!_z1) return "ERR:Fichier de la scène introuvable.";
var _z2 = Number(_yy.timebase), _z3 = Math.round(Number(_yy.getPlayerPosition().ticks) / _z2) - _yv.avance, _z4 = _z3 * _z2, _z5, _z6, _z7, _z8, _z9;
if (_yv.remplace) { _z0 = d3Sous(_yy); if (!_z0) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; _z4 = Number(_z0.o.c.start.ticks); }
else if (_z3 < 0) return "ERR:Il manque " + (-_z3) + " images avant la tête de lecture : décale ton montage, ou choisis « Début ici ».";
if (_z0) d3Retire(_z0);
_z5 = _z4 + _yv.n * _z2; _z6 = d3Pistes(_yy, _z4, _z5, 1); if (!_z6) return "ERR:Ajoute une piste vidéo libre au-dessus."; _z7 = _yy.videoTracks[_z6[0]];
_z1.setInPoint(0, 4); _z1.setOutPoint((_yv.n * _z2 - _z2 / 4) / RT_TICKS, 4); _z7.overwriteClip(_z1, rtT(_z4)); for (_yx = 0; _yx < _z7.clips.numItems; _yx++) if (Math.abs(Number(_z7.clips[_yx].start.ticks) - _z4) < _z2 / 2) _yw = _z7.clips[_yx];
if (!_yw) return "ERR:Scène non posée."; _yw.end = rtT(_z5); if (Math.abs(Number(_yw.end.ticks) - _z5) > _z2) throw new Error("Longueur refusée par Premiere."); _yw.name = D3_NOM + _yv.nom;
if (_yv.fondu > 0) { _z8 = _yw.components[0].properties[0]; _z8.setTimeVarying(true); for (_yx = 0; _yx < 2; _yx++) { _z9 = new Time(); _z9.ticks = String(Math.round(Number(_yw.inPoint.ticks) + (_yx ? _yv.n - 1 : Math.max(0, _yv.n - 1 - _yv.fondu)) * _z2)); _z8.addKey(_z9); _z8.setValueAtKey(_z9, _yx ? 0 : 100, false); } }
try { var _za = _yy.getSelection(); for (_yz = 0; _za && _yz < _za.length; _yz++) _za[_yz].setSelected(false, false); } catch (_zb) {} _yw.components[1].properties[1].setValue(_yv.ech, true);
return "OK:" + _z6[0];
} catch (_zc) { if (_yw) try { _yw.remove(false, false); } catch (_zd) {} return "ERR:" + _zc.toString() + " (ligne " + _zc.line + ")"; }
}
function d3Pose(_ze) {
var _zf = [];
try {
var _zg = app.project.activeSequence, _zh, _zi, _zj; if (!_zg || _zg.sequenceID !== _ze.id) return "ERR:La séquence a changé.";
var _zk, _zl, _zm = _ze.ff ? d3Item(_ze.ff) : (_ze.deco ? rtModele(_zg) : null); for (_zh = 0; _zh < _ze.L.length; _zh++) if (!(_ze.L[_zh].it = d3Item(_ze.L[_zh].fo))) return "ERR:Fichier de l'objet introuvable : " + _ze.L[_zh].nom; if (_ze.ff && !_zm) return "ERR:Fichier du fond introuvable."; if (_ze.deco && !_zm) return "ERR:Calque modèle absent."; if (_ze.deco) rtRepere(_zm);
var _zn = Number(_zg.timebase), _zo = RT_TICKS, _zp = Math.round(Number(_zg.getPlayerPosition().ticks) / _zn) * _zn, _zq = _ze.n, _zr = null, _zs = [], _zt = [];
if (_ze.remplace) { var _zu = d3Sous(_zg); if (!_zu) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; _zp = Number(_zu.o.c.start.ticks); try { _zr = _zu.o.c.components[1].properties[0].isTimeVarying() ? null : _zu.o.c.components[1].properties[0].getValue(); } catch (_10f) {} d3Retire(_zu); }
var _zv = _zp + _zq * _zn;
var _zw = _zm ? 2 : 1; _zs = d3Pistes(_zg, _zp, _zv, _zw); if (!_zs) return "ERR:Ajoute une piste vidéo libre au-dessus.";
function _zx(_10g, _10h, _10i, _10j, _10k, _10l) {
var _10m = _zp + _10k * _zn, _10n; _10n = _10m + _10l * _zn;
_10g.setInPoint(_10j, 4); _10g.setOutPoint(_10j + (_10l * _zn - _zn / 4) / _zo, 4); var _10o = _zg.videoTracks[_10h], _10p = null, _10q; _10o.overwriteClip(_10g, rtT(_10m)); for (_10q = 0; _10q < _10o.clips.numItems; _10q++) if (Math.abs(Number(_10o.clips[_10q].start.ticks) - _10m) < _zn / 2) _10p = _10o.clips[_10q];
if (!_10p) throw new Error("Objet non posé."); _zf.push(_10p); _10p.end = rtT(_10n); if (Math.abs(Number(_10p.end.ticks) - _10n) > _zn) throw new Error("Longueur refusée par Premiere."); _10p.name = _10i; return _10p;
}
function _zy(_10r, _10s, _10t) { var _10u = coEffet(RT_FX[_10t][1]), _10v = _10u ? coPoseFx(_10r, _10s, _10u) : null; if (!_10v || _10v.matchName !== RT_FX[_10t][0]) { _zt.push(RT_FX[_10t][1][0]); return null; } return _10v; }
function _zz(_10w) { for (var _10x = 1; _10x < _zl.length; _10x++) if (Math.abs(_zl[_10x][_10w] - _zl[0][_10w]) > 1e-3) return true; return false; }
function _100(_10y, _10z, _110, _111) {
var _112 = Number(_10z.inPoint.ticks), _113, _114, _115 = false; for (_113 = 0; _113 < _110.length; _113++) if (_zz(_110[_113])) _115 = true; if (!_115) { _10y.setValue(_111(_zl[0]), false); return; }
_10y.setTimeVarying(true); for (_113 = 0; _113 < _zl.length; _113++) { _114 = new Time(); _114.ticks = String(Math.round(_112 + _zl[_113][0] * _zn)); _10y.addKey(_114); _10y.setValueAtKey(_114, _111(_zl[_113]), false); }
}
function _101(_116, _117) { if (!_zz(6) && !(_zl[0][6] > 0)) return; var _118 = _zy(_116, _117, "teinte"); if (!_118) return; _118.properties[0].setColorValue(255, 255, 255, 255, false); _118.properties[1].setColorValue(255, 255, 255, 255, false); _100(_118.properties[2], _116, [6], function (_119) { return _119[6]; }); }
if (_ze.deco) {
var _102 = _zx(_zm, _zs[0], D3_FOND, RT_REPERE, 0, _zq), _103;
function _104(_11a, _11b) { var _11c = Number(_102.inPoint.ticks), _11d = _ze.deco.K, _11e, _11f; if (_zq < 3) { _11a.setValue(_11b(1), false); return; } _11a.setTimeVarying(true); for (_11e = 0; _11e < _11d.length; _11e++) { if (_11e && _11e < _11d.length - 1 && _11d[_11e - 1] === _11d[_11e] && _11d[_11e + 1] === _11d[_11e]) continue; _11f = new Time(); _11f.ticks = String(Math.round(_11c + _11e * _zn)); _11a.addKey(_11f); _11a.setValueAtKey(_11f, _11b(_11d[_11e]), false); } }
if (_ze.deco.sombre > 0 && (_103 = _zy(_102, _zs[0], "niveaux"))) { _104(_103.properties[2], function (_11g) { return 16 * _11g * _ze.deco.sombre; }); _104(_103.properties[3], function (_11h) { return 255 - 239 * _11h * _ze.deco.sombre; }); }
if (_ze.deco.flou > 0 && (_103 = _zy(_102, _zs[0], "flou"))) { _103.properties[2].setValue(true, false); _104(_103.properties[0], function (_11i) { return _11i * _ze.deco.flou; }); }
} else if (_zm) { _zl = _ze.K; var _105 = _zx(_zm, _zs[0], D3_FOND, 0, 0, _zq), _106 = _105.components[1].properties[1], _107 = Number(_105.inPoint.ticks), _108, _109; _101(_105, _zs[0]); if (_zq < 3) _106.setValue(_ze.echF * 1.04, false); else { _106.setTimeVarying(true); for (_108 = 0; _108 < 2; _108++) { _109 = new Time(); _109.ticks = String(Math.round(_107 + _108 * (_zq - 1) * _zn)); _106.addKey(_109); _106.setValueAtKey(_109, _ze.echF * (1.04 + _108 * 0.04 * _zq * _zn / _zo), false); } } }
var _10a = _zs[_zw - 1], _10b, _10c;
for (_zk = 0; _zk < _ze.L.length; _zk++) {
_zl = _ze.L[_zk].K; _10b = _zx(_ze.L[_zk].it, _10a, D3_NOM + _ze.L[_zk].nom, _ze.deb || 0, _ze.L[_zk].d, _ze.L[_zk].n); _10b.components[1].properties[1].setValue(_ze.ech, false); if (_zr) try { _10b.components[1].properties[0].setValue(_zr, false); } catch (_11j) {}
if (_ze.plein) { if (_10c = _zy(_10b, _10a, "teinte")) { _10c.properties[0].setColorValue(255, _ze.plein[0], _ze.plein[1], _ze.plein[2], false); _10c.properties[1].setColorValue(255, _ze.plein[0], _ze.plein[1], _ze.plein[2], false); _10c.properties[2].setValue(100, false); } }
else if (_ze.reflet > 0 && (_10c = _zy(_10b, _10a, "teinte"))) { _10c.properties[0].setColorValue(255, 0, 0, 0, false); _10c.properties[1].setColorValue(255, _ze.coul[0], _ze.coul[1], _ze.coul[2], false); _10c.properties[2].setValue(_ze.reflet, false); }
_101(_10b, _10a);
if (_zz(7) && (_10c = _zy(_10b, _10a, "flou"))) _100(_10c.properties[0], _10b, [7], function (_11k) { return _11k[7]; });
if (_ze.ombre > 0 && (_10c = _zy(_10b, _10a, "ombre"))) { _10c.properties[0].setColorValue(255, 0, 0, 0, false); _10c.properties[1].setValue(_ze.ombre * 2.55, false); _10c.properties[2].setValue(180 - (_ze.miroir ? -1 : 1) * (_ze.angle || 0), false); _10c.properties[3].setValue(28, false); _10c.properties[4].setValue(60, false); }
if ((_zz(1) || _zz(2) || _zz(3) || _zz(4) || _zz(8) || Math.abs(_zl[0][8] - 1) > 0.001 || Math.abs(_zl[0][3] - 100) > 0.01 || Math.abs(_zl[0][4]) > 0.01 || _zl[0][1] || _zl[0][2] || _ze.miroir) && (_10c = _zy(_10b, _10a, "transfo"))) {
_10c.properties[0].setValue([0.5, 0.5], false); _10c.properties[2].setValue(false, false); _10c.properties[9].setValue(false, false); _10c.properties[10].setValue(200, false);
_100(_10c.properties[1], _10b, [1, 2], function (_11l) { return [0.5 + _11l[1], 0.5 + _11l[2]]; }); _100(_10c.properties[3], _10b, [3], function (_11m) { return Math.max(0.01, _11m[3]); }); _100(_10c.properties[4], _10b, [3, 8], function (_11n) { var _11o = _11n[3] * _11n[8] * (_ze.miroir ? -1 : 1); return Math.abs(_11o) < 0.01 ? 0.01 : _11o; }); _100(_10c.properties[7], _10b, [4], function (_11p) { return _11p[4]; });
}
if (_zz(5)) _100(_10b.components[0].properties[0], _10b, [5], function (_11q) { return _11q[5]; });
}
try { var _10d = _zg.getSelection(); for (_zh = 0; _10d && _zh < _10d.length; _zh++) _10d[_zh].setSelected(false, false); } catch (_11r) {} _10b.components[1].properties[1].setValue(_ze.ech, true);
for (_zh = _zt.length - 1; _zh > 0; _zh--) for (_zi = 0; _zi < _zh; _zi++) if (_zt[_zi] === _zt[_zh]) { _zt.splice(_zh, 1); break; } return "OK:" + _10a + "/" + _zt.join(", ");
} catch (_11s) { for (var _10e = 0; _10e < _zf.length; _10e++) try { _zf[_10e].remove(false, false); } catch (_11t) {} return "ERR:" + _11s.toString() + " (ligne " + _11s.line + ")"; }
}
function d3Enleve() {
try { var _11u = app.project.activeSequence; if (!_11u) return "ERR:Ouvre une séquence d'abord."; var _11v = d3Sous(_11u); if (!_11v) return "OK:0"; d3Retire(_11v); return "OK:" + _11v.S.length; } catch (_11w) { return "ERR:" + _11w.toString(); }
}
var PO_NOM = "PARTICULES · ", PO_OVE = "OVERLAY · ";
function poEst(_11x) { return _11x.name.indexOf(PO_NOM) === 0 || _11x.name.indexOf(PO_OVE) === 0; }
function poSous(_11y) {
var _11z = Number(_11y.getPlayerPosition().ticks), _120 = null, _121, _122, _123, _124, _125, _126, _127 = true;
for (_121 = 0; _121 < 2 && !_120; _121++) for (_122 = _11y.videoTracks.numTracks - 1; _122 >= 0 && !_120; _122--) for (_123 = 0; _123 < _11y.videoTracks[_122].clips.numItems; _123++) { _124 = _11y.videoTracks[_122].clips[_123]; if (poEst(_124) && (_121 ? Number(_124.start.ticks) <= _11z && Number(_124.end.ticks) > _11z : _124.isSelected())) { _120 = { c: _124, p: _122 }; break; } }
if (!_120) return null; _126 = [_120.c]; _125 = _11y.videoTracks[_120.p].clips;
while (_127) { _127 = false; for (_123 = 0; _123 < _125.numItems; _123++) { _124 = _125[_123]; if (_124.name !== _120.c.name || _124.projectItem.nodeId !== _120.c.projectItem.nodeId) continue; if (String(_124.end.ticks) === String(_126[0].start.ticks)) { _126.unshift(_124); _127 = true; } else if (String(_124.start.ticks) === String(_126[_126.length - 1].end.ticks)) { _126.push(_124); _127 = true; } } }
return { S: _126, p: _120.p };
}
function poIci() {
try { var _128 = app.project.activeSequence, _129 = Number(_128.getPlayerPosition().ticks), _12a = "OK:", _12b, _12c, _12d; for (_12b = 0; _12b < _128.videoTracks.numTracks; _12b++) for (_12c = 0; _12c < _128.videoTracks[_12b].clips.numItems; _12c++) { _12d = _128.videoTracks[_12b].clips[_12c]; if (Number(_12d.start.ticks) <= _129 && Number(_12d.end.ticks) > _129 && !rtOff(_12d)) { if (lumEst(_12d)) _12a += "L"; else if (poEst(_12d)) _12a += "P"; } } return _12a; } catch (_12e) { return "OK:"; }
}
function poInfo() {
try {
var _12f = app.project.activeSequence, _12g, _12h = ""; if (!_12f) return "NON"; _12g = poSous(_12f); if (!_12g) return "RIEN"; try { _12h = new File(_12g.S[0].projectItem.getMediaPath()).name; } catch (_12i) {}
return rtJson({ nom: _12g.S[0].name, f: decodeURIComponent(_12h), s: String(_12g.S[0].start.ticks), e: String(_12g.S[_12g.S.length - 1].end.ticks), op: Number(_12g.S[0].components[0].properties[0].getValue()) });
} catch (_12j) { return "NON"; }
}
function poItem(_12k, _12l, _12m) {
var _12n = app.project.rootItem, _12o = null, _12p, _12q = new File(_12k).fsName, _12r, _12s, _12t = _12l ? "RED PARTICULES" : "RED OVERLAYS"; for (_12p = 0; _12p < _12n.children.numItems; _12p++) if (_12n.children[_12p].name === _12t && _12n.children[_12p].type === 2) _12o = _12n.children[_12p];
if (!_12o) _12o = _12n.createBin(_12t);
function _12u() { for (var _12v = _12o.children.numItems - 1; _12v >= 0; _12v--) try { if (new File(_12o.children[_12v].getMediaPath()).fsName === _12q) return _12o.children[_12v]; } catch (_12w) {} return null; }
_12r = _12u(); if (_12r) return _12r; if (!new File(_12k).exists) return null; app.project.importFiles([_12q], true, _12o, !!_12l); _12r = _12u(); if (!_12r) return null;
if (_12l) { _12s = _12r.getFootageInterpretation(); if (Math.abs(_12s.frameRate - _12m) > 0.0005) { _12s.frameRate = _12m; _12r.setFootageInterpretation(_12s); } }
try { _12r.setScaleToFrameSize(); } catch (_12x) {}
return _12r;
}
function poPose(_12y) {
var _12z = [], _130;
try {
var _131 = app.project.activeSequence, _132, _133, _134, _135, _136, _137, _138, _139, _13a, _13b, _13c, _13d; if (!_131 || _131.sequenceID !== _12y.id) return "ERR:La séquence a changé."; _133 = Number(_131.timebase);
_13b = poItem(_12y.f, _12y.suite, RT_TICKS / _133); if (!_13b) return "ERR:Fichier introuvable."; _134 = Number(_12y.s); _135 = Number(_12y.e);
if (_12y.suite) _137 = _12y.n; else { try { _13b.clearInPoint(); _13b.clearOutPoint(); } catch (_13f) {} _137 = Math.floor((_13b.getOutPoint().seconds - _13b.getInPoint().seconds) * RT_TICKS / _133 + 0.01); } if (!(_137 > 0)) return "ERR:Durée du fichier illisible.";
if ((_135 - _134) / _133 / _137 > 60) return "ERR:Trop long à remplir avec ce fichier : choisis un plan plus court.";
if (_12y.remplace) { _132 = poSous(_131); if (!_132) return "ERR:Mets la tête de lecture sur un calque déjà posé."; _138 = _132.p; for (_13a = _132.S.length - 1; _13a >= 0; _13a--) _132.S[_13a].remove(false, false); }
else { _138 = d3Pistes(_131, _134, _135, 1); if (!_138) return "ERR:Ajoute une piste vidéo libre au-dessus."; _138 = _138[0]; }
_139 = _131.videoTracks[_138]; try { var _13e = _131.getSelection(); for (_13a = 0; _13e && _13a < _13e.length; _13a++) _13e[_13a].setSelected(false, false); } catch (_13g) {}
for (_136 = _134; _136 < _135 - _133 / 2; _136 += _137 * _133) {
_13c = Math.min(_135, _136 + _137 * _133); _13b.setInPoint(0, 4); _13b.setOutPoint((_13c - _136 - _133 / 4) / RT_TICKS, 4); _139.overwriteClip(_13b, rtT(_136)); _130 = null; for (_13a = 0; _13a < _139.clips.numItems; _13a++) if (Math.abs(Number(_139.clips[_13a].start.ticks) - _136) < _133 / 2) _130 = _139.clips[_13a];
if (!_130) throw new Error("Calque non posé."); _12z.push(_130); _130.end = rtT(_13c); if (Math.abs(Number(_130.end.ticks) - _13c) > _133) throw new Error("Longueur refusée par Premiere.");
_130.name = (_12y.suite ? PO_NOM : PO_OVE) + _12y.nom; _130.components[0].properties[1].setValue(_12y.fus, false); _130.components[0].properties[0].setValue(_12y.op, false); _130.components[1].properties[1].setValue(_12y.ech, _13c >= _135 - _133 / 2);
}
return "OK:" + _138 + "/" + _12z.length;
} catch (_13h) { for (_13d = 0; _13d < _12z.length; _13d++) try { _12z[_13d].remove(false, false); } catch (_13i) {} return "ERR:" + _13h.toString() + " (ligne " + _13h.line + ")"; }
}
function poEnleve() { try { var _13j = app.project.activeSequence, _13k, _13l; if (!_13j) return "ERR:Ouvre une séquence d'abord."; _13k = poSous(_13j); if (!_13k) return "OK:0"; for (_13l = _13k.S.length - 1; _13l >= 0; _13l--) _13k.S[_13l].remove(false, false); return "OK:1"; } catch (_13m) { return "ERR:" + _13m.toString(); } }
function mirInfo() {
try {
var _13n = [], _13o = ""; try { _13o = new File(app.project.path).parent.fsName; } catch (_13q) {}
function _13p(_13r) { for (var _13s = 0; _13s < _13r.children.numItems; _13s++) { var _13t = _13r.children[_13s]; if (_13t.type === 2) _13p(_13t); else if (_13t.type === 1) try { var _13u = _13t.getMediaPath(); if (_13u && _13n.length < 5000) _13n.push(String(_13u)); } catch (_13v) {} } }
_13p(app.project.rootItem); return rtJson({ dossier: _13o, medias: _13n });
} catch (_13w) { return rtJson({ err: _13w.toString() }); }
}
function mirImporte(_13x) {
try {
var _13y = app.project.rootItem, _13z = null, _140, _141 = {}, _142 = null, _143 = app.project.sequences, _144 = 0; for (_140 = 0; _140 < _143.numSequences; _140++) _141[_143[_140].sequenceID] = 1;
for (_140 = 0; _140 < _13y.children.numItems; _140++) if (_13y.children[_140].name === "MIROIR" && _13y.children[_140].type === 2) _13z = _13y.children[_140]; if (!_13z) _13z = _13y.createBin("MIROIR");
app.project.importFiles([new File(_13x).fsName], true, _13z, false); _143 = app.project.sequences; for (_140 = 0; _140 < _143.numSequences; _140++) if (!_141[_143[_140].sequenceID]) _142 = _143[_140];
if (!_142) return "ERR:Premiere n'a pas créé la séquence."; app.project.openSequence(_142.sequenceID); var _145 = 0, _146, _147;
for (_146 = 0; _146 < _142.videoTracks.numTracks; _146++) for (_147 = 0; _147 < _142.videoTracks[_146].clips.numItems; _147++) { _145++; try { if (_142.videoTracks[_146].clips[_147].projectItem.isOffline()) _144++; } catch (_148) {} }
return "OK:" + _145 + "/" + _144 + "/" + _142.name;
} catch (_149) { return "ERR:" + _149.toString() + " (ligne " + _149.line + ")"; }
}
function macInfos() {
try {
var _14a = app.project.activeSequence, _14b = [], _14c = [], _14d, _14e, _14f, _14g, _14h, _14i, _14j; if (!_14a) return "ERR:Ouvre d'abord une séquence.";
for (_14h = 0; _14h < 2; _14h++) { _14g = _14h ? _14a.audioTracks : _14a.videoTracks; for (_14d = 0; _14d < _14g.numTracks; _14d++) for (_14e = 0; _14e < _14g[_14d].clips.numItems; _14e++) { if (_14b.length >= 1500) break; _14f = _14g[_14d].clips[_14e]; _14b.push([(_14h ? "A" : "V") + (_14d + 1), _14f.name, Math.round(_14f.start.seconds * 1000) / 1000, Math.round(_14f.end.seconds * 1000) / 1000, Math.round(_14f.inPoint.seconds * 1000) / 1000]); } }
try { _14i = _14a.markers.getFirstMarker(); _14j = 0; while (_14i && _14j++ < 300) { _14c.push([Math.round(_14i.start.seconds * 1000) / 1000, _14i.name, _14i.comments]); _14i = _14a.markers.getNextMarker(_14i); } } catch (_14k) {}
return rtJson({ projet: app.project.name, sequence: _14a.name, id: _14a.sequenceID, l: Number(_14a.frameSizeHorizontal), h: Number(_14a.frameSizeVertical), fps: RT_TICKS / Number(_14a.timebase), tete: _14a.getPlayerPosition().seconds, fin: Number(_14a.end) / RT_TICKS, entree: Number(_14a.getInPoint()), sortie: Number(_14a.getOutPoint()), plans: _14b, marqueurs: _14c });
} catch (_14l) { return "ERR:" + _14l.toString() + " (ligne " + _14l.line + ")"; }
}
function macImage(_14m, _14n) {
var _14o = app.project.activeSequence, _14p, _14q = "OK"; if (!_14o) return "ERR:Ouvre d'abord une séquence."; _14p = _14o.getPlayerPosition().ticks;
try { app.enableQE(); if (_14m >= 0) _14o.setPlayerPosition(String(Math.round(_14m * RT_TICKS / Number(_14o.timebase)) * Number(_14o.timebase))); lumPhoto(_14n, true); } catch (_14r) { _14q = "ERR:" + _14r.toString(); }
if (_14m >= 0) _14o.setPlayerPosition(_14p);
return _14q;
}
function macVideo(_14s, _14t, _14u) {
var _14v = app.project.activeSequence, _14w = "ERR:Export impossible.", _14x = ["High Quality 720 HD.epr", "YouTube 720p HD.epr", "Vimeo 720p HD.epr", "02 - Match Source - Low bitrate.epr"], _14y, _14z, _150, _151 = null, _152, _153, _154, _155; if (!_14v) return "ERR:Ouvre d'abord une séquence.";
_155 = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""); _14y = [_155 + "/MediaIO", _155 + "/Contents/MediaIO", _155.replace(/\/[^\/]*$/, "") + "/MediaIO", _155.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"];
for (_14z = 0; _14z < _14y.length && !_151; _14z++) for (_150 = 0; _150 < _14x.length && !_151; _150++) { _152 = new File(_14y[_14z] + "/systempresets/4E49434B_48323634/" + _14x[_150]); if (_152.exists) _151 = _152.fsName; }
if (!_151) return "ERR:Préréglage d'export introuvable (" + _155 + ")";
_153 = Number(_14v.getInPoint()); _154 = Number(_14v.getOutPoint());
try { _14v.setInPoint(rtPile(_14s)); _14v.setOutPoint(rtPile(_14t)); _152 = new File(_14u); _14w = _14v.exportAsMediaDirect(_152.fsName, _151, 1); _14w = _152.exists && _152.length > 1000 ? "OK" : "ERR:Premiere n'a pas exporté le passage : " + _14w; } catch (_156) { _14w = "ERR:" + _156.toString(); }
try { _14v.setInPoint(rtPile(_153)); _14v.setOutPoint(rtPile(_154)); } catch (_157) {}
return _14w;
}

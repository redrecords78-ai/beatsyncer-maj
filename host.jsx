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
function bsAddMarkersColored(_y, _z, _10) {
try {
var _11 = app.project.activeSequence;
if (!_11) return "ERR:no_sequence";
if (!_y) return "OK:0";
var _12 = parseInt(_z, 10);
if (isNaN(_12)) _12 = 1;
var _13 = _y.split(",");
var _14 = _11.markers;
var _15 = 0, _16 = Number(_11.timebase) / 254016000000, _17 = {};
for (var _18 = _14.getFirstMarker(); _18; _18 = _14.getNextMarker(_18)) if (bsEstNotre(_18)) _17[Math.round(_18.start.seconds / _16)] = 1;
for (var _19 = 0; _19 < _13.length; _19++) {
var _1a = parseFloat(_13[_19]);
if (isNaN(_1a) || _1a < 0 || _17[Math.round(_1a / _16)]) continue;
var _1b = _14.createMarker(_1a);
if (_10 === ".") { _1b.name = "."; }
else { _1b.name = _10 + " " + (_19 + 1); }
try { _1b.setColorByIndex(_12); } catch (_1c) {}
_15++;
}
return "OK:" + _15;
} catch (_1d) {
return "ERR:" + _1d.toString();
}
}
function bsDiagTimeline() {
try {
var _1e = app.project.activeSequence;
if (!_1e) return "ERR:no_sequence";
var _1f = [];
_1f.push("Pistes: V=" + _1e.videoTracks.numTracks + " A=" + _1e.audioTracks.numTracks);
for (var _1g = 0; _1g < _1e.videoTracks.numTracks; _1g++) {
var _1h = _1e.videoTracks[_1g];
for (var _1i = 0; _1i < _1h.clips.numItems; _1i++) {
var _1j = _1h.clips[_1i];
var _1k = "?";
try { _1k = _1j.projectItem.getMarkers().numMarkers; } catch (_1m) { _1k = "non"; }
_1f.push("V" + (_1g + 1) + " [" + _1j.name + "] start="
+ (Math.round(_1j.start.seconds * 100) / 100) + "s in="
+ (Math.round(_1j.inPoint.seconds * 100) / 100) + "s marqueurs(master)=" + _1k);
}
}
var _1l = 0;
try { _1l = _1e.markers.numMarkers; } catch (_1n) {}
_1f.push("Marqueurs de sequence=" + _1l);
return "OK:" + _1f.join("  ||  ");
} catch (_1o) {
return "ERR:" + _1o.toString();
}
}
function bsGetPlayhead() {
try {
var _1p = app.project.activeSequence;
if (!_1p) return "ERR:no_sequence";
var _1q = _1p.getPlayerPosition();
return "OK:" + _1q.seconds;
} catch (_1r) {
return "ERR:" + _1r.toString();
}
}
function bsCollectMarkedClips() {
var _1s = [];
function _1t(_1u) {
if (!_1u || !_1u.children) return;
for (var _1v = 0; _1v < _1u.children.numItems; _1v++) {
var _1w = _1u.children[_1v];
if (_1w.type === 2) { _1t(_1w); continue; }
try {
if (_1w.isSequence && _1w.isSequence()) continue;
var _1x = _1w.getMarkers();
if (_1x && _1x.numMarkers > 0) {
var _1y = _1x.getFirstMarker();
_1s.push({ item: _1w, offset: _1y.start.seconds, name: _1w.name });
}
} catch (_1z) {}
}
}
_1t(app.project.rootItem);
return _1s;
}
function bsPreviewRushes(_20) {
try {
var _21 = parseFloat(_20);
if (isNaN(_21)) return "ERR:bad_anchor";
var _22 = bsCollectMarkedClips();
if (!_22.length) return "ERR:no_marked_clips";
var _23 = [];
for (var _24 = 0; _24 < _22.length; _24++) {
var _25 = _21 - _22[_24].offset;
if (_25 < 0) {
_23.push(_22[_24].name + " -> 0s (tete coupee de " + (Math.round(-_25 * 100) / 100) + "s)");
} else {
_23.push(_22[_24].name + " -> " + (Math.round(_25 * 100) / 100) + "s");
}
}
return "OK:" + _22.length + "::" + _23.join("  |  ");
} catch (_26) {
return "ERR:" + _26.toString();
}
}
function bsSetClipIn(_27, _28) {
try { _27.setInPoint(_28, 4); return true; } catch (_29) {}
try { _27.setInPoint(_28, 1); return true; } catch (_2a) {}
try { _27.setInPoint(_28); return true; } catch (_2b) {}
return false;
}
function bsPlaceRushesOnAnchor(_2c) {
try {
var _2d = parseFloat(_2c);
if (isNaN(_2d)) return "ERR:bad_anchor";
var _2e = app.project.activeSequence;
if (!_2e) return "ERR:no_sequence";
var _2f = bsCollectMarkedClips();
if (!_2f.length) return "ERR:no_marked_clips";
if (_2e.videoTracks.numTracks < _2f.length) {
app.enableQE();
var _2g = _2f.length - _2e.videoTracks.numTracks;
qe.project.getActiveSequence().addTracks(_2g, _2e.videoTracks.numTracks, 0, 0);
}
var _2h = 0;
for (var _2i = 0; _2i < _2f.length; _2i++) {
var _2j = _2d - _2f[_2i].offset;
var _2k = 0;
if (_2j < 0) { _2k = -_2j; _2j = 0; }
bsSetClipIn(_2f[_2i].item, _2k);
var _2l = _2e.videoTracks[_2i];
_2l.overwriteClip(_2f[_2i].item, _2j);
_2h++;
}
return "OK:" + _2h;
} catch (_2m) {
return "ERR:" + _2m.toString();
}
}
function bsPreviewSelectedShift(_2n) {
try {
var _2o = parseFloat(_2n);
if (isNaN(_2o)) return "ERR:bad_anchor";
var _2p = app.project.activeSequence;
if (!_2p) return "ERR:no_sequence";
var _2q = _2p.getSelection();
if (!_2q || _2q.length === 0) return "ERR:no_selection";
var _2r = [];
var _2s = 0;
for (var _2t = 0; _2t < _2q.length; _2t++) {
var _2u = _2q[_2t];
var _2v = null;
try { _2v = _2u.projectItem.getMarkers(); } catch (_2z) {}
if (!_2v || _2v.numMarkers === 0) continue;
var _2w = _2v.getFirstMarker().start.seconds;
var _2x = _2u.start.seconds + (_2w - _2u.inPoint.seconds);
var _2y = _2o - _2x;
_2r.push(_2u.name + " : " + (_2y >= 0 ? "+" : "") + (Math.round(_2y * 100) / 100) + "s");
_2s++;
}
if (_2s === 0) return "ERR:no_marked_selection";
return "OK:" + _2s + "::" + _2r.join("  |  ");
} catch (_30) { return "ERR:" + _30.toString(); }
}
function bsMoveSelectedToAnchor(_31) {
try {
var _32 = parseFloat(_31);
if (isNaN(_32)) return "ERR:bad_anchor";
var _33 = app.project.activeSequence;
if (!_33) return "ERR:no_sequence";
var _34 = _33.getSelection();
if (!_34 || _34.length === 0) return "ERR:no_selection";
var _35 = 0, _36 = 0, _37 = 0;
for (var _38 = 0; _38 < _34.length; _38++) {
var _39 = _34[_38];
var _3a = null;
try { _3a = _39.projectItem.getMarkers(); } catch (_3i) {}
if (!_3a || _3a.numMarkers === 0) continue;
var _3b = _3a.getFirstMarker().start.seconds;
var _3c = _39.start.seconds + (_3b - _39.inPoint.seconds);
var _3d = _32 - _3c;
var _3e = _39.start.seconds + _3d;
if (Math.abs(_3d) < 0.0005) { _35++; continue; }
if (_3e >= -0.0001) {
_39.move(_3d);
_35++;
} else {
var _3f = false;
try {
var _3g = _3b - _39.inPoint.seconds - _32;
var _3h = new Time();
_3h.seconds = _39.inPoint.seconds + _3g;
_39.inPoint = _3h;
_39.move(-_39.start.seconds);
_3f = true;
} catch (_3j) { _3f = false; }
if (_3f) { _36++; } else { _37++; }
}
}
return "OK:" + _35 + " glisses / " + _36 + " rognes / " + _37 + " echoues";
} catch (_3k) { return "ERR:" + _3k.toString(); }
}
function bsSecToTC(_3l, _3m) {
var _3n = Math.round(_3l * _3m);
var _3o = _3n % Math.round(_3m);
var _3p = Math.floor(_3n / Math.round(_3m));
var _3q = _3p % 60;
var _3r = Math.floor(_3p / 60) % 60;
var _3s = Math.floor(_3p / 3600);
function _3t(_3u) { return (_3u < 10 ? "0" : "") + _3u; }
return _3t(_3s) + ":" + _3t(_3r) + ":" + _3t(_3q) + ":" + _3t(_3o);
}
function bsCutMeasures(_3v, _3w) {
try {
var _3x = app.project.activeSequence;
if (!_3x) return "ERR:no_sequence";
if (!_3v) return "ERR:no_times";
app.enableQE();
var _3y = qe.project.getActiveSequence();
if (!_3y) return "ERR:qe_no_sequence";
var _3z = _3x.getSettings();
var _40 = 254016000000 / _3z.videoFrameRate.ticks;
var _41 = _3v.split(",");
var _42 = _3y.numVideoTracks;
var _43 = _3y.numAudioTracks;
var _44 = 0, _45 = [];
for (var _46 = 0; _46 < _3x.videoTracks.numTracks; _46++) {
_45[_46] = [];
for (var _47 = 0; _47 < _3x.videoTracks[_46].clips.numItems; _47++) {
var _48 = _3x.videoTracks[_46].clips[_47];
if (rtEstRed(_48)) _45[_46].push([_48.start.seconds, _48.end.seconds]);
}
}
function _49(_4h, _4i) {
var _4j = _45[_4h] || [];
for (var _4k = 0; _4k < _4j.length; _4k++) if (_4i > _4j[_4k][0] && _4i < _4j[_4k][1]) return true;
return false;
}
for (var _4a = 0; _4a < _41.length; _4a++) {
var _4b = parseFloat(_41[_4a]);
if (isNaN(_4b) || _4b < 0) continue;
var _4c = bsSecToTC(_4b, _40);
for (var _4d = 0; _4d < _42; _4d++) {
var _4e = _3y.getVideoTrackAt(_4d);
if (_4e && !_49(_4d, _4b)) _4e.razor(_4c);
}
if (_3w === "1" || _3w === true) {
for (var _4f = 0; _4f < _43; _4f++) {
var _4g = _3y.getAudioTrackAt(_4f);
if (_4g) _4g.razor(_4c);
}
}
_44++;
}
if (_3w === "1" || _3w === true) try { bsRattache(_3x); } catch (_4l) {}
return "OK:" + _44;
} catch (_4m) {
return "ERR:" + _4m.toString();
}
}
function bsDuplicateSequence() {
try {
var _4n = app.project.activeSequence;
if (!_4n) return "ERR:no_sequence";
var _4o = app.project.sequences, _4p = {}, _4q;
for (_4q = 0; _4q < _4o.numSequences; _4q++) _4p[_4o[_4q].sequenceID] = 1;
_4n.clone();
_4o = app.project.sequences;
var _4r = null;
for (_4q = 0; _4q < _4o.numSequences; _4q++) if (!_4p[_4o[_4q].sequenceID]) _4r = _4o[_4q];
if (_4r) {
app.project.openSequence(_4r.sequenceID);
return "OK:" + _4r.name;
}
return "OK:copie creee (ouvre-la dans le panneau Projet)";
} catch (_4s) {
return "ERR:" + _4s.toString();
}
}
function bsCutAtPlayhead(_4t) {
try {
var _4u = app.project.activeSequence;
if (!_4u) return "ERR:no_sequence";
var _4v = _4u.getPlayerPosition();
return bsCutMeasures("" + _4v.seconds, _4t);
} catch (_4w) {
return "ERR:" + _4w.toString();
}
}
function bsGetProjectName() {
try {
if (!app.project) return "ERR:no_project";
return "OK:" + app.project.name;
} catch (_4x) {
return "ERR:" + _4x.toString();
}
}
function bsPing() {
try {
var _4y = app.project.activeSequence;
if (!_4y) return "ERR:no_sequence";
return "OK:" + _4y.name;
} catch (_4z) {
return "ERR:" + _4z.toString();
}
}
function bsGapTargetTracks(_50) {
var _51 = _50.getSelection();
var _52 = {}, _53 = false;
if (_51 && _51.length) {
for (var _54 = 0; _54 < _51.length; _54++) {
if (_51[_54] && _51[_54].nodeId != null) { _52[_51[_54].nodeId] = true; _53 = true; }
}
}
var _55 = [];
function _56(_57, _58) {
for (var _59 = 0; _59 < _57.numTracks; _59++) {
var _5a = _57[_59];
if (!_53) { _55.push({ track: _5a, label: _58 + (_59 + 1) }); continue; }
for (var _5b = 0; _5b < _5a.clips.numItems; _5b++) {
if (_5a.clips[_5b] && _52[_5a.clips[_5b].nodeId]) { _55.push({ track: _5a, label: _58 + (_59 + 1) }); break; }
}
}
}
_56(_50.videoTracks, "V");
_56(_50.audioTracks, "A");
return { tracks: _55, hasSel: _53 };
}
function bsGapPlanForTrack(_5c) {
var _5d = [];
for (var _5e = 0; _5e < _5c.clips.numItems; _5e++) {
var _5f = false; try { _5f = _5c.clips[_5e].isAdjustmentLayer(); } catch (_5o) {}
if (_5c.clips[_5e].name.indexOf("RED ") === 0) _5f = true;
if (!_5f) _5d.push(_5c.clips[_5e]);
}
_5d.sort(function (_5p, _5q) { return _5p.start.seconds - _5q.start.seconds; });
var _5g = [], _5h = 0, _5i = 0, _5j = 0.0005;
if (_5d.length < 2) return { gaps: 0, recovered: 0, plan: _5g };
var _5k = _5d[0].end.seconds;
for (var _5l = 1; _5l < _5d.length; _5l++) {
var _5m = _5d[_5l];
var _5n = _5m.start.seconds - _5k;
if (_5n > _5j) { _5i += _5n; _5h++; }
if (_5i > _5j) _5g.push({ item: _5m, shift: -_5i, d: _5m.start.seconds, f: _5m.end.seconds });
_5k = _5m.end.seconds;
}
return { gaps: _5h, recovered: _5i, plan: _5g };
}
function bsCle(_5r, _5s) { var _5t = ""; try { _5t = _5r.projectItem.nodeId; } catch (_5u) {} return _5t ? _5t + "|" + Math.round(_5r.start.seconds / _5s) + "|" + Math.round(_5r.end.seconds / _5s) : ""; }
function bsCarteSons(_5v) {
var _5w = {}, _5x = Number(_5v.timebase) / 254016000000;
for (var _5y = 0; _5y < _5v.audioTracks.numTracks; _5y++) for (var _5z = 0; _5z < _5v.audioTracks[_5y].clips.numItems; _5z++) {
var _60 = _5v.audioTracks[_5y].clips[_5z], _61 = bsCle(_60, _5x); if (_61) (_5w[_61] = _5w[_61] || []).push(_60);
}
return { M: _5w, im: _5x };
}
function bsLies(_62, _63) {
var _64 = [], _65 = {}, _66;
_65[_62.nodeId] = 1;
function _67(_6a) { if (_6a && !_65[_6a.nodeId]) { _65[_6a.nodeId] = 1; _64.push(_6a); } }
try { var _68 = _62.getLinkedItems(); for (_66 = 0; _68 && _66 < _68.numItems; _66++) _67(_68[_66]); } catch (_6b) {}
var _69 = _63.M[bsCle(_62, _63.im)] || []; for (_66 = 0; _66 < _69.length; _66++) _67(_69[_66]);
return _64;
}
function bsRattache(_6c) {
if (typeof _6c.linkSelection !== "function") return 0;
var _6d = bsCarteSons(_6c), _6e = 0, _6f = [], _6g, _6h, _6i, _6j, _6k;
var _6l = []; for (_6g = 0; _6g < _6c.videoTracks.numTracks; _6g++) _6l.push(_6c.videoTracks[_6g]); for (_6g = 0; _6g < _6c.audioTracks.numTracks; _6g++) _6l.push(_6c.audioTracks[_6g]);
for (_6g = 0; _6g < _6l.length; _6g++) { _6j = _6l[_6g].clips; for (_6h = 0; _6h < _6j.numItems; _6h++) if (_6j[_6h].isSelected()) { _6f.push(_6j[_6h]); _6j[_6h].setSelected(false, false); } }
for (_6g = 0; _6g < _6c.videoTracks.numTracks; _6g++) {
_6j = _6c.videoTracks[_6g].clips;
for (_6h = 0; _6h < _6j.numItems; _6h++) {
_6k = _6j[_6h]; var _6m = null; try { _6m = _6k.getLinkedItems(); } catch (_6o) {}
if (_6m && _6m.numItems > 1) continue;
var _6n = _6d.M[bsCle(_6k, _6d.im)]; if (!_6n) continue;
_6k.setSelected(true, false); for (_6i = 0; _6i < _6n.length; _6i++) _6n[_6i].setSelected(true, false);
_6c.linkSelection(); _6e++;
_6k.setSelected(false, false); for (_6i = 0; _6i < _6n.length; _6i++) _6n[_6i].setSelected(false, false);
}
}
for (_6h = 0; _6h < _6f.length; _6h++) _6f[_6h].setSelected(true, false);
return _6e;
}
function bsGapPlans(_6p, _6q) {
var _6r = {}, _6s = [], _6t, _6u, _6v, _6w;
for (_6t = 0; _6t < _6p.tracks.length; _6t++) if (_6p.tracks[_6t].label.charAt(0) === "V") {
var _6x = _6p.tracks[_6t].track.clips;
for (_6u = 0; _6u < _6x.numItems; _6u++) { _6w = bsLies(_6x[_6u], _6q); for (_6v = 0; _6v < _6w.length; _6v++) _6r[_6w[_6v].nodeId] = 1; }
}
for (_6t = 0; _6t < _6p.tracks.length; _6t++) {
var _6y = _6p.tracks[_6t], _6z = false;
if (_6y.label.charAt(0) === "A") for (_6u = 0; _6u < _6y.track.clips.numItems && !_6z; _6u++) if (_6r[_6y.track.clips[_6u].nodeId]) _6z = true;
if (!_6z) _6s.push({ label: _6y.label, p: bsGapPlanForTrack(_6y.track) });
}
return _6s;
}
function bsCloseGapsPreview() {
try {
var _70 = app.project.activeSequence;
if (!_70) return "ERR:no_sequence";
var _71 = bsGapTargetTracks(_70);
var _72 = [], _73 = 0;
var _74 = bsGapPlans(_71, bsCarteSons(_70));
for (var _75 = 0; _75 < _74.length; _75++) {
var _76 = _74[_75].p;
if (_76.gaps > 0) {
_73 += _76.gaps;
_72.push(_74[_75].label + " : " + _76.gaps + " vide(s), " + (Math.round(_76.recovered * 100) / 100) + "s a recuperer");
}
}
if (_73 === 0) return "ERR:no_gaps";
var _77 = _71.hasSel ? "pistes selectionnees" : "toutes les pistes";
return "OK:(" + _77 + ")  |  " + _72.join("  |  ");
} catch (_78) {
return "ERR:" + _78.toString();
}
}
function bsCloseGaps() {
try {
var _79 = app.project.activeSequence;
if (!_79) return "ERR:no_sequence";
var _7a = bsGapTargetTracks(_79);
var _7b = 0, _7c = 0, _7d = 0;
var _7e = bsCarteSons(_79), _7f = bsGapPlans(_7a, _7e), _7g = Number(_79.timebase) / 254016000000, _7h, _7i, _7j, _7k = [], _7l = [];
for (_7h = 0; _7h < _7f.length; _7h++) if (_7f[_7h].label.charAt(0) === "V") _7l = _7l.concat(_7f[_7h].p.plan);
for (_7h = 0; _7h < _79.videoTracks.numTracks; _7h++) for (_7i = 0; _7i < _79.videoTracks[_7h].clips.numItems; _7i++) {
var _7m = _79.videoTracks[_7h].clips[_7i]; if (!rtEstRed(_7m)) continue;
var _7n = _7m.start.seconds, _7o = _7m.end.seconds, _7p = null, _7q = null;
for (_7j = 0; _7j < _7l.length; _7j++) {
if (_7l[_7j].d >= _7n - _7g / 2 && _7l[_7j].d < Math.min(_7o, _7n + 12.5 * _7g) && (!_7p || _7l[_7j].d < _7p.d)) _7p = _7l[_7j];
if (_7l[_7j].d <= _7n && _7l[_7j].f > _7n) _7q = _7l[_7j];
}
_7p = _7p || _7q; if (_7p) _7k.push({ item: _7m, y: _7n, shift: _7p.shift });
}
_7k.sort(function (_7u, _7v) { return _7u.y - _7v.y; });
for (_7h = 0; _7h < _7f.length; _7h++) if (_7f[_7h].label.charAt(0) === "V") for (_7i = 0; _7i < _7f[_7h].p.plan.length; _7i++) _7f[_7h].p.plan[_7i].sons = bsLies(_7f[_7h].p.plan[_7i].item, _7e);
for (_7h = 0; _7h < _7f.length; _7h++) {
var _7r = _7f[_7h].p;
if (_7r.gaps === 0) continue;
for (_7i = 0; _7i < _7r.plan.length; _7i++) {
var _7s = _7r.plan[_7i], _7t = _7s.sons || [];
_7s.item.move(_7s.shift);
for (_7j = 0; _7j < _7t.length; _7j++) if (Math.abs(_7t[_7j].start.seconds - _7s.d) < _7g / 2) _7t[_7j].move(_7s.shift);
}
_7b += _7r.gaps;
_7c += _7r.recovered;
_7d++;
}
for (_7h = 0; _7h < _7k.length; _7h++) _7k[_7h].item.move(_7k[_7h].shift);
if (_7b === 0) return "ERR:no_gaps";
return "OK:" + _7b + " vide(s) ferme(s) sur " + _7d + " piste(s), " + (Math.round(_7c * 100) / 100) + "s recuperes";
} catch (_7w) {
return "ERR:" + _7w.toString();
}
}
var BS_DIR = (function () {
try { return File($.fileName).parent.fsName; } catch (_7x) { return ""; }
})();
function bsTrouveCadences() {
var _7y = [];
if (BS_DIR) _7y.push(BS_DIR + "/cadences.txt");
try {
_7y.push(Folder.userData.fsName + "/Adobe/CEP/extensions/ClaudePanel/cadences.txt");
} catch (_81) {}
_7y.push("F:/CLAUDE/PREMIERE/ClaudePanel/cadences.txt");
for (var _7z = 0; _7z < _7y.length; _7z++) {
var _80 = new File(_7y[_7z]);
if (_80.exists) return { file: _80, tries: _7y.join(" | ") };
}
return { file: null, tries: _7y.join(" | ") };
}
function bsLisCadences() {
var _82 = bsTrouveCadences();
if (!_82.file) return { table: null, n: 0, err: "ERR:no_cadences_file:" + _82.tries };
_82.file.encoding = "UTF-8";
_82.file.open("r");
var _83 = _82.file.read();
_82.file.close();
var _84 = {}, _85 = 0, _86 = _83.split(/[\r\n]+/);
for (var _87 = 0; _87 < _86.length; _87++) {
var _88 = _86[_87];
if (!_88 || _88.charAt(0) === "#") continue;
var _89 = _88.lastIndexOf("=");
if (_89 < 1) continue;
_84[_88.substring(0, _89).toUpperCase()] = _88.substring(_89 + 1);
_85++;
}
if (_85 === 0) return { table: null, n: 0, err: "ERR:cadences_vide" };
return { table: _84, n: _85, err: null };
}
function bsCadencesDiag() {
try {
var _8a = bsTrouveCadences();
if (!_8a.file) return "OK:INTROUVABLE. Cherche dans : " + _8a.tries;
var _8b = bsLisCadences();
return "OK:Trouve -> " + _8a.file.fsName + " (" + _8b.n + " rushs)";
} catch (_8c) {
return "ERR:" + _8c.toString();
}
}
function bsListeMedias() {
try {
var _8d = app.project.activeSequence;
if (!_8d) return "ERR:no_sequence";
var _8e = {}, _8f = [];
for (var _8g = 0; _8g < _8d.videoTracks.numTracks; _8g++) {
var _8h = _8d.videoTracks[_8g];
for (var _8i = 0; _8i < _8h.clips.numItems; _8i++) {
var _8j = "";
try { var _8k = _8h.clips[_8i].projectItem; if (_8k) _8j = String(_8k.getMediaPath()); } catch (_8l) {}
if (_8j && !_8e[_8j]) { _8e[_8j] = true; _8f.push(_8j); }
}
}
return "OK:" + _8f.join("\n");
} catch (_8m) {
return "ERR:" + _8m.toString();
}
}
function bsColorByCadence(_8n, _8o) {
try {
var _8p = bsLisCadences();
if (_8p.err) return _8p.err;
var _8q = _8p.table;
var _8r = parseInt(_8n, 10), _8s = parseInt(_8o, 10);
if (isNaN(_8r) || isNaN(_8s)) return "ERR:bad_color";
var _8t = 2;
if (typeof ProjectItemType !== "undefined" && ProjectItemType.BIN !== undefined) {
_8t = ProjectItemType.BIN;
}
var _8u = 0, _8v = 0, _8w = 0, _8x = 0;
function _8y(_90) {
if (!_90) return "";
var _91 = String(_90).replace(/\\/g, "/");
_91 = _91.substring(_91.lastIndexOf("/") + 1);
var _92 = _91.lastIndexOf(".");
if (_92 > 0) _91 = _91.substring(0, _92);
return _91.toUpperCase();
}
function _8z(_93) {
var _94 = _93.children;
for (var _95 = 0; _95 < _94.numItems; _95++) {
var _96 = _94[_95];
if (_96.type === _8t) { _8z(_96); continue; }
var _97 = _8q[_8y(_96.name)];
if (_97 === undefined) {
try { _97 = _8q[_8y(_96.getMediaPath())]; } catch (_98) {}
}
if (_97 === undefined) { _8w++; continue; }
if (typeof _96.setColorLabel !== "function") { _8x++; continue; }
if (_97 === "50")      { _96.setColorLabel(_8r); _8u++; }
else if (_97 === "25") { _96.setColorLabel(_8s); _8v++; }
else                   { _8w++; }
}
}
_8z(app.project.rootItem);
if (_8x > 0 && _8u + _8v === 0) return "ERR:no_setcolorlabel";
return "OK:" + _8u + "/" + _8v + "/" + _8w;
} catch (_99) {
return "ERR:" + _99.toString();
}
}
function bsMembres(_9a, _9b) {
var _9c = [];
try {
var _9d = _9a.reflect;
var _9e = [_9d.properties, _9d.methods];
for (var _9f = 0; _9f < _9e.length; _9f++) {
var _9g = _9e[_9f];
if (!_9g) continue;
for (var _9h = 0; _9h < _9g.length; _9h++) {
var _9i = String(_9g[_9h].name);
if (!_9b || _9b.test(_9i)) _9c.push(_9i);
}
}
} catch (_9j) {}
return _9c;
}
function bsDiagLabelApi() {
try {
var _9k = app.project.activeSequence;
if (!_9k) return "ERR:no_sequence";
var _9l = null;
for (var _9m = 0; _9m < _9k.videoTracks.numTracks && !_9l; _9m++) {
var _9n = _9k.videoTracks[_9m];
if (_9n.clips.numItems > 0) _9l = _9n.clips[0];
}
if (!_9l) return "ERR:no_clip";
var _9o = [];
_9o.push("TrackItem « " + _9l.name + " » :");
_9o.push("  setColorLabel = " + (typeof _9l.setColorLabel)
+ " | getColorLabel = " + (typeof _9l.getColorLabel)
+ " | setSelected = " + (typeof _9l.setSelected));
var _9p = bsMembres(_9l, /color|label|etiquette/i);
_9o.push("  membres couleur/label : " + (_9p.length ? _9p.join(", ") : "aucun"));
var _9q = bsMembres(_9l, null);
_9o.push("  TOUS les membres (" + _9q.length + ") : " + (_9q.length ? _9q.join(", ") : "reflexion indisponible"));
try {
app.enableQE();
var _9r = qe.project.getActiveSequence();
if (_9r) {
var _9s = null;
for (var _9t = 0; _9t < _9r.numVideoTracks && !_9s; _9t++) {
var _9u = _9r.getVideoTrackAt(_9t);
if (_9u && _9u.numItems > 0) {
for (var _9v = 0; _9v < _9u.numItems && !_9s; _9v++) {
var _9w = _9u.getItemAt(_9v);
if (_9w && String(_9w.type) !== "Empty") _9s = _9w;
}
}
}
if (_9s) {
_9o.push("QE item « " + _9s.name + " » (type " + _9s.type + ") :");
_9o.push("  setColorLabel = " + (typeof _9s.setColorLabel));
var _9x = bsMembres(_9s, /color|label|etiquette/i);
_9o.push("  membres couleur/label : " + (_9x.length ? _9x.join(", ") : "aucun"));
var _9y = bsMembres(_9s, null);
_9o.push("  TOUS les membres QE (" + _9y.length + ") : " + (_9y.length ? _9y.join(", ") : "reflexion indisponible"));
} else {
_9o.push("QE : aucun item trouve.");
}
} else {
_9o.push("QE : sequence inaccessible.");
}
} catch (_9z) {
_9o.push("QE : indisponible (" + _9z.toString() + ")");
}
return "OK:" + _9o.join("\n");
} catch (_a0) {
return "ERR:" + _a0.toString();
}
}
function bsColorTimeline(_a1, _a2) {
try {
var _a3 = app.project.activeSequence;
if (!_a3) return "ERR:no_sequence";
var _a4 = bsLisCadences();
if (_a4.err) return _a4.err;
var _a5 = _a4.table;
var _a6 = parseInt(_a1, 10), _a7 = parseInt(_a2, 10);
if (isNaN(_a6) || isNaN(_a7)) return "ERR:bad_color";
function _a8(_ax) {
if (!_ax) return "";
var _ay = String(_ax).replace(/\\/g, "/");
_ay = _ay.substring(_ay.lastIndexOf("/") + 1);
var _az = _ay.lastIndexOf(".");
if (_az > 0) _ay = _ay.substring(0, _az);
return _ay.toUpperCase();
}
function _a9(_b0) {
var _b1;
try {
var _b2 = _b0.projectItem;
if (_b2) {
_b1 = _a5[_a8(_b2.name)];
if (_b1 === undefined) {
try { _b1 = _a5[_a8(_b2.getMediaPath())]; } catch (_b3) {}
}
}
} catch (_b4) {}
if (_b1 === undefined) _b1 = _a5[_a8(_b0.name)];
return _b1;
}
var _aa = 0, _ab = 0, _ac = 0, _ad = "aucune";
var _ae = false;
for (var _af = 0; _af < _a3.videoTracks.numTracks && !_ae; _af++) {
var _ag = _a3.videoTracks[_af];
if (_ag.clips.numItems > 0 && typeof _ag.clips[0].setColorLabel === "function") _ae = true;
}
if (_ae) {
_ad = "TrackItem";
for (var _ah = 0; _ah < _a3.videoTracks.numTracks; _ah++) {
var _ai = _a3.videoTracks[_ah];
for (var _aj = 0; _aj < _ai.clips.numItems; _aj++) {
var _ak = _ai.clips[_aj];
var _al = _a9(_ak);
if (_al === "50")      { _ak.setColorLabel(_a6); _aa++; }
else if (_al === "25") { _ak.setColorLabel(_a7); _ab++; }
else                   { _ac++; }
}
}
return "OK:" + _aa + "/" + _ab + "/" + _ac + "/" + _ad;
}
app.enableQE();
var _am = qe.project.getActiveSequence();
if (!_am) return "ERR:qe_no_sequence";
var _an = false;
for (var _ao = 0; _ao < _am.numVideoTracks && !_an; _ao++) {
var _ap = _am.getVideoTrackAt(_ao);
if (!_ap) continue;
for (var _aq = 0; _aq < _ap.numItems && !_an; _aq++) {
var _ar = _ap.getItemAt(_aq);
if (_ar && typeof _ar.setColorLabel === "function") _an = true;
}
}
if (!_an) return "ERR:no_timeline_label_api";
_ad = "QE";
for (var _as = 0; _as < _am.numVideoTracks; _as++) {
var _at = _am.getVideoTrackAt(_as);
if (!_at) continue;
for (var _au = 0; _au < _at.numItems; _au++) {
var _av = _at.getItemAt(_au);
if (!_av || String(_av.type) === "Empty") continue;
var _aw = _a5[_a8(_av.name)];
if (_aw === "50")      { _av.setColorLabel(_a6); _aa++; }
else if (_aw === "25") { _av.setColorLabel(_a7); _ab++; }
else                    { _ac++; }
}
}
return "OK:" + _aa + "/" + _ab + "/" + _ac + "/" + _ad;
} catch (_b5) {
return "ERR:" + _b5.toString();
}
}
function bsSelectByCadence(_b6) {
try {
var _b7 = app.project.activeSequence;
if (!_b7) return "ERR:no_sequence";
var _b8 = (String(_b6) === "120" ||
String(_b6).toUpperCase() === "RALENTI");
var _b9 = null;
if (!_b8) {
var _ba = bsLisCadences();
if (_ba.err) return _ba.err;
_b9 = _ba.table;
}
function _bb(_bp) {
var _bq = "";
try {
var _br = _bp.projectItem;
if (_br) {
try { _bq = String(_br.getMediaPath()); } catch (_bs) {}
if (!_bq) _bq = String(_br.name);
}
} catch (_bt) {}
if (!_bq) _bq = String(_bp.name);
return /\.mp4\s*$/i.test(_bq);
}
function _bc(_bu) {
if (!_bu) return "";
var _bv = String(_bu).replace(/\\/g, "/");
_bv = _bv.substring(_bv.lastIndexOf("/") + 1);
var _bw = _bv.lastIndexOf(".");
if (_bw > 0) _bv = _bv.substring(0, _bw);
return _bv.toUpperCase();
}
function _bd(_bx) {
var _by;
try {
var _bz = _bx.projectItem;
if (_bz) {
_by = _b9[_bc(_bz.name)];
if (_by === undefined) {
try { _by = _b9[_bc(_bz.getMediaPath())]; } catch (_c0) {}
}
}
} catch (_c1) {}
if (_by === undefined) _by = _b9[_bc(_bx.name)];
return _by;
}
var _be = null;
for (var _bf = 0; _bf < _b7.videoTracks.numTracks && !_be; _bf++) {
if (_b7.videoTracks[_bf].clips.numItems > 0) _be = _b7.videoTracks[_bf].clips[0];
}
if (!_be) return "ERR:no_clip";
if (typeof _be.setSelected !== "function") return "ERR:no_setselected";
var _bg = 0;
for (var _bh = 0; _bh < _b7.videoTracks.numTracks; _bh++) {
var _bi = _b7.videoTracks[_bh];
for (var _bj = 0; _bj < _bi.clips.numItems; _bj++) {
_bi.clips[_bj].setSelected(false, false);
}
}
for (var _bk = 0; _bk < _b7.videoTracks.numTracks; _bk++) {
var _bl = _b7.videoTracks[_bk];
for (var _bm = 0; _bm < _bl.clips.numItems; _bm++) {
var _bn = _bl.clips[_bm];
var _bo = _b8 ? _bb(_bn)
: (_bd(_bn) === String(_b6));
if (_bo) {
_bn.setSelected(true, true);
_bg++;
}
}
}
if (_bg === 0) return _b8 ? "ERR:aucun_ralenti" : "ERR:aucun_clip_cadence";
return "OK:" + _bg;
} catch (_c2) {
return "ERR:" + _c2.toString();
}
}
function bsColorPreview() {
try {
var _c3 = bsLisCadences();
if (_c3.err) return _c3.err;
var _c4 = _c3.table, _c5 = _c3.n;
var _c6 = 2;
if (typeof ProjectItemType !== "undefined" && ProjectItemType.BIN !== undefined) {
_c6 = ProjectItemType.BIN;
}
var _c7 = 0, _c8 = 0, _c9 = 0;
function _ca(_cc) {
if (!_cc) return "";
var _cd = String(_cc).replace(/\\/g, "/");
_cd = _cd.substring(_cd.lastIndexOf("/") + 1);
var _ce = _cd.lastIndexOf(".");
if (_ce > 0) _cd = _cd.substring(0, _ce);
return _cd.toUpperCase();
}
function _cb(_cf) {
var _cg = _cf.children;
for (var _ch = 0; _ch < _cg.numItems; _ch++) {
var _ci = _cg[_ch];
if (_ci.type === _c6) { _cb(_ci); continue; }
var _cj = _c4[_ca(_ci.name)];
if (_cj === undefined) {
try { _cj = _c4[_ca(_ci.getMediaPath())]; } catch (_ck) {}
}
if (_cj === "50")      _c7++;
else if (_cj === "25") _c8++;
else                   _c9++;
}
}
_cb(app.project.rootItem);
return "OK:" + _c7 + "/" + _c8 + "/" + _c9 + "/" + _c5;
} catch (_cl) {
return "ERR:" + _cl.toString();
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
function rtJson(_cm) {
if (_cm === null || _cm === undefined) return "null";
if (typeof _cm === "number") return isFinite(_cm) ? String(_cm) : "null";
if (typeof _cm === "boolean") return _cm ? "true" : "false";
if (_cm instanceof Array) { var _cn = []; for (var _co = 0; _co < _cm.length; _co++) _cn.push(rtJson(_cm[_co])); return "[" + _cn.join(",") + "]"; }
if (typeof _cm === "object") { var _cp = []; for (var _cq in _cm) if (_cm.hasOwnProperty(_cq)) _cp.push('"' + _cq + '":' + rtJson(_cm[_cq])); return "{" + _cp.join(",") + "}"; }
return '"' + String(_cm).replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/[\r\n]+/g, " ") + '"';
}
function rtEstRed(_cr) { return _cr.name.indexOf("RED ") === 0 && _cr.isAdjustmentLayer(); }
function rtFins() {
var _cs = app.project.activeSequence, _ct = [], _cu, _cv, _cw, _cx; if (!_cs) return rtJson({ err: "Ouvre une séquence d'abord." });
for (_cu = 0; _cu < _cs.videoTracks.numTracks; _cu++) for (_cv = 0; _cv < _cs.videoTracks[_cu].clips.numItems; _cv++) { _cw = _cs.videoTracks[_cu].clips[_cv]; if (!rtEstRed(_cw)) continue; _cx = _cw.components[0].properties[0]; _ct.push({ p: _cu, s: String(_cw.start.ticks), nom: _cw.name, deja: _cx.isTimeVarying() ? 1 : 0, v: _cs.videoTracks[_cu].isLocked() ? 1 : 0 }); }
return rtJson({ id: _cs.sequenceID, fps: RT_TICKS / Number(_cs.timebase), L: _ct });
}
function rtAdoucit(_cy, _cz, _d0) {
var _d1 = app.project.activeSequence, _d2 = 0, _d3, _d4, _d5, _d6, _d7, _d8, _d9, _da, _db, _dc; if (!_d1 || _d1.sequenceID !== _cy) return "ERR:La séquence a changé, recommence."; _d8 = Number(_d1.timebase);
for (_d3 = 0; _d3 < _cz.length; _d3++) try {
_d6 = null; for (_d4 = 0; _d4 < _d1.videoTracks[_cz[_d3].p].clips.numItems; _d4++) if (String(_d1.videoTracks[_cz[_d3].p].clips[_d4].start.ticks) === _cz[_d3].s) _d6 = _d1.videoTracks[_cz[_d3].p].clips[_d4];
if (!_d6 || !rtEstRed(_d6)) continue; _d7 = _d6.components[0].properties[0];
if (_d0) { _d7.setTimeVarying(false); _d7.setValue(100, true); _d2++; continue; }
if (_d7.isTimeVarying() || Number(_d7.getValue()) < 99.9) continue; _d9 = Math.round((Number(_d6.end.ticks) - Number(_d6.start.ticks)) / _d8); _da = Math.min(_cz[_d3].n, _d9 - 2); if (_da < 2) continue;
_d7.setTimeVarying(true);
for (_d5 = 0; _d5 <= _da; _d5++) { _db = new Time(); _db.seconds = _d6.inPoint.seconds + (_d9 - _da + _d5) * _d8 / RT_TICKS; _dc = 1 - _d5 / _da; _d7.addKey(_db); _d7.setValueAtKey(_db, 100 * _dc * _dc * (3 - 2 * _dc), _d5 === _da); }
_d2++;
} catch (_dd) { return "ERR:" + _dd.toString() + " (" + _d2 + " corrigées)"; }
return "OK:" + _d2;
}
function rtT(_de) { var _df = new Time(); _df.ticks = String(Math.round(_de)); return _df; }
function rtDossier(_dg) {
var _dh = app.project.rootItem;
for (var _di = 0; _di < _dh.children.numItems; _di++) if (_dh.children[_di].name === RT_DOSSIER && _dh.children[_di].type === 2) return _dh.children[_di];
return _dg ? _dh.createBin(RT_DOSSIER) : null;
}
function rtNomModele(_dj) { return "RED calque " + _dj.frameSizeHorizontal + "x" + _dj.frameSizeVertical; }
function rtModele(_dk) {
var _dl = rtDossier(false); if (!_dl) return null;
for (var _dm = 0; _dm < _dl.children.numItems; _dm++) if (_dl.children[_dm].name === rtNomModele(_dk) && _dl.children[_dm].isAdjustmentLayer()) return _dl.children[_dm];
return null;
}
function rtEtat() {
try {
var _dn = app.project.activeSequence;
return rtJson({ projet: app.project.name, seq: _dn ? _dn.name : null, w: _dn ? Number(_dn.frameSizeHorizontal) : 0, h: _dn ? Number(_dn.frameSizeVertical) : 0, fps: _dn ? RT_TICKS / Number(_dn.timebase) : 0 });
} catch (_do) { return rtJson({ err: _do.toString() }); }
}
function rtAdj(_dp) { try { return _dp.isAdjustmentLayer(); } catch (_dq) { return false; } }
function rtOff(_dr) { try { return _dr.disabled === true; } catch (_ds) { return false; } }
function rtInfo(_dt) {
try {
var _du = app.project.activeSequence;
if (!_du) return rtJson({ err: "Ouvre une séquence d'abord." });
var _dv = Number(_du.timebase), _dw = RT_TICKS / _dv, _dx = _dt ? Number(_dt) : Number(_du.getPlayerPosition().ticks), _dy = _dv * Math.round(_dw * 0.5);
var _dz = null, _e0 = [], _e1 = -1, _e2 = 0, _e3 = 0, _e4, _e5, _e6, _e7, _e8, _e9;
for (_e4 = _du.videoTracks.numTracks - 1; _e4 >= 0; _e4--) {
var _ea = _du.videoTracks[_e4]; if (_ea.isMuted()) continue;
for (_e5 = 0; _e5 < _ea.clips.numItems; _e5++) {
_e6 = _ea.clips[_e5]; _e7 = Number(_e6.start.ticks); _e8 = Number(_e6.end.ticks); _e9 = Math.abs(_e7 - _dx);
var _eb = _dx >= _e7 && _dx < _e8, _ec = Math.abs(_e8 - _dx) <= _dy;
if (_e8 > _e3 && !rtEstRed(_e6)) _e3 = _e8;
if (!_eb && !_ec && _e9 > _dy) continue;
if (rtEstRed(_e6) || rtOff(_e6)) continue;
var _ed = rtAdj(_e6);
if (_eb) { if (_e1 < 0) _e1 = _e4; if (!_ed && !_e2) _e2 = _e8; }
if (_ed) continue;
if (_e9 <= _dy && (!_dz || _e9 < _dz.e - _dv / 2)) _dz = { e: _e9, piste: _e4, d: _e7, f: _e8 };
if (_ec) _e0.push({ e: Math.abs(_e8 - _dx), piste: _e4, f: _e8 });
}
}
if (!_e2) _e1 = -1;
_e0.sort(function (_en, _eo) { return _en.e - _eo.e; });
for (var _ee = 0; _ee < _e0.length; _ee++) {
var _ef = _e0[_ee]; if (_dz && !(_ef.e < _dv * 1.01 && _dz.e > _dv * 1.01)) break;
var _eg = null;
for (_e4 = _ef.piste - 1; _e4 >= 0 && !_eg; _e4--) {
if (_du.videoTracks[_e4].isMuted()) continue;
for (_e5 = 0; _e5 < _du.videoTracks[_e4].clips.numItems; _e5++) {
_e6 = _du.videoTracks[_e4].clips[_e5]; _e7 = Number(_e6.start.ticks); _e8 = Number(_e6.end.ticks);
if (_e7 < _ef.f - _dv / 2 && _e8 > _ef.f + _dv / 2 && !rtOff(_e6) && !rtAdj(_e6)) { _eg = { e: _ef.e, piste: _ef.piste, d: _ef.f, f: _e8 }; break; }
}
}
if (_eg) { _dz = _eg; break; }
}
var _eh = { fps: _dw, im: _dv, w: Number(_du.frameSizeHorizontal), h: Number(_du.frameSizeVertical), pos: String(_dx), sousPiste: _e1, apresIci: Math.round((_e2 - _dx) / _dv), avant: 0, apres: 0, fin: String(_e3), modele: rtModele(_du) ? true : false, sequence: _du.name, id: _du.sequenceID };
if (_dz) {
_eh.coupe = String(_dz.d); _eh.piste = _dz.piste; _eh.apres = Math.round((_dz.f - _dz.d) / _dv);
for (var _ei = _du.videoTracks.numTracks - 1; _ei >= 0; _ei--) {
if (_du.videoTracks[_ei].isMuted()) continue;
for (var _ej = 0; _ej < _du.videoTracks[_ei].clips.numItems; _ej++) {
var _ek = _du.videoTracks[_ei].clips[_ej], _el = Number(_ek.start.ticks), _em = Number(_ek.end.ticks);
if (_el < _dz.d - _dv / 2 && _em >= _dz.d - _dv / 2 && !rtEstRed(_ek) && !rtOff(_ek) && !rtAdj(_ek)) _eh.avant = Math.max(_eh.avant, Math.round((_dz.d - _el) / _dv));
}
}
}
return rtJson(_eh);
} catch (_ep) { return rtJson({ err: _ep.toString() + " (ligne " + _ep.line + ")" }); }
}
function rtModeleExport(_eq) {
var _er = app.project.activeSequence, _es = _er.sequenceID;
try {
app.enableQE();
var _et = app.project.rootItem, _eu = {}, _ev;
for (_ev = 0; _ev < _et.children.numItems; _ev++) _eu[_et.children[_ev].nodeId] = 1;
qe.project.newTransparentVideo(Number(_er.frameSizeHorizontal), Number(_er.frameSizeVertical), Number(_er.timebase), 1, 1);
var _ew = null; for (_ev = 0; _ev < _et.children.numItems; _ev++) if (!_eu[_et.children[_ev].nodeId]) _ew = _et.children[_ev];
if (!_ew) return "ERR:Vidéo transparente non créée.";
_ew.name = rtNomModele(_er);
app.project.createNewSequenceFromClips("RED_TMP", [_ew], app.project.rootItem);
var _ex = app.project.activeSequence; if (_ex.name !== "RED_TMP") return "ERR:Séquence temporaire non créée.";
_ex.exportAsProject(_eq);
app.project.deleteSequence(_ex);
var _ey = _et.createBin("RED_TMP_BIN"); _ew.moveBin(_ey); _ey.deleteBin();
rtRetour(_es);
return "OK:" + rtNomModele(app.project.activeSequence);
} catch (_ez) { rtRetour(_es); return "ERR:" + _ez.toString() + " (ligne " + _ez.line + ")"; }
}
function rtRetour(_f0) { for (var _f1 = 0; _f1 < app.project.sequences.numSequences; _f1++) if (app.project.sequences[_f1].sequenceID === _f0) { app.project.activeSequence = app.project.sequences[_f1]; return; } }
function rtModeleImport(_f2) {
var _f3 = app.project.activeSequence, _f4 = _f3.sequenceID, _f5 = rtNomModele(_f3);
try {
var _f6 = rtDossier(true);
app.project.importFiles([_f2], true, _f6, false);
function _f7(_fa) { for (var _fb = _fa.children.numItems - 1; _fb >= 0; _fb--) { var _fc = _fa.children[_fb]; if (_fc.type === 2) _f7(_fc); else if (_fc.isSequence() && _fc.name === "RED_TMP") { for (var _fd = app.project.sequences.numSequences - 1; _fd >= 0; _fd--) if (app.project.sequences[_fd].projectItem.nodeId === _fc.nodeId) { app.project.deleteSequence(app.project.sequences[_fd]); break; } } else if (_fc.name === _f5 && _fa !== _f6) _fc.moveBin(_f6); } }
_f7(_f6);
var _f8 = app.project.rootItem; for (var _f9 = _f8.children.numItems - 1; _f9 >= 0; _f9--) if (_f8.children[_f9].name === _f5) _f8.children[_f9].moveBin(_f6);
rtRetour(_f4);
return rtModele(app.project.activeSequence) ? "OK" : "ERR:Calque modèle introuvable après import.";
} catch (_fe) { rtRetour(_f4); return "ERR:" + _fe.toString() + " (ligne " + _fe.line + ")"; }
}
function rtAutreCoupe(_ff, _fg, _fh, _fi) {
for (var _fj = 0; _fj < _ff.videoTracks.numTracks; _fj++) for (var _fk = 0; _fk < _ff.videoTracks[_fj].clips.numItems; _fk++) {
var _fl = _ff.videoTracks[_fj].clips[_fk], _fm = Number(_fl.start.ticks);
if (_fm >= _fg - _fi / 2 && _fm < _fh - _fi / 2 && _fl.name.indexOf("RED ") !== 0 && !rtAdj(_fl)) return true;
}
return false;
}
function rtEnleve(_fn, _fo) {
try {
var _fp = app.project.activeSequence, _fq = Number(_fp.timebase), _fr = Number(_fn), _fs = 0, _ft = null;
for (var _fu = 0; _fu < _fp.videoTracks.numTracks; _fu++) for (var _fv = _fp.videoTracks[_fu].clips.numItems - 1; _fv >= 0; _fv--) {
var _fw = _fp.videoTracks[_fu].clips[_fv]; if (!rtEstRed(_fw)) continue;
if (Number(_fw.start.ticks) <= _fr + _fq / 2 && Number(_fw.end.ticks) > _fr + _fq / 2) { if (_fo) { if (_fr - Number(_fw.start.ticks) < RT_TICKS * 0.6 && !rtAutreCoupe(_fp, Number(_fw.start.ticks), _fr, _fq)) { _fw.remove(false, false); _fs++; } } else _ft = _fw; }
}
var _fx = null, _fy = 0, _fz = _fp.getSelection ? _fp.getSelection() : null; for (_fv = 0; !_fo && _fz && _fv < _fz.length; _fv++) if (_fz[_fv] && rtEstRed(_fz[_fv])) { _fx = _fz[_fv]; _fy++; } if (_fy === 1) _ft = _fx;
if (_ft) { _ft.remove(false, false); _fs = 1; }
return "OK:" + _fs;
} catch (_g0) { return "ERR:" + _g0.toString(); }
}
function rtSelection() {
try {
var _g1 = app.project.activeSequence, _g2 = _g1 ? _g1.getSelection() : null, _g3 = null, _g4 = 0, _g5, _g6, _g7;
for (_g5 = 0; _g2 && _g5 < _g2.length; _g5++) if (_g2[_g5] && rtEstRed(_g2[_g5])) { _g3 = _g2[_g5]; _g4++; }
if (_g4 !== 1) return rtJson({ n: _g4, tout: _g2 ? _g2.length : 0 });
for (_g6 = 0; _g6 < _g1.videoTracks.numTracks; _g6++) for (_g7 = 0; _g7 < _g1.videoTracks[_g6].clips.numItems; _g7++) {
var _g8 = _g1.videoTracks[_g6].clips[_g7];
if (_g8.nodeId === _g3.nodeId) return rtJson({ n: 1, id: _g1.sequenceID, nom: _g8.name, start: String(_g8.start.ticks), piste: _g6, im: Number(_g1.timebase) });
}
return rtJson({ n: 0 });
} catch (_g9) { return rtJson({ n: 0, err: _g9.toString() }); }
}
var RT_REPERE = 4004;
function rtRepere(_ga) {
try {
var _gb = _ga.getMarkers(), _gc = _gb.getFirstMarker(); while (_gc) { if (Math.abs(_gc.start.seconds - RT_REPERE) < 0.001) return; _gc = _gb.getNextMarker(_gc); }
_gc = _gb.createMarker(RT_REPERE); _gc.name = "COUPE"; _gc.setColorByIndex(4);
} catch (_gd) {}
}
function rtDebuts() {
try {
var _ge = app.project.activeSequence, _gf = [], _gg = {}, _gh, _gi, _gj, _gk; if (!_ge) return rtJson({ err: "Ouvre une séquence d'abord." });
for (_gh = 0; _gh < _ge.videoTracks.numTracks; _gh++) { if (_ge.videoTracks[_gh].isMuted()) continue; for (_gi = 0; _gi < _ge.videoTracks[_gh].clips.numItems; _gi++) { _gj = _ge.videoTracks[_gh].clips[_gi]; if (!_gj.isSelected() || !coFilme(_gj)) continue; _gk = String(_gj.start.ticks); if (!_gg[_gk]) { _gg[_gk] = 1; _gf.push(_gk); } } }
_gf.sort(function (_gl, _gm) { return Number(_gl) - Number(_gm); });
return rtJson({ id: _ge.sequenceID, pos: String(_ge.getPlayerPosition().ticks), debuts: _gf });
} catch (_gn) { return rtJson({ err: _gn.toString() }); }
}
function rtEnleveSerie(_go, _gp) {
try {
var _gq = app.project.activeSequence, _gr = 0, _gs, _gt, _gu; if (!_gq || _gq.sequenceID !== _go) return "ERR:Reviens sur la séquence de la série.";
for (_gs = 0; _gs < _gp.length; _gs++) { if (_gp[_gs][0] >= _gq.videoTracks.numTracks) continue; _gu = _gq.videoTracks[_gp[_gs][0]].clips; for (_gt = _gu.numItems - 1; _gt >= 0; _gt--) if (rtEstRed(_gu[_gt]) && String(_gu[_gt].start.ticks) === String(_gp[_gs][1])) { _gu[_gt].remove(false, false); _gr++; break; } }
return "OK:" + _gr;
} catch (_gv) { return "ERR:" + _gv.toString(); }
}
function rtPose(_gw) {
var _gx = null;
try {
var _gy = app.project.activeSequence, _gz = Number(_gy.timebase), _h0 = Number(_gw.cible), _h1, _h2, _h3;
if (_gw.seq && _gw.seq !== _gy.sequenceID) return "ERR:La séquence a changé : double-clique sur la transition.";
var _h4 = rtModele(_gy); if (!_h4) return "ERR:Calque modèle absent.";
app.enableQE();
var _h5 = qe.project.getVideoEffectList(), _h6 = {}, _h7 = [];
for (_h1 = 0; _h1 < _h5.length; _h1++) _h6[(typeof _h5[_h1] === "string") ? _h5[_h1] : _h5[_h1].name] = 1;
for (_h1 = 0; _h1 < _gw.effets.length; _h1++) {
var _h8 = RT_FX[_gw.effets[_h1].n][1], _h9 = null; for (_h2 = 0; _h2 < _h8.length && !_h9; _h2++) if (_h6[_h8[_h2]]) _h9 = _h8[_h2];
if (!_h9) return "ERR:Effet absent de ce Premiere : " + _h8[0]; _h7.push(_h9);
}
var _ha = null;
if (_gw.ancien && _gy.videoTracks.numTracks > _gw.ancien.piste) { var _hb = _gy.videoTracks[_gw.ancien.piste].clips; for (_h1 = 0; _h1 < _hb.numItems; _h1++) if (String(_hb[_h1].start.ticks) === String(_gw.ancien.start) && rtEstRed(_hb[_h1])) _ha = _hb[_h1]; }
if (_ha) _ha.remove(false, false);
var _hc = _h0 + _gw.de * _gz, _hd = _h0 + _gw.a * _gz, _he = -1;
function _hf(_i2) { var _i3 = _gy.videoTracks[_i2].clips; for (var _i4 = 0; _i4 < _i3.numItems; _i4++) if (Number(_i3[_i4].start.ticks) < _hd - _gz / 2 && Number(_i3[_i4].end.ticks) > _hc + _gz / 2) return true; return false; }
function _hg(_i5) { var _i6 = _gy.videoTracks[_i5]; return !_i6.isLocked() && !_i6.isMuted(); }
if (_ha && _gw.ancien.piste > _gw.piste && _gw.ancien.piste < _gy.videoTracks.numTracks && _hg(_gw.ancien.piste) && !_hf(_gw.ancien.piste)) _he = _gw.ancien.piste;
var _hh = _gw.piste, _hi = 0; for (_h1 = _gw.piste + 1; _h1 < _gy.videoTracks.numTracks; _h1++) for (_h2 = 0; _h2 < _gy.videoTracks[_h1].clips.numItems; _h2++) { var _hj = _gy.videoTracks[_h1].clips[_h2]; if (Number(_hj.start.ticks) < _hd - _gz / 2 && Number(_hj.end.ticks) > _hc + _gz / 2 && rtEstRed(_hj)) { _hh = _h1; _hi++; } }
for (var _hk = _hh + 1; _hk < _gy.videoTracks.numTracks && _he < 0; _hk++) if (_hg(_hk) && !_hf(_hk)) _he = _hk;
if (_he < 0) {
var _hl = _gy.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _hl, 0);
if (_gy.videoTracks.numTracks <= _hl) return "ERR:Ajoute une piste vidéo libre au-dessus."; _he = _hl;
}
rtRepere(_h4); _h4.setInPoint(RT_REPERE + (_hc - _h0) / RT_TICKS, 4); _h4.setOutPoint(RT_REPERE + (_hd - _h0) / RT_TICKS, 4);
var _hm = _gy.videoTracks[_he]; _hm.overwriteClip(_h4, rtT(_hc));
for (_h3 = 0; _h3 < _hm.clips.numItems; _h3++) if (Math.abs(Number(_hm.clips[_h3].start.ticks) - _hc) < _gz / 2) _gx = _hm.clips[_h3];
if (!_gx) return "ERR:Calque non posé.";
if (Math.abs(Number(_gx.end.ticks) - _hd) > _gz / 2) _gx.end = rtT(_hd);
_gx.name = _gw.nom;
var _hn = qe.project.getActiveSequence().getVideoTrackAt(_he), _ho = null;
for (_h3 = 0; _h3 < _hn.numItems; _h3++) { var _hp = _hn.getItemAt(_h3); if (_hp && _hp.type === "Clip" && String(_hp.start.ticks) === String(_gx.start.ticks)) { _ho = _hp; break; } }
if (!_ho) { _gx.remove(false, false); return "ERR:Calque introuvable."; }
for (_h1 = 0; _h1 < _h7.length; _h1++) _ho.addVideoEffect(qe.project.getVideoEffectByName(_h7[_h1]));
var _hq = _h7.length, _hr = _gx.inPoint.seconds, _hs = 0;
for (_h1 = 0; _h1 < _hq; _h1++) {
var _ht = _gw.effets[_h1], _hu = _gx.components[2 + _hq - 1 - _h1];
if (!_hu || _hu.matchName !== RT_FX[_ht.n][0]) { _gx.remove(false, false); return "ERR:Ordre des effets inattendu (" + _ht.n + ")."; }
for (_h2 = 0; _h2 < _ht.fixe.length; _h2++) { var _hv = _ht.fixe[_h2][1]; _hu.properties[_ht.fixe[_h2][0]].setValue(_hv === "oui" ? true : (_hv === "non" ? false : _hv), false); }
for (_h2 = 0; _h2 < _ht.anim.length; _h2++) {
var _hw = _hu.properties[_ht.anim[_h2][0]], _hx = _ht.anim[_h2][1];
if (_hx.length === 1) { _hw.setValue(_hx[0][1], false); continue; }
_hw.setTimeVarying(true);
for (_h3 = 0; _h3 < _hx.length; _h3++) { var _hy = new Time(); _hy.seconds = _hr + (_hx[_h3][0] - _gw.de) / _gw.fps; _hw.addKey(_hy); _hw.setValueAtKey(_hy, _hx[_h3][1], false); _hs++; }
}
}
if (_gw.fondu) { var _hz = _gx.components[0].properties[0]; _hz.setTimeVarying(true); for (_h3 = 0; _h3 < _gw.fondu.length; _h3++) { var _i0 = new Time(); _i0.seconds = _hr + (_gw.fondu[_h3][0] - _gw.de) / _gw.fps; _hz.addKey(_i0); _hz.setValueAtKey(_i0, _gw.fondu[_h3][1], false); } }
try { var _i1 = _gy.getSelection(); for (_h1 = 0; _i1 && _h1 < _i1.length; _h1++) _i1[_h1].setSelected(false, false); _gx.setSelected(false, true); } catch (_i7) {}
return "OK:" + _hs + "/" + _he + "/" + _gx.start.ticks + "/" + (_ha ? 0 : _hi);
} catch (_i8) { try { if (_gx) _gx.remove(false, false); } catch (_i9) {} return "ERR:" + _i8.toString() + " (ligne " + _i8.line + ")"; }
}
var RT_SUITE = {};
function rtPetit(_ia) {
var _ib = Number(_ia.frameSizeHorizontal), _ic = Number(_ia.frameSizeVertical), _id = 960 / Math.max(_ib, _ic), _ie = Math.round(_ib * _id / 2) * 2, _if = Math.round(_ic * _id / 2) * 2, _ig = "p" + _ie + "x" + _if, _ih = rtPreset("jpg"), _ii, _ij, _ik; if (_id >= 1 || !_ih) return _ih;
if (RT_SUITE[_ig] === null) return _ih; if (RT_SUITE[_ig] && new File(RT_SUITE[_ig]).exists) return RT_SUITE[_ig];
function _il(_im, _in) { var _io = _ij.indexOf(">" + _im + "<"), _ip = _ij.lastIndexOf("<ParamValue>", _io), _iq = _ij.lastIndexOf("<ExporterParam ", _io); if (_io < 0 || _ip < _iq) throw new Error(_im); _ij = _ij.substring(0, _ip + 12) + _in + _ij.substring(_ij.indexOf("</ParamValue>", _ip)); }
try {
_ii = new File(_ih); _ii.encoding = "UTF-8"; _ii.open("r"); _ij = _ii.read(); _ii.close(); if (_ij.indexOf('Checksum="546147725">fwAAAA==<') < 0) throw new Error("format"); _ij = _ij.replace('Checksum="546147725">fwAAAA==<', 'Checksum="3062730125">fgAAAA==<'); _il("ADBEVideoWidth", _ie); _il("ADBEVideoHeight", _if);
_ik = new File(Folder.temp.fsName + "/red-suite-" + _ie + "x" + _if + ".epr"); _ik.encoding = "UTF-8"; _ik.open("w"); _ik.write(_ij); _ik.close(); return RT_SUITE[_ig] = _ik.exists && _ik.length > 1000 ? _ik.fsName : null;
} catch (_ir) { RT_SUITE[_ig] = null; return _ih; }
}
function rtPreset(_is) {
if (RT_SUITE[_is] !== undefined) return RT_SUITE[_is];
var _it = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""), _iu = [_it + "/MediaIO", _it + "/Contents/MediaIO", _it.replace(/\/[^\/]*$/, "") + "/MediaIO", _it.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"], _iv = _is === "png" ? "3F3F3F3F_504E4720/PNG" : "3F3F3F3F_4A504547/JPEG", _iw, _ix;
for (_iw = 0; _iw < _iu.length; _iw++) { _ix = new File(_iu[_iw] + "/systempresets/" + _iv + " Sequence (Match Source).epr"); if (_ix.exists) return RT_SUITE[_is] = _ix.fsName; }
return RT_SUITE[_is] = null;
}
function rtSuite(_iy, _iz, _j0, _j1, _j2, _j3) {
var _j4 = _j3 ? rtPetit(_iy) : rtPreset(_j2), _j5 = Number(_iy.timebase), _j6, _j7, _j8, _j9, _ja, _jb = true, _jc, _jd; if (!_j4) return false;
for (_j8 = 0; _j8 < _j1.length && !_j6; _j8++) if (_j1[_j8]) _j6 = new Folder(_j1[_j8] + "_s");
try {
if (!_j6.exists && !_j6.create()) return false; _jc = Number(_iy.getInPoint()); _jd = Number(_iy.getOutPoint());
try { _iy.setInPoint(_iz / RT_TICKS); _iy.setOutPoint((_iz + _j0 * _j5) / RT_TICKS); _iy.exportAsMediaDirect(new File(_j6.fsName + "/im." + _j2).fsName, _j4, 1); } catch (_je) { _jb = false; }
try { _iy.setInPoint(_jc); _iy.setOutPoint(_jd); } catch (_jf) {}
_j7 = _j6.getFiles("*." + _j2); _j7.sort(function (_jg, _jh) { return parseInt(_jg.name.replace(/\D/g, ""), 10) - parseInt(_jh.name.replace(/\D/g, ""), 10); });
if (_j3 && !_j7.length && _j4 !== rtPreset(_j2)) { for (_j8 in RT_SUITE) if (RT_SUITE[_j8] === _j4) RT_SUITE[_j8] = null; return rtSuite(_iy, _iz, _j0, _j1, _j2); }
if (_j7.length !== _j0) _jb = false;
for (_j9 = 0; _j9 < _j7.length; _j9++) {
if (!_jb || !_j1[_j9]) { _j7[_j9].remove(); continue; }
_ja = new File(_j1[_j9] + "." + _j2); if (_ja.exists) _ja.remove(); if (!_j7[_j9].copy(_ja.fsName)) _jb = false; _j7[_j9].remove();
}
_j6.remove(); return _jb;
} catch (_ji) { return false; }
}
function rtPhotoPng(_jj) {
var _jk = app.project.activeSequence; if (rtSuite(_jk, Number(_jk.getPlayerPosition().ticks), 1, [_jj], "png")) return;
var _jl = new File(_jj).fsName, _jm = new File(_jl + ".png"), _jn = [_jl, _jl + ".png", _jj], _jo, _jp, _jq, _jr, _js; if (_jm.exists) _jm.remove(); app.enableQE();
for (_jo = 0; _jo < _jn.length; _jo++) {
try { var _jt = qe.project.getActiveSequence(); _jt.exportFramePNG(_jt.CTI.timecode, _jn[_jo]); } catch (_ju) { if (_jo === _jn.length - 1) throw _ju; }
for (_jp = 0; _jp < 8; _jp++) {
if (_jm.exists && _jm.length > 0) return;
_jr = [_jl, _jl + ".png.png"]; for (_jq = 0; _jq < 2; _jq++) { _js = new File(_jr[_jq]); if (_js.exists && _js.length > 0 && _js.rename(_jm.name)) return; }
$.sleep(60);
}
}
throw new Error("Premiere n'a pas écrit l'image dans " + _jm.parent.fsName);
}
function rtImages(_jv) {
var _jw = app.project.activeSequence, _jx = null, _jy = [];
function _jz() { for (var _k8 = 0; _k8 < _jy.length; _k8++) _jy[_k8].disabled = false; if (_jx !== null) _jw.setPlayerPosition(String(_jx)); }
try {
var _k0 = eval("(" + rtInfo() + ")"); if (_k0.err) return "ERR:" + _k0.err; if (!_k0.coupe) { if (_k0.sousPiste < 0) return "ERR:pas de plan"; _k0.coupe = _k0.pos; }
for (var _k1 = 0; _k1 < _jw.videoTracks.numTracks; _k1++) for (var _k2 = 0; _k2 < _jw.videoTracks[_k1].clips.numItems; _k2++) { var _k3 = _jw.videoTracks[_k1].clips[_k2]; if (rtEstRed(_k3) && !_k3.disabled && Math.abs(Number(_k3.start.ticks) - Number(_k0.coupe)) < RT_TICKS * 20) { _k3.disabled = true; _jy.push(_k3); } }
app.enableQE(); _jx = _jw.getPlayerPosition().ticks;
var _k4 = Number(_jw.timebase), _k5 = Number(_k0.coupe);
var _k6 = [_k5 - _k4 * Math.max(1, Math.min(Math.round(_k0.fps * .28), _k0.avant - 1)), _k5 + _k4 * Math.max(0, Math.min(Math.round(_k0.fps * .8), _k0.apres - 2))];
if (_k0.avant < 1) _k6[0] = _k6[1];
for (var _k7 = 0; _k7 < 2; _k7++) { _jw.setPlayerPosition(String(Math.round(_k6[_k7]))); rtPhotoPng(_jv + "/red-apercu-" + (_k7 ? "b" : "a")); }
_jz();
return "OK";
} catch (_k9) { _jz(); return "ERR:" + _k9.toString(); }
}
var CO_NOM = "COLORI RED", CO_LUM = "AE.ADBE Lumetri", CO_CDL = "AE.ADBE AEASCCDL";
var CO_MARQUE = 37;
var CO_BASE = "COLORI 709";
function coEstBase(_ka) { return _ka.name.indexOf(CO_BASE) === 0 && rtAdj(_ka); }
function coEstStyle(_kb) { return _kb.name.indexOf(CO_NOM) === 0 && rtAdj(_kb); }
function coNotre(_kc) {
for (var _kd = 0; _kd < _kc.components.numItems; _kd++) { var _ke = _kc.components[_kd]; if (_ke.matchName !== CO_LUM) continue; try { if (Math.abs(Number(_ke.properties[113].getValue()) - CO_MARQUE) < 0.01) return _ke; } catch (_kf) {} }
return null;
}
function coPlan(_kg, _kh) { var _ki = app.project.activeSequence.videoTracks[_kg]; if (!_ki) return null; for (var _kj = 0; _kj < _ki.clips.numItems; _kj++) if (String(_ki.clips[_kj].start.ticks) === String(_kh)) return _ki.clips[_kj]; return null; }
function coQe(_kk, _kl) { app.enableQE(); var _km = qe.project.getActiveSequence().getVideoTrackAt(_kk); for (var _kn = 0; _kn < _km.numItems; _kn++) { var _ko = _km.getItemAt(_kn); if (_ko && _ko.type === "Clip" && String(_ko.start.ticks) === String(_kl)) return _ko; } return null; }
function coEffet(_kp) { app.enableQE(); var _kq = qe.project.getVideoEffectList(), _kr, _ks; for (_ks = 0; _ks < _kp.length; _ks++) for (_kr = 0; _kr < _kq.length; _kr++) if ((typeof _kq[_kr] === "string" ? _kq[_kr] : _kq[_kr].name) === _kp[_ks]) return _kp[_ks]; return null; }
function coFilme(_kt) {
if (rtAdj(_kt) || rtOff(_kt) || rtEstRed(_kt) || lumEst(_kt) || poEst(_kt)) return false;
try { var _ku = _kt.projectItem; if (!_ku) return false; return _ku.isSequence() || _ku.getMediaPath() !== ""; } catch (_kv) { return false; }
}
function coListe(_kw) {
try {
var _kx = app.project.activeSequence; if (!_kx) return rtJson({ err: "Ouvre une séquence d'abord." });
var _ky = [], _kz, _l0, _l1 = 0, _l2 = null, _l3 = null;
for (_kz = 0; _kz < _kx.videoTracks.numTracks; _kz++) {
var _l4 = _kx.videoTracks[_kz];
for (_l0 = 0; _l0 < _l4.clips.numItems; _l0++) {
var _l5 = _l4.clips[_l0]; if (coEstStyle(_l5)) { _l2 = _l5.name; continue; } if (coEstBase(_l5)) { _l3 = Math.round(_l5.components[0].properties[0].getValue()); continue; }
if (!coFilme(_l5)) continue; if (Number(_l5.end.ticks) > _l1) _l1 = Number(_l5.end.ticks);
if (_l4.isMuted() || _l4.isLocked() || (_kw && !_l5.isSelected())) continue;
_ky.push({ p: _kz, s: String(_l5.start.ticks), e: String(_l5.end.ticks), nom: _l5.name, m: _l5.projectItem.nodeId, fait: coNotre(_l5) ? true : false });
}
}
_ky.sort(function (_l6, _l7) { return Number(_l6.s) - Number(_l7.s) || _l6.p - _l7.p; });
return rtJson({ id: _kx.sequenceID, nom: _kx.name, w: Number(_kx.frameSizeHorizontal), h: Number(_kx.frameSizeVertical), pos: String(_kx.getPlayerPosition().ticks), fin: String(_l1), style: _l2, base: _l3, modele: rtModele(_kx) ? true : false, plans: _ky });
} catch (_l8) { return rtJson({ err: _l8.toString() + " (ligne " + _l8.line + ")" }); }
}
function coEcrit(_l9, _la, _lb, _lc) {
var _ld = coNotre(_l9), _le;
if (!_ld) {
var _lf = _l9.components.numItems, _lg = coEffet(["Couleur Lumetri", "Lumetri Color"]), _lh = coQe(_la, _lb);
if (!_lg || !_lh) return "ERR:Effet Couleur Lumetri introuvable.";
_lh.addVideoEffect(qe.project.getVideoEffectByName(_lg));
if (_l9.components.numItems !== _lf + 1 || _l9.components[2].matchName !== CO_LUM) return "ERR:Effet non posé.";
_ld = _l9.components[2]; _ld.properties[113].setValue(CO_MARQUE, false);
if (!coNotre(_l9)) return "ERR:Effet non reconnu.";
}
for (_le = 0; _le < _lc.length; _le++) _ld.properties[_lc[_le][0]].setValue(_lc[_le][1], false);
return "OK";
}
function coRegle(_li, _lj, _lk, _ll) {
try { var _lm = app.project.activeSequence; if (!_lm || _lm.sequenceID !== _li) return "ERR:La séquence a changé."; var _ln = coPlan(_lj, _lk); if (!_ln) return "ERR:Plan introuvable."; return coEcrit(_ln, _lj, _lk, _ll); } catch (_lo) { return "ERR:" + _lo.toString(); }
}
function coRendu(_lp, _lq, _lr, _ls, _lt) {
var _lu = app.project.activeSequence, _lv = [], _lw = "OK";
try {
if (!_lu || _lu.sequenceID !== _lp) return "ERR:La séquence a changé."; var _lx = coPlan(_lq, _lr); if (!_lx) return "ERR:Plan introuvable.";
if (_ls) { _lw = coEcrit(_lx, _lq, _lr, _ls); if (_lw !== "OK") return _lw; }
var _ly = Number(_lu.timebase), _lz = Number(_lx.start.ticks) + Math.floor((Number(_lx.end.ticks) - Number(_lx.start.ticks)) / _ly / 2) * _ly;
for (var _m0 = _lq + 1; _m0 < _lu.videoTracks.numTracks; _m0++) for (var _m1 = 0; _m1 < _lu.videoTracks[_m0].clips.numItems; _m1++) { var _m2 = _lu.videoTracks[_m0].clips[_m1]; if (Number(_m2.start.ticks) <= _lz && Number(_m2.end.ticks) > _lz && !rtOff(_m2) && !coEstBase(_m2)) { _m2.disabled = true; _lv.push(_m2); } }
app.enableQE(); _lu.setPlayerPosition(String(_lz)); rtPhotoPng(_lt);
} catch (_m4) { _lw = "ERR:" + _m4.toString(); }
for (var _m3 = 0; _m3 < _lv.length; _m3++) try { _lv[_m3].disabled = false; } catch (_m5) {}
return _lw;
}
function coImage(_m6) {
var _m7 = app.project.activeSequence, _m8 = [], _m9 = "OK", _ma, _mb; if (!_m7) return "ERR:Ouvre une séquence d'abord.";
try {
for (_ma = 0; _ma < _m7.videoTracks.numTracks; _ma++) for (_mb = 0; _mb < _m7.videoTracks[_ma].clips.numItems; _mb++) { var _mc = _m7.videoTracks[_ma].clips[_mb]; if (coEstStyle(_mc) && !rtOff(_mc)) { _mc.disabled = true; _m8.push(_mc); } }
rtPhotoPng(_m6);
} catch (_md) { _m9 = "ERR:" + _md.toString(); }
for (_mb = 0; _mb < _m8.length; _mb++) try { _m8[_mb].disabled = false; } catch (_me) {}
return _m9;
}
function coPos() { try { var _mf = app.project.activeSequence; return _mf ? "OK:" + _mf.sequenceID + "|" + _mf.getPlayerPosition().ticks : "NON"; } catch (_mg) { return "NON"; } }
function coVue(_mh) { try { var _mi = app.project.activeSequence; if (!_mi) return "NON"; app.enableQE(); lumPhoto(_mh); var _mj = coTrouveStyle(_mi); return "OK:" + (_mj && !rtOff(_mj.c) ? 1 : 0); } catch (_mk) { return "ERR:" + _mk.toString(); } }
function coVa(_ml) { try { app.project.activeSequence.setPlayerPosition(String(_ml)); return "OK"; } catch (_mm) { return "ERR:" + _mm.toString(); } }
function coEnleve(_mn) {
try {
var _mo = app.project.activeSequence, _mp = 0, _mq = 0, _mr, _ms, _mt; if (!_mo) return "ERR:Ouvre une séquence d'abord.";
for (_mr = 0; _mr < _mo.videoTracks.numTracks; _mr++) for (_ms = 0; _ms < _mo.videoTracks[_mr].clips.numItems; _ms++) {
var _mu = _mo.videoTracks[_mr].clips[_ms], _mv; if (rtAdj(_mu) || (_mn && !_mu.isSelected())) continue; _mv = coNotre(_mu); if (!_mv) continue;
var _mw = -1; for (_mt = 0; _mt < _mu.components.numItems; _mt++) if (_mu.components[_mt].matchName === CO_LUM) { _mw++; var _mx = _mu.components[_mt]; if (Math.abs(Number(_mx.properties[113].getValue()) - CO_MARQUE) < 0.01) break; }
var _my = coQe(_mr, _mu.start.ticks), _mz = -1, _n0 = _mu.components.numItems;
for (_mt = 0; _my && _mt < _my.numComponents; _mt++) { var _n1 = _my.getComponentAt(_mt); if (_n1 && /Lumetri/.test(String(_n1.name))) { _mz++; if (_mz === _mw) { try { _n1.remove(); } catch (_n3) {} break; } } }
if (_mu.components.numItems < _n0 && !coNotre(_mu)) { _mp++; continue; }
_mv = coNotre(_mu); if (_mv) { var _n2 = [14, 15, 19, 20, 21, 22, 24]; for (_mt = 0; _mt < _n2.length; _mt++) _mv.properties[_n2[_mt]].setValue(0, false); _mq++; }
}
return "OK:" + _mp + "/" + _mq;
} catch (_n4) { return "ERR:" + _n4.toString() + " (ligne " + _n4.line + ")"; }
}
function coVoir(_n5) {
try { var _n6 = app.project.activeSequence, _n7 = 0; for (var _n8 = 0; _n8 < _n6.videoTracks.numTracks; _n8++) for (var _n9 = 0; _n9 < _n6.videoTracks[_n8].clips.numItems; _n9++) { var _na = _n6.videoTracks[_n8].clips[_n9]; if (coEstStyle(_na)) { _na.disabled = !_n5; _n7++; } } return "OK:" + _n7; } catch (_nb) { return "ERR:" + _nb.toString(); }
}
function coLutCherche() { try { var _nc = [Folder.myDocuments.fsName + "/LUT RED", Folder.desktop.fsName + "/Ressources/LUT conversion panasonic"], _nd, _ne; for (_nd = 0; _nd < _nc.length; _nd++) { var _nf = new Folder(_nc[_nd]).getFiles("*.cube"), _ng = null; for (_ne = 0; _nf && _ne < _nf.length; _ne++) if (!/^\._/.test(_nf[_ne].name) && /v-?709/i.test(decodeURI(_nf[_ne].name)) && !_ng) _ng = _nf[_ne]; if (_ng) return "OK:" + _ng.fsName; } return "OK:"; } catch (_nh) { return "OK:"; } }
function coBaseModele(_ni) { var _nj = rtDossier(false); if (!_nj) return null; for (var _nk = 0; _nk < _nj.children.numItems; _nk++) if (_nj.children[_nk].name === _ni) return _nj.children[_nk]; return null; }
function coBasePret(_nl) { return coBaseModele(_nl) ? "OK:1" : "OK:0"; }
function coBaseImport(_nm, _nn) {
var _no = app.project.activeSequence.sequenceID;
try {
var _np = rtDossier(true); app.project.importFiles([_nm], true, _np, false);
function _nq(_nt) { for (var _nu = _nt.children.numItems - 1; _nu >= 0; _nu--) { var _nv = _nt.children[_nu]; if (_nv.type === 2) _nq(_nv); else if (_nv.isSequence() && _nv.name === "RED_TMP") { for (var _nw = app.project.sequences.numSequences - 1; _nw >= 0; _nw--) if (app.project.sequences[_nw].projectItem.nodeId === _nv.nodeId) { app.project.deleteSequence(app.project.sequences[_nw]); break; } } else if (_nv.name === _nn && _nt !== _np) _nv.moveBin(_np); } }
_nq(_np); var _nr = app.project.rootItem; for (var _ns = _nr.children.numItems - 1; _ns >= 0; _ns--) if (_nr.children[_ns].name === _nn) _nr.children[_ns].moveBin(_np);
rtRetour(_no); return coBaseModele(_nn) ? "OK" : "ERR:Calque 709 introuvable après import.";
} catch (_nx) { rtRetour(_no); return "ERR:" + _nx.toString() + " (ligne " + _nx.line + ")"; }
}
function coTrouveBase(_ny) { for (var _nz = 0; _nz < _ny.videoTracks.numTracks; _nz++) for (var _o0 = 0; _o0 < _ny.videoTracks[_nz].clips.numItems; _o0++) if (coEstBase(_ny.videoTracks[_nz].clips[_o0])) return { c: _ny.videoTracks[_nz].clips[_o0], p: _nz }; return null; }
function coBase(_o1) {
var _o2 = null;
try {
var _o3 = app.project.activeSequence, _o4, _o5, _o6; if (!_o3 || _o3.sequenceID !== _o1.id) return "ERR:La séquence a changé."; var _o7 = coTrouveBase(_o3), _o8 = _o7 ? _o7.c : null, _o9 = Number(_o3.timebase), _oa = Number(_o1.fin), _ob = _o7 ? _o7.p : -1;
if (_o1.nom && (!_o8 || _o8.projectItem.name !== _o1.nom)) {
var _oc = coBaseModele(_o1.nom), _od = -1; if (!_oc) return "ERR:Calque 709 absent."; if (!(_oa > 0)) return "ERR:La séquence est vide.";
if (_o8) { _o8.remove(false, false); _o8 = null; }
else {
for (_o5 = 0; _o5 < _o3.videoTracks.numTracks; _o5++) for (_o4 = 0; _o4 < _o3.videoTracks[_o5].clips.numItems; _o4++) { _o6 = _o3.videoTracks[_o5].clips[_o4]; if (coFilme(_o6) && !/\.(png|psd|ai|tif|tiff|jpg|jpeg|gif|mogrt)$/i.test(_o6.projectItem.getMediaPath())) _od = _o5; }
if (_od < 0) return "ERR:Aucun plan filmé dans cette séquence."; _ob = _od + 1;
if (_ob >= _o3.videoTracks.numTracks || _o3.videoTracks[_ob].clips.numItems || _o3.videoTracks[_ob].isLocked() || _o3.videoTracks[_ob].isMuted()) { var _oe = _o3.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _ob, 0); if (_o3.videoTracks.numTracks <= _oe || _o3.videoTracks[_ob].clips.numItems) return "ERR:Libère la piste vidéo juste au-dessus de tes plans."; }
}
_oc.setInPoint(0, 4); _oc.setOutPoint(_oa / RT_TICKS, 4); _o3.videoTracks[_ob].overwriteClip(_oc, rtT(0)); for (_o4 = 0; _o4 < _o3.videoTracks[_ob].clips.numItems; _o4++) if (_o3.videoTracks[_ob].clips[_o4].projectItem.name === _o1.nom) _o8 = _o3.videoTracks[_ob].clips[_o4]; if (!_o8) return "ERR:Calque non posé."; _o2 = _o8; _o8.name = CO_BASE + " " + _o1.lut;
}
if (!_o8) return "ERR:Pose d'abord la base 709."; if (_oa > 0 && Math.abs(Number(_o8.end.ticks) - _oa) > _o9 / 2) _o8.end = rtT(_oa);
_o8.components[0].properties[0].setValue(_o1.dose, true); if (rtOff(_o8)) _o8.disabled = false; return "OK:" + (_o2 ? 1 : 0);
} catch (_of) { try { if (_o2) _o2.remove(false, false); } catch (_og) {} return "ERR:" + _of.toString() + " (ligne " + _of.line + ")"; }
}
function coBaseEnleve() { try { var _oh = app.project.activeSequence, _oi = 0, _oj; while (_oi < 20 && (_oj = coTrouveBase(_oh))) { _oj.c.remove(false, false); _oi++; } return "OK:" + _oi; } catch (_ok) { return "ERR:" + _ok.toString(); } }
function coTrouveStyle(_ol) { for (var _om = _ol.videoTracks.numTracks - 1; _om >= 0; _om--) for (var _on = 0; _on < _ol.videoTracks[_om].clips.numItems; _on++) if (coEstStyle(_ol.videoTracks[_om].clips[_on])) return { c: _ol.videoTracks[_om].clips[_on], p: _om }; return null; }
function coStyleEnleve() { try { var _oo = app.project.activeSequence, _op = 0, _oq; while (_op < 20 && (_oq = coTrouveStyle(_oo))) { _oq.c.remove(false, false); _op++; } return "OK:" + _op; } catch (_or) { return "ERR:" + _or.toString(); } }
function coTrouveFx(_os, _ot) {
for (var _ou = 0; _ou < _os.components.numItems; _ou++) { var _ov = _os.components[_ou]; if (_ov.matchName !== _ot.m) continue; if (!_ot.sel || Math.abs(Number(_ov.properties[_ot.sel[0]].getValue()) - _ot.sel[1]) < 1) return { k: _ov, i: _ou }; }
return null;
}
function coPoseFx(_ow, _ox, _oy) {
var _oz = _ow.components.numItems, _p0 = coQe(_ox, _ow.start.ticks); if (!_p0) return null; _p0.addVideoEffect(qe.project.getVideoEffectByName(_oy)); return _ow.components.numItems === _oz + 1 ? _ow.components[2] : null;
}
function coRegleFx(_p1, _p2) { var _p3; if (_p2.coul) _p1.properties[_p2.coul[0]].setColorValue(255, _p2.coul[1], _p2.coul[2], _p2.coul[3], false); for (_p3 = 0; _p3 < _p2.v.length; _p3++) _p1.properties[_p2.v[_p3][0]].setValue(_p2.v[_p3][1], false); }
function coStyle(_p4) {
var _p5 = null, _p6 = null;
try {
var _p7 = app.project.activeSequence, _p8, _p9, _pa, _pb; if (!_p7 || _p7.sequenceID !== _p4.id) return "ERR:La séquence a changé.";
_p8 = Number(_p7.timebase); var _pc = coTrouveStyle(_p7), _pd = _pc ? _pc.c : null, _pe = _p4.fx || [], _pf = _pc ? _pc.p : -1, _pg = 0, _ph = Number(_p4.fin), _pi = [], _pj, _pk;
if (_pd) {
var _pl = 1e9, _pm = false;
for (_p9 = 0; _p9 < _pe.length; _p9++) { _pk = coTrouveFx(_pd, _pe[_p9]); if (_pk) { if (_pk.i > _pl) _pm = true; _pl = _pk.i; } }
for (_p9 = 0; _p9 < _pe.length; _p9++) if (_pe[_p9].on && !coTrouveFx(_pd, _pe[_p9])) { if (_pe[_p9].avant) _pm = true; for (_pa = _p9 + 1; _pa < _pe.length; _pa++) if (coTrouveFx(_pd, _pe[_pa])) _pm = true; }
if (_pm) { _p6 = { d: Number(_pd.start.ticks), f: Number(_pd.end.ticks) }; if (_p7.videoTracks[_pf].isLocked()) return "ERR:La piste du style est verrouillée."; }
}
if (!_pd || _p6) {
var _pn = rtModele(_p7), _po = [coEffet(["ASC CDL"]), coEffet(["Couleur Lumetri", "Lumetri Color"])], _pp = -1;
if (!_pn) return "ERR:Calque modèle absent."; if (!_po[0] || !_po[1]) return "ERR:Effet couleur introuvable dans ce Premiere."; if (!(_ph > 0)) return "ERR:La séquence est vide.";
if (_p6) { _pg = _p6.d; _ph = _p6.f; _pd.remove(false, false); }
else {
for (_pb = 0; _pb < _p7.videoTracks.numTracks; _pb++) if (_p7.videoTracks[_pb].clips.numItems) _pp = _pb;
for (_pb = _pp + 1; _pb < _p7.videoTracks.numTracks && _pf < 0; _pb++) if (!_p7.videoTracks[_pb].isLocked() && !_p7.videoTracks[_pb].isMuted()) _pf = _pb;
if (_pf < 0) { var _pq = _p7.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _pq, 0); if (_p7.videoTracks.numTracks <= _pq) return "ERR:Ajoute une piste vidéo en haut."; _pf = _pq; }
}
_pn.setInPoint(0, 4); _pn.setOutPoint((_ph - _pg) / RT_TICKS, 4); _p7.videoTracks[_pf].overwriteClip(_pn, rtT(_pg)); _pd = null;
for (_p9 = 0; _p9 < _p7.videoTracks[_pf].clips.numItems; _p9++) if (Math.abs(Number(_p7.videoTracks[_pf].clips[_p9].start.ticks) - _pg) < _p8 / 2) _pd = _p7.videoTracks[_pf].clips[_p9];
if (!_pd) return "ERR:Calque non posé."; _p5 = _pd;
if (Math.abs(Number(_pd.end.ticks) - _ph) > _p8 / 2) _pd.end = rtT(_ph);
_pd.name = CO_NOM;
for (_p9 = 0; _p9 < _pe.length; _p9++) if (_pe[_p9].avant && _pe[_p9].on) { _pj = coEffet(_pe[_p9].noms); if (_pj) coPoseFx(_pd, _pf, _pj); }
if (!coPoseFx(_pd, _pf, _po[0]) || !coPoseFx(_pd, _pf, _po[1])) { _pd.remove(false, false); return "ERR:Effets du style non posés."; }
}
var _pr = null, _ps = null; for (_pa = 0; _pa < _pd.components.numItems; _pa++) { if (_pd.components[_pa].matchName === CO_CDL) _pr = _pd.components[_pa]; if (_pd.components[_pa].matchName === CO_LUM) _ps = _pd.components[_pa]; }
if (!_pr || !_ps) { if (_p5) _p5.remove(false, false); return "ERR:Effets du style introuvables."; }
for (_p9 = 0; _p9 < _p4.cdl.length; _p9++) _pr.properties[_p9].setValue(_p4.cdl[_p9], false);
for (_p9 = 0; _p9 < _p4.lum.length; _p9++) _ps.properties[_p4.lum[_p9][0]].setValue(_p4.lum[_p9][1], false);
for (_p9 = 0; _p9 < _pe.length; _p9++) {
_pk = coTrouveFx(_pd, _pe[_p9]); if (!_pk && !_pe[_p9].on) continue;
if (!_pk) { _pj = coEffet(_pe[_p9].noms); _pa = _pj ? coPoseFx(_pd, _pf, _pj) : null; if (!_pa) { _pi.push(_pe[_p9].k); continue; } } else _pa = _pk.k;
coRegleFx(_pa, _pe[_p9]);
}
_pd.components[0].properties[0].setValue(_p4.force, true); _pd.name = _p4.nom; if (rtOff(_pd)) _pd.disabled = false;
return "OK:" + Math.round(Number(_pd.end.ticks) / _p8) + "/" + Math.round(Number(_p4.fin) / _p8) + "/" + _pi.join(",");
} catch (_pt) { try { if (_p5) _p5.remove(false, false); } catch (_pu) {} return "ERR:" + _pt.toString() + " (ligne " + _pt.line + ")"; }
}
var SFX_NOM = "SFX · ";
function sfxItem(_pv) {
var _pw = app.project.rootItem, _px = null, _py, _pz = new File(_pv).fsName; for (_py = 0; _py < _pw.children.numItems; _py++) if (_pw.children[_py].name === "RED SFX" && _pw.children[_py].type === 2) _px = _pw.children[_py];
if (!_px) _px = _pw.createBin("RED SFX");
function _q0() { for (var _q2 = _px.children.numItems - 1; _q2 >= 0; _q2--) try { if (new File(_px.children[_q2].getMediaPath()).fsName === _pz) return _px.children[_q2]; } catch (_q3) {} return null; }
var _q1 = _q0(); if (_q1) return _q1; if (!new File(_pv).exists) return null; app.project.importFiles([_pz], true, _px, false); return _q0();
}
function sfxTrouve(_q4, _q5, _q6) { if (_q5 >= _q4.audioTracks.numTracks) return null; var _q7 = _q4.audioTracks[_q5].clips; for (var _q8 = 0; _q8 < _q7.numItems; _q8++) if (String(_q7[_q8].start.ticks) === String(_q6) && _q7[_q8].name.indexOf(SFX_NOM) === 0) return _q7[_q8]; return null; }
function sfxPose(_q9) {
var _qa = null;
try {
var _qb = app.project.activeSequence, _qc, _qd; if (!_qb) return "ERR:Ouvre une séquence d'abord."; if (_q9.seq && _q9.seq !== _qb.sequenceID) return "ERR:La séquence a changé.";
var _qe = sfxItem(_q9.f); if (!_qe) return "ERR:Son introuvable : " + _q9.nom;
var _qf = Number(_qb.timebase), _qg = RT_TICKS, _qh = Number(_q9.cible), _qi = _qh - _q9.pic / _q9.v * _qg, _qj = 0; if (_qi < 0) { _qj = -_qi / _qg * _q9.v; _qi = 0; }
_qi = Math.round(_qi / _qf) * _qf; var _qk = _qi + (_q9.fin - _qj) / _q9.v * _qg, _ql = _qf * 4, _qm = _qi + (_q9.duree - _qj) * _qg; if (_qk - _qi < _qf * 2) return "ERR:Son trop court à cet endroit.";
var _qn = _q9.ancien ? sfxTrouve(_qb, _q9.ancien.piste, _q9.ancien.start) : null, _qo = _qn ? _q9.ancien.piste : -1; if (_qn) _qn.remove(false, false);
function _qp(_qz) { var _r0 = _qb.audioTracks[_qz]; try { if (_r0.isLocked() || _r0.isMuted()) return false; } catch (_r2) {} for (var _r1 = 0; _r1 < _r0.clips.numItems; _r1++) if (Number(_r0.clips[_r1].start.ticks) < Math.max(_qk, _qm) + _ql && Number(_r0.clips[_r1].end.ticks) > _qi - _ql) return false; return true; }
var _qq = _qo >= 0 && _qp(_qo) ? _qo : -1; for (_qd = 1; _qd < _qb.audioTracks.numTracks && _qq < 0; _qd++) if (_qp(_qd)) _qq = _qd;
app.enableQE(); if (_qq < 0) { var _qr = _qb.audioTracks.numTracks; qe.project.getActiveSequence().addTracks(0, 0, 1, 1, _qr); if (_qb.audioTracks.numTracks <= _qr) return "ERR:Ajoute une piste audio libre."; _qq = _qr; }
_qe.setInPoint(_qj, 4); _qe.setOutPoint(_q9.duree, 4); var _qs = _qb.audioTracks[_qq]; _qs.overwriteClip(_qe, rtT(_qi));
for (_qc = 0; _qc < _qs.clips.numItems; _qc++) if (Math.abs(Number(_qs.clips[_qc].start.ticks) - _qi) < _qf / 2) _qa = _qs.clips[_qc]; if (!_qa) return "ERR:Son non posé.";
_qa.name = SFX_NOM + _q9.nom; var _qt = 1;
if (Math.abs(_q9.v - 1) > 0.004) {
var _qu = qe.project.getActiveSequence().getAudioTrackAt(_qq), _qv = null; for (_qc = 0; _qc < _qu.numItems; _qc++) { var _qw = _qu.getItemAt(_qc); if (_qw && _qw.type === "Clip" && String(_qw.start.ticks) === String(_qa.start.ticks)) _qv = _qw; }
if (_qv) _qv.setSpeed(_q9.v, "", false, _q9.ton === true, false);
_qt = Number(_qa.getSpeed()) || 1; if (Math.abs(_qt - 1) < 0.004 && _qv) _qt = _q9.v;
}
_qa.end = rtT(Number(_qa.start.ticks) + Math.max(_qf, Math.round((_q9.fin - _qj) / _qt * _qg / _qf) * _qf));
var _qx = _qh - (Number(_qa.start.ticks) + (_q9.pic - _qj) / _qt * _qg); if (!_qj && Math.abs(_qx) > _qf / 2 && Math.abs(_qx) < _ql) { var _qy = new Time(); _qy.ticks = String(Math.round(_qx / _qf) * _qf); _qa.move(_qy); }
_qa.components[0].properties[1].setValue(Math.pow(10, (Math.min(15, _q9.db) - 15) / 20), true);
return "OK:" + _qq + "/" + _qa.start.ticks + "/" + Math.round((Number(_qa.start.ticks) + (_q9.pic - _qj) / _qt * _qg - _qh) / _qg * 1000) + "/" + Math.round(_qt * 100);
} catch (_r3) { try { if (_qa) _qa.remove(false, false); } catch (_r4) {} return "ERR:" + _r3.toString() + " (ligne " + _r3.line + ")"; }
}
function sfxEnleve(_r5) {
try {
var _r6 = app.project.activeSequence, _r7 = 0, _r8, _r9, _ra; if (!_r6) return "ERR:Ouvre une séquence d'abord.";
if (_r5) { for (_r8 = 0; _r8 < _r5.length; _r8++) { _ra = sfxTrouve(_r6, _r5[_r8][0], _r5[_r8][1]); if (_ra) { _ra.remove(false, false); _r7++; } } return "OK:" + _r7; }
var _rb = Number(_r6.getPlayerPosition().ticks); for (_r9 = _r6.audioTracks.numTracks - 1; _r9 >= 0 && !_r7; _r9--) for (_r8 = 0; _r8 < _r6.audioTracks[_r9].clips.numItems; _r8++) { _ra = _r6.audioTracks[_r9].clips[_r8]; if (_ra.name.indexOf(SFX_NOM) === 0 && Number(_ra.start.ticks) <= _rb && Number(_ra.end.ticks) > _rb) { _ra.remove(false, false); _r7++; break; } }
return "OK:" + _r7;
} catch (_rc) { return "ERR:" + _rc.toString(); }
}
var LUM_NOM = "LUMIÈRE ";
function lumEst(_rd) { return _rd.name.indexOf(LUM_NOM) === 0; }
function lumDansPlan(_re, _rf) {
for (var _rg = _re.videoTracks.numTracks - 1; _rg >= 0; _rg--) { var _rh = _re.videoTracks[_rg]; if (_rh.isMuted()) continue; for (var _ri = 0; _ri < _rh.clips.numItems; _ri++) { var _rj = _rh.clips[_ri]; if (Number(_rj.start.ticks) <= _rf && Number(_rj.end.ticks) > _rf && !lumEst(_rj) && coFilme(_rj)) return { c: _rj, p: _rg }; } }
return null;
}
function lumFiche(_rk, _rl, _rm) { return { p: _rm, s: String(_rl.start.ticks), e: String(_rl.end.ticks), nom: _rl.name }; }
function lumPlan(_rn) {
try {
var _ro = app.project.activeSequence; if (!_ro) return rtJson({ err: "Ouvre une séquence d'abord." });
var _rp = Number(_ro.getPlayerPosition().ticks), _rq = [], _rr, _rs, _rt, _ru = null, _rv = 0, _rw;
for (_rr = 0; _rr < _ro.videoTracks.numTracks; _rr++) for (_rs = 0; _rs < _ro.videoTracks[_rr].clips.numItems; _rs++) { _rt = _ro.videoTracks[_rr].clips[_rs]; if (!_rt.isSelected()) continue; if (lumEst(_rt)) { _rv++; _ru = { piste: _rr, start: String(_rt.start.ticks), nom: _rt.name }; } else if (_rn && coFilme(_rt)) _rq.push(lumFiche(_ro, _rt, _rr)); }
if (!_rn) { _rw = lumDansPlan(_ro, _rp); if (_rw) _rq.push(lumFiche(_ro, _rw.c, _rw.p)); }
var _rx = ""; try { _rx = new File(app.project.path).parent.fsName; } catch (_ry) {}
return rtJson({ id: _ro.sequenceID, w: Number(_ro.frameSizeHorizontal), h: Number(_ro.frameSizeVertical), im: Number(_ro.timebase), fps: RT_TICKS / Number(_ro.timebase), pos: String(_rp), dossier: _rx, lum: _rv === 1 ? _ru : null, plans: _rq });
} catch (_rz) { return rtJson({ err: _rz.toString() + " (ligne " + _rz.line + ")" }); }
}
var lumJpg = true;
function lumPhoto(_s0, _s1) {
var _s2 = app.project.activeSequence; if (rtSuite(_s2, Number(_s2.getPlayerPosition().ticks), 1, [_s0], "jpg", !_s1)) return;
if (lumJpg) { try {
var _s3 = new File(_s0).fsName, _s4 = new File(_s3 + ".jpg"), _s5, _s6 = new File(_s3), _s7 = qe.project.getActiveSequence(); if (_s4.exists) _s4.remove(); _s7.exportFrameJPEG(_s7.CTI.timecode, _s3);
for (_s5 = 0; _s5 < 8; _s5++) { if (_s4.exists && _s4.length > 0) return; if (_s6.exists && _s6.length > 0 && _s6.rename(_s4.name)) return; $.sleep(40); }
} catch (_s8) {} lumJpg = false; }
rtPhotoPng(_s0);
}
function lumPhotos(_s9, _sa, _sb, _sc, _sd) {
var _se = app.project.activeSequence, _sf = [], _sg = "OK", _sh, _si = null, _sj, _sk, _sl;
try {
if (!_se || _se.sequenceID !== _s9) return "ERR:La séquence a changé."; var _sm = coPlan(_sa, _sb); if (!_sm) return "ERR:Le plan a bougé, recommence.";
var _sn = Number(_se.timebase), _so = Number(_sm.start.ticks), _sp = _so + _sc[0] * _sn, _sq = _so + (_sc[_sc.length - 1] + 1) * _sn; _si = _se.getPlayerPosition().ticks;
for (_sj = _sa + 1; _sj < _se.videoTracks.numTracks; _sj++) for (_sk = 0; _sk < _se.videoTracks[_sj].clips.numItems; _sk++) { _sh = _se.videoTracks[_sj].clips[_sk]; if (Number(_sh.start.ticks) < _sq && Number(_sh.end.ticks) > _sp && !rtOff(_sh) && !coEstBase(_sh)) { _sh.disabled = true; _sf.push(_sh); } }
app.enableQE(); var _sr = _sc[_sc.length - 1] - _sc[0] + 1, _ss = []; for (_sk = 0; _sk < _sr; _sk++) _ss.push(null); for (_sk = 0; _sk < _sc.length; _sk++) _ss[_sc[_sk] - _sc[0]] = _sd + _sc[_sk];
if (_sr > 3 * _sc.length || !rtSuite(_se, _sp, _sr, _ss, "jpg", true)) for (_sk = 0; _sk < _sc.length; _sk++) { _se.setPlayerPosition(String(_so + _sc[_sk] * _sn)); lumPhoto(_sd + _sc[_sk]); }
} catch (_st) { _sg = "ERR:" + _st.toString(); }
for (_sl = 0; _sl < _sf.length; _sl++) try { _sf[_sl].disabled = false; } catch (_su) {}
if (_si !== null) try { _se.setPlayerPosition(String(_si)); } catch (_sv) {}
return _sg;
}
function lumItem(_sw) {
var _sx = app.project.rootItem, _sy = null, _sz, _t0 = new File(_sw).fsName; for (_sz = 0; _sz < _sx.children.numItems; _sz++) if (_sx.children[_sz].name === "RED LUMIÈRES" && _sx.children[_sz].type === 2) _sy = _sx.children[_sz];
if (!_sy) _sy = _sx.createBin("RED LUMIÈRES");
function _t1() { for (var _t3 = _sy.children.numItems - 1; _t3 >= 0; _t3--) try { if (new File(_sy.children[_t3].getMediaPath()).fsName === _t0) return _sy.children[_t3]; } catch (_t4) {} return null; }
var _t2 = _t1(); if (_t2) return _t2; if (!new File(_sw).exists) return null; app.project.importFiles([_t0], true, _sy, false); return _t1();
}
function lumTrouve(_t5, _t6) { if (!_t6 || _t6.piste >= _t5.videoTracks.numTracks) return null; var _t7 = _t5.videoTracks[_t6.piste].clips; for (var _t8 = 0; _t8 < _t7.numItems; _t8++) if (String(_t7[_t8].start.ticks) === String(_t6.start) && lumEst(_t7[_t8])) return _t7[_t8]; return null; }
function lumPose(_t9) {
var _ta = null;
try {
var _tb = app.project.activeSequence, _tc, _td, _te; if (!_tb || _tb.sequenceID !== _t9.id) return "ERR:La séquence a changé."; var _tf = coPlan(_t9.p, _t9.s); if (!_tf) return "ERR:Le plan a bougé, recommence.";
var _tg = _t9.suite ? poItem(_t9.f, true, RT_TICKS / Number(_tb.timebase)) : lumItem(_t9.f); if (!_tg) return "ERR:Image de lumière introuvable.";
var _th = Number(_tb.timebase), _ti = Number(_tf.start.ticks), _tj = Number(_tf.end.ticks), _tk = lumTrouve(_tb, _t9.ancien), _tl = _tk ? _t9.ancien.piste : -1; if (_tk) _tk.remove(false, false);
_tg.setInPoint(0, 4); _tg.setOutPoint((_tj - _ti - _th / 4) / RT_TICKS, 4); var _tm = _tj;
function _tn(_tw) { var _tx = _tb.videoTracks[_tw]; if (_tx.isLocked() || _tx.isMuted()) return false; for (var _ty = 0; _ty < _tx.clips.numItems; _ty++) if (Number(_tx.clips[_ty].start.ticks) < Math.max(_tj, _tm) - _th / 2 && Number(_tx.clips[_ty].end.ticks) > _ti + _th / 2) return false; return true; }
var _to = _tl > _t9.p && _tn(_tl) ? _tl : -1; for (_td = _t9.p + 1; _td < _tb.videoTracks.numTracks && _to < 0; _td++) if (_tn(_td)) _to = _td;
if (_to < 0) { app.enableQE(); var _tp = _tb.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _tp, 0); if (_tb.videoTracks.numTracks <= _tp) return "ERR:Ajoute une piste vidéo libre au-dessus."; _to = _tp; }
var _tq = _tb.videoTracks[_to]; _tq.overwriteClip(_tg, rtT(_ti)); for (_te = 0; _te < _tq.clips.numItems; _te++) if (Math.abs(Number(_tq.clips[_te].start.ticks) - _ti) < _th / 2) _ta = _tq.clips[_te]; if (!_ta) return "ERR:Lumière non posée.";
_ta.end = rtT(_tj); if (Math.abs(Number(_ta.end.ticks) - _tj) > _th) { _ta.remove(false, false); return "ERR:Longueur refusée par Premiere."; }
_ta.name = LUM_NOM + _t9.nom; var _tr = _ta.components[0], _ts = _ta.components[1], _tt = Number(_ta.inPoint.ticks);
_tr.properties[1].setValue(22, false); _ts.properties[1].setValue(_t9.ech, false); _ts.properties[4].setValue(_t9.rot, false);
function _tu(_tz, _u0, _u1) { if (_u0.length === 1) { _tz.setValue(_u1(_u0[0]), false); return; } _tz.setTimeVarying(true); for (var _u2 = 0; _u2 < _u0.length; _u2++) { var _u3 = new Time(); _u3.ticks = String(Math.round(_tt + _u0[_u2][0] * _th)); _tz.addKey(_u3); _tz.setValueAtKey(_u3, _u1(_u0[_u2]), _u2 === _u0.length - 1); } }
_tu(_tr.properties[0], _t9.V, function (_u4) { return _u4[1]; }); _tu(_ts.properties[0], _t9.P, function (_u5) { return [_u5[1], _u5[2]]; });
try { var _tv = _tb.getSelection(); for (_tc = 0; _tv && _tc < _tv.length; _tc++) _tv[_tc].setSelected(false, false); _ta.setSelected(false, true); } catch (_u6) {}
return "OK:" + _to + "/" + _ta.start.ticks;
} catch (_u7) { try { if (_ta) _ta.remove(false, false); } catch (_u8) {} return "ERR:" + _u7.toString() + " (ligne " + _u7.line + ")"; }
}
function lumEnleve() {
try {
var _u9 = app.project.activeSequence, _ua = 0, _ub, _uc, _ud; if (!_u9) return "ERR:Ouvre une séquence d'abord."; var _ue = Number(_u9.getPlayerPosition().ticks);
for (_ub = _u9.videoTracks.numTracks - 1; _ub >= 0; _ub--) for (_uc = _u9.videoTracks[_ub].clips.numItems - 1; _uc >= 0; _uc--) { _ud = _u9.videoTracks[_ub].clips[_uc]; if (lumEst(_ud) && _ud.isSelected()) { _ud.remove(false, false); _ua++; } }
for (_ub = _u9.videoTracks.numTracks - 1; _ub >= 0 && !_ua; _ub--) for (_uc = 0; _uc < _u9.videoTracks[_ub].clips.numItems; _uc++) { _ud = _u9.videoTracks[_ub].clips[_uc]; if (lumEst(_ud) && Number(_ud.start.ticks) <= _ue && Number(_ud.end.ticks) > _ue) { _ud.remove(false, false); _ua++; break; } }
return "OK:" + _ua;
} catch (_uf) { return "ERR:" + _uf.toString(); }
}
var D3_NOM = "3D · ", D3_FOND = "3D FOND";
function d3Est(_ug) { return _ug.name.indexOf(D3_NOM) === 0 || _ug.name.indexOf(D3_FOND) === 0; }
function d3Sous(_uh) {
var _ui = Number(_uh.getPlayerPosition().ticks), _uj, _uk, _ul, _um, _un = null, _uo = null;
for (_um = 0; _um < 2 && !_un; _um++) for (_uj = _uh.videoTracks.numTracks - 1; _uj >= 0 && !_un; _uj--) for (_uk = 0; _uk < _uh.videoTracks[_uj].clips.numItems; _uk++) { _ul = _uh.videoTracks[_uj].clips[_uk]; if (_ul.name.indexOf(D3_NOM) === 0 && (_um ? Number(_ul.start.ticks) <= _ui && Number(_ul.end.ticks) > _ui : _ul.isSelected())) { _un = { c: _ul, p: _uj }; break; } }
for (_uj = _uh.videoTracks.numTracks - 1, _um = null; _uj >= 0 && !_um; _uj--) for (_uk = 0; _uk < _uh.videoTracks[_uj].clips.numItems; _uk++) { _ul = _uh.videoTracks[_uj].clips[_uk]; if (_ul.name.indexOf(D3_FOND) === 0 && _ul.isSelected()) { _um = _ul; break; } }
if (_um && !(_un && _un.c.isSelected())) for (_uj = 0; _uj < _uh.videoTracks.numTracks; _uj++) for (_uk = 0; _uk < _uh.videoTracks[_uj].clips.numItems; _uk++) { _ul = _uh.videoTracks[_uj].clips[_uk]; if (_ul.name.indexOf(D3_NOM) === 0 && String(_ul.start.ticks) === String(_um.start.ticks)) _un = { c: _ul, p: _uj }; }
if (!_un) return null;
var _up = [_un.c], _uq = /\((\d+)\/(\d+)\)$/.exec(_un.c.name), _ur = true, _us = _uh.videoTracks[_un.p].clips, _ut;
while (_uq && _ur) { _ur = false; for (_uk = 0; _uk < _us.numItems; _uk++) { _ul = _us[_uk]; _ut = /\((\d+)\/(\d+)\)$/.exec(_ul.name); if (!_ut || _ut[2] !== _uq[2] || _ul.name.indexOf(D3_NOM) !== 0) continue; if (String(_ul.end.ticks) === String(_up[0].start.ticks) && Number(_ut[1]) === Number(/\((\d+)\//.exec(_up[0].name)[1]) - 1) { _up.unshift(_ul); _ur = true; } else if (String(_ul.start.ticks) === String(_up[_up.length - 1].end.ticks) && Number(_ut[1]) === Number(/\((\d+)\//.exec(_up[_up.length - 1].name)[1]) + 1) { _up.push(_ul); _ur = true; } } }
for (_uj = _un.p - 1; _uj >= 0 && !_uo; _uj--) for (_uk = 0; _uk < _uh.videoTracks[_uj].clips.numItems; _uk++) { _ul = _uh.videoTracks[_uj].clips[_uk]; if (_ul.name.indexOf(D3_FOND) === 0 && String(_ul.start.ticks) === String(_up[0].start.ticks)) { _uo = { c: _ul, p: _uj }; break; } }
return { o: { c: _up[0], p: _un.p }, f: _uo, S: _up };
}
function d3Info() {
try {
var _uu = app.project.activeSequence; if (!_uu) return rtJson({ err: "Ouvre une séquence d'abord." }); var _uv = "", _uw = d3Sous(_uu); try { _uv = new File(app.project.path).parent.fsName; } catch (_ux) {}
return rtJson({ id: _uu.sequenceID, w: Number(_uu.frameSizeHorizontal), h: Number(_uu.frameSizeVertical), fps: RT_TICKS / Number(_uu.timebase), dossier: _uv, sur: _uw ? _uw.o.c.name : "", modele: !!rtModele(_uu) });
} catch (_uy) { return rtJson({ err: _uy.toString() + " (ligne " + _uy.line + ")" }); }
}
function d3Suit(_uz) {
try {
var _v0 = app.project.activeSequence, _v1, _v2 = null, _v3, _v4; if (!_v0) return "NON"; try { _v1 = _v0.getSelection(); if (_v1 && _v1.length) _v2 = _v1[0]; } catch (_v5) {}
_v3 = _v0.sequenceID + "|" + _v0.getPlayerPosition().ticks + "|" + (_v2 ? _v2.nodeId + "|" + _v2.start.ticks + "|" + _v1.length : ""); if (_v3 === _uz) return "=";
_v4 = d3Sous(_v0); return rtJson({ cle: _v3, seq: _v0.sequenceID, pos: _v0.getPlayerPosition().seconds, im: Number(_v0.timebase) / RT_TICKS, sur: _v4 ? { id: String(_v4.S[0].nodeId), nom: _v4.S[0].name, t0: _v4.S[0].start.seconds, choisi: !!(_v2 && d3Est(_v2)) } : null });
} catch (_v6) { return "NON"; }
}
function d3Audio(_v7, _v8) {
try {
var _v9 = app.project.activeSequence, _va = [], _vb = {}, _vc, _vd, _ve, _vf, _vg, _vh; for (_vc = 0; _vc < _v9.audioTracks.numTracks; _vc++) { if (_v9.audioTracks[_vc].isMuted()) continue;
for (_vd = 0; _vd < _v9.audioTracks[_vc].clips.numItems; _vd++) { _ve = _v9.audioTracks[_vc].clips[_vd]; if (_ve.start.seconds >= _v8 || _ve.end.seconds <= _v7 || rtOff(_ve)) continue; _vf = ""; try { _vf = String(_ve.projectItem.getMediaPath()); } catch (_vi) {} if (!_vf) continue; _vg = _vf + "|" + _ve.start.ticks; if (_vb[_vg]) continue; _vb[_vg] = 1; _vh = 1; try { _vh = Number(_ve.getSpeed()) || 1; } catch (_vj) {} _va.push({ f: _vf, a: _ve.start.seconds, b: _ve.end.seconds, e: _ve.inPoint.seconds, v: _vh }); } }
return rtJson({ L: _va });
} catch (_vk) { return "ERR:" + _vk.toString(); }
}
function d3Retire(_vl) { for (var _vm = _vl.S.length - 1; _vm >= 0; _vm--) _vl.S[_vm].remove(false, false); if (_vl.f) _vl.f.c.remove(false, false); }
function d3Item(_vn) {
var _vo = app.project.rootItem, _vp = null, _vq, _vr = new File(_vn).fsName; for (_vq = 0; _vq < _vo.children.numItems; _vq++) if (_vo.children[_vq].name === "RED 3D" && _vo.children[_vq].type === 2) _vp = _vo.children[_vq];
if (!_vp) _vp = _vo.createBin("RED 3D");
function _vs() { for (var _vu = _vp.children.numItems - 1; _vu >= 0; _vu--) try { if (new File(_vp.children[_vu].getMediaPath()).fsName === _vr) return _vp.children[_vu]; } catch (_vv) {} return null; }
var _vt = _vs(); if (_vt) return _vt; if (!new File(_vn).exists) return null; app.project.importFiles([_vr], true, _vp, false); return _vs();
}
function d3Vue(_vw) {
var _vx = app.project.activeSequence, _vy = null, _vz = "OK"; if (!_vx) return "ERR:Ouvre une séquence d'abord.";
try {
var _w0 = Number(_vx.timebase), _w1 = Number(_vx.getPlayerPosition().ticks), _w2, _w3, _w4, _w5 = [], _w6, _w7, _w8, _w9;
for (_w2 = 0; _w2 < _vx.videoTracks.numTracks; _w2++) for (_w3 = 0; _w3 < _vx.videoTracks[_w2].clips.numItems; _w3++) { _w4 = _vx.videoTracks[_w2].clips[_w3]; if (d3Est(_w4) && !rtOff(_w4)) _w5.push([Number(_w4.start.ticks), Number(_w4.end.ticks)]); }
function _wa(_wb) { for (var _wc = 0; _wc < _w5.length; _wc++) if (_w5[_wc][0] <= _wb && _w5[_wc][1] > _wb) return _w5[_wc]; return null; }
for (_w7 = 0; _w7 < 2; _w7++) { _w6 = _w1; _w8 = 0; while ((_w9 = _wa(_w6)) && _w8++ < 200) _w6 = _w7 ? _w9[1] : _w9[0] - _w0; if (_w6 >= 0 && _w6 < Number(_vx.end) && !_wa(_w6)) break; _w6 = _w1; }
app.enableQE(); if (_w6 !== _w1) { _vy = _vx.getPlayerPosition().ticks; _vx.setPlayerPosition(String(_w6)); }
lumPhoto(_vw);
} catch (_wd) { _vz = "ERR:" + _wd.toString(); }
if (_vy !== null) _vx.setPlayerPosition(_vy);
return _vz;
}
function d3Pistes(_we, _wf, _wg, _wh) {
var _wi = Number(_we.timebase), _wj = -1, _wk = [], _wl, _wm, _wn;
for (_wl = 0; _wl < _we.videoTracks.numTracks; _wl++) for (_wm = 0; _wm < _we.videoTracks[_wl].clips.numItems; _wm++) { _wn = _we.videoTracks[_wl].clips[_wm]; if (Number(_wn.start.ticks) < _wg - _wi / 2 && Number(_wn.end.ticks) > _wf + _wi / 2) _wj = _wl; }
for (_wl = _wj + 1; _wl < _we.videoTracks.numTracks && _wk.length < _wh; _wl++) if (!_we.videoTracks[_wl].isLocked() && !_we.videoTracks[_wl].isMuted()) _wk.push(_wl);
while (_wk.length < _wh) { app.enableQE(); var _wo = _we.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _wo, 0); if (_we.videoTracks.numTracks <= _wo) return null; _wk.push(_wo); }
return _wk;
}
function d3Scene(_wp) {
var _wq = null, _wr;
try {
var _ws = app.project.activeSequence, _wt, _wu; if (!_ws || _ws.sequenceID !== _wp.id) return "ERR:La séquence a changé."; var _wv = d3Item(_wp.fo); if (!_wv) return "ERR:Fichier de la scène introuvable.";
var _ww = Number(_ws.timebase), _wx = Math.round(Number(_ws.getPlayerPosition().ticks) / _ww) - _wp.avance, _wy = _wx * _ww, _wz, _x0, _x1, _x2, _x3;
if (_wp.remplace) { _wu = d3Sous(_ws); if (!_wu) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; _wy = Number(_wu.o.c.start.ticks); }
else if (_wx < 0) return "ERR:Il manque " + (-_wx) + " images avant la tête de lecture : décale ton montage, ou choisis « Début ici ».";
if (_wu) d3Retire(_wu);
_wz = _wy + _wp.n * _ww; _x0 = d3Pistes(_ws, _wy, _wz, 1); if (!_x0) return "ERR:Ajoute une piste vidéo libre au-dessus."; _x1 = _ws.videoTracks[_x0[0]];
_wv.setInPoint(0, 4); _wv.setOutPoint((_wp.n * _ww - _ww / 4) / RT_TICKS, 4); _x1.overwriteClip(_wv, rtT(_wy)); for (_wr = 0; _wr < _x1.clips.numItems; _wr++) if (Math.abs(Number(_x1.clips[_wr].start.ticks) - _wy) < _ww / 2) _wq = _x1.clips[_wr];
if (!_wq) return "ERR:Scène non posée."; _wq.end = rtT(_wz); if (Math.abs(Number(_wq.end.ticks) - _wz) > _ww) throw new Error("Longueur refusée par Premiere."); _wq.name = D3_NOM + _wp.nom;
if (_wp.fondu > 0) { _x2 = _wq.components[0].properties[0]; _x2.setTimeVarying(true); for (_wr = 0; _wr < 2; _wr++) { _x3 = new Time(); _x3.ticks = String(Math.round(Number(_wq.inPoint.ticks) + (_wr ? _wp.n - 1 : Math.max(0, _wp.n - 1 - _wp.fondu)) * _ww)); _x2.addKey(_x3); _x2.setValueAtKey(_x3, _wr ? 0 : 100, false); } }
try { var _x4 = _ws.getSelection(); for (_wt = 0; _x4 && _wt < _x4.length; _wt++) _x4[_wt].setSelected(false, false); } catch (_x5) {} _wq.components[1].properties[1].setValue(_wp.ech, true);
return "OK:" + _x0[0];
} catch (_x6) { if (_wq) try { _wq.remove(false, false); } catch (_x7) {} return "ERR:" + _x6.toString() + " (ligne " + _x6.line + ")"; }
}
function d3Pose(_x8) {
var _x9 = [];
try {
var _xa = app.project.activeSequence, _xb, _xc, _xd; if (!_xa || _xa.sequenceID !== _x8.id) return "ERR:La séquence a changé.";
var _xe, _xf, _xg = _x8.ff ? d3Item(_x8.ff) : (_x8.deco ? rtModele(_xa) : null); for (_xb = 0; _xb < _x8.L.length; _xb++) if (!(_x8.L[_xb].it = d3Item(_x8.L[_xb].fo))) return "ERR:Fichier de l'objet introuvable : " + _x8.L[_xb].nom; if (_x8.ff && !_xg) return "ERR:Fichier du fond introuvable."; if (_x8.deco && !_xg) return "ERR:Calque modèle absent."; if (_x8.deco) rtRepere(_xg);
var _xh = Number(_xa.timebase), _xi = RT_TICKS, _xj = Math.round(Number(_xa.getPlayerPosition().ticks) / _xh) * _xh, _xk = _x8.n, _xl = null, _xm = [], _xn = [];
if (_x8.remplace) { var _xo = d3Sous(_xa); if (!_xo) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; _xj = Number(_xo.o.c.start.ticks); try { _xl = _xo.o.c.components[1].properties[0].isTimeVarying() ? null : _xo.o.c.components[1].properties[0].getValue(); } catch (_y9) {} d3Retire(_xo); }
var _xp = _xj + _xk * _xh;
var _xq = _xg ? 2 : 1; _xm = d3Pistes(_xa, _xj, _xp, _xq); if (!_xm) return "ERR:Ajoute une piste vidéo libre au-dessus.";
function _xr(_ya, _yb, _yc, _yd, _ye, _yf) {
var _yg = _xj + _ye * _xh, _yh; _yh = _yg + _yf * _xh;
_ya.setInPoint(_yd, 4); _ya.setOutPoint(_yd + (_yf * _xh - _xh / 4) / _xi, 4); var _yi = _xa.videoTracks[_yb], _yj = null, _yk; _yi.overwriteClip(_ya, rtT(_yg)); for (_yk = 0; _yk < _yi.clips.numItems; _yk++) if (Math.abs(Number(_yi.clips[_yk].start.ticks) - _yg) < _xh / 2) _yj = _yi.clips[_yk];
if (!_yj) throw new Error("Objet non posé."); _x9.push(_yj); _yj.end = rtT(_yh); if (Math.abs(Number(_yj.end.ticks) - _yh) > _xh) throw new Error("Longueur refusée par Premiere."); _yj.name = _yc; return _yj;
}
function _xs(_yl, _ym, _yn) { var _yo = coEffet(RT_FX[_yn][1]), _yp = _yo ? coPoseFx(_yl, _ym, _yo) : null; if (!_yp || _yp.matchName !== RT_FX[_yn][0]) { _xn.push(RT_FX[_yn][1][0]); return null; } return _yp; }
function _xt(_yq) { for (var _yr = 1; _yr < _xf.length; _yr++) if (Math.abs(_xf[_yr][_yq] - _xf[0][_yq]) > 1e-3) return true; return false; }
function _xu(_ys, _yt, _yu, _yv) {
var _yw = Number(_yt.inPoint.ticks), _yx, _yy, _yz = false; for (_yx = 0; _yx < _yu.length; _yx++) if (_xt(_yu[_yx])) _yz = true; if (!_yz) { _ys.setValue(_yv(_xf[0]), false); return; }
_ys.setTimeVarying(true); for (_yx = 0; _yx < _xf.length; _yx++) { _yy = new Time(); _yy.ticks = String(Math.round(_yw + _xf[_yx][0] * _xh)); _ys.addKey(_yy); _ys.setValueAtKey(_yy, _yv(_xf[_yx]), false); }
}
function _xv(_z0, _z1) { if (!_xt(6) && !(_xf[0][6] > 0)) return; var _z2 = _xs(_z0, _z1, "teinte"); if (!_z2) return; _z2.properties[0].setColorValue(255, 255, 255, 255, false); _z2.properties[1].setColorValue(255, 255, 255, 255, false); _xu(_z2.properties[2], _z0, [6], function (_z3) { return _z3[6]; }); }
if (_x8.deco) {
var _xw = _xr(_xg, _xm[0], D3_FOND, RT_REPERE, 0, _xk), _xx;
function _xy(_z4, _z5) { var _z6 = Number(_xw.inPoint.ticks), _z7 = _x8.deco.K, _z8, _z9; if (_xk < 3) { _z4.setValue(_z5(1), false); return; } _z4.setTimeVarying(true); for (_z8 = 0; _z8 < _z7.length; _z8++) { if (_z8 && _z8 < _z7.length - 1 && _z7[_z8 - 1] === _z7[_z8] && _z7[_z8 + 1] === _z7[_z8]) continue; _z9 = new Time(); _z9.ticks = String(Math.round(_z6 + _z8 * _xh)); _z4.addKey(_z9); _z4.setValueAtKey(_z9, _z5(_z7[_z8]), false); } }
if (_x8.deco.sombre > 0 && (_xx = _xs(_xw, _xm[0], "niveaux"))) _xy(_xx.properties[3], function (_za) { return 255 * (1 - _za * _x8.deco.sombre); });
if (_x8.deco.flou > 0 && (_xx = _xs(_xw, _xm[0], "flou"))) { _xx.properties[2].setValue(true, false); _xy(_xx.properties[0], function (_zb) { return _zb * _x8.deco.flou; }); }
} else if (_xg) { _xf = _x8.K; var _xz = _xr(_xg, _xm[0], D3_FOND, 0, 0, _xk), _y0 = _xz.components[1].properties[1], _y1 = Number(_xz.inPoint.ticks), _y2, _y3; _xv(_xz, _xm[0]); if (_xk < 3) _y0.setValue(_x8.echF * 1.04, false); else { _y0.setTimeVarying(true); for (_y2 = 0; _y2 < 2; _y2++) { _y3 = new Time(); _y3.ticks = String(Math.round(_y1 + _y2 * (_xk - 1) * _xh)); _y0.addKey(_y3); _y0.setValueAtKey(_y3, _x8.echF * (1.04 + _y2 * 0.04 * _xk * _xh / _xi), false); } } }
var _y4 = _xm[_xq - 1], _y5, _y6;
for (_xe = 0; _xe < _x8.L.length; _xe++) {
_xf = _x8.L[_xe].K; _y5 = _xr(_x8.L[_xe].it, _y4, D3_NOM + _x8.L[_xe].nom, _x8.deb || 0, _x8.L[_xe].d, _x8.L[_xe].n); _y5.components[1].properties[1].setValue(_x8.ech, false); if (_xl) try { _y5.components[1].properties[0].setValue(_xl, false); } catch (_zc) {}
if (_x8.plein) { if (_y6 = _xs(_y5, _y4, "teinte")) { _y6.properties[0].setColorValue(255, _x8.plein[0], _x8.plein[1], _x8.plein[2], false); _y6.properties[1].setColorValue(255, _x8.plein[0], _x8.plein[1], _x8.plein[2], false); _y6.properties[2].setValue(100, false); } }
else if (_x8.reflet > 0 && (_y6 = _xs(_y5, _y4, "teinte"))) { _y6.properties[0].setColorValue(255, 0, 0, 0, false); _y6.properties[1].setColorValue(255, _x8.coul[0], _x8.coul[1], _x8.coul[2], false); _y6.properties[2].setValue(_x8.reflet, false); }
_xv(_y5, _y4);
if (_xt(7) && (_y6 = _xs(_y5, _y4, "flou"))) _xu(_y6.properties[0], _y5, [7], function (_zd) { return _zd[7]; });
if (_x8.ombre > 0 && (_y6 = _xs(_y5, _y4, "ombre"))) { _y6.properties[0].setColorValue(255, 0, 0, 0, false); _y6.properties[1].setValue(_x8.ombre * 2.55, false); _y6.properties[2].setValue(180 - (_x8.miroir ? -1 : 1) * (_x8.angle || 0), false); _y6.properties[3].setValue(28, false); _y6.properties[4].setValue(60, false); }
if ((_xt(1) || _xt(2) || _xt(3) || _xt(4) || _xt(8) || Math.abs(_xf[0][8] - 1) > 0.001 || Math.abs(_xf[0][3] - 100) > 0.01 || Math.abs(_xf[0][4]) > 0.01 || _xf[0][1] || _xf[0][2] || _x8.miroir) && (_y6 = _xs(_y5, _y4, "transfo"))) {
_y6.properties[0].setValue([0.5, 0.5], false); _y6.properties[2].setValue(false, false); _y6.properties[9].setValue(false, false); _y6.properties[10].setValue(200, false);
_xu(_y6.properties[1], _y5, [1, 2], function (_ze) { return [0.5 + _ze[1], 0.5 + _ze[2]]; }); _xu(_y6.properties[3], _y5, [3], function (_zf) { return Math.max(0.01, _zf[3]); }); _xu(_y6.properties[4], _y5, [3, 8], function (_zg) { var _zh = _zg[3] * _zg[8] * (_x8.miroir ? -1 : 1); return Math.abs(_zh) < 0.01 ? 0.01 : _zh; }); _xu(_y6.properties[7], _y5, [4], function (_zi) { return _zi[4]; });
}
if (_xt(5)) _xu(_y5.components[0].properties[0], _y5, [5], function (_zj) { return _zj[5]; });
}
try { var _y7 = _xa.getSelection(); for (_xb = 0; _y7 && _xb < _y7.length; _xb++) _y7[_xb].setSelected(false, false); } catch (_zk) {} _y5.components[1].properties[1].setValue(_x8.ech, true);
for (_xb = _xn.length - 1; _xb > 0; _xb--) for (_xc = 0; _xc < _xb; _xc++) if (_xn[_xc] === _xn[_xb]) { _xn.splice(_xb, 1); break; } return "OK:" + _y4 + "/" + _xn.join(", ");
} catch (_zl) { for (var _y8 = 0; _y8 < _x9.length; _y8++) try { _x9[_y8].remove(false, false); } catch (_zm) {} return "ERR:" + _zl.toString() + " (ligne " + _zl.line + ")"; }
}
function d3Enleve() {
try { var _zn = app.project.activeSequence; if (!_zn) return "ERR:Ouvre une séquence d'abord."; var _zo = d3Sous(_zn); if (!_zo) return "OK:0"; d3Retire(_zo); return "OK:" + _zo.S.length; } catch (_zp) { return "ERR:" + _zp.toString(); }
}
var PO_NOM = "PARTICULES · ", PO_OVE = "OVERLAY · ";
function poEst(_zq) { return _zq.name.indexOf(PO_NOM) === 0 || _zq.name.indexOf(PO_OVE) === 0; }
function poSous(_zr) {
var _zs = Number(_zr.getPlayerPosition().ticks), _zt = null, _zu, _zv, _zw, _zx, _zy, _zz, _100 = true;
for (_zu = 0; _zu < 2 && !_zt; _zu++) for (_zv = _zr.videoTracks.numTracks - 1; _zv >= 0 && !_zt; _zv--) for (_zw = 0; _zw < _zr.videoTracks[_zv].clips.numItems; _zw++) { _zx = _zr.videoTracks[_zv].clips[_zw]; if (poEst(_zx) && (_zu ? Number(_zx.start.ticks) <= _zs && Number(_zx.end.ticks) > _zs : _zx.isSelected())) { _zt = { c: _zx, p: _zv }; break; } }
if (!_zt) return null; _zz = [_zt.c]; _zy = _zr.videoTracks[_zt.p].clips;
while (_100) { _100 = false; for (_zw = 0; _zw < _zy.numItems; _zw++) { _zx = _zy[_zw]; if (_zx.name !== _zt.c.name || _zx.projectItem.nodeId !== _zt.c.projectItem.nodeId) continue; if (String(_zx.end.ticks) === String(_zz[0].start.ticks)) { _zz.unshift(_zx); _100 = true; } else if (String(_zx.start.ticks) === String(_zz[_zz.length - 1].end.ticks)) { _zz.push(_zx); _100 = true; } } }
return { S: _zz, p: _zt.p };
}
function poIci() {
try { var _101 = app.project.activeSequence, _102 = Number(_101.getPlayerPosition().ticks), _103 = "OK:", _104, _105, _106; for (_104 = 0; _104 < _101.videoTracks.numTracks; _104++) for (_105 = 0; _105 < _101.videoTracks[_104].clips.numItems; _105++) { _106 = _101.videoTracks[_104].clips[_105]; if (Number(_106.start.ticks) <= _102 && Number(_106.end.ticks) > _102 && !rtOff(_106)) { if (lumEst(_106)) _103 += "L"; else if (poEst(_106)) _103 += "P"; } } return _103; } catch (_107) { return "OK:"; }
}
function poInfo() {
try {
var _108 = app.project.activeSequence, _109, _10a = ""; if (!_108) return "NON"; _109 = poSous(_108); if (!_109) return "RIEN"; try { _10a = new File(_109.S[0].projectItem.getMediaPath()).name; } catch (_10b) {}
return rtJson({ nom: _109.S[0].name, f: decodeURIComponent(_10a), s: String(_109.S[0].start.ticks), e: String(_109.S[_109.S.length - 1].end.ticks), op: Number(_109.S[0].components[0].properties[0].getValue()) });
} catch (_10c) { return "NON"; }
}
function poItem(_10d, _10e, _10f) {
var _10g = app.project.rootItem, _10h = null, _10i, _10j = new File(_10d).fsName, _10k, _10l, _10m = _10e ? "RED PARTICULES" : "RED OVERLAYS"; for (_10i = 0; _10i < _10g.children.numItems; _10i++) if (_10g.children[_10i].name === _10m && _10g.children[_10i].type === 2) _10h = _10g.children[_10i];
if (!_10h) _10h = _10g.createBin(_10m);
function _10n() { for (var _10o = _10h.children.numItems - 1; _10o >= 0; _10o--) try { if (new File(_10h.children[_10o].getMediaPath()).fsName === _10j) return _10h.children[_10o]; } catch (_10p) {} return null; }
_10k = _10n(); if (_10k) return _10k; if (!new File(_10d).exists) return null; app.project.importFiles([_10j], true, _10h, !!_10e); _10k = _10n(); if (!_10k) return null;
if (_10e) { _10l = _10k.getFootageInterpretation(); if (Math.abs(_10l.frameRate - _10f) > 0.0005) { _10l.frameRate = _10f; _10k.setFootageInterpretation(_10l); } }
try { _10k.setScaleToFrameSize(); } catch (_10q) {}
return _10k;
}
function poPose(_10r) {
var _10s = [], _10t;
try {
var _10u = app.project.activeSequence, _10v, _10w, _10x, _10y, _10z, _110, _111, _112, _113, _114, _115, _116; if (!_10u || _10u.sequenceID !== _10r.id) return "ERR:La séquence a changé."; _10w = Number(_10u.timebase);
_114 = poItem(_10r.f, _10r.suite, RT_TICKS / _10w); if (!_114) return "ERR:Fichier introuvable."; _10x = Number(_10r.s); _10y = Number(_10r.e);
if (_10r.suite) _110 = _10r.n; else { try { _114.clearInPoint(); _114.clearOutPoint(); } catch (_118) {} _110 = Math.floor((_114.getOutPoint().seconds - _114.getInPoint().seconds) * RT_TICKS / _10w + 0.01); } if (!(_110 > 0)) return "ERR:Durée du fichier illisible.";
if ((_10y - _10x) / _10w / _110 > 60) return "ERR:Trop long à remplir avec ce fichier : choisis un plan plus court.";
if (_10r.remplace) { _10v = poSous(_10u); if (!_10v) return "ERR:Mets la tête de lecture sur un calque déjà posé."; _111 = _10v.p; for (_113 = _10v.S.length - 1; _113 >= 0; _113--) _10v.S[_113].remove(false, false); }
else { _111 = d3Pistes(_10u, _10x, _10y, 1); if (!_111) return "ERR:Ajoute une piste vidéo libre au-dessus."; _111 = _111[0]; }
_112 = _10u.videoTracks[_111]; try { var _117 = _10u.getSelection(); for (_113 = 0; _117 && _113 < _117.length; _113++) _117[_113].setSelected(false, false); } catch (_119) {}
for (_10z = _10x; _10z < _10y - _10w / 2; _10z += _110 * _10w) {
_115 = Math.min(_10y, _10z + _110 * _10w); _114.setInPoint(0, 4); _114.setOutPoint((_115 - _10z - _10w / 4) / RT_TICKS, 4); _112.overwriteClip(_114, rtT(_10z)); _10t = null; for (_113 = 0; _113 < _112.clips.numItems; _113++) if (Math.abs(Number(_112.clips[_113].start.ticks) - _10z) < _10w / 2) _10t = _112.clips[_113];
if (!_10t) throw new Error("Calque non posé."); _10s.push(_10t); _10t.end = rtT(_115); if (Math.abs(Number(_10t.end.ticks) - _115) > _10w) throw new Error("Longueur refusée par Premiere.");
_10t.name = (_10r.suite ? PO_NOM : PO_OVE) + _10r.nom; _10t.components[0].properties[1].setValue(_10r.fus, false); _10t.components[0].properties[0].setValue(_10r.op, false); _10t.components[1].properties[1].setValue(_10r.ech, _115 >= _10y - _10w / 2);
}
return "OK:" + _111 + "/" + _10s.length;
} catch (_11a) { for (_116 = 0; _116 < _10s.length; _116++) try { _10s[_116].remove(false, false); } catch (_11b) {} return "ERR:" + _11a.toString() + " (ligne " + _11a.line + ")"; }
}
function poEnleve() { try { var _11c = app.project.activeSequence, _11d, _11e; if (!_11c) return "ERR:Ouvre une séquence d'abord."; _11d = poSous(_11c); if (!_11d) return "OK:0"; for (_11e = _11d.S.length - 1; _11e >= 0; _11e--) _11d.S[_11e].remove(false, false); return "OK:1"; } catch (_11f) { return "ERR:" + _11f.toString(); } }
function mirInfo() {
try {
var _11g = [], _11h = ""; try { _11h = new File(app.project.path).parent.fsName; } catch (_11j) {}
function _11i(_11k) { for (var _11l = 0; _11l < _11k.children.numItems; _11l++) { var _11m = _11k.children[_11l]; if (_11m.type === 2) _11i(_11m); else if (_11m.type === 1) try { var _11n = _11m.getMediaPath(); if (_11n && _11g.length < 5000) _11g.push(String(_11n)); } catch (_11o) {} } }
_11i(app.project.rootItem); return rtJson({ dossier: _11h, medias: _11g });
} catch (_11p) { return rtJson({ err: _11p.toString() }); }
}
function mirImporte(_11q) {
try {
var _11r = app.project.rootItem, _11s = null, _11t, _11u = {}, _11v = null, _11w = app.project.sequences, _11x = 0; for (_11t = 0; _11t < _11w.numSequences; _11t++) _11u[_11w[_11t].sequenceID] = 1;
for (_11t = 0; _11t < _11r.children.numItems; _11t++) if (_11r.children[_11t].name === "MIROIR" && _11r.children[_11t].type === 2) _11s = _11r.children[_11t]; if (!_11s) _11s = _11r.createBin("MIROIR");
app.project.importFiles([new File(_11q).fsName], true, _11s, false); _11w = app.project.sequences; for (_11t = 0; _11t < _11w.numSequences; _11t++) if (!_11u[_11w[_11t].sequenceID]) _11v = _11w[_11t];
if (!_11v) return "ERR:Premiere n'a pas créé la séquence."; app.project.openSequence(_11v.sequenceID); var _11y = 0, _11z, _120;
for (_11z = 0; _11z < _11v.videoTracks.numTracks; _11z++) for (_120 = 0; _120 < _11v.videoTracks[_11z].clips.numItems; _120++) { _11y++; try { if (_11v.videoTracks[_11z].clips[_120].projectItem.isOffline()) _11x++; } catch (_121) {} }
return "OK:" + _11y + "/" + _11x + "/" + _11v.name;
} catch (_122) { return "ERR:" + _122.toString() + " (ligne " + _122.line + ")"; }
}
function macInfos() {
try {
var _123 = app.project.activeSequence, _124 = [], _125 = [], _126, _127, _128, _129, _12a, _12b, _12c; if (!_123) return "ERR:Ouvre d'abord une séquence.";
for (_12a = 0; _12a < 2; _12a++) { _129 = _12a ? _123.audioTracks : _123.videoTracks; for (_126 = 0; _126 < _129.numTracks; _126++) for (_127 = 0; _127 < _129[_126].clips.numItems; _127++) { if (_124.length >= 1500) break; _128 = _129[_126].clips[_127]; _124.push([(_12a ? "A" : "V") + (_126 + 1), _128.name, Math.round(_128.start.seconds * 1000) / 1000, Math.round(_128.end.seconds * 1000) / 1000, Math.round(_128.inPoint.seconds * 1000) / 1000]); } }
try { _12b = _123.markers.getFirstMarker(); _12c = 0; while (_12b && _12c++ < 300) { _125.push([Math.round(_12b.start.seconds * 1000) / 1000, _12b.name, _12b.comments]); _12b = _123.markers.getNextMarker(_12b); } } catch (_12d) {}
return rtJson({ projet: app.project.name, sequence: _123.name, id: _123.sequenceID, l: Number(_123.frameSizeHorizontal), h: Number(_123.frameSizeVertical), fps: RT_TICKS / Number(_123.timebase), tete: _123.getPlayerPosition().seconds, fin: Number(_123.end) / RT_TICKS, entree: Number(_123.getInPoint()), sortie: Number(_123.getOutPoint()), plans: _124, marqueurs: _125 });
} catch (_12e) { return "ERR:" + _12e.toString() + " (ligne " + _12e.line + ")"; }
}
function macImage(_12f, _12g) {
var _12h = app.project.activeSequence, _12i, _12j = "OK"; if (!_12h) return "ERR:Ouvre d'abord une séquence."; _12i = _12h.getPlayerPosition().ticks;
try { app.enableQE(); if (_12f >= 0) _12h.setPlayerPosition(String(Math.round(_12f * RT_TICKS / Number(_12h.timebase)) * Number(_12h.timebase))); lumPhoto(_12g, true); } catch (_12k) { _12j = "ERR:" + _12k.toString(); }
if (_12f >= 0) _12h.setPlayerPosition(_12i);
return _12j;
}
function macVideo(_12l, _12m, _12n) {
var _12o = app.project.activeSequence, _12p = "ERR:Export impossible.", _12q = ["High Quality 720 HD.epr", "YouTube 720p HD.epr", "Vimeo 720p HD.epr", "02 - Match Source - Low bitrate.epr"], _12r, _12s, _12t, _12u = null, _12v, _12w, _12x, _12y; if (!_12o) return "ERR:Ouvre d'abord une séquence.";
_12y = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""); _12r = [_12y + "/MediaIO", _12y + "/Contents/MediaIO", _12y.replace(/\/[^\/]*$/, "") + "/MediaIO", _12y.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"];
for (_12s = 0; _12s < _12r.length && !_12u; _12s++) for (_12t = 0; _12t < _12q.length && !_12u; _12t++) { _12v = new File(_12r[_12s] + "/systempresets/4E49434B_48323634/" + _12q[_12t]); if (_12v.exists) _12u = _12v.fsName; }
if (!_12u) return "ERR:Préréglage d'export introuvable (" + _12y + ")";
_12w = Number(_12o.getInPoint()); _12x = Number(_12o.getOutPoint());
try { _12o.setInPoint(_12l); _12o.setOutPoint(_12m); _12v = new File(_12n); _12p = _12o.exportAsMediaDirect(_12v.fsName, _12u, 1); _12p = _12v.exists && _12v.length > 1000 ? "OK" : "ERR:Premiere n'a pas exporté le passage : " + _12p; } catch (_12z) { _12p = "ERR:" + _12z.toString(); }
try { _12o.setInPoint(_12w); _12o.setOutPoint(_12x); } catch (_130) {}
return _12p;
}

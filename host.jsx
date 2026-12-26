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
function rtPreset(_ia) {
if (RT_SUITE[_ia] !== undefined) return RT_SUITE[_ia];
var _ib = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""), _ic = [_ib + "/MediaIO", _ib + "/Contents/MediaIO", _ib.replace(/\/[^\/]*$/, "") + "/MediaIO", _ib.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"], _id = _ia === "png" ? "3F3F3F3F_504E4720/PNG" : "3F3F3F3F_4A504547/JPEG", _ie, _if;
for (_ie = 0; _ie < _ic.length; _ie++) { _if = new File(_ic[_ie] + "/systempresets/" + _id + " Sequence (Match Source).epr"); if (_if.exists) return RT_SUITE[_ia] = _if.fsName; }
return RT_SUITE[_ia] = null;
}
function rtSuite(_ig, _ih, _ii, _ij, _ik) {
var _il = rtPreset(_ik), _im = Number(_ig.timebase), _in, _io, _ip, _iq, _ir, _is = true, _it, _iu; if (!_il) return false;
for (_ip = 0; _ip < _ij.length && !_in; _ip++) if (_ij[_ip]) _in = new Folder(_ij[_ip] + "_s");
try {
if (!_in.exists && !_in.create()) return false; _it = Number(_ig.getInPoint()); _iu = Number(_ig.getOutPoint());
try { _ig.setInPoint(_ih / RT_TICKS); _ig.setOutPoint((_ih + _ii * _im) / RT_TICKS); _ig.exportAsMediaDirect(new File(_in.fsName + "/im." + _ik).fsName, _il, 1); } catch (_iv) { _is = false; }
try { _ig.setInPoint(_it); _ig.setOutPoint(_iu); } catch (_iw) {}
_io = _in.getFiles("*." + _ik); _io.sort(function (_ix, _iy) { return parseInt(_ix.name.replace(/\D/g, ""), 10) - parseInt(_iy.name.replace(/\D/g, ""), 10); });
if (_io.length !== _ii) _is = false;
for (_iq = 0; _iq < _io.length; _iq++) {
if (!_is || !_ij[_iq]) { _io[_iq].remove(); continue; }
_ir = new File(_ij[_iq] + "." + _ik); if (_ir.exists) _ir.remove(); if (!_io[_iq].copy(_ir.fsName)) _is = false; _io[_iq].remove();
}
_in.remove(); return _is;
} catch (_iz) { return false; }
}
function rtPhotoPng(_j0) {
var _j1 = app.project.activeSequence; if (rtSuite(_j1, Number(_j1.getPlayerPosition().ticks), 1, [_j0], "png")) return;
var _j2 = new File(_j0).fsName, _j3 = new File(_j2 + ".png"), _j4 = [_j2, _j2 + ".png", _j0], _j5, _j6, _j7, _j8, _j9; if (_j3.exists) _j3.remove(); app.enableQE();
for (_j5 = 0; _j5 < _j4.length; _j5++) {
try { var _ja = qe.project.getActiveSequence(); _ja.exportFramePNG(_ja.CTI.timecode, _j4[_j5]); } catch (_jb) { if (_j5 === _j4.length - 1) throw _jb; }
for (_j6 = 0; _j6 < 8; _j6++) {
if (_j3.exists && _j3.length > 0) return;
_j8 = [_j2, _j2 + ".png.png"]; for (_j7 = 0; _j7 < 2; _j7++) { _j9 = new File(_j8[_j7]); if (_j9.exists && _j9.length > 0 && _j9.rename(_j3.name)) return; }
$.sleep(60);
}
}
throw new Error("Premiere n'a pas écrit l'image dans " + _j3.parent.fsName);
}
function rtImages(_jc) {
var _jd = app.project.activeSequence, _je = null, _jf = [];
function _jg() { for (var _jp = 0; _jp < _jf.length; _jp++) _jf[_jp].disabled = false; if (_je !== null) _jd.setPlayerPosition(String(_je)); }
try {
var _jh = eval("(" + rtInfo() + ")"); if (_jh.err) return "ERR:" + _jh.err; if (!_jh.coupe) { if (_jh.sousPiste < 0) return "ERR:pas de plan"; _jh.coupe = _jh.pos; }
for (var _ji = 0; _ji < _jd.videoTracks.numTracks; _ji++) for (var _jj = 0; _jj < _jd.videoTracks[_ji].clips.numItems; _jj++) { var _jk = _jd.videoTracks[_ji].clips[_jj]; if (rtEstRed(_jk) && !_jk.disabled && Math.abs(Number(_jk.start.ticks) - Number(_jh.coupe)) < RT_TICKS * 20) { _jk.disabled = true; _jf.push(_jk); } }
app.enableQE(); _je = _jd.getPlayerPosition().ticks;
var _jl = Number(_jd.timebase), _jm = Number(_jh.coupe);
var _jn = [_jm - _jl * Math.max(1, Math.min(Math.round(_jh.fps * .28), _jh.avant - 1)), _jm + _jl * Math.max(0, Math.min(Math.round(_jh.fps * .8), _jh.apres - 2))];
if (_jh.avant < 1) _jn[0] = _jn[1];
for (var _jo = 0; _jo < 2; _jo++) { _jd.setPlayerPosition(String(Math.round(_jn[_jo]))); rtPhotoPng(_jc + "/red-apercu-" + (_jo ? "b" : "a")); }
_jg();
return "OK";
} catch (_jq) { _jg(); return "ERR:" + _jq.toString(); }
}
var CO_NOM = "COLORI RED", CO_LUM = "AE.ADBE Lumetri", CO_CDL = "AE.ADBE AEASCCDL";
var CO_MARQUE = 37;
var CO_BASE = "COLORI 709";
function coEstBase(_jr) { return _jr.name.indexOf(CO_BASE) === 0 && rtAdj(_jr); }
function coEstStyle(_js) { return _js.name.indexOf(CO_NOM) === 0 && rtAdj(_js); }
function coNotre(_jt) {
for (var _ju = 0; _ju < _jt.components.numItems; _ju++) { var _jv = _jt.components[_ju]; if (_jv.matchName !== CO_LUM) continue; try { if (Math.abs(Number(_jv.properties[113].getValue()) - CO_MARQUE) < 0.01) return _jv; } catch (_jw) {} }
return null;
}
function coPlan(_jx, _jy) { var _jz = app.project.activeSequence.videoTracks[_jx]; if (!_jz) return null; for (var _k0 = 0; _k0 < _jz.clips.numItems; _k0++) if (String(_jz.clips[_k0].start.ticks) === String(_jy)) return _jz.clips[_k0]; return null; }
function coQe(_k1, _k2) { app.enableQE(); var _k3 = qe.project.getActiveSequence().getVideoTrackAt(_k1); for (var _k4 = 0; _k4 < _k3.numItems; _k4++) { var _k5 = _k3.getItemAt(_k4); if (_k5 && _k5.type === "Clip" && String(_k5.start.ticks) === String(_k2)) return _k5; } return null; }
function coEffet(_k6) { app.enableQE(); var _k7 = qe.project.getVideoEffectList(), _k8, _k9; for (_k9 = 0; _k9 < _k6.length; _k9++) for (_k8 = 0; _k8 < _k7.length; _k8++) if ((typeof _k7[_k8] === "string" ? _k7[_k8] : _k7[_k8].name) === _k6[_k9]) return _k6[_k9]; return null; }
function coFilme(_ka) {
if (rtAdj(_ka) || rtOff(_ka) || rtEstRed(_ka) || lumEst(_ka) || poEst(_ka)) return false;
try { var _kb = _ka.projectItem; if (!_kb) return false; return _kb.isSequence() || _kb.getMediaPath() !== ""; } catch (_kc) { return false; }
}
function coListe(_kd) {
try {
var _ke = app.project.activeSequence; if (!_ke) return rtJson({ err: "Ouvre une séquence d'abord." });
var _kf = [], _kg, _kh, _ki = 0, _kj = null, _kk = null;
for (_kg = 0; _kg < _ke.videoTracks.numTracks; _kg++) {
var _kl = _ke.videoTracks[_kg];
for (_kh = 0; _kh < _kl.clips.numItems; _kh++) {
var _km = _kl.clips[_kh]; if (coEstStyle(_km)) { _kj = _km.name; continue; } if (coEstBase(_km)) { _kk = Math.round(_km.components[0].properties[0].getValue()); continue; }
if (!coFilme(_km)) continue; if (Number(_km.end.ticks) > _ki) _ki = Number(_km.end.ticks);
if (_kl.isMuted() || _kl.isLocked() || (_kd && !_km.isSelected())) continue;
_kf.push({ p: _kg, s: String(_km.start.ticks), e: String(_km.end.ticks), nom: _km.name, m: _km.projectItem.nodeId, fait: coNotre(_km) ? true : false });
}
}
_kf.sort(function (_kn, _ko) { return Number(_kn.s) - Number(_ko.s) || _kn.p - _ko.p; });
return rtJson({ id: _ke.sequenceID, nom: _ke.name, w: Number(_ke.frameSizeHorizontal), h: Number(_ke.frameSizeVertical), pos: String(_ke.getPlayerPosition().ticks), fin: String(_ki), style: _kj, base: _kk, modele: rtModele(_ke) ? true : false, plans: _kf });
} catch (_kp) { return rtJson({ err: _kp.toString() + " (ligne " + _kp.line + ")" }); }
}
function coEcrit(_kq, _kr, _ks, _kt) {
var _ku = coNotre(_kq), _kv;
if (!_ku) {
var _kw = _kq.components.numItems, _kx = coEffet(["Couleur Lumetri", "Lumetri Color"]), _ky = coQe(_kr, _ks);
if (!_kx || !_ky) return "ERR:Effet Couleur Lumetri introuvable.";
_ky.addVideoEffect(qe.project.getVideoEffectByName(_kx));
if (_kq.components.numItems !== _kw + 1 || _kq.components[2].matchName !== CO_LUM) return "ERR:Effet non posé.";
_ku = _kq.components[2]; _ku.properties[113].setValue(CO_MARQUE, false);
if (!coNotre(_kq)) return "ERR:Effet non reconnu.";
}
for (_kv = 0; _kv < _kt.length; _kv++) _ku.properties[_kt[_kv][0]].setValue(_kt[_kv][1], false);
return "OK";
}
function coRegle(_kz, _l0, _l1, _l2) {
try { var _l3 = app.project.activeSequence; if (!_l3 || _l3.sequenceID !== _kz) return "ERR:La séquence a changé."; var _l4 = coPlan(_l0, _l1); if (!_l4) return "ERR:Plan introuvable."; return coEcrit(_l4, _l0, _l1, _l2); } catch (_l5) { return "ERR:" + _l5.toString(); }
}
function coRendu(_l6, _l7, _l8, _l9, _la) {
var _lb = app.project.activeSequence, _lc = [], _ld = "OK";
try {
if (!_lb || _lb.sequenceID !== _l6) return "ERR:La séquence a changé."; var _le = coPlan(_l7, _l8); if (!_le) return "ERR:Plan introuvable.";
if (_l9) { _ld = coEcrit(_le, _l7, _l8, _l9); if (_ld !== "OK") return _ld; }
var _lf = Number(_lb.timebase), _lg = Number(_le.start.ticks) + Math.floor((Number(_le.end.ticks) - Number(_le.start.ticks)) / _lf / 2) * _lf;
for (var _lh = _l7 + 1; _lh < _lb.videoTracks.numTracks; _lh++) for (var _li = 0; _li < _lb.videoTracks[_lh].clips.numItems; _li++) { var _lj = _lb.videoTracks[_lh].clips[_li]; if (Number(_lj.start.ticks) <= _lg && Number(_lj.end.ticks) > _lg && !rtOff(_lj) && !coEstBase(_lj)) { _lj.disabled = true; _lc.push(_lj); } }
app.enableQE(); _lb.setPlayerPosition(String(_lg)); rtPhotoPng(_la);
} catch (_ll) { _ld = "ERR:" + _ll.toString(); }
for (var _lk = 0; _lk < _lc.length; _lk++) try { _lc[_lk].disabled = false; } catch (_lm) {}
return _ld;
}
function coImage(_ln) {
var _lo = app.project.activeSequence, _lp = [], _lq = "OK", _lr, _ls; if (!_lo) return "ERR:Ouvre une séquence d'abord.";
try {
for (_lr = 0; _lr < _lo.videoTracks.numTracks; _lr++) for (_ls = 0; _ls < _lo.videoTracks[_lr].clips.numItems; _ls++) { var _lt = _lo.videoTracks[_lr].clips[_ls]; if (coEstStyle(_lt) && !rtOff(_lt)) { _lt.disabled = true; _lp.push(_lt); } }
rtPhotoPng(_ln);
} catch (_lu) { _lq = "ERR:" + _lu.toString(); }
for (_ls = 0; _ls < _lp.length; _ls++) try { _lp[_ls].disabled = false; } catch (_lv) {}
return _lq;
}
function coPos() { try { var _lw = app.project.activeSequence; return _lw ? "OK:" + _lw.sequenceID + "|" + _lw.getPlayerPosition().ticks : "NON"; } catch (_lx) { return "NON"; } }
function coVue(_ly) { try { var _lz = app.project.activeSequence; if (!_lz) return "NON"; app.enableQE(); lumPhoto(_ly); var _m0 = coTrouveStyle(_lz); return "OK:" + (_m0 && !rtOff(_m0.c) ? 1 : 0); } catch (_m1) { return "ERR:" + _m1.toString(); } }
function coVa(_m2) { try { app.project.activeSequence.setPlayerPosition(String(_m2)); return "OK"; } catch (_m3) { return "ERR:" + _m3.toString(); } }
function coEnleve(_m4) {
try {
var _m5 = app.project.activeSequence, _m6 = 0, _m7 = 0, _m8, _m9, _ma; if (!_m5) return "ERR:Ouvre une séquence d'abord.";
for (_m8 = 0; _m8 < _m5.videoTracks.numTracks; _m8++) for (_m9 = 0; _m9 < _m5.videoTracks[_m8].clips.numItems; _m9++) {
var _mb = _m5.videoTracks[_m8].clips[_m9], _mc; if (rtAdj(_mb) || (_m4 && !_mb.isSelected())) continue; _mc = coNotre(_mb); if (!_mc) continue;
var _md = -1; for (_ma = 0; _ma < _mb.components.numItems; _ma++) if (_mb.components[_ma].matchName === CO_LUM) { _md++; var _me = _mb.components[_ma]; if (Math.abs(Number(_me.properties[113].getValue()) - CO_MARQUE) < 0.01) break; }
var _mf = coQe(_m8, _mb.start.ticks), _mg = -1, _mh = _mb.components.numItems;
for (_ma = 0; _mf && _ma < _mf.numComponents; _ma++) { var _mi = _mf.getComponentAt(_ma); if (_mi && /Lumetri/.test(String(_mi.name))) { _mg++; if (_mg === _md) { try { _mi.remove(); } catch (_mk) {} break; } } }
if (_mb.components.numItems < _mh && !coNotre(_mb)) { _m6++; continue; }
_mc = coNotre(_mb); if (_mc) { var _mj = [14, 15, 19, 20, 21, 22, 24]; for (_ma = 0; _ma < _mj.length; _ma++) _mc.properties[_mj[_ma]].setValue(0, false); _m7++; }
}
return "OK:" + _m6 + "/" + _m7;
} catch (_ml) { return "ERR:" + _ml.toString() + " (ligne " + _ml.line + ")"; }
}
function coVoir(_mm) {
try { var _mn = app.project.activeSequence, _mo = 0; for (var _mp = 0; _mp < _mn.videoTracks.numTracks; _mp++) for (var _mq = 0; _mq < _mn.videoTracks[_mp].clips.numItems; _mq++) { var _mr = _mn.videoTracks[_mp].clips[_mq]; if (coEstStyle(_mr)) { _mr.disabled = !_mm; _mo++; } } return "OK:" + _mo; } catch (_ms) { return "ERR:" + _ms.toString(); }
}
function coLutCherche() { try { var _mt = [Folder.myDocuments.fsName + "/LUT RED", Folder.desktop.fsName + "/Ressources/LUT conversion panasonic"], _mu, _mv; for (_mu = 0; _mu < _mt.length; _mu++) { var _mw = new Folder(_mt[_mu]).getFiles("*.cube"), _mx = null; for (_mv = 0; _mw && _mv < _mw.length; _mv++) if (!/^\._/.test(_mw[_mv].name) && /v-?709/i.test(decodeURI(_mw[_mv].name)) && !_mx) _mx = _mw[_mv]; if (_mx) return "OK:" + _mx.fsName; } return "OK:"; } catch (_my) { return "OK:"; } }
function coBaseModele(_mz) { var _n0 = rtDossier(false); if (!_n0) return null; for (var _n1 = 0; _n1 < _n0.children.numItems; _n1++) if (_n0.children[_n1].name === _mz) return _n0.children[_n1]; return null; }
function coBasePret(_n2) { return coBaseModele(_n2) ? "OK:1" : "OK:0"; }
function coBaseImport(_n3, _n4) {
var _n5 = app.project.activeSequence.sequenceID;
try {
var _n6 = rtDossier(true); app.project.importFiles([_n3], true, _n6, false);
function _n7(_na) { for (var _nb = _na.children.numItems - 1; _nb >= 0; _nb--) { var _nc = _na.children[_nb]; if (_nc.type === 2) _n7(_nc); else if (_nc.isSequence() && _nc.name === "RED_TMP") { for (var _nd = app.project.sequences.numSequences - 1; _nd >= 0; _nd--) if (app.project.sequences[_nd].projectItem.nodeId === _nc.nodeId) { app.project.deleteSequence(app.project.sequences[_nd]); break; } } else if (_nc.name === _n4 && _na !== _n6) _nc.moveBin(_n6); } }
_n7(_n6); var _n8 = app.project.rootItem; for (var _n9 = _n8.children.numItems - 1; _n9 >= 0; _n9--) if (_n8.children[_n9].name === _n4) _n8.children[_n9].moveBin(_n6);
rtRetour(_n5); return coBaseModele(_n4) ? "OK" : "ERR:Calque 709 introuvable après import.";
} catch (_ne) { rtRetour(_n5); return "ERR:" + _ne.toString() + " (ligne " + _ne.line + ")"; }
}
function coTrouveBase(_nf) { for (var _ng = 0; _ng < _nf.videoTracks.numTracks; _ng++) for (var _nh = 0; _nh < _nf.videoTracks[_ng].clips.numItems; _nh++) if (coEstBase(_nf.videoTracks[_ng].clips[_nh])) return { c: _nf.videoTracks[_ng].clips[_nh], p: _ng }; return null; }
function coBase(_ni) {
var _nj = null;
try {
var _nk = app.project.activeSequence, _nl, _nm, _nn; if (!_nk || _nk.sequenceID !== _ni.id) return "ERR:La séquence a changé."; var _no = coTrouveBase(_nk), _np = _no ? _no.c : null, _nq = Number(_nk.timebase), _nr = Number(_ni.fin), _ns = _no ? _no.p : -1;
if (_ni.nom && (!_np || _np.projectItem.name !== _ni.nom)) {
var _nt = coBaseModele(_ni.nom), _nu = -1; if (!_nt) return "ERR:Calque 709 absent."; if (!(_nr > 0)) return "ERR:La séquence est vide.";
if (_np) { _np.remove(false, false); _np = null; }
else {
for (_nm = 0; _nm < _nk.videoTracks.numTracks; _nm++) for (_nl = 0; _nl < _nk.videoTracks[_nm].clips.numItems; _nl++) { _nn = _nk.videoTracks[_nm].clips[_nl]; if (coFilme(_nn) && !/\.(png|psd|ai|tif|tiff|jpg|jpeg|gif|mogrt)$/i.test(_nn.projectItem.getMediaPath())) _nu = _nm; }
if (_nu < 0) return "ERR:Aucun plan filmé dans cette séquence."; _ns = _nu + 1;
if (_ns >= _nk.videoTracks.numTracks || _nk.videoTracks[_ns].clips.numItems || _nk.videoTracks[_ns].isLocked() || _nk.videoTracks[_ns].isMuted()) { var _nv = _nk.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _ns, 0); if (_nk.videoTracks.numTracks <= _nv || _nk.videoTracks[_ns].clips.numItems) return "ERR:Libère la piste vidéo juste au-dessus de tes plans."; }
}
_nt.setInPoint(0, 4); _nt.setOutPoint(_nr / RT_TICKS, 4); _nk.videoTracks[_ns].overwriteClip(_nt, rtT(0)); for (_nl = 0; _nl < _nk.videoTracks[_ns].clips.numItems; _nl++) if (_nk.videoTracks[_ns].clips[_nl].projectItem.name === _ni.nom) _np = _nk.videoTracks[_ns].clips[_nl]; if (!_np) return "ERR:Calque non posé."; _nj = _np; _np.name = CO_BASE + " " + _ni.lut;
}
if (!_np) return "ERR:Pose d'abord la base 709."; if (_nr > 0 && Math.abs(Number(_np.end.ticks) - _nr) > _nq / 2) _np.end = rtT(_nr);
_np.components[0].properties[0].setValue(_ni.dose, true); if (rtOff(_np)) _np.disabled = false; return "OK:" + (_nj ? 1 : 0);
} catch (_nw) { try { if (_nj) _nj.remove(false, false); } catch (_nx) {} return "ERR:" + _nw.toString() + " (ligne " + _nw.line + ")"; }
}
function coBaseEnleve() { try { var _ny = app.project.activeSequence, _nz = 0, _o0; while (_nz < 20 && (_o0 = coTrouveBase(_ny))) { _o0.c.remove(false, false); _nz++; } return "OK:" + _nz; } catch (_o1) { return "ERR:" + _o1.toString(); } }
function coTrouveStyle(_o2) { for (var _o3 = _o2.videoTracks.numTracks - 1; _o3 >= 0; _o3--) for (var _o4 = 0; _o4 < _o2.videoTracks[_o3].clips.numItems; _o4++) if (coEstStyle(_o2.videoTracks[_o3].clips[_o4])) return { c: _o2.videoTracks[_o3].clips[_o4], p: _o3 }; return null; }
function coStyleEnleve() { try { var _o5 = app.project.activeSequence, _o6 = 0, _o7; while (_o6 < 20 && (_o7 = coTrouveStyle(_o5))) { _o7.c.remove(false, false); _o6++; } return "OK:" + _o6; } catch (_o8) { return "ERR:" + _o8.toString(); } }
function coTrouveFx(_o9, _oa) {
for (var _ob = 0; _ob < _o9.components.numItems; _ob++) { var _oc = _o9.components[_ob]; if (_oc.matchName !== _oa.m) continue; if (!_oa.sel || Math.abs(Number(_oc.properties[_oa.sel[0]].getValue()) - _oa.sel[1]) < 1) return { k: _oc, i: _ob }; }
return null;
}
function coPoseFx(_od, _oe, _of) {
var _og = _od.components.numItems, _oh = coQe(_oe, _od.start.ticks); if (!_oh) return null; _oh.addVideoEffect(qe.project.getVideoEffectByName(_of)); return _od.components.numItems === _og + 1 ? _od.components[2] : null;
}
function coRegleFx(_oi, _oj) { var _ok; if (_oj.coul) _oi.properties[_oj.coul[0]].setColorValue(255, _oj.coul[1], _oj.coul[2], _oj.coul[3], false); for (_ok = 0; _ok < _oj.v.length; _ok++) _oi.properties[_oj.v[_ok][0]].setValue(_oj.v[_ok][1], false); }
function coStyle(_ol) {
var _om = null, _on = null;
try {
var _oo = app.project.activeSequence, _op, _oq, _or, _os; if (!_oo || _oo.sequenceID !== _ol.id) return "ERR:La séquence a changé.";
_op = Number(_oo.timebase); var _ot = coTrouveStyle(_oo), _ou = _ot ? _ot.c : null, _ov = _ol.fx || [], _ow = _ot ? _ot.p : -1, _ox = 0, _oy = Number(_ol.fin), _oz = [], _p0, _p1;
if (_ou) {
var _p2 = 1e9, _p3 = false;
for (_oq = 0; _oq < _ov.length; _oq++) { _p1 = coTrouveFx(_ou, _ov[_oq]); if (_p1) { if (_p1.i > _p2) _p3 = true; _p2 = _p1.i; } }
for (_oq = 0; _oq < _ov.length; _oq++) if (_ov[_oq].on && !coTrouveFx(_ou, _ov[_oq])) { if (_ov[_oq].avant) _p3 = true; for (_or = _oq + 1; _or < _ov.length; _or++) if (coTrouveFx(_ou, _ov[_or])) _p3 = true; }
if (_p3) { _on = { d: Number(_ou.start.ticks), f: Number(_ou.end.ticks) }; if (_oo.videoTracks[_ow].isLocked()) return "ERR:La piste du style est verrouillée."; }
}
if (!_ou || _on) {
var _p4 = rtModele(_oo), _p5 = [coEffet(["ASC CDL"]), coEffet(["Couleur Lumetri", "Lumetri Color"])], _p6 = -1;
if (!_p4) return "ERR:Calque modèle absent."; if (!_p5[0] || !_p5[1]) return "ERR:Effet couleur introuvable dans ce Premiere."; if (!(_oy > 0)) return "ERR:La séquence est vide.";
if (_on) { _ox = _on.d; _oy = _on.f; _ou.remove(false, false); }
else {
for (_os = 0; _os < _oo.videoTracks.numTracks; _os++) if (_oo.videoTracks[_os].clips.numItems) _p6 = _os;
for (_os = _p6 + 1; _os < _oo.videoTracks.numTracks && _ow < 0; _os++) if (!_oo.videoTracks[_os].isLocked() && !_oo.videoTracks[_os].isMuted()) _ow = _os;
if (_ow < 0) { var _p7 = _oo.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _p7, 0); if (_oo.videoTracks.numTracks <= _p7) return "ERR:Ajoute une piste vidéo en haut."; _ow = _p7; }
}
_p4.setInPoint(0, 4); _p4.setOutPoint((_oy - _ox) / RT_TICKS, 4); _oo.videoTracks[_ow].overwriteClip(_p4, rtT(_ox)); _ou = null;
for (_oq = 0; _oq < _oo.videoTracks[_ow].clips.numItems; _oq++) if (Math.abs(Number(_oo.videoTracks[_ow].clips[_oq].start.ticks) - _ox) < _op / 2) _ou = _oo.videoTracks[_ow].clips[_oq];
if (!_ou) return "ERR:Calque non posé."; _om = _ou;
if (Math.abs(Number(_ou.end.ticks) - _oy) > _op / 2) _ou.end = rtT(_oy);
_ou.name = CO_NOM;
for (_oq = 0; _oq < _ov.length; _oq++) if (_ov[_oq].avant && _ov[_oq].on) { _p0 = coEffet(_ov[_oq].noms); if (_p0) coPoseFx(_ou, _ow, _p0); }
if (!coPoseFx(_ou, _ow, _p5[0]) || !coPoseFx(_ou, _ow, _p5[1])) { _ou.remove(false, false); return "ERR:Effets du style non posés."; }
}
var _p8 = null, _p9 = null; for (_or = 0; _or < _ou.components.numItems; _or++) { if (_ou.components[_or].matchName === CO_CDL) _p8 = _ou.components[_or]; if (_ou.components[_or].matchName === CO_LUM) _p9 = _ou.components[_or]; }
if (!_p8 || !_p9) { if (_om) _om.remove(false, false); return "ERR:Effets du style introuvables."; }
for (_oq = 0; _oq < _ol.cdl.length; _oq++) _p8.properties[_oq].setValue(_ol.cdl[_oq], false);
for (_oq = 0; _oq < _ol.lum.length; _oq++) _p9.properties[_ol.lum[_oq][0]].setValue(_ol.lum[_oq][1], false);
for (_oq = 0; _oq < _ov.length; _oq++) {
_p1 = coTrouveFx(_ou, _ov[_oq]); if (!_p1 && !_ov[_oq].on) continue;
if (!_p1) { _p0 = coEffet(_ov[_oq].noms); _or = _p0 ? coPoseFx(_ou, _ow, _p0) : null; if (!_or) { _oz.push(_ov[_oq].k); continue; } } else _or = _p1.k;
coRegleFx(_or, _ov[_oq]);
}
_ou.components[0].properties[0].setValue(_ol.force, true); _ou.name = _ol.nom; if (rtOff(_ou)) _ou.disabled = false;
return "OK:" + Math.round(Number(_ou.end.ticks) / _op) + "/" + Math.round(Number(_ol.fin) / _op) + "/" + _oz.join(",");
} catch (_pa) { try { if (_om) _om.remove(false, false); } catch (_pb) {} return "ERR:" + _pa.toString() + " (ligne " + _pa.line + ")"; }
}
var SFX_NOM = "SFX · ";
function sfxItem(_pc) {
var _pd = app.project.rootItem, _pe = null, _pf, _pg = new File(_pc).fsName; for (_pf = 0; _pf < _pd.children.numItems; _pf++) if (_pd.children[_pf].name === "RED SFX" && _pd.children[_pf].type === 2) _pe = _pd.children[_pf];
if (!_pe) _pe = _pd.createBin("RED SFX");
function _ph() { for (var _pj = _pe.children.numItems - 1; _pj >= 0; _pj--) try { if (new File(_pe.children[_pj].getMediaPath()).fsName === _pg) return _pe.children[_pj]; } catch (_pk) {} return null; }
var _pi = _ph(); if (_pi) return _pi; if (!new File(_pc).exists) return null; app.project.importFiles([_pg], true, _pe, false); return _ph();
}
function sfxTrouve(_pl, _pm, _pn) { if (_pm >= _pl.audioTracks.numTracks) return null; var _po = _pl.audioTracks[_pm].clips; for (var _pp = 0; _pp < _po.numItems; _pp++) if (String(_po[_pp].start.ticks) === String(_pn) && _po[_pp].name.indexOf(SFX_NOM) === 0) return _po[_pp]; return null; }
function sfxPose(_pq) {
var _pr = null;
try {
var _ps = app.project.activeSequence, _pt, _pu; if (!_ps) return "ERR:Ouvre une séquence d'abord."; if (_pq.seq && _pq.seq !== _ps.sequenceID) return "ERR:La séquence a changé.";
var _pv = sfxItem(_pq.f); if (!_pv) return "ERR:Son introuvable : " + _pq.nom;
var _pw = Number(_ps.timebase), _px = RT_TICKS, _py = Number(_pq.cible), _pz = _py - _pq.pic / _pq.v * _px, _q0 = 0; if (_pz < 0) { _q0 = -_pz / _px * _pq.v; _pz = 0; }
_pz = Math.round(_pz / _pw) * _pw; var _q1 = _pz + (_pq.fin - _q0) / _pq.v * _px, _q2 = _pw * 4, _q3 = _pz + (_pq.duree - _q0) * _px; if (_q1 - _pz < _pw * 2) return "ERR:Son trop court à cet endroit.";
var _q4 = _pq.ancien ? sfxTrouve(_ps, _pq.ancien.piste, _pq.ancien.start) : null, _q5 = _q4 ? _pq.ancien.piste : -1; if (_q4) _q4.remove(false, false);
function _q6(_qg) { var _qh = _ps.audioTracks[_qg]; try { if (_qh.isLocked() || _qh.isMuted()) return false; } catch (_qj) {} for (var _qi = 0; _qi < _qh.clips.numItems; _qi++) if (Number(_qh.clips[_qi].start.ticks) < Math.max(_q1, _q3) + _q2 && Number(_qh.clips[_qi].end.ticks) > _pz - _q2) return false; return true; }
var _q7 = _q5 >= 0 && _q6(_q5) ? _q5 : -1; for (_pu = 1; _pu < _ps.audioTracks.numTracks && _q7 < 0; _pu++) if (_q6(_pu)) _q7 = _pu;
app.enableQE(); if (_q7 < 0) { var _q8 = _ps.audioTracks.numTracks; qe.project.getActiveSequence().addTracks(0, 0, 1, 1, _q8); if (_ps.audioTracks.numTracks <= _q8) return "ERR:Ajoute une piste audio libre."; _q7 = _q8; }
_pv.setInPoint(_q0, 4); _pv.setOutPoint(_pq.duree, 4); var _q9 = _ps.audioTracks[_q7]; _q9.overwriteClip(_pv, rtT(_pz));
for (_pt = 0; _pt < _q9.clips.numItems; _pt++) if (Math.abs(Number(_q9.clips[_pt].start.ticks) - _pz) < _pw / 2) _pr = _q9.clips[_pt]; if (!_pr) return "ERR:Son non posé.";
_pr.name = SFX_NOM + _pq.nom; var _qa = 1;
if (Math.abs(_pq.v - 1) > 0.004) {
var _qb = qe.project.getActiveSequence().getAudioTrackAt(_q7), _qc = null; for (_pt = 0; _pt < _qb.numItems; _pt++) { var _qd = _qb.getItemAt(_pt); if (_qd && _qd.type === "Clip" && String(_qd.start.ticks) === String(_pr.start.ticks)) _qc = _qd; }
if (_qc) _qc.setSpeed(_pq.v, "", false, _pq.ton === true, false);
_qa = Number(_pr.getSpeed()) || 1; if (Math.abs(_qa - 1) < 0.004 && _qc) _qa = _pq.v;
}
_pr.end = rtT(Number(_pr.start.ticks) + Math.max(_pw, Math.round((_pq.fin - _q0) / _qa * _px / _pw) * _pw));
var _qe = _py - (Number(_pr.start.ticks) + (_pq.pic - _q0) / _qa * _px); if (!_q0 && Math.abs(_qe) > _pw / 2 && Math.abs(_qe) < _q2) { var _qf = new Time(); _qf.ticks = String(Math.round(_qe / _pw) * _pw); _pr.move(_qf); }
_pr.components[0].properties[1].setValue(Math.pow(10, (Math.min(15, _pq.db) - 15) / 20), true);
return "OK:" + _q7 + "/" + _pr.start.ticks + "/" + Math.round((Number(_pr.start.ticks) + (_pq.pic - _q0) / _qa * _px - _py) / _px * 1000) + "/" + Math.round(_qa * 100);
} catch (_qk) { try { if (_pr) _pr.remove(false, false); } catch (_ql) {} return "ERR:" + _qk.toString() + " (ligne " + _qk.line + ")"; }
}
function sfxEnleve(_qm) {
try {
var _qn = app.project.activeSequence, _qo = 0, _qp, _qq, _qr; if (!_qn) return "ERR:Ouvre une séquence d'abord.";
if (_qm) { for (_qp = 0; _qp < _qm.length; _qp++) { _qr = sfxTrouve(_qn, _qm[_qp][0], _qm[_qp][1]); if (_qr) { _qr.remove(false, false); _qo++; } } return "OK:" + _qo; }
var _qs = Number(_qn.getPlayerPosition().ticks); for (_qq = _qn.audioTracks.numTracks - 1; _qq >= 0 && !_qo; _qq--) for (_qp = 0; _qp < _qn.audioTracks[_qq].clips.numItems; _qp++) { _qr = _qn.audioTracks[_qq].clips[_qp]; if (_qr.name.indexOf(SFX_NOM) === 0 && Number(_qr.start.ticks) <= _qs && Number(_qr.end.ticks) > _qs) { _qr.remove(false, false); _qo++; break; } }
return "OK:" + _qo;
} catch (_qt) { return "ERR:" + _qt.toString(); }
}
var LUM_NOM = "LUMIÈRE ";
function lumEst(_qu) { return _qu.name.indexOf(LUM_NOM) === 0; }
function lumDansPlan(_qv, _qw) {
for (var _qx = _qv.videoTracks.numTracks - 1; _qx >= 0; _qx--) { var _qy = _qv.videoTracks[_qx]; if (_qy.isMuted()) continue; for (var _qz = 0; _qz < _qy.clips.numItems; _qz++) { var _r0 = _qy.clips[_qz]; if (Number(_r0.start.ticks) <= _qw && Number(_r0.end.ticks) > _qw && !lumEst(_r0) && coFilme(_r0)) return { c: _r0, p: _qx }; } }
return null;
}
function lumFiche(_r1, _r2, _r3) { return { p: _r3, s: String(_r2.start.ticks), e: String(_r2.end.ticks), nom: _r2.name }; }
function lumPlan(_r4) {
try {
var _r5 = app.project.activeSequence; if (!_r5) return rtJson({ err: "Ouvre une séquence d'abord." });
var _r6 = Number(_r5.getPlayerPosition().ticks), _r7 = [], _r8, _r9, _ra, _rb = null, _rc = 0, _rd;
for (_r8 = 0; _r8 < _r5.videoTracks.numTracks; _r8++) for (_r9 = 0; _r9 < _r5.videoTracks[_r8].clips.numItems; _r9++) { _ra = _r5.videoTracks[_r8].clips[_r9]; if (!_ra.isSelected()) continue; if (lumEst(_ra)) { _rc++; _rb = { piste: _r8, start: String(_ra.start.ticks), nom: _ra.name }; } else if (_r4 && coFilme(_ra)) _r7.push(lumFiche(_r5, _ra, _r8)); }
if (!_r4) { _rd = lumDansPlan(_r5, _r6); if (_rd) _r7.push(lumFiche(_r5, _rd.c, _rd.p)); }
var _re = ""; try { _re = new File(app.project.path).parent.fsName; } catch (_rf) {}
return rtJson({ id: _r5.sequenceID, w: Number(_r5.frameSizeHorizontal), h: Number(_r5.frameSizeVertical), im: Number(_r5.timebase), fps: RT_TICKS / Number(_r5.timebase), pos: String(_r6), dossier: _re, lum: _rc === 1 ? _rb : null, plans: _r7 });
} catch (_rg) { return rtJson({ err: _rg.toString() + " (ligne " + _rg.line + ")" }); }
}
var lumJpg = true;
function lumPhoto(_rh) {
var _ri = app.project.activeSequence; if (rtSuite(_ri, Number(_ri.getPlayerPosition().ticks), 1, [_rh], "jpg")) return;
if (lumJpg) { try {
var _rj = new File(_rh).fsName, _rk = new File(_rj + ".jpg"), _rl, _rm = new File(_rj), _rn = qe.project.getActiveSequence(); if (_rk.exists) _rk.remove(); _rn.exportFrameJPEG(_rn.CTI.timecode, _rj);
for (_rl = 0; _rl < 8; _rl++) { if (_rk.exists && _rk.length > 0) return; if (_rm.exists && _rm.length > 0 && _rm.rename(_rk.name)) return; $.sleep(40); }
} catch (_ro) {} lumJpg = false; }
rtPhotoPng(_rh);
}
function lumPhotos(_rp, _rq, _rr, _rs, _rt) {
var _ru = app.project.activeSequence, _rv = [], _rw = "OK", _rx, _ry = null, _rz, _s0, _s1;
try {
if (!_ru || _ru.sequenceID !== _rp) return "ERR:La séquence a changé."; var _s2 = coPlan(_rq, _rr); if (!_s2) return "ERR:Le plan a bougé, recommence.";
var _s3 = Number(_ru.timebase), _s4 = Number(_s2.start.ticks), _s5 = _s4 + _rs[0] * _s3, _s6 = _s4 + (_rs[_rs.length - 1] + 1) * _s3; _ry = _ru.getPlayerPosition().ticks;
for (_rz = _rq + 1; _rz < _ru.videoTracks.numTracks; _rz++) for (_s0 = 0; _s0 < _ru.videoTracks[_rz].clips.numItems; _s0++) { _rx = _ru.videoTracks[_rz].clips[_s0]; if (Number(_rx.start.ticks) < _s6 && Number(_rx.end.ticks) > _s5 && !rtOff(_rx) && !coEstBase(_rx)) { _rx.disabled = true; _rv.push(_rx); } }
app.enableQE(); var _s7 = _rs[_rs.length - 1] - _rs[0] + 1, _s8 = []; for (_s0 = 0; _s0 < _s7; _s0++) _s8.push(null); for (_s0 = 0; _s0 < _rs.length; _s0++) _s8[_rs[_s0] - _rs[0]] = _rt + _rs[_s0];
if (_s7 > 3 * _rs.length || !rtSuite(_ru, _s5, _s7, _s8, "jpg")) for (_s0 = 0; _s0 < _rs.length; _s0++) { _ru.setPlayerPosition(String(_s4 + _rs[_s0] * _s3)); lumPhoto(_rt + _rs[_s0]); }
} catch (_s9) { _rw = "ERR:" + _s9.toString(); }
for (_s1 = 0; _s1 < _rv.length; _s1++) try { _rv[_s1].disabled = false; } catch (_sa) {}
if (_ry !== null) try { _ru.setPlayerPosition(String(_ry)); } catch (_sb) {}
return _rw;
}
function lumItem(_sc) {
var _sd = app.project.rootItem, _se = null, _sf, _sg = new File(_sc).fsName; for (_sf = 0; _sf < _sd.children.numItems; _sf++) if (_sd.children[_sf].name === "RED LUMIÈRES" && _sd.children[_sf].type === 2) _se = _sd.children[_sf];
if (!_se) _se = _sd.createBin("RED LUMIÈRES");
function _sh() { for (var _sj = _se.children.numItems - 1; _sj >= 0; _sj--) try { if (new File(_se.children[_sj].getMediaPath()).fsName === _sg) return _se.children[_sj]; } catch (_sk) {} return null; }
var _si = _sh(); if (_si) return _si; if (!new File(_sc).exists) return null; app.project.importFiles([_sg], true, _se, false); return _sh();
}
function lumTrouve(_sl, _sm) { if (!_sm || _sm.piste >= _sl.videoTracks.numTracks) return null; var _sn = _sl.videoTracks[_sm.piste].clips; for (var _so = 0; _so < _sn.numItems; _so++) if (String(_sn[_so].start.ticks) === String(_sm.start) && lumEst(_sn[_so])) return _sn[_so]; return null; }
function lumPose(_sp) {
var _sq = null;
try {
var _sr = app.project.activeSequence, _ss, _st, _su; if (!_sr || _sr.sequenceID !== _sp.id) return "ERR:La séquence a changé."; var _sv = coPlan(_sp.p, _sp.s); if (!_sv) return "ERR:Le plan a bougé, recommence.";
var _sw = lumItem(_sp.f); if (!_sw) return "ERR:Image de lumière introuvable.";
var _sx = Number(_sr.timebase), _sy = Number(_sv.start.ticks), _sz = Number(_sv.end.ticks), _t0 = lumTrouve(_sr, _sp.ancien), _t1 = _t0 ? _sp.ancien.piste : -1; if (_t0) _t0.remove(false, false);
_sw.setInPoint(0, 4); _sw.setOutPoint((_sz - _sy - _sx / 4) / RT_TICKS, 4); var _t2 = _sz;
function _t3(_tc) { var _td = _sr.videoTracks[_tc]; if (_td.isLocked() || _td.isMuted()) return false; for (var _te = 0; _te < _td.clips.numItems; _te++) if (Number(_td.clips[_te].start.ticks) < Math.max(_sz, _t2) - _sx / 2 && Number(_td.clips[_te].end.ticks) > _sy + _sx / 2) return false; return true; }
var _t4 = _t1 > _sp.p && _t3(_t1) ? _t1 : -1; for (_st = _sp.p + 1; _st < _sr.videoTracks.numTracks && _t4 < 0; _st++) if (_t3(_st)) _t4 = _st;
if (_t4 < 0) { app.enableQE(); var _t5 = _sr.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _t5, 0); if (_sr.videoTracks.numTracks <= _t5) return "ERR:Ajoute une piste vidéo libre au-dessus."; _t4 = _t5; }
var _t6 = _sr.videoTracks[_t4]; _t6.overwriteClip(_sw, rtT(_sy)); for (_su = 0; _su < _t6.clips.numItems; _su++) if (Math.abs(Number(_t6.clips[_su].start.ticks) - _sy) < _sx / 2) _sq = _t6.clips[_su]; if (!_sq) return "ERR:Lumière non posée.";
_sq.end = rtT(_sz); if (Math.abs(Number(_sq.end.ticks) - _sz) > _sx) { _sq.remove(false, false); return "ERR:Longueur refusée par Premiere."; }
_sq.name = LUM_NOM + _sp.nom; var _t7 = _sq.components[0], _t8 = _sq.components[1], _t9 = Number(_sq.inPoint.ticks);
_t7.properties[1].setValue(22, false); _t8.properties[1].setValue(_sp.ech, false); _t8.properties[4].setValue(_sp.rot, false);
function _ta(_tf, _tg, _th) { if (_tg.length === 1) { _tf.setValue(_th(_tg[0]), false); return; } _tf.setTimeVarying(true); for (var _ti = 0; _ti < _tg.length; _ti++) { var _tj = new Time(); _tj.ticks = String(Math.round(_t9 + _tg[_ti][0] * _sx)); _tf.addKey(_tj); _tf.setValueAtKey(_tj, _th(_tg[_ti]), _ti === _tg.length - 1); } }
_ta(_t7.properties[0], _sp.V, function (_tk) { return _tk[1]; }); _ta(_t8.properties[0], _sp.P, function (_tl) { return [_tl[1], _tl[2]]; });
try { var _tb = _sr.getSelection(); for (_ss = 0; _tb && _ss < _tb.length; _ss++) _tb[_ss].setSelected(false, false); _sq.setSelected(false, true); } catch (_tm) {}
return "OK:" + _t4 + "/" + _sq.start.ticks;
} catch (_tn) { try { if (_sq) _sq.remove(false, false); } catch (_to) {} return "ERR:" + _tn.toString() + " (ligne " + _tn.line + ")"; }
}
function lumEnleve() {
try {
var _tp = app.project.activeSequence, _tq = 0, _tr, _ts, _tt; if (!_tp) return "ERR:Ouvre une séquence d'abord."; var _tu = Number(_tp.getPlayerPosition().ticks);
for (_tr = _tp.videoTracks.numTracks - 1; _tr >= 0; _tr--) for (_ts = _tp.videoTracks[_tr].clips.numItems - 1; _ts >= 0; _ts--) { _tt = _tp.videoTracks[_tr].clips[_ts]; if (lumEst(_tt) && _tt.isSelected()) { _tt.remove(false, false); _tq++; } }
for (_tr = _tp.videoTracks.numTracks - 1; _tr >= 0 && !_tq; _tr--) for (_ts = 0; _ts < _tp.videoTracks[_tr].clips.numItems; _ts++) { _tt = _tp.videoTracks[_tr].clips[_ts]; if (lumEst(_tt) && Number(_tt.start.ticks) <= _tu && Number(_tt.end.ticks) > _tu) { _tt.remove(false, false); _tq++; break; } }
return "OK:" + _tq;
} catch (_tv) { return "ERR:" + _tv.toString(); }
}
var D3_NOM = "3D · ", D3_FOND = "3D FOND";
function d3Est(_tw) { return _tw.name.indexOf(D3_NOM) === 0 || _tw.name.indexOf(D3_FOND) === 0; }
function d3Sous(_tx) {
var _ty = Number(_tx.getPlayerPosition().ticks), _tz, _u0, _u1, _u2, _u3 = null, _u4 = null;
for (_u2 = 0; _u2 < 2 && !_u3; _u2++) for (_tz = _tx.videoTracks.numTracks - 1; _tz >= 0 && !_u3; _tz--) for (_u0 = 0; _u0 < _tx.videoTracks[_tz].clips.numItems; _u0++) { _u1 = _tx.videoTracks[_tz].clips[_u0]; if (_u1.name.indexOf(D3_NOM) === 0 && (_u2 ? Number(_u1.start.ticks) <= _ty && Number(_u1.end.ticks) > _ty : _u1.isSelected())) { _u3 = { c: _u1, p: _tz }; break; } }
for (_tz = _tx.videoTracks.numTracks - 1, _u2 = null; _tz >= 0 && !_u2; _tz--) for (_u0 = 0; _u0 < _tx.videoTracks[_tz].clips.numItems; _u0++) { _u1 = _tx.videoTracks[_tz].clips[_u0]; if (_u1.name.indexOf(D3_FOND) === 0 && _u1.isSelected()) { _u2 = _u1; break; } }
if (_u2 && !(_u3 && _u3.c.isSelected())) for (_tz = 0; _tz < _tx.videoTracks.numTracks; _tz++) for (_u0 = 0; _u0 < _tx.videoTracks[_tz].clips.numItems; _u0++) { _u1 = _tx.videoTracks[_tz].clips[_u0]; if (_u1.name.indexOf(D3_NOM) === 0 && String(_u1.start.ticks) === String(_u2.start.ticks)) _u3 = { c: _u1, p: _tz }; }
if (!_u3) return null;
var _u5 = [_u3.c], _u6 = /\((\d+)\/(\d+)\)$/.exec(_u3.c.name), _u7 = true, _u8 = _tx.videoTracks[_u3.p].clips, _u9;
while (_u6 && _u7) { _u7 = false; for (_u0 = 0; _u0 < _u8.numItems; _u0++) { _u1 = _u8[_u0]; _u9 = /\((\d+)\/(\d+)\)$/.exec(_u1.name); if (!_u9 || _u9[2] !== _u6[2] || _u1.name.indexOf(D3_NOM) !== 0) continue; if (String(_u1.end.ticks) === String(_u5[0].start.ticks) && Number(_u9[1]) === Number(/\((\d+)\//.exec(_u5[0].name)[1]) - 1) { _u5.unshift(_u1); _u7 = true; } else if (String(_u1.start.ticks) === String(_u5[_u5.length - 1].end.ticks) && Number(_u9[1]) === Number(/\((\d+)\//.exec(_u5[_u5.length - 1].name)[1]) + 1) { _u5.push(_u1); _u7 = true; } } }
for (_tz = _u3.p - 1; _tz >= 0 && !_u4; _tz--) for (_u0 = 0; _u0 < _tx.videoTracks[_tz].clips.numItems; _u0++) { _u1 = _tx.videoTracks[_tz].clips[_u0]; if (_u1.name.indexOf(D3_FOND) === 0 && String(_u1.start.ticks) === String(_u5[0].start.ticks)) { _u4 = { c: _u1, p: _tz }; break; } }
return { o: { c: _u5[0], p: _u3.p }, f: _u4, S: _u5 };
}
function d3Info() {
try {
var _ua = app.project.activeSequence; if (!_ua) return rtJson({ err: "Ouvre une séquence d'abord." }); var _ub = "", _uc = d3Sous(_ua); try { _ub = new File(app.project.path).parent.fsName; } catch (_ud) {}
return rtJson({ id: _ua.sequenceID, w: Number(_ua.frameSizeHorizontal), h: Number(_ua.frameSizeVertical), fps: RT_TICKS / Number(_ua.timebase), dossier: _ub, sur: _uc ? _uc.o.c.name : "", modele: !!rtModele(_ua) });
} catch (_ue) { return rtJson({ err: _ue.toString() + " (ligne " + _ue.line + ")" }); }
}
function d3Suit(_uf) {
try {
var _ug = app.project.activeSequence, _uh, _ui = null, _uj, _uk; if (!_ug) return "NON"; try { _uh = _ug.getSelection(); if (_uh && _uh.length) _ui = _uh[0]; } catch (_ul) {}
_uj = _ug.sequenceID + "|" + _ug.getPlayerPosition().ticks + "|" + (_ui ? _ui.nodeId + "|" + _ui.start.ticks + "|" + _uh.length : ""); if (_uj === _uf) return "=";
_uk = d3Sous(_ug); return rtJson({ cle: _uj, seq: _ug.sequenceID, pos: _ug.getPlayerPosition().seconds, im: Number(_ug.timebase) / RT_TICKS, sur: _uk ? { id: String(_uk.S[0].nodeId), nom: _uk.S[0].name, t0: _uk.S[0].start.seconds, choisi: !!(_ui && d3Est(_ui)) } : null });
} catch (_um) { return "NON"; }
}
function d3Audio(_un, _uo) {
try {
var _up = app.project.activeSequence, _uq = [], _ur = {}, _us, _ut, _uu, _uv, _uw, _ux; for (_us = 0; _us < _up.audioTracks.numTracks; _us++) { if (_up.audioTracks[_us].isMuted()) continue;
for (_ut = 0; _ut < _up.audioTracks[_us].clips.numItems; _ut++) { _uu = _up.audioTracks[_us].clips[_ut]; if (_uu.start.seconds >= _uo || _uu.end.seconds <= _un || rtOff(_uu)) continue; _uv = ""; try { _uv = String(_uu.projectItem.getMediaPath()); } catch (_uy) {} if (!_uv) continue; _uw = _uv + "|" + _uu.start.ticks; if (_ur[_uw]) continue; _ur[_uw] = 1; _ux = 1; try { _ux = Number(_uu.getSpeed()) || 1; } catch (_uz) {} _uq.push({ f: _uv, a: _uu.start.seconds, b: _uu.end.seconds, e: _uu.inPoint.seconds, v: _ux }); } }
return rtJson({ L: _uq });
} catch (_v0) { return "ERR:" + _v0.toString(); }
}
function d3Retire(_v1) { for (var _v2 = _v1.S.length - 1; _v2 >= 0; _v2--) _v1.S[_v2].remove(false, false); if (_v1.f) _v1.f.c.remove(false, false); }
function d3Item(_v3) {
var _v4 = app.project.rootItem, _v5 = null, _v6, _v7 = new File(_v3).fsName; for (_v6 = 0; _v6 < _v4.children.numItems; _v6++) if (_v4.children[_v6].name === "RED 3D" && _v4.children[_v6].type === 2) _v5 = _v4.children[_v6];
if (!_v5) _v5 = _v4.createBin("RED 3D");
function _v8() { for (var _va = _v5.children.numItems - 1; _va >= 0; _va--) try { if (new File(_v5.children[_va].getMediaPath()).fsName === _v7) return _v5.children[_va]; } catch (_vb) {} return null; }
var _v9 = _v8(); if (_v9) return _v9; if (!new File(_v3).exists) return null; app.project.importFiles([_v7], true, _v5, false); return _v8();
}
function d3Vue(_vc) {
var _vd = app.project.activeSequence, _ve = null, _vf = "OK"; if (!_vd) return "ERR:Ouvre une séquence d'abord.";
try {
var _vg = Number(_vd.timebase), _vh = Number(_vd.getPlayerPosition().ticks), _vi, _vj, _vk, _vl = [], _vm, _vn, _vo, _vp;
for (_vi = 0; _vi < _vd.videoTracks.numTracks; _vi++) for (_vj = 0; _vj < _vd.videoTracks[_vi].clips.numItems; _vj++) { _vk = _vd.videoTracks[_vi].clips[_vj]; if (d3Est(_vk) && !rtOff(_vk)) _vl.push([Number(_vk.start.ticks), Number(_vk.end.ticks)]); }
function _vq(_vr) { for (var _vs = 0; _vs < _vl.length; _vs++) if (_vl[_vs][0] <= _vr && _vl[_vs][1] > _vr) return _vl[_vs]; return null; }
for (_vn = 0; _vn < 2; _vn++) { _vm = _vh; _vo = 0; while ((_vp = _vq(_vm)) && _vo++ < 200) _vm = _vn ? _vp[1] : _vp[0] - _vg; if (_vm >= 0 && _vm < Number(_vd.end) && !_vq(_vm)) break; _vm = _vh; }
app.enableQE(); if (_vm !== _vh) { _ve = _vd.getPlayerPosition().ticks; _vd.setPlayerPosition(String(_vm)); }
lumPhoto(_vc);
} catch (_vt) { _vf = "ERR:" + _vt.toString(); }
if (_ve !== null) _vd.setPlayerPosition(_ve);
return _vf;
}
function d3Pistes(_vu, _vv, _vw, _vx) {
var _vy = Number(_vu.timebase), _vz = -1, _w0 = [], _w1, _w2, _w3;
for (_w1 = 0; _w1 < _vu.videoTracks.numTracks; _w1++) for (_w2 = 0; _w2 < _vu.videoTracks[_w1].clips.numItems; _w2++) { _w3 = _vu.videoTracks[_w1].clips[_w2]; if (Number(_w3.start.ticks) < _vw - _vy / 2 && Number(_w3.end.ticks) > _vv + _vy / 2) _vz = _w1; }
for (_w1 = _vz + 1; _w1 < _vu.videoTracks.numTracks && _w0.length < _vx; _w1++) if (!_vu.videoTracks[_w1].isLocked() && !_vu.videoTracks[_w1].isMuted()) _w0.push(_w1);
while (_w0.length < _vx) { app.enableQE(); var _w4 = _vu.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _w4, 0); if (_vu.videoTracks.numTracks <= _w4) return null; _w0.push(_w4); }
return _w0;
}
function d3Scene(_w5) {
var _w6 = null, _w7;
try {
var _w8 = app.project.activeSequence, _w9, _wa; if (!_w8 || _w8.sequenceID !== _w5.id) return "ERR:La séquence a changé."; var _wb = d3Item(_w5.fo); if (!_wb) return "ERR:Fichier de la scène introuvable.";
var _wc = Number(_w8.timebase), _wd = Math.round(Number(_w8.getPlayerPosition().ticks) / _wc) - _w5.avance, _we = _wd * _wc, _wf, _wg, _wh, _wi, _wj;
if (_w5.remplace) { _wa = d3Sous(_w8); if (!_wa) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; _we = Number(_wa.o.c.start.ticks); }
else if (_wd < 0) return "ERR:Il manque " + (-_wd) + " images avant la tête de lecture : décale ton montage, ou choisis « Début ici ».";
if (_wa) d3Retire(_wa);
_wf = _we + _w5.n * _wc; _wg = d3Pistes(_w8, _we, _wf, 1); if (!_wg) return "ERR:Ajoute une piste vidéo libre au-dessus."; _wh = _w8.videoTracks[_wg[0]];
_wb.setInPoint(0, 4); _wb.setOutPoint((_w5.n * _wc - _wc / 4) / RT_TICKS, 4); _wh.overwriteClip(_wb, rtT(_we)); for (_w7 = 0; _w7 < _wh.clips.numItems; _w7++) if (Math.abs(Number(_wh.clips[_w7].start.ticks) - _we) < _wc / 2) _w6 = _wh.clips[_w7];
if (!_w6) return "ERR:Scène non posée."; _w6.end = rtT(_wf); if (Math.abs(Number(_w6.end.ticks) - _wf) > _wc) throw new Error("Longueur refusée par Premiere."); _w6.name = D3_NOM + _w5.nom;
if (_w5.fondu > 0) { _wi = _w6.components[0].properties[0]; _wi.setTimeVarying(true); for (_w7 = 0; _w7 < 2; _w7++) { _wj = new Time(); _wj.ticks = String(Math.round(Number(_w6.inPoint.ticks) + (_w7 ? _w5.n - 1 : Math.max(0, _w5.n - 1 - _w5.fondu)) * _wc)); _wi.addKey(_wj); _wi.setValueAtKey(_wj, _w7 ? 0 : 100, false); } }
try { var _wk = _w8.getSelection(); for (_w9 = 0; _wk && _w9 < _wk.length; _w9++) _wk[_w9].setSelected(false, false); } catch (_wl) {} _w6.components[1].properties[1].setValue(_w5.ech, true);
return "OK:" + _wg[0];
} catch (_wm) { if (_w6) try { _w6.remove(false, false); } catch (_wn) {} return "ERR:" + _wm.toString() + " (ligne " + _wm.line + ")"; }
}
function d3Pose(_wo) {
var _wp = [];
try {
var _wq = app.project.activeSequence, _wr, _ws, _wt; if (!_wq || _wq.sequenceID !== _wo.id) return "ERR:La séquence a changé.";
var _wu, _wv, _ww = _wo.ff ? d3Item(_wo.ff) : (_wo.deco ? rtModele(_wq) : null); for (_wr = 0; _wr < _wo.L.length; _wr++) if (!(_wo.L[_wr].it = d3Item(_wo.L[_wr].fo))) return "ERR:Fichier de l'objet introuvable : " + _wo.L[_wr].nom; if (_wo.ff && !_ww) return "ERR:Fichier du fond introuvable."; if (_wo.deco && !_ww) return "ERR:Calque modèle absent."; if (_wo.deco) rtRepere(_ww);
var _wx = Number(_wq.timebase), _wy = RT_TICKS, _wz = Math.round(Number(_wq.getPlayerPosition().ticks) / _wx) * _wx, _x0 = _wo.n, _x1 = null, _x2 = [], _x3 = [];
if (_wo.remplace) { var _x4 = d3Sous(_wq); if (!_x4) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; _wz = Number(_x4.o.c.start.ticks); try { _x1 = _x4.o.c.components[1].properties[0].isTimeVarying() ? null : _x4.o.c.components[1].properties[0].getValue(); } catch (_xp) {} d3Retire(_x4); }
var _x5 = _wz + _x0 * _wx;
var _x6 = _ww ? 2 : 1; _x2 = d3Pistes(_wq, _wz, _x5, _x6); if (!_x2) return "ERR:Ajoute une piste vidéo libre au-dessus.";
function _x7(_xq, _xr, _xs, _xt, _xu, _xv) {
var _xw = _wz + _xu * _wx, _xx; _xx = _xw + _xv * _wx;
_xq.setInPoint(_xt, 4); _xq.setOutPoint(_xt + (_xv * _wx - _wx / 4) / _wy, 4); var _xy = _wq.videoTracks[_xr], _xz = null, _y0; _xy.overwriteClip(_xq, rtT(_xw)); for (_y0 = 0; _y0 < _xy.clips.numItems; _y0++) if (Math.abs(Number(_xy.clips[_y0].start.ticks) - _xw) < _wx / 2) _xz = _xy.clips[_y0];
if (!_xz) throw new Error("Objet non posé."); _wp.push(_xz); _xz.end = rtT(_xx); if (Math.abs(Number(_xz.end.ticks) - _xx) > _wx) throw new Error("Longueur refusée par Premiere."); _xz.name = _xs; return _xz;
}
function _x8(_y1, _y2, _y3) { var _y4 = coEffet(RT_FX[_y3][1]), _y5 = _y4 ? coPoseFx(_y1, _y2, _y4) : null; if (!_y5 || _y5.matchName !== RT_FX[_y3][0]) { _x3.push(RT_FX[_y3][1][0]); return null; } return _y5; }
function _x9(_y6) { for (var _y7 = 1; _y7 < _wv.length; _y7++) if (Math.abs(_wv[_y7][_y6] - _wv[0][_y6]) > 1e-3) return true; return false; }
function _xa(_y8, _y9, _ya, _yb) {
var _yc = Number(_y9.inPoint.ticks), _yd, _ye, _yf = false; for (_yd = 0; _yd < _ya.length; _yd++) if (_x9(_ya[_yd])) _yf = true; if (!_yf) { _y8.setValue(_yb(_wv[0]), false); return; }
_y8.setTimeVarying(true); for (_yd = 0; _yd < _wv.length; _yd++) { _ye = new Time(); _ye.ticks = String(Math.round(_yc + _wv[_yd][0] * _wx)); _y8.addKey(_ye); _y8.setValueAtKey(_ye, _yb(_wv[_yd]), false); }
}
function _xb(_yg, _yh) { if (!_x9(6) && !(_wv[0][6] > 0)) return; var _yi = _x8(_yg, _yh, "teinte"); if (!_yi) return; _yi.properties[0].setColorValue(255, 255, 255, 255, false); _yi.properties[1].setColorValue(255, 255, 255, 255, false); _xa(_yi.properties[2], _yg, [6], function (_yj) { return _yj[6]; }); }
if (_wo.deco) {
var _xc = _x7(_ww, _x2[0], D3_FOND, RT_REPERE, 0, _x0), _xd;
function _xe(_yk, _yl) { var _ym = Number(_xc.inPoint.ticks), _yn = _wo.deco.K, _yo, _yp; if (_x0 < 3) { _yk.setValue(_yl(1), false); return; } _yk.setTimeVarying(true); for (_yo = 0; _yo < _yn.length; _yo++) { if (_yo && _yo < _yn.length - 1 && _yn[_yo - 1] === _yn[_yo] && _yn[_yo + 1] === _yn[_yo]) continue; _yp = new Time(); _yp.ticks = String(Math.round(_ym + _yo * _wx)); _yk.addKey(_yp); _yk.setValueAtKey(_yp, _yl(_yn[_yo]), false); } }
if (_wo.deco.sombre > 0 && (_xd = _x8(_xc, _x2[0], "niveaux"))) _xe(_xd.properties[3], function (_yq) { return 255 * (1 - _yq * _wo.deco.sombre); });
if (_wo.deco.flou > 0 && (_xd = _x8(_xc, _x2[0], "flou"))) { _xd.properties[2].setValue(true, false); _xe(_xd.properties[0], function (_yr) { return _yr * _wo.deco.flou; }); }
} else if (_ww) { _wv = _wo.K; var _xf = _x7(_ww, _x2[0], D3_FOND, 0, 0, _x0), _xg = _xf.components[1].properties[1], _xh = Number(_xf.inPoint.ticks), _xi, _xj; _xb(_xf, _x2[0]); if (_x0 < 3) _xg.setValue(_wo.echF * 1.04, false); else { _xg.setTimeVarying(true); for (_xi = 0; _xi < 2; _xi++) { _xj = new Time(); _xj.ticks = String(Math.round(_xh + _xi * (_x0 - 1) * _wx)); _xg.addKey(_xj); _xg.setValueAtKey(_xj, _wo.echF * (1.04 + _xi * 0.04 * _x0 * _wx / _wy), false); } } }
var _xk = _x2[_x6 - 1], _xl, _xm;
for (_wu = 0; _wu < _wo.L.length; _wu++) {
_wv = _wo.L[_wu].K; _xl = _x7(_wo.L[_wu].it, _xk, D3_NOM + _wo.L[_wu].nom, _wo.deb || 0, _wo.L[_wu].d, _wo.L[_wu].n); _xl.components[1].properties[1].setValue(_wo.ech, false); if (_x1) try { _xl.components[1].properties[0].setValue(_x1, false); } catch (_ys) {}
if (_wo.plein) { if (_xm = _x8(_xl, _xk, "teinte")) { _xm.properties[0].setColorValue(255, _wo.plein[0], _wo.plein[1], _wo.plein[2], false); _xm.properties[1].setColorValue(255, _wo.plein[0], _wo.plein[1], _wo.plein[2], false); _xm.properties[2].setValue(100, false); } }
else if (_wo.reflet > 0 && (_xm = _x8(_xl, _xk, "teinte"))) { _xm.properties[0].setColorValue(255, 0, 0, 0, false); _xm.properties[1].setColorValue(255, _wo.coul[0], _wo.coul[1], _wo.coul[2], false); _xm.properties[2].setValue(_wo.reflet, false); }
_xb(_xl, _xk);
if (_x9(7) && (_xm = _x8(_xl, _xk, "flou"))) _xa(_xm.properties[0], _xl, [7], function (_yt) { return _yt[7]; });
if (_wo.ombre > 0 && (_xm = _x8(_xl, _xk, "ombre"))) { _xm.properties[0].setColorValue(255, 0, 0, 0, false); _xm.properties[1].setValue(_wo.ombre * 2.55, false); _xm.properties[2].setValue(180 - (_wo.miroir ? -1 : 1) * (_wo.angle || 0), false); _xm.properties[3].setValue(28, false); _xm.properties[4].setValue(60, false); }
if ((_x9(1) || _x9(2) || _x9(3) || _x9(4) || _x9(8) || Math.abs(_wv[0][8] - 1) > 0.001 || Math.abs(_wv[0][3] - 100) > 0.01 || Math.abs(_wv[0][4]) > 0.01 || _wv[0][1] || _wv[0][2] || _wo.miroir) && (_xm = _x8(_xl, _xk, "transfo"))) {
_xm.properties[0].setValue([0.5, 0.5], false); _xm.properties[2].setValue(false, false); _xm.properties[9].setValue(false, false); _xm.properties[10].setValue(200, false);
_xa(_xm.properties[1], _xl, [1, 2], function (_yu) { return [0.5 + _yu[1], 0.5 + _yu[2]]; }); _xa(_xm.properties[3], _xl, [3], function (_yv) { return Math.max(0.01, _yv[3]); }); _xa(_xm.properties[4], _xl, [3, 8], function (_yw) { var _yx = _yw[3] * _yw[8] * (_wo.miroir ? -1 : 1); return Math.abs(_yx) < 0.01 ? 0.01 : _yx; }); _xa(_xm.properties[7], _xl, [4], function (_yy) { return _yy[4]; });
}
if (_x9(5)) _xa(_xl.components[0].properties[0], _xl, [5], function (_yz) { return _yz[5]; });
}
try { var _xn = _wq.getSelection(); for (_wr = 0; _xn && _wr < _xn.length; _wr++) _xn[_wr].setSelected(false, false); } catch (_z0) {} _xl.components[1].properties[1].setValue(_wo.ech, true);
for (_wr = _x3.length - 1; _wr > 0; _wr--) for (_ws = 0; _ws < _wr; _ws++) if (_x3[_ws] === _x3[_wr]) { _x3.splice(_wr, 1); break; } return "OK:" + _xk + "/" + _x3.join(", ");
} catch (_z1) { for (var _xo = 0; _xo < _wp.length; _xo++) try { _wp[_xo].remove(false, false); } catch (_z2) {} return "ERR:" + _z1.toString() + " (ligne " + _z1.line + ")"; }
}
function d3Enleve() {
try { var _z3 = app.project.activeSequence; if (!_z3) return "ERR:Ouvre une séquence d'abord."; var _z4 = d3Sous(_z3); if (!_z4) return "OK:0"; d3Retire(_z4); return "OK:" + _z4.S.length; } catch (_z5) { return "ERR:" + _z5.toString(); }
}
var PO_NOM = "PARTICULES · ", PO_OVE = "OVERLAY · ";
function poEst(_z6) { return _z6.name.indexOf(PO_NOM) === 0 || _z6.name.indexOf(PO_OVE) === 0; }
function poSous(_z7) {
var _z8 = Number(_z7.getPlayerPosition().ticks), _z9 = null, _za, _zb, _zc, _zd, _ze, _zf, _zg = true;
for (_za = 0; _za < 2 && !_z9; _za++) for (_zb = _z7.videoTracks.numTracks - 1; _zb >= 0 && !_z9; _zb--) for (_zc = 0; _zc < _z7.videoTracks[_zb].clips.numItems; _zc++) { _zd = _z7.videoTracks[_zb].clips[_zc]; if (poEst(_zd) && (_za ? Number(_zd.start.ticks) <= _z8 && Number(_zd.end.ticks) > _z8 : _zd.isSelected())) { _z9 = { c: _zd, p: _zb }; break; } }
if (!_z9) return null; _zf = [_z9.c]; _ze = _z7.videoTracks[_z9.p].clips;
while (_zg) { _zg = false; for (_zc = 0; _zc < _ze.numItems; _zc++) { _zd = _ze[_zc]; if (_zd.name !== _z9.c.name || _zd.projectItem.nodeId !== _z9.c.projectItem.nodeId) continue; if (String(_zd.end.ticks) === String(_zf[0].start.ticks)) { _zf.unshift(_zd); _zg = true; } else if (String(_zd.start.ticks) === String(_zf[_zf.length - 1].end.ticks)) { _zf.push(_zd); _zg = true; } } }
return { S: _zf, p: _z9.p };
}
function poIci() {
try { var _zh = app.project.activeSequence, _zi = Number(_zh.getPlayerPosition().ticks), _zj = "OK:", _zk, _zl, _zm; for (_zk = 0; _zk < _zh.videoTracks.numTracks; _zk++) for (_zl = 0; _zl < _zh.videoTracks[_zk].clips.numItems; _zl++) { _zm = _zh.videoTracks[_zk].clips[_zl]; if (Number(_zm.start.ticks) <= _zi && Number(_zm.end.ticks) > _zi && !rtOff(_zm)) { if (lumEst(_zm)) _zj += "L"; else if (poEst(_zm)) _zj += "P"; } } return _zj; } catch (_zn) { return "OK:"; }
}
function poInfo() {
try {
var _zo = app.project.activeSequence, _zp, _zq = ""; if (!_zo) return "NON"; _zp = poSous(_zo); if (!_zp) return "RIEN"; try { _zq = new File(_zp.S[0].projectItem.getMediaPath()).name; } catch (_zr) {}
return rtJson({ nom: _zp.S[0].name, f: decodeURIComponent(_zq), s: String(_zp.S[0].start.ticks), e: String(_zp.S[_zp.S.length - 1].end.ticks), op: Number(_zp.S[0].components[0].properties[0].getValue()) });
} catch (_zs) { return "NON"; }
}
function poItem(_zt, _zu, _zv) {
var _zw = app.project.rootItem, _zx = null, _zy, _zz = new File(_zt).fsName, _100, _101, _102 = _zu ? "RED PARTICULES" : "RED OVERLAYS"; for (_zy = 0; _zy < _zw.children.numItems; _zy++) if (_zw.children[_zy].name === _102 && _zw.children[_zy].type === 2) _zx = _zw.children[_zy];
if (!_zx) _zx = _zw.createBin(_102);
function _103() { for (var _104 = _zx.children.numItems - 1; _104 >= 0; _104--) try { if (new File(_zx.children[_104].getMediaPath()).fsName === _zz) return _zx.children[_104]; } catch (_105) {} return null; }
_100 = _103(); if (_100) return _100; if (!new File(_zt).exists) return null; app.project.importFiles([_zz], true, _zx, !!_zu); _100 = _103(); if (!_100) return null;
if (_zu) { _101 = _100.getFootageInterpretation(); if (Math.abs(_101.frameRate - _zv) > 0.0005) { _101.frameRate = _zv; _100.setFootageInterpretation(_101); } }
try { _100.setScaleToFrameSize(); } catch (_106) {}
return _100;
}
function poPose(_107) {
var _108 = [], _109;
try {
var _10a = app.project.activeSequence, _10b, _10c, _10d, _10e, _10f, _10g, _10h, _10i, _10j, _10k, _10l, _10m; if (!_10a || _10a.sequenceID !== _107.id) return "ERR:La séquence a changé."; _10c = Number(_10a.timebase);
_10k = poItem(_107.f, _107.suite, RT_TICKS / _10c); if (!_10k) return "ERR:Fichier introuvable."; _10d = Number(_107.s); _10e = Number(_107.e);
if (_107.suite) _10g = _107.n; else { try { _10k.clearInPoint(); _10k.clearOutPoint(); } catch (_10o) {} _10g = Math.floor((_10k.getOutPoint().seconds - _10k.getInPoint().seconds) * RT_TICKS / _10c + 0.01); } if (!(_10g > 0)) return "ERR:Durée du fichier illisible.";
if ((_10e - _10d) / _10c / _10g > 60) return "ERR:Trop long à remplir avec ce fichier : choisis un plan plus court.";
if (_107.remplace) { _10b = poSous(_10a); if (!_10b) return "ERR:Mets la tête de lecture sur un calque déjà posé."; _10h = _10b.p; for (_10j = _10b.S.length - 1; _10j >= 0; _10j--) _10b.S[_10j].remove(false, false); }
else { _10h = d3Pistes(_10a, _10d, _10e, 1); if (!_10h) return "ERR:Ajoute une piste vidéo libre au-dessus."; _10h = _10h[0]; }
_10i = _10a.videoTracks[_10h]; try { var _10n = _10a.getSelection(); for (_10j = 0; _10n && _10j < _10n.length; _10j++) _10n[_10j].setSelected(false, false); } catch (_10p) {}
for (_10f = _10d; _10f < _10e - _10c / 2; _10f += _10g * _10c) {
_10l = Math.min(_10e, _10f + _10g * _10c); _10k.setInPoint(0, 4); _10k.setOutPoint((_10l - _10f - _10c / 4) / RT_TICKS, 4); _10i.overwriteClip(_10k, rtT(_10f)); _109 = null; for (_10j = 0; _10j < _10i.clips.numItems; _10j++) if (Math.abs(Number(_10i.clips[_10j].start.ticks) - _10f) < _10c / 2) _109 = _10i.clips[_10j];
if (!_109) throw new Error("Calque non posé."); _108.push(_109); _109.end = rtT(_10l); if (Math.abs(Number(_109.end.ticks) - _10l) > _10c) throw new Error("Longueur refusée par Premiere.");
_109.name = (_107.suite ? PO_NOM : PO_OVE) + _107.nom; _109.components[0].properties[1].setValue(_107.fus, false); _109.components[0].properties[0].setValue(_107.op, false); _109.components[1].properties[1].setValue(_107.ech, _10l >= _10e - _10c / 2);
}
return "OK:" + _10h + "/" + _108.length;
} catch (_10q) { for (_10m = 0; _10m < _108.length; _10m++) try { _108[_10m].remove(false, false); } catch (_10r) {} return "ERR:" + _10q.toString() + " (ligne " + _10q.line + ")"; }
}
function poEnleve() { try { var _10s = app.project.activeSequence, _10t, _10u; if (!_10s) return "ERR:Ouvre une séquence d'abord."; _10t = poSous(_10s); if (!_10t) return "OK:0"; for (_10u = _10t.S.length - 1; _10u >= 0; _10u--) _10t.S[_10u].remove(false, false); return "OK:1"; } catch (_10v) { return "ERR:" + _10v.toString(); } }
function mirInfo() {
try {
var _10w = [], _10x = ""; try { _10x = new File(app.project.path).parent.fsName; } catch (_10z) {}
function _10y(_110) { for (var _111 = 0; _111 < _110.children.numItems; _111++) { var _112 = _110.children[_111]; if (_112.type === 2) _10y(_112); else if (_112.type === 1) try { var _113 = _112.getMediaPath(); if (_113 && _10w.length < 5000) _10w.push(String(_113)); } catch (_114) {} } }
_10y(app.project.rootItem); return rtJson({ dossier: _10x, medias: _10w });
} catch (_115) { return rtJson({ err: _115.toString() }); }
}
function mirImporte(_116) {
try {
var _117 = app.project.rootItem, _118 = null, _119, _11a = {}, _11b = null, _11c = app.project.sequences, _11d = 0; for (_119 = 0; _119 < _11c.numSequences; _119++) _11a[_11c[_119].sequenceID] = 1;
for (_119 = 0; _119 < _117.children.numItems; _119++) if (_117.children[_119].name === "MIROIR" && _117.children[_119].type === 2) _118 = _117.children[_119]; if (!_118) _118 = _117.createBin("MIROIR");
app.project.importFiles([new File(_116).fsName], true, _118, false); _11c = app.project.sequences; for (_119 = 0; _119 < _11c.numSequences; _119++) if (!_11a[_11c[_119].sequenceID]) _11b = _11c[_119];
if (!_11b) return "ERR:Premiere n'a pas créé la séquence."; app.project.openSequence(_11b.sequenceID); var _11e = 0, _11f, _11g;
for (_11f = 0; _11f < _11b.videoTracks.numTracks; _11f++) for (_11g = 0; _11g < _11b.videoTracks[_11f].clips.numItems; _11g++) { _11e++; try { if (_11b.videoTracks[_11f].clips[_11g].projectItem.isOffline()) _11d++; } catch (_11h) {} }
return "OK:" + _11e + "/" + _11d + "/" + _11b.name;
} catch (_11i) { return "ERR:" + _11i.toString() + " (ligne " + _11i.line + ")"; }
}
function macInfos() {
try {
var _11j = app.project.activeSequence, _11k = [], _11l = [], _11m, _11n, _11o, _11p, _11q, _11r, _11s; if (!_11j) return "ERR:Ouvre d'abord une séquence.";
for (_11q = 0; _11q < 2; _11q++) { _11p = _11q ? _11j.audioTracks : _11j.videoTracks; for (_11m = 0; _11m < _11p.numTracks; _11m++) for (_11n = 0; _11n < _11p[_11m].clips.numItems; _11n++) { if (_11k.length >= 1500) break; _11o = _11p[_11m].clips[_11n]; _11k.push([(_11q ? "A" : "V") + (_11m + 1), _11o.name, Math.round(_11o.start.seconds * 1000) / 1000, Math.round(_11o.end.seconds * 1000) / 1000, Math.round(_11o.inPoint.seconds * 1000) / 1000]); } }
try { _11r = _11j.markers.getFirstMarker(); _11s = 0; while (_11r && _11s++ < 300) { _11l.push([Math.round(_11r.start.seconds * 1000) / 1000, _11r.name, _11r.comments]); _11r = _11j.markers.getNextMarker(_11r); } } catch (_11t) {}
return rtJson({ projet: app.project.name, sequence: _11j.name, id: _11j.sequenceID, l: Number(_11j.frameSizeHorizontal), h: Number(_11j.frameSizeVertical), fps: RT_TICKS / Number(_11j.timebase), tete: _11j.getPlayerPosition().seconds, fin: Number(_11j.end) / RT_TICKS, entree: Number(_11j.getInPoint()), sortie: Number(_11j.getOutPoint()), plans: _11k, marqueurs: _11l });
} catch (_11u) { return "ERR:" + _11u.toString() + " (ligne " + _11u.line + ")"; }
}
function macImage(_11v, _11w) {
var _11x = app.project.activeSequence, _11y, _11z = "OK"; if (!_11x) return "ERR:Ouvre d'abord une séquence."; _11y = _11x.getPlayerPosition().ticks;
try { app.enableQE(); if (_11v >= 0) _11x.setPlayerPosition(String(Math.round(_11v * RT_TICKS / Number(_11x.timebase)) * Number(_11x.timebase))); lumPhoto(_11w); } catch (_120) { _11z = "ERR:" + _120.toString(); }
if (_11v >= 0) _11x.setPlayerPosition(_11y);
return _11z;
}
function macVideo(_121, _122, _123) {
var _124 = app.project.activeSequence, _125 = "ERR:Export impossible.", _126 = ["High Quality 720 HD.epr", "YouTube 720p HD.epr", "Vimeo 720p HD.epr", "02 - Match Source - Low bitrate.epr"], _127, _128, _129, _12a = null, _12b, _12c, _12d, _12e; if (!_124) return "ERR:Ouvre d'abord une séquence.";
_12e = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""); _127 = [_12e + "/MediaIO", _12e + "/Contents/MediaIO", _12e.replace(/\/[^\/]*$/, "") + "/MediaIO", _12e.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"];
for (_128 = 0; _128 < _127.length && !_12a; _128++) for (_129 = 0; _129 < _126.length && !_12a; _129++) { _12b = new File(_127[_128] + "/systempresets/4E49434B_48323634/" + _126[_129]); if (_12b.exists) _12a = _12b.fsName; }
if (!_12a) return "ERR:Préréglage d'export introuvable (" + _12e + ")";
_12c = Number(_124.getInPoint()); _12d = Number(_124.getOutPoint());
try { _124.setInPoint(_121); _124.setOutPoint(_122); _12b = new File(_123); _125 = _124.exportAsMediaDirect(_12b.fsName, _12a, 1); _125 = _12b.exists && _12b.length > 1000 ? "OK" : "ERR:Premiere n'a pas exporté le passage : " + _125; } catch (_12f) { _125 = "ERR:" + _12f.toString(); }
try { _124.setInPoint(_12c); _124.setOutPoint(_12d); } catch (_12g) {}
return _125;
}

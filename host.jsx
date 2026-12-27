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
return RT_SUITE[_is] = rtCherche(_iu, _is);
}
function rtCherche(_iy, _iz) {
var _j0, _j1, _j2, _j3, _j4 = _iz === "png" ? "PNG" : "JPEG";
for (_j0 = 0; _j0 < _iy.length; _j0++) try { _j2 = new Folder(_iy[_j0] + "/systempresets"); if (!_j2.exists) continue; _j2 = _j2.getFiles(); for (_j1 = 0; _j1 < _j2.length; _j1++) { if (!(_j2[_j1] instanceof Folder)) continue; _j3 = _j2[_j1].getFiles(_j4 + " Sequence (Match Source)*.epr"); if (_j3.length) return _j3[0].fsName; } } catch (_j5) {}
return null;
}
function rtBilan() {
var _j6 = app.project.activeSequence, _j7 = ["premiere " + app.version, "systeme " + $.os, "chemin " + app.path, "suite " + rtPreset("jpg")];
if (_j6) { _j7.push("petite suite " + rtPetit(_j6)); _j7.push("sequence " + _j6.frameSizeHorizontal + "x" + _j6.frameSizeVertical + " " + Math.round(RT_TICKS / Number(_j6.timebase) * 100) / 100 + " ips, " + _j6.videoTracks.numTracks + " pistes"); }
return _j7.join("\n");
}
function rtSuite(_j8, _j9, _ja, _jb, _jc, _jd) {
var _je = _jd ? rtPetit(_j8) : rtPreset(_jc), _jf = Number(_j8.timebase), _jg, _jh, _ji, _jj, _jk, _jl = true, _jm, _jn; if (!_je) return false;
for (_ji = 0; _ji < _jb.length && !_jg; _ji++) if (_jb[_ji]) _jg = new Folder(_jb[_ji] + "_s");
try {
if (!_jg.exists && !_jg.create()) return false; _jm = Number(_j8.getInPoint()); _jn = Number(_j8.getOutPoint());
try { _j8.setInPoint(_j9 / RT_TICKS); _j8.setOutPoint((_j9 + _ja * _jf) / RT_TICKS); _j8.exportAsMediaDirect(new File(_jg.fsName + "/im." + _jc).fsName, _je, 1); } catch (_jo) { _jl = false; }
try { _j8.setInPoint(_jm); _j8.setOutPoint(_jn); } catch (_jp) {}
_jh = _jg.getFiles("*." + _jc); _jh.sort(function (_jq, _jr) { return parseInt(_jq.name.replace(/\D/g, ""), 10) - parseInt(_jr.name.replace(/\D/g, ""), 10); });
if (_jd && !_jh.length && _je !== rtPreset(_jc)) { for (_ji in RT_SUITE) if (RT_SUITE[_ji] === _je) RT_SUITE[_ji] = null; return rtSuite(_j8, _j9, _ja, _jb, _jc); }
if (_jh.length !== _ja) _jl = false;
for (_jj = 0; _jj < _jh.length; _jj++) {
if (!_jl || !_jb[_jj]) { _jh[_jj].remove(); continue; }
_jk = new File(_jb[_jj] + "." + _jc); if (_jk.exists) _jk.remove(); if (!_jh[_jj].copy(_jk.fsName)) _jl = false; _jh[_jj].remove();
}
_jg.remove(); return _jl;
} catch (_js) { return false; }
}
function rtPhotoPng(_jt) {
var _ju = app.project.activeSequence; if (rtSuite(_ju, Number(_ju.getPlayerPosition().ticks), 1, [_jt], "png")) return;
var _jv = new File(_jt).fsName, _jw = new File(_jv + ".png"), _jx = [_jv, _jv + ".png", _jt], _jy, _jz, _k0, _k1, _k2; if (_jw.exists) _jw.remove(); app.enableQE();
for (_jy = 0; _jy < _jx.length; _jy++) {
try { var _k3 = qe.project.getActiveSequence(); _k3.exportFramePNG(_k3.CTI.timecode, _jx[_jy]); } catch (_k4) { if (_jy === _jx.length - 1) throw _k4; }
for (_jz = 0; _jz < 8; _jz++) {
if (_jw.exists && _jw.length > 0) return;
_k1 = [_jv, _jv + ".png.png"]; for (_k0 = 0; _k0 < 2; _k0++) { _k2 = new File(_k1[_k0]); if (_k2.exists && _k2.length > 0 && _k2.rename(_jw.name)) return; }
$.sleep(60);
}
}
throw new Error("Premiere n'a pas écrit l'image dans " + _jw.parent.fsName);
}
function rtImages(_k5) {
var _k6 = app.project.activeSequence, _k7 = null, _k8 = [];
function _k9() { for (var _ki = 0; _ki < _k8.length; _ki++) _k8[_ki].disabled = false; if (_k7 !== null) _k6.setPlayerPosition(String(_k7)); }
try {
var _ka = eval("(" + rtInfo() + ")"); if (_ka.err) return "ERR:" + _ka.err; if (!_ka.coupe) { if (_ka.sousPiste < 0) return "ERR:pas de plan"; _ka.coupe = _ka.pos; }
for (var _kb = 0; _kb < _k6.videoTracks.numTracks; _kb++) for (var _kc = 0; _kc < _k6.videoTracks[_kb].clips.numItems; _kc++) { var _kd = _k6.videoTracks[_kb].clips[_kc]; if (rtEstRed(_kd) && !_kd.disabled && Math.abs(Number(_kd.start.ticks) - Number(_ka.coupe)) < RT_TICKS * 20) { _kd.disabled = true; _k8.push(_kd); } }
app.enableQE(); _k7 = _k6.getPlayerPosition().ticks;
var _ke = Number(_k6.timebase), _kf = Number(_ka.coupe);
var _kg = [_kf - _ke * Math.max(1, Math.min(Math.round(_ka.fps * .28), _ka.avant - 1)), _kf + _ke * Math.max(0, Math.min(Math.round(_ka.fps * .8), _ka.apres - 2))];
if (_ka.avant < 1) _kg[0] = _kg[1];
for (var _kh = 0; _kh < 2; _kh++) { _k6.setPlayerPosition(String(Math.round(_kg[_kh]))); rtPhotoPng(_k5 + "/red-apercu-" + (_kh ? "b" : "a")); }
_k9();
return "OK";
} catch (_kj) { _k9(); return "ERR:" + _kj.toString(); }
}
var CO_NOM = "COLORI RED", CO_LUM = "AE.ADBE Lumetri", CO_CDL = "AE.ADBE AEASCCDL";
var CO_MARQUE = 37;
var CO_BASE = "COLORI 709";
function coEstBase(_kk) { return _kk.name.indexOf(CO_BASE) === 0 && rtAdj(_kk); }
function coEstStyle(_kl) { return _kl.name.indexOf(CO_NOM) === 0 && rtAdj(_kl); }
function coNotre(_km) {
for (var _kn = 0; _kn < _km.components.numItems; _kn++) { var _ko = _km.components[_kn]; if (_ko.matchName !== CO_LUM) continue; try { if (Math.abs(Number(_ko.properties[113].getValue()) - CO_MARQUE) < 0.01) return _ko; } catch (_kp) {} }
return null;
}
function coPlan(_kq, _kr) { var _ks = app.project.activeSequence.videoTracks[_kq]; if (!_ks) return null; for (var _kt = 0; _kt < _ks.clips.numItems; _kt++) if (String(_ks.clips[_kt].start.ticks) === String(_kr)) return _ks.clips[_kt]; return null; }
function coQe(_ku, _kv) { app.enableQE(); var _kw = qe.project.getActiveSequence().getVideoTrackAt(_ku); for (var _kx = 0; _kx < _kw.numItems; _kx++) { var _ky = _kw.getItemAt(_kx); if (_ky && _ky.type === "Clip" && String(_ky.start.ticks) === String(_kv)) return _ky; } return null; }
function coEffet(_kz) { app.enableQE(); var _l0 = qe.project.getVideoEffectList(), _l1, _l2; for (_l2 = 0; _l2 < _kz.length; _l2++) for (_l1 = 0; _l1 < _l0.length; _l1++) if ((typeof _l0[_l1] === "string" ? _l0[_l1] : _l0[_l1].name) === _kz[_l2]) return _kz[_l2]; return null; }
function coFilme(_l3) {
if (rtAdj(_l3) || rtOff(_l3) || rtEstRed(_l3) || lumEst(_l3) || poEst(_l3)) return false;
try { var _l4 = _l3.projectItem; if (!_l4) return false; return _l4.isSequence() || _l4.getMediaPath() !== ""; } catch (_l5) { return false; }
}
function coListe(_l6) {
try {
var _l7 = app.project.activeSequence; if (!_l7) return rtJson({ err: "Ouvre une séquence d'abord." });
var _l8 = [], _l9, _la, _lb = 0, _lc = null, _ld = null;
for (_l9 = 0; _l9 < _l7.videoTracks.numTracks; _l9++) {
var _le = _l7.videoTracks[_l9];
for (_la = 0; _la < _le.clips.numItems; _la++) {
var _lf = _le.clips[_la]; if (coEstStyle(_lf)) { _lc = _lf.name; continue; } if (coEstBase(_lf)) { _ld = Math.round(_lf.components[0].properties[0].getValue()); continue; }
if (!coFilme(_lf)) continue; if (Number(_lf.end.ticks) > _lb) _lb = Number(_lf.end.ticks);
if (_le.isMuted() || _le.isLocked() || (_l6 && !_lf.isSelected())) continue;
_l8.push({ p: _l9, s: String(_lf.start.ticks), e: String(_lf.end.ticks), nom: _lf.name, m: _lf.projectItem.nodeId, fait: coNotre(_lf) ? true : false });
}
}
_l8.sort(function (_lg, _lh) { return Number(_lg.s) - Number(_lh.s) || _lg.p - _lh.p; });
return rtJson({ id: _l7.sequenceID, nom: _l7.name, w: Number(_l7.frameSizeHorizontal), h: Number(_l7.frameSizeVertical), pos: String(_l7.getPlayerPosition().ticks), fin: String(_lb), style: _lc, base: _ld, modele: rtModele(_l7) ? true : false, plans: _l8 });
} catch (_li) { return rtJson({ err: _li.toString() + " (ligne " + _li.line + ")" }); }
}
function coEcrit(_lj, _lk, _ll, _lm) {
var _ln = coNotre(_lj), _lo;
if (!_ln) {
var _lp = _lj.components.numItems, _lq = coEffet(["Couleur Lumetri", "Lumetri Color"]), _lr = coQe(_lk, _ll);
if (!_lq || !_lr) return "ERR:Effet Couleur Lumetri introuvable.";
_lr.addVideoEffect(qe.project.getVideoEffectByName(_lq));
if (_lj.components.numItems !== _lp + 1 || _lj.components[2].matchName !== CO_LUM) return "ERR:Effet non posé.";
_ln = _lj.components[2]; _ln.properties[113].setValue(CO_MARQUE, false);
if (!coNotre(_lj)) return "ERR:Effet non reconnu.";
}
for (_lo = 0; _lo < _lm.length; _lo++) _ln.properties[_lm[_lo][0]].setValue(_lm[_lo][1], false);
return "OK";
}
function coRegle(_ls, _lt, _lu, _lv) {
try { var _lw = app.project.activeSequence; if (!_lw || _lw.sequenceID !== _ls) return "ERR:La séquence a changé."; var _lx = coPlan(_lt, _lu); if (!_lx) return "ERR:Plan introuvable."; return coEcrit(_lx, _lt, _lu, _lv); } catch (_ly) { return "ERR:" + _ly.toString(); }
}
function coRendu(_lz, _m0, _m1, _m2, _m3) {
var _m4 = app.project.activeSequence, _m5 = [], _m6 = "OK";
try {
if (!_m4 || _m4.sequenceID !== _lz) return "ERR:La séquence a changé."; var _m7 = coPlan(_m0, _m1); if (!_m7) return "ERR:Plan introuvable.";
if (_m2) { _m6 = coEcrit(_m7, _m0, _m1, _m2); if (_m6 !== "OK") return _m6; }
var _m8 = Number(_m4.timebase), _m9 = Number(_m7.start.ticks) + Math.floor((Number(_m7.end.ticks) - Number(_m7.start.ticks)) / _m8 / 2) * _m8;
for (var _ma = _m0 + 1; _ma < _m4.videoTracks.numTracks; _ma++) for (var _mb = 0; _mb < _m4.videoTracks[_ma].clips.numItems; _mb++) { var _mc = _m4.videoTracks[_ma].clips[_mb]; if (Number(_mc.start.ticks) <= _m9 && Number(_mc.end.ticks) > _m9 && !rtOff(_mc) && !coEstBase(_mc)) { _mc.disabled = true; _m5.push(_mc); } }
app.enableQE(); _m4.setPlayerPosition(String(_m9)); rtPhotoPng(_m3);
} catch (_me) { _m6 = "ERR:" + _me.toString(); }
for (var _md = 0; _md < _m5.length; _md++) try { _m5[_md].disabled = false; } catch (_mf) {}
return _m6;
}
function coImage(_mg) {
var _mh = app.project.activeSequence, _mi = [], _mj = "OK", _mk, _ml; if (!_mh) return "ERR:Ouvre une séquence d'abord.";
try {
for (_mk = 0; _mk < _mh.videoTracks.numTracks; _mk++) for (_ml = 0; _ml < _mh.videoTracks[_mk].clips.numItems; _ml++) { var _mm = _mh.videoTracks[_mk].clips[_ml]; if (coEstStyle(_mm) && !rtOff(_mm)) { _mm.disabled = true; _mi.push(_mm); } }
rtPhotoPng(_mg);
} catch (_mn) { _mj = "ERR:" + _mn.toString(); }
for (_ml = 0; _ml < _mi.length; _ml++) try { _mi[_ml].disabled = false; } catch (_mo) {}
return _mj;
}
function coPos() { try { var _mp = app.project.activeSequence; return _mp ? "OK:" + _mp.sequenceID + "|" + _mp.getPlayerPosition().ticks : "NON"; } catch (_mq) { return "NON"; } }
function coVue(_mr) { try { var _ms = app.project.activeSequence; if (!_ms) return "NON"; app.enableQE(); lumPhoto(_mr); var _mt = coTrouveStyle(_ms); return "OK:" + (_mt && !rtOff(_mt.c) ? 1 : 0); } catch (_mu) { return "ERR:" + _mu.toString(); } }
function coVa(_mv) { try { app.project.activeSequence.setPlayerPosition(String(_mv)); return "OK"; } catch (_mw) { return "ERR:" + _mw.toString(); } }
function coEnleve(_mx) {
try {
var _my = app.project.activeSequence, _mz = 0, _n0 = 0, _n1, _n2, _n3; if (!_my) return "ERR:Ouvre une séquence d'abord.";
for (_n1 = 0; _n1 < _my.videoTracks.numTracks; _n1++) for (_n2 = 0; _n2 < _my.videoTracks[_n1].clips.numItems; _n2++) {
var _n4 = _my.videoTracks[_n1].clips[_n2], _n5; if (rtAdj(_n4) || (_mx && !_n4.isSelected())) continue; _n5 = coNotre(_n4); if (!_n5) continue;
var _n6 = -1; for (_n3 = 0; _n3 < _n4.components.numItems; _n3++) if (_n4.components[_n3].matchName === CO_LUM) { _n6++; var _n7 = _n4.components[_n3]; if (Math.abs(Number(_n7.properties[113].getValue()) - CO_MARQUE) < 0.01) break; }
var _n8 = coQe(_n1, _n4.start.ticks), _n9 = -1, _na = _n4.components.numItems;
for (_n3 = 0; _n8 && _n3 < _n8.numComponents; _n3++) { var _nb = _n8.getComponentAt(_n3); if (_nb && /Lumetri/.test(String(_nb.name))) { _n9++; if (_n9 === _n6) { try { _nb.remove(); } catch (_nd) {} break; } } }
if (_n4.components.numItems < _na && !coNotre(_n4)) { _mz++; continue; }
_n5 = coNotre(_n4); if (_n5) { var _nc = [14, 15, 19, 20, 21, 22, 24]; for (_n3 = 0; _n3 < _nc.length; _n3++) _n5.properties[_nc[_n3]].setValue(0, false); _n0++; }
}
return "OK:" + _mz + "/" + _n0;
} catch (_ne) { return "ERR:" + _ne.toString() + " (ligne " + _ne.line + ")"; }
}
function coVoir(_nf) {
try { var _ng = app.project.activeSequence, _nh = 0; for (var _ni = 0; _ni < _ng.videoTracks.numTracks; _ni++) for (var _nj = 0; _nj < _ng.videoTracks[_ni].clips.numItems; _nj++) { var _nk = _ng.videoTracks[_ni].clips[_nj]; if (coEstStyle(_nk)) { _nk.disabled = !_nf; _nh++; } } return "OK:" + _nh; } catch (_nl) { return "ERR:" + _nl.toString(); }
}
function coLutCherche() { try { var _nm = [Folder.myDocuments.fsName + "/LUT RED", Folder.desktop.fsName + "/Ressources/LUT conversion panasonic"], _nn, _no; for (_nn = 0; _nn < _nm.length; _nn++) { var _np = new Folder(_nm[_nn]).getFiles("*.cube"), _nq = null; for (_no = 0; _np && _no < _np.length; _no++) if (!/^\._/.test(_np[_no].name) && /v-?709/i.test(decodeURI(_np[_no].name)) && !_nq) _nq = _np[_no]; if (_nq) return "OK:" + _nq.fsName; } return "OK:"; } catch (_nr) { return "OK:"; } }
function coBaseModele(_ns) { var _nt = rtDossier(false); if (!_nt) return null; for (var _nu = 0; _nu < _nt.children.numItems; _nu++) if (_nt.children[_nu].name === _ns) return _nt.children[_nu]; return null; }
function coBasePret(_nv) { return coBaseModele(_nv) ? "OK:1" : "OK:0"; }
function coBaseImport(_nw, _nx) {
var _ny = app.project.activeSequence.sequenceID;
try {
var _nz = rtDossier(true); app.project.importFiles([_nw], true, _nz, false);
function _o0(_o3) { for (var _o4 = _o3.children.numItems - 1; _o4 >= 0; _o4--) { var _o5 = _o3.children[_o4]; if (_o5.type === 2) _o0(_o5); else if (_o5.isSequence() && _o5.name === "RED_TMP") { for (var _o6 = app.project.sequences.numSequences - 1; _o6 >= 0; _o6--) if (app.project.sequences[_o6].projectItem.nodeId === _o5.nodeId) { app.project.deleteSequence(app.project.sequences[_o6]); break; } } else if (_o5.name === _nx && _o3 !== _nz) _o5.moveBin(_nz); } }
_o0(_nz); var _o1 = app.project.rootItem; for (var _o2 = _o1.children.numItems - 1; _o2 >= 0; _o2--) if (_o1.children[_o2].name === _nx) _o1.children[_o2].moveBin(_nz);
rtRetour(_ny); return coBaseModele(_nx) ? "OK" : "ERR:Calque 709 introuvable après import.";
} catch (_o7) { rtRetour(_ny); return "ERR:" + _o7.toString() + " (ligne " + _o7.line + ")"; }
}
function coTrouveBase(_o8) { for (var _o9 = 0; _o9 < _o8.videoTracks.numTracks; _o9++) for (var _oa = 0; _oa < _o8.videoTracks[_o9].clips.numItems; _oa++) if (coEstBase(_o8.videoTracks[_o9].clips[_oa])) return { c: _o8.videoTracks[_o9].clips[_oa], p: _o9 }; return null; }
function coBase(_ob) {
var _oc = null;
try {
var _od = app.project.activeSequence, _oe, _of, _og; if (!_od || _od.sequenceID !== _ob.id) return "ERR:La séquence a changé."; var _oh = coTrouveBase(_od), _oi = _oh ? _oh.c : null, _oj = Number(_od.timebase), _ok = Number(_ob.fin), _ol = _oh ? _oh.p : -1;
if (_ob.nom && (!_oi || _oi.projectItem.name !== _ob.nom)) {
var _om = coBaseModele(_ob.nom), _on = -1; if (!_om) return "ERR:Calque 709 absent."; if (!(_ok > 0)) return "ERR:La séquence est vide.";
if (_oi) { _oi.remove(false, false); _oi = null; }
else {
for (_of = 0; _of < _od.videoTracks.numTracks; _of++) for (_oe = 0; _oe < _od.videoTracks[_of].clips.numItems; _oe++) { _og = _od.videoTracks[_of].clips[_oe]; if (coFilme(_og) && !/\.(png|psd|ai|tif|tiff|jpg|jpeg|gif|mogrt)$/i.test(_og.projectItem.getMediaPath())) _on = _of; }
if (_on < 0) return "ERR:Aucun plan filmé dans cette séquence."; _ol = _on + 1;
if (_ol >= _od.videoTracks.numTracks || _od.videoTracks[_ol].clips.numItems || _od.videoTracks[_ol].isLocked() || _od.videoTracks[_ol].isMuted()) { var _oo = _od.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _ol, 0); if (_od.videoTracks.numTracks <= _oo || _od.videoTracks[_ol].clips.numItems) return "ERR:Libère la piste vidéo juste au-dessus de tes plans."; }
}
_om.setInPoint(0, 4); _om.setOutPoint(_ok / RT_TICKS, 4); _od.videoTracks[_ol].overwriteClip(_om, rtT(0)); for (_oe = 0; _oe < _od.videoTracks[_ol].clips.numItems; _oe++) if (_od.videoTracks[_ol].clips[_oe].projectItem.name === _ob.nom) _oi = _od.videoTracks[_ol].clips[_oe]; if (!_oi) return "ERR:Calque non posé."; _oc = _oi; _oi.name = CO_BASE + " " + _ob.lut;
}
if (!_oi) return "ERR:Pose d'abord la base 709."; if (_ok > 0 && Math.abs(Number(_oi.end.ticks) - _ok) > _oj / 2) _oi.end = rtT(_ok);
_oi.components[0].properties[0].setValue(_ob.dose, true); if (rtOff(_oi)) _oi.disabled = false; return "OK:" + (_oc ? 1 : 0);
} catch (_op) { try { if (_oc) _oc.remove(false, false); } catch (_oq) {} return "ERR:" + _op.toString() + " (ligne " + _op.line + ")"; }
}
function coBaseEnleve() { try { var _or = app.project.activeSequence, _os = 0, _ot; while (_os < 20 && (_ot = coTrouveBase(_or))) { _ot.c.remove(false, false); _os++; } return "OK:" + _os; } catch (_ou) { return "ERR:" + _ou.toString(); } }
function coTrouveStyle(_ov) { for (var _ow = _ov.videoTracks.numTracks - 1; _ow >= 0; _ow--) for (var _ox = 0; _ox < _ov.videoTracks[_ow].clips.numItems; _ox++) if (coEstStyle(_ov.videoTracks[_ow].clips[_ox])) return { c: _ov.videoTracks[_ow].clips[_ox], p: _ow }; return null; }
function coStyleEnleve() { try { var _oy = app.project.activeSequence, _oz = 0, _p0; while (_oz < 20 && (_p0 = coTrouveStyle(_oy))) { _p0.c.remove(false, false); _oz++; } return "OK:" + _oz; } catch (_p1) { return "ERR:" + _p1.toString(); } }
function coTrouveFx(_p2, _p3) {
for (var _p4 = 0; _p4 < _p2.components.numItems; _p4++) { var _p5 = _p2.components[_p4]; if (_p5.matchName !== _p3.m) continue; if (!_p3.sel || Math.abs(Number(_p5.properties[_p3.sel[0]].getValue()) - _p3.sel[1]) < 1) return { k: _p5, i: _p4 }; }
return null;
}
function coPoseFx(_p6, _p7, _p8) {
var _p9 = _p6.components.numItems, _pa = coQe(_p7, _p6.start.ticks); if (!_pa) return null; _pa.addVideoEffect(qe.project.getVideoEffectByName(_p8)); return _p6.components.numItems === _p9 + 1 ? _p6.components[2] : null;
}
function coRegleFx(_pb, _pc) { var _pd; if (_pc.coul) _pb.properties[_pc.coul[0]].setColorValue(255, _pc.coul[1], _pc.coul[2], _pc.coul[3], false); for (_pd = 0; _pd < _pc.v.length; _pd++) _pb.properties[_pc.v[_pd][0]].setValue(_pc.v[_pd][1], false); }
function coStyle(_pe) {
var _pf = null, _pg = null;
try {
var _ph = app.project.activeSequence, _pi, _pj, _pk, _pl; if (!_ph || _ph.sequenceID !== _pe.id) return "ERR:La séquence a changé.";
_pi = Number(_ph.timebase); var _pm = coTrouveStyle(_ph), _pn = _pm ? _pm.c : null, _po = _pe.fx || [], _pp = _pm ? _pm.p : -1, _pq = 0, _pr = Number(_pe.fin), _ps = [], _pt, _pu;
if (_pn) {
var _pv = 1e9, _pw = false;
for (_pj = 0; _pj < _po.length; _pj++) { _pu = coTrouveFx(_pn, _po[_pj]); if (_pu) { if (_pu.i > _pv) _pw = true; _pv = _pu.i; } }
for (_pj = 0; _pj < _po.length; _pj++) if (_po[_pj].on && !coTrouveFx(_pn, _po[_pj])) { if (_po[_pj].avant) _pw = true; for (_pk = _pj + 1; _pk < _po.length; _pk++) if (coTrouveFx(_pn, _po[_pk])) _pw = true; }
if (_pw) { _pg = { d: Number(_pn.start.ticks), f: Number(_pn.end.ticks) }; if (_ph.videoTracks[_pp].isLocked()) return "ERR:La piste du style est verrouillée."; }
}
if (!_pn || _pg) {
var _px = rtModele(_ph), _py = [coEffet(["ASC CDL"]), coEffet(["Couleur Lumetri", "Lumetri Color"])], _pz = -1;
if (!_px) return "ERR:Calque modèle absent."; if (!_py[0] || !_py[1]) return "ERR:Effet couleur introuvable dans ce Premiere."; if (!(_pr > 0)) return "ERR:La séquence est vide.";
if (_pg) { _pq = _pg.d; _pr = _pg.f; _pn.remove(false, false); }
else {
for (_pl = 0; _pl < _ph.videoTracks.numTracks; _pl++) if (_ph.videoTracks[_pl].clips.numItems) _pz = _pl;
for (_pl = _pz + 1; _pl < _ph.videoTracks.numTracks && _pp < 0; _pl++) if (!_ph.videoTracks[_pl].isLocked() && !_ph.videoTracks[_pl].isMuted()) _pp = _pl;
if (_pp < 0) { var _q0 = _ph.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _q0, 0); if (_ph.videoTracks.numTracks <= _q0) return "ERR:Ajoute une piste vidéo en haut."; _pp = _q0; }
}
_px.setInPoint(0, 4); _px.setOutPoint((_pr - _pq) / RT_TICKS, 4); _ph.videoTracks[_pp].overwriteClip(_px, rtT(_pq)); _pn = null;
for (_pj = 0; _pj < _ph.videoTracks[_pp].clips.numItems; _pj++) if (Math.abs(Number(_ph.videoTracks[_pp].clips[_pj].start.ticks) - _pq) < _pi / 2) _pn = _ph.videoTracks[_pp].clips[_pj];
if (!_pn) return "ERR:Calque non posé."; _pf = _pn;
if (Math.abs(Number(_pn.end.ticks) - _pr) > _pi / 2) _pn.end = rtT(_pr);
_pn.name = CO_NOM;
for (_pj = 0; _pj < _po.length; _pj++) if (_po[_pj].avant && _po[_pj].on) { _pt = coEffet(_po[_pj].noms); if (_pt) coPoseFx(_pn, _pp, _pt); }
if (!coPoseFx(_pn, _pp, _py[0]) || !coPoseFx(_pn, _pp, _py[1])) { _pn.remove(false, false); return "ERR:Effets du style non posés."; }
}
var _q1 = null, _q2 = null; for (_pk = 0; _pk < _pn.components.numItems; _pk++) { if (_pn.components[_pk].matchName === CO_CDL) _q1 = _pn.components[_pk]; if (_pn.components[_pk].matchName === CO_LUM) _q2 = _pn.components[_pk]; }
if (!_q1 || !_q2) { if (_pf) _pf.remove(false, false); return "ERR:Effets du style introuvables."; }
for (_pj = 0; _pj < _pe.cdl.length; _pj++) _q1.properties[_pj].setValue(_pe.cdl[_pj], false);
for (_pj = 0; _pj < _pe.lum.length; _pj++) _q2.properties[_pe.lum[_pj][0]].setValue(_pe.lum[_pj][1], false);
for (_pj = 0; _pj < _po.length; _pj++) {
_pu = coTrouveFx(_pn, _po[_pj]); if (!_pu && !_po[_pj].on) continue;
if (!_pu) { _pt = coEffet(_po[_pj].noms); _pk = _pt ? coPoseFx(_pn, _pp, _pt) : null; if (!_pk) { _ps.push(_po[_pj].k); continue; } } else _pk = _pu.k;
coRegleFx(_pk, _po[_pj]);
}
_pn.components[0].properties[0].setValue(_pe.force, true); _pn.name = _pe.nom; if (rtOff(_pn)) _pn.disabled = false;
return "OK:" + Math.round(Number(_pn.end.ticks) / _pi) + "/" + Math.round(Number(_pe.fin) / _pi) + "/" + _ps.join(",");
} catch (_q3) { try { if (_pf) _pf.remove(false, false); } catch (_q4) {} return "ERR:" + _q3.toString() + " (ligne " + _q3.line + ")"; }
}
var SFX_NOM = "SFX · ";
function sfxItem(_q5) {
var _q6 = app.project.rootItem, _q7 = null, _q8, _q9 = new File(_q5).fsName; for (_q8 = 0; _q8 < _q6.children.numItems; _q8++) if (_q6.children[_q8].name === "RED SFX" && _q6.children[_q8].type === 2) _q7 = _q6.children[_q8];
if (!_q7) _q7 = _q6.createBin("RED SFX");
function _qa() { for (var _qc = _q7.children.numItems - 1; _qc >= 0; _qc--) try { if (new File(_q7.children[_qc].getMediaPath()).fsName === _q9) return _q7.children[_qc]; } catch (_qd) {} return null; }
var _qb = _qa(); if (_qb) return _qb; if (!new File(_q5).exists) return null; app.project.importFiles([_q9], true, _q7, false); return _qa();
}
function sfxTrouve(_qe, _qf, _qg) { if (_qf >= _qe.audioTracks.numTracks) return null; var _qh = _qe.audioTracks[_qf].clips; for (var _qi = 0; _qi < _qh.numItems; _qi++) if (String(_qh[_qi].start.ticks) === String(_qg) && _qh[_qi].name.indexOf(SFX_NOM) === 0) return _qh[_qi]; return null; }
function sfxPose(_qj) {
var _qk = null;
try {
var _ql = app.project.activeSequence, _qm, _qn; if (!_ql) return "ERR:Ouvre une séquence d'abord."; if (_qj.seq && _qj.seq !== _ql.sequenceID) return "ERR:La séquence a changé.";
var _qo = sfxItem(_qj.f); if (!_qo) return "ERR:Son introuvable : " + _qj.nom;
var _qp = Number(_ql.timebase), _qq = RT_TICKS, _qr = Number(_qj.cible), _qs = _qr - _qj.pic / _qj.v * _qq, _qt = 0; if (_qs < 0) { _qt = -_qs / _qq * _qj.v; _qs = 0; }
_qs = Math.round(_qs / _qp) * _qp; var _qu = _qs + (_qj.fin - _qt) / _qj.v * _qq, _qv = _qp * 4, _qw = _qs + (_qj.duree - _qt) * _qq; if (_qu - _qs < _qp * 2) return "ERR:Son trop court à cet endroit.";
var _qx = _qj.ancien ? sfxTrouve(_ql, _qj.ancien.piste, _qj.ancien.start) : null, _qy = _qx ? _qj.ancien.piste : -1; if (_qx) _qx.remove(false, false);
function _qz(_r9) { var _ra = _ql.audioTracks[_r9]; try { if (_ra.isLocked() || _ra.isMuted()) return false; } catch (_rc) {} for (var _rb = 0; _rb < _ra.clips.numItems; _rb++) if (Number(_ra.clips[_rb].start.ticks) < Math.max(_qu, _qw) + _qv && Number(_ra.clips[_rb].end.ticks) > _qs - _qv) return false; return true; }
var _r0 = _qy >= 0 && _qz(_qy) ? _qy : -1; for (_qn = 1; _qn < _ql.audioTracks.numTracks && _r0 < 0; _qn++) if (_qz(_qn)) _r0 = _qn;
app.enableQE(); if (_r0 < 0) { var _r1 = _ql.audioTracks.numTracks; qe.project.getActiveSequence().addTracks(0, 0, 1, 1, _r1); if (_ql.audioTracks.numTracks <= _r1) return "ERR:Ajoute une piste audio libre."; _r0 = _r1; }
_qo.setInPoint(_qt, 4); _qo.setOutPoint(_qj.duree, 4); var _r2 = _ql.audioTracks[_r0]; _r2.overwriteClip(_qo, rtT(_qs));
for (_qm = 0; _qm < _r2.clips.numItems; _qm++) if (Math.abs(Number(_r2.clips[_qm].start.ticks) - _qs) < _qp / 2) _qk = _r2.clips[_qm]; if (!_qk) return "ERR:Son non posé.";
_qk.name = SFX_NOM + _qj.nom; var _r3 = 1;
if (Math.abs(_qj.v - 1) > 0.004) {
var _r4 = qe.project.getActiveSequence().getAudioTrackAt(_r0), _r5 = null; for (_qm = 0; _qm < _r4.numItems; _qm++) { var _r6 = _r4.getItemAt(_qm); if (_r6 && _r6.type === "Clip" && String(_r6.start.ticks) === String(_qk.start.ticks)) _r5 = _r6; }
if (_r5) _r5.setSpeed(_qj.v, "", false, _qj.ton === true, false);
_r3 = Number(_qk.getSpeed()) || 1; if (Math.abs(_r3 - 1) < 0.004 && _r5) _r3 = _qj.v;
}
_qk.end = rtT(Number(_qk.start.ticks) + Math.max(_qp, Math.round((_qj.fin - _qt) / _r3 * _qq / _qp) * _qp));
var _r7 = _qr - (Number(_qk.start.ticks) + (_qj.pic - _qt) / _r3 * _qq); if (!_qt && Math.abs(_r7) > _qp / 2 && Math.abs(_r7) < _qv) { var _r8 = new Time(); _r8.ticks = String(Math.round(_r7 / _qp) * _qp); _qk.move(_r8); }
_qk.components[0].properties[1].setValue(Math.pow(10, (Math.min(15, _qj.db) - 15) / 20), true);
return "OK:" + _r0 + "/" + _qk.start.ticks + "/" + Math.round((Number(_qk.start.ticks) + (_qj.pic - _qt) / _r3 * _qq - _qr) / _qq * 1000) + "/" + Math.round(_r3 * 100);
} catch (_rd) { try { if (_qk) _qk.remove(false, false); } catch (_re) {} return "ERR:" + _rd.toString() + " (ligne " + _rd.line + ")"; }
}
function sfxEnleve(_rf) {
try {
var _rg = app.project.activeSequence, _rh = 0, _ri, _rj, _rk; if (!_rg) return "ERR:Ouvre une séquence d'abord.";
if (_rf) { for (_ri = 0; _ri < _rf.length; _ri++) { _rk = sfxTrouve(_rg, _rf[_ri][0], _rf[_ri][1]); if (_rk) { _rk.remove(false, false); _rh++; } } return "OK:" + _rh; }
var _rl = Number(_rg.getPlayerPosition().ticks); for (_rj = _rg.audioTracks.numTracks - 1; _rj >= 0 && !_rh; _rj--) for (_ri = 0; _ri < _rg.audioTracks[_rj].clips.numItems; _ri++) { _rk = _rg.audioTracks[_rj].clips[_ri]; if (_rk.name.indexOf(SFX_NOM) === 0 && Number(_rk.start.ticks) <= _rl && Number(_rk.end.ticks) > _rl) { _rk.remove(false, false); _rh++; break; } }
return "OK:" + _rh;
} catch (_rm) { return "ERR:" + _rm.toString(); }
}
var LUM_NOM = "LUMIÈRE ";
function lumEst(_rn) { return _rn.name.indexOf(LUM_NOM) === 0; }
function lumDansPlan(_ro, _rp) {
for (var _rq = _ro.videoTracks.numTracks - 1; _rq >= 0; _rq--) { var _rr = _ro.videoTracks[_rq]; if (_rr.isMuted()) continue; for (var _rs = 0; _rs < _rr.clips.numItems; _rs++) { var _rt = _rr.clips[_rs]; if (Number(_rt.start.ticks) <= _rp && Number(_rt.end.ticks) > _rp && !lumEst(_rt) && coFilme(_rt)) return { c: _rt, p: _rq }; } }
return null;
}
function lumFiche(_ru, _rv, _rw) { return { p: _rw, s: String(_rv.start.ticks), e: String(_rv.end.ticks), nom: _rv.name }; }
function lumPlan(_rx) {
try {
var _ry = app.project.activeSequence; if (!_ry) return rtJson({ err: "Ouvre une séquence d'abord." });
var _rz = Number(_ry.getPlayerPosition().ticks), _s0 = [], _s1, _s2, _s3, _s4 = null, _s5 = 0, _s6;
for (_s1 = 0; _s1 < _ry.videoTracks.numTracks; _s1++) for (_s2 = 0; _s2 < _ry.videoTracks[_s1].clips.numItems; _s2++) { _s3 = _ry.videoTracks[_s1].clips[_s2]; if (!_s3.isSelected()) continue; if (lumEst(_s3)) { _s5++; _s4 = { piste: _s1, start: String(_s3.start.ticks), nom: _s3.name }; } else if (_rx && coFilme(_s3)) _s0.push(lumFiche(_ry, _s3, _s1)); }
if (!_rx) { _s6 = lumDansPlan(_ry, _rz); if (_s6) _s0.push(lumFiche(_ry, _s6.c, _s6.p)); }
var _s7 = ""; try { _s7 = new File(app.project.path).parent.fsName; } catch (_s8) {}
return rtJson({ id: _ry.sequenceID, w: Number(_ry.frameSizeHorizontal), h: Number(_ry.frameSizeVertical), im: Number(_ry.timebase), fps: RT_TICKS / Number(_ry.timebase), pos: String(_rz), dossier: _s7, lum: _s5 === 1 ? _s4 : null, plans: _s0 });
} catch (_s9) { return rtJson({ err: _s9.toString() + " (ligne " + _s9.line + ")" }); }
}
var lumJpg = true;
function lumPhoto(_sa, _sb) {
var _sc = app.project.activeSequence; if (rtSuite(_sc, Number(_sc.getPlayerPosition().ticks), 1, [_sa], "jpg", !_sb)) return;
if (lumJpg) { try {
var _sd = new File(_sa).fsName, _se = new File(_sd + ".jpg"), _sf, _sg = new File(_sd), _sh = qe.project.getActiveSequence(); if (_se.exists) _se.remove(); _sh.exportFrameJPEG(_sh.CTI.timecode, _sd);
for (_sf = 0; _sf < 8; _sf++) { if (_se.exists && _se.length > 0) return; if (_sg.exists && _sg.length > 0 && _sg.rename(_se.name)) return; $.sleep(40); }
} catch (_si) {} lumJpg = false; }
rtPhotoPng(_sa);
}
function lumPhotos(_sj, _sk, _sl, _sm, _sn) {
var _so = app.project.activeSequence, _sp = [], _sq = "OK", _sr, _ss = null, _st, _su, _sv;
try {
if (!_so || _so.sequenceID !== _sj) return "ERR:La séquence a changé."; var _sw = coPlan(_sk, _sl); if (!_sw) return "ERR:Le plan a bougé, recommence.";
var _sx = Number(_so.timebase), _sy = Number(_sw.start.ticks), _sz = _sy + _sm[0] * _sx, _t0 = _sy + (_sm[_sm.length - 1] + 1) * _sx; _ss = _so.getPlayerPosition().ticks;
for (_st = _sk + 1; _st < _so.videoTracks.numTracks; _st++) for (_su = 0; _su < _so.videoTracks[_st].clips.numItems; _su++) { _sr = _so.videoTracks[_st].clips[_su]; if (Number(_sr.start.ticks) < _t0 && Number(_sr.end.ticks) > _sz && !rtOff(_sr) && !coEstBase(_sr)) { _sr.disabled = true; _sp.push(_sr); } }
app.enableQE(); var _t1 = _sm[_sm.length - 1] - _sm[0] + 1, _t2 = []; for (_su = 0; _su < _t1; _su++) _t2.push(null); for (_su = 0; _su < _sm.length; _su++) _t2[_sm[_su] - _sm[0]] = _sn + _sm[_su];
if (_t1 > 3 * _sm.length || !rtSuite(_so, _sz, _t1, _t2, "jpg", true)) for (_su = 0; _su < _sm.length; _su++) { _so.setPlayerPosition(String(_sy + _sm[_su] * _sx)); lumPhoto(_sn + _sm[_su]); }
} catch (_t3) { _sq = "ERR:" + _t3.toString(); }
for (_sv = 0; _sv < _sp.length; _sv++) try { _sp[_sv].disabled = false; } catch (_t4) {}
if (_ss !== null) try { _so.setPlayerPosition(String(_ss)); } catch (_t5) {}
return _sq;
}
function lumItem(_t6) {
var _t7 = app.project.rootItem, _t8 = null, _t9, _ta = new File(_t6).fsName; for (_t9 = 0; _t9 < _t7.children.numItems; _t9++) if (_t7.children[_t9].name === "RED LUMIÈRES" && _t7.children[_t9].type === 2) _t8 = _t7.children[_t9];
if (!_t8) _t8 = _t7.createBin("RED LUMIÈRES");
function _tb() { for (var _td = _t8.children.numItems - 1; _td >= 0; _td--) try { if (new File(_t8.children[_td].getMediaPath()).fsName === _ta) return _t8.children[_td]; } catch (_te) {} return null; }
var _tc = _tb(); if (_tc) return _tc; if (!new File(_t6).exists) return null; app.project.importFiles([_ta], true, _t8, false); return _tb();
}
function lumTrouve(_tf, _tg) { if (!_tg || _tg.piste >= _tf.videoTracks.numTracks) return null; var _th = _tf.videoTracks[_tg.piste].clips; for (var _ti = 0; _ti < _th.numItems; _ti++) if (String(_th[_ti].start.ticks) === String(_tg.start) && lumEst(_th[_ti])) return _th[_ti]; return null; }
function lumPose(_tj) {
var _tk = null;
try {
var _tl = app.project.activeSequence, _tm, _tn, _to; if (!_tl || _tl.sequenceID !== _tj.id) return "ERR:La séquence a changé."; var _tp = coPlan(_tj.p, _tj.s); if (!_tp) return "ERR:Le plan a bougé, recommence.";
var _tq = _tj.suite ? poItem(_tj.f, true, RT_TICKS / Number(_tl.timebase)) : lumItem(_tj.f); if (!_tq) return "ERR:Image de lumière introuvable.";
var _tr = Number(_tl.timebase), _ts = Number(_tp.start.ticks), _tt = Number(_tp.end.ticks), _tu = lumTrouve(_tl, _tj.ancien), _tv = _tu ? _tj.ancien.piste : -1; if (_tu) _tu.remove(false, false);
_tq.setInPoint(0, 4); _tq.setOutPoint((_tt - _ts - _tr / 4) / RT_TICKS, 4); var _tw = _tt;
function _tx(_u6) { var _u7 = _tl.videoTracks[_u6]; if (_u7.isLocked() || _u7.isMuted()) return false; for (var _u8 = 0; _u8 < _u7.clips.numItems; _u8++) if (Number(_u7.clips[_u8].start.ticks) < Math.max(_tt, _tw) - _tr / 2 && Number(_u7.clips[_u8].end.ticks) > _ts + _tr / 2) return false; return true; }
var _ty = _tv > _tj.p && _tx(_tv) ? _tv : -1; for (_tn = _tj.p + 1; _tn < _tl.videoTracks.numTracks && _ty < 0; _tn++) if (_tx(_tn)) _ty = _tn;
if (_ty < 0) { app.enableQE(); var _tz = _tl.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _tz, 0); if (_tl.videoTracks.numTracks <= _tz) return "ERR:Ajoute une piste vidéo libre au-dessus."; _ty = _tz; }
var _u0 = _tl.videoTracks[_ty]; _u0.overwriteClip(_tq, rtT(_ts)); for (_to = 0; _to < _u0.clips.numItems; _to++) if (Math.abs(Number(_u0.clips[_to].start.ticks) - _ts) < _tr / 2) _tk = _u0.clips[_to]; if (!_tk) return "ERR:Lumière non posée.";
_tk.end = rtT(_tt); if (Math.abs(Number(_tk.end.ticks) - _tt) > _tr) { _tk.remove(false, false); return "ERR:Longueur refusée par Premiere."; }
_tk.name = LUM_NOM + _tj.nom; var _u1 = _tk.components[0], _u2 = _tk.components[1], _u3 = Number(_tk.inPoint.ticks);
_u1.properties[1].setValue(22, false); _u2.properties[1].setValue(_tj.ech, false); _u2.properties[4].setValue(_tj.rot, false);
function _u4(_u9, _ua, _ub) { if (_ua.length === 1) { _u9.setValue(_ub(_ua[0]), false); return; } _u9.setTimeVarying(true); for (var _uc = 0; _uc < _ua.length; _uc++) { var _ud = new Time(); _ud.ticks = String(Math.round(_u3 + _ua[_uc][0] * _tr)); _u9.addKey(_ud); _u9.setValueAtKey(_ud, _ub(_ua[_uc]), _uc === _ua.length - 1); } }
_u4(_u1.properties[0], _tj.V, function (_ue) { return _ue[1]; }); _u4(_u2.properties[0], _tj.P, function (_uf) { return [_uf[1], _uf[2]]; });
try { var _u5 = _tl.getSelection(); for (_tm = 0; _u5 && _tm < _u5.length; _tm++) _u5[_tm].setSelected(false, false); _tk.setSelected(false, true); } catch (_ug) {}
return "OK:" + _ty + "/" + _tk.start.ticks;
} catch (_uh) { try { if (_tk) _tk.remove(false, false); } catch (_ui) {} return "ERR:" + _uh.toString() + " (ligne " + _uh.line + ")"; }
}
function lumEnleve() {
try {
var _uj = app.project.activeSequence, _uk = 0, _ul, _um, _un; if (!_uj) return "ERR:Ouvre une séquence d'abord."; var _uo = Number(_uj.getPlayerPosition().ticks);
for (_ul = _uj.videoTracks.numTracks - 1; _ul >= 0; _ul--) for (_um = _uj.videoTracks[_ul].clips.numItems - 1; _um >= 0; _um--) { _un = _uj.videoTracks[_ul].clips[_um]; if (lumEst(_un) && _un.isSelected()) { _un.remove(false, false); _uk++; } }
for (_ul = _uj.videoTracks.numTracks - 1; _ul >= 0 && !_uk; _ul--) for (_um = 0; _um < _uj.videoTracks[_ul].clips.numItems; _um++) { _un = _uj.videoTracks[_ul].clips[_um]; if (lumEst(_un) && Number(_un.start.ticks) <= _uo && Number(_un.end.ticks) > _uo) { _un.remove(false, false); _uk++; break; } }
return "OK:" + _uk;
} catch (_up) { return "ERR:" + _up.toString(); }
}
var D3_NOM = "3D · ", D3_FOND = "3D FOND";
function d3Est(_uq) { return _uq.name.indexOf(D3_NOM) === 0 || _uq.name.indexOf(D3_FOND) === 0; }
function d3Sous(_ur) {
var _us = Number(_ur.getPlayerPosition().ticks), _ut, _uu, _uv, _uw, _ux = null, _uy = null;
for (_uw = 0; _uw < 2 && !_ux; _uw++) for (_ut = _ur.videoTracks.numTracks - 1; _ut >= 0 && !_ux; _ut--) for (_uu = 0; _uu < _ur.videoTracks[_ut].clips.numItems; _uu++) { _uv = _ur.videoTracks[_ut].clips[_uu]; if (_uv.name.indexOf(D3_NOM) === 0 && (_uw ? Number(_uv.start.ticks) <= _us && Number(_uv.end.ticks) > _us : _uv.isSelected())) { _ux = { c: _uv, p: _ut }; break; } }
for (_ut = _ur.videoTracks.numTracks - 1, _uw = null; _ut >= 0 && !_uw; _ut--) for (_uu = 0; _uu < _ur.videoTracks[_ut].clips.numItems; _uu++) { _uv = _ur.videoTracks[_ut].clips[_uu]; if (_uv.name.indexOf(D3_FOND) === 0 && _uv.isSelected()) { _uw = _uv; break; } }
if (_uw && !(_ux && _ux.c.isSelected())) for (_ut = 0; _ut < _ur.videoTracks.numTracks; _ut++) for (_uu = 0; _uu < _ur.videoTracks[_ut].clips.numItems; _uu++) { _uv = _ur.videoTracks[_ut].clips[_uu]; if (_uv.name.indexOf(D3_NOM) === 0 && String(_uv.start.ticks) === String(_uw.start.ticks)) _ux = { c: _uv, p: _ut }; }
if (!_ux) return null;
var _uz = [_ux.c], _v0 = /\((\d+)\/(\d+)\)$/.exec(_ux.c.name), _v1 = true, _v2 = _ur.videoTracks[_ux.p].clips, _v3;
while (_v0 && _v1) { _v1 = false; for (_uu = 0; _uu < _v2.numItems; _uu++) { _uv = _v2[_uu]; _v3 = /\((\d+)\/(\d+)\)$/.exec(_uv.name); if (!_v3 || _v3[2] !== _v0[2] || _uv.name.indexOf(D3_NOM) !== 0) continue; if (String(_uv.end.ticks) === String(_uz[0].start.ticks) && Number(_v3[1]) === Number(/\((\d+)\//.exec(_uz[0].name)[1]) - 1) { _uz.unshift(_uv); _v1 = true; } else if (String(_uv.start.ticks) === String(_uz[_uz.length - 1].end.ticks) && Number(_v3[1]) === Number(/\((\d+)\//.exec(_uz[_uz.length - 1].name)[1]) + 1) { _uz.push(_uv); _v1 = true; } } }
for (_ut = _ux.p - 1; _ut >= 0 && !_uy; _ut--) for (_uu = 0; _uu < _ur.videoTracks[_ut].clips.numItems; _uu++) { _uv = _ur.videoTracks[_ut].clips[_uu]; if (_uv.name.indexOf(D3_FOND) === 0 && String(_uv.start.ticks) === String(_uz[0].start.ticks)) { _uy = { c: _uv, p: _ut }; break; } }
return { o: { c: _uz[0], p: _ux.p }, f: _uy, S: _uz };
}
function d3Info() {
try {
var _v4 = app.project.activeSequence; if (!_v4) return rtJson({ err: "Ouvre une séquence d'abord." }); var _v5 = "", _v6 = d3Sous(_v4); try { _v5 = new File(app.project.path).parent.fsName; } catch (_v7) {}
return rtJson({ id: _v4.sequenceID, w: Number(_v4.frameSizeHorizontal), h: Number(_v4.frameSizeVertical), fps: RT_TICKS / Number(_v4.timebase), dossier: _v5, sur: _v6 ? _v6.o.c.name : "", modele: !!rtModele(_v4) });
} catch (_v8) { return rtJson({ err: _v8.toString() + " (ligne " + _v8.line + ")" }); }
}
function d3Suit(_v9) {
try {
var _va = app.project.activeSequence, _vb, _vc = null, _vd, _ve; if (!_va) return "NON"; try { _vb = _va.getSelection(); if (_vb && _vb.length) _vc = _vb[0]; } catch (_vf) {}
_vd = _va.sequenceID + "|" + _va.getPlayerPosition().ticks + "|" + (_vc ? _vc.nodeId + "|" + _vc.start.ticks + "|" + _vb.length : ""); if (_vd === _v9) return "=";
_ve = d3Sous(_va); return rtJson({ cle: _vd, seq: _va.sequenceID, pos: _va.getPlayerPosition().seconds, im: Number(_va.timebase) / RT_TICKS, sur: _ve ? { id: String(_ve.S[0].nodeId), nom: _ve.S[0].name, t0: _ve.S[0].start.seconds, choisi: !!(_vc && d3Est(_vc)) } : null });
} catch (_vg) { return "NON"; }
}
function d3Audio(_vh, _vi) {
try {
var _vj = app.project.activeSequence, _vk = [], _vl = {}, _vm, _vn, _vo, _vp, _vq, _vr; for (_vm = 0; _vm < _vj.audioTracks.numTracks; _vm++) { if (_vj.audioTracks[_vm].isMuted()) continue;
for (_vn = 0; _vn < _vj.audioTracks[_vm].clips.numItems; _vn++) { _vo = _vj.audioTracks[_vm].clips[_vn]; if (_vo.start.seconds >= _vi || _vo.end.seconds <= _vh || rtOff(_vo)) continue; _vp = ""; try { _vp = String(_vo.projectItem.getMediaPath()); } catch (_vs) {} if (!_vp) continue; _vq = _vp + "|" + _vo.start.ticks; if (_vl[_vq]) continue; _vl[_vq] = 1; _vr = 1; try { _vr = Number(_vo.getSpeed()) || 1; } catch (_vt) {} _vk.push({ f: _vp, a: _vo.start.seconds, b: _vo.end.seconds, e: _vo.inPoint.seconds, v: _vr }); } }
return rtJson({ L: _vk });
} catch (_vu) { return "ERR:" + _vu.toString(); }
}
function d3Retire(_vv) { for (var _vw = _vv.S.length - 1; _vw >= 0; _vw--) _vv.S[_vw].remove(false, false); if (_vv.f) _vv.f.c.remove(false, false); }
function d3Item(_vx) {
var _vy = app.project.rootItem, _vz = null, _w0, _w1 = new File(_vx).fsName; for (_w0 = 0; _w0 < _vy.children.numItems; _w0++) if (_vy.children[_w0].name === "RED 3D" && _vy.children[_w0].type === 2) _vz = _vy.children[_w0];
if (!_vz) _vz = _vy.createBin("RED 3D");
function _w2() { for (var _w4 = _vz.children.numItems - 1; _w4 >= 0; _w4--) try { if (new File(_vz.children[_w4].getMediaPath()).fsName === _w1) return _vz.children[_w4]; } catch (_w5) {} return null; }
var _w3 = _w2(); if (_w3) return _w3; if (!new File(_vx).exists) return null; app.project.importFiles([_w1], true, _vz, false); return _w2();
}
function d3Vue(_w6) {
var _w7 = app.project.activeSequence, _w8 = null, _w9 = "OK"; if (!_w7) return "ERR:Ouvre une séquence d'abord.";
try {
var _wa = Number(_w7.timebase), _wb = Number(_w7.getPlayerPosition().ticks), _wc, _wd, _we, _wf = [], _wg, _wh, _wi, _wj;
for (_wc = 0; _wc < _w7.videoTracks.numTracks; _wc++) for (_wd = 0; _wd < _w7.videoTracks[_wc].clips.numItems; _wd++) { _we = _w7.videoTracks[_wc].clips[_wd]; if (d3Est(_we) && !rtOff(_we)) _wf.push([Number(_we.start.ticks), Number(_we.end.ticks)]); }
function _wk(_wl) { for (var _wm = 0; _wm < _wf.length; _wm++) if (_wf[_wm][0] <= _wl && _wf[_wm][1] > _wl) return _wf[_wm]; return null; }
for (_wh = 0; _wh < 2; _wh++) { _wg = _wb; _wi = 0; while ((_wj = _wk(_wg)) && _wi++ < 200) _wg = _wh ? _wj[1] : _wj[0] - _wa; if (_wg >= 0 && _wg < Number(_w7.end) && !_wk(_wg)) break; _wg = _wb; }
app.enableQE(); if (_wg !== _wb) { _w8 = _w7.getPlayerPosition().ticks; _w7.setPlayerPosition(String(_wg)); }
lumPhoto(_w6);
} catch (_wn) { _w9 = "ERR:" + _wn.toString(); }
if (_w8 !== null) _w7.setPlayerPosition(_w8);
return _w9;
}
function d3Pistes(_wo, _wp, _wq, _wr) {
var _ws = Number(_wo.timebase), _wt = -1, _wu = [], _wv, _ww, _wx;
for (_wv = 0; _wv < _wo.videoTracks.numTracks; _wv++) for (_ww = 0; _ww < _wo.videoTracks[_wv].clips.numItems; _ww++) { _wx = _wo.videoTracks[_wv].clips[_ww]; if (Number(_wx.start.ticks) < _wq - _ws / 2 && Number(_wx.end.ticks) > _wp + _ws / 2) _wt = _wv; }
for (_wv = _wt + 1; _wv < _wo.videoTracks.numTracks && _wu.length < _wr; _wv++) if (!_wo.videoTracks[_wv].isLocked() && !_wo.videoTracks[_wv].isMuted()) _wu.push(_wv);
while (_wu.length < _wr) { app.enableQE(); var _wy = _wo.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _wy, 0); if (_wo.videoTracks.numTracks <= _wy) return null; _wu.push(_wy); }
return _wu;
}
function d3Scene(_wz) {
var _x0 = null, _x1;
try {
var _x2 = app.project.activeSequence, _x3, _x4; if (!_x2 || _x2.sequenceID !== _wz.id) return "ERR:La séquence a changé."; var _x5 = d3Item(_wz.fo); if (!_x5) return "ERR:Fichier de la scène introuvable.";
var _x6 = Number(_x2.timebase), _x7 = Math.round(Number(_x2.getPlayerPosition().ticks) / _x6) - _wz.avance, _x8 = _x7 * _x6, _x9, _xa, _xb, _xc, _xd;
if (_wz.remplace) { _x4 = d3Sous(_x2); if (!_x4) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; _x8 = Number(_x4.o.c.start.ticks); }
else if (_x7 < 0) return "ERR:Il manque " + (-_x7) + " images avant la tête de lecture : décale ton montage, ou choisis « Début ici ».";
if (_x4) d3Retire(_x4);
_x9 = _x8 + _wz.n * _x6; _xa = d3Pistes(_x2, _x8, _x9, 1); if (!_xa) return "ERR:Ajoute une piste vidéo libre au-dessus."; _xb = _x2.videoTracks[_xa[0]];
_x5.setInPoint(0, 4); _x5.setOutPoint((_wz.n * _x6 - _x6 / 4) / RT_TICKS, 4); _xb.overwriteClip(_x5, rtT(_x8)); for (_x1 = 0; _x1 < _xb.clips.numItems; _x1++) if (Math.abs(Number(_xb.clips[_x1].start.ticks) - _x8) < _x6 / 2) _x0 = _xb.clips[_x1];
if (!_x0) return "ERR:Scène non posée."; _x0.end = rtT(_x9); if (Math.abs(Number(_x0.end.ticks) - _x9) > _x6) throw new Error("Longueur refusée par Premiere."); _x0.name = D3_NOM + _wz.nom;
if (_wz.fondu > 0) { _xc = _x0.components[0].properties[0]; _xc.setTimeVarying(true); for (_x1 = 0; _x1 < 2; _x1++) { _xd = new Time(); _xd.ticks = String(Math.round(Number(_x0.inPoint.ticks) + (_x1 ? _wz.n - 1 : Math.max(0, _wz.n - 1 - _wz.fondu)) * _x6)); _xc.addKey(_xd); _xc.setValueAtKey(_xd, _x1 ? 0 : 100, false); } }
try { var _xe = _x2.getSelection(); for (_x3 = 0; _xe && _x3 < _xe.length; _x3++) _xe[_x3].setSelected(false, false); } catch (_xf) {} _x0.components[1].properties[1].setValue(_wz.ech, true);
return "OK:" + _xa[0];
} catch (_xg) { if (_x0) try { _x0.remove(false, false); } catch (_xh) {} return "ERR:" + _xg.toString() + " (ligne " + _xg.line + ")"; }
}
function d3Pose(_xi) {
var _xj = [];
try {
var _xk = app.project.activeSequence, _xl, _xm, _xn; if (!_xk || _xk.sequenceID !== _xi.id) return "ERR:La séquence a changé.";
var _xo, _xp, _xq = _xi.ff ? d3Item(_xi.ff) : (_xi.deco ? rtModele(_xk) : null); for (_xl = 0; _xl < _xi.L.length; _xl++) if (!(_xi.L[_xl].it = d3Item(_xi.L[_xl].fo))) return "ERR:Fichier de l'objet introuvable : " + _xi.L[_xl].nom; if (_xi.ff && !_xq) return "ERR:Fichier du fond introuvable."; if (_xi.deco && !_xq) return "ERR:Calque modèle absent."; if (_xi.deco) rtRepere(_xq);
var _xr = Number(_xk.timebase), _xs = RT_TICKS, _xt = Math.round(Number(_xk.getPlayerPosition().ticks) / _xr) * _xr, _xu = _xi.n, _xv = null, _xw = [], _xx = [];
if (_xi.remplace) { var _xy = d3Sous(_xk); if (!_xy) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; _xt = Number(_xy.o.c.start.ticks); try { _xv = _xy.o.c.components[1].properties[0].isTimeVarying() ? null : _xy.o.c.components[1].properties[0].getValue(); } catch (_yj) {} d3Retire(_xy); }
var _xz = _xt + _xu * _xr;
var _y0 = _xq ? 2 : 1; _xw = d3Pistes(_xk, _xt, _xz, _y0); if (!_xw) return "ERR:Ajoute une piste vidéo libre au-dessus.";
function _y1(_yk, _yl, _ym, _yn, _yo, _yp) {
var _yq = _xt + _yo * _xr, _yr; _yr = _yq + _yp * _xr;
_yk.setInPoint(_yn, 4); _yk.setOutPoint(_yn + (_yp * _xr - _xr / 4) / _xs, 4); var _ys = _xk.videoTracks[_yl], _yt = null, _yu; _ys.overwriteClip(_yk, rtT(_yq)); for (_yu = 0; _yu < _ys.clips.numItems; _yu++) if (Math.abs(Number(_ys.clips[_yu].start.ticks) - _yq) < _xr / 2) _yt = _ys.clips[_yu];
if (!_yt) throw new Error("Objet non posé."); _xj.push(_yt); _yt.end = rtT(_yr); if (Math.abs(Number(_yt.end.ticks) - _yr) > _xr) throw new Error("Longueur refusée par Premiere."); _yt.name = _ym; return _yt;
}
function _y2(_yv, _yw, _yx) { var _yy = coEffet(RT_FX[_yx][1]), _yz = _yy ? coPoseFx(_yv, _yw, _yy) : null; if (!_yz || _yz.matchName !== RT_FX[_yx][0]) { _xx.push(RT_FX[_yx][1][0]); return null; } return _yz; }
function _y3(_z0) { for (var _z1 = 1; _z1 < _xp.length; _z1++) if (Math.abs(_xp[_z1][_z0] - _xp[0][_z0]) > 1e-3) return true; return false; }
function _y4(_z2, _z3, _z4, _z5) {
var _z6 = Number(_z3.inPoint.ticks), _z7, _z8, _z9 = false; for (_z7 = 0; _z7 < _z4.length; _z7++) if (_y3(_z4[_z7])) _z9 = true; if (!_z9) { _z2.setValue(_z5(_xp[0]), false); return; }
_z2.setTimeVarying(true); for (_z7 = 0; _z7 < _xp.length; _z7++) { _z8 = new Time(); _z8.ticks = String(Math.round(_z6 + _xp[_z7][0] * _xr)); _z2.addKey(_z8); _z2.setValueAtKey(_z8, _z5(_xp[_z7]), false); }
}
function _y5(_za, _zb) { if (!_y3(6) && !(_xp[0][6] > 0)) return; var _zc = _y2(_za, _zb, "teinte"); if (!_zc) return; _zc.properties[0].setColorValue(255, 255, 255, 255, false); _zc.properties[1].setColorValue(255, 255, 255, 255, false); _y4(_zc.properties[2], _za, [6], function (_zd) { return _zd[6]; }); }
if (_xi.deco) {
var _y6 = _y1(_xq, _xw[0], D3_FOND, RT_REPERE, 0, _xu), _y7;
function _y8(_ze, _zf) { var _zg = Number(_y6.inPoint.ticks), _zh = _xi.deco.K, _zi, _zj; if (_xu < 3) { _ze.setValue(_zf(1), false); return; } _ze.setTimeVarying(true); for (_zi = 0; _zi < _zh.length; _zi++) { if (_zi && _zi < _zh.length - 1 && _zh[_zi - 1] === _zh[_zi] && _zh[_zi + 1] === _zh[_zi]) continue; _zj = new Time(); _zj.ticks = String(Math.round(_zg + _zi * _xr)); _ze.addKey(_zj); _ze.setValueAtKey(_zj, _zf(_zh[_zi]), false); } }
if (_xi.deco.sombre > 0 && (_y7 = _y2(_y6, _xw[0], "niveaux"))) _y8(_y7.properties[3], function (_zk) { return 255 * (1 - _zk * _xi.deco.sombre); });
if (_xi.deco.flou > 0 && (_y7 = _y2(_y6, _xw[0], "flou"))) { _y7.properties[2].setValue(true, false); _y8(_y7.properties[0], function (_zl) { return _zl * _xi.deco.flou; }); }
} else if (_xq) { _xp = _xi.K; var _y9 = _y1(_xq, _xw[0], D3_FOND, 0, 0, _xu), _ya = _y9.components[1].properties[1], _yb = Number(_y9.inPoint.ticks), _yc, _yd; _y5(_y9, _xw[0]); if (_xu < 3) _ya.setValue(_xi.echF * 1.04, false); else { _ya.setTimeVarying(true); for (_yc = 0; _yc < 2; _yc++) { _yd = new Time(); _yd.ticks = String(Math.round(_yb + _yc * (_xu - 1) * _xr)); _ya.addKey(_yd); _ya.setValueAtKey(_yd, _xi.echF * (1.04 + _yc * 0.04 * _xu * _xr / _xs), false); } } }
var _ye = _xw[_y0 - 1], _yf, _yg;
for (_xo = 0; _xo < _xi.L.length; _xo++) {
_xp = _xi.L[_xo].K; _yf = _y1(_xi.L[_xo].it, _ye, D3_NOM + _xi.L[_xo].nom, _xi.deb || 0, _xi.L[_xo].d, _xi.L[_xo].n); _yf.components[1].properties[1].setValue(_xi.ech, false); if (_xv) try { _yf.components[1].properties[0].setValue(_xv, false); } catch (_zm) {}
if (_xi.plein) { if (_yg = _y2(_yf, _ye, "teinte")) { _yg.properties[0].setColorValue(255, _xi.plein[0], _xi.plein[1], _xi.plein[2], false); _yg.properties[1].setColorValue(255, _xi.plein[0], _xi.plein[1], _xi.plein[2], false); _yg.properties[2].setValue(100, false); } }
else if (_xi.reflet > 0 && (_yg = _y2(_yf, _ye, "teinte"))) { _yg.properties[0].setColorValue(255, 0, 0, 0, false); _yg.properties[1].setColorValue(255, _xi.coul[0], _xi.coul[1], _xi.coul[2], false); _yg.properties[2].setValue(_xi.reflet, false); }
_y5(_yf, _ye);
if (_y3(7) && (_yg = _y2(_yf, _ye, "flou"))) _y4(_yg.properties[0], _yf, [7], function (_zn) { return _zn[7]; });
if (_xi.ombre > 0 && (_yg = _y2(_yf, _ye, "ombre"))) { _yg.properties[0].setColorValue(255, 0, 0, 0, false); _yg.properties[1].setValue(_xi.ombre * 2.55, false); _yg.properties[2].setValue(180 - (_xi.miroir ? -1 : 1) * (_xi.angle || 0), false); _yg.properties[3].setValue(28, false); _yg.properties[4].setValue(60, false); }
if ((_y3(1) || _y3(2) || _y3(3) || _y3(4) || _y3(8) || Math.abs(_xp[0][8] - 1) > 0.001 || Math.abs(_xp[0][3] - 100) > 0.01 || Math.abs(_xp[0][4]) > 0.01 || _xp[0][1] || _xp[0][2] || _xi.miroir) && (_yg = _y2(_yf, _ye, "transfo"))) {
_yg.properties[0].setValue([0.5, 0.5], false); _yg.properties[2].setValue(false, false); _yg.properties[9].setValue(false, false); _yg.properties[10].setValue(200, false);
_y4(_yg.properties[1], _yf, [1, 2], function (_zo) { return [0.5 + _zo[1], 0.5 + _zo[2]]; }); _y4(_yg.properties[3], _yf, [3], function (_zp) { return Math.max(0.01, _zp[3]); }); _y4(_yg.properties[4], _yf, [3, 8], function (_zq) { var _zr = _zq[3] * _zq[8] * (_xi.miroir ? -1 : 1); return Math.abs(_zr) < 0.01 ? 0.01 : _zr; }); _y4(_yg.properties[7], _yf, [4], function (_zs) { return _zs[4]; });
}
if (_y3(5)) _y4(_yf.components[0].properties[0], _yf, [5], function (_zt) { return _zt[5]; });
}
try { var _yh = _xk.getSelection(); for (_xl = 0; _yh && _xl < _yh.length; _xl++) _yh[_xl].setSelected(false, false); } catch (_zu) {} _yf.components[1].properties[1].setValue(_xi.ech, true);
for (_xl = _xx.length - 1; _xl > 0; _xl--) for (_xm = 0; _xm < _xl; _xm++) if (_xx[_xm] === _xx[_xl]) { _xx.splice(_xl, 1); break; } return "OK:" + _ye + "/" + _xx.join(", ");
} catch (_zv) { for (var _yi = 0; _yi < _xj.length; _yi++) try { _xj[_yi].remove(false, false); } catch (_zw) {} return "ERR:" + _zv.toString() + " (ligne " + _zv.line + ")"; }
}
function d3Enleve() {
try { var _zx = app.project.activeSequence; if (!_zx) return "ERR:Ouvre une séquence d'abord."; var _zy = d3Sous(_zx); if (!_zy) return "OK:0"; d3Retire(_zy); return "OK:" + _zy.S.length; } catch (_zz) { return "ERR:" + _zz.toString(); }
}
var PO_NOM = "PARTICULES · ", PO_OVE = "OVERLAY · ";
function poEst(_100) { return _100.name.indexOf(PO_NOM) === 0 || _100.name.indexOf(PO_OVE) === 0; }
function poSous(_101) {
var _102 = Number(_101.getPlayerPosition().ticks), _103 = null, _104, _105, _106, _107, _108, _109, _10a = true;
for (_104 = 0; _104 < 2 && !_103; _104++) for (_105 = _101.videoTracks.numTracks - 1; _105 >= 0 && !_103; _105--) for (_106 = 0; _106 < _101.videoTracks[_105].clips.numItems; _106++) { _107 = _101.videoTracks[_105].clips[_106]; if (poEst(_107) && (_104 ? Number(_107.start.ticks) <= _102 && Number(_107.end.ticks) > _102 : _107.isSelected())) { _103 = { c: _107, p: _105 }; break; } }
if (!_103) return null; _109 = [_103.c]; _108 = _101.videoTracks[_103.p].clips;
while (_10a) { _10a = false; for (_106 = 0; _106 < _108.numItems; _106++) { _107 = _108[_106]; if (_107.name !== _103.c.name || _107.projectItem.nodeId !== _103.c.projectItem.nodeId) continue; if (String(_107.end.ticks) === String(_109[0].start.ticks)) { _109.unshift(_107); _10a = true; } else if (String(_107.start.ticks) === String(_109[_109.length - 1].end.ticks)) { _109.push(_107); _10a = true; } } }
return { S: _109, p: _103.p };
}
function poIci() {
try { var _10b = app.project.activeSequence, _10c = Number(_10b.getPlayerPosition().ticks), _10d = "OK:", _10e, _10f, _10g; for (_10e = 0; _10e < _10b.videoTracks.numTracks; _10e++) for (_10f = 0; _10f < _10b.videoTracks[_10e].clips.numItems; _10f++) { _10g = _10b.videoTracks[_10e].clips[_10f]; if (Number(_10g.start.ticks) <= _10c && Number(_10g.end.ticks) > _10c && !rtOff(_10g)) { if (lumEst(_10g)) _10d += "L"; else if (poEst(_10g)) _10d += "P"; } } return _10d; } catch (_10h) { return "OK:"; }
}
function poInfo() {
try {
var _10i = app.project.activeSequence, _10j, _10k = ""; if (!_10i) return "NON"; _10j = poSous(_10i); if (!_10j) return "RIEN"; try { _10k = new File(_10j.S[0].projectItem.getMediaPath()).name; } catch (_10l) {}
return rtJson({ nom: _10j.S[0].name, f: decodeURIComponent(_10k), s: String(_10j.S[0].start.ticks), e: String(_10j.S[_10j.S.length - 1].end.ticks), op: Number(_10j.S[0].components[0].properties[0].getValue()) });
} catch (_10m) { return "NON"; }
}
function poItem(_10n, _10o, _10p) {
var _10q = app.project.rootItem, _10r = null, _10s, _10t = new File(_10n).fsName, _10u, _10v, _10w = _10o ? "RED PARTICULES" : "RED OVERLAYS"; for (_10s = 0; _10s < _10q.children.numItems; _10s++) if (_10q.children[_10s].name === _10w && _10q.children[_10s].type === 2) _10r = _10q.children[_10s];
if (!_10r) _10r = _10q.createBin(_10w);
function _10x() { for (var _10y = _10r.children.numItems - 1; _10y >= 0; _10y--) try { if (new File(_10r.children[_10y].getMediaPath()).fsName === _10t) return _10r.children[_10y]; } catch (_10z) {} return null; }
_10u = _10x(); if (_10u) return _10u; if (!new File(_10n).exists) return null; app.project.importFiles([_10t], true, _10r, !!_10o); _10u = _10x(); if (!_10u) return null;
if (_10o) { _10v = _10u.getFootageInterpretation(); if (Math.abs(_10v.frameRate - _10p) > 0.0005) { _10v.frameRate = _10p; _10u.setFootageInterpretation(_10v); } }
try { _10u.setScaleToFrameSize(); } catch (_110) {}
return _10u;
}
function poPose(_111) {
var _112 = [], _113;
try {
var _114 = app.project.activeSequence, _115, _116, _117, _118, _119, _11a, _11b, _11c, _11d, _11e, _11f, _11g; if (!_114 || _114.sequenceID !== _111.id) return "ERR:La séquence a changé."; _116 = Number(_114.timebase);
_11e = poItem(_111.f, _111.suite, RT_TICKS / _116); if (!_11e) return "ERR:Fichier introuvable."; _117 = Number(_111.s); _118 = Number(_111.e);
if (_111.suite) _11a = _111.n; else { try { _11e.clearInPoint(); _11e.clearOutPoint(); } catch (_11i) {} _11a = Math.floor((_11e.getOutPoint().seconds - _11e.getInPoint().seconds) * RT_TICKS / _116 + 0.01); } if (!(_11a > 0)) return "ERR:Durée du fichier illisible.";
if ((_118 - _117) / _116 / _11a > 60) return "ERR:Trop long à remplir avec ce fichier : choisis un plan plus court.";
if (_111.remplace) { _115 = poSous(_114); if (!_115) return "ERR:Mets la tête de lecture sur un calque déjà posé."; _11b = _115.p; for (_11d = _115.S.length - 1; _11d >= 0; _11d--) _115.S[_11d].remove(false, false); }
else { _11b = d3Pistes(_114, _117, _118, 1); if (!_11b) return "ERR:Ajoute une piste vidéo libre au-dessus."; _11b = _11b[0]; }
_11c = _114.videoTracks[_11b]; try { var _11h = _114.getSelection(); for (_11d = 0; _11h && _11d < _11h.length; _11d++) _11h[_11d].setSelected(false, false); } catch (_11j) {}
for (_119 = _117; _119 < _118 - _116 / 2; _119 += _11a * _116) {
_11f = Math.min(_118, _119 + _11a * _116); _11e.setInPoint(0, 4); _11e.setOutPoint((_11f - _119 - _116 / 4) / RT_TICKS, 4); _11c.overwriteClip(_11e, rtT(_119)); _113 = null; for (_11d = 0; _11d < _11c.clips.numItems; _11d++) if (Math.abs(Number(_11c.clips[_11d].start.ticks) - _119) < _116 / 2) _113 = _11c.clips[_11d];
if (!_113) throw new Error("Calque non posé."); _112.push(_113); _113.end = rtT(_11f); if (Math.abs(Number(_113.end.ticks) - _11f) > _116) throw new Error("Longueur refusée par Premiere.");
_113.name = (_111.suite ? PO_NOM : PO_OVE) + _111.nom; _113.components[0].properties[1].setValue(_111.fus, false); _113.components[0].properties[0].setValue(_111.op, false); _113.components[1].properties[1].setValue(_111.ech, _11f >= _118 - _116 / 2);
}
return "OK:" + _11b + "/" + _112.length;
} catch (_11k) { for (_11g = 0; _11g < _112.length; _11g++) try { _112[_11g].remove(false, false); } catch (_11l) {} return "ERR:" + _11k.toString() + " (ligne " + _11k.line + ")"; }
}
function poEnleve() { try { var _11m = app.project.activeSequence, _11n, _11o; if (!_11m) return "ERR:Ouvre une séquence d'abord."; _11n = poSous(_11m); if (!_11n) return "OK:0"; for (_11o = _11n.S.length - 1; _11o >= 0; _11o--) _11n.S[_11o].remove(false, false); return "OK:1"; } catch (_11p) { return "ERR:" + _11p.toString(); } }
function mirInfo() {
try {
var _11q = [], _11r = ""; try { _11r = new File(app.project.path).parent.fsName; } catch (_11t) {}
function _11s(_11u) { for (var _11v = 0; _11v < _11u.children.numItems; _11v++) { var _11w = _11u.children[_11v]; if (_11w.type === 2) _11s(_11w); else if (_11w.type === 1) try { var _11x = _11w.getMediaPath(); if (_11x && _11q.length < 5000) _11q.push(String(_11x)); } catch (_11y) {} } }
_11s(app.project.rootItem); return rtJson({ dossier: _11r, medias: _11q });
} catch (_11z) { return rtJson({ err: _11z.toString() }); }
}
function mirImporte(_120) {
try {
var _121 = app.project.rootItem, _122 = null, _123, _124 = {}, _125 = null, _126 = app.project.sequences, _127 = 0; for (_123 = 0; _123 < _126.numSequences; _123++) _124[_126[_123].sequenceID] = 1;
for (_123 = 0; _123 < _121.children.numItems; _123++) if (_121.children[_123].name === "MIROIR" && _121.children[_123].type === 2) _122 = _121.children[_123]; if (!_122) _122 = _121.createBin("MIROIR");
app.project.importFiles([new File(_120).fsName], true, _122, false); _126 = app.project.sequences; for (_123 = 0; _123 < _126.numSequences; _123++) if (!_124[_126[_123].sequenceID]) _125 = _126[_123];
if (!_125) return "ERR:Premiere n'a pas créé la séquence."; app.project.openSequence(_125.sequenceID); var _128 = 0, _129, _12a;
for (_129 = 0; _129 < _125.videoTracks.numTracks; _129++) for (_12a = 0; _12a < _125.videoTracks[_129].clips.numItems; _12a++) { _128++; try { if (_125.videoTracks[_129].clips[_12a].projectItem.isOffline()) _127++; } catch (_12b) {} }
return "OK:" + _128 + "/" + _127 + "/" + _125.name;
} catch (_12c) { return "ERR:" + _12c.toString() + " (ligne " + _12c.line + ")"; }
}
function macInfos() {
try {
var _12d = app.project.activeSequence, _12e = [], _12f = [], _12g, _12h, _12i, _12j, _12k, _12l, _12m; if (!_12d) return "ERR:Ouvre d'abord une séquence.";
for (_12k = 0; _12k < 2; _12k++) { _12j = _12k ? _12d.audioTracks : _12d.videoTracks; for (_12g = 0; _12g < _12j.numTracks; _12g++) for (_12h = 0; _12h < _12j[_12g].clips.numItems; _12h++) { if (_12e.length >= 1500) break; _12i = _12j[_12g].clips[_12h]; _12e.push([(_12k ? "A" : "V") + (_12g + 1), _12i.name, Math.round(_12i.start.seconds * 1000) / 1000, Math.round(_12i.end.seconds * 1000) / 1000, Math.round(_12i.inPoint.seconds * 1000) / 1000]); } }
try { _12l = _12d.markers.getFirstMarker(); _12m = 0; while (_12l && _12m++ < 300) { _12f.push([Math.round(_12l.start.seconds * 1000) / 1000, _12l.name, _12l.comments]); _12l = _12d.markers.getNextMarker(_12l); } } catch (_12n) {}
return rtJson({ projet: app.project.name, sequence: _12d.name, id: _12d.sequenceID, l: Number(_12d.frameSizeHorizontal), h: Number(_12d.frameSizeVertical), fps: RT_TICKS / Number(_12d.timebase), tete: _12d.getPlayerPosition().seconds, fin: Number(_12d.end) / RT_TICKS, entree: Number(_12d.getInPoint()), sortie: Number(_12d.getOutPoint()), plans: _12e, marqueurs: _12f });
} catch (_12o) { return "ERR:" + _12o.toString() + " (ligne " + _12o.line + ")"; }
}
function macImage(_12p, _12q) {
var _12r = app.project.activeSequence, _12s, _12t = "OK"; if (!_12r) return "ERR:Ouvre d'abord une séquence."; _12s = _12r.getPlayerPosition().ticks;
try { app.enableQE(); if (_12p >= 0) _12r.setPlayerPosition(String(Math.round(_12p * RT_TICKS / Number(_12r.timebase)) * Number(_12r.timebase))); lumPhoto(_12q, true); } catch (_12u) { _12t = "ERR:" + _12u.toString(); }
if (_12p >= 0) _12r.setPlayerPosition(_12s);
return _12t;
}
function macVideo(_12v, _12w, _12x) {
var _12y = app.project.activeSequence, _12z = "ERR:Export impossible.", _130 = ["High Quality 720 HD.epr", "YouTube 720p HD.epr", "Vimeo 720p HD.epr", "02 - Match Source - Low bitrate.epr"], _131, _132, _133, _134 = null, _135, _136, _137, _138; if (!_12y) return "ERR:Ouvre d'abord une séquence.";
_138 = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""); _131 = [_138 + "/MediaIO", _138 + "/Contents/MediaIO", _138.replace(/\/[^\/]*$/, "") + "/MediaIO", _138.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"];
for (_132 = 0; _132 < _131.length && !_134; _132++) for (_133 = 0; _133 < _130.length && !_134; _133++) { _135 = new File(_131[_132] + "/systempresets/4E49434B_48323634/" + _130[_133]); if (_135.exists) _134 = _135.fsName; }
if (!_134) return "ERR:Préréglage d'export introuvable (" + _138 + ")";
_136 = Number(_12y.getInPoint()); _137 = Number(_12y.getOutPoint());
try { _12y.setInPoint(_12v); _12y.setOutPoint(_12w); _135 = new File(_12x); _12z = _12y.exportAsMediaDirect(_135.fsName, _134, 1); _12z = _135.exists && _135.length > 1000 ? "OK" : "ERR:Premiere n'a pas exporté le passage : " + _12z; } catch (_139) { _12z = "ERR:" + _139.toString(); }
try { _12y.setInPoint(_136); _12y.setOutPoint(_137); } catch (_13a) {}
return _12z;
}

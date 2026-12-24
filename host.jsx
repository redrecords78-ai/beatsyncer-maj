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
function rtT(_cs) { var _ct = new Time(); _ct.ticks = String(Math.round(_cs)); return _ct; }
function rtDossier(_cu) {
var _cv = app.project.rootItem;
for (var _cw = 0; _cw < _cv.children.numItems; _cw++) if (_cv.children[_cw].name === RT_DOSSIER && _cv.children[_cw].type === 2) return _cv.children[_cw];
return _cu ? _cv.createBin(RT_DOSSIER) : null;
}
function rtNomModele(_cx) { return "RED calque " + _cx.frameSizeHorizontal + "x" + _cx.frameSizeVertical; }
function rtModele(_cy) {
var _cz = rtDossier(false); if (!_cz) return null;
for (var _d0 = 0; _d0 < _cz.children.numItems; _d0++) if (_cz.children[_d0].name === rtNomModele(_cy) && _cz.children[_d0].isAdjustmentLayer()) return _cz.children[_d0];
return null;
}
function rtEtat() {
try {
var _d1 = app.project.activeSequence;
return rtJson({ projet: app.project.name, seq: _d1 ? _d1.name : null, w: _d1 ? Number(_d1.frameSizeHorizontal) : 0, h: _d1 ? Number(_d1.frameSizeVertical) : 0, fps: _d1 ? RT_TICKS / Number(_d1.timebase) : 0 });
} catch (_d2) { return rtJson({ err: _d2.toString() }); }
}
function rtAdj(_d3) { try { return _d3.isAdjustmentLayer(); } catch (_d4) { return false; } }
function rtOff(_d5) { try { return _d5.disabled === true; } catch (_d6) { return false; } }
function rtInfo(_d7) {
try {
var _d8 = app.project.activeSequence;
if (!_d8) return rtJson({ err: "Ouvre une séquence d'abord." });
var _d9 = Number(_d8.timebase), _da = RT_TICKS / _d9, _db = _d7 ? Number(_d7) : Number(_d8.getPlayerPosition().ticks), _dc = _d9 * Math.round(_da * 0.5);
var _dd = null, _de = [], _df = -1, _dg = 0, _dh = 0, _di, _dj, _dk, _dl, _dm, _dn;
for (_di = _d8.videoTracks.numTracks - 1; _di >= 0; _di--) {
var _do = _d8.videoTracks[_di]; if (_do.isMuted()) continue;
for (_dj = 0; _dj < _do.clips.numItems; _dj++) {
_dk = _do.clips[_dj]; _dl = Number(_dk.start.ticks); _dm = Number(_dk.end.ticks); _dn = Math.abs(_dl - _db);
var _dp = _db >= _dl && _db < _dm, _dq = Math.abs(_dm - _db) <= _dc;
if (_dm > _dh && !rtEstRed(_dk)) _dh = _dm;
if (!_dp && !_dq && _dn > _dc) continue;
if (rtEstRed(_dk) || rtOff(_dk)) continue;
var _dr = rtAdj(_dk);
if (_dp) { if (_df < 0) _df = _di; if (!_dr && !_dg) _dg = _dm; }
if (_dr) continue;
if (_dn <= _dc && (!_dd || _dn < _dd.e - _d9 / 2)) _dd = { e: _dn, piste: _di, d: _dl, f: _dm };
if (_dq) _de.push({ e: Math.abs(_dm - _db), piste: _di, f: _dm });
}
}
if (!_dg) _df = -1;
_de.sort(function (_e1, _e2) { return _e1.e - _e2.e; });
for (var _ds = 0; _ds < _de.length; _ds++) {
var _dt = _de[_ds]; if (_dd && !(_dt.e < _d9 * 1.01 && _dd.e > _d9 * 1.01)) break;
var _du = null;
for (_di = _dt.piste - 1; _di >= 0 && !_du; _di--) {
if (_d8.videoTracks[_di].isMuted()) continue;
for (_dj = 0; _dj < _d8.videoTracks[_di].clips.numItems; _dj++) {
_dk = _d8.videoTracks[_di].clips[_dj]; _dl = Number(_dk.start.ticks); _dm = Number(_dk.end.ticks);
if (_dl < _dt.f - _d9 / 2 && _dm > _dt.f + _d9 / 2 && !rtOff(_dk) && !rtAdj(_dk)) { _du = { e: _dt.e, piste: _dt.piste, d: _dt.f, f: _dm }; break; }
}
}
if (_du) { _dd = _du; break; }
}
var _dv = { fps: _da, im: _d9, w: Number(_d8.frameSizeHorizontal), h: Number(_d8.frameSizeVertical), pos: String(_db), sousPiste: _df, apresIci: Math.round((_dg - _db) / _d9), avant: 0, apres: 0, fin: String(_dh), modele: rtModele(_d8) ? true : false, sequence: _d8.name, id: _d8.sequenceID };
if (_dd) {
_dv.coupe = String(_dd.d); _dv.piste = _dd.piste; _dv.apres = Math.round((_dd.f - _dd.d) / _d9);
for (var _dw = _d8.videoTracks.numTracks - 1; _dw >= 0; _dw--) {
if (_d8.videoTracks[_dw].isMuted()) continue;
for (var _dx = 0; _dx < _d8.videoTracks[_dw].clips.numItems; _dx++) {
var _dy = _d8.videoTracks[_dw].clips[_dx], _dz = Number(_dy.start.ticks), _e0 = Number(_dy.end.ticks);
if (_dz < _dd.d - _d9 / 2 && _e0 >= _dd.d - _d9 / 2 && !rtEstRed(_dy) && !rtOff(_dy) && !rtAdj(_dy)) _dv.avant = Math.max(_dv.avant, Math.round((_dd.d - _dz) / _d9));
}
}
}
return rtJson(_dv);
} catch (_e3) { return rtJson({ err: _e3.toString() + " (ligne " + _e3.line + ")" }); }
}
function rtModeleExport(_e4) {
var _e5 = app.project.activeSequence, _e6 = _e5.sequenceID;
try {
app.enableQE();
var _e7 = app.project.rootItem, _e8 = {}, _e9;
for (_e9 = 0; _e9 < _e7.children.numItems; _e9++) _e8[_e7.children[_e9].nodeId] = 1;
qe.project.newTransparentVideo(Number(_e5.frameSizeHorizontal), Number(_e5.frameSizeVertical), Number(_e5.timebase), 1, 1);
var _ea = null; for (_e9 = 0; _e9 < _e7.children.numItems; _e9++) if (!_e8[_e7.children[_e9].nodeId]) _ea = _e7.children[_e9];
if (!_ea) return "ERR:Vidéo transparente non créée.";
_ea.name = rtNomModele(_e5);
app.project.createNewSequenceFromClips("RED_TMP", [_ea], app.project.rootItem);
var _eb = app.project.activeSequence; if (_eb.name !== "RED_TMP") return "ERR:Séquence temporaire non créée.";
_eb.exportAsProject(_e4);
app.project.deleteSequence(_eb);
var _ec = _e7.createBin("RED_TMP_BIN"); _ea.moveBin(_ec); _ec.deleteBin();
rtRetour(_e6);
return "OK:" + rtNomModele(app.project.activeSequence);
} catch (_ed) { rtRetour(_e6); return "ERR:" + _ed.toString() + " (ligne " + _ed.line + ")"; }
}
function rtRetour(_ee) { for (var _ef = 0; _ef < app.project.sequences.numSequences; _ef++) if (app.project.sequences[_ef].sequenceID === _ee) { app.project.activeSequence = app.project.sequences[_ef]; return; } }
function rtModeleImport(_eg) {
var _eh = app.project.activeSequence, _ei = _eh.sequenceID, _ej = rtNomModele(_eh);
try {
var _ek = rtDossier(true);
app.project.importFiles([_eg], true, _ek, false);
function _el(_eo) { for (var _ep = _eo.children.numItems - 1; _ep >= 0; _ep--) { var _eq = _eo.children[_ep]; if (_eq.type === 2) _el(_eq); else if (_eq.isSequence() && _eq.name === "RED_TMP") { for (var _er = app.project.sequences.numSequences - 1; _er >= 0; _er--) if (app.project.sequences[_er].projectItem.nodeId === _eq.nodeId) { app.project.deleteSequence(app.project.sequences[_er]); break; } } else if (_eq.name === _ej && _eo !== _ek) _eq.moveBin(_ek); } }
_el(_ek);
var _em = app.project.rootItem; for (var _en = _em.children.numItems - 1; _en >= 0; _en--) if (_em.children[_en].name === _ej) _em.children[_en].moveBin(_ek);
rtRetour(_ei);
return rtModele(app.project.activeSequence) ? "OK" : "ERR:Calque modèle introuvable après import.";
} catch (_es) { rtRetour(_ei); return "ERR:" + _es.toString() + " (ligne " + _es.line + ")"; }
}
function rtAutreCoupe(_et, _eu, _ev, _ew) {
for (var _ex = 0; _ex < _et.videoTracks.numTracks; _ex++) for (var _ey = 0; _ey < _et.videoTracks[_ex].clips.numItems; _ey++) {
var _ez = _et.videoTracks[_ex].clips[_ey], _f0 = Number(_ez.start.ticks);
if (_f0 >= _eu - _ew / 2 && _f0 < _ev - _ew / 2 && _ez.name.indexOf("RED ") !== 0 && !rtAdj(_ez)) return true;
}
return false;
}
function rtEnleve(_f1, _f2) {
try {
var _f3 = app.project.activeSequence, _f4 = Number(_f3.timebase), _f5 = Number(_f1), _f6 = 0, _f7 = null;
for (var _f8 = 0; _f8 < _f3.videoTracks.numTracks; _f8++) for (var _f9 = _f3.videoTracks[_f8].clips.numItems - 1; _f9 >= 0; _f9--) {
var _fa = _f3.videoTracks[_f8].clips[_f9]; if (!rtEstRed(_fa)) continue;
if (Number(_fa.start.ticks) <= _f5 + _f4 / 2 && Number(_fa.end.ticks) > _f5 + _f4 / 2) { if (_f2) { if (_f5 - Number(_fa.start.ticks) < RT_TICKS * 0.6 && !rtAutreCoupe(_f3, Number(_fa.start.ticks), _f5, _f4)) { _fa.remove(false, false); _f6++; } } else if (!_f7 || Number(_fa.start.ticks) > Number(_f7.start.ticks)) _f7 = _fa; }
}
if (_f7) { _f7.remove(false, false); _f6 = 1; }
return "OK:" + _f6;
} catch (_fb) { return "ERR:" + _fb.toString(); }
}
function rtSelection() {
try {
var _fc = app.project.activeSequence, _fd = _fc ? _fc.getSelection() : null, _fe = null, _ff = 0, _fg, _fh, _fi;
for (_fg = 0; _fd && _fg < _fd.length; _fg++) if (_fd[_fg] && rtEstRed(_fd[_fg])) { _fe = _fd[_fg]; _ff++; }
if (_ff !== 1) return rtJson({ n: _ff });
for (_fh = 0; _fh < _fc.videoTracks.numTracks; _fh++) for (_fi = 0; _fi < _fc.videoTracks[_fh].clips.numItems; _fi++) {
var _fj = _fc.videoTracks[_fh].clips[_fi];
if (_fj.nodeId === _fe.nodeId) return rtJson({ n: 1, id: _fc.sequenceID, nom: _fj.name, start: String(_fj.start.ticks), piste: _fh, im: Number(_fc.timebase) });
}
return rtJson({ n: 0 });
} catch (_fk) { return rtJson({ n: 0, err: _fk.toString() }); }
}
var RT_REPERE = 4004;
function rtRepere(_fl) {
try {
var _fm = _fl.getMarkers(), _fn = _fm.getFirstMarker(); while (_fn) { if (Math.abs(_fn.start.seconds - RT_REPERE) < 0.001) return; _fn = _fm.getNextMarker(_fn); }
_fn = _fm.createMarker(RT_REPERE); _fn.name = "COUPE"; _fn.setColorByIndex(4);
} catch (_fo) {}
}
function rtDebuts() {
try {
var _fp = app.project.activeSequence, _fq = [], _fr = {}, _fs, _ft, _fu, _fv; if (!_fp) return rtJson({ err: "Ouvre une séquence d'abord." });
for (_fs = 0; _fs < _fp.videoTracks.numTracks; _fs++) { if (_fp.videoTracks[_fs].isMuted()) continue; for (_ft = 0; _ft < _fp.videoTracks[_fs].clips.numItems; _ft++) { _fu = _fp.videoTracks[_fs].clips[_ft]; if (!_fu.isSelected() || !coFilme(_fu)) continue; _fv = String(_fu.start.ticks); if (!_fr[_fv]) { _fr[_fv] = 1; _fq.push(_fv); } } }
_fq.sort(function (_fw, _fx) { return Number(_fw) - Number(_fx); });
return rtJson({ id: _fp.sequenceID, pos: String(_fp.getPlayerPosition().ticks), debuts: _fq });
} catch (_fy) { return rtJson({ err: _fy.toString() }); }
}
function rtEnleveSerie(_fz, _g0) {
try {
var _g1 = app.project.activeSequence, _g2 = 0, _g3, _g4, _g5; if (!_g1 || _g1.sequenceID !== _fz) return "ERR:Reviens sur la séquence de la série.";
for (_g3 = 0; _g3 < _g0.length; _g3++) { if (_g0[_g3][0] >= _g1.videoTracks.numTracks) continue; _g5 = _g1.videoTracks[_g0[_g3][0]].clips; for (_g4 = _g5.numItems - 1; _g4 >= 0; _g4--) if (rtEstRed(_g5[_g4]) && String(_g5[_g4].start.ticks) === String(_g0[_g3][1])) { _g5[_g4].remove(false, false); _g2++; break; } }
return "OK:" + _g2;
} catch (_g6) { return "ERR:" + _g6.toString(); }
}
function rtPose(_g7) {
var _g8 = null;
try {
var _g9 = app.project.activeSequence, _ga = Number(_g9.timebase), _gb = Number(_g7.cible), _gc, _gd, _ge;
if (_g7.seq && _g7.seq !== _g9.sequenceID) return "ERR:La séquence a changé : double-clique sur la transition.";
var _gf = rtModele(_g9); if (!_gf) return "ERR:Calque modèle absent.";
app.enableQE();
var _gg = qe.project.getVideoEffectList(), _gh = {}, _gi = [];
for (_gc = 0; _gc < _gg.length; _gc++) _gh[(typeof _gg[_gc] === "string") ? _gg[_gc] : _gg[_gc].name] = 1;
for (_gc = 0; _gc < _g7.effets.length; _gc++) {
var _gj = RT_FX[_g7.effets[_gc].n][1], _gk = null; for (_gd = 0; _gd < _gj.length && !_gk; _gd++) if (_gh[_gj[_gd]]) _gk = _gj[_gd];
if (!_gk) return "ERR:Effet absent de ce Premiere : " + _gj[0]; _gi.push(_gk);
}
var _gl = null;
if (_g7.ancien && _g9.videoTracks.numTracks > _g7.ancien.piste) { var _gm = _g9.videoTracks[_g7.ancien.piste].clips; for (_gc = 0; _gc < _gm.numItems; _gc++) if (String(_gm[_gc].start.ticks) === String(_g7.ancien.start) && rtEstRed(_gm[_gc])) _gl = _gm[_gc]; }
if (_gl) _gl.remove(false, false); else rtEnleve(_g7.cible, true);
var _gn = _gb + _g7.de * _ga, _go = _gb + _g7.a * _ga, _gp = -1;
function _gq(_h8) { var _h9 = _g9.videoTracks[_h8].clips; for (var _ha = 0; _ha < _h9.numItems; _ha++) if (Number(_h9[_ha].start.ticks) < _go - _ga / 2 && Number(_h9[_ha].end.ticks) > _gn + _ga / 2) return true; return false; }
function _gr(_hb) { var _hc = _g9.videoTracks[_hb]; return !_hc.isLocked() && !_hc.isMuted(); }
if (_gl && _g7.ancien.piste > _g7.piste && _g7.ancien.piste < _g9.videoTracks.numTracks && _gr(_g7.ancien.piste) && !_gq(_g7.ancien.piste)) _gp = _g7.ancien.piste;
for (var _gs = _g7.piste + 1; _gs < _g9.videoTracks.numTracks && _gp < 0; _gs++) if (_gr(_gs) && !_gq(_gs)) _gp = _gs;
if (_gp < 0) {
var _gt = _g9.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _gt, 0);
if (_g9.videoTracks.numTracks <= _gt) return "ERR:Ajoute une piste vidéo libre au-dessus."; _gp = _gt;
}
rtRepere(_gf); _gf.setInPoint(RT_REPERE + (_gn - _gb) / RT_TICKS, 4); _gf.setOutPoint(RT_REPERE + (_go - _gb) / RT_TICKS, 4);
var _gu = _g9.videoTracks[_gp]; _gu.overwriteClip(_gf, rtT(_gn));
for (_ge = 0; _ge < _gu.clips.numItems; _ge++) if (Math.abs(Number(_gu.clips[_ge].start.ticks) - _gn) < _ga / 2) _g8 = _gu.clips[_ge];
if (!_g8) return "ERR:Calque non posé.";
if (Math.abs(Number(_g8.end.ticks) - _go) > _ga / 2) _g8.end = rtT(_go);
_g8.name = _g7.nom;
var _gv = qe.project.getActiveSequence().getVideoTrackAt(_gp), _gw = null;
for (_ge = 0; _ge < _gv.numItems; _ge++) { var _gx = _gv.getItemAt(_ge); if (_gx && _gx.type === "Clip" && String(_gx.start.ticks) === String(_g8.start.ticks)) { _gw = _gx; break; } }
if (!_gw) { _g8.remove(false, false); return "ERR:Calque introuvable."; }
for (_gc = 0; _gc < _gi.length; _gc++) _gw.addVideoEffect(qe.project.getVideoEffectByName(_gi[_gc]));
var _gy = _gi.length, _gz = _g8.inPoint.seconds, _h0 = 0;
for (_gc = 0; _gc < _gy; _gc++) {
var _h1 = _g7.effets[_gc], _h2 = _g8.components[2 + _gy - 1 - _gc];
if (!_h2 || _h2.matchName !== RT_FX[_h1.n][0]) { _g8.remove(false, false); return "ERR:Ordre des effets inattendu (" + _h1.n + ")."; }
for (_gd = 0; _gd < _h1.fixe.length; _gd++) { var _h3 = _h1.fixe[_gd][1]; _h2.properties[_h1.fixe[_gd][0]].setValue(_h3 === "oui" ? true : (_h3 === "non" ? false : _h3), false); }
for (_gd = 0; _gd < _h1.anim.length; _gd++) {
var _h4 = _h2.properties[_h1.anim[_gd][0]], _h5 = _h1.anim[_gd][1];
if (_h5.length === 1) { _h4.setValue(_h5[0][1], false); continue; }
_h4.setTimeVarying(true);
for (_ge = 0; _ge < _h5.length; _ge++) { var _h6 = new Time(); _h6.seconds = _gz + (_h5[_ge][0] - _g7.de) / _g7.fps; _h4.addKey(_h6); _h4.setValueAtKey(_h6, _h5[_ge][1], false); _h0++; }
}
}
try { var _h7 = _g9.getSelection(); for (_gc = 0; _h7 && _gc < _h7.length; _gc++) _h7[_gc].setSelected(false, false); _g8.setSelected(true, true); } catch (_hd) {}
return "OK:" + _h0 + "/" + _gp + "/" + _g8.start.ticks;
} catch (_he) { try { if (_g8) _g8.remove(false, false); } catch (_hf) {} return "ERR:" + _he.toString() + " (ligne " + _he.line + ")"; }
}
function rtPhotoPng(_hg) {
var _hh = new File(_hg).fsName, _hi = new File(_hh + ".png"), _hj = [_hh, _hh + ".png", _hg], _hk, _hl, _hm, _hn, _ho; if (_hi.exists) _hi.remove(); app.enableQE();
for (_hk = 0; _hk < _hj.length; _hk++) {
try { var _hp = qe.project.getActiveSequence(); _hp.exportFramePNG(_hp.CTI.timecode, _hj[_hk]); } catch (_hq) { if (_hk === _hj.length - 1) throw _hq; }
for (_hl = 0; _hl < 8; _hl++) {
if (_hi.exists && _hi.length > 0) return;
_hn = [_hh, _hh + ".png.png"]; for (_hm = 0; _hm < 2; _hm++) { _ho = new File(_hn[_hm]); if (_ho.exists && _ho.length > 0 && _ho.rename(_hi.name)) return; }
$.sleep(60);
}
}
throw new Error("Premiere n'a pas écrit l'image dans " + _hi.parent.fsName);
}
function rtImages(_hr) {
var _hs = app.project.activeSequence, _ht = null, _hu = [];
function _hv() { for (var _i4 = 0; _i4 < _hu.length; _i4++) _hu[_i4].disabled = false; if (_ht !== null) _hs.setPlayerPosition(String(_ht)); }
try {
var _hw = eval("(" + rtInfo() + ")"); if (_hw.err) return "ERR:" + _hw.err; if (!_hw.coupe) { if (_hw.sousPiste < 0) return "ERR:pas de plan"; _hw.coupe = _hw.pos; }
for (var _hx = 0; _hx < _hs.videoTracks.numTracks; _hx++) for (var _hy = 0; _hy < _hs.videoTracks[_hx].clips.numItems; _hy++) { var _hz = _hs.videoTracks[_hx].clips[_hy]; if (rtEstRed(_hz) && !_hz.disabled && Math.abs(Number(_hz.start.ticks) - Number(_hw.coupe)) < RT_TICKS * 20) { _hz.disabled = true; _hu.push(_hz); } }
app.enableQE(); _ht = _hs.getPlayerPosition().ticks;
var _i0 = Number(_hs.timebase), _i1 = Number(_hw.coupe);
var _i2 = [_i1 - _i0 * Math.max(1, Math.min(Math.round(_hw.fps * .28), _hw.avant - 1)), _i1 + _i0 * Math.max(0, Math.min(Math.round(_hw.fps * .8), _hw.apres - 2))];
if (_hw.avant < 1) _i2[0] = _i2[1];
for (var _i3 = 0; _i3 < 2; _i3++) { _hs.setPlayerPosition(String(Math.round(_i2[_i3]))); rtPhotoPng(_hr + "/red-apercu-" + (_i3 ? "b" : "a")); }
_hv();
return "OK";
} catch (_i5) { _hv(); return "ERR:" + _i5.toString(); }
}
var CO_NOM = "COLORI RED", CO_LUM = "AE.ADBE Lumetri", CO_CDL = "AE.ADBE AEASCCDL";
var CO_MARQUE = 37;
var CO_BASE = "COLORI 709";
function coEstBase(_i6) { return _i6.name.indexOf(CO_BASE) === 0 && rtAdj(_i6); }
function coEstStyle(_i7) { return _i7.name.indexOf(CO_NOM) === 0 && rtAdj(_i7); }
function coNotre(_i8) {
for (var _i9 = 0; _i9 < _i8.components.numItems; _i9++) { var _ia = _i8.components[_i9]; if (_ia.matchName !== CO_LUM) continue; try { if (Math.abs(Number(_ia.properties[113].getValue()) - CO_MARQUE) < 0.01) return _ia; } catch (_ib) {} }
return null;
}
function coPlan(_ic, _id) { var _ie = app.project.activeSequence.videoTracks[_ic]; if (!_ie) return null; for (var _if = 0; _if < _ie.clips.numItems; _if++) if (String(_ie.clips[_if].start.ticks) === String(_id)) return _ie.clips[_if]; return null; }
function coQe(_ig, _ih) { app.enableQE(); var _ii = qe.project.getActiveSequence().getVideoTrackAt(_ig); for (var _ij = 0; _ij < _ii.numItems; _ij++) { var _ik = _ii.getItemAt(_ij); if (_ik && _ik.type === "Clip" && String(_ik.start.ticks) === String(_ih)) return _ik; } return null; }
function coEffet(_il) { app.enableQE(); var _im = qe.project.getVideoEffectList(), _in, _io; for (_io = 0; _io < _il.length; _io++) for (_in = 0; _in < _im.length; _in++) if ((typeof _im[_in] === "string" ? _im[_in] : _im[_in].name) === _il[_io]) return _il[_io]; return null; }
function coFilme(_ip) {
if (rtAdj(_ip) || rtOff(_ip) || rtEstRed(_ip)) return false;
try { var _iq = _ip.projectItem; if (!_iq) return false; return _iq.isSequence() || _iq.getMediaPath() !== ""; } catch (_ir) { return false; }
}
function coListe(_is) {
try {
var _it = app.project.activeSequence; if (!_it) return rtJson({ err: "Ouvre une séquence d'abord." });
var _iu = [], _iv, _iw, _ix = 0, _iy = null, _iz = null;
for (_iv = 0; _iv < _it.videoTracks.numTracks; _iv++) {
var _j0 = _it.videoTracks[_iv];
for (_iw = 0; _iw < _j0.clips.numItems; _iw++) {
var _j1 = _j0.clips[_iw]; if (coEstStyle(_j1)) { _iy = _j1.name; continue; } if (coEstBase(_j1)) { _iz = Math.round(_j1.components[0].properties[0].getValue()); continue; }
if (!coFilme(_j1)) continue; if (Number(_j1.end.ticks) > _ix) _ix = Number(_j1.end.ticks);
if (_j0.isMuted() || _j0.isLocked() || (_is && !_j1.isSelected())) continue;
_iu.push({ p: _iv, s: String(_j1.start.ticks), e: String(_j1.end.ticks), nom: _j1.name, m: _j1.projectItem.nodeId, fait: coNotre(_j1) ? true : false });
}
}
_iu.sort(function (_j2, _j3) { return Number(_j2.s) - Number(_j3.s) || _j2.p - _j3.p; });
return rtJson({ id: _it.sequenceID, nom: _it.name, w: Number(_it.frameSizeHorizontal), h: Number(_it.frameSizeVertical), pos: String(_it.getPlayerPosition().ticks), fin: String(_ix), style: _iy, base: _iz, modele: rtModele(_it) ? true : false, plans: _iu });
} catch (_j4) { return rtJson({ err: _j4.toString() + " (ligne " + _j4.line + ")" }); }
}
function coEcrit(_j5, _j6, _j7, _j8) {
var _j9 = coNotre(_j5), _ja;
if (!_j9) {
var _jb = _j5.components.numItems, _jc = coEffet(["Couleur Lumetri", "Lumetri Color"]), _jd = coQe(_j6, _j7);
if (!_jc || !_jd) return "ERR:Effet Couleur Lumetri introuvable.";
_jd.addVideoEffect(qe.project.getVideoEffectByName(_jc));
if (_j5.components.numItems !== _jb + 1 || _j5.components[2].matchName !== CO_LUM) return "ERR:Effet non posé.";
_j9 = _j5.components[2]; _j9.properties[113].setValue(CO_MARQUE, false);
if (!coNotre(_j5)) return "ERR:Effet non reconnu.";
}
for (_ja = 0; _ja < _j8.length; _ja++) _j9.properties[_j8[_ja][0]].setValue(_j8[_ja][1], false);
return "OK";
}
function coRegle(_je, _jf, _jg, _jh) {
try { var _ji = app.project.activeSequence; if (!_ji || _ji.sequenceID !== _je) return "ERR:La séquence a changé."; var _jj = coPlan(_jf, _jg); if (!_jj) return "ERR:Plan introuvable."; return coEcrit(_jj, _jf, _jg, _jh); } catch (_jk) { return "ERR:" + _jk.toString(); }
}
function coRendu(_jl, _jm, _jn, _jo, _jp) {
var _jq = app.project.activeSequence, _jr = [], _js = "OK";
try {
if (!_jq || _jq.sequenceID !== _jl) return "ERR:La séquence a changé."; var _jt = coPlan(_jm, _jn); if (!_jt) return "ERR:Plan introuvable.";
if (_jo) { _js = coEcrit(_jt, _jm, _jn, _jo); if (_js !== "OK") return _js; }
var _ju = Number(_jq.timebase), _jv = Number(_jt.start.ticks) + Math.floor((Number(_jt.end.ticks) - Number(_jt.start.ticks)) / _ju / 2) * _ju;
for (var _jw = _jm + 1; _jw < _jq.videoTracks.numTracks; _jw++) for (var _jx = 0; _jx < _jq.videoTracks[_jw].clips.numItems; _jx++) { var _jy = _jq.videoTracks[_jw].clips[_jx]; if (Number(_jy.start.ticks) <= _jv && Number(_jy.end.ticks) > _jv && !rtOff(_jy) && !coEstBase(_jy)) { _jy.disabled = true; _jr.push(_jy); } }
app.enableQE(); _jq.setPlayerPosition(String(_jv)); rtPhotoPng(_jp);
} catch (_k0) { _js = "ERR:" + _k0.toString(); }
for (var _jz = 0; _jz < _jr.length; _jz++) try { _jr[_jz].disabled = false; } catch (_k1) {}
return _js;
}
function coImage(_k2) {
var _k3 = app.project.activeSequence, _k4 = [], _k5 = "OK", _k6, _k7; if (!_k3) return "ERR:Ouvre une séquence d'abord.";
try {
for (_k6 = 0; _k6 < _k3.videoTracks.numTracks; _k6++) for (_k7 = 0; _k7 < _k3.videoTracks[_k6].clips.numItems; _k7++) { var _k8 = _k3.videoTracks[_k6].clips[_k7]; if (coEstStyle(_k8) && !rtOff(_k8)) { _k8.disabled = true; _k4.push(_k8); } }
rtPhotoPng(_k2);
} catch (_k9) { _k5 = "ERR:" + _k9.toString(); }
for (_k7 = 0; _k7 < _k4.length; _k7++) try { _k4[_k7].disabled = false; } catch (_ka) {}
return _k5;
}
function coVa(_kb) { try { app.project.activeSequence.setPlayerPosition(String(_kb)); return "OK"; } catch (_kc) { return "ERR:" + _kc.toString(); } }
function coEnleve(_kd) {
try {
var _ke = app.project.activeSequence, _kf = 0, _kg = 0, _kh, _ki, _kj; if (!_ke) return "ERR:Ouvre une séquence d'abord.";
for (_kh = 0; _kh < _ke.videoTracks.numTracks; _kh++) for (_ki = 0; _ki < _ke.videoTracks[_kh].clips.numItems; _ki++) {
var _kk = _ke.videoTracks[_kh].clips[_ki], _kl; if (rtAdj(_kk) || (_kd && !_kk.isSelected())) continue; _kl = coNotre(_kk); if (!_kl) continue;
var _km = -1; for (_kj = 0; _kj < _kk.components.numItems; _kj++) if (_kk.components[_kj].matchName === CO_LUM) { _km++; var _kn = _kk.components[_kj]; if (Math.abs(Number(_kn.properties[113].getValue()) - CO_MARQUE) < 0.01) break; }
var _ko = coQe(_kh, _kk.start.ticks), _kp = -1, _kq = _kk.components.numItems;
for (_kj = 0; _ko && _kj < _ko.numComponents; _kj++) { var _kr = _ko.getComponentAt(_kj); if (_kr && /Lumetri/.test(String(_kr.name))) { _kp++; if (_kp === _km) { try { _kr.remove(); } catch (_kt) {} break; } } }
if (_kk.components.numItems < _kq && !coNotre(_kk)) { _kf++; continue; }
_kl = coNotre(_kk); if (_kl) { var _ks = [14, 15, 19, 20, 21, 22, 24]; for (_kj = 0; _kj < _ks.length; _kj++) _kl.properties[_ks[_kj]].setValue(0, false); _kg++; }
}
return "OK:" + _kf + "/" + _kg;
} catch (_ku) { return "ERR:" + _ku.toString() + " (ligne " + _ku.line + ")"; }
}
function coVoir(_kv) {
try { var _kw = app.project.activeSequence, _kx = 0; for (var _ky = 0; _ky < _kw.videoTracks.numTracks; _ky++) for (var _kz = 0; _kz < _kw.videoTracks[_ky].clips.numItems; _kz++) { var _l0 = _kw.videoTracks[_ky].clips[_kz]; if (coEstStyle(_l0)) { _l0.disabled = !_kv; _kx++; } } return "OK:" + _kx; } catch (_l1) { return "ERR:" + _l1.toString(); }
}
function coTrouveBase(_l2) { for (var _l3 = 0; _l3 < _l2.videoTracks.numTracks; _l3++) for (var _l4 = 0; _l4 < _l2.videoTracks[_l3].clips.numItems; _l4++) if (coEstBase(_l2.videoTracks[_l3].clips[_l4])) return { c: _l2.videoTracks[_l3].clips[_l4], p: _l3 }; return null; }
function coBase(_l5) {
var _l6 = null;
try {
var _l7 = app.project.activeSequence, _l8, _l9, _la; if (!_l7 || _l7.sequenceID !== _l5.id) return "ERR:La séquence a changé."; var _lb = coTrouveBase(_l7), _lc = _lb ? _lb.c : null, _ld = Number(_l7.timebase), _le = Number(_l5.fin);
if (!_lc) {
var _lf = rtModele(_l7), _lg = [coEffet(["ASC CDL"]), coEffet(["Couleur Lumetri", "Lumetri Color"])], _lh = -1; if (!_lf) return "ERR:Calque modèle absent."; if (!_lg[0] || !_lg[1]) return "ERR:Effet couleur introuvable dans ce Premiere."; if (!(_le > 0)) return "ERR:La séquence est vide.";
for (_l9 = 0; _l9 < _l7.videoTracks.numTracks; _l9++) for (_l8 = 0; _l8 < _l7.videoTracks[_l9].clips.numItems; _l8++) { _la = _l7.videoTracks[_l9].clips[_l8]; if (coFilme(_la) && !/\.(png|psd|ai|tif|tiff|jpg|jpeg|gif|mogrt)$/i.test(_la.projectItem.getMediaPath())) _lh = _l9; }
if (_lh < 0) return "ERR:Aucun plan filmé dans cette séquence."; var _li = _lh + 1;
if (_li >= _l7.videoTracks.numTracks || _l7.videoTracks[_li].clips.numItems || _l7.videoTracks[_li].isLocked() || _l7.videoTracks[_li].isMuted()) { var _lj = _l7.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _li, 0); if (_l7.videoTracks.numTracks <= _lj || _l7.videoTracks[_li].clips.numItems) return "ERR:Libère la piste vidéo juste au-dessus de tes plans."; }
_lf.setInPoint(0, 4); _lf.setOutPoint(_le / RT_TICKS, 4); _l7.videoTracks[_li].overwriteClip(_lf, rtT(0)); _lc = _l7.videoTracks[_li].clips[0]; if (!_lc) return "ERR:Calque non posé."; _l6 = _lc;
if (Math.abs(Number(_lc.end.ticks) - _le) > _ld / 2) _lc.end = rtT(_le); _lc.name = CO_BASE + " Lumix S5";
if (!coPoseFx(_lc, _li, _lg[0]) || !coPoseFx(_lc, _li, _lg[1])) { _lc.remove(false, false); return "ERR:Effets non posés."; }
for (_la = 0; _la < _lc.components.numItems; _la++) { var _lk = _lc.components[_la]; if (_lk.matchName === CO_CDL) for (_l8 = 0; _l8 < _l5.cdl.length; _l8++) _lk.properties[_l8].setValue(_l5.cdl[_l8], false); if (_lk.matchName === CO_LUM) for (_l8 = 0; _l8 < _l5.lum.length; _l8++) _lk.properties[_l5.lum[_l8][0]].setValue(_l5.lum[_l8][1], false); }
}
if (!_l6 && _le > 0 && Math.abs(Number(_lc.end.ticks) - _le) > _ld / 2) _lc.end = rtT(_le);
_lc.components[0].properties[0].setValue(_l5.dose, true); if (rtOff(_lc)) _lc.disabled = false; return "OK:" + (_l6 ? 1 : 0);
} catch (_ll) { try { if (_l6) _l6.remove(false, false); } catch (_lm) {} return "ERR:" + _ll.toString() + " (ligne " + _ll.line + ")"; }
}
function coBaseEnleve() { try { var _ln = app.project.activeSequence, _lo = 0, _lp; while (_lo < 20 && (_lp = coTrouveBase(_ln))) { _lp.c.remove(false, false); _lo++; } return "OK:" + _lo; } catch (_lq) { return "ERR:" + _lq.toString(); } }
function coTrouveStyle(_lr) { for (var _ls = _lr.videoTracks.numTracks - 1; _ls >= 0; _ls--) for (var _lt = 0; _lt < _lr.videoTracks[_ls].clips.numItems; _lt++) if (coEstStyle(_lr.videoTracks[_ls].clips[_lt])) return { c: _lr.videoTracks[_ls].clips[_lt], p: _ls }; return null; }
function coStyleEnleve() { try { var _lu = app.project.activeSequence, _lv = 0, _lw; while (_lv < 20 && (_lw = coTrouveStyle(_lu))) { _lw.c.remove(false, false); _lv++; } return "OK:" + _lv; } catch (_lx) { return "ERR:" + _lx.toString(); } }
function coTrouveFx(_ly, _lz) {
for (var _m0 = 0; _m0 < _ly.components.numItems; _m0++) { var _m1 = _ly.components[_m0]; if (_m1.matchName !== _lz.m) continue; if (!_lz.sel || Math.abs(Number(_m1.properties[_lz.sel[0]].getValue()) - _lz.sel[1]) < 1) return { k: _m1, i: _m0 }; }
return null;
}
function coPoseFx(_m2, _m3, _m4) {
var _m5 = _m2.components.numItems, _m6 = coQe(_m3, _m2.start.ticks); if (!_m6) return null; _m6.addVideoEffect(qe.project.getVideoEffectByName(_m4)); return _m2.components.numItems === _m5 + 1 ? _m2.components[2] : null;
}
function coRegleFx(_m7, _m8) { var _m9; if (_m8.coul) _m7.properties[_m8.coul[0]].setColorValue(255, _m8.coul[1], _m8.coul[2], _m8.coul[3], false); for (_m9 = 0; _m9 < _m8.v.length; _m9++) _m7.properties[_m8.v[_m9][0]].setValue(_m8.v[_m9][1], false); }
function coStyle(_ma) {
var _mb = null, _mc = null;
try {
var _md = app.project.activeSequence, _me, _mf, _mg, _mh; if (!_md || _md.sequenceID !== _ma.id) return "ERR:La séquence a changé.";
_me = Number(_md.timebase); var _mi = coTrouveStyle(_md), _mj = _mi ? _mi.c : null, _mk = _ma.fx || [], _ml = _mi ? _mi.p : -1, _mm = 0, _mn = Number(_ma.fin), _mo = [], _mp, _mq;
if (_mj) {
var _mr = 1e9, _ms = false;
for (_mf = 0; _mf < _mk.length; _mf++) { _mq = coTrouveFx(_mj, _mk[_mf]); if (_mq) { if (_mq.i > _mr) _ms = true; _mr = _mq.i; } }
for (_mf = 0; _mf < _mk.length; _mf++) if (_mk[_mf].on && !coTrouveFx(_mj, _mk[_mf])) { if (_mk[_mf].avant) _ms = true; for (_mg = _mf + 1; _mg < _mk.length; _mg++) if (coTrouveFx(_mj, _mk[_mg])) _ms = true; }
if (_ms) { _mc = { d: Number(_mj.start.ticks), f: Number(_mj.end.ticks) }; if (_md.videoTracks[_ml].isLocked()) return "ERR:La piste du style est verrouillée."; }
}
if (!_mj || _mc) {
var _mt = rtModele(_md), _mu = [coEffet(["ASC CDL"]), coEffet(["Couleur Lumetri", "Lumetri Color"])], _mv = -1;
if (!_mt) return "ERR:Calque modèle absent."; if (!_mu[0] || !_mu[1]) return "ERR:Effet couleur introuvable dans ce Premiere."; if (!(_mn > 0)) return "ERR:La séquence est vide.";
if (_mc) { _mm = _mc.d; _mn = _mc.f; _mj.remove(false, false); }
else {
for (_mh = 0; _mh < _md.videoTracks.numTracks; _mh++) if (_md.videoTracks[_mh].clips.numItems) _mv = _mh;
for (_mh = _mv + 1; _mh < _md.videoTracks.numTracks && _ml < 0; _mh++) if (!_md.videoTracks[_mh].isLocked() && !_md.videoTracks[_mh].isMuted()) _ml = _mh;
if (_ml < 0) { var _mw = _md.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _mw, 0); if (_md.videoTracks.numTracks <= _mw) return "ERR:Ajoute une piste vidéo en haut."; _ml = _mw; }
}
_mt.setInPoint(0, 4); _mt.setOutPoint((_mn - _mm) / RT_TICKS, 4); _md.videoTracks[_ml].overwriteClip(_mt, rtT(_mm)); _mj = null;
for (_mf = 0; _mf < _md.videoTracks[_ml].clips.numItems; _mf++) if (Math.abs(Number(_md.videoTracks[_ml].clips[_mf].start.ticks) - _mm) < _me / 2) _mj = _md.videoTracks[_ml].clips[_mf];
if (!_mj) return "ERR:Calque non posé."; _mb = _mj;
if (Math.abs(Number(_mj.end.ticks) - _mn) > _me / 2) _mj.end = rtT(_mn);
_mj.name = CO_NOM;
for (_mf = 0; _mf < _mk.length; _mf++) if (_mk[_mf].avant && _mk[_mf].on) { _mp = coEffet(_mk[_mf].noms); if (_mp) coPoseFx(_mj, _ml, _mp); }
if (!coPoseFx(_mj, _ml, _mu[0]) || !coPoseFx(_mj, _ml, _mu[1])) { _mj.remove(false, false); return "ERR:Effets du style non posés."; }
}
var _mx = null, _my = null; for (_mg = 0; _mg < _mj.components.numItems; _mg++) { if (_mj.components[_mg].matchName === CO_CDL) _mx = _mj.components[_mg]; if (_mj.components[_mg].matchName === CO_LUM) _my = _mj.components[_mg]; }
if (!_mx || !_my) { if (_mb) _mb.remove(false, false); return "ERR:Effets du style introuvables."; }
for (_mf = 0; _mf < _ma.cdl.length; _mf++) _mx.properties[_mf].setValue(_ma.cdl[_mf], false);
for (_mf = 0; _mf < _ma.lum.length; _mf++) _my.properties[_ma.lum[_mf][0]].setValue(_ma.lum[_mf][1], false);
for (_mf = 0; _mf < _mk.length; _mf++) {
_mq = coTrouveFx(_mj, _mk[_mf]); if (!_mq && !_mk[_mf].on) continue;
if (!_mq) { _mp = coEffet(_mk[_mf].noms); _mg = _mp ? coPoseFx(_mj, _ml, _mp) : null; if (!_mg) { _mo.push(_mk[_mf].k); continue; } } else _mg = _mq.k;
coRegleFx(_mg, _mk[_mf]);
}
_mj.components[0].properties[0].setValue(_ma.force, true); _mj.name = _ma.nom; if (rtOff(_mj)) _mj.disabled = false;
return "OK:" + Math.round(Number(_mj.end.ticks) / _me) + "/" + Math.round(Number(_ma.fin) / _me) + "/" + _mo.join(",");
} catch (_mz) { try { if (_mb) _mb.remove(false, false); } catch (_n0) {} return "ERR:" + _mz.toString() + " (ligne " + _mz.line + ")"; }
}
var SFX_NOM = "SFX · ";
function sfxItem(_n1) {
var _n2 = app.project.rootItem, _n3 = null, _n4, _n5 = new File(_n1).fsName; for (_n4 = 0; _n4 < _n2.children.numItems; _n4++) if (_n2.children[_n4].name === "RED SFX" && _n2.children[_n4].type === 2) _n3 = _n2.children[_n4];
if (!_n3) _n3 = _n2.createBin("RED SFX");
function _n6() { for (var _n8 = _n3.children.numItems - 1; _n8 >= 0; _n8--) try { if (new File(_n3.children[_n8].getMediaPath()).fsName === _n5) return _n3.children[_n8]; } catch (_n9) {} return null; }
var _n7 = _n6(); if (_n7) return _n7; if (!new File(_n1).exists) return null; app.project.importFiles([_n5], true, _n3, false); return _n6();
}
function sfxTrouve(_na, _nb, _nc) { if (_nb >= _na.audioTracks.numTracks) return null; var _nd = _na.audioTracks[_nb].clips; for (var _ne = 0; _ne < _nd.numItems; _ne++) if (String(_nd[_ne].start.ticks) === String(_nc) && _nd[_ne].name.indexOf(SFX_NOM) === 0) return _nd[_ne]; return null; }
function sfxPose(_nf) {
var _ng = null;
try {
var _nh = app.project.activeSequence, _ni, _nj; if (!_nh) return "ERR:Ouvre une séquence d'abord."; if (_nf.seq && _nf.seq !== _nh.sequenceID) return "ERR:La séquence a changé.";
var _nk = sfxItem(_nf.f); if (!_nk) return "ERR:Son introuvable : " + _nf.nom;
var _nl = Number(_nh.timebase), _nm = RT_TICKS, _nn = Number(_nf.cible), _no = _nn - _nf.pic / _nf.v * _nm, _np = 0; if (_no < 0) { _np = -_no / _nm * _nf.v; _no = 0; }
_no = Math.round(_no / _nl) * _nl; var _nq = _no + (_nf.fin - _np) / _nf.v * _nm, _nr = _nl * 4, _ns = _no + (_nf.duree - _np) * _nm; if (_nq - _no < _nl * 2) return "ERR:Son trop court à cet endroit.";
var _nt = _nf.ancien ? sfxTrouve(_nh, _nf.ancien.piste, _nf.ancien.start) : null, _nu = _nt ? _nf.ancien.piste : -1; if (_nt) _nt.remove(false, false);
function _nv(_o5) { var _o6 = _nh.audioTracks[_o5]; try { if (_o6.isLocked() || _o6.isMuted()) return false; } catch (_o8) {} for (var _o7 = 0; _o7 < _o6.clips.numItems; _o7++) if (Number(_o6.clips[_o7].start.ticks) < Math.max(_nq, _ns) + _nr && Number(_o6.clips[_o7].end.ticks) > _no - _nr) return false; return true; }
var _nw = _nu >= 0 && _nv(_nu) ? _nu : -1; for (_nj = 1; _nj < _nh.audioTracks.numTracks && _nw < 0; _nj++) if (_nv(_nj)) _nw = _nj;
app.enableQE(); if (_nw < 0) { var _nx = _nh.audioTracks.numTracks; qe.project.getActiveSequence().addTracks(0, 0, 1, 1, _nx); if (_nh.audioTracks.numTracks <= _nx) return "ERR:Ajoute une piste audio libre."; _nw = _nx; }
_nk.setInPoint(_np, 4); _nk.setOutPoint(_nf.duree, 4); var _ny = _nh.audioTracks[_nw]; _ny.overwriteClip(_nk, rtT(_no));
for (_ni = 0; _ni < _ny.clips.numItems; _ni++) if (Math.abs(Number(_ny.clips[_ni].start.ticks) - _no) < _nl / 2) _ng = _ny.clips[_ni]; if (!_ng) return "ERR:Son non posé.";
_ng.name = SFX_NOM + _nf.nom; var _nz = 1;
if (Math.abs(_nf.v - 1) > 0.004) {
var _o0 = qe.project.getActiveSequence().getAudioTrackAt(_nw), _o1 = null; for (_ni = 0; _ni < _o0.numItems; _ni++) { var _o2 = _o0.getItemAt(_ni); if (_o2 && _o2.type === "Clip" && String(_o2.start.ticks) === String(_ng.start.ticks)) _o1 = _o2; }
if (_o1) _o1.setSpeed(_nf.v, "", false, false, false); _nz = Number(_ng.getSpeed()) || 1;
}
_ng.end = rtT(Number(_ng.start.ticks) + Math.max(_nl, Math.round((_nf.fin - _np) / _nz * _nm / _nl) * _nl));
var _o3 = _nn - (Number(_ng.start.ticks) + (_nf.pic - _np) / _nz * _nm); if (!_np && Math.abs(_o3) > _nl / 2 && Math.abs(_o3) < _nr) { var _o4 = new Time(); _o4.ticks = String(Math.round(_o3 / _nl) * _nl); _ng.move(_o4); }
_ng.components[0].properties[1].setValue(Math.pow(10, (Math.min(15, _nf.db) - 15) / 20), true);
return "OK:" + _nw + "/" + _ng.start.ticks + "/" + Math.round((Number(_ng.start.ticks) + (_nf.pic - _np) / _nz * _nm - _nn) / _nm * 1000) + "/" + Math.round(_nz * 100);
} catch (_o9) { try { if (_ng) _ng.remove(false, false); } catch (_oa) {} return "ERR:" + _o9.toString() + " (ligne " + _o9.line + ")"; }
}
function sfxEnleve(_ob) {
try {
var _oc = app.project.activeSequence, _od = 0, _oe, _of, _og; if (!_oc) return "ERR:Ouvre une séquence d'abord.";
if (_ob) { for (_oe = 0; _oe < _ob.length; _oe++) { _og = sfxTrouve(_oc, _ob[_oe][0], _ob[_oe][1]); if (_og) { _og.remove(false, false); _od++; } } return "OK:" + _od; }
var _oh = Number(_oc.getPlayerPosition().ticks); for (_of = _oc.audioTracks.numTracks - 1; _of >= 0 && !_od; _of--) for (_oe = 0; _oe < _oc.audioTracks[_of].clips.numItems; _oe++) { _og = _oc.audioTracks[_of].clips[_oe]; if (_og.name.indexOf(SFX_NOM) === 0 && Number(_og.start.ticks) <= _oh && Number(_og.end.ticks) > _oh) { _og.remove(false, false); _od++; break; } }
return "OK:" + _od;
} catch (_oi) { return "ERR:" + _oi.toString(); }
}

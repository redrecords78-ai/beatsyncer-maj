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
function bsPreviewSelectedShift(_2u) {
try {
var _2v = parseFloat(_2u);
if (isNaN(_2v)) return "ERR:bad_anchor";
var _2w = app.project.activeSequence;
if (!_2w) return "ERR:no_sequence";
var _2x = _2w.getSelection();
if (!_2x || _2x.length === 0) return "ERR:no_selection";
var _2y = [];
var _2z = 0;
for (var _30 = 0; _30 < _2x.length; _30++) {
var _31 = _2x[_30];
var _32 = null;
try { _32 = _31.projectItem.getMarkers(); } catch (_36) {}
if (!_32 || _32.numMarkers === 0) continue;
var _33 = _32.getFirstMarker().start.seconds;
var _34 = _31.start.seconds + (_33 - _31.inPoint.seconds);
var _35 = _2v - _34;
_2y.push(_31.name + " : " + (_35 >= 0 ? "+" : "") + (Math.round(_35 * 100) / 100) + "s");
_2z++;
}
if (_2z === 0) return "ERR:no_marked_selection";
return "OK:" + _2z + "::" + _2y.join("  |  ");
} catch (_37) { return "ERR:" + _37.toString(); }
}
function bsMoveSelectedToAnchor(_38) {
try {
var _39 = parseFloat(_38);
if (isNaN(_39)) return "ERR:bad_anchor";
var _3a = app.project.activeSequence;
if (!_3a) return "ERR:no_sequence";
var _3b = _3a.getSelection();
if (!_3b || _3b.length === 0) return "ERR:no_selection";
var _3c = 0, _3d = 0, _3e = 0;
for (var _3f = 0; _3f < _3b.length; _3f++) {
var _3g = _3b[_3f];
var _3h = null;
try { _3h = _3g.projectItem.getMarkers(); } catch (_3p) {}
if (!_3h || _3h.numMarkers === 0) continue;
var _3i = _3h.getFirstMarker().start.seconds;
var _3j = _3g.start.seconds + (_3i - _3g.inPoint.seconds);
var _3k = _39 - _3j;
var _3l = _3g.start.seconds + _3k;
if (Math.abs(_3k) < 0.0005) { _3c++; continue; }
if (_3l >= -0.0001) {
_3g.move(_3k);
_3c++;
} else {
var _3m = false;
try {
var _3n = _3i - _3g.inPoint.seconds - _39;
var _3o = new Time();
_3o.seconds = _3g.inPoint.seconds + _3n;
_3g.inPoint = _3o;
_3g.move(-_3g.start.seconds);
_3m = true;
} catch (_3q) { _3m = false; }
if (_3m) { _3d++; } else { _3e++; }
}
}
return "OK:" + _3c + " glisses / " + _3d + " rognes / " + _3e + " echoues";
} catch (_3r) { return "ERR:" + _3r.toString(); }
}
function bsSecToTC(_3s, _3t, _3u) {
var _3v = Math.round(_3s * _3t);
if (_3u) {
var _3w = Math.round(_3t) / 15, _3x = Math.round(_3t) * 60 - _3w, _3y = _3x * 10 + _3w, _3z = Math.floor(_3v / _3y), _40 = _3v % _3y;
_3v += 9 * _3w * _3z + (_40 > _3w ? _3w * Math.floor((_40 - _3w) / _3x) : 0);
}
var _41 = _3v % Math.round(_3t);
var _42 = Math.floor(_3v / Math.round(_3t));
var _43 = _42 % 60;
var _44 = Math.floor(_42 / 60) % 60;
var _45 = Math.floor(_42 / 3600);
function _46(_47) { return (_47 < 10 ? "0" : "") + _47; }
return _46(_45) + ":" + _46(_44) + ":" + _46(_43) + ":" + _46(_41);
}
function bsCutMeasures(_48, _49) {
try {
var _4a = app.project.activeSequence;
if (!_4a) return "ERR:no_sequence";
if (!_48) return "ERR:no_times";
app.enableQE();
var _4b = qe.project.getActiveSequence();
if (!_4b) return "ERR:qe_no_sequence";
var _4c = _4a.getSettings();
var _4d = 254016000000 / _4c.videoFrameRate.ticks;
var _4e = _48.split(",");
var _4f = _4b.numVideoTracks;
var _4g = _4b.numAudioTracks;
var _4h = 0, _4i = [];
for (var _4j = 0; _4j < _4a.videoTracks.numTracks; _4j++) {
_4i[_4j] = [];
for (var _4k = 0; _4k < _4a.videoTracks[_4j].clips.numItems; _4k++) {
var _4l = _4a.videoTracks[_4j].clips[_4k];
if (rtEstRed(_4l)) _4i[_4j].push([_4l.start.seconds, _4l.end.seconds]);
}
}
function _4m(_4u, _4v) {
var _4w = _4i[_4u] || [];
for (var _4x = 0; _4x < _4w.length; _4x++) if (_4v > _4w[_4x][0] && _4v < _4w[_4x][1]) return true;
return false;
}
for (var _4n = 0; _4n < _4e.length; _4n++) {
var _4o = parseFloat(_4e[_4n]);
if (isNaN(_4o) || _4o < 0) continue;
var _4p = bsSecToTC(_4o, _4d, _4a.videoDisplayFormat === 102 || _4a.videoDisplayFormat === 106);
for (var _4q = 0; _4q < _4f; _4q++) {
var _4r = _4b.getVideoTrackAt(_4q);
if (_4r && !_4m(_4q, _4o)) _4r.razor(_4p);
}
if (_49 === "1" || _49 === true) {
for (var _4s = 0; _4s < _4g; _4s++) {
var _4t = _4b.getAudioTrackAt(_4s);
if (_4t) _4t.razor(_4p);
}
}
_4h++;
}
if (_49 === "1" || _49 === true) try { bsRattache(_4a); } catch (_4y) {}
return "OK:" + _4h;
} catch (_4z) {
return "ERR:" + _4z.toString();
}
}
function bsDuplicateSequence() {
try {
var _50 = app.project.activeSequence;
if (!_50) return "ERR:no_sequence";
var _51 = app.project.sequences, _52 = {}, _53;
for (_53 = 0; _53 < _51.numSequences; _53++) _52[_51[_53].sequenceID] = 1;
_50.clone();
_51 = app.project.sequences;
var _54 = null;
for (_53 = 0; _53 < _51.numSequences; _53++) if (!_52[_51[_53].sequenceID]) _54 = _51[_53];
if (_54) {
app.project.openSequence(_54.sequenceID);
return "OK:" + _54.name;
}
return "OK:copie creee (ouvre-la dans le panneau Projet)";
} catch (_55) {
return "ERR:" + _55.toString();
}
}
function bsCutAtPlayhead(_56) {
try {
var _57 = app.project.activeSequence;
if (!_57) return "ERR:no_sequence";
var _58 = _57.getPlayerPosition();
return bsCutMeasures("" + _58.seconds, _56);
} catch (_59) {
return "ERR:" + _59.toString();
}
}
function bsGetProjectName() {
try {
if (!app.project) return "ERR:no_project";
return "OK:" + app.project.name;
} catch (_5a) {
return "ERR:" + _5a.toString();
}
}
function bsPing() {
try {
var _5b = app.project.activeSequence;
if (!_5b) return "ERR:no_sequence";
return "OK:" + _5b.name;
} catch (_5c) {
return "ERR:" + _5c.toString();
}
}
function bsGapTargetTracks(_5d) {
var _5e = _5d.getSelection();
var _5f = {}, _5g = false;
if (_5e && _5e.length) {
for (var _5h = 0; _5h < _5e.length; _5h++) {
if (_5e[_5h] && _5e[_5h].nodeId != null) { _5f[_5e[_5h].nodeId] = true; _5g = true; }
}
}
var _5i = [];
function _5j(_5k, _5l) {
for (var _5m = 0; _5m < _5k.numTracks; _5m++) {
var _5n = _5k[_5m];
if (!_5g) { _5i.push({ track: _5n, label: _5l + (_5m + 1) }); continue; }
for (var _5o = 0; _5o < _5n.clips.numItems; _5o++) {
if (_5n.clips[_5o] && _5f[_5n.clips[_5o].nodeId]) { _5i.push({ track: _5n, label: _5l + (_5m + 1) }); break; }
}
}
}
_5j(_5d.videoTracks, "V");
_5j(_5d.audioTracks, "A");
return { tracks: _5i, hasSel: _5g };
}
function bsGapPlanForTrack(_5p) {
var _5q = [];
for (var _5r = 0; _5r < _5p.clips.numItems; _5r++) {
var _5s = false; try { _5s = _5p.clips[_5r].isAdjustmentLayer(); } catch (_61) {}
if (_5p.clips[_5r].name.indexOf("RED ") === 0) _5s = true;
if (!_5s) _5q.push(_5p.clips[_5r]);
}
_5q.sort(function (_62, _63) { return _62.start.seconds - _63.start.seconds; });
var _5t = [], _5u = 0, _5v = 0, _5w = 0.0005;
if (_5q.length < 2) return { gaps: 0, recovered: 0, plan: _5t };
var _5x = _5q[0].end.seconds;
for (var _5y = 1; _5y < _5q.length; _5y++) {
var _5z = _5q[_5y];
var _60 = _5z.start.seconds - _5x;
if (_60 > _5w) { _5v += _60; _5u++; }
if (_5v > _5w) _5t.push({ item: _5z, shift: -_5v, d: _5z.start.seconds, f: _5z.end.seconds });
_5x = _5z.end.seconds;
}
return { gaps: _5u, recovered: _5v, plan: _5t };
}
function bsCle(_64, _65) { var _66 = ""; try { _66 = _64.projectItem.nodeId; } catch (_67) {} return _66 ? _66 + "|" + Math.round(_64.start.seconds / _65) + "|" + Math.round(_64.end.seconds / _65) : ""; }
function bsCarteSons(_68) {
var _69 = {}, _6a = Number(_68.timebase) / 254016000000;
for (var _6b = 0; _6b < _68.audioTracks.numTracks; _6b++) for (var _6c = 0; _6c < _68.audioTracks[_6b].clips.numItems; _6c++) {
var _6d = _68.audioTracks[_6b].clips[_6c], _6e = bsCle(_6d, _6a); if (_6e) (_69[_6e] = _69[_6e] || []).push(_6d);
}
return { M: _69, im: _6a };
}
function bsLies(_6f, _6g) {
var _6h = [], _6i = {}, _6j;
_6i[_6f.nodeId] = 1;
function _6k(_6n) { if (_6n && !_6i[_6n.nodeId]) { _6i[_6n.nodeId] = 1; _6h.push(_6n); } }
try { var _6l = _6f.getLinkedItems(); for (_6j = 0; _6l && _6j < _6l.numItems; _6j++) _6k(_6l[_6j]); } catch (_6o) {}
var _6m = _6g.M[bsCle(_6f, _6g.im)] || []; for (_6j = 0; _6j < _6m.length; _6j++) _6k(_6m[_6j]);
return _6h;
}
function bsRattache(_6p) {
if (typeof _6p.linkSelection !== "function") return 0;
var _6q = bsCarteSons(_6p), _6r = 0, _6s = [], _6t, _6u, _6v, _6w, _6x;
var _6y = []; for (_6t = 0; _6t < _6p.videoTracks.numTracks; _6t++) _6y.push(_6p.videoTracks[_6t]); for (_6t = 0; _6t < _6p.audioTracks.numTracks; _6t++) _6y.push(_6p.audioTracks[_6t]);
for (_6t = 0; _6t < _6y.length; _6t++) { _6w = _6y[_6t].clips; for (_6u = 0; _6u < _6w.numItems; _6u++) if (_6w[_6u].isSelected()) { _6s.push(_6w[_6u]); _6w[_6u].setSelected(false, false); } }
for (_6t = 0; _6t < _6p.videoTracks.numTracks; _6t++) {
_6w = _6p.videoTracks[_6t].clips;
for (_6u = 0; _6u < _6w.numItems; _6u++) {
_6x = _6w[_6u]; var _6z = null; try { _6z = _6x.getLinkedItems(); } catch (_71) {}
if (_6z && _6z.numItems > 1) continue;
var _70 = _6q.M[bsCle(_6x, _6q.im)]; if (!_70) continue;
_6x.setSelected(true, false); for (_6v = 0; _6v < _70.length; _6v++) _70[_6v].setSelected(true, false);
_6p.linkSelection(); _6r++;
_6x.setSelected(false, false); for (_6v = 0; _6v < _70.length; _6v++) _70[_6v].setSelected(false, false);
}
}
for (_6u = 0; _6u < _6s.length; _6u++) _6s[_6u].setSelected(true, false);
return _6r;
}
function bsGapPlans(_72, _73) {
var _74 = {}, _75 = [], _76, _77, _78, _79;
for (_76 = 0; _76 < _72.tracks.length; _76++) if (_72.tracks[_76].label.charAt(0) === "V") {
var _7a = _72.tracks[_76].track.clips;
for (_77 = 0; _77 < _7a.numItems; _77++) { _79 = bsLies(_7a[_77], _73); for (_78 = 0; _78 < _79.length; _78++) _74[_79[_78].nodeId] = 1; }
}
for (_76 = 0; _76 < _72.tracks.length; _76++) {
var _7b = _72.tracks[_76], _7c = false;
if (_7b.label.charAt(0) === "A") for (_77 = 0; _77 < _7b.track.clips.numItems && !_7c; _77++) if (_74[_7b.track.clips[_77].nodeId]) _7c = true;
if (!_7c) _75.push({ label: _7b.label, p: bsGapPlanForTrack(_7b.track) });
}
return _75;
}
function bsPlanCommun(_7d) {
var _7e = Number(_7d.timebase) / 254016000000, _7f = bsCarteSons(_7d), _7g = [], _7h = [], _7i = {}, _7j = [], _7k, _7l, _7m, _7n, _7o, _7p, _7q;
for (_7k = 0; _7k < _7d.videoTracks.numTracks; _7k++) {
_7o = [];
for (_7l = 0; _7l < _7d.videoTracks[_7k].clips.numItems; _7l++) {
_7n = _7d.videoTracks[_7k].clips[_7l];
_7p = { item: _7n, d: _7n.start.seconds, f: _7n.end.seconds, red: rtEstRed(_7n), calque: _7n.name.indexOf("RED ") === 0 };
try { if (_7n.isAdjustmentLayer()) _7p.calque = true; } catch (_7y) {}
_7p.ref = _7p.d; _7o.push(_7p);
if (!_7p.calque && !_7p.red) { _7g.push(_7p); _7q = bsLies(_7n, _7f); for (_7m = 0; _7m < _7q.length; _7m++) _7i[_7q[_7m].nodeId] = _7p.d; }
}
_7h.push(_7o);
}
_7g.sort(function (_7z, _80) { return _7z.d - _80.d; });
for (_7k = 0; _7k < _7h.length; _7k++) for (_7l = 0; _7l < _7h[_7k].length; _7l++) if (_7h[_7k][_7l].red) {
_7p = _7h[_7k][_7l];
for (_7m = 0; _7m < _7g.length; _7m++) if (_7g[_7m].d >= _7p.d - _7e / 2 && _7g[_7m].d < Math.min(_7p.f, _7p.d + 12.5 * _7e)) { _7p.ref = _7g[_7m].d; break; }
}
for (_7k = 0; _7k < _7d.audioTracks.numTracks; _7k++) {
_7o = [];
for (_7l = 0; _7l < _7d.audioTracks[_7k].clips.numItems; _7l++) {
_7n = _7d.audioTracks[_7k].clips[_7l]; _7p = { item: _7n, d: _7n.start.seconds, f: _7n.end.seconds };
_7p.ref = _7i[_7n.nodeId] !== undefined ? _7i[_7n.nodeId] : _7p.d; _7o.push(_7p);
}
_7h.push(_7o);
}
for (_7k = 0; _7k < _7h.length; _7k++) _7h[_7k].sort(function (_81, _82) { return _81.d - _82.d; });
var _7r = _7g.length ? _7g[0].f : 0;
for (_7l = 1; _7l < _7g.length; _7l++) { if (_7g[_7l].d - _7r > _7e / 2) _7j.push({ b: _7g[_7l].d, a: _7g[_7l].d - _7r }); _7r = Math.max(_7r, _7g[_7l].f); }
function _7s(_83) { var _84 = 0; for (var _85 = 0; _85 < _7j.length; _85++) if (!_7j[_85].non && _7j[_85].b <= _83 + _7e / 2) _84 += _7j[_85].a; return _84; }
var _7t = 0, _7u, _7v;
for (_7u = 0; _7u < _7j.length; _7u++) _7j[_7u].non = true;
for (_7u = 0; _7u < _7j.length; _7u++) {
_7j[_7u].non = false; _7v = false;
for (_7k = 0; _7k < _7h.length && !_7v; _7k++) for (_7l = 1; _7l < _7h[_7k].length; _7l++) if (_7h[_7k][_7l].d - _7s(_7h[_7k][_7l].ref) < _7h[_7k][_7l - 1].f - _7s(_7h[_7k][_7l - 1].ref) - _7e / 2) { _7v = true; break; }
if (_7v) { _7j[_7u].non = true; _7t++; }
}
var _7w = 0, _7x = 0;
for (_7u = 0; _7u < _7j.length; _7u++) if (!_7j[_7u].non) { _7w++; _7x += _7j[_7u].a; }
return { P: _7h, n: _7w, s: _7x, laisses: _7t, recul: _7s, im: _7e };
}
function bsLaisses(_86) { return _86 ? "  |  " + _86 + " vide(s) laisse(s) : un clip ou un son passe par-dessus" : ""; }
function bsCloseGapsPreview() {
try {
var _87 = app.project.activeSequence;
if (!_87) return "ERR:no_sequence";
var _88 = bsGapTargetTracks(_87);
if (!_88.hasSel) {
var _89 = bsPlanCommun(_87);
if (!_89.n && !_89.laisses) return "ERR:no_gaps_all";
return "OK:(tout le montage)  |  " + _89.n + " vide(s) sans image, " + (Math.round(_89.s * 100) / 100) + "s a recuperer" + bsLaisses(_89.laisses);
}
var _8a = [], _8b = 0;
var _8c = bsGapPlans(_88, bsCarteSons(_87));
for (var _8d = 0; _8d < _8c.length; _8d++) {
var _8e = _8c[_8d].p;
if (_8e.gaps > 0) {
_8b += _8e.gaps;
_8a.push(_8c[_8d].label + " : " + _8e.gaps + " vide(s), " + (Math.round(_8e.recovered * 100) / 100) + "s a recuperer");
}
}
if (_8b === 0) return "ERR:no_gaps";
return "OK:(pistes selectionnees)  |  " + _8a.join("  |  ");
} catch (_8f) {
return "ERR:" + _8f.toString();
}
}
function bsCloseGaps() {
try {
var _8g = app.project.activeSequence;
if (!_8g) return "ERR:no_sequence";
var _8h = bsGapTargetTracks(_8g);
if (!_8h.hasSel) {
var _8i = bsPlanCommun(_8g), _8j, _8k, _8l, _8m;
if (!_8i.n) return _8i.laisses ? "ERR:gaps_blocked" : "ERR:no_gaps_all";
for (_8j = 0; _8j < _8i.P.length; _8j++) for (_8k = 0; _8k < _8i.P[_8j].length; _8k++) {
_8l = _8i.P[_8j][_8k]; _8m = _8i.recul(_8l.ref);
if (_8m && Math.abs(_8l.item.start.seconds - _8l.d) < _8i.im / 2) _8l.item.move(-_8m);
}
return "OK:" + _8i.n + " vide(s) ferme(s) sur tout le montage, " + (Math.round(_8i.s * 100) / 100) + "s recuperes" + bsLaisses(_8i.laisses);
}
var _8n = 0, _8o = 0, _8p = 0;
var _8q = bsCarteSons(_8g), _8r = bsGapPlans(_8h, _8q), _8s = Number(_8g.timebase) / 254016000000, _8t, _8u, _8v, _8w = [], _8x = [];
for (_8t = 0; _8t < _8r.length; _8t++) if (_8r[_8t].label.charAt(0) === "V") _8x = _8x.concat(_8r[_8t].p.plan);
for (_8t = 0; _8t < _8g.videoTracks.numTracks; _8t++) for (_8u = 0; _8u < _8g.videoTracks[_8t].clips.numItems; _8u++) {
var _8y = _8g.videoTracks[_8t].clips[_8u]; if (!rtEstRed(_8y)) continue;
var _8z = _8y.start.seconds, _8k = _8y.end.seconds, _90 = null, _91 = null;
for (_8v = 0; _8v < _8x.length; _8v++) {
if (_8x[_8v].d >= _8z - _8s / 2 && _8x[_8v].d < Math.min(_8k, _8z + 12.5 * _8s) && (!_90 || _8x[_8v].d < _90.d)) _90 = _8x[_8v];
if (_8x[_8v].d <= _8z && _8x[_8v].f > _8z) _91 = _8x[_8v];
}
_90 = _90 || _91; if (_90) _8w.push({ item: _8y, y: _8z, shift: _90.shift });
}
_8w.sort(function (_95, _96) { return _95.y - _96.y; });
for (_8t = 0; _8t < _8r.length; _8t++) if (_8r[_8t].label.charAt(0) === "V") for (_8u = 0; _8u < _8r[_8t].p.plan.length; _8u++) _8r[_8t].p.plan[_8u].sons = bsLies(_8r[_8t].p.plan[_8u].item, _8q);
for (_8t = 0; _8t < _8r.length; _8t++) {
var _92 = _8r[_8t].p;
if (_92.gaps === 0) continue;
for (_8u = 0; _8u < _92.plan.length; _8u++) {
var _93 = _92.plan[_8u], _94 = _93.sons || [];
_93.item.move(_93.shift);
for (_8v = 0; _8v < _94.length; _8v++) if (Math.abs(_94[_8v].start.seconds - _93.d) < _8s / 2) _94[_8v].move(_93.shift);
}
_8n += _92.gaps;
_8o += _92.recovered;
_8p++;
}
for (_8t = 0; _8t < _8w.length; _8t++) _8w[_8t].item.move(_8w[_8t].shift);
if (_8n === 0) return "ERR:no_gaps";
return "OK:" + _8n + " vide(s) ferme(s) sur " + _8p + " piste(s), " + (Math.round(_8o * 100) / 100) + "s recuperes";
} catch (_97) {
return "ERR:" + _97.toString();
}
}
var BS_DIR = (function () {
try { return File($.fileName).parent.fsName; } catch (_98) { return ""; }
})();
function bsTrouveCadences() {
var _99 = [];
if (BS_DIR) _99.push(BS_DIR + "/cadences.txt");
try {
_99.push(Folder.userData.fsName + "/Adobe/CEP/extensions/ClaudePanel/cadences.txt");
} catch (_9c) {}
_99.push("F:/CLAUDE/PREMIERE/ClaudePanel/cadences.txt");
for (var _9a = 0; _9a < _99.length; _9a++) {
var _9b = new File(_99[_9a]);
if (_9b.exists) return { file: _9b, tries: _99.join(" | ") };
}
return { file: null, tries: _99.join(" | ") };
}
function bsLisCadences() {
var _9d = bsTrouveCadences();
if (!_9d.file) return { table: null, n: 0, err: "ERR:no_cadences_file:" + _9d.tries };
_9d.file.encoding = "UTF-8";
_9d.file.open("r");
var _9e = _9d.file.read();
_9d.file.close();
var _9f = {}, _9g = 0, _9h = _9e.split(/[\r\n]+/);
for (var _9i = 0; _9i < _9h.length; _9i++) {
var _9j = _9h[_9i];
if (!_9j || _9j.charAt(0) === "#") continue;
var _9k = _9j.lastIndexOf("=");
if (_9k < 1) continue;
_9f[_9j.substring(0, _9k).toUpperCase()] = _9j.substring(_9k + 1);
_9g++;
}
if (_9g === 0) return { table: null, n: 0, err: "ERR:cadences_vide" };
return { table: _9f, n: _9g, err: null };
}
function bsCadencesDiag() {
try {
var _9l = bsTrouveCadences();
if (!_9l.file) return "OK:INTROUVABLE. Cherche dans : " + _9l.tries;
var _9m = bsLisCadences();
return "OK:Trouve -> " + _9l.file.fsName + " (" + _9m.n + " rushs)";
} catch (_9n) {
return "ERR:" + _9n.toString();
}
}
function bsListeMedias() {
try {
var _9o = app.project.activeSequence;
if (!_9o) return "ERR:no_sequence";
var _9p = {}, _9q = [];
for (var _9r = 0; _9r < _9o.videoTracks.numTracks; _9r++) {
var _9s = _9o.videoTracks[_9r];
for (var _9t = 0; _9t < _9s.clips.numItems; _9t++) {
var _9u = "";
try { var _9v = _9s.clips[_9t].projectItem; if (_9v) _9u = String(_9v.getMediaPath()); } catch (_9w) {}
if (_9u && !_9p[_9u]) { _9p[_9u] = true; _9q.push(_9u); }
}
}
return "OK:" + _9q.join("\n");
} catch (_9x) {
return "ERR:" + _9x.toString();
}
}
function bsColorByCadence(_9y, _9z) {
try {
var _a0 = bsLisCadences();
if (_a0.err) return _a0.err;
var _a1 = _a0.table;
var _a2 = parseInt(_9y, 10), _a3 = parseInt(_9z, 10);
if (isNaN(_a2) || isNaN(_a3)) return "ERR:bad_color";
var _a4 = 2;
if (typeof ProjectItemType !== "undefined" && ProjectItemType.BIN !== undefined) {
_a4 = ProjectItemType.BIN;
}
var _a5 = 0, _a6 = 0, _a7 = 0, _a8 = 0;
function _a9(_ab) {
if (!_ab) return "";
var _ac = String(_ab).replace(/\\/g, "/");
_ac = _ac.substring(_ac.lastIndexOf("/") + 1);
var _ad = _ac.lastIndexOf(".");
if (_ad > 0) _ac = _ac.substring(0, _ad);
return _ac.toUpperCase();
}
function _aa(_ae) {
var _af = _ae.children;
for (var _ag = 0; _ag < _af.numItems; _ag++) {
var _ah = _af[_ag];
if (_ah.type === _a4) { _aa(_ah); continue; }
var _ai = _a1[_a9(_ah.name)];
if (_ai === undefined) {
try { _ai = _a1[_a9(_ah.getMediaPath())]; } catch (_aj) {}
}
if (_ai === undefined) { _a7++; continue; }
if (typeof _ah.setColorLabel !== "function") { _a8++; continue; }
if (_ai === "50")      { _ah.setColorLabel(_a2); _a5++; }
else if (_ai === "25") { _ah.setColorLabel(_a3); _a6++; }
else                   { _a7++; }
}
}
_aa(app.project.rootItem);
if (_a8 > 0 && _a5 + _a6 === 0) return "ERR:no_setcolorlabel";
return "OK:" + _a5 + "/" + _a6 + "/" + _a7;
} catch (_ak) {
return "ERR:" + _ak.toString();
}
}
function bsMembres(_al, _am) {
var _an = [];
try {
var _ao = _al.reflect;
var _ap = [_ao.properties, _ao.methods];
for (var _aq = 0; _aq < _ap.length; _aq++) {
var _ar = _ap[_aq];
if (!_ar) continue;
for (var _as = 0; _as < _ar.length; _as++) {
var _at = String(_ar[_as].name);
if (!_am || _am.test(_at)) _an.push(_at);
}
}
} catch (_au) {}
return _an;
}
function bsDiagLabelApi() {
try {
var _av = app.project.activeSequence;
if (!_av) return "ERR:no_sequence";
var _aw = null;
for (var _ax = 0; _ax < _av.videoTracks.numTracks && !_aw; _ax++) {
var _ay = _av.videoTracks[_ax];
if (_ay.clips.numItems > 0) _aw = _ay.clips[0];
}
if (!_aw) return "ERR:no_clip";
var _az = [];
_az.push("TrackItem « " + _aw.name + " » :");
_az.push("  setColorLabel = " + (typeof _aw.setColorLabel)
+ " | getColorLabel = " + (typeof _aw.getColorLabel)
+ " | setSelected = " + (typeof _aw.setSelected));
var _b0 = bsMembres(_aw, /color|label|etiquette/i);
_az.push("  membres couleur/label : " + (_b0.length ? _b0.join(", ") : "aucun"));
var _b1 = bsMembres(_aw, null);
_az.push("  TOUS les membres (" + _b1.length + ") : " + (_b1.length ? _b1.join(", ") : "reflexion indisponible"));
try {
app.enableQE();
var _b2 = qe.project.getActiveSequence();
if (_b2) {
var _b3 = null;
for (var _b4 = 0; _b4 < _b2.numVideoTracks && !_b3; _b4++) {
var _b5 = _b2.getVideoTrackAt(_b4);
if (_b5 && _b5.numItems > 0) {
for (var _b6 = 0; _b6 < _b5.numItems && !_b3; _b6++) {
var _b7 = _b5.getItemAt(_b6);
if (_b7 && String(_b7.type) !== "Empty") _b3 = _b7;
}
}
}
if (_b3) {
_az.push("QE item « " + _b3.name + " » (type " + _b3.type + ") :");
_az.push("  setColorLabel = " + (typeof _b3.setColorLabel));
var _b8 = bsMembres(_b3, /color|label|etiquette/i);
_az.push("  membres couleur/label : " + (_b8.length ? _b8.join(", ") : "aucun"));
var _b9 = bsMembres(_b3, null);
_az.push("  TOUS les membres QE (" + _b9.length + ") : " + (_b9.length ? _b9.join(", ") : "reflexion indisponible"));
} else {
_az.push("QE : aucun item trouve.");
}
} else {
_az.push("QE : sequence inaccessible.");
}
} catch (_ba) {
_az.push("QE : indisponible (" + _ba.toString() + ")");
}
return "OK:" + _az.join("\n");
} catch (_bb) {
return "ERR:" + _bb.toString();
}
}
function bsColorTimeline(_bc, _bd) {
try {
var _be = app.project.activeSequence;
if (!_be) return "ERR:no_sequence";
var _bf = bsLisCadences();
if (_bf.err) return _bf.err;
var _bg = _bf.table;
var _bh = parseInt(_bc, 10), _bi = parseInt(_bd, 10);
if (isNaN(_bh) || isNaN(_bi)) return "ERR:bad_color";
function _bj(_c8) {
if (!_c8) return "";
var _c9 = String(_c8).replace(/\\/g, "/");
_c9 = _c9.substring(_c9.lastIndexOf("/") + 1);
var _ca = _c9.lastIndexOf(".");
if (_ca > 0) _c9 = _c9.substring(0, _ca);
return _c9.toUpperCase();
}
function _bk(_cb) {
var _cc;
try {
var _cd = _cb.projectItem;
if (_cd) {
_cc = _bg[_bj(_cd.name)];
if (_cc === undefined) {
try { _cc = _bg[_bj(_cd.getMediaPath())]; } catch (_ce) {}
}
}
} catch (_cf) {}
if (_cc === undefined) _cc = _bg[_bj(_cb.name)];
return _cc;
}
var _bl = 0, _bm = 0, _bn = 0, _bo = "aucune";
var _bp = false;
for (var _bq = 0; _bq < _be.videoTracks.numTracks && !_bp; _bq++) {
var _br = _be.videoTracks[_bq];
if (_br.clips.numItems > 0 && typeof _br.clips[0].setColorLabel === "function") _bp = true;
}
if (_bp) {
_bo = "TrackItem";
for (var _bs = 0; _bs < _be.videoTracks.numTracks; _bs++) {
var _bt = _be.videoTracks[_bs];
for (var _bu = 0; _bu < _bt.clips.numItems; _bu++) {
var _bv = _bt.clips[_bu];
var _bw = _bk(_bv);
if (_bw === "50")      { _bv.setColorLabel(_bh); _bl++; }
else if (_bw === "25") { _bv.setColorLabel(_bi); _bm++; }
else                   { _bn++; }
}
}
return "OK:" + _bl + "/" + _bm + "/" + _bn + "/" + _bo;
}
app.enableQE();
var _bx = qe.project.getActiveSequence();
if (!_bx) return "ERR:qe_no_sequence";
var _by = false;
for (var _bz = 0; _bz < _bx.numVideoTracks && !_by; _bz++) {
var _c0 = _bx.getVideoTrackAt(_bz);
if (!_c0) continue;
for (var _c1 = 0; _c1 < _c0.numItems && !_by; _c1++) {
var _c2 = _c0.getItemAt(_c1);
if (_c2 && typeof _c2.setColorLabel === "function") _by = true;
}
}
if (!_by) return "ERR:no_timeline_label_api";
_bo = "QE";
for (var _c3 = 0; _c3 < _bx.numVideoTracks; _c3++) {
var _c4 = _bx.getVideoTrackAt(_c3);
if (!_c4) continue;
for (var _c5 = 0; _c5 < _c4.numItems; _c5++) {
var _c6 = _c4.getItemAt(_c5);
if (!_c6 || String(_c6.type) === "Empty") continue;
var _c7 = _bg[_bj(_c6.name)];
if (_c7 === "50")      { _c6.setColorLabel(_bh); _bl++; }
else if (_c7 === "25") { _c6.setColorLabel(_bi); _bm++; }
else                    { _bn++; }
}
}
return "OK:" + _bl + "/" + _bm + "/" + _bn + "/" + _bo;
} catch (_cg) {
return "ERR:" + _cg.toString();
}
}
function bsSelectByCadence(_ch) {
try {
var _ci = app.project.activeSequence;
if (!_ci) return "ERR:no_sequence";
var _cj = (String(_ch) === "120" ||
String(_ch).toUpperCase() === "RALENTI");
var _ck = null;
if (!_cj) {
var _cl = bsLisCadences();
if (_cl.err) return _cl.err;
_ck = _cl.table;
}
function _cm(_d0) {
var _d1 = "";
try {
var _d2 = _d0.projectItem;
if (_d2) {
try { _d1 = String(_d2.getMediaPath()); } catch (_d3) {}
if (!_d1) _d1 = String(_d2.name);
}
} catch (_d4) {}
if (!_d1) _d1 = String(_d0.name);
return /\.mp4\s*$/i.test(_d1);
}
function _cn(_d5) {
if (!_d5) return "";
var _d6 = String(_d5).replace(/\\/g, "/");
_d6 = _d6.substring(_d6.lastIndexOf("/") + 1);
var _d7 = _d6.lastIndexOf(".");
if (_d7 > 0) _d6 = _d6.substring(0, _d7);
return _d6.toUpperCase();
}
function _co(_d8) {
var _d9;
try {
var _da = _d8.projectItem;
if (_da) {
_d9 = _ck[_cn(_da.name)];
if (_d9 === undefined) {
try { _d9 = _ck[_cn(_da.getMediaPath())]; } catch (_db) {}
}
}
} catch (_dc) {}
if (_d9 === undefined) _d9 = _ck[_cn(_d8.name)];
return _d9;
}
var _cp = null;
for (var _cq = 0; _cq < _ci.videoTracks.numTracks && !_cp; _cq++) {
if (_ci.videoTracks[_cq].clips.numItems > 0) _cp = _ci.videoTracks[_cq].clips[0];
}
if (!_cp) return "ERR:no_clip";
if (typeof _cp.setSelected !== "function") return "ERR:no_setselected";
var _cr = 0;
for (var _cs = 0; _cs < _ci.videoTracks.numTracks; _cs++) {
var _ct = _ci.videoTracks[_cs];
for (var _cu = 0; _cu < _ct.clips.numItems; _cu++) {
_ct.clips[_cu].setSelected(false, false);
}
}
for (var _cv = 0; _cv < _ci.videoTracks.numTracks; _cv++) {
var _cw = _ci.videoTracks[_cv];
for (var _cx = 0; _cx < _cw.clips.numItems; _cx++) {
var _cy = _cw.clips[_cx];
var _cz = _cj ? _cm(_cy)
: (_co(_cy) === String(_ch));
if (_cz) {
_cy.setSelected(true, true);
_cr++;
}
}
}
if (_cr === 0) return _cj ? "ERR:aucun_ralenti" : "ERR:aucun_clip_cadence";
return "OK:" + _cr;
} catch (_dd) {
return "ERR:" + _dd.toString();
}
}
function bsColorPreview() {
try {
var _de = bsLisCadences();
if (_de.err) return _de.err;
var _df = _de.table, _dg = _de.n;
var _dh = 2;
if (typeof ProjectItemType !== "undefined" && ProjectItemType.BIN !== undefined) {
_dh = ProjectItemType.BIN;
}
var _di = 0, _dj = 0, _dk = 0;
function _dl(_dn) {
if (!_dn) return "";
var _do = String(_dn).replace(/\\/g, "/");
_do = _do.substring(_do.lastIndexOf("/") + 1);
var _dp = _do.lastIndexOf(".");
if (_dp > 0) _do = _do.substring(0, _dp);
return _do.toUpperCase();
}
function _dm(_dq) {
var _dr = _dq.children;
for (var _ds = 0; _ds < _dr.numItems; _ds++) {
var _dt = _dr[_ds];
if (_dt.type === _dh) { _dm(_dt); continue; }
var _du = _df[_dl(_dt.name)];
if (_du === undefined) {
try { _du = _df[_dl(_dt.getMediaPath())]; } catch (_dv) {}
}
if (_du === "50")      _di++;
else if (_du === "25") _dj++;
else                   _dk++;
}
}
_dm(app.project.rootItem);
return "OK:" + _di + "/" + _dj + "/" + _dk + "/" + _dg;
} catch (_dw) {
return "ERR:" + _dw.toString();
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
function rtJson(_dx) {
if (_dx === null || _dx === undefined) return "null";
if (typeof _dx === "number") return isFinite(_dx) ? String(_dx) : "null";
if (typeof _dx === "boolean") return _dx ? "true" : "false";
if (_dx instanceof Array) { var _dy = []; for (var _dz = 0; _dz < _dx.length; _dz++) _dy.push(rtJson(_dx[_dz])); return "[" + _dy.join(",") + "]"; }
if (typeof _dx === "object") { var _e0 = []; for (var _e1 in _dx) if (_dx.hasOwnProperty(_e1)) _e0.push('"' + _e1 + '":' + rtJson(_dx[_e1])); return "{" + _e0.join(",") + "}"; }
return '"' + String(_dx).replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/[\r\n]+/g, " ") + '"';
}
function rtEstRed(_e2) { return _e2.name.indexOf("RED ") === 0 && _e2.isAdjustmentLayer(); }
function rtFins() {
var _e3 = app.project.activeSequence, _e4 = [], _e5, _e6, _e7, _e8; if (!_e3) return rtJson({ err: "Ouvre une séquence d'abord." });
for (_e5 = 0; _e5 < _e3.videoTracks.numTracks; _e5++) for (_e6 = 0; _e6 < _e3.videoTracks[_e5].clips.numItems; _e6++) { _e7 = _e3.videoTracks[_e5].clips[_e6]; if (!rtEstRed(_e7)) continue; _e8 = _e7.components[0].properties[0]; _e4.push({ p: _e5, s: String(_e7.start.ticks), nom: _e7.name, deja: _e8.isTimeVarying() ? 1 : 0, v: _e3.videoTracks[_e5].isLocked() ? 1 : 0 }); }
return rtJson({ id: _e3.sequenceID, fps: RT_TICKS / Number(_e3.timebase), L: _e4 });
}
function rtAdoucit(_e9, _ea, _eb) {
var _ec = app.project.activeSequence, _ed = 0, _ee, _ef, _eg, _eh, _ei, _ej, _ek, _el, _em, _en; if (!_ec || _ec.sequenceID !== _e9) return "ERR:La séquence a changé, recommence."; _ej = Number(_ec.timebase);
for (_ee = 0; _ee < _ea.length; _ee++) try {
_eh = null; for (_ef = 0; _ef < _ec.videoTracks[_ea[_ee].p].clips.numItems; _ef++) if (String(_ec.videoTracks[_ea[_ee].p].clips[_ef].start.ticks) === _ea[_ee].s) _eh = _ec.videoTracks[_ea[_ee].p].clips[_ef];
if (!_eh || !rtEstRed(_eh)) continue; _ei = _eh.components[0].properties[0];
if (_eb) { _ei.setTimeVarying(false); _ei.setValue(100, true); _ed++; continue; }
if (_ei.isTimeVarying() || Number(_ei.getValue()) < 99.9) continue; _ek = Math.round((Number(_eh.end.ticks) - Number(_eh.start.ticks)) / _ej); _el = Math.min(_ea[_ee].n, _ek - 2); if (_el < 2) continue;
_ei.setTimeVarying(true);
for (_eg = 0; _eg <= _el; _eg++) { _em = new Time(); _em.seconds = _eh.inPoint.seconds + (_ek - _el + _eg) * _ej / RT_TICKS; _en = 1 - _eg / _el; _ei.addKey(_em); _ei.setValueAtKey(_em, 100 * _en * _en * (3 - 2 * _en), _eg === _el); }
_ed++;
} catch (_eo) { return "ERR:" + _eo.toString() + " (" + _ed + " corrigées)"; }
return "OK:" + _ed;
}
function rtT(_ep) { var _eq = new Time(); _eq.ticks = String(Math.round(_ep)); return _eq; }
function rtDossier(_er) {
var _es = app.project.rootItem;
for (var _et = 0; _et < _es.children.numItems; _et++) if (_es.children[_et].name === RT_DOSSIER && _es.children[_et].type === 2) return _es.children[_et];
return _er ? _es.createBin(RT_DOSSIER) : null;
}
function rtNomModele(_eu) { return "RED calque " + _eu.frameSizeHorizontal + "x" + _eu.frameSizeVertical; }
function rtModele(_ev) {
var _ew = rtDossier(false); if (!_ew) return null;
for (var _ex = 0; _ex < _ew.children.numItems; _ex++) if (_ew.children[_ex].name === rtNomModele(_ev) && _ew.children[_ex].isAdjustmentLayer()) return _ew.children[_ex];
return null;
}
function rtEtat() {
try {
var _ey = app.project.activeSequence;
return rtJson({ projet: app.project.name, seq: _ey ? _ey.name : null, w: _ey ? Number(_ey.frameSizeHorizontal) : 0, h: _ey ? Number(_ey.frameSizeVertical) : 0, fps: _ey ? RT_TICKS / Number(_ey.timebase) : 0 });
} catch (_ez) { return rtJson({ err: _ez.toString() }); }
}
function rtAdj(_f0) { try { return _f0.isAdjustmentLayer(); } catch (_f1) { return false; } }
function rtOff(_f2) { try { return _f2.disabled === true; } catch (_f3) { return false; } }
function rtInfo(_f4) {
try {
var _f5 = app.project.activeSequence;
if (!_f5) return rtJson({ err: "Ouvre une séquence d'abord." });
var _f6 = Number(_f5.timebase), _f7 = RT_TICKS / _f6, _f8 = _f4 ? Number(_f4) : Number(_f5.getPlayerPosition().ticks), _f9 = _f6 * Math.round(_f7 * 0.5);
var _fa = null, _fb = [], _fc = -1, _fd = 0, _fe = 0, _ff, _fg, _fh, _fi, _fj, _fk;
for (_ff = _f5.videoTracks.numTracks - 1; _ff >= 0; _ff--) {
var _fl = _f5.videoTracks[_ff]; if (_fl.isMuted()) continue;
for (_fg = 0; _fg < _fl.clips.numItems; _fg++) {
_fh = _fl.clips[_fg]; _fi = Number(_fh.start.ticks); _fj = Number(_fh.end.ticks); _fk = Math.abs(_fi - _f8);
var _fm = _f8 >= _fi && _f8 < _fj, _fn = Math.abs(_fj - _f8) <= _f9;
if (_fj > _fe && !rtEstRed(_fh)) _fe = _fj;
if (!_fm && !_fn && _fk > _f9) continue;
if (rtEstRed(_fh) || rtOff(_fh)) continue;
var _fo = rtAdj(_fh);
if (_fm) { if (_fc < 0) _fc = _ff; if (!_fo && !_fd) _fd = _fj; }
if (_fo) continue;
if (_fk <= _f9 && (!_fa || _fk < _fa.e - _f6 / 2)) _fa = { e: _fk, piste: _ff, d: _fi, f: _fj };
if (_fn) _fb.push({ e: Math.abs(_fj - _f8), piste: _ff, f: _fj });
}
}
if (!_fd) _fc = -1;
_fb.sort(function (_fy, _fz) { return _fy.e - _fz.e; });
for (var _fp = 0; _fp < _fb.length; _fp++) {
var _fq = _fb[_fp]; if (_fa && !(_fq.e < _f6 * 1.01 && _fa.e > _f6 * 1.01)) break;
var _fr = null;
for (_ff = _fq.piste - 1; _ff >= 0 && !_fr; _ff--) {
if (_f5.videoTracks[_ff].isMuted()) continue;
for (_fg = 0; _fg < _f5.videoTracks[_ff].clips.numItems; _fg++) {
_fh = _f5.videoTracks[_ff].clips[_fg]; _fi = Number(_fh.start.ticks); _fj = Number(_fh.end.ticks);
if (_fi < _fq.f - _f6 / 2 && _fj > _fq.f + _f6 / 2 && !rtOff(_fh) && !rtAdj(_fh)) { _fr = { e: _fq.e, piste: _fq.piste, d: _fq.f, f: _fj }; break; }
}
}
if (_fr) { _fa = _fr; break; }
}
var _fs = { fps: _f7, im: _f6, w: Number(_f5.frameSizeHorizontal), h: Number(_f5.frameSizeVertical), pos: String(_f8), sousPiste: _fc, apresIci: Math.round((_fd - _f8) / _f6), avant: 0, apres: 0, fin: String(_fe), modele: rtModele(_f5) ? true : false, sequence: _f5.name, id: _f5.sequenceID };
if (_fa) {
_fs.coupe = String(_fa.d); _fs.piste = _fa.piste; _fs.apres = Math.round((_fa.f - _fa.d) / _f6);
for (var _ft = _f5.videoTracks.numTracks - 1; _ft >= 0; _ft--) {
if (_f5.videoTracks[_ft].isMuted()) continue;
for (var _fu = 0; _fu < _f5.videoTracks[_ft].clips.numItems; _fu++) {
var _fv = _f5.videoTracks[_ft].clips[_fu], _fw = Number(_fv.start.ticks), _fx = Number(_fv.end.ticks);
if (_fw < _fa.d - _f6 / 2 && _fx >= _fa.d - _f6 / 2 && !rtEstRed(_fv) && !rtOff(_fv) && !rtAdj(_fv)) _fs.avant = Math.max(_fs.avant, Math.round((_fa.d - _fw) / _f6));
}
}
}
return rtJson(_fs);
} catch (_g0) { return rtJson({ err: _g0.toString() + " (ligne " + _g0.line + ")" }); }
}
function rtModeleExport(_g1) {
var _g2 = app.project.activeSequence, _g3 = _g2.sequenceID;
try {
app.enableQE();
var _g4 = app.project.rootItem, _g5 = {}, _g6;
for (_g6 = 0; _g6 < _g4.children.numItems; _g6++) _g5[_g4.children[_g6].nodeId] = 1;
qe.project.newTransparentVideo(Number(_g2.frameSizeHorizontal), Number(_g2.frameSizeVertical), Number(_g2.timebase), 1, 1);
var _g7 = null; for (_g6 = 0; _g6 < _g4.children.numItems; _g6++) if (!_g5[_g4.children[_g6].nodeId]) _g7 = _g4.children[_g6];
if (!_g7) return "ERR:Vidéo transparente non créée.";
_g7.name = rtNomModele(_g2);
app.project.createNewSequenceFromClips("RED_TMP", [_g7], app.project.rootItem);
var _g8 = app.project.activeSequence; if (_g8.name !== "RED_TMP") return "ERR:Séquence temporaire non créée.";
_g8.exportAsProject(_g1);
app.project.deleteSequence(_g8);
var _g9 = _g4.createBin("RED_TMP_BIN"); _g7.moveBin(_g9); _g9.deleteBin();
rtRetour(_g3);
return "OK:" + rtNomModele(app.project.activeSequence);
} catch (_ga) { rtRetour(_g3); return "ERR:" + _ga.toString() + " (ligne " + _ga.line + ")"; }
}
function rtRetour(_gb) { for (var _gc = 0; _gc < app.project.sequences.numSequences; _gc++) if (app.project.sequences[_gc].sequenceID === _gb) { app.project.activeSequence = app.project.sequences[_gc]; return; } }
function rtModeleImport(_gd) {
var _ge = app.project.activeSequence, _gf = _ge.sequenceID, _gg = rtNomModele(_ge);
try {
var _gh = rtDossier(true);
app.project.importFiles([_gd], true, _gh, false);
function _gi(_gl) { for (var _gm = _gl.children.numItems - 1; _gm >= 0; _gm--) { var _gn = _gl.children[_gm]; if (_gn.type === 2) _gi(_gn); else if (_gn.isSequence() && _gn.name === "RED_TMP") { for (var _go = app.project.sequences.numSequences - 1; _go >= 0; _go--) if (app.project.sequences[_go].projectItem.nodeId === _gn.nodeId) { app.project.deleteSequence(app.project.sequences[_go]); break; } } else if (_gn.name === _gg && _gl !== _gh) _gn.moveBin(_gh); } }
_gi(_gh);
var _gj = app.project.rootItem; for (var _gk = _gj.children.numItems - 1; _gk >= 0; _gk--) if (_gj.children[_gk].name === _gg) _gj.children[_gk].moveBin(_gh);
rtRetour(_gf);
return rtModele(app.project.activeSequence) ? "OK" : "ERR:Calque modèle introuvable après import.";
} catch (_gp) { rtRetour(_gf); return "ERR:" + _gp.toString() + " (ligne " + _gp.line + ")"; }
}
function rtAutreCoupe(_gq, _gr, _gs, _gt) {
for (var _gu = 0; _gu < _gq.videoTracks.numTracks; _gu++) for (var _gv = 0; _gv < _gq.videoTracks[_gu].clips.numItems; _gv++) {
var _gw = _gq.videoTracks[_gu].clips[_gv], _gx = Number(_gw.start.ticks);
if (_gx >= _gr - _gt / 2 && _gx < _gs - _gt / 2 && _gw.name.indexOf("RED ") !== 0 && !rtAdj(_gw)) return true;
}
return false;
}
function rtEnleve(_gy, _gz) {
try {
var _h0 = app.project.activeSequence, _h1 = Number(_h0.timebase), _h2 = Number(_gy), _h3 = 0, _h4 = null;
for (var _h5 = 0; _h5 < _h0.videoTracks.numTracks; _h5++) for (var _h6 = _h0.videoTracks[_h5].clips.numItems - 1; _h6 >= 0; _h6--) {
var _h7 = _h0.videoTracks[_h5].clips[_h6]; if (!rtEstRed(_h7)) continue;
if (Number(_h7.start.ticks) <= _h2 + _h1 / 2 && Number(_h7.end.ticks) > _h2 + _h1 / 2) { if (_gz) { if (_h2 - Number(_h7.start.ticks) < RT_TICKS * 0.6 && !rtAutreCoupe(_h0, Number(_h7.start.ticks), _h2, _h1)) { _h7.remove(false, false); _h3++; } } else _h4 = _h7; }
}
var _h8 = null, _h9 = 0, _ha = _h0.getSelection ? _h0.getSelection() : null; for (_h6 = 0; !_gz && _ha && _h6 < _ha.length; _h6++) if (_ha[_h6] && rtEstRed(_ha[_h6])) { _h8 = _ha[_h6]; _h9++; } if (_h9 === 1) _h4 = _h8;
if (_h4) { _h4.remove(false, false); _h3 = 1; }
return "OK:" + _h3;
} catch (_hb) { return "ERR:" + _hb.toString(); }
}
function rtSelection() {
try {
var _hc = app.project.activeSequence, _hd = _hc ? _hc.getSelection() : null, _he = null, _hf = 0, _hg, _hh, _hi;
for (_hg = 0; _hd && _hg < _hd.length; _hg++) if (_hd[_hg] && rtEstRed(_hd[_hg])) { _he = _hd[_hg]; _hf++; }
if (_hf !== 1) return rtJson({ n: _hf, tout: _hd ? _hd.length : 0 });
for (_hh = 0; _hh < _hc.videoTracks.numTracks; _hh++) for (_hi = 0; _hi < _hc.videoTracks[_hh].clips.numItems; _hi++) {
var _hj = _hc.videoTracks[_hh].clips[_hi];
if (_hj.nodeId === _he.nodeId) return rtJson({ n: 1, id: _hc.sequenceID, nom: _hj.name, start: String(_hj.start.ticks), piste: _hh, im: Number(_hc.timebase) });
}
return rtJson({ n: 0 });
} catch (_hk) { return rtJson({ n: 0, err: _hk.toString() }); }
}
var RT_REPERE = 4004;
function rtRepere(_hl) {
try {
var _hm = _hl.getMarkers(), _hn = _hm.getFirstMarker(); while (_hn) { if (Math.abs(_hn.start.seconds - RT_REPERE) < 0.001) return; _hn = _hm.getNextMarker(_hn); }
_hn = _hm.createMarker(RT_REPERE); _hn.name = "COUPE"; _hn.setColorByIndex(4);
} catch (_ho) {}
}
function rtDebuts() {
try {
var _hp = app.project.activeSequence, _hq = [], _hr = {}, _hs, _ht, _hu, _hv; if (!_hp) return rtJson({ err: "Ouvre une séquence d'abord." });
for (_hs = 0; _hs < _hp.videoTracks.numTracks; _hs++) { if (_hp.videoTracks[_hs].isMuted()) continue; for (_ht = 0; _ht < _hp.videoTracks[_hs].clips.numItems; _ht++) { _hu = _hp.videoTracks[_hs].clips[_ht]; if (!_hu.isSelected() || !coFilme(_hu)) continue; _hv = String(_hu.start.ticks); if (!_hr[_hv]) { _hr[_hv] = 1; _hq.push(_hv); } } }
_hq.sort(function (_hw, _hx) { return Number(_hw) - Number(_hx); });
return rtJson({ id: _hp.sequenceID, pos: String(_hp.getPlayerPosition().ticks), debuts: _hq });
} catch (_hy) { return rtJson({ err: _hy.toString() }); }
}
function rtEnleveSerie(_hz, _i0) {
try {
var _i1 = app.project.activeSequence, _i2 = 0, _i3, _i4, _i5; if (!_i1 || _i1.sequenceID !== _hz) return "ERR:Reviens sur la séquence de la série.";
for (_i3 = 0; _i3 < _i0.length; _i3++) { if (_i0[_i3][0] >= _i1.videoTracks.numTracks) continue; _i5 = _i1.videoTracks[_i0[_i3][0]].clips; for (_i4 = _i5.numItems - 1; _i4 >= 0; _i4--) if (rtEstRed(_i5[_i4]) && String(_i5[_i4].start.ticks) === String(_i0[_i3][1])) { _i5[_i4].remove(false, false); _i2++; break; } }
return "OK:" + _i2;
} catch (_i6) { return "ERR:" + _i6.toString(); }
}
function rtPose(_i7) {
var _i8 = null;
try {
var _i9 = app.project.activeSequence, _ia = Number(_i9.timebase), _ib = Number(_i7.cible), _ic, _id, _ie;
if (_i7.seq && _i7.seq !== _i9.sequenceID) return "ERR:La séquence a changé : double-clique sur la transition.";
var _if = rtModele(_i9); if (!_if) return "ERR:Calque modèle absent.";
app.enableQE();
var _ig = qe.project.getVideoEffectList(), _ih = {}, _ii = [];
for (_ic = 0; _ic < _ig.length; _ic++) _ih[(typeof _ig[_ic] === "string") ? _ig[_ic] : _ig[_ic].name] = 1;
for (_ic = 0; _ic < _i7.effets.length; _ic++) {
var _ij = RT_FX[_i7.effets[_ic].n][1], _ik = null; for (_id = 0; _id < _ij.length && !_ik; _id++) if (_ih[_ij[_id]]) _ik = _ij[_id];
if (!_ik) return "ERR:Effet absent de ce Premiere : " + _ij[0]; _ii.push(_ik);
}
var _il = null;
if (_i7.ancien && _i9.videoTracks.numTracks > _i7.ancien.piste) { var _im = _i9.videoTracks[_i7.ancien.piste].clips; for (_ic = 0; _ic < _im.numItems; _ic++) if (String(_im[_ic].start.ticks) === String(_i7.ancien.start) && rtEstRed(_im[_ic])) _il = _im[_ic]; }
if (_il) _il.remove(false, false);
var _in = _ib + _i7.de * _ia, _io = _ib + _i7.a * _ia, _ip = -1;
function _iq(_jd) { var _je = _i9.videoTracks[_jd].clips; for (var _jf = 0; _jf < _je.numItems; _jf++) if (Number(_je[_jf].start.ticks) < _io - _ia / 2 && Number(_je[_jf].end.ticks) > _in + _ia / 2) return true; return false; }
function _ir(_jg) { var _jh = _i9.videoTracks[_jg]; return !_jh.isLocked() && !_jh.isMuted(); }
if (_il && _i7.ancien.piste > _i7.piste && _i7.ancien.piste < _i9.videoTracks.numTracks && _ir(_i7.ancien.piste) && !_iq(_i7.ancien.piste)) _ip = _i7.ancien.piste;
var _is = _i7.piste, _it = 0; for (_ic = _i7.piste + 1; _ic < _i9.videoTracks.numTracks; _ic++) for (_id = 0; _id < _i9.videoTracks[_ic].clips.numItems; _id++) { var _iu = _i9.videoTracks[_ic].clips[_id]; if (Number(_iu.start.ticks) < _io - _ia / 2 && Number(_iu.end.ticks) > _in + _ia / 2 && rtEstRed(_iu)) { _is = _ic; _it++; } }
for (var _iv = _is + 1; _iv < _i9.videoTracks.numTracks && _ip < 0; _iv++) if (_ir(_iv) && !_iq(_iv)) _ip = _iv;
if (_ip < 0) {
var _iw = _i9.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _iw, 0);
if (_i9.videoTracks.numTracks <= _iw) return "ERR:Ajoute une piste vidéo libre au-dessus."; _ip = _iw;
}
rtRepere(_if); _if.setInPoint(RT_REPERE + (_in - _ib) / RT_TICKS, 4); _if.setOutPoint(RT_REPERE + (_io - _ib) / RT_TICKS, 4);
var _ix = _i9.videoTracks[_ip]; _ix.overwriteClip(_if, rtT(_in));
for (_ie = 0; _ie < _ix.clips.numItems; _ie++) if (Math.abs(Number(_ix.clips[_ie].start.ticks) - _in) < _ia / 2) _i8 = _ix.clips[_ie];
if (!_i8) return "ERR:Calque non posé.";
if (Math.abs(Number(_i8.end.ticks) - _io) > _ia / 2) _i8.end = rtT(_io);
_i8.name = _i7.nom;
var _iy = qe.project.getActiveSequence().getVideoTrackAt(_ip), _iz = null;
for (_ie = 0; _ie < _iy.numItems; _ie++) { var _j0 = _iy.getItemAt(_ie); if (_j0 && _j0.type === "Clip" && String(_j0.start.ticks) === String(_i8.start.ticks)) { _iz = _j0; break; } }
if (!_iz) { _i8.remove(false, false); return "ERR:Calque introuvable."; }
for (_ic = 0; _ic < _ii.length; _ic++) _iz.addVideoEffect(qe.project.getVideoEffectByName(_ii[_ic]));
var _j1 = _ii.length, _j2 = _i8.inPoint.seconds, _j3 = 0;
for (_ic = 0; _ic < _j1; _ic++) {
var _j4 = _i7.effets[_ic], _j5 = _i8.components[2 + _j1 - 1 - _ic];
if (!_j5 || _j5.matchName !== RT_FX[_j4.n][0]) { _i8.remove(false, false); return "ERR:Ordre des effets inattendu (" + _j4.n + ")."; }
for (_id = 0; _id < _j4.fixe.length; _id++) { var _j6 = _j4.fixe[_id][1]; _j5.properties[_j4.fixe[_id][0]].setValue(_j6 === "oui" ? true : (_j6 === "non" ? false : _j6), false); }
for (_id = 0; _id < _j4.anim.length; _id++) {
var _j7 = _j5.properties[_j4.anim[_id][0]], _j8 = _j4.anim[_id][1];
if (_j8.length === 1) { _j7.setValue(_j8[0][1], false); continue; }
_j7.setTimeVarying(true);
for (_ie = 0; _ie < _j8.length; _ie++) { var _j9 = new Time(); _j9.seconds = _j2 + (_j8[_ie][0] - _i7.de) / _i7.fps; _j7.addKey(_j9); _j7.setValueAtKey(_j9, _j8[_ie][1], false); _j3++; }
}
}
if (_i7.fondu) { var _ja = _i8.components[0].properties[0]; _ja.setTimeVarying(true); for (_ie = 0; _ie < _i7.fondu.length; _ie++) { var _jb = new Time(); _jb.seconds = _j2 + (_i7.fondu[_ie][0] - _i7.de) / _i7.fps; _ja.addKey(_jb); _ja.setValueAtKey(_jb, _i7.fondu[_ie][1], false); } }
try { var _jc = _i9.getSelection(); for (_ic = 0; _jc && _ic < _jc.length; _ic++) _jc[_ic].setSelected(false, false); _i8.setSelected(false, true); } catch (_ji) {}
return "OK:" + _j3 + "/" + _ip + "/" + _i8.start.ticks + "/" + (_il ? 0 : _it);
} catch (_jj) { try { if (_i8) _i8.remove(false, false); } catch (_jk) {} return "ERR:" + _jj.toString() + " (ligne " + _jj.line + ")"; }
}
var RT_SUITE = {};
function rtPetit(_jl) {
var _jm = Number(_jl.frameSizeHorizontal), _jn = Number(_jl.frameSizeVertical), _jo = 960 / Math.max(_jm, _jn), _jp = Math.round(_jm * _jo / 2) * 2, _jq = Math.round(_jn * _jo / 2) * 2, _jr = "p" + _jp + "x" + _jq, _js = rtPreset("jpg"), _jt, _ju, _jv; if (_jo >= 1 || !_js) return _js;
if (RT_SUITE[_jr] === null) return _js; if (RT_SUITE[_jr] && new File(RT_SUITE[_jr]).exists) return RT_SUITE[_jr];
function _jw(_jx, _jy) { var _jz = _ju.indexOf(">" + _jx + "<"), _k0 = _ju.lastIndexOf("<ParamValue>", _jz), _k1 = _ju.lastIndexOf("<ExporterParam ", _jz); if (_jz < 0 || _k0 < _k1) throw new Error(_jx); _ju = _ju.substring(0, _k0 + 12) + _jy + _ju.substring(_ju.indexOf("</ParamValue>", _k0)); }
try {
_jt = new File(_js); _jt.encoding = "UTF-8"; _jt.open("r"); _ju = _jt.read(); _jt.close(); if (_ju.indexOf('Checksum="546147725">fwAAAA==<') < 0) throw new Error("format"); _ju = _ju.replace('Checksum="546147725">fwAAAA==<', 'Checksum="3062730125">fgAAAA==<'); _jw("ADBEVideoWidth", _jp); _jw("ADBEVideoHeight", _jq);
_jv = new File(Folder.temp.fsName + "/red-suite-" + _jp + "x" + _jq + ".epr"); _jv.encoding = "UTF-8"; _jv.open("w"); _jv.write(_ju); _jv.close(); return RT_SUITE[_jr] = _jv.exists && _jv.length > 1000 ? _jv.fsName : null;
} catch (_k2) { RT_SUITE[_jr] = null; return _js; }
}
function rtPreset(_k3) {
if (RT_SUITE[_k3] !== undefined) return RT_SUITE[_k3];
var _k4 = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""), _k5 = [_k4 + "/MediaIO", _k4 + "/Contents/MediaIO", _k4.replace(/\/[^\/]*$/, "") + "/MediaIO", _k4.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"], _k6 = _k3 === "png" ? "3F3F3F3F_504E4720/PNG" : "3F3F3F3F_4A504547/JPEG", _k7, _k8;
for (_k7 = 0; _k7 < _k5.length; _k7++) { _k8 = new File(_k5[_k7] + "/systempresets/" + _k6 + " Sequence (Match Source).epr"); if (_k8.exists) return RT_SUITE[_k3] = _k8.fsName; }
return RT_SUITE[_k3] = rtCherche(_k5, _k3);
}
function rtCherche(_k9, _ka) {
var _kb, _kc, _kd, _ke, _kf = _ka === "png" ? "PNG" : "JPEG";
for (_kb = 0; _kb < _k9.length; _kb++) try { _kd = new Folder(_k9[_kb] + "/systempresets"); if (!_kd.exists) continue; _kd = _kd.getFiles(); for (_kc = 0; _kc < _kd.length; _kc++) { if (!(_kd[_kc] instanceof Folder)) continue; _ke = _kd[_kc].getFiles(_kf + " Sequence (Match Source)*.epr"); if (_ke.length) return _ke[0].fsName; } } catch (_kg) {}
return null;
}
function rtBilan() {
var _kh = app.project.activeSequence, _ki = ["premiere " + app.version, "systeme " + $.os, "chemin " + app.path, "suite " + rtPreset("jpg")];
if (_kh) { _ki.push("petite suite " + rtPetit(_kh)); _ki.push("sequence " + _kh.frameSizeHorizontal + "x" + _kh.frameSizeVertical + " " + Math.round(RT_TICKS / Number(_kh.timebase) * 100) / 100 + " ips, " + _kh.videoTracks.numTracks + " pistes"); }
return _ki.join("\n");
}
function rtPile(_kj) { return _kj > 0 ? (Math.round(_kj * RT_TICKS) + .5) / RT_TICKS : _kj; }
function rtSuite(_kk, _kl, _km, _kn, _ko, _kp) {
var _kq = _kp ? rtPetit(_kk) : rtPreset(_ko), _kr = Number(_kk.timebase), _ks, _kt, _ku, _kv, _kw, _kx = true, _ky, _kz; if (!_kq) return false;
for (_ku = 0; _ku < _kn.length && !_ks; _ku++) if (_kn[_ku]) _ks = new Folder(_kn[_ku] + "_s");
try {
if (!_ks.exists && !_ks.create()) return false; _ky = Number(_kk.getInPoint()); _kz = Number(_kk.getOutPoint());
try { _kk.setInPoint((_kl + _kr / 4) / RT_TICKS); _kk.setOutPoint((_kl + (_km + .25) * _kr) / RT_TICKS);  _kk.exportAsMediaDirect(new File(_ks.fsName + "/im." + _ko).fsName, _kq, 1); } catch (_l0) { _kx = false; }
try { _kk.setInPoint(rtPile(_ky)); _kk.setOutPoint(rtPile(_kz)); } catch (_l1) {}
_kt = _ks.getFiles("*." + _ko); _kt.sort(function (_l2, _l3) { return parseInt(_l2.name.replace(/\D/g, ""), 10) - parseInt(_l3.name.replace(/\D/g, ""), 10); });
if (_kp && !_kt.length && _kq !== rtPreset(_ko)) { for (_ku in RT_SUITE) if (RT_SUITE[_ku] === _kq) RT_SUITE[_ku] = null; return rtSuite(_kk, _kl, _km, _kn, _ko); }
if (_kt.length !== _km) _kx = false;
for (_kv = 0; _kv < _kt.length; _kv++) {
if (!_kx || !_kn[_kv]) { _kt[_kv].remove(); continue; }
_kw = new File(_kn[_kv] + "." + _ko); if (_kw.exists) _kw.remove(); if (!_kt[_kv].copy(_kw.fsName)) _kx = false; _kt[_kv].remove();
}
_ks.remove(); return _kx;
} catch (_l4) { return false; }
}
function rtPhotoPng(_l5) {
var _l6 = app.project.activeSequence; if (rtSuite(_l6, Number(_l6.getPlayerPosition().ticks), 1, [_l5], "png")) return;
var _l7 = new File(_l5).fsName, _l8 = new File(_l7 + ".png"), _l9 = [_l7, _l7 + ".png", _l5], _la, _lb, _lc, _ld, _le; if (_l8.exists) _l8.remove(); app.enableQE();
for (_la = 0; _la < _l9.length; _la++) {
try { var _lf = qe.project.getActiveSequence(); _lf.exportFramePNG(_lf.CTI.timecode, _l9[_la]); } catch (_lg) { if (_la === _l9.length - 1) throw _lg; }
for (_lb = 0; _lb < 8; _lb++) {
if (_l8.exists && _l8.length > 0) return;
_ld = [_l7, _l7 + ".png.png"]; for (_lc = 0; _lc < 2; _lc++) { _le = new File(_ld[_lc]); if (_le.exists && _le.length > 0 && _le.rename(_l8.name)) return; }
$.sleep(60);
}
}
throw new Error("Premiere n'a pas écrit l'image dans " + _l8.parent.fsName);
}
function rtImages(_lh) {
var _li = app.project.activeSequence, _lj = null, _lk = [];
function _ll() { for (var _lu = 0; _lu < _lk.length; _lu++) _lk[_lu].disabled = false; if (_lj !== null) _li.setPlayerPosition(String(_lj)); }
try {
var _lm = eval("(" + rtInfo() + ")"); if (_lm.err) return "ERR:" + _lm.err; if (!_lm.coupe) { if (_lm.sousPiste < 0) return "ERR:pas de plan"; _lm.coupe = _lm.pos; }
for (var _ln = 0; _ln < _li.videoTracks.numTracks; _ln++) for (var _lo = 0; _lo < _li.videoTracks[_ln].clips.numItems; _lo++) { var _lp = _li.videoTracks[_ln].clips[_lo]; if (rtEstRed(_lp) && !_lp.disabled && Math.abs(Number(_lp.start.ticks) - Number(_lm.coupe)) < RT_TICKS * 20) { _lp.disabled = true; _lk.push(_lp); } }
app.enableQE(); _lj = _li.getPlayerPosition().ticks;
var _lq = Number(_li.timebase), _lr = Number(_lm.coupe);
var _ls = [_lr - _lq * Math.max(1, Math.min(Math.round(_lm.fps * .28), _lm.avant - 1)), _lr + _lq * Math.max(0, Math.min(Math.round(_lm.fps * .8), _lm.apres - 2))];
if (_lm.avant < 1) _ls[0] = _ls[1];
for (var _lt = 0; _lt < 2; _lt++) { _li.setPlayerPosition(String(Math.round(_ls[_lt]))); rtPhotoPng(_lh + "/red-apercu-" + (_lt ? "b" : "a")); }
_ll();
return "OK";
} catch (_lv) { _ll(); return "ERR:" + _lv.toString(); }
}
var CO_NOM = "COLORI RED", CO_LUM = "AE.ADBE Lumetri", CO_CDL = "AE.ADBE AEASCCDL";
var CO_MARQUE = 37;
var CO_BASE = "COLORI 709";
function coEstBase(_lw) { return _lw.name.indexOf(CO_BASE) === 0 && rtAdj(_lw); }
function coEstStyle(_lx) { return _lx.name.indexOf(CO_NOM) === 0 && rtAdj(_lx); }
function coNotre(_ly) {
for (var _lz = 0; _lz < _ly.components.numItems; _lz++) { var _m0 = _ly.components[_lz]; if (_m0.matchName !== CO_LUM) continue; try { if (Math.abs(Number(_m0.properties[113].getValue()) - CO_MARQUE) < 0.01) return _m0; } catch (_m1) {} }
return null;
}
function coPlan(_m2, _m3) { var _m4 = app.project.activeSequence.videoTracks[_m2]; if (!_m4) return null; for (var _m5 = 0; _m5 < _m4.clips.numItems; _m5++) if (String(_m4.clips[_m5].start.ticks) === String(_m3)) return _m4.clips[_m5]; return null; }
function coQe(_m6, _m7) { app.enableQE(); var _m8 = qe.project.getActiveSequence().getVideoTrackAt(_m6); for (var _m9 = 0; _m9 < _m8.numItems; _m9++) { var _ma = _m8.getItemAt(_m9); if (_ma && _ma.type === "Clip" && String(_ma.start.ticks) === String(_m7)) return _ma; } return null; }
function coEffet(_mb) { app.enableQE(); var _mc = qe.project.getVideoEffectList(), _md, _me; for (_me = 0; _me < _mb.length; _me++) for (_md = 0; _md < _mc.length; _md++) if ((typeof _mc[_md] === "string" ? _mc[_md] : _mc[_md].name) === _mb[_me]) return _mb[_me]; return null; }
function coFilme(_mf) {
if (rtAdj(_mf) || rtOff(_mf) || rtEstRed(_mf) || lumEst(_mf) || poEst(_mf)) return false;
try { var _mg = _mf.projectItem; if (!_mg) return false; return _mg.isSequence() || _mg.getMediaPath() !== ""; } catch (_mh) { return false; }
}
function coListe(_mi) {
try {
var _mj = app.project.activeSequence; if (!_mj) return rtJson({ err: "Ouvre une séquence d'abord." });
var _mk = [], _ml, _mm, _mn = 0, _mo = null, _mp = null;
for (_ml = 0; _ml < _mj.videoTracks.numTracks; _ml++) {
var _mq = _mj.videoTracks[_ml];
for (_mm = 0; _mm < _mq.clips.numItems; _mm++) {
var _mr = _mq.clips[_mm]; if (coEstStyle(_mr)) { _mo = _mr.name; continue; } if (coEstBase(_mr)) { _mp = Math.round(_mr.components[0].properties[0].getValue()); continue; }
if (!coFilme(_mr)) continue; if (Number(_mr.end.ticks) > _mn) _mn = Number(_mr.end.ticks);
if (_mq.isMuted() || _mq.isLocked() || (_mi && !_mr.isSelected())) continue;
_mk.push({ p: _ml, s: String(_mr.start.ticks), e: String(_mr.end.ticks), nom: _mr.name, m: _mr.projectItem.nodeId, fait: coNotre(_mr) ? true : false });
}
}
_mk.sort(function (_ms, _mt) { return Number(_ms.s) - Number(_mt.s) || _ms.p - _mt.p; });
return rtJson({ id: _mj.sequenceID, nom: _mj.name, w: Number(_mj.frameSizeHorizontal), h: Number(_mj.frameSizeVertical), pos: String(_mj.getPlayerPosition().ticks), fin: String(_mn), style: _mo, base: _mp, modele: rtModele(_mj) ? true : false, plans: _mk });
} catch (_mu) { return rtJson({ err: _mu.toString() + " (ligne " + _mu.line + ")" }); }
}
function coEcrit(_mv, _mw, _mx, _my) {
var _mz = coNotre(_mv), _n0;
if (!_mz) {
var _n1 = _mv.components.numItems, _n2 = coEffet(["Couleur Lumetri", "Lumetri Color"]), _n3 = coQe(_mw, _mx);
if (!_n2 || !_n3) return "ERR:Effet Couleur Lumetri introuvable.";
_n3.addVideoEffect(qe.project.getVideoEffectByName(_n2));
if (_mv.components.numItems !== _n1 + 1 || _mv.components[2].matchName !== CO_LUM) return "ERR:Effet non posé.";
_mz = _mv.components[2]; _mz.properties[113].setValue(CO_MARQUE, false);
if (!coNotre(_mv)) return "ERR:Effet non reconnu.";
}
for (_n0 = 0; _n0 < _my.length; _n0++) _mz.properties[_my[_n0][0]].setValue(_my[_n0][1], false);
return "OK";
}
function coRegle(_n4, _n5, _n6, _n7) {
try { var _n8 = app.project.activeSequence; if (!_n8 || _n8.sequenceID !== _n4) return "ERR:La séquence a changé."; var _n9 = coPlan(_n5, _n6); if (!_n9) return "ERR:Plan introuvable."; return coEcrit(_n9, _n5, _n6, _n7); } catch (_na) { return "ERR:" + _na.toString(); }
}
function coRendu(_nb, _nc, _nd, _ne, _nf) {
var _ng = app.project.activeSequence, _nh = [], _ni = "OK";
try {
if (!_ng || _ng.sequenceID !== _nb) return "ERR:La séquence a changé."; var _nj = coPlan(_nc, _nd); if (!_nj) return "ERR:Plan introuvable.";
if (_ne) { _ni = coEcrit(_nj, _nc, _nd, _ne); if (_ni !== "OK") return _ni; }
var _nk = Number(_ng.timebase), _nl = Number(_nj.start.ticks) + Math.floor((Number(_nj.end.ticks) - Number(_nj.start.ticks)) / _nk / 2) * _nk;
for (var _nm = _nc + 1; _nm < _ng.videoTracks.numTracks; _nm++) for (var _nn = 0; _nn < _ng.videoTracks[_nm].clips.numItems; _nn++) { var _no = _ng.videoTracks[_nm].clips[_nn]; if (Number(_no.start.ticks) <= _nl && Number(_no.end.ticks) > _nl && !rtOff(_no) && !coEstBase(_no)) { _no.disabled = true; _nh.push(_no); } }
app.enableQE(); _ng.setPlayerPosition(String(_nl)); rtPhotoPng(_nf);
} catch (_nq) { _ni = "ERR:" + _nq.toString(); }
for (var _np = 0; _np < _nh.length; _np++) try { _nh[_np].disabled = false; } catch (_nr) {}
return _ni;
}
function coImage(_ns) {
var _nt = app.project.activeSequence, _nu = [], _nv = "OK", _nw, _nx; if (!_nt) return "ERR:Ouvre une séquence d'abord.";
try {
for (_nw = 0; _nw < _nt.videoTracks.numTracks; _nw++) for (_nx = 0; _nx < _nt.videoTracks[_nw].clips.numItems; _nx++) { var _ny = _nt.videoTracks[_nw].clips[_nx]; if (coEstStyle(_ny) && !rtOff(_ny)) { _ny.disabled = true; _nu.push(_ny); } }
rtPhotoPng(_ns);
} catch (_nz) { _nv = "ERR:" + _nz.toString(); }
for (_nx = 0; _nx < _nu.length; _nx++) try { _nu[_nx].disabled = false; } catch (_o0) {}
return _nv;
}
function coPos() { try { var _o1 = app.project.activeSequence; return _o1 ? "OK:" + _o1.sequenceID + "|" + _o1.getPlayerPosition().ticks : "NON"; } catch (_o2) { return "NON"; } }
function coVue(_o3) { try { var _o4 = app.project.activeSequence; if (!_o4) return "NON"; app.enableQE(); lumPhoto(_o3); var _o5 = coTrouveStyle(_o4); return "OK:" + (_o5 && !rtOff(_o5.c) ? 1 : 0); } catch (_o6) { return "ERR:" + _o6.toString(); } }
function coVa(_o7) { try { app.project.activeSequence.setPlayerPosition(String(_o7)); return "OK"; } catch (_o8) { return "ERR:" + _o8.toString(); } }
function coEnleve(_o9) {
try {
var _oa = app.project.activeSequence, _ob = 0, _oc = 0, _od, _oe, _of; if (!_oa) return "ERR:Ouvre une séquence d'abord.";
for (_od = 0; _od < _oa.videoTracks.numTracks; _od++) for (_oe = 0; _oe < _oa.videoTracks[_od].clips.numItems; _oe++) {
var _og = _oa.videoTracks[_od].clips[_oe], _oh; if (rtAdj(_og) || (_o9 && !_og.isSelected())) continue; _oh = coNotre(_og); if (!_oh) continue;
var _oi = -1; for (_of = 0; _of < _og.components.numItems; _of++) if (_og.components[_of].matchName === CO_LUM) { _oi++; var _oj = _og.components[_of]; if (Math.abs(Number(_oj.properties[113].getValue()) - CO_MARQUE) < 0.01) break; }
var _ok = coQe(_od, _og.start.ticks), _ol = -1, _om = _og.components.numItems;
for (_of = 0; _ok && _of < _ok.numComponents; _of++) { var _on = _ok.getComponentAt(_of); if (_on && /Lumetri/.test(String(_on.name))) { _ol++; if (_ol === _oi) { try { _on.remove(); } catch (_op) {} break; } } }
if (_og.components.numItems < _om && !coNotre(_og)) { _ob++; continue; }
_oh = coNotre(_og); if (_oh) { var _oo = [14, 15, 19, 20, 21, 22, 24]; for (_of = 0; _of < _oo.length; _of++) _oh.properties[_oo[_of]].setValue(0, false); _oc++; }
}
return "OK:" + _ob + "/" + _oc;
} catch (_oq) { return "ERR:" + _oq.toString() + " (ligne " + _oq.line + ")"; }
}
function coVoir(_or) {
try { var _os = app.project.activeSequence, _ot = 0; for (var _ou = 0; _ou < _os.videoTracks.numTracks; _ou++) for (var _ov = 0; _ov < _os.videoTracks[_ou].clips.numItems; _ov++) { var _ow = _os.videoTracks[_ou].clips[_ov]; if (coEstStyle(_ow)) { _ow.disabled = !_or; _ot++; } } return "OK:" + _ot; } catch (_ox) { return "ERR:" + _ox.toString(); }
}
function coLutCherche() { try { var _oy = [Folder.myDocuments.fsName + "/LUT RED", Folder.desktop.fsName + "/Ressources/LUT conversion panasonic"], _oz, _p0; for (_oz = 0; _oz < _oy.length; _oz++) { var _p1 = new Folder(_oy[_oz]).getFiles("*.cube"), _p2 = null; for (_p0 = 0; _p1 && _p0 < _p1.length; _p0++) if (!/^\._/.test(_p1[_p0].name) && /v-?709/i.test(decodeURI(_p1[_p0].name)) && !_p2) _p2 = _p1[_p0]; if (_p2) return "OK:" + _p2.fsName; } return "OK:"; } catch (_p3) { return "OK:"; } }
function coBaseModele(_p4) { var _p5 = rtDossier(false); if (!_p5) return null; for (var _p6 = 0; _p6 < _p5.children.numItems; _p6++) if (_p5.children[_p6].name === _p4) return _p5.children[_p6]; return null; }
function coBasePret(_p7) { return coBaseModele(_p7) ? "OK:1" : "OK:0"; }
function coBaseImport(_p8, _p9) {
var _pa = app.project.activeSequence.sequenceID;
try {
var _pb = rtDossier(true); app.project.importFiles([_p8], true, _pb, false);
function _pc(_pf) { for (var _pg = _pf.children.numItems - 1; _pg >= 0; _pg--) { var _ph = _pf.children[_pg]; if (_ph.type === 2) _pc(_ph); else if (_ph.isSequence() && _ph.name === "RED_TMP") { for (var _pi = app.project.sequences.numSequences - 1; _pi >= 0; _pi--) if (app.project.sequences[_pi].projectItem.nodeId === _ph.nodeId) { app.project.deleteSequence(app.project.sequences[_pi]); break; } } else if (_ph.name === _p9 && _pf !== _pb) _ph.moveBin(_pb); } }
_pc(_pb); var _pd = app.project.rootItem; for (var _pe = _pd.children.numItems - 1; _pe >= 0; _pe--) if (_pd.children[_pe].name === _p9) _pd.children[_pe].moveBin(_pb);
rtRetour(_pa); return coBaseModele(_p9) ? "OK" : "ERR:Calque 709 introuvable après import.";
} catch (_pj) { rtRetour(_pa); return "ERR:" + _pj.toString() + " (ligne " + _pj.line + ")"; }
}
function coTrouveBase(_pk) { for (var _pl = 0; _pl < _pk.videoTracks.numTracks; _pl++) for (var _pm = 0; _pm < _pk.videoTracks[_pl].clips.numItems; _pm++) if (coEstBase(_pk.videoTracks[_pl].clips[_pm])) return { c: _pk.videoTracks[_pl].clips[_pm], p: _pl }; return null; }
function coBase(_pn) {
var _po = null;
try {
var _pp = app.project.activeSequence, _pq, _pr, _ps; if (!_pp || _pp.sequenceID !== _pn.id) return "ERR:La séquence a changé."; var _pt = coTrouveBase(_pp), _pu = _pt ? _pt.c : null, _pv = Number(_pp.timebase), _pw = Number(_pn.fin), _px = _pt ? _pt.p : -1;
if (_pn.nom && (!_pu || _pu.projectItem.name !== _pn.nom)) {
var _py = coBaseModele(_pn.nom), _pz = -1; if (!_py) return "ERR:Calque 709 absent."; if (!(_pw > 0)) return "ERR:La séquence est vide.";
if (_pu) { _pu.remove(false, false); _pu = null; }
else {
for (_pr = 0; _pr < _pp.videoTracks.numTracks; _pr++) for (_pq = 0; _pq < _pp.videoTracks[_pr].clips.numItems; _pq++) { _ps = _pp.videoTracks[_pr].clips[_pq]; if (coFilme(_ps) && !/\.(png|psd|ai|tif|tiff|jpg|jpeg|gif|mogrt)$/i.test(_ps.projectItem.getMediaPath())) _pz = _pr; }
if (_pz < 0) return "ERR:Aucun plan filmé dans cette séquence."; _px = _pz + 1;
if (_px >= _pp.videoTracks.numTracks || _pp.videoTracks[_px].clips.numItems || _pp.videoTracks[_px].isLocked() || _pp.videoTracks[_px].isMuted()) { var _q0 = _pp.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _px, 0); if (_pp.videoTracks.numTracks <= _q0 || _pp.videoTracks[_px].clips.numItems) return "ERR:Libère la piste vidéo juste au-dessus de tes plans."; }
}
_py.setInPoint(0, 4); _py.setOutPoint(_pw / RT_TICKS, 4); _pp.videoTracks[_px].overwriteClip(_py, rtT(0)); for (_pq = 0; _pq < _pp.videoTracks[_px].clips.numItems; _pq++) if (_pp.videoTracks[_px].clips[_pq].projectItem.name === _pn.nom) _pu = _pp.videoTracks[_px].clips[_pq]; if (!_pu) return "ERR:Calque non posé."; _po = _pu; _pu.name = CO_BASE + " " + _pn.lut;
}
if (!_pu) return "ERR:Pose d'abord la base 709."; if (_pw > 0 && Math.abs(Number(_pu.end.ticks) - _pw) > _pv / 2) _pu.end = rtT(_pw);
_pu.components[0].properties[0].setValue(_pn.dose, true); if (rtOff(_pu)) _pu.disabled = false; return "OK:" + (_po ? 1 : 0);
} catch (_q1) { try { if (_po) _po.remove(false, false); } catch (_q2) {} return "ERR:" + _q1.toString() + " (ligne " + _q1.line + ")"; }
}
function coBaseEnleve() { try { var _q3 = app.project.activeSequence, _q4 = 0, _q5; while (_q4 < 20 && (_q5 = coTrouveBase(_q3))) { _q5.c.remove(false, false); _q4++; } return "OK:" + _q4; } catch (_q6) { return "ERR:" + _q6.toString(); } }
function coTrouveStyle(_q7) { for (var _q8 = _q7.videoTracks.numTracks - 1; _q8 >= 0; _q8--) for (var _q9 = 0; _q9 < _q7.videoTracks[_q8].clips.numItems; _q9++) if (coEstStyle(_q7.videoTracks[_q8].clips[_q9])) return { c: _q7.videoTracks[_q8].clips[_q9], p: _q8 }; return null; }
function coStyleEnleve() { try { var _qa = app.project.activeSequence, _qb = 0, _qc; while (_qb < 20 && (_qc = coTrouveStyle(_qa))) { _qc.c.remove(false, false); _qb++; } return "OK:" + _qb; } catch (_qd) { return "ERR:" + _qd.toString(); } }
function coTrouveFx(_qe, _qf) {
for (var _qg = 0; _qg < _qe.components.numItems; _qg++) { var _qh = _qe.components[_qg]; if (_qh.matchName !== _qf.m) continue; if (!_qf.sel || Math.abs(Number(_qh.properties[_qf.sel[0]].getValue()) - _qf.sel[1]) < 1) return { k: _qh, i: _qg }; }
return null;
}
function coPoseFx(_qi, _qj, _qk) {
var _ql = _qi.components.numItems, _qm = coQe(_qj, _qi.start.ticks); if (!_qm) return null; _qm.addVideoEffect(qe.project.getVideoEffectByName(_qk)); return _qi.components.numItems === _ql + 1 ? _qi.components[2] : null;
}
function coRegleFx(_qn, _qo) { var _qp; if (_qo.coul) _qn.properties[_qo.coul[0]].setColorValue(255, _qo.coul[1], _qo.coul[2], _qo.coul[3], false); for (_qp = 0; _qp < _qo.v.length; _qp++) _qn.properties[_qo.v[_qp][0]].setValue(_qo.v[_qp][1], false); }
function coStyle(_qq) {
var _qr = null, _qs = null;
try {
var _qt = app.project.activeSequence, _qu, _qv, _qw, _qx; if (!_qt || _qt.sequenceID !== _qq.id) return "ERR:La séquence a changé.";
_qu = Number(_qt.timebase); var _qy = coTrouveStyle(_qt), _qz = _qy ? _qy.c : null, _r0 = _qq.fx || [], _r1 = _qy ? _qy.p : -1, _r2 = 0, _r3 = Number(_qq.fin), _r4 = [], _r5, _r6;
if (_qz) {
var _r7 = 1e9, _r8 = false;
for (_qv = 0; _qv < _r0.length; _qv++) { _r6 = coTrouveFx(_qz, _r0[_qv]); if (_r6) { if (_r6.i > _r7) _r8 = true; _r7 = _r6.i; } }
for (_qv = 0; _qv < _r0.length; _qv++) if (_r0[_qv].on && !coTrouveFx(_qz, _r0[_qv])) { if (_r0[_qv].avant) _r8 = true; for (_qw = _qv + 1; _qw < _r0.length; _qw++) if (coTrouveFx(_qz, _r0[_qw])) _r8 = true; }
if (_r8) { _qs = { d: Number(_qz.start.ticks), f: Number(_qz.end.ticks) }; if (_qt.videoTracks[_r1].isLocked()) return "ERR:La piste du style est verrouillée."; }
}
if (!_qz || _qs) {
var _r9 = rtModele(_qt), _ra = [coEffet(["ASC CDL"]), coEffet(["Couleur Lumetri", "Lumetri Color"])], _rb = -1;
if (!_r9) return "ERR:Calque modèle absent."; if (!_ra[0] || !_ra[1]) return "ERR:Effet couleur introuvable dans ce Premiere."; if (!(_r3 > 0)) return "ERR:La séquence est vide.";
if (_qs) { _r2 = _qs.d; _r3 = _qs.f; _qz.remove(false, false); }
else {
for (_qx = 0; _qx < _qt.videoTracks.numTracks; _qx++) if (_qt.videoTracks[_qx].clips.numItems) _rb = _qx;
for (_qx = _rb + 1; _qx < _qt.videoTracks.numTracks && _r1 < 0; _qx++) if (!_qt.videoTracks[_qx].isLocked() && !_qt.videoTracks[_qx].isMuted()) _r1 = _qx;
if (_r1 < 0) { var _rc = _qt.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _rc, 0); if (_qt.videoTracks.numTracks <= _rc) return "ERR:Ajoute une piste vidéo en haut."; _r1 = _rc; }
}
_r9.setInPoint(0, 4); _r9.setOutPoint((_r3 - _r2) / RT_TICKS, 4); _qt.videoTracks[_r1].overwriteClip(_r9, rtT(_r2)); _qz = null;
for (_qv = 0; _qv < _qt.videoTracks[_r1].clips.numItems; _qv++) if (Math.abs(Number(_qt.videoTracks[_r1].clips[_qv].start.ticks) - _r2) < _qu / 2) _qz = _qt.videoTracks[_r1].clips[_qv];
if (!_qz) return "ERR:Calque non posé."; _qr = _qz;
if (Math.abs(Number(_qz.end.ticks) - _r3) > _qu / 2) _qz.end = rtT(_r3);
_qz.name = CO_NOM;
for (_qv = 0; _qv < _r0.length; _qv++) if (_r0[_qv].avant && _r0[_qv].on) { _r5 = coEffet(_r0[_qv].noms); if (_r5) coPoseFx(_qz, _r1, _r5); }
if (!coPoseFx(_qz, _r1, _ra[0]) || !coPoseFx(_qz, _r1, _ra[1])) { _qz.remove(false, false); return "ERR:Effets du style non posés."; }
}
var _rd = null, _re = null; for (_qw = 0; _qw < _qz.components.numItems; _qw++) { if (_qz.components[_qw].matchName === CO_CDL) _rd = _qz.components[_qw]; if (_qz.components[_qw].matchName === CO_LUM) _re = _qz.components[_qw]; }
if (!_rd || !_re) { if (_qr) _qr.remove(false, false); return "ERR:Effets du style introuvables."; }
for (_qv = 0; _qv < _qq.cdl.length; _qv++) _rd.properties[_qv].setValue(_qq.cdl[_qv], false);
for (_qv = 0; _qv < _qq.lum.length; _qv++) _re.properties[_qq.lum[_qv][0]].setValue(_qq.lum[_qv][1], false);
for (_qv = 0; _qv < _r0.length; _qv++) {
_r6 = coTrouveFx(_qz, _r0[_qv]); if (!_r6 && !_r0[_qv].on) continue;
if (!_r6) { _r5 = coEffet(_r0[_qv].noms); _qw = _r5 ? coPoseFx(_qz, _r1, _r5) : null; if (!_qw) { _r4.push(_r0[_qv].k); continue; } } else _qw = _r6.k;
coRegleFx(_qw, _r0[_qv]);
}
_qz.components[0].properties[0].setValue(_qq.force, true); _qz.name = _qq.nom; if (rtOff(_qz)) _qz.disabled = false;
return "OK:" + Math.round(Number(_qz.end.ticks) / _qu) + "/" + Math.round(Number(_qq.fin) / _qu) + "/" + _r4.join(",");
} catch (_rf) { try { if (_qr) _qr.remove(false, false); } catch (_rg) {} return "ERR:" + _rf.toString() + " (ligne " + _rf.line + ")"; }
}
var SFX_NOM = "SFX · ";
function sfxItem(_rh) {
var _ri = app.project.rootItem, _rj = null, _rk, _rl = new File(_rh).fsName; for (_rk = 0; _rk < _ri.children.numItems; _rk++) if (_ri.children[_rk].name === "RED SFX" && _ri.children[_rk].type === 2) _rj = _ri.children[_rk];
if (!_rj) _rj = _ri.createBin("RED SFX");
function _rm() { for (var _ro = _rj.children.numItems - 1; _ro >= 0; _ro--) try { if (new File(_rj.children[_ro].getMediaPath()).fsName === _rl) return _rj.children[_ro]; } catch (_rp) {} return null; }
var _rn = _rm(); if (_rn) return _rn; if (!new File(_rh).exists) return null; app.project.importFiles([_rl], true, _rj, false); return _rm();
}
function sfxTrouve(_rq, _rr, _rs) { if (_rr >= _rq.audioTracks.numTracks) return null; var _rt = _rq.audioTracks[_rr].clips; for (var _ru = 0; _ru < _rt.numItems; _ru++) if (String(_rt[_ru].start.ticks) === String(_rs) && _rt[_ru].name.indexOf(SFX_NOM) === 0) return _rt[_ru]; return null; }
function sfxPose(_rv) {
var _rw = null;
try {
var _rx = app.project.activeSequence, _ry, _rz; if (!_rx) return "ERR:Ouvre une séquence d'abord."; if (_rv.seq && _rv.seq !== _rx.sequenceID) return "ERR:La séquence a changé.";
var _s0 = sfxItem(_rv.f); if (!_s0) return "ERR:Son introuvable : " + _rv.nom;
var _s1 = Number(_rx.timebase), _s2 = RT_TICKS, _s3 = Number(_rv.cible), _s4 = _s3 - _rv.pic / _rv.v * _s2, _s5 = 0; if (_s4 < 0) { _s5 = -_s4 / _s2 * _rv.v; _s4 = 0; }
_s4 = Math.round(_s4 / _s1) * _s1; var _s6 = _s4 + (_rv.fin - _s5) / _rv.v * _s2, _s7 = _s1 * 4, _s8 = _s4 + (_rv.duree - _s5) * _s2; if (_s6 - _s4 < _s1 * 2) return "ERR:Son trop court à cet endroit.";
var _s9 = _rv.ancien ? sfxTrouve(_rx, _rv.ancien.piste, _rv.ancien.start) : null, _sa = _s9 ? _rv.ancien.piste : -1; if (_s9) _s9.remove(false, false);
function _sb(_sl) { var _sm = _rx.audioTracks[_sl]; try { if (_sm.isLocked() || _sm.isMuted()) return false; } catch (_so) {} for (var _sn = 0; _sn < _sm.clips.numItems; _sn++) if (Number(_sm.clips[_sn].start.ticks) < Math.max(_s6, _s8) + _s7 && Number(_sm.clips[_sn].end.ticks) > _s4 - _s7) return false; return true; }
var _sc = _sa >= 0 && _sb(_sa) ? _sa : -1; for (_rz = 1; _rz < _rx.audioTracks.numTracks && _sc < 0; _rz++) if (_sb(_rz)) _sc = _rz;
app.enableQE(); if (_sc < 0) { var _sd = _rx.audioTracks.numTracks; qe.project.getActiveSequence().addTracks(0, 0, 1, 1, _sd); if (_rx.audioTracks.numTracks <= _sd) return "ERR:Ajoute une piste audio libre."; _sc = _sd; }
_s0.setInPoint(_s5, 4); _s0.setOutPoint(_rv.duree, 4); var _se = _rx.audioTracks[_sc]; _se.overwriteClip(_s0, rtT(_s4));
for (_ry = 0; _ry < _se.clips.numItems; _ry++) if (Math.abs(Number(_se.clips[_ry].start.ticks) - _s4) < _s1 / 2) _rw = _se.clips[_ry]; if (!_rw) return "ERR:Son non posé.";
_rw.name = SFX_NOM + _rv.nom; var _sf = 1;
if (Math.abs(_rv.v - 1) > 0.004) {
var _sg = qe.project.getActiveSequence().getAudioTrackAt(_sc), _sh = null; for (_ry = 0; _ry < _sg.numItems; _ry++) { var _si = _sg.getItemAt(_ry); if (_si && _si.type === "Clip" && String(_si.start.ticks) === String(_rw.start.ticks)) _sh = _si; }
if (_sh) _sh.setSpeed(_rv.v, "", false, _rv.ton === true, false);
_sf = Number(_rw.getSpeed()) || 1; if (Math.abs(_sf - 1) < 0.004 && _sh) _sf = _rv.v;
}
_rw.end = rtT(Number(_rw.start.ticks) + Math.max(_s1, Math.round((_rv.fin - _s5) / _sf * _s2 / _s1) * _s1));
var _sj = _s3 - (Number(_rw.start.ticks) + (_rv.pic - _s5) / _sf * _s2); if (!_s5 && Math.abs(_sj) > _s1 / 2 && Math.abs(_sj) < _s7) { var _sk = new Time(); _sk.ticks = String(Math.round(_sj / _s1) * _s1); _rw.move(_sk); }
_rw.components[0].properties[1].setValue(Math.pow(10, (Math.min(15, _rv.db) - 15) / 20), true);
return "OK:" + _sc + "/" + _rw.start.ticks + "/" + Math.round((Number(_rw.start.ticks) + (_rv.pic - _s5) / _sf * _s2 - _s3) / _s2 * 1000) + "/" + Math.round(_sf * 100);
} catch (_sp) { try { if (_rw) _rw.remove(false, false); } catch (_sq) {} return "ERR:" + _sp.toString() + " (ligne " + _sp.line + ")"; }
}
function sfxEnleve(_sr) {
try {
var _ss = app.project.activeSequence, _st = 0, _su, _sv, _sw; if (!_ss) return "ERR:Ouvre une séquence d'abord.";
if (_sr) { for (_su = 0; _su < _sr.length; _su++) { _sw = sfxTrouve(_ss, _sr[_su][0], _sr[_su][1]); if (_sw) { _sw.remove(false, false); _st++; } } return "OK:" + _st; }
var _sx = Number(_ss.getPlayerPosition().ticks); for (_sv = _ss.audioTracks.numTracks - 1; _sv >= 0 && !_st; _sv--) for (_su = 0; _su < _ss.audioTracks[_sv].clips.numItems; _su++) { _sw = _ss.audioTracks[_sv].clips[_su]; if (_sw.name.indexOf(SFX_NOM) === 0 && Number(_sw.start.ticks) <= _sx && Number(_sw.end.ticks) > _sx) { _sw.remove(false, false); _st++; break; } }
return "OK:" + _st;
} catch (_sy) { return "ERR:" + _sy.toString(); }
}
var LUM_NOM = "LUMIÈRE ";
function lumEst(_sz) { return _sz.name.indexOf(LUM_NOM) === 0; }
function lumDansPlan(_t0, _t1) {
for (var _t2 = _t0.videoTracks.numTracks - 1; _t2 >= 0; _t2--) { var _t3 = _t0.videoTracks[_t2]; if (_t3.isMuted()) continue; for (var _t4 = 0; _t4 < _t3.clips.numItems; _t4++) { var _t5 = _t3.clips[_t4]; if (Number(_t5.start.ticks) <= _t1 && Number(_t5.end.ticks) > _t1 && !lumEst(_t5) && coFilme(_t5)) return { c: _t5, p: _t2 }; } }
return null;
}
function lumFiche(_t6, _t7, _t8) { return { p: _t8, s: String(_t7.start.ticks), e: String(_t7.end.ticks), nom: _t7.name }; }
function lumPlan(_t9) {
try {
var _ta = app.project.activeSequence; if (!_ta) return rtJson({ err: "Ouvre une séquence d'abord." });
var _tb = Number(_ta.getPlayerPosition().ticks), _tc = [], _td, _te, _tf, _tg = null, _th = 0, _ti;
for (_td = 0; _td < _ta.videoTracks.numTracks; _td++) for (_te = 0; _te < _ta.videoTracks[_td].clips.numItems; _te++) { _tf = _ta.videoTracks[_td].clips[_te]; if (!_tf.isSelected()) continue; if (lumEst(_tf)) { _th++; _tg = { piste: _td, start: String(_tf.start.ticks), nom: _tf.name }; } else if (_t9 && coFilme(_tf)) _tc.push(lumFiche(_ta, _tf, _td)); }
if (!_t9) { _ti = lumDansPlan(_ta, _tb); if (_ti) _tc.push(lumFiche(_ta, _ti.c, _ti.p)); }
var _tj = ""; try { _tj = new File(app.project.path).parent.fsName; } catch (_tk) {}
return rtJson({ id: _ta.sequenceID, w: Number(_ta.frameSizeHorizontal), h: Number(_ta.frameSizeVertical), im: Number(_ta.timebase), fps: RT_TICKS / Number(_ta.timebase), pos: String(_tb), dossier: _tj, lum: _th === 1 ? _tg : null, plans: _tc });
} catch (_tl) { return rtJson({ err: _tl.toString() + " (ligne " + _tl.line + ")" }); }
}
var lumJpg = true;
function lumPhoto(_tm, _tn) {
var _to = app.project.activeSequence; if (rtSuite(_to, Number(_to.getPlayerPosition().ticks), 1, [_tm], "jpg", !_tn)) return;
if (lumJpg) { try {
var _tp = new File(_tm).fsName, _tq = new File(_tp + ".jpg"), _tr, _ts = new File(_tp), _tt = qe.project.getActiveSequence(); if (_tq.exists) _tq.remove(); _tt.exportFrameJPEG(_tt.CTI.timecode, _tp);
for (_tr = 0; _tr < 8; _tr++) { if (_tq.exists && _tq.length > 0) return; if (_ts.exists && _ts.length > 0 && _ts.rename(_tq.name)) return; $.sleep(40); }
} catch (_tu) {} lumJpg = false; }
rtPhotoPng(_tm);
}
function lumPhotos(_tv, _tw, _tx, _ty, _tz) {
var _u0 = app.project.activeSequence, _u1 = [], _u2 = "OK", _u3, _u4 = null, _u5, _u6, _u7;
try {
if (!_u0 || _u0.sequenceID !== _tv) return "ERR:La séquence a changé."; var _u8 = coPlan(_tw, _tx); if (!_u8) return "ERR:Le plan a bougé, recommence.";
var _u9 = Number(_u0.timebase), _ua = Number(_u8.start.ticks), _ub = _ua + _ty[0] * _u9, _uc = _ua + (_ty[_ty.length - 1] + 1) * _u9; _u4 = _u0.getPlayerPosition().ticks;
for (_u5 = _tw + 1; _u5 < _u0.videoTracks.numTracks; _u5++) for (_u6 = 0; _u6 < _u0.videoTracks[_u5].clips.numItems; _u6++) { _u3 = _u0.videoTracks[_u5].clips[_u6]; if (Number(_u3.start.ticks) < _uc && Number(_u3.end.ticks) > _ub && !rtOff(_u3) && !coEstBase(_u3)) { _u3.disabled = true; _u1.push(_u3); } }
app.enableQE(); var _ud = _ty[_ty.length - 1] - _ty[0] + 1, _ue = []; for (_u6 = 0; _u6 < _ud; _u6++) _ue.push(null); for (_u6 = 0; _u6 < _ty.length; _u6++) _ue[_ty[_u6] - _ty[0]] = _tz + _ty[_u6];
if (_ud > 3 * _ty.length || !rtSuite(_u0, _ub, _ud, _ue, "jpg", true)) for (_u6 = 0; _u6 < _ty.length; _u6++) { _u0.setPlayerPosition(String(_ua + _ty[_u6] * _u9)); lumPhoto(_tz + _ty[_u6]); }
} catch (_uf) { _u2 = "ERR:" + _uf.toString(); }
for (_u7 = 0; _u7 < _u1.length; _u7++) try { _u1[_u7].disabled = false; } catch (_ug) {}
if (_u4 !== null) try { _u0.setPlayerPosition(String(_u4)); } catch (_uh) {}
return _u2;
}
function lumItem(_ui) {
var _uj = app.project.rootItem, _uk = null, _ul, _um = new File(_ui).fsName; for (_ul = 0; _ul < _uj.children.numItems; _ul++) if (_uj.children[_ul].name === "RED LUMIÈRES" && _uj.children[_ul].type === 2) _uk = _uj.children[_ul];
if (!_uk) _uk = _uj.createBin("RED LUMIÈRES");
function _un() { for (var _up = _uk.children.numItems - 1; _up >= 0; _up--) try { if (new File(_uk.children[_up].getMediaPath()).fsName === _um) return _uk.children[_up]; } catch (_uq) {} return null; }
var _uo = _un(); if (_uo) return _uo; if (!new File(_ui).exists) return null; app.project.importFiles([_um], true, _uk, false); return _un();
}
function lumTrouve(_ur, _us) { if (!_us || _us.piste >= _ur.videoTracks.numTracks) return null; var _ut = _ur.videoTracks[_us.piste].clips; for (var _uu = 0; _uu < _ut.numItems; _uu++) if (String(_ut[_uu].start.ticks) === String(_us.start) && lumEst(_ut[_uu])) return _ut[_uu]; return null; }
function lumPose(_uv) {
var _uw = null;
try {
var _ux = app.project.activeSequence, _uy, _uz, _v0; if (!_ux || _ux.sequenceID !== _uv.id) return "ERR:La séquence a changé."; var _v1 = coPlan(_uv.p, _uv.s); if (!_v1) return "ERR:Le plan a bougé, recommence.";
var _v2 = _uv.suite ? poItem(_uv.f, true, RT_TICKS / Number(_ux.timebase)) : lumItem(_uv.f); if (!_v2) return "ERR:Image de lumière introuvable.";
var _v3 = Number(_ux.timebase), _v4 = Number(_v1.start.ticks), _v5 = Number(_v1.end.ticks), _v6 = lumTrouve(_ux, _uv.ancien), _v7 = _v6 ? _uv.ancien.piste : -1; if (_v6) _v6.remove(false, false);
_v2.setInPoint(0, 4); _v2.setOutPoint((_v5 - _v4 - _v3 / 4) / RT_TICKS, 4); var _v8 = _v5;
function _v9(_vi) { var _vj = _ux.videoTracks[_vi]; if (_vj.isLocked() || _vj.isMuted()) return false; for (var _vk = 0; _vk < _vj.clips.numItems; _vk++) if (Number(_vj.clips[_vk].start.ticks) < Math.max(_v5, _v8) - _v3 / 2 && Number(_vj.clips[_vk].end.ticks) > _v4 + _v3 / 2) return false; return true; }
var _va = _v7 > _uv.p && _v9(_v7) ? _v7 : -1; for (_uz = _uv.p + 1; _uz < _ux.videoTracks.numTracks && _va < 0; _uz++) if (_v9(_uz)) _va = _uz;
if (_va < 0) { app.enableQE(); var _vb = _ux.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _vb, 0); if (_ux.videoTracks.numTracks <= _vb) return "ERR:Ajoute une piste vidéo libre au-dessus."; _va = _vb; }
var _vc = _ux.videoTracks[_va]; _vc.overwriteClip(_v2, rtT(_v4)); for (_v0 = 0; _v0 < _vc.clips.numItems; _v0++) if (Math.abs(Number(_vc.clips[_v0].start.ticks) - _v4) < _v3 / 2) _uw = _vc.clips[_v0]; if (!_uw) return "ERR:Lumière non posée.";
_uw.end = rtT(_v5); if (Math.abs(Number(_uw.end.ticks) - _v5) > _v3) { _uw.remove(false, false); return "ERR:Longueur refusée par Premiere."; }
_uw.name = LUM_NOM + _uv.nom; var _vd = _uw.components[0], _ve = _uw.components[1], _vf = Number(_uw.inPoint.ticks);
_vd.properties[1].setValue(22, false); _ve.properties[1].setValue(_uv.ech, false); _ve.properties[4].setValue(_uv.rot, false);
function _vg(_vl, _vm, _vn) { if (_vm.length === 1) { _vl.setValue(_vn(_vm[0]), false); return; } _vl.setTimeVarying(true); for (var _vo = 0; _vo < _vm.length; _vo++) { var _vp = new Time(); _vp.ticks = String(Math.round(_vf + _vm[_vo][0] * _v3)); _vl.addKey(_vp); _vl.setValueAtKey(_vp, _vn(_vm[_vo]), _vo === _vm.length - 1); } }
_vg(_vd.properties[0], _uv.V, function (_vq) { return _vq[1]; }); _vg(_ve.properties[0], _uv.P, function (_vr) { return [_vr[1], _vr[2]]; });
try { var _vh = _ux.getSelection(); for (_uy = 0; _vh && _uy < _vh.length; _uy++) _vh[_uy].setSelected(false, false); _uw.setSelected(false, true); } catch (_vs) {}
return "OK:" + _va + "/" + _uw.start.ticks;
} catch (_vt) { try { if (_uw) _uw.remove(false, false); } catch (_vu) {} return "ERR:" + _vt.toString() + " (ligne " + _vt.line + ")"; }
}
function lumEnleve() {
try {
var _vv = app.project.activeSequence, _vw = 0, _vx, _vy, _vz; if (!_vv) return "ERR:Ouvre une séquence d'abord."; var _w0 = Number(_vv.getPlayerPosition().ticks);
for (_vx = _vv.videoTracks.numTracks - 1; _vx >= 0; _vx--) for (_vy = _vv.videoTracks[_vx].clips.numItems - 1; _vy >= 0; _vy--) { _vz = _vv.videoTracks[_vx].clips[_vy]; if (lumEst(_vz) && _vz.isSelected()) { _vz.remove(false, false); _vw++; } }
for (_vx = _vv.videoTracks.numTracks - 1; _vx >= 0 && !_vw; _vx--) for (_vy = 0; _vy < _vv.videoTracks[_vx].clips.numItems; _vy++) { _vz = _vv.videoTracks[_vx].clips[_vy]; if (lumEst(_vz) && Number(_vz.start.ticks) <= _w0 && Number(_vz.end.ticks) > _w0) { _vz.remove(false, false); _vw++; break; } }
return "OK:" + _vw;
} catch (_w1) { return "ERR:" + _w1.toString(); }
}
var D3_NOM = "3D · ", D3_FOND = "3D FOND";
function d3Est(_w2) { return _w2.name.indexOf(D3_NOM) === 0 || _w2.name.indexOf(D3_FOND) === 0; }
function d3Sous(_w3) {
var _w4 = Number(_w3.getPlayerPosition().ticks), _w5, _w6, _w7, _w8, _w9 = null, _wa = null;
for (_w8 = 0; _w8 < 2 && !_w9; _w8++) for (_w5 = _w3.videoTracks.numTracks - 1; _w5 >= 0 && !_w9; _w5--) for (_w6 = 0; _w6 < _w3.videoTracks[_w5].clips.numItems; _w6++) { _w7 = _w3.videoTracks[_w5].clips[_w6]; if (_w7.name.indexOf(D3_NOM) === 0 && (_w8 ? Number(_w7.start.ticks) <= _w4 && Number(_w7.end.ticks) > _w4 : _w7.isSelected())) { _w9 = { c: _w7, p: _w5 }; break; } }
for (_w5 = _w3.videoTracks.numTracks - 1, _w8 = null; _w5 >= 0 && !_w8; _w5--) for (_w6 = 0; _w6 < _w3.videoTracks[_w5].clips.numItems; _w6++) { _w7 = _w3.videoTracks[_w5].clips[_w6]; if (_w7.name.indexOf(D3_FOND) === 0 && _w7.isSelected()) { _w8 = _w7; break; } }
if (_w8 && !(_w9 && _w9.c.isSelected())) for (_w5 = 0; _w5 < _w3.videoTracks.numTracks; _w5++) for (_w6 = 0; _w6 < _w3.videoTracks[_w5].clips.numItems; _w6++) { _w7 = _w3.videoTracks[_w5].clips[_w6]; if (_w7.name.indexOf(D3_NOM) === 0 && String(_w7.start.ticks) === String(_w8.start.ticks)) _w9 = { c: _w7, p: _w5 }; }
if (!_w9) return null;
var _wb = [_w9.c], _wc = /\((\d+)\/(\d+)\)$/.exec(_w9.c.name), _wd = true, _we = _w3.videoTracks[_w9.p].clips, _wf;
while (_wc && _wd) { _wd = false; for (_w6 = 0; _w6 < _we.numItems; _w6++) { _w7 = _we[_w6]; _wf = /\((\d+)\/(\d+)\)$/.exec(_w7.name); if (!_wf || _wf[2] !== _wc[2] || _w7.name.indexOf(D3_NOM) !== 0) continue; if (String(_w7.end.ticks) === String(_wb[0].start.ticks) && Number(_wf[1]) === Number(/\((\d+)\//.exec(_wb[0].name)[1]) - 1) { _wb.unshift(_w7); _wd = true; } else if (String(_w7.start.ticks) === String(_wb[_wb.length - 1].end.ticks) && Number(_wf[1]) === Number(/\((\d+)\//.exec(_wb[_wb.length - 1].name)[1]) + 1) { _wb.push(_w7); _wd = true; } } }
for (_w5 = _w9.p - 1; _w5 >= 0 && !_wa; _w5--) for (_w6 = 0; _w6 < _w3.videoTracks[_w5].clips.numItems; _w6++) { _w7 = _w3.videoTracks[_w5].clips[_w6]; if (_w7.name.indexOf(D3_FOND) === 0 && String(_w7.start.ticks) === String(_wb[0].start.ticks)) { _wa = { c: _w7, p: _w5 }; break; } }
return { o: { c: _wb[0], p: _w9.p }, f: _wa, S: _wb };
}
function d3Info() {
try {
var _wg = app.project.activeSequence; if (!_wg) return rtJson({ err: "Ouvre une séquence d'abord." }); var _wh = "", _wi = d3Sous(_wg); try { _wh = new File(app.project.path).parent.fsName; } catch (_wj) {}
return rtJson({ id: _wg.sequenceID, w: Number(_wg.frameSizeHorizontal), h: Number(_wg.frameSizeVertical), fps: RT_TICKS / Number(_wg.timebase), dossier: _wh, sur: _wi ? _wi.o.c.name : "", modele: !!rtModele(_wg) });
} catch (_wk) { return rtJson({ err: _wk.toString() + " (ligne " + _wk.line + ")" }); }
}
function d3Suit(_wl) {
try {
var _wm = app.project.activeSequence, _wn, _wo = null, _wp, _wq; if (!_wm) return "NON"; try { _wn = _wm.getSelection(); if (_wn && _wn.length) _wo = _wn[0]; } catch (_wr) {}
_wp = _wm.sequenceID + "|" + _wm.getPlayerPosition().ticks + "|" + (_wo ? _wo.nodeId + "|" + _wo.start.ticks + "|" + _wn.length : ""); if (_wp === _wl) return "=";
_wq = d3Sous(_wm); return rtJson({ cle: _wp, seq: _wm.sequenceID, pos: _wm.getPlayerPosition().seconds, im: Number(_wm.timebase) / RT_TICKS, sur: _wq ? { id: String(_wq.S[0].nodeId), nom: _wq.S[0].name, t0: _wq.S[0].start.seconds, choisi: !!(_wo && d3Est(_wo)) } : null });
} catch (_ws) { return "NON"; }
}
function d3Audio(_wt, _wu) {
try {
var _wv = app.project.activeSequence, _ww = [], _wx = {}, _wy, _wz, _x0, _x1, _x2, _x3; for (_wy = 0; _wy < _wv.audioTracks.numTracks; _wy++) { if (_wv.audioTracks[_wy].isMuted()) continue;
for (_wz = 0; _wz < _wv.audioTracks[_wy].clips.numItems; _wz++) { _x0 = _wv.audioTracks[_wy].clips[_wz]; if (_x0.start.seconds >= _wu || _x0.end.seconds <= _wt || rtOff(_x0)) continue; _x1 = ""; try { _x1 = String(_x0.projectItem.getMediaPath()); } catch (_x4) {} if (!_x1) continue; _x2 = _x1 + "|" + _x0.start.ticks; if (_wx[_x2]) continue; _wx[_x2] = 1; _x3 = 1; try { _x3 = Number(_x0.getSpeed()) || 1; } catch (_x5) {} _ww.push({ f: _x1, a: _x0.start.seconds, b: _x0.end.seconds, e: _x0.inPoint.seconds, v: _x3 }); } }
return rtJson({ L: _ww });
} catch (_x6) { return "ERR:" + _x6.toString(); }
}
function d3Retire(_x7) { for (var _x8 = _x7.S.length - 1; _x8 >= 0; _x8--) _x7.S[_x8].remove(false, false); if (_x7.f) _x7.f.c.remove(false, false); }
function d3Item(_x9) {
var _xa = app.project.rootItem, _xb = null, _xc, _xd = new File(_x9).fsName; for (_xc = 0; _xc < _xa.children.numItems; _xc++) if (_xa.children[_xc].name === "RED 3D" && _xa.children[_xc].type === 2) _xb = _xa.children[_xc];
if (!_xb) _xb = _xa.createBin("RED 3D");
function _xe() { for (var _xg = _xb.children.numItems - 1; _xg >= 0; _xg--) try { if (new File(_xb.children[_xg].getMediaPath()).fsName === _xd) return _xb.children[_xg]; } catch (_xh) {} return null; }
var _xf = _xe(); if (_xf) return _xf; if (!new File(_x9).exists) return null; app.project.importFiles([_xd], true, _xb, false); return _xe();
}
function d3Vue(_xi) {
var _xj = app.project.activeSequence, _xk = null, _xl = "OK"; if (!_xj) return "ERR:Ouvre une séquence d'abord.";
try {
var _xm = Number(_xj.timebase), _xn = Number(_xj.getPlayerPosition().ticks), _xo, _xp, _xq, _xr = [], _xs, _xt, _xu, _xv;
for (_xo = 0; _xo < _xj.videoTracks.numTracks; _xo++) for (_xp = 0; _xp < _xj.videoTracks[_xo].clips.numItems; _xp++) { _xq = _xj.videoTracks[_xo].clips[_xp]; if (d3Est(_xq) && !rtOff(_xq)) _xr.push([Number(_xq.start.ticks), Number(_xq.end.ticks)]); }
function _xw(_xx) { for (var _xy = 0; _xy < _xr.length; _xy++) if (_xr[_xy][0] <= _xx && _xr[_xy][1] > _xx) return _xr[_xy]; return null; }
for (_xt = 0; _xt < 2; _xt++) { _xs = _xn; _xu = 0; while ((_xv = _xw(_xs)) && _xu++ < 200) _xs = _xt ? _xv[1] : _xv[0] - _xm; if (_xs >= 0 && _xs < Number(_xj.end) && !_xw(_xs)) break; _xs = _xn; }
app.enableQE(); if (_xs !== _xn) { _xk = _xj.getPlayerPosition().ticks; _xj.setPlayerPosition(String(_xs)); }
lumPhoto(_xi);
} catch (_xz) { _xl = "ERR:" + _xz.toString(); }
if (_xk !== null) _xj.setPlayerPosition(_xk);
return _xl;
}
function d3Pistes(_y0, _y1, _y2, _y3) {
var _y4 = Number(_y0.timebase), _y5 = -1, _y6 = [], _y7, _y8, _y9;
for (_y7 = 0; _y7 < _y0.videoTracks.numTracks; _y7++) for (_y8 = 0; _y8 < _y0.videoTracks[_y7].clips.numItems; _y8++) { _y9 = _y0.videoTracks[_y7].clips[_y8]; if (Number(_y9.start.ticks) < _y2 - _y4 / 2 && Number(_y9.end.ticks) > _y1 + _y4 / 2) _y5 = _y7; }
for (_y7 = _y5 + 1; _y7 < _y0.videoTracks.numTracks && _y6.length < _y3; _y7++) if (!_y0.videoTracks[_y7].isLocked() && !_y0.videoTracks[_y7].isMuted()) _y6.push(_y7);
while (_y6.length < _y3) { app.enableQE(); var _ya = _y0.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _ya, 0); if (_y0.videoTracks.numTracks <= _ya) return null; _y6.push(_ya); }
return _y6;
}
function d3Scene(_yb) {
var _yc = null, _yd;
try {
var _ye = app.project.activeSequence, _yf, _yg; if (!_ye || _ye.sequenceID !== _yb.id) return "ERR:La séquence a changé."; var _yh = d3Item(_yb.fo); if (!_yh) return "ERR:Fichier de la scène introuvable.";
var _yi = Number(_ye.timebase), _yj = Math.round(Number(_ye.getPlayerPosition().ticks) / _yi) - _yb.avance, _yk = _yj * _yi, _yl, _ym, _yn, _yo, _yp;
if (_yb.remplace) { _yg = d3Sous(_ye); if (!_yg) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; _yk = Number(_yg.o.c.start.ticks); }
else if (_yj < 0) return "ERR:Il manque " + (-_yj) + " images avant la tête de lecture : décale ton montage, ou choisis « Début ici ».";
if (_yg) d3Retire(_yg);
_yl = _yk + _yb.n * _yi; _ym = d3Pistes(_ye, _yk, _yl, 1); if (!_ym) return "ERR:Ajoute une piste vidéo libre au-dessus."; _yn = _ye.videoTracks[_ym[0]];
_yh.setInPoint(0, 4); _yh.setOutPoint((_yb.n * _yi - _yi / 4) / RT_TICKS, 4); _yn.overwriteClip(_yh, rtT(_yk)); for (_yd = 0; _yd < _yn.clips.numItems; _yd++) if (Math.abs(Number(_yn.clips[_yd].start.ticks) - _yk) < _yi / 2) _yc = _yn.clips[_yd];
if (!_yc) return "ERR:Scène non posée."; _yc.end = rtT(_yl); if (Math.abs(Number(_yc.end.ticks) - _yl) > _yi) throw new Error("Longueur refusée par Premiere."); _yc.name = D3_NOM + _yb.nom;
if (_yb.fondu > 0) { _yo = _yc.components[0].properties[0]; _yo.setTimeVarying(true); for (_yd = 0; _yd < 2; _yd++) { _yp = new Time(); _yp.ticks = String(Math.round(Number(_yc.inPoint.ticks) + (_yd ? _yb.n - 1 : Math.max(0, _yb.n - 1 - _yb.fondu)) * _yi)); _yo.addKey(_yp); _yo.setValueAtKey(_yp, _yd ? 0 : 100, false); } }
try { var _yq = _ye.getSelection(); for (_yf = 0; _yq && _yf < _yq.length; _yf++) _yq[_yf].setSelected(false, false); } catch (_yr) {} _yc.components[1].properties[1].setValue(_yb.ech, true);
return "OK:" + _ym[0];
} catch (_ys) { if (_yc) try { _yc.remove(false, false); } catch (_yt) {} return "ERR:" + _ys.toString() + " (ligne " + _ys.line + ")"; }
}
function d3Pose(_yu) {
var _yv = [];
try {
var _yw = app.project.activeSequence, _yx, _yy, _yz; if (!_yw || _yw.sequenceID !== _yu.id) return "ERR:La séquence a changé.";
var _z0, _z1, _z2 = _yu.ff ? d3Item(_yu.ff) : (_yu.deco ? rtModele(_yw) : null); for (_yx = 0; _yx < _yu.L.length; _yx++) if (!(_yu.L[_yx].it = d3Item(_yu.L[_yx].fo))) return "ERR:Fichier de l'objet introuvable : " + _yu.L[_yx].nom; if (_yu.ff && !_z2) return "ERR:Fichier du fond introuvable."; if (_yu.deco && !_z2) return "ERR:Calque modèle absent."; if (_yu.deco) rtRepere(_z2);
var _z3 = Number(_yw.timebase), _z4 = RT_TICKS, _z5 = Math.round(Number(_yw.getPlayerPosition().ticks) / _z3) * _z3, _z6 = _yu.n, _z7 = null, _z8 = [], _z9 = [];
if (_yu.remplace) { var _za = d3Sous(_yw); if (!_za) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; _z5 = Number(_za.o.c.start.ticks); try { _z7 = _za.o.c.components[1].properties[0].isTimeVarying() ? null : _za.o.c.components[1].properties[0].getValue(); } catch (_zv) {} d3Retire(_za); }
var _zb = _z5 + _z6 * _z3;
var _zc = _z2 ? 2 : 1; _z8 = d3Pistes(_yw, _z5, _zb, _zc); if (!_z8) return "ERR:Ajoute une piste vidéo libre au-dessus.";
function _zd(_zw, _zx, _zy, _zz, _100, _101) {
var _102 = _z5 + _100 * _z3, _103; _103 = _102 + _101 * _z3;
_zw.setInPoint(_zz, 4); _zw.setOutPoint(_zz + (_101 * _z3 - _z3 / 4) / _z4, 4); var _104 = _yw.videoTracks[_zx], _105 = null, _106; _104.overwriteClip(_zw, rtT(_102)); for (_106 = 0; _106 < _104.clips.numItems; _106++) if (Math.abs(Number(_104.clips[_106].start.ticks) - _102) < _z3 / 2) _105 = _104.clips[_106];
if (!_105) throw new Error("Objet non posé."); _yv.push(_105); _105.end = rtT(_103); if (Math.abs(Number(_105.end.ticks) - _103) > _z3) throw new Error("Longueur refusée par Premiere."); _105.name = _zy; return _105;
}
function _ze(_107, _108, _109) { var _10a = coEffet(RT_FX[_109][1]), _10b = _10a ? coPoseFx(_107, _108, _10a) : null; if (!_10b || _10b.matchName !== RT_FX[_109][0]) { _z9.push(RT_FX[_109][1][0]); return null; } return _10b; }
function _zf(_10c) { for (var _10d = 1; _10d < _z1.length; _10d++) if (Math.abs(_z1[_10d][_10c] - _z1[0][_10c]) > 1e-3) return true; return false; }
function _zg(_10e, _10f, _10g, _10h) {
var _10i = Number(_10f.inPoint.ticks), _10j, _10k, _10l = false; for (_10j = 0; _10j < _10g.length; _10j++) if (_zf(_10g[_10j])) _10l = true; if (!_10l) { _10e.setValue(_10h(_z1[0]), false); return; }
_10e.setTimeVarying(true); for (_10j = 0; _10j < _z1.length; _10j++) { _10k = new Time(); _10k.ticks = String(Math.round(_10i + _z1[_10j][0] * _z3)); _10e.addKey(_10k); _10e.setValueAtKey(_10k, _10h(_z1[_10j]), false); }
}
function _zh(_10m, _10n) { if (!_zf(6) && !(_z1[0][6] > 0)) return; var _10o = _ze(_10m, _10n, "teinte"); if (!_10o) return; _10o.properties[0].setColorValue(255, 255, 255, 255, false); _10o.properties[1].setColorValue(255, 255, 255, 255, false); _zg(_10o.properties[2], _10m, [6], function (_10p) { return _10p[6]; }); }
if (_yu.deco) {
var _zi = _zd(_z2, _z8[0], D3_FOND, RT_REPERE, 0, _z6), _zj;
function _zk(_10q, _10r) { var _10s = Number(_zi.inPoint.ticks), _10t = _yu.deco.K, _10u, _10v; if (_z6 < 3) { _10q.setValue(_10r(1), false); return; } _10q.setTimeVarying(true); for (_10u = 0; _10u < _10t.length; _10u++) { if (_10u && _10u < _10t.length - 1 && _10t[_10u - 1] === _10t[_10u] && _10t[_10u + 1] === _10t[_10u]) continue; _10v = new Time(); _10v.ticks = String(Math.round(_10s + _10u * _z3)); _10q.addKey(_10v); _10q.setValueAtKey(_10v, _10r(_10t[_10u]), false); } }
if (_yu.deco.sombre > 0 && (_zj = _ze(_zi, _z8[0], "niveaux"))) { _zk(_zj.properties[2], function (_10w) { return 16 * _10w * _yu.deco.sombre; }); _zk(_zj.properties[3], function (_10x) { return 255 - 239 * _10x * _yu.deco.sombre; }); }
if (_yu.deco.flou > 0 && (_zj = _ze(_zi, _z8[0], "flou"))) { _zj.properties[2].setValue(true, false); _zk(_zj.properties[0], function (_10y) { return _10y * _yu.deco.flou; }); }
} else if (_z2) { _z1 = _yu.K; var _zl = _zd(_z2, _z8[0], D3_FOND, 0, 0, _z6), _zm = _zl.components[1].properties[1], _zn = Number(_zl.inPoint.ticks), _zo, _zp; _zh(_zl, _z8[0]); if (_z6 < 3) _zm.setValue(_yu.echF * 1.04, false); else { _zm.setTimeVarying(true); for (_zo = 0; _zo < 2; _zo++) { _zp = new Time(); _zp.ticks = String(Math.round(_zn + _zo * (_z6 - 1) * _z3)); _zm.addKey(_zp); _zm.setValueAtKey(_zp, _yu.echF * (1.04 + _zo * 0.04 * _z6 * _z3 / _z4), false); } } }
var _zq = _z8[_zc - 1], _zr, _zs;
for (_z0 = 0; _z0 < _yu.L.length; _z0++) {
_z1 = _yu.L[_z0].K; _zr = _zd(_yu.L[_z0].it, _zq, D3_NOM + _yu.L[_z0].nom, _yu.deb || 0, _yu.L[_z0].d, _yu.L[_z0].n); _zr.components[1].properties[1].setValue(_yu.ech, false); if (_z7) try { _zr.components[1].properties[0].setValue(_z7, false); } catch (_10z) {}
if (_yu.plein) { if (_zs = _ze(_zr, _zq, "teinte")) { _zs.properties[0].setColorValue(255, _yu.plein[0], _yu.plein[1], _yu.plein[2], false); _zs.properties[1].setColorValue(255, _yu.plein[0], _yu.plein[1], _yu.plein[2], false); _zs.properties[2].setValue(100, false); } }
else if (_yu.reflet > 0 && (_zs = _ze(_zr, _zq, "teinte"))) { _zs.properties[0].setColorValue(255, 0, 0, 0, false); _zs.properties[1].setColorValue(255, _yu.coul[0], _yu.coul[1], _yu.coul[2], false); _zs.properties[2].setValue(_yu.reflet, false); }
_zh(_zr, _zq);
if (_zf(7) && (_zs = _ze(_zr, _zq, "flou"))) _zg(_zs.properties[0], _zr, [7], function (_110) { return _110[7]; });
if (_yu.ombre > 0 && (_zs = _ze(_zr, _zq, "ombre"))) { _zs.properties[0].setColorValue(255, 0, 0, 0, false); _zs.properties[1].setValue(_yu.ombre * 2.55, false); _zs.properties[2].setValue(180 - (_yu.miroir ? -1 : 1) * (_yu.angle || 0), false); _zs.properties[3].setValue(28, false); _zs.properties[4].setValue(60, false); }
if ((_zf(1) || _zf(2) || _zf(3) || _zf(4) || _zf(8) || Math.abs(_z1[0][8] - 1) > 0.001 || Math.abs(_z1[0][3] - 100) > 0.01 || Math.abs(_z1[0][4]) > 0.01 || _z1[0][1] || _z1[0][2] || _yu.miroir) && (_zs = _ze(_zr, _zq, "transfo"))) {
_zs.properties[0].setValue([0.5, 0.5], false); _zs.properties[2].setValue(false, false); _zs.properties[9].setValue(false, false); _zs.properties[10].setValue(200, false);
_zg(_zs.properties[1], _zr, [1, 2], function (_111) { return [0.5 + _111[1], 0.5 + _111[2]]; }); _zg(_zs.properties[3], _zr, [3], function (_112) { return Math.max(0.01, _112[3]); }); _zg(_zs.properties[4], _zr, [3, 8], function (_113) { var _114 = _113[3] * _113[8] * (_yu.miroir ? -1 : 1); return Math.abs(_114) < 0.01 ? 0.01 : _114; }); _zg(_zs.properties[7], _zr, [4], function (_115) { return _115[4]; });
}
if (_zf(5)) _zg(_zr.components[0].properties[0], _zr, [5], function (_116) { return _116[5]; });
}
try { var _zt = _yw.getSelection(); for (_yx = 0; _zt && _yx < _zt.length; _yx++) _zt[_yx].setSelected(false, false); } catch (_117) {} _zr.components[1].properties[1].setValue(_yu.ech, true);
for (_yx = _z9.length - 1; _yx > 0; _yx--) for (_yy = 0; _yy < _yx; _yy++) if (_z9[_yy] === _z9[_yx]) { _z9.splice(_yx, 1); break; } return "OK:" + _zq + "/" + _z9.join(", ");
} catch (_118) { for (var _zu = 0; _zu < _yv.length; _zu++) try { _yv[_zu].remove(false, false); } catch (_119) {} return "ERR:" + _118.toString() + " (ligne " + _118.line + ")"; }
}
function d3Enleve() {
try { var _11a = app.project.activeSequence; if (!_11a) return "ERR:Ouvre une séquence d'abord."; var _11b = d3Sous(_11a); if (!_11b) return "OK:0"; d3Retire(_11b); return "OK:" + _11b.S.length; } catch (_11c) { return "ERR:" + _11c.toString(); }
}
var PO_NOM = "PARTICULES · ", PO_OVE = "OVERLAY · ";
function poEst(_11d) { return _11d.name.indexOf(PO_NOM) === 0 || _11d.name.indexOf(PO_OVE) === 0; }
function poSous(_11e) {
var _11f = Number(_11e.getPlayerPosition().ticks), _11g = null, _11h, _11i, _11j, _11k, _11l, _11m, _11n = true;
for (_11h = 0; _11h < 2 && !_11g; _11h++) for (_11i = _11e.videoTracks.numTracks - 1; _11i >= 0 && !_11g; _11i--) for (_11j = 0; _11j < _11e.videoTracks[_11i].clips.numItems; _11j++) { _11k = _11e.videoTracks[_11i].clips[_11j]; if (poEst(_11k) && (_11h ? Number(_11k.start.ticks) <= _11f && Number(_11k.end.ticks) > _11f : _11k.isSelected())) { _11g = { c: _11k, p: _11i }; break; } }
if (!_11g) return null; _11m = [_11g.c]; _11l = _11e.videoTracks[_11g.p].clips;
while (_11n) { _11n = false; for (_11j = 0; _11j < _11l.numItems; _11j++) { _11k = _11l[_11j]; if (_11k.name !== _11g.c.name || _11k.projectItem.nodeId !== _11g.c.projectItem.nodeId) continue; if (String(_11k.end.ticks) === String(_11m[0].start.ticks)) { _11m.unshift(_11k); _11n = true; } else if (String(_11k.start.ticks) === String(_11m[_11m.length - 1].end.ticks)) { _11m.push(_11k); _11n = true; } } }
return { S: _11m, p: _11g.p };
}
function poIci() {
try { var _11o = app.project.activeSequence, _11p = Number(_11o.getPlayerPosition().ticks), _11q = "OK:", _11r, _11s, _11t; for (_11r = 0; _11r < _11o.videoTracks.numTracks; _11r++) for (_11s = 0; _11s < _11o.videoTracks[_11r].clips.numItems; _11s++) { _11t = _11o.videoTracks[_11r].clips[_11s]; if (Number(_11t.start.ticks) <= _11p && Number(_11t.end.ticks) > _11p && !rtOff(_11t)) { if (lumEst(_11t)) _11q += "L"; else if (poEst(_11t)) _11q += "P"; } } return _11q; } catch (_11u) { return "OK:"; }
}
function poInfo() {
try {
var _11v = app.project.activeSequence, _11w, _11x = ""; if (!_11v) return "NON"; _11w = poSous(_11v); if (!_11w) return "RIEN"; try { _11x = new File(_11w.S[0].projectItem.getMediaPath()).name; } catch (_11y) {}
return rtJson({ nom: _11w.S[0].name, f: decodeURIComponent(_11x), s: String(_11w.S[0].start.ticks), e: String(_11w.S[_11w.S.length - 1].end.ticks), op: Number(_11w.S[0].components[0].properties[0].getValue()) });
} catch (_11z) { return "NON"; }
}
function poItem(_120, _121, _122) {
var _123 = app.project.rootItem, _124 = null, _125, _126 = new File(_120).fsName, _127, _128, _129 = _121 ? "RED PARTICULES" : "RED OVERLAYS"; for (_125 = 0; _125 < _123.children.numItems; _125++) if (_123.children[_125].name === _129 && _123.children[_125].type === 2) _124 = _123.children[_125];
if (!_124) _124 = _123.createBin(_129);
function _12a() { for (var _12b = _124.children.numItems - 1; _12b >= 0; _12b--) try { if (new File(_124.children[_12b].getMediaPath()).fsName === _126) return _124.children[_12b]; } catch (_12c) {} return null; }
_127 = _12a(); if (_127) return _127; if (!new File(_120).exists) return null; app.project.importFiles([_126], true, _124, !!_121); _127 = _12a(); if (!_127) return null;
if (_121) { _128 = _127.getFootageInterpretation(); if (Math.abs(_128.frameRate - _122) > 0.0005) { _128.frameRate = _122; _127.setFootageInterpretation(_128); } }
try { _127.setScaleToFrameSize(); } catch (_12d) {}
return _127;
}
function poPose(_12e) {
var _12f = [], _12g;
try {
var _12h = app.project.activeSequence, _12i, _12j, _12k, _12l, _12m, _12n, _12o, _12p, _12q, _12r, _12s, _12t; if (!_12h || _12h.sequenceID !== _12e.id) return "ERR:La séquence a changé."; _12j = Number(_12h.timebase);
_12r = poItem(_12e.f, _12e.suite, RT_TICKS / _12j); if (!_12r) return "ERR:Fichier introuvable."; _12k = Number(_12e.s); _12l = Number(_12e.e);
if (_12e.suite) _12n = _12e.n; else { try { _12r.clearInPoint(); _12r.clearOutPoint(); } catch (_12v) {} _12n = Math.floor((_12r.getOutPoint().seconds - _12r.getInPoint().seconds) * RT_TICKS / _12j + 0.01); } if (!(_12n > 0)) return "ERR:Durée du fichier illisible.";
if ((_12l - _12k) / _12j / _12n > 60) return "ERR:Trop long à remplir avec ce fichier : choisis un plan plus court.";
if (_12e.remplace) { _12i = poSous(_12h); if (!_12i) return "ERR:Mets la tête de lecture sur un calque déjà posé."; _12o = _12i.p; for (_12q = _12i.S.length - 1; _12q >= 0; _12q--) _12i.S[_12q].remove(false, false); }
else { _12o = d3Pistes(_12h, _12k, _12l, 1); if (!_12o) return "ERR:Ajoute une piste vidéo libre au-dessus."; _12o = _12o[0]; }
_12p = _12h.videoTracks[_12o]; try { var _12u = _12h.getSelection(); for (_12q = 0; _12u && _12q < _12u.length; _12q++) _12u[_12q].setSelected(false, false); } catch (_12w) {}
for (_12m = _12k; _12m < _12l - _12j / 2; _12m += _12n * _12j) {
_12s = Math.min(_12l, _12m + _12n * _12j); _12r.setInPoint(0, 4); _12r.setOutPoint((_12s - _12m - _12j / 4) / RT_TICKS, 4); _12p.overwriteClip(_12r, rtT(_12m)); _12g = null; for (_12q = 0; _12q < _12p.clips.numItems; _12q++) if (Math.abs(Number(_12p.clips[_12q].start.ticks) - _12m) < _12j / 2) _12g = _12p.clips[_12q];
if (!_12g) throw new Error("Calque non posé."); _12f.push(_12g); _12g.end = rtT(_12s); if (Math.abs(Number(_12g.end.ticks) - _12s) > _12j) throw new Error("Longueur refusée par Premiere.");
_12g.name = (_12e.suite ? PO_NOM : PO_OVE) + _12e.nom; _12g.components[0].properties[1].setValue(_12e.fus, false); _12g.components[0].properties[0].setValue(_12e.op, false); _12g.components[1].properties[1].setValue(_12e.ech, _12s >= _12l - _12j / 2);
}
return "OK:" + _12o + "/" + _12f.length;
} catch (_12x) { for (_12t = 0; _12t < _12f.length; _12t++) try { _12f[_12t].remove(false, false); } catch (_12y) {} return "ERR:" + _12x.toString() + " (ligne " + _12x.line + ")"; }
}
function poEnleve() { try { var _12z = app.project.activeSequence, _130, _131; if (!_12z) return "ERR:Ouvre une séquence d'abord."; _130 = poSous(_12z); if (!_130) return "OK:0"; for (_131 = _130.S.length - 1; _131 >= 0; _131--) _130.S[_131].remove(false, false); return "OK:1"; } catch (_132) { return "ERR:" + _132.toString(); } }
function mirInfo() {
try {
var _133 = [], _134 = ""; try { _134 = new File(app.project.path).parent.fsName; } catch (_136) {}
function _135(_137) { for (var _138 = 0; _138 < _137.children.numItems; _138++) { var _139 = _137.children[_138]; if (_139.type === 2) _135(_139); else if (_139.type === 1) try { var _13a = _139.getMediaPath(); if (_13a && _133.length < 5000) _133.push(String(_13a)); } catch (_13b) {} } }
_135(app.project.rootItem); return rtJson({ dossier: _134, medias: _133 });
} catch (_13c) { return rtJson({ err: _13c.toString() }); }
}
function mirImporte(_13d) {
try {
var _13e = app.project.rootItem, _13f = null, _13g, _13h = {}, _13i = null, _13j = app.project.sequences, _13k = 0; for (_13g = 0; _13g < _13j.numSequences; _13g++) _13h[_13j[_13g].sequenceID] = 1;
for (_13g = 0; _13g < _13e.children.numItems; _13g++) if (_13e.children[_13g].name === "MIROIR" && _13e.children[_13g].type === 2) _13f = _13e.children[_13g]; if (!_13f) _13f = _13e.createBin("MIROIR");
app.project.importFiles([new File(_13d).fsName], true, _13f, false); _13j = app.project.sequences; for (_13g = 0; _13g < _13j.numSequences; _13g++) if (!_13h[_13j[_13g].sequenceID]) _13i = _13j[_13g];
if (!_13i) return "ERR:Premiere n'a pas créé la séquence."; app.project.openSequence(_13i.sequenceID); var _13l = 0, _13m, _13n;
for (_13m = 0; _13m < _13i.videoTracks.numTracks; _13m++) for (_13n = 0; _13n < _13i.videoTracks[_13m].clips.numItems; _13n++) { _13l++; try { if (_13i.videoTracks[_13m].clips[_13n].projectItem.isOffline()) _13k++; } catch (_13o) {} }
return "OK:" + _13l + "/" + _13k + "/" + _13i.name;
} catch (_13p) { return "ERR:" + _13p.toString() + " (ligne " + _13p.line + ")"; }
}
function macInfos() {
try {
var _13q = app.project.activeSequence, _13r = [], _13s = [], _13t, _13u, _13v, _13w, _13x, _13y, _13z; if (!_13q) return "ERR:Ouvre d'abord une séquence.";
for (_13x = 0; _13x < 2; _13x++) { _13w = _13x ? _13q.audioTracks : _13q.videoTracks; for (_13t = 0; _13t < _13w.numTracks; _13t++) for (_13u = 0; _13u < _13w[_13t].clips.numItems; _13u++) { if (_13r.length >= 1500) break; _13v = _13w[_13t].clips[_13u]; _13r.push([(_13x ? "A" : "V") + (_13t + 1), _13v.name, Math.round(_13v.start.seconds * 1000) / 1000, Math.round(_13v.end.seconds * 1000) / 1000, Math.round(_13v.inPoint.seconds * 1000) / 1000]); } }
try { _13y = _13q.markers.getFirstMarker(); _13z = 0; while (_13y && _13z++ < 300) { _13s.push([Math.round(_13y.start.seconds * 1000) / 1000, _13y.name, _13y.comments]); _13y = _13q.markers.getNextMarker(_13y); } } catch (_140) {}
return rtJson({ projet: app.project.name, sequence: _13q.name, id: _13q.sequenceID, l: Number(_13q.frameSizeHorizontal), h: Number(_13q.frameSizeVertical), fps: RT_TICKS / Number(_13q.timebase), tete: _13q.getPlayerPosition().seconds, fin: Number(_13q.end) / RT_TICKS, entree: Number(_13q.getInPoint()), sortie: Number(_13q.getOutPoint()), plans: _13r, marqueurs: _13s });
} catch (_141) { return "ERR:" + _141.toString() + " (ligne " + _141.line + ")"; }
}
function macImage(_142, _143) {
var _144 = app.project.activeSequence, _145, _146 = "OK"; if (!_144) return "ERR:Ouvre d'abord une séquence."; _145 = _144.getPlayerPosition().ticks;
try { app.enableQE(); if (_142 >= 0) _144.setPlayerPosition(String(Math.round(_142 * RT_TICKS / Number(_144.timebase)) * Number(_144.timebase))); lumPhoto(_143, true); } catch (_147) { _146 = "ERR:" + _147.toString(); }
if (_142 >= 0) _144.setPlayerPosition(_145);
return _146;
}
function macVideo(_148, _149, _14a) {
var _14b = app.project.activeSequence, _14c = "ERR:Export impossible.", _14d = ["High Quality 720 HD.epr", "YouTube 720p HD.epr", "Vimeo 720p HD.epr", "02 - Match Source - Low bitrate.epr"], _14e, _14f, _14g, _14h = null, _14i, _14j, _14k, _14l; if (!_14b) return "ERR:Ouvre d'abord une séquence.";
_14l = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""); _14e = [_14l + "/MediaIO", _14l + "/Contents/MediaIO", _14l.replace(/\/[^\/]*$/, "") + "/MediaIO", _14l.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"];
for (_14f = 0; _14f < _14e.length && !_14h; _14f++) for (_14g = 0; _14g < _14d.length && !_14h; _14g++) { _14i = new File(_14e[_14f] + "/systempresets/4E49434B_48323634/" + _14d[_14g]); if (_14i.exists) _14h = _14i.fsName; }
if (!_14h) return "ERR:Préréglage d'export introuvable (" + _14l + ")";
_14j = Number(_14b.getInPoint()); _14k = Number(_14b.getOutPoint());
try { _14b.setInPoint(rtPile(_148)); _14b.setOutPoint(rtPile(_149)); _14i = new File(_14a); _14c = _14b.exportAsMediaDirect(_14i.fsName, _14h, 1); _14c = _14i.exists && _14i.length > 1000 ? "OK" : "ERR:Premiere n'a pas exporté le passage : " + _14c; } catch (_14m) { _14c = "ERR:" + _14m.toString(); }
try { _14b.setInPoint(rtPile(_14j)); _14b.setOutPoint(rtPile(_14k)); } catch (_14n) {}
return _14c;
}

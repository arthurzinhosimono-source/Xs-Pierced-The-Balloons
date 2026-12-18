// Run with the project FLA open. Builds a clean scene-layer structure.
var doc = fl.getDocumentDOM();
if (!doc) { alert("Open the project FLA first."); }
else {
  var tl = doc.getTimeline();
  var wanted = ["SCENE_01_INTRO", "SCENE_02_BALLOONS", "SCENE_03_X_APPROACHES", "SCENE_04_POP_SEQUENCE", "SCENE_05_REACTIONS", "SCENE_06_ENDING"];
  // Add scene guide layers; these are organizational layers, not finished animation.
  for (var i = 0; i < wanted.length; i++) tl.addNewLayer(wanted[i], "guide", true);
  fl.trace("Scene guide layers added. Animate the artwork on the CHARACTERS, BALLOONS and FX_POP layers.");
}

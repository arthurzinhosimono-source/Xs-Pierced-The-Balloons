// Run in Adobe Animate: Commands > Run Command...
// Creates a new 1280x720, 24 fps document and names the main layers.
fl.createDocument();
var doc = fl.getDocumentDOM();
doc.width = 1280;
doc.height = 720;
doc.frameRate = 24;
doc.backgroundColor = "#F4F0E8";
var tl = doc.getTimeline();
// Rename the default layer, then add the remaining layers.
tl.layers[0].name = "BG_Paper";
tl.addNewLayer("CHARACTERS", "normal", true);
tl.addNewLayer("BALLOONS", "normal", true);
tl.addNewLayer("FX_POP", "normal", true);
tl.addNewLayer("PROPS", "normal", true);
tl.addNewLayer("AUDIO_GUIDE", "normal", true);
fl.trace("Document prepared. Save it as Xs_Pierced_The_Balloons.fla.");

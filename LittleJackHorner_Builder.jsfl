/**
 * Adobe Animate JSFL Automation Script
 * Project: "Little Jack Horner - English Video Songs for Children by Toons TV"
 * Resolution: 640x480 pixels @ 24 FPS
 *
 * Description:
 * This single-file JSFL script automates the creation of an Adobe Animate document (.fla),
 * programmatically generates vector Graphic symbols and Movie Clip symbols in the Library,
 * builds a multi-layer timeline, applies classic/motion tweens for the nursery rhyme sequence,
 * and saves the project.
 */

(function () {
    try {
        fl.outputPanel.clear();
        fl.trace("=== Starting Little Jack Horner Project Generation ===");

        // ---------------------------------------------------------
        // 1. Create New 640x480 Adobe Animate Document
        // ---------------------------------------------------------
        var doc = fl.createDocument("timeline");
        if (!doc) {
            throw new Error("Failed to create a new Adobe Animate document.");
        }

        doc.width = 640;
        doc.height = 480;
        doc.frameRate = 24;
        doc.backgroundColor = "#FFF4E0"; // Warm cozy nursery backdrop

        var lib = doc.library;
        var rootTimeline = doc.getTimeline();

        // Organize Library folders
        lib.newFolder("01_Graphics");
        lib.newFolder("02_MovieClips");
        lib.newFolder("03_Audio");

        // ---------------------------------------------------------
        // Helper Function: Create Vector Oval or Rectangle
        // ---------------------------------------------------------
        function drawShape(shapeType, rect, fillColor, strokeColor, strokeSize) {
            var fill = doc.getCustomFill();
            fill.style = "solid";
            fill.color = fillColor;
            doc.setCustomFill(fill);

            var stroke = doc.getCustomStroke();
            stroke.style = strokeSize > 0 ? "solid" : "noStroke";
            stroke.color = strokeColor || "#000000";
            stroke.thickness = strokeSize || 1;
            doc.setCustomStroke(stroke);

            if (shapeType === "oval") {
                doc.addNewOval(rect);
            } else if (shapeType === "rect") {
                doc.addNewRectangle(rect, 8); // Rounded corners
            }
        }

        // ---------------------------------------------------------
        // 2. Create Graphic Symbol: Room Corner Background
        // ---------------------------------------------------------
        lib.addNewItem("graphic", "01_Graphics/BG_RoomCorner");
        lib.editItem("01_Graphics/BG_RoomCorner");

        // Left Wall
        drawShape("rect", { left: 0, top: 0, right: 320, bottom: 380 }, "#FCE4B8", "#D4A76A", 2);
        // Right Wall (slightly darker for 3D corner depth)
        drawShape("rect", { left: 320, top: 0, right: 640, bottom: 380 }, "#F5D093", "#D4A76A", 2);
        // Wooden Floor
        drawShape("rect", { left: 0, top: 380, right: 640, bottom: 480 }, "#B57B4C", "#6E4323", 2);
        // Festive Garland Accent
        drawShape("oval", { left: 260, top: -40, right: 380, bottom: 80 }, "#2E7D32", "#1B5E20", 3);

        doc.exitEditMode();
        fl.trace("Created Graphic Symbol: BG_RoomCorner");

        // ---------------------------------------------------------
        // 3. Create Graphic Symbol: Christmas Pie
        // ---------------------------------------------------------
        lib.addNewItem("graphic", "01_Graphics/Pie_Christmas");
        lib.editItem("01_Graphics/Pie_Christmas");

        // Pie Tin Base
        drawShape("oval", { left: -60, top: -15, right: 60, bottom: 35 }, "#C0C0C0", "#666666", 2);
        // Pie Crust Dome
        drawShape("oval", { left: -55, top: -35, right: 55, bottom: 15 }, "#D98C3D", "#8B4513", 3);
        // Inner Filling Peek
        drawShape("oval", { left: -18, top: -18, right: 18, bottom: 0 }, "#5C1A33", "#3B0A1F", 1);

        doc.exitEditMode();
        fl.trace("Created Graphic Symbol: Pie_Christmas");

        // ---------------------------------------------------------
        // 4. Create Graphic Symbol: Plum
        // ---------------------------------------------------------
        lib.addNewItem("graphic", "01_Graphics/Item_Plum");
        lib.editItem("01_Graphics/Item_Plum");

        drawShape("oval", { left: -14, top: -16, right: 14, bottom: 16 }, "#6A1B9A", "#38006B", 2);
        // Highlight sheen
        drawShape("oval", { left: -8, top: -10, right: -2, bottom: -2 }, "#CE93D8", "#CE93D8", 0);

        doc.exitEditMode();
        fl.trace("Created Graphic Symbol: Item_Plum");

        // ---------------------------------------------------------
        // 5. Create Graphic Symbol: Jack's Arm & Thumb
        // ---------------------------------------------------------
        lib.addNewItem("graphic", "01_Graphics/Jack_Arm");
        lib.editItem("01_Graphics/Jack_Arm");

        // Sleeve
        drawShape("rect", { left: -12, top: 0, right: 12, bottom: 55 }, "#1E88E5", "#0D47A1", 2);
        // Hand / Thumb
        drawShape("oval", { left: -14, top: 48, right: 14, bottom: 72 }, "#FFCC99", "#C68642", 2);

        doc.exitEditMode();
        fl.trace("Created Graphic Symbol: Jack_Arm");

        // ---------------------------------------------------------
        // 6. Create Movie Clip: Little Jack Horner (Animated Character)
        // ---------------------------------------------------------
        lib.addNewItem("movie clip", "02_MovieClips/MC_LittleJackHorner");
        lib.editItem("02_MovieClips/MC_LittleJackHorner");

        var mcTimeline = doc.getTimeline();
        mcTimeline.setLayerProperty("name", "Head_And_Body");

        // Torso
        drawShape("rect", { left: -45, top: 0, right: 45, bottom: 95 }, "#1E88E5", "#0D47A1", 3);
        // Head
        drawShape("oval", { left: -42, top: -82, right: 42, bottom: 2 }, "#FFCC99", "#C68642", 3);
        // Hair
        drawShape("oval", { left: -44, top: -90, right: 44, bottom: -45 }, "#5D4037", "#3E2723", 2);
        // Eyes
        drawShape("oval", { left: -20, top: -48, right: -8, bottom: -36 }, "#000000", "#000000", 0);
        drawShape("oval", { left: 8, top: -48, right: 20, bottom: -36 }, "#000000", "#000000", 0);
        // Rosy Cheeks
        drawShape("oval", { left: -32, top: -32, right: -16, bottom: -20 }, "#FF8A80", "#FF8A80", 0);
        drawShape("oval", { left: 16, top: -32, right: 32, bottom: -20 }, "#FF8A80", "#FF8A80", 0);

        // Extend body layer to 120 frames (5 seconds loop)
        mcTimeline.insertFrames(119, false, 0);

        // Add Animated Arm Layer
        mcTimeline.addNewLayer("Right_Arm_Action", "normal", true);
        var armLayerIndex = mcTimeline.currentLayer;

        lib.addItemToDocument({ x: 35, y: 15 }, "01_Graphics/Jack_Arm");
        doc.setTransformationPoint({ x: 0, y: 0 }); // Pivot at shoulder

        // Create Keyframes: Dip arm into pie (frame 30), pull out plum (frame 60)
        mcTimeline.insertKeyframe(29);
        doc.rotateSelection(35);

        mcTimeline.insertKeyframe(59);
        doc.rotateSelection(-65);

        mcTimeline.insertKeyframe(119);
        doc.rotateSelection(30);

        // Apply Classic Tweens
        mcTimeline.setLayerProperty("tweenType", "motion", "all", 0, 29);
        mcTimeline.setLayerProperty("tweenType", "motion", "all", 29, 59);
        mcTimeline.setLayerProperty("tweenType", "motion", "all", 59, 119);

        // Add Animated Plum Layer
        mcTimeline.addNewLayer("Plum_Reveal", "normal", true);
        mcTimeline.insertBlankKeyframe(45);
        mcTimeline.currentFrame = 45;
        lib.addItemToDocument({ x: 55, y: -15 }, "01_Graphics/Item_Plum");

        mcTimeline.insertKeyframe(59);
        doc.moveSelectionBy({ x: 5, y: -25 });
        mcTimeline.insertFrames(60, false, 59);

        doc.exitEditMode();
        fl.trace("Created Movie Clip: MC_LittleJackHorner");

        // ---------------------------------------------------------
        // 7. Assemble Main Scene Timeline (640x480)
        // ---------------------------------------------------------
        rootTimeline.setLayerProperty("name", "Background");
        lib.addItemToDocument({ x: 320, y: 240 }, "01_Graphics/BG_RoomCorner");

        // Total duration: 240 frames (10 seconds @ 24 fps)
        rootTimeline.insertFrames(239, false, 0);

        // Character Layer
        rootTimeline.addNewLayer("Character_Jack", "normal", true);
        lib.addItemToDocument({ x: 320, y: 310 }, "02_MovieClips/MC_LittleJackHorner");
        rootTimeline.insertFrames(239, false, 0);

        // Pie Layer (Foreground)
        rootTimeline.addNewLayer("Foreground_Pie", "normal", true);
        lib.addItemToDocument({ x: 350, y: 395 }, "01_Graphics/Pie_Christmas");
        rootTimeline.insertFrames(239, false, 0);

        // Title Text Layer
        rootTimeline.addNewLayer("Title_Overlay", "normal", true);
        doc.addNewText({ left: 60, top: 20, right: 580, bottom: 75 }, "Little Jack Horner");
        doc.setElementTextAttr("size", 36);
        doc.setElementTextAttr("fillColor", "#C62828");
        doc.setElementTextAttr("alignment", "center");
        rootTimeline.insertFrames(239, false, 0);

        // Placeholder Audio Layer for Nursery Rhyme MP3
        rootTimeline.addNewLayer("Audio_Song", "normal", true);
        rootTimeline.insertFrames(239, false, 0);

        // Return to Frame 1
        rootTimeline.currentFrame = 0;

        // ---------------------------------------------------------
        // 8. Save FLA Document & Ready to Export
        // ---------------------------------------------------------
        var saveUri = fl.browseForFileURL("save", "Save Little Jack Horner Project (.fla)", "FLA Document (*.fla)", "fla");
        if (saveUri) {
            fl.saveDocument(doc, saveUri);
            fl.trace("Saved document to: " + saveUri);
        }

        fl.trace("=== Generation Complete! Go to File > Export > Export Video/Media to download as MP4 (640x480). ===");
    } catch (err) {
        fl.trace("ERROR executing JSFL script: " + err.message);
    }
})();

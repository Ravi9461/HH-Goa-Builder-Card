const CANVAS_WIDTH = 1080;
const CANVAS_HEIGHT = 1350;

const GOA_BACKGROUND = "/images/goa-bg.png";


// ========================================
// LOAD IMAGE
// ========================================

function loadImage(src) {
    return new Promise((resolve, reject) => {
        const image = new Image();

        image.onload = function () {
            resolve(image);
        };

        image.onerror = function () {
            reject(
                new Error("Unable to load image: " + src)
            );
        };

        image.src = src;
    });
}


// ========================================
// ROUNDED RECTANGLE
// ========================================

function roundedRect(
    ctx,
    x,
    y,
    width,
    height,
    radius
) {
    ctx.beginPath();

    ctx.moveTo(x + radius, y);

    ctx.lineTo(
        x + width - radius,
        y
    );

    ctx.quadraticCurveTo(
        x + width,
        y,
        x + width,
        y + radius
    );

    ctx.lineTo(
        x + width,
        y + height - radius
    );

    ctx.quadraticCurveTo(
        x + width,
        y + height,
        x + width - radius,
        y + height
    );

    ctx.lineTo(
        x + radius,
        y + height
    );

    ctx.quadraticCurveTo(
        x,
        y + height,
        x,
        y + height - radius
    );

    ctx.lineTo(
        x,
        y + radius
    );

    ctx.quadraticCurveTo(
        x,
        y,
        x + radius,
        y
    );

    ctx.closePath();
}


// ========================================
// DRAW COVER IMAGE
// ========================================

function drawCoverImage(
    ctx,
    image,
    x,
    y,
    width,
    height
) {
    const imageWidth =
        image.naturalWidth || image.width;

    const imageHeight =
        image.naturalHeight || image.height;

    const imageRatio =
        imageWidth / imageHeight;

    const boxRatio =
        width / height;

    let sourceWidth;
    let sourceHeight;
    let sourceX;
    let sourceY;


    if (imageRatio > boxRatio) {
        sourceHeight = imageHeight;

        sourceWidth =
            imageHeight * boxRatio;

        sourceX =
            (imageWidth - sourceWidth) / 2;

        sourceY = 0;
    } else {
        sourceWidth = imageWidth;

        sourceHeight =
            imageWidth / boxRatio;

        sourceX = 0;

        sourceY =
            (imageHeight - sourceHeight) / 2;
    }


    ctx.drawImage(
        image,
        sourceX,
        sourceY,
        sourceWidth,
        sourceHeight,
        x,
        y,
        width,
        height
    );
}


// ========================================
// FIT TEXT
// ========================================

function fitText(
    ctx,
    text,
    maxWidth,
    startingSize,
    weight
) {
    let fontSize = startingSize;

    while (fontSize > 22) {
        ctx.font =
            weight +
            " " +
            fontSize +
            "px Arial";

        if (
            ctx.measureText(text).width <= maxWidth
        ) {
            break;
        }

        fontSize -= 2;
    }

    return fontSize;
}


// ========================================
// DRAW PALM
// ========================================

function drawPalm(
    ctx,
    x,
    y,
    scale
) {
    ctx.save();

    ctx.translate(x, y);

    ctx.scale(scale, scale);


    // Trunk

    ctx.strokeStyle =
        "rgba(20, 50, 40, 0.65)";

    ctx.lineWidth = 7;

    ctx.beginPath();

    ctx.moveTo(0, 70);

    ctx.quadraticCurveTo(
        -10,
        20,
        5,
        -25
    );

    ctx.stroke();


    // Leaves

    ctx.fillStyle =
        "rgba(20, 70, 55, 0.70)";


    for (let i = 0; i < 6; i++) {
        ctx.save();

        ctx.rotate(
            (Math.PI * 2 * i) / 6
        );

        ctx.beginPath();

        ctx.ellipse(
            0,
            -40,
            10,
            42,
            0,
            0,
            Math.PI * 2
        );

        ctx.fill();

        ctx.restore();
    }


    ctx.restore();
}


// ========================================
// MAIN BUILDER CARD GENERATOR
// ========================================

export async function generateBuilderCard({
    imageUrl,
    name,
    role,
    builderTitle
}) {
    if (!imageUrl) {
        throw new Error(
            "Please upload your photo first."
        );
    }


    // Load user photo and Goa background

    const userImage =
        await loadImage(imageUrl);

    const backgroundImage =
        await loadImage(GOA_BACKGROUND);


    // ========================================
    // CREATE CANVAS
    // ========================================

    const canvas =
        document.createElement("canvas");

    canvas.width =
        CANVAS_WIDTH;

    canvas.height =
        CANVAS_HEIGHT;

    const ctx =
        canvas.getContext("2d");


    // ========================================
    // GOA BACKGROUND
    // ========================================

    drawCoverImage(
        ctx,
        backgroundImage,
        0,
        0,
        CANVAS_WIDTH,
        CANVAS_HEIGHT
    );


    // ========================================
    // BACKGROUND OVERLAY
    // ========================================

    const overlay =
        ctx.createLinearGradient(
            0,
            0,
            0,
            CANVAS_HEIGHT
        );


    overlay.addColorStop(
        0,
        "rgba(5, 25, 28, 0.20)"
    );

    overlay.addColorStop(
        0.50,
        "rgba(5, 20, 25, 0.04)"
    );

    overlay.addColorStop(
        1,
        "rgba(5, 15, 20, 0.58)"
    );


    ctx.fillStyle =
        overlay;

    ctx.fillRect(
        0,
        0,
        CANVAS_WIDTH,
        CANVAS_HEIGHT
    );


    // ========================================
    // TOP GLASS HEADER
    // ========================================

    roundedRect(
        ctx,
        45,
        40,
        990,
        105,
        24
    );


    ctx.fillStyle =
        "rgba(10, 40, 35, 0.78)";

    ctx.fill();


    ctx.strokeStyle =
        "rgba(255,255,255,0.35)";

    ctx.lineWidth = 2;

    ctx.stroke();


    // ========================================
    // HH GOA
    // ========================================

    ctx.fillStyle =
        "#ffffff";

    ctx.font =
        "700 36px Arial";

    ctx.fillText(
        "HH GOA",
        75,
        84
    );


    ctx.fillStyle =
        "#FFD166";

    ctx.font =
        "700 36px Arial";

    ctx.fillText(
        "2026",
        235,
        84
    );


    ctx.fillStyle =
        "rgba(255,255,255,0.78)";

    ctx.font =
        "600 15px Arial";

    ctx.fillText(
        "BUILDER PASSPORT",
        75,
        114
    );


    // ========================================
    // VERIFIED BADGE
    // ========================================

    ctx.beginPath();

    ctx.arc(
        965,
        90,
        30,
        0,
        Math.PI * 2
    );

    ctx.fillStyle =
        "#FFD166";

    ctx.fill();


    ctx.fillStyle =
        "#173B35";

    ctx.font =
        "700 18px Arial";

    ctx.textAlign =
        "center";

    ctx.fillText(
        "✓",
        965,
        97
    );

    ctx.textAlign =
        "left";


    // ========================================
    // USER PHOTO
    // ========================================

    const photoX = 75;
    const photoY = 180;
    const photoWidth = 930;
    const photoHeight = 570;
    const photoRadius = 32;


    ctx.save();


    roundedRect(
        ctx,
        photoX,
        photoY,
        photoWidth,
        photoHeight,
        photoRadius
    );


    ctx.clip();


    drawCoverImage(
        ctx,
        userImage,
        photoX,
        photoY,
        photoWidth,
        photoHeight
    );


    // Photo dark gradient

    const photoOverlay =
        ctx.createLinearGradient(
            0,
            photoY,
            0,
            photoY + photoHeight
        );


    photoOverlay.addColorStop(
        0,
        "rgba(0,0,0,0)"
    );

    photoOverlay.addColorStop(
        0.70,
        "rgba(0,0,0,0.04)"
    );

    photoOverlay.addColorStop(
        1,
        "rgba(0,0,0,0.60)"
    );


    ctx.fillStyle =
        photoOverlay;


    ctx.fillRect(
        photoX,
        photoY,
        photoWidth,
        photoHeight
    );


    ctx.restore();


    // Photo border

    ctx.strokeStyle =
        "rgba(255,255,255,0.55)";

    ctx.lineWidth = 3;


    roundedRect(
        ctx,
        photoX,
        photoY,
        photoWidth,
        photoHeight,
        photoRadius
    );


    ctx.stroke();


    // ========================================
    // PALM DECORATION
    // ========================================




    // ========================================
    // GOA INFORMATION AREA
    // ========================================

    // No solid panel here.
    // The Goa background remains fully visible.

    // Subtle bottom readability gradient
    const infoGradient = ctx.createLinearGradient(
        0,
        720,
        0,
        1250
    );

    infoGradient.addColorStop(
        0,
        "rgba(0, 0, 0, 0.00)"
    );

    infoGradient.addColorStop(
        0.45,
        "rgba(0, 0, 0, 0.18)"
    );

    infoGradient.addColorStop(
        1,
        "rgba(0, 0, 0, 0.42)"
    );

    ctx.fillStyle = infoGradient;

    ctx.fillRect(
        0,
        720,
        CANVAS_WIDTH,
        530
    );


    // ========================================
    // TEXT SHADOW HELPER
    // ========================================

    function applyTextShadow() {
        ctx.shadowColor =
            "rgba(0, 0, 0, 0.85)";

        ctx.shadowBlur = 8;

        ctx.shadowOffsetX = 2;

        ctx.shadowOffsetY = 2;
    }

    function removeTextShadow() {
        ctx.shadowColor = "transparent";

        ctx.shadowBlur = 0;

        ctx.shadowOffsetX = 0;

        ctx.shadowOffsetY = 0;
    }


    // ========================================
    // BUILDER TITLE
    // ========================================

    const cleanTitle =
        builderTitle &&
            builderTitle.trim()
            ? builderTitle.trim()
            : "BUILDER";


    // Small gold badge

    roundedRect(
        ctx,
        75,
        785,
        230,
        46,
        23
    );

    ctx.fillStyle =
        "#FFD166";

    ctx.shadowColor =
        "rgba(0,0,0,0.25)";

    ctx.shadowBlur = 6;

    ctx.fill();

    ctx.shadowColor =
        "transparent";

    ctx.shadowBlur = 0;


    ctx.fillStyle =
        "#173B35";

    ctx.font =
        "700 18px Arial";

    ctx.fillText(
        cleanTitle.toUpperCase(),
        95,
        815
    );


    // ========================================
    // NAME
    // ========================================

    const cleanName =
        name &&
            name.trim()
            ? name.trim()
            : "YOUR NAME";


    const nameSize =
        fitText(
            ctx,
            cleanName,
            900,
            76,
            700
        );


    applyTextShadow();

    ctx.fillStyle =
        "#FFFFFF";

    ctx.font =
        "700 " +
        nameSize +
        "px Arial";


    ctx.fillText(
        cleanName,
        75,
        890
    );

    removeTextShadow();


    // ========================================
    // ROLE
    // ========================================

    const cleanRole =
        role &&
            role.trim()
            ? role.trim()
            : "FULL STACK DEVELOPER";


    const roleSize =
        fitText(
            ctx,
            cleanRole.toUpperCase(),
            850,
            30,
            700
        );


    applyTextShadow();

    ctx.fillStyle =
        "#FFFFFF";

    ctx.font =
        "700 " +
        roleSize +
        "px Arial";


    ctx.fillText(
        cleanRole.toUpperCase(),
        75,
        930
    );

    removeTextShadow();


    // ========================================
    // GOLD DIVIDER
    // ========================================

    ctx.shadowColor =
        "rgba(0,0,0,0.5)";

    ctx.shadowBlur = 5;


    ctx.fillStyle =
        "#FFD166";

    ctx.fillRect(
        75,
        950,
        500,
        3
    );


    ctx.shadowColor =
        "transparent";

    ctx.shadowBlur = 0;


    // ========================================
    // BUILDER ID
    // ========================================

    const builderId =
        "HHG26-" +
        Math.random()
            .toString(36)
            .substring(2, 8)
            .toUpperCase();


    ctx.fillStyle =
        "rgba(255,255,255,0.90)";

    ctx.font =
        "700 12px Arial";


    applyTextShadow();

    ctx.fillText(
        "BUILDER ID",
        75,
        980
    );

    removeTextShadow();


    // ID glass pill

    roundedRect(
        ctx,
        75,
        990,
        300,
        48,
        12
    );

    ctx.fillStyle =
        "rgba(10, 40, 35, 0.55)";

    ctx.strokeStyle =
        "rgba(255, 209, 102, 0.65)";

    ctx.lineWidth = 1.5;

    ctx.fill();

    ctx.stroke();


    ctx.fillStyle =
        "#FFFFFF";

    ctx.font =
        "700 18px Arial";


    ctx.fillText(
        builderId,
        92,
        1021
    );


    // ========================================
    // GOA TAGS
    // ========================================

    const tags = [
        "COLLABORATE",
        "BUILD",
        "INNOVATE",
        "GOA VIBES"
    ];


    let tagX = 400;

    const tagY = 990;


    ctx.font =
        "700 11px Arial";


    tags.forEach(function (tag) {

        const tagWidth =
            ctx.measureText(tag).width + 28;


        if (
            tagX + tagWidth <= 1005
        ) {

            roundedRect(
                ctx,
                tagX,
                tagY,
                tagWidth,
                38,
                19
            );


            ctx.fillStyle =
                "rgba(10, 40, 35, 0.55)";


            ctx.strokeStyle =
                "rgba(255,255,255,0.45)";


            ctx.lineWidth = 1;


            ctx.fill();

            ctx.stroke();


            ctx.fillStyle =
                "#FFFFFF";


            ctx.fillText(
                tag,
                tagX + 14,
                tagY + 25
            );


            tagX +=
                tagWidth + 7;
        }
    });


    // ========================================
    // FOOTER LINE
    // ========================================

    ctx.shadowColor =
        "rgba(0,0,0,0.7)";

    ctx.shadowBlur = 5;


    ctx.fillStyle =
        "rgba(255,255,255,0.65)";

    ctx.fillRect(
        75,
        1060,
        930,
        2
    );


    ctx.shadowColor =
        "transparent";

    ctx.shadowBlur = 0;


    // ========================================
    // EVENT DATE
    // ========================================

    applyTextShadow();

    ctx.fillStyle =
        "#FFFFFF";

    ctx.font =
        "700 20px Arial";


    ctx.fillText(
        "28–31 OCT 2026",
        75,
        1100
    );

    removeTextShadow();


    // ========================================
    // LOCATION
    // ========================================

    applyTextShadow();

    ctx.fillStyle =
        "#FFFFFF";

    ctx.font =
        "600 16px Arial";


    ctx.fillText(
        "GOA, INDIA",
        75,
        1128
    );

    removeTextShadow();


    // ========================================
    // HASHTAG
    // ========================================

    applyTextShadow();

    ctx.fillStyle =
        "#FFD166";

    ctx.font =
        "700 21px Arial";


    ctx.fillText(
        "#FrameInGoa",
        820,
        1100
    );

    removeTextShadow();


    // ========================================
    // BUILD CONNECT CREATE
    // ========================================

    applyTextShadow();

    ctx.fillStyle =
        "#FFFFFF";

    ctx.font =
        "600 14px Arial";


    ctx.fillText(
        "BUILD • CONNECT • CREATE",
        820,
        1128
    );

    removeTextShadow();


    // ========================================
    // FINAL GOA MESSAGE
    // ========================================

    roundedRect(
        ctx,
        250,
        1160,
        580,
        48,
        24
    );

    ctx.fillStyle =
        "rgba(10, 40, 35, 0.58)";

    ctx.strokeStyle =
        "rgba(255, 209, 102, 0.50)";

    ctx.lineWidth = 1.5;

    ctx.fill();

    ctx.stroke();


    ctx.fillStyle =
        "#FFD166";

    ctx.font =
        "700 14px Arial";

    ctx.textAlign =
        "center";


    ctx.fillText(
        "BUILDING THE FUTURE TOGETHER IN GOA",
        540,
        1190
    );


    ctx.textAlign =
        "left";    
        // ========================================
    // RETURN PNG
    // ========================================

    return canvas.toDataURL(
        "image/png",
        1.0
    );
}
class GroundReelSystem {
    constructor() {
        this.bandCount = 12;
        this.defaultProfile = {
            horizonRatio: 0.33,
            frontEdgeRatio: 0.96,
            backEdgeRatio: 0.52,
            bandSkew: 42,
            bandLift: 10,
            curvePower: 1.18,
            topGlow: 'rgba(255, 255, 255, 0.04)',
            skyTop: 'rgba(6, 6, 8, 1)',
            skyMid: 'rgba(10, 8, 12, 1)',
            skyBottom: 'rgba(16, 12, 14, 1)',
            baseTintA: 'rgba(115, 73, 35, 1)',
            baseTintB: 'rgba(158, 102, 50, 1)',
            baseTintC: 'rgba(103, 62, 30, 1)',
            hazeTop: 'rgba(255, 232, 190, 0.22)',
            hazeMid: 'rgba(225, 173, 103, 0.10)',
            hazeBottom: 'rgba(73, 44, 21, 0.30)',
            edgeTint: 'rgba(255, 245, 224, 0.08)',
            frontLipAlpha: 0.54,
            vignetteAlpha: 0.16
        };
        this.levelProfiles = {
            1: {
                horizonRatio: 0.34,
                frontEdgeRatio: 0.98,
                backEdgeRatio: 0.50,
                bandSkew: 40,
                curvePower: 1.10,
                topGlow: 'rgba(255, 255, 255, 0.04)',
                skyTop: 'rgba(8, 6, 7, 1)',
                skyMid: 'rgba(12, 8, 9, 1)',
                skyBottom: 'rgba(19, 13, 14, 1)',
                baseTintA: 'rgba(122, 78, 38, 1)',
                baseTintB: 'rgba(160, 104, 52, 1)',
                baseTintC: 'rgba(107, 64, 31, 1)',
                hazeTop: 'rgba(255, 237, 203, 0.22)',
                hazeMid: 'rgba(215, 160, 88, 0.10)',
                hazeBottom: 'rgba(71, 43, 19, 0.32)',
                frontLipAlpha: 0.56,
                vignetteAlpha: 0.15
            },
            2: {
                horizonRatio: 0.32,
                frontEdgeRatio: 1.00,
                backEdgeRatio: 0.49,
                bandSkew: 46,
                curvePower: 1.24,
                topGlow: 'rgba(255, 255, 255, 0.03)',
                skyTop: 'rgba(5, 7, 5, 1)',
                skyMid: 'rgba(8, 10, 8, 1)',
                skyBottom: 'rgba(14, 16, 13, 1)',
                baseTintA: 'rgba(96, 90, 46, 1)',
                baseTintB: 'rgba(128, 122, 62, 1)',
                baseTintC: 'rgba(58, 72, 32, 1)',
                hazeTop: 'rgba(214, 255, 206, 0.20)',
                hazeMid: 'rgba(144, 184, 86, 0.10)',
                hazeBottom: 'rgba(42, 55, 25, 0.30)',
                frontLipAlpha: 0.48,
                vignetteAlpha: 0.14
            },
            3: {
                horizonRatio: 0.34,
                frontEdgeRatio: 0.97,
                backEdgeRatio: 0.53,
                bandSkew: 44,
                curvePower: 1.15,
                topGlow: 'rgba(255, 255, 255, 0.04)',
                skyTop: 'rgba(8, 6, 5, 1)',
                skyMid: 'rgba(10, 8, 7, 1)',
                skyBottom: 'rgba(17, 13, 11, 1)',
                baseTintA: 'rgba(145, 82, 34, 1)',
                baseTintB: 'rgba(183, 112, 46, 1)',
                baseTintC: 'rgba(97, 52, 20, 1)',
                hazeTop: 'rgba(255, 226, 180, 0.20)',
                hazeMid: 'rgba(208, 125, 54, 0.12)',
                hazeBottom: 'rgba(74, 35, 12, 0.34)',
                frontLipAlpha: 0.58,
                vignetteAlpha: 0.18
            },
            4: {
                horizonRatio: 0.35,
                frontEdgeRatio: 0.95,
                backEdgeRatio: 0.55,
                bandSkew: 48,
                curvePower: 1.28,
                topGlow: 'rgba(255, 255, 255, 0.05)',
                skyTop: 'rgba(6, 6, 10, 1)',
                skyMid: 'rgba(10, 9, 14, 1)',
                skyBottom: 'rgba(18, 16, 22, 1)',
                baseTintA: 'rgba(88, 57, 104, 1)',
                baseTintB: 'rgba(112, 72, 126, 1)',
                baseTintC: 'rgba(50, 30, 56, 1)',
                hazeTop: 'rgba(222, 204, 255, 0.18)',
                hazeMid: 'rgba(128, 98, 170, 0.10)',
                hazeBottom: 'rgba(33, 18, 41, 0.36)',
                frontLipAlpha: 0.60,
                vignetteAlpha: 0.20
            },
            5: {
                horizonRatio: 0.33,
                frontEdgeRatio: 0.94,
                backEdgeRatio: 0.57,
                bandSkew: 50,
                curvePower: 1.34,
                topGlow: 'rgba(255, 255, 255, 0.04)',
                skyTop: 'rgba(7, 5, 5, 1)',
                skyMid: 'rgba(12, 8, 8, 1)',
                skyBottom: 'rgba(20, 12, 11, 1)',
                baseTintA: 'rgba(124, 52, 38, 1)',
                baseTintB: 'rgba(158, 68, 46, 1)',
                baseTintC: 'rgba(66, 24, 18, 1)',
                hazeTop: 'rgba(255, 204, 170, 0.18)',
                hazeMid: 'rgba(206, 98, 68, 0.12)',
                hazeBottom: 'rgba(48, 15, 11, 0.40)',
                frontLipAlpha: 0.66,
                vignetteAlpha: 0.24
            }
        };
    }

    getProfile(levelId = 1) {
        return Object.assign({}, this.defaultProfile, this.levelProfiles[levelId] || {});
    }

    draw(ctx, image, bounds, levelId = 1) {
        const profile = this.getProfile(levelId);
        const worldW = bounds.maxX - bounds.minX;
        const worldH = bounds.maxY - bounds.minY;
        const bandH = worldH / this.bandCount;
        const imageW = image && image.width ? image.width : 1;
        const imageH = image && image.height ? image.height : 1;
        const centerX = bounds.minX + worldW / 2;
        const horizonY = bounds.minY + worldH * profile.horizonRatio;
        const farWidth = worldW * 0.38;
        const nearWidth = worldW * 1.08;

        ctx.save();
        ctx.fillStyle = '#000000';
        ctx.fillRect(bounds.minX, bounds.minY, worldW, worldH);

        const groundTopY = horizonY + worldH * 0.02;
        const groundTopLeftX = bounds.minX + worldW * 0.09;
        const groundTopRightX = bounds.maxX - worldW * 0.09;
        const groundBottomLeftX = bounds.minX;
        const groundBottomRightX = bounds.maxX;

        ctx.beginPath();
        ctx.moveTo(groundTopLeftX, groundTopY);
        ctx.lineTo(groundTopRightX, groundTopY);
        ctx.lineTo(groundBottomRightX, bounds.maxY);
        ctx.lineTo(groundBottomLeftX, bounds.maxY);
        ctx.closePath();
        ctx.clip();

        const paperBase = ctx.createLinearGradient(0, groundTopY, 0, bounds.maxY);
        paperBase.addColorStop(0, profile.baseTintA);
        paperBase.addColorStop(0.12, profile.baseTintA);
        paperBase.addColorStop(0.38, profile.baseTintB);
        paperBase.addColorStop(0.72, profile.baseTintB);
        paperBase.addColorStop(1, profile.baseTintC);
        ctx.fillStyle = paperBase;
        ctx.fillRect(bounds.minX, groundTopY, worldW, bounds.maxY - groundTopY);

        const ambientWash = ctx.createRadialGradient(
            centerX, bounds.minY + worldH * 0.62, worldW * 0.04,
            centerX, bounds.minY + worldH * 0.62, worldW * 0.92
        );
        ambientWash.addColorStop(0, profile.hazeTop);
        ambientWash.addColorStop(0.55, profile.hazeMid);
        ambientWash.addColorStop(1, profile.hazeBottom);
        ctx.fillStyle = ambientWash;
        ctx.fillRect(bounds.minX, groundTopY, worldW, bounds.maxY - groundTopY);

        const paperNoise = ctx.createLinearGradient(0, groundTopY, worldW, bounds.maxY);
        paperNoise.addColorStop(0, 'rgba(255,255,255,0.05)');
        paperNoise.addColorStop(0.5, 'rgba(255,255,255,0.01)');
        paperNoise.addColorStop(1, 'rgba(0,0,0,0.03)');
        ctx.fillStyle = paperNoise;
        ctx.fillRect(bounds.minX, groundTopY, worldW, bounds.maxY - groundTopY);

        ctx.strokeStyle = profile.edgeTint;
        ctx.lineWidth = 2;
        ctx.strokeRect(bounds.minX + 1, groundTopY + 1, worldW - 2, bounds.maxY - groundTopY - 2);

        for (let i = 0; i < this.bandCount; i++) {
            const t0 = i / this.bandCount;
            const t1 = (i + 1) / this.bandCount;
            const bandT = i / Math.max(1, this.bandCount - 1);
            const srcY = Math.floor(imageH * t0);
            const srcH = Math.max(1, Math.ceil(imageH * (t1 - t0)) + 1);
            const bandY = groundTopY + i * bandH * 0.82;
            const bandScale = profile.backEdgeRatio + (profile.frontEdgeRatio - profile.backEdgeRatio) * Math.pow(bandT, profile.curvePower || 1.18);
            const nextBandT = Math.min(1, (i + 1) / Math.max(1, this.bandCount - 1));
            const nextScale = profile.backEdgeRatio + (profile.frontEdgeRatio - profile.backEdgeRatio) * Math.pow(nextBandT, profile.curvePower || 1.18);
            const topW = farWidth + (nearWidth - farWidth) * bandScale;
            const bottomW = farWidth + (nearWidth - farWidth) * nextScale;
            const skew = (1 - bandScale) * profile.bandSkew;
            const nextSkew = (1 - nextScale) * profile.bandSkew;
            const cardWobble = Math.sin((i + 1) * 1.7) * 2.5;
            const cardLift = (1 - bandT) * profile.bandLift + Math.cos((i + 3) * 1.2) * 1.5;
            const dx = centerX - topW / 2 + skew * 0.3 + cardWobble * 0.45;
            const nextDx = centerX - bottomW / 2 + nextSkew * 0.3 + cardWobble * 0.25;
            const dy = bandY - cardLift;
            const shade = 0.12 + Math.sin(bandT * Math.PI) * 0.14;
            const bandTop = dy;
            const bandBottom = dy + bandH * 0.92;
            const bandHeight = bandH + 14;
            const maxW = Math.max(topW, bottomW);
            const cardShadowY = dy + bandHeight + 3;

            ctx.save();
            ctx.shadowColor = 'rgba(35, 19, 8, 0.24)';
            ctx.shadowBlur = 12;
            ctx.shadowOffsetY = 5;
            ctx.beginPath();
            ctx.moveTo(dx, dy);
            ctx.lineTo(dx + topW, dy);
            ctx.lineTo(nextDx + bottomW, dy + bandHeight);
            ctx.lineTo(nextDx, dy + bandHeight);
            ctx.closePath();
            ctx.clip();

            if (image && image.width && image.height) {
                ctx.globalAlpha = 0.96;
                ctx.drawImage(
                    image,
                    0,
                    srcY,
                    imageW,
                    srcH,
                    Math.min(dx, nextDx),
                    dy,
                    maxW,
                    bandHeight
                );
            } else {
                ctx.fillStyle = '#b47b42';
                ctx.fillRect(Math.min(dx, nextDx), dy, maxW, bandHeight);
            }

            const depthOverlay = ctx.createLinearGradient(0, bandTop, 0, bandBottom);
            depthOverlay.addColorStop(0, `rgba(85, 54, 30, ${shade + 0.02})`);
            depthOverlay.addColorStop(0.55, `rgba(56, 36, 20, ${shade + 0.09})`);
            depthOverlay.addColorStop(1, `rgba(0, 0, 0, ${shade + 0.14})`);
            ctx.fillStyle = depthOverlay;
            ctx.fillRect(Math.min(dx, nextDx), dy, maxW, bandHeight);

            const highlight = ctx.createLinearGradient(dx, 0, dx + topW, 0);
            highlight.addColorStop(0, 'rgba(0,0,0,0.18)');
            highlight.addColorStop(0.50, 'rgba(255,247,225,0.08)');
            highlight.addColorStop(1, 'rgba(0,0,0,0.18)');
            ctx.fillStyle = highlight;
            ctx.fillRect(Math.min(dx, nextDx), dy, maxW, 2);
            ctx.restore();

            this.drawBandEdge(ctx, dx, dy, topW, nextDx, bandHeight, bottomW, i, profile);

            ctx.save();
            ctx.strokeStyle = 'rgba(255, 244, 224, 0.12)';
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(dx + 1, dy + 1);
            ctx.lineTo(dx + topW - 1, dy + 1);
            ctx.lineTo(nextDx + bottomW - 1, dy + bandHeight - 1);
            ctx.lineTo(nextDx + 1, dy + bandHeight - 1);
            ctx.closePath();
            ctx.stroke();
            ctx.restore();

            if (i === this.bandCount - 1) {
                ctx.save();
                ctx.shadowColor = 'rgba(0, 0, 0, 0.58)';
                ctx.shadowBlur = 28;
                ctx.fillStyle = 'rgba(0,0,0,0.28)';
                ctx.beginPath();
                ctx.ellipse(centerX, cardShadowY + 8, worldW * 0.52, 28, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }
        }

        this.drawPerspectiveGuides(ctx, bounds, levelId, profile, groundTopY, groundTopLeftX, groundTopRightX, groundBottomLeftX, groundBottomRightX);
        ctx.restore();
    }

    drawPerspectiveGuides(ctx, bounds, levelId, profile, groundTopY, groundTopLeftX, groundTopRightX, groundBottomLeftX, groundBottomRightX) {
        const worldW = bounds.maxX - bounds.minX;
        const worldH = bounds.maxY - bounds.minY;
        const centerX = bounds.minX + worldW / 2;
        const horizonY = groundTopY;

        ctx.save();
        ctx.strokeStyle = 'rgba(255, 245, 220, 0.06)';
        ctx.lineWidth = 1;
        for (let i = 1; i <= 11; i++) {
            const y = horizonY + (worldH * 0.80) * (i / 11);
            ctx.beginPath();
            ctx.moveTo(bounds.minX, y);
            ctx.lineTo(bounds.maxX, y);
            ctx.stroke();
        }

        ctx.strokeStyle = 'rgba(0, 0, 0, 0.11)';
        ctx.lineWidth = 2;
        for (let i = -6; i <= 6; i++) {
            const offset = i * (worldW / 13);
            ctx.beginPath();
            ctx.moveTo(centerX + offset, horizonY);
            ctx.lineTo(centerX + offset * 0.22, bounds.maxY);
            ctx.stroke();
        }

        ctx.strokeStyle = 'rgba(255, 214, 150, 0.14)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(groundTopLeftX, groundTopY);
        ctx.lineTo(groundBottomLeftX + worldW * 0.08, bounds.maxY - worldH * 0.12);
        ctx.lineTo(groundBottomRightX - worldW * 0.08, bounds.maxY - worldH * 0.12);
        ctx.lineTo(groundTopRightX, groundTopY);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(255, 244, 219, 0.08)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(groundBottomLeftX, bounds.maxY - 10);
        ctx.lineTo(groundBottomRightX, bounds.maxY - 10);
        ctx.stroke();

        const vignette = ctx.createRadialGradient(
            centerX, bounds.minY + worldH * 0.42, worldW * 0.08,
            centerX, bounds.minY + worldH * 0.42, worldW * 0.72
        );
        vignette.addColorStop(0, 'rgba(255,255,255,0.0)');
        vignette.addColorStop(1, `rgba(0,0,0,${profile.vignetteAlpha})`);
        ctx.fillStyle = vignette;
        ctx.fillRect(bounds.minX, bounds.minY, worldW, worldH);
        ctx.restore();
    }

    drawBandEdge(ctx, dx, dy, topW, nextDx, bandHeight, bottomW, index, profile) {
        const rough = [
            Math.sin((index + 1) * 1.13) * 1.2,
            Math.cos((index + 2) * 1.31) * 1.2,
            Math.sin((index + 3) * 1.47) * 1.0
        ];

        ctx.save();
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
        ctx.strokeStyle = `rgba(42, 24, 10, ${0.72 + (profile.vignetteAlpha || 0.16) * 0.3})`;
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(dx + rough[0], dy + rough[1]);
        ctx.lineTo(dx + topW + rough[1], dy + rough[2]);
        ctx.lineTo(nextDx + bottomW + rough[0], dy + bandHeight + rough[2]);
        ctx.lineTo(nextDx + rough[1], dy + bandHeight + rough[0]);
        ctx.closePath();
        ctx.stroke();

        ctx.strokeStyle = profile.edgeTint;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(dx + 1, dy + 1);
        ctx.lineTo(dx + topW - 1, dy + 1);
        ctx.lineTo(nextDx + bottomW - 1, dy + bandHeight - 1);
        ctx.lineTo(nextDx + 1, dy + bandHeight - 1);
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
        ctx.fillRect(Math.min(dx, nextDx), dy + bandHeight - 2, Math.max(topW, bottomW), 3);
        ctx.restore();
    }
}

if (typeof module !== "undefined" && typeof module.exports !== "undefined") {
    module.exports = GroundReelSystem;
} else {
    window.GroundReelSystem = GroundReelSystem;
}

import QRCodeStyling from 'qr-code-styling';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

let presets = {};
try {
    const presetsData = readFileSync(join(__dirname, 'presets.json'), 'utf-8');
    presets = JSON.parse(presetsData);
} catch (error) {
    console.error('Error loading presets:', error);
    presets = {};
}

function getDefaultPreset() {
    return {
        dotsOptions: { color: '#000000', type: 'rounded' },
        backgroundOptions: { color: '#ffffff' },
        cornersSquareOptions: { color: '#000000', type: 'square' },
        cornersDotOptions: { color: '#000000', type: 'square' }
    };
}

export async function generateQRCode(options = {}) {
    const {
        url,
        style = '',
        format = 'svg',
        size = 768,
        logoPosition = 'center',
        logo = null
    } = options;

    if (!url) {
        throw new Error('URL is required');
    }

    const preset = style && presets[style] ? presets[style] : getDefaultPreset();

    const qrOptions = {
        width: size,
        height: size,
        type: format,
        data: url,
        margin: 4,
        qrOptions: {
            typeNumber: 0,
            mode: 'Byte',
            errorCorrectionLevel: 'M'
        },
        imageOptions: {
            hideBackgroundDots: true,
            imageSize: 0.3,
            margin: 8
        },
        dotsOptions: {
            color: preset.dotsOptions?.color || '#000000',
            type: preset.dotsOptions?.type || 'rounded'
        },
        backgroundOptions: {
            color: preset.backgroundOptions?.color || '#ffffff'
        },
        cornersSquareOptions: {
            color: preset.cornersSquareOptions?.color || '#000000',
            type: preset.cornersSquareOptions?.type || 'square'
        },
        cornersDotOptions: {
            color: preset.cornersDotOptions?.color || '#000000',
            type: preset.cornersDotOptions?.type || 'square'
        }
    };

    if (logo) {
        qrOptions.image = logo;
        if (logoPosition === 'bottom-right') {
            qrOptions.imageOptions.margin = 0;
        }
    }

    const qrCode = new QRCodeStyling(qrOptions);

    let rawData = await qrCode.getRawData(format);

    if (format === 'svg') {
        rawData = typeof rawData === 'string' ? rawData : rawData.toString();
    } else if (format === 'png') {
        if (rawData instanceof Blob) {
            const arrayBuffer = await rawData.arrayBuffer();
            rawData = Buffer.from(arrayBuffer);
        } else if (!Buffer.isBuffer(rawData)) {
            rawData = Buffer.from(rawData);
        }
    }

    return {
        data: rawData,
        format: format,
        mimeType: format === 'svg' ? 'image/svg+xml' : 'image/png'
    };
}

export function getAvailableStyles() {
    return Object.keys(presets).map(styleId => ({
        id: styleId,
        name: styleId.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
        preset: presets[styleId]
    }));
}

export function getPresets() {
    return presets;
}

import QRCodeStyling from 'qr-code-styling';

let qrCode = null;
let currentPresets = {};
let selectedLogo = null;

const contentInput = document.getElementById('content-input');
const styleSelect = document.getElementById('style-select');
const logoInput = document.getElementById('logo-input');
const logoSelectBtn = document.getElementById('logo-select-btn');
const logoText = document.getElementById('logo-text');
const qrPreview = document.getElementById('qr-preview');
const downloadSvgBtn = document.getElementById('download-svg');
const downloadPngBtn = document.getElementById('download-png');

loadPresets();

downloadSvgBtn.style.opacity = '0.5';
downloadSvgBtn.style.pointerEvents = 'none';
downloadPngBtn.style.opacity = '0.5';
downloadPngBtn.style.pointerEvents = 'none';

contentInput.addEventListener('input', debounce(generateQRCode, 300));
styleSelect.addEventListener('change', generateQRCode);
logoSelectBtn.addEventListener('click', () => logoInput.click());
logoInput.addEventListener('change', handleLogoUpload);
downloadSvgBtn.addEventListener('click', downloadSVG);
downloadPngBtn.addEventListener('click', downloadPNG);

async function loadPresets() {
    try {
        const response = await fetch('presets.json');
        if (!response.ok) {
            throw new Error('Failed to load presets');
        }
        currentPresets = await response.json();
        populateStyleSelect();
    } catch (error) {
        console.error('Error loading presets:', error);
        styleSelect.innerHTML = '<option value="">Error loading presets</option>';
    }
}

function populateStyleSelect() {
    styleSelect.innerHTML = '<option value="">Select a style...</option>';
    
    const presetNames = {
        'slate-ember': 'slate-ember',
        'ink-lime': 'ink-lime',
        'charcoal-cyan': 'charcoal-cyan',
        'night-sky': 'night-sky',
        'graphite-gold': 'graphite-gold',
        'espresso-rose': 'espresso-rose',
        'plum-ice': 'plum-ice',
        'forest-mint': 'forest-mint',
        'cocoa-orange': 'cocoa-orange',
        'mono-high': 'mono-high'
    };
    
    Object.keys(currentPresets).forEach(presetId => {
        const option = document.createElement('option');
        option.value = presetId;
        option.textContent = presetNames[presetId] || presetId;
        if (presetId === 'slate-ember') {
            option.selected = true;
        }
        styleSelect.appendChild(option);
    });
}

function generateQRCode() {
    const content = contentInput.value.trim();
    
    if (!content) {
        qrPreview.innerHTML = '<p class="placeholder-text">Enter content to generate QR code</p>';
        downloadSvgBtn.style.opacity = '0.5';
        downloadSvgBtn.style.pointerEvents = 'none';
        downloadPngBtn.style.opacity = '0.5';
        downloadPngBtn.style.pointerEvents = 'none';
        return;
    }

    const selectedStyle = styleSelect.value || 'slate-ember';
    const preset = currentPresets[selectedStyle] || getDefaultPreset();

    const qrOptions = {
        width: 324,
        height: 324,
        type: 'svg',
        data: content,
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
            color: preset.dotsOptions?.color || '#ffffff',
            type: preset.dotsOptions?.type || 'rounded'
        },
        backgroundOptions: {
            color: preset.backgroundOptions?.color || '#000000'
        },
        cornersSquareOptions: {
            color: preset.cornersSquareOptions?.color || '#00ff00',
            type: preset.cornersSquareOptions?.type || 'square'
        },
        cornersDotOptions: {
            color: preset.cornersDotOptions?.color || '#00ff00',
            type: preset.cornersDotOptions?.type || 'square'
        }
    };

    if (selectedLogo) {
        qrOptions.image = selectedLogo;
    }

    qrPreview.innerHTML = '';
    
    if (!qrCode) {
        qrCode = new QRCodeStyling(qrOptions);
        qrCode.append(qrPreview);
    } else {
        qrCode.update(qrOptions);
    }

    downloadSvgBtn.style.opacity = '1';
    downloadSvgBtn.style.pointerEvents = 'auto';
    downloadPngBtn.style.opacity = '1';
    downloadPngBtn.style.pointerEvents = 'auto';
}

function getDefaultPreset() {
    return {
        dotsOptions: { color: '#ffffff', type: 'rounded' },
        backgroundOptions: { color: '#000000' },
        cornersSquareOptions: { color: '#00ff00', type: 'square' },
        cornersDotOptions: { color: '#00ff00', type: 'square' }
    };
}

function handleLogoUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
        selectedLogo = e.target.result;
        logoText.textContent = file.name.length > 20 ? file.name.substring(0, 20) + '...' : file.name;
        generateQRCode();
    };
    reader.readAsDataURL(file);
}

async function downloadSVG() {
    if (!qrCode) return;
    
    try {
        const svgData = await qrCode.getRawData('svg');
        const blob = new Blob([svgData], { type: 'image/svg+xml' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `qr-code-${Date.now()}.svg`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    } catch (error) {
        console.error('Error downloading SVG:', error);
    }
}

async function downloadPNG() {
    if (!qrCode) return;
    
    try {
        const pngData = await qrCode.getRawData('png');
        const blob = new Blob([pngData], { type: 'image/png' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `qr-code-${Date.now()}.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    } catch (error) {
        console.error('Error downloading PNG:', error);
    }
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

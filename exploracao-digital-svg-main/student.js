// Este arquivo contém as partes que os alunos devem modificar.
// Aqui está o lugar ideal para trabalhar com padrões e cores do SVG.

function teste2SVG(options) {
    const { width, height, gridSize, minOpacity, maxOpacity } = options;

    return `<?xml version="1.0" encoding="UTF-8"?>
            <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
                <rect width="100%" height="100%" fill="#808080" />
                <rect width="50%" height="50%" fill="red" />
                <rect x="10" y="10" width="50" height="50" fill="green" />
            </svg>
    `;
}

function testeSVG(options) {
    const { width, height, gridSize, minOpacity, maxOpacity } = options;

    return `<?xml version="1.0" encoding="UTF-8"?>
            <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
                <rect width="100%" height="100%" fill="#808080" />
                <rect width="50%" height="50%" fill="#000080" />
                <rect x="10" y="10" width="50" height="50" fill="#008080" />
            </svg>
    `;
}

function gerarQuadrados(options) {
    const { width, height, gridSize, minOpacity, maxOpacity } = options;

    let saida = ''

    for (let y = 0; y < height; y += gridSize) {
        for (let x = 0; x < width; x += gridSize) {

            const opacity = randomBetween(
                minOpacity,
                maxOpacity
            ).toFixed(2);

            saida += `
                <rect
                    x="${x}"
                    y="${y}"
                    width="${gridSize}"
                    height="${gridSize}"
                    fill="#000080"
                    fill-opacity="${opacity}"
                    stroke-width="0"
                />
            `;
        }
    }

    return `<?xml version="1.0" encoding="UTF-8"?>
            <svg
                width="${width}"
                height="${height}"
                viewBox="0 0 ${width} ${height}"
                xmlns="http://www.w3.org/2000/svg"
            >

                <rect
                    width="100%"
                    height="100%"
                    fill="#ffffff"
                />

                ${saida}

            </svg>
    `;
}

function gerarCirculos(options) {

    const {
        width,
        height,
        gridSize,
        minOpacity,
        maxOpacity
    } = options;

    let saida = '';

    for (let y = 0; y < height; y += gridSize) {

        for (let x = 0; x < width; x += gridSize) {

            const opacity = randomBetween(
                minOpacity,
                maxOpacity
            ).toFixed(2);

            const radius = gridSize / 3;

            saida += `
                <circle
                    cx="${x}"
                    cy="${y}"
                    r="${radius}"
                    fill="#8b5cf6"
                    fill-opacity="${opacity}"
                />
            `;
        }
    }

    return `<?xml version="1.0" encoding="UTF-8"?>
        <svg
            width="${width}"
            height="${height}"
            viewBox="0 0 ${width} ${height}"
            xmlns="http://www.w3.org/2000/svg"
        >

            <rect
                width="100%"
                height="100%"
                fill="#ffffff"
            />

            ${saida}

        </svg>
    `;
}

function gerarLinhas(options) {

    const {
        width,
        height,
        gridSize,
        minOpacity,
        maxOpacity
    } = options;

    let saida = '';

    for (let i = 0; i < width + height; i += gridSize) {

        const opacity = randomBetween(
            minOpacity,
            maxOpacity
        ).toFixed(2);

        saida += `
            <line
                x1="${i}"
                y1="0"
                x2="0"
                y2="${i}"
                stroke="#0f172a"
                stroke-width="2"
                stroke-opacity="${opacity}"
            />
        `;
    }

    return `<?xml version="1.0" encoding="UTF-8"?>
        <svg
            width="${width}"
            height="${height}"
            viewBox="0 0 ${width} ${height}"
            xmlns="http://www.w3.org/2000/svg"
        >

            <rect
                width="100%"
                height="100%"
                fill="#ffffff"
            />

            ${saida}

        </svg>
    `;
}

function gerarTriangulos(options) {

    const {
        width,
        height,
        gridSize,
        minOpacity,
        maxOpacity
    } = options;

    let saida = '';

    for (let y = 0; y < height; y += gridSize) {

        for (let x = 0; x < width; x += gridSize) {

            const opacity = randomBetween(
                minOpacity,
                maxOpacity
            ).toFixed(2);

            saida += `
                <polygon
                    points="
                        ${x},${y + gridSize}
                        ${x + gridSize / 2},${y}
                        ${x + gridSize},${y + gridSize}
                    "
                    fill="#14b8a6"
                    fill-opacity="${opacity}"
                />
            `;
        }
    }

    return `<?xml version="1.0" encoding="UTF-8"?>
        <svg
            width="${width}"
            height="${height}"
            viewBox="0 0 ${width} ${height}"
            xmlns="http://www.w3.org/2000/svg"
        >

            <rect
                width="100%"
                height="100%"
                fill="#ffffff"
            />

            ${saida}

        </svg>
    `;
}

function generateSVG(options) {

    if (options.pattern === 'teste') {
        return testeSVG(options)
    }

    if (options.pattern === 'teste2') {
        return teste2SVG(options)
    }

    if (options.pattern === 'squares') {
        return gerarQuadrados(options)
    }

    if (options.pattern === 'circulos') {
        return gerarCirculos(options)
    }

    if (options.pattern === 'linhas') {
        return gerarLinhas(options)
    }

    if (options.pattern === 'triangulos') {
        return gerarTriangulos(options)
    }

    return ''
}

let currentSvgUrl = null;


// Atualiza o preview e o botão de download.
function renderSVG(options, previewElement, previewSizeElement, downloadButton) {

    const svg = generateSVG(options);

    previewElement.innerHTML = svg;

    previewSizeElement.textContent =
        `${options.width} x ${options.height}`;

    if (currentSvgUrl) {
        URL.revokeObjectURL(currentSvgUrl);
    }

    currentSvgUrl = createSvgBlobUrl(svg);

    downloadButton.setAttribute(
        'data-svg-url',
        currentSvgUrl
    );
}
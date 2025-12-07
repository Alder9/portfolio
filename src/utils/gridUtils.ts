export const GRID_SIZE = 50; // Grid background size
export const SPACING = 30; // Maximum spacing between images
export const CAPTION_HEIGHT = 60; // Approximate height for caption area

export interface GridPosition {
    x: number;
    y: number;
}

export type GridItemData = {
    id: string;
    x: number;
    y: number;
    width: number;
    height: number;
    color: string;
    title: string;
    imageUrl: string;
    caption: string;
};

const IMAGE_FILENAMES = [
    'toon-border-01.jpg', 'toon-border-02.jpg', 'toon-border-03.jpg', 'toon-border-04.jpg',
    'toon-border-05.jpg', 'toon-border-06.jpg', 'toon-border-07.jpg', 'toon-border-08.jpg',
    'toon-border-09.jpg', 'toon-border-10.jpg', 'toon-border-11.jpg', 'toon-border-12.jpg',
    'toon-border-13.jpg', 'toon-border-14.jpg', 'toon-border-15.jpg', 'toon-border-16.jpg',
    'st-james.jpg', 'central-station.jpg'
];

const ADJECTIVES = ['Ethereal', 'Vibrant', 'Mystic', 'Cosmic', 'Digital', 'Neon', 'Abstract', 'Dreamy', 'Urban', 'Ancient', 'Future', 'Silent'];
const NOUNS = ['Horizon', 'Fragment', 'Echo', 'Vision', 'Pulse', 'Oasis', 'Glitch', 'Memory', 'Gateway', 'Realm', 'Signal', 'Drift'];

function getRandomColor(index: number): string {
    const hue = (index * 360 / IMAGE_FILENAMES.length) % 360;
    return `hsl(${hue}, 70%, 60%)`;
}

function generateCaption(index: number): string {
    const adjIndex = index % ADJECTIVES.length;
    const nounIndex = Math.floor(index / ADJECTIVES.length) % NOUNS.length;
    return `${ADJECTIVES[adjIndex]} ${NOUNS[nounIndex]}`;
}

// Seeded random for consistent randomization
class SeededRandom {
    private seed: number;

    constructor(seed: number) {
        this.seed = seed;
    }

    next(): number {
        this.seed = (this.seed * 9301 + 49297) % 233280;
        return this.seed / 233280;
    }
}

// Shuffle array using seeded random
function shuffleArray<T>(array: T[], rng: SeededRandom): T[] {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(rng.next() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// Gallery wall packing with center-aligned rows
function packGalleryWall(filenames: string[], rng: SeededRandom): Array<{ x: number; y: number; width: number; height: number }> {
    const items: Array<{ x: number; y: number; width: number; height: number; rowIndex: number }> = [];

    // Size variations matching gallery wall aesthetic
    const sizeVariations = [
        // { width: 350, height: 250 },  // Large landscape
        { width: 200, height: 200 },  // Medium square
        // { width: 200, height: 280 },  // Medium portrait
        // { width: 180, height: 180 },  // Small square
        { width: 300, height: 200 },  // Medium landscape
        // { width: 220, height: 300 },  // Tall portrait
    ];

    let currentX = 0;
    let currentY = 0;
    let rowMaxHeight = 0;
    let currentRow = 0;
    const maxRowWidth = 1200; // Max width before wrapping

    // First pass: place items and track rows
    for (let i = 0; i < filenames.length; i++) {
        // Pick a size variation
        const sizeIndex = Math.floor(rng.next() * sizeVariations.length);
        const size = sizeVariations[sizeIndex];

        // Total height including caption
        const totalHeight = size.height;

        // Check if we need to wrap to next row
        if (currentX + size.width > maxRowWidth && currentX > 0) {
            currentX = 0;
            currentY += rowMaxHeight + SPACING;
            rowMaxHeight = 0;
            currentRow++;
        }

        items.push({
            x: currentX,
            y: currentY,
            width: size.width,
            height: size.height,
            rowIndex: currentRow,
        });

        currentX += size.width + SPACING;
        rowMaxHeight = Math.max(rowMaxHeight, totalHeight);
    }

    // Second pass: calculate row widths and center-align
    const rowWidths = new Map<number, number>();
    items.forEach(item => {
        const currentWidth = rowWidths.get(item.rowIndex) || 0;
        const itemEndX = item.x + item.width;
        rowWidths.set(item.rowIndex, Math.max(currentWidth, itemEndX));
    });

    // Center each row
    const centeredItems = items.map(item => {
        const rowWidth = rowWidths.get(item.rowIndex) || 0;
        const offset = (maxRowWidth - rowWidth) / 2;

        return {
            x: item.x + offset,
            y: item.y,
            width: item.width,
            height: item.height,
        };
    });

    // Calculate bounding box to center the entire gallery around (0,0)
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    centeredItems.forEach(item => {
        minX = Math.min(minX, item.x);
        maxX = Math.max(maxX, item.x + item.width);
        minY = Math.min(minY, item.y);
        maxY = Math.max(maxY, item.y + item.height);
    });

    const contentWidth = maxX - minX;
    const contentHeight = maxY - minY;
    const xOffset = minX + contentWidth / 2;
    const yOffset = minY + contentHeight / 2;

    return centeredItems.map(item => ({
        ...item,
        x: item.x - xOffset,
        y: item.y - yOffset
    }));
}

// Randomize and pack
const rng = new SeededRandom(42);
const SHUFFLED_FILENAMES = shuffleArray(IMAGE_FILENAMES, rng);
const galleryLayout = packGalleryWall(SHUFFLED_FILENAMES, rng);

const FIXED_ITEMS: GridItemData[] = SHUFFLED_FILENAMES.map((filename, index) => {
    const layout = galleryLayout[index];

    return {
        id: `fixed-${index}`,
        x: layout.x,
        y: layout.y,
        width: layout.width,
        height: layout.height,
        color: getRandomColor(index),
        title: `Image ${index + 1}`,
        imageUrl: `/${filename}`,
        caption: generateCaption(index),
    };
});

export function getVisibleItems(
    viewportWidth: number,
    viewportHeight: number,
    offsetX: number,
    offsetY: number,
    scale: number
): GridItemData[] {
    // Adjust viewport size based on scale
    const scaledWidth = viewportWidth / scale;
    const scaledHeight = viewportHeight / scale;

    // Calculate viewport bounds in world coordinates
    const viewportLeft = -offsetX - scaledWidth / 2;
    const viewportRight = -offsetX + scaledWidth / 2;
    const viewportTop = -offsetY - scaledHeight / 2;
    const viewportBottom = -offsetY + scaledHeight / 2;

    // Filter items that are within the viewport
    const padding = 500;
    return FIXED_ITEMS.filter(item => {
        return (
            item.x + item.width + padding > viewportLeft &&
            item.x - padding < viewportRight &&
            item.y + item.height + CAPTION_HEIGHT + padding > viewportTop &&
            item.y - padding < viewportBottom
        );
    });
}

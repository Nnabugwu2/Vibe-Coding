
import { StandardBlock, StandardSize } from './types';

export const STANDARD_BLOCKS: { metric: StandardBlock[], imperial: StandardBlock[] } = {
    metric: [
        { name: '150mm Block', length: 440, height: 215, width: 150 },
        { name: '225mm Block', length: 440, height: 215, width: 225 },
        { name: '300mm Block', length: 440, height: 215, width: 300 }
    ],
    imperial: [
        { name: '6" Block', length: 15.625, height: 7.625, width: 5.625 }, // Nominal 16x8x6
        { name: '8" Block', length: 15.625, height: 7.625, width: 7.625 }, // Nominal 16x8x8
        { name: '12" Block', length: 15.625, height: 7.625, width: 11.625 } // Nominal 16x8x12
    ]
};

export const STANDARD_SIZES: {
    doors: { metric: StandardSize[], imperial: StandardSize[] },
    windows: { metric: StandardSize[], imperial: StandardSize[] }
} = {
    doors: {
        metric: [
            { label: 'Single (0.9×2.1m)', width: 0.9, height: 2.1 },
            { label: 'Double (1.8×2.1m)', width: 1.8, height: 2.1 },
            { label: 'Large (1.2×2.4m)', width: 1.2, height: 2.4 }
        ],
        imperial: [
            { label: 'Single (3×7ft)', width: 3, height: 7 },
            { label: 'Double (6×7ft)', width: 6, height: 7 },
            { label: 'Large (4×8ft)', width: 4, height: 8 }
        ]
    },
    windows: {
        metric: [
            { label: 'Small (0.6×0.9m)', width: 0.6, height: 0.9 },
            { label: 'Medium (1.2×1.2m)', width: 1.2, height: 1.2 },
            { label: 'Large (1.8×1.5m)', width: 1.8, height: 1.5 }
        ],
        imperial: [
            { label: 'Small (2×3ft)', width: 2, height: 3 },
            { label: 'Medium (4×4ft)', width: 4, height: 4 },
            { label: 'Large (6×5ft)', width: 6, height: 5 }
        ]
    }
};

export type Unit = 'metric' | 'imperial';

export interface Wall {
    id: number;
    length: string;
    height: string;
    thickness: string;
}

export interface Opening {
    id: number;
    width: string;
    height: string;
}

export type BlockType = 'standard' | 'custom';

export interface Block {
    type: BlockType;
    length: number;
    height: number;
    width: number;
}

export interface StandardBlock {
    name: string;
    length: number;
    height: number;
    width: number;
}

export interface StandardSize {
    label: string;
    width: number;
    height: number;
}

export interface Results {
    totalBlocks: number;
    wastageAmount: number;
    totalArea: number;
    openingsArea: number;
    netArea: number;
    blocksNoWastage: number;
    wastageBlocks: number;
    totalBlocksOrder: number;
    mortarVolume: number;
    cementBags: number;
    sandVolume: number;
    blocksPerArea: number;
    mortarJoint: number;
    blockSize: string;
    wallSummary: { name: string; dimensions: string; area: number }[];
}
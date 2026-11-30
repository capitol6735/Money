export type SavedState = { count: number };

export function toJSON(value: SavedState): string {
    return JSON.stringify(value);
}

export function fromJSON(text: string | null): SavedState | null {
    if(text === null) return null;
    try {
        return JSON.parse(text) as SavedState;
    }catch{
        return null;
    }
}
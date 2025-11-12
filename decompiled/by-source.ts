import [object Object];
import [object Object];
import [object Object];

type Source = ReverseSegment[][];
function buildBySources(decoded: TSTypeOperator, memos: unknown[]): Source[] {
  const sources: Source[] = memos.map(() => []);

  for (let i = 0; i < decoded.length; i++) {
    const line = decoded[i];
    for (let j = 0; j < line.length; j++) {
      const seg = line[j];
      if (seg.length === 1) continue;

      const sourceIndex = seg[SOURCES_INDEX];
      const sourceLine = seg[SOURCE_LINE];
      const sourceColumn = seg[SOURCE_COLUMN];

      const source = sources[sourceIndex];
      const segs = (source[sourceLine] ||= []);
      segs.push([sourceColumn, i, seg[COLUMN]]);
    }
  }

  for (let i = 0; i < sources.length; i++) {
    const source = sources[i];
    for (let j = 0; j < source.length; j++) {
      const line = source[j];
      if (line) line.sort(sortComparator);
    }
  }

  return sources;
}

export [object Object];
export [object Object];

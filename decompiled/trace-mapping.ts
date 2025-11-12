import [object Object];
import [object Object];
import [object Object];
import [object Object];
import [object Object];
import [object Object];
import [object Object];
import [object Object];
import [object Object];
import [object Object];
import [object Object];

interface PublicMap {
  _encoded: TSIndexedAccessType;
  _decoded: TSIndexedAccessType;
  _decodedMemo: TSIndexedAccessType;
  _bySources: TSIndexedAccessType;
  _bySourceMemos: TSIndexedAccessType;
}
class TraceMap {
  constructor() {
    // 构造函数实现
  }

  version: TSIndexedAccessType;
  file: TSIndexedAccessType;
  names: TSIndexedAccessType;
  sourceRoot: TSIndexedAccessType;
  sources: TSIndexedAccessType;
  sourcesContent: TSIndexedAccessType;
  ignoreList: TSIndexedAccessType;
  resolvedSources: string[];
  _encoded: string | undefined;
  _decoded: SourceMapSegment[][] | undefined;
  _decodedMemo: MemoState;
  _bySources: Source[] | undefined;
  _bySourceMemos: MemoState[] | undefined;

  constructor(): void {
    // 方法实现
  }

}
function cast(map: unknown): PublicMap {
  return map as any;
}
function encodedMappings(map: TraceMap): TSIndexedAccessType {
  return (cast(map)._encoded ??= encode(cast(map)._decoded!));
}
function decodedMappings(map: TraceMap): Readonly<TSIndexedAccessType> {
  return (cast(map)._decoded ||= decode(cast(map)._encoded!));
}
function traceSegment(map: TraceMap, line: number, column: number): Readonly<SourceMapSegment> | null {
  const decoded = decodedMappings(map);

  // It's common for parent source maps to have pointers to lines that have no
  // mapping (like a "//# sourceMappingURL=") at the end of the child file.
  if (line >= decoded.length) return null;

  const segments = decoded[line];
  const index = traceSegmentInternal(
    segments,
    cast(map)._decodedMemo,
    line,
    column,
    GREATEST_LOWER_BOUND,
  );

  return index === -1 ? null : segments[index];
}
function originalPositionFor(map: TraceMap, needle: Needle): OriginalMapping | InvalidOriginalMapping {
  let { line, column, bias } = needle;
  line--;
  if (line < 0) throw new Error(LINE_GTR_ZERO);
  if (column < 0) throw new Error(COL_GTR_EQ_ZERO);

  const decoded = decodedMappings(map);

  // It's common for parent source maps to have pointers to lines that have no
  // mapping (like a "//# sourceMappingURL=") at the end of the child file.
  if (line >= decoded.length) return OMapping(null, null, null, null);

  const segments = decoded[line];
  const index = traceSegmentInternal(
    segments,
    cast(map)._decodedMemo,
    line,
    column,
    bias || GREATEST_LOWER_BOUND,
  );

  if (index === -1) return OMapping(null, null, null, null);

  const segment = segments[index];
  if (segment.length === 1) return OMapping(null, null, null, null);

  const { names, resolvedSources } = map;
  return OMapping(
    resolvedSources[segment[SOURCES_INDEX]],
    segment[SOURCE_LINE] + 1,
    segment[SOURCE_COLUMN],
    segment.length === 5 ? names[segment[NAMES_INDEX]] : null,
  );
}
function generatedPositionFor(map: TraceMap, needle: SourceNeedle): GeneratedMapping | InvalidGeneratedMapping {
  const { source, line, column, bias } = needle;
  return generatedPosition(map, source, line, column, bias || GREATEST_LOWER_BOUND, false);
}
function allGeneratedPositionsFor(map: TraceMap, needle: SourceNeedle): GeneratedMapping[] {
  const { source, line, column, bias } = needle;
  // SourceMapConsumer uses LEAST_UPPER_BOUND for some reason, so we follow suit.
  return generatedPosition(map, source, line, column, bias || LEAST_UPPER_BOUND, true);
}
function eachMapping(map: TraceMap, cb: function): void {
  const decoded = decodedMappings(map);
  const { names, resolvedSources } = map;

  for (let i = 0; i < decoded.length; i++) {
    const line = decoded[i];
    for (let j = 0; j < line.length; j++) {
      const seg = line[j];

      const generatedLine = i + 1;
      const generatedColumn = seg[0];
      let source = null;
      let originalLine = null;
      let originalColumn = null;
      let name = null;
      if (seg.length !== 1) {
        source = resolvedSources[seg[1]];
        originalLine = seg[2] + 1;
        originalColumn = seg[3];
      }
      if (seg.length === 5) name = names[seg[4]];

      cb({
        generatedLine,
        generatedColumn,
        source,
        originalLine,
        originalColumn,
        name,
      } as EachMapping);
    }
  }
}
function sourceIndex(map: TraceMap, source: string): number {
  const { sources, resolvedSources } = map;
  let index = sources.indexOf(source);
  if (index === -1) index = resolvedSources.indexOf(source);
  return index;
}
function sourceContentFor(map: TraceMap, source: string): string | null {
  const { sourcesContent } = map;
  if (sourcesContent == null) return null;
  const index = sourceIndex(map, source);
  return index === -1 ? null : sourcesContent[index];
}
function isIgnored(map: TraceMap, source: string): boolean {
  const { ignoreList } = map;
  if (ignoreList == null) return false;
  const index = sourceIndex(map, source);
  return index === -1 ? false : ignoreList.includes(index);
}
function presortedDecodedMap(map: DecodedSourceMap, mapUrl?: string): TraceMap {
  const tracer = new TraceMap(clone(map, []), mapUrl);
  cast(tracer)._decoded = map.mappings;
  return tracer;
}
function decodedMap(map: TraceMap): Omit<DecodedSourceMap, "mappings"> & object {
  return clone(map, decodedMappings(map));
}
function encodedMap(map: TraceMap): EncodedSourceMap {
  return clone(map, encodedMappings(map));
}
function clone(map: TraceMap | DecodedSourceMap, mappings: T): TSConditionalType {
  return {
    version: map.version,
    file: map.file,
    names: map.names,
    sourceRoot: map.sourceRoot,
    sources: map.sources,
    sourcesContent: map.sourcesContent,
    mappings,
    ignoreList: map.ignoreList || (map as XInput).x_google_ignoreList,
  } as any;
}
function OMapping(source: string | null, line: number | null, column: number | null, name: string | null): OriginalMapping | InvalidOriginalMapping {
  return { source, line, column, name } as any;
}
function GMapping(line: number | null, column: number | null): GeneratedMapping | InvalidGeneratedMapping {
  return { line, column } as any;
}
function traceSegmentInternal(segments: SourceMapSegment[] | ReverseSegment[], memo: MemoState, line: number, column: number, bias: Bias): number {
  let index = memoizedBinarySearch(segments, column, memo, line);
  if (bsFound) {
    index = (bias === LEAST_UPPER_BOUND ? upperBound : lowerBound)(segments, column, index);
  } else if (bias === LEAST_UPPER_BOUND) index++;

  if (index === -1 || index === segments.length) return -1;
  return index;
}
function sliceGeneratedPositions(segments: ReverseSegment[], memo: MemoState, line: number, column: number, bias: Bias): GeneratedMapping[] {
  let min = traceSegmentInternal(segments, memo, line, column, GREATEST_LOWER_BOUND);

  // We ignored the bias when tracing the segment so that we're guarnateed to find the first (in
  // insertion order) segment that matched. Even if we did respect the bias when tracing, we would
  // still need to call `lowerBound()` to find the first segment, which is slower than just looking
  // for the GREATEST_LOWER_BOUND to begin with. The only difference that matters for us is when the
  // binary search didn't match, in which case GREATEST_LOWER_BOUND just needs to increment to
  // match LEAST_UPPER_BOUND.
  if (!bsFound && bias === LEAST_UPPER_BOUND) min++;

  if (min === -1 || min === segments.length) return [];

  // We may have found the segment that started at an earlier column. If this is the case, then we
  // need to slice all generated segments that match _that_ column, because all such segments span
  // to our desired column.
  const matchedColumn = bsFound ? column : segments[min][COLUMN];

  // The binary search is not guaranteed to find the lower bound when a match wasn't found.
  if (!bsFound) min = lowerBound(segments, matchedColumn, min);
  const max = upperBound(segments, matchedColumn, min);

  const result = [];
  for (; min <= max; min++) {
    const segment = segments[min];
    result.push(GMapping(segment[REV_GENERATED_LINE] + 1, segment[REV_GENERATED_COLUMN]));
  }
  return result;
}
function generatedPosition(map: TraceMap, source: string, line: number, column: number, bias: Bias, all: boolean): GeneratedMapping | InvalidGeneratedMapping | GeneratedMapping[] {
  line--;
  if (line < 0) throw new Error(LINE_GTR_ZERO);
  if (column < 0) throw new Error(COL_GTR_EQ_ZERO);

  const { sources, resolvedSources } = map;
  let sourceIndex = sources.indexOf(source);
  if (sourceIndex === -1) sourceIndex = resolvedSources.indexOf(source);
  if (sourceIndex === -1) return all ? [] : GMapping(null, null);

  const bySourceMemos = (cast(map)._bySourceMemos ||= sources.map(memoizedState));
  const generated = (cast(map)._bySources ||= buildBySources(decodedMappings(map), bySourceMemos));

  const segments = generated[sourceIndex][line];
  if (segments == null) return all ? [] : GMapping(null, null);

  const memo = bySourceMemos[sourceIndex];

  if (all) return sliceGeneratedPositions(segments, memo, line, column, bias);

  const index = traceSegmentInternal(segments, memo, line, column, bias);
  if (index === -1) return GMapping(null, null);

  const segment = segments[index];
  return GMapping(segment[REV_GENERATED_LINE] + 1, segment[REV_GENERATED_COLUMN]);
}

export [object Object];
export [object Object];
export [object Object];
export [object Object];
export [object Object];
export [object Object];
export [object Object];
export [object Object];
export [object Object];
export [object Object];
export [object Object];
export [object Object];
export [object Object];
export [object Object];
export [object Object];
export [object Object];
export [object Object];
export [object Object];

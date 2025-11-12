import [object Object];
import [object Object];

interface SourceMapV3 {
  file?: string | null;
  names: string[];
  sourceRoot?: string;
  sources: (string | null)[];
  sourcesContent?: (string | null)[];
  version: 3;
  ignoreList?: number[];
}
interface EncodedSourceMap {
  mappings: string;
}
interface DecodedSourceMap {
  mappings: SourceMapSegment[][];
}
interface Section {
  offset: object;
  map: EncodedSourceMap | DecodedSourceMap | SectionedSourceMap;
}
interface SectionedSourceMap {
  file?: string | null;
  sections: Section[];
  version: 3;
}
type OriginalMapping = object;
type InvalidOriginalMapping = object;
type GeneratedMapping = object;
type InvalidGeneratedMapping = object;
type Bias = TSTypeQuery | TSTypeQuery;
type XInput = object;
type EncodedSourceMapXInput = EncodedSourceMap & XInput;
type DecodedSourceMapXInput = DecodedSourceMap & XInput;
type SectionedSourceMapXInput = Omit<SectionedSourceMap, "sections"> & object;
type SectionXInput = Omit<Section, "map"> & object;
type SourceMapInput = string | EncodedSourceMapXInput | DecodedSourceMapXInput | TraceMap;
type SectionedSourceMapInput = SourceMapInput | SectionedSourceMapXInput;
type Needle = object;
type SourceNeedle = object;
type EachMapping = object | object;
type Ro = TSConditionalType;
type RoArray = Ro<T>[];
type RoObject = TSMappedType;
class SourceMap {
  constructor() {
    // 构造函数实现
  }

  version: TSIndexedAccessType;
  file: TSIndexedAccessType;
  names: TSIndexedAccessType;
  sourceRoot: TSIndexedAccessType;
  sources: TSIndexedAccessType;
  sourcesContent: TSIndexedAccessType;
  resolvedSources: TSIndexedAccessType;
  ignoreList: TSIndexedAccessType;

}
function parse(map: T): Exclude<T, string> {
  return typeof map === 'string' ? JSON.parse(map) : (map as Exclude<T, string>);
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
export [object Object];
export [object Object];
export [object Object];
export [object Object];
export [object Object];

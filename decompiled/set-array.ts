interface PublicSet<T> {
  array: T[];
  _indexes: TSIndexedAccessType;
}
type Key = string | number | TSSymbolKeyword;
class SetArray {
  constructor() {
    // 构造函数实现
  }

  _indexes: Record<T, number | undefined>;
  array: TSTypeOperator;

  constructor(): void {
    // 方法实现
  }

}
function cast(set: SetArray<T>): PublicSet<T> {
  return set as any;
}
function get(setarr: SetArray<T>, key: T): number | undefined {
  return cast(setarr)._indexes[key];
}
function put(setarr: SetArray<T>, key: T): number {
  // The key may or may not be present. If it is present, it's a number.
  const index = get(setarr, key);
  if (index !== undefined) return index;

  const { array, _indexes: indexes } = cast(setarr);

  const length = array.push(key);
  return (indexes[key] = length - 1);
}
function pop(setarr: SetArray<T>): void {
  const { array, _indexes: indexes } = cast(setarr);
  if (array.length === 0) return;

  const last = array.pop()!;
  indexes[last] = undefined;
}
function remove(setarr: SetArray<T>, key: T): void {
  const index = get(setarr, key);
  if (index === undefined) return;

  const { array, _indexes: indexes } = cast(setarr);
  for (let i = index + 1; i < array.length; i++) {
    const k = array[i];
    array[i - 1] = k;
    indexes[k]!--;
  }
  indexes[key] = undefined;
  array.pop();
}

export [object Object];
export [object Object];
export [object Object];
export [object Object];
export [object Object];

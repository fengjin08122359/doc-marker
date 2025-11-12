# TypeScript模块: complex-functions

## 基本信息


 - 文件路径: C:\work\doc-marker\src\complex-functions.ts
 - 描述: 无

## 接口

### User

### ApiResponse

| 属性名 | 类型  | 可选  |
| --- | --- | --- |
| id | number | 否 |
| name | string | 否 |
| email | string | 否 |

| 属性名 | 类型  | 可选  |
| --- | --- | --- |
| data | T | 否 |
| status | number | 否 |
| message | string | 否 |

## 函数

### processUser(user): string

### fetchUser(id): Promise<User>

### validateEmail(email): boolean

### calculateStatistics(numbers): object

### createEntity(data, id): T & object

```typescript
{
  const { id, name, email } = user;
  
  if (!name || !email) {
    throw new Error('Name and email are required');
  }
  
  return `User ${name} (${id}) has email ${email}`;
}
```

```typescript
{
  try {
    // 模拟API调用
    const response = await fetch(`/api/users/${id}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const userData: User = await response.json();
    return userData;
  } catch (error) {
    console.error('Failed to fetch user:', error);
    throw error;
  }
}
```

```typescript
{
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}
```

```typescript
{
  if (numbers.length === 0) {
    throw new Error('Cannot calculate statistics for empty array');
  }
  
  // 计算平均值
  const mean = numbers.reduce((sum, num) => sum + num, 0) / numbers.length;
  
  // 计算中位数
  const sorted = [...numbers].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  const median = sorted.length % 2 === 0 
    ? (sorted[middle - 1] + sorted[middle]) / 2 
    : sorted[middle];
  
  // 计算众数
  const frequency: Record<number, number> = {};
  let maxFreq = 0;
  let mode: number | null = null;
  
  for (const num of numbers) {
    frequency[num] = (frequency[num] || 0) + 1;
    if (frequency[num] > maxFreq) {
      maxFreq = frequency[num];
      mode = num;
    }
  }
  
  // 如果所有数字频率相同，则没有众数
  mode = maxFreq > 1 ? mode : null;
  
  return { mean, median, mode };
}
```

```typescript
{
  return { ...data, id } as T & { id: number };
}
```

## 类型别名


无

## 类


无

## 枚举


无

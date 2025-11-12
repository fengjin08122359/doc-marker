// 复杂函数示例
interface User {
  id: number;
  name: string;
  email: string;
}

interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
}

// 普通函数
function processUser(user: User): string {
  const { id, name, email } = user;
  
  if (!name || !email) {
    throw new Error('Name and email are required');
  }
  
  return `User ${name} (${id}) has email ${email}`;
}

// 异步函数
async function fetchUser(id: number): Promise<User> {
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

// 箭头函数
const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// 带有复杂逻辑的函数
function calculateStatistics(numbers: number[]): { 
  mean: number; 
  median: number; 
  mode: number | null 
} {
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

// 泛型函数
function createEntity<T>(data: Omit<T, 'id'>, id: number): T & { id: number } {
  return { ...data, id } as T & { id: number };
}

// 导出所有函数
export { 
  processUser, 
  fetchUser, 
  validateEmail, 
  calculateStatistics, 
  createEntity 
};

export type { User, ApiResponse };
// 导入示例
import { ref, computed } from 'vue';
import type { Ref } from 'vue';
import axios from 'axios';

// 接口定义
interface User {
  id: number;
  name: string;
  email?: string;
}

// 类型别名
type Status = 'pending' | 'success' | 'error';
type Callback<T> = (data: T) => void;

// 枚举
enum HttpStatus {
  OK = 200,
  NotFound = 404,
  Error = 500
}

// 类定义
class ApiClient {
  private baseUrl: string;
  
  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }
  
  public async get<T>(url: string): Promise<T> {
    const response = await axios.get<T>(`${this.baseUrl}${url}`);
    return response.data;
  }
  
  private handleError(error: any): void {
    console.error('API Error:', error);
  }
}

// 函数定义
function useUserData(): { 
  users: Ref<User[]>, 
  loading: Ref<boolean>,
  fetchUsers: () => Promise<void>
} {
  const users = ref<User[]>([]);
  const loading = ref<boolean>(false);
  
  const fetchUsers = async (): Promise<void> => {
    try {
      loading.value = true;
      // 模拟API调用
      users.value = await new ApiClient('/api').get<User[]>('/users');
    } catch (error) {
      console.error('Failed to fetch users:', error);
    } finally {
      loading.value = false;
    }
  };
  
  return {
    users,
    loading,
    fetchUsers
  };
}

// 常量和变量
const MAX_RETRY_ATTEMPTS: number = 3;
let currentStatus: Status = 'pending';

// 导出
export { 
  User, 
  Status, 
  HttpStatus, 
  ApiClient, 
  useUserData,
  MAX_RETRY_ATTEMPTS,
  currentStatus
};

export type { Callback };

export default ApiClient;
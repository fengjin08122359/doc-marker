// 复杂接口定义
interface ComplexUser {
  id: number;
  name: string;
  email?: string;
  roles: ('admin' | 'user' | 'guest')[];
  profile: {
    age: number;
    address?: string;
  };
}

// 泛型接口
interface Repository<T> {
  create(item: T): Promise<T>;
  read(id: number): Promise<T | null>;
  update(id: number, item: T): Promise<T | null>;
  delete(id: number): Promise<boolean>;
}

// 复杂类型别名
type ApiResponse<T> = {
  data: T;
  status: number;
  message: string;
  timestamp: Date;
};

type UserRole = 'admin' | 'user' | 'guest';

// 复杂类定义
class UserService {
  private users: ComplexUser[] = [];
  private nextId: number = 1;

  constructor(initialUsers?: ComplexUser[]) {
    if (initialUsers) {
      this.users = initialUsers;
      this.nextId = Math.max(...initialUsers.map(u => u.id), 0) + 1;
    }
  }

  public async createUser(userData: Omit<ComplexUser, 'id'>): Promise<ComplexUser> {
    const newUser: ComplexUser = {
      ...userData,
      id: this.nextId++
    };
    this.users.push(newUser);
    return newUser;
  }

  public getUser(id: number): ComplexUser | undefined {
    return this.users.find(user => user.id === id);
  }

  public getAllUsers(): ComplexUser[] {
    return [...this.users];
  }

  public async updateUser(id: number, updates: Partial<ComplexUser>): Promise<ComplexUser | null> {
    const index = this.users.findIndex(user => user.id === id);
    if (index === -1) return null;
    
    this.users[index] = { ...this.users[index], ...updates };
    return this.users[index];
  }

  public async deleteUser(id: number): Promise<boolean> {
    const initialLength = this.users.length;
    this.users = this.users.filter(user => user.id !== id);
    return this.users.length !== initialLength;
  }
}

// 泛型函数
async function fetchData<T>(url: string): Promise<ApiResponse<T>> {
  // 模拟API调用
  const response = {
    data: {} as T,
    status: 200,
    message: 'success',
    timestamp: new Date()
  };
  return response;
}

// 使用对象解构的函数
function processUser({ id, name, email }: ComplexUser, role: UserRole = 'user'): string {
  return `User ${name} (${id}) with email ${email || 'N/A'} has role ${role}`;
}

// 使用数组解构的函数
function sumPoints([x, y]: [number, number]): number {
  return x + y;
}

// 导出
export { 
  ComplexUser, 
  Repository, 
  ApiResponse, 
  UserRole, 
  UserService, 
  fetchData, 
  processUser, 
  sumPoints 
};

export type { 
  ComplexUser as User, 
  ApiResponse 
};

export default UserService;
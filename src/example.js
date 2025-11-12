// 示例JavaScript文件

/**
 * 计算两个数的和
 * @param {number} a 第一个数
 * @param {number} b 第二个数
 * @returns {number} 两数之和
 */
function add(a, b) {
  return a + b;
}

/**
 * 计算两个数的差
 * @param {number} a 被减数
 * @param {number} b 减数
 * @returns {number} 两数之差
 */
const subtract = (a, b) => {
  return a - b;
};

/**
 * 计算数组元素的总和
 * @param {number[]} numbers 数字数组
 * @returns {number} 数组元素总和
 */
function sum(numbers) {
  let result = 0;
  for (const num of numbers) {
    result += num;
  }
  return result;
}

class Calculator {
  constructor() {
    this.history = [];
  }
  
  /**
   * 执行加法运算并记录历史
   * @param {number} a 第一个数
   * @param {number} b 第二个数
   * @returns {number} 运算结果
   */
  add(a, b) {
    const result = a + b;
    this.history.push(`${a} + ${b} = ${result}`);
    return result;
  }
  
  /**
   * 获取运算历史
   * @returns {string[]} 历史记录
   */
  getHistory() {
    return this.history;
  }
  
  /**
   * 清空历史记录
   */
  clearHistory() {
    this.history = [];
  }
}

// 导出模块
module.exports = {
  add,
  subtract,
  sum,
  Calculator
};
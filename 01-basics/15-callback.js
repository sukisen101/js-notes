// 1. 把传进来的函数执行两次
function doTwice(fn, x) { }
console.log(doTwice(n => n + 1, 1));   // 3

// 2. 对每个元素执行 fn，返回新数组（用 for 循环，不许用 map）
function applyAll(arr, fn) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    result.push(fn(arr[i]));    // ✅ 加工一个，放一个
    // ② 取第 i 个元素：arr[i]
    // ③ 交给 fn 处理：fn(arr[i])
    // ④ 把处理结果塞进 result
  }

  return result;                  // ⑤ 返回新数组
}

console.log(applyAll([1, 2, 3], n => n * 2));   // [2, 4, 6]

// 3. 把 add / square / maxOf 三个函数改写成箭头函数
const add = (a, b) => a + b;
const square = (n) => n * n;
const maxOf = (arr) => {
  let max = arr[0];
  for (let i = 1; i < arr.length - 1; i++) {
    if (arr[i] > max) max = arr[i];
  }
  return max;
}
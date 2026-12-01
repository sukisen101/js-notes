// 1. 两数相加
function add(a, b) {
  return a + b;
}

// 2. 打招呼，name 默认值是 "同学"
function greet(name = "同学") {
  return `你好，${name}`;
}

// 3. 判断是否成年（18 岁）
function isAdult(age) {
  if (age >= 18) {
    return true;
  } else {
    return false;
  }
}

// 4. 求平方，用「函数表达式」写
const square = function (n) {
  return n * n;
};

// 5. 求数组最大值（用循环，不许用 Math.max）
function maxOf(arr) {
  let max = arr[0];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
}
console.log(sayHi());      // "hi"函数声明会被整体提升：function sayHi(){} 在执行前就被"搬"到作用域顶部，所以定义之前就能调用。

function sayHi() { return "hi"; }

console.log(sayBye());     // ReferenceErrorconst / let 声明的变量也有提升，但不初始化
//在声明那一行之前访问，会进入「暂时性死区（TDZ）」，直接抛 ReferenceError。

const sayBye = function () { return "bye"; };
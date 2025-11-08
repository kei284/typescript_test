// サンプル: 基本的な型注釈とインターフェース、ジェネリクスの例

interface Person {
  id: number;
  name: string;
  age?: number; // オプショナルプロパティ
}

function greet(person: Person): string {
  return `Hello, ${person.name}!`;
}

// ジェネリック関数の例
function identity<T>(value: T): T {
  return value;
}

// 使用例
const alice: Person = { id: 1, name: "Alice", age: 30 };
console.log(greet(alice));

const num = identity<number>(123);
console.log("identity returned:", num);

export { Person, greet, identity };

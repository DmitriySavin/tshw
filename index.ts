// 1) задайте правильні ts типи для класичних js;

let age: number = 50;
let userName: string = "Max";
let toggle: boolean = true;
let empty: null = null;
let notInitialize: undefined = undefined;
let callback = (a: number): number => {
  return 100 + a;
};

// 2) задайте тип для змінної, в яку можна зберегти будь-яке значення.

let anything: any = -20;
anything = "Text";
anything = {};

//	3) Виправте код зі змінною unknown, щоб у нього можна було зберегти змінну з текстом.

let some: any;
some = "Text";

let str: string;

str = some;

// 5) Зробіть незмінний масив із суворо описаними типами. Масив для прикладу.

type Pers = [name: string, age: number];

let person: Pers = ["Max", 21];

// 6) Опишіть enum умову наступну: він повинен відображати статус завантаження. Завантажується (LOADING) та завантажена (READY).

enum Loading {
  FALSE = "Loading",
  TRUE = "Ready",
}

// 7) Зробіть змінну, яка може приймати або рядок, або число.

let something: string | number;

// 8) Зробіть змінну, яка може приймати лише одне значення з двох: 'enable' або 'disable'

let bool: "enable" | "disable";

//9) Вкажіть типи для наступних функцій

function showMessage(message: string): void {
  console.log(message);
}

function calc(num1: number, num2: number): number {
  return num1 + num2;
}

function customError(): void {
  throw new Error("Error");
}

// 10) Створіть свій тип даних на основі наявних даних.

type complexPage = {
  title: string;
  likes: number;
  accounts: string[];
  status: "open" | "close";
  details: {
    createAt: Date;
    updateAt: Date;
  };
};

type simplePage = {
  title: string;
  likes: number;
  accounts: string[];
  status: "close" | "open";
};

const page1: complexPage = {
  title: "The awesome page",
  likes: 100,
  accounts: ["Max", "Anton", "Nikita"],
  status: "open",
  details: {
    createAt: new Date("2021-01-01"),
    updateAt: new Date("2021-05-01"),
  },
};

const page2: simplePage = {
  title: "Python or Js",
  likes: 5,
  accounts: ["Alex"],
  status: "close",
};

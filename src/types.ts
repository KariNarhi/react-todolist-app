export interface Todo {
  // API todos have numeric ids; locally added todos get a uuid string.
  id: number | string;
  title: string;
  completed: boolean;
  userId?: number;
}

export type TodoId = Todo["id"];

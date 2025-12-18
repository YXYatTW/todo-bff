
/*
 * -------------------------------------------------------
 * THIS FILE WAS AUTOMATICALLY GENERATED (DO NOT MODIFY)
 * -------------------------------------------------------
 */

/* tslint:disable */
/* eslint-disable */

export class UpdateTaskInput {
    title?: Nullable<string>;
    description?: Nullable<string>;
    status?: Nullable<string>;
    completed?: Nullable<boolean>;
    progress?: Nullable<number>;
}

export class Task {
    id: string;
    title: string;
    description: string;
    status: string;
    completed: boolean;
    date: string;
    progress: number;
    emoji: string;
    profileImage?: Nullable<string>;
    image?: Nullable<string>;
}

export abstract class IQuery {
    abstract tasks(): Task[] | Promise<Task[]>;
}

export abstract class IMutation {
    abstract updateTask(id: string, input: UpdateTaskInput): Nullable<Task> | Promise<Nullable<Task>>;
}

type Nullable<T> = T | null;

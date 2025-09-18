"use client";

import { JSX } from "react";
import { IdleState } from "../Status/IdleState";

export type TCommandConstructorParameters = { command: string };

export abstract class Command {
    protected abstract _command: string;
    protected abstract _description: string;
    protected _state = new IdleState();

    getCommand() {
        return this._command;
    }

    abstract getJSXElement(): JSX.Element;

    getDescription() {
        return this._description;
    }

    getState() {
        return this._state;
    }

    toJSON(): CommandJSON {
        return { command: this._command };
    }
}

export type CommandJSON = { command: string };

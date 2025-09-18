import { JSX } from "react";
import { Command } from "../Command";
import { Bot } from "lucide-react";

export class Senaryo1 extends Command {
    protected override _command: string = "Senaryo1";
    protected override _description: string = "Senaryo 1";
    override getJSXElement(): JSX.Element {
        return <Bot className="w-5 h-5 mr-1 text-yellow-600" />;
    }
}

export class Senaryo2 extends Command {
    protected override _command: string = "Senaryo2";
    protected override _description: string = "Senaryo 2";
    override getJSXElement(): JSX.Element {
        return <Bot className="w-5 h-5 mr-1 text-yellow-600" />;
    }
}

export class Senaryo3 extends Command {
    protected override _command: string = "Senaryo3";
    protected override _description: string = "Senaryo 3";
    override getJSXElement(): JSX.Element {
        return <Bot className="w-5 h-5 mr-1 text-yellow-600" />;
    }
}

export class Senaryo4 extends Command {
    protected override _command: string = "Senaryo4";
    protected override _description: string = "Senaryo 4";
    override getJSXElement(): JSX.Element {
        return <Bot className="w-5 h-5 mr-1 text-yellow-600" />;
    }
}

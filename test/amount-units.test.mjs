import { test } from "node:test";
import assert from "node:assert/strict";

import { SimulateEvmToolSchema } from "../dist/tools/evm/schema.js";
import { registerPrompts } from "../dist/prompts/index.js";

function capturePrompts() {
    const prompts = new Map();
    const fakeServer = {
        registerPrompt(name, config) {
            prompts.set(name, config);
        },
    };
    registerPrompts(fakeServer);
    return prompts;
}

test("evm value describes whole ETH, not wei", () => {
    assert.strictEqual(
        SimulateEvmToolSchema.shape.value.description,
        'Amount in whole ETH, not wei, e.g. "0.001" for 0.001 ETH (defaults to \'0\')'
    );
});

test("evm gasPrice is unchanged (wei is correct)", () => {
    assert.strictEqual(
        SimulateEvmToolSchema.shape.gasPrice.description,
        "Custom gas price in wei (auto-estimated if omitted)"
    );
});

test("dry-run-transaction prompt value argument describes whole ETH, not wei", () => {
    const prompts = capturePrompts();
    const config = prompts.get("dry-run-transaction");
    assert.ok(config, "dry-run-transaction prompt should be registered");
    assert.strictEqual(
        config.argsSchema.value.description,
        'Value to send in whole ETH, not wei, e.g. "0.001" for 0.001 ETH'
    );
});

test("no touched field description names a smallest unit outside the named exceptions", () => {
    const forbidden = /smallest unit|in wei\b|in drops\b|in sun for native|base units for trc20/i;
    // Exception: gasPrice legitimately says "in wei".
    const exceptions = new Set(["gasPrice"]);
    for (const [name, field] of Object.entries(SimulateEvmToolSchema.shape)) {
        if (exceptions.has(name)) {
            continue;
        }
        const description = field.description;
        assert.ok(
            !forbidden.test(description ?? ""),
            `evm ${name} description should not name a smallest unit: "${description}"`
        );
    }
});

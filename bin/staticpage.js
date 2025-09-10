"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StaticPage = void 0;
const pulumi = require("@pulumi/pulumi");
const random = require("@pulumi/random");
class StaticPage extends pulumi.ComponentResource {
    constructor(name, args = {}, opts) {
        var _a, _b;
        super("static-page-component:index:StaticPage", name, {}, opts);
        const length = (_a = args.length) !== null && _a !== void 0 ? _a : 8;
        const special = (_b = args.special) !== null && _b !== void 0 ? _b : false;
        const rand = new random.String(`${name}-rs`, {
            length,
            special,
            upper: false,
        }, { parent: this });
        this.name = rand.result;
        // Register outputs so consumers can use this.name
        this.registerOutputs({ name: this.name });
    }
}
exports.StaticPage = StaticPage;
//# sourceMappingURL=staticpage.js.map
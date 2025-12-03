"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.appRouter = void 0;
const server_1 = require("@trpc/server");
const zod_1 = require("zod");
const t = server_1.initTRPC.create();
exports.appRouter = t.router({
    hello: t.procedure.input(zod_1.z.object({ name: zod_1.z.string() })).query(({ input }) => {
        return `Hello ${input.name} from tRPC`;
    }),
});
//# sourceMappingURL=router.js.map
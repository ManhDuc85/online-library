"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.monitorView = exports.MONITOR_VIEW_METADATA_KEY = void 0;
const core_1 = require("@loopback/core");
exports.MONITOR_VIEW_METADATA_KEY = core_1.MetadataAccessor.create('metadata monitorView');
function monitorView() {
    return function (target, method, descriptor) {
        core_1.MethodDecoratorFactory.createDecorator(exports.MONITOR_VIEW_METADATA_KEY, true)(target, method, descriptor);
        (0, core_1.intercept)('interceptors.MonitorViewInterceptor')(target, method, descriptor);
    };
}
exports.monitorView = monitorView;
//# sourceMappingURL=monitorView.decorator.js.map
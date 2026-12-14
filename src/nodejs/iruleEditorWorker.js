/*
 * LXTools Rule Editor - iControl LX worker (v1.1.0)
 * Authored by Markus Jupe - for lab / debug use only
 *
 * Endpoint: /mgmt/shared/lxtools-rule-editor
 *   GET    -> package info and Applications LX registration status
 *   DELETE -> removes the Applications LX entry (run before UNINSTALL)
 *
 * On start the worker registers an iApps LX block so the editor appears under
 * iApps > Application Services > Applications LX. The block uses the noop
 * configuration processor and only links to the presentation page.
 *
 * The worker does NOT read or change iRules, data groups or any other
 * configuration. The editor works on text in the browser; it does not
 * deploy anything to the device.
 */
"use strict";

var VERSION = "1.1.0";
var BLOCK_NAME = "LXTools Rule Editor";
var PRESENTATION = "https://localhost/iapps/lxtools-rule-editor/index.html";
var NOOP_PROCESSOR = "https://localhost/mgmt/shared/iapp/processors/noop";

function IRuleEditorWorker() {
    this.state = { blockId: null, blockError: null };
}

IRuleEditorWorker.prototype.WORKER_URI_PATH = "shared/lxtools-rule-editor";
// Public, as in f5-sysdb-explorer. With isPublic = false, restjavad returned 404 for
// authenticated requests on BIG-IP 21.1.0.4. The worker only reports status and removes
// its own Applications LX entry; it does not read or change configuration.
IRuleEditorWorker.prototype.isPublic = true;

/* ---------------------------- helpers ---------------------------- */
IRuleEditorWorker.prototype.blocksUri = function (suffix) {
    var p = "/shared/iapp/blocks" + (suffix || "");
    if (this.restHelper && typeof this.restHelper.makeRestjavadUri === "function") {
        return this.restHelper.makeRestjavadUri(p);
    }
    return require("url").parse("http://localhost:8100/mgmt" + p);
};

IRuleEditorWorker.prototype.op = function (uri, body) {
    var o = this.restOperationFactory.createRestOperationInstance().setUri(uri);
    if (typeof o.setIsSetBasicAuthHeader === "function") { o.setIsSetBasicAuthHeader(true); }
    if (typeof o.setIdentifiedDeviceRequest === "function") { o.setIdentifiedDeviceRequest(true); }
    if (typeof o.setReferer === "function" && this.getUri) { o.setReferer(this.getUri().href); }
    if (body !== undefined) { o.setContentType("application/json").setBody(body); }
    return o;
};

IRuleEditorWorker.prototype.findBlocks = function () {
    return this.restRequestSender.sendGet(this.op(this.blocksUri())).then(function (resp) {
        var b = resp.getBody() || {};
        return (b.items || []).filter(function (i) { return i.name === BLOCK_NAME; });
    });
};

IRuleEditorWorker.prototype.registerBlock = function () {
    var self = this;
    return this.findBlocks().then(function (found) {
        if (found.length) {
            self.state.blockId = found[0].id;
            self.logger.info("[lxtools-rule-editor] Applications LX entry exists: " + found[0].id);
            return null;
        }
        var block = {
            name: BLOCK_NAME,
            state: "BOUND",
            configurationProcessorReference: { link: NOOP_PROCESSOR },
            presentationHtmlReference: { link: PRESENTATION },
            inputProperties: [],
            dataProperties: []
        };
        return self.restRequestSender.sendPost(self.op(self.blocksUri(), block)).then(function (resp) {
            var b = resp.getBody() || {};
            self.state.blockId = b.id || null;
            self.logger.info("[lxtools-rule-editor] Applications LX entry registered: " + self.state.blockId);
        });
    }).then(null, function (err) {
        self.state.blockError = String(err && err.message ? err.message : err);
        self.logger.warning("[lxtools-rule-editor] could not register Applications LX entry: " + self.state.blockError);
    });
};

/* --------------------------- lifecycle --------------------------- */
IRuleEditorWorker.prototype.onStart = function (success) {
    this.logger.info("[lxtools-rule-editor] worker started, version " + VERSION);
    success();
};

IRuleEditorWorker.prototype.onStartCompleted = function (success) {
    var self = this;
    // give restjavad a moment after restnoded start, then register (non-blocking)
    setTimeout(function () { self.registerBlock(); }, 5000);
    success();
};

/* ---------------------------- handlers --------------------------- */
IRuleEditorWorker.prototype.onGet = function (restOperation) {
    restOperation.setBody({
        name: "lxtools-rule-editor",
        version: VERSION,
        applicationsLx: { blockId: this.state.blockId, error: this.state.blockError }
    });
    this.completeRestOperation(restOperation);
};

IRuleEditorWorker.prototype.onDelete = function (restOperation) {
    var self = this;
    this.findBlocks().then(function (found) {
        var chain = Promise.resolve();
        found.forEach(function (b) {
            chain = chain.then(function () {
                return self.restRequestSender.sendDelete(self.op(self.blocksUri("/" + b.id)));
            });
        });
        return chain.then(function () { return found.length; });
    }).then(function (n) {
        self.state.blockId = null;
        self.logger.info("[lxtools-rule-editor] removed " + n + " Applications LX entr(y/ies)");
        restOperation.setBody({ code: 200, removed: n });
        self.completeRestOperation(restOperation);
    }, function (err) {
        restOperation.setStatusCode(500);
        restOperation.setBody({ code: 500, message: String(err && err.message ? err.message : err) });
        self.completeRestOperation(restOperation);
    });
};

module.exports = IRuleEditorWorker;

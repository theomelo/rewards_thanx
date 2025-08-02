import { JSDOM } from "jsdom";

function setUpDomEnvironment() {
    const { window } = new JSDOM("<!doctype html><html><body></body></html>", {
        url: "http://localhost/",
        pretendToBeVisual: true,
        resources: 'usable'
    });

    global.window = window;
    global.document = window.document
    copyProps(window, global)
}

function copyProps(src, target) {
    const props = Object.getOwnPropertyNames(src)
        .filter((prop) => typeof target[prop] === "undefined")
        .map((prop) => Object.getOwnPropertyDescriptor(src, prop));
    Object.defineProperties(target, props);
}

setUpDomEnvironment();


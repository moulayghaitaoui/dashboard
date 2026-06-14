const fs = require('fs');
const jsdom = require("jsdom");
const { JSDOM } = jsdom;

const html = fs.readFileSync('index.html', 'utf8');
const dom = new JSDOM(html, { runScripts: "dangerously", resources: "usable" });

dom.window.onerror = function(msg, url, lineNo, columnNo, error) {
  console.log("JSDOM ERROR:", msg);
};

setTimeout(() => {
    console.log("Loading overlay display:", dom.window.document.getElementById('loading-overlay').style.display);
}, 5000);

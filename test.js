const fs = require('fs');
const jsdom = require("jsdom");
const { JSDOM } = jsdom;

const html = fs.readFileSync('index.html', 'utf8');
const dom = new JSDOM(html, { runScripts: "dangerously", resources: "usable" });

setTimeout(() => {
    console.log("Loading overlay display:", dom.window.document.getElementById('loading-overlay').style.display);
    console.log("Loading overlay HTML:", dom.window.document.getElementById('loading-overlay').innerHTML);
}, 3000);

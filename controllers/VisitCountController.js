var visitCount = 0;

var lastVisitTime = null;

var fs = require('fs');
var path = require('path');

module.exports = {

  'GET /api/visit/add': async (ctx) => {
    visitCount = visitCount + 1;
    lastVisitTime = new Date();
    ctx.rest({ count: visitCount }, 0, 'success');
  },

  'GET /api/visit/count': async (ctx) => {
    ctx.rest({ count: visitCount, lastTime: lastVisitTime }, 0, 'success');
  },

  'GET /api/visit/reset': async (ctx) => {
    visitCount = 0;
    lastVisitTime = null;
    ctx.rest(null, 0, 'reset success');
  },

  'POST /api/visit/save': async (ctx) => {
    var filePath = path.join(__dirname, '..', 'visit_log.txt');
    var data = 'count=' + visitCount + ',time=' + lastVisitTime + '\n';
    fs.appendFileSync(filePath, data);
    ctx.rest(null, 0, 'saved');
  },

  'GET /api/visit/log': async (ctx) => {
    var filePath = path.join(__dirname, '..', 'visit_log.txt');
    var content = fs.readFileSync(filePath, 'utf-8');
    ctx.rest({ log: content }, 0, 'success');
  }

};

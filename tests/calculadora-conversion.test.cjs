const { test } = require('node:test');
const assert = require('node:assert/strict');
const { calculate } = require('../assets/js/calculadora-conversion.js');
test('simula el ejemplo de Aripa con 25 % de mejora relativa',()=>{
 const x=calculate(1000,20,25,500,2.5);
 assert.equal(x.rate,2);assert.equal(x.delta,5);assert.equal(x.customers,1.25);assert.equal(x.revenue,625);assert.equal(x.annual,7500);
 assert.equal(x.currentRevenue,2500);assert.equal(x.goalRevenue,3125);
});
test('admite objetivo manual cuando no existen consultas',()=>assert.equal(calculate(1000,0,50,100,1).revenue,500));
test('permite escenarios peores y cero cierre sin inventar ingresos',()=>{
 assert.equal(calculate(1000,20,25,500,1).revenue,-1250);
 assert.equal(calculate(1000,20,0,500,2.5).revenue,0);
 assert.equal(calculate(10,10,100,200,100).delta,0);
});
test('rechaza valores vacíos, inválidos, negativos y tasas fuera de rango',()=>{
 for(const args of [[0,0,25,500,2.5],[1000,1001,25,500,2.5],[1000,20,101,500,2.5],[1000,20,25,-1,2.5],[1000,20,25,500,101],[1000,20,25,500,NaN],[50,1.5,50,100,2],[9.1,1,50,100,2],[1000,-2,25,500,2.5]]) assert.equal(calculate(...args),null);
});

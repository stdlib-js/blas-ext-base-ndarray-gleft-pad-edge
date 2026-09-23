"use strict";var d=function(a,r){return function(){try{return r||a((r={exports:{}}).exports,r),r.exports}catch(e){throw (r=0, e)}};};var n=d(function(m,v){
var q=require('@stdlib/ndarray-base-numel-dimension/dist'),i=require('@stdlib/ndarray-base-stride/dist'),t=require('@stdlib/ndarray-base-offset/dist'),u=require('@stdlib/ndarray-base-data-buffer/dist'),g=require('@stdlib/ndarray-base-ndarraylike2scalar/dist'),c=require('@stdlib/blas-ext-base-gleft-pad-edge/dist').ndarray;function f(a){var r=a[0],e=a[1],s=g(a[2]);return c(q(r,0),s,u(r),i(r,0),t(r),u(e),i(e,0),t(e)),e}v.exports=f
});var l=n();module.exports=l;
/** @license Apache-2.0 */
//# sourceMappingURL=index.js.map

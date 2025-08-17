// ES6 modules = an external file that contains reuseable code
//               that can be imported into other javascript files .
//               write reuseable code for many different apps.
//               can contain variables, functions and classes and more.
//               introduced as part of ECMAScript 2015 update

import {pi, getArea, getVolume, getCircumference} from './mathUtil.js';

console.log(pi);

const circumference = getCircumference(10);
console.log(circumference.toFixed(2));

const volume = getVolume(2);
console.log(volume);


const area = getArea(5);
console.log(area);
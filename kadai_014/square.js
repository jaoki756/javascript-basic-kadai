'use strict';

{
    const squared = (num) => {
        if (typeof num !== 'number' || !Number.isFinite(num)) {
            return console.log('数値を入力してください。');
        } else {
            return console.log(num ** 2);
        }
    }; 

    squared(50);
    squared('50');
}
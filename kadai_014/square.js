'use strict';

{
    const squared = (num) => {
        if (typeof num !== 'number' || !Number.isFinite(num)) {
            return '数値を入力してください';
        } else {
            return num ** 2;
        }
    }; 

    console.log(squared(50));
    console.log(squared('50'));
}

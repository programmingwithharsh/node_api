let repo = (function () {
    let names = [];

    let fn1 = function (name) {
        names.push(name);
    }

    let fn2 = function () {
        names.forEach(function (name) {
            console.log(name)
        })
    }

    let fn3 = function (a, b) {
        return a + b;
    }

    return {
        addName: fn1,
        getNames: fn2,
        add: fn3,
    }
})();

module.exports = repo; // exporting a module
